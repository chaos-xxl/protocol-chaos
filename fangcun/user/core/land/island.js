// 海岛：海边那件大事最大的人（61 号）。海占满整个方块，前、右两个剖面剖到第三层，看得见水下的珊瑚和鱼；
// 一座岛在后半边，岛后面一座小山，山上的泉跌几道水流进海里；一道栈桥从岛的前沿伸出去，探出底座的右沿；
// 前沿一处海水从底座边上泻下去；岛前一块沙洲。另外两件改岛上的一部分：
//   街角 → 岛的右前一排楼（铺子），对着栈桥    室内房间 → 岛的左边一间剖开的小屋
//   雪山 → 岛后的山变高、积雪                  森林 → 岛上满是树    草地 → 岛上一片片花    运动场 → 沿岸一圈跑道
import * as L from '../library.js';
import { noise2 } from '../rng.js';
import { floorsFor } from '../rules.js';
import { FIT, OUTDOOR } from '../place/kinds.js';
import { ROOM_KINDS } from '../place/home.js';
import { flowers, railing, stairs, stoneLantern } from '../place/parts.js';
import { byCount, has, resample, ribbon, smooth } from '../place/util.js';
import { begin, blob, carve, claims, distTo, drawCreek, edgeFall, end, flatten, groundMaterials, H, label, routeCreek, scatter, SEA, seaBody, T, terrain, TOP_LAYERS, tree } from './kit.js';
import { bayGarden } from './welcome.js';
import { assignMarks, cottage, itemsOf, marksOf, placeOutdoor, settlement } from './dress.js';

const PIER_Y = -2.0, PIER_Z = 0.42;

