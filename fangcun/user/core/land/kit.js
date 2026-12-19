// 几种地形共用的零件：开头和收尾、地面、溪和跌水、底座边上的瀑布、池塘、海、底座上沿的石块、树、撒点。
// 地形自己只管大轮廓（哪里高、哪里是水、各部分在哪），零件都从这里拿。
import { Builder } from '../geom.js';
import * as L from '../library.js';
import { MATERIALS } from '../materials.js';
import { noise2 } from '../rng.js';
import { SIDE, TILE } from '../rules.js';
import { background, makeContext, plinth, strata, TOP_LAYERS, worldSeed } from '../scene.js';
import { makeCoast } from '../place/coast.js';
import { polyDist, resample, segDist, smooth } from '../place/util.js';

export const T = TILE, H = SIDE / 2, SEA = -0.1;
export { TOP_LAYERS };

/** 事情的标题太长，报告里只用括号和冒号前面那一截。 */
export const label = (x) => (x?.title ? x.title.split(/[（(：:，,]/)[0].trim().slice(0, 16) : x?.key || '');

// ---------------------------------------------------------------- 开头、收尾

/** 种子：同一份数据每次一样。 */
export const seedOf = (world) => worldSeed(world);
/** sea：顶面有海（底座最上两层不画，由地面的剖面接上）；seaAt(side, u)：这一段侧面是海，石子不放。 */
export function begin(world, { logo = null, items = new Map() } = {}, { sea = false, seaAt = null } = {}) {
  const seed = worldSeed(world), b = new Builder({ seed }), lines = [];
  const ctx = makeContext(b, seed, { logo, items }, lines);
  plinth(b, ctx, sea ? { skipTop: true, skipPebble: (side, u, z) => z > -TOP_LAYERS - 0.1 && (!seaAt || seaAt(side, u)) } : {});
  // 保留面号和随机序列，供平面版、物件拾取和拼装共用。立体版只替换这些底座片段。
  b.rim = { seed, bands: [[0, b.M.length]], outlets: [] };
  return { seed, b, ctx, lines };
}

export function end(b, lines) {
  const occ = { min: [...b.min], max: [...b.max] };
  background(b);
  return { scene: { ...b.finish(), rim: b.rim }, occluders: occ, lines };
}

// ---------------------------------------------------------------- 地面

/** 地面上常用的几种自定义材质：浅一点的草、带雪线的山（peak 是山高）。 */
export function groundMaterials(b, { peak = 0 } = {}) {
  b.custom.leaf_light_ground = { ...MATERIALS.grass, id: 'leaf_light_ground', c: '#9CCB72' };
  if (peak) b.custom.mountain_scene = { ...MATERIALS.mountain, id: 'mountain_scene', pat: { ...MATERIALS.mountain.pat, z0: T, peak } };
}
export const grassAt = (x, y, seed) => (noise2(x * 0.6, y * 0.6, seed + 11) > 0.7 ? 'leaf_light_ground' : 'grass');

/** 一整张高度场。height(x, y) 是相对底座顶面的高度；ground、cut 按位置挑材质；mats 是 ground、cut 里会用到的材质。 */
export function terrain(b, { height, ground, cut, base = 0, mats = [], n = 96 }) {
  const lookup = (id) => b.custom[id] || MATERIALS[id];
  b.custom.terrain = { id: 'terrain', c: '#8CC26A', pat: { t: 'terrain', fn: ground, lookup }, ground: true };
  b.custom.terrain_cut = { id: 'terrain_cut', c: '#9A6440', pat: { t: 'terrain', fn: strata(cut, T), lookup } };
  for (const id of new Set([...mats, 'rock', 'mrock_cut'])) b.mat(id);
  b.object(() => b.heightfield(-H, -H, H, H, n, n, (x, y) => T + height(x, y), 'terrain', { base, skirt: 'terrain_cut' }));
  return (x, y) => T + height(x, y);
}

/** 把 h 往一块平台（{x, y, w, d, h}）上压平，边上 0.7 米过渡。 */
export function flatten(h, x, y, pads) {
  for (const l of pads) {
    const dx = Math.max(Math.abs(x - l.x) - l.w / 2, 0), dy = Math.max(Math.abs(y - l.y) - l.d / 2, 0), k = 1 - smooth(0.05, l.edge ?? 0.7, Math.hypot(dx, dy));
    h = h * (1 - k) + l.h * k;
  }
  return h;
}

// ---------------------------------------------------------------- 溪、跌水、底座边的瀑布、池塘

/** 溪：控制点 [[x, y], ...] → 每 0.3 米一个点 [x, y, h]。高度顺着地走，往下游只降不升，降得急的地方攒成一道跌水；进了水（wet）就是水面 level。 */
export function routeCreek(ctl, groundH, { level = -0.12, wet = () => false } = {}) {
  const pts = resample(ctl.map(([x, y]) => [x, y, 0]), 0.3);
  let h = Infinity, acc = 0, inWater = false;
  for (const p of pts) {
    inWater = inWater || wet(p[0], p[1]);
    const g = inWater ? level : Math.max(level, groundH(p[0], p[1]) - 0.15);
    if (h === Infinity || g < h - 0.38) { h = g; acc = 0; } else if (g < h) { acc += h - g; if (acc > 0.3) { h = g; acc = 0; } }
    p[2] = h;
  }
  // 圆一下急转弯和跌水的肩部。挖床、铺水共用这条线，转弯处的水也盖住溪床。
  return pts.map((p, i) => i === 0 || i === pts.length - 1 ? p :
    p.map((v, k) => 0.6 * v + 0.2 * (pts[i - 1][k] + pts[i + 1][k])));
}
/** 在高度 h 上挖出溪床。 */
export function carve(h, x, y, creek, { inner = 0.22, outer = 0.7, depth = 0.1 } = {}) {
  if (!creek) return h;
  const [d, hc] = polyDist(x, y, creek);
  return Math.min(h, hc - depth + smooth(inner, outer, d) * 4);
}
// 石头的位置和这段溪的流向留给水面。岸边零碎的小石和溪中的大石都用实际半径。
export function streamStone(b, creek, i, x, y, radius) {
  const a = creek[i - 1] || creek[i], c = creek[i + 1] || creek[i];
  const dx = c[0] - a[0], dy = c[1] - a[1], length = Math.hypot(dx, dy);
  if (length > 0) b.custom.brook.stones.push({ x, y, radius, dx: dx / length, dy: dy / length });
}

/** 水沿河道走。两段共用同一个断面，转角不会漏出一条缝。石砌河道沿用原宽，天然溪岸有浅滩和苔石。 */
export function drawCreek(b, creek, width = 0.5, { canal = false, banks = null } = {}) {
  if (creek.length < 2) return;
  // 和材质的面按同一顺序写入。一个世界可以有好几股水，各自从源头算起。
  const water = b.custom.brook ??= { id: 'brook', c: '#54ABB2', water: true, ground: true, opacity: 0.84, flow: [], stones: [] };
  const start = b.M.length;
  let last, along = 0;
  b.object(() => {
    for (let i = 0; i < creek.length; i++) {
      const [x, y, h] = creek[i], a = creek[i - 1] || creek[i], z = T + h + 0.03;
      const next = creek[i + 1] || creek[i], dx = next[0] - a[0], dy = next[1] - a[1];
      const len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
      const f = width * (canal ? 0.5 : 0.62 + 0.06 * Math.sin(0.67 * i) + 0.04 * Math.sin(0.31 * i));
      const l = [x - nx * f, y - ny * f, z], r = [x + nx * f, y + ny * f, z];
      const slope = a[2] - next[2], hyp = Math.hypot(len, slope);
      const n = [ny * slope / hyp, -nx * slope / hyp, len / hyp], m = b.mat('brook');
      if (last) {
        const d = Math.hypot(x - a[0], y - a[1]), fall = Math.max(0, a[2] - h), span = Math.hypot(d, fall) || 1;
        // 急坡水纹拉长，跌水的亮丝顺坡延伸。法线也顺着水面转过去。
        const v = along + span / (1 + 1.35 * fall / span);
        b.tri(last.l, l, r, m, last.n, n, n);
        b.tri(last.l, r, last.r, m, last.n, n, last.n);
        water.flow.push(0, along, 0, v, 1, v, 0, along, 1, v, 1, along);
        along = v;
      }
      last = { l, r, n };
      if (!banks || i < 2 || i >= creek.length - 2) continue;
      // 苔石疏密不均，留出几段看得见浅滩的岸。
      for (const side of [-1, 1]) {
        if (banks() < 0.61) continue;
        const d = side * f * (0.9 + 0.32 * banks()), px = x + nx * d, py = y + ny * d;
        const size = 0.092 + banks() * 0.13;
        streamStone(b, creek, i, px, py, size);
        b.sphere(px, py, z - 0.052, size, banks.pick(['rock_garden', 'stone_rim', 'mrock']),
          { sx: 1.04 + banks() * 0.42, sy: 0.93, sz: 0.7 + banks() * 0.3, segs: 7, rings: 4 });
        if (banks() < 0.55) continue;
        b.sphere(px, py, z - 0.04 + size * 0.46, size * 0.81, 'moss', { sx: 1.2, sy: 0.9, sz: 0.48, segs: 6, rings: 3 });
        for (let n = 0; n < 4; n++) {
          const a = banks() * Math.PI * 2, ux = Math.cos(a), uy = Math.sin(a), w = 0.015 + banks() * 0.021;
          const tx = px + nx * side * 0.13 + 0.052 * ux, ty = py + ny * side * 0.13 + 0.052 * uy;
          b.tri([tx - uy * w, ty + ux * w, z], [tx + uy * w, ty - ux * w, z],
            [tx + ux * 0.12, ty + uy * 0.12, z + 0.12 + banks() * 0.19], n % 2 ? 'leaf_light' : 'leaf', [ux * 0.6, uy * 0.6, 0.8]);
        }
      }
    }
  });
  if (along > 3.5) {
    // 风景也可以走近，独立于事情。取中游的水面做镜头落点。
    const [x, y, h] = creek[Math.floor(creek.length * 0.43)];
    b.tag(start, null, canal ? 'canal' : 'creek', { scenery: true, focus: [x, y, T + h], angle: -20 });
  }
}

/** 破边：水从底座边上泻下去。side 'front' 在 y = -H、x = u 处；'right' 在 x = H、y = u 处。 */
export function edgeFall(b, side, u, zTop, { w = 1.0 } = {}) {
  const front = side === 'front', width = front ? w : w * 0.64, drop = zTop + 3.58;
  const first = b.M.length;
  b.object(() => b.at(front ? u : H, front ? -H : u, 0, front ? 0 : 90, () => {
    // 局部 -y 向外。等时取样，越过边沿先向外探、再加速下落，水帘渐薄。
    const rim = (s) => {
      const x = width * (0.5 - 0.045 * s), y = 0.05 - s * (1.04 - 0.49 * s), z = zTop - drop * s * s;
      const a = Math.atan2(2 * drop * s, 1.04 - 0.98 * s), n = [0, -Math.sin(a), Math.cos(a)];
      const d = 0.12 - 0.07 * s;
      return { l: [-x, y, z], r: [x, y, z], n, bl: [-x, y - d * n[1], z - d * n[2]], br: [x, y - d * n[1], z - d * n[2]] };
    };
    let a = rim(0);
    for (let i = 1; i <= 10; i++) {
      const c = rim(i / 10);
      b.tri(c.l, c.r, a.r, 'edge_fall', c.n, c.n, a.n);
      b.tri(c.l, a.r, a.l, 'edge_fall', c.n, a.n, a.n);
      b.quad(c.r, c.br, a.br, a.r, 'edge_fall', [1, 0, 0]);
      b.quad(c.bl, c.l, a.l, a.bl, 'edge_fall', [-1, 0, 0]);
      a = c;
    }
    const pool = [[-0.63, -0.02], [-0.9, -0.48], [-0.86, -1.26], [-0.52, -1.85], [-0.12, -2],
      [0.46, -1.87], [0.78, -1.38], [0.8, -0.64], [0.63, -0.02]];
    b.extrude(pool.map(([x, y]) => [x * w, y]), 'z', -3.6, -3.58, 'fall_pool');
    for (let i = 0; i < 10; i++) {
      const x = width * ((i % 5) * 0.22 - 0.44 + (i < 5 ? 0 : 0.06));
      b.sphere(x, i < 5 ? -0.51 : -0.73, -3.53, 0.14 + (i * 3 % 5) * 0.018, 'froth', { sz: i < 5 ? 0.86 : 0.56, segs: 7, rings: 4 });
    }
  }));
  b.rim.bands.push([first, b.M.length]);
  b.rim.outlets.push({ s: front ? 0 : 1, u, width, z: zTop });
  b.actor('spray', { at: front ? [u, -H - 0.5, -3.5] : [H + 0.5, u, -3.5], count: 22, front, width, zTop });
}

/** 池塘：一块椭圆的水面、荷叶、芦苇、池边石、锦鲤。p = { x, y, rx, ry, level }；skip(x, y) 的地方不放荷叶和石头。 */
export function pondBed(h, x, y, p) {
  const pr = Math.hypot((x - p.x) / p.rx, (y - p.y) / p.ry);
  return pr < 1.3 ? Math.min(h, p.level - 0.45 * (1 - Math.min(1, pr * pr)) + smooth(0.88, 1.3, pr) * 4 - 0.02) : h;
}
export function pond(b, ctx, p, zAt, { skip = () => false, koi = 4, outlet = null } = {}) {
  const start = b.M.length;
  const rl = ctx.rand(`pond:${p.x}:${p.y}`);
  b.object(() => {
    const pts = [];
    for (let k = 0; k < 32; k++) { const a = (k / 32) * Math.PI * 2; pts.push([p.x + Math.cos(a) * p.rx * 1.04, p.y + Math.sin(a) * p.ry * 1.04]); }
    b.extrude(pts, 'z', T + p.level - 0.02, T + p.level + 0.02, 'water');
    for (let k = 0; k < 8; k++) {
      const a = rl() * Math.PI * 2, d = 0.3 + rl() * 0.55, x = p.x + Math.cos(a) * p.rx * d, y = p.y + Math.sin(a) * p.ry * d;
      if (skip(x, y)) continue;
      // 荷叶微微翘边，留一道缺口。花瓣朝外铺一圈，中心再立一圈。
      const rad = 0.18 + rl() * 0.12, z = T + p.level + 0.035;
      const rim = i => [x + Math.cos(a + i * 0.5) * rad, y + Math.sin(a + i * 0.5) * rad,
        z + (0.031 + 0.016 * Math.cos(2 * i + a))];
      for (let i = 0; i < 12; i++) b.tri([x, y, z], rim(i), rim(i + 1), 'lotus', [0, 0, 1]);
      if (k % 3 === 0) {
        for (let i = 0; i < 9; i++) {
          const ang = i * 2.4, d = i < 6 ? 0.081 : 0.042, high = i < 6 ? 0.047 : 0.079;
          const dx = Math.cos(ang), dy = Math.sin(ang);
          b.quad([x, y, z], [x + dx * d - dy * 0.037, y + dy * d + dx * 0.037, z + high],
            [x + dx * d * 1.7, y + dy * d * 1.7, z + high * 1.95],
            [x + dx * d + dy * 0.037, y + dy * d - dx * 0.037, z + high],
            i < 6 ? 'lotus_pink' : 'blossom_light', [-dx * 0.6, -dy * 0.6, 0.8]);
        }
        b.sphere(x, y, z + 0.09, 0.035, 'flower_yellow', { segs: 6, rings: 3 });
      }
    }
    for (let k = 0; k < 12; k++) {
      const a = Math.PI * (0.55 + k * 0.08) + rl() * 0.05, x = p.x + Math.cos(a) * p.rx * 1.02, y = p.y + Math.sin(a) * p.ry * 1.02;
      if (!skip(x, y)) b.cyl(x, y, T + p.level - 0.05, 0.025, 0.6 + rl() * 0.4, 'leaf_dark', { r2: 0.01, sides: 4 });
    }
    for (let k = 0; k < 18; k++) {
      const a = (k / 18) * Math.PI * 2 + rl() * 0.2, x = p.x + Math.cos(a) * p.rx * 1.08, y = p.y + Math.sin(a) * p.ry * 1.08;
      if (skip(x, y) || (outlet && Math.hypot(x - outlet[0], y - outlet[1]) < 0.9)) continue;
      b.sphere(x, y, zAt(x, y) + 0.05, 0.16 + rl() * 0.14, 'rock_garden', { sx: 1.3, sz: 0.6, segs: 8, rings: 5 });
    }
  });
  b.tag(start, null, 'pond', { scenery: true, angle: -24 });
  if (koi) b.actor('koi', { at: [p.x, p.y, T + p.level - 0.09], rx: p.rx * 0.55, ry: p.ry * 0.5, pool: [p.rx, p.ry], count: koi });
}

// ---------------------------------------------------------------- 海

/** 沿岸铺一条窄浪花。海湾从前沿走到右沿，港口从左走到右，岛和礁石逆时针绕，海都在右手边。 */
export function shoreFoam(b, loops, level) {
  b.object(() => {
    for (const loop of loops) {
      const last = loop.length - 1;
      if (last < 1) continue;
      const closed = Math.hypot(loop[0][0] - loop[last][0], loop[0][1] - loop[last][1]) < 1e-6;
      // 两段交界处用同一条法线，涨退时转角也接得上。
      const edges = loop.map(([x, y], i) => {
        const prev = loop[i - 1] || loop[closed ? last - 1 : 0], next = loop[i + 1] || loop[closed ? 1 : last];
        const dx = next[0] - prev[0], dy = next[1] - prev[1], l = Math.hypot(dx, dy) || 1;
        const at = (d) => [x + dy / l * d, y - dx / l * d, level + 0.012];
        return [at(0.12), at(0.28)];
      });
      for (let i = 0; i < last; i++) {
        const [nearA, farA] = edges[i], [nearB, farB] = edges[i + 1];
        b.quad(nearA, nearB, farB, farA, 'foam', [0, 0, 1]);
      }
    }
  });
}

/**
 * 海：coast = { poly（海水那一块的平面多边形）, loops（海岸线，几条折线）, signed(x, y)（到岸的距离，海里为负） }。
 * 海水从 base 到海面；沿岸一圈浪花；靠近底座前、右两个剖面的海底多放珊瑚和海草，从侧面看得见；几条小鱼。
 */
export function seaBody(b, ctx, { coast, zAt, base = -TOP_LAYERS, avoid = () => false }) {
  const zl = T + SEA, rs = ctx.rand('sea');
  b.object(() => b.extrude(coast.poly, 'z', base + 0.01, zl, 'sea'));
  shoreFoam(b, coast.loops, zl);
  const corals = ['coral', 'coral_yellow', 'coral_purple'];
  b.object(() => {
    let n = 0;
    for (let tries = 0; tries < 1600 && n < 48; tries++) {
      const x = -H + 0.35 + rs() * (SIDE - 0.7), y = -H + 0.35 + rs() * (SIDE - 0.7);
      if (coast.signed(x, y) > -0.8 || avoid(x, y)) continue;
      const edge = Math.min(H - x, y + H);
      if (rs() > 0.25 + 0.75 * (1 - Math.min(1, edge / 3.0))) continue;
      const z = zAt(x, y) - 0.03, k = rs(), col = corals[Math.floor(rs() * 3)];
      b.at(x, y, z, { rot: rs() * 360 }, () => {
        if (k < 0.45) {
          for (let j = 0; j < 6; j++) {
            const a = (j / 6) * Math.PI * 2, dd = j ? 0.09 + rs() * 0.08 : 0, h = 0.22 + rs() * 0.3;
            b.cyl(Math.cos(a) * dd, Math.sin(a) * dd, 0, 0.035, h, col, { r2: 0.025, sides: 5 });
            b.sphere(Math.cos(a) * dd, Math.sin(a) * dd, h, 0.05, col, { segs: 5, rings: 3 });
          }
        } else if (k < 0.65) b.sphere(0, 0, 0.08, 0.2 + rs() * 0.12, col, { sz: 0.65, segs: 9, rings: 5 });
        else if (k < 0.8) b.extrude([[-0.02, 0], [0.02, 0], [0.24, 0.3], [0.1, 0.46], [-0.12, 0.44], [-0.24, 0.26]], 'y', -0.015, 0.015, col);
        else for (let j = 0; j < 3; j++) {
          const ox = (rs() - 0.5) * 0.25, oy = (rs() - 0.5) * 0.25, h = 0.45 + rs() * 0.4;
          for (let q = 0; q < 6; q++) b.sphere(ox + Math.sin(q * 1.3 + j) * 0.03, oy, (q / 6) * h, 0.045, 'seaweed', { sx: 0.7, sz: 1.6, segs: 5, rings: 3 });
        }
      });
      n++;
    }
  });
  const paths = [];
  for (let tries = 0; tries < 500 && paths.length < 9; tries++) {
    const x = -H + 1 + rs() * (SIDE - 2), y = -H + 1 + rs() * (SIDE - 2), r = 0.5 + rs() * 0.9;
    if (coast.signed(x, y) > -(r + 0.6) || avoid(x, y)) continue;
    const floor = zAt(x, y);
    if (zl - floor < 0.45) continue;
    paths.push([x, y, floor + 0.2 + rs() * (zl - floor - 0.45), r]);
  }
  if (paths.length) b.actor('fish', { paths, count: paths.length });
}

/** 岛的形状：椭圆，边上带一点起伏。d(x, y) 是归一化的距离（1 是岸线），loop 是岸线（逆时针，闭合）。 */
export function blob(seed, cx, cy, rx, ry, { wob = 0.14, tag = 61 } = {}) {
  const W = (t) => 1 + wob * (noise2(Math.cos(t) * 1.3 + 3, Math.sin(t) * 1.3 + 3, seed + tag) - 0.5) * 2;
  const d = (x, y) => { const u = (x - cx) / rx, v = (y - cy) / ry; return Math.hypot(u, v) / W(Math.atan2(v, u)); };
  const loop = [];
  for (let k = 0; k <= 96; k++) { const t = (k / 96) * Math.PI * 2, w = W(t); loop.push([cx + rx * w * Math.cos(t), cy + ry * w * Math.sin(t)]); }
  return { d, loop, cx, cy, rx, ry };
}

// ---------------------------------------------------------------- 底座上沿的石块

/** 前沿（y = -H）和右沿（x = H）一圈大小不一的石块，有的上面长灌木。skip(side, u) 为真的地方空出来（瀑布、海）。 */
export function rim(b, rand, zAt, skip = () => false) {
  const first = b.M.length;
  // 前、右两边照各个地形的规矩留缺口（瀑布、海）；后、左两边是世界转过来才看得见的，地在水下的地方不放
  for (const side of ['front', 'right', 'back', 'left']) {
    let u = -H + 0.3;
    while (u < H - 0.3) {
      const w = 0.6 + rand() * 0.6, c = u + w / 2;
      const x = side === 'right' ? H - 0.32 : side === 'left' ? -H + 0.32 : c, y = side === 'front' ? -H + 0.32 : side === 'back' ? H - 0.32 : c;
      if (side === 'front' || side === 'right' ? !skip(side, c) : zAt(x, y) - T > -0.02) {
        const zz = zAt(x, y);
        b.object(() => b.at(x, y, zz - 0.15, { rot: (side === 'right' || side === 'left' ? 90 : 0) + (rand() - 0.5) * 16 }, () => {
          b.box(-w / 2, -0.32, 0, w / 2, 0.32, 0.35 + rand() * 0.3, 'stone_rim');
          if (rand() < 0.55) L.bush(b, 0.2 + rand() * 0.12, 3, rand);
        }));
      }
      u += w + 0.04;
    }
  }
  b.rim.bands.push([first, b.M.length]);
}

// ---------------------------------------------------------------- 树和撒点

/** 一棵树。kind：round 圆冠、blossom 开花、cypress 柏树、birch 白桦、pine 松、snowpine 雪松、palm 棕榈、willow 柳、fruit 果树。 */
export function tree(b, x, y, z, kind, rand, s = 1) {
  b.object(() => b.at(x, y, z, () => {
    if (kind === 'pine' || kind === 'snowpine') L.pine(b, (1.5 + rand() * 1.1) * s, kind === 'snowpine');
    else if (kind === 'palm') b.at(0, 0, 0, { rot: rand() * 360 }, () => L.palm(b, (3.0 + rand() * 0.9) * s, rand));
    else if (kind === 'willow') L.willow(b, (3.0 + rand() * 0.6) * s, rand);
    else if (kind === 'fruit') {
      L.tree(b, (2.0 + rand() * 0.4) * s, 0.95 * s);
      for (let k = 0; k < 9; k++) { const a = rand() * Math.PI * 2, r = (0.45 + rand() * 0.4) * s; b.sphere(Math.cos(a) * r, Math.sin(a) * r, (1.3 + rand() * 0.8) * s, 0.07, k % 3 ? 'fruit' : 'fruit_red', { segs: 6, rings: 4 }); }
    } else L.treeOf(b, kind, (2.0 + rand() * 0.8) * s, (0.9 + rand() * 0.2) * s, rand);
  }));
}

/** 在 box = [x0, y0, x1, y1] 里撒 n 个点，彼此至少隔 gap，ok(x, y) 为真才要。taken 里的点也算（会往里加）。 */
export function scatter(rand, { n, box, gap = 1.0, ok = () => true, taken = [], tries = 4000 }) {
  const out = [];
  for (let t = 0; t < tries && out.length < n; t++) {
    const x = box[0] + rand() * (box[2] - box[0]), y = box[1] + rand() * (box[3] - box[1]);
    if (!ok(x, y) || taken.some(([a, c]) => Math.hypot(x - a, y - c) < gap)) continue;
    out.push([x, y]); taken.push([x, y]);
  }
  return out;
}

/** 到折线的距离（只要距离）。 */
export const distTo = (x, y, pts) => { let best = Infinity; for (let i = 0; i + 1 < pts.length; i++) best = Math.min(best, segDist(x, y, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1])[0]); return best; };

