// 大屋：室内房间那件大事最大的人（61 号）。一栋房子站在后左，正面整面剖开，像娃娃屋：
// 一处一个房间，不设上限（D-229）：四间以内楼下两间、楼上两间，再多一层三间往上加；房间是什么屋按那一处的物件定：
//   婴儿床、玩具、推车 → 婴儿房   画桌、笔记本、书架 → 画室   咖啡机 → 厨房   跑步机、奖牌 → 健身角
//   猫、狗、柜子、窗帘这类 → 客厅   都没有 → 卧室或客厅
// 房前一片院子，白色栅栏、小路、花坛，右前一个小池塘，水从底座右沿泻下去；房后一道长着树的坡。
// 房子带院子是因为推车、玩具、狗，所以它们在院子里：推车停在小路边，玩具摊在毯子上，狗在院子里；婴儿床留在婴儿房。
// 另外两件：街角 → 右边一排楼    草地 → 院子换成一片花园    森林 → 房后的坡上满是树
//   雪山 → 房后升起一座雪山，地标站在山腰    海边 → 右前角换成一片海湾    运动场 → 院子里一圈跑道
import * as L from '../library.js';
import { noise2 } from '../rng.js';
import { floorsFor } from '../rules.js';
import { FIT, OUTDOOR } from '../place/kinds.js';
import { flowers, railing, stoneLantern, vineRow } from '../place/parts.js';
import { byCount, has, resample, ribbon, smooth } from '../place/util.js';
import { BAY_MATS, bay, bayBed, bayGround, begin, carve, claims, distTo, drawCreek, edgeFall, edgeTrees, end, flatten, groundMaterials, H, label, pond, pondBed, rim, routeCreek, scatter, SEA, seaBody, T, terrain, TOP_LAYERS, tree } from './kit.js';
import { assignMarks, itemsOf, marksOf, placeOutdoor, settlement } from './dress.js';

export const WALLS = ['wall', 'room_blue', 'room_pink', 'room_sage'];
export const TYPE_WORD = { nursery: '婴儿房', studio: '画室', kitchen: '厨房', gym: '健身角', living: '客厅', bedroom: '卧室' };
export const IN_ROOM = new Set(['crib', 'toys', 'stroller', 'drawing_desk', 'laptop', 'bookshelf', 'espresso_machine', 'treadmill', 'medals', 'cat', 'dog', 'camera', 'tripod', 'guitar', 'tall_cabinets', 'curtains', 'window_wall', 'ceiling_light', 'network_cabinet']);

// 每种物件属于哪种房间；小东西（猫、狗、相机……）哪间屋都能放
export const HOME_OF = { crib: 'nursery', toys: 'nursery', stroller: 'nursery', drawing_desk: 'studio', laptop: 'studio', espresso_machine: 'kitchen', treadmill: 'gym', medals: 'gym', tall_cabinets: 'living', curtains: 'living', window_wall: 'living', bookshelf: 'living' };
/** 要哪几间屋：物件要的房间按它所在那一处的件数排先后，不够的用客厅、卧室、厨房补上，最多 n 间。 */
/** 物件进哪种屋：有画室时书架跟着进画室，其余按 HOME_OF。 */
export function homeOf({ kind, room }, types) {
  if (kind === 'curtains' && ['nursery', 'bedroom'].includes(room) && types.includes(room)) return room;
  return kind === 'bookshelf' && types.includes('studio') ? 'studio' : HOME_OF[kind];
}
export function roomTypes(pool, n) {
  const types = [];
  for (const it of pool) { const t = HOME_OF[it.kind]; if (t && !types.includes(t)) types.push(t); }
  for (const t of ['living', 'bedroom', 'kitchen', 'bedroom']) if (types.length < n && !(t !== 'bedroom' && types.includes(t))) types.push(t);
  while (types.length < n) types.push('bedroom');
  return types.slice(0, n);
}

