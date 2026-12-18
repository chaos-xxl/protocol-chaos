// 三种调性的底子：街角、剖面房间、雪山。摆放由这里定（每一处占哪块地、几层、物件放哪一格），
// 格子里的东西来自内置物件库，库里没有的（地标）交给用户的模型现写。
// 构图照搬早先的 Blender 宣传版，像素画看不出来的小零件省掉了。
import * as L from './library.js';
import { MATERIALS } from './materials.js';
import { noise2 } from './rng.js';
import { floorsFor, GAP, TILE } from './rules.js';

const g = GAP / 2;
const byCount = (parts) => [...parts].sort((a, b) => b.count - a.count);
const hasItem = (part, kind) => !!part?.items?.some((it) => it.kind === kind);

// ---------------------------------------------------------------- 街角

/** 横向一排带框的窗。face 'front' 在 y = at 的朝 -y 立面上沿 x 排；'side' 在 x = at 的朝 +x 立面上沿 y 排；
 *  'back' 朝 +y、'left' 朝 -x（世界能转以后，背面和左面也要有窗）。 */
function ribbon(b, rand, face, at, a0, a1, z, h, litP) {
  const n = Math.max(1, Math.round((a1 - a0) / 0.95)), center = (a0 + a1) / 2;
  const alongX = face === 'front' || face === 'back';
  const rot = { front: 0, side: 90, back: 180, left: -90 }[face];
  // 先按原来的世界坐标顺序选亮窗，转到背面时再反向取。
  const panes = Array.from({ length: n }, () => rand() < litP ? 'glass_warm' : 'glass');
  b.at(alongX ? center : at, alongX ? at : center, z - 0.08, rot, () => {
    b.at(0, -0.03, 0, () => b.facade(a1 - a0 + 0.1, 0.08, h + 0.14, 'office_band', {
      bays: n, panes: 1, back: false, glass: i => panes[rot === 180 || rot === -90 ? n - 1 - i : i],
    }));
  });
}

