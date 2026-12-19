// 直接取已生成的水面和地形的交线，河的两端都算。u 沿着四面依次走，d 朝方块外。
import { SIDE } from '../core/rules.js';
export const H = SIDE / 2,
  B = -3.6;
export function xyz(s, u, d, h) {
  if (s === 0) return [u, h, H + d];
  if (s === 1) return [H + d, h, -u];
  if (s === 2) return [-u, h, -H - d];
  return [-H - d, h, u];
}
const sides = (s, x, y) => (s === 0 ? [x, -y] : s === 1 ? [y, x] : s === 2 ? [-x, y] : [-y, -x]);
export const sat = (x) => Math.min(1, Math.max(0, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => {
  const t = sat((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
// 以最高的屋顶和山尖在一整圈中的投影上界取景，防止转到背面才发现楼顶被切掉。
export function rimView(pos) {
  const tilt = 23.5 * Math.PI / 180, sin = Math.sin(tilt), cos = Math.cos(tilt);
  let peak = 12;
  for (let i = 0; i < pos.length; i += 3) {
    if (pos[i + 2] <= 5) continue;
    const radius = Math.sqrt(pos[i] ** 2 + pos[i + 1] ** 2);
    peak = Math.max(peak, radius * sin + pos[i + 2] * cos);
  }
  // 下方留到雾脚。普通小屋多留些天空，高楼则随高度上移。
  const y = Math.max(-2.34, (peak - 17) / (2 * cos));
  return { x: 0, y, z: 0, tilt, zoom: Math.min(.953, 15.35 / (peak - y * cos)) };
}

export function survey(world) {
  if (!world.rim) return null;
  const { pos: P, nrm: N, mat, materials, count, rim } = world;
  const skip = new Uint8Array(count);
  for (const [lo, hi] of rim.bands) skip.fill(1, lo, hi);
  const map = Array.from({ length: 4 }, (_, s) => ({ s, edge: new Float32Array(97).fill(-99), spans: [] }));
  for (let i = 0; i < count; i++) {
    const def = materials[mat[i]],
      id = def.id;
    if (def.bg || id === 'terrain_cut' || (id === 'sea' && N[i * 9 + 2] < 0.9)) skip[i] = 1;
    if (id !== 'terrain' && id !== 'sea' && id !== 'brook') continue;
    const p = 9 * i;
    if (id === 'sea' && N[p + 2] < 0.9) continue;
    if (
      Math.max(Math.abs(P[p]), Math.abs(P[p + 1]), Math.abs(P[p + 3]), Math.abs(P[p + 4]), Math.abs(P[p + 6]), Math.abs(P[p + 7])) <
      H - 0.001
    )
      continue;
    for (const { s, edge, spans } of map) {
      const pts = [];
      for (let j = p; j < p + 9; j += 3) {
        const [u, d] = sides(s, P[j], P[j + 1]),
          h = P[j + 2];
        if (id === 'terrain') {
          if (Math.abs(d - H) < 1e-5) edge[Math.round((u + H) * 4)] = h;
        } else pts.push([u, d - H, h]);
      }
      if (!pts.length) continue;
      const cuts = [];
      for (let j = 0; j < 3; j++) {
        const [a, b, c] = pts[j],
          [d, e, f] = pts[(j + 1) % 3];
        if (Math.abs(b) < 0.00001) cuts.push([a, c]);
        if (b * e < 0) cuts.push([lerp(a, d, b / (b - e)), lerp(c, f, b / (b - e))]);
      }
      if (cuts.length >= 2) {
        const lo = Math.max(-H, Math.min(...cuts.map((a) => a[0]))),
          hi = Math.min(H, Math.max(...cuts.map((a) => a[0])));
        if (hi - lo > 0.0001) spans.push({ lo, hi, z: cuts[0][1], sea: id === 'sea' });
      }
    }
  }
  // 旧池塘的出水口有些终止于岸边。优先用实测水面，只有缺口处补上原有出水口。
  for (const { s, u, width, z } of rim.outlets) {
    const { spans } = map[s];
    // 斜向的溪口可能只切到一侧。中心线两边都已有水才算连续。
    if (!spans.some((f) => u >= f.lo + .04 && u <= f.hi - .04)) {
      spans.push({ lo: Math.max(-H, u - width / 2), hi: Math.min(H, u + width / 2), z, sea: false });
    }
  }
  for (const side of map) {
    const { edge, spans } = side;
    if (edge.some((z) => z < -10)) return null;
    side.top = (u) => {
      const x = sat((u + H) / 24) * 96,
        k = Math.min(95, Math.floor(x));
      return lerp(edge[k], edge[k + 1], x - k);
    };
    const streams = [];
    for (const f of spans.sort((a, b) => a.lo - b.lo)) {
      const m = streams.at(-1);
      if (m && f.lo <= m.hi + 0.003) {
        m.hi = Math.max(m.hi, f.hi);
        if (f.sea) {
          m.sea = true;
          m.z = f.z;
        }
      } else streams.push({ ...f });
    }
    side.spans = streams.filter((f) => f.hi - f.lo > 0.07);
    side.dry = (u) => side.spans.reduce((best, w) => Math.min(best, Math.max(w.lo - u, u - w.hi)), 50);
  }
  return { map, skip, seed: rim.seed, form: rim.form };
}
