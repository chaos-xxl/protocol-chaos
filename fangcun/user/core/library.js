// 内置物件库：常见的东西我们先做好，用户的模型只写库里没有的（地标、少见的物件）。
// 每个函数在当前坐标系里画，原点在物件底面中心，正面朝 -y。尺寸参考早先的 Blender 宣传版，
// 小物件按像素画的习惯放大了一些，免得只剩几个像素。

// ---------------------------------------------------------------- 植物

export function tree(b, h = 2.4, spread = 1.0) {
  b.cyl(0, 0, 0, 0.1 * spread, h * 0.6, 'trunk', { r2: 0.06 * spread, sides: 8 });
  const lobes = [[0, 0, 0.7, 0.62, 'leaf_dark'], [0.42, -0.12, 0.66, 0.44, 'leaf'], [-0.4, 0.2, 0.68, 0.44, 'leaf'],
    [0.05, -0.42, 0.72, 0.42, 'leaf'], [-0.15, 0.36, 0.86, 0.42, 'leaf_light'], [0.08, -0.05, 1.0, 0.44, 'leaf_light']];
  for (const [x, y, z, r, m] of lobes) b.sphere(x * spread, y * spread, h * z, r * spread * 1.1, m, { segs: 10, rings: 7 });
}

/** 几种树：round 圆冠（默认）、cypress 柏树（细高）、blossom 开花的树、birch 白桦。 */
export function treeOf(b, kind, h = 2.4, spread = 1.0, rand = Math.random) {
  if (kind === 'cypress') {
    b.cyl(0, 0, 0, 0.08, h * 0.25, 'trunk', { sides: 6 });
    for (let k = 0; k < 4; k++) b.sphere(0, 0, h * (0.35 + k * 0.17), spread * (0.42 - k * 0.07), k % 2 ? 'cypress' : 'leaf_dark', { sz: 1.5, segs: 9, rings: 6 });
    return;
  }
  if (kind === 'birch') {
    b.cyl(0, 0, 0, 0.08, h * 0.7, 'birch', { r2: 0.05, sides: 7 });
    for (let k = 0; k < 4; k++) { const a = k * 1.7 + rand(); b.sphere(Math.cos(a) * 0.35 * spread, Math.sin(a) * 0.35 * spread, h * (0.7 + 0.08 * k), spread * 0.42, k % 2 ? 'leaf_light' : 'leaf', { segs: 9, rings: 6 }); }
    return;
  }
  if (kind === 'blossom') {
    b.cyl(0, 0, 0, 0.1 * spread, h * 0.5, 'trunk', { r2: 0.06, sides: 8 });
    for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2 + rand() * 0.5, d = 0.42 * spread; b.sphere(Math.cos(a) * d, Math.sin(a) * d, h * (0.72 + rand() * 0.15), spread * (0.42 + rand() * 0.1), k % 2 ? 'blossom' : 'blossom_light', { segs: 9, rings: 6 }); }
    b.sphere(0, 0, h * 0.98, spread * 0.45, 'blossom', { segs: 9, rings: 6 });
    return;
  }
  tree(b, h, spread);
}

export function pine(b, h = 1.8, snowy = true) {
  b.cyl(0, 0, 0, 0.07, h * 0.3, 'trunk', { sides: 6 });
  for (let k = 0; k < 3; k++) {
    const r = h * (0.34 - k * 0.08), z = h * (0.18 + k * 0.24);
    b.cyl(0, 0, z, r, h * 0.4, 'pine', { r2: 0, sides: 10 });
    if (snowy) b.cyl(0, 0, z + h * 0.25, r * 0.5, h * 0.13, 'snow_cap', { r2: 0, sides: 10 });
  }
}

export function bush(b, r = 0.3, n = 4, rand) {
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + rand() * 0.6;
    b.sphere(Math.cos(a) * r * 0.6, Math.sin(a) * r * 0.6, r * (0.6 + rand() * 0.3), r * (0.7 + rand() * 0.25), k % 2 ? 'leaf' : 'leaf_dark', { segs: 8, rings: 6 });
  }
  b.sphere(0, 0, r * 1.1, r * 0.75, 'leaf_light', { segs: 8, rings: 6 });
}

