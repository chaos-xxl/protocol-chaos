// 初来时的风景。房屋、岸线和大树只看地形种子，小物件陆续换上去。
// 生成静态场景只画当前选择。离线互动版可预备两个区间，切换时不重建网格。
import * as L from '../library.js';
import { flowers, campfire, hydrangea } from '../place/parts.js';
import { slotKey } from '../first.js';

// 山顶是路标。圆灯室、栏杆和遮雨檐都沿用方寸的积木。
function lightHouse(b) {
  const start = b.M.length;
  const ring = (z, r, h, m, r2 = r, n = 20) => b.cyl(0, 0, z, r, h, m, { sides: n, r2 });
  ring(.01, 1.12, .26, 'stone_wall', 1.03);
  ring(.25, .97, 1.43, 'cream', .82);
  ring(1.68, .82, .86, 'toy_red', .73);
  ring(2.54, .73, 1.21, 'cream', .605);
  ring(3.75, .605, .38, 'toy_red', .585);
  ring(4.11, .64, .21, 'column_red', .93);
  ring(4.32, 1.00, .12, 'wood_dark');
  for (let i = 0; i < 12; i++) b.at(0, 0, 4.42, { rot: 30 * i }, () => {
    b.cyl(0, -.92, 0, .026, .43, 'column_red', { sides: 6 });
    b.at(0, 0, 0, { rot: 15 }, () => b.cylX(-.245, .245, -.89, .41, .03, 'column_red', { sides: 6 }));
  });
  ring(4.43, .48, 1.06, 'lamp', .48, 12);
  for (let i = 0; i < 8; i++) b.at(0, 0, 4.42, { rot: 45 * i }, () => b.cyl(0, -.48, 0, .042, 1.06, 'wood_dark', { sides: 6 }));
  ring(5.45, .66, .12, 'column_red'); ring(5.55, .71, .50, 'toy_red', .17, 16);
  ring(5.98, .05, .64, 'metal_dark'); b.sphere(0, 0, 6.51, .11, 'gold', { segs: 8, rings: 4 });
  b.box(-.25, -.96, .26, .25, -.80, 1.38, 'wood_dark');
  b.box(-.20, -.974, .26, .20, -.89, 1.28, 'glass');
  for (let i = 0; i < 4; i++)b.at(0, 0, 3.14, { rot: i * 90 }, () => {
    b.cylY(-.72, -.64, 0, 0, .19, 'column_red'); b.cylY(-.736, -.721, 0, 0, .135, 'glass');
  });
  b.actor('beacon', { at: [0, 0, 4.98], start, end: b.M.length });
}
function postBox(b) {
  b.cyl(0, 0, -.68, .075, 1.6, 'wood_dark', { sides: 8 });
  b.box(-.36, -.21, .84, .36, .21, 1.32, 'toy_red');
  b.box(-.405, -.275, 1.28, .405, .265, 1.37, 'column_red');
  b.box(-.24, -.235, 1.13, .24, -.21, 1.19, 'wood_dark');
  b.box(-.17, -.25, .9, .17, -.214, 1.07, 'cream');
  b.box(.32, -.02, 1.36, .353, .03, 1.68, 'metal_dark'); b.box(.32, -.02, 1.54, .54, .03, 1.68, 'gold');
}

function seats(b, first, spots, cl) {
  return (kind, x, y, z, rot, empty, item, view = {}, scale = 1) => {
    const at = draw => b.object(() => b.at(x, y, z, { rot, scale }, draw));
    const key = slotKey(kind), used = first.spots.some(s => s.key === key);
    const start = b.M.length;
    if (!used || first.editable) at(empty);
    const mid = b.M.length;
    if (used || first.editable) b.feature({ key }, kind, () => at(item), { angle: rot - 17, elevation: 31, ...view });
    first.slots.push({ kind, key, start, mid, end: b.M.length });
    // 即使还没有物件也留出这块空地。后面的树和鹿共用这张占地表。
    spots.push({ x, y, used: kind });
    cl?.add(x, y, 1.4, 1.26);
  };
}

// 立在木架上的小吉他。让琴身下沿实际落在托架上。
function music(b) {
  b.box(-.25, -.07, 0, .25, .16, .10, 'wood_dark');
  b.box(-.04, .065, .08, .04, .13, .78, 'wood_dark');
  L.guitar(b);
}

