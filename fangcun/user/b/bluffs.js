import { H, B, lerp, smooth } from './edgeMap.js';
import { curve, wave, falls } from './rills.js';
import { dye, mix, add } from './cutTools.js';
import { rng } from '../core/rng.js';
const TAU = 6.2831853;
export const grass = ['#799a48', '#789246', '#8caa48', '#668544', '#b3bd56', '#708746', '#688454'];
const pebbles = ['#8a7771', '#907c6d', '#6a6967', '#a9927c', '#b5a08b', '#776956', '#655e58'];
const cold = ['#687579', '#878986', '#a4a098', '#566268', '#728384', '#817e74', '#91877d'];
const earth = ['#a67851', '#825641', '#94624a', '#9d6a4b', '#714f46', '#695951', '#72625b'];
const wet = ['#4a7c7b', '#658884', '#4b7475', '#597679', '#597575', '#54676b', '#536264'];
const green = ['#97ba55', '#658a3d', '#507440', '#bfd361', '#71964c', '#5b8346', '#99b061'];
// 切面用同一个高程序列缝回顶面。地下开口挖进地层，不在表面贴黑图案。
export function land(opts, side, door) {
  const { seed, stone: b } = opts,
    { s, top, dry } = side;
  const v = [0, 0.048, 0.096, 0.155, 0.312, 0.392, 0.477, 0.55, 0.676, 0.784, 0.906, 1];
  const offsets = [0, 0.29, 0.29, 0.14, 0.105, 0.6, 0.59, 0.37, 0.215, 0.69, 0.48, 0.2];
  const drycol = [
    '#92b154',
    '#6b8342',
    '#60503c',
    '#9d7656',
    '#a58262',
    '#82756a',
    '#705945',
    '#755343',
    '#88796a',
    '#72655b',
    '#645b55',
  ];
  const rings = [];
  for (let i = 0; i <= 96; i++) {
    const u = i * 0.25 - H,
      height = top(u),
      wetness = 1 - smooth(-0.13, 0.45, dry(u));
    const n = (k, f) => wave(seed, s, u, k, f) - 0.5;
    // 没入水帘的岩面不需要与陆上细缝同样密，转角和出水口保留原密度。
    if (i % 3 && wetness === 1 && Math.abs(u) < 10.5 && dry(u) < -0.85) continue;
    const thick = height - B;
    const l = door?.roof(u) ?? B;
    const roofInset = door ? smooth(door.width + 0.85, door.width - 0.2, Math.abs(u - door.u)) : 0;
    const k0 = n(1, 0.155),
      k1 = n(20, 0.74),
      k2 = n(30, 2.5);
    const ring = [];
    for (let k = 0; k < v.length; k++) {
      const t = v[k];
      const wob = Math.sin(t * Math.PI) * (0.22 * k0 + 0.074 * k1 + 0.022 * k2 + 0.062 * n(k >> 1, 0.24));
      const r = height - thick * (t + wob);
      const amp = 0.86;
      let d = k ? offsets[k] + amp * (0.56 * k0 + 0.57 * n(9 + (k >> 1), 0.31) + 0.29 * k1 + 0.13 * k2) * smooth(0, 0.12, t) : 0;
      d = lerp(d, k ? -0.03 - 0.01 * Math.sin(30 * t) : 0, roofInset * smooth(0.13, 0.43, t));
      d = lerp(d, k ? -0.084 - 0.19 * t + 0.04 * k1 + 0.04 * k2 : 0, wetness);
      const z = Math.max(l, r);
      if (l > B && z === l) d = -0.045;
      const [x, y] = curve(u, d);
      let color = drycol[Math.min(k, drycol.length - 1)];
      if (k > 1 && k < v.length - 3) color = mix(color, '#77716c', smooth(1.2, 3.3, r) * 0.93);
      if (k < 2) color = mix(color, '#d6b880', 1 - smooth(0.09, 0.66, dry(u)));
      const c = dye(
        mix(color, wet[Math.min(wet.length - 1, Math.floor(t * 7))], wetness),
        0.91 + 0.22 * k0 + 0.12 * k1 + 0.07 * k2 + 0.12 * n(9 + k, 0.53)
      );
      ring.push({ p: [x, y, z], c });
    }
    rings.push(ring);
  }
  for (let k = 0; k < v.length - 1; k++) {
    b.ink(51000 + k);
    for (let i = 1; i < rings.length; i++) {
      const p = rings[i - 1][k + 1].p,
        q = rings[i][k + 1].p,
        a = rings[i][k],
        c = rings[i - 1][k];
      const a0 = dye(a.c, k < 2 ? 0.83 : 0.92),
        c0 = dye(c.c, k < 2 ? 0.83 : 0.92);
      b.quad(p, q, a.p, c.p, c0, a0, a.c, c.c);
    }
  }
}

