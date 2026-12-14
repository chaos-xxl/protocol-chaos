// 摆放用的小零件：藤、栏杆、台阶、石灯笼、绣球、大树、石拱桥。不属于哪一件大事，哪里都能用。
import * as L from '../library.js';

/** 一串藤：从 (x, y, z) 往下垂 len 米，叶子一团一团，偶尔开一朵花。 */
export function vine(b, x, y, z, len, rand, out = [0, -1]) {
  const n = Math.max(2, Math.round(len / 0.16));
  for (let k = 0; k < n; k++) {
    const t = k / n, sway = Math.sin(t * 3 + x * 2) * 0.05;
    const px = x + out[0] * (0.05 + t * 0.06) + sway, py = y + out[1] * (0.05 + t * 0.06);
    b.sphere(px, py, z - t * len, 0.08 + rand() * 0.05 - t * 0.03, k % 3 === 0 ? 'leaf_dark' : rand() < 0.5 ? 'leaf' : 'moss', { segs: 6, rings: 4 });
    if (rand() < 0.06) b.sphere(px + out[0] * 0.08, py + out[1] * 0.08, z - t * len, 0.05, rand() < 0.5 ? 'flower_pink' : 'flower_white', { segs: 5, rings: 3 });
  }
}

/** 沿一条线挂一排藤（栏杆、女儿墙、石沿）。 */
export function vineRow(b, x0, y0, x1, y1, z, rand, { every = 0.45, min = 0.4, max = 1.8, out = [0, -1], skip = () => false } = {}) {
  const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.floor(len / every));
  for (let k = 0; k <= n; k++) {
    const t = (k + rand() * 0.6) / (n + 0.6), x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
    if (skip(x, y) || rand() < 0.3) continue;
    vine(b, x, y, z, min + rand() * (max - min), rand, out);
  }
}

export function railing(b, x0, y0, x1, y1, z, { h = 0.85, every = 0.9, mat = 'wood_dark' } = {}) {
  const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(len / every));
  for (let k = 0; k <= n; k++) {
    const x = x0 + ((x1 - x0) * k) / n, y = y0 + ((y1 - y0) * k) / n;
    b.box(x - 0.04, y - 0.04, z, x + 0.04, y + 0.04, z + h, mat);
  }
  const ax = Math.abs(x1 - x0) > Math.abs(y1 - y0);
  if (ax) b.box(Math.min(x0, x1) - 0.05, y0 - 0.05, z + h - 0.05, Math.max(x0, x1) + 0.05, y0 + 0.05, z + h + 0.02, mat);
  else b.box(x0 - 0.05, Math.min(y0, y1) - 0.05, z + h - 0.05, x0 + 0.05, Math.max(y0, y1) + 0.05, z + h + 0.02, mat);
}

/** 一段台阶：沿 +y 往上爬，从 (x, y0, z0) 到 (x, y1, z1)，宽 w。 */
export function stairs(b, x, y0, y1, z0, z1, w, mat = 'stp_steps') {
  const n = Math.max(2, Math.round((z1 - z0) / 0.18)), dy = (y1 - y0) / n;
  for (let k = 0; k < n; k++) b.box(x - w / 2, y0 + k * dy, z0 - 0.1, x + w / 2, y1, z0 + ((k + 1) * (z1 - z0)) / n, mat);
}

export function stoneLantern(b, lit = true) {
  b.box(-0.18, -0.18, 0, 0.18, 0.18, 0.12, 'stp_col');
  b.cyl(0, 0, 0.12, 0.07, 0.42, 'stp_col', { sides: 6 });
  b.box(-0.2, -0.2, 0.54, 0.2, 0.2, 0.6, 'stp_col');
  b.box(-0.15, -0.15, 0.6, 0.15, 0.15, 0.86, lit ? 'paper_lamp' : 'stp_col');
  b.pyramid(-0.3, -0.3, 0.3, 0.3, 0.86, 0.22, 'stp_col');
  if (lit) b.light(0, 0, 0.75, '#FFC07A', 0.9, 2.2);
}

export function hydrangea(b, rand) {
  L.bush(b, 0.3, 4, rand);
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + rand();
    b.sphere(Math.cos(a) * 0.2, Math.sin(a) * 0.2, 0.42 + rand() * 0.15, 0.1, k % 2 ? 'hydrangea' : 'hydrangea_pink', { segs: 6, rings: 4 });
  }
}