export function office(b, ctx, part, x0, y0, w, d, opts = {}) {
  const rand = ctx.rand('office');
  const floors = floorsFor(part.count), gh = opts.gh ?? 2.3, fh = opts.fh ?? 2.05, hgt = gh + (floors - 1) * fh, z0 = TILE;
  const x1 = x0 + w, y1 = y0 + d, cx = x0 + w / 2, cy = y0 + d / 2, ins = 0.45;
  const doorX = x0 + 2.4;
  b.object(() => {
    // 首层：退进去的大堂，正面一排亮着的玻璃
    b.box(x0 + ins, y0 + ins, z0, x1 - ins, y1 - ins, z0 + gh, 'office_core');
    const lx0 = x0 + ins + 0.2, lx1 = x1 - ins - 0.2, n = Math.max(2, Math.round((lx1 - lx0) / 0.95));
    for (let i = 0; i < n; i++) {
      const a = lx0 + (i * (lx1 - lx0)) / n, c = lx0 + ((i + 1) * (lx1 - lx0)) / n;
      b.box(a + 0.04, y0 + ins - 0.04, z0 + 0.1, c - 0.04, y0 + ins + 0.01, z0 + gh - 0.3, i % 4 === 1 ? 'glass' : 'glass_warm');
      if (i) b.box(a - 0.04, y0 + ins - 0.06, z0, a + 0.04, y0 + ins, z0 + gh - 0.25, 'frame_dark');
    }
    b.at(doorX, y0 + ins - 0.04, z0, () => L.entryDoor(b, 1.3, Math.min(1.95, gh - 0.08)));
    b.at(cx, y1 - ins, z0 + 0.34, 180, () => {
      b.at(0, -0.06, 0, () => b.facade(w - ins * 2 - 0.4, 0.12, gh - 0.6, 'office_band', { bays: n, panes: 1, back: false }));
    });
    for (const xx of [x0 + 0.9, x1 - 0.9]) b.cyl(xx, y0 + 0.24, z0, 0.17, gh, 'office_band', { sides: 12 });
    // 上面的楼，每层一圈楼板线
    b.box(x0, y0, z0 + gh, x1, y1, z0 + hgt, 'office');
    for (let f = 1; f < floors; f++) {
      const zf = z0 + gh + (f - 1) * fh - 0.08;
      b.box(x0 - 0.07, y0 - 0.07, zf, x1 + 0.07, y1 + 0.07, zf + 0.16, 'office_band');
    }
    const signW = 2.7;
    for (let f = 1; f < floors; f++) {
      const zf = z0 + gh + (f - 1) * fh + Math.min(0.5, fh * 0.3), wh = Math.max(0.45, fh - Math.min(0.85, fh * 0.55)), top = f === floors - 1;
      ribbon(b, rand, 'front', y0, x0 + 0.5, x1 - 0.5 - (top && ctx.logo ? signW + 0.3 : 0), zf, wh, 0.3);
      ribbon(b, rand, 'side', x1, y0 + 0.5, y1 - 0.5, zf, wh, 0.25);
    }
    // 背面和左面（转过来才看得见）：另一串随机数，正面和右面不受影响
    const rb = ctx.rand('office-back');
    for (let f = 1; f < floors; f++) {
      const zf = z0 + gh + (f - 1) * fh + Math.min(0.5, fh * 0.3), wh = Math.max(0.45, fh - Math.min(0.85, fh * 0.55));
      ribbon(b, rb, 'back', y1, x0 + 0.5, x1 - 0.5, zf, wh, 0.25);
      ribbon(b, rb, 'left', x0, y0 + 0.5, y1 - 0.5, zf, wh, 0.25);
    }
    // 招牌：顶层正面右侧，白色板上是公司标志
    if (ctx.logo && hasItem(part, 'logo_sign') && floors > 1) {
      const sh = fh + 0.45, sz = z0 + gh + (floors - 2) * fh + 0.25, sx = x1 - 0.7 - signW / 2;
      b.box(sx - signW / 2, y0 - 0.18, sz, sx + signW / 2, y0 - 0.02, sz + sh, 'white');
      const s = Math.min(signW, sh) * 0.8;
      b.decal(sx - s / 2, sx + s / 2, sz + (sh - s) / 2, sz + (sh + s) / 2, y0 - 0.185, ctx.logo, 'logo', 'white');
    }
    // 女儿墙、屋面、屋顶设备
    const zr = z0 + hgt;
    b.box(x0 - 0.03, y0 - 0.03, zr, x1 + 0.03, y0 + 0.2, zr + 0.5, 'office_cap');
    b.box(x0 - 0.03, y1 - 0.2, zr, x1 + 0.03, y1 + 0.03, zr + 0.5, 'office_cap');
    b.box(x0 - 0.03, y0 + 0.2, zr, x0 + 0.2, y1 - 0.2, zr + 0.5, 'office_cap');
    b.box(x1 - 0.2, y0 + 0.2, zr, x1 + 0.03, y1 - 0.2, zr + 0.5, 'office_cap');
    b.box(x0 + 0.2, y0 + 0.2, zr, x1 - 0.2, y1 - 0.2, zr + 0.05, 'membrane');
    const sx = cx + w * 0.22, sy = cy + d * 0.2;
    b.box(sx - 0.85, sy - 0.75, zr, sx + 0.85, sy + 0.75, zr + 1.2, 'office_cap');
    b.at(sx, sy, zr + 1.2, () => b.hipRoof(1.84, 1.64, 0.12, 'metal_light', { trim: 'office_band' }));
    for (const x of [x0, x1]) b.box(x - 0.045, y0 - 0.025, zr + 0.43, x + 0.045, y1 + 0.025, zr + 0.49, 'frame_white');
    b.box(sx - 0.35, sy - 0.78, zr + 0.05, sx + 0.35, sy - 0.75, zr + 1.0, 'frame_dark');
  });
  b.object(() => b.at(cx - w * 0.18, cy + d * 0.18, z0 + hgt + 0.05, () => { b.box(-0.55, -0.55, 0, 0.55, 0.55, 0.6, 'ac'); b.cyl(0, 0, 0.6, 0.4, 0.06, 'frame_dark', { sides: 12 }); }));
  for (const [vx, vy, h] of [[cx - w * 0.3, cy - d * 0.2, 0.4], [cx - w * 0.05, cy - d * 0.28, 0.55]]) b.object(() => b.cyl(vx, vy, z0 + hgt + 0.05, 0.12, h, 'metal_light', { sides: 8 }));
  b.object(() => b.at(cx + w * 0.32, cy - d * 0.25, z0 + hgt + 0.05, () => L.antenna(b, 1.8)));
  b.object(() => b.at(cx + w * 0.02, cy - d * 0.02, z0 + hgt + 0.05, () => L.solarPanel(b)));
  for (const s of [-1, 1]) b.object(() => b.at(doorX + s * 0.95, y0 + ins - 0.4, z0, () => L.potted(b, s > 0 ? 'snake' : 'bush', 1.4, rand)));
  return hgt;
}

