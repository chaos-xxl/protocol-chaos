// 摆放用的小工具：插值、折线距离、重采样、贴地的水带。
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const byCount = (parts) => [...parts].sort((a, b) => b.count - a.count);
export const has = (part, kind) => !!part?.items?.some((it) => it.kind === kind);
export const regionHas = (region, kind) => !!region?.parts?.some((p) => has(p, kind));

export function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1;
  const t = clamp(((px - ax) * dx + (py - ay) * dy) / l2, 0, 1);
  return [Math.hypot(px - (ax + t * dx), py - (ay + t * dy)), t];
}
/** 点到折线的距离，和最近处的高度（折线的点是 [x, y, h]）。 */
export function polyDist(px, py, pts) {
  let best = Infinity, h = 0;
  for (let i = 0; i + 1 < pts.length; i++) {
    const [d, t] = segDist(px, py, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
    if (d < best) { best = d; h = pts[i][2] + (pts[i + 1][2] - pts[i][2]) * t; }
  }
  return [best, h];
}
export function resample(pts, step) {
  const out = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, ay, ah] = pts[i], [bx, by, bh] = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / step));
    for (let k = 0; k < n; k++) { const t = k / n; out.push([ax + (bx - ax) * t, ay + (by - ay) * t, ah + (bh - ah) * t]); }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
export function ribbon(b, pts, width, mat, zAt) {
  const m = b.mat(mat), last = pts.length - 1;
  if (last < 1) return;
  // 拐弯时两段用同一对端点，闭合处亦然。两边分别贴着地面，弯道上不会露出楔形缺口。
  const closed = Math.hypot(pts[last][0] - pts[0][0], pts[last][1] - pts[0][1]) < 0.0001;
  let a, c;
  for (let i = 0; i <= last; i++) {
    const [x, y] = pts[i];
    const p = pts[i > 0 ? i - 1 : closed ? last - 1 : 0];
    const q = pts[i < last ? i + 1 : closed ? 1 : last];
    const dx = q[0] - p[0], dy = q[1] - p[1], k = 0.5 * width / (Math.hypot(dx, dy) || 1);
    const rx = dy * k, ry = -dx * k;
    const edge = s => [x + s * rx, y + s * ry, zAt(x + s * rx, y + s * ry, i)];
    const left = edge(1), right = edge(-1);
    if (i) b.quad(a, left, right, c, m, [0, 0, 1]);
    a = left; c = right;
  }
}
/** 点在多边形里（偶奇规则）。 */
export function inPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
