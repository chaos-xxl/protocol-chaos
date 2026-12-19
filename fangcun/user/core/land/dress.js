// 另外两件大事改这个地方的某一部分：街角是几栋楼，房间是一间剖开的小屋。几种地形都用这两样。
import * as L from '../library.js';
import { floorsFor } from '../rules.js';
import { office, shop, studio } from '../tones.js';
import { homeRoom } from '../place/home.js';
import { railing } from '../place/parts.js';
import { byCount, has } from '../place/util.js';
import { T, label } from './kit.js';

/** 楼的样子跟着那一处的物件走：公司标志 → 写字楼；咖啡机、自行车、冲浪板、船、潜水装备 → 铺子；笔记本、主机 → 写字楼；都没有 → 砖楼。 */
export function buildingKind(part) {
  if (part.kiosk) return 'shop';
  if (has(part, 'logo_sign')) return 'office';
  if (['espresso_machine', 'bike', 'surfboard', 'boat', 'dive_gear'].some((k) => has(part, k))) return 'shop';
  if (['laptop', 'mini_pc'].some((k) => has(part, k))) return 'office';
  return 'studio';
}
const SIZE = { office: [5.2, 5.0], studio: [4.0, 4.4], shop: [3.6, 3.6] };
const WORD = { office: '写字楼', studio: '砖楼', shop: '铺子' };

/**
 * 几栋楼：一处一栋，沿 x 一字排开，正面朝 -y。slot = { x0, x1, y0, z }（z 是地面高度）。
 * 排不下时整排按比例缩小（最小 0.7 倍），再排不下的就不画、报出来。返回每栋楼的占地 { x0, y0, x1, y1, h }。
 */
export function settlement(b, ctx, region, slot, { gh = 1.7, fh = 1.25, lines = [] } = {}) {
  const parts = byCount(region.parts || []).slice(0, 3);
  const plan = parts.map((p) => ({ p, kind: buildingKind(p) }));
  const gap = 0.3, width = (list) => list.reduce((s, q) => s + SIZE[q.kind][0], 0) + gap * Math.max(0, list.length - 1);
  const room = slot.x1 - slot.x0;
  let list = plan, k = Math.min(1, room / width(list));
  while (list.length > 1 && k < 0.7) { list = list.slice(0, -1); k = Math.min(1, room / width(list)); }
  for (const q of plan.slice(list.length)) lines.push(`${label(region)} · ${label(q.p)}：楼排不下，先不画`);
  const out = [];
  let x = slot.x0;
  for (const { p, kind } of list) {
    const [w, d] = SIZE[kind];
    const start = b.M.length;
    let hgt = 0;
    b.at(x, slot.y0, slot.z - T * k, { scale: k }, () => {
      hgt = (kind === 'office' ? office : kind === 'shop' ? shop : studio)(b, ctx, p, 0, 0, w, d, kind === 'shop' ? (floorsFor(p.count) > 2 ? { fh: 1.45 } : {}) : { gh, fh });
    });
    b.tag(start, p, kind, { angle: -23 });
    out.push({ part: p, x0: x, y0: slot.y0, x1: x + w * k, y1: slot.y0 + d * k, h: hgt * k, kind });
    lines.push(`${label(region)} · ${label(p)}：${p.count} 件 → ${floorsFor(p.count)} 层的${WORD[kind]}（${(hgt * k).toFixed(1)} 米）`);
    x += (w + gap) * k;
  }
  // 楼前一条铺地
  if (out.length) b.object(() => {
    b.box(slot.x0 - 0.15, slot.y0 - 1.25, slot.z - 0.48, x - gap * k + 0.15, slot.y0, slot.z - 0.02, 'stone_wall');
    b.box(slot.x0 - 0.2, slot.y0 - 1.3, slot.z - 0.02, x - gap * k + 0.2, slot.y0, slot.z + 0.04, 'paving_plaza');
  });
  return out;
}

/**
 * 一间剖开的小屋：前面敞开，推拉门推到两边，屋里亮灯，上面一个两坡顶。slot = { x, y, z, w, d }（中心、地面高度、宽、深）。
 * 屋里的东西来自 region 的物件（place/home.js 的 homeRoom）。stilts：架在水上，柱子落到 stilts 这个高度。
 * 返回 { box, placed, left }。
 */
