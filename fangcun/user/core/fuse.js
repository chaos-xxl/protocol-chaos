// 0.2 融合：顶面是一整片连续的地形，几件大事是这片地上的地段（60 号第三节）。
//   - 后面高、前面低：雪山在右后，往左后收成一道长树的岭；地标站在山脚的台地上
//   - 一条路从左前的马路进镇，穿过街镇、经过家门口，沿台阶上到台地
//   - 一条溪从山上下来，跌过台地，汇进家旁边的池塘，再从方块右侧泻下去（破边）
//   - 树和灌木长在地段之间、山脚、池边和方块边上，有几棵的树冠伸出方块（破边）
// 楼、房间、地标还是原来的做法（tones.js、用户物件），只是不再各占一块地、各铺各的地面。
import { Builder } from './geom.js';
import * as L from './library.js';
import { MATERIALS } from './materials.js';
import { noise2 } from './rng.js';
import { floorsFor, SIDE, TILE } from './rules.js';
import { background, makeContext, plinth, worldSeed } from './scene.js';
import { heightAt, office, room, shop, studio } from './tones.js';

const T = TILE, H = SIDE / 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const byCount = (parts) => [...parts].sort((a, b) => b.count - a.count);

function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1;
  const t = clamp(((px - ax) * dx + (py - ay) * dy) / l2, 0, 1);
  return [Math.hypot(px - (ax + t * dx), py - (ay + t * dy)), t];
}
/** 点到折线的距离，以及最近处的插值高度（折线的点是 [x, y, h]）。 */
function polyDist(px, py, pts) {
  let best = Infinity, h = 0;
  for (let i = 0; i + 1 < pts.length; i++) {
    const [d, t] = segDist(px, py, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
    if (d < best) { best = d; h = pts[i][2] + (pts[i + 1][2] - pts[i][2]) * t; }
  }
  return [best, h];
}
/** 折线按间距重新取点，高度沿线插值。 */
function resample(pts, step) {
  const out = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, ay, ah] = pts[i], [bx, by, bh] = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / step));
    for (let k = 0; k < n; k++) { const t = k / n; out.push([ax + (bx - ax) * t, ay + (by - ay) * t, ah + (bh - ah) * t]); }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

/** 沿折线铺一条带子（路、溪面），每个点的高度由 zAt 给。 */
function ribbon(b, pts, width, mat, zAt) {
  const m = b.mat(mat);
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
    const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * width / 2, ny = (dx / l) * width / 2;
    const za = zAt(ax, ay, i), zb = zAt(bx, by, i + 1);
    b.quad([ax - nx, ay - ny, za], [bx - nx, by - ny, zb], [bx + nx, by + ny, zb], [ax + nx, ay + ny, za], m, [0, 0, 1]);
  }
}