/** 一个房间：地板、后墙、左墙、一盏灯，按类型摆家具；items 是这间屋要摆的物件，摆了的从里面删掉。只摆门口往里两米多（看得见的地方）。 */
export function furnish(b, ctx, R, type, items, wallMat) {
  const { x0, x1, y0, y1, zf, zc } = R, rand = ctx.rand(`room:${x0}:${zf}`), cx = (x0 + x1) / 2;
  const take = (kind) => { const i = items.findIndex((it) => it.kind === kind); if (i >= 0) return items.splice(i, 1)[0]; };
  const placed = [];
  const put = (kind, fn) => {
    const it = take(kind);
    if (!it) return;
    b.feature(it, kind, () => fn(it), {
      inside: R.rail || true, angle: kind === 'curtains' ? -41 : -38,
      elevation: kind === 'curtains' ? 3 : ['crib', 'drawing_desk'].includes(kind) ? 13 : kind === 'tall_cabinets' ? 11 : 19,
    });
    placed.push(kind);
  };
  b.object(() => {
    b.box(x0, y0, zf - 0.12, x1, y1, zf, type === 'kitchen' ? 'floor_tile' : 'floor_wood');
    b.box(x0, y1 - 0.1, zf, x1, y1, zc, wallMat);
    b.box(x0, y0, zf, x0 + 0.1, y1, zc, wallMat);
    b.box(x0 + 0.1, y1 - 0.14, zf, x1, y1 - 0.1, zf + 0.1, 'white');
  });
  b.light(cx, y0 + 1.6, zc - 0.35, '#FFC890', 1.25, 5.0);
  b.object(() => { b.cyl(cx, y0 + 1.6, zc - 0.25, 0.28, 0.18, 'lamp', { r2: 0.12, sides: 12 }); b.cyl(cx, y0 + 1.6, zc - 0.07, 0.02, 0.07, 'metal_dark', { sides: 6 }); });
  // 左墙上一幅画（看得见的那面墙）
  b.object(() => b.at(x0 + 0.11, y0 + 1.8, zf + 1.1, { rot: 90 }, () => L.wallArt(b, 0.9, 0.7, ['toy_yellow', 'toy_red', 'toy_blue'])));
  const spot = { a: [x0 + 1.6, y0 + 1.6], b: [cx + 0.6, y0 + 1.3], c: [x1 - 1.1, y0 + 1.0], d: [x0 + 1.0, y0 + 0.7], e: [cx - 0.5, y0 + 0.6] };
  const at = ([x, y], fn, opt = {}) => b.object(() => b.at(x, y, zf, opt, fn));
  put('curtains', () => b.object(() => b.at(cx - 0.35, y1 - 0.171, zf + 1.14, () => {
    const h = zc - zf - 1.65;
    b.box(-1.09, -0.034, 0, 1.09, 0.074, h, 'wood_light');
    for (const x of [-0.68, 0.018]) b.box(x, -0.045, 0.068, x + 0.662, -0.028, h - 0.07, 'glass');
    b.cylX(-1.26, 1.26, -0.139, h, 0.02, 'wood_dark', { sides: 8 });
    for (const x of [-0.909, 0.909]) b.at(x, -0.139, -0.061, () => L.curtain(b, 0.523, h + 0.061));
  })));
  if (type === 'nursery') {
    at([cx, y0 + 1.4], () => L.rug(b, 3.0, 1.8));
    put('crib', () => at(spot.a, () => L.crib(b), { scale: 1.15 }));
    put('toys', () => at(spot.b, () => L.toys(b), { scale: 1.5 }));
    put('stroller', () => at(spot.c, () => L.stroller(b), { rot: -30, scale: 1.2 }));
    at([x1 - 0.7, y1 - 0.7], () => L.potted(b, 'monstera', 1.3, rand));
  } else if (type === 'studio') {
    put('drawing_desk', () => at(spot.a, () => L.drawingDesk(b), { scale: 1.2 }));
    put('bookshelf', () => at([x1 - 1.0, y0 + 2.2], () => L.bookshelf(b, 1.0, rand), { scale: 1.1 }));
    put('laptop', () => at(spot.b, () => { b.box(-0.4, -0.3, 0, 0.4, 0.3, 0.55, 'wood'); b.at(0, 0, 0.55, { scale: 1.3 }, () => L.laptop(b)); }));
    at([x1 - 0.6, y0 + 0.6], () => L.potted(b, 'snake', 1.3, rand, 'pot_white'));
  } else if (type === 'kitchen') {
    b.object(() => { b.box(x0 + 0.1, y0 + 2.2, zf, x1 - 0.1, y0 + 2.8, zf + 0.9, 'cabinet'); b.box(x0 + 0.1, y0 + 2.17, zf + 0.9, x1 - 0.1, y0 + 2.83, zf + 0.96, 'counter_top'); });
    put('espresso_machine', () => b.object(() => b.at(cx + 0.8, y0 + 2.45, zf + 0.96, { scale: 1.5 }, () => L.espresso(b))));
    at([cx - 0.6, y0 + 1.1], () => { b.box(-0.8, -0.5, 0.7, 0.8, 0.5, 0.76, 'wood'); for (const [x, y] of [[-0.7, -0.4], [0.7, -0.4], [-0.7, 0.4], [0.7, 0.4]]) b.box(x - 0.03, y - 0.03, 0, x + 0.03, y + 0.03, 0.7, 'wood_dark'); b.cyl(0, 0, 0.76, 0.12, 0.2, 'ceramic', { sides: 8 }); });
  } else if (type === 'gym') {
    put('treadmill', () => at(spot.a, () => L.treadmill(b), { scale: 1.2 }));
    put('medals', () => at([x1 - 1.0, y0 + 2.4], () => L.medals(b), { scale: 1.1 }));
    at(spot.e, () => b.box(-0.6, -0.3, 0, 0.6, 0.3, 0.02, 'ribbon_blue'));
  } else if (type === 'bedroom') {
    at([cx, y0 + 1.6], () => L.bed(b, 1.7, 2.0));
    for (const s of [-1, 1]) at([cx + s * 1.25, y0 + 2.3], () => { b.box(-0.25, -0.2, 0, 0.25, 0.2, 0.5, 'wood_dark'); b.cyl(0, 0, 0.5, 0.1, 0.3, 'lamp', { r2: 0.05, sides: 8 }); });
  } else {
    at([cx - 0.35, y0 + 2.2], () => L.sofa(b, items.some(it => it.kind === 'tall_cabinets') ? 1.98 : 2.6));
    at([cx, y0 + 1.1], () => L.rug(b, 3.4, 1.8));
    at([cx, y0 + 1.1], () => L.coffeeTable(b), {});
    put('tall_cabinets', () => b.object(() => b.at(x1 - 1.06, y0 + 2.36, zf, { rot: -90 }, () => L.tallCabinets(b, 1.6, zc - zf - 0.1, rand))));
    put('bookshelf', () => at([x0 + 0.85, y0 + 1.9], () => L.bookshelf(b, 1.0, rand), { scale: 1.1, rot: 24 }));
    if (!placed.includes('bookshelf')) at([x0 + 0.5, y0 + 1.4], () => L.arcLamp(b), { rot: -20 });
  }
  // 小东西：哪间屋都能摆
  const small = [[x0 + 1.25, y0 + 0.65], [cx + 1.2, y0 + 0.55], [x1 - 0.6, y0 + 1.7]];
  if (type === 'nursery') small.shift();  // 给婴儿床留出正面，脚架站在旁边。
  for (const kind of ['cat', 'dog', 'camera', 'tripod', 'guitar', 'toys', 'laptop', 'network_cabinet']) {
    while (small.length && items.some(it => it.kind === kind)) {
      const [x, y] = small.shift();
      put(kind, it => at([x, y], () => ({ cat: () => L.cat(b, it.coat), dog: () => L.dog(b, it.coat), camera: () => b.at(0, 0, 0, () => L.tripod(b)), tripod: () => L.tripod(b), guitar: () => L.guitar(b), toys: () => L.toys(b), laptop: () => { b.box(-0.35, -0.3, 0, 0.35, 0.3, 0.5, 'wood'); b.at(0, 0, 0.5, { scale: 1.3 }, () => L.laptop(b)); }, network_cabinet: () => L.networkCabinet(b) })[kind](), { scale: kind === 'dog' ? 1.2 : kind === 'cat' ? 1.3 : 1.1, rot: kind === 'dog' || kind === 'cat' ? -62 : 0 }));
      if (kind !== 'cat' && kind !== 'dog') break;
    }
  }
  take('ceiling_light'); take('window_wall');
  return placed;
}