export function studio(b, ctx, part, x0, y0, w, d, opts = {}) {
  const rand = ctx.rand('studio');
  const floors = floorsFor(part.count), gh = opts.gh ?? 2.25, fh = opts.fh ?? 1.9, hgt = gh + (floors - 1) * fh, z0 = TILE;
  const x1 = x0 + w, y1 = y0 + d, cx = x0 + w / 2, pier = 0.35;
  b.object(() => {
    // 首层：两边砖墩，中间是敞开的工作室
    b.box(x0, y0, z0, x0 + pier, y1, z0 + gh, 'brick');
    b.box(x1 - pier, y0, z0, x1, y1, z0 + gh, 'brick');
    b.box(x0 + pier, y0 + 2.4, z0, x1 - pier, y1, z0 + gh, 'brick');
    b.box(x0 + pier, y0, z0, x1 - pier, y0 + 2.4, z0 + 0.04, 'floor_wood');
    b.box(x0 + pier, y0 + 2.36, z0, x1 - pier, y0 + 2.4, z0 + gh - 0.1, 'wall');
    b.box(x0 - 0.04, y0 - 0.04, z0 + gh - 0.3, x1 + 0.04, y0 + 0.3, z0 + gh, 'stone_trim');
    for (let k = 0; k < 4; k++) {
      const x = x0 + pier + (k * (w - 2 * pier)) / 3;
      b.box(x - 0.03, y0, z0, x + 0.03, y0 + 0.08, z0 + gh - 0.3, 'frame_dark');
    }
    b.box(x0 + pier, y0, z0, x1 - pier, y0 + 0.08, z0 + 0.12, 'frame_dark');
  });
  b.object(() => b.at(cx - 0.35, y0 + 1.75, z0 + 0.04, () => {
    L.desk(b);
    if (hasItem(part, 'mini_pc')) b.feature(part.items.find(it => it.kind === 'mini_pc'), 'mini_pc', () => b.at(0.45, -0.05, 0.88, () => L.miniPc(b)), { inside: true, angle: -43 });
  }));
  b.object(() => b.at(x1 - pier - 0.5, y0 + 2.1, z0 + 0.04, () => L.bookshelf(b, 0.8, rand)));
  b.object(() => { b.cyl(cx - 0.35, y0 + 1.55, z0 + gh - 0.8, 0.2, 0.16, 'shop_green', { r2: 0.05, sides: 10 }); b.sphere(cx - 0.35, y0 + 1.55, z0 + gh - 0.8, 0.07, 'lamp', { segs: 8, rings: 5 }); });
  b.object(() => b.at(0, y0 - 0.02, 0, () => L.awning(b, x0 + 0.1, x1 - 0.1, z0 + gh - 0.32, 1.0, 0.45, 'teal_stripes')));
  b.object(() => {
    b.box(x0 + 0.2, y0 - 0.8, z0 + gh + 0.35, x0 + 0.27, y0 - 0.05, z0 + gh + 1.1, 'teal');
    b.cylX(x0 + 0.27, x0 + 0.29, y0 - 0.42, z0 + gh + 0.72, 0.2, 'white');
  });
  // 楼身
  b.object(() => {
    b.box(x0, y0, z0 + gh, x1, y1, z0 + hgt, 'brick');
    for (let f = 1; f < floors; f++) b.box(x0 - 0.05, y0 - 0.05, z0 + gh + (f - 1) * fh - 0.06, x1 + 0.05, y1 + 0.05, z0 + gh + (f - 1) * fh + 0.06, 'stone_trim');
    b.box(x0 - 0.12, y0 - 0.12, z0 + hgt - 0.05, x1 + 0.12, y1 + 0.12, z0 + hgt + 0.15, 'stone_trim');
  });
  const winH = Math.min(1.08, fh - 0.42), winZ = Math.min(0.45, (fh - winH) * 0.6);
  for (let f = 1; f < floors; f++) {
    const zf = z0 + gh + (f - 1) * fh + winZ;
    for (let c = 0; c < 3; c++) {
      const u = -w / 2 + ((c + 0.5) * w) / 3, lit = rand() < 0.45;
      const tiny = hasItem(part, 'tiny_cube') && f === 1 && c === 1;
      b.object(() => b.at(cx + u, y0, zf, () => {
        L.window(b, 0, 0, 0.82, winH, lit);
        if ((f + c) % 3 === 0 && !tiny) L.flowerBox(b, 0, -0.02, 0.8, rand);
      }));
      if (tiny) b.object(() => {   // 小方寸放在二楼中间那扇窗的窗台上，加一块小托板
        b.box(cx + u - 0.32, y0 - 0.46, zf - 0.08, cx + u + 0.32, y0, zf - 0.02, 'stone_trim');
        b.at(cx + u, y0 - 0.23, zf - 0.02, { scale: 0.8 }, () => L.tinyCube(b));
      });
    }
    for (let c = 0; c < 3; c++) {
      const u = -d / 2 + ((c + 0.5) * d) / 3;
      b.object(() => b.at(x1, y0 + d / 2 + u, zf, { rot: 90 }, () => L.window(b, 0, 0, 0.82, winH, rand() < 0.4)));
    }
  }
  b.object(() => b.at(x1, y0 + d / 2 - d / 6, z0 + gh + 0.1, { rot: 90 }, () => L.acUnit(b)));
  b.object(() => b.at(x1, y0 + 0.2, z0, { rot: 90 }, () => L.downpipe(b, hgt - 0.1)));
  // 背面和左面的窗（转过来才看得见），另一串随机数
  const rbk = ctx.rand('studio-back');
  for (let f = 1; f < floors; f++) {
    const zf = z0 + gh + (f - 1) * fh + winZ;
    for (let c = 0; c < 3; c++) {
      b.object(() => b.at(cx - w / 2 + ((c + 0.5) * w) / 3, y1, zf, { rot: 180 }, () => L.window(b, 0, 0, 0.82, winH, rbk() < 0.4)));
      b.object(() => b.at(x0, y0 + ((c + 0.5) * d) / 3, zf, { rot: -90 }, () => L.window(b, 0, 0, 0.82, winH, rbk() < 0.4)));
    }
  }
  // 背街面的工作室后门和高窗。
  b.at(cx, y1, z0, 180, () => {
    L.entryDoor(b, 1.04, Math.min(gh - 0.15, 1.95), 'wood_dark', 'glass');
    for (const s of [-1, 1]) L.window(b, s * w * 0.29, 0.68, w * 0.17, Math.min(gh - 0.96, 0.97), false);
  });
  // 屋顶花园
  const zr = z0 + hgt + 0.15;
  b.object(() => {
    for (const [a0, a1, c0, c1] of [[x0, x1, y0, y0 + 0.18], [x0, x1, y1 - 0.18, y1], [x0, x0 + 0.18, y0 + 0.18, y1 - 0.18], [x1 - 0.18, x1, y0 + 0.18, y1 - 0.18]]) {
      b.box(a0, c0, zr, a1, c1, zr + 0.45, 'brick');
      b.box(a0 - 0.03, c0 - 0.03, zr + 0.45, a1 + 0.03, c1 + 0.03, zr + 0.52, 'stone_trim');
    }
    b.box(x0 + 0.2, y0 + 0.2, zr, x1 - 0.2, y1 - 0.2, zr + 0.06, 'deck');
  });
  for (const [px, py, kind] of [[x0 + 0.5, y1 - 0.9, 'monstera'], [x1 - 0.5, y1 - 0.9, 'bush'], [x0 + 0.5, y0 + 1.4, 'snake'], [x1 - 0.5, y0 + 2.2, 'flower']]) {
    b.object(() => b.at(px, py, zr + 0.06, () => L.potted(b, kind, 1.3, rand)));
  }
  b.object(() => b.at(cx + 0.1, y0 + d * 0.42, zr + 0.06, () => L.umbrellaSet(b, rand)));
  b.object(() => b.at(cx, y1 - 0.75, zr + 0.06, () => L.waterTank(b)));
  return hgt;
}

