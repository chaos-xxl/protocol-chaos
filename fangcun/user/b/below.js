// 洞口和陈设共用岩层网格。拾取走洞口的真实平面，不给每一件小物单开绘制批次。
import { H, B, xyz } from './edgeMap.js';
import { trails } from './trails.js';

export function underground(entries, cliffs, tr) {
  if (!cliffs) return [];
  const rooms = [...cliffs.rooms];
  if (cliffs.den) rooms.push(cliffs.den);
  const words = [tr('地下书房', 'Hidden study'), tr('晶洞', 'Crystal cave'), tr('深处的石室', 'Deep chamber'), tr('狐狸窝', 'Fox den')];
  const hints = [
    tr('水声从岩壁外传进来。灯还亮着，桌前留了把椅子。', 'A lamp is still on. There’s an empty chair at the desk.'),
    tr('岩缝里透出一小簇蓝光。转到洞口，看看石台上的东西。', 'Turn towards the blue glow to see what’s on the stone shelf.'),
    tr('顺着岩层再往下，藏着一间点了两盏灯的石室。', 'Two small lamps light a room deep inside the rock.'),
    tr('它把鼻尖藏在尾巴里了。等一会儿，能看见它轻轻呼吸。', 'A fox, asleep with its nose tucked into its tail. Watch it breathe.'),
  ];
  return rooms.map(chamber => {
    const { key, s, u, level, style } = chamber;
    const word = words[key];
    const door = xyz(s, u, .58, level * B - 1.98);
    const f = {
      id: entries.length, kind: style, word, caption: word, chamber, door, hint: hints[key],
      center: [door[0], -door[2], door[1]], keys: ['cave' + key], scenery: true,
    };
    entries.push(f);
    return f;
  });
}

// 入口位于岩壁，近景的引线落在桌上或石台上的实物。背面、俯视被檐口遮住的点收起。
function facing(place, pose) {
  const { s } = place.chamber;
  const turn = pose.az + Math.PI * .25 - s * Math.PI * .5;
  return Math.cos(turn) > .46 && pose.tilt < .68;
}
export function locateRoom(pin, pose, camera, v, width, height, selected) {
  const f = pin.f;
  if (!facing(f, pose)) return false;
  const p = selected ? f.chamber.focus : f.door;
  if (!p) return false;
  v.set(p[0], p[1], p[2]).project(camera);
  pin.x = (.5 + .5 * v.x) * width;
  pin.y = (.5 - .5 * v.y) * height;
  return Math.abs(v.x) < 1 && Math.abs(v.y) < 1;
}

export function roomAt(places, pose, ray, deep) {
  const { origin: p, direction: d } = ray;
  for (const f of places) {
    const { s, u, width, level, floor, rise } = f.chamber;
    if ((level === 2 && !deep) || !facing(f, pose)) continue;
    const sign = s < 2 ? 1 : -1;
    const t = (H * sign - (s % 2 ? p.x : p.z)) / (s % 2 ? d.x : d.z);
    const x = sign * (s % 2 ? -(p.z + t * d.z) : p.x + t * d.x);
    const y = p.y + t * d.y - level * B - (floor ?? -3.29);
    if (Math.abs(x - u) < (width || 1.84) && y >= 0 && y < (rise || 2.23)) return f;
  }
}

export function roomView(f) {
  const { key, eye: [x, y, z], s } = f.chamber;
  const rad = Math.PI / 180;
  const az = (s * 90 - 45 + [5, 8, 5, -9][key]) * rad;
  return { x, y, z, az, tilt: [9, 10, 10, 12][key] * rad, zoom: [5.38, 7.71, 7.71, 6.09][key] };
}

// 地上与地下各读一条原记录。只给这条路线添加往返入口，保留原有导览的下一站。
export function reading(places, caves, book, past = []) {
  const stories = book ? { ...book } : null;
  const pairs = [];
  for (const row of past) {
    const dest = caves[pairs.length];
    if (!dest || !stories || pairs.length >= 3) break;
    // 样例可为一件没有单独模型的事指定取景地点。本人配对文件只能指向已放置的来源。
    const f = row.kind ? places.find(p => !p.inside && p.kind === row.kind) : places.find(p => p.keys.includes(row.key));
    const record = row.origin || stories[row.key]?.records[row.index];
    if (!record || !f) continue;
    const source = { f, record, options: [], label: row.now };
    stories[dest.keys[0]] = { label: row.old, records: [row.past] };
    pairs.push({ source, dest, question: row.question, relation: row.relation, bridge: row.bridge, guided: !!row.origin });
  }
  const paths = trails(places, stories);
  for (const [i, pair] of pairs.entries()) {
    const { source, dest, question, relation, guided } = pair;
    const memory = paths.at(dest);
    // 个人路线留在对应的那一条记录上。一个物件可通往多个房间，不把下一间无关的事串成续集。
    if (!guided) {
      const node = paths.records(source.f).find(n => n.record === source.record);
      pair.source = memory.origin = node;
      memory.relation = relation;
      memory.bridge = pair.bridge;
      (node.memories ??= []).push({ node: memory, reason: 'past', relation });
      continue;
    }
    source.crossing = { node: memory, reason: 'past', question };
    memory.origin = source;
    const next = pairs[i + 1]?.source;
    if (next) memory.crossing = { node: next, reason: 'next', question: next.label };
  }
  return { stories, paths, pairs };
}