export function cottage(b, ctx, region, slot, { roof = 'roof_red', wall = 'cream', stilts = null, porch = true, chimney = true } = {}) {
  const w = slot.w ?? 7.4, d = slot.d ?? 4.8, rand = ctx.rand(`cottage:${region.key}`);
  const x0 = slot.x - w / 2, x1 = slot.x + w / 2, y0 = slot.y - d / 2, y1 = slot.y + d / 2;
  const zc = T + 2.45, start = b.M.length;
  let res = { placed: new Set(), left: [] };
  b.at(0, 0, slot.z - T, () => {
    if (stilts !== null) {
      // 高脚：柱子落到水底，门口一圈平台和一段梯子
      const zb = stilts - (slot.z - T);
      for (const [px, py] of [[x0 + 0.2, y0 - 1.1], [x1 - 0.2, y0 - 1.1], [x0 + 0.2, y1 - 0.2], [x1 - 0.2, y1 - 0.2], [(x0 + x1) / 2, y0 - 1.1], [x1 - 0.2, (y0 + y1) / 2]]) b.object(() => b.cyl(px, py, zb, 0.11, T - zb, 'wood_dark', { sides: 8 }));
    }
    res = homeRoom(b, ctx, region, { x0, x1, y0, y1, zf: T + 0.12, zc }, rand, { report: false, roof: true });
    b.object(() => {
      // 推拉门、外墙上的一扇窗、屋顶、烟囱
      b.cover(region, () => {
        for (const [a, c] of [[x0 + 0.12, x0 + 1.2], [x1 - 1.2, x1 - 0.12]]) {
          b.at((a + c) / 2, y0 + 0.05, T + 0.12, () => b.facade(c - a, 0.1, zc - T - 0.24, 'frame_dark',
            { bays: 1, back: false, trim: 'wood_dark', glass: 'glass_warm' }));
        }
      });
      for (const side of [-1, 1]) b.at(side > 0 ? x1 : x0, y0 + 2.3, T + 0.9, side * 90, () => L.window(b, 0, 0, 1.3, 1, side > 0, { frame: wall }));
      b.at(slot.x, y1, T + 0.84, 180, () => {
        for (const s of [-1, 1]) L.window(b, s * w * 0.23, 0, 1.14, 1.02, s < 0, { frame: wall, sill: 'wood_dark' });
      });
    });
    b.cover(region, () => b.object(() => {
      b.box(x0 - 0.06, y0 - 0.06, zc - 0.05, x1 + 0.06, y1 + 0.06, zc + 0.12, wall);
      const drop = 0.6 * 1.45 / (d + 0.3);
      b.at(slot.x, slot.y, zc + 0.12 - drop, () => b.gableRoof(w + 0.9, d + 0.9, 1.45 + drop, roof, { ridge: 'x', end: wall }));
      if (chimney) { b.box(x0 + 1.2, y1 - 1.5, zc + 0.6, x0 + 1.75, y1 - 0.95, zc + 2.1, 'brick'); b.box(x0 + 1.12, y1 - 1.58, zc + 2.1, x0 + 1.83, y1 - 0.87, zc + 2.2, 'stone_trim'); }
    }));
    if (porch) b.object(() => {
      b.box(x0 - 0.1, y0 - 1.25, T + 0.02, x1 + 0.1, y0 + 0.02, T + 0.12, 'deck');
      railing(b, x0, y0 - 1.15, x0 + 2.2, y0 - 1.15, T + 0.12, { h: 0.55, every: 0.75 });
      b.at(x0 + 0.54, y0 - 0.53, T + 0.12, () => L.potted(b, 'flower', 1.1, rand));
    });
    b.light(slot.x, slot.y + 0.5, T + 1.9, '#FFC890', 1.4, 5.5);
  });
  b.tag(start, region, 'cottage', { angle: -24 });
  if (chimney) b.actor('smoke', { cover: region.key, at: [x0 + 1.47, y1 - 1.22, slot.z - T + zc + 2.4], count: 12 });
  return { box: { x0, y0: y0 - (porch ? 1.3 : 0), x1, y1 }, ...res };
}

/**
 * 户外物件挑空位：先找大小正合适的，再找大一档的。spots = [{ x, y, z?, size, rot? }]（size 是 small、big、tall、water）。
 * list = [{ kind, part }]。认不出来的、放不下的报出来。
 */
