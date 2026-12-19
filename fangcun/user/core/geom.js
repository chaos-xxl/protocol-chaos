// 积木：方块、圆柱、球、拉伸面、坡屋顶、带洞口的墙、地形、贴花。
// 物件只描述形状和材质，不碰像素：A 把三角形一格一格画出来，B 交给显卡画，同一份积木两边都能用。
// 坐标：x 向右，y 向后，z 向上（和宣传版的 Blender 一致）；单位大约是米。镜头在右前方（+x、-y 一侧）。
import { MATERIALS } from './materials.js';
import { Parts } from './parts.js';
import { rng } from './rng.js';

const EPS = 1e-9;

function quarter(deg) {
  const q = deg / 90;
  if (Math.abs(q - Math.round(q)) < 1e-9) {
    const k = ((Math.round(q) % 4) + 4) % 4;
    return [[1, 0], [0, 1], [-1, 0], [0, -1]][k];
  }
  const r = (deg * Math.PI) / 180;
  return [Math.cos(r), Math.sin(r)];
}

function signedArea(poly) {
  let a = 0;
  for (let i = 0, n = poly.length; i < n; i++) {
    const [x0, y0] = poly[i], [x1, y1] = poly[(i + 1) % n];
    a += x0 * y1 - x1 * y0;
  }
  return a / 2;
}

/** 简单多边形（可以是凹的）切成三角形，耳切法。poly 要逆时针。 */
export function triangulate(poly) {
  const idx = poly.map((_, i) => i), out = [];
  const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const inside = (p, a, b, c) => cross(a, b, p) >= -EPS && cross(b, c, p) >= -EPS && cross(c, a, p) >= -EPS;
  let guard = 0;
  while (idx.length > 3 && guard++ < 10000) {
    let cut = false;
    for (let k = 0; k < idx.length; k++) {
      const i0 = idx[(k + idx.length - 1) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length];
      const a = poly[i0], b = poly[i1], c = poly[i2];
      const cr = cross(a, b, c);
      if (cr <= EPS) { if (Math.abs(cr) <= EPS) { idx.splice(k, 1); cut = true; break; } continue; }
      let ok = true;
      for (const j of idx) {
        if (j === i0 || j === i1 || j === i2) continue;
        if (inside(poly[j], a, b, c)) { ok = false; break; }
      }
      if (!ok) continue;
      out.push([i0, i1, i2]); idx.splice(k, 1); cut = true; break;
    }
    if (!cut) break;   // 自相交之类的坏多边形：剩下的不切了
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]]);
  return out;
}

export class Builder extends Parts {
  constructor({ seed = 1 } = {}) {
    super();
    this.P = []; this.N = []; this.M = []; this.O = [];
    this.mats = []; this.matIds = new Map(); this.custom = {};
    this.stack = [[0, 0, 0, 1, 0, 1]];   // 平移 x、y、z，旋转 cos、sin，缩放
    this.obj = 0; this.nextObj = 1;
    this.seed = seed;
    this.rand = rng(seed);
    this.min = [Infinity, Infinity, Infinity]; this.max = [-Infinity, -Infinity, -Infinity];
    this.decals = 0;
    this.lights = [];
    this.actors = [];
    this.features = [];
    this.covers = [];
    // 只记可能收圆的方块和常绿松枝从哪一面开始，积木本身保持原样。
    this.boxStarts = []; this.firStarts = [];
  }

  // ---------------------------------------------------------------- 材质与变换

  mat(id) {
    let i = this.matIds.get(id);
    if (i !== undefined) return i;
    const def = MATERIALS[id] || this.custom[id];
    if (!def) throw new Error(`没有这种材质：${id}`);
    i = this.mats.length; this.mats.push(def); this.matIds.set(id, i);
    if (def.pat?.alt) this.mat(def.pat.alt);
    if (def.pat?.mortar) this.mat(def.pat.mortar);
    if (def.pat?.snow) { this.mat(def.pat.snow); this.mat(def.pat.rock); }
    return i;
  }