export function shop(b, ctx, part, x0, y0, w, d, opts = {}) {
  const rand = ctx.rand('kiosk');
  const floors = floorsFor(part.count), gh = opts.gh ?? 2.1, fh = opts.fh ?? 1.85, hgt = gh + (floors - 1) * fh, z0 = TILE;
  const x1 = x0 + w, y1 = y0 + d, cx = x0 + w / 2, cy = y0 + d / 2, pier = 0.3;
  b.object(() => {
    b.box(x0, y0, z0, x0 + pier, y1, z0 + gh, 'pink');
    b.box(x1 - pier, y0, z0, x1, y1, z0 + gh, 'pink');
    b.box(x0 + pier, y0 + 1.6, z0, x1 - pier, y1, z0 + gh, 'pink');
    b.box(x0 + pier, y0, z0, x1 - pier, y0 + 1.6, z0 + 0.04, 'paving_plaza');
    b.box(x0 + pier, y0 + 1.56, z0, x1 - pier, y0 + 1.6, z0 + gh - 0.1, 'cream');
    b.cover(part, () => {
      b.box(x0 - 0.03, y0 - 0.03, z0 + gh - 0.55, x1 + 0.03, y0 + 0.27, z0 + gh, 'shop_green');
      for (let k = 0; k < 3; k++) { const x = x0 + pier + (k * (w - 2 * pier)) / 2; b.box(x - 0.03, y0, z0, x + 0.03, y0 + 0.08, z0 + gh - 0.55, 'shop_green'); }
      b.box(x0 + pier, y0, z0, x1 - pier, y0 + 0.08, z0 + 0.14, 'shop_green');
    });
  });
  const goods = ['product_a', 'product_b', 'product_c', 'product_d', 'product_e'];
  for (const side of [-1, 1]) b.object(() => {
    const sx = cx + side * (w / 2 - pier - 0.22);
    b.box(sx - 0.18, y0 + 0.35, z0, sx + 0.18, y0 + 1.55, z0 + 1.7, 'wood');
    for (let k = 0; k < 4; k++) for (let j = 0; j < 4; j++) {
      const z = z0 + 0.25 + k * 0.4, hh = 0.18 + rand() * 0.1;
      b.box(sx - side * 0.05 - 0.11, y0 + 0.4 + j * 0.27, z, sx - side * 0.05 + 0.11, y0 + 0.6 + j * 0.27, z + hh, goods[Math.floor(rand() * goods.length)]);
    }
  });
  b.object(() => { b.box(cx - 0.7, y0 + 0.98, z0, cx + 0.7, y0 + 1.52, z0 + 0.95, 'shop_green'); b.box(cx - 0.75, y0 + 0.94, z0 + 0.95, cx + 0.75, y0 + 1.56, z0 + 1.0, 'wood_light'); });
  // 开咖啡店的那一处：柜台上一台咖啡机
  if (hasItem(part, 'espresso_machine')) b.feature(part.items.find(it => it.kind === 'espresso_machine'), 'espresso_machine', () => b.object(() => b.at(cx - 0.22, y0 + 1.22, z0 + 1.0, { scale: 1.27 }, () => L.espresso(b))), { inside: part.key || true, angle: -35, elevation: 16 });
  b.cover(part, () => {
    b.object(() => {   // 门头：深绿招牌上一个金色箭头，下面红白条纹雨棚
      b.box(cx - 0.65, y0 - 0.1, z0 + gh - 0.5, cx + 0.65, y0 - 0.03, z0 + gh - 0.06, 'shop_green');
      b.extrude([[-0.4, -0.05], [0.15, -0.05], [0.15, -0.14], [0.42, 0.04], [0.15, 0.22], [0.15, 0.13], [-0.4, 0.13]].map(([u, v]) => [cx + u, z0 + gh - 0.32 + v]), 'y', y0 - 0.13, y0 - 0.1, 'gold');
    });
    b.object(() => b.at(0, y0 - 0.02, 0, () => L.awning(b, x0 + 0.05, x1 - 0.05, z0 + gh - 0.58, 0.95, 0.42, 'red_stripes')));
  });
  b.object(() => {
    b.box(x0, y0, z0 + gh, x1, y1, z0 + hgt, 'pink');
    b.box(x0 - 0.05, y0 - 0.05, z0 + gh - 0.02, x1 + 0.05, y1 + 0.05, z0 + gh + 0.1, 'cream');
    const drop = 0.44 * 1.15 / d;
    b.at(cx, cy, z0 + hgt - drop, () => b.gableRoof(w + 0.44, d + 0.44, 1.15 + drop, 'roof_red', { ridge: 'x', end: 'pink', trim: 'cream' }));
    b.at(cx, y1, z0, 180, () => {
      L.entryDoor(b, 1.02, gh - 0.18, 'shop_green', 'glass');
      for (const s of [-1, 1]) L.window(b, s * w * 0.29, 0.73, 0.72, 0.81, s > 0, { frame: 'white', sill: 'cream' });
    });
    b.box(cx + w * 0.25 - 0.22, cy + d * 0.2 - 0.22, z0 + hgt + 0.2, cx + w * 0.25 + 0.22, cy + d * 0.2 + 0.22, z0 + hgt + 1.5, 'brick');
    b.box(cx + w * 0.25 - 0.28, cy + d * 0.2 - 0.28, z0 + hgt + 1.5, cx + w * 0.25 + 0.28, cy + d * 0.2 + 0.28, z0 + hgt + 1.58, 'stone_trim');
  });
  // 窗跟着层高缩（层高 1.85 米时就是原来的 1.05 米高、离楼板 0.4 米）
  const winH = Math.min(1.05, fh - 0.42), winZ = Math.min(0.4, (fh - winH) * 0.6);
  for (let f = 1; f < floors; f++) {
    const zf = z0 + gh + (f - 1) * fh + winZ;
    for (const [c, u] of [[0, -w * 0.24], [1, w * 0.24]]) b.object(() => b.at(cx + u, y0, zf, () => {
      L.window(b, 0, 0, 0.85, winH, c === 0, { frame: 'white', sill: 'cream' });
      L.flowerBox(b, 0, -0.02, 0.85, rand);
      for (const s of [-1, 1]) b.box(s * 0.6 - 0.15, -0.06, 0, s * 0.6 + 0.15, -0.02, winH, 'shop_green');
    }));
    b.object(() => b.at(x1, cy, zf, { rot: 90 }, () => L.window(b, 0, 0, 0.8, Math.min(1.0, winH), false, { frame: 'white', sill: 'cream' })));
    // 背面两扇、左面一扇（转过来才看得见）
    for (const u of [-w * 0.24, w * 0.24]) b.object(() => b.at(cx + u, y1, zf, { rot: 180 }, () => L.window(b, 0, 0, 0.85, winH, false, { frame: 'white', sill: 'cream' })));
    b.object(() => b.at(x0, cy, zf, { rot: -90 }, () => L.window(b, 0, 0, 0.8, Math.min(1.0, winH), false, { frame: 'white', sill: 'cream' })));
  }
  b.object(() => b.at(x1, cy + 1.0, z0 + 1.0, { rot: 90 }, () => L.acUnit(b, 0.9)));
  b.object(() => b.at(x1 + 0.55, y0 - 0.6, z0, { rot: -20 }, () => L.aFrame(b)));
  b.object(() => b.at(x0 + 0.05, y1 + 0.45, z0, { rot: 8 }, () => L.crate(b, 0.55)));
  b.object(() => b.at(x0 + 0.65, y1 + 0.5, z0, { rot: -12 }, () => L.crate(b, 0.48)));
  return hgt;
}

