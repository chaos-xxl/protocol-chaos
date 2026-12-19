// 内置物件库：常见的东西我们先做好，用户的模型只写库里没有的（地标、少见的物件）。
// 每个函数在当前坐标系里画，原点在物件底面中心，正面朝 -y。尺寸参考早先的 Blender 宣传版，
// 小物件按像素画的习惯放大了一些，免得只剩几个像素。
import { hash, rng } from './rng.js';
import { norm } from './geom.js';

// ---------------------------------------------------------------- 植物

// 圆冠、柏树和松树原本不从种植用的 rand 取数。用已有的树高、物件号和世界种子单独决定枝形，
// 其余植物仍按原来的次数取数，下一棵树的位置不会跟着变。
const crownRand = (b, h) => rng(hash(b.obj, Math.round(h * 1000), 17, b.seed));

/** 向外挑起的侧枝。叶团遮住细的一头，靠树干的一头略粗。 */
function branch(b, a, d, z, top, w, mat = 'trunk') {
  b.at(0, 0, z, a * 180 / Math.PI, () => {
    const h = top - z;
    b.extrude([[-w, 0], [w, 0], [d + w * 0.45, h], [d - w * 0.45, h]], 'y', -w * 0.68, w * 0.68, mat);
  });
}

// 叶团用起伏的经纬线封起来，四周粗，顶上留一点光。贴近看也能分清树叶、细枝和树荫。
function clump(b, rand, x, y, z, r, mat, tall = 0.84, small = false) {
  const segs = small ? 6 : 8, rings = small ? 4 : 5, ph = rand() * Math.PI * 2;
  const m = b.mat(mat);
  const ring = (j) => {
    const t = Math.PI * j / rings, q = Math.sin(t), nz = Math.cos(t);
    return Array.from({ length: segs }, (_, i) => {
      const a = i / segs * Math.PI * 2, nx = Math.cos(a) * q, ny = Math.sin(a) * q;
      const d = r * (1 + q * (0.082 * Math.cos(a * 3 + ph + nz) + 0.111 * Math.sin(5 * a + 2 * t + ph)));
      const p = [x + nx * d * 1.08, y + ny * d, z + r * tall * (nz + 0.11 * Math.sin(ph + 3 * a) * q)];
      return { p, n: norm([nx / 1.08, ny, nz / tall + 0.10]) };
    });
  };
  let prev = ring(0);
  for (let j = 1; j <= rings; j++) {
    const row = ring(j);
    for (let i = 0; i < segs; i++) {
      const k = (i + 1) % segs, a = prev[i], d = row[i], c = row[k], e = prev[k];
      if (j > 1) b.tri(a.p, d.p, e.p, m, a.n, d.n, e.n);
      if (j < rings) b.tri(e.p, d.p, c.p, m, e.n, d.n, c.n);
    }
    prev = row;
  }
}

/** 侧枝沿树干螺旋向上，受光面长小簇，背光面留出缺口。 */
export function tree(b, h = 2.4, spread = 1.0, flowers = null) {
  const rand = crownRand(b, h), tau = Math.PI * 2, lean = rand() * tau, start = rand() * tau;
  const colors = flowers ? ['petal_shade', 'blossom', 'blossom_light', 'petal_tip'] :
    ['crown_shade', 'crown', 'crown_light', 'leaf_tip'];
  const bend = spread * (0.08 + 0.09 * rand()), crown = spread * (0.97 + 0.12 * rand());
  b.cyl(0, 0, 0, 0.127 * spread, h * 0.55, 'trunk', { r2: 0.073 * spread, sides: 8 });
  branch(b, lean, bend * 1.2, h * 0.37, h * 0.83, 0.073 * spread);
  for (let i = 0; i < 4; i++) branch(b, lean + i * 1.57, (0.22 + 0.13 * rand()) * spread, h * 0.09, 0.035, 0.066 * spread);
  for (let j = 0; j < 7; j++) {
    // 花树沿用原先六根枝条各三次取数，免得后面的花草换了位置。
    const next = flowers && j < 6 ? flowers : rand, k = j / 6;
    const a = start + 2.4 * j + next() * 0.58, d = crown * (j === 6 ? 0.145 : 0.7 - 0.33 * k);
    const r = (0.362 + 0.096 * next() + 0.083 * k) * crown;
    const x = bend * k * Math.cos(lean) + d * Math.cos(a), y = bend * k * Math.sin(lean) + d * Math.sin(a);
    const z = h * (0.575 + 0.4 * k + 0.074 * next()), color = j < 1 ? 0 : j < 5 ? 1 : 2;
    branch(b, a, d * 0.89, h * (0.23 + 0.055 * j), z, 0.068 * spread);
    clump(b, rand, x, y, z - 0.1 * r, r, colors[color]);
    for (let q = 0; q < 3; q++) {
      const angle = a + 1.95 * q + rand() * 0.45, dist = r * (0.61 + 0.28 * rand());
      clump(b, rand, x + dist * Math.cos(angle), y + dist * Math.sin(angle), z + r * (0.25 + rand() * 0.22),
        r * (q === 1 ? 0.49 + 0.21 * rand() : 0.31 + 0.24 * rand()),
        colors[Math.min(2, color + (q === 1 ? 1 : 0))], 0.72 + 0.25 * rand(), true);
    }
    for (let q = 0; q < 12; q++) {
      const dir = tau * rand(), rise = 0.1 + 0.86 * rand(), dist = Math.sqrt(1 - rise * rise) * r * 1.04;
      const x0 = x + dist * Math.cos(dir), y0 = y + dist * Math.sin(dir), z0 = z + r * rise * 0.74;
      const angle = dir + 0.88 * rand(), w = (0.032 + rand() * 0.033) * crown, l = (0.086 + rand() * 0.1) * crown;
      const dx = Math.cos(angle), dy = Math.sin(angle), mx = x0 + dx * l * 0.5, my = y0 + dy * l * 0.5;
      const top = z0 + 0.067 * rand() * crown;
      b.quad([x0, y0, z0 - 0.021], [mx - dy * w, my + dx * w, top + 0.024],
        [x0 + l * dx, y0 + l * dy, top], [mx + dy * w, my - dx * w, top + 0.024],
        colors[q < (flowers ? 8 : 3) ? 3 : 2], norm([dx * 0.46, dy * 0.46, 1]));
    }
  }
  for (let i = 0; i < 4; i++) {
    const a = i * 2.4 + lean, d = (0.19 + 0.11 * rand()) * spread;
    clump(b, rand, Math.cos(a) * d, Math.sin(a) * d, 0.10 * spread, (0.12 + rand() * 0.07) * spread, i % 2 ? 'leaf' : 'moss', 1, true);
  }
}

/** 几种树：round 圆冠（默认）、cypress 柏树（细高）、blossom 开花的树、birch 白桦。 */
export function treeOf(b, kind, h = 2.4, spread = 1.0, rand = rng(1)) {
  if (kind === 'cypress') {
    const shape = crownRand(b, h);
    b.cyl(0, 0, 0, 0.08, h * 0.53, 'trunk', { r2: 0.046, sides: 6 });
    for (let k = 0; k < 5; k++) {
      const a = k * 2.4 + shape(), d = (k === 4 ? 0.034 : 0.09) * spread;
      b.sphere(d * Math.cos(a), d * Math.sin(a), h * (0.36 + k * 0.134), spread * (0.34 - k * 0.048),
        k % 2 ? 'leaf_dark' : 'cypress', { sz: 1.55 + shape() * 0.3, segs: 8, rings: 5 });
    }
    return;
  }
  if (kind === 'birch') {
    const shape = crownRand(b, h);
    b.cyl(0, 0, 0, 0.08, h * 0.88, 'birch', { r2: 0.032, sides: 7 });
    for (let k = 0; k < 4; k++) {
      const u = rand(), a = k * 1.7 + u, d = (0.28 + 0.12 * u) * spread, z = h * (0.62 + 0.1 * k);
      branch(b, a, d, h * (0.32 + k * 0.11), z, 0.047 * spread, 'birch');
      const x = Math.cos(a) * d, y = Math.sin(a) * d, r = spread * (0.33 + 0.08 * u);
      clump(b, shape, x, y, z, r, k % 2 ? 'leaf_light' : 'leaf', 1.22);
      clump(b, shape, x * 1.6, y * 1.6, z - 0.28 * r, r * 0.61, 'crown_light', 1.06, true);
    }
    return;
  }
  if (kind === 'blossom') return tree(b, h, spread, rand);
  tree(b, h, spread);
}

/** 柳条从四散的枝梢垂下来，末端变窄；叶子沿弯下来的茎两边错开。 */
export function willow(b, h, rand) {
  const shape = crownRand(b, h);
  b.cyl(0, 0, 0, 0.16, h * 0.71, 'trunk', { r2: 0.08, sides: 8 });
  clump(b, shape, 0, 0, h * 0.88, 0.74, 'willow', 0.68);
  for (let i = 0; i < 6; i++) {
    const a = i * 1.047 + 0.28 * shape(), d = 0.56 + 0.16 * shape(), z = h * (0.73 + 0.13 * shape());
    branch(b, a, d, h * 0.38, z, 0.096);
    clump(b, shape, Math.cos(a) * d, Math.sin(a) * d, z, 0.53 + 0.11 * shape(), i % 2 ? 'willow' : 'crown', 0.69);
  }
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2 + rand() * 0.2, r = 0.84 + rand() * 0.24, len = 1.2 + rand() * 0.94;
    const dir = shape() * 0.27 - 0.135;
    const pos = t => [r * (0.74 + 0.51 * Math.sin(t * 2.42)), dir * t, h * 0.82 - len * t * t];
    b.at(0, 0, 0, a * 180 / Math.PI, () => {
      for (let j = 0; j < 10; j++) {
        const t = j / 10, [x, y, z] = pos(t), [u, v, w] = pos(t + 0.1), width = 0.047 - t * 0.031;
        const n = norm([t + 0.31, 0, 1.05 - t]);
        b.quad([x, y - width, z], [x, y + width, z], [u, v + width, w], [u, v - width, w], 'willow', n);
        for (const s of [-1, 1]) {
          const d = 0.069 + 0.092 * shape(), top = z - 0.082 * t;
          b.tri([x, y, z], [x + 0.064, y + s * d, top - 0.13], [u + 0.059, v + s * d * 0.37, w - 0.25],
            (j + i) % 3 ? 'willow' : 'crown_light', norm([0.7, s * 0.37, 0.52]));
        }
      }
    });
  }
}

