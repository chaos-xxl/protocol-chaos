// 大雪山：雪山那件大事最大的人（61 号）。一座山占满后面三分之二，雪线以上是雪和岩石，雪线以下是松林；
// 林子里开出两条雪道，一条缆车从山脚拉到半山，吊椅会动；山上的泉流下来，汇进右前的湖，从底座前沿泻下去。
// 有滑雪那件事的时候整座山都在下雪。另外两件改山脚的一部分：
//   室内房间 → 左前一间剖开的木屋     街角 → 山脚一排楼
//   草地 → 山脚一片花                 森林 → 林子更密      海边 → 右前角换成一片海湾      运动场 → 山脚一圈跑道
import * as L from '../library.js';
import { noise2 } from '../rng.js';
import { floorsFor } from '../rules.js';
import { FIT, OUTDOOR } from '../place/kinds.js';
import { ROOM_KINDS } from '../place/home.js';
import { flowers, stairs, stoneLantern } from '../place/parts.js';
import { byCount, has, resample, ribbon, smooth } from '../place/util.js';
import { BAY_MATS, bay, bayBed, bayGround, begin, carve, claims, distTo, drawCreek, edgeFall, edgeTrees, end, flatten, groundMaterials, H, label, pond, pondBed, rim, routeCreek, scatter, SEA, seaBody, T, terrain, TOP_LAYERS, tree } from './kit.js';
import { assignMarks, cottage, itemsOf, marksOf, placeOutdoor, settlement } from './dress.js';

