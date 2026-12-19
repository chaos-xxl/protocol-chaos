// 只在 ?grow=1 时做一次。按建造时的物件分组，合批后同一件积木仍然整块移动。
// 每件只记录开始时间、正上方的落差和时长。落地时给整座底板一次冲量。
import { SIDE } from '../core/rules.js';

const buildings = new Set(['cottage', 'house', 'flat', 'shop', 'office', 'studio', 'greenhouse']);
const foot = new Set(['floor_wood', 'floor_tile', 'paving_plaza']);
const cap = new Set(['roof_red', 'roof_grey', 'membrane']);
const land = new Set(['soil_a', 'terrain', 'sea', 'coral', 'foam', 'water', 'brook', 'waterfall', 'edge_fall', 'stone_rim']);
export const LIVE = 2;
const pace = .75;
export const plate = [0, 4.4, .3 * pace];
// 让积木从画面上沿进入。相同的下落距离和时长让处在上下层的积木保持先后顺序。
const drop = start => [start * pace, 36, .48 * pace];
const box = () => ({ x0: Infinity, y0: Infinity, z0: Infinity, x1: -Infinity, y1: -Infinity, z1: -Infinity });
const clamp = x => Math.min(1, Math.max(0, x));
const midX = g => (g.x1 + g.x0) / 2, midY = g => (g.y1 + g.y0) / 2;

// 同一个 object 有时画了好几层楼和一整个屋顶。只在这些外壳里按层分件，
// 一段连续同材质的几何体总是一起走，避免把盒子的顶面和侧面拆开。
export function growthPlan({ count, pos, mat, materials, obj, features = [] }) {
  // 先给连续的无编号面分配临时编号。这样窗框能认出所属的楼，不会等封顶后再掉进屋里。
  const owner = new Int32Array(count);
  for (let i = 0; i < count; i++) owner[i] = obj[i] || (i && !obj[i - 1] ? owner[i - 1] : -i - 1);
  const houses = new Map(), shells = new Set(), landmarks = new Set();
  for (const f of features) {
    if (f.kind === 'landmark') {
      for (let i = f.start; i < f.end; i++) landmarks.add(owner[i]);
    }
    if (!buildings.has(f.kind)) continue;
    const h = { ...box(), eaves: Infinity };
    for (let i = f.start; i < f.end; i++) {
      houses.set(owner[i], h);
      const roof = cap.has(materials[mat[i]].id);
      if (roof) shells.add(owner[i]);
      for (let j = 9 * i; j < 9 * i + 9; j += 3) {
        h.x0 = Math.min(h.x0, pos[j]); h.x1 = Math.max(h.x1, pos[j]);
        h.y0 = Math.min(h.y0, pos[j + 1]); h.y1 = Math.max(h.y1, pos[j + 1]);
        h.z0 = Math.min(h.z0, pos[j + 2]); h.z1 = Math.max(h.z1, pos[j + 2]);
        if (roof) h.eaves = Math.min(h.eaves, pos[j + 2]);
      }
    }
  }
  // 扫过某一段后才把物件编号改写为积木编号。
  const pieces = new Map();
  for (let i = 0, end; i < count; i = end) {
    const id = owner[i], house = houses.get(id), m = materials[mat[i]];
    end = i + 1;
    while (end < count && owner[end] === id && mat[end] === mat[i]) end++;
    let key = id;
    if (house && shells.has(id)) {
      let bottom = Infinity;
      for (let j = 9 * i + 2; j < 9 * end; j += 3) bottom = Math.min(bottom, pos[j]);
      // 山墙、檐口、瓦和烟囱合成整块屋顶。
      const roof = bottom >= house.eaves - .18;
      key = id + '/' + (roof ? 'roof' : Math.floor((bottom - house.z0 + .3) / 2.4));
    } else if (house && foot.has(m.id)) key = id + '/floor';
    let g = pieces.get(key);
    if (!g) {
      g = { ...box(), id: pieces.size, house, landmark: landmarks.has(id), ids: new Set() };
      pieces.set(key, g);
    }
    owner.fill(g.id, i, end);
    g.ids.add(m.id);
    if (m.sway) g.leaves = true;
    for (let j = 9 * i; j < 9 * end; j += 3) {
      g.x0 = Math.min(g.x0, pos[j]); g.x1 = Math.max(g.x1, pos[j]);
      g.y0 = Math.min(g.y0, pos[j + 1]); g.y1 = Math.max(g.y1, pos[j + 1]);
      g.z0 = Math.min(g.z0, pos[j + 2]); g.z1 = Math.max(g.z1, pos[j + 2]);
    }
  }
  const moves = [], hits = new Map();
  for (const g of pieces.values()) {
    const move = flight(g);
    moves.push(move);
    if (g.ids.has('bg')) continue;
    // 土层、水、花草共用底板，只在正中心着地一次。
    if (move === plate) {
      if (!hits.has(plate[2])) hits.set(plate[2], { at: plate[2], load: 1, x: 0, y: 0 });
      continue;
    }
    const load = weight(g);
    if (load < .008) continue;
    const at = move[0] + move[2];
    let hit = hits.get(at);
    if (!hit) {
      hit = { at, load: 0, x: 0, y: 0 };
      hits.set(at, hit);
    }
    // 同时落下的组件合并为一次触地。两侧等重时力矩抵消，向下的力仍相加。
    hit.load += load;
    hit.x += load * midX(g) / (SIDE / 2);
    hit.y += load * midY(g) / (SIDE / 2);
  }
  // 同一拍落下的零件再多也只压一次，保留它们共同的重心。
  for (const hit of hits.values()) {
    const scale = 1.25 * Math.tanh(hit.load / 1.25) / hit.load;
    hit.load *= scale;
    hit.x *= scale;
    hit.y *= scale;
  }
  return { piece: i => moves[owner[i]], hits: Array.from(hits.values()) };
}

