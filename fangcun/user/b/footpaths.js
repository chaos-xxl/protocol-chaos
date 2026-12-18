// 行走与慢跑只用现成的桥面、跑道。位置以脚下为准，方向是 three 的局部 +x。
const tau = Math.PI * 2;
const wrap = t => (t % 18 + 18) % 18;
const mix = (a, b, x) => a + (b - a) * x;
function smooth(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }

// 桥头收步，朝水面看一会儿，再转身回来。两端各预留一段匀减速、匀加速。
export function onBridge({ at, to }) {
  const dx = to[0] - at[0], dy = to[1] - at[1], length = Math.hypot(dx, dy);
  const yaw = Math.atan2(dy, dx), cycles = Math.max(2, Math.round(length / .97));
  const move = Math.min(7.38, length / .94 + .44), ramp = .42;
  return (seconds, p) => {
    const t = wrap(seconds), back = t >= 9, a = t % 9;
    const v = Math.min(1, Math.max(0, Math.min(a, move - a) / ramp));
    const f = a <= ramp ? v * a / 2 : a >= move - ramp ? move - ramp - v * v * ramp / 2 : a - ramp / 2;
    const u = f / (move - ramp), k = back ? 1 - u : u;
    const turn = .32 * smooth((a - move + .15) / .91) + .68 * smooth((a - 8) / .96);
    p.x = at[0] + dx * k;
    p.y = mix(at[2], to[2], k);
    p.z = -at[1] - dy * k;
    p.yaw = yaw - Math.PI * (back ? 1 - turn : turn);
    p.look = (back ? 1 : -1) * (1 - v) * Math.sin(turn * Math.PI);
    p.stride = length / cycles;
    p.step = u * cycles;
    p.pace = smooth(v);
    return p;
  };
}

// 按路程而非椭圆圆心角迈步。切线也插值，过弯时肩膀不会一格一格转。
export function onTrack({ pts }) {
  const n = pts.length - 1, dist = [0], tx = [], ty = [];
  for (let i = 0; i <= n; i++) {
    const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
    tx.push(b[0] - a[0]); ty.push(b[1] - a[1]);
    if (i) dist.push(dist[i - 1] + Math.hypot(pts[i][0] - a[0], pts[i][1] - a[1]));
  }
  const spacing = [.773, .453, .098], length = dist[n];
  return (seconds, p, i) => {
    const t = wrap(seconds) / 18, cycles = Math.round(length / 1.75) + i - 1;
    const u = (t + spacing[i] + .013 * Math.sin(tau * t + i * 2)) % 1, s = u * length;
    let k = 0;
    while (k < n - 1 && dist[k + 1] < s) k++;
    const f = (s - dist[k]) / (dist[k + 1] - dist[k]);
    const a = pts[k], b = pts[k + 1];
    p.x = mix(a[0], b[0], f);
    p.z = -mix(a[1], b[1], f);
    p.y = mix(a[2], b[2], f);
    p.yaw = Math.atan2(mix(ty[k], ty[k + 1], f), mix(tx[k], tx[k + 1], f));
    p.look = 0;
    p.step = u * cycles;
    p.stride = length / cycles;
    p.pace = 1;
    return p;
  };
}

// 支撑时脚相对地面静止，摆动时向后蹬、抬脚、向前迈。由脚踝反求膝盖与大腿的角度。
export function foot(p, run, side, hip, out) {
  const phase = (p.step + (side ? 0 : .5)) % 1 - .5;
  const end = run ? .145 : .27, air = (phase < 0 ? phase + 1 : phase) - end;
  const v = air / (1 - 2 * end), planted = Math.abs(phase) <= end;
  const along = planted ? -phase : end * (2 * smooth(v) - 1) - Math.sin(tau * v) * (1 - 2 * end) / tau;
  const h = planted ? 0 : (1 - Math.cos(tau * v)) * (.5 + .25 * Math.sin(tau * v));
  const lift = (run ? .226 : .09) * h * p.pace;
  const x = p.stride * along * p.pace, y = hip - .064 - lift;
  const knee = Math.acos(Math.min(1, Math.hypot(x, y) / .64));
  out.thigh = Math.atan2(x, y) + knee;
  out.shin = -2 * knee;
  out.shoe = -out.thigh - out.shin - lift * 2.2;
  out.arm = -along * p.pace * (run ? 3.08 : 1.19);
  return out;
}