/** 盆栽。kind：bush 灌木、monstera 龟背竹、snake 虎尾兰、flower 开花的。 */
export function potted(b, kind = 'bush', s = 1.2, rand, pot = 'pot') {
  b.at(0, 0, 0, { scale: s }, () => {
    b.cyl(0, 0, 0, 0.15, 0.26, pot, { r2: 0.19, sides: 12 });
    b.cyl(0, 0, 0.26, 0.17, 0.02, 'soil_c', { sides: 12 });
    if (kind === 'monstera') {
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + rand() * 0.4, d = 0.18 + rand() * 0.08;
        b.sphere(Math.cos(a) * d, Math.sin(a) * d, 0.5 + rand() * 0.35, 0.2, k % 2 ? 'leaf_dark' : 'leaf', { sx: 1.2, sy: 1.0, sz: 0.35, segs: 8, rings: 5 });
      }
    } else if (kind === 'snake') {
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2, d = 0.07;
        b.cyl(Math.cos(a) * d, Math.sin(a) * d, 0.26, 0.05, 0.45 + rand() * 0.25, k % 2 ? 'leaf_dark' : 'leaf', { r2: 0.005, sides: 4, start: 45 });
      }
    } else {
      b.at(0, 0, 0.24, () => bush(b, 0.2, 4, rand));
      if (kind === 'flower') for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        b.sphere(Math.cos(a) * 0.13, Math.sin(a) * 0.13, 0.52 + rand() * 0.08, 0.05, ['flower_pink', 'flower_yellow', 'flower_white'][k % 3], { segs: 6, rings: 4 });
      }
    }
  });
}

// ---------------------------------------------------------------- 街上

export function streetLamp(b, h = 3.0) {
  b.cyl(0, 0, 0, 0.07, 0.25, 'metal_dark', { sides: 8 });
  b.cyl(0, 0, 0.25, 0.045, h - 0.25, 'metal_dark', { sides: 8 });
  b.box(-0.03, -0.55, h - 0.08, 0.03, 0, h - 0.02, 'metal_dark');
  b.box(-0.12, -0.75, h - 0.2, 0.12, -0.45, h - 0.06, 'metal_dark');
  b.box(-0.1, -0.73, h - 0.22, 0.1, -0.47, h - 0.2, 'lamp');
}

export function bench(b) {
  for (let k = 0; k < 3; k++) b.box(-0.8, -0.2 + k * 0.14, 0.42, 0.8, -0.1 + k * 0.14, 0.47, 'wood');
  for (let k = 0; k < 2; k++) b.box(-0.8, 0.22, 0.55 + k * 0.16, 0.8, 0.27, 0.66 + k * 0.16, 'wood');
  for (const x of [-0.65, 0.65]) { b.box(x - 0.04, -0.2, 0, x + 0.04, 0.2, 0.42, 'metal_dark'); b.box(x - 0.04, 0.2, 0, x + 0.04, 0.27, 0.9, 'metal_dark'); }
}

export function bollard(b) {
  b.cyl(0, 0, 0, 0.08, 0.5, 'metal_dark', { sides: 8 });
  b.cyl(0, 0, 0.5, 0.09, 0.05, 'metal_light', { sides: 8 });
}

export function bike(b) {
  for (const x of [-0.42, 0.42]) { b.cylY(-0.03, 0.03, x, 0.3, 0.3, 'black', { sides: 14 }); b.cylY(-0.035, 0.035, x, 0.3, 0.06, 'metal_light', { sides: 6 }); }
  b.extrude([[-0.42, 0.3], [-0.05, 0.32], [0.3, 0.62], [0.26, 0.66], [-0.08, 0.38], [-0.4, 0.36]], 'y', -0.025, 0.025, 'bike');
  b.extrude([[-0.05, 0.32], [0.42, 0.3], [0.38, 0.36], [0.0, 0.62], [-0.06, 0.6]], 'y', -0.025, 0.025, 'bike');
  b.box(-0.16, -0.06, 0.66, 0.02, 0.06, 0.71, 'black');
  b.box(0.27, -0.22, 0.78, 0.33, 0.22, 0.82, 'black');
  b.box(0.27, -0.02, 0.6, 0.31, 0.02, 0.8, 'metal_dark');
}