/** 街角：沿前边一条马路，后面两栋楼，前面一间小铺子。一处一栋，按件数从多到少占地。 */
export function street(b, ctx, R, region) {
  const { x0, x1, y0, y1 } = R, T = TILE;
  const rand = ctx.rand('street');
  b.object(() => b.box(x0 + g, y0 + g, 0, x1 - g, y1 - g, T, 'paving'));
  const roadD = 4.0, ry = y0 + g;
  b.object(() => {
    b.box(x0 + g, ry, T, x1 - g, ry + roadD, T + 0.05, 'asphalt');
    for (let i = 0; i < 6; i++) b.box(x0 + 1.3 + i * 0.8, ry + 0.6, T + 0.05, x0 + 1.75 + i * 0.8, ry + roadD - 0.6, T + 0.07, 'stripe');
    for (let i = 0; i < 5; i++) b.box(x0 + 6.05 + i * 1.9, ry + roadD / 2 - 0.07, T + 0.05, x0 + 7.15 + i * 1.9, ry + roadD / 2 + 0.07, T + 0.07, 'stripe_yellow');
    b.box(x0 + g, ry + roadD, T, x1 - g, ry + roadD + 0.24, T + 0.14, 'curb');
  });
  const parts = byCount(region.parts);
  const lots = [
    (p) => office(b, ctx, p, x0 + 0.45, y1 - 8.0, 6.7, 7.55),
    (p) => studio(b, ctx, p, x0 + 7.55, y1 - 7.2, 4.1, 6.75),
    (p) => shop(b, ctx, p, x0 + 0.6, y0 + 5.5, 3.8, 3.6),
  ];
  parts.slice(0, 3).forEach((p, i) => { const h = lots[i](p); ctx.report(`街角 · ${p.key}：${p.count} 件 → ${floorsFor(p.count)} 层（${h.toFixed(1)} 米）`); });
  const sy = ry + roadD + 0.55;
  for (const x of [x0 + 5.0, x1 - 1.1]) b.object(() => b.at(x, sy - 0.2, T, () => L.streetLamp(b, 3.0)));
  for (const x of [x0 + 6.2, x1 - 2.4]) b.object(() => {
    b.box(x - 0.5, sy - 0.15, T, x + 0.5, sy + 0.85, T + 0.04, 'curb');
    b.box(x - 0.42, sy - 0.07, T, x + 0.42, sy + 0.77, T + 0.05, 'grass');
    b.at(x, sy + 0.35, T + 0.04, () => L.tree(b, 2.2 + rand() * 0.3, 0.95));
  });
  b.object(() => b.at(x0 + 7.9, sy + 0.3, T, () => L.bench(b)));
  for (let i = 0; i < 4; i++) b.object(() => b.at(x0 + 1.4 + i * 1.3, sy - 0.25, T, () => L.bollard(b)));
  const px = x0 + 7.2, py = y0 + 10.6;
  b.object(() => {
    b.cyl(px, py, T, 1.05, 0.42, 'stone_trim', { sides: 24 });
    b.cyl(px, py, T, 0.9, 0.44, 'grass', { sides: 24 });
    b.at(px, py, T + 0.44, () => L.tree(b, 2.6, 1.15));
  });
  for (const x of [x0 + 1.6, x0 + 5.0]) b.object(() => b.at(x, y1 - 8.55, T, () => L.planter(b, rand)));
  b.object(() => b.at(x1 - 2.6, y1 - 7.75, T, () => L.bike(b)));
  b.object(() => b.at(x0 + 6.6, y1 - 8.3, T, () => L.scooter(b)));
}

