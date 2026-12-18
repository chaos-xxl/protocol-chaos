// 环湖：运动场那件大事最大的人（61 号）。湖在中间，一圈红色跑道绕湖，路边一根根公里桩和柳树，
// 终点拱门跨在跑道上；湖中一道长堤，两座石拱桥；湖水从右前流出去，从底座右沿泻下；右后一座小山。
// 另外两件改湖边的一部分：
//   街角 → 湖后（左后）一排楼              室内房间 → 左前一间剖开的小屋
//   雪山 → 右后的山变高、积雪              森林 → 右后的山和左边满是树
//   草地 → 跑道里圈一片片花                海边 → 右前角换成一片海湾，湖水流进海里
import * as L from '../library.js';
import { noise2 } from '../rng.js';
import { floorsFor } from '../rules.js';
import { FIT, OUTDOOR } from '../place/kinds.js';
import { ROOM_KINDS } from '../place/home.js';
import { archBridge, flowers, railing, stairs, stoneLantern } from '../place/parts.js';
import { byCount, has, resample, ribbon, smooth } from '../place/util.js';
import { BAY_MATS, bay, bayBed, bayGround, begin, carve, claims, distTo, drawCreek, edgeFall, edgeTrees, end, flatten, groundMaterials, H, label, pond, pondBed, rim, routeCreek, scatter, SEA, seaBody, T, terrain, TOP_LAYERS, tree } from './kit.js';
import { assignMarks, cottage, itemsOf, marksOf, placeOutdoor, settlement } from './dress.js';