export function scooter(b) {
  b.box(-0.5, -0.16, 0.18, 0.5, 0.16, 0.5, 'scooter');
  b.box(-0.4, -0.15, 0.5, 0.1, 0.15, 0.62, 'black');
  b.box(0.38, -0.04, 0.4, 0.46, 0.04, 1.05, 'metal_dark');
  b.box(0.38, -0.27, 1.0, 0.46, 0.27, 1.06, 'black');
  for (const x of [-0.38, 0.42]) b.cylY(-0.05, 0.05, x, 0.18, 0.18, 'black', { sides: 12 });
}

export function planter(b, rand) {
  b.box(-0.8, -0.28, 0, 0.8, 0.28, 0.45, 'curb');
  for (let j = 0; j < 4; j++) b.at(-0.58 + j * 0.39, 0, 0.4, () => bush(b, 0.2, 3, rand));
  for (let j = 0; j < 6; j++) b.sphere(-0.65 + j * 0.26, (rand() - 0.5) * 0.3, 0.78 + rand() * 0.08, 0.07, ['flower_pink', 'flower_yellow', 'flower_white'][j % 3], { segs: 6, rings: 4 });
}

export function crate(b, s = 0.5) { b.box(-s / 2, -s / 2, 0, s / 2, s / 2, s * 0.8, 'crate'); }

export function aFrame(b) {
  b.extrude([[-0.28, 0], [-0.2, 0], [-0.03, 0.95], [-0.1, 0.95]], 'y', -0.25, 0.25, 'wood');
  b.extrude([[0.2, 0], [0.28, 0], [0.1, 0.95], [0.03, 0.95]], 'y', -0.25, 0.25, 'wood');
  b.extrude([[-0.27, 0.1], [-0.21, 0.1], [-0.05, 0.85], [-0.11, 0.85]], 'y', -0.22, 0.22, 'chalkboard');
}

// ---------------------------------------------------------------- 楼的零件（画在朝 -y 的墙面上，墙面在 y = 0）

/** 一扇窗：玻璃（亮或不亮）、白框、窗台、窗楣。(cx, cz) 是窗洞底边中点。 */
export function window(b, cx, cz, w, h, lit, { frame = 'frame_white', sill = 'stone_trim' } = {}) {
  const x0 = cx - w / 2, x1 = cx + w / 2;
  b.box(x0, -0.03, cz, x1, 0.01, cz + h, lit ? 'glass_warm' : 'glass');
  b.box(x0 - 0.06, -0.06, cz + h, x1 + 0.06, 0.01, cz + h + 0.08, frame);
  b.box(x0 - 0.06, -0.06, cz - 0.02, x0 + 0.02, 0.01, cz + h, frame);
  b.box(x1 - 0.02, -0.06, cz - 0.02, x1 + 0.06, 0.01, cz + h, frame);
  b.box(cx - 0.03, -0.05, cz, cx + 0.03, 0.0, cz + h, frame);
  b.box(x0 - 0.1, -0.14, cz - 0.08, x1 + 0.1, 0.01, cz, sill);
}

export function flowerBox(b, cx, cz, w, rand) {
  b.box(cx - w / 2, -0.32, cz - 0.24, cx + w / 2, -0.04, cz, 'wood_dark');
  for (let k = 0; k < 4; k++) b.sphere(cx - w / 2 + 0.12 + k * (w - 0.24) / 3, -0.18, cz + 0.04, 0.11, k % 2 ? 'leaf' : 'leaf_dark', { segs: 8, rings: 5 });
  for (let k = 0; k < 3; k++) b.sphere(cx - w / 3 + k * w / 3, -0.24, cz + 0.12, 0.05, ['flower_pink', 'flower_red', 'flower_yellow'][(k + Math.floor(rand() * 3)) % 3], { segs: 6, rings: 4 });
}

/** 雨棚：从墙上 z 高处斜着伸出来 depth，往下落 drop。宽从 x0 到 x1。 */
export function awning(b, x0, x1, z, depth, drop, mat) {
  b.extrude([[0, z], [-depth, z - drop], [-depth, z - drop - 0.12], [-depth + 0.06, z - drop - 0.12], [0, z - 0.08]], 'x', x0, x1, mat);
}

