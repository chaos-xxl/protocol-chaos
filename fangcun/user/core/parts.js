// 组合积木。原点在底面中心，外轮廓（含檐、柱础、栏杆）不越过宽 w、深 d、高 h。
// 同一件东西在 A、B 和离线版里都走 Builder 的三角形，物件文件无须自己导入模块。
const count = n => Math.max(1, Math.min(64, Math.round(n) || 1));
const clamp = (x, low, high) => Math.min(high, Math.max(low, x));
const slab = (b, w, d, z0, z1, mat) => b.box(-w / 2, -d / 2, z0, w / 2, d / 2, z1, mat);

// 斜面按绕向算法线，翘起的檐角拆成两个小平面。
function face(b, a, c, d, mat) {
  const x = c[0] - a[0], y = c[1] - a[1], z = c[2] - a[2];
  const u = d[0] - a[0], v = d[1] - a[1], w = d[2] - a[2];
  const n = [y * w - z * v, z * u - x * w, x * v - y * u], l = Math.hypot(...n);
  if (l > 1e-10) b.tri(a, c, d, mat, n.map(q => q / l));
}

function roof(b, w, d, h, mat, { levels = 1, trim = 'wood_dark', end = 'cream', ridge = w >= d ? 'x' : 'y', lift = 0.34 }, style) {
  const n = count(levels), rise = h / n;
  b.at(0, 0, 0, ridge === 'y' ? 90 : 0, () => {
    for (let k = 0; k < n; k++) {
      const scale = 1 - 0.44 * k / n;
      const x = (ridge === 'y' ? d : w) * scale / 2, y = (ridge === 'y' ? w : d) * scale / 2;
      const z = k * rise, band = Math.min(0.13, rise * 0.16), peak = z + rise;
      // 重檐之间用收窄的檐墙承托，避免上层只落在脊线上。
      if (k) slab(b, x * 1.58, y * 1.58, z - rise * 0.83, z, end);
      if (style === 'swept') {
        const up = clamp(lift, 0, 0.62) * rise;
        const edge = (side, t, s) => {
          const u = (2 * t - 1) * (side > 1 ? -1 : 1), v = side > 1 ? 1 : -1;
          const a = side % 2 ? -v : u, c = side % 2 ? u : v;
          const height = band + up * Math.pow(u, 4) * (1 - s) + (rise - band) * s * s;
          return [x * a * (1 - s), y * c * (1 - s), z + height];
        };
        for (let side = 0; side < 4; side++) for (let i = 0; i < 6; i++) {
          const l = i / 6, r = (i + 1) / 6;
          const a = edge(side, l, 0), c = edge(side, r, 0), p = edge(side, l, 0.44), q = edge(side, r, 0.44);
          const low = t => [t[0], t[1], t[2] - band];
          face(b, low(a), low(c), c, trim); face(b, low(a), c, a, trim);
          face(b, a, c, q, mat); face(b, a, q, p, mat); face(b, p, q, [0, 0, peak], mat);
          face(b, low(c), low(a), [0, 0, z], trim);
        }
        continue;
      }
      slab(b, 2 * x, 2 * y, z, z + band, trim);
      const length = style === 'gable' ? x : Math.max(0, x - y);
      const crown = length ? Math.min(band * 0.57, y * 0.12) : 0, top = peak - crown;
      if (style === 'gable') {
        const t = Math.min(band, x * 0.18);
        b.extrude([[-y, z + band], [y, z + band], [0, top]], 'x', -x + t, x - t, mat, { cap: end });
        for (const s of [-1, 1]) {
          b.extrude([[-y, z + band], [0, top], [y, z + band], [y - crown * 2, z + band], [0, top - band], [-y + crown * 2, z + band]],
            'x', Math.min(s * x, s * (x - t)), Math.max(s * x, s * (x - t)), trim);
        }
      } else {
        const half = Math.max(0, x - y);
        const a = [-x, -y, z + band], c = [x, -y, z + band], p = [x, y, z + band], q = [-x, y, z + band];
        const l = [-half, 0, top], r = [half, 0, top];
        face(b, a, c, r, mat); face(b, a, r, l, mat); face(b, c, p, r, mat);
        face(b, p, q, l, mat); face(b, p, l, r, mat); face(b, q, a, l, mat);
      }
      if (length > 0) b.cylX(-length, length, 0, top, crown, trim, { sides: 8 });
    }
  });
}

