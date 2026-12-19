import * as T from 'three';
import { xyz, lerp } from './edgeMap.js';
const color = new T.Color(),
  PI = Math.PI,
  Tau = 2 * PI;
const colors = new Map();
function rgb(c) {
  if (typeof c !== 'string') return c;
  if (!colors.has(c)) colors.set(c, color.set(c).toArray());
  return colors.get(c);
}
export function dye(c, s) {
  const [r, g, b] = rgb(c);
  return [r * s, g * s, b * s];
}
export function mix(a, b, r) {
  const [x, y, z] = rgb(a),
    q = rgb(b);
  return [lerp(x, q[0], r), lerp(y, q[1], r), lerp(z, q[2], r)];
}
export const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const mul = (a, s) => [s * a[0], s * a[1], s * a[2]];
export const norm = (a) => mul(a, 1 / (Math.hypot(...a) || 1));
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// 用顶点色把各自的小物件并成一批。id 只用来确定手绘时哪些边要描线。
export class Brush {
  constructor() {
    this.minimum = -3.594;
    this.p = [];
    this.c = [];
    this.n = [];
    this.i = [];
    this.forms = [];
    this.side = 0;
    this.pen = 51800;
  }
  ink(id) {
    this.pen = id ?? this.pen + 1;
    if (this.pen > 65000) this.pen = 51800;
  }
  face(a, b, c, ca, cb = ca, cc = ca, na, nb, nc) {
    const s = this.side,
      A = xyz(s, ...a),
      D = xyz(s, ...b),
      E = xyz(s, ...c);
    A[1] = Math.max(this.minimum, A[1]);
    D[1] = Math.max(this.minimum, D[1]);
    E[1] = Math.max(this.minimum, E[1]);
    const v = cross(sub(D, A), sub(E, A)),
      l = Math.hypot(...v);
    if (l <= 0.0000005) return;
    const n = mul(v, 1 / l);
    this.p.push(...A, ...D, ...E);
    this.c.push(...rgb(ca), ...rgb(cb), ...rgb(cc));
    const k = this.pen & 255,
      j = this.pen >> 8;
    this.i.push(k, j, k, j, k, j);
    if (!na) this.n.push(...n, ...n, ...n);
    else {
      const axis = xyz(s, 0, 0, 0);
      let t = sub(xyz(s, ...na), axis),
        u = sub(xyz(s, ...nb), axis),
        w = sub(xyz(s, ...nc), axis);
      if (dot(n, add(add(t, u), w)) < 0) {
        t = mul(t, -1);
        u = mul(u, -1);
        w = mul(w, -1);
      }
      this.n.push(...t, ...u, ...w);
    }
  }
  quad(a, b, c, d, col, cb = col, cc = col, cd = col) {
    this.face(a, b, c, col, cb, cc);
    this.face(a, c, d, col, cc, cd);
  }
  block(x, d, z, w, l, h, c, rot = 0) {
    this.ink();
    const p = (u, v, y) => [
      x + u * w * Math.cos(rot) - v * l * Math.sin(rot),
      d + v * l * Math.cos(rot) + u * w * Math.sin(rot),
      z + y * h,
    ];
    const a = p(-0.5, 0.5, -0.5),
      b = p(0.5, 0.5, -0.5),
      e = p(0.5, -0.5, -0.5),
      f = p(-0.5, -0.5, -0.5);
    const A = p(-0.5, 0.5, 0.5),
      B = p(0.5, 0.5, 0.5),
      E = p(0.5, -0.5, 0.5),
      F = p(-0.5, -0.5, 0.5);
    this.quad(a, b, B, A, c);
    this.quad(b, e, E, B, c);
    this.quad(e, f, F, E, c);
    this.quad(f, a, A, F, c);
    this.quad(A, B, E, F, c);
    this.quad(a, f, e, b, c);
  }
  // 两个截面，叶子、木料、细根、岩锥共用。
  rod(a, b, r, s, c, N = 5, cap = false) {
    const w = norm(sub(b, a));
    let x = norm(cross(w, Math.abs(w[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])),
      y = cross(w, x);
    let p0, p1;
    for (let i = 0; i <= N; i++) {
      const t = (i * Tau) / N,
        v = add(mul(x, Math.cos(t)), mul(y, Math.sin(t))),
        lo = add(a, mul(v, r)),
        hi = add(b, mul(v, s));
      if (i) {
        this.quad(p0, p1, hi, lo, c);
        if (cap) {
          this.face(a, p0, lo, c);
          this.face(b, hi, p1, c);
        }
      }
      p0 = lo;
      p1 = hi;
    }
  }
  stem(pts, r, c, n = 4, end = 0.01) {
    this.ink();
    let a = r;
    for (let k = 1; k < pts.length; k++) {
      const b = lerp(r, end, k / (pts.length - 1));
      this.rod(pts[k - 1], pts[k], a, b, c, n);
      a = b;
    }
  }
  // 有切面的小岩块、蓬松的树团。底面略深，让红土显得有厚度。
  lump(x, d, z, w, l, h, c, seed = 0, kind = 0, n = 6) {
    this.ink();
    // 保留每块岩石和叶团的中心与半径。只有首次选择手捏时才用它们计算柔和的法线。
    const from = this.p.length;
    const v = seed * 31.3,
      dx = Math.sin(v + 1.82) * 0.15,
      dy = Math.cos(v + 0.91) * 0.17;
    const leaf = kind === 1;
    const rows = leaf
      ? [
          [-1, 0],
          [-0.26, 0.96],
          [0.52, 0.84],
          [1, 0],
        ]
      : kind === 2
        ? [
            [-1, 0.65],
            [-0.12, 1],
            [0.78, 0.92],
            [1, 0.77],
          ]
        : [
            [-1, 0],
            [-0.37, 0.98],
            [0.37, 0.95],
            [0.82, 0.66],
            [1, 0],
          ];
    const skew = Math.cos(v * 2.8) * (leaf ? 0.13 : 0.19);
    let prev = [];
    for (const [a, t] of rows) {
      const row = [];
      for (let i = 0; i < n; i++) {
        const b = (Tau * (i + 0.12 * Math.sin(2.7 * i + v))) / n + v + a * (leaf ? 0.26 : 0.07);
        const r = t * (0.95 + 0.12 * Math.cos(i * 2.211 + v * 0.9) + 0.038 * Math.sin(a * 8 + i * 7.32 + v)),
          u = Math.cos(b) * r,
          j = Math.sin(b) * r;
        row.push([x + w * (u + a * dx), d + l * (j + a * dy), z + h * (a + skew * u + 0.095 * j + 0.06 * t * Math.cos(i + v))]);
      }
      const col = dye(c, 0.88 + a * 0.16);
      if (prev.length)
        for (let i = 0; i < n; i++) {
          const k = (i + 1) % n;
          this.quad(prev[i], row[i], row[k], prev[k], col);
        }
      if (kind === 2 && (a === 1 || a === -1)) for (let i = 1; i + 1 < n; i++) this.face(row[0], row[i], row[i + 1], col);
      prev = row;
    }
    if (this.p.length > from && w > 0 && l > 0 && h > 0) {
      const odd = this.side % 2;
      this.forms.push(from, this.p.length, ...xyz(this.side, x, d, z), odd ? l : w, h, odd ? w : l);
    }
  }
  mesh(id, lampClock = null) {
    if (!this.p.length) return;
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3));
    g.setAttribute('inkId', new T.Uint8BufferAttribute(this.i, 2, true));
    const m = new T.MeshStandardMaterial({
      roughness: 0.95,
      metalness: 0,
      vertexColors: true,
      side: T.DoubleSide,
      shadowSide: T.DoubleSide,
    });
    if (lampClock) {
      m.customProgramCacheKey = () => 'lit-rock';
      // 灯芯微微明暗，晶石上的反光缓缓上移。沿用灯和晶石的合批，只在顶点取一次相位。
      m.onBeforeCompile = (s) => {
        s.uniforms.uTime = lampClock;
        s.vertexShader = 'uniform float uTime; varying float vGlow;\n' + s.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
           float cycle = PI2 * uTime / 18.;
           float offset = dot(position.xz, vec2(1.7, 1.31));
           float wick = .126*sin(5.*cycle+offset) + .051*cos(11.*cycle-offset);
           float glint = .31*sin(3.*cycle + offset - position.y*5.2);
           vGlow = 1.52 + mix(wick, glint, step(color.r, color.b));`
        );
        s.fragmentShader = 'varying float vGlow;\n' + s.fragmentShader.replace(
          '#include <emissivemap_fragment>',
          '#include <emissivemap_fragment>\ntotalEmissiveRadiance=diffuseColor.rgb*vGlow;'
        );
      };
    } else {
      m.customProgramCacheKey = () => 'warm-grit';
      m.onBeforeCompile = (s) => {
        s.vertexShader =
          'varying vec3 vDirt;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvDirt=position;');
        s.fragmentShader =
          'varying vec3 vDirt;\n' +
          s.fragmentShader.replace(
            '#include <color_fragment>',
            `#include <color_fragment>
         vec3 qD=floor(vDirt*vec3(27.,29.,27.));
         float fleck=fract(dot(fract(qD*.34567),fract(qD.zxy*.731)));
         float line=sin(vDirt.y*32.+sin(dot(vDirt.xz,vec2(.95,1.4))*2.)*2.33+sin(vDirt.y*6.))*.024;
         diffuseColor.rgb *= 1.+line+.087*(fleck-.5)+.10*smoothstep(.95,.99,fleck);
         totalEmissiveRadiance+=diffuseColor.rgb*.087;`
          );
      };
    }
    const o = new T.Mesh(g, m);
    o.userData.def = { id };
    if (this.forms.length && !lampClock) o.userData.forms = new Float32Array(this.forms);
    o.castShadow = !lampClock;
    o.receiveShadow = !lampClock;
    return o;
  }
}