export function acUnit(b, s = 1) {
  b.at(0, 0, 0, { scale: s }, () => {
    b.box(-0.4, -0.32, 0, 0.4, 0, 0.55, 'ac');
    b.cylY(-0.34, -0.32, 0.08, 0.28, 0.17, 'frame_dark', { sides: 12 });
  });
}

export function downpipe(b, h) { b.box(-0.05, -0.12, 0, 0.05, -0.02, h, 'metal_light'); }

export function waterTank(b) { b.cyl(0, 0, 0.2, 0.42, 0.75, 'ac', { sides: 12 }); b.box(-0.35, -0.35, 0, 0.35, 0.35, 0.2, 'metal_dark'); }

export function solarPanel(b) {
  b.extrude([[-0.6, 0.15], [0.6, 0.55], [0.6, 0.6], [-0.6, 0.2]], 'x', -0.9, 0.9, 'solar');
  for (const x of [-0.8, 0.8]) b.box(x - 0.03, 0.45, 0, x + 0.03, 0.51, 0.55, 'metal_dark');
}

export function antenna(b, h = 1.8) {
  b.cyl(0, 0, 0, 0.03, h, 'metal_dark', { sides: 6 });
  for (let k = 0; k < 3; k++) b.box(-0.35 + k * 0.08, -0.02, h * (0.55 + k * 0.15), 0.35 - k * 0.08, 0.02, h * (0.55 + k * 0.15) + 0.03, 'metal_dark');
}

export function umbrellaSet(b, rand) {
  b.cyl(0, 0, 0, 0.42, 0.06, 'wood', { sides: 12 });
  b.cyl(0, 0, 0.06, 0.05, 0.56, 'metal_dark', { sides: 6 });
  b.cyl(0, 0, 0.62, 0.42, 0.04, 'wood', { sides: 12 });
  for (let k = 0; k < 2; k++) { const a = 3.5 + 2.4 * k; b.cyl(Math.cos(a) * 0.75, Math.sin(a) * 0.75, 0, 0.2, 0.42, 'wood', { sides: 10 }); }
  b.cyl(0, 0, 0.66, 0.03, 1.5, 'white', { sides: 6 });
  b.cyl(0, 0, 1.8, 1.05, 0.38, 'teal_stripes', { r2: 0.05, sides: 8 });
}

// ---------------------------------------------------------------- 室内

export function sofa(b, w = 3.0) {
  const h = w / 2;
  b.box(-h, -0.5, 0, h, 0.5, 0.42, 'sofa');
  b.box(-h + 0.3, -0.48, 0.42, -0.02, 0.32, 0.58, 'sofa');
  b.box(0.02, -0.48, 0.42, h - 0.3, 0.32, 0.58, 'sofa');
  b.box(-h, 0.22, 0.42, h, 0.55, 1.05, 'sofa');
  b.box(-h, -0.5, 0, -h + 0.32, 0.5, 0.72, 'sofa');
  b.box(h - 0.32, -0.5, 0, h, 0.5, 0.72, 'sofa');
  b.box(-h + 0.35, 0.05, 0.58, -h + 0.85, 0.22, 0.98, 'cushion');
  b.box(h - 0.85, 0.05, 0.58, h - 0.35, 0.22, 0.98, 'cushion2');
}

export function coffeeTable(b) {
  b.box(-0.75, -0.42, 0.4, 0.75, 0.42, 0.47, 'wood');
  for (const [x, y] of [[-0.6, -0.3], [0.6, -0.3], [-0.6, 0.3], [0.6, 0.3]]) b.cyl(x, y, 0, 0.04, 0.4, 'wood_dark', { sides: 6 });
}

export function sideTable(b) {
  b.cyl(0, 0, 0, 0.05, 0.55, 'wood_dark', { sides: 6 });
  b.cyl(0, 0, 0.55, 0.3, 0.05, 'wood', { sides: 14 });
}