export function pine(b, h = 1.8, snowy = true) {
  const shape = crownRand(b, h), lean = (shape() - 0.5) * 0.08 * h;
  b.cyl(0, 0, 0, 0.07, h * 0.45, 'trunk', { r2: 0.044, sides: 6 });
  b.firStarts?.push(b.M.length);
  for (let k = 0; k < 3; k++) {
    const r = h * (0.34 - k * 0.08), z = h * (0.18 + k * 0.24), start = shape() * Math.PI;
    const top = [lean * (k + 1) / 3, 0, z + h * 0.4], rim = [];
    // 松枝一长一短，雪沿着枝尖往下搭，树顶露出一点弯。
    for (let i = 0; i < 12; i++) {
      const a = start + i * Math.PI / 6, d = r * (i % 2 ? 0.738 : 0.98) * (0.93 + 0.16 * shape());
      rim.push([lean * k / 3 + Math.cos(a) * d, Math.sin(a) * d, z + h * ((i % 2) * 0.055 + shape() * 0.035)]);
    }
    const cap = rim.map(([x, y, z], i) => {
      const t = (i % 2 ? 0.52 : 0.59) + shape() * 0.13;
      return [top[0] + (x - top[0]) * t, y * t, top[2] + (z - top[2]) * t];
    });
    for (let i = 0; i < rim.length; i++) {
      const j = (i + 1) % rim.length, a = start + (i + 0.5) * Math.PI / 6;
      const n = norm([Math.cos(a), Math.sin(a), r / (h * 0.4)]);
      if (snowy) {
        b.quad(rim[i], rim[j], cap[j], cap[i], 'pine', n);
        b.tri(cap[i], cap[j], top, 'snow_cap', n);
      } else {
        b.quad(rim[i], rim[j], cap[j], cap[i], 'pine', n);
        b.tri(cap[i], cap[j], top, k === 2 ? 'pine_tip' : 'pine', n);
      }
      // 向下搭的针叶簇，错开每层锥体的直边。
      if (i % 2 === 0) {
        const [x, y, base] = rim[i], dx = Math.cos(a), dy = Math.sin(a);
        const l = [x - dy * r * 0.22, y + dx * r * 0.22, base + 0.07 * h];
        const right = [x + dy * r * 0.19, y - dx * r * 0.19, base + 0.055 * h];
        const tip = [x + dx * r * 0.12, y + dy * r * 0.12, base - h * 0.027];
        const col = k === 0 && i % 4 === 0 ? 'crown_shade' : 'pine';
        b.tri(cap[i], l, tip, col, n);
        b.tri(cap[i], tip, right, col, n);
      }
    }
  }
}

export function bush(b, r = 0.3, n = 4, rand) {
  let a = 0;
  for (let k = 0; k < n; k++) {
    a = (k / n) * Math.PI * 2 + rand() * 0.87;
    const z = r * (0.48 + rand() * 0.48), size = r * (0.62 + rand() * 0.32);
    b.sphere(Math.cos(a) * r * 0.61, Math.sin(a) * r * 0.61, z, size, k % 2 ? 'leaf' : 'leaf_dark', { sz: 0.89, segs: 7, rings: 5 });
  }
  b.sphere(0.25 * r * Math.cos(a), 0.25 * r * Math.sin(a), r * 1.13, r * 0.72, 'leaf_light', { segs: 7, rings: 5 });
  b.sphere(-0.59 * r * Math.cos(a), -0.59 * r * Math.sin(a), r * 1.27, r * 0.44, 'leaf', { segs: 6, rings: 4 });
}

/** 五瓣小花，花心凸起，几片叶子从下方托住。 */
export function bloom(b, x, y, z, r, mat) {
  const pt = (a, d, h) => [x + Math.cos(a) * r * d, y + Math.sin(a) * r * d, z + h * r];
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 0.4;
    b.quad([x, y, z], pt(a - 0.55, 0.75, 0.29), pt(a, 1, 0.53), pt(a + 0.55, 0.75, 0.29), mat,
      norm([-Math.cos(a) * 0.44, -Math.sin(a) * 0.44, 1]));
    if (i % 2 === 0) b.tri(pt(a - 1.2, 0.35, -1), pt(a, 1.27, -0.2), pt(a + 1.2, 0.35, -1), 'leaf_dark', [0, 0, 1]);
  }
  b.cyl(x, y, z, 0.34 * r, r * 0.38, mat === 'flower_yellow' ? 'flower_red' : 'flower_yellow', { r2: 0.24 * r, sides: 5 });
}

