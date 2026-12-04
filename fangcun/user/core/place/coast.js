// 海边那件大事在的时候，右前的水换成一片海湾：海岸线从底座前沿弯到右沿，海占住离镜头最近的那个角。
// 底座前、右两个剖面上看得见水层、沙底和水下的珊瑚（参考图：珊瑚海方块）。
import { noise2 } from '../rng.js';
import { SIDE } from '../rules.js';
import { inPoly, resample, segDist } from './util.js';

const H = SIDE / 2;
/** 海岸线的控制点（从前沿到右沿）。size 1 到 5（按海边那件大事的层数），越大海越宽。 */
function controls(size) {
  const k = 0.85 + size * 0.05;
  const base = [[-3.4, -12], [-2.9, -9.6], [-2.0, -7.1], [-0.4, -5.5], [1.8, -4.95], [4.2, -4.7], [6.4, -4.1], [8.4, -3.4], [10.4, -2.8], [12, -2.5]];
  return base.map(([x, y]) => [H + (x - H) * k, -H + (y + H) * k]);
}

export function makeCoast(seed, size = 3) {
  const ctl = controls(size);
  const pts = resample(ctl.map(([x, y]) => [x, y, 0]), 0.4).map(([x, y], i, a) => {
    if (i === 0 || i === a.length - 1) return [x, y];
    const [px, py] = a[i - 1], [nx, ny] = a[i + 1], dx = nx - px, dy = ny - py, l = Math.hypot(dx, dy) || 1;
    const w = (noise2(x * 0.5, y * 0.5, seed + 41) - 0.5) * 0.9;
    return [x - (dy / l) * w, y + (dx / l) * w];
  });
  // 海这一侧的多边形：海岸线 + 右前角。剖面上的两条边往外推 1 厘米，免得和地面的剖面打架
  const e = 0.01;
  const poly = [[pts[0][0], -H - e], ...pts.slice(1, -1), [H + e, pts[pts.length - 1][1]], [H + e, -H - e]];
  const inside = (x, y) => inPoly(x, y, poly);
  const dist = (x, y) => {
    let best = Infinity;
    for (let i = 0; i + 1 < pts.length; i++) best = Math.min(best, segDist(x, y, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1])[0]);
    return best;
  };
  // 到海岸线的距离（海里为负）事先算在一张 0.125 米的格子上，用的时候双线性插值
  const N = 192, step = SIDE / N, grid = new Float32Array((N + 1) * (N + 1));
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
    const x = -H + i * step, y = -H + j * step;
    grid[j * (N + 1) + i] = inside(x, y) ? -dist(x, y) : dist(x, y);
  }
  const signed = (x, y) => {
    const u = Math.max(0, Math.min(N - 1e-6, (x + H) / step)), v = Math.max(0, Math.min(N - 1e-6, (y + H) / step));
    const i = Math.floor(u), j = Math.floor(v), fu = u - i, fv = v - j, r = N + 1;
    const a = grid[j * r + i], b = grid[j * r + i + 1], c = grid[(j + 1) * r + i], d = grid[(j + 1) * r + i + 1];
    return (a * (1 - fu) + b * fu) * (1 - fv) + (c * (1 - fu) + d * fu) * fv;
  };
  return { pts, poly, inside, dist, signed, frontX: pts[0][0], rightY: pts[pts.length - 1][1] };
}
