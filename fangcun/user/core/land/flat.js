// 城里的一套：室内房间那件大事最大、家里没有孩子也没有狗的人（61 号）。一栋四五层的旧公寓楼站在后面那级台地上，
// 她家的正面整面剖开，一处一间，不设上限（D-229）：一层最多三间，间数多了往上多剖几层；按物件摆；别的层是窗、阳台、空调外机、晾的衣服。
// 一条石砌的河从右后弯到前面，河上一座石拱桥，水从底座前沿泻下去；河边一棵大榕树；左前一块街心小公园。
// 另外两件：街角 → 公园后面一排楼    草地 → 公园里一片片花    森林 → 河对岸满是树    运动场 → 河边一条跑道
//   雪山 → 右后升起一座雪山    海边 → 右前角换成一片海湾，河流进海里
import * as L from '../library.js';
import { noise2 } from '../rng.js';
import { floorsFor } from '../rules.js';
import { FIT, OUTDOOR } from '../place/kinds.js';
import { archBridge, bigTree, flowers, railing, stairs, stoneLantern, vineRow } from '../place/parts.js';
import { byCount, has, resample, ribbon, smooth } from '../place/util.js';
import { BAY_MATS, bay, bayBed, bayGround, begin, claims, distTo, drawCreek, edgeFall, edgeTrees, end, flatten, groundMaterials, H, label, rim, scatter, SEA, seaBody, T, terrain, TOP_LAYERS, tree } from './kit.js';
import { assignMarks, itemsOf, marksOf, placeOutdoor, settlement } from './dress.js';
import { furnish, homeOf, IN_ROOM, roomTypes, TYPE_WORD, WALLS } from './house.js';

const UP = 1.0;   // 后面那级台地高多少
const G = 0.5;    // 城里的地面比底座顶面高多少（河水在底座顶面以上，岸是石砌的）