export function rug(b, w, d) {
  b.box(-w / 2, -d / 2, 0, w / 2, d / 2, 0.03, 'rug');
  b.box(-w / 2 + 0.25, -d / 2 + 0.25, 0.03, w / 2 - 0.25, d / 2 - 0.25, 0.035, 'rug_light');
  b.box(-w / 2 + 0.45, -d / 2 + 0.45, 0.035, w / 2 - 0.45, d / 2 - 0.45, 0.04, 'rug');
}

export function arcLamp(b) {
  b.cyl(0, 0, 0, 0.22, 0.05, 'metal_dark', { sides: 12 });
  b.cyl(0, 0, 0.05, 0.03, 1.6, 'metal_dark', { sides: 6 });
  const pts = [];
  for (let k = 0; k <= 6; k++) { const a = (k / 6) * Math.PI * 0.55; pts.push([Math.sin(a) * 0.9, 1.65 + Math.sin(a * 1.6) * 0.45]); }
  for (let k = 0; k < 6; k++) {
    const [x0, z0] = pts[k], [x1, z1] = pts[k + 1];
    b.box(Math.min(x0, x1) - 0.02, -0.02, Math.min(z0, z1) - 0.02, Math.max(x0, x1) + 0.02, 0.02, Math.max(z0, z1) + 0.02, 'metal_dark');
  }
  const [ex, ez] = pts[6];
  b.cyl(ex, 0, ez - 0.32, 0.26, 0.3, 'white', { r2: 0.08, sides: 12 });
  b.sphere(ex, 0, ez - 0.32, 0.08, 'lamp', { segs: 8, rings: 5 });
}

/** 网络机柜：深灰柜体，正面（+x）一扇深色玻璃门，门里一排排设备和指示灯。 */
export function networkCabinet(b) {
  b.box(-0.42, -0.38, 0, 0.42, 0.38, 1.55, 'metal_dark');
  b.box(0.42, -0.31, 0.12, 0.45, 0.31, 1.45, 'lens');
  for (let i = 0; i < 5; i++) {
    b.box(0.45, -0.28, 0.25 + i * 0.22, 0.46, 0.28, 0.37 + i * 0.22, 'black');
    for (let j = 0; j < 4; j++) b.box(0.46, -0.2 + j * 0.1, 0.3 + i * 0.22, 0.475, -0.16 + j * 0.1, 0.33 + i * 0.22, (i + j) % 3 ? 'led_green' : 'led_blue');
  }
}

/** 到顶的定制柜：沿着墙（墙在 -x 一侧），柜门朝 +x。len 沿 y，h 高。 */
export function tallCabinets(b, len, h, rand) {
  const d = 0.7;
  b.box(0, -len / 2, 0, d, len / 2, h, 'cabinet');
  for (let i = 1; i < 4; i++) b.box(d, -len / 2 + (i * len) / 4 - 0.015, 0.12, d + 0.01, -len / 2 + (i * len) / 4 + 0.015, h - 0.25, 'wall_side');
  for (let i = 0; i < 4; i++) {
    if (i === 2) continue;
    const yy = -len / 2 + ((i + 0.5) * len) / 4 + 0.32;
    b.box(d, yy - 0.025, 1.0, d + 0.04, yy + 0.025, 1.6, 'metal_light');
  }
  const ny = -len / 2 + len * 0.625;
  b.box(d - 0.35, ny - 0.5, 1.45, d + 0.005, ny + 0.5, 2.3, 'wood');
  b.box(d - 0.35, ny - 0.5, 1.45, d + 0.04, ny + 0.5, 1.5, 'wood_dark');
  const books = ['book_red', 'book_blue', 'book_cream', 'book_green', 'book_yellow', 'book_navy'];
  let y = ny - 0.42;
  while (y < ny + 0.38) {
    const t = 0.06 + rand() * 0.05, hh = 0.3 + rand() * 0.22;
    b.box(d - 0.3, y, 1.5, d - 0.06, y + t, 1.5 + hh, books[Math.floor(rand() * books.length)]);
    y += t + 0.01;
  }
}

export function curtain(b, w, h) { b.box(-w / 2, -0.06, 0, w / 2, 0.06, h, 'curtain'); }