/** 家里有孩子（婴儿床、玩具、推车）或者狗：带院子的房子；没有：城里一栋公寓楼里的一套（flat.js）。 */
export const isFamily = (region) => (region?.parts || []).some((p) => ['crib', 'toys', 'stroller', 'dog'].some((k) => has(p, k)));

export function buildHouse(world, plan, opts) {
  const { main, extras } = plan;
  const coastPre = extras.beach ? bay(0, 1) : null;
  const { seed, b, ctx, lines } = begin(world, opts, extras.beach ? { sea: true, seaAt: (side, u) => coastPre.seaAt(side, u) } : {});
  lines.push(...plan.lines, '大屋 · 家里有孩子或狗：一栋带院子的房子');
  const rand = ctx.rand('house');
  const town = extras.street || null, snowy = !!extras.snow_mountain, wooded = !!extras.forest, flowery = !!extras.meadow;
  const coast = extras.beach ? bay(seed, floorsFor(byCount(extras.beach.parts || [])[0]?.count || 1)) : null;
  const inSea = (x, y, m = 0) => !!coast && coast.signed(x, y) < m;
  const j = (k) => (rand() - 0.5) * k;
  const parts = byCount(main.parts || []);
  const rooms = parts;   // 一处一间，不设上限（D-229）
  const nR = Math.max(1, rooms.length);
  const perFloor = nR <= 4 ? Math.min(2, nR) : 3;
  const floors = Math.ceil(nR / perFloor);
  // 房子：宽按一层几间，四间以内每层两间，再多每层三间、每间窄一点
  const RW = perFloor === 3 ? 4.2 : 5.6, HD = 4.8, FH = 2.55;
  const onFloor = (f) => Math.min(perFloor, Math.max(1, rooms.length - f * perFloor));
  const hx0 = -10.6 + j(1.0), hx1 = hx0 + RW * perFloor, hy0 = 1.6 + j(0.8), hy1 = hy0 + HD;
  const zf0 = T + 0.35;
  const cl = claims(), pads = [];
  cl.add((hx0 + hx1) / 2, (hy0 + hy1) / 2 - 0.6, hx1 - hx0 + 0.6, HD + 1.6, '房子');
  cl.add((hx0 + hx1) / 2 + 1.5, hy0 - 3.2, hx1 - hx0 + 3, 3.2, '看进屋里的那一片');
  const pathPts = resample([[(hx0 + hx1) / 2 - 1.0, hy0 - 1.0, 0], [(hx0 + hx1) / 2 - 1.6, -3.6, 0], [(hx0 + hx1) / 2 + 0.6, -7.6, 0], [(hx0 + hx1) / 2 + 0.2, -H, 0]], 0.3);
  const onPath = (y) => pathPts.reduce((a, p) => (Math.abs(p[1] - y) < Math.abs(a[1] - y) ? p : a));
  const P = [-3.0 + j(2.0), 10.4], peakH = snowy ? 7.0 + 0.5 * floorsFor(byCount(extras.snow_mountain.parts || [])[0]?.count || 1) : 2.4;
  const pondP = coast ? null : { x: 7.6 + j(0.8), y: -7.4 + j(0.6), rx: 2.8, ry: 1.9, level: -0.12 };

  // ---------------------------------------------------------------- 先排位置
  const townSlot = town ? { x0: Math.max(hx1 + 1.2, 2.4), x1: 11.4, y0: 2.2 } : null;
  if (townSlot) { cl.add((townSlot.x0 + townSlot.x1) / 2, 4.6, townSlot.x1 - townSlot.x0, 5.0, '楼'); cl.add((townSlot.x0 + townSlot.x1) / 2, 1.2, townSlot.x1 - townSlot.x0, 1.6, '楼前'); }
  const slots = [
    ...(snowy ? [{ x: P[0] + 2.4, y: P[1] - 2.8, w: 3.6, d: 2.6, key: 'ledge' }] : [{ x: 6.6, y: 9.4, w: 3.4, d: 2.6, key: 'back' }]),
    { x: -8.6, y: -7.4, w: 3.4, d: 2.6, key: 'yardL' },
    ...(pondP ? [] : [{ x: 0.6, y: -8.6, w: 3.4, d: 2.6, key: 'yardR' }]),
  ].filter((s) => cl.free(s.x, s.y, 0.5) && !inSea(s.x, s.y, 1.6));
  const used = assignMarks(ctx, [...marksOf(main), ...Object.values(extras).flatMap(marksOf)], slots, lines);
  for (const { slot: s } of used) { cl.add(s.x, s.y, s.w + 0.6, s.d + 0.6, 'landmark'); pads.push(s.key === 'ledge' ? s : { x: s.x, y: s.y, w: s.w + 0.4, d: s.d + 0.4, h: 0.18 }); }
  // 院子里的东西（房子带院子就是因为它们）：推车停在小路边，玩具摊在草地上的一块毯子上，狗在院子里；婴儿床留在婴儿房
  const YARD = [
    { kind: 'stroller', y: -4.4, dx: 0.63, word: '推车停在院子的小路边', opt: { rot: -16, scale: 1.25 }, draw: () => L.stroller(b) },
    { kind: 'toys', y: -6.6, dx: 3.0, word: '玩具摊在草地上的一块毯子上', draw: () => {
      b.box(-1.0, -0.75, 0, 1.0, 0.75, 0.04, 'bedding_blue');
      for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) if ((i + k) % 2) b.box(-1.0 + i * 0.5, -0.75 + k * 0.5, 0.04, -0.5 + i * 0.5, -0.25 + k * 0.5, 0.05, 'bedding');
      b.at(0.1, 0, 0.05, { scale: 1.4 }, () => L.toys(b));
    } },
    { kind: 'dog', y: -3.9, dx: -2.2, word: '狗在院子里', opt: { rot: -49, scale: 1.3 }, draw: it => L.dog(b, it.coat) },
  ];
  const yard = [];
  for (const w of YARD) {
    const from = parts.find((p) => has(p, w.kind));
    if (!from) continue;
    const p = onPath(w.y), x = p[0] + w.dx, y = p[1];
    if (!cl.free(x, y, 0.6) || (pondP && Math.hypot((x - pondP.x) / pondP.rx, (y - pondP.y) / pondP.ry) < 1.4) || inSea(x, y, 1.2)) continue;
    cl.add(x, y, 2.0, 1.6, w.kind);
    if (w.kind !== 'dog') pads.push({ x, y, w: 2.12, d: 1.65, h: 0.16 });
    yard.push({ ...w, x, y, part: label(from), item: from.items.find(it => it.kind === w.kind) });
  }

  // ---------------------------------------------------------------- 地面：前面平，房后一道坡（有雪山时是一座雪山）
  const slope = (x, y) => {
    let h = peakH * smooth(hy1 - 0.4, 11.6, y) * (0.8 + noise2(x * 0.25, y * 0.25, seed + 4) * 0.4);
    if (snowy) h = Math.max(h, peakH * Math.exp(-(((x - P[0]) / 5.4) ** 2 + ((y - P[1]) / 3.6) ** 2)) * smooth(hy1 - 1.0, hy1 + 1.4, y));
    return h;
  };
  const ground0 = (x, y) => 0.16 + (noise2(x * 0.2, y * 0.2, seed + 2) - 0.5) * 0.16 + slope(x, y);
  for (const s of pads) if (s.key === 'ledge') s.h = Math.max(1.2, ground0(s.x, s.y + 0.7) * 0.8), s.edge = 0.5;
  pads.push({ x: (hx0 + hx1) / 2, y: (hy0 + hy1) / 2, w: hx1 - hx0 + 0.8, d: HD + 0.8, h: 0.2, edge: 0.9 });
  const creek = pondP ? routeCreek([[pondP.x + pondP.rx * 0.6, pondP.y + pondP.ry * 0.5], [10.4, -5.8], [H + 0.2, -5.4]], ground0, { level: pondP.level }) : null;
  const height = (x, y) => {
    let h = flatten(ground0(x, y), x, y, pads);
    if (pondP) { h = pondBed(h, x, y, pondP); h = carve(h, x, y, creek, { inner: 0.2, outer: 0.55 }); }
    if (coast) h = bayBed(h, x, y, coast, seed);
    return Math.max(coast ? -1.2 : -0.6, h);
  };
  groundMaterials(b, { peak: snowy ? peakH : 0 });
  const ground = (x, y, z, nx, ny, nz) => {
    const hz = z - T;
    if (coast) { const g = bayGround(x, y, coast, seed); if (g) return g; }
    if (pondP) { const pr = Math.hypot((x - pondP.x) / pondP.rx, (y - pondP.y) / pondP.ry); if (pr < 1.0) return 'mrock'; if (pr < 1.14) return 'sand'; }
    if (creek && distTo(x, y, creek) < 0.32) return 'mrock';
    if (snowy && hz > peakH * 0.4 + (noise2(x * 0.8, y * 0.8, seed) - 0.5) * 0.8) return 'mountain_scene';
    if (nz < 0.72) return 'mrock';
    if (distTo(x, y, pathPts) < 0.45) return 'path';
    if (y > hy1 && wooded) return noise2(x * 0.55, y * 0.55, seed + 12) > 0.64 ? 'leaf_litter' : 'forest_floor';
    if ((flowery || y < hy0 - 1.2) && noise2(x * 0.3, y * 0.3, seed + 13) > (flowery ? 0.5 : 0.7)) return ['carpet_yellow', 'carpet_pink', 'carpet_blue'][Math.min(2, Math.floor(noise2(x * 0.12, y * 0.12, seed + 14) * 3))];
    return noise2(x * 0.6, y * 0.6, seed + 11) > 0.7 ? 'leaf_light_ground' : 'grass';
  };
  const cut = coast
    ? (x, y, z) => (z > T + 1.2 ? 'mrock_cut' : coast.signed(x, y) < 0.3 ? 'sea_floor_mid' : z > -0.35 ? 'soil_top' : 'soil_b')
    : (x, y, z) => (z > T + 1.2 ? 'mrock_cut' : 'soil_top');
  const zAt = terrain(b, { height, ground, cut, base: coast ? -TOP_LAYERS : 0, mats: ['grass', 'sand', 'mrock', 'mrock_cut', 'soil_top', 'leaf_light_ground', 'path', 'forest_floor', 'leaf_litter', 'carpet_yellow', 'carpet_pink', 'carpet_blue', ...(snowy ? ['mountain_scene'] : []), ...(coast ? BAY_MATS : [])] });

  // ---------------------------------------------------------------- 房子：台基、一间间屋、楼板、右墙、屋顶
  const houseStart = b.M.length;
  const pool = parts.flatMap((p) => (p.items || []).filter((it) => IN_ROOM.has(it.kind) && !yard.some((w) => w.kind === it.kind)).map((it) => ({ ...it, part: label(p) })));
  const types = roomTypes(pool, rooms.length);
  // 物件进它那种房间；小东西先跟着它那一处，处没有对应的屋就进第一间
  const roomItems = types.map(() => []);
  for (const it of pool) {
    const t = homeOf(it, types);
    let i = t ? types.indexOf(t) : -1;
    if (i < 0) i = t ? types.indexOf('living') : (roomItems.findIndex((list) => list.length < 3) + 1 || 1) - 1;
    roomItems[Math.max(0, i)].push(it);
  }
  b.object(() => { b.box(hx0 - 0.2, hy0 - 0.5, T, hx1 + 0.2, hy1 + 0.2, zf0 - 0.12, 'stone_wall'); b.box(hx0 - 0.3, hy0 - 0.6, zf0 - 0.16, hx1 + 0.3, hy1 + 0.3, zf0 - 0.1, 'stone_trim'); });
  const zc = (f) => zf0 + (f + 1) * FH - 0.2;
  types.forEach((type, i) => {
    const f = Math.floor(i / perFloor), c = i % perFloor, k = onFloor(f), rw = (hx1 - hx0) / k;
    const R = { rail: f ? main.key + '-rail-' + f : null, x0: hx0 + c * rw, x1: hx0 + (c + 1) * rw, y0: hy0, y1: hy1, zf: zf0 + f * FH, zc: zf0 + f * FH + FH - 0.2 };
    const its = roomItems[i], from = [...new Set(its.map((it) => it.part))];
    const placed = furnish(b, ctx, R, type, its, WALLS[(i + Math.floor(seed % 4)) % 4]);
    lines.push(`大屋 · ${f === 0 ? '楼下' : floors > 2 ? `${f + 1} 楼` : '楼上'}${k === 1 ? '' : c === 0 ? '左边' : c === k - 1 ? '右边' : '中间'}是${TYPE_WORD[type]}${placed.length ? `，摆了 ${placed.join('、')}（来自 ${from.join('、')}）` : ''}`);
    for (const it of its) lines.push(`大屋 · ${it.part}：${it.kind} 在${TYPE_WORD[type]}里没有位置，先不摆`);
  });
  b.object(() => {
    for (let f = 0; f < floors; f++) {
      const z = zc(f);
      b.box(hx0 - 0.08, hy0 - 0.08, z, hx1 + 0.08, hy1 + 0.08, z + 0.32, f < floors - 1 ? 'stone_trim' : 'cream');   // 楼板（最上一层是屋檐下的那圈）
      const rw = (hx1 - hx0) / onFloor(f);
      for (let c = 1; c < onFloor(f); c++) b.box(hx0 + c * rw - 0.08, hy0, zf0 + f * FH, hx0 + c * rw + 0.08, hy1, z, 'cream');   // 两间屋之间的墙，正面看是一道白
    }
    for (let f = 1; f < floors; f++) b.cover({ key: main.key + '-rail-' + f }, () => railing(b, hx0 + 0.2, hy0 + 0.05, hx1 - 0.2, hy0 + 0.05, zf0 + f * FH, { h: 0.7, every: 0.6, mat: 'white' }));
    // 右墙：外面一面，几扇窗，藤爬上去
    const top = zc(floors - 1) + 0.32;
    b.box(hx1, hy0, zf0 - 0.12, hx1 + 0.14, hy1, top, 'cream');
    b.box(hx0 - 0.14, hy0, zf0 - 0.12, hx0, hy1, top, 'cream');
    b.box(hx0 - 0.14, hy1, zf0 - 0.12, hx1 + 0.14, hy1 + 0.14, top, 'cream');
    const w = hx1 - hx0, d = hy1 - hy0, cx = (hx0 + hx1) / 2, cy = (hy0 + hy1) / 2;
    const nBack = Math.max(2, Math.round(w / 2.8));
    for (let f = 0; f < floors; f++) {
      const z = zf0 + f * FH + 0.8;
      for (const s of [-1, 1]) for (const yy of [hy0 + 1.3, hy0 + 3.3]) {
        b.at(s > 0 ? hx1 + 0.14 : hx0 - 0.14, yy, z, s * 90, () => L.window(b, 0, 0, 1, 1.1, s > 0));
      }
      for (let k = 0; k < nBack; k++) {
        b.at(hx0 + (k + 0.5) * w / nBack, hy1 + 0.14, z, 180, () => {
          L.window(b, 0, 0, 1, 1.1, (k + f) % 3 === 0);
          if (f > 0 && k % 2 === 0) b.at(0, -0.18, -0.12, () => b.balcony(1.36, 0.36, 0.53, 'stone_trim', { rail: 'wood_dark', posts: 5 }));
        });
      }
    }
    // 保持原来檐口的外沿、檐高和屋脊高度。
    const drop = 0.56 * 1.9 / (d + 0.55);
    b.at(cx, cy + 0.025, top - drop, () => b.gableRoof(w + 1.16, d + 1.11, 1.9 + drop, 'roof_red', { ridge: 'x', end: 'cream' }));
    for (const s of [-1, 1]) b.at(s > 0 ? hx1 + 0.44 : hx0 - 0.44, cy, top + 0.38, s * 90, () => {
      b.at(0, -0.048, 0, () => b.facade(0.92, 0.096, 0.62, 'cream', { bays: 1, back: false, trim: 'wood_dark', transom: false }));
    });
    b.box(hx1 - 1.8, hy0 + 2.6, top + 0.6, hx1 - 1.2, hy0 + 3.2, top + 2.4, 'brick');
    b.box(hx1 - 1.88, hy0 + 2.52, top + 2.4, hx1 - 1.12, hy0 + 3.28, top + 2.5, 'stone_trim');
    // 门口两级台阶
    b.at(cx - 1, hy0 - 0.7, T, () => b.stairs(1.2, 0.4, zf0 - 0.24 - T, 'stp_steps', { levels: 2 }));
  });
  b.object(() => vineRow(b, hx1 + 0.2, hy0 + 0.2, hx1 + 0.2, hy1 - 0.2, zc(floors - 1) + 0.3, rand, { out: [1, 0], every: 0.5, min: 0.8, max: 2.6 }));
  b.tag(houseStart, main, 'house', { angle: -33 });
  b.actor('smoke', { at: [hx1 - 1.5, hy0 + 2.9, zc(floors - 1) + 0.32 + 2.8], count: 12 });
  b.actor('motes', { box: [hx0 + 0.3, hy0 + 0.3, zf0 + 0.3, hx1 - 0.3, hy0 + 2.8, zf0 + floors * FH - 0.4], count: 30 });

  // ---------------------------------------------------------------- 院子：栅栏、花坛、小路上的踏石、池塘
  b.object(() => {
    const fy = -H + 1.1;
    for (let x = -H + 0.5; x < (pondP ? pondP.x - pondP.rx - 0.4 : 4); x += 0.5) {
      const gate = Math.abs(x - ((hx0 + hx1) / 2 + 0.2)) < 0.8;
      if (gate || inSea(x, fy, 0.5)) continue;
      b.box(x - 0.05, fy - 0.03, zAt(x, fy) - 0.05, x + 0.05, fy + 0.03, zAt(x, fy) + 0.7, 'white');
      b.pyramid(x - 0.05, fy - 0.03, x + 0.05, fy + 0.03, zAt(x, fy) + 0.7, 0.08, 'white');
    }
    for (const z of [0.25, 0.55]) b.box(-H + 0.5, fy - 0.02, T + z, (hx0 + hx1) / 2 - 0.6, fy + 0.03, T + z + 0.06, 'white');
  });
  const rv = ctx.rand('house-veg');
  b.object(() => { for (let k = 0; k < 18; k++) { const t = k / 17, [x, y] = pathPts[Math.floor(t * (pathPts.length - 1))]; b.cyl(x + (rv() - 0.5) * 0.2, y, zAt(x, y) - 0.02, 0.22, 0.06, 'stp_col', { sides: 8 }); } });
  for (const w of yard) { b.feature(w.item, w.kind, () => b.object(() => b.at(w.x, w.y, zAt(w.x, w.y) - 0.004, w.opt || {}, () => w.draw(w.item))), { angle: w.kind === 'stroller' ? -32 : -18 }); lines.push(`大屋 · ${w.part}：${w.kind} → ${w.word}`); }
  if (pondP) { pond(b, ctx, pondP, zAt, { koi: 3, outlet: creek[0] }); drawCreek(b, creek, 0.4); edgeFall(b, 'right', creek[creek.length - 1][1], T + creek[creek.length - 1][2], { w: 0.8 }); }
  if (coast) seaBody(b, ctx, { coast, zAt, seed });

  // ---------------------------------------------------------------- 另外两件、地标
  if (townSlot) settlement(b, ctx, town, { ...townSlot, z: zAt((townSlot.x0 + townSlot.x1) / 2, townSlot.y0 + 1) }, { lines });
  for (const { m, slot } of used) ctx.placeLandmark(m.name, { ...slot, z: slot.key === 'ledge' ? T + slot.h + 0.04 : T + 0.18 }, m.part, m.item);
  for (const { slot: l } of used.filter((u) => u.slot.key === 'ledge')) b.object(() => {
    const x0 = l.x - l.w / 2, x1 = l.x + l.w / 2, y0 = l.y - l.d / 2;
    b.box(x0 - 0.1, y0 - 0.14, T + l.h - 1.4, x1 + 0.1, y0 + 0.05, T + l.h + 0.06, 'stone_wall');
    b.box(x0, y0, T + l.h - 0.02, x1, l.y + l.d / 2, T + l.h + 0.04, 'paving_plaza');
  });
  // 户外物件（屋里放不下的不往外搬）
  const out = [], seen = new Set();
  for (const r of Object.values(extras)) for (const it of itemsOf(r)) {
    if (r === town && ['logo_sign', 'mini_pc', 'tiny_cube', 'espresso_machine', 'laptop'].includes(it.kind)) continue;
    if (it.kind === 'ski_mountain' || seen.has(it.kind) || IN_ROOM.has(it.kind)) continue;
    seen.add(it.kind); out.push(it);
  }
  for (const p of parts) for (const it of p.items || []) if (OUTDOOR[it.kind] && !IN_ROOM.has(it.kind) && !seen.has(it.kind)) { seen.add(it.kind); out.push({ ...it, part: p.key, partLabel: label(p) }); }
  const spots = [{ x: -5.0, y: -6.2, size: 'big' }, { x: -9.6, y: -2.6, size: 'small' }, { x: 3.2, y: -3.0, size: 'tall' }, { x: 1.6, y: -6.4, size: 'small' }].filter((s) => cl.free(s.x, s.y, 0.4) && !inSea(s.x, s.y, 0.8));
  placeOutdoor(b, ctx, out, spots, zAt, lines, '院子', { OUTDOOR, FIT });
  for (const s of spots) if (s.used) cl.add(s.x, s.y, 1.4, 1.4, s.used);

  // ---------------------------------------------------------------- 树和花：院子里几棵、房后的坡上一片、门口两盆
  // 运动场那件：院子里一圈跑道（跑道形：两条直道、两头半圆），让开左前的地标和右前的池塘
  const ring = (() => {
    if (!extras.track) return null;
    const x0 = used.some((u) => u.slot.key === 'yardL') ? -6.4 : -10.2, x1 = pondP ? pondP.x - pondP.rx - 0.6 : 4.4;
    const y0 = -H + 1.8, y1 = Math.min(hy0 - 1.4, y0 + 6.4), r = Math.min(2.6, (y1 - y0) / 2), cy = (y0 + y1) / 2, half = Math.max(0.5, (x1 - x0) / 2 - r), cx = (x0 + x1) / 2;
    const pts = [];
    for (let k = 0; k <= 64; k++) {
      const t = k / 64, s = t * (4 * half + 2 * Math.PI * r);
      let x, y;
      if (s < 2 * half) { x = cx - half + s; y = cy - r; }
      else if (s < 2 * half + Math.PI * r) { const a = -Math.PI / 2 + (s - 2 * half) / r; x = cx + half + Math.cos(a) * r; y = cy + Math.sin(a) * r; }
      else if (s < 4 * half + Math.PI * r) { x = cx + half - (s - 2 * half - Math.PI * r); y = cy + r; }
      else { const a = Math.PI / 2 + (s - 4 * half - Math.PI * r) / r; x = cx - half + Math.cos(a) * r; y = cy + Math.sin(a) * r; }
      pts.push([x, y, 0]);
    }
    return resample(pts, 0.4);
  })();
  const taken = [];
  const okAt = (x, y, m = 0.5) => cl.free(x, y, m) && (!ring || distTo(x, y, ring) > 0.9) && distTo(x, y, pathPts) > 0.9 && !inSea(x, y, 1.0) && (!pondP || Math.hypot((x - pondP.x) / pondP.rx, (y - pondP.y) / pondP.ry) > 1.25) && (!creek || distTo(x, y, creek) > 0.7);
  for (const [x, y] of scatter(rv, { n: wooded ? 22 : snowy ? 12 : 9, box: [-11.4, hy1 + 0.6, 11.4, 11.4], gap: wooded ? 1.0 : 1.6, taken, ok: (x, y) => okAt(x, y) })) {
    const hz = zAt(x, y) - T;
    tree(b, x, y, zAt(x, y) - 0.06, snowy && hz > peakH * 0.3 ? 'snowpine' : wooded ? (rv() < 0.45 ? 'pine' : 'round') : ['round', 'birch', 'cypress'][Math.floor(rv() * 3)], rv);
  }
  for (const [x, y] of scatter(rv, { n: 6, box: [-11.4, -11.0, 11.4, hy0 - 1.0], gap: 2.4, taken, ok: (x, y) => okAt(x, y, 0.7) })) tree(b, x, y, zAt(x, y) - 0.05, ['blossom', 'round', 'fruit'][Math.floor(rv() * 3)], rv);
  b.object(() => {
    for (const [x, y] of scatter(rv, { n: flowery ? 60 : 36, box: [-11.4, -11.4, 11.4, 11.4], gap: 0.6, taken, ok: (x, y) => okAt(x, y, 0.3) })) b.at(x, y, zAt(x, y) - 0.03, () => (rv() < 0.45 ? L.bush(b, 0.2 + rv() * 0.12, 3, rv) : flowers(b, rv, { n: 5, r: 0.22 })));
    for (const s of [-1, 1]) b.at((hx0 + hx1) / 2 - 1.0 + s * 1.0, hy0 - 1.1, zAt((hx0 + hx1) / 2, hy0 - 1.1), () => L.potted(b, 'flower', 1.3, rv));
  });
  b.object(() => b.at(-9.8, -9.6, zAt(-9.8, -9.6), () => stoneLantern(b)));
  if (ring) { b.feature(extras.track, 'track', () => b.object(() => ribbon(b, ring, 0.9, 'track_red', (x, y) => zAt(x, y) + 0.04))); lines.push(`运动场 · ${label(extras.track)}：院子里一圈跑道`); }
  const nEdge = edgeTrees(b, zAt, rv, [[11.55, -1.4, 'round'], [-1.8, -11.6, 'blossom'], [-11.0, -11.6, 'cypress']], (x, y) => !cl.free(x, y, 0.4) || inSea(x, y, 0.8) || (!!creek && distTo(x, y, creek) < 1.0));
  rim(b, ctx.rand('rim'), zAt, (side, u) => (side === 'right' && creek && Math.abs(u - creek[creek.length - 1][1]) < 0.9) || (!!coast && coast.seaAt(side, u)));
  if (snowy && byCount(extras.snow_mountain.parts || []).some((p) => has(p, 'ski_mountain'))) b.actor('snow', { box: [-9, 6, peakH * 0.3, 4, 12, peakH + 4], count: 200 });
  b.actor('leaves', { box: [-11, -11, 0.6, 11, 9, 6], count: 46 });
  b.actor('birds', { at: [0, 0, 12], r: 7, count: 3 });
  lines.push(`大屋：${label(main)} ${main.count} 件 → ${floors} 层、${types.length} 间屋（${types.map((t) => TYPE_WORD[t]).join('、')}，一处一间）；${nEdge} 棵树探出底座${pondP ? '，池水从右沿泻下去' : ''}`);
  return end(b, lines);
}
