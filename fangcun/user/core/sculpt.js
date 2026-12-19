// 手捏版只从原来的面求形状。输入和输出沿用积木坐标，旧顶点、物件编号和布景种子都不改。
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = a => { const d = Math.hypot(...a) || 1; return a.map(x => x / d); };
const point = (pos, offset) => [pos[offset], pos[offset + 1], pos[offset + 2]];

function surface(count) {
  const pos = new Float32Array(count * 9), nrm = new Float32Array(count * 9);
  const source = new Uint8Array(count * 3);
  let at = 0;
  function vertex({ p, n, uv }) {
    source[at / 3] = uv ?? 0;
    pos.set(p, at); nrm.set(n, at); at += 3;
  }
  function face(a, b, c) {
    const x = sub(b.p, a.p), y = sub(c.p, a.p);
    const cross = [x[1]*y[2] - x[2]*y[1], x[2]*y[0] - x[0]*y[2], x[0]*y[1] - x[1]*y[0]];
    const flip = dot(cross, a.n) + dot(cross, b.n) + dot(cross, c.n) < 0;
    vertex(a); vertex(flip ? c : b); vertex(flip ? b : c);
  }
  function quad(a, b, c, d) { face(a, b, c); face(a, c, d); }
  return { pos, nrm, source, face, quad };
}

const faces = [[4, 5, 7, 6], [0, 1, 5, 4], [1, 3, 7, 5], [2, 0, 4, 6], [3, 2, 6, 7], [0, 2, 3, 1]];
const planes = [2, 1, 0, 0, 1, 2];
const fixed = /^(soil|glass|window|band|terrain|track|wall_side|bridge_span|paving|stripe|stairs|frame|fence|stp_steps|books?|office|plate)/;
export function canRound(m) {
  return !m.water && !m.bg && !m.emissive && !m.ground && !m.sway && !fixed.test(m.id) &&
    !['terrain', 'mask', 'mountain'].includes(m.pat?.t);
}

// Builder.box 先画顶面，再画四侧。用三个邻边恢复已经过旋转和缩放的坐标系。
// 每个角拆出三个落点。12 道倒角和 8 个角面共用原来六个面的法线，接缝处自然连续。
export function roundBox(pos, start, material) {
  const k = start * 9;
  const top = point(pos, k), root = point(pos, k + 18);
  const edges = [sub(point(pos, k + 3), top), sub(point(pos, k + 15), top), sub(top, root)];
  const sizes = edges.map(p => Math.hypot(...p)), min = Math.min(...sizes), max = Math.max(...sizes);
  if (min < .057 || max < .23 || max > 7.6) return null;
  // 紧挨的窗棂和金属栏杆保持原方形，免得远处留下亮缝。
  if (min < .108 && /^(metal|white|stone_trim|bridge_stone)/.test(material)) return null;
  const stone = /^(stone|mrock|rock|curb)/.test(material);
  const soft = /^(hull|sofa|cushion|crate|ac|black|bc_|bedding|pillow|toy)/.test(material);
  const radius = Math.min(stone ? .108 : soft ? .092 : .074, min * (stone ? .29 : soft ? .32 : .225));
  const shape = surface(44), axes = edges.map(unit);
  const corners = [];
  for (let bits = 0; bits < 8; bits++) {
    const v = root.slice(), points = [];
    for (let i = 0; i < 3; i++) if (bits & 1 << i) {
      for (let d = 0; d < 3; d++) v[d] += edges[i][d];
    }
    for (let i = 0; i < 3; i++) {
      const p = v.slice(), n = axes[i].map(x => bits & 1 << i ? x : -x);
      for (let j = 0; j < 3; j++) if (j !== i) {
        const inset = bits & 1 << j ? -radius : radius;
        for (let d = 0; d < 3; d++) p[d] += axes[j][d] * inset;
      }
      points.push({ p, n });
    }
    corners.push(points);
  }
  faces.forEach((bits, i) => {
    const pts = bits.map((s, j) => {
      const v = corners[s][planes[i]];
      v.uv = i < 5 ? i * 6 + (j === 3 ? 5 : j) : corners[s][1].uv;
      return v;
    });
    shape.quad(...pts);
  });
  for (let i = 0; i < 3; i++) {
    const j = (i + 1) % 3, k = (j + 1) % 3;
    for (let bits = 0; bits < 8; bits++) if (!(bits & 1 << i)) {
      const a = corners[bits], b = corners[bits | 1 << i];
      shape.quad(a[j], a[k], b[k], b[j]);
    }
  }
  for (const row of corners) shape.face(...row);
  return shape;
}

