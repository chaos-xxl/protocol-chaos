// 同一件东西在每个人的世界里，前面挡着的东西都不同。第一次走近时，把附近的面
// 投到很小的正交深度格里，比较几个方向能看见多少目标。只在点选时算，结果随世界缓存。
const N = 28, mid = (N - 1) / 2, rad = Math.PI / 180;
const length = N * N;
export function blocks(world) {
  const { count, pos, mat, materials } = world;
  const cover = new Array(count), visible = new Uint8Array(count);
  for (const c of world.covers || []) cover.fill(c.key, c.start, c.end);
  for (let i = 0; i < count; i++) {
    const m = materials[mat[i]];
    if (!m.bg && !m.water && m.id !== 'foam') visible[i] = 1;
  }
  // 连续的面大多属于同一件物体。先按块排掉完全不在小取景框里的面。
  const chunks = [];
  for (let a = 0; a < count; a += 48) {
    const b = Math.min(count, a + 48);
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (let i = a * 9; i < b * 9; i += 3) {
      const x = pos[i], y = pos[i + 1], z = pos[i + 2];
      if (x < x0) x0 = x; if (x > x1) x1 = x;
      if (y < y0) y0 = y; if (y > y1) y1 = y;
      if (z < z0) z0 = z; if (z > z1) z1 = z;
    }
    chunks.push({ a, b, x: (x0 + x1) / 2, y: (y0 + y1) / 2, z: (z0 + z1) / 2,
      dx: (x1 - x0) / 2, dy: (y1 - y0) / 2, dz: (z1 - z0) / 2,
      r: Math.hypot(x1 - x0, y1 - y0, z1 - z0) / 2 });
  }
  return { chunks, visible, cover };
}

export function sight(world, { chunks, visible, cover } = blocks(world)) {
  const { pos } = world, cached = new Map();
  const subject = new Float32Array(length), rest = new Float32Array(length);
  const ax = new Float32Array(3), ay = new Float32Array(3), dz = new Float32Array(3);
  const weights = new Float32Array(length);
  for (let i = 0; i < length; i++) {
    const x = i % N - mid, y = Math.floor(i / N) - mid;
    weights[i] = 1 / (1 + (x * x + y * y) * 0.016);
  }
  function measure(f, angle, elevation) {
    const [cx, cy, cz] = f.center, span = f.focus ? 4 : Math.max(0.5, ...f.size) * 1.13;
    const sx = Math.sin((angle + 45) * rad), sy = Math.cos((angle + 45) * rad);
    const c = Math.cos(elevation * rad), s = Math.sin(elevation * rad), k = N / span;
    subject.fill(-Infinity); rest.fill(-Infinity);
    for (const block of chunks) {
      const x = block.x - cx, y = block.y - cy, z = block.z - cz;
      const d = x * sx - y * sy, half = span / 2 + block.r;
      if (Math.abs(x * sy + y * sx) > half || Math.abs(z * c - d * s) > half || d * c + z * s < -half) continue;
      for (let t = block.a; t < block.b; t++) {
        const own = t >= f.start && t < f.end;
        if (!own && (!visible[t] || (f.inside && cover[t] === f.inside))) continue;
        for (let j = 0, i = t * 9; j < 3; j++, i += 3) {
          const u = pos[i] - cx, v = pos[i + 1] - cy, h = pos[i + 2] - cz, r = u * sx - v * sy;
          ax[j] = mid + k * (u * sy + v * sx);
          ay[j] = mid + k * (h * c - r * s);
          dz[j] = r * c + h * s;
        }
        const x0 = Math.max(0, Math.ceil(Math.min(ax[0], ax[1], ax[2]))), x1 = Math.min(N - 1, Math.floor(Math.max(ax[0], ax[1], ax[2])));
        if (x0 > x1) continue;
        const y0 = Math.max(0, Math.ceil(Math.min(ay[0], ay[1], ay[2]))), y1 = Math.min(N - 1, Math.floor(Math.max(ay[0], ay[1], ay[2])));
        if (y0 > y1) continue;
        const ux = ax[1] - ax[0], uy = ay[1] - ay[0], vx = ax[2] - ax[0], vy = ay[2] - ay[0];
        const area = ux * vy - uy * vx;
        if (Math.abs(area) < 1e-6) continue;
        const out = own ? subject : rest;
        for (let py = y0; py <= y1; py++) for (let px = x0; px <= x1; px++) {
          const a = ((px - ax[0]) * vy - (py - ay[0]) * vx) / area;
          const b = ((py - ay[0]) * ux - (px - ax[0]) * uy) / area;
          if (a < 0 || b < 0 || a + b > 1) continue;
          const at = py * N + px;
          const depth = dz[0] + a * (dz[1] - dz[0]) + b * (dz[2] - dz[0]);
          if (depth > out[at]) out[at] = depth;
        }
      }
    }
    let total = 0, clear = 0;
    for (let i = 0; i < length; i++) if (subject[i] !== -Infinity) {
      total += weights[i];
      if (subject[i] + 0.005 >= rest[i]) clear += weights[i];
    }
    return { fraction: clear / Math.max(1, total), clear };
  }
  return f => {
    if (cached.has(f)) return cached.get(f);
    const angle = f.angle ?? -18, elevation = f.elevation ?? (f.scenery ? 46 : f.inside ? (f.roof ? 29 : 19) : 27);
    let best = { ...f, angle, elevation };
    const visible = measure(f, angle, elevation);
    if (visible.fraction < 0.90 && !f.companion) {
      const choices = f.inside ? (f.roof ? [[-23, 37], [-47, 32], [-9, 54], [-65, 43], [0, 28], [-40, 62]]
        : [[-40, 12], [-53, 18], [-30, 22], [-58, 27], [-28, 13]])
        : [[angle - 29, 33], [angle + 29, 31], [angle, 49], [angle + 63, 44], [angle - 65, 51],
          [angle + 135, 42], [angle - 139, 49], [angle + 12, 66]];
      const score = v => v.fraction * Math.min(1, v.clear / 18) + Math.min(0.22, v.clear / 900);
      let high = score(visible) + 0.075;
      for (let i = 0; i < choices.length; i++) {
        const [a, e] = choices[i], value = score(measure(f, a, e)) - i * 0.025;
        if (value > high) { high = value; best.angle = a; best.elevation = e; }
        if (high > 1.05) break;
      }
    }
    cached.set(f, best);
    return best;
  };
}