export class Parts {
  gableRoof(w, d, h, mat = 'roof_red', opts = {}) { roof(this, w, d, h, mat, opts, 'gable'); }
  hipRoof(w, d, h, mat = 'roof_grey', opts = {}) { roof(this, w, d, h, mat, opts, 'hip'); }
  sweptRoof(w, d, h, mat = 'roof_grey', opts = {}) { roof(this, w, d, h, mat, opts, 'swept'); }

  // 真正贯通的拱洞。前后都压一圈拱券，内弧与 wall 的半圆逐段对齐。
  arch(w, d, h, mat = 'stone', { levels = 1, opening = 0.59, trim = 'stone_trim' } = {}) {
    const r = Math.min(w * clamp(opening, 0.2, 0.87) / 2, h * 0.68), z = h * 0.83 - r;
    const n = count(levels), t = Math.min(d * 0.19, w * 0.042), band = Math.min((w / 2 - r) * 0.78, h * 0.13) / n;
    const outer = r + n * band;
    this.wall(-w / 2, w / 2, -d / 2 + t, d / 2 - t, 0, h * 0.965, mat, [{ x: 0, z: 0, w: 2 * outer, h: z + outer, arch: true }]);
    const arc = (radius, i) => [Math.cos(i * Math.PI / 16) * radius, z + Math.sin(i * Math.PI / 16) * radius];
    for (let k = 0; k < n; k++) {
      const a = r + k * band, c = a + band, depth = d / 2 - k * t / n;
      const color = k % 2 ? mat : trim;
      for (const side of [-1, 1]) this.box(side * a, -depth, 0, side * c, depth, z, color);
      for (let i = 0; i < 16; i++) this.extrude([arc(a, i), arc(c, i), arc(c, i + 1), arc(a, i + 1)], 'y', -depth, depth, color);
    }
    slab(this, w, d, h * 0.965, h, trim);
  }