  /** 在 (x, y, z) 处、转 rot 度、放大 scale 倍画 fn 里的东西。at(x, y, z, fn) 也行。 */
  at(x, y, z, opts, fn) {
    if (typeof opts === 'function') { fn = opts; opts = {}; }
    if (typeof opts === 'number') opts = { rot: opts };
    const [tx, ty, tz, c, s, k] = this.stack[this.stack.length - 1];
    const [c2, s2] = quarter(opts.rot || 0), k2 = opts.scale || 1;
    this.stack.push([tx + k * (c * x - s * y), ty + k * (s * x + c * y), tz + k * z, c * c2 - s * s2, s * c2 + c * s2, k * k2]);
    try { fn(); } finally { this.stack.pop(); }
  }

  /** fn 里画的东西算一个物体：A 只在不同物体之间描轮廓。 */
  object(fn) {
    const prev = this.obj; this.obj = this.nextObj++;
    try { fn(); } finally { this.obj = prev; }
  }

  // 在材质合批之前记住实际画出的三角形。这里只留本张画的局部编号，不把文字塞进几何体。
  tag(start, source, kind, view = {}) {
    if (this.M.length <= start) return;
    const keys = (Array.isArray(source) ? source : [source]).map(s => s?.key).filter(Boolean);
    if (keys.length || view.scenery) this.features.push({ start, end: this.M.length, keys, kind, ...view });
  }

  feature(source, kind, draw, view) {
    const start = this.M.length, result = draw();
    this.tag(start, source, kind, view);
    return result;
  }

  // 看进一间小屋时，只收起挡住视线的屋顶、门楣或这一层的栏杆。
  cover(room, draw) {
    const start = this.M.length;
    draw();
    if (room?.key && this.M.length > start) this.covers.push({ key: room.key, start, end: this.M.length });
  }

  _v(p) {
    const [tx, ty, tz, c, s, k] = this.stack[this.stack.length - 1];
    return [tx + k * (c * p[0] - s * p[1]), ty + k * (s * p[0] + c * p[1]), tz + k * p[2]];
  }
  _n(n) {
    const t = this.stack[this.stack.length - 1], c = t[3], s = t[4];
    return [c * n[0] - s * n[1], s * n[0] + c * n[1], n[2]];
  }

  // ---------------------------------------------------------------- 最底层

  tri(a, b, c, mat, na, nb = na, nc = na) {
    const m = typeof mat === 'number' ? mat : this.mat(mat);
    for (const [p, n] of [[a, na], [b, nb], [c, nc]]) {
      const w = this._v(p), wn = this._n(n);
      this.P.push(w[0], w[1], w[2]); this.N.push(wn[0], wn[1], wn[2]);
      for (let i = 0; i < 3; i++) { if (w[i] < this.min[i]) this.min[i] = w[i]; if (w[i] > this.max[i]) this.max[i] = w[i]; }
    }
    this.M.push(m); this.O.push(this.obj);
  }

  quad(a, b, c, d, mat, n) { this.tri(a, b, c, mat, n); this.tri(a, c, d, mat, n); }

  // ---------------------------------------------------------------- 积木