/** 占地：后面撒树撒花时绕开。 */
export function claims() {
  const list = [];
  return {
    list,
    add(x, y, w, d, why = '') { list.push({ x0: x - w / 2, y0: y - d / 2, x1: x + w / 2, y1: y + d / 2, why }); },
    free(x, y, r = 0) { return !list.some((c) => x > c.x0 - r && x < c.x1 + r && y > c.y0 - r && y < c.y1 + r); },
  };
}

// ---------------------------------------------------------------- 右前角的海湾（海边那件不是最大的那件时用）

/** 海湾：海岸线从底座前沿弯到右沿，海占右前角。size 是海边那件大事的层数。 */
export function bay(seed, size) {
  const c = makeCoast(seed, size);
  return { ...c, loops: [c.pts], seaAt: (side, u) => (side === 'front' ? u > c.frontX - 0.6 : u < c.rightY + 0.6) };
}
/** 在高度 h 上挖出海湾：海里越往外越深，岸上是一道缓缓的沙滩。 */
export function bayBed(h, x, y, coast, seed) {
  const d = coast.signed(x, y);
  if (d < 0) return Math.min(h, SEA - 0.22 - 0.95 * smooth(0, 3.4, -d) + (noise2(x * 0.7, y * 0.7, seed + 43) - 0.5) * 0.25);
  return Math.min(h, SEA + 0.05 + 0.4 * smooth(0, 2.6, d) + smooth(2.2, 4.8, d) * 4);
}
/** 海湾的地面：海底由浅到深，岸边一道沙滩。不在海边时返回 null。 */
export function bayGround(x, y, coast, seed) {
  const d = coast.signed(x, y);
  if (d < 0.05) return d > -0.9 ? 'sea_floor' : d > -2.4 + (noise2(x * 0.6, y * 0.6, seed + 46) - 0.5) * 0.8 ? 'sea_floor_mid' : 'sea_floor_deep';
  if (d < 2.3 + (noise2(x * 0.7, y * 0.7, seed + 44) - 0.5) * 0.9) return 'sand';
  return null;
}
export const BAY_MATS = ['sea_floor', 'sea_floor_mid', 'sea_floor_deep', 'sand', 'soil_b'];