  colonnade(w, d, h, mat = 'stp_col', { levels = 1, columns = 4, rows = 1, trim = 'stone_trim', sides = 8 } = {}) {
    const nx = count(columns), ny = count(rows), n = count(levels), dz = h / n;
    const r = Math.min(dz * 0.082, w / nx * 0.21, d / ny * 0.32), foot = r * 1.46;
    const at = (i, m, span) => m === 1 ? 0 : (span - 2 * foot) * (i / (m - 1) - 0.5);
    for (let k = 0; k < n; k++) {
      const z = dz * k;
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
        const x = at(i, nx, w), y = at(j, ny, d);
        this.box(x - foot, y - foot, z, x + foot, y + foot, z + 0.085 * dz, trim);
        this.cyl(x, y, z + 0.085 * dz, r, dz * 0.728, mat, { r2: r * 0.79, sides: Math.max(4, count(sides)) });
        this.box(x - foot, y - foot, z + 0.813 * dz, x + foot, y + foot, z + dz * 0.87, trim);
      }
      slab(this, w * 0.98, d * 0.94, z + 0.87 * dz, z + 0.95 * dz, mat);
      slab(this, w, d, z + 0.95 * dz, z + dz, trim);
    }
  }

  // 每层先做退台和檐线，再在四面划出竖窗。
  tower(w, d, h, mat = 'stone', { levels = 3, trim = 'stone_trim', taper = 0.24, glass = 'glass', bays = 2 } = {}) {
    const n = count(levels), dz = h / n, cols = count(bays);
    for (let k = 0; k < n; k++) {
      const scale = 1 - clamp(taper, 0, 0.86) * k / Math.max(1, n - 1), z = k * dz;
      const x = w * scale, y = d * scale, band = Math.min(0.16, 0.11 * dz);
      slab(this, x * 0.96, y * 0.96, z, z + band, trim);
      slab(this, x * 0.88, y * 0.88, z + band, z + dz - band, mat);
      slab(this, x, y, z + dz - band, z + dz, trim);
      if (!glass) continue;
      for (let side = 0; side < 4; side++) {
        const span = side % 2 ? y : x, half = 0.44 * (side % 2 ? x : y);
        this.at(0, 0, z, side * 90, () => {
          for (let i = 0; i < cols; i++) {
            const cx = ((i + 0.5) / cols - 0.5) * span * 0.8, r = Math.min(span * 0.16 / cols, dz * 0.115);
            this.box(cx - r, -half * 1.03, dz * 0.27, cx + r, -half, dz * 0.75, glass);
          }
        });
      }
    }
  }

  dome(w, d, h, mat = 'roof_grey', { levels = 5, sides = 16, trim = 'stone_trim' } = {}) {
    const rings = count(levels), n = Math.max(4, Math.ceil(count(sides) / 4) * 4), rim = h * 0.12;
    const at = (k, i) => {
      const lat = Math.PI / 2 * k / rings, a = i * 2 * Math.PI / n;
      return [w * 0.48 * Math.cos(a) * Math.cos(lat), d * 0.48 * Math.sin(a) * Math.cos(lat), rim + (h - rim) * Math.sin(lat)];
    };
    const oval = Array.from({ length: n }, (_, i) => [w * 0.5 * Math.cos(i * 2 * Math.PI / n), d * 0.5 * Math.sin(i * 2 * Math.PI / n)]);
    this.extrude(oval, 'z', 0, rim, trim);
    for (let k = 0; k < rings; k++) for (let i = 0; i < n; i++) {
      const a = at(k, i), c = at(k, i + 1), q = at(k + 1, i + 1);
      face(this, a, c, q, mat);
      if (k + 1 < rings) face(this, a, q, at(k + 1, i), mat);
    }
  }

  // 实心窗墙或贴在原墙外的单面窗组。glass 可以逐窗给材质，便于保留楼里亮灯的顺序。
  facade(w, d, h, mat = 'cream', { levels = 1, bays = 3, panes = 2, trim = 'frame_white', glass = 'glass', back = true, transom = true } = {}) {
    const n = count(levels), cols = count(bays), bars = count(panes);
    const dw = w / cols, dz = h / n, frame = Math.min(0.095, dw * 0.11, dz * 0.12);
    const wall = d * 0.16;
    this.box(-w / 2, -wall, 0, w / 2, back ? wall : d / 2, h, mat);
    const draw = () => {
      for (let k = 0; k < n; k++) {
        const z = dz * k, sill = z + frame, head = z + dz - frame;
        this.box(-w / 2, -d / 2, z, w / 2, -wall, sill, trim);
        this.box(-w / 2, -0.44 * d, head, w / 2, -wall, z + dz, trim);
        for (let i = 0; i < cols; i++) {
          const x = -w / 2 + dw * i, a = x + frame, c = x + dw - frame;
          const pane = typeof glass === 'function' ? glass(i, k) : glass;
          this.box(a, -0.26 * d, sill, c, -wall, head, pane);
          for (let j = 0; j <= bars; j++) {
            const cx = a + (c - a) * j / bars, r = j === 0 || j === bars ? frame * 0.48 : frame * 0.3;
            this.box(cx - r, -0.39 * d, sill, cx + r, -wall, head, trim);
          }
          if (transom) {
            const zt = sill + 0.69 * (head - sill);
            this.box(a, -0.41 * d, zt, c, -0.26 * d, zt + frame * 0.56, trim);
          }
        }
      }
    };
    draw();
    if (back) this.at(0, 0, 0, 180, draw);
  }

  balcony(w, d, h, mat = 'stone_trim', { levels = 2, posts = 6, rail = 'metal_dark', slabHeight = h * 0.18 } = {}) {
    const t = clamp(slabHeight, h * 0.05, h * 0.52), n = count(levels), m = Math.max(2, count(posts));
    const bar = Math.min(0.074, w / m * 0.25, d * 0.14, (h - t) / (n * 1.6));
    slab(this, w, d, 0, t, mat);
    for (let i = 0; i < m; i++) {
      const x = (w - bar) * (i / (m - 1) - 0.5);
      this.box(x - bar * 0.5, -d / 2, t, x + bar * 0.5, -d / 2 + bar, h - bar, rail);
      if (i === 0 || i === m - 1) this.box(x - bar * 0.5, d / 2 - bar, t, x + bar * 0.5, d / 2, h - bar, rail);
    }
    for (let i = 1; i <= n; i++) {
      const z = t + (h - t) * i / n;
      this.box(-w / 2, -d / 2, z - bar, w / 2, -d / 2 + bar, z, rail);
      for (const s of [-1, 1]) this.box(s * w / 2, -d / 2 + bar, z - bar, s * (w / 2 - bar), d / 2, z, rail);
    }
  }

  stairs(w, d, h, mat = 'stp_steps', { levels = 5, trim = mat } = {}) {
    const n = count(levels), dz = h / n, dy = d / n;
    const profile = [[-d / 2, 0]];
    for (let i = 0; i < n; i++) {
      const y = -d / 2 + i * dy, z = dz * (i + 1);
      profile.push([y, z], [y + dy, z]);
    }
    profile.push([d / 2, 0]);
    this.extrude(profile, 'x', -w / 2, w / 2, trim, { cap: mat });
  }
}
