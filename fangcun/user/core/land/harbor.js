// 港口小镇：街角那件最大、另一件是海边的人（61 号）。海占满前面三分之一，剖面看得见水下；
// 左边一段石砌的码头，楼沿着码头站成一排，正面朝海，楼前一条海边的步道（有咖啡机的那一处在步道上摆出桌椅和遮阳伞）；
// 右边一片沙滩，冲浪板、棕榈；海里一块礁石；码头伸出一道栈桥。楼后面的地往后慢慢升高，一条小溪从后面的坡上下来，穿过镇子流进海里。
// 另外一件：室内房间 → 坡上一间剖开的小屋    森林 → 后面的坡上满是树    草地 → 坡上一片片花    雪山 → 后面升起一座雪山
import * as L from '../library.js';
import { noise2 } from '../rng.js';
import { floorsFor } from '../rules.js';
import { FIT, OUTDOOR } from '../place/kinds.js';
import { ROOM_KINDS } from '../place/home.js';
import { archBridge, flowers, railing, stairs, stoneLantern, vineRow } from '../place/parts.js';
import { byCount, has, resample, ribbon, smooth } from '../place/util.js';
import { begin, blob, carve, claims, distTo, drawCreek, edgeTrees, end, flatten, groundMaterials, H, label, rim, routeCreek, scatter, SEA, seaBody, shore, T, terrain, TOP_LAYERS, tree } from './kit.js';
import { assignMarks, cottage, itemsOf, marksOf, placeOutdoor, settlement } from './dress.js';

const QUAY = 0.75;   // 码头比海面高多少

