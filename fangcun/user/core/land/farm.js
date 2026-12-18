// 田园：草地那件大事最大的人（61 号）。四级台地一级级往前跌（石砌的坎，坎上垂藤），中间那级最显眼，
// 草地那件的三处各占一块田，宽窄按件数：有温室的是温室，有菜畦的是一畦畦菜，什么都没有的是一行行开花的灌木；
// 最后面一级是果园；最前面一级是草坪和池塘，池水从底座前沿泻下去；一条台阶从前到后穿过几级台地。
// 另外两件改某一级：室内房间 → 第二级左边一间剖开的小屋     街角 → 第二级右边一排楼
//   雪山 → 最后面升起一座雪山，地标站在山腰     森林 → 果园换成树林     海边 → 池塘换成右前角的海湾
import * as L from '../library.js';
import { noise2 } from '../rng.js';
import { floorsFor } from '../rules.js';
import { FIT, OUTDOOR } from '../place/kinds.js';
import { ROOM_KINDS } from '../place/home.js';
import { flowers, stairs, stoneLantern, vineRow } from '../place/parts.js';
import { byCount, has, smooth } from '../place/util.js';
import { BAY_MATS, bay, bayBed, bayGround, begin, carve, claims, distTo, drawCreek, edgeFall, edgeTrees, end, flatten, groundMaterials, H, label, pond, pondBed, rim, routeCreek, scatter, seaBody, T, terrain, TOP_LAYERS, tree } from './kit.js';
import { assignMarks, cottage, itemsOf, marksOf, placeOutdoor, settlement } from './dress.js';

// 四级台地：前沿的 y 和这一级高出多少
const STEPS = [{ y: -5.0, dh: 0.55 }, { y: 0.6, dh: 0.75 }, { y: 6.4, dh: 0.8 }];
const BASE = 0.15;