export function espresso(b) {
  b.box(-0.28, -0.22, 0.04, 0.28, 0.22, 0.54, 'metal_light');
  b.box(-0.25, -0.2, 0, 0.25, 0.2, 0.04, 'black');
  b.box(-0.29, -0.23, 0.54, 0.29, 0.23, 0.57, 'black');
  b.box(-0.22, -0.37, 0.04, 0.22, -0.2, 0.09, 'black');
  b.cyl(0.02, -0.25, 0.27, 0.075, 0.08, 'metal_light', { sides: 10 });
  b.box(0.0, -0.5, 0.25, 0.2, -0.26, 0.29, 'black');
  b.cylY(-0.25, -0.22, -0.15, 0.42, 0.07, 'white', { sides: 10 });
  b.box(0.22, -0.3, 0.14, 0.26, -0.24, 0.42, 'metal_light');
  for (const x of [-0.12, 0.1]) b.cyl(x, 0.05, 0.57, 0.05, 0.08, 'ceramic', { r2: 0.055, sides: 8 });
  b.cyl(0.02, -0.28, 0.09, 0.05, 0.08, 'ceramic', { r2: 0.055, sides: 8 });
}

export function camera(b) {
  b.box(-0.21, -0.08, 0, 0.21, 0.08, 0.26, 'black');
  b.box(0.11, -0.13, 0, 0.23, 0.08, 0.26, 'black');
  b.box(-0.09, -0.07, 0.26, 0.05, 0.07, 0.35, 'black');
  b.cylY(-0.29, -0.08, -0.03, 0.13, 0.1, 'black', { sides: 12 });
  b.cylY(-0.23, -0.19, -0.03, 0.13, 0.106, 'metal_light', { sides: 12 });
  b.cylY(-0.3, -0.29, -0.03, 0.13, 0.075, 'lens', { sides: 12 });
  b.cyl(0.12, 0.02, 0.26, 0.035, 0.03, 'metal_light', { sides: 8 });
}

/** 中华田园犬，趴着，头朝 +x，前腿伸在前面，尾巴卷在背上。 */
export function dog(b) {
  b.sphere(0, 0, 0.2, 0.334, 'dog_tan', { sx: 1.35, sy: 0.62, sz: 0.55 });
  b.sphere(0.42, 0, 0.27, 0.25, 'dog_tan', { sx: 0.8, sy: 0.75, sz: 0.85 });
  b.sphere(0.62, 0, 0.26, 0.16, 'dog_white', { sx: 0.7, sy: 0.95, sz: 1.0 });
  b.sphere(0.8, 0, 0.53, 0.2, 'dog_tan', { sx: 0.95, sy: 0.85, sz: 0.88 });
  b.sphere(1.0, 0, 0.45, 0.11, 'dog_white', { sx: 1.3, sy: 0.9, sz: 0.72 });
  b.sphere(1.13, 0, 0.47, 0.04, 'dog_dark', { segs: 6, rings: 4 });
  for (const s of [-1, 1]) {
    b.sphere(0.96, 0.1 * s, 0.6, 0.03, 'dog_dark', { segs: 6, rings: 4 });
    b.cyl(0.76, 0.12 * s, 0.64, 0.07, 0.16, 'dog_tan', { r2: 0.012, sides: 6 });
    b.sphere(0.8, 0.15 * s, 0.07, 0.065, 'dog_tan', { sx: 3.0, sy: 1.0, sz: 1.0, segs: 8, rings: 5 });
    b.sphere(1.0, 0.15 * s, 0.06, 0.07, 'dog_white', { sx: 1.3, sy: 1.0, sz: 0.8, segs: 8, rings: 5 });
    b.sphere(-0.34, 0.2 * s, 0.15, 0.15, 'dog_tan', { sx: 1.1, sy: 0.55, sz: 0.65, segs: 10, rings: 6 });
  }
  for (const [x, y, z, r] of [[-0.42, 0, 0.32, 0.08], [-0.47, 0.02, 0.43, 0.08], [-0.41, 0.05, 0.51, 0.07], [-0.32, 0.09, 0.5, 0.06]]) b.sphere(x, y, z, r, 'dog_tan', { segs: 8, rings: 5 });
}