export function buildFlat(world, plan, opts) {
  const { main, extras } = plan;
  const coastPre = extras.beach ? bay(0, 1) : null;
  const { seed, b, ctx, lines } = begin(world, opts, extras.beach ? { sea: true, seaAt: (side, u) => coastPre.seaAt(side, u) } : {});
  lines.push(...plan.lines, '城里的一套 · 家里没有孩子也没有狗：一栋公寓楼里的一套');
  const rand = ctx.rand('flat');
  const parts = byCount(main.parts || []);
  const lv = floorsFor(parts[0]?.count || main.count);
  const town = extras.street || null, snowy = !!extras.snow_mountain, wooded = !!extras.forest, flowery = !!extras.meadow;
  const coast = extras.beach ? bay(seed, floorsFor(byCount(extras.beach.parts || [])[0]?.count || 1)) : null;
  const inSea = (x, y, m = 0) => !!coast && coast.signed(x, y) < m;
  const j = (k) => (rand() - 0.5) * k;
  const cl = claims(), pads = [];

  // ---------------------------------------------------------------- 河、台地、楼的位置
  const river = resample([[H + 0.3, 4.6 + j(1.0), 0], [6.8 + j(0.8), 1.2, 0], [4.6 + j(0.6), -3.4, 0], [3.4, -7.6, 0], [3.0 + j(0.6), -H - 0.3, 0]], 0.3);
  const RW2 = 2.2, level = coast ? SEA : -0.1;
  const riverX = (y) => { let best = null; for (const p of river) if (!best || Math.abs(p[1] - y) < Math.abs(best[1] - y)) best = p; return best[0]; };
  const terraceY = 1.4;
  // 后面那级台地：河的左边、terraceY 以后；贴着河的那一段留 1 米宽的石板路不抬高
  const upAt = (x, y) => smooth(terraceY - 0.12, terraceY + 0.12, y) * (1 - smooth(riverX(y) - RW2 / 2 - 1.3, riverX(y) - RW2 / 2 - 1.1, x));
  // 一处一间（D-229）：三间以内一层，四间两层各两间，再多一层三间往上加；楼比剖开的层至少多两层（首层和顶上一层）
  const nRooms = Math.max(1, parts.length);
  const perFloor = nRooms <= 3 ? nRooms : nRooms === 4 ? 2 : 3;
  const openN = Math.ceil(nRooms / perFloor);
  const floorsN = Math.max(3 + Math.min(2, Math.max(0, lv - 2)), openN + 2);
  const FH = 2.4, BW = Math.max(8.4, perFloor * 4.2), BD = 5.0;
  const bx0 = -8.6 + j(1.0), bx1 = bx0 + BW, by0 = 3.0 + j(0.4), by1 = by0 + BD;
  const cutF = 1;   // 从第二层起剖开 openN 层
  const isOpen = (f) => f >= cutF && f < cutF + openN;
  const pos = (c, k) => (k === 1 ? '' : c === 0 ? '左边' : c === k - 1 ? '右边' : '中间');
  cl.add((bx0 + bx1) / 2, (by0 + by1) / 2 - 0.5, BW + 0.8, BD + 1.6, '公寓楼');
  cl.add((bx0 + bx1) / 2 + 1.4, by0 - 2.6, BW + 2, 2.4, '看进她家的那一片');
  const townSlot = town ? { x0: -11.4, x1: Math.min(1.2, riverX(-4) - RW2 - 1.2), y0: -3.6 } : null;
  if (townSlot) { cl.add((townSlot.x0 + townSlot.x1) / 2, -1.4, townSlot.x1 - townSlot.x0, 4.4, '楼'); cl.add((townSlot.x0 + townSlot.x1) / 2, -4.3, townSlot.x1 - townSlot.x0, 1.4, '楼前'); }
  const P = [8.0, 9.4];
  const peakH = snowy ? 7.0 + 0.5 * floorsFor(byCount(extras.snow_mountain.parts || [])[0]?.count || 1) : 0;
  const slots = [{ x: 7.8, y: 8.8, w: 3.4, d: 2.6, key: 'back' }, { x: -7.8, y: -8.4, w: 3.4, d: 2.6, key: 'park' }, { x: 8.6, y: -6.4, w: 3.0, d: 2.4, key: 'bank' }].filter((s) => cl.free(s.x, s.y, 0.4) && !inSea(s.x, s.y, 1.5));
  const used = assignMarks(ctx, [...marksOf(main), ...Object.values(extras).flatMap(marksOf)], slots, lines);
  for (const { slot: s } of used) { cl.add(s.x, s.y, s.w + 0.6, s.d + 0.6, 'landmark'); pads.push({ x: s.x, y: s.y, w: s.w + 0.4, d: s.d + 0.4, h: s.key === 'back' && snowy ? 1.6 : G }); }

  // ---------------------------------------------------------------- 地面
  const ground0 = (x, y) => {
    let h = G + (noise2(x * 0.2, y * 0.2, seed + 2) - 0.5) * 0.06 + UP * upAt(x, y);
    if (snowy) h = Math.max(h, peakH * Math.exp(-(((x - P[0]) / 4.2) ** 2 + ((y - P[1]) / 3.4) ** 2)));
    return h;
  };
  const height = (x, y) => {
    let h = flatten(ground0(x, y), x, y, pads);
    const d = distTo(x, y, river);
    h = Math.min(h, level - 0.3 + smooth(RW2 * 0.5, RW2 * 0.5 + 0.08, d) * 4);
    if (coast) h = bayBed(h, x, y, coast, seed);
    return Math.max(coast ? -1.2 : -0.9, h);
  };
  groundMaterials(b, { peak: peakH });
  const lane = resample([[(bx0 + bx1) / 2 - 1.0, by0 - 0.6, 0], [(bx0 + bx1) / 2 - 1.4, terraceY + 0.2, 0], [(bx0 + bx1) / 2 - 1.4, -4.4, 0], [-1.0, -7.4, 0], [riverX(-7.4) - RW2, -7.6, 0]], 0.3);
  const ground = (x, y, z, nx, ny, nz) => {
    const hz = z - T;
    if (coast) { const g = bayGround(x, y, coast, seed); if (g) return g; }
    const d = distTo(x, y, river);
    if (d < RW2 * 0.5 + 0.1) return hz < level + 0.05 ? 'mrock' : 'stone_wall';
    if (d < RW2 * 0.5 + 0.9) return 'paving_plaza';   // 河两岸一条石板路
    if (snowy && hz > peakH * 0.4) return 'mountain_scene';
    if (nz < 0.6) return 'stone_wall';
    if (distTo(x, y, lane) < 0.7) return 'paving';
    if (x > riverX(y) && wooded) return noise2(x * 0.55, y * 0.55, seed + 12) > 0.64 ? 'leaf_litter' : 'forest_floor';
    if ((flowery || y < -5) && noise2(x * 0.3, y * 0.3, seed + 13) > (flowery ? 0.5 : 0.68)) return ['carpet_yellow', 'carpet_pink', 'carpet_blue'][Math.min(2, Math.floor(noise2(x * 0.12, y * 0.12, seed + 14) * 3))];
    return noise2(x * 0.6, y * 0.6, seed + 11) > 0.7 ? 'leaf_light_ground' : 'grass';
  };
  const cut = coast
    ? (x, y, z) => (coast.signed(x, y) < 0.3 ? 'sea_floor_mid' : z > -0.35 ? 'soil_top' : 'soil_b')
    : (x, y, z) => (z > T + 1.2 ? 'mrock_cut' : 'soil_top');
  const zAt = terrain(b, { height, ground, cut, base: coast ? -TOP_LAYERS : 0, mats: ['grass', 'mrock', 'mrock_cut', 'soil_top', 'leaf_light_ground', 'stone_wall', 'paving_plaza', 'paving', 'forest_floor', 'leaf_litter', 'carpet_yellow', 'carpet_pink', 'carpet_blue', ...(snowy ? ['mountain_scene'] : []), ...(coast ? BAY_MATS : [])] });

  // ---------------------------------------------------------------- 河：水面、栏杆、石拱桥，前沿泻下去
  drawCreek(b, river.map(([x, y]) => [x, y, level]), RW2 - 0.05, { canal: true });
  b.object(() => {
    for (const s of [-1, 1]) {
      const edge = river.map(([x, y], i) => { const [ax, ay] = river[Math.max(0, i - 1)], [bx, by] = river[Math.min(river.length - 1, i + 1)], dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1; return [x - (dy / l) * (RW2 / 2 + 0.12) * s, y + (dx / l) * (RW2 / 2 + 0.12) * s]; });
      for (let i = 0; i < edge.length; i += 3) { const [x, y] = edge[i]; if (Math.abs(x) < H - 0.3 && Math.abs(y) < H - 0.3 && !inSea(x, y, 0.3)) b.box(x - 0.05, y - 0.05, zAt(x, y), x + 0.05, y + 0.05, zAt(x, y) + 0.7, 'metal_dark'); }
      for (let i = 0; i + 3 < edge.length; i += 3) { const [ax, ay] = edge[i], [bx, by] = edge[i + 3]; if (Math.abs(ax) > H - 0.3 || Math.abs(by) > H - 0.3 || inSea(ax, ay, 0.3)) continue; b.quad([ax, ay, zAt(ax, ay) + 0.64], [bx, by, zAt(bx, by) + 0.64], [bx, by, zAt(bx, by) + 0.7], [ax, ay, zAt(ax, ay) + 0.7], 'metal_dark', [0, 0, 1]); }
    }
  });
  const bridgeY = -2.8, bx = riverX(bridgeY);
  b.object(() => archBridge(b, bx - RW2 / 2 - 0.9, bx + RW2 / 2 + 0.9, bridgeY, T + G - 0.02, 1.2, 0.45));
  if (coast) seaBody(b, ctx, { coast, zAt, seed });
  else edgeFall(b, 'front', river[river.length - 1][0], T + level, { w: RW2 * 0.9 });
  b.actor('koi', { at: [riverX(-5), -5, T + level - 0.1], rx: 0.4, ry: 1.6, count: 2 });

  // ---------------------------------------------------------------- 台地：挡土墙前沿一段台阶，墙上垂藤
  b.object(() => stairs(b, (bx0 + bx1) / 2 - 1.4, terraceY - 1.2, terraceY + 0.1, T + G, T + G + UP, 1.2));
  b.object(() => vineRow(b, -11.6, terraceY - 0.2, riverX(terraceY) - RW2 - 1.4, terraceY - 0.2, T + G + UP + 0.02, rand, { every: 0.45, min: 0.3, max: 0.9, skip: (x) => Math.abs(x - ((bx0 + bx1) / 2 - 1.4)) < 1.0 }));

  // ---------------------------------------------------------------- 公寓楼
  const zb = T + G + UP, top = zb + floorsN * FH;
  const houseStart = b.M.length;
  const pool = parts.flatMap((p) => (p.items || []).filter((it) => IN_ROOM.has(it.kind)).map((it) => ({ ...it, part: label(p) })));
  const types = roomTypes(pool, nRooms);
  const roomItems = types.map(() => []);
  const fewest = () => roomItems.reduce((best, list, i) => (list.length < roomItems[best].length ? i : best), 0);
  for (const it of pool) { const t = homeOf(it.kind, types); let i = t ? types.indexOf(t) : -1; if (i < 0) i = t === 'nursery' || t === 'gym' || t === 'kitchen' ? -1 : types.indexOf('living'); if (i < 0 && !t) i = fewest(); if (i >= 0) roomItems[i].push(it); else lines.push(`城里的一套 · ${it.part}：${it.kind} 在这套房子里没有位置，先不摆`); }
  b.object(() => {
    b.box(bx0, by0, zb - 0.1, bx1, by1, zb + 0.1, 'stone_trim');
    for (let f = 0; f < floorsN; f++) {
      const z0 = zb + f * FH, z1 = z0 + FH;
      if (!isOpen(f)) b.box(bx0, by0, z0, bx1, by1, z1, f === 0 ? 'cream' : 'wall_side');
      else { b.box(bx0, by1 - 0.1, z0, bx1, by1, z1, 'wall_side'); b.box(bx1 - 0.14, by0, z0, bx1, by1, z1, 'wall_side'); b.box(bx0, by0, z0, bx0 + 0.14, by1, z1, 'wall_side'); }
      b.box(bx0 - 0.06, by0 - 0.06, z1 - 0.12, bx1 + 0.06, by1 + 0.06, z1 + 0.04, 'stone_trim');
    }
    // 四边的女儿墙同高，压顶另用一圈更浅的石头。
    for (const [x0, y0, x1, y1] of [
      [bx0 - 0.04, by0 - 0.04, bx1 + 0.04, by0 + 0.16], [bx0 - 0.04, by1 - 0.16, bx1 + 0.04, by1 + 0.04],
      [bx0 - 0.04, by0 + 0.16, bx0 + 0.16, by1 - 0.16], [bx1 - 0.16, by0 + 0.16, bx1 + 0.04, by1 - 0.16],
    ]) {
      b.box(x0, y0, top, x1, y1, top + 0.51, 'stone_trim');
      b.box(x0, y0, top + 0.51, x1, y1, top + 0.6, 'cream');
    }
    b.box(bx0, by0, top, bx1, by1, top + 0.05, 'membrane');
  });
  const doorX = (bx0 + bx1) / 2 - 1.4;
  // 别的层：一排窗、两个小阳台、空调外机；首层是门洞和两扇亮着的窗
  for (let f = 0; f < floorsN; f++) {
    if (isOpen(f)) {
      for (const yy of [by0 + 1.4, by0 + 3.4]) b.at(bx1, yy, zb + f * FH + 0.6, 90, () => L.window(b, 0, 0, 0.8, 1.1, false));
      continue;
    }
    const z0 = zb + f * FH, nw = Math.round(BW / 2.1);
    for (let c = 0; c < nw; c++) {
      const x = bx0 + (c + 0.5) * (BW / nw), lit = rand() < 0.45;
      b.object(() => b.at(x, by0, z0 + 0.6, () => {
        if (f === 0 && Math.abs(x - doorX) < 1.05) return;
        L.window(b, 0, 0, 0.9, 1.1, lit, { frame: 'white', sill: 'stone_trim' });
        if (f > 0 && c % 2 === 0) {
          b.at(0, -0.35, -0.1, () => b.balcony(1.6, 0.7, 0.65, 'stone_trim', { posts: 6, slabHeight: 0.1 }));
          L.potted(b, 'flower', 0.9, rand);
        }
        if (f > 0 && c % 2 === 1 && rand() < 0.6) b.at(0.75, -0.02, 0.1, { scale: 0.8 }, () => L.acUnit(b));
        if (f > 0 && c === 3 && rand() < 0.7) for (let k = 0; k < 3; k++) b.box(-0.5 + k * 0.32, -0.72, 0.65, -0.3 + k * 0.32, -0.7, 1.05, ['toy_blue', 'white', 'flower_pink'][k]);
      }));
    }
    for (const yy of [by0 + 1.4, by0 + 3.4]) b.object(() => b.at(bx1, yy, z0 + 0.6, { rot: 90 }, () => L.window(b, 0, 0, 0.8, 1.1, rand() < 0.4, { frame: 'white', sill: 'stone_trim' })));
  }
  // 背面和左面（转过来才看得见）：每层一排窗、左面两扇，另一串随机数；剖开的层背面也有窗（从屋里看不见）
  const rbk = ctx.rand('flat-back');
  for (let f = 0; f < floorsN; f++) {
    const z0 = zb + f * FH, nw = Math.round(BW / 2.1);
    for (let c = 0; c < nw; c++) b.object(() => b.at(bx0 + (c + 0.5) * (BW / nw), by1, z0 + 0.6, { rot: 180 }, () => L.window(b, 0, 0, 0.9, 1.1, rbk() < 0.4, { frame: 'white', sill: 'stone_trim' })));
    for (const yy of [by0 + 1.4, by0 + 3.4]) b.object(() => b.at(bx0, yy, z0 + 0.6, { rot: -90 }, () => L.window(b, 0, 0, 0.8, 1.1, rbk() < 0.4, { frame: 'white', sill: 'stone_trim' })));
  }
  b.object(() => b.at(doorX, by0, zb, () => {
    L.entryDoor(b, 1, 2);
    b.at(0, -0.28, 2.02, () => b.hipRoof(1.72, 0.56, 0.21, 'teal', { trim: 'stone_trim' }));
  }));
  b.object(() => b.at(bx1 - 0.1, by0 + 0.3, zb, { rot: 90 }, () => L.downpipe(b, floorsN * FH)));
  // 楼顶：水箱、晾衣绳、几盆花
  b.object(() => { b.at(bx0 + 1.6, by1 - 1.4, top + 0.05, () => L.waterTank(b)); for (let k = 0; k < 4; k++) b.box(bx0 + 3.4 + k * 0.45, by0 + 1.6, top + 0.9, bx0 + 3.75 + k * 0.45, by0 + 1.64, top + 1.35, ['white', 'toy_yellow', 'bedding_blue', 'white'][k]); b.box(bx0 + 3.2, by0 + 1.6, top + 1.34, bx0 + 5.4, by0 + 1.62, top + 1.36, 'metal_dark'); for (const x of [bx1 - 1.0, bx1 - 1.8]) b.at(x, by0 + 0.6, top + 0.05, () => L.potted(b, 'monstera', 1.2, rand)); });
  // 剖开的几层：一处一间，最后一层间数少时每间放宽
  types.forEach((type, i) => {
    const fl = Math.floor(i / perFloor), c = i % perFloor, k = Math.min(perFloor, types.length - fl * perFloor), RWi = BW / k, zf = zb + (cutF + fl) * FH;
    const R = { rail: main.key + '-rail-' + fl, x0: bx0 + 0.14 + c * RWi, x1: bx0 + (c + 1) * RWi - (c === k - 1 ? 0.14 : 0), y0: by0, y1: by1 - 0.1, zf: zf + 0.12, zc: zf + FH - 0.12 };
    const its = roomItems[i], from = [...new Set(its.map((it) => it.part))];
    const placed = furnish(b, ctx, R, type, its, WALLS[(i + 1 + (seed % 3)) % 4]);
    lines.push(`城里的一套 · ${floorsN} 层公寓楼的第 ${cutF + fl + 1} 层剖开，${pos(c, k)}是${TYPE_WORD[type]}${placed.length ? `，摆了 ${placed.join('、')}（来自 ${from.join('、')}）` : ''}`);
    for (const it of its) lines.push(`城里的一套 · ${it.part}：${it.kind} 在${TYPE_WORD[type]}里没有位置，先不摆`);
    if (c) b.object(() => b.box(R.x0 - 0.07, by0, R.zf - 0.12, R.x0 + 0.07, by1, R.zc + 0.12, 'cream'));
  });
  for (let fl = 0; fl < openN; fl++) b.cover({ key: main.key + '-rail-' + fl }, () => b.object(() => railing(b, bx0 + 0.2, by0 + 0.04, bx1 - 0.2, by0 + 0.04, zb + (cutF + fl) * FH + 0.12, { h: 0.6, every: 0.5, mat: 'white' })));
  b.tag(houseStart, main, 'flat', { angle: -26 });
  b.actor('motes', { box: [bx0 + 0.3, by0 + 0.3, zb + cutF * FH + 0.4, bx1 - 0.3, by0 + 2.6, zb + (cutF + openN) * FH - 0.4], count: 24 * openN });

  // ---------------------------------------------------------------- 另外两件、地标
  if (townSlot) settlement(b, ctx, town, { ...townSlot, z: T + G }, { lines });
  for (const { m, slot } of used) ctx.placeLandmark(m.name, { ...slot, z: zAt(slot.x, slot.y) }, m.part, m.item);
  const out = [], seen = new Set();
  for (const r of [main, ...Object.values(extras)]) for (const it of itemsOf(r)) {
    if (IN_ROOM.has(it.kind) || it.kind === 'ski_mountain' || seen.has(it.kind)) continue;
    if (r === town && ['logo_sign', 'mini_pc', 'tiny_cube'].includes(it.kind)) continue;
    seen.add(it.kind); out.push(it);
  }
  const spots = [{ x: -4.6, y: -7.2, size: 'big' }, { x: 8.8, y: -1.4, size: 'small' }, { x: -10.2, y: -5.6, size: 'tall' }, { x: 9.6, y: 3.0, size: 'big' }].filter((s) => cl.free(s.x, s.y, 0.4) && !inSea(s.x, s.y, 0.8) && distTo(s.x, s.y, river) > 2.4);
  placeOutdoor(b, ctx, out, spots, zAt, lines, '城里', { OUTDOOR, FIT });
  for (const s of spots) if (s.used) cl.add(s.x, s.y, 1.4, 1.4, s.used);

  // ---------------------------------------------------------------- 树：河边一棵大榕树，公园里几棵，河对岸一排；长椅、路灯、花
  const rv = ctx.rand('flat-veg'), taken = [];
  const okAt = (x, y, m = 0.5) => cl.free(x, y, m) && distTo(x, y, river) > RW2 * 0.5 + 1.2 && distTo(x, y, lane) > 0.9 && !inSea(x, y, 1.0) && Math.abs(y - terraceY) > 0.7;
  const banyan = [riverX(-1.0) - RW2 - 2.6, -1.0];
  if (cl.free(banyan[0], banyan[1], 1.0)) { b.object(() => b.at(banyan[0], banyan[1], zAt(...banyan) - 0.04, () => bigTree(b, rv, { h: 5.2, spread: 2.4 }))); taken.push(banyan); cl.add(banyan[0], banyan[1], 1.6, 1.6, '榕树'); }
  for (const [x, y] of scatter(rv, { n: wooded ? 18 : 8, box: [3, -11.4, 11.4, 11.4], gap: wooded ? 1.1 : 1.8, taken, ok: (x, y) => okAt(x, y) && x > riverX(y) })) tree(b, x, y, zAt(x, y) - 0.05, wooded ? (rv() < 0.5 ? 'pine' : 'round') : snowy && zAt(x, y) - T > 1.5 ? 'snowpine' : ['round', 'blossom', 'palm'][Math.floor(rv() * 3)], rv);
  for (const [x, y] of scatter(rv, { n: 6, box: [-11.4, -11.4, 1, -4.6], gap: 2.2, taken, ok: (x, y) => okAt(x, y, 0.7) })) tree(b, x, y, zAt(x, y) - 0.05, ['round', 'blossom', 'cypress'][Math.floor(rv() * 3)], rv);
  for (const [x, y] of scatter(rv, { n: 4, box: [-11.4, terraceY + 0.8, 2, 11.4], gap: 2.0, taken, ok: (x, y) => okAt(x, y, 0.5) })) tree(b, x, y, zAt(x, y) - 0.05, ['round', 'fruit'][Math.floor(rv() * 2)], rv);
  b.object(() => {
    for (const [x, y] of scatter(rv, { n: flowery ? 56 : 30, box: [-11.4, -11.4, 11.4, 11.4], gap: 0.6, taken, ok: (x, y) => okAt(x, y, 0.3) })) b.at(x, y, zAt(x, y) - 0.03, () => (rv() < 0.45 ? L.bush(b, 0.2 + rv() * 0.12, 3, rv) : flowers(b, rv, { n: 5, r: 0.22 })));
    for (const [x, y, r] of [[-6.0, -9.6, 90], [-2.6, -6.4, 0]]) if (cl.free(x, y, 0.3)) b.at(x, y, zAt(x, y), { rot: r }, () => L.bench(b));
  });
  for (const y of [-6.0, 0.8, 6.0]) { const x = riverX(y) - RW2 / 2 - 0.6; if (cl.free(x, y, 0.2) && !inSea(x, y, 0.5)) b.object(() => b.at(x, y, zAt(x, y), () => L.streetLamp(b, 2.2))); }
  b.object(() => b.at(-9.8, -10.0, zAt(-9.8, -10.0), () => stoneLantern(b)));
  if (extras.track) { b.feature(extras.track, 'track', () => b.object(() => ribbon(b, river.map(([x, y]) => [x + RW2 / 2 + 0.55, y, 0]), 0.7, 'track_red', (x, y) => zAt(x, y) + 0.04))); lines.push(`运动场 · ${label(extras.track)}：河边一条跑道`); }
  const nEdge = edgeTrees(b, zAt, rv, [[11.55, -3.4, 'round'], [-4.0, -11.6, 'blossom'], [-11.0, -11.6, 'cypress']], (x, y) => !cl.free(x, y, 0.4) || inSea(x, y, 0.8) || distTo(x, y, river) < 2.0);
  rim(b, ctx.rand('rim'), zAt, (side, u) => (side === 'front' ? Math.abs(u - river[river.length - 1][0]) < RW2 * 0.7 + 0.4 : Math.abs(u - river[0][1]) < RW2 * 0.7 + 0.4) || (!!coast && coast.seaAt(side, u)));
  b.actor('leaves', { box: [-11, -11, 0.6, 11, 9, 6], count: 40 });
  b.actor('birds', { at: [0, 0, 13], r: 7, count: 3 });
  lines.push(`城里的一套：${label(main)} ${main.count} 件 → ${floorsN} 层的公寓楼，${openN > 1 ? `第 ${cutF + 1}–${cutF + openN} 层` : `第 ${cutF + 1} 层`}剖开，一处一间，${types.length} 间屋（${types.map((t) => TYPE_WORD[t]).join('、')}）；河从前沿泻下去，${nEdge} 棵树探出底座`);
  return end(b, lines);
}