  /** 方块：两个对角 (x0,y0,z0)-(x1,y1,z1)。底面看不见，不画。 */
  box(x0, y0, z0, x1, y1, z1, mat) {
    if (x0 > x1) [x0, x1] = [x1, x0];
    if (y0 > y1) [y0, y1] = [y1, y0];
    if (z0 > z1) [z0, z1] = [z1, z0];
    const m = this.mat(mat);
    if (Math.min(x1 - x0, y1 - y0, z1 - z0) >= .06 && Math.max(x1 - x0, y1 - y0, z1 - z0) <= 8)
      this.boxStarts.push(this.M.length);
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], m, [0, 0, 1]);
    this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, [0, -1, 0]);
    this.quad([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], m, [1, 0, 0]);
    this.quad([x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], m, [-1, 0, 0]);
    this.quad([x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1], m, [0, 1, 0]);
  }

  /** 竖着的圆柱或圆台：底面圆心 (cx, cy, z0)，半径 r，高 h；r2 是顶面半径，0 就是圆锥。 */
  cyl(cx, cy, z0, r, h, mat, { r2 = r, sides = 16, start = 0 } = {}) {
    const m = this.mat(mat), slope = (r - r2) / h;
    const a = (i) => start * Math.PI / 180 + (i / sides) * Math.PI * 2;
    for (let i = 0; i < sides; i++) {
      const a0 = a(i), a1 = a(i + 1);
      const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      const n0 = norm([c0, s0, slope]), n1 = norm([c1, s1, slope]);
      const p0 = [cx + r * c0, cy + r * s0, z0], p1 = [cx + r * c1, cy + r * s1, z0];
      const q0 = [cx + r2 * c0, cy + r2 * s0, z0 + h], q1 = [cx + r2 * c1, cy + r2 * s1, z0 + h];
      if (r2 > 0) { this.tri(p0, p1, q1, m, n0, n1, n1); this.tri(p0, q1, q0, m, n0, n1, n0); }
      else this.tri(p0, p1, q0, m, n0, n1, norm([(c0 + c1) / 2, (s0 + s1) / 2, slope]));
      if (r2 > 0) this.tri([cx, cy, z0 + h], q0, q1, m, [0, 0, 1]);
    }
  }

  /** 横着的圆柱，沿 x 从 x0 到 x1（轮子、镜头、管子）。 */
  cylX(x0, x1, cy, cz, r, mat, { sides = 12 } = {}) { this._hcyl('x', x0, x1, cy, cz, r, mat, sides); }
  /** 横着的圆柱，沿 y 从 y0 到 y1。 */
  cylY(y0, y1, cx, cz, r, mat, { sides = 12 } = {}) { this._hcyl('y', y0, y1, cx, cz, r, mat, sides); }
  _hcyl(axis, w0, w1, c1, c2, r, mat, sides) {
    const m = this.mat(mat);
    const P = (w, a) => axis === 'x' ? [w, c1 + r * Math.cos(a), c2 + r * Math.sin(a)] : [c1 + r * Math.cos(a), w, c2 + r * Math.sin(a)];
    const Nr = (a) => axis === 'x' ? [0, Math.cos(a), Math.sin(a)] : [Math.cos(a), 0, Math.sin(a)];
    const C = (w) => axis === 'x' ? [w, c1, c2] : [c1, w, c2];
    const e0 = axis === 'x' ? [-1, 0, 0] : [0, -1, 0], e1 = axis === 'x' ? [1, 0, 0] : [0, 1, 0];
    for (let i = 0; i < sides; i++) {
      const a0 = (i / sides) * Math.PI * 2, a1 = ((i + 1) / sides) * Math.PI * 2;
      this.tri(P(w0, a0), P(w1, a0), P(w1, a1), m, Nr(a0), Nr(a0), Nr(a1));
      this.tri(P(w0, a0), P(w1, a1), P(w0, a1), m, Nr(a0), Nr(a1), Nr(a1));
      this.tri(C(w0), P(w0, a1), P(w0, a0), m, e0);
      this.tri(C(w1), P(w1, a0), P(w1, a1), m, e1);
    }
  }

  /** 球或椭球：球心 (cx, cy, cz)，半径 r，sx/sy/sz 是三个方向的伸缩。 */
  sphere(cx, cy, cz, r, mat, { sx = 1, sy = 1, sz = 1, segs = 14, rings = 9 } = {}) {
    const m = this.mat(mat), rx = r * sx, ry = r * sy, rz = r * sz;
    const pt = (i, j) => {
      const th = (i / segs) * Math.PI * 2, ph = (j / rings) * Math.PI;
      const x = Math.sin(ph) * Math.cos(th), y = Math.sin(ph) * Math.sin(th), z = Math.cos(ph);
      return [[cx + rx * x, cy + ry * y, cz + rz * z], norm([x / sx, y / sy, z / sz])];
    };
    for (let j = 0; j < rings; j++) for (let i = 0; i < segs; i++) {
      const [a, na] = pt(i, j), [b, nb] = pt(i + 1, j), [c, nc] = pt(i + 1, j + 1), [d, nd] = pt(i, j + 1);
      if (j > 0) this.tri(a, d, b, m, na, nd, nb);
      if (j < rings - 1) this.tri(b, d, c, m, nb, nd, nc);
    }
  }

  /**
   * 把一个平面多边形拉伸成实体。points 是 [[u, v], ...]：
   *   axis 'y'：多边形画在 x-z 立面上（u 是 x，v 是 z），沿 y 从 w0 拉到 w1，正面朝 -y
   *   axis 'x'：多边形画在 y-z 立面上（u 是 y，v 是 z），沿 x 从 w0 拉到 w1
   *   axis 'z'：多边形是平面图（u 是 x，v 是 y），从高度 w0 拉到 w1
   * side 和 cap 可以给侧面、两头用不同的材质。
   */
  extrude(points, axis, w0, w1, mat, { side = mat, cap = mat } = {}) {
    let poly = points.map((p) => [p[0], p[1]]);
    if (signedArea(poly) < 0) poly = poly.reverse();
    if (w0 > w1) [w0, w1] = [w1, w0];
    const map = axis === 'y' ? (u, v, w) => [u, w, v] : axis === 'x' ? (u, v, w) => [w, u, v] : (u, v, w) => [u, v, w];
    const mapN = axis === 'y' ? (nu, nv) => [nu, 0, nv] : axis === 'x' ? (nu, nv) => [0, nu, nv] : (nu, nv) => [nu, nv, 0];
    const capN = axis === 'y' ? [[0, -1, 0], [0, 1, 0]] : axis === 'x' ? [[-1, 0, 0], [1, 0, 0]] : [[0, 0, -1], [0, 0, 1]];
    const ms = this.mat(side), mc = this.mat(cap);
    const tris = triangulate(poly);
    // 拉伸方向的换手：axis 'y' 时 (u, v, w) -> (x, y, z) = (u, w, v) 是左手的，三角形朝向反过来，但我们按给定法线着色，不靠绕向
    for (const [i, j, k] of tris) {
      if (axis !== 'z') this.tri(map(...poly[i], w0), map(...poly[j], w0), map(...poly[k], w0), mc, capN[0]);
      this.tri(map(...poly[i], w1), map(...poly[j], w1), map(...poly[k], w1), mc, capN[1]);
    }
    for (let i = 0; i < poly.length; i++) {
      const [u0, v0] = poly[i], [u1, v1] = poly[(i + 1) % poly.length];
      const du = u1 - u0, dv = v1 - v0, len = Math.hypot(du, dv);
      if (len < EPS) continue;
      const n = mapN(dv / len, -du / len);
      this.quad(map(u0, v0, w0), map(u1, v1, w0), map(u1, v1, w1), map(u0, v0, w1), ms, n);
    }
  }

  /** 两坡屋顶。屋脊沿 ridge 方向（'x' 或 'y'），檐口在高度 z，屋脊高出 rise；over 是出檐。 */
  gable(x0, y0, x1, y1, z, rise, mat, { ridge = 'x', over = 0.18, end = mat } = {}) {
    if (ridge === 'x') {
      const half = (y1 - y0) / 2, drop = (over * rise) / half, yc = (y0 + y1) / 2;
      this.extrude([[y0 - over, z - drop], [y1 + over, z - drop], [yc, z + rise]], 'x', x0 - over, x1 + over, mat, { side: mat, cap: end });
    } else {
      const half = (x1 - x0) / 2, drop = (over * rise) / half, xc = (x0 + x1) / 2;
      this.extrude([[x0 - over, z - drop], [x1 + over, z - drop], [xc, z + rise]], 'y', y0 - over, y1 + over, mat, { side: mat, cap: end });
    }
  }

  /** 四坡攒尖：底面矩形，顶点在正中，高 rise。 */
  pyramid(x0, y0, x1, y1, z, rise, mat) {
    const m = this.mat(mat), c = [(x0 + x1) / 2, (y0 + y1) / 2, z + rise];
    const corners = [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]];
    for (let i = 0; i < 4; i++) {
      const a = corners[i], b = corners[(i + 1) % 4];
      const n = norm(cross(sub(b, a), sub(c, a)));
      this.tri(a, b, c, m, n);
    }
  }

  /**
   * 一面带洞口的墙。墙在 x-z 立面上，从 x0 到 x1、z0 到 z1，厚度从 y0 到 y1，正面朝 -y。
   * openings：[{ x, z, w, h, arch, niche, back, glass }]
   *   x 是洞口中线，z 是洞口底，w 宽，h 总高（有 arch 时顶上是半圆，半径 w/2，算在 h 里）
   *   niche：给一个深度就是壁龛（不打穿），后壁用 back 材质；不给就是通的
   *   glass：给一个材质就在洞口里嵌一块玻璃（窗）
   */
  wall(x0, x1, y0, y1, z0, z1, mat, openings = []) {
    const ops = openings.map((o) => {
      const l = o.x - o.w / 2, r = o.x + o.w / 2, b = o.z, t = o.z + o.h;
      return { ...o, l, r, b, t, zs: o.arch ? t - o.w / 2 : t };
    });
    // 分界点先夹到墙的范围里再去重，两头保证是墙的原始端点（以前先取整再筛，端点不是整数时会把墙头一整列丢掉）
    const uniq = (a, lo, hi) => {
      const s = a.map((v) => Math.min(hi, Math.max(lo, v))).sort((p, q) => p - q), out = [];
      for (const v of s) if (!out.length || v - out[out.length - 1] > 1e-6) out.push(v);
      out[0] = lo; out[out.length - 1] = hi;
      return out;
    };
    const xs = uniq([x0, x1, ...ops.flatMap((o) => [o.l, o.r])], x0, x1);
    const zs = uniq([z0, z1, ...ops.flatMap((o) => [o.b, o.t])], z0, z1);
    const open = (xm, zm) => ops.some((o) => xm > o.l && xm < o.r && zm > o.b && zm < o.t);
    for (let j = 0; j + 1 < zs.length; j++) {
      const za = zs[j], zb = zs[j + 1], zm = (za + zb) / 2;
      let run = null;
      for (let i = 0; i + 1 < xs.length; i++) {
        const xa = xs[i], xb = xs[i + 1];
        if (!open((xa + xb) / 2, zm)) { run = run ? [run[0], xb] : [xa, xb]; continue; }
        if (run) { this.box(run[0], y0, za, run[1], y1, zb, mat); run = null; }
      }
      if (run) this.box(run[0], y0, za, run[1], y1, zb, mat);
    }
    for (const o of ops) {
      const rad = o.w / 2, steps = 8;
      const arc = (a0, a1) => Array.from({ length: steps + 1 }, (_, k) => {
        const a = a0 + ((a1 - a0) * k) / steps;
        return [o.x + rad * Math.cos(a), o.zs + rad * Math.sin(a)];
      });
      if (o.arch) {   // 拱肩：洞口外框顶上两角，减去半圆
        this.extrude([[o.l, o.zs], ...arc(Math.PI, Math.PI / 2).slice(0, -1), [o.x, o.t], [o.l, o.t]], 'y', y0, y1, mat);
        this.extrude([[o.x, o.t], ...arc(Math.PI / 2, 0).slice(1), [o.r, o.zs], [o.r, o.t]], 'y', y0, y1, mat);
      }
      const inner = o.niche ?? (o.glass ? Math.min(0.06, (y1 - y0) / 2) : null);
      if (inner == null) continue;
      const back = o.niche != null ? (o.back || mat) : o.glass;
      const yb = o.niche != null ? y0 + o.niche : y0 + inner;
      const ye = o.niche != null ? y1 : yb + 0.02;
      this.box(o.l, yb, o.b, o.r, ye, o.zs, back);
      if (o.arch) this.extrude([[o.l, o.zs], [o.r, o.zs], ...arc(0, Math.PI).slice(1, -1)], 'y', yb, ye, back);
    }
  }

  /** 地形：在矩形里按 fn(x, y) 取高度，nx × ny 格，四边往下收到 base。 */
  heightfield(x0, y0, x1, y1, nx, ny, fn, mat, { base = 0, skirt = mat } = {}) {
    const m = this.mat(mat), ms = this.mat(skirt);
    const dx = (x1 - x0) / nx, dy = (y1 - y0) / ny;
    const H = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) H.push(fn(x0 + i * dx, y0 + j * dy));
    const h = (i, j) => H[Math.max(0, Math.min(ny, j)) * (nx + 1) + Math.max(0, Math.min(nx, i))];
    const N = (i, j) => norm([(h(i - 1, j) - h(i + 1, j)) / (2 * dx), (h(i, j - 1) - h(i, j + 1)) / (2 * dy), 1]);
    const P = (i, j) => [x0 + i * dx, y0 + j * dy, h(i, j)];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      this.tri(P(i, j), P(i + 1, j), P(i + 1, j + 1), m, N(i, j), N(i + 1, j), N(i + 1, j + 1));
      this.tri(P(i, j), P(i + 1, j + 1), P(i, j + 1), m, N(i, j), N(i + 1, j + 1), N(i, j + 1));
    }
    // 四边的剖面：高的地方按半米一条切开，剖面的颜色（岩层）才能一层层地变（世界能转，背面的山也会被看见）
    const edge = (pts, n) => {
      for (let k = 0; k + 1 < pts.length; k++) {
        const a = pts[k], b = pts[k + 1], top = Math.max(a[2], b[2]), steps = Math.max(1, Math.ceil((top - base) / 0.5));
        for (let s = 0; s < steps; s++) {
          const z0 = base + ((top - base) * s) / steps, z1 = base + ((top - base) * (s + 1)) / steps;
          const a0 = Math.min(a[2], z0), a1 = Math.min(a[2], z1), b0 = Math.min(b[2], z0), b1 = Math.min(b[2], z1);
          if (a1 - a0 < 1e-6 && b1 - b0 < 1e-6) continue;
          this.quad([a[0], a[1], a0], [b[0], b[1], b0], [b[0], b[1], b1], [a[0], a[1], a1], ms, n);
        }
      }
    };
    edge(Array.from({ length: nx + 1 }, (_, i) => P(i, 0)), [0, -1, 0]);
    edge(Array.from({ length: ny + 1 }, (_, j) => P(nx, j)), [1, 0, 0]);
    edge(Array.from({ length: nx + 1 }, (_, i) => P(nx - i, ny)), [0, 1, 0]);
    edge(Array.from({ length: ny + 1 }, (_, j) => P(0, ny - j)), [-1, 0, 0]);
  }

  /** 贴花：一块朝 -y 的薄板，mask 里为真的格子用 on 材质，其余用 off 材质。用来画招牌上的标志。 */
  decal(x0, x1, z0, z1, y, mask, on, off) {
    const id = `decal_${this.decals++}`;
    const o = this._v([x0, y, z0]), e = this._v([x1, y, z0]);
    const k = this.stack[this.stack.length - 1][5];
    const lu = Math.hypot(e[0] - o[0], e[1] - o[1]);
    this.custom[id] = { ...MATERIALS[off], id, pat: { t: 'mask', mask, o, U: [(e[0] - o[0]) / lu, (e[1] - o[1]) / lu], lu, lv: (z1 - z0) * k, alt: on } };
    this.mat(on);
    this.quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], id, [0, -1, 0]);
  }

  /** 一盏暖光（只给 B 用，A 不画光源）：位置、颜色、强度、照多远。 */
  light(x, y, z, color = '#FFB566', intensity = 1, distance = 4) {
    this.lights.push({ p: this._v([x, y, z]), color, intensity, distance: distance * this.stack[this.stack.length - 1][5] });
  }

  /** 会动的东西（只给 B 用）：锦鲤、雪、落叶、水花、鸟、烟、浮尘。位置按当前坐标系换成世界坐标。 */
  actor(kind, params = {}) {
    const k = this.stack[this.stack.length - 1][5], w = (p) => this._v(p);
    const out = { kind, ...params };
    if (params.at) out.at = w(params.at);
    if (params.box) { const a = w(params.box.slice(0, 3)), c = w(params.box.slice(3)); out.box = [Math.min(a[0], c[0]), Math.min(a[1], c[1]), Math.min(a[2], c[2]), Math.max(a[0], c[0]), Math.max(a[1], c[1]), Math.max(a[2], c[2])]; }
    if (params.r) out.r = params.r * k;
    this.actors.push(out);
  }

  finish() {
    return {
      lights: this.lights,
      actors: this.actors,
      features: this.features, covers: this.covers,
      boxStarts: Uint32Array.from(this.boxStarts), firStarts: Uint32Array.from(this.firStarts),
      pos: Float32Array.from(this.P), nrm: Float32Array.from(this.N),
      mat: Uint16Array.from(this.M), obj: Uint32Array.from(this.O),
      materials: this.mats, count: this.M.length, min: this.min, max: this.max,
    };
  }
}

export function norm(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
