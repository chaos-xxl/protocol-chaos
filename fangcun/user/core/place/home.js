// 家：嵌在高台正面里的一间剖面房间。屋里固定有沙发、地毯、茶几、厨房一角；其余的东西来自住的那件大事的物件，
// 每种物件在屋里有自己的位置（墙、台面、茶几、地毯、门口……），没有位置的交回去，放到门口的平台或园子里。
import * as L from '../library.js';
import { TILE } from '../rules.js';

const T = TILE;
/** 屋里放得下的物件。其余的（帐篷、风车……）交给户外。 */
export const ROOM_KINDS = new Set(['window_wall', 'curtains', 'tall_cabinets', 'network_cabinet', 'ceiling_light', 'espresso_machine', 'camera', 'dog', 'cat', 'laptop', 'guitar', 'crib', 'toys', 'stroller', 'tripod', 'bookshelf', 'drawing_desk', 'treadmill', 'medals']);

/** 返回 { placed, left }：放进屋里的 kind，和屋里的物件里没有位置的（交给门口的平台）。 */
export function homeRoom(b, ctx, region, R, rand, { report = true, roof = false } = {}) {
  const all = region.parts.flatMap((p) => (p.items || []).map((it) => ({ ...it, part: p.key })));
  const items = new Set(all.map((it) => it.kind));
  const placed = new Set();
  const put = (kind, fn) => {
    const it = all.find(item => item.kind === kind);
    if (!it) return;
    placed.add(kind);
    const side = kind === 'curtains' || kind === 'window_wall';
    b.feature(it, kind, () => fn(it), { inside: region.key, roof, angle: side ? 18 : kind === 'ceiling_light' ? -18 : -36,
      elevation: kind === 'laptop' ? 48 : side ? 32 : kind === 'ceiling_light' ? 10 : undefined });
  };
  const { x0, x1, y0, y1, zf, zc } = R;
  b.object(() => {
    b.box(x0, y0, T, x1, y1, zf, 'floor_wood');
    b.box(x0, y1 - 0.12, zf, x1, y1, zc, 'wall');
    b.box(x0, y0, zf, x0 + 0.12, y1, zc, 'wall_side');
    b.box(x1 - 0.12, y0 + 0.9, zf, x1, y1, zc, 'wall_side');
    b.box(x0 + 0.12, y1 - 0.16, zf, x1, y1 - 0.12, zf + 0.1, 'white');
    const beam = () => b.box(x0 - 0.05, y0 - 0.08, zc - 0.12, x1 + 0.05, y0 + 0.02, zc, 'wood_dark');
    if (roof) b.cover(region, beam); else beam();
  });
  // 左墙：一整面窗（系统窗），两边窗帘；后墙：到顶的柜子；右墙：网络机柜
  put('window_wall', () => b.object(() => {
    b.box(x0 + 0.1, y0 + 1.0, zf + 0.45, x0 + 0.14, y1 - 1.0, zc - 0.35, 'glass_warm');
    for (let k = 0; k <= 4; k++) { const yy = y0 + 1.0 + (k * (y1 - y0 - 2.0)) / 4; b.box(x0 + 0.1, yy - 0.04, zf + 0.45, x0 + 0.18, yy + 0.04, zc - 0.35, 'frame_dark'); }
  }));
  put('curtains', () => b.object(() => {
    const my = (y0 + y1) / 2;
    if (!items.has('window_wall')) {
      b.box(x0 + 0.117, my - 0.97, zf + 0.45, x0 + 0.15, my + 0.97, zc - 0.38, 'wood_light');
      for (const y of [my - 0.9, my + 0.023])
        b.box(x0 + 0.15, y, zf + 0.524, x0 + 0.164, y + 0.877, zc - 0.45, 'glass');
    }
    const half = items.has('window_wall') ? (y1 - y0) / 2 - 0.78 : 0.91;
    b.cylY(my - half - 0.44, my + half + 0.44, x0 + 0.263, zc - 0.34, 0.027, 'wood_dark');
    for (const s of [-1, 1]) b.at(x0 + 0.263, my + s * half, zf, { rot: 90 }, () => L.curtain(b, 0.69, zc - zf - 0.34));
  }));
  put('tall_cabinets', () => b.object(() => b.at((x0 + x1) / 2 - 1.2, y1 - 0.12, zf, { rot: -90 }, () => L.tallCabinets(b, 3.6, zc - zf - 0.1, rand))));
  put('network_cabinet', () => b.object(() => b.at(x1 - 0.6, y1 - 0.6, zf, { rot: -90 }, () => L.networkCabinet(b))));
  put('ceiling_light', () => {
    // 屋顶收起后也能看清吸顶灯和固定它的木梁。
    b.object(() => {
      const x = (x0 + x1) / 2 + 0.26, y = y1 - 1.23;
      b.box(x - 0.064, y + 0.26, zc - 0.084, x + 0.064, y1 - 0.043, zc - 0.018, 'wood_light');
      b.cyl(x, y, zc - 0.092, 0.348, 0.084, 'ceramic', { r2: 0.283, sides: 18 });
      b.cyl(x, y, zc - 0.119, 0.355, 0.035, 'gold', { sides: 18 });
      b.cyl(x, y, zc - 0.22, 0.299, 0.103, 'lamp', { r2: 0.339, sides: 18 });
      b.cyl(x, y, zc - 0.256, 0.23, 0.038, 'lamp', { r2: 0.298, sides: 18 });
    });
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
  put('dog', it => b.object(() => b.at(sx + 1.5, sy - 1.5, zf + 0.04, { rot: -53, scale: 1.32 }, () => L.dog(b, it.coat))));
  b.object(() => b.at(sx - 1.9, sy + 0.6, zf, { rot: -20 }, () => L.arcLamp(b)));
  b.object(() => b.at(x1 - 0.6, y0 + 0.5, zf, () => L.potted(b, 'monstera', 1.5, rand)));
  b.object(() => b.at(x0 + 0.5, y1 - 0.5, zf, () => L.potted(b, 'snake', 1.4, rand, 'pot_white')));
  // 换人时补的物件：只放在镜头看得见的地方。屋顶就是高台，从右前方 30° 看进去，地上只看得见门口往里两米左右，
  // 偏右的东西又会被推到右边的那扇玻璃门挡住，所以空位都在门口往里一两米、偏左和中间
  const spots = [
    { x: x0 + 4.3, y: y0 + 1.1, size: 'big', taken: items.has('dog') },   // 狗趴的地方；没有狗时给婴儿床这类大件
    { x: x0 + 2.2, y: y0 + 1.15, size: 'big' },
    { x: x0 + 0.96, y: y0 + 0.86, size: 'small' },
    { x: x1 - 2.5, y: y0 + 0.7, size: 'small' },
    { x: x0 + 3.3, y: y0 + 0.6, size: 'small' },
  ];
  const take = (size) => {
    const s = spots.find((sp) => !sp.taken && sp.size === size) || spots.find((sp) => !sp.taken);
    if (s) s.taken = true;
    return s;
  };
  // 猫靠近地毯前沿，避开茶几和两侧的门。给不同身份的猫各留一个位置。
  for (const it of all.filter(item => item.kind === 'cat')) {
    const s = spots[4].taken ? take('small') : spots[4];
    if (!s) continue;
    s.taken = true;
    placed.add('cat');
    b.feature(it, 'cat', () => b.object(() => b.at(s.x, s.y, zf + 0.033,
      { rot: -49, scale: 1.46 }, () => L.cat(b, it.coat))), { inside: region.key, roof, angle: -30, elevation: 27 });
  }
  const NEW = [
    ['crib', 'big', (b) => b.at(0, 0, 0, { scale: 1.2 }, () => L.crib(b))],
    ['stroller', 'small', (b) => b.at(0, 0, 0, { rot: -30, scale: 1.25 }, () => L.stroller(b))],
    ['toys', 'small', (b) => b.at(0, 0, 0.04, { scale: 1.5 }, () => L.toys(b))],
    ['guitar', 'small', (b) => b.at(0, 0, 0, { rot: -20, scale: 1.3 }, () => { b.box(-0.2, -0.2, 0, 0.2, 0.2, 0.06, 'wood_dark'); L.guitar(b); })],
    ['tripod', 'small', (b) => b.at(0, 0, 0, { rot: -40, scale: 1.2 }, () => L.tripod(b))],
    ['drawing_desk', 'big', (b) => b.at(0, 0, 0, { rot: 0, scale: 1.25 }, () => L.drawingDesk(b))],
    ['treadmill', 'big', (b) => b.at(0, 0, 0, { rot: 0, scale: 1.2 }, () => L.treadmill(b))],
    ['bookshelf', 'small', (b) => b.at(0, 0.2, 0, { scale: 1.15 }, () => L.bookshelf(b, 0.9, ctx.rand('shelf')))],
    ['medals', 'small', (b) => b.at(0, 0, 0, { scale: 1.1 }, () => L.medals(b))],
  ];
  for (const [kind, size, draw] of NEW) put(kind, () => {
    const s = take(size);
    if (!s) { placed.delete(kind); return; }
    b.object(() => b.at(s.x, s.y, zf, () => draw(b)));
  });
  // 笔记本放在茶几上靠前的一角
  put('laptop', () => b.object(() => b.at(sx + 0.7, sy - 0.56, zf + 0.51, { rot: 15, scale: 1.4 }, () => L.laptop(b))));
  const left = all.filter((it) => ROOM_KINDS.has(it.kind) && !placed.has(it.kind));
  if (report) ctx.report(`家：剖面房间嵌在高台里，摆了 ${[...placed].join('、') || '（大事里没有屋里的物件）'}`);
  return { placed, left };
}
