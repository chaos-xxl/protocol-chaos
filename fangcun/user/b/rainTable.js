// 只在生成时投影一次。桥面、屋檐和叶子接住雨水，涟漪只落到露出的水面。
import { SIDE } from '../core/rules.js';
export function rainTable({ pos: P, mat, materials, count }, side, skip) {
  const height = new Float32Array(side * side).fill(-22),
    water = new Uint8Array(side * side);
  const k = side / SIDE,
    center = side * 0.5 - 0.5;
  for (let t = 0; t < count; t++) {
    const m = materials[mat[t]],
      id = m.id;
    if (skip?.[t] || m.bg || id === 'foam' || id === 'edge_fall' || id === 'edge_foam') continue;
    const j = 9 * t;
    const a = P[j] * k + center,
      b = -P[j + 1] * k + center;
    const c = P[j + 3] * k + center,
      d = -P[j + 4] * k + center;
    const e = P[j + 6] * k + center,
      f = -P[j + 7] * k + center;
    const x0 = Math.max(0, Math.ceil(Math.min(a, c, e))),
      x1 = Math.min(side - 1, Math.floor(Math.max(a, c, e)));
    if (x1 < x0) continue;
    const y0 = Math.max(0, Math.ceil(Math.min(b, d, f))),
      y1 = Math.min(side - 1, Math.floor(Math.max(b, d, f)));
    if (y1 < y0) continue;
    const ux = c - a,
      uy = d - b,
      vx = e - a,
      vy = f - b,
      A = ux * vy - uy * vx;
    if (Math.abs(A) < 1e-6) continue;
    const z = P[j + 2],
      zu = P[j + 5] - z,
      zv = P[j + 8] - z;
    if (z < -0.1 && z + zu < -0.1 && z + zv < -0.1) continue;
    const type = id === 'sea' ? 2 : id === 'water' || id === 'brook' ? 1 : 0;
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++) {
        const u = ((x - a) * vy - (y - b) * vx) / A,
          v = ((y - b) * ux - (x - a) * uy) / A;
        if (u < -0.0001 || v < -0.0001 || u + v > 1.0001) continue;
        const h = z + u * zu + v * zv,
          n = y * side + x;
        if (h > height[n]) {
          height[n] = h;
          water[n] = type;
        }
      }
  }
  return { height, water };
}
