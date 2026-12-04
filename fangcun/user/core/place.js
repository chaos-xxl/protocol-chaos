// 0.2 融合，第二稿：一个地方，竖着叠，不横着分（D-225 读 GPT 三张图得出的做法）。
//   - 一座高台占后左：盖楼的那件大事（街角）站在高台上，楼和楼挨着
//   - 家是嵌在高台正面里的一间剖面房间，门口一块木平台架在池塘上
//   - 山在右后，石头一层层跌下来，地标站在山上的平台里
//   - 一条水：山顶的泉 → 几道跌水 → 石潭（一股从右侧泻下去）→ 溪 → 石拱桥下 → 平台前的池塘 → 底座前沿的缺口泻下去
//   - 连接件：高台的台阶、上山的台阶、石拱桥、踏石小路、栏杆
//   - 植物当胶水：大树罩在楼和山之间，藤从栏杆、女儿墙、石头上垂下来；底座上沿一圈石块，草和灌木漫出去
// 物件和楼还是原来那些（library.js、tones.js、用户写的地标），只换了它们待的地方。
import { Builder } from './geom.js';
import * as L from './library.js';
import { MATERIALS } from './materials.js';
import { noise2 } from './rng.js';
import { floorsFor, SIDE, TILE } from './rules.js';
import { background, makeContext, plinth, worldSeed } from './scene.js';
import { office, shop, studio } from './tones.js';

const T = TILE, H = SIDE / 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const byCount = (parts) => [...parts].sort((a, b) => b.count - a.count);
const has = (part, kind) => !!part?.items?.some((it) => it.kind === kind);

function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1;
  const t = clamp(((px - ax) * dx + (py - ay) * dy) / l2, 0, 1);
  return [Math.hypot(px - (ax + t * dx), py - (ay + t * dy)), t];
}
function polyDist(px, py, pts) {
  let best = Infinity, h = 0;
  for (let i = 0; i + 1 < pts.length; i++) {
    const [d, t] = segDist(px, py, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
    if (d < best) { best = d; h = pts[i][2] + (pts[i + 1][2] - pts[i][2]) * t; }
  }
  return [best, h];
}
function resample(pts, step) {
  const out = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, ay, ah] = pts[i], [bx, by, bh] = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / step));
    for (let k = 0; k < n; k++) { const t = k / n; out.push([ax + (bx - ax) * t, ay + (by - ay) * t, ah + (bh - ah) * t]); }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
function ribbon(b, pts, width, mat, zAt) {
  const m = b.mat(mat);
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
    const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * width / 2, ny = (dx / l) * width / 2;
    const za = zAt(ax, ay, i), zb = zAt(bx, by, i + 1);
    b.quad([ax - nx, ay - ny, za], [bx - nx, by - ny, zb], [bx + nx, by + ny, zb], [ax + nx, ay + ny, za], m, [0, 0, 1]);
  }
}

// ---------------------------------------------------------------- 小零件

/** 一串藤：从 (x, y, z) 往下垂 len 米，叶子一团一团，偶尔开一朵花。 */
function vine(b, x, y, z, len, rand, out = [0, -1]) {
  const n = Math.max(2, Math.round(len / 0.16));
  for (let k = 0; k < n; k++) {
    const t = k / n, sway = Math.sin(t * 3 + x * 2) * 0.05;
    const px = x + out[0] * (0.05 + t * 0.06) + sway, py = y + out[1] * (0.05 + t * 0.06);
    b.sphere(px, py, z - t * len, 0.08 + rand() * 0.05 - t * 0.03, k % 3 === 0 ? 'leaf_dark' : rand() < 0.5 ? 'leaf' : 'moss', { segs: 6, rings: 4 });
    if (rand() < 0.06) b.sphere(px + out[0] * 0.08, py + out[1] * 0.08, z - t * len, 0.05, rand() < 0.5 ? 'flower_pink' : 'flower_white', { segs: 5, rings: 3 });
  }
}

/** 沿一条线挂一排藤（栏杆、女儿墙、石沿）。 */
function vineRow(b, x0, y0, x1, y1, z, rand, { every = 0.45, min = 0.4, max = 1.8, out = [0, -1], skip = () => false } = {}) {
  const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.floor(len / every));
  for (let k = 0; k <= n; k++) {
    const t = (k + rand() * 0.6) / (n + 0.6), x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
    if (skip(x, y) || rand() < 0.3) continue;
    vine(b, x, y, z, min + rand() * (max - min), rand, out);
  }
}

function railing(b, x0, y0, x1, y1, z, { h = 0.85, every = 0.9, mat = 'wood_dark' } = {}) {
  const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(len / every));
  for (let k = 0; k <= n; k++) {
    const x = x0 + ((x1 - x0) * k) / n, y = y0 + ((y1 - y0) * k) / n;
    b.box(x - 0.04, y - 0.04, z, x + 0.04, y + 0.04, z + h, mat);
  }
  const ax = Math.abs(x1 - x0) > Math.abs(y1 - y0);
  if (ax) b.box(Math.min(x0, x1) - 0.05, y0 - 0.05, z + h - 0.05, Math.max(x0, x1) + 0.05, y0 + 0.05, z + h + 0.02, mat);
  else b.box(x0 - 0.05, Math.min(y0, y1) - 0.05, z + h - 0.05, x0 + 0.05, Math.max(y0, y1) + 0.05, z + h + 0.02, mat);
}

/** 一段台阶：沿 +y 往上爬，从 (x, y0, z0) 到 (x, y1, z1)，宽 w。 */
function stairs(b, x, y0, y1, z0, z1, w, mat = 'stp_steps') {
  const n = Math.max(2, Math.round((z1 - z0) / 0.18)), dy = (y1 - y0) / n;
  for (let k = 0; k < n; k++) b.box(x - w / 2, y0 + k * dy, z0 - 0.1, x + w / 2, y1, z0 + ((k + 1) * (z1 - z0)) / n, mat);
}

function stoneLantern(b, lit = true) {
  b.box(-0.18, -0.18, 0, 0.18, 0.18, 0.12, 'stp_col');
  b.cyl(0, 0, 0.12, 0.07, 0.42, 'stp_col', { sides: 6 });
  b.box(-0.2, -0.2, 0.54, 0.2, 0.2, 0.6, 'stp_col');
  b.box(-0.15, -0.15, 0.6, 0.15, 0.15, 0.86, lit ? 'paper_lamp' : 'stp_col');
  b.pyramid(-0.3, -0.3, 0.3, 0.3, 0.86, 0.22, 'stp_col');
  if (lit) b.light(0, 0, 0.75, '#FFC07A', 0.9, 2.2);
}