export function buildHarbor(world, plan, opts) {
  const { main, extras } = plan;
  const { seed, b, ctx, lines } = begin(world, opts, { sea: true, seaAt: (side, u) => side === 'front' || u < -3.0 });
  lines.push(...plan.lines, '港口小镇 · 最大的是街角、另一件是海边：楼沿着码头站成一排，正面朝海');
  const rand = ctx.rand('harbor');
  const sea = extras.beach, home = extras.room || null, wooded = !!extras.forest, flowery = !!extras.meadow, snowy = !!extras.snow_mountain;
  const lvSea = floorsFor(byCount(sea.parts || [])[0]?.count || 1);
  const j = (k) => (rand() - 0.5) * k;
  const coast = shore(seed, [[-H - 0.3, -4.8 + j(0.6)], [-5.0, -4.2], [0.6, -3.9 + j(0.6)], [4.6, -4.8], [8.6, -5.8 - 0.2 * lvSea], [H + 0.3, -6.4 - 0.2 * lvSea]]);
  const quayX = 1.8 + j(1.0);   // 码头在这以左，沙滩在这以右
  const reef = blob(seed, 7.2 + j(1.0), -9.4 + j(0.6), 1.9, 1.4, { wob: 0.25, tag: 77 });
  const cl = claims(), pads = [];

  // ---------------------------------------------------------------- 先排位置
  const P = [6.4 + j(1.0), 9.6], peakH = snowy ? 7.0 + 0.5 * floorsFor(byCount(extras.snow_mountain.parts || [])[0]?.count || 1) : 0;
  const land0 = (x, y) => {
    const d = coast.signed(x, y);
    let h = (x < quayX ? QUAY + SEA : SEA + 0.05 + 0.35 * smooth(0, 2.2, d)) + 1.6 * smooth(1.5, 14, d) + (noise2(x * 0.2, y * 0.2, seed + 2) - 0.5) * 0.2 * smooth(3, 6, d);
    h += 1.6 * smooth(4, 11.5, y) * (0.8 + noise2(x * 0.25, y * 0.25, seed + 4) * 0.4);
    if (snowy) h = Math.max(h, peakH * Math.exp(-(((x - P[0]) / 4.6) ** 2 + ((y - P[1]) / 3.4) ** 2)));
    return Math.min(h, 0.9 + (H - x) * 1.6);   // 贴着右沿的压低，免得切出一面土墙
  };
  const seaH = (x, y) => SEA - 0.3 - 0.85 * smooth(0, 3.5, -coast.signed(x, y)) + (noise2(x * 0.7, y * 0.7, seed + 43) - 0.5) * 0.2;
  // 一排楼：沿着码头，楼前留一条 2 米的步道
  const promY = (x) => coast.yAt(x) + 0.2;
  const rowY = Math.max(...[-10, -6, -2].map((x) => promY(x))) + 2.2;
  const rowSlot = { x0: -11.2, x1: quayX - 0.6, y0: rowY };
  pads.push({ x: (rowSlot.x0 + rowSlot.x1) / 2, y: rowY + 2.4, w: rowSlot.x1 - rowSlot.x0 + 0.6, d: 5.6, h: land0(-5, rowY - 1.0) + 0.05, edge: 0.8 });
  cl.add((rowSlot.x0 + rowSlot.x1) / 2, rowY + 2.4, rowSlot.x1 - rowSlot.x0, 5.4, '楼');
  cl.add((rowSlot.x0 + rowSlot.x1) / 2, rowY - 1.1, rowSlot.x1 - rowSlot.x0, 2.0, '步道');
  const homeSlot = home ? { x: 5.4 + j(1.0), y: 3.4 + j(0.6), w: 6.6, d: 4.4 } : null;
  if (homeSlot) { pads.push({ x: homeSlot.x, y: homeSlot.y - 0.4, w: 7.2, d: 6.0, h: land0(homeSlot.x, homeSlot.y) }); cl.add(homeSlot.x, homeSlot.y - 0.4, 7.0, 6.0, '小屋'); cl.add(homeSlot.x + 1.4, homeSlot.y - 4.2, 8.0, 2.4, '看进小屋的那一片'); }
  const slots = [{ x: -6.0, y: 9.0, w: 3.4, d: 2.6, key: 'hill' }, { x: reef.cx, y: reef.cy + 0.1, w: 2.8, d: 2.2, key: 'reef' }, { x: -0.6, y: 8.6, w: 3.4, d: 2.6, key: 'hill2' }].filter((s) => cl.free(s.x, s.y, 0.4));
  const used = assignMarks(ctx, [...marksOf(main), ...Object.values(extras).flatMap(marksOf)], slots, lines);
  for (const { slot: s } of used) { cl.add(s.x, s.y, s.w + 0.6, s.d + 0.6, 'landmark'); if (s.key !== 'reef') pads.push({ x: s.x, y: s.y, w: s.w + 0.4, d: s.d + 0.4, h: land0(s.x, s.y) }); }
  const onReef = used.some((u) => u.slot.key === 'reef');

  // ---------------------------------------------------------------- 地面
  // 从山坡绕过街角楼的地基，沿着码头与小屋之间的空隙入海。河床用压平后的地面定高。
  const creek = routeCreek([[-2.6 + j(1.0), 11.4], [-3.4, 7.4], [-1.55, 6.0],
    [quayX - 0.45, rowY + 6.25], [quayX + 0.12, rowY + 5.2], [quayX + 0.13, rowY + 2.75],
    [quayX + 0.1, rowY + 1.2], [quayX + 0.4, rowY - 0.6], [quayX + 0.6, coast.yAt(quayX + 0.6) - 0.6]],
    (x, y) => flatten(land0(x, y), x, y, pads), { level: SEA, wet: (x, y) => coast.signed(x, y) < 0 });
  const height = (x, y) => {
    const d = coast.signed(x, y);
    let h = d < 0 ? seaH(x, y) : flatten(land0(x, y), x, y, pads);
    if (x < quayX && d >= 0 && d < 0.35) h = Math.max(h, QUAY + SEA);
    const r = reef.d(x, y);
    if (r < 1.3) h = Math.max(h, SEA - 0.5 + 0.85 * (1 - smooth(0.55, 1.15, r)) + (noise2(x * 1.4, y * 1.4, seed + 45) - 0.5) * 0.25 * smooth(0.4, 0.9, r));
    h = carve(h, x, y, creek, { inner: 0.29, outer: 0.87 });
    return Math.max(-1.2, h);
  };
  groundMaterials(b, { peak: peakH });
  const ground = (x, y, z, nx, ny, nz) => {
    const hz = z - T, d = coast.signed(x, y), r = reef.d(x, y);
    if (r < 1.3) return hz < SEA + 0.02 ? 'sea_floor_mid' : r < 0.6 && nz > 0.7 ? 'grass' : 'mrock';
    if (hz < SEA + 0.03) return d > -0.9 ? 'sea_floor' : d > -2.6 + (noise2(x * 0.6, y * 0.6, seed + 46) - 0.5) * 0.8 ? 'sea_floor_mid' : 'sea_floor_deep';
    if (x < quayX && d < 2.4 && y < rowY + 0.2) return nz < 0.5 ? 'stone_wall' : 'paving_plaza';
    if (x >= quayX && d < 2.6 + (noise2(x * 0.7, y * 0.7, seed + 44) - 0.5) * 0.9) return 'sand';
    if (distTo(x, y, creek) < 0.32) return 'mrock';
    if (snowy && hz > peakH * 0.4) return 'mountain_scene';
    if (nz < 0.72) return 'mrock';
    if (wooded && y > 5) return noise2(x * 0.55, y * 0.55, seed + 12) > 0.64 ? 'leaf_litter' : 'forest_floor';
    if (flowery && noise2(x * 0.3, y * 0.3, seed + 13) > 0.55) return ['carpet_yellow', 'carpet_pink', 'carpet_blue'][Math.min(2, Math.floor(noise2(x * 0.12, y * 0.12, seed + 14) * 3))];
    return noise2(x * 0.6, y * 0.6, seed + 11) > 0.7 ? 'leaf_light_ground' : 'grass';
  };
  const cut = (x, y, z) => (z > T + 1.2 ? 'mrock_cut' : coast.signed(x, y) < 0.3 ? 'sea_floor_mid' : z > -0.35 ? 'soil_top' : 'soil_b');
  const zAt = terrain(b, { height, ground, cut, base: -TOP_LAYERS, mats: ['grass', 'sand', 'mrock', 'mrock_cut', 'soil_top', 'soil_b', 'leaf_light_ground', 'stone_wall', 'paving_plaza', 'sea_floor', 'sea_floor_mid', 'sea_floor_deep', 'forest_floor', 'leaf_litter', 'carpet_yellow', 'carpet_pink', 'carpet_blue', ...(snowy ? ['mountain_scene'] : [])] });

  // ---------------------------------------------------------------- 海、码头的栏杆、栈桥、溪
  seaBody(b, ctx, { coast: { ...coast, loops: [coast.pts.filter(([x]) => x >= quayX - 0.2), reef.loop] }, zAt, seed, avoid: (x, y) => reef.d(x, y) < 1.3 });
  drawCreek(b, creek, 0.52, { banks: ctx.rand('harbor:brook') });
  b.object(() => { for (let x = -11.6; x < quayX - 0.3; x += 0.9) { const y = coast.yAt(x) + 0.25; b.box(x - 0.05, y - 0.05, T + SEA + QUAY, x + 0.05, y + 0.05, T + SEA + QUAY + 0.7, 'metal_dark'); } for (let x = -11.6; x + 0.9 < quayX - 0.3; x += 0.9) { const y0 = coast.yAt(x) + 0.25, y1 = coast.yAt(x + 0.9) + 0.25; b.quad([x, y0, T + SEA + QUAY + 0.64], [x + 0.9, y1, T + SEA + QUAY + 0.64], [x + 0.9, y1, T + SEA + QUAY + 0.7], [x, y0, T + SEA + QUAY + 0.7], 'metal_dark', [0, 0, 1]); } });
  const pierX = -4.2 + j(1.2), pierY0 = coast.yAt(pierX) + 0.2, pierY1 = -H + 0.6;
  b.object(() => {
    b.box(pierX - 0.7, pierY1, T + SEA + QUAY - 0.1, pierX + 0.7, pierY0, T + SEA + QUAY, 'deck');
    for (let y = pierY0 - 1.0; y > pierY1; y -= 1.6) for (const s of [-1, 1]) b.cyl(pierX + s * 0.6, y, zAt(pierX + s * 0.6, y) - 0.1, 0.09, T + SEA + QUAY - zAt(pierX + s * 0.6, y) + 0.05, 'wood_dark', { sides: 8 });
    b.at(pierX + 0.4, pierY1 + 0.5, T + SEA + QUAY, () => stoneLantern(b));
  });
  cl.add(pierX, (pierY0 + pierY1) / 2, 1.8, pierY0 - pierY1, '栈桥');
  if (pierY0 - pierY1 > 4) b.actor('walk', { at: [pierX, pierY0 - .76, T + SEA + QUAY], to: [pierX, pierY1 + .94, T + SEA + QUAY] });
  // 让桥接在步道上，沙滩一侧补一对落地的桥墩和几级下沙滩的石阶。
  const crossing = creek.find(([, y]) => y < rowY - 0.5);
  if (crossing) b.object(() => {
    const [x, y] = crossing, l = x - 1.22, r = x + 1.06, z = zAt(l, y) - 0.075;
    cl.add(x + 0.24, y, 3.04, 1.1, '石桥');
    archBridge(b, l, r, y, z, 1.0, 0.28);
    for (const at of [l, r]) b.box(at - 0.16, y - 0.49, zAt(at, y) - 0.16, at + 0.16, y + 0.49, z + 0.13, 'bridge_stone');
    for (let i = 0; i < 3; i++) {
      const px = r + 0.16 + i * 0.22, base = zAt(px, y) - 0.13;
      b.box(px, y - 0.48, base, px + 0.22, y + 0.48, Math.max(base + 0.09, z - i * 0.12), 'bridge_stone');
    }
  });

  // ---------------------------------------------------------------- 楼：沿码头一排，正面朝海；咖啡馆门口摆桌椅
  const blds = settlement(b, ctx, main, { ...rowSlot, z: zAt((rowSlot.x0 + rowSlot.x1) / 2, rowY + 1.0) }, { lines });
  const cafePart = byCount(main.parts || []).find((p) => has(p, 'espresso_machine'));
  const cafeBld = blds.find(q => q.part === cafePart);
  if (cafePart && cafeBld) {
    const start = b.M.length;
    b.cover(cafePart, () => b.object(() => { for (let k = 0; k < 2; k++) { const x = cafeBld.x0 + 0.9 + k * 1.8, y = rowY - 1.1; b.at(x, y, zAt(x, y) + 0.02, () => L.umbrellaSet(b, rand)); } }));
    b.tag(start, cafePart, 'shop', { angle: -23 });
    lines.push(`港口小镇 · ${label(cafePart)}：咖啡馆门口的步道上摆出桌椅和遮阳伞`);
  }
  // ---------------------------------------------------------------- 另外一件、地标
  const roomLeft = [];
  if (homeSlot) {
    const r = cottage(b, ctx, home, { ...homeSlot, z: zAt(homeSlot.x, homeSlot.y) }, { roof: 'roof_grey', wall: 'white' });
    lines.push(`小屋 · ${label(home)}：坡上一间剖开的小屋，屋里摆了 ${[...r.placed].join('、') || '（没有屋里的物件）'}`);
    roomLeft.push(...r.left);
  }
  for (const { m, slot } of used) ctx.placeLandmark(m.name, { ...slot, z: slot.key === 'reef' ? T + SEA + 0.33 : zAt(slot.x, slot.y) }, m.part, m.item);
  // 户外物件：沙滩上
  const out = [], seen = new Set();
  for (const r of [main, ...Object.values(extras)]) for (const it of itemsOf(r)) {
    if (r === home && ROOM_KINDS.has(it.kind)) continue;
    if (r === main && ['logo_sign', 'mini_pc', 'tiny_cube', 'espresso_machine', 'laptop'].includes(it.kind)) continue;
    if (it.kind === 'ski_mountain' || seen.has(it.kind)) continue;
    seen.add(it.kind); out.push(it);
  }
  for (const it of roomLeft) if (!seen.has(it.kind) && OUTDOOR[it.kind]) { seen.add(it.kind); out.push(it); }
  const bx = (t) => quayX + 1.4 + t * (H - quayX - 2.4);
  const spots = [[0.15, 'small'], [0.4, 'big'], [0.62, 'small'], [0.85, 'tall'], [0.28, 'small']].map(([t, size]) => { const x = bx(t), y = coast.yAt(x) + 1.3; return { x, y, size }; }).filter((s) => cl.free(s.x, s.y, 0.3));
  spots.push({ x: pierX - 1.6, y: pierY1 + 1.4, z: T + SEA - 0.12, size: 'water' }, { x: -9.4, y: 6.6, size: 'big' });
  placeOutdoor(b, ctx, out, spots, zAt, lines, '海边', { OUTDOOR, FIT });
  for (const s of spots) if (s.used) cl.add(s.x, s.y, s.clearance || 1.4, s.clearance || 1.4, s.used);

  // ---------------------------------------------------------------- 树：沙滩上棕榈，坡上一片，礁石上一棵
  const rv = ctx.rand('harbor-veg'), taken = [];
  const okAt = (x, y, m = 0.5) => cl.free(x, y, m) && coast.signed(x, y) > 1.0 && distTo(x, y, creek) > 0.8 && reef.d(x, y) > 1.3;
  for (const [x, y] of scatter(rv, { n: 3 + lvSea, box: [quayX + 0.8, -9, 11.4, 0], gap: 1.8, taken, ok: (x, y) => okAt(x, y, 0.4) && coast.signed(x, y) < 3.6 })) tree(b, x, y, zAt(x, y) - 0.05, 'palm', rv);
  tree(b, reef.cx + (onReef ? -1.1 : 0), reef.cy + (onReef ? 0.8 : 0), zAt(reef.cx + (onReef ? -1.1 : 0), reef.cy + (onReef ? 0.8 : 0)) - 0.05, 'palm', rv, 0.8);
  for (const [x, y] of scatter(rv, { n: wooded ? 24 : 12, box: [-11.4, rowY + 5.4, 11.4, 11.4], gap: wooded ? 1.0 : 1.6, taken, ok: (x, y) => okAt(x, y) })) {
    const hz = zAt(x, y) - T;
    tree(b, x, y, zAt(x, y) - 0.06, snowy && hz > peakH * 0.3 ? 'snowpine' : wooded ? (rv() < 0.5 ? 'pine' : 'round') : ['round', 'blossom', 'cypress', 'palm'][Math.floor(rv() * 4)], rv);
  }
  b.object(() => {
    for (const [x, y] of scatter(rv, { n: 34, box: [-11.4, -6, 11.4, 11.4], gap: 0.6, taken, ok: (x, y) => okAt(x, y, 0.3) })) b.at(x, y, zAt(x, y) - 0.03, () => (rv() < 0.5 ? L.bush(b, 0.2 + rv() * 0.12, 3, rv) : flowers(b, rv, { n: 5, r: 0.22 })));
    for (const [x, y] of scatter(rv, { n: 8, box: [quayX, -10, 11.4, -2], gap: 1.0, taken, ok: (x, y) => cl.free(x, y, 0.3) && Math.abs(coast.signed(x, y)) < 0.8 })) b.sphere(x, y, zAt(x, y) + 0.05, 0.18 + rv() * 0.2, 'rock_garden', { sx: 1.3, sz: 0.6, segs: 8, rings: 5 });
  });
  for (const x of [-9.6, -6.2, -2.8]) {
    const y = rowY - 1.9;
    const inFront = cafeBld && x > cafeBld.x0 - 0.6 && x < cafeBld.x1 + 0.6;
    b.cover(inFront && cafePart, () => b.object(() => b.at(x, y, zAt(x, y), () => L.streetLamp(b, 2.2))));
  }
  const nEdge = edgeTrees(b, zAt, rv, [[11.55, 1.6, 'palm'], [11.5, 7.0, 'round'], [-11.0, 11.5, 'cypress']], (x, y) => !cl.free(x, y, 0.4) || coast.signed(x, y) < 0.8);
  rim(b, ctx.rand('rim'), zAt, (side, u) => side === 'front' || u < coast.pts[coast.pts.length - 1][1] + 0.9);
  b.actor('birds', { at: [0, -2, 12], r: 7, count: 4 });
  b.actor('leaves', { box: [-11, -3, 0.8, 11, 10, 5], count: 30 });
  lines.push(`港口小镇：${label(main)} ${main.count} 件 → ${blds.length} 栋楼沿码头一排；${label(sea)} ${sea.count} 件 → 海占前面三分之一，${3 + lvSea} 棵棕榈；${nEdge} 棵树探出底座`);
  return end(b, lines);
}