export function buildFused(world, { logo = null, items = new Map() } = {}) {
  const seed = worldSeed(world);
  const b = new Builder({ seed });
  const lines = [];
  const ctx = makeContext(b, seed, { logo, items }, lines);
  plinth(b, ctx);
  const regions = [...world.regions].sort((a, c) => c.count - a.count).slice(0, 3);
  const town = regions.find((r) => r.tone === 'street') || regions[0];
  const home = regions.find((r) => r.tone === 'room') || regions[1];
  const travel = regions.find((r) => r.tone === 'snow_mountain') || regions[2];
  lines.push(`融合：街镇 ${town?.key}、家 ${home?.key}、山 ${travel?.key} 在同一片地上`);

  // ---------------------------------------------------------------- 先定位置：楼、房间、地标台地、池塘、溪、路
  const tparts = byCount(town.parts);
  const lots = [
    { x0: -11.55, y0: 3.0, w: 6.7, d: 7.55, build: (p) => office(b, ctx, p, -11.55, 3.0, 6.7, 7.55) },
    { x0: -4.45, y0: 3.8, w: 4.1, d: 6.75, build: (p) => studio(b, ctx, p, -4.45, 3.8, 4.1, 6.75) },
    { x0: -11.4, y0: -6.5, w: 3.8, d: 3.6, build: (p) => shop(b, ctx, p, -11.4, -6.5, 3.8, 3.6) },
  ];
  const roomBox = { x0: 0.06, x1: 8.16, y0: -8.76, y1: -0.06 };
  const peakPart = byCount(travel.parts).find((p) => (p.items || []).some((it) => it.kind === 'ski_mountain')) || travel.parts[0];
  const peakH = 5.0 + floorsFor(peakPart.count);
  // 地标台地：第一个最高（中间），第二个低一点（左边），第三个直接落在池塘边（右边，不垫台）
  const terraces = [
    { x: 6.2, y: 4.6, w: 4.2, d: 2.8, h: 1.0, plaza: true },
    { x: 2.3, y: 4.3, w: 3.5, d: 3.0, h: 0.55 },
    { x: 9.9, y: 1.0, w: 2.6, d: 3.0, h: 0 },
  ];
  const pond = { x: 10.3, y: -1.95, rx: 1.3, ry: 1.0, level: -0.1 };
  // 溪：从山上沿右边下来，绕过亭子的右边落进池塘，再往右前流到方块边上。高度等地形算好再定（见下面）
  const creekXY = [[10.6, 9.8], [11.0, 8.0], [11.3, 6.0], [11.4, 4.1], [11.4, 2.4], [11.25, 0.6], [10.9, -1.0], [10.3, -1.95], [11.1, -3.4], [12.0, -4.6]];
  let creek = creekXY.map(([x, y]) => [x, y, 0]);
  // 路：街镇里一条巷子接到山脚，沿台地前面走，两处台阶上台；马路尽头一条小路从房间前面拐到右边，经过池塘
  const lane = [[-6.0, -7.4, 0], [-5.6, -1.6, 0], [-2.8, 0.9, 0], [-0.4, 1.7, 0], [2.0, 2.0, 0], [5.0, 2.3, 0], [8.3, 2.4, 0]];
  const garden = [[-0.8, -10.0, 0], [2.0, -9.95, 0], [6.0, -9.8, 0], [8.7, -9.3, 0], [8.9, -6.0, 0], [8.65, -3.0, 0], [8.5, -0.6, 0], [8.3, 2.4, 0]];
  const paths = [resample(lane, 0.3), resample(garden, 0.3)];

  // ---------------------------------------------------------------- 地形
  const lotMask = (x, y) => {
    let m = 0;
    for (const l of lots) m = Math.max(m, (1 - smooth(0.25, 1.0, Math.max(l.x0 - x, x - (l.x0 + l.w), 0))) * (1 - smooth(0.25, 1.0, Math.max(l.y0 - y, y - (l.y0 + l.d), 0))));
    m = Math.max(m, (1 - smooth(0.2, 0.9, Math.max(roomBox.x0 - x, x - roomBox.x1, 0))) * (1 - smooth(0.2, 0.9, Math.max(roomBox.y0 - y, y - roomBox.y1, 0))));
    if (x < 0 && y < 10.6) m = Math.max(m, 1 - smooth(-1.2, 0.2, x));   // 街镇本身是平的
    return m;
  };
  const ridge = (x, y) => (x < 0.5 ? 1.3 * smooth(10.6, 12, y) * (0.65 + 0.7 * noise2(x * 0.45, 3.3, seed)) : 0);
  const zoneTravel = (x, y) => smooth(-0.8, 0.8, x) * smooth(-0.6, 0.8, y);
  const raw = (x, y) => {
    let h = heightAt(x, y, -0.6, 0.11, 11.0, 11.78, peakH, { shelf: false }) * smooth(-1.5, 1.5, x + 0.4 * y - 2);
    h *= 0.45 + 0.55 * smooth(12.0, 10.4, x);   // 右侧切面看得见，贴边的那一段压低一些
    h = Math.max(h * smooth(0, 1, zoneTravel(x, y) + 0.35 * smooth(6, 12, y)), ridge(x, y));
    // 院子和山脚有一点起伏
    h += (noise2(x * 0.35, y * 0.35, seed + 5) - 0.5) * 0.35 * (1 - smooth(7, 11, y) * 0.5);
    return h;
  };
  // 溪的高度：顺着地面走，往下游只降不升；降得急的地方攒成一小道跌水（每道最多 0.35 米）
  {
    const pts = resample(creek, 0.3), iPond = pts.findIndex(([x, y]) => Math.hypot((x - pond.x) / pond.rx, (y - pond.y) / pond.ry) < 1);
    let h = Infinity, step = 0;
    for (let i = 0; i < pts.length; i++) {
      const g = i >= iPond && iPond >= 0 ? pond.level : Math.max(pond.level, raw(pts[i][0], pts[i][1]) - 0.18);
      if (g < h - 0.35 || i === 0) { h = g; step = 0; } else if (g < h) { step += h - g; if (step > 0.3) { h = g; step = 0; } }
      pts[i][2] = i >= iPond && iPond >= 0 ? pond.level - 0.02 * (i - iPond) / Math.max(1, pts.length - iPond) : h;
    }
    creek = pts;
  }
  const creekPts = creek;
  const heightFn = (x, y) => {
    let h = raw(x, y);
    // 台地：台面是平的，往外 0.5 米过渡
    for (const t of terraces) {
      const dx = Math.max(Math.abs(x - t.x) - t.w / 2, 0), dy = Math.max(Math.abs(y - t.y) - t.d / 2, 0), dd = Math.hypot(dx, dy);
      const k = 1 - smooth(0.05, 0.55, dd);
      h = h * (1 - k) + t.h * k;
    }
    h *= 1 - lotMask(x, y);
    // 溪和池塘往下挖
    const [dc, hc] = polyDist(x, y, creek);
    const bank = smooth(0.25, 0.75, dc);
    h = Math.min(h, hc - 0.12 + bank * 3);
    const pr = Math.hypot((x - pond.x) / pond.rx, (y - pond.y) / pond.ry);
    if (pr < 1.35) h = Math.min(h, pond.level - 0.3 * (1 - Math.min(1, pr * pr)) + smooth(0.85, 1.35, pr) * 3 - 0.02);
    // 方块边上收一点，免得地形顶到外沿还是一块平板
    const edge = Math.min(H - Math.abs(x), H - Math.abs(y));
    h -= (1 - smooth(0, 0.5, edge)) * 0.06;
    return Math.max(-0.45, h);
  };
  const groundFn = (x, y, z, nx, ny, nz) => {
    const hz = z - T;
    const [dc] = polyDist(x, y, creek);
    const pr = Math.hypot((x - pond.x) / pond.rx, (y - pond.y) / pond.ry);
    if (pr < 1.12 || dc < 0.45) return 'sand';
    const wob = (noise2(x * 0.8, y * 0.8, seed + 9) - 0.5) * 0.9;
    if (hz > 1.4 + wob && zoneTravel(x, y) > 0.3) return 'mountain_scene';
    if (nz < 0.72) return 'mrock';
    return noise2(x * 0.6, y * 0.6, seed + 11) > 0.72 ? 'leaf_light_ground' : 'grass';
  };
  b.custom.mountain_scene = { ...MATERIALS.mountain, id: 'mountain_scene', pat: { ...MATERIALS.mountain.pat, z0: T, peak: peakH } };
  b.custom.leaf_light_ground = { ...MATERIALS.grass, id: 'leaf_light_ground', c: '#9CCB72' };
  const lookup = (id) => b.custom[id] || MATERIALS[id];
  b.custom.terrain = { id: 'terrain', c: '#8CC26A', pat: { t: 'terrain', fn: groundFn, lookup }, ground: true };
  b.custom.terrain_cut = { id: 'terrain_cut', c: '#9A6440', pat: { t: 'terrain', fn: (x, y, z) => (z > 1.3 ? 'mrock_cut' : 'soil_top'), lookup } };
  for (const id of ['grass', 'sand', 'mrock', 'mrock_cut', 'soil_top', 'leaf_light_ground', 'mountain_scene']) b.mat(id);
  const N = 96;
  b.object(() => b.heightfield(-H, -H, H, H, N, N, (x, y) => T + heightFn(x, y), 'terrain', { base: 0, skirt: 'terrain_cut' }));
  const zAt = (x, y) => T + heightFn(x, y);

  // ---------------------------------------------------------------- 水：溪面、小瀑布、池塘、从方块右侧泻下去
  b.object(() => {
    ribbon(b, creekPts, 0.5, 'water', (x, y, i) => T + creekPts[i][2] + 0.02);
    for (let i = 0; i + 1 < creekPts.length; i++) {
      const [ax, ay, ah] = creekPts[i], [bx, by, bh] = creekPts[i + 1];
      if (ah - bh > 0.12) {   // 一段跌水：竖着一片白水，底下一圈水花，上沿两块石头
        const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * 0.26, ny = (dx / l) * 0.26;
        b.quad([bx - nx, by - ny, T + bh], [bx + nx, by + ny, T + bh], [bx + nx, by + ny, T + ah + 0.04], [bx - nx, by - ny, T + ah + 0.04], 'waterfall', [dx / l, dy / l, 0.2]);
        for (let k = 0; k < 3; k++) b.sphere(bx + (k - 1) * 0.14, by, T + bh + 0.04, 0.09, 'white', { sz: 0.5, segs: 8, rings: 4 });
        for (const sgn of [-1, 1]) b.sphere(bx + nx * 1.5 * sgn, by + ny * 1.5 * sgn, T + ah - 0.02, 0.16, 'rock_garden', { sz: 0.7, segs: 8, rings: 5 });
      }
    }
    const steps = 28, pts = [];
    for (let k = 0; k < steps; k++) { const a = (k / steps) * Math.PI * 2; pts.push([pond.x + Math.cos(a) * pond.rx * 1.08, pond.y + Math.sin(a) * pond.ry * 1.08]); }
    b.extrude(pts, 'z', T + pond.level - 0.02, T + pond.level + 0.02, 'water');
    // 破边：溪到了方块右侧，一道瀑布顺着侧面落到底，底下一小片水和水花
    const fy = -4.6, fz = T + pond.level - 0.04;
    b.box(H - 0.05, fy - 0.42, -SIDE / 2 * 0.3, H + 0.12, fy + 0.42, fz, 'waterfall');
    b.box(H + 0.02, fy - 0.5, -3.6, H + 1.9, fy + 0.6, -3.58, 'water');
    for (let k = 0; k < 7; k++) b.sphere(H + 0.25 + (k % 3) * 0.3, fy - 0.35 + k * 0.12, -3.55, 0.13 + (k % 2) * 0.05, 'white', { sz: 0.55, segs: 8, rings: 4 });
    for (const [dy, r] of [[-0.75, 0.32], [0.8, 0.28]]) b.sphere(H - 0.1, fy + dy, fz - 0.05, r, 'rock_garden', { sx: 0.9, sz: 0.7, segs: 10, rings: 6 });
  });

  // ---------------------------------------------------------------- 路、台阶、台地
  b.object(() => {
    // 马路：只在街镇前面，尽头收成小路
    b.box(-H + 0.06, -H + 0.06, T, -0.6, -H + 4.06, T + 0.05, 'asphalt');
    for (let i = 0; i < 6; i++) b.box(-H + 1.3 + i * 0.8, -H + 0.66, T + 0.05, -H + 1.75 + i * 0.8, -H + 3.46, T + 0.07, 'stripe');
    for (let i = 0; i < 4; i++) b.box(-H + 6.05 + i * 1.9, -H + 1.99, T + 0.05, -H + 7.15 + i * 1.9, -H + 2.13, T + 0.07, 'stripe_yellow');
    b.box(-H + 0.06, -H + 4.06, T, -0.6, -H + 4.3, T + 0.14, 'curb');
    // 街镇的铺地：楼前一大片，边上不齐，接着草
    const plaza = [];
    for (let k = 0; k <= 24; k++) {
      const t = k / 24, x = -11.75 + t * 11.2;
      plaza.push([x, 10.9 + (noise2(x * 0.9, 1, seed) - 0.5) * 0.5]);
    }
    for (let k = 0; k <= 16; k++) { const t = k / 16, y = 10.9 - t * (10.9 + 7.7); plaza.push([-0.5 + (noise2(2, y * 0.9, seed) - 0.5) * 0.7 - (y < -6 ? 0 : 0.2), y]); }
    plaza.push([-11.75, -7.7]);
    b.extrude(plaza, 'z', T - 0.02, T + 0.03, 'paving');
  });
  for (const p of paths) b.object(() => ribbon(b, p, 0.85, 'paving_plaza', (x, y) => zAt(x, y) + 0.03));
  for (const t of terraces) b.object(() => {
    const x0 = t.x - t.w / 2, x1 = t.x + t.w / 2, y0 = t.y - t.d / 2, y1 = t.y + t.d / 2;
    if (t.h > 0.15) {   // 台地前沿和两侧一圈石砌的挡土墙
      b.box(x0 - 0.1, y0 - 0.12, T - 0.1, x1 + 0.1, y0 + 0.05, T + t.h + 0.06, 'stone_dark');
      b.box(x0 - 0.12, y0, T - 0.1, x0 + 0.05, y1, T + t.h + 0.06, 'stone_dark');
      b.box(x1 - 0.05, y0, T - 0.1, x1 + 0.12, y1, T + t.h + 0.06, 'stone_dark');
    }
    if (t.h > 0.1) b.box(x0, y0, T + t.h - 0.02, x1, y1, T + t.h + 0.04, t.plaza ? 'paving_plaza' : 'sand');
  });
  // 台阶：路爬上台地的地方
  for (const [x, y0, y1, z0, z1, w] of [[2.3, 1.95, 2.85, 0, 0.55, 0.9], [6.2, 2.25, 3.25, 0, 1.0, 1.0]]) b.object(() => {
    const n = Math.max(2, Math.round((z1 - z0) / 0.14)), dy = (y1 - y0) / n;
    for (let k = 0; k < n; k++) b.box(x - w / 2, y0 + k * dy, T + z0 - 0.05, x + w / 2, y1, T + z0 + ((k + 1) * (z1 - z0)) / n, 'stp_steps');
  });

  // ---------------------------------------------------------------- 街镇：三栋楼和街上的东西（不再铺自己的地块）
  tparts.slice(0, 3).forEach((p, i) => { const h = lots[i].build(p); lines.push(`街镇 · ${p.key}：${p.count} 件 → ${floorsFor(p.count)} 层（${h.toFixed(1)} 米）`); });
  const rand = ctx.rand('street');
  const sy = -H + 4.6;
  for (const x of [-7.0, -1.6]) b.object(() => b.at(x, sy - 0.2, T, () => L.streetLamp(b, 3.0)));
  b.object(() => b.at(-4.1, sy + 0.3, T, () => L.bench(b)));
  for (let i = 0; i < 4; i++) b.object(() => b.at(-10.6 + i * 1.3, sy - 0.25, T, () => L.bollard(b)));
  b.object(() => {
    b.cyl(-4.8, -1.4, T, 1.05, 0.42, 'stone_trim', { sides: 24 });
    b.cyl(-4.8, -1.4, T, 0.9, 0.44, 'grass', { sides: 24 });
    b.at(-4.8, -1.4, T + 0.44, () => L.tree(b, 2.6, 1.15));
  });
  for (const x of [-10.4, -7.0]) b.object(() => b.at(x, 2.4, T, () => L.planter(b, rand)));
  b.object(() => b.at(-1.5, 3.2, T, () => L.bike(b)));
  b.object(() => b.at(-5.2, 2.6, T, () => L.scooter(b)));

  // ---------------------------------------------------------------- 家：剖开的房间立在院子里
  room(b, ctx, { x0: 0, x1: H, y0: -H, y1: 0 }, home, { fused: true });

  // ---------------------------------------------------------------- 山：松树和台地上的地标
  const rp = ctx.rand('pines'), spots = [];
  for (let tries = 0, placed = 0; placed < 13 && tries < 4000; tries++) {
    const x = -0.5 + rp() * 12.2, y = 5.6 + rp() * 6.2;
    if (spots.some(([sx, sy2]) => Math.hypot(x - sx, y - sy2) < 1.2)) continue;
    const h = heightFn(x, y);
    if (h > peakH * 0.42 || h < 0.4) continue;
    if (Math.abs(heightFn(x + 0.3, y) - h) + Math.abs(heightFn(x, y + 0.3) - h) > 0.8) continue;
    if (polyDist(x, y, creek)[0] < 0.7) continue;
    const ph = 1.3 + rp() * 0.9;
    b.object(() => b.at(x, y, T + h - 0.08, () => L.pine(b, ph)));
    spots.push([x, y]); placed++;
  }
  const marks = byCount(travel.parts).flatMap((p) => (p.items || []).filter((it) => it.kind === 'landmark').map((it) => ({ name: it.name, part: p.key })));
  marks.slice(0, 3).forEach((m, i) => { const t = terraces[i]; ctx.placeLandmark(m.name, { ...t, z: T + t.h + (t.h > 0.1 ? 0.04 : heightFn(t.x, t.y)) }, m.part); });
  lines.push(`雪山：${peakPart.key} ${peakPart.count} 件 → 山高 ${peakH} 米；地标站在三块台地上`);

  // ---------------------------------------------------------------- 植被：地段之间、山脚、池边、方块边上
  const blocked = (x, y, r) => {
    if (Math.abs(x) > H - 0.2 || Math.abs(y) > H - 0.2) return true;
    for (const l of lots) if (x > l.x0 - r && x < l.x0 + l.w + r && y > l.y0 - r && y < l.y0 + l.d + r) return true;
    if (x > roomBox.x0 - r && x < roomBox.x1 + r && y > roomBox.y0 - r && y < roomBox.y1 + r) return true;
    if (x < -0.4 && y < 10.9 && y > -7.8) return true;                       // 街镇的铺地上不长树（楼前另有行道树）
    if (y < -7.7 && x < -0.5) return true;                                    // 马路
    for (const t of terraces) {
      if (Math.abs(x - t.x) < t.w / 2 + r && Math.abs(y - t.y) < t.d / 2 + r) return true;
      // 地标朝镜头的一侧（右前方）不种大树，免得挡住
      if (r > 0.5 && x > t.x - t.w / 2 - 0.6 && x < t.x + t.w / 2 + 2.8 && y > t.y - t.d / 2 - 2.8 && y < t.y + t.d / 2 + 0.6) return true;
    }
    if (Math.hypot((x - pond.x) / pond.rx, (y - pond.y) / pond.ry) < 1.15 + r) return true;
    if (polyDist(x, y, creek)[0] < 0.45 + r) return true;
    for (const p of paths) if (polyDist(x, y, p)[0] < 0.55 + r) return true;
    return false;
  };
  const rv = ctx.rand('green'), plants = [];
  for (let tries = 0; tries < 6000 && plants.length < 70; tries++) {
    const x = -H + rv() * SIDE, y = -H + rv() * SIDE, big = rv() < 0.45, r = big ? 0.9 : 0.45;
    if (blocked(x, y, big ? 0.35 : 0.1)) continue;
    if (plants.some((p) => Math.hypot(p[0] - x, p[1] - y) < (p[2] + r) * 0.85)) continue;
    const h = heightFn(x, y);
    if (h > 2.2) continue;
    // 越靠近地段的交界、池边、方块边，越容易长
    const border = Math.max(1 - smooth(0.4, 2.6, Math.abs(x)), 1 - smooth(0.4, 2.2, Math.abs(y + 0.0) * (x > 0 ? 1 : 3)),
      1 - smooth(0.6, 3.0, Math.hypot(x - pond.x, y - pond.y) - 1.4), 1 - smooth(0.2, 1.6, Math.min(H - Math.abs(x), H - Math.abs(y))), 0.18);
    if (rv() > border) continue;
    plants.push([x, y, r, big, h]);
  }
  const rt = ctx.rand('trees');
  for (const [x, y, , big, h] of plants) b.object(() => b.at(x, y, T + h - 0.04, () => {
    if (big) L.tree(b, 2.0 + rt() * 0.8, 0.85 + rt() * 0.3);
    else L.bush(b, 0.28 + rt() * 0.12, 4, rt);
  }));
  // 破边：方块看得见的两条边（前边、右边）上长树和灌木，树冠伸出去；右前角一块大石头探出来
  const edgeTrees = [[1.4, -11.45, 1.2], [5.6, -11.5, 1.05], [11.45, -9.4, 1.15], [11.5, 6.6, 0.9], [-11.5, -1.4, 0.95], [-11.35, 11.4, 1.1]];
  for (const [x, y, s] of edgeTrees) b.object(() => b.at(x, y, T + heightFn(x, y) - 0.04, () => L.tree(b, 2.2 + rt() * 0.5, s)));
  for (const [x, y] of [[3.2, -11.7], [7.4, -11.75], [9.6, -11.7], [11.75, -7.3], [11.75, -2.6], [11.8, 4.4]]) {
    b.object(() => b.at(x, y, T + heightFn(x, y) - 0.06, () => L.bush(b, 0.36, 4, rt)));
  }
  b.object(() => {
    b.sphere(11.6, -11.4, T - 0.2, 0.9, 'rock_garden', { sx: 1.1, sy: 0.9, sz: 0.75, segs: 10, rings: 7 });
    b.sphere(12.1, -10.6, T - 0.5, 0.6, 'rock_garden', { sx: 0.9, sy: 1.2, sz: 0.8, segs: 10, rings: 6 });
  });
  lines.push(`植被：${plants.length} 丛；方块前边、右边 ${edgeTrees.length} 棵树和 6 丛灌木探出去；溪从方块右侧泻下`);
  const occ = { min: [...b.min], max: [...b.max] };
  background(b);
  return { scene: b.finish(), occluders: occ, lines };
}