function bookHouse(b, ctx) {
  L.bookshelf(b, 1.04, ctx.rand('reading'));
  b.box(-.50, .15, .06, .50, .20, 1.64, 'wood_dark');
  b.box(-.61, -.32, 1.69, .61, .32, 1.78, 'roof_red');
}

export function bayGarden(b, ctx, first, { deckZ, ledge, bar, townSlot, homeSlot, spots, zAt, T, SEA }) {
  const garden = ctx.rand('beach:garden');
  b.object(() => {
    for (const [x, y, s] of [[-8.8, -.12, .96], [-8, -.35, 1.45], [-6.65, -1.32, 1.37], [-5.5, -.95, 1.2], [-2.25, -.45, 1.35], [-1.8, -.84, .9]])
      b.at(x, y, zAt(x, y) + .02, { scale: s }, () => flowers(b, garden, { n: 7, r: .34 }));
    for (const [x, y, rot] of [[-6.52, .18, 0], [-6.3, -.32, 14], [-5.96, -.78, 29], [-5.5, -1.23, 36], [-4.96, -1.57, 51]]) {
      b.at(x, y, zAt(x, y), { rot }, () => b.sphere(0, 0, .01, .31, 'stone_trim', { sx: 1.29, sy: .72, sz: .2, segs: 8, rings: 4 }));
    }
    b.at(homeSlot.x - .38, homeSlot.y - 1.52, T+homeSlot.h + .15, () => L.potted(b, 'monstera', 1.54, garden));
  });
  const flora = (k, s = 1.5) => L.potted(b, 'flower', s, ctx.rand('res:'+k));
  const seat = seats(b, first, spots);
  b.object(() => b.at(ledge.x - .32, ledge.y + .24, T+ledge.h + .04, { rot: 17 }, () => lightHouse(b)));
  b.object(() => b.at(7.25, -4.38, T+SEA-.14, { rot: 2 }, () => L.boat(b, { big: true })));
  seat('camera', 11.15, -2.22, deckZ, -10, () => flora(0, 1.34), () => L.tripod(b), { angle: -35 }, 1.15);
  const x = townSlot.x - .86, y = townSlot.y - 3.02, bz = T+townSlot.h + .03;
  b.object(() => {
    b.box(x - 1.29, y - .49, bz - .116, x + 1.29, y + .42, bz, 'deck');
    for (const sx of [x - 1.15, x + 1.15]) for (const sy of [y - .38, y + .35]) {
      const anchor = Math.min(zAt(sx, sy) - .13, bz - .4);
      b.cyl(sx, sy, anchor, .075, bz - anchor, 'wood_dark', { sides: 8 });
    }
  });
  seat('bike', x, y, bz, 4, () => L.bench(b), () => L.bike(b), { angle: -20, elevation: 21 }, 1.06);
  const sx = -4.06, sy = -2.72;
  seat('surfboard', sx, sy, zAt(sx, sy) - .045, 29, () => flora(2, 1.24), () => L.surfboard(b), { angle: 22 }, 1.14);
  seat('dog', homeSlot.x + .86, homeSlot.y - 2.36, T+homeSlot.h + .125, 15,
    () => flora(3, .88), () => L.dog(b, 'tan'), { angle: 31, elevation: 25 }, 1.35);
  const tx = bar.cx + .19, ty = bar.cy - .13;
  seat('tent', tx, ty, zAt(tx, ty) - .048, 23, () => L.bush(b, .5, 5, ctx.rand('islet:shrubs')), () => L.tent(b), { angle: -7 }, 1.02);
  const bx = -8.05, by = -.10;
  seat('post', bx, by, zAt(bx, by), 19, () => flora(5, .96), () => postBox(b), { angle: -11, elevation: 18, focus: [bx, by, zAt(bx, by) + .88] }, 1.04);
  const catX = -5.64, catY = -1.86;
  seat('cat', catX, catY, zAt(catX, catY), 26, () => flora(6, .82), () => L.cat(b), { angle: 12, elevation: 22 }, 1.26);
  const bookX = townSlot.x + 2.54, bookY = townSlot.y - 2.17;
  seat('bookshelf', bookX, bookY, zAt(bookX, bookY) - .035, 7,
    () => flora(7, 1.04), () => bookHouse(b, ctx), { angle: -14, elevation: 22 }, .94);
  seat('guitar', 12.35, -1.63, deckZ, 22, () => flora(8, .85), () => music(b), { angle: 8, elevation: 25 }, 1.34);
}

