// 只在 ?grow=1 时做一次。按建造时的物件分组，合批后同一件积木仍然整块移动。
// 记录的是中心、出发时间和离终点的偏移、飞行时长，坐标换成 B 的 y 朝上。
import { BASE, SIDE } from '../core/rules.js';

const buildings = new Set(['cottage', 'house', 'flat', 'shop', 'office', 'studio', 'greenhouse']);
const foot = new Set(['floor_wood', 'floor_tile', 'paving_plaza']);
const cap = new Set(['roof_red', 'roof_grey', 'membrane']);
const land = new Set(['soil_a', 'terrain', 'sea', 'coral', 'foam', 'water', 'brook', 'waterfall', 'edge_fall', 'stone_rim']);
const plate = [0, -BASE / 2, 0, 0, 0, -2.1, 0, .34];
const box = () => ({ x0: Infinity, y0: Infinity, z0: Infinity, x1: -Infinity, y1: -Infinity, z1: -Infinity });
const clamp = x => Math.min(1, Math.max(0, x));
const midX = g => (g.x1 + g.x0) / 2, midY = g => (g.y1 + g.y0) / 2;

// 同一个 object 有时画了好几层楼和一整个屋顶。只在这些外壳里按层分件，
// 一段连续同材质的几何体总是一起走，避免把盒子的顶面和侧面拆开。
export function growthPlan({ count, pos, mat, materials, obj, features = [] }) {
  const houses = new Map(), shells = new Set(), landmarks = new Set();
  for (const f of features) {
    if (f.kind === 'landmark') {
      for (let i = f.start; i < f.end; i++) landmarks.add(obj[i]);
    }
    if (!buildings.has(f.kind)) continue;
    const h = { ...box(), eaves: Infinity };
    for (let i = f.start; i < f.end; i++) {
      if (obj[i]) houses.set(obj[i], h);
      const roof = cap.has(materials[mat[i]].id);
      if (roof) shells.add(obj[i]);
      for (let j = 9 * i; j < 9 * i + 9; j += 3) {
        h.x0 = Math.min(h.x0, pos[j]); h.x1 = Math.max(h.x1, pos[j]);
        h.y0 = Math.min(h.y0, pos[j + 1]); h.y1 = Math.max(h.y1, pos[j + 1]);
        h.z0 = Math.min(h.z0, pos[j + 2]); h.z1 = Math.max(h.z1, pos[j + 2]);
        if (roof) h.eaves = Math.min(h.eaves, pos[j + 2]);
      }
    }
  }
  const pieces = new Map(), owner = new Uint32Array(count);
  let free = 0;
  for (let i = 0, end; i < count; i = end) {
    if (!obj[i] && (!i || obj[i - 1])) free--;
    const id = obj[i] || free, house = houses.get(id), m = materials[mat[i]];
    end = i + 1;
    while (end < count && obj[end] === obj[i] && mat[end] === mat[i]) end++;
    let key = id, roof = false;
    if (house && shells.has(id)) {
      let bottom = Infinity;
      for (let j = 9 * i + 2; j < 9 * end; j += 3) bottom = Math.min(bottom, pos[j]);
      // 山墙、檐口、瓦和烟囱合成整块屋顶。
      roof = bottom >= house.eaves - .18;
      key = id + '/' + (roof ? 'roof' : Math.floor((bottom - house.z0 + .3) / 2.4));
    } else if (house && foot.has(m.id)) key = id + '/floor';
    let g = pieces.get(key);
    if (!g) {
      g = { ...box(), id: pieces.size, house, roof, landmark: landmarks.has(id), ids: new Set() };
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
  const moves = Array.from(pieces.values(), flight);
  return i => moves[owner[i]];
}

function flight(g) {
  const { house, roof, ids, z0, z1 } = g;
  const x = midX(g), y = midY(g), z = (z0 + z1) / 2;
  const size = Math.max(g.x1 - g.x0, g.y1 - g.y0);
  // 地表、水体、岸线和岩层是一整块底座，公共边在任何时刻都吻合。
  if (!g.landmark) {
    for (const id of ids) if (land.has(id)) return plate;
    if (size > SIDE / 2 && z1 <= 0 && ids.has('rock')) return plate;
    if (ids.size === 1 && ids.has('rock_garden')) return plate;
  }

  const radius = Math.hypot(x, y), az = Math.atan2(y, x);
  const beat = .5 + .5 * Math.sin(1.49 * x + .71 * y + z * 2.3);
  function from(angle, distance, height, start, duration) {
    // 越高的楼越贴近原高度滑入，避免顶楼先飞出画面。
    const edge = Math.hypot(Math.max(-g.x0, g.x1), Math.max(-g.y0, g.y1));
    const high = clamp((z1 - 7) / 7);
    distance = Math.min(distance, Math.max(0, SIDE * .79 - edge)) * (1 - .62 * high);
    const lift = height * (1 - .88 * high);
    return [x, z, -y, start, Math.cos(angle) * distance, lift, -Math.sin(angle) * distance, duration];
  }
  if (house) {
    const hx = midX(house), hy = midY(house);
    const base = .13 + .52 * clamp(.5 + (hx - hy) / 26);
    const floor = clamp((z0 - house.z0) / Math.max(1, house.z1 - house.z0));
    // 同层从四面靠拢，楼板先落，窗框和玻璃一起来，屋顶收尾。
    const dx = x - hx, dy = y - hy;
    const side = Math.abs(dx) + Math.abs(dy) > .7 ? Math.atan2(dy, dx) : Math.atan2(hy, hx);
    if (roof) return from(side - .72, 3.8, 4.6, base + .94, .42);
    if (ids.has('floor_wood') || ids.has('floor_tile') || ids.has('paving_plaza'))
      return from(side - .68, 4.6, 1.9, base + .68 * floor, .39);
    const trim = ids.has('glass') || ids.has('glass_warm') || ids.has('greenhouse_glass');
    const delay = base + .68 * floor + (size > 3 ? .095 : trim ? .36 : .22) + .06 * beat;
    const angle = size > 3 ? side + (g.id % 2 ? .77 : -.77) : side;
    return from(angle, size > 3 ? 5.7 : trim ? 3.7 : 2.7, 2.8, delay, .4);
  }
  if (g.landmark) return from(az - .45, 3.6, 3.7, .88 + .48 * beat, .43);
  if ((ids.has('stone_wall') && ids.has('paving_plaza')) || ids.has('track_red') || ids.has('bridge_stone') || size > 6) {
    const spread = g.leaves;
    return from(az, spread ? 0 : 1.6, spread ? .5 : 1.25, (spread ? 1.45 : .16) + .19 * beat, .33);
  }
  // 大件先落，小件沿外围向里收。边缘树木缩短行程，树冠不横穿房子。
  const inward = 1 - clamp(radius / 15);
  const tall = z1 - z0 > 2.6 && !g.leaves;
  if (ids.has('hull')) return from(az + .52, 5.4, 1.25, 1.93, .46);
  const start = (tall ? .74 : g.leaves ? 1.04 : 1.26) + .45 * inward + .27 * beat;
  return from(az + .86 * (beat - .5), 2.8 + 3.9 * inward, tall ? 2.8 : 1.5 + 1.1 * beat, start, .4);
}