export function bigTree(b, rand, { h = 6.5, spread = 3.2 } = {}) {
  b.cyl(0, 0, 0, 0.42, h * 0.45, 'trunk', { r2: 0.3, sides: 10 });
  for (const [ax, ay, len] of [[1, 0.2, 1.8], [-0.8, 0.5, 1.6], [0.2, -1, 1.4], [-0.3, 0.9, 1.5]]) {
    const z = h * 0.42, ex = ax * len;
    b.extrude([[0, z], [ex * 0.5, z + 0.9], [ex, z + 1.5], [ex + 0.12, z + 1.4], [ex * 0.5 + 0.18, z + 0.7], [0.25, z - 0.1]].map(([u, v]) => [u, v]), 'y', -0.12, 0.12, 'trunk');
  }
  const lobes = 11;
  for (let k = 0; k < lobes; k++) {
    const a = (k / lobes) * Math.PI * 2 + rand() * 0.4, d = spread * (0.35 + rand() * 0.55);
    b.sphere(Math.cos(a) * d, Math.sin(a) * d * 0.9, h * (0.72 + rand() * 0.22), spread * (0.32 + rand() * 0.14), k % 3 === 0 ? 'leaf_dark' : k % 3 === 1 ? 'leaf' : 'leaf_light', { segs: 10, rings: 7, sz: 0.75 });
  }
  b.sphere(0, 0, h * 0.95, spread * 0.5, 'leaf_light', { segs: 10, rings: 7, sz: 0.7 });
}

export function archBridge(b, x0, x1, y, z, width, rise, mat = 'bridge_stone') {
  const pts = [], n = 10, len = x1 - x0;
  for (let k = 0; k <= n; k++) { const t = k / n; pts.push([x0 + t * len, z + rise * Math.sin(Math.PI * t) + 0.16]); }
  for (let k = n; k >= 0; k--) { const t = k / n; pts.push([x0 + t * len, z + Math.max(0, rise * Math.sin(Math.PI * t) - 0.06) - (k === 0 || k === n ? 0.08 : 0)]); }
  b.extrude(pts, 'y', y - width / 2, y + width / 2, mat);
  for (const s of [-1, 1]) for (let k = 1; k < n; k += 2) {
    const t = k / n;
    b.box(x0 + t * len - 0.04, y + s * (width / 2 - 0.05) - 0.04, z + rise * Math.sin(Math.PI * t) + 0.16, x0 + t * len + 0.04, y + s * (width / 2 - 0.05) + 0.04, z + rise * Math.sin(Math.PI * t) + 0.42, mat);
  }
}

/** 一小簇花，贴地。 */
export function flowers(b, rand, { n = 5, r = 0.2, palette = ['flower_pink', 'flower_yellow', 'flower_white', 'hydrangea'] } = {}) {
  for (let j = 0; j < n; j++) {
    const x = (rand() - 0.5) * r * 2, y = (rand() - 0.5) * r * 2;
    L.bloom(b, x, y, 0.069 + (j % 3) * 0.016, j % 2 ? 0.072 : 0.09, palette[j % palette.length]);
  }
}

/** 营火：一圈石头、几根柴、一团亮光。 */
export function campfire(b) {
  for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2; b.sphere(Math.cos(a) * 0.32, Math.sin(a) * 0.32, 0.06, 0.09, 'rock_garden', { sz: 0.7, segs: 6, rings: 4 }); }
  for (const r of [0, 60, 120]) b.at(0, 0, 0.06, { rot: r }, () => b.box(-0.26, -0.04, 0, 0.26, 0.04, 0.08, 'wood_dark'));
  b.cyl(0, 0, 0.1, 0.14, 0.26, 'fire', { r2: 0, sides: 6 });
  b.light(0, 0, 0.45, '#FF9A4A', 1.2, 3.2);
}

/** 一道树篱：沿一条线一丛挨一丛的灌木，skip(x, y) 为真的地方空出来。 */
export function hedge(b, x0, y0, x1, y1, z, rand, skip = () => false) {
  const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(len / 0.42));
  for (let k = 0; k <= n; k++) {
    const t = k / n, x = x0 + (x1 - x0) * t + (rand() - 0.5) * 0.12, y = y0 + (y1 - y0) * t + (rand() - 0.5) * 0.12;
    if (skip(x, y)) continue;
    const zz = typeof z === 'function' ? z(x, y) : z, r = 0.3 + rand() * 0.1;
    b.at(x, y, zz, () => L.bush(b, r, 4, rand));
  }
}

/** 一块平铺的花毯：不规则的一团，贴在 z 高处。 */
export function carpet(b, x, y, z, r, mat, rand) {
  const pts = [], n = 14;
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2, d = r * (0.7 + rand() * 0.45); pts.push([x + Math.cos(a) * d, y + Math.sin(a) * d * 0.85]); }
  b.extrude(pts, 'z', z, z + 0.015, mat);
}

/** 一卷草捆：横躺的圆柱，两头颜色深一点。 */
export function hayBale(b, rot = 0) {
  b.at(0, 0, 0, { rot }, () => {
    b.cylX(-0.42, 0.42, 0, 0.36, 0.36, 'hay', { sides: 14 });
    for (const s of [-1, 1]) b.cylX(s * 0.42 - 0.01, s * 0.42 + 0.01, 0, 0.36, 0.3, 'wood_light', { sides: 14 });
  });
}