/** 破边：几棵树种在底座上沿，树冠探出底座外。spots = [[x, y, kind], ...]，skip(x, y) 为真的不种。 */
export function edgeTrees(b, zAt, rand, spots, skip = () => false) {
  let n = 0;
  for (const [x, y, kind] of spots) { if (skip(x, y)) continue; tree(b, x, y, zAt(x, y) + 0.1, kind, rand); n++; }
  return n;
}

/**
 * 一条从左沿到右沿的岸线，岸线前面（-y 那边）全是海。pts = [[x, y], ...]（x 从 -H 到 H）。
 * 返回和 bay() 一样的东西：poly（海水那一块）、loops（岸线）、signed（到岸的距离，海里为负）、seaAt（侧面哪段是海）。
 */
export function shore(seed, ctl) {
  const pts = resample(ctl.map(([x, y]) => [x, y, 0]), 0.4).map(([x, y], i, a) => {
    if (i === 0 || i === a.length - 1) return [x, y];
    return [x, y + (noise2(x * 0.45, 2.3, seed + 71) - 0.5) * 0.7];
  });
  const e = 0.01, poly = [[-H - e, -H - e], [H + e, -H - e], [H + e, pts[pts.length - 1][1]], ...[...pts].reverse(), [-H - e, pts[0][1]]];
  const yAt = (x) => { for (let i = 0; i + 1 < pts.length; i++) if (x >= pts[i][0] && x <= pts[i + 1][0]) { const t = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0] || 1); return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t; } return x < pts[0][0] ? pts[0][1] : pts[pts.length - 1][1]; };
  const dist = (x, y) => { let best = Infinity; for (let i = 0; i + 1 < pts.length; i++) best = Math.min(best, segDist(x, y, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1])[0]); return best; };
  const signed = (x, y) => (y < yAt(x) ? -dist(x, y) : dist(x, y));
  return { pts, poly, loops: [pts], signed, yAt, seaAt: (side, u) => (side === 'front' ? true : u < pts[pts.length - 1][1] + 0.6) };
}