// ---------------------------------------------------------------- 剖面房间

/** 家：区域后左是一间开口朝镜头的房间（墙在后和左），前和右是一圈露台。物件按种类放在固定的位置。 */
export function room(b, ctx, R, region, { fused = false } = {}) {
  const { x0, x1, y0, y1 } = R, T = TILE;
  const rand = ctx.rand('room');
  const items = new Set(region.parts.flatMap((p) => (p.items || []).map((it) => it.kind)));
  const has = (k) => items.has(k);
  const placed = new Set();
  const put = (kind, fn) => { if (has(kind)) { placed.add(kind); fn(); } };
  if (!fused) b.object(() => b.box(x0 + g, y0 + g, 0, x1 - g, y1 - g, T, 'deck'));
  const wallH = fused ? 3.0 : 3.6, t = 0.3, rw = fused ? 7.8 : 8.6, rd = 8.4, k = 1.35;
  const rx0 = x0 + g, ry1 = y1 - g, rx1 = rx0 + t + rw, ry0 = ry1 - t - rd, ix0 = rx0 + t, iy1 = ry1 - t;
  let fz = T;
  b.object(() => {
    b.box(rx0, ry0 - 0.05, fz - 0.03, rx1 + 0.05, ry1, fz + 0.02, 'wood_dark');
    b.box(ix0, iy1 - rd, fz, ix0 + rw, iy1, fz + 0.07, 'floor_wood');
  });
  fz += 0.07;
  const winX0 = ix0 + 1.6, winX1 = ix0 + 5.4, gw = winX1 - winX0;
  b.object(() => {
    // 后墙，中间一整面落地窗；左墙
    const win = has('window_wall') ? [{ x: (winX0 + winX1) / 2, z: fz, w: gw, h: wallH - 0.42, glass: 'glass' }] : [];
    b.wall(rx0, rx1, ry1 - t, ry1, T, T + wallH, 'wall', win);
    b.box(rx0, ry0, T, rx0 + t, ry1 - t, T + wallH, 'wall_side');
    b.box(rx0, ry1 - t - 0.01, T + wallH, rx1, ry1, T + wallH + 0.03, 'wall_cut');
    b.box(rx0, ry0, T + wallH, rx0 + t + 0.01, ry1, T + wallH + 0.03, 'wall_cut');
    b.box(ix0, iy1 - 0.04, fz, winX0, iy1, fz + 0.12, 'white');
    b.box(winX1, iy1 - 0.04, fz, rx1, iy1, fz + 0.12, 'white');
    b.box(ix0, ry0, fz, ix0 + 0.04, iy1, fz + 0.12, 'white');
    if (has('window_wall')) {
      placed.add('window_wall');
      for (let i = 0; i < 4; i++) { const xx = winX0 + (i * gw) / 3; b.box(xx - 0.04, iy1 - 0.08, fz, xx + 0.04, iy1 + 0.02, T + wallH - 0.4, 'frame_dark'); }
      b.box(winX0, iy1 - 0.08, fz + 2.3, winX1, iy1 + 0.02, fz + 2.38, 'frame_dark');
    }
  });
  const cabLen = 4.2, cy0 = iy1 - 0.3 - cabLen;
  put('tall_cabinets', () => b.object(() => b.at(ix0, cy0 + cabLen / 2, fz, () => L.tallCabinets(b, cabLen, wallH - 0.12, rand))));
  put('network_cabinet', () => b.object(() => b.at(ix0 + 0.5, cy0 - 0.75, fz, () => L.networkCabinet(b))));
  put('curtains', () => {
    for (const cx of [winX0 + 0.45, winX1 - 0.45]) b.object(() => b.at(cx, iy1 - 0.22, fz + 0.02, () => L.curtain(b, 0.95, wallH - 0.55)));
    b.object(() => b.box(winX0 - 0.35, iy1 - 0.25, T + wallH - 0.48, winX1 + 0.35, iy1 - 0.19, T + wallH - 0.42, 'metal_dark'));
  });
  put('ceiling_light', () => b.object(() => b.box(ix0 + 0.3, iy1 - 0.06, T + wallH - 0.2, ix0 + rw - 0.3, iy1 - 0.02, T + wallH - 0.15, 'lamp')));
  // 厨房台面：后墙右段
  const kx0 = winX1 + 0.25, kx1 = rx1 - 0.08, kd = 0.8 * k;
  b.object(() => {
    b.box(kx0, iy1 - kd, fz, kx1, iy1, fz + 0.95, 'cabinet');
    for (let i = 1; i < 3; i++) b.box(kx0 + (i * (kx1 - kx0)) / 3 - 0.015, iy1 - kd - 0.01, fz + 0.08, kx0 + (i * (kx1 - kx0)) / 3 + 0.015, iy1 - kd, fz + 0.88, 'wall_side');
    b.box(kx0 - 0.03, iy1 - kd - 0.05, fz + 0.95, kx1 + 0.03, iy1, fz + 1.02, 'counter_top');
    b.box(kx0, iy1 - 0.02, fz + 1.02, kx1, iy1, fz + 1.77, 'backsplash');
    b.box(kx0 + 0.1, iy1 - 0.28, fz + 2.15, kx1 - 0.1, iy1, fz + 2.19, 'wood');
    for (let i = 0; i < 4; i++) b.cyl(kx0 + 0.35 + i * 0.3, iy1 - 0.14, fz + 2.19, 0.08, 0.25, i % 2 ? 'ceramic' : 'pot_white', { sides: 10 });
  });
  put('espresso_machine', () => b.object(() => b.at(kx0 + 0.8, iy1 - kd * 0.5, fz + 1.02, { scale: k * 1.25 }, () => L.espresso(b))));
  b.object(() => b.at(kx1 - 0.45, iy1 - kd * 0.5, fz + 1.02, () => L.potted(b, 'bush', 0.85, rand, 'pot_white')));
  // 窗下沙发、地毯、茶几（上面放相机）、狗、落地灯
  const scx = (winX0 + winX1) / 2, sofaY = iy1 - 1.25, ty = iy1 - 3.2;
  b.object(() => b.at(scx, sofaY, fz, () => L.sofa(b, 3.0)));
  b.object(() => b.at(scx + 0.2, iy1 - 4.35, fz, () => L.rug(b, 4.8, 3.3)));
  b.object(() => b.at(scx, ty, fz + 0.04, () => {
    L.coffeeTable(b);
    b.box(0.2, -0.05, 0.47, 0.6, 0.25, 0.52, 'book_navy');
    b.box(0.25, 0.0, 0.52, 0.6, 0.22, 0.57, 'book_cream');
    b.cyl(0.5, -0.2, 0.47, 0.06, 0.11, 'ceramic', { sides: 8 });
  }));
  put('camera', () => b.object(() => b.at(scx - 0.25, ty - 0.05, fz + 0.51, { rot: -30, scale: 1.8 }, () => L.camera(b))));
  put('dog', () => b.object(() => b.at(scx + 0.9, iy1 - 5.0, fz + 0.07, { rot: -40, scale: 1.5 }, () => L.dog(b))));
  b.object(() => b.at(scx + 2.0, ty + 0.6, fz, { rot: -163 }, () => L.arcLamp(b)));
  b.object(() => b.at(scx - 1.95, sofaY, fz, () => { L.sideTable(b); b.at(0, 0, 0.6, () => L.potted(b, 'flower', 0.9, rand)); }));
  b.object(() => b.at(rx1 - 0.7, ry0 + 0.9, fz, () => L.potted(b, 'monstera', 1.8, rand)));
  b.object(() => b.at(ix0 + 0.45, ry0 + 0.45, fz, () => L.potted(b, 'snake', 1.5, rand, 'pot_white')));
  const arts = [['art_sky', 'art_green', 'art_yellow'], ['art_cream', 'art_red', 'art_blue']];
  for (const [i, [yy, ww, hh]] of [[iy1 - 6.0, 1.1, 1.35], [iy1 - 7.45, 0.85, 1.05]].entries()) {
    b.object(() => b.at(ix0, yy, fz + 1.35 + (i ? 0.15 : 0), { rot: 90 }, () => L.wallArt(b, ww, hh, arts[i])));
  }
  if (!fused) {
    // 露台
    for (const [px, py, kind, s] of [[x1 - 1.0, y0 + 1.0, 'monstera', 1.5], [x1 - 1.05, y0 + 6.8, 'bush', 1.6], [rx0 + 2.0, y0 + 1.0, 'flower', 1.4], [x1 - 1.1, iy1 - 1.1, 'snake', 1.5]]) {
      b.object(() => b.at(px, py, T, () => L.potted(b, kind, s, rand)));
    }
    b.object(() => b.at(x1 - 1.7, y0 + 3.8, T, { rot: 180 }, () => L.lounger(b)));
    const railY = y0 + g + 0.2, railX = x1 - g - 0.2;
    b.object(() => {
      for (let i = 0; i <= 10; i++) { const px = x0 + 0.4 + (i * (railX - x0 - 0.4)) / 10; b.box(px - 0.03, railY - 0.03, T, px + 0.03, railY + 0.03, T + 0.85, 'metal_dark'); }
      b.box(x0 + 0.35, railY - 0.035, T + 0.85, railX + 0.05, railY + 0.035, T + 0.9, 'metal_dark');
      for (let i = 1; i <= 10; i++) { const py = railY + (i * (y1 - 0.4 - railY)) / 10; b.box(railX - 0.03, py - 0.03, T, railX + 0.03, py + 0.03, T + 0.85, 'metal_dark'); }
      b.box(railX - 0.035, railY, T + 0.85, railX + 0.035, y1 - 0.35, T + 0.9, 'metal_dark');
    });
  } else {
    // 院子：房间前面一条小路的两边种点东西，右边那条留给溪水和池塘
    for (const [px, py, kind, s] of [[1.2, y0 + 1.1, 'flower', 1.4], [7.6, y0 + 1.2, 'monstera', 1.5], [rx1 - 0.5, iy1 - 1.0, 'snake', 1.4]]) {
      b.object(() => b.at(px, py, T, () => L.potted(b, kind, s, rand)));
    }
    b.object(() => b.at(4.6, y0 + 1.0, T, { rot: 90 }, () => L.lounger(b)));
  }
  for (const kind of items) if (!placed.has(kind)) ctx.report(`家：${kind} 在房间里没有位置，先不摆`);
  ctx.report(`家：摆了 ${[...placed].join('、')}`);
}