export function moss(b, r, x, d, z, a, flat = 0.51) {
  const col = r.pick(grass);
  b.lump(x, d, z, a, 0.77 * a, flat * a, col, r(), 1);
  if (r() > 0.46) b.lump(x + 0.58 * a, d + 0.26 * a, z + 0.05 * a, 0.66 * a, 0.43 * a, 0.29 * a, r.pick(grass), r(), 1, 5);
}
export function blades(b, r, x, y, z, h) {
  b.ink();
  for (let k = 0; k < 6; k++) {
    const t = k * 2.39,
      dx = Math.cos(t),
      dy = Math.sin(t),
      w = h * (0.11 + 0.052 * r()),
      d = h * (0.25 + 0.48 * r());
    const a = [x - dy * w, y + dx * w, z],
      c = [x + dy * w, y - dx * w, z],
      f = [x + dx * d, y + dy * d, z + h * (0.37 + 0.76 * r())];
    b.face(a, c, f, r.pick(green));
  }
}
export function sprig(b, r, x, y, z, h, pine = false) {
  const t = (r() - 0.5) * h * 0.34,
    dx = 0.1 + t * 0.15,
    main = [x + t, y + dx, z + h * 0.8];
  b.stem([[x, y, z - 0.16], [x + t * 0.3, y + dx * 0.7, z + h * 0.43], main], h * 0.053, '#62442e', 5, 0.018);
  if (pine) {
    for (let k = 0; k < 3; k++) {
      const a = [x + t * (0.53 + k * 0.19), y + dx, z + h * (0.27 + k * 0.203)];
      b.ink();
      b.rod(
        a,
        add(a, [0.035, 0.01, h * (0.51 - 0.045 * k)]),
        h * (0.32 - k * 0.061),
        0.016,
        ['#395f46', '#507948', '#82a051'][k],
        7,
        true
      );
    }
  } else {
    for (let k = 0; k < 4; k++) {
      const s = k === 3 ? 0.31 : 0.233,
        dir = k * 2.34,
        p =
          k === 3
            ? main
            : add(
                [x + t * 0.66, y + dx * 0.85, z + h * (0.54 + 0.055 * k)],
                [Math.cos(dir) * 0.217 * h, Math.sin(dir) * 0.194 * h, 0]
              );
      if (k < 3) b.rod([x + t * 0.5, y + dx * 0.72, z + 0.35 * h], p, 0.03 * h, 0.011, '#725038', 4);
      b.lump(...p, s * h, s * h * 0.93, s * h * 1.11, k === 3 ? '#a5ba56' : r.pick(grass), r(), 1);
    }
  }
}
function roots(b, r, x, y, z, h) {
  const s = r() - 0.5,
    c = r.pick(['#60412f', '#88532d', '#6e472e', '#795135']);
  let pts = [
    [x, y - 0.16, z + 0.04],
    [x + s * 0.22, y + 0.07, z - 0.22 * h],
    [x + s * 0.76, y - 0.035, z - h * 0.38],
    [x + s * 0.89 - 0.15, y + 0.008, z - h * 0.66],
    [x + s * 0.77 + 0.015, y - 0.082, z - h * 0.83],
    [x + s * 0.83 - 0.02, y - 0.15, z - h],
  ];
  b.stem(pts, 0.082, c, 5, 0.009);
  for (let k = 1; k < 4; k++) {
    const a = pts[k],
      f = (k % 2 === 0 ? 1 : -1) * (0.25 + 0.41 * r());
    b.stem(
      [a, add(a, [f * 0.42, 0.027, -0.18 * h]), add(a, [f, 0.014, -0.235 * h]), add(a, [f + 0.07, -0.084, -0.41 * h])],
      0.041,
      c,
      4,
      0.005
    );
  }
}
export function trail(b, r, x, y, z, h) {
  const n = Math.max(4, Math.ceil(h * 5.3)),
    f = r() * 0.16,
    t = r() * 2.4;
  let p = [x, y - 0.15, z + 0.09];
  b.ink();
  for (let k = 0; k <= n; k++) {
    const a = k / n,
      q = [x + Math.sin(a * 5 + t) * 0.095 + f * a, y + 0.045 * Math.cos(6 * a), z - h * a];
    b.rod(p, q, 0.013, 0.012, '#4a612d', 3);
    p = q;
    const w = (0.115 + 0.059 * r()) * (1.16 - 0.59 * a),
      s = k % 2 ? 1 : -1,
      c = r.pick(green);
    const left = add(q, [0.42 * w * s, 0.14 * w, -1.18 * w]),
      right = add(q, [1.5 * w * s, 0.47 * w, 0.15 * w]),
      toe = add(q, [1.91 * w * s, 0.39 * w, -1.55 * w]),
      mid = add(q, [1.09 * w * s, 0.8 * w, -0.64 * w]);
    b.face(q, left, mid, c);
    b.face(left, toe, mid, c);
    b.face(right, mid, toe, dye(c, 0.86));
    b.face(q, mid, right, dye(c, 0.85));
  }
}
export function shrooms(b, r, x, y, z) {
  for (let k = 0; k < 3; k++) {
    const s = 0.16 + 0.24 * r(),
      p = [x + k * 0.218, y + 0.13 * r(), z - 0.076];
    b.rod(p, add(p, [0.012, 0.024, s]), s * 0.17, s * 0.12, '#e6d5ac', 5);
    b.lump(p[0], p[1], p[2] + s, 0.44 * s, 0.44 * s, 0.25 * s, k === 1 ? '#c95430' : '#ef933e', r(), 1, 6);
  }
}
export function bank(opts, side, door) {
  const { seed, stone: b } = opts,
    { s, top, dry } = side;
  const r = rng(seed ^ ((s + 1) * 67103));
  const safe = (u, f = 0) => dry(u) > f + 0.15 && (!door || Math.abs(door.u - u) > door.width + f + 0.29);
  // 垂下来的根须和藤蔓聚在几个位置，空出来的地方能看清土层。
  for (let u = -11.71; u < 11.86; ) {
    const z = top(u),
      size = 0.19 + r() * 0.41;
    if (dry(u) > size * 0.79) {
      const grove = wave(seed, s, u, 4, 0.245);
      if (grove > 0.29 || r() < 0.32) {
        const d = 0.24;
        moss(b, r, u, d, z - 0.048, size, grove > 0.63 ? 0.69 : 0.47);
        if (grove > 0.66 && r() < 0.88) blades(b, r, u + 0.062, d, z, size * 0.84);
        if (grove > 0.51 && r() > 0.46 && safe(u, 0.18)) {
          const h = 0.55 + r() * 1.37;
          if (r() < 0.6) trail(b, r, u, d + 0.24, z - 0.08, h);
          else roots(b, r, u, d + 0.16, z - 0.08, h * 1.27);
        } else if (grove > 0.4 && r() > 0.7) trail(b, r, u, d + 0.26, z - 0.075, 0.32 + r() * 0.46);
      } else if (r() < 0.56) b.lump(u, 0.13, z - 0.21, size * 0.93, size * 0.59, size * 0.74, r.pick(pebbles), r(), 0, 5);
    }
    u += size + 0.2 + r() * 0.36;
  }
  for (let j = 0; j < 17; j++) {
    const u = r() * 23.6 - 11.8,
      sc = 0.09 + 0.24 * r() * r(),
      h = lerp(B + 0.33, top(u) - 0.49, r());
    if (!safe(u, 0.28)) continue;
    if (r() < 0.38) continue;
    b.lump(u, 0.14, h, sc * 1.28, sc * 0.72, sc * 0.72, r.pick(earth), r(), 1, 5);
  }
  // 较高的背坡用真实突出的石缝接住几簇根，留出整片能看见土色的断面。
  if (side.edge.some((z) => z > 1.85)) {
    for (let j = 0; j < 4; j++) {
      const x = -10.5 + (j + 0.23 + r() * 0.68) * 5.18,
        h = top(x),
        y = h - (1.23 + r() * 0.94);
      if (h < 1.25 || !safe(x, 0.92) || x > 10.94) continue;
      const w = 0.79 + 0.56 * r(),
        d = 0.44;
      for (let k = 0; k < 3; k++) {
        const a = x + (k - 1) * w * 0.76,
          m = y - 0.17 * Math.abs(k - 1) + 0.195 * r(),
          c = k === 1 ? 0.67 : 0.51;
        b.lump(a, d - 0.12, m - 0.44, w * c, 0.46, 0.56, r.pick(pebbles), r(), 2, 6);
        b.lump(a, d + 0.07, m - 0.016, w * c, 0.43, 0.211, r.pick(grass), r(), 1, 6);
        if (k === 0) trail(b, r, a, d + 0.52, m + 0.06, 1.2 + 0.41 * r());
      }
      if (r() > 0.55)
        sprig(b, r, x + 0.11, d + 0.139, y + 0.051, 1.38 + r() * 0.61, opts.form === 'forest' || opts.form === 'mountain');
      else blades(b, r, x + 0.28, d + 0.29, y + 0.046, 0.48);
      roots(b, r, x - 0.41, d + 0.01, top(x - 0.41), h - y + 0.11);
    }
  }
  const num = 6;
  for (let j = 0; j < num; j++) {
    const u = lerp(-10.78, 10.78, (j + r() * 0.67) / num),
      size = 0.63 + r() * 0.58;
    if (!safe(u, 0.79)) continue;
    const z = top(u),
      e = lerp(B + 0.46, z - 0.77, 0.22 + r() * 0.41);
    const w = 0.93;
    const depth = 0.54;
    const stone = r.pick(pebbles);
    b.lump(u, depth * 0.58, e - 0.39, size * w, depth + 0.35, 0.46, stone, r(), 2, 7);
    b.lump(u + 0.4, depth * 0.78, e - 0.73, size * w * 0.69, depth + 0.14, 0.39, r.pick(pebbles), r(), 2, 6);
    moss(b, r, u - 0.07, depth + 0.105, e - 0.08, 0.63 * w, 0.34);
    if (j % 2 === 0) sprig(b, r, u, depth + 0.22, e + 0.064, 1.32 + 0.79 * r(), opts.form === 'forest' || opts.form === 'mountain');
    else if (r() < 0.51) blades(b, r, u + 0.06, depth + 0.35, e + 0.05, 0.47);
    else shrooms(b, r, u - 0.15, depth + 0.25, e - 0.014);
    if (r() < 0.67) trail(b, r, u + 0.15, depth * 1.35 + 0.41, e - 0.09, 0.6 + 0.62 * r());
  }
  for (let u = -11.72; u < 11.9; ) {
    const a = 0.32 + r() * 0.68;
    if (safe(u, 0.26) && (wave(seed, s, u, 7, 0.21) > 0.33 || r() > 0.75)) {
      const d = 0.32;
      b.lump(u, d, B + a * 0.23, a, a * 0.86, a * (0.58 + 0.62 * r()), r.pick(pebbles), r(), 0);
      if (r() > 0.42) moss(b, r, u - 0.17 * a, d + 0.16, B + 0.62 * a, a * 0.79, 0.48);
      if (r() > 0.59) blades(b, r, u + 0.32, d + 0.51, B + 0.052, 0.3 + r() * 0.35);
    }
    u += a + 0.39 + r() * 0.85;
  }
}