/** 盆栽。kind：bush 灌木、monstera 龟背竹、snake 虎尾兰、flower 开花的。 */
export function potted(b, kind = 'bush', s = 1.2, rand, pot = 'pot') {
  b.at(0, 0, 0, { scale: s }, () => {
    b.cyl(0, 0, 0, 0.15, 0.26, pot, { r2: 0.19, sides: 12 });
    b.cyl(0, 0, 0.21, 0.198, 0.05, pot, { sides: 12 });
    b.cyl(0, 0, 0.26, 0.17, 0.02, 'soil_c', { sides: 12 });
    if (kind === 'monstera') {
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + rand() * 0.4, d = 0.18 + rand() * 0.08;
        const z = 0.5 + rand() * 0.35;
        branch(b, a, d, 0.26, z, 0.013, 'leaf_dark');
        b.at(0, 0, z, a * 180 / Math.PI, () => {
          // 凹进叶缘的小缺口，叶尖低于叶脊。
          for (const side of [-1, 1]) {
            const rib = [d - 0.06, 0, 0.03], tip = [d + 0.22, 0, -0.1];
            const n = norm([0.28, 0.4 * side, 1]), mat = k % 2 ? 'leaf_dark' : 'leaf';
            b.quad([d - 0.16, 0, 0], [d - 0.08, side * 0.15, -0.03], [d + 0.06, side * 0.17, -0.05], rib, mat, n);
            b.quad(rib, [d + 0.02, side * 0.08, -0.017], [d + 0.14, side * 0.11, -0.06], tip, mat, n);
          }
        });
      }
    } else if (kind === 'snake') {
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2, d = 0.07;
        const h = 0.45 + rand() * 0.25;
        b.at(0, 0, 0.26, a * 180 / Math.PI, () => {
          const tip = [d + 0.09, 0, h];
          for (const side of [-1, 1]) b.quad([d, 0, 0], [d, side * 0.046, h * 0.29], tip, [d + 0.06, 0, h * 0.5],
            side > 0 ? 'leaf' : 'leaf_dark', norm([1, side * 0.5, 0.1]));
        });
      }
    } else {
      b.at(0, 0, 0.24, () => bush(b, 0.2, 4, rand));
      if (kind === 'flower') for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        bloom(b, Math.cos(a) * 0.13, Math.sin(a) * 0.13, 0.55 + rand() * 0.08, 0.077, ['flower_pink', 'flower_yellow', 'flower_white'][k % 3]);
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

// 两端落在指定的三维点上，给车架、脚架和船上的栏杆用。
function rod(b, [x, y, z], [u, v, h], w, mat) {
  const d = Math.hypot(u - x, v - y), len = Math.hypot(d, h - z);
  if (len < 0.0001) return;
  const a = (h - z) * w / len, s = d * w / len;
  b.at(x, y, z, Math.atan2(v - y, u - x) * 180 / Math.PI, () => {
    b.extrude([[-a, s], [a, -s], [d + a, h - z - s], [d - a, h - z + s]], 'y', -w, w, mat);
  });
}

// 从侧面看见的空心圈。轮胎、轮辋和救生圈共用。
function hoop(b, x, y, z, r, w, depth, mat) {
  const point = (i, radius) => [x + radius * Math.cos(i * Math.PI / 12), z + radius * Math.sin(i * Math.PI / 12)];
  for (let i = 0; i < 24; i++) b.extrude([point(i, r - w), point(i, r), point(i + 1, r), point(i + 1, r - w)],
    'y', y - depth, y + depth, typeof mat === 'string' ? mat : mat(i));
}

export function bike(b, rack = false) {
  const frame = rack ? 'teal' : 'bike';
  for (const x of [-0.54, 0.54]) {
    hoop(b, x, 0, 0.35, 0.353, 0.048, 0.035, 'bc_black');
    hoop(b, x, 0, 0.35, 0.31, 0.025, 0.032, 'cream');
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      rod(b, [x, 0, 0.35], [x + 0.29 * Math.cos(a), 0, 0.35 + 0.29 * Math.sin(a)], 0.007, 'metal_light');
    }
    b.cylY(-0.066, 0.066, x, 0.35, 0.043, 'metal_dark', { sides: 8 });
  }
  const tube = (x, z, u, v, y = 0, w = 0.027, m = frame) => rod(b, [x, y, z], [u, y, v], w, m);
  for (const y of [-0.057, 0.057]) {
    tube(-0.54, 0.35, -0.21, 0.83, y, 0.02);
    tube(-0.54, 0.35, -0.02, 0.29, y, 0.021);
    tube(0.54, 0.35, 0.34, 0.98, y);
  }
  tube(-0.02, 0.29, -0.26, 0.91);
  tube(-0.02, 0.29, 0.39, 0.81);
  tube(-0.22, 0.81, 0.38, 0.81);
  tube(-0.24, 0.86, -0.29, 1, 0, 0.026, 'metal_light');
  tube(0.34, 0.91, 0.30, 1.08, 0, 0.024, 'metal_light');
  b.sphere(-0.3, 0, 1.01, 0.128, 'wood_dark', { sx: 1.16, sy: 0.68, sz: 0.37, segs: 10, rings: 4 });
  b.cylY(-0.246, 0.246, 0.30, 1.08, 0.025, 'metal_dark', { sides: 7 });
  for (const y of [-0.27, 0.27]) b.cylY(y - 0.075, y + 0.075, 0.30, 1.08, 0.033, 'wood_dark', { sides: 7 });
  b.sphere(0.33, -0.145, 1.105, 0.048, 'gold', { segs: 7, rings: 4 });
  b.cylY(-0.105, 0.075, -0.02, 0.29, 0.087, 'metal_dark', { sides: 12 });
  tube(-0.02, 0.29, 0.12, 0.20, -0.10, 0.018, 'metal_light');
  b.box(0.06, -0.18, 0.17, 0.18, -0.09, 0.20, 'metal_dark');
  rod(b, [-0.02, 0, 0.3], [-0.25, 0.18, -0.01], 0.019, 'metal_dark');
  if (rack) for (const x of [-0.51, 0.52]) {
    b.box(x - 0.024, -0.39, 0.41 + x * 0.054, x + 0.024, 0.022, 0.45 + x * 0.054, 'metal_dark');
    b.box(x - 0.024, -0.25, 0.425 + x * 0.054, x + 0.024, -0.216, 0.925, 'metal_dark');
  }
}

// 保持车和板各自的来源。板竖在车左侧，扣带绕过板底的两个托架。
export function rackedBoard(b) {
  const shape = [[-1.35, -0.14], [-1.3, -0.21], [-0.89, -0.25], [-0.3, -0.277], [0.36, -0.27],
    [0.89, -0.23], [1.14, -0.18], [1.3, -0.105], [1.366, -0.044], [1.38, 0]];
  const points = arr => arr.map(([x, h]) => [x, 0.696 + h + x * 0.054]);
  b.extrude(points([...shape, ...shape.slice(0, -1).reverse().map(([x, h]) => [x, -h])]),
    'y', -0.37, -0.266, 'surf', { side: 'teal' });
  const stripe = (arr, mat, y = -0.374) => b.extrude(points(arr), 'y', y, y + 0.004, mat);
  stripe([[-1.31, -0.01], [1.35, -0.01], [1.35, 0.01], [-1.31, 0.01]], 'wood_dark');
  stripe([[-1.34, -0.114], [-1.3, -0.201], [-1.16, -0.21], [-1.01, 0.232], [-1.31, 0.2], [-1.34, 0.12]], 'surf_stripe', -0.379);
  stripe([[-1.08, -0.216], [-1, -0.223], [-0.84, 0.237], [-0.927, 0.239]], 'surf_stripe', -0.379);
  stripe([[-0.948, -0.229], [-0.891, -0.23], [-0.728, 0.239], [-0.79, 0.239]], 'teal', -0.379);
  stripe([[0.854, 0.058], [1.13, 0.081], [0.82, 0.136]], 'teal');
  for (const x of [-0.51, 0.52]) {
    const z = 0.696 + x * 0.054;
    b.box(x - 0.024, -0.403, z - 0.287, x + 0.024, -0.382, z + 0.288, 'metal_dark');
    for (const u of [z - 0.29, z + 0.27]) b.box(x - 0.024, -0.403, u, x + 0.024, -0.25, u + 0.03, 'metal_dark');
    b.box(x - 0.03, -0.412, z - 0.172, x + 0.03, -0.396, z - 0.094, 'cream');
  }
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
  // 窗套贴在原墙外，台面仍到原来的外沿，给花箱留位。
  b.at(cx, -0.045, cz - 0.04, () => b.facade(w + 0.12, 0.11, h + 0.12, frame, {
    bays: 1, back: false, trim: frame, glass: lit ? 'glass_warm' : 'glass',
  }));
  b.box(cx - w / 2 - 0.1, -0.14, cz - 0.08, cx + w / 2 + 0.1, 0.01, cz, sill);
}

/** 贴在外墙上的门，顶上留一扇气窗，门槛和把手不伸进房间。 */
export function entryDoor(b, w, h, frame = 'frame_dark', glass = 'glass_warm') {
  b.at(0, -0.048, 0, () => b.facade(w, 0.1, h, frame, { bays: 1, panes: 2, back: false, trim: frame, glass }));
  b.box(-w * 0.46, -0.105, 0.06, w * 0.46, -0.07, h * 0.17, frame);
  for (const s of [-1, 1]) b.box(w * 0.095 * s - 0.018, -0.119, h * 0.4, w * 0.095 * s + 0.018, -0.072, h * 0.59, 'gold');
}

export function flowerBox(b, cx, cz, w, rand) {
  b.box(cx - w / 2, -0.32, cz - 0.24, cx + w / 2, -0.04, cz, 'wood_dark');
  for (let k = 0; k < 4; k++) b.sphere(cx - w / 2 + 0.12 + k * (w - 0.24) / 3, -0.18, cz + 0.04, 0.11, k % 2 ? 'leaf' : 'leaf_dark', { segs: 8, rings: 5 });
  for (let k = 0; k < 3; k++) bloom(b, cx - w / 3 + k * w / 3, -0.24, cz + 0.15, 0.085, ['flower_pink', 'flower_red', 'flower_yellow'][(k + Math.floor(rand() * 3)) % 3]);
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

export function curtain(b, w, h) {
  b.cylX(-w * 0.61, w * 0.61, 0, h, 0.022, 'wood_dark', { sides: 8 });
  // 前后错开的褶子，边缘内收，露出窗框。
  for (let i = 0; i < 5; i++) {
    const x = w * (i - 2) / 5, y = i % 2 ? 0.027 : -0.027;
    b.cyl(x, y, 0.048 + (i % 2) * 0.019, w * 0.16, h - 0.103, i % 2 ? 'curtain_fold' : 'curtain', { sides: 8, r2: w * 0.122 });
    b.box(x - 0.022, -0.023, h - 0.082, x + 0.022, 0.023, h + 0.027, 'cream');
  }
}

// 陶杯，耳朵和杯口留出空隙。咖啡台和野餐都用。
function cup(b, x, y, z, body, full = false) {
  b.cyl(x, y, z, 0.046, 0.081, body, { r2: 0.063, sides: 14 });
  b.cyl(x, y, z + 0.081, 0.057, 0.002, full ? 'wood_dark' : 'metal_light', { sides: 14 });
  if (full) {
    b.cyl(x + 0.006, y, z + 0.083, 0.038, 0.002, 'wood_light', { sides: 12 });
    b.cyl(x + 0.009, y, z + 0.085, 0.022, 0.002, 'cream', { sides: 10 });
  }
  let p = [x + 0.047, y, z + 0.015];
  for (let j = 0; j <= 6; j++) {
    const a = j * Math.PI / 6, q = [x + 0.058 + 0.032 * Math.sin(a), y, z + 0.043 - 0.027 * Math.cos(a)];
    rod(b, p, q, 0.007, body);
    p = q;
  }
}

export function espresso(b) {
  // 把台下的接水盘和上半截冲煮头分开，杯子放得进去。表盘、手柄和蒸汽管从店外也能认出。
  b.box(-0.286, -0.356, 0, 0.286, 0.186, 0.047, 'bc_black');
  b.box(-0.29, -0.357, 0.047, 0.29, 0.184, 0.066, 'metal_light');
  for (let j = 0; j < 12; j++) {
    const x = -0.23 + j * 0.04;
    b.box(x, -0.34, 0.066, x + 0.022, -0.105, 0.072, 'metal_dark');
  }
  b.box(-0.274, -0.093, 0.066, 0.274, 0.19, 0.49, 'teal');
  b.box(-0.243, -0.109, 0.066, 0.243, -0.092, 0.396, 'metal_light');
  b.box(-0.294, -0.272, 0.346, 0.294, 0.19, 0.544, 'teal');
  b.box(-0.295, -0.28, 0.347, 0.295, -0.269, 0.372, 'gold');
  b.box(-0.299, -0.28, 0.543, 0.299, 0.191, 0.565, 'metal_light');
  for (const [y, r, mat] of [[-0.29, 0.078, 'gold'], [-0.296, 0.065, 'ceramic']])
    b.cylY(y, -0.264, -0.176, 0.451, r, mat, { sides: 20 });
  for (let j = -2; j <= 2; j++) {
    const t = j * 0.8;
    b.cylY(-0.299, -0.296, -0.176 + 0.052 * Math.sin(t), 0.451 + 0.052 * Math.cos(t), 0.006, 'bc_black', { sides: 6 });
  }
  rod(b, [-0.176, -0.3, 0.448], [-0.15, -0.3, 0.48], 0.005, 'surf_stripe');
  for (const x of [-0.021, 0.059, 0.139]) b.cylY(-0.285, -0.272, x, 0.443, 0.022, x < 0 ? 'surf_stripe' : 'ceramic', { sides: 10 });
  b.cylY(-0.328, -0.273, 0.234, 0.46, 0.038, 'wood_dark');
  b.cyl(-0.035, -0.228, 0.285, 0.079, 0.061, 'metal_light');
  b.cyl(-0.035, -0.228, 0.26, 0.069, 0.026, 'metal_dark');
  b.cyl(-0.035, -0.228, 0.226, 0.02, 0.035, 'gold');
  rod(b, [-0.035, -0.255, 0.285], [0.027, -0.351, 0.286], 0.014, 'metal_light');
  rod(b, [0.022, -0.343, 0.286], [0.105, -0.482, 0.296], 0.025, 'wood_dark');
  rod(b, [0.205, -0.199, 0.35], [0.25, -0.24, 0.198], 0.012, 'metal_light');
  rod(b, [0.25, -0.24, 0.2], [0.225, -0.29, 0.128], 0.011, 'metal_dark');
  for (const x of [-0.152, 0.051]) cup(b, x, -0.091, 0.565, 'ceramic');
  cup(b, -0.035, -0.228, 0.072, 'ceramic', true);
}

export function camera(b) {
  // 银顶、取景器、两道调焦环和偏心的镜面反光，桌上和脚架上用同一台机身。
  b.box(-0.21, -0.08, 0, 0.21, 0.08, 0.225, 'bc_black');
  b.box(-0.21, -0.08, 0.225, 0.21, 0.08, 0.264, 'metal_light');
  b.box(0.12, -0.132, 0.008, 0.225, 0.08, 0.24, 'wood_dark');
  b.extrude([[-0.124, 0.255], [0.055, 0.255], [0.014, 0.324], [-0.087, 0.324]], 'y', -0.067, 0.088, 'metal_light');
  b.box(-0.085, -0.075, 0.275, 0.016, -0.066, 0.303, 'black');
  b.box(-0.18, 0.08, 0.035, 0.085, 0.09, 0.196, 'lens');
  b.cylY(-0.30, -0.08, -0.03, 0.13, 0.10, 'black', { sides: 16 });
  for (const [y, r, m] of [[-0.117, 0.112, 'metal_light'], [-0.195, 0.108, 'bc_black'], [-0.238, 0.106, 'metal_light'], [-0.287, 0.105, 'bc_black']])
    b.cylY(y, y + 0.018, -0.03, 0.13, r, m, { sides: 16 });
  b.cylY(-0.306, -0.30, -0.03, 0.13, 0.078, 'lens', { sides: 16 });
  b.cylY(-0.309, -0.306, -0.033, 0.13, 0.047, 'black');
  b.cylY(-0.31, -0.306, -0.068, 0.167, 0.015, 'metal_light', { sides: 8 });
  b.cylY(-0.096, -0.08, 0.092, 0.191, 0.016, 'toy_red', { sides: 8 });
  for (const x of [-0.157, 0.12]) b.cyl(x, 0.01, 0.264, 0.04, 0.022, 'metal_dark', { sides: 12 });
  b.cyl(0.12, 0.01, 0.286, 0.025, 0.012, 'surf_stripe', { sides: 8 });
}

// 两只宠物都朝 +x。近看时留出眼睛里的高光、趾头、软垫和脸颊。只认明确给出的毛色。
const coats = { ginger: 'cat_orange', tan: 'dog_tan', white: 'dog_white', black: 'fur_black', grey: 'cat_grey' };
const pet = b => (x, y, z, r, mat, sx = 1, sy = 1, sz = 1, detail = 7) =>
  b.sphere(x, y, z, r, mat, { sx, sy, sz, segs: detail, rings: Math.ceil(detail * 0.62) });

// 一整条弯尾，截面沿曲线转，末梢收圆。
function tail(b, points, color) {
  let prev;
  for (let i = 0; i < points.length; i++) {
    const [x, y, z, r] = points[i], a = points[i - 1] || points[i], c = points[i + 1] || points[i];
    const [u, v, w] = norm([c[0] - a[0], c[1] - a[1], c[2] - a[2]]), d = Math.hypot(u, v) || 1;
    const ring = [];
    for (let j = 0; j < 8; j++) {
      const ax = Math.cos(j * Math.PI * 0.25), az = Math.sin(j * Math.PI * 0.25);
      const n = [(-v * ax - u * w * az) / d, (u * ax - v * w * az) / d, d * az];
      ring.push({ p: [x + n[0] * r, y + n[1] * r, z + n[2] * r], n });
    }
    if (prev) for (let j = 0; j < 8; j++) {
      const k = (j + 1) % 8, m = color(i), a = prev[j], d = prev[k], e = ring[j], c = ring[k];
      b.tri(a.p, d.p, c.p, m, a.n, d.n, c.n);
      b.tri(a.p, c.p, e.p, m, a.n, c.n, e.n);
    }
    prev = ring;
    if (i === points.length - 1) b.sphere(x, y, z, r, color(i), { segs: 8, rings: 4 });
  }
}

export function dog(b, color = 'tan') {
  const ball = pet(b), coat = coats[color] || 'dog_tan';
  const dark = color === 'black', shade = dark ? 'dog_dark' : 'fur_russet', muzzle = dark ? 'fur_smoke' : 'dog_white';
  ball(-0.055, 0, 0.214, 0.314, coat, 1.5, 0.75, 0.63, 12);
  ball(0.246, 0, 0.274, 0.256, coat, 0.96, 0.89, 1.03, 11);
  ball(0.405, 0, 0.254, 0.157, muzzle, 0.74, 1, 1);
  // 胸前红陶色的项圈和黄铜吊牌。
  b.cyl(0.333, 0, 0.375, 0.206, 0.067, 'surf_stripe', { r2: 0.192, sides: 14 });
  b.cylX(0.529, 0.546, 0, 0.35, 0.049, 'gold', { sides: 9 });
  ball(0.435, 0, 0.569, 0.237, coat, 1.03, 1, 0.97, 14);
  for (const s of [-1, 1]) {
    ball(-0.314, 0.151 * s, 0.146, 0.168, coat, 1.14, 0.73, 0.78);
    ball(0.407, 0.137 * s, 0.082, 0.083, coat, 2.38, 1.06, 0.94);
    ball(0.604, 0.151 * s, 0.068, 0.076, muzzle, 1.41, 1.07, 0.82);
    for (let i = -1; i <= 1; i++) ball(0.68, 0.151 * s + 0.038 * i, 0.053, 0.028, muzzle, 1.21, 0.92, 0.88, 6);
    b.extrude([[0.064 * s, 0.72], [0.19 * s, 0.907], [0.216 * s, 0.632]], 'x', 0.318, 0.451, coat);
    b.tri([0.454, 0.109 * s, 0.737], [0.454, 0.18 * s, 0.859], [0.454, 0.188 * s, 0.714], shade, [1, 0, 0]);
    ball(0.646, 0.056 * s, 0.50, 0.099, muzzle, 1.27, 0.94, 0.82, 10);
    ball(0.629, 0.113 * s, 0.61, 0.034, 'fur_eyes', 0.83, 1, 1.15, 10);
    ball(0.649, 0.126 * s, 0.627, 0.011, 'white');
    ball(0.605, 0.118 * s, 0.674, 0.022, dark ? 'fur_smoke' : 'dog_white', 0.55, 1.45, 0.69);
  }
  ball(0.757, 0, 0.541, 0.05, 'fur_eyes', 0.84, 1.22, 0.87, 10);
  ball(0.729, 0, 0.436, 0.035, 'fur_ear', 0.91, 1.19, 1.35);
  tail(b, [[-0.37, 0, 0.22, 0.066], [-0.51, 0.02, 0.25, 0.069], [-0.6, 0.048, 0.35, 0.077],
    [-0.56, 0.083, 0.465, 0.082], [-0.44, 0.11, 0.50, 0.075], [-0.334, 0.117, 0.449, 0.046]], i => i < 5 ? coat : muzzle);
}

export function cat(b, color = 'ginger') {
  const ball = pet(b), coat = coats[color] || (color === 'cat_grey' ? color : 'cat_orange');
  const dark = color === 'black', stripe = dark ? 'dog_dark' : coat === 'cat_orange' ? 'fur_russet' : 'cat_grey';
  const cream = dark ? 'fur_smoke' : 'dog_white';
  ball(-0.16, 0.02, 0.172, 0.21, coat, 1.48, 0.89, 0.84, 12);
  ball(-0.28, -0.045, 0.125, 0.143, coat, 1.07, 0.98, 0.89);
  const curl = [];
  for (let k = 0; k <= 19; k++) {
    const a = k / 19 * 3.86 - 0.33;
    curl.push([-0.313 - 0.19 * Math.sin(a), -0.015 + 0.218 * Math.cos(a), 0.093 + 0.044 * Math.cos(0.8 * a), 0.049 - 0.01 * k / 19]);
  }
  tail(b, curl, k => k > 16 ? cream : k % 5 < 2 ? stripe : coat);
  for (let i = 0; i < 3; i++) {
    ball(-0.315 + i * 0.1, 0.012, 0.304 + 0.024 * Math.sin(i * 1.7), 0.038, stripe, 0.62, 2.52, 0.61);
    ball(-0.305 + i * 0.1, -0.104, 0.248 + 0.02 * Math.sin(i * 1.7), 0.036, stripe, 0.64, 0.69, 1.79);
  }
  ball(0.074, 0, 0.168, 0.121, cream, 0.91, 0.95, 1);
  ball(0.125, 0, 0.307, 0.168, coat, 0.95, 1.08, 0.94, 14);
  for (const s of [-1, 1]) {
    ball(0.082, s * 0.086, 0.098, 0.08, coat, 1.2, 0.93, 1.05);
    ball(0.16, s * 0.08, 0.055, 0.07, cream, 1.36, 0.84, 0.78);
    b.extrude([[0.035 * s, 0.39], [0.143 * s, 0.542], [0.157 * s, 0.345]], 'x', 0.061, 0.148, coat);
    b.tri([0.15, 0.076 * s, 0.405], [0.15, 0.137 * s, 0.506], [0.15, 0.132 * s, 0.38], 'fur_ear', [1, 0, 0]);
    ball(0.23, 0.044 * s, 0.256, 0.073, cream, 0.84, 1, 0.78, 10);
    if (dark) ball(0.26, 0.076 * s, 0.324, 0.029, 'gold', 0.61, 1, 1.02, 9);
    ball(dark ? 0.27 : 0.258, 0.076 * s, 0.324, 0.023, 'fur_eyes', 0.75, 0.88, 1.23, 10);
    ball(dark ? 0.286 : 0.274, 0.079 * s, 0.334, 0.008, 'white');
    ball(0.12, 0.17 * s, 0.315, 0.026, stripe, 1.7, 0.45, 0.44);
  }
  for (let i = -1; i <= 1; i++) ball(0.201, i * 0.048, 0.432, 0.022, stripe, 1.9, 0.61, 0.98);
  ball(0.294, 0, 0.271, 0.016, 'fur_nose', 0.78, 1.14, 0.85);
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

// ---------------------------------------------------------------- 换人时补的物件

/** 棕榈：往 +x 弯的树干（一节节短圆台叠起来），顶上一圈往下耷拉的叶片。lean 是树顶偏出去多少米。 */
export function palm(b, h = 3.2, rand = rng(1), { lean = 0.5 + rand() * 0.3 } = {}) {
  const trunk = (t, a) => [lean * t * t + Math.cos(a) * (0.13 - 0.04 * t), Math.sin(a) * (0.13 - 0.04 * t), h * t];
  for (let k = 0; k < 8; k++) for (let j = 0; j < 7; j++) {
    const a = j * Math.PI * 2 / 7, c = (j + 1) * Math.PI * 2 / 7, t = k / 8;
    b.quad(trunk(t, a), trunk(t, c), trunk(t + 0.125, c), trunk(t + 0.125, a), 'palm_trunk',
      norm([Math.cos((a + c) / 2), Math.sin((a + c) / 2), -2 * lean * t / h * Math.cos((a + c) / 2)]));
  }
  const top = [lean, 0, h], shape = crownRand(b, h);
  // 从中脊向两边分出斜垂的小叶，基部相连，末端留缝。
  for (let k = 0; k < 8; k++) {
    const a = k * 45 + rand() * 25, len = 1.35 + rand() * 0.35, up = k % 2 ? 0.34 : 0.16;
    b.at(lean, 0, h, a, () => {
      const curve = shape() * 0.36 - 0.18, droop = 0.68 + shape() * 0.45;
      const ridge = t => [len * t, curve * t * t, up * t * 4 * (1 - t) - t * t * droop];
      for (let j = 0; j < 9; j++) for (const side of [-1, 1]) {
        const t = j / 9, u = (j + 1) / 9;
        const tip = (v, gap) => {
          const w = 0.29 * Math.sin(Math.PI * (0.12 + 0.88 * v));
          const [x, y, z] = ridge(v);
          return [x + 0.58 * w - gap, y + side * w, z - w * (0.32 + t * 0.72)];
        };
        const n = norm([(1.88 * t - 4 * up * (1 - 2 * t)) / len, side * 0.5, 1]);
        const mat = j > 5 && k % 2 ? 'crown_light' : k % 2 ? 'leaf' : 'palm';
        if (j === 8) b.tri(ridge(t), ridge(u), tip(t, 0), mat, n);
        else b.quad(ridge(t), ridge(u), tip(u, 0.047), tip(t, 0), mat, n);
      }
    });
  }
  b.sphere(top[0], 0, top[2] - 0.05, 0.17, 'palm_trunk', { segs: 7, rings: 5 });
  for (let k = 0; k < 3; k++) b.sphere(top[0] + Math.cos(k * 2.1) * 0.13, Math.sin(k * 2.1) * 0.13, top[2] - 0.2, 0.07, 'wood_dark', { segs: 6, rings: 4 });
}

export function surfboard(b) {
  b.extrude([[-0.2, 0], [0.2, 0], [0.24, 1.2], [0.18, 1.7], [0, 1.95], [-0.18, 1.7], [-0.24, 1.2]], 'y', -0.04, 0.04, 'surf');
  b.box(-0.03, -0.045, 0.1, 0.03, 0.045, 1.8, 'surf_stripe');
}

export function tent(b) {
  // 外帐沿中脊向两边垂下。入口留空，里面有铺盖和卷起的睡袋。
  b.box(-0.804, -0.788, -0.04, 0.804, 0.77, 0.044, 'wood_dark');
  b.extrude([[-0.84, 0], [0.84, 0], [0, 1.138]], 'y', 0.707, 0.746, 'tent_dark');
  b.box(-0.45, -0.794, 0.043, 0.39, 0.58, 0.097, 'bedding_blue');
  b.cylX(-0.342, 0.295, -0.48, 0.191, 0.095, 'teal');
  for (const x of [-0.23, 0.19]) b.cylX(x, x + 0.04, -0.48, 0.191, 0.101, 'cream');
  for (const s of [-1, 1]) {
    const roof = [[0, 1.188], [s * 0.36, 0.657], [s * 0.93, 0.093]];
    for (let i = 0; i < 2; i++) {
      const [x, z] = roof[i], [u, v] = roof[i + 1];
      b.extrude([[x, z], [u, v], [u, v - 0.05], [x, z - 0.05]], 'y', -0.907, 0.879, 'tent');
      for (const y of [-0.913, 0.885]) rod(b, [x, y, z - 0.015], [u, y, v - 0.015], 0.019, 'cream');
    }
    b.extrude([[0, 1.165], [s * 0.87, 0.008], [s * 0.413, 0.008], [s * 0.138, 0.632]], 'y', -0.781, -0.74, 'tent_dark');
    b.extrude([[0, 1.15], [s * 0.649, 0.329], [s * 0.322, 0.41]], 'y', -0.789, -0.782, 'tent');
    rod(b, [s * 0.405, -0.797, 0.051], [s * 0.016, -0.797, 1.055], 0.015, 'book_cream');
    b.cylY(-0.909, 0.874, 0.921 * s, 0.08, 0.03, 'tent_dark', { sides: 8 });
    for (const y of [-0.724, 0.722]) {
      rod(b, [0.345 * s, y, 0.675], [1.164 * s, y, 0.048], 0.009, 'cream');
      b.cyl(1.165 * s, y, -0.042, 0.028, 0.175, 'wood_dark', { sides: 6 });
    }
  }
  b.cylY(-0.968, 0.912, 0, 1.176, 0.032, 'wood_dark', { sides: 8 });
  rod(b, [0, -0.915, 1.18], [0, -0.915, 0.979], 0.008, 'gold');
  b.cyl(0, -0.915, 0.832, 0.071, 0.145, 'paper_lamp', { sides: 8 });
  b.cyl(0, -0.915, 0.971, 0.095, 0.067, 'shop_green', { r2: 0.027, sides: 8 });
  b.cyl(0, -0.915, 0.815, 0.084, 0.032, 'shop_green', { sides: 8 });
}

export function tripod(b) {
  for (const [x, y] of [[-0.32, -0.20], [0.32, -0.20], [0, 0.38]]) {
    rod(b, [x, y, 0], [0, 0, 1.07], 0.024, 'metal_dark');
    rod(b, [x * 0.58, y * 0.58, 0.45], [0, 0, 1.07], 0.032, 'metal_light');
    b.cyl(x, y, 0, 0.044, 0.046, 'bc_black', { sides: 6 });
  }
  b.cyl(0, 0, 0.94, 0.052, 0.22, 'metal_dark', { sides: 8 });
  b.cyl(0, 0, 1.16, 0.12, 0.04, 'bc_black', { sides: 8 });
  b.at(0, 0, 1.2, { scale: 1.3 }, () => camera(b));
}

export function picnic(b, rand) {
  b.box(-0.814, -0.614, -0.015, 0.814, 0.614, 0.02, 'cream');
  for (let i = 0; i < 12; i++) for (let j = 0; j < 9; j++) {
    const x = -0.8 + i * 2 / 15, y = -0.6 + j * 2 / 15;
    const mat = i % 2 && j % 2 ? 'book_red' : (i + j) % 2 ? 'gingham' : 'cream';
    b.quad([x,y,0.021], [x+2/15,y,0.021], [x+2/15,y+2/15,0.021], [x,y+2/15,0.021], mat, [0,0,1]);
  }
  b.at(-0.332, 0.13, 0.021, { rot: -14 }, () => {
    b.box(-0.239, -0.16, 0, 0.239, 0.16, 0.21, 'wicker');
    for (let i = 0; i < 4; i++) {
      const z = 0.02 + i * 0.061;
      b.box(-0.25, -0.168, z, 0.25, 0.168, z + 0.018, 'wood_dark');
    }
    for (const y of [-0.173, 0.173]) {
      for (let i = 0; i < 8; i++) {
        const p = j => [0.217 * Math.cos(j * Math.PI / 8), y, 0.188 + 0.24 * Math.sin(j * Math.PI / 8)];
        rod(b, p(i), p(i + 1), 0.015, 'wood_dark');
      }
    }
    b.box(-0.237, -0.152, 0.216, 0.237, 0.152, 0.24, 'wood_light');
  });
  for (let i = 0; i < 2; i++) b.at(-0.39 + i * 0.34, -0.315, 0.022, { scale: 1.65, rot: 18 - 54 * i },
    () => cup(b, 0, 0, 0, i ? 'teal' : 'ceramic', true));
  b.cyl(0.34, 0.081, 0.021, 0.211, 0.037, 'ceramic', { r2: 0.242, sides: 16 });
  for (let k = 0; k < 3; k++) {
    const x = 0.24 + k * 0.107, y = k === 1 ? 0.176 : 0.009;
    b.sphere(x, y, 0.134, 0.085 + 0.013 * rand(), k === 1 ? 'flower_yellow' : 'book_red', { segs: 8, rings: 6 });
    rod(b, [x, y, 0.21], [x - 0.018, y, 0.253], 0.011, 'wood_dark');
    b.sphere(x + 0.03, y, 0.224, 0.05, 'leaf', { sy: 0.6, sz: 0.23, segs: 6, rings: 4 });
  }
}

export function mushrooms(b, rand) {
  for (let k = 0; k < 3; k++) {
    const a = (k + rand() * 0.19) * 2.094, d = 0.135 + 0.061 * rand();
    const x = d * Math.cos(a), y = d * Math.sin(a), h = 0.12 + rand() * 0.12, r = 0.08 + rand() * 0.04;
    b.cyl(x, y, 0, 0.044, h, 'cream', { r2: 0.028, sides: 7 });
    b.sphere(x, y, h, r, 'mushroom', { sz: 0.64, segs: 9, rings: 6 });
    for (let i = 0; i < 4; i++) {
      const t = a + i * Math.PI / 2;
      b.sphere(x + 0.54 * r * Math.sin(t), y + 0.54 * r * Math.cos(t), h + 0.49 * r,
        0.148 * r, 'cream', { sz: 0.58, segs: 5, rings: 3 });
    }
  }
}

/** 风车：八角的塔身往上收，深色的帽，正面（-y）四片带格子的帆。 */
export function windmill(b, h = 3.4, turning = false) {
  b.cyl(0, 0, 0, 0.78, h, 'cream', { r2: 0.5, sides: 8, start: 22.5 });
  b.cyl(0, 0, h - 0.05, 0.58, 0.12, 'wood_dark', { sides: 8, start: 22.5 });
  b.cyl(0, 0, h + 0.07, 0.56, 0.7, 'roof_grey', { r2: 0.08, sides: 8, start: 22.5 });
  b.box(-0.24, -0.82, 0, 0.24, -0.7, 0.95, 'wood_dark');                                   // 门
  for (const z of [1.5, 2.4]) b.box(-0.14, -0.66 + z * 0.075, z, 0.14, -0.6 + z * 0.075, z + 0.36, 'glass_warm');
  const hub = [0, -0.78, h - 0.15];
  b.cylY(turning ? -0.9 : -0.78, -0.4, 0, h - 0.15, 0.09, 'wood_dark', { sides: 8 });
  const rotorStart = b.M.length;
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + 0.35, c = Math.cos(a), s = Math.sin(a);
    const P = (r, o) => [hub[0] + c * r - s * o, hub[2] + s * r + c * o];
    b.extrude([P(0, -0.05), P(2.0, -0.05), P(2.0, 0.05), P(0, 0.05)], 'y', hub[1] - 0.06, hub[1] - 0.01, 'wood_dark');   // 帆杆
    b.extrude([P(0.4, 0.06), P(2.0, 0.06), P(2.0, 0.46), P(0.4, 0.38)], 'y', hub[1] - 0.04, hub[1] - 0.02, 'sail');      // 帆布
    for (const r of [0.8, 1.2, 1.6]) b.extrude([P(r, 0.06), P(r + 0.04, 0.06), P(r + 0.04, 0.44), P(r, 0.43)], 'y', hub[1] - 0.06, hub[1] - 0.03, 'wood_dark');
  }
  if (turning) b.actor('blades', { start: rotorStart, end: b.M.length, at: hub, normal: b._n([0, -1, 0]) });
}

export function crib(b) {
  b.box(-0.7, -0.4, 0.3, 0.7, 0.4, 0.38, 'wood_light');
  b.box(-0.66, -0.36, 0.38, 0.66, 0.36, 0.47, 'bedding');
  for (const s of [-1, 1]) {
    const y = s * 0.4, x = s * 0.7;
    b.cylX(-0.7, 0.7, y, 0.9, 0.031, 'wood_light', { sides: 8 });
    b.cylY(-0.4, 0.4, x, 0.9, 0.033, 'wood_light', { sides: 8 });
    for (let k = 1; k < 10; k++) b.cyl(k * 0.14 - 0.7, y, 0.37, 0.018, 0.52, 'crib', { sides: 6 });
    for (let k = 1; k < 6; k++) b.cyl(x, k * 0.133 - 0.4, 0.37, 0.019, 0.52, 'crib', { sides: 6 });
    for (const yy of [-0.4, 0.4]) {
      b.cyl(x, yy, 0, 0.04, 0.93, 'crib', { sides: 8 });
      b.sphere(x, yy, 0.933, 0.049, 'wood_light', { segs: 8, rings: 4 });
      b.cyl(x, yy, 0, 0.042, 0.12, 'wood_light', { sides: 8 });
    }
  }
  // 木架上的三颗小星星，和床之间留出一截空气。
  rod(b, [-0.6, 0.39, 0.8], [-0.6, 0.39, 1.48], 0.022, 'wood_dark');
  rod(b, [-0.6, 0.39, 1.48], [0.09, 0, 1.56], 0.023, 'wood_dark');
  b.cylX(-0.24, 0.44, 0, 1.478, 0.015, 'wood_light', { sides: 6 });
  b.cyl(0.09, 0, 1.48, 0.01, 0.08, 'wood_dark', { sides: 5 });
  for (const [x, z, hue] of [[-0.21, 1.28, 'toy_yellow'], [0.09, 1.17, 'teal'], [0.413, 1.245, 'surf_stripe']]) {
    b.cyl(x, 0, z, 0.005, 1.48 - z, 'wood_dark', { sides: 4 });
    const star = [];
    for (let i = 0; i < 10; i++) {
      const t = i * Math.PI / 5, d = i % 2 ? 0.048 : 0.105;
      star.push([x + d * Math.sin(t), z + d * Math.cos(t)]);
    }
    b.extrude(star, 'y', -0.022, 0.022, hue);
  }
}

export function toys(b) {
  // 木头小火车，火车头、两节积木和一只球。
  b.box(-0.41, -0.18, 0.082, 0.27, 0.05, 0.145, 'wood_light');
  for (const x of [-0.33, -0.11, 0.183]) for (const s of [-1, 1]) {
    const y = -0.065 + 0.133 * s;
    b.cylY(y - 0.027, y + 0.027, x, 0.079, 0.077, 'toy_red', { sides: 10 });
    b.cylY(y - 0.033, y + 0.033, x, 0.079, 0.025, 'wood_dark', { sides: 7 });
  }
  b.cylX(-0.39, -0.13, -0.065, 0.224, 0.096, 'teal', { sides: 10 });
  b.cyl(-0.31, -0.065, 0.29, 0.043, 0.118, 'toy_red', { sides: 8, r2: 0.06 });
  b.box(-0.156, -0.167, 0.145, 0.04, 0.037, 0.365, 'toy_yellow');
  b.box(-0.118, -0.174, 0.211, 0.004, -0.168, 0.323, 'lens');
  b.box(-0.18, -0.193, 0.365, 0.067, 0.063, 0.406, 'toy_red');
  b.box(0.086, -0.152, 0.145, 0.26, 0.022, 0.315, 'toy_blue');
  b.box(-0.12, 0.15, 0, 0.069, 0.338, 0.186, 'toy_red');
  b.extrude([[-0.136, 0.186], [0.086, 0.186], [-0.025, 0.304]], 'y', 0.15, 0.338, 'toy_yellow');
  b.sphere(0.35, 0.25, 0.12, 0.12, 'toy_blue', { segs: 10, rings: 6 });
}

export function stroller(b) {
  for (const s of [-1, 1]) {
    const y = 0.287 * s;
    for (const x of [-0.32, 0.32]) {
      const r = x < 0 ? 0.107 : 0.142;
      b.cylY(y - 0.041, y + 0.041, x, r, r, 'bc_black', { sides: 14 });
      b.cylY(y - 0.044, y + 0.044, x, r, r * 0.66, 'cream', { sides: 12 });
      b.cylY(y - 0.05, y + 0.05, x, r, r * 0.28, 'metal_dark', { sides: 8 });
      rod(b, [x, y * 0.82, r], [-x, y * 0.82, 0.52], 0.021, 'metal_light');
    }
    rod(b, [0.12, y, 0.38], [0.55, y, 1.046], 0.022, 'metal_dark');
    b.cylY(y - 0.02, y + 0.02, 0.258, 0.58, 0.055, 'gold', { sides: 9 });
  }
  b.cylY(-0.316, 0.316, 0.55, 1.046, 0.037, 'wood_dark', { sides: 9 });
  b.box(-0.24, -0.19, 0.19, 0.24, 0.19, 0.27, 'bc_black');
  b.extrude([[-0.35, 0.36], [0.295, 0.36], [0.408, 0.67], [-0.435, 0.67]], 'y', -0.246, 0.246, 'teal', { cap: 'shop_green' });
  b.box(-0.43, -0.257, 0.643, 0.385, 0.257, 0.673, 'cream');
  b.box(-0.422, -0.25, 0.618, 0.341, 0.25, 0.642, 'wood_light');
  const shade = [[0.37, 0.68]];
  for (let i = 0; i <= 10; i++) {
    const t = 2.02 * i / 10;
    shade.push([0.068 + 0.339 * Math.cos(t), 0.691 + 0.37 * Math.sin(t)]);
  }
  shade.push([0.02, 0.682]);
  b.extrude(shade, 'y', -0.255, 0.255, 'teal');
  for (const y of [-0.26, 0.26]) for (const i of [4, 8, 11]) {
    const [x, z] = shade[i];
    rod(b, [0.076, y, 0.677], [x, y, z], 0.011, 'shop_green');
  }
  b.cylY(-0.27, 0.27, shade[11][0], shade[11][1], 0.021, 'cream', { sides: 8 });
}

export function guitar(b) {
  b.sphere(0, 0, 0.32, 0.22, 'guitar', { sy: 0.35, segs: 10, rings: 6 });
  b.sphere(0, 0, 0.6, 0.17, 'guitar', { sy: 0.35, segs: 10, rings: 6 });
  b.box(-0.03, -0.03, 0.7, 0.03, 0.03, 1.2, 'wood_dark');
  b.cylY(-0.09, -0.07, 0, 0.42, 0.06, 'black', { sides: 10 });
}

export function laptop(b) {
  b.box(-0.22, -0.15, 0, 0.22, 0.15, 0.021, 'metal_light');
  b.box(-0.073, -0.14, 0.021, 0.073, -0.063, 0.023, 'cabinet');
  for (let i = 0; i < 3; i++) {
    const y = -0.042 + i * 0.049;
    for (let j = 0; j < 10; j++) {
      const x = -0.19 + j * 0.038;
      b.box(x, y, 0.022, x + 0.032, y + 0.04, 0.026, 'metal_dark');
    }
  }
  // 转轴在键盘后方，屏幕朝前，正面能看见屏幕与键盘的夹角。
  b.extrude([[0.125, 0.02], [0.147, 0.02], [0.205, 0.32], [0.183, 0.32]], 'x', -0.22, 0.22, 'metal_light');
  b.extrude([[0.124, 0.04], [0.132, 0.04], [0.181, 0.306], [0.173, 0.306]], 'x', -0.202, 0.202, 'lens');
  b.extrude([[0.148, 0.19], [0.152, 0.19], [0.172, 0.303], [0.169, 0.303]], 'x', -0.195, 0.195, 'hull_stripe');
}

// ---------------------------------------------------------------- 千人千面时补的物件

export function treadmill(b) {
  b.box(-0.85, -0.32, 0, 0.85, 0.32, 0.16, 'metal_dark');
  b.box(-0.78, -0.24, 0.16, 0.7, 0.24, 0.19, 'black');
  for (const s of [-1, 1]) b.box(0.62, s * 0.28 - 0.03, 0.16, 0.68, s * 0.28 + 0.03, 1.15, 'metal_light');
  b.box(0.55, -0.32, 1.05, 0.8, 0.32, 1.2, 'metal_dark');
  b.box(0.56, -0.2, 1.2, 0.62, 0.2, 1.36, 'screen');
}

/** 奖牌墙：一块立着的木板，正面（-y）挂一排排奖牌和挂带。 */
export function medals(b) {
  for (const s of [-1, 1]) b.box(s * 0.48 - 0.03, -0.03, 0, s * 0.48 + 0.03, 0.03, 1.7, 'wood_dark');
  b.box(-0.55, -0.02, 0.75, 0.55, 0.04, 1.65, 'wood');
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
    const x = -0.36 + c * 0.24, z = 1.5 - r * 0.42;
    for (const s of [-1, 1]) {
      rod(b, [x + s * 0.056, -0.04, z], [x + s * 0.012, -0.047, z - 0.165],
        0.018, (c % 2) === (s > 0 ? 1 : 0) ? 'ribbon_red' : 'ribbon_blue');
    }
    b.cylY(-0.067, -0.03, x, z - 0.166, 0.026, 'gold', { sides: 8 });
    b.cylY(-0.07, -0.04, x, z - 0.24, 0.08, (r + c) % 3 ? 'medal_gold' : 'medal_silver', { sides: 14 });
    b.cylY(-0.073, -0.07, x, z - 0.24, 0.056, (r + c) % 3 ? 'book_yellow' : 'ceramic', { sides: 10 });
  }
}

/** 画桌：桌面上一块斜着的画板（数位屏），台灯，椅子，几张纸。 */
export function drawingDesk(b) {
  b.box(-0.75, -0.38, 0.72, 0.75, 0.38, 0.77, 'wood_light');
  for (const [x, y] of [[-0.7, -0.33], [0.7, -0.33], [-0.7, 0.33], [0.7, 0.33]]) b.box(x - 0.025, y - 0.025, 0, x + 0.025, y + 0.025, 0.72, 'metal_dark');
  // 让屏幕落在画板的斜面上。几块色纸拼成一张小风景，不在屏幕上放字。
  const point = (x, y, off = 0) => [x, -0.207 + y * 0.35 - off, 0.804 + y * 0.36 + off];
  const normal = [0, -Math.SQRT1_2, Math.SQRT1_2];
  b.extrude([[-0.21, 0.79], [-0.172, 0.772], [0.19, 1.13], [0.15, 1.161]], 'x', -0.37, 0.337, 'bc_black');
  b.extrude([[0.039, 0.77], [0.218, 0.77], [0.117, 1.045]], 'x', -0.192, 0.172, 'metal_dark');
  b.quad(point(-0.333, 0.067), point(0.299, 0.067), point(0.299, 0.93), point(-0.333, 0.93), 'screen', normal);
  b.tri(point(-0.333, 0.076, 0.003), point(-0.151, 0.73, 0.003), point(0.179, 0.076, 0.003), 'teal', normal);
  b.tri(point(-0.103, 0.076, 0.006), point(0.166, 0.5, 0.006), point(0.299, 0.076, 0.006), 'book_green', normal);
  for (let i = 0; i < 12; i++) {
    const p = j => point(0.17 + 0.06 * Math.cos(j * Math.PI / 6), 0.714 + 0.12 * Math.sin(j * Math.PI / 6), 0.009);
    b.tri(point(0.17, 0.714, 0.009), p(i), p(i + 1), 'surf', normal);
  }
  b.box(0.42, -0.25, 0.77, 0.66, 0.05, 0.779, 'white');
  b.at(0.55, -0.069, 0.779, { rot: -12 }, () => {
    b.box(-0.125, -0.15, 0, 0.125, 0.15, 0.009, 'bedding');
    rod(b, [-0.086, -0.12, 0.022], [0.019, 0.073, 0.022], 0.012, 'wood_dark');
  });
  b.cyl(0.559, 0.223, 0.77, 0.075, 0.144, 'ceramic', { sides: 12 });
  for (let i = 0; i < 5; i++) {
    const a = 2 * Math.PI * i / 5;
    rod(b, [0.559, 0.223, 0.79], [0.56 + Math.sin(a) * 0.093, 0.22 + Math.cos(a) * 0.093, 1.106 - 0.024 * i], 0.013,
      ['book_red', 'toy_yellow', 'book_blue', 'wood_dark', 'book_green'][i]);
  }
  b.cyl(-0.61, 0.19, 0.77, 0.113, 0.033, 'shop_green', { sides: 12 });
  rod(b, [-0.61, 0.19, 0.79], [-0.687, 0.24, 1.219], 0.019, 'shop_green');
  rod(b, [-0.687, 0.24, 1.219], [-0.39, -0.055, 1.385], 0.019, 'shop_green');
  b.sphere(-0.687, 0.24, 1.219, 0.045, 'gold', { segs: 8, rings: 4 });
  b.cyl(-0.39, -0.055, 1.238, 0.14, 0.155, 'teal', { r2: 0.04, sides: 12 });
  b.cyl(-0.39, -0.055, 1.218, 0.132, 0.02, 'lamp');
  b.at(-0.18, -0.731, 0, { rot: -23 }, () => {
    for (const x of [-0.178, 0.178]) for (const y of [-0.181, 0.181])
      rod(b, [x * 1.19, y * 1.16, 0], [x, y, 0.441], 0.024, 'wood_dark');
    b.box(-0.241, -0.222, 0.42, 0.241, 0.222, 0.475, 'wood_light');
    b.box(-0.219, -0.2, 0.475, 0.219, 0.2, 0.515, 'teal');
    for (const x of [-0.192, 0.192]) rod(b, [x, -0.21, 0.47], [x, -0.268, 0.837], 0.023, 'wood_dark');
    b.box(-0.246, -0.285, 0.739, 0.246, -0.239, 0.856, 'wood_light');
  });
}

export function bed(b, w = 1.6, d = 2.0) {
  b.box(-w / 2, -d / 2, 0, w / 2, d / 2, 0.32, 'wood');
  b.box(-w / 2 + 0.04, -d / 2 + 0.04, 0.32, w / 2 - 0.04, d / 2 - 0.04, 0.48, 'bedding');
  b.box(-w / 2 + 0.06, -d / 2 + 0.06, 0.48, w / 2 - 0.06, d * 0.12, 0.52, 'bedding_blue');
  for (const s of [-1, 1]) b.box(s * w * 0.25 - 0.3, d / 2 - 0.5, 0.48, s * w * 0.25 + 0.3, d / 2 - 0.12, 0.62, 'white');
  b.box(-w / 2, d / 2 - 0.08, 0, w / 2, d / 2, 0.95, 'wood_dark');
}

// 肥厚的莲座叶。用两个斜面画一片，外圈向外展，内圈向上收。
function rosette(b, x, y, z, r, phase, light, dark) {
  for (let i = 0; i < 13; i++) {
    const a = phase + i * 2.4, u = Math.cos(a), v = Math.sin(a), k = i / 12;
    const w = r * (0.36 - 0.2 * k), d = r * (1 - 0.74 * k);
    const pt = (l, s, h) => [x + u * d * l - v * w * s, y + v * d * l + u * w * s, z + r * (h + k * 0.75)];
    const p = pt(0, 0, 0), tip = pt(1, 0, 0.39), mid = pt(0.59, 0, 0.29);
    for (const s of [-1, 1]) b.quad(p, pt(0.61, s, 0.15), tip, mid, i < 5 ? dark : light, norm([-u * 0.56 - s * v * 0.41, -v * 0.56 + s * u * 0.41, 1]));
  }
}

/** 温室：玻璃沿白框收边，中间留一条进门的通道。 */
export function greenhouse(b, w = 3.0, d = 2.2, rand) {
  const h = 1.7, rise = 0.75, front = -d / 2;
  b.box(-w / 2, front, 0, w / 2, d / 2, 0.12, 'stone_trim');
  for (const s of [-1, 1]) {
    const x = (w / 2 - 0.51) * s;
    for (const yy of [front + 0.46, d / 2 - 0.46]) for (const dx of [-0.218, 0.218])
      b.box(x + dx - 0.038, yy - 0.04, 0.12, x + dx + 0.038, yy + 0.04, 0.69, 'wood_dark');
    b.box(x - 0.34, front + 0.28, 0.68, x + 0.34, d / 2 - 0.28, 0.75, 'wood_light');
    for (let k = 0; k < 6; k++) {
      const y = front + 0.49 + (k / 5) * (d - 0.98), px = x + (k % 2 ? -0.118 : 0.118);
      const size = 0.15 + rand() * 0.042;
      b.cyl(px, y, 0.75, 0.117, 0.179, k % 3 ? 'pot' : 'pot_white', { r2: 0.147, sides: 9 });
      b.cyl(px, y, 0.911, 0.158, 0.04, k % 3 ? 'pot' : 'pot_white', { sides: 9 });
      rosette(b, px, y, 0.946, size, k, k % 3 ? 'leaf_light' : 'petal_shade', k % 3 ? 'leaf' : 'leaf_dark');
    }
    b.box(s * w / 2 - 0.024, front, 0.12, s * w / 2 + 0.024, d / 2, 0.277, 'shop_green');
    for (const z of [0.14, 1.034, h]) b.box(-w / 2, s * d / 2 - 0.028, z - 0.026, w / 2, s * d / 2 + 0.028, z + 0.026, 'white');
    for (const y of [0, front, -front]) rod(b, [s * w / 2, y, 0.154], [s * w / 2, y, y === 0 ? h + rise : h], 0.027, 'white');
  }
  b.box(-w / 2 + 0.03, front + 0.03, 0.12, w / 2 - 0.03, -front - 0.03, h, 'greenhouse_glass');
  b.gable(-w / 2, front, w / 2, -front, h, rise, 'greenhouse_glass', { ridge: 'x', end: 'greenhouse_glass' });
  for (let k = 0; k <= 4; k++) {
    const x = -w / 2 + k * w / 4;
    for (const s of [-1, 1]) {
      rod(b, [x, s * d / 2, h], [x, 0, h + rise], 0.032, 'white');
      if (k !== 0 && k !== 4 && (k !== 2 || s > 0))
        rod(b, [x, s * d / 2, 0.12], [x, s * d / 2, h], 0.023, 'white');
    }
  }
  b.box(-w / 2 - 0.047, -0.057, h + rise - 0.02, w / 2 + 0.047, 0.057, h + rise + 0.061, 'teal');
  b.box(-0.373, front - 0.049, 0.12, 0.373, front - 0.011, 1.61, 'shop_green');
  b.box(-0.299, front - 0.065, 0.518, 0.299, front - 0.044, 1.523, 'glass');
  b.box(-0.015, front - 0.081, 0.518, 0.015, front - 0.064, 1.523, 'white');
  b.box(-0.298, front - 0.081, 1.003, 0.298, front - 0.064, 1.036, 'white');
  b.cylY(front - 0.116, front - 0.046, 0.305, 0.769, 0.043, 'gold', { sides: 8 });
}

export function roseArch(b) {
  const point = (k, y) => [0.68 * Math.cos(Math.PI * k / 12), y, 1.105 + 0.68 * Math.sin(Math.PI * k / 12)];
  for (const y of [-0.14, 0.14]) {
    for (const x of [-0.68, 0.68]) rod(b, [x, y, 0], [x, y, 1.106], 0.028, 'shop_green');
    for (let i = 0; i < 12; i++) rod(b, point(i, y), point(i + 1, y), 0.026, 'shop_green');
  }
  for (let i = 0; i <= 12; i++) {
    const [x, y, z] = point(i, 0);
    if (i % 2 === 0) rod(b, [x, -0.14, z], [x, 0.14, z], 0.025, 'shop_green');
    if (i === 7 || i === 8) continue;
    b.sphere(x, y, z, 0.136, 'leaf_dark', { sy: 1.47, segs: 6, rings: 4 });
    bloom(b, x, -0.15, z + 0.061, 0.105, i % 2 ? 'flower_pink' : 'flower_red');
  }
  for (let i = 0; i < 8; i++) {
    const x = 0.68 + 0.081 * Math.cos(i * 1.43), y = 0.17 * Math.sin(i * 1.43), z = 0.17 + i * 0.124;
    b.sphere(x, y, z, 0.148, i % 2 ? 'leaf' : 'leaf_dark', { segs: 6, rings: 4 });
    if (i % 3 === 1) bloom(b, x - 0.06, y - 0.108, z + 0.11, 0.1, 'flower_white');
  }
}

/** 菜畦：一个木框，里面几行菜。 */
export function vegetableBed(b, w = 2.4, d = 1.1, rand) {
  b.box(-w / 2, -d / 2, 0, w / 2, d / 2, 0.28, 'wood');
  b.box(-w / 2 + 0.06, -d / 2 + 0.06, 0.28, w / 2 - 0.06, d / 2 - 0.06, 0.3, 'soil_bed');
  const rows = Math.max(2, Math.round(d / 0.34));
  for (let r = 0; r < rows; r++) {
    const y = -d / 2 + ((r + 0.5) * d) / rows, kind = r % 3;
    for (let x = -w / 2 + 0.22; x < w / 2 - 0.15; x += 0.3) {
      if (kind === 0) rosette(b, x, y, 0.301, 0.13 + rand() * 0.03, x + y, 'cabbage', 'leaf');
      else if (kind === 1) {
        const h = 0.507 + rand() * 0.09;
        b.cyl(x, y, 0.3, 0.013, h - 0.3, 'cabbage', { r2: 0.006, sides: 5 });
        for (const s of [-1, 1]) {
          const yy = y + (rand() - 0.5) * 0.167;
          b.quad([x, y, h - 0.101], [x + s * 0.046, yy - 0.067, h - 0.047],
            [x + s * 0.138, yy, h], [x + s * 0.046, yy + 0.067, h - 0.046], 'leaf', [0,0,1]);
        }
      }
      else { b.sphere(x, y, 0.38, 0.09, 'leaf_dark', { segs: 6, rings: 4 }); if (rand() < 0.4) b.sphere(x + 0.05, y - 0.06, 0.34, 0.04, 'fruit_red', { segs: 5, rings: 3 }); }
    }
  }
}

/** 气瓶有阀门、肩部和两条固定带。架子和潜水船上用同一套。 */
function tank(b, x, y, z, mat = 'tank_yellow') {
  b.cyl(x, y, z, 0.105, 0.64, mat, { sides: 10 });
  b.sphere(x, y, z + 0.64, 0.105, mat, { sz: 0.76, segs: 10, rings: 5 });
  for (const dz of [0, 0.38, 0.57]) b.cyl(x, y, z + dz, 0.112, 0.042, 'bc_black', { sides: 10 });
  b.cyl(x, y, z + 0.7, 0.035, 0.084, 'metal_light', { sides: 8 });
  b.cylX(x - 0.046, x + 0.064, y, z + 0.76, 0.022, 'metal_dark', { sides: 8 });
}

/** 船头朝 +x。船底收窄，蓝边露在水线上，船尾是舷外机和下水梯。 */
export function boat(b, { big = false } = {}) {
  const l = big ? 2.3 : 1.4, w = big ? 0.85 : 0.55, h = big ? 0.55 : 0.38;
  const rim = [[-1, -0.83], [-0.94, -1], [0.48, -1], [0.7, -0.86], [0.87, -0.56], [1, -0.12]];
  const outline = [...rim, ...rim.map(([x, y]) => [x, -y]).reverse()];
  const layer = (k, z, top, mat) => b.extrude(outline.map(([x, y]) => [x * l * k, y * w * k]), 'z', z, top, mat);
  layer(0.87, 0, h * 0.39, 'hull_stripe');
  layer(0.95, h * 0.32, h * 0.59, 'hull');
  layer(0.986, h * 0.59, h * 0.76, 'hull_stripe');
  layer(1, h * 0.76, h, 'hull');
  layer(0.926, h, h + 0.018, 'deck');
  b.box(-l - 0.18, -0.18, 0.08, -l + 0.06, 0.18, h + 0.12, 'metal_dark');
  b.box(-l - 0.25, -0.16, h + 0.05, -l + 0.04, 0.16, h + 0.26, 'bc_black');
  b.box(-l - 0.26, -0.17, h + 0.11, -l + 0.04, 0.17, h + 0.15, 'toy_red');
  if (!big) {
    for (const x of [-0.5, 0.35]) b.box(x - 0.11, -w + 0.06, h, x + 0.11, w - 0.06, h + 0.09, 'wood_light');
    return;
  }
  b.box(-0.6, -0.52, h, 0.6, 0.52, h + 0.47, 'hull');
  b.extrude([[-0.59, h + 0.45], [0.55, h + 0.45], [0.36, h + 1.02], [-0.59, h + 1.02]],
    'y', -0.5, 0.5, 'lens');
  b.box(-0.645, -0.56, h + 1.02, 0.52, 0.56, h + 1.13, 'hull');
  b.box(-1.95, -0.8, h + 1.13, 0.64, 0.8, h + 1.225, 'hull_stripe');
  for (const s of [-1, 1]) {
    for (const x of [-1.82, -0.62]) b.cyl(x, s * 0.72, h, 0.032, 1.13, 'metal_light', { sides: 7 });
    for (const x of [-0.58, -0.025, 0.5]) rod(b, [x, s * 0.51, h + 0.44],
      [x > 0.4 ? x - 0.16 : x, s * 0.51, h + 1.03], 0.027, 'hull');
    for (const x of [-0.32, 0.13]) {
      b.cylY(s * 0.515, s * 0.545, x, h + 0.235, 0.108, 'metal_light', { sides: 12 });
      b.cylY(s * 0.545, s * 0.554, x, h + 0.235, 0.08, 'lens', { sides: 12 });
    }
    // 船头防护栏跟着收尖的船舷走。
    let prev;
    for (const [u, v] of [[0.11, 0.94], [0.49, 0.94], [0.71, 0.78], [0.88, 0.44], [0.967, 0]]) {
      const x = u * l, y = s * v * w, top = [x, y, h + 0.32 + 0.12 * u];
      if (y || s === 1) rod(b, [x, y, h], top, 0.022, 'metal_light');
      if (prev) rod(b, prev, top, 0.023, 'hull');
      prev = top;
    }
  }
  for (let k = 0; k < 4; k++) tank(b, -1.66 + k * 0.255, 0.56, h + 0.018, k % 2 ? 'metal_light' : 'tank_yellow');
  hoop(b, -0.615, -0.786, h + 0.605, 0.277, 0.09, 0.054, i => i % 6 < 2 ? 'hull' : 'surf_stripe');
  for (const y of [-0.63, -0.31]) {
    b.cyl(-l - 0.1, y, 0.07, 0.024, h + 0.18, 'metal_light', { sides: 6 });
    rod(b, [-l - 0.1, y, h + 0.25], [-l + 0.12, y, h], 0.022, 'metal_light');
  }
  for (let k = 0; k < 3; k++) b.cylY(-0.64, -0.30, -l - 0.10, 0.14 + k * 0.17, 0.026, 'metal_light', { sides: 6 });
  b.cyl(-0.23, 0, h + 1.22, 0.025, 0.61, 'metal_dark', { sides: 6 });
  b.extrude([[-0.23, h + 1.8], [-0.63, h + 1.70], [-0.23, h + 1.60]], 'y', -0.012, 0.012, 'surf_stripe');
  b.sphere(-0.23, 0, h + 1.84, 0.047, 'hull', { segs: 6, rings: 4 });
}

/** 店里一排待检气瓶和软管，码头上晾的是自己的湿衣。 */
export function diveGear(b, personal = false) {
  const w = personal ? 0.54 : 0.62, h = personal ? 1.52 : 1.15;
  for (const x of [-w, w]) {
    b.box(x - 0.04, -0.21, 0, x + 0.04, 0.21, 0.077, 'wood_dark');
    b.cyl(x, 0, 0.03, 0.037, h, 'metal_light', { sides: 7 });
  }
  b.cylX(-w - 0.055, w + 0.055, 0, h, 0.038, 'wood_dark', { sides: 8 });
  if (personal) {
    b.cyl(0, 0, h - 0.21, 0.018, 0.23, 'metal_dark', { sides: 6 });
    for (const s of [-1, 1]) {
      rod(b, [0, 0, h - 0.058], [s * 0.27, 0, h - 0.23], 0.022, 'wood_light');
      rod(b, [s * 0.23, 0, 1.24], [s * 0.41, 0, 0.78], 0.069, 'bc_black');
      rod(b, [s * 0.18, -0.08, 1.26], [s * 0.275, -0.073, 1.15], 0.045, 'teal');
      rod(b, [s * 0.086, 0, 0.81], [s * 0.14, 0, 0.16], 0.084, 'bc_black');
      b.box(s * 0.116 - 0.063, -0.092, 0.33, s * 0.116 + 0.063, -0.082, 0.49, 'metal_dark');
    }
    b.extrude([[-0.245, 1.285], [0.245, 1.285], [0.162, 0.96], [0.177, 0.74], [-0.177, 0.74], [-0.162, 0.96]], 'y', -0.09, 0.09, 'bc_black');
    b.box(-0.011, -0.098, 0.9, 0.011, -0.09, 1.28, 'metal_light');
    b.box(-0.085, -0.092, 1.283, 0.085, 0.09, 1.335, 'teal');
  } else {
    b.box(-w, -0.21, 0, w, 0.21, 0.16, 'wood_dark');
    for (let i = 0; i < 4; i++) tank(b, -0.435 + 0.29 * i, -0.042, 0.16, i === 2 ? 'metal_light' : 'tank_yellow');
    hoop(b, w - 0.04, -0.23, 0.91, 0.212, 0.032, 0.025, 'black');
    b.cylY(-0.292, -0.216, w - 0.066, 0.71, 0.061, 'bc_black', { sides: 8 });
  }
  for (const s of [-1, 1]) b.at(s * 0.13, -0.37, 0, s * 9, () => {
    b.extrude([[-0.1, -0.24], [0.1, -0.24], [0.069, 0.218], [-0.069, 0.218]], 'z', 0, 0.037, personal ? 'surf' : 'teal');
    b.sphere(0, 0.117, 0.045, 0.066, 'bc_black', { sy: 1.45, sz: 0.78, segs: 8, rings: 4 });
  });
}

/** 终点拱门：两根圆柱撑一道横幅，横幅两色。w 是两柱之间的宽，正面朝 -y。 */
export function finishArch(b, w = 2.6) {
  for (const s of [-1, 1]) {
    b.cyl(s * w / 2, 0, 0, 0.2, 2.5, 'banner', { sides: 12 });
    b.cyl(s * w / 2, 0, 0, 0.26, 0.18, 'banner_blue', { sides: 12 });
  }
  b.cylX(-w / 2 - 0.2, w / 2 + 0.2, 0, 2.55, 0.26, 'banner', { sides: 12 });
  b.box(-w / 2 + 0.25, -0.28, 2.25, w / 2 - 0.25, -0.2, 2.85, 'banner_blue');
  for (let k = 0; k < 8; k++) { const x = -w / 2 + 0.45 + (k * (w - 0.9)) / 7; b.box(x - 0.06, -0.29, 2.47, x + 0.06, -0.28, 2.63, k % 2 ? 'white' : 'black'); }
}

/** 缆车的一根塔：钢柱、横梁、两只滑轮。h 是塔高，横梁沿 x。 */
export function liftTower(b, h = 3.6) {
  b.cyl(0, 0, 0, 0.12, h, 'steel', { r2: 0.09, sides: 8 });
  b.box(-0.75, -0.06, h - 0.15, 0.75, 0.06, h - 0.03, 'steel');
  for (const s of [-1, 1]) {
    const x = s * 0.62;
    b.cylX(x - .062, x + .062, 0, h + .02, .11, 'black', { sides: 10 });
    b.cylX(x - .075, x + .075, 0, h + .02, .043, 'steel', { sides: 8 });
  }
}