export function buildLake(world, plan, opts) {
  const { main, extras } = plan;
  const coastPre = extras.beach ? bay(0, 1) : null;   // 先用一个占位判断哪段侧面是海，下面按种子重算
  const { seed, b, ctx, lines } = begin(world, opts, extras.beach ? { sea: true, seaAt: (side, u) => coastPre.seaAt(side, u) } : {});
  lines.push(...plan.lines);
  const rand = ctx.rand('lake');
  const lv = floorsFor(byCount(main.parts || [])[0]?.count || main.count);
  const snowy = !!extras.snow_mountain, wooded = !!extras.forest, flowery = !!extras.meadow;
  const home = extras.room || null, town = extras.street || null;
  const coast = extras.beach ? bay(seed, floorsFor(byCount(extras.beach.parts || [])[0]?.count || 1)) : null;
  const inSea = (x, y, m = 0) => !!coast && coast.signed(x, y) < m;
  const j = (k) => (rand() - 0.5) * k;
  const lake = { x: 0.8 + j(1.2), y: 0.6 + j(1.0), rx: 5.8 + j(0.8), ry: 4.3 + j(0.6), level: -0.12 };
  const ring = { rx: lake.rx + 2.0, ry: lake.ry + 1.8 };
  const rOf = (x, y) => Math.hypot((x - lake.x) / ring.rx, (y - lake.y) / ring.ry);
  const ringAt = (t, k = 1) => [lake.x + Math.cos(t) * ring.rx * k, lake.y + Math.sin(t) * ring.ry * k];
  const hillC = [8.4, 8.8], peakH = (snowy ? 7.5 : 4.0) + 0.4 * lv;
  const cl = claims(), pads = [];

  // ---------------------------------------------------------------- 先排位置
  const hill = (x, y) => peakH * Math.exp(-(((x - hillC[0]) ** 2 + (y - hillC[1]) ** 2) / (4.6 * 4.6)) * 1.2);
  const ground0 = (x, y) => {
    let h = 0.15 + (noise2(x * 0.18, y * 0.18, seed + 2) - 0.5) * 0.5 + hill(x, y);
    h = Math.min(h, 0.32 + Math.max(0, rOf(x, y) - 1.1) * 9);   // 跑道一圈是平的
    return h;
  };
  // 平台的坡脚和第一阶都退到跑道外。否则右后方的跑者会从台阶里穿过去。
  const backEdge = x => lake.y + ring.ry * Math.sqrt(Math.max(0, 1 - ((x - lake.x) / ring.rx) ** 2));
  const ledgeX = hillC[0] - 1.8, stairX = ledgeX - .92;
  const stepY = backEdge(stairX - .5) + .83;
  const stairRun = 1.62;
  const ledge = { x: ledgeX, y: stepY + stairRun + 1.3, w: 3.6, d: 2.6, h: Math.min(ground0(ledgeX, hillC[1] - 1.4), 1.6 + 0.2 * lv), edge: 0.6 };
  const townSlot = town ? { x0: -11.2, x1: -2.6, y0: 7.6 } : null;
  if (townSlot) { pads.push({ x: -6.9, y: 9.6, w: 9.2, d: 4.6, h: 0.55 }); cl.add(-6.9, 9.4, 9.0, 4.6, '楼'); }
  const homeSlot = home ? { x: -7.4, y: -7.8, w: 7.0, d: 4.6 } : null;
  if (homeSlot) { pads.push({ x: homeSlot.x, y: homeSlot.y - 0.4, w: 7.6, d: 6.0, h: 0.2 }); cl.add(homeSlot.x, homeSlot.y - 0.4, 7.4, 6.2, '小屋'); cl.add(homeSlot.x + 1.5, homeSlot.y - 4.4, 8.0, 2.6, '看进小屋的那一片'); }
  // 地标格子，从后往前：右后山上的平台、湖左边的小广场、湖心的小岛（离镜头近的地方不放高东西，免得挡住湖）
  const islet = { x: lake.x + 0.4, y: lake.y + lake.ry * 0.5, r: 1.55 };
  const slots = [{ x: ledge.x, y: ledge.y + 0.1, w: 3.4, d: 2.4, key: 'hill' }, { x: -9.6, y: -0.6, w: 3.4, d: 2.6, key: 'left' }, { x: islet.x, y: islet.y, w: 2.6, d: 2.0, key: 'islet' }];
  const used = assignMarks(ctx, [...marksOf(main), ...Object.values(extras).flatMap(marksOf)], slots, lines);
  for (const { slot: s } of used) {
    cl.add(s.x, s.y, s.w + 0.6, s.d + 0.6, 'landmark');
    if (s.key === 'hill') pads.push(ledge); else if (s.key === 'left') pads.push({ x: s.x, y: s.y, w: s.w + 0.4, d: s.d + 0.4, h: 0.25 });
  }

  // ---------------------------------------------------------------- 地面：湖、长堤、出水的溪、右后的山
  const causeY = lake.y, gaps = [lake.x - 2.2, lake.x + 2.4];
  const onIslet = used.some((u) => u.slot.key === 'islet');
  const onHill = used.some(u => u.slot.key === 'hill');
  if (onHill) cl.add(ledgeX, stepY + stairRun / 2, ledge.w, stairRun, '上山的台阶');
  const outlet = routeCreek([[lake.x + lake.rx * 0.78, lake.y - lake.ry * 0.62], [lake.x + lake.rx + 1.4, lake.y - ring.ry * 0.95], [10.0, lake.y - ring.ry - 1.0], [H + 0.2, lake.y - ring.ry - 1.4]], ground0, { level: coast ? SEA : lake.level, wet: (x, y) => inSea(x, y) });
  const height = (x, y) => {
    let h = flatten(ground0(x, y), x, y, pads);
    if (onHill && y < stepY + stairRun && y > stepY - 1.2) {
      const side = smooth(.53, 1.24, Math.abs(x - stairX));
      const ramp = .32 + (ledge.h - .32) * Math.max(0, (y - stepY - .19) / stairRun);
      h = Math.min(h, ramp + side * Math.max(0, h - ramp));
    }
    h = pondBed(h, x, y, lake);
    if (onIslet) { const r = Math.hypot(x - islet.x, (y - islet.y) * 1.2) / islet.r; if (r < 1.3) h = Math.max(h, lake.level - 0.4 + 0.62 * (1 - smooth(0.7, 1.25, r))); }
    // 长堤：湖中间一道，桥洞那两段不填
    const inLake = Math.hypot((x - lake.x) / lake.rx, (y - lake.y) / lake.ry) < 1.15;
    if (inLake && Math.abs(y - causeY) < 0.6 && !gaps.some((g) => Math.abs(x - g) < 0.75)) h = Math.max(h, 0.1 + (0.6 - Math.abs(y - causeY)) * 0.1);
    h = carve(h, x, y, outlet, { inner: 0.2, outer: 0.6 });
    if (coast) h = bayBed(h, x, y, coast, seed);
    return Math.max(coast ? -1.2 : -0.6, h);
  };
  groundMaterials(b, { peak: snowy ? peakH : 0 });
  const ground = (x, y, z, nx, ny, nz) => {
    const hz = z - T;
    if (coast) { const g = bayGround(x, y, coast, seed); if (g) return g; }
    const pr = Math.hypot((x - lake.x) / lake.rx, (y - lake.y) / lake.ry);
    if (onIslet && Math.hypot(x - islet.x, (y - islet.y) * 1.2) < islet.r * 1.25) return hz > 0.02 ? (Math.hypot(x - islet.x, (y - islet.y) * 1.2) < islet.r * 0.8 ? 'grass' : 'sand') : 'mrock';
    if (pr < 1.0 && hz < 0.05) return 'mrock';
    if (pr < 1.1 && hz < 0.12) return 'mrock';
    if (pr < 1.16 || distTo(x, y, outlet) < 0.4) return 'sand';
    if (snowy && hz > peakH * 0.45 + (noise2(x * 0.8, y * 0.8, seed) - 0.5) * 0.8) return 'mountain_scene';
    if (nz < 0.74) return 'mrock';
    if (flowery && rOf(x, y) < 0.95 && noise2(x * 0.35, y * 0.35, seed + 13) > 0.56) return ['carpet_yellow', 'carpet_pink', 'carpet_blue'][Math.min(2, Math.floor(noise2(x * 0.15, y * 0.15, seed + 14) * 3))];
    if (wooded && (x > 4 && y > 4 || x < -6)) return noise2(x * 0.55, y * 0.55, seed + 12) > 0.64 ? 'leaf_litter' : 'forest_floor';
    return noise2(x * 0.6, y * 0.6, seed + 11) > 0.7 ? 'leaf_light_ground' : 'grass';
  };
  const cut = coast
    ? (x, y, z) => (z > T + 1.2 ? 'mrock_cut' : coast.signed(x, y) < 0.3 ? 'sea_floor_mid' : z > -0.35 ? 'soil_top' : 'soil_b')
    : (x, y, z) => (z > T + 1.2 ? 'mrock_cut' : 'soil_top');
  const zAt = terrain(b, { height, ground, cut, base: coast ? -TOP_LAYERS : 0, mats: ['grass', 'sand', 'mrock', 'mrock_cut', 'soil_top', 'leaf_light_ground', 'forest_floor', 'leaf_litter', 'carpet_yellow', 'carpet_pink', 'carpet_blue', ...(snowy ? ['mountain_scene'] : []), ...(coast ? BAY_MATS : [])] });

  // ---------------------------------------------------------------- 水
  pond(b, ctx, lake, zAt, { skip: (x, y) => Math.abs(y - causeY) < 0.9 || (onIslet && Math.hypot(x - islet.x, y - islet.y) < islet.r * 1.4), koi: 5, outlet: outlet[0] });
  drawCreek(b, outlet, 0.5);
  if (coast) seaBody(b, ctx, { coast, zAt, seed });
  else edgeFall(b, 'right', outlet[outlet.length - 1][1], T + outlet[outlet.length - 1][2], { w: 1.0 });
  // 长堤上的两座石拱桥
  for (const g of gaps) b.object(() => archBridge(b, g - 0.95, g + 0.95, causeY, T + lake.level, 1.0, 0.42));

  // ---------------------------------------------------------------- 跑道：一圈，中间一道白线；公里桩；过溪的地方一座木板桥
  const N = 120, loop = [], start = b.M.length;
  for (let k = 0; k <= N; k++) { const [x, y] = ringAt((k / N) * Math.PI * 2); loop.push([x, y, 0]); }
  const pathZ = (x, y) => Math.max(zAt(x, y), T + 0.12) + 0.04;
  b.object(() => {
    ribbon(b, loop, 1.15, 'track_red', (x, y) => pathZ(x, y));
    for (let k = 0; k < N; k += 2) {
      const a = loop[k], c = loop[k + 1], dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy) || 1;
      b.quad([a[0] - (dy / l) * 0.03, a[1] + (dx / l) * 0.03, pathZ(a[0], a[1]) + 0.008], [c[0] - (dy / l) * 0.03, c[1] + (dx / l) * 0.03, pathZ(c[0], c[1]) + 0.008], [c[0] + (dy / l) * 0.03, c[1] - (dx / l) * 0.03, pathZ(c[0], c[1]) + 0.008], [a[0] + (dy / l) * 0.03, a[1] - (dx / l) * 0.03, pathZ(a[0], a[1]) + 0.008], 'lane', [0, 0, 1]);
    }
    for (let k = 0; k < N; k += 10) {
      const t = (k / N) * Math.PI * 2, [x, y] = ringAt(t, 1.09);
      if (!cl.free(x, y, 0.2) || distTo(x, y, outlet) < 0.6 || inSea(x, y, 0.4)) continue;
      b.box(x - 0.07, y - 0.07, zAt(x, y) - 0.05, x + 0.07, y + 0.07, zAt(x, y) + 0.55, 'white');
      b.box(x - 0.08, y - 0.08, zAt(x, y) + 0.55, x + 0.08, y + 0.08, zAt(x, y) + 0.68, 'banner');
    }
    // 跑道过溪：一段木板
    const k0 = loop.findIndex(([x, y]) => distTo(x, y, outlet) < 0.5);
    if (k0 >= 0) { const [x, y] = loop[k0]; b.box(x - 0.8, y - 0.8, T + 0.2, x + 0.8, y + 0.8, T + 0.3, 'deck'); }
    // 跑者沿白线走，过溪时踩在木板上。路线留给画面，不进用户填的世界数据。
    b.actor('runners', { pts: loop.map(([x, y]) => {
      const onBridge = k0 >= 0 && Math.max(Math.abs(x - loop[k0][0]), Math.abs(y - loop[k0][1])) <= .86;
      return [x, y, Math.max(pathZ(x, y) + .008, onBridge ? T + .3 : 0)];
    }) });
  });
  for (const [x, y] of loop) cl.add(x, y, 1.3, 1.3, '跑道');

  // ---------------------------------------------------------------- 运动场那件的物件：终点拱门、奖牌墙、跑道
  const its = itemsOf(main), hasIt = k => its.find(it => it.kind === k);
  b.tag(start, hasIt('track') || main, 'track');
  {
    const t = -0.95, [x, y] = ringAt(t), nx = Math.cos(t) / ring.rx, ny = Math.sin(t) / ring.ry;
    let a = (Math.atan2(ny, nx) * 180) / Math.PI;
    const face = (deg) => Math.sin((deg * Math.PI) / 180) * 0.707 + Math.cos((deg * Math.PI) / 180) * 0.707;   // 横幅朝镜头那一侧
    if (face(a) < 0) a += 180;
    if (hasIt('finish_arch')) { b.feature(hasIt('finish_arch'), 'finish_arch', () => b.object(() => b.at(x, y, pathZ(x, y) - 0.04, { rot: a }, () => L.finishArch(b, 1.9))), { angle: a - 45 }); lines.push(`环湖 · ${label(main)}：终点拱门跨在跑道上`); }
    if (hasIt('medals')) {
      // 墙沿跑道的切线摆，正面朝跑道。原来与拱门平行，从正面只能看见木板的侧边。
      const at = t - 0.25, [mx, my] = ringAt(at, 1.2);
      const rot = 180 + Math.atan2(Math.cos(at) / ring.rx, -Math.sin(at) / ring.ry) * 180 / Math.PI;
      b.feature(hasIt('medals'), 'medals', () => b.object(() => b.at(mx, my, zAt(mx, my) - 0.03, { rot }, () => L.medals(b))), { angle: rot - 53, elevation: 26 });
      cl.add(mx, my, 2.45, 2.12, '奖牌墙');
      lines.push(`环湖 · ${label(main)}：终点旁边一块奖牌墙`);
    }
  }
  if (hasIt('track')) lines.push(`环湖 · ${label(main)}：跑道就是绕湖这一圈`);
  for (const it of its) if (ROOM_KINDS.has(it.kind) && it.kind !== 'medals') lines.push(`环湖 · ${it.partLabel}：${it.kind} 是屋里的东西，这件大事没有自己的屋子，先不摆`);

  // ---------------------------------------------------------------- 另外两件：楼、小屋
  if (townSlot) {
    b.object(() => { b.box(-11.5, 7.2, 0, -2.3, 11.9, T + 0.55, 'stone_wall'); b.box(-11.5, 7.2, T + 0.55, -2.3, 11.9, T + 0.6, 'paving_plaza'); });
    settlement(b, ctx, town, { ...townSlot, z: T + 0.6 }, { lines });
    b.object(() => stairs(b, -4.0, 6.2, 7.2, T + 0.1, T + 0.6, 1.2));
  }
  const roomLeft = [];
  if (homeSlot) {
    const r = cottage(b, ctx, home, { ...homeSlot, z: T + 0.2 }, { roof: 'roof_red', wall: 'cream' });
    lines.push(`小屋 · ${label(home)}：左前一间剖开的小屋，屋里摆了 ${[...r.placed].join('、') || '（没有屋里的物件）'}`);
    roomLeft.push(...r.left);
  }
  // 地标
  for (const { m, slot } of used) ctx.placeLandmark(m.name, { ...slot, z: slot.key === 'hill' ? T + ledge.h + 0.04 : slot.key === 'islet' ? T + lake.level + 0.24 : zAt(slot.x, slot.y) }, m.part, m.item);
  if (onHill) b.object(() => {
    const x0 = ledge.x - ledge.w / 2, x1 = ledge.x + ledge.w / 2, y0 = ledge.y - ledge.d / 2;
    b.box(x0 - 0.1, y0 - 0.14, T + ledge.h - 1.4, x1 + 0.1, y0 + 0.05, T + ledge.h + 0.06, 'stone_wall');
    b.box(x0, y0, T + ledge.h - 0.02, x1, ledge.y + ledge.d / 2, T + ledge.h + 0.04, 'paving_plaza');
    stairs(b, stairX, stepY, y0, T + .29, T + ledge.h, .9);
  });

  // ---------------------------------------------------------------- 其余户外物件
  const out = [], seen = new Set(['finish_arch', 'medals', 'track']);
  for (const r of Object.values(extras)) for (const it of itemsOf(r)) {
    if (r === home && ROOM_KINDS.has(it.kind)) continue;
    if (r === town && ['logo_sign', 'mini_pc', 'tiny_cube', 'espresso_machine', 'laptop'].includes(it.kind)) continue;
    if (it.kind === 'ski_mountain' || seen.has(it.kind)) continue;
    seen.add(it.kind); out.push(it);
  }
  for (const it of its) if (!seen.has(it.kind) && !ROOM_KINDS.has(it.kind)) { seen.add(it.kind); out.push(it); }
  for (const it of roomLeft) if (!seen.has(it.kind) && OUTDOOR[it.kind]) { seen.add(it.kind); out.push(it); }
  const spots = [[-0.4, 0.42], [2.2, 0.62], [3.6, 2.6], [1.2, 2.25]].map(([t, k], i) => { const [x, y] = ringAt(t, k < 1 ? k : 1.0); return { x, y, size: i % 2 ? 'small' : 'big' }; })
    .filter((s) => cl.free(s.x, s.y, 0.4) && !inSea(s.x, s.y, 0.8));
  spots.push({ x: 5.6, y: 9.8, size: 'tall' }, { x: -9.8, y: 3.4, size: 'big' }, { x: 3.2, y: -9.6, size: 'small' });
  placeOutdoor(b, ctx, out, spots.filter((s) => cl.free(s.x, s.y, 0.3) && !inSea(s.x, s.y, 0.8)), zAt, lines, '湖边', { OUTDOOR, FIT });

  // ---------------------------------------------------------------- 树：柳树沿湖和长堤，右后的山上松树，其余圆冠树、开花的树
  const rv = ctx.rand('lake-veg'), taken = [];
  const okAt = (x, y, m = 0.5) => cl.free(x, y, m) && distTo(x, y, outlet) > 0.8 && !inSea(x, y, 1.0) && Math.hypot((x - lake.x) / lake.rx, (y - lake.y) / lake.ry) > 1.12;
  for (let k = 0; k < 14; k++) {
    const t = (k / 14) * Math.PI * 2 + 0.2, [x, y] = ringAt(t, 0.86);
    if (okAt(x, y, 0.1) && !(x > lake.x && y < lake.y - 1)) { tree(b, x, y, zAt(x, y) - 0.05, 'willow', rv, 0.9); taken.push([x, y]); }
  }
  for (const x of [lake.x - 4.2, lake.x - 0.4, lake.x + 4.4]) tree(b, x, causeY + (x > lake.x ? 0.35 : -0.35), T + 0.12, 'willow', rv, 0.8);
  const hillKind = snowy ? 'snowpine' : 'pine';
  for (const [x, y] of scatter(rv, { n: wooded ? 22 : 10, box: [4.5, 4.5, 11.6, 11.6], gap: 1.1, taken, ok: (x, y) => okAt(x, y) && zAt(x, y) - T > 0.9 && rOf(x, y) > 1.15 })) tree(b, x, y, zAt(x, y) - 0.08, rv() < 0.7 ? hillKind : 'round', rv);
  const outer = scatter(rv, { n: wooded ? 22 : 12, box: [-11.6, -11.6, 11.6, 11.6], gap: 1.6, taken, ok: (x, y) => okAt(x, y, 0.6) && rOf(x, y) > 1.18 && !(x > 4.5 && y > 4.5) });
  for (const [x, y] of outer) tree(b, x, y, zAt(x, y) - 0.05, wooded ? (rv() < 0.5 ? 'pine' : 'round') : ['round', 'blossom', 'cypress', 'birch'][Math.floor(rv() * 4)], rv);
  b.object(() => {
    for (const [x, y] of scatter(rv, { n: 34, box: [-11.6, -11.6, 11.6, 11.6], gap: 0.7, taken, ok: (x, y) => okAt(x, y, 0.3) && Math.abs(rOf(x, y) - 1) > 0.09 })) {
      b.at(x, y, zAt(x, y) - 0.03, () => (rv() < 0.55 ? L.bush(b, 0.22 + rv() * 0.12, 3, rv) : flowers(b, rv, { n: 5, r: 0.22 })));
    }
  });
  for (const t of [2.3, 4.1, 5.5]) { const [x, y] = ringAt(t, 1.14); if (okAt(x, y, 0.2)) b.object(() => b.at(x, y, zAt(x, y), () => stoneLantern(b))); }
  b.object(() => { for (const [x, y, r] of [[hillC[0] + 1.2, hillC[1] - 0.6, 0.7], [hillC[0] - 0.4, hillC[1] + 1.6, 0.8]]) b.sphere(x, y, zAt(x, y) + r * 0.2, r, 'rock_garden', { sx: 1.1, sz: 0.8, segs: 10, rings: 6 }); });
  const nEdge = edgeTrees(b, zAt, rv, [[11.55, -2.6, 'round'], [-3.2, -11.6, 'blossom'], [3.8, -11.55, 'round'], [-9.4, -11.6, 'cypress']], (x, y) => !cl.free(x, y, 0.4) || inSea(x, y, 0.8) || distTo(x, y, outlet) < 1.0);
  rim(b, ctx.rand('rim'), zAt, (side, u) => (side === 'right' && Math.abs(u - outlet[outlet.length - 1][1]) < 0.9) || (!!coast && coast.seaAt(side, u)));
  if (snowy && byCount(extras.snow_mountain.parts || []).some((p) => has(p, 'ski_mountain'))) b.actor('snow', { box: [4, 4, peakH * 0.3, 12, 12, peakH + 4], count: 220 });
  b.actor('leaves', { box: [-11, -11, 0.6, 11, 9, 5.5], count: 50 });
  b.actor('birds', { at: [lake.x, lake.y, 13], r: 7, count: 3 });
  lines.push(`环湖：${label(main)} ${main.count} 件 → 湖 ${(lake.rx * 2).toFixed(0)} × ${(lake.ry * 2).toFixed(0)} 米，跑道绕湖一圈约 ${(Math.PI * (3 * (ring.rx + ring.ry) - Math.sqrt((3 * ring.rx + ring.ry) * (ring.rx + 3 * ring.ry)))).toFixed(0)} 米，右后的山高 ${peakH.toFixed(1)} 米；湖水从右沿泻下去，${nEdge} 棵树探出底座`);
  return end(b, lines);
}