export function buildFarm(world, plan, opts) {
  const { main, extras } = plan;
  const coastPre = extras.beach ? bay(0, 1) : null;
  const { seed, b, ctx, lines } = begin(world, opts, extras.beach ? { sea: true, seaAt: (side, u) => coastPre.seaAt(side, u) } : {});
  lines.push(...plan.lines);
  const rand = ctx.rand('farm');
  const parts = byCount(main.parts || []).slice(0, 3);
  const lv = floorsFor(parts[0]?.count || main.count);
  const home = extras.room || null, town = extras.street || null, snowy = !!extras.snow_mountain, wooded = !!extras.forest;
  const coast = extras.beach ? bay(seed, floorsFor(byCount(extras.beach.parts || [])[0]?.count || 1)) : null;
  const inSea = (x, y, m = 0) => !!coast && coast.signed(x, y) < m;
  const j = (k) => (rand() - 0.5) * k;
  const wob = (x) => (noise2(x * 0.16, 1.7, seed + 31) - 0.5) * 1.6;
  const edgeY = (i, x) => STEPS[i].y + wob(x + i * 7);
  const levelAt = (x, y) => STEPS.filter((s, i) => y > edgeY(i, x)).length;
  const levelH = (k) => BASE + STEPS.slice(0, k).reduce((s, q) => s + q.dh, 0);
  const tilt = (x) => -x * 0.025;
  const P = [-6.0 + j(2.0), 10.2], peakH = 6.0 + 0.6 * floorsFor(byCount(extras.snow_mountain?.parts || [])[0]?.count || 1);
  const pondP = coast ? null : { x: 7.0 + j(1.0), y: -8.2 + j(0.6), rx: 3.0, ry: 1.9, level: -0.12 };
  const cl = claims(), pads = [];

  // 雪山只从最后面那一级上长出来，前面三级不动
  const ground0 = (x, y) => {
    let h = BASE;
    STEPS.forEach((s, i) => { h += s.dh * smooth(edgeY(i, x) - 0.16, edgeY(i, x) + 0.16, y); });
    h += tilt(x) * smooth(-6, -4, y);
    if (snowy) h += peakH * Math.exp(-(((x - P[0]) / 5.6) ** 2 + ((y - P[1]) / 3.2) ** 2)) * smooth(6.6, 8.2, y);
    return h;
  };
  // 池水从一道挖开的水渠流到底座前沿，水面和池面一样高
  const creek = pondP ? routeCreek([[pondP.x - 0.6, pondP.y - pondP.ry * 0.7], [pondP.x - 0.6, -H - 0.3]], ground0, { level: pondP.level, wet: () => true }) : null;

  // ---------------------------------------------------------------- 先排位置
  // 第三级（中间、最显眼）：主角那件的三处，各占一块田，宽窄按件数
  const band = { y0: edgeY(1, 0) + 0.9, y1: STEPS[2].y - 1.3 };
  const total = parts.reduce((s, p) => s + p.count, 0) || 1;
  let x = -11.0;
  const plots = parts.map((p) => { const w = (22.0 - 0.6 * (parts.length - 1)) * (p.count / total); const r = { p, x0: x, x1: x + w, y0: band.y0, y1: band.y1 }; x += w + 0.6; return r; });
  for (const r of plots) cl.add((r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2, r.x1 - r.x0, r.y1 - r.y0, `田 ${label(r.p)}`);
  // 第二级：左边小屋、右边楼
  const l1 = { y0: edgeY(0, 0) + 1.0, y1: STEPS[1].y - 0.9 };
  const homeSlot = home ? { x: -6.8, y: (l1.y0 + l1.y1) / 2 + 0.6, w: 6.6, d: 4.2 } : null;
  if (homeSlot) { cl.add(homeSlot.x, homeSlot.y - 0.4, 7.0, 5.8, '小屋'); cl.add(homeSlot.x + 1.5, homeSlot.y - 4.2, 8.0, 2.4, '看进小屋的那一片'); }
  const townSlot = town ? { x0: 0.8, x1: 10.6, y0: l1.y0 + 0.3 } : null;
  if (townSlot) cl.add(5.7, l1.y0 + 2.5, 10.0, 4.6, '楼');
  // 地标：有雪山就站在山腰的平台上；没有就站在最后面那一级
  const ledges = snowy
    ? [{ x: P[0] - 1.0, y: P[1] - 2.4, w: 3.6, d: 2.6, key: 'ledgeA' }, { x: P[0] + 4.6, y: P[1] - 1.6, w: 3.6, d: 2.6, key: 'ledgeB' }].map((l) => ({ ...l, h: Math.max(levelH(3) + 0.9, ground0(l.x, l.y + 0.7) * 0.8), edge: 0.5 }))
    : [];
  const backSlots = [{ x: -1.6, y: 9.2, w: 3.4, d: 2.6, key: 'back' }, { x: 6.8, y: 9.0, w: 3.4, d: 2.6, key: 'back2' }];
  const used = assignMarks(ctx, [...marksOf(main), ...Object.values(extras).flatMap(marksOf)], [...ledges, ...backSlots.filter((s) => !snowy || s.x > P[0] + 7)], lines);
  for (const { slot: s } of used) { cl.add(s.x, s.y, s.w + 0.6, s.d + 0.6, 'landmark'); if (s.key.startsWith('ledge')) pads.push(s); }

  // ---------------------------------------------------------------- 地面
  const height = (x, y) => {
    let h = flatten(ground0(x, y), x, y, pads);
    h += (noise2(x * 0.4, y * 0.4, seed + 5) - 0.5) * 0.08;
    if (pondP) { h = pondBed(h, x, y, pondP); h = carve(h, x, y, creek, { inner: 0.2, outer: 0.55 }); }
    if (coast) h = bayBed(h, x, y, coast, seed);
    return Math.max(coast ? -1.2 : -0.6, h);
  };
  groundMaterials(b, { peak: snowy ? levelH(3) + peakH : 0 });
  const stairX = -0.4 + j(1.0);
  const ground = (x, y, z, nx, ny, nz) => {
    const hz = z - T;
    if (coast) { const g = bayGround(x, y, coast, seed); if (g) return g; }
    if (pondP) { const pr = Math.hypot((x - pondP.x) / pondP.rx, (y - pondP.y) / pondP.ry); if (pr < 1.0) return 'mrock'; if (pr < 1.14) return 'sand'; }
    if (creek && distTo(x, y, creek) < 0.32) return 'mrock';
    if (nz < 0.6) return snowy && hz > levelH(3) + 0.6 ? 'mrock' : 'stone_wall';
    if (snowy && hz > levelH(3) + peakH * 0.35 + (noise2(x * 0.8, y * 0.8, seed) - 0.5) * 0.8) return 'mountain_scene';
    for (const r of plots) if (x > r.x0 && x < r.x1 && y > r.y0 && y < r.y1) return r.kind === 'veg' ? 'soil_bed' : r.kind === 'rose' ? (Math.abs(((y - r.y0) % 0.9) - 0.45) < 0.2 ? 'soil_bed' : 'meadow') : 'meadow';
    if (Math.abs(x - stairX) < 0.9 || STEPS.some((s, i) => Math.abs(y - (edgeY(i, x) + 0.45)) < 0.32 && levelAt(x, y) === i + 1)) return 'path';
    const k = levelAt(x, y);
    if (k === 3 && wooded) return noise2(x * 0.55, y * 0.55, seed + 12) > 0.64 ? 'leaf_litter' : 'forest_floor';
    if (noise2(x * 0.3, y * 0.3, seed + 13) > 0.62 && k !== 2) return ['carpet_yellow', 'carpet_pink', 'carpet_blue'][Math.min(2, Math.floor(noise2(x * 0.12, y * 0.12, seed + 14) * 3))];
    return noise2(x * 0.6, y * 0.6, seed + 11) > 0.62 ? 'leaf_light_ground' : 'meadow';
  };
  // 每块田是什么，先定好（地面的颜色要用）
  for (const r of plots) r.kind = has(r.p, 'greenhouse') ? 'greenhouse' : has(r.p, 'vegetable_bed') ? 'veg' : 'rose';
  const cut = coast
    ? (x, y, z) => (z > T + 1.2 ? 'mrock_cut' : coast.signed(x, y) < 0.3 ? 'sea_floor_mid' : z > -0.35 ? 'soil_top' : 'soil_b')
    : (x, y, z) => (z > T + 1.2 ? 'mrock_cut' : 'soil_top');
  const zAt = terrain(b, { height, ground, cut, base: coast ? -TOP_LAYERS : 0, mats: ['meadow', 'sand', 'mrock', 'mrock_cut', 'soil_top', 'leaf_light_ground', 'stone_wall', 'path', 'soil_bed', 'forest_floor', 'leaf_litter', 'carpet_yellow', 'carpet_pink', 'carpet_blue', ...(snowy ? ['mountain_scene'] : []), ...(coast ? BAY_MATS : [])] });
  const flatZ = (x, y) => T + ground0(x, y);

  // ---------------------------------------------------------------- 台阶、坎上的藤
  b.object(() => { STEPS.forEach((s, i) => { const y0 = edgeY(i, stairX); stairs(b, stairX, y0 - 0.9, y0 + 0.35, T + levelH(i) - 0.02, T + levelH(i + 1), 1.2); }); });
  b.object(() => { STEPS.forEach((s, i) => { for (let x = -11.4; x < 11.4; x += 0.5) { if (Math.abs(x - stairX) < 1.0 || rand() < 0.45 || inSea(x, edgeY(i, x), 0.5)) continue; vineRow(b, x, edgeY(i, x) - 0.2, x + 0.3, edgeY(i, x) - 0.2, T + levelH(i + 1) + 0.02, rand, { every: 0.3, min: 0.2, max: s.dh * 0.9 }); } }); });

  // ---------------------------------------------------------------- 田
  const rv = ctx.rand('farm-veg');
  let placedArch = false;
  const roseCols = ['flower_pink', 'flower_red', 'flower_white', 'hydrangea_pink'];
  for (const r of plots) {
    const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2, w = r.x1 - r.x0, d = r.y1 - r.y0, z = flatZ(cx, cy);
    if (r.kind !== 'greenhouse' && w > 1.6) b.actor('butterflies', { at: [cx, cy, z + 1.42], r: w * .4, count: 4 });
    b.object(() => {
      // 一圈矮木栅栏，前面开口
      for (let xx = r.x0 + 0.2; xx <= r.x1 - 0.2; xx += 0.6) { if (Math.abs(xx - cx) < 0.6) continue; b.box(xx - 0.03, r.y0 - 0.03, flatZ(xx, r.y0), xx + 0.03, r.y0 + 0.03, flatZ(xx, r.y0) + 0.45, 'wood_light'); }
      b.box(r.x0 + 0.2, r.y0 - 0.02, flatZ(cx, r.y0) + 0.32, cx - 0.6, r.y0 + 0.02, flatZ(cx, r.y0) + 0.38, 'wood_light');
      b.box(cx + 0.6, r.y0 - 0.02, flatZ(cx, r.y0) + 0.32, r.x1 - 0.2, r.y0 + 0.02, flatZ(cx, r.y0) + 0.38, 'wood_light');
    });
    const start = b.M.length;
    if (r.kind === 'greenhouse') {
      const gw = Math.min(4.2, w - 1.0), gd = Math.min(3.0, d - 0.9);
      b.object(() => b.at(cx, cy + 0.2, z, () => L.greenhouse(b, gw, gd, rv)));
      b.object(() => { for (let k = 0; k < 8; k++) { const px = r.x0 + 0.5 + rv() * (w - 1.0), py = r.y0 + 0.4 + rv() * 0.5; b.at(px, py, flatZ(px, py), () => L.potted(b, 'flower', 0.9, rv)); } });
      lines.push(`田园 · ${label(r.p)}：${r.p.count} 件 → 一间 ${gw.toFixed(1)} × ${gd.toFixed(1)} 米的温室`);
    } else if (r.kind === 'veg') {
      const rows = Math.max(2, Math.floor((d - 0.6) / 1.3)), cols = Math.max(1, Math.floor((w - 0.6) / 2.6));
      b.object(() => { for (let a = 0; a < rows; a++) for (let c = 0; c < cols; c++) { const bx = r.x0 + 0.3 + (c + 0.5) * ((w - 0.6) / cols), by = r.y0 + 0.5 + (a + 0.5) * ((d - 0.8) / rows); b.at(bx, by, flatZ(bx, by), () => L.vegetableBed(b, (w - 0.6) / cols - 0.4, 0.9, rv)); } });
      const bedEnd = b.M.length;
      if (has(r.p, 'mushrooms')) b.object(() => b.at(r.x1 - 0.5, r.y1 - 0.4, flatZ(r.x1 - 0.5, r.y1 - 0.4), () => { L.mushrooms(b, rv); b.cylX(-0.5, 0.5, 0.2, 0.1, 0.1, 'trunk', { sides: 7 }); }));
      b.tag(bedEnd, r.p.items.find(it => it.kind === 'mushrooms'), 'mushrooms', { angle: 107, elevation: 45 });
      lines.push(`田园 · ${label(r.p)}：${r.p.count} 件 → ${rows * cols} 畦菜`);
    } else {
      const arch = r.p.items?.find(it => it.kind === 'rose_arch');
      if (arch && d > 1.9) {
        const x = r.x0 + 0.337;
        b.feature(arch, 'rose_arch', () => b.object(() => b.at(x, cy, flatZ(x, cy), -90, () => L.roseArch(b))), { angle: -151, elevation: 23 });
        b.object(() => {
          for (let i = 0; i < 6 && x + i * 0.38 < r.x1; i++) {
            const u = x + i * 0.38, v = cy + (i % 2 ? 0.05 : -0.05);
            b.cyl(u, v, flatZ(u, v) - 0.03, 0.147, 0.073, 'stp_col', { sides: 8 });
          }
        });
        placedArch = true;
      }
      b.object(() => {
        for (let yy = r.y0 + 0.45; yy < r.y1 - 0.3; yy += 0.9) for (let xx = r.x0 + 0.4; xx < r.x1 - 0.3; xx += 0.62) {
          if (arch && xx < r.x0 + 0.72 && Math.abs(yy - cy) < 1.22) continue;
          const c = roseCols[Math.floor(rv() * 4)];
          b.at(xx, yy, flatZ(xx, yy), () => {
            L.bush(b, 0.212, 3, rv);
            for (let q = 0; q < 4; q++) {
              const x = (rv() - 0.5) * 0.38, y = (rv() - 0.5) * 0.38;
              L.bloom(b, x, y, 0.328 + rv() * 0.135, 0.094, c);
            }
          });
        }
      });
      lines.push(`田园 · ${label(r.p)}：${r.p.count} 件 → 一行行开花的灌木`);
    }
    const kind = r.kind === 'veg' ? 'vegetable_bed' : r.kind;
    b.tag(start, r.p.items?.find(it => it.kind === kind) || r.p, kind, kind === 'rose' ? { angle: -114, elevation: 48 } : { angle: -13, elevation: 26 });
  }

  // ---------------------------------------------------------------- 水
  if (pondP) { pond(b, ctx, pondP, zAt, { koi: 3, outlet: [pondP.x - 0.6, pondP.y - pondP.ry] }); drawCreek(b, creek, 0.42); edgeFall(b, 'front', pondP.x - 0.6, T + pondP.level, { w: 0.9 }); }
  if (coast) seaBody(b, ctx, { coast, zAt, seed });

  // ---------------------------------------------------------------- 另外两件、地标
  const roomLeft = [];
  if (homeSlot) {
    const r = cottage(b, ctx, home, { ...homeSlot, z: flatZ(homeSlot.x, homeSlot.y) }, { roof: 'roof_red', wall: 'cream' });
    lines.push(`小屋 · ${label(home)}：第二级左边一间剖开的小屋，屋里摆了 ${[...r.placed].join('、') || '（没有屋里的物件）'}`);
    roomLeft.push(...r.left);
  }
  if (townSlot) settlement(b, ctx, town, { ...townSlot, z: flatZ(5, townSlot.y0 + 1) }, { lines });
  for (const { m, slot } of used) ctx.placeLandmark(m.name, { ...slot, z: slot.key.startsWith('ledge') ? T + slot.h + 0.04 : flatZ(slot.x, slot.y) }, m.part, m.item);
  for (const { slot: l } of used.filter((u) => u.slot.key.startsWith('ledge'))) b.object(() => {
    const x0 = l.x - l.w / 2, x1 = l.x + l.w / 2, y0 = l.y - l.d / 2;
    b.box(x0 - 0.1, y0 - 0.14, T + l.h - 1.4, x1 + 0.1, y0 + 0.05, T + l.h + 0.06, 'stone_wall');
    b.box(x0, y0, T + l.h - 0.02, x1, l.y + l.d / 2, T + l.h + 0.04, 'paving_plaza');
  });

  // ---------------------------------------------------------------- 户外物件
  const out = [], seen = new Set(['greenhouse', 'vegetable_bed', 'mushrooms']);
  if (placedArch) seen.add('rose_arch');
  for (const r of [main, ...Object.values(extras)]) for (const it of itemsOf(r)) {
    if (r === home && ROOM_KINDS.has(it.kind)) continue;
    if (r === town && ['logo_sign', 'mini_pc', 'tiny_cube', 'espresso_machine', 'laptop'].includes(it.kind)) continue;
    if (it.kind === 'ski_mountain' || seen.has(it.kind)) continue;
    seen.add(it.kind); out.push(it);
  }
  for (const it of roomLeft) if (!seen.has(it.kind) && OUTDOOR[it.kind]) { seen.add(it.kind); out.push(it); }
  const spots = [{ x: -3.0, y: -7.4, size: 'big' }, { x: 2.6, y: -9.6, size: 'small' }, { x: -9.2, y: -8.8, size: 'tall' }, { x: 9.6, y: 3.0, size: 'small' }, { x: 3.2, y: 9.4, size: 'big' }]
    .filter((s) => cl.free(s.x, s.y, 0.4) && !inSea(s.x, s.y, 0.8)).map((s) => ({ ...s, z: flatZ(s.x, s.y) }));
  placeOutdoor(b, ctx, out, spots, zAt, lines, '田园', { OUTDOOR, FIT });
  for (const s of spots) if (s.used) cl.add(s.x, s.y, 1.4, 1.4, s.used);

  // ---------------------------------------------------------------- 果园、树、草捆、花
  const taken = [];
  const okAt = (x, y, m = 0.5) => cl.free(x, y, m) && Math.abs(x - stairX) > 1.2 && !inSea(x, y, 1.0) && (!pondP || Math.hypot((x - pondP.x) / pondP.rx, (y - pondP.y) / pondP.ry) > 1.25) && (!creek || distTo(x, y, creek) > 0.7) && STEPS.every((s, i) => Math.abs(y - edgeY(i, x)) > 0.6);
  const orchardKind = wooded ? null : 'fruit';
  for (const [x, y] of scatter(rv, { n: wooded ? 18 : 10, box: [snowy ? P[0] + 3.6 : -11.2, STEPS[2].y + 0.8, 11.2, snowy ? 9.0 : 11.2], gap: wooded ? 1.1 : 1.9, taken, ok: (x, y) => okAt(x, y, 0.6) })) tree(b, x, y, zAt(x, y) - 0.04, orchardKind || (rv() < 0.5 ? 'pine' : 'round'), rv);
  if (snowy) for (const [x, y] of scatter(rv, { n: 14, box: [-11.6, 7.5, P[0] + 6, 11.6], gap: 1.0, taken, ok: (x, y) => okAt(x, y, 0.4) && zAt(x, y) - T > levelH(3) + 0.4 })) tree(b, x, y, zAt(x, y) - 0.08, 'snowpine', rv);
  for (const [x, y] of scatter(rv, { n: 7, box: [-11.2, -11.2, 11.2, edgeY(0, 0) - 0.5], gap: 2.2, taken, ok: (x, y) => okAt(x, y, 0.6) })) tree(b, x, y, zAt(x, y) - 0.04, ['round', 'blossom', 'birch'][Math.floor(rv() * 3)], rv);
  b.object(() => {
    for (const [x, y] of scatter(rv, { n: 3, box: [-11, -11, 4, edgeY(0, 0) - 0.8], gap: 1.6, taken, ok: (x, y) => okAt(x, y, 0.5) })) { const rot = rv() * 180; b.at(x, y, zAt(x, y) + 0.32, { rot }, () => { b.cylX(-0.42, 0.42, 0, 0, 0.36, 'hay', { sides: 14 }); for (const s of [-1, 1]) b.cylX(s * 0.42 - 0.01, s * 0.42 + 0.01, 0, 0, 0.3, 'wood_light', { sides: 14 }); }); }
    for (const [x, y] of scatter(rv, { n: 40, box: [-11.4, -11.4, 11.4, 11.4], gap: 0.6, taken, ok: (x, y) => okAt(x, y, 0.3) })) b.at(x, y, zAt(x, y) - 0.03, () => (rv() < 0.4 ? L.bush(b, 0.2 + rv() * 0.12, 3, rv) : flowers(b, rv, { n: 5, r: 0.22 })));
  });
  for (const [x, y] of [[stairX + 1.2, edgeY(0, stairX) - 0.9], [stairX - 1.2, edgeY(1, stairX) - 0.9]]) if (cl.free(x, y, 0.2)) b.object(() => b.at(x, y, zAt(x, y), () => stoneLantern(b)));
  const nEdge = edgeTrees(b, zAt, rv, [[11.55, -2.0, 'fruit'], [-4.6, -11.6, 'blossom'], [11.5, 4.0, 'round']], (x, y) => !cl.free(x, y, 0.4) || inSea(x, y, 0.8));
  rim(b, ctx.rand('rim'), zAt, (side, u) => (side === 'front' && pondP && Math.abs(u - (pondP.x - 0.6)) < 0.9) || (!!coast && coast.seaAt(side, u)));
  if (snowy && byCount(extras.snow_mountain.parts || []).some((p) => has(p, 'ski_mountain'))) b.actor('snow', { box: [-11, 6, levelH(3), 3, 12, levelH(3) + peakH + 4], count: 200 });
  b.actor('leaves', { box: [-11, -11, 0.6, 11, 9, 5], count: 50 });
  b.actor('birds', { at: [0, 0, 12], r: 7, count: 3 });
  lines.push(`田园：${label(main)} ${main.count} 件 → 四级台地，中间那级 ${plots.length} 块田${snowy ? `，后面一座 ${peakH.toFixed(1)} 米的雪山` : ''}；${nEdge} 棵树探出底座${pondP ? '，池水从前沿泻下去' : ''}`);
  return end(b, lines);
}