export function buildIsland(world, plan, opts) {
  const { main, extras } = plan;
  const { seed, b, ctx, lines } = begin(world, opts, { sea: true });
  lines.push(...plan.lines);
  const rand = ctx.rand('island');
  const lv = floorsFor(byCount(main.parts || [])[0]?.count || main.count);
  const snowy = !!extras.snow_mountain, wooded = !!extras.forest, flowery = !!extras.meadow, loop = !!extras.track;
  const home = extras.room || null, town = extras.street || null;
  // 岛的位置和大小随数据变一点（不影响意思）：两个以海为主的人，岛也不一样
  const j = (k) => (rand() - 0.5) * k;
  const isl = blob(seed, -2.6 + j(1.6), 3.4 + j(1.0), 8.6 + j(1.0), 7.0 + j(0.8), { wob: 0.15 });
  const bar = blob(seed, 6.4 + j(1.4), -7.6 + j(1.0), 2.1, 1.6, { wob: 0.22, tag: 63 });
  const hillC = [-1.6, 8.6], peakH = (snowy ? 5.6 : 3.0) + 0.35 * lv;
  const near = (x, y) => Math.min(isl.d(x, y), bar.d(x, y));

  // ---------------------------------------------------------------- 先排位置
  const shore = (d, top) => (d < 1 ? SEA + 0.22 * smooth(1.0, 0.84, d) + top * smooth(0.8, 0.5, d) : SEA - 0.3 * smooth(1.0, 1.08, d) - 0.85 * smooth(1.05, 1.7, d));
  const hill = (x, y) => peakH * Math.exp(-(((x - hillC[0]) ** 2 + (y - hillC[1]) ** 2) / (3.8 * 3.8)) * 1.3) * smooth(1.02, 0.7, isl.d(x, y));
  const ground0 = (x, y) => Math.max(shore(isl.d(x, y), 0.85) + hill(x, y), shore(bar.d(x, y), 0.32));
  const cl = claims(), pads = [];
  const pad = (x, y, w, d, extra = {}) => { const p = { x, y, w, d, h: ground0(x, y), ...extra }; pads.push(p); return p; };
  // 栈桥从岛前沿的沙滩起，往 +x 一直伸出底座右沿 1 米
  let pierX0 = -2.6;
  while (pierX0 < 8 && isl.d(pierX0 + 0.2, PIER_Y) < 0.9) pierX0 += 0.2;
  const ledge = { x: -4.2, y: 6.4, w: 3.6, d: 2.6, h: Math.min(ground0(-4.2, 7.2), 1.5 + 0.25 * lv), edge: 0.6 };
  pads.push(ledge);
  const marks = [...marksOf(main), ...Object.values(extras).flatMap(marksOf)];
  const homeSlot = home ? pad(isl.cx - 4.4, isl.cy - 0.6, 6.6, 5.4) : null;
  if (homeSlot) { cl.add(homeSlot.x, homeSlot.y - 0.3, 6.6, 6.0, '小屋'); cl.add(homeSlot.x + 1.2, homeSlot.y - 4.8, 8.6, 3.6, '看进小屋的那一片'); }
  const townSlot = town ? pad(isl.cx + 4.0, isl.cy - 1.2, 6.8, 4.6) : null;
  if (townSlot) { cl.add(townSlot.x, townSlot.y + 0.2, 6.6, 4.8, '楼'); cl.add(townSlot.x, townSlot.y - 3.4, 6.6, 2.0, '楼前'); }
  // 地标的格子从后往前排：岛后的山上、岛中间（岛上没有小屋和楼时）、岛前的沙洲上。高的地标往后站
  const slots = [{ x: ledge.x, y: ledge.y + 0.1, z: T + ledge.h + 0.04, w: 3.4, d: 2.4, key: 'hill' }];
  if (!homeSlot && !townSlot) slots.push({ x: isl.cx, y: isl.cy - 1.8, z: T + 0.85 + SEA, w: 3.2, d: 2.6, key: 'mid' });
  slots.push({ x: bar.cx, y: bar.cy + 0.1, z: T + 0.32 + SEA, w: 3.0, d: 2.2, key: 'bar' });
  const used = assignMarks(ctx, marks, slots, lines);
  for (const { slot: s } of used) { cl.add(s.x, s.y, s.w + 0.6, s.d + 0.6, 'landmark'); if (s.key === 'mid') pads.push({ x: s.x, y: s.y, w: s.w, d: s.d, h: s.z - T }); }
  const onHill = opts.first || used.some((u) => u.slot.key === 'hill'), onBar = opts.first || used.some((u) => u.slot.key === 'bar');
  if (opts.first) cl.add(ledge.x, ledge.y, 3.95, 3.25, '灯塔');

  // ---------------------------------------------------------------- 地面：岛、山、沙洲、海底
  const creek = routeCreek([[hillC[0] + 0.6, hillC[1] + 1.4], [1.6, 9.0], [3.4, 7.8], [5.2, 6.9], [7.4, 6.2]], ground0, { level: SEA, wet: (x, y) => isl.d(x, y) > 1.0 });
  const height = (x, y) => {
    let h = flatten(ground0(x, y), x, y, pads);
    const land = smooth(1.05, 0.85, near(x, y));
    h += (noise2(x * 0.5, y * 0.5, seed + 5) - 0.5) * 0.22 * land;
    h = carve(h, x, y, creek);
    return Math.max(-1.2, h);
  };
  groundMaterials(b, { peak: snowy ? peakH : 0 });
  const ground = (x, y, z, nx, ny, nz) => {
    const hz = z - T, e = near(x, y);
    if (hz < SEA + 0.03) return e < 1.12 ? 'sea_floor' : e < 1.45 + (noise2(x * 0.6, y * 0.6, seed + 46) - 0.5) * 0.25 ? 'sea_floor_mid' : 'sea_floor_deep';
    if (distTo(x, y, creek) < 0.3) return 'mrock';
    if (snowy && hz > peakH * 0.5 + (noise2(x * 0.8, y * 0.8, seed) - 0.5) * 0.7) return 'mountain_scene';
    if (nz < 0.72) return 'mrock';
    if (e > 0.8 + (noise2(x * 0.7, y * 0.7, seed + 44) - 0.5) * 0.08) return 'sand';
    if (flowery && noise2(x * 0.3, y * 0.3, seed + 13) > 0.6) return ['carpet_yellow', 'carpet_pink', 'carpet_blue'][Math.min(2, Math.floor(noise2(x * 0.12, y * 0.12, seed + 14) * 3))];
    if (wooded) return noise2(x * 0.55, y * 0.55, seed + 12) > 0.64 ? 'leaf_litter' : 'forest_floor';
    return noise2(x * 0.6, y * 0.6, seed + 11) > 0.7 ? 'leaf_light_ground' : 'grass';
  };
  const cut = (x, y, z) => (z > T + 1.2 ? 'mrock_cut' : z < T + SEA + 0.05 ? 'sea_floor_mid' : z > -0.35 ? 'soil_top' : 'soil_b');
  const zAt = terrain(b, { height, ground, cut, base: -TOP_LAYERS, mats: ['grass', 'sand', 'mrock', 'mrock_cut', 'soil_top', 'soil_b', 'leaf_light_ground', 'sea_floor', 'sea_floor_mid', 'sea_floor_deep', 'forest_floor', 'leaf_litter', 'carpet_yellow', 'carpet_pink', 'carpet_blue', ...(snowy ? ['mountain_scene'] : [])] });

  // ---------------------------------------------------------------- 海：海水、浪花、珊瑚、鱼；前沿一处泻下去
  const coast = { poly: [[-H - 0.01, -H - 0.01], [H + 0.01, -H - 0.01], [H + 0.01, H + 0.01], [-H - 0.01, H + 0.01]], loops: [isl.loop, bar.loop], signed: (x, y) => (1 - near(x, y)) * 6 };
  seaBody(b, ctx, { coast, zAt, seed, avoid: (x, y) => Math.abs(y - PIER_Y) < 1.2 && x > pierX0 });
  edgeFall(b, 'front', -7.8, T + SEA, { w: 1.6 });
  drawCreek(b, creek, 0.45, { banks: ctx.rand('island:brook') });
  b.object(() => { for (const [x, y, r] of [[3.4, 7.2, 0.45], [5.0, 6.5, 0.5], [0.9, 9.6, 0.5], [6.9, 5.6, 0.4]]) b.sphere(x, y, zAt(x, y) + r * 0.3, r, 'rock_garden', { sx: 1.2, sy: 0.9, sz: 0.75, segs: 10, rings: 6 }); });

  // ---------------------------------------------------------------- 栈桥：木板、桩子、尽头一块平台和一盏灯，探出底座右沿
  const deckZ = T + SEA + PIER_Z, endX0 = 9.6, endX1 = H + 1.0;
  b.object(() => {
    b.box(pierX0, PIER_Y - 0.65, deckZ - 0.1, endX0, PIER_Y + 0.65, deckZ, 'deck');
    b.box(endX0, PIER_Y - 1.4, deckZ - 0.1, endX1, PIER_Y + 1.2, deckZ, 'deck');
    for (let x = pierX0 + 1.2; x < H - 0.3; x += 1.7) for (const s of [-1, 1]) {
      const w = x > endX0 ? 1.3 : 0.6, y = PIER_Y + s * w;
      b.cyl(x, y, zAt(x, y) - 0.1, 0.09, deckZ - zAt(x, y) + 0.05, 'wood_dark', { sides: 8 });
    }
    railing(b, endX0 + 0.1, PIER_Y + 1.12, endX1 - 0.1, PIER_Y + 1.12, deckZ, { h: 0.6, every: 0.9 });
    for (const y of [PIER_Y - 1.345, PIER_Y - 0.897]) {
      b.cyl(endX1 - 0.147, y, deckZ - 0.931, 0.032, 1.18, 'metal_light', { sides: 8 });
      b.cylX(endX1 - 0.39, endX1 - 0.146, y, deckZ + 0.23, 0.032, 'metal_light', { sides: 8 });
      b.cyl(endX1 - 0.39, y, deckZ, 0.032, 0.259, 'metal_light', { sides: 8 });
    }
    for (let k = 0; k < 4; k++) b.box(endX1 - 0.227, PIER_Y - 1.35, deckZ - 0.25 - k * 0.22, endX1 - 0.067, PIER_Y - 0.899, deckZ - 0.21 - k * 0.22, 'wood_dark');
    b.at(endX0 + 0.3, PIER_Y + 0.95, deckZ, () => stoneLantern(b));
  });
  cl.add((pierX0 + endX1) / 2, PIER_Y, endX1 - pierX0, 3.0, '栈桥');

  // ---------------------------------------------------------------- 另外两件：小屋、楼
  const roomLeft = [];
  if (homeSlot) {
    const r = cottage(b, ctx, home, { x: homeSlot.x, y: homeSlot.y + 0.4, z: T + homeSlot.h, w: 6.4, d: 4.2 }, { roof: 'roof_grey', wall: 'white' });
    lines.push(`小屋 · ${label(home)}：岛的左边一间剖开的小屋，屋里摆了 ${[...r.placed].join('、') || '（没有屋里的物件）'}`);
    roomLeft.push(...r.left);
  }
  if (townSlot) settlement(b, ctx, town, { x0: townSlot.x - 3.1, x1: townSlot.x + 3.3, y0: townSlot.y - 1.6, z: T + townSlot.h }, { lines });
  // 地标
  for (const { m, slot } of used) ctx.placeLandmark(m.name, slot, m.part, m.item);
  if (onHill) b.object(() => {
    const x0 = ledge.x - ledge.w / 2, x1 = ledge.x + ledge.w / 2, y0 = ledge.y - ledge.d / 2;
    b.box(x0 - 0.1, y0 - 0.14, T + ledge.h - 1.2, x1 + 0.1, y0 + 0.05, T + ledge.h + 0.06, 'stone_wall');
    b.box(x0, y0, T + ledge.h - 0.02, x1, ledge.y + ledge.d / 2, T + ledge.h + 0.04, 'paving_plaza');
    stairs(b, ledge.x + 1.2, y0 - 1.6, y0, zAt(ledge.x + 1.2, y0 - 1.6) - 0.05, T + ledge.h, 0.9);
  });

  // ---------------------------------------------------------------- 户外物件
  // 栈桥和店门口各自有一块空地，个人湿衣与店里气瓶可以同时画，来源也各自保留。
  const personal = itemsOf(main).find(it => it.kind === 'dive_gear');
  const rental = townSlot && itemsOf(town).find(it => it.kind === 'dive_gear');
  // 人走在栈桥外段，身后给湿衣架、前方给三脚架留出位置。
  const stroll = pierX0 + .75, from = personal ? Math.max(stroll, endX0 - 4.16) + 1.04 : stroll;
  if (endX0 - from > 1.6) b.actor('walk', { at: [from, PIER_Y, deckZ], to: [endX0 + .42, PIER_Y, deckZ] });
  if (personal) {
    const x = Math.max(pierX0 + 0.75, endX0 - 4.16);
    b.feature(personal, 'dive_gear', () => b.object(() => b.at(x, PIER_Y + 0.33, deckZ, () => L.diveGear(b, true))), { angle: -41, elevation: 37 });
    lines.push('岛上 · 潜水装备在栈桥边');
  }
  if (rental) {
    b.feature(rental, 'dive_gear', () => b.object(() => b.at(townSlot.x - 2.23, townSlot.y - 2.42,
      T + townSlot.h + 0.04, { scale: 0.8 }, () => L.diveGear(b))), { angle: -27 });
    lines.push('岛上 · 气瓶架在店铺前');
  }
  const out = [], seen = new Set();
  for (const r of [main, ...Object.values(extras)]) for (const it of itemsOf(r)) {
    if (it.key && (it.key === personal?.key || it.key === rental?.key)) continue;
    if (r === home && ROOM_KINDS.has(it.kind)) continue;
    if (r === town && ['logo_sign', 'mini_pc', 'tiny_cube', 'espresso_machine', 'laptop'].includes(it.kind)) continue;
    if (it.kind === 'ski_mountain' || seen.has(it.kind)) continue;
    seen.add(it.kind); out.push(it);
  }
  for (const it of roomLeft) if (!seen.has(it.kind) && OUTDOOR[it.kind]) { seen.add(it.kind); out.push(it); }
  const spots = [
    { x: 8.2, y: PIER_Y - 2.1, z: T + SEA - 0.12, size: 'water' },
    { x: endX0 + 1.6, y: PIER_Y - 0.2, z: deckZ, size: 'small', rot: -10 },
    ...beachSpots(isl, cl),
  ];
  if (opts.first) bayGarden(b, ctx, opts.first, { deckZ, ledge, bar, townSlot, homeSlot, spots, zAt, T, SEA });
  else placeOutdoor(b, ctx, out, spots, zAt, lines, '岛上', { OUTDOOR, FIT });

  // ---------------------------------------------------------------- 树、花、石头
  const rv = ctx.rand('island-veg'), taken = [];
  const onLand = (x, y, lo, hi) => { const e = isl.d(x, y); return e > lo && e < hi; };
  const okAt = (x, y) => cl.free(x, y, 0.5) && distTo(x, y, creek) > 0.7 && !spots.some((s) => s.used && Math.hypot(s.x - x, s.y - y) < 1.4);
  // 沙滩上一圈棕榈，靠前的多一点
  const palms = scatter(rv, { n: 7 + 2 * lv, box: [-11.5, -5.0, 6.5, 11.0], gap: 1.6, taken, ok: (x, y) => onLand(x, y, 0.78, 0.94) && okAt(x, y) && (y < 4 || rv() < 0.5) });
  for (const [x, y] of palms) tree(b, x, y, zAt(x, y) - 0.05, 'palm', rv);
  if (onBar) tree(b, bar.cx - 1.3, bar.cy + 0.9, zAt(bar.cx - 1.3, bar.cy + 0.9) - 0.05, 'palm', rv, 0.85);
  else tree(b, bar.cx, bar.cy, zAt(bar.cx, bar.cy) - 0.05, 'palm', rv);
  // 山上和岛中间：雪山就是雪松，森林就是满岛的树，其余是圆冠树和灌木
  const nTrees = wooded ? 26 + 3 * lv : snowy ? 12 : 9;
  for (const [x, y] of scatter(rv, { n: nTrees, box: [-11, -2, 6, 11.5], gap: wooded ? 1.0 : 1.5, taken, ok: (x, y) => onLand(x, y, 0, 0.76) && okAt(x, y) })) {
    const hz = zAt(x, y) - T, k = rv();
    const kind = snowy && hz > peakH * 0.35 ? 'snowpine' : wooded ? (k < 0.4 ? 'pine' : k < 0.8 ? 'round' : 'birch') : k < 0.6 ? 'round' : k < 0.8 ? 'blossom' : 'palm';
    tree(b, x, y, zAt(x, y) - 0.06, kind, rv);
  }
  b.object(() => {
    for (const [x, y] of scatter(rv, { n: 30, box: [-11, -4, 6, 11.5], gap: 0.6, taken, ok: (x, y) => onLand(x, y, 0.1, 0.86) && okAt(x, y) })) {
      b.at(x, y, zAt(x, y) - 0.03, () => (rv() < 0.5 ? L.bush(b, 0.22 + rv() * 0.12, 3, rv) : flowers(b, rv, { n: 5, r: 0.22 })));
    }
    // 沙滩上的石头和漂木
    for (const [x, y] of scatter(rv, { n: 10, box: [-11.5, -5, 7, 11], gap: 1.2, taken, ok: (x, y) => onLand(x, y, 0.9, 1.04) && okAt(x, y) })) {
      if (rv() < 0.7) b.sphere(x, y, zAt(x, y) + 0.05, 0.2 + rv() * 0.25, 'rock_garden', { sx: 1.3, sz: 0.6, segs: 8, rings: 5 });
      else b.at(x, y, zAt(x, y) + 0.06, { rot: rv() * 180 }, () => b.cylX(-0.55, 0.55, 0, 0, 0.07, 'wood_light', { sides: 6 }));
    }
  });
  // 运动场那件在：沿岸一圈跑道
  if (loop) {
    const ring = isl.loop.map(([x, y]) => [isl.cx + (x - isl.cx) * 0.74, isl.cy + (y - isl.cy) * 0.74, 0]);
    b.feature(extras.track, 'track', () => b.object(() => ribbon(b, ring, 0.9, 'track_red', (x, y) => zAt(x, y) + 0.03)));
    lines.push(`运动场 · ${label(extras.track)}：沿岸一圈跑道`);
  }
  if (snowy && byCount(extras.snow_mountain.parts || []).some((p) => has(p, 'ski_mountain'))) b.actor('snow', { box: [-6, 4, peakH * 0.3, 3, 12, peakH + 4], count: 220 });

  b.actor('birds', { at: [0, 0, 13], r: 7, count: 4 });
  b.actor('leaves', { box: [-10, -3, 0.8, 5, 10, 5], count: 24 });
  lines.push(`海岛：${label(main)} ${main.count} 件 → 岛后的山高 ${peakH.toFixed(1)} 米，${palms.length + 1} 棵棕榈；栈桥探出底座右沿，前沿一处海水泻下去，剖面里有珊瑚、海草和鱼`);
  return end(b, lines);
}

/** 沙滩上的空位：岛的前沿和左前，大的给躺椅、遮阳伞，高的给棕榈，小的给冲浪板、潜水装备。 */
function beachSpots(isl, cl) {
  const out = [];
  for (const [t, size] of [[-1.75, 'big'], [-2.1, 'small'], [-1.45, 'tall'], [-2.45, 'big'], [-2.75, 'small'], [-1.15, 'small']]) {
    const x = isl.cx + Math.cos(t) * isl.rx * 0.86, y = isl.cy + Math.sin(t) * isl.ry * 0.86;
    if (cl.free(x, y, 0.6) && isl.d(x, y) < 0.95) out.push({ x, y, size });
  }
  return out;
}
