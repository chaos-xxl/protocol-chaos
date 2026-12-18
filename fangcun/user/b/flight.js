// 群鸟只在建场时看一次屋顶、树冠和山脊。高处越过山头，低处可以贴着水掠过。
// 在轨迹的前后留出爬升距离，免得飞到树顶才突然跳高。
const TAU = Math.PI * 2;
export function skyline(pos) {
  const height = new Float32Array(32 * 32);
  for (let i = 0; i < pos.length; i += 3) {
    if (pos[i + 2] < 1) continue;
    const x = Math.floor(pos[i] + 16), z = Math.floor(16 - pos[i + 1]);
    if (x >= 0 && x < 32 && z >= 0 && z < 32) height[z * 32 + x] = Math.max(height[z * 32 + x], pos[i + 2]);
  }
  return (x, z) => {
    let h = 0;
    for (let j = Math.floor(z) + 15; j <= Math.floor(z) + 17; j++)
      for (let k = Math.floor(x) + 15; k <= Math.floor(x) + 17; k++)
        if (k >= 0 && k < 32 && j >= 0 && j < 32) h = Math.max(h, height[j * 32 + k]);
    return h;
  };
}

// 开阔处滑翔的白鸟、山脊上盘旋的鸢、结伴穿过画面的燕子。
export function flight(a, i, sea, ground) {
  const swift = i >= 3, high = !sea && i === 2, j = i - 3;
  // 燕子分两拨，一拨飞出去时另一拨折返。不同地形按起飞点错开入画时间。
  const lead = (18 + a.at[1] * .65 + (i >= 5 ? 5.1 : 0)) % 18;
  const stagger = swift ? [0, .21, .44, .71][j] : i === 2 ? 2.3 : i * .38;
  const offset = (swift ? -.84 : .36) - stagger;
  const span = swift ? 1.05 + .12 * (j % 3) : high ? 2.38 : 1.76 - .11 * i;
  const sign = swift || i === 2 ? -1 : 1;
  const turns = swift ? 2 : 1;
  // 所有路线封闭。横越画面的那一群也一直在飞，出画后从远处兜回来。
  const rx = swift ? 19.7 + .67 * j : high ? 6 : a.r + 4.3 - .89 * i;
  const rz = swift ? 7.7 + .42 * j : high ? 5.2 : a.r + 1.7 + i * .48;
  const tilt = swift ? -.81 + .032 * Math.cos(j * 2.6) : i === 2 ? -.44 : .18;
  const c = Math.cos(tilt), s = Math.sin(tilt);
  const n = 216, h = new Float32Array(n), base = new Float32Array(n);
  const point = (u, out) => {
    const v = sign * turns * u + offset, w = v * 2 + .36 * i + u;
    const x = rx * Math.cos(v), z = rz * Math.sin(v) + 1.37 * Math.sin(w);
    const vx = -rx * Math.sin(v) * sign * turns;
    const vz = rz * Math.cos(v) * sign * turns + 1.37 * (2 * sign * turns + 1) * Math.cos(w);
    out.x = a.at[0] + x * c - z * s;
    out.z = -a.at[1] * .47 + x * s + z * c + (sea && !swift ? 1.15 : 0);
    out.yaw = Math.atan2(-vx * s - vz * c, vx * c - vz * s);
    out.speed = Math.hypot(vx, vz);
    out.bank = sign * (.17 + .12 * Math.sin(w)) + .13 * Math.cos(v * 3);
  };
  const p = {};
  for (let k = 0; k < n; k++) {
    const u = k * TAU / n;
    point(u, p);
    const y = high ? a.at[2] - .65 : swift ? 5.55 + (j % 3) * .79 :
      (sea ? 6.6 : 8.2) - (sea ? .41 : .19) * p.z + 1.16 * i;
    let top = 0;
    for (let dx = -.5; dx <= .5; dx++) for (let dz = -.5; dz <= .5; dz++)
      top = Math.max(top, ground(p.x + dx, p.z + dz));
    base[k] = Math.max(y + 1.1 * Math.sin(3 * u + i) + .62 * Math.cos(2 * u), top + span * .62 + .62);
  }
  // 在高度包络上提前越障，再平滑两条爬升曲线交接的地方。
  for (let k = 0; k < n; k++) {
    let y = base[k];
    for (let d = -36; d <= 36; d++) y = Math.max(y, base[(k + d + n) % n] - .012 * d * d);
    h[k] = y;
  }
  for (let k = 0; k < n; k++) {
    let sum = 0;
    for (let d = -4; d <= 4; d++) sum += h[(k + d + n) % n];
    base[k] = sum / 9;
  }
  return (t, out) => {
    const f = ((t % 18 + lead + 18) % 18) * n / 18, k = Math.floor(f) % n, b = f % 1;
    const u = f * TAU / n;
    point(u, out);
    const y0 = base[(k + n - 1) % n], y1 = base[k], y2 = base[(k + 1) % n], y3 = base[(k + 2) % n];
    out.y = y1 + (y2 - y1) * b;
    out.pitch = Math.atan2(((y2 - y0) * (1 - b) + (y3 - y1) * b) * n, 2 * TAU * out.speed);
    const beat = (swift ? 57 + j : high ? 14 : 26 + i) * u + 2.17 * i;
    const strength = (high ? .31 : swift ? .81 : .62) * (.5 + .5 * Math.sin(u * (swift ? 7 : 4) + i * .88)) ** 2;
    out.shoulder = .09 + strength * Math.sin(beat);
    out.wrist = -.18 + strength * .64 * Math.sin(beat - 1.17);
    out.y -= .076 * strength * Math.sin(beat);
    out.span = span;
    return out;
  };
}