// 寸草不生的海面与露出水面的石头分开处理。水帘流到岩顶上，也从岩缝落下。
export function skerries(opts, side, span) {
  const { seed, stone: b } = opts,
    { s } = side,
    { lo, hi, sea } = span;
  const r = rng(seed ^ ((s + 1) * 12169));
  if (sea)
    for (const sign of [-1, 1]) {
      const u = sign < 0 ? lo : hi;
      if (Math.abs(u) > 11.98) continue;
      const { into, basin } = falls(opts, side, span, u);
      const extent = into + 0.14;
      for (let i = 0; i < 6; i++) {
        const f = i * 0.2,
          d = lerp(0.16, extent, f),
          x = u + sign * (0.27 + r() * 0.21);
        const h = lerp(span.z - 0.012, basin + 0.29, 0.15 * f + 0.85 * f * f);
        b.lump(x, d, lerp(B, h, 0.54), 0.42 + 0.27 * r(), 0.45 + 0.186 * r(), (h - B) * 0.53, r.pick(pebbles), r(), 2, 7);
        b.lump(x, d + 0.04, h - 0.082, 0.56, 0.434, 0.33, r.pick(cold), r(), 0, 6);
        if (i === 1 || i === 4) moss(b, r, x + sign * 0.17, d + 0.06, h + 0.19, 0.42, 0.43);
      }
    }
  {
    let p;
    const N = Math.max(3, Math.ceil((hi - lo) * 2.2));
    for (let i = 0; i <= N; i++) {
      const u = lerp(lo, hi, i / N),
        { z1, d2 } = falls(opts, side, span, u);
      const z = z1 - 0.12,
        cut = d2 - 0.05;
      const pts = [
        [-0.14, z],
        [cut, z],
        [cut - 0.08, z - 0.35],
        [cut - 0.37, z - 0.62],
        [-0.15, B],
      ].map(([d, y]) => [...curve(u, d), y]);
      if (p)
        for (let j = 0; j < 4; j++) {
          b.ink(53412 + j);
          b.quad(p[j + 1], pts[j + 1], pts[j], p[j], ['#5f8680', '#52716d', '#50676a', '#4b6367'][j]);
        }
      p = pts;
    }
  }
  if (!sea) {
    for (const x of [-1, 1]) {
      const u = x < 0 ? lo : hi,
        { z1, d2, into } = falls(opts, side, span, u);
      for (let k = 0; k < 5; k++) {
        const a = 0.19 + r() * 0.27;
        b.lump(
          u + x * (a * 0.19 + 0.22 * r()),
          k * 0.31 + 0.19 + 0.16 * r(),
          B + a * 0.2,
          a,
          a * 1.16,
          a * 1.18,
          r.pick(cold),
          r(),
          0
        );
      }
      b.lump(u + x * 0.22, 0.14, span.z - 0.23, 0.35, 0.42, 0.33, r.pick(cold), r(), 0);
      moss(b, r, u + x * 0.34, 0.15, span.z, 0.26, 0.49);
      b.lump(u + x * 0.19, d2 * 0.65, z1 - 0.38, 0.55, 0.62, 0.63, r.pick(cold), r(), 2);
      moss(b, r, u + x * 0.24, d2 * 0.73, z1 + 0.14, 0.41, 0.39);
      blades(b, r, u + x * 0.45, into + 0.4, B + 0.08, 0.42 + r() * 0.32);
    }
    return;
  }
  // 几块基岩从下层水帘里露头，留出连续的落水和短暂的喘息。
  {
    const pick = rng(seed ^ (83471 + s * 315));
    for (let u = lo + 2.29 + pick() * 1.84; u < hi - 1.29; u += 3.12 + pick() * 7.75) {
      const { z1, d2, into } = falls(opts, side, span, u);
      const a = 0.63 + pick() * 0.91,
        lip = Math.min(span.z - 0.37, z1 + 0.41 * pick() - 0.6 * wave(seed, s, u, 33, 0.36));
      const z = (B + lip) * 0.5,
        h = (lip - B) * 0.5,
        d = into - (lip > z1 ? 0.18 : 0.02);
      const tint = pick.pick(['#778184', '#4a5d63', '#546268', '#787d78', '#83847e', '#706c6b']),
        open = pick() > 0.35 ? 1 : -1;
      b.lump(...curve(u, d), z - 0.18, a * 1.23, 0.73 * a, h + 0.21, tint, pick(), 0, 7);
      b.lump(...curve(u + open * a * 0.79, d + 0.26), z - h * 0.41, a * 0.76, 0.43 * a, h * 0.91, pick.pick(cold), pick(), 0, 5);
      b.lump(...curve(u - open * a * 0.72, d + 0.31), z - h * 0.61, a * 0.87, 0.54 * a, h * 0.68, pick.pick(cold), pick(), 0, 6);
      if (pick() > 0.43) {
        moss(b, pick, ...curve(u, d + 0.09), lip - 0.104, a * 0.56, 0.275);
        blades(b, pick, ...curve(u + 0.08, d + 0.19), lip - 0.077, 0.27 + 0.19 * pick());
      }
      b.lump(...curve(u + 0.03, d + 0.53), B + 0.07, a * 0.96, 0.58 * a, 0.62 * a, pick.pick(cold), pick(), 0, 6);
    }
  }
  for (let u = lo + 0.36; u < hi - 0.2; ) {
    const { d1, d2, z1, into, out, shelf, mass } = falls(opts, side, span, u);
    const spot = wave(seed, s, u, 41, 0.184);
    if (spot > 0.54 || r() > 0.89) {
      const a = 0.26 + 0.53 * r();
      const h = 0.29 + a * 0.47;
      const d = d2 - 0.19 + 0.1 * r();
      b.lump(...curve(u, d - 0.08), z1 - 0.18, a * 1.65, a * 0.91, h, r.pick(cold), r(), 0, 7);
      if (spot > 0.65) b.lump(...curve(u + 0.41, d + 0.17), z1 - 0.45, a * 0.96, a * 0.62, h * 0.82, r.pick(cold), r(), 2);
      if (spot > 0.71 && r() > 0.41) moss(b, r, ...curve(u, d - 0.02), z1 + h * 0.62, 0.64 * a, 0.37);
    }
    if (spot > 0.44 || r() > 0.86) {
      const a = 0.21 + r() * 0.56;
      const d = into - 0.25 + r() * 0.41;
      const h = a * (0.71 + 0.99 * r());
      b.lump(...curve(u, d), B + h * 0.2, a * 1.3, a * 0.94, h, r.pick(cold), r(), 0);
      b.lump(...curve(u + 0.46 * a, d + 0.46 * a), B + 0.13, a * 0.8, a * 0.68, h * 0.53, r.pick(cold), r(), 0);
    }
    u += 0.64 + r() * 0.92;
  }
}