function hydrangea(b, rand) {
  L.bush(b, 0.3, 4, rand);
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + rand();
    b.sphere(Math.cos(a) * 0.2, Math.sin(a) * 0.2, 0.42 + rand() * 0.15, 0.1, k % 2 ? 'hydrangea' : 'hydrangea_pink', { segs: 6, rings: 4 });
  }
}

function bigTree(b, rand, { h = 6.5, spread = 3.2 } = {}) {
  b.cyl(0, 0, 0, 0.42, h * 0.45, 'trunk', { r2: 0.3, sides: 10 });
  for (const [ax, ay, len] of [[1, 0.2, 1.8], [-0.8, 0.5, 1.6], [0.2, -1, 1.4], [-0.3, 0.9, 1.5]]) {
    const z = h * 0.42, ex = ax * len, ey = ay * len;
    b.extrude([[0, z], [ex * 0.5, z + 0.9], [ex, z + 1.5], [ex + 0.12, z + 1.4], [ex * 0.5 + 0.18, z + 0.7], [0.25, z - 0.1]].map(([u, v]) => [u, v]), 'y', -0.12, 0.12, 'trunk');
  }
  const lobes = 11;
  for (let k = 0; k < lobes; k++) {
    const a = (k / lobes) * Math.PI * 2 + rand() * 0.4, d = spread * (0.35 + rand() * 0.55);
    b.sphere(Math.cos(a) * d, Math.sin(a) * d * 0.9, h * (0.72 + rand() * 0.22), spread * (0.32 + rand() * 0.14), k % 3 === 0 ? 'leaf_dark' : k % 3 === 1 ? 'leaf' : 'leaf_light', { segs: 10, rings: 7, sz: 0.75 });
  }
  b.sphere(0, 0, h * 0.95, spread * 0.5, 'leaf_light', { segs: 10, rings: 7, sz: 0.7 });
}

function archBridge(b, x0, x1, y, z, width, rise, mat = 'bridge_stone') {
  const pts = [], n = 10, len = x1 - x0;
  for (let k = 0; k <= n; k++) { const t = k / n; pts.push([x0 + t * len, z + rise * Math.sin(Math.PI * t) + 0.16]); }
  for (let k = n; k >= 0; k--) { const t = k / n; pts.push([x0 + t * len, z + Math.max(0, rise * Math.sin(Math.PI * t) - 0.06) - (k === 0 || k === n ? 0.08 : 0)]); }
  b.extrude(pts, 'y', y - width / 2, y + width / 2, mat);
  for (const s of [-1, 1]) for (let k = 1; k < n; k += 2) {
    const t = k / n;
    b.box(x0 + t * len - 0.04, y + s * (width / 2 - 0.05) - 0.04, z + rise * Math.sin(Math.PI * t) + 0.16, x0 + t * len + 0.04, y + s * (width / 2 - 0.05) + 0.04, z + rise * Math.sin(Math.PI * t) + 0.42, mat);
  }
}

// ---------------------------------------------------------------- 家：嵌在高台正面里的剖面房间

function homeRoom(b, ctx, region, R, rand) {
  const items = new Set(region.parts.flatMap((p) => (p.items || []).map((it) => it.kind)));
  const placed = new Set();
  const put = (kind, fn) => { if (items.has(kind)) { placed.add(kind); fn(); } };
  const { x0, x1, y0, y1, zf, zc } = R;
  b.object(() => {
    b.box(x0, y0, T, x1, y1, zf, 'floor_wood');
    b.box(x0, y1 - 0.12, zf, x1, y1, zc, 'wall');
    b.box(x0, y0, zf, x0 + 0.12, y1, zc, 'wall_side');
    b.box(x1 - 0.12, y0 + 0.9, zf, x1, y1, zc, 'wall_side');
    b.box(x0 + 0.12, y1 - 0.16, zf, x1, y1 - 0.12, zf + 0.1, 'white');
    b.box(x0 - 0.05, y0 - 0.08, zc - 0.12, x1 + 0.05, y0 + 0.02, zc, 'wood_dark');   // 门楣
  });
  // 左墙：一整面窗（系统窗），两边窗帘；后墙：到顶的柜子；右墙：网络机柜
  put('window_wall', () => b.object(() => {
    b.box(x0 + 0.1, y0 + 1.0, zf + 0.45, x0 + 0.14, y1 - 1.0, zc - 0.35, 'glass_warm');
    for (let k = 0; k <= 4; k++) { const yy = y0 + 1.0 + (k * (y1 - y0 - 2.0)) / 4; b.box(x0 + 0.1, yy - 0.04, zf + 0.45, x0 + 0.18, yy + 0.04, zc - 0.35, 'frame_dark'); }
  }));
  put('curtains', () => { for (const yy of [y0 + 0.75, y1 - 0.75]) b.object(() => b.at(x0 + 0.3, yy, zf, { rot: 90 }, () => L.curtain(b, 0.6, zc - zf - 0.4))); });
  put('tall_cabinets', () => b.object(() => b.at((x0 + x1) / 2 - 1.2, y1 - 0.12, zf, { rot: -90 }, () => L.tallCabinets(b, 3.6, zc - zf - 0.1, rand))));
  put('network_cabinet', () => b.object(() => b.at(x1 - 0.6, y1 - 0.6, zf, { rot: -90 }, () => L.networkCabinet(b))));
  put('ceiling_light', () => {
    b.object(() => b.box(x0 + 0.6, y0 + 0.4, zc - 0.08, x1 - 0.6, y0 + 0.5, zc - 0.03, 'lamp'));
    b.light((x0 + x1) / 2, (y0 + y1) / 2, zc - 0.4, '#FFC890', 1.6, 6);
  });
  // 厨房一角：右后，台面上一台咖啡机
  const kx0 = x1 - 2.8, kx1 = x1 - 1.0;
  b.object(() => {
    b.box(kx0, y1 - 0.85, zf, kx1, y1 - 0.12, zf + 0.9, 'cabinet');
    b.box(kx0 - 0.03, y1 - 0.88, zf + 0.9, kx1 + 0.03, y1 - 0.12, zf + 0.96, 'counter_top');
    b.box(kx0, y1 - 0.14, zf + 0.96, kx1, y1 - 0.12, zf + 1.6, 'backsplash');
  });
  put('espresso_machine', () => b.object(() => b.at(kx0 + 0.6, y1 - 0.5, zf + 0.96, { scale: 1.5 }, () => L.espresso(b))));
  // 客厅：沙发靠左，地毯、茶几（相机放在茶几上），狗趴在地毯上，落地灯
  const sx = x0 + 2.6, sy = y0 + 2.6;
  b.object(() => b.at(sx, sy + 0.9, zf, { rot: 0 }, () => L.sofa(b, 2.8)));
  b.object(() => b.at(sx + 0.5, sy - 0.6, zf, () => L.rug(b, 4.2, 2.6)));
  b.object(() => b.at(sx + 0.3, sy - 0.5, zf + 0.04, () => L.coffeeTable(b)));
  put('camera', () => b.object(() => b.at(sx + 0.15, sy - 0.55, zf + 0.51, { rot: -30, scale: 1.8 }, () => L.camera(b))));
  put('dog', () => b.object(() => b.at(sx + 1.7, sy - 1.5, zf + 0.06, { rot: -150, scale: 1.4 }, () => L.dog(b))));
  b.object(() => b.at(sx - 1.9, sy + 0.6, zf, { rot: -20 }, () => L.arcLamp(b)));
  b.object(() => b.at(x1 - 0.6, y0 + 0.5, zf, () => L.potted(b, 'monstera', 1.5, rand)));
  b.object(() => b.at(x0 + 0.5, y1 - 0.5, zf, () => L.potted(b, 'snake', 1.4, rand, 'pot_white')));
  for (const kind of items) if (!placed.has(kind)) ctx.report(`家：${kind} 没有位置，先不摆`);
  ctx.report(`家：剖面房间嵌在高台里，摆了 ${[...placed].join('、')}`);
}