export function buildMountain(world, plan, opts) {
  const { main, extras } = plan;
  const coastPre = extras.beach ? bay(0, 1) : null;
  const { seed, b, ctx, lines } = begin(world, opts, extras.beach ? { sea: true, seaAt: (side, u) => coastPre.seaAt(side, u) } : {});
  lines.push(...plan.lines);
  const rand = ctx.rand('mountain');
  const lv = floorsFor(byCount(main.parts || [])[0]?.count || main.count);
  const ski = byCount(main.parts || []).some((p) => has(p, 'ski_mountain'));
  const lift = byCount(main.parts || []).some((p) => has(p, 'ski_lift'));
  const home = extras.room || null, town = extras.street || null, flowery = !!extras.meadow, wooded = !!extras.forest;
  const coast = extras.beach ? bay(seed, floorsFor(byCount(extras.beach.parts || [])[0]?.count || 1)) : null;
  const inSea = (x, y, m = 0) => !!coast && coast.signed(x, y) < m;
  const j = (k) => (rand() - 0.5) * k;
  const P = [-4.4 + j(1.4), 7.2 + j(1.0)], peakH = 9.0 + 0.8 * lv, P2 = [5.6 + j(1.2), 9.4 + j(0.8)];
  const lake = coast ? null : { x: 6.4 + j(0.8), y: -6.6 + j(0.6), rx: 3.4, ry: 2.4, level: -0.12 };
  const cl = claims(), pads = [];

  // ---------------------------------------------------------------- 山
  const mtn = (x, y) => {
    const g = (cx, cy, h, sx, sy) => h * Math.exp(-(((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2));
    let h = Math.max(g(P[0], P[1], peakH, 6.2, 5.4), g(P2[0], P2[1], peakH * 0.58, 3.8, 3.4), g((P[0] + P2[0]) / 2, (P[1] + P2[1]) / 2 + 1.2, peakH * 0.5, 5.5, 3.0));
    h *= 1 + (noise2(x * 0.45, y * 0.45, seed + 3) - 0.5) * 0.35 * smooth(0.5, 3, h);
    return Math.min(h, 1.2 + (H - x) * 1.9, 1.2 + (y + H) * 1.9);   // 贴着前、右两边的压低，免得切出一面土墙
  };
  const ground0 = (x, y) => 0.18 + (noise2(x * 0.2, y * 0.2, seed + 2) - 0.5) * 0.3 + mtn(x, y);
  // 缆车：山脚到半山，一条直线
  const lb = [1.2 + j(1.0), -3.0], lt = [P[0] + 2.0, P[1] - 2.2];
  const liftPts = [];
  if (lift) for (let k = 0, n = 6; k <= n; k++) { const t = k / n; liftPts.push([lb[0] + (lt[0] - lb[0]) * t, lb[1] + (lt[1] - lb[1]) * t]); }
  // 雪道：从缆车顶站附近弯弯地下到山脚
  const runs = ski || lift ? [
    resample([[lt[0] - 0.8, lt[1] + 0.6, 0], [P[0] - 1.6, P[1] - 4.0, 0], [P[0] + 0.2, P[1] - 6.8, 0], [P[0] - 2.4, P[1] - 9.2, 0], [P[0] - 1.0, -3.4, 0]], 0.4),
    resample([[lt[0] + 1.0, lt[1] + 0.4, 0], [lt[0] + 3.6, lt[1] - 2.2, 0], [lt[0] + 2.0, lt[1] - 4.8, 0], [lb[0] + 2.2, lb[1] + 1.2, 0]], 0.4),
  ] : [];
  const onRun = (x, y, w = 0.85) => runs.some((r) => distTo(x, y, r) < w);
  // 山腰的平台（主角那件的地标）、山脚（另外两件的地标、楼、木屋）
  const ledges = [
    { x: P[0] - 3.6, y: P[1] - 4.6, w: 3.6, d: 2.6, key: 'ledgeL' },
    { x: P2[0] - 0.6, y: P2[1] - 3.6, w: 3.6, d: 2.6, key: 'ledgeR' },
  ].map((l) => ({ ...l, h: Math.max(1.2, ground0(l.x, l.y + 0.6) * 0.85), edge: 0.6 }));
  const homeSlot = home ? { x: -7.6, y: -7.6, w: 6.8, d: 4.4 } : null;
  if (homeSlot) { pads.push({ x: homeSlot.x, y: homeSlot.y - 0.4, w: 7.4, d: 6.0, h: 0.22 }); cl.add(homeSlot.x, homeSlot.y - 0.4, 7.2, 6.2, '木屋'); cl.add(homeSlot.x + 1.5, homeSlot.y - 4.4, 8.0, 2.6, '看进木屋的那一片'); }
  const townSlot = town ? { x0: -11.3, x1: -3.6, y0: -3.0 } : null;
  if (townSlot) { pads.push({ x: -7.45, y: -1.0, w: 8.4, d: 5.6, h: 0.25 }); cl.add(-7.45, -0.9, 8.0, 5.4, '楼'); cl.add(-7.45, -4.0, 8.0, 1.4, '楼前'); }
  const baseSlots = [{ x: -1.2, y: -8.6, w: 3.4, d: 2.6, key: 'base' }, { x: 9.2, y: -1.6, w: 3.0, d: 2.4, key: 'side' }].filter((s) => !inSea(s.x, s.y, 1.5));
  const mainMarks = marksOf(main), mainUse = assignMarks(ctx, mainMarks, ledges, []);
  const spillMain = mainMarks.filter((m) => !mainUse.some((u) => u.m === m));
  const restUse = assignMarks(ctx, [...spillMain, ...Object.values(extras).flatMap(marksOf)], [...ledges.filter((l) => !mainUse.some((u) => u.slot === l)), ...baseSlots], lines);
  const used = [...mainUse, ...restUse];
  for (const { slot: s } of used) {
    cl.add(s.x, s.y, s.w + 0.6, s.d + 0.6, 'landmark');
    pads.push(s.key.startsWith('ledge') ? s : { x: s.x, y: s.y, w: s.w + 0.4, d: s.d + 0.4, h: 0.22 });
  }
  if (lift) { cl.add(lb[0], lb[1] - 0.4, 2.6, 2.2, '缆车下站'); pads.push({ x: lb[0], y: lb[1] - 0.4, w: 2.8, d: 2.4, h: ground0(lb[0], lb[1]) }); pads.push({ x: lt[0], y: lt[1], w: 2.6, d: 2.2, h: ground0(lt[0], lt[1]) }); cl.add(lt[0], lt[1], 2.4, 2.0, '缆车上站'); }

  // ---------------------------------------------------------------- 地面
  const creek = routeCreek([[P2[0] - 2.8, P2[1] - 1.0], [P2[0] - 1.6, P2[1] - 5.6], [7.4, 0.6], [6.8, -3.2], ...(lake ? [[lake.x, lake.y], [lake.x - 0.4, -H - 0.2]] : [[8.2, -6.0], [9.2, -8.6]])], ground0, { level: lake ? lake.level : SEA, wet: (x, y) => (lake ? Math.hypot((x - lake.x) / lake.rx, (y - lake.y) / lake.ry) < 1 : inSea(x, y)) });
  const height = (x, y) => {
    let h = flatten(ground0(x, y), x, y, pads);
    h += (noise2(x * 0.4, y * 0.4, seed + 5) - 0.5) * 0.18;
    h = carve(h, x, y, creek);
    if (lake) h = pondBed(h, x, y, lake);
    if (coast) h = bayBed(h, x, y, coast, seed);
    return Math.max(coast ? -1.2 : -0.6, h);
  };
  groundMaterials(b, { peak: peakH });
  const snowline = 1.1;
  const ground = (x, y, z, nx, ny, nz) => {
    const hz = z - T;
    if (coast) { const g = bayGround(x, y, coast, seed); if (g) return g; }
    if (lake && Math.hypot((x - lake.x) / lake.rx, (y - lake.y) / lake.ry) < 1.1) return 'sand';
    if (distTo(x, y, creek) < 0.32) return 'mrock';
    if (hz > snowline + (noise2(x * 0.5, y * 0.5, seed + 9) - 0.5) * 0.9) return onRun(x, y) ? 'ski_run' : nz < 0.62 ? 'mrock' : 'mountain_scene';
    if (onRun(x, y, 0.75)) return 'snow';
    if (nz < 0.74) return 'mrock';
    if (noise2(x * 0.5, y * 0.5, seed + 19) > 0.68) return 'snow';   // 山脚还有几片没化的雪
    if (flowery && noise2(x * 0.3, y * 0.3, seed + 13) > 0.6) return ['carpet_yellow', 'carpet_pink', 'carpet_blue'][Math.min(2, Math.floor(noise2(x * 0.12, y * 0.12, seed + 14) * 3))];
    return noise2(x * 0.6, y * 0.6, seed + 11) > 0.7 ? 'leaf_light_ground' : 'grass';
  };
  const cut = coast
    ? (x, y, z) => (z > T + 1.2 ? 'mrock_cut' : coast.signed(x, y) < 0.3 ? 'sea_floor_mid' : z > -0.35 ? 'soil_top' : 'soil_b')
    : (x, y, z) => (z > T + 1.2 ? 'mrock_cut' : 'soil_top');
  const zAt = terrain(b, { height, ground, cut, base: coast ? -TOP_LAYERS : 0, mats: ['grass', 'sand', 'mrock', 'mrock_cut', 'soil_top', 'leaf_light_ground', 'mountain_scene', 'snow', 'ski_run', 'carpet_yellow', 'carpet_pink', 'carpet_blue', ...(coast ? BAY_MATS : [])] });

  // ---------------------------------------------------------------- 水
  drawCreek(b, creek, 0.45, { banks: ctx.rand('mountain:brook') });
  if (lake) { pond(b, ctx, lake, zAt, { koi: 3, outlet: [lake.x - 0.4, lake.y - lake.ry] }); edgeFall(b, 'front', lake.x - 0.4, T + lake.level, { w: 0.9 }); }
  if (coast) seaBody(b, ctx, { coast, zAt, seed });
  else if (!lake) edgeFall(b, 'right', creek[creek.length - 1][1], T + creek[creek.length - 1][2]);

  // ---------------------------------------------------------------- 缆车：下站、上站、塔、缆绳；吊椅在 B 里会动
  if (lift) {
    const start = b.M.length;
    const ang = (Math.atan2(lt[1] - lb[1], lt[0] - lb[0]) * 180) / Math.PI;
    const tops = [];
    liftPts.forEach(([x, y], k) => {
      const z = zAt(x, y), h = k === 0 || k === liftPts.length - 1 ? 2.6 : 3.4;
      if (k > 0 && k < liftPts.length - 1) b.object(() => b.at(x, y, z - 0.05, { rot: ang + 90 }, () => L.liftTower(b, h)));
      tops.push([x, y, z + h + 0.08]);
    });
    // 控制室上面是敞开的站台。吊椅在半径 0.62 米的轮下转弯，不再穿过封闭的屋顶。
    for (const [s, st] of [[lb, 0], [lt, 1]]) b.object(() => b.at(s[0], s[1], zAt(s[0], s[1]), { rot: ang + 90 + st * 180 }, () => {
      const wall = st ? 'chalet_wood' : 'cream';
      b.box(-1.05, -0.35, -0.22, 1.05, 1.04, 1.47, wall);
      b.box(-1.16, -0.43, 1.46, 1.16, 1.13, 1.61, 'wood_dark');
      b.at(0, 1.04, 0.04, 180, () => L.entryDoor(b, 0.72, 1.34));
      for (const side of [-1, 1]) {
        b.at(side * 1.05, 0.35, 0.48, side * 90, () => L.window(b, 0, 0, 0.85, 0.71, !st));
        const x = side * 1.07;
        for (const y of [-0.27, 1.01]) b.box(x - .065, y - .065, 1.6, x + .065, y + .065, 3.09, 'chalet_wood');
        b.box(x - .05, -.26, 2.04, x + .05, 1, 2.13, 'wood_dark');
        b.box(x - .08, -.36, 2.94, x + .08, 1.11, 3.13, 'wood_dark');
      }
      b.box(-1.13, 1.02, 2.04, 1.13, 1.10, 2.13, 'wood_dark');
      b.cyl(0, 0, 2.67, 0.62, 0.10, 'steel', { sides: 24 });
      b.cyl(0, 0, 2.75, 0.13, 0.46, 'black', { sides: 8 });
      b.at(0, .4, 3.12, () => b.gableRoof(2.62, 1.74, .51, 'roof_grey', { end: wall }));
    }));
    b.object(() => {
      for (const s of [-1, 1]) for (let k = 0; k + 1 < tops.length; k++) {
        const [ax, ay, az] = tops[k], [bx, by, bz] = tops[k + 1], dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, ox = (-dy / l) * 0.62 * s, oy = (dx / l) * 0.62 * s;
        b.quad([ax + ox - 0.015, ay + oy, az], [bx + ox - 0.015, by + oy, bz], [bx + ox + 0.015, by + oy, bz + 0.03], [ax + ox + 0.015, ay + oy, az + 0.03], 'black', [0, 0, 1]);
      }
    });
    const [x, y, z] = tops[2];
    b.tag(start, itemsOf(main).filter(it => it.kind === 'ski_lift'), 'ski_lift', { focus: [x, y, z - .55], angle: -54, elevation: 25 });
    b.actor('lift', { pts: tops, off: 0.62, count: 12, face: start });
    for (const [x, y] of liftPts) cl.add(x, y, 1.6, 1.6, '缆车');
    lines.push(`大雪山 · ${label(main)}：一条缆车从山脚拉到半山（${liftPts.length - 2} 根塔），两条雪道从林子里下来`);
  }

  // ---------------------------------------------------------------- 另外两件：木屋、楼
  const roomLeft = [];
  if (homeSlot) {
    const r = cottage(b, ctx, home, { ...homeSlot, z: T + 0.22 }, { roof: 'roof_grey', wall: 'chalet_wood' });
    lines.push(`木屋 · ${label(home)}：左前一间剖开的木屋，屋里摆了 ${[...r.placed].join('、') || '（没有屋里的物件）'}`);
    roomLeft.push(...r.left);
  }
  if (townSlot) settlement(b, ctx, town, { ...townSlot, z: T + 0.25 }, { lines });
  for (const { m, slot } of used) ctx.placeLandmark(m.name, { ...slot, z: slot.key.startsWith('ledge') ? T + slot.h + 0.04 : T + 0.22 }, m.part, m.item);
  for (const { slot: l } of used.filter((u) => u.slot.key.startsWith('ledge'))) b.object(() => {
    const x0 = l.x - l.w / 2, x1 = l.x + l.w / 2, y0 = l.y - l.d / 2;
    b.box(x0 - 0.1, y0 - 0.14, T + l.h - 1.4, x1 + 0.1, y0 + 0.05, T + l.h + 0.06, 'stone_wall');
    b.box(x0, y0, T + l.h - 0.02, x1, l.y + l.d / 2, T + l.h + 0.04, 'snow');
  });

  // ---------------------------------------------------------------- 户外物件
  const out = [], seen = new Set(['ski_mountain', 'ski_lift']);
  for (const r of [main, ...Object.values(extras)]) for (const it of itemsOf(r)) {
    if (r === home && ROOM_KINDS.has(it.kind)) continue;
    if (r === town && ['logo_sign', 'mini_pc', 'tiny_cube', 'espresso_machine', 'laptop'].includes(it.kind)) continue;
    if (r === main && ROOM_KINDS.has(it.kind) && !['camera', 'tripod'].includes(it.kind)) { lines.push(`大雪山 · ${it.partLabel}：${it.kind} 是屋里的东西，这件大事没有自己的屋子，先不摆`); continue; }
    if (seen.has(it.kind)) continue;
    seen.add(it.kind); out.push(it);
  }
  for (const it of roomLeft) if (!seen.has(it.kind) && OUTDOOR[it.kind]) { seen.add(it.kind); out.push(it); }
  const spots = [{ x: lt[0] - 1.6, y: lt[1] - 1.2, size: 'small' }, { x: 2.6, y: -7.6, size: 'big' }, { x: -2.8, y: -5.8, size: 'small' }, { x: 9.6, y: 1.4, size: 'tall' }].filter((s) => cl.free(s.x, s.y, 0.4) && !inSea(s.x, s.y, 0.8));
  placeOutdoor(b, ctx, out, spots, zAt, lines, '山脚', { OUTDOOR, FIT });
  for (const s of spots) if (s.used) cl.add(s.x, s.y, 1.4, 1.4, s.used);

  // ---------------------------------------------------------------- 松林：雪线以下最密，雪道和缆车两边空出来
  const rv = ctx.rand('mtn-veg'), taken = [];
  const okAt = (x, y, m = 0.5) => cl.free(x, y, m) && !onRun(x, y, 1.2) && distTo(x, y, creek) > 0.7 && !inSea(x, y, 1.0) && (!lake || Math.hypot((x - lake.x) / lake.rx, (y - lake.y) / lake.ry) > 1.2) && (!lift || distTo(x, y, liftPts.map(([a, c]) => [a, c, 0])) > 1.0);
  const nPines = (wooded ? 70 : 48) + 5 * lv;
  for (const [x, y] of scatter(rv, { n: nPines, box: [-11.6, -4, 11.6, 11.6], gap: wooded ? 0.8 : 0.95, taken, tries: 8000, ok: (x, y) => { const hz = zAt(x, y) - T; return okAt(x, y) && hz > 0.5 && hz < peakH * 0.7 && rv() < 1.15 - hz / (peakH * 0.8); } })) {
    tree(b, x, y, zAt(x, y) - 0.08, 'snowpine', rv, 0.9 + rv() * 0.5);
  }
  for (const [x, y] of scatter(rv, { n: 12, box: [-11.6, -11.6, 11.6, -2], gap: 1.8, taken, ok: (x, y) => okAt(x, y, 0.7) })) tree(b, x, y, zAt(x, y) - 0.05, rv() < 0.5 ? 'pine' : ['round', 'birch'][Math.floor(rv() * 2)], rv);
  b.object(() => {
    for (const [x, y] of scatter(rv, { n: 26, box: [-11.6, -11.6, 11.6, 0], gap: 0.7, taken, ok: (x, y) => okAt(x, y, 0.3) })) b.at(x, y, zAt(x, y) - 0.03, () => (rv() < 0.6 ? L.bush(b, 0.22 + rv() * 0.12, 3, rv) : flowers(b, rv, { n: 5, r: 0.22, palette: ['flower_white', 'flower_yellow', 'hydrangea'] })));
    for (const [x, y, r] of [[P[0] + 1.6, P[1] + 1.4, 0.9], [P2[0] + 0.8, P2[1] - 1.0, 0.8], [P[0] - 1.8, P[1] - 2.0, 0.7]]) b.sphere(x, y, zAt(x, y) + r * 0.2, r, 'rock_garden', { sx: 1.2, sz: 0.8, segs: 10, rings: 6 });
  });
  for (const [x, y] of [[-1.6, -6.4], [3.6, -4.4]]) if (okAt(x, y, 0.2)) b.object(() => b.at(x, y, zAt(x, y), () => stoneLantern(b)));
  if (extras.track) {
    const ring = resample([[-10.6, -10.6, 0], [3.0, -10.8, 0], [4.0, -4.6, 0], [-10.4, -4.4, 0], [-10.6, -10.6, 0]], 0.4);
    b.feature(extras.track, 'track', () => b.object(() => ribbon(b, ring, 0.9, 'track_red', (x, y) => zAt(x, y) + 0.04)));
    lines.push(`运动场 · ${label(extras.track)}：山脚一圈跑道`);
  }
  const nEdge = edgeTrees(b, zAt, rv, [[11.55, -4.6, 'pine'], [-5.4, -11.6, 'snowpine'], [1.8, -11.55, 'pine']], (x, y) => !cl.free(x, y, 0.4) || inSea(x, y, 0.8) || distTo(x, y, creek) < 1.0);
  rim(b, ctx.rand('rim'), zAt, (side, u) => (side === 'front' && lake && Math.abs(u - (lake.x - 0.4)) < 0.9) || (!!coast && coast.seaAt(side, u)));
  if (ski) b.actor('snow', { box: [-11, -9, 1.5, 11, 11.5, peakH + 4], count: 420 });
  b.actor('birds', { at: [0, 2, peakH + 4], r: 7, count: 2 });
  lines.push(`大雪山：${label(main)} ${main.count} 件 → 山高 ${peakH.toFixed(1)} 米${ski ? '，整座山在下雪（那件大事里有滑雪）' : ''}；${nEdge} 棵树探出底座，${lake ? '湖水从前沿泻下去' : '溪水从边上泻下去'}`);
  return end(b, lines);
}