/** 书桌一套：桌子、显示器、椅子。主机另放（miniPc）。桌面中心在原点，高 0.82。 */
export function desk(b) {
  b.box(-1.0, -0.38, 0.82, 1.0, 0.38, 0.88, 'wood');
  for (const [x, y] of [[-0.92, -0.3], [0.92, -0.3], [-0.92, 0.3], [0.92, 0.3]]) b.box(x - 0.03, y - 0.03, 0, x + 0.03, y + 0.03, 0.82, 'metal_dark');
  b.box(-0.78, 0.12, 1.06, 0.18, 0.17, 1.64, 'black');
  b.box(-0.74, 0.11, 1.1, 0.14, 0.12, 1.6, 'screen');
  b.box(-0.33, 0.15, 0.88, -0.27, 0.21, 1.08, 'metal_dark');
  b.cyl(-0.2, -0.75, 0, 0.03, 0.5, 'metal_dark', { sides: 6 });
  b.cyl(-0.2, -0.75, 0.5, 0.26, 0.08, 'teal', { sides: 12 });
  b.box(-0.43, -1.04, 0.58, 0.03, -0.98, 1.0, 'teal');
}

export function miniPc(b) {
  b.box(-0.2, -0.2, 0, 0.2, 0.2, 0.13, 'metal_light');
  b.box(-0.03, -0.205, 0.05, 0.03, -0.2, 0.07, 'lamp');
}

/** 小方寸：一块缩小的方块，土层加一层草，上面一棵树一间小房子。 */
export function tinyCube(b) {
  b.box(-0.25, -0.25, 0, 0.25, 0.25, 0.32, 'soil_b');
  b.box(-0.25, -0.25, 0.32, 0.25, 0.25, 0.39, 'grass');
  b.cyl(0.1, 0.05, 0.39, 0.1, 0.3, 'leaf_dark', { r2: 0, sides: 8 });
  b.box(-0.18, -0.15, 0.39, -0.02, 0.0, 0.52, 'white');
  b.pyramid(-0.19, -0.16, -0.01, 0.01, 0.52, 0.08, 'roof_red');
}

export function bookshelf(b, w, rand) {
  b.box(-w / 2, -0.2, 0, -w / 2 + 0.04, 0.2, 1.7, 'wood_dark');
  b.box(w / 2 - 0.04, -0.2, 0, w / 2, 0.2, 1.7, 'wood_dark');
  const books = ['book_red', 'book_blue', 'book_cream', 'book_green', 'book_yellow', 'book_navy'];
  for (let k = 0; k < 4; k++) {
    const z = 0.35 + k * 0.42;
    b.box(-w / 2, -0.2, z - 0.03, w / 2, 0.2, z, 'wood_dark');
    let x = -w / 2 + 0.06;
    while (x < w / 2 - 0.12) {
      const t = 0.05 + rand() * 0.06;
      b.box(x, -0.12, z, x + t, 0.14, z + 0.18 + rand() * 0.14, books[Math.floor(rand() * books.length)]);
      x += t + 0.01;
    }
  }
}

export function wallArt(b, w, h, palette) {
  b.box(-w / 2, -0.04, 0, w / 2, 0, h, 'wood_dark');
  b.box(-w / 2 + 0.06, -0.05, 0.06, w / 2 - 0.06, -0.04, h - 0.06, palette[0]);
  b.box(-w / 2 + 0.06, -0.055, 0.06, w / 2 - 0.06, -0.05, h * 0.45, palette[1]);
  b.box(-w * 0.1, -0.06, h * 0.45, w * 0.25, -0.055, h * 0.7, palette[2]);
}

export function lounger(b) {
  b.box(-0.35, -0.95, 0.22, 0.35, 0.95, 0.3, 'wood');
  b.box(-0.31, -0.9, 0.3, 0.31, 0.45, 0.38, 'lounger');
  b.extrude([[0.4, 0.3], [0.48, 0.3], [0.95, 0.85], [0.87, 0.9]], 'x', -0.31, 0.31, 'lounger');
  for (const [x, y] of [[-0.28, -0.8], [0.28, -0.8], [-0.28, 0.8], [0.28, 0.8]]) b.box(x - 0.03, y - 0.03, 0, x + 0.03, y + 0.03, 0.22, 'wood_dark');
}