// ---------------------------------------------------------------- 主体

export function buildPlace(world, { logo = null, items = new Map() } = {}) {
  const seed = worldSeed(world);
  const b = new Builder({ seed });
  const lines = [];
  const ctx = makeContext(b, seed, { logo, items }, lines);
  plinth(b, ctx);
  const regions = [...world.regions].sort((a, c) => c.count - a.count).slice(0, 3);
  const built = regions.find((r) => r.tone === 'street');
  const home = regions.find((r) => r.tone === 'room');
  const nature = regions.find((r) => r.tone === 'snow_mountain');
  lines.push(`一个地方：高台上是 ${built?.key}，嵌在高台里的是 ${home?.key}，右后的山是 ${nature?.key}`);
  const rand = ctx.rand('place');

  // ---------------------------------------------------------------- 尺寸
  const U = 2.6, zt = T + U;                       // 高台顶
  const OG = 1.7, OF = 1.25;                       // 高台上的楼：首层高、每层高（压矮，免得压住整个画面）
  const room = { x0: -6.6, x1: 1.6, y0: -0.2, y1: 4.8, zf: T + 0.1, zc: zt - 0.32 };
  const peakPart = nature ? byCount(nature.parts).find((p) => has(p, 'ski_mountain')) || nature.parts[0] : null;
  const peakH = peakPart ? 6.0 + floorsFor(peakPart.count) : 4;
  const ledges = [   // 山上的平台：一个高、一个低
    { x: 7.4, y: 7.3, w: 3.8, d: 2.4, h: 2.4, slot: { w: 3.6, d: 2.2 } },
    { x: 5.0, y: 3.6, w: 3.4, d: 2.8, h: 1.0, slot: { w: 3.2, d: 2.6 } },
  ];
  const pond = { x: 1.6, y: -6.7, rx: 3.6, ry: 2.2, level: -0.12 };
  const spring = [[10.2, 10.4], [9.9, 8.6], [9.6, 7.4], [9.4, 5.6], [9.3, 4.4], [8.6, 2.4], [8.0, 0.6], [7.2, -1.6], [6.0, -3.6], [4.6, -5.0], [3.0, -6.2], [1.6, -6.7], [1.4, -9.0], [1.35, -11.95]];
  let creek = resample(spring.map(([x, y]) => [x, y, 0]), 0.3);
  const branch = resample([[9.3, 4.4, 0], [10.6, 3.9, 0], [12.0, 3.6, 0]], 0.3);

  // ---------------------------------------------------------------- 地面：一张高度场，山、溪床、池塘都在上面
  const hill = (x, y) => {
    const g = (cx, cy, h, r) => h * Math.exp(-(((x - cx) ** 2 + (y - cy) ** 2) / (r * r)) * 1.6);
    let h = Math.max(g(9.4, 9.8, peakH, 3.0), g(6.6, 10.8, peakH * 0.62, 2.6), g(10.8, 6.0, peakH * 0.32, 2.2), g(4.4, 11.0, peakH * 0.42, 2.4));
    h += (noise2(x * 0.7, y * 0.7, seed + 3) - 0.5) * 0.5 * smooth(0.5, 2, h);
    // 山只在右后：往左、往前收；贴着右侧的那一段压低，免得切出一面土墙
    h *= smooth(2.6, 5.0, x) * smooth(0.0, 3.6, y);
    return Math.min(h, 0.9 + (H - x) * 2.2);
  };
  // 溪的高度顺着山走，往下游只降不升，降得急的地方攒成一小道跌水；进了池塘就是池塘的水面
  {
    const inPond = (x, y) => Math.hypot((x - pond.x) / pond.rx, (y - pond.y) / pond.ry) < 1;
    let h = Infinity, acc = 0, wet = false;
    for (const p of creek) {
      wet = wet || inPond(p[0], p[1]);
      const g = wet ? pond.level : Math.max(pond.level, hill(p[0], p[1]) - 0.15);
      if (h === Infinity || g < h - 0.38) { h = g; acc = 0; } else if (g < h) { acc += h - g; if (acc > 0.3) { h = g; acc = 0; } }
      p[2] = h;
    }
    const at = creek.reduce((best, p) => (Math.hypot(p[0] - 9.3, p[1] - 4.4) < Math.hypot(best[0] - 9.3, best[1] - 4.4) ? p : best), creek[0]);
    for (const p of branch) p[2] = at[2];
  }
  const heightFn = (x, y) => {
    let h = hill(x, y);
    for (const l of ledges) {
      const dx = Math.max(Math.abs(x - l.x) - l.w / 2, 0), dy = Math.max(Math.abs(y - l.y) - l.d / 2, 0), k = 1 - smooth(0.05, 0.7, Math.hypot(dx, dy));
      h = h * (1 - k) + l.h * k;
    }
    h += (noise2(x * 0.4, y * 0.4, seed + 5) - 0.5) * 0.25;
    const [dc, hc] = polyDist(x, y, creek);
    h = Math.min(h, hc - 0.1 + smooth(0.22, 0.7, dc) * 4);
    const [db, hb] = polyDist(x, y, branch);
    h = Math.min(h, hb - 0.1 + smooth(0.18, 0.6, db) * 4);
    const pr = Math.hypot((x - pond.x) / pond.rx, (y - pond.y) / pond.ry);
    if (pr < 1.3) h = Math.min(h, pond.level - 0.45 * (1 - Math.min(1, pr * pr)) + smooth(0.88, 1.3, pr) * 4 - 0.02);
    return Math.max(-0.6, h);
  };
  const groundFn = (x, y, z, nx, ny, nz) => {
    const hz = z - T, [dc] = polyDist(x, y, creek), pr = Math.hypot((x - pond.x) / pond.rx, (y - pond.y) / pond.ry);
    if (pr < 1.0 || dc < 0.28) return 'mrock';
    if (pr < 1.12 || dc < 0.42) return 'sand';
    if (hz > peakH * 0.42 + (noise2(x * 0.8, y * 0.8, seed) - 0.5) * 0.9) return 'mountain_scene';
    if (nz < 0.75) return 'mrock';
    return noise2(x * 0.6, y * 0.6, seed + 11) > 0.7 ? 'leaf_light_ground' : 'grass';
  };
  b.custom.mountain_scene = { ...MATERIALS.mountain, id: 'mountain_scene', pat: { ...MATERIALS.mountain.pat, z0: T, peak: peakH } };
  b.custom.leaf_light_ground = { ...MATERIALS.grass, id: 'leaf_light_ground', c: '#9CCB72' };
  const lookup = (id) => b.custom[id] || MATERIALS[id];
  b.custom.terrain = { id: 'terrain', c: '#8CC26A', pat: { t: 'terrain', fn: groundFn, lookup }, ground: true };
  b.custom.terrain_cut = { id: 'terrain_cut', c: '#9A6440', pat: { t: 'terrain', fn: (x, y, z) => (z > 1.2 ? 'mrock_cut' : 'soil_top'), lookup } };
  for (const id of ['grass', 'sand', 'mrock', 'mrock_cut', 'soil_top', 'leaf_light_ground', 'mountain_scene']) b.mat(id);
  b.object(() => b.heightfield(-H, -H, H, H, 96, 96, (x, y) => T + heightFn(x, y), 'terrain', { base: 0, skirt: 'terrain_cut' }));
  const zAt = (x, y) => T + heightFn(x, y);

  // ---------------------------------------------------------------- 高台：后左一整块，正面嵌着家；台面是铺地
  const terrace = [[-11.9, -0.2], [room.x0, -0.2], [room.x0, room.y1], [room.x1, room.y1], [room.x1, 1.4], [2.9, 1.4], [2.9, 3.8], [3.4, 6.2], [3.1, 11.9], [-11.9, 11.9]];
  b.object(() => {
    b.extrude(terrace, 'z', 0, zt, 'stone_wall', { side: 'stone_wall', cap: 'grass' });
    b.box(room.x0, room.y0, room.zc, room.x1, room.y1, zt, 'stone_wall');
    b.box(room.x0, room.y0, zt - 0.01, room.x1, room.y1, zt + 0.02, 'grass');
    // 台面是草地，楼前一条铺地的街，接到台阶口和去山上的木桥
    b.box(-11.4, 3.9, zt, 0.4, 5.1, zt + 0.05, 'paving_plaza');
    b.box(-7.8, -0.2, zt, -6.6, 3.9, zt + 0.05, 'paving_plaza');
    b.box(-0.8, 5.1, zt, 0.4, 7.9, zt + 0.05, 'paving_plaza');
    b.box(0.4, 7.0, zt, 2.9, 7.9, zt + 0.05, 'paving_plaza');
  });
  // 楼：挨着站在高台上，楼层矮一点
  const lots = [
    (p) => office(b, ctx, p, -11.2, 5.2, 5.8, 5.8, { gh: OG, fh: OF }),
    (p) => studio(b, ctx, p, -5.1, 6.9, 4.0, 4.5, { gh: OG, fh: OF }),
    (p) => shop(b, ctx, p, -11.6, -3.8, 3.6, 3.55),
  ];
  if (built) byCount(built.parts).slice(0, 3).forEach((p, i) => {
    let hgt = 0;
    if (i < 2) b.at(0, 0, U, () => { hgt = lots[i](p); }); else hgt = lots[i](p);
    lines.push(`高台 · ${p.key}：${p.count} 件 → ${floorsFor(p.count)} 层（${hgt.toFixed(1)} 米）${i === 2 ? '，在高台脚下' : ''}`);
  });
  // 高台前沿：栏杆，藤垂下来盖住挡土墙和门楣的一部分；左边一段台阶下到园子
  const stairX = -7.2;
  b.object(() => {
    railing(b, -11.8, -0.12, stairX - 0.6, -0.12, zt);
    railing(b, stairX + 0.55, -0.12, room.x1, -0.12, zt);
    railing(b, room.x1 + 0.05, 1.48, 2.85, 1.48, zt);
    railing(b, 2.85, 1.48, 2.85, 3.7, zt);
  });
  b.object(() => {
    vineRow(b, -11.6, -0.25, stairX - 0.7, -0.25, zt + 0.05, rand, { max: 2.2 });
    vineRow(b, stairX + 0.7, -0.25, room.x1, -0.25, zt + 0.05, rand, { min: 0.3, max: 0.9, every: 0.35 });
    vineRow(b, 1.7, 1.35, 2.8, 1.35, zt + 0.05, rand, { max: 1.0 });
    vineRow(b, 3.0, 1.6, 3.0, 3.6, zt + 0.05, rand, { out: [1, 0], max: 1.2, skip: (x, y) => Math.abs(y - 2.6) < 0.7 });
  });
  b.object(() => stairs(b, stairX, -4.4, -0.2, T, zt, 1.1));
  // 右前角矮一级的花台：一棵开花的树
  b.object(() => {
    b.box(room.x1 + 0.12, -0.1, 0, 2.85, 1.35, T + 1.3, 'stone_wall');
    b.box(room.x1 + 0.12, -0.1, T + 1.3, 2.85, 1.35, T + 1.36, 'grass');
    b.at(2.3, 0.6, T + 1.36, () => L.treeOf(b, 'blossom', 2.2, 0.85, rand));
    L.bush(b, 0.3, 4, rand);
  });
  // 右侧墙上一道拱门：木门、石拱、门上一盏灯
  b.object(() => {
    const y = 2.6, w = 1.0, h = 1.75, zb = T, xr = 2.9;
    const arch = [];
    for (let k = 0; k <= 10; k++) { const a = Math.PI * (k / 10); arch.push([y + Math.cos(a) * (w / 2 + 0.16), zb + h - w / 2 + Math.sin(a) * (w / 2 + 0.16)]); }
    b.extrude([[y + w / 2 + 0.16, zb], ...arch, [y - w / 2 - 0.16, zb], [y - w / 2, zb], ...arch.map(([u, v]) => [y + (u - y) * (w / 2) / (w / 2 + 0.16), zb + h - w / 2 + (v - (zb + h - w / 2)) * (w / 2) / (w / 2 + 0.16)]).reverse(), [y + w / 2, zb]], 'x', xr, xr + 0.12, 'stp_col');
    b.box(xr, y - w / 2, zb, xr + 0.04, y + w / 2, zb + h - w / 2, 'wood_dark');
    b.extrude(arch.slice(0, 11).map(([u, v]) => [y + (u - y) * (w / 2) / (w / 2 + 0.16), zb + h - w / 2 + (v - (zb + h - w / 2)) * (w / 2) / (w / 2 + 0.16)]), 'x', xr, xr + 0.04, 'wood_dark');
    b.box(xr, y - 0.12, zb + h + 0.15, xr + 0.2, y + 0.12, zb + h + 0.4, 'paper_lamp');
    b.light(xr + 0.4, y, zb + h + 0.3, '#FFC07A', 0.8, 2.4);
  });
  for (const [x, y] of [[-9.0, 3.6], [-1.4, 3.6]]) b.object(() => b.at(x, y, zt, () => L.streetLamp(b, 2.4)));
  // 台面上的园子：几棵树、花架、桌椅、盆栽，铺地之外都是草
  for (const [x, y, h, s] of [[-10.4, 1.4, 2.3, 0.95], [-4.6, 2.0, 2.0, 0.85], [1.9, 5.4, 2.2, 0.9], [-2.6, 0.9, 1.8, 0.75]]) b.object(() => b.at(x, y, zt, () => L.tree(b, h, s)));
  b.object(() => {   // 花架：四根柱子、几根梁，藤爬满
    const px = -7.4 + 3.0, py = 1.6;
    for (const [dx, dy] of [[-1.1, -0.7], [1.1, -0.7], [-1.1, 0.7], [1.1, 0.7]]) b.box(px + dx - 0.06, py + dy - 0.06, zt, px + dx + 0.06, py + dy + 0.06, zt + 2.1, 'wood_dark');
    for (let k = 0; k < 5; k++) b.box(px - 1.3, py - 0.75 + k * 0.37, zt + 2.1, px + 1.3, py - 0.69 + k * 0.37, zt + 2.18, 'wood');
    for (let k = 0; k < 14; k++) b.sphere(px - 1.2 + rand() * 2.4, py - 0.7 + rand() * 1.4, zt + 2.2, 0.22 + rand() * 0.12, k % 2 ? 'leaf' : 'moss', { segs: 7, rings: 5, sz: 0.6 });
    vineRow(b, px - 1.2, py - 0.8, px + 1.2, py - 0.8, zt + 2.12, rand, { every: 0.3, min: 0.3, max: 1.2 });
  });
  b.object(() => b.at(-4.4, 1.6, zt, () => L.bench(b)));
  b.object(() => b.at(0.5, 1.8, zt + 0.02, () => L.umbrellaSet(b, rand)));
  for (const [x, y, k] of [[-11.2, 0.4, 'bush'], [-8.4, 0.4, 'flower'], [2.4, 0.4, 'monstera'], [-0.6, 0.4, 'snake'], [-6.0, 0.4, 'flower'], [-3.2, 0.4, 'bush']]) b.object(() => b.at(x, y, zt, () => L.potted(b, k, 1.2, rand)));
  // 女儿墙上也垂几串
  b.object(() => {
    vineRow(b, -11.2, 5.1, -5.4, 5.1, zt + OG + 4 * OF + 0.5, rand, { every: 0.8, min: 0.6, max: 2.4 });
    vineRow(b, -1.05, 6.9, -1.05, 11.3, zt + OG + 4 * OF + 0.6, rand, { every: 0.7, min: 0.5, max: 2.0, out: [1, 0] });
  });
  // 去山上的木桥：从高台右侧伸到高的那个平台
  b.object(() => {
    const y = 7.45, xa = 2.9, xb = 5.6, za = zt, zb = T + 2.4 + 0.04;
    for (let k = 0; k < 9; k++) {
      const t0 = k / 9, t1 = (k + 1) / 9;
      b.box(xa + (xb - xa) * t0, y - 0.45, za + (zb - za) * t0 - 0.08, xa + (xb - xa) * t1 + 0.02, y + 0.45, za + (zb - za) * t0, 'wood');
    }
    for (const s of [-1, 1]) for (let k = 0; k <= 4; k++) {
      const t = k / 4, x = xa + (xb - xa) * t, z = za + (zb - za) * t;
      b.box(x - 0.04, y + s * 0.42 - 0.04, z, x + 0.04, y + s * 0.42 + 0.04, z + 0.7, 'wood_dark');
    }
    b.cyl((xa + xb) / 2, y, T, 0.1, (za + zb) / 2 - T - 0.1, 'wood_dark', { sides: 8 });
  });
  // 楼和山之间一棵大树，树冠罩过去
  b.object(() => b.at(2.2, 10.0, zt + 0.05, () => bigTree(b, rand, { h: 6.4, spread: 3.0 })));

  // ---------------------------------------------------------------- 家
  if (home) homeRoom(b, ctx, home, room, rand);
  // 门口的木平台，架在池塘上
  const deck = { x0: -5.8, x1: 1.0, y0: -4.9, y1: -0.2, z: T + 0.16 };
  b.object(() => {
    b.box(deck.x0, deck.y0, deck.z - 0.1, deck.x1, deck.y1, deck.z, 'deck');
    for (const [x, y] of [[deck.x0 + 0.2, deck.y0 + 0.2], [deck.x1 - 0.2, deck.y0 + 0.2], [(deck.x0 + deck.x1) / 2, deck.y0 + 0.2], [deck.x1 - 0.2, -3.0]]) b.cyl(x, y, T + pond.level - 0.5, 0.09, deck.z - (T + pond.level - 0.5), 'wood_dark', { sides: 8 });
    railing(b, deck.x0 + 0.1, deck.y0 + 0.08, deck.x1 - 0.1, deck.y0 + 0.08, deck.z, { h: 0.6, every: 1.0 });
  });
  b.object(() => b.at(-2.6, -2.8, deck.z, () => { b.box(-0.5, -0.35, 0, 0.5, 0.35, 0.3, 'wood'); b.box(-0.55, -0.4, 0.3, 0.55, 0.4, 0.34, 'wood_light'); b.cyl(0.2, 0.05, 0.34, 0.07, 0.12, 'ceramic', { sides: 8 }); }));
  b.object(() => b.at(-4.2, -2.0, deck.z, () => { b.box(-0.45, -0.45, 0, 0.45, 0.45, 0.22, 'cushion2'); b.box(-0.35, -0.3, 0.22, 0.35, 0.35, 0.36, 'cushion'); }));
  b.object(() => b.at(-1.0, -2.0, deck.z, () => { b.box(-0.45, -0.45, 0, 0.45, 0.45, 0.22, 'sofa'); }));
  for (const [x, y, k] of [[0.6, -0.8, 'flower'], [-5.4, -0.7, 'monstera'], [0.5, -4.4, 'bush']]) b.object(() => b.at(x, y, deck.z, () => L.potted(b, k, 1.2, rand)));
  b.object(() => b.at(-5.4, -4.4, deck.z, () => stoneLantern(b)));
  // 推拉门：两扇推到两边，门框亮着
  b.object(() => {
    for (const [a, c] of [[room.x0 + 0.12, room.x0 + 1.3], [room.x1 - 1.3, room.x1 - 0.12]]) {
      b.box(a, room.y0 + 0.02, room.zf, c, room.y0 + 0.1, room.zc - 0.12, 'frame_dark');
      b.box(a + 0.08, room.y0 - 0.0, room.zf + 0.1, c - 0.08, room.y0 + 0.02, room.zc - 0.22, 'glass_warm');
    }
  });

  // ---------------------------------------------------------------- 水
  b.object(() => {
    ribbon(b, creek, 0.5, 'water', (x, y, i) => T + creek[i][2] + 0.02);
    for (let i = 0; i + 1 < creek.length; i++) {
      const [ax, ay, ah] = creek[i], [bx, by, bh] = creek[i + 1];
      if (ah - bh > 0.12) {
        const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * 0.27, ny = (dx / l) * 0.27;
        b.quad([bx - nx, by - ny, T + bh], [bx + nx, by + ny, T + bh], [bx + nx, by + ny, T + ah + 0.04], [bx - nx, by - ny, T + ah + 0.04], 'waterfall', [dx / l, dy / l, 0.15]);
        for (let k = 0; k < 3; k++) b.sphere(bx + (k - 1) * 0.15, by - 0.05, T + bh + 0.04, 0.1, 'white', { sz: 0.5, segs: 8, rings: 4 });
      }
    }
    const pts = [];
    for (let k = 0; k < 32; k++) { const a = (k / 32) * Math.PI * 2; pts.push([pond.x + Math.cos(a) * pond.rx * 1.04, pond.y + Math.sin(a) * pond.ry * 1.04]); }
    b.extrude(pts, 'z', T + pond.level - 0.02, T + pond.level + 0.02, 'water');
    // 破边一：池塘从底座前沿的缺口泻下去
    const fx = 1.35, fz = T + pond.level;
    b.box(fx - 0.5, -H - 0.12, -3.6, fx + 0.5, -H + 0.05, fz, 'waterfall');
    b.box(fx - 0.9, -H - 2.0, -3.6, fx + 0.8, -H - 0.02, -3.58, 'water');
    for (let k = 0; k < 7; k++) b.sphere(fx - 0.45 + (k % 4) * 0.3, -H - 0.3 - (k > 3 ? 0.3 : 0), -3.55, 0.14, 'white', { sz: 0.55, segs: 8, rings: 4 });
    // 破边二：石潭分一股往右，从底座右侧泻下去
    const ry = 3.6, rz = T + branch[0][2];
    ribbon(b, branch, 0.4, 'water', () => rz + 0.02);
    b.box(H - 0.05, ry - 0.32, -3.6, H + 0.12, ry + 0.32, rz, 'waterfall');
    for (let k = 0; k < 5; k++) b.sphere(H + 0.25 + (k % 3) * 0.25, ry - 0.3 + k * 0.14, -3.55, 0.12, 'white', { sz: 0.55, segs: 8, rings: 4 });
    // 跌水边上和溪边的石头
    for (const [x, y, r] of [[10.0, 7.7, 0.5], [10.9, 7.4, 0.42], [9.9, 5.6, 0.5], [8.8, 4.9, 0.46], [10.0, 4.6, 0.55], [8.6, 2.2, 0.4], [6.8, -1.0, 0.35], [5.2, -4.4, 0.38]]) {
      b.sphere(x, y, zAt(x, y) + r * 0.3, r, 'rock_garden', { sx: 1.2, sy: 0.9, sz: 0.75, segs: 10, rings: 6 });
    }
  });

  b.object(() => {
    const rl = ctx.rand('pond');
    for (let k = 0; k < 8; k++) {
      const a = rl() * Math.PI * 2, d = 0.3 + rl() * 0.55;
      const x = pond.x + Math.cos(a) * pond.rx * d, y = pond.y + Math.sin(a) * pond.ry * d;
      if (y > -5.0 && x < 1.2) continue;   // 平台底下不放
      b.cyl(x, y, T + pond.level + 0.02, 0.18 + rl() * 0.12, 0.02, 'lotus', { sides: 10 });
      if (k % 3 === 0) b.sphere(x + 0.08, y, T + pond.level + 0.1, 0.08, 'lotus_pink', { segs: 6, rings: 4 });
    }
    for (let k = 0; k < 14; k++) {
      const a = Math.PI * (0.55 + k * 0.08) + rl() * 0.05, x = pond.x + Math.cos(a) * pond.rx * 1.02, y = pond.y + Math.sin(a) * pond.ry * 1.02;
      b.cyl(x, y, T + pond.level - 0.05, 0.025, 0.6 + rl() * 0.4, 'leaf_dark', { r2: 0.01, sides: 4 });
    }
    for (let k = 0; k < 18; k++) {
      const a = (k / 18) * Math.PI * 2 + rl() * 0.2, x = pond.x + Math.cos(a) * pond.rx * 1.08, y = pond.y + Math.sin(a) * pond.ry * 1.08;
      if (y > -5.4 && x < 1.3) continue;
      if (Math.hypot(x - 1.4, y + 9.0) < 0.9) continue;   // 出水口
      b.sphere(x, y, zAt(x, y) + 0.05, 0.16 + rl() * 0.14, 'rock_garden', { sx: 1.3, sz: 0.6, segs: 8, rings: 5 });
    }
  });
  b.actor('koi', { at: [pond.x + 0.6, pond.y - 0.3, T + pond.level - 0.09], rx: pond.rx * 0.6, ry: pond.ry * 0.5, count: 4 });

  // ---------------------------------------------------------------- 山：平台、台阶、地标、松树、雪
  for (const l of ledges) b.object(() => {
    const x0 = l.x - l.w / 2, x1 = l.x + l.w / 2, y0 = l.y - l.d / 2, y1 = l.y + l.d / 2;
    b.box(x0 - 0.1, y0 - 0.14, T + l.h - 1.2, x1 + 0.1, y0 + 0.05, T + l.h + 0.06, 'stone_wall');
    b.box(x0, y0, T + l.h - 0.02, x1, y1, T + l.h + 0.04, 'paving_plaza');
  });
  b.object(() => { stairs(b, 5.0, 0.6, ledges[1].y - ledges[1].d / 2, T, T + ledges[1].h, 1.0); stairs(b, 7.3, ledges[1].y + ledges[1].d / 2 - 0.4, ledges[0].y - ledges[0].d / 2, T + ledges[1].h, T + ledges[0].h, 0.9); });
  const marks = nature ? byCount(nature.parts).flatMap((p) => (p.items || []).filter((it) => it.kind === 'landmark').map((it) => ({ name: it.name, part: p.key }))) : [];
  const slots = [
    { x: ledges[0].x, y: ledges[0].y + 0.05, z: T + ledges[0].h + 0.04, ...ledges[0].slot },
    { x: ledges[1].x, y: ledges[1].y + 0.1, z: T + ledges[1].h + 0.04, ...ledges[1].slot },
    { x: 7.4, y: -6.6, z: zAt(7.4, -6.6), w: 3.0, d: 3.0 },
  ];
  marks.slice(0, 3).forEach((m, i) => ctx.placeLandmark(m.name, slots[i], m.part));
  const rp = ctx.rand('pines'), spots = [];
  for (let tries = 0, placed = 0; placed < 12 && tries < 4000; tries++) {
    const x = 4.0 + rp() * 7.6, y = 4.0 + rp() * 7.6, h = heightFn(x, y);
    if (spots.some(([sx, sy]) => Math.hypot(x - sx, y - sy) < 1.1) || h < 1.2 || h > peakH * 0.6) continue;
    if (ledges.some((l) => Math.abs(x - l.x) < l.w / 2 + 0.8 && Math.abs(y - l.y) < l.d / 2 + 0.8)) continue;
    if (polyDist(x, y, creek)[0] < 0.7) continue;
    const ph = 1.2 + rp() * 0.8;
    b.object(() => b.at(x, y, T + h - 0.08, () => L.pine(b, ph)));
    spots.push([x, y]); placed++;
  }
  b.object(() => { for (const [x, y, r] of [[4.3, 9.4, 0.7], [6.0, 5.6, 0.6], [11.2, 8.6, 0.8], [8.4, 9.6, 0.9]]) b.sphere(x, y, zAt(x, y) + r * 0.2, r, 'rock_garden', { sx: 1.1, sy: 1.0, sz: 0.85, segs: 10, rings: 7 }); });
  b.object(() => vineRow(b, ledges[0].x - ledges[0].w / 2, ledges[0].y - ledges[0].d / 2 - 0.16, ledges[0].x + ledges[0].w / 2, ledges[0].y - ledges[0].d / 2 - 0.16, T + ledges[0].h + 0.05, rand, { max: 1.1 }));
  if (peakPart && has(peakPart, 'ski_mountain')) b.actor('snow', { box: [6.2, 6.6, peakH * 0.45, 12.0, 12.2, peakH + 4.5], count: 280 });
  if (peakPart) lines.push(`山：${peakPart.key} ${peakPart.count} 件 → 山高 ${peakH} 米；地标在山上的两层平台和池塘边${has(peakPart, 'ski_mountain') ? '；山顶下着雪（那件大事里有滑雪）' : ''}`);

  // ---------------------------------------------------------------- 园子、桥、小路
  b.object(() => archBridge(b, 5.0, 7.6, -2.6, zAt(6.3, -2.6) - 0.05, 0.95, 0.45));
  const stones = resample([[1.2, -3.0, 0], [3.4, -2.8, 0], [5.0, -2.6, 0]], 0.55).concat(resample([[7.6, -2.6, 0], [8.0, -1.0, 0], [6.6, 0.4, 0], [5.0, 0.6, 0]], 0.55)).concat(resample([[stairX, -4.4, 0], [-6.9, -6.6, 0], [-4.0, -7.6, 0]], 0.6));
  b.object(() => { for (const [x, y] of stones) b.cyl(x, y, zAt(x, y) - 0.02, 0.24, 0.06, 'stp_col', { sides: 8 }); });
  const rg = ctx.rand('garden');
  for (const [x, y] of [[-3.0, -9.2], [5.6, -9.6], [-9.4, -9.2], [9.8, -3.6], [-2.4, -5.6]]) b.object(() => b.at(x, y, zAt(x, y) - 0.04, () => hydrangea(b, rg)));
  for (const [x, y] of [[-1.6, -9.4], [5.4, -4.2], [-8.2, -6.2]]) b.object(() => b.at(x, y, zAt(x, y), () => stoneLantern(b)));
  const kinds = ['round', 'blossom', 'cypress', 'round', 'birch'];
  [[-10.2, -7.8, 1.0], [-8.6, -10.2, 0.9], [10.4, -9.6, 1.05], [9.8, -0.6, 0.95], [-5.6, -10.6, 0.85]].forEach(([x, y, s], i) => b.object(() => b.at(x, y, zAt(x, y) - 0.04, () => L.treeOf(b, kinds[i % kinds.length], 2.2 + rg() * 0.5, s, rg))));
  // 草地上的花丛和小石头
  for (let k = 0; k < 12; k++) {
    const x = -H + 1 + rg() * (SIDE - 2), y = -H + 1 + rg() * 9.5;
    if (Math.hypot((x - pond.x) / pond.rx, (y - pond.y) / pond.ry) < 1.25 || (x > deck.x0 - 0.3 && x < deck.x1 + 0.3 && y > deck.y0 - 0.3) || (x < -7.8 && y > -4.2)) continue;
    b.object(() => b.at(x, y, zAt(x, y), () => {
      for (let j = 0; j < 5; j++) b.sphere((rg() - 0.5) * 0.4, (rg() - 0.5) * 0.4, 0.08, 0.06, ['flower_pink', 'flower_yellow', 'flower_white', 'hydrangea'][j % 4], { segs: 5, rings: 3 });
      if (k % 3 === 0) b.sphere(0.4, 0.2, 0.05, 0.18, 'rock_garden', { sz: 0.6, segs: 7, rings: 4 });
    }));
  }
  b.object(() => b.at(-9.0, -4.6, T, () => L.bike(b)));
  b.object(() => b.at(-6.4, -8.6, T, { rot: 90 }, () => L.bench(b)));
  // 灌木：池边、台阶脚下、高台墙根
  const blocked = (x, y) => {
    if (Math.abs(x) > H - 0.4 || Math.abs(y) > H - 0.4) return true;
    if (y > -0.4 && x < 3.2) return true;                                             // 高台
    if (x > deck.x0 - 0.2 && x < deck.x1 + 0.2 && y > deck.y0 - 0.2 && y < deck.y1) return true;
    if (x < -7.9 && y > -4.2) return true;                                             // 小铺子
    if (Math.abs(x - stairX) < 0.8 && y > -4.6) return true;
    if (Math.hypot((x - pond.x) / pond.rx, (y - pond.y) / pond.ry) < 1.08) return true;
    if (polyDist(x, y, creek)[0] < 0.5) return true;
    if (stones.some(([sx, sy]) => Math.hypot(sx - x, sy - y) < 0.4)) return true;
    if (ledges.some((l) => Math.abs(x - l.x) < l.w / 2 + 0.3 && Math.abs(y - l.y) < l.d / 2 + 0.3)) return true;
    if (Math.abs(x - 7.4) < 1.7 && Math.abs(y + 6.6) < 1.7) return true;
    return heightFn(x, y) > 2.6;
  };
  let nb = 0;
  for (let tries = 0; tries < 5000 && nb < 46; tries++) {
    const x = -H + rg() * SIDE, y = -H + rg() * SIDE;
    if (blocked(x, y)) continue;
    const near = Math.max(1 - smooth(1.0, 2.4, Math.hypot((x - pond.x) / pond.rx, (y - pond.y) / pond.ry) * 2.5 - 2.5), 1 - smooth(0.2, 1.4, Math.abs(y + 0.4)), 1 - smooth(0.4, 2.0, H - Math.abs(y)), 1 - smooth(0.4, 2.0, H - Math.abs(x)), 0.15);
    if (rg() > near) continue;
    b.object(() => b.at(x, y, zAt(x, y) - 0.05, () => L.bush(b, 0.26 + rg() * 0.14, 4, rg)));
    nb++;
  }
  // 底座上沿一圈石块，草和灌木漫出去；前沿、右沿留出两道瀑布的缺口
  const rim = (along, fixed, sideX) => {
    let u = -H + 0.3;
    while (u < H - 0.3) {
      const w = 0.6 + rg() * 0.6, c = u + w / 2;
      const gap = sideX ? Math.abs(c - 3.6) < 0.7 || c > 2.8 : Math.abs(c - 1.35) < 0.9;
      const under = sideX ? false : c < -7.9 && false;
      if (!gap && !under) {
        const x = sideX ? fixed : c, y = sideX ? c : fixed, zz = zAt(x, y);
        b.object(() => b.at(x, y, zz - 0.15, { rot: (rg() - 0.5) * 16 }, () => {
          const hh = 0.35 + rg() * 0.3;
          b.box(-w / 2, -0.32, 0, w / 2, 0.32, hh, 'stone_rim');
          if (rg() < 0.55) L.bush(b, 0.2 + rg() * 0.12, 3, rg);
        }));
      }
      u += w + 0.04;
    }
  };
  rim('x', -H + 0.32, false);
  rim('y', H - 0.32, true);
  [[11.6, -1.8, 1.0, 'round'], [-2.6, -11.7, 0.9, 'blossom'], [4.2, -11.6, 1.0, 'round'], [11.55, -6.8, 0.9, 'cypress']].forEach(([x, y, s, kd]) => b.object(() => b.at(x, y, zAt(x, y) + 0.15, () => L.treeOf(b, kd, 2.0 + rg() * 0.4, s, rg))));
  // 会动的东西：落叶和花瓣、瀑布的水花、天上的鸟、小铺子烟囱的烟、屋里的浮尘
  b.actor('leaves', { box: [-11, -11, 0.6, 11, 7, 6.5], count: 60 });
  b.actor('spray', { at: [1.35, -H - 0.5, -3.5], count: 26 });
  b.actor('spray', { at: [H + 0.5, 3.6, -3.5], count: 20 });
  b.actor('birds', { at: [2.0, 3.0, 15.0], r: 7.5, count: 3 });
  b.actor('smoke', { at: [-8.9, -1.32, T + 3.95 + 1.6], count: 14 });
  b.actor('motes', { box: [room.x0 + 0.3, room.y0 + 0.3, room.zf + 0.3, room.x1 - 0.3, room.y1 - 0.3, room.zc - 0.2], count: 36 });
  lines.push(`园子：${nb} 丛灌木；底座前沿、右沿一圈石块；两道瀑布从前沿和右侧泻下`);
  const occ = { min: [...b.min], max: [...b.max] };
  background(b);
  return { scene: b.finish(), occluders: occ, lines };
}