// 积木的占地和高度用来估计相对重量。树冠、栏杆等镂空组件不能按实心方块算。
function weight(g) {
  const area = (g.x1 - g.x0) * (g.y1 - g.y0);
  const bulk = area * (.6 + Math.min(2, g.z1 - g.z0)) / 55;
  if (g.ids.has('hull')) return .72;
  if (g.landmark) return Math.min(.85, bulk * 1.3);
  if (g.house) return Math.min(1.2, bulk);
  if (g.leaves) return Math.min(.035, bulk * .12);
  return Math.min(.45, bulk * .65);
}

// 一次短促的阻尼振动。直接按绝对时间求值，暂停、倒放和跳帧都不积累误差。
export function boardAt(hits, t, out) {
  let down = 0, x = 0, y = 0;
  for (let i = 0; i < hits.length; i++) {
    const hit = hits[i], age = t - hit.at;
    if (age <= 0 || age >= .2) continue;
    // 板面先下沉，倾斜稍慢半拍，最后两三帧平滑归零。
    const tail = Math.min(1, (.2 - age) / .04);
    const decay = Math.exp(-18 * age) * tail * tail * (3 - 2 * tail);
    const rock = 2.2 * Math.sin(age * Math.PI / .11) * decay;
    down += hit.load * 2 * Math.sin(age * Math.PI / .09) * decay;
    x += hit.x * rock;
    y += hit.y * rock;
  }
  // 限制成片楼层或整排树同时落下时的幅度。场景的 (x,y) 在 three 里是 (x,-z)。
  const moment = Math.hypot(x, y);
  const angle = moment ? -.024 * Math.tanh(1.3 * moment) / moment : 0;
  out.sink = down ? -.235 * Math.tanh(down) : 0;
  out.rx = angle * y;
  out.rz = angle * x;
  return out;
}

function flight(g) {
  const { house, ids, z0, z1 } = g;
  const x = midX(g), y = midY(g);
  const size = Math.max(g.x1 - g.x0, g.y1 - g.y0);
  // 地表、水体、岸线和岩层是一整块底座，公共边在任何时刻都吻合。
  if (!g.landmark) {
    for (const id of ids) if (land.has(id)) return plate;
    if (size > SIDE / 2 && z1 <= 0 && ids.has('rock')) return plate;
    if (ids.size === 1 && ids.has('rock_garden')) return plate;
  }

  const wave = clamp(.5 + (x - y) / 40);
  if (house) {
    const base = .10 + .45 * clamp(.5 + (midX(house) - midY(house)) / 26);
    // 屋顶的烟囱和空调跟着屋顶，避免从已经合上的楼板穿过。
    if (z0 >= house.eaves - .18) return drop(base + .82);
    const level = clamp((z0 - house.z0) / Math.max(1, house.z1 - house.z0));
    // 同层的窗、家具和墙面一起到，楼板先行一小步。
    const start = base + .68 * Math.round(level * 6) / 6;
    for (const id of ids) if (foot.has(id)) return drop(start);
    return drop(start + .085);
  }
  if (g.landmark) return drop(.78 + .38 * wave);
  if (ids.has('hull')) return drop(1.91);
  // 铺在地面上的成片花草随底座落下，不让细碎的花叶在空中散开。
  if (g.leaves && ids.has('leaf_dark') && (Math.max(size, z1 - z0) < 1.3 || size > 6)) return plate;
  if (size > 6 || (ids.has('stone_wall') && ids.has('paving_plaza')) || ids.has('track_red') || ids.has('bridge_stone')) {
    return drop(.06 + .14 * wave);
  }
  // 树木分批落下，避免满屏同时移动。
  const row = Math.round(wave * 8) / 8;
  if (g.leaves) return drop(1.04 + .84 * row);
  return drop((z1 - z0 > 2.6 ? .88 : 1.16) + .71 * row);
}

// 新的一件事随 .62 秒的走近镜头落定。最后一次小幅回弹在镜头停下前结束。
export const ARRIVAL = .61;
export function arrivalHeight(age) {
  if (age < 0 || age >= ARRIVAL) return 0;
  if (age <= .46) {
    const u = age / .46;
    return 3.1 * (1 - u * u);
  }
  const contact = (age - .46) / (ARRIVAL - .46);
  return .094 * 4 * contact * (1 - contact);
}