export function placeOutdoor(b, ctx, list, spots, zAt, lines, where, { OUTDOOR, FIT }) {
  const paired = parkBike(b, list, spots, zAt);
  if (paired) lines.push(`${where} · 冲浪板放在自行车的侧挂架上`);
  for (const it of list) {
    if (paired?.includes(it)) continue;
    const o = OUTDOOR[it.kind];
    if (!o) { lines.push(`${where} · ${it.partLabel || it.part}：不认识 ${it.kind}，先不摆`); continue; }
    if (it.kind === 'tripod' && list.some((x) => x.kind === 'camera')) { lines.push(`${where} · ${it.partLabel || it.part}：tripod 就是 camera 脚下那个三脚架，不另摆`); continue; }
    let s = null;
    for (const size of FIT[o.size]) { s = spots.find((sp) => !sp.used && sp.size === size); if (s) break; }
    if (!s) { lines.push(`${where} · ${it.partLabel || it.part}：${it.kind} 没有空位了，先不摆`); continue; }
    s.used = it.kind;
    const z = s.z ?? zAt(s.x, s.y) - 0.03, start = b.M.length;
    b.object(() => b.at(s.x, s.y, z, { rot: s.rot || 0 }, () => o.build(b, ctx.rand(`out:${it.kind}:${it.part}`), it)));
    b.tag(start, it, it.kind, { angle: (it.kind === 'cat' || it.kind === 'dog' ? 23 : -25) + (s.rot || 0) });
    lines.push(`${where} · ${it.partLabel || it.part}：${it.kind}`);
  }
}

// 只在同一件大事明确给车和板都标了侧挂架时合摆。要有两个相邻、地面够平的空位。
function parkBike(b, list, spots, zAt) {
  const bike = list.find(it => it.kind === 'bike' && it.rack && it.region);
  if (!bike) return;
  const board = list.find(it => it.kind === 'surfboard' && it.rack && it.region === bike.region);
  if (!board) return;
  const free = spots.filter(s => !s.used && s.size === 'small' && s.z == null).sort((a, c) => a.x - c.x);
  for (let i = 0; i < free.length; i++) for (let j = i + 1; j < free.length; j++) {
    const a = free[i], d = free[j], dx = d.x - a.x, dy = d.y - a.y, len = Math.hypot(dx, dy);
    if (len < 0.85 || len > 2.7) continue;
    const x = (a.x + d.x) / 2, y = (a.y + d.y) / 2, rot = Math.atan2(dy, dx) * 180 / Math.PI;
    const h = s => zAt(x + s * dx / len, y + s * dy / len);
    const za = h(-0.54), zd = h(0.54);
    if (Math.abs(za - zd) > 0.095) continue;
    a.used = 'bike'; d.used = 'surfboard';
    a.clearance = d.clearance = 3.4;
    b.object(() => b.at(x, y, (za + zd) / 2 - 0.016, { rot }, () => {
      b.feature(bike, 'bike', () => L.bike(b, true), { angle: rot + 149, elevation: 41, companion: board.key });
      b.feature(board, 'surfboard', () => L.rackedBoard(b), { angle: rot - 51, elevation: 24, companion: bike.key });
    }));
    return [bike, board];
  }
}

/** 一件大事里所有的物件（不含地标），记着来自哪一处。 */
export function itemsOf(region) {
  const out = [];
  for (const p of region?.parts || []) for (const it of p.items || []) if (it.kind !== 'landmark') out.push({ ...it, region: region.key, part: p.key, partLabel: label(p) });
  return out;
}
/** 一件大事里所有的地标，按处的件数从多到少。 */
export function marksOf(region) {
  return byCount(region?.parts || []).flatMap((p) => (p.items || []).filter((it) => it.kind === 'landmark').map((it) => ({ name: it.name, part: label(p), item: it })));
}

/**
 * 地标进格子：高的往后站。slots 按从后到前排好（第一格最靠后、最高）；地标按物件的 meta.height 从高到低排，依次进格子。
 * 放不下的报出来。返回 [{ m, slot }]。
 */
export function assignMarks(ctx, marks, slots, lines) {
  const h = (m) => ctx.itemMeta(m.name)?.height ?? 3;
  const sorted = [...marks].sort((a, c) => h(c) - h(a) || (a.name < c.name ? -1 : 1));
  const out = sorted.slice(0, slots.length).map((m, i) => ({ m, slot: slots[i] }));
  for (const m of sorted.slice(slots.length)) lines.push(`地标 ${m.name}（${m.part}）：放不下了，先不放`);
  return out;
}