// 常绿松每层本来有 48 个面。用松针簇的面补上低垂的裙边，保留树干倾向和各自的大小。
export function roundFir(pos, start, layer) {
  const ring = [];
  for (let i = 0; i < 12; i++) ring.push(point(pos, (start + i * 3 + 2 * Math.ceil(i / 2)) * 9));
  const top = point(pos, start * 9 + 24);
  const cx = ring.reduce((a, p) => a + p[0], 0) / 12, cy = ring.reduce((a, p) => a + p[1], 0) / 12;
  const z = Math.min(...ring.map(p => p[2])), height = top[2] - z;
  if (height < .01) return null;
  const r = ring.reduce((a, p) => a + Math.hypot(p[0] - cx, p[1] - cy), 0) / 12;
  const angle = Math.atan2(ring[0][1] - cy, ring[0][0] - cx);
  const high = { p: top, n: [0, 0, 1] }, low = { p: [cx, cy, z - .07 * height], n: [0, 0, -1] };
  const rim = [], middle = [], edge = [];
  for (let i = 0; i < 12; i++) {
    const a = angle + i * Math.PI / 6, x = Math.cos(a), y = Math.sin(a);
    const warp = .06 * Math.cos(a * 3 + 1.7 * layer) + .03 * Math.sin(5 * a);
    const drop = .046 * Math.cos(4 * a + layer);
    function at(scale, t, slope) {
      const d = r * (scale + warp);
      return { p: [cx + (top[0] - cx) * t + d * x, cy + (top[1] - cy) * t + d * y, z + height * (t - drop)],
        n: unit([x, y, slope]) };
    }
    rim.push(at(1.06, .118, -.20));
    middle.push(at(layer === 2 ? .655 : .73, .62, .78));
    edge.push({ p: rim[i].p, n: unit([x, y, -.66]) });
  }
  const shape = surface(48);
  for (let i = 0; i < 12; i++) {
    const j = (i + 1) % 12;
    shape.quad(rim[i], rim[j], middle[j], middle[i]);
    shape.face(middle[i], middle[j], high);
    if (!(i % 2)) for (let k = i; k < i + 2; k++) shape.face(edge[(k + 1) % 12], edge[k], low);
  }
  return shape;
}

// 侧壁上的岩石、矮树、洞里的狐狸原本共用一批平面。
// 在每个椭球自身的坐标系里柔化法线，贴近底部的切口仍保留一些原面方向。
export function roundPebbles(position, original, groups) {
  const out = original.slice();
  for (let i = 0; i < groups.length; i += 8) {
    const cx = groups[i + 2], cy = groups[i + 3], cz = groups[i + 4];
    const sx = groups[i + 5] ** -1.6, sy = groups[i + 6] ** -1.6, sz = groups[i + 7] ** -1.6;
    for (let j = groups[i]; j < groups[i + 1]; j += 3) {
      let x = (position[j] - cx) * sx, y = (position[j + 1] - cy) * sy, z = (position[j + 2] - cz) * sz;
      const a = out[j], b = out[j + 1], c = out[j + 2];
      // 双面材质的正反面分别朝外和朝内。
      const sign = x * a + y * b + z * c >= 0 ? 1 : -1;
      const s = sign / Math.max(.00001, Math.sqrt(x*x + y*y + z*z));
      x = x*s + .235*a; y = y*s + .235*b; z = z*s + .235*c;
      const len = 1 / Math.sqrt(x*x + y*y + z*z);
      out[j] = x*len; out[j+1] = y*len; out[j+2] = z*len;
    }
  }
  return out;
}