// ---------------------------------------------------------------- 雪山

export function heightAt(x, y, x0, y0, w, d, peakH, { shelf: useShelf = true } = {}) {
  const peaks = [[x0 + w * 0.62, y0 + d * 0.86, peakH, w * 0.5], [x0 + w * 0.22, y0 + d * 0.92, peakH * 0.74, w * 0.38], [x0 + w * 0.94, y0 + d * 0.66, peakH * 0.5, w * 0.3]];
  let h = 0;
  for (const [px, py, ph, rad] of peaks) {
    const q = Math.hypot(x - px, y - py) / rad;
    h = Math.max(h, ph * Math.exp(-q * q * 2.0));
  }
  const ridged = 1 - Math.abs(noise2(x * 0.55, y * 0.55, 37) * 2 - 1);
  const detail = noise2(x * 1.6, y * 1.6, 91) * 2 - 1;
  h = h * (0.86 + 0.2 * ridged) + detail * 0.16 * Math.min(1, h / 2);
  if (!useShelf) return Math.max(0, h);
  let shelf = Math.max(0, Math.min(1, (y - (y0 + 5.8)) / 2));
  shelf = shelf * shelf * (3 - 2 * shelf);
  return Math.max(0, h * shelf);
}

/** 雪山：后半是山，山高跟着其中一处的件数走；前面一排三个地标的位置，山坡上撒松树。 */
export function snowMountain(b, ctx, R, region) {
  const { x0, x1, y0, y1 } = R, T = TILE;
  b.object(() => b.box(x0 + g, y0 + g, 0, x1 - g, y1 - g, T, 'snow'));
  const inset = g + 0.05, w = x1 - x0 - 2 * inset, d = y1 - y0 - 2 * inset, ox = x0 + inset, oy = y0 + inset;
  const parts = byCount(region.parts);
  const peakPart = parts.find((p) => hasItem(p, 'ski_mountain')) || parts[0];
  const peakH = 5.0 + 1.0 * floorsFor(peakPart.count);
  const H = (x, y) => heightAt(x, y, ox, oy, w, d, peakH);
  b.custom.mountain_scene = { ...MATERIALS.mountain, id: 'mountain_scene', pat: { ...MATERIALS.mountain.pat, z0: T, peak: peakH } };
  b.object(() => b.heightfield(ox, oy, ox + w, oy + d, 64, 64, (x, y) => T + 0.02 + H(x, y), 'mountain_scene', { base: T + 0.02, skirt: 'mrock_cut' }));
  ctx.report(`雪山：${peakPart.key} ${peakPart.count} 件 → 山高 ${peakH} 米`);
  const rp = ctx.rand('pines'), spots = [];
  for (let tries = 0, placed = 0; placed < 15 && tries < 2000; tries++) {
    const x = ox + 0.5 + rp() * (w - 1), y = oy + 6.4 + rp() * (d - 6.8);
    if (spots.some(([sx, sy]) => Math.hypot(x - sx, y - sy) < 1.3)) continue;
    const h = H(x, y);
    if (h > peakH * 0.55) continue;
    if (Math.abs(H(x + 0.3, y) - h) + Math.abs(H(x, y + 0.3) - h) > 0.75) continue;
    const ph = 1.3 + rp() * 0.9;
    b.object(() => b.at(x, y, T + h - 0.08, () => L.pine(b, ph)));
    spots.push([x, y]); placed++;
  }
  // 地标：第一个放中间（前面一小块广场），第二个放左边，第三个放右边
  const slots = [
    { x: ox + 6.6, y: oy + 4.4, w: 4.2, d: 2.8, plaza: true },
    { x: ox + 2.5, y: oy + 4.2, w: 3.7, d: 3.0 },
    { x: ox + 10.0, y: oy + 2.6, w: 3.2, d: 3.6 },
  ];
  const marks = parts.flatMap((p) => (p.items || []).filter((it) => it.kind === 'landmark').map((it) => ({ name: it.name, part: p.key })));
  marks.slice(0, 3).forEach((m, i) => {
    const s = slots[i];
    let z = T;
    if (s.plaza) { b.object(() => b.box(s.x - 2.2, s.y - 1.7, T, s.x + 2.2, s.y + 1.5, T + 0.06, 'paving_plaza')); z += 0.06; }
    ctx.placeLandmark(m.name, { ...s, z }, m.part);
  });
}

export const TONES = { street, room, snow_mountain: snowMountain };