export function valleyGarden(b, ctx, first, { T, zAt, camp, home, mill, field, cl, spots }) {
  const rand = ctx.rand('meadow:fern');
  const bloom = (id, s = 1.3) => L.potted(b, 'flower', s, ctx.rand('pot:'+id));
  b.object(() => {
    const start = b.M.length;
    b.at(mill.x, mill.y, T+mill.h - .03, { rot: 26, scale: 1.29 }, () => L.windmill(b, 3.72, true));
    b.actor('mill', { start, end: b.M.length });
    b.at(7.81, .31, T+camp.h, { rot: -18, scale: .95 }, () => L.bench(b));
    b.at(6.8, -1.05, T+camp.h, () => campfire(b));
    for (const [x, y] of [[-9.2, -2.51], [-9.58, -2.82], [-8.86, -2.87], [4.8, 1.57], [8.41, 1.29], [8.77, 1.1], [7.03, -2.2]]) {
      b.at(x, y, zAt(x, y), { scale: 1.4 }, () => hydrangea(b, rand));
    }
    for (const [x, y] of [[-8.51, -4.04], [-4.07, -3.9], [6.37, 1.66], [6.93, 1.65], [4.04, -1.79], [3.69, -1.46], [7.8, -1.65]]) {
      b.at(x, y, zAt(x, y), { scale: 1.1 }, () => flowers(b, rand, { n: 6, r: .29 }));
    }
  });
  b.actor('smoke', { at: [6.8, -1.05, T+camp.h + .43], count: 9 });
  const seat = seats(b, first, spots, cl);
 // 镜头面向花田，林坡、木屋、两岸小径不跟着条目数量重新排布。
  const cx = field.x + .1, cy = field.y - .84;
  seat('camera', cx, cy, zAt(cx, cy), 12, () => bloom('photo'), () => L.tripod(b), { angle: -18, elevation: 28 }, 1.14);
  const x = -4.13, y = -2.64, bz = T+home.h + .045;
  b.object(() => {
   b.box(x - 1.06, y - .43, bz - .17, x + 1.14, y + .48, bz, 'deck');
   for (const a of [x - .98, x + 1.03]) for (const d of [y - .34, y + .36]) {
     const h = Math.min(zAt(a, d) - .14, bz - .28); b.cyl(a, d, h, .07, bz - h, 'wood_dark', { sides: 8 });
   }
  });
  seat('bike', x, y, bz, -4, () => L.bench(b), () => L.bike(b), { angle: -25, elevation: 28 }, 1.02);
  const mx = 3.38, my = -2.06;
  seat('mushrooms', mx, my, zAt(mx, my) - .018, 0, () => flowers(b, rand, { n: 3, r: .16 }), () => L.mushrooms(b, ctx.rand('cap')),
    { angle: 12, elevation: 30 }, 2.05);
  seat('dog', -7.31, -1.58, T+home.h + .125, 19, () => bloom('home', .8), () => L.dog(b, 'tan'), { angle: 25, elevation: 26 }, 1.22);
  const tx = 4.9, ty = .36;
  seat('tent', tx, ty, T+camp.h, 24, () => L.picnic(b, ctx.rand('picnic')), () => L.tent(b), { angle: 14, elevation: 23 }, 1.05);
  const bx = -7.81, by = -3.53;
  seat('post', bx, by, zAt(bx, by), 16, () => bloom('letter'), () => postBox(b), { angle: 2, elevation: 24, focus: [bx, by, zAt(bx, by) + .95] });
  const catX = -6.03, catY = -3.76;
  seat('cat', catX, catY, zAt(catX, catY), 23, () => bloom('basket', .87), () => L.cat(b),
     { angle: 9, elevation: 24 }, 1.3);
  const bookX = -8.39, bookY = -2.16;
  seat('bookshelf', bookX, bookY, zAt(bookX, bookY) - .08, 11, () => bloom('reading', 1.14),
    () => bookHouse(b, ctx), { angle: -12, elevation: 24 }, .9);
  seat('guitar', 8.10, -1.13, T + camp.h, 4, () => bloom('strings', 1.11), () => music(b),
     { angle: -10, elevation: 24 }, 1.35);
}
