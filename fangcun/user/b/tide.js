// 只在已有的深水上画路线。沿海底网格找连续水道，扣掉栈桥、船和瀑布。
// 坐标已转为 three 的 x、z。四分之一米一格，没采到海底的格子一律不通行。
import { SIDE } from '../core/rules.js';
import { T, SEA } from '../core/land/kit.js';

const N = SIDE * 4, H = SIDE / 2, tau = Math.PI * 2;
const cell = x => Math.round((x + H) * 4);
const wrap = (x, period) => (x % period + period) % period;

export function channels({ pos, materials, mat, features }) {
  const water = new Uint8Array(N * N);
  const block = i => {
    const x0 = Math.max(0, cell(Math.min(pos[i], pos[i+3], pos[i+6])) - 1);
    const x1 = Math.min(N - 1, cell(Math.max(pos[i], pos[i+3], pos[i+6])) + 1);
    const z0 = Math.max(0, cell(-Math.max(pos[i+1], pos[i+4], pos[i+7])) - 1);
    const z1 = Math.min(N - 1, cell(-Math.min(pos[i+1], pos[i+4], pos[i+7])) + 1);
    for (let z = z0; z <= z1; z++) water.fill(2, z * N + x0, z * N + x1 + 1);
  };
  for (let i = 0; i < mat.length; i++) {
    const id = materials[mat[i]].id;
    if (id === 'terrain') {
      for (let j = 9 * i; j < 9 * i + 9; j += 3) {
        const x = cell(pos[j]), z = cell(-pos[j + 1]);
        if (x >= 0 && z >= 0 && x < N && z < N && !water[z * N + x])
          water[z * N + x] = pos[j + 2] < -.72 ? 1 : pos[j + 2] < -.49 ? 3 : 0;
      }
    } else if (id === 'deck' || id === 'edge_fall') block(i * 9);
  }
  for (const f of features) if (f.kind === 'boat') for (let i = f.start; i < f.end; i++) block(i * 9);
  // 逐行累计深度，一次扫描找出最长一段。给剖面边的小鱼留出外圈。
  function find(turn, width, minimum, shallow = false) {
    let score = 0, best;
    const last = N - (shallow ? 3 : 6), limit = shallow ? 27 : 56;
    const depths = new Uint8Array(N);
    for (let z = 5; z <= last; z++) {
      for (let x = 5, run = 0; x <= last; x++) {
        const depth = water[turn ? x * N + z : z * N + x];
        const ok = depth === 1 || (shallow && depth === 3);
        depths[x] = ok ? depths[x] + 1 : 0;
        run = depths[x] >= width ? run + 1 : 0;
        if (run < minimum) continue;
        const value = Math.min(run, limit) + .15 * z + (shallow ? .12 * x : 0);
        if (value <= score) continue;
        score = value;
        const length = Math.min(limit, run);
        const u = (x - (length - 1) * .5) / 4 - H, v = (z - (width - 1) * .5) / 4 - H;
        best = { x: turn ? v : u, z: turn ? u : v, turn, half: (length - 1) / 8, width: (width - 1) / 8 };
      }
    }
    return best;
  }
  const jump = find(false, 16, 30) || find(true, 16, 30);
  if (jump) {
    const { x, z, turn, half, width } = jump;
    for (let k = 0; k < N; k++) for (let j = 0; j < N; j++)
      if (Math.abs(j - cell(x)) <= (turn ? width : half) * 4 + 1 &&
          Math.abs(k - cell(z)) <= (turn ? half : width) * 4 + 1) water[k * N + j] = 0;
  }
  const turtle = find(true, 10, 18, true) || find(false, 10, 18, true);
  return { jump, turtle };
}

// 海面高度同 life.js 的三道长涌。水圈沿波面展开。
export function seaLevel(x, z, t) {
  const p = tau * (t % 18) / 18;
  return T + SEA + .034 * Math.sin(x * .32 + z * .61 + p * 2)
    + .019 * Math.sin(-x * .78 + z * .46 + p * 3) + .012 * Math.sin(x * .42 - z * .18 - p);
}

// 两段直游，两个半圆回转。直道中点是起跳轨迹的最高处。
function course(lane, u, reach, radius, pose) {
  const d = lane.half - reach - radius, side = 2 * d + Math.PI * radius;
  const f = wrap(u * side * 2 + d, side * 2);
  const sign = f < side ? 1 : -1, s = f % side;
  const a = Math.max(0, s - 2 * d) / radius;
  const x = sign * (Math.min(d, s - d) + radius * Math.sin(a)), z = sign * radius * Math.cos(a);
  pose.x = lane.x + (lane.turn ? z : x);
  pose.z = lane.z + (lane.turn ? -x : z);
  pose.yaw = a + (sign === 1 ? 0 : Math.PI) + (lane.turn ? Math.PI / 2 : 0);
  pose.length = side * 2;
}

// 离水时走抛物线，入水后顺着切线收平，水浅处不让吻部钻进沙里。
export function porpoise(lane, t, pose) {
  t = wrap(t, 18);
  const age = wrap(t - 2.6 + 4.5, 9) - 4.5, a = age * tau / 9;
  const cycle = wrap(t - 2.6 + 4.5, 18) < 9;
  const large = Math.min(1.14, lane.half / 4.3), height = (cycle ? 1.58 : 1.18) * large;
  const radius = Math.min(1.23, lane.width - .53);
  const u = a + .46 * Math.sin(a);
  course(lane, u / tau, .93, radius, pose);
  const half = Math.sqrt(2 * height / 9.8);
  const h = height - 4.9 * age * age, dive = Math.exp(Math.min(0, h) / .46);
  const depth = .397 + .052 * Math.sin(a * 4);
  pose.y = seaLevel(pose.x, pose.z, t) + (h > 0 ? h : depth * (dive - 1));
  const speed = pose.length * (1 + .46 * Math.cos(a)) / 9;
  const arch = Math.max(0, h) / height;
  pose.pitch = Math.atan2(-9.8 * age, speed) * dive * (.53 + .47 * Math.min(1, Math.max(0, h) / .69));
  pose.tail = .18 * Math.sin(a * 11) * (1 - arch) + .51 * arch - .11;
  pose.roll = .12 * Math.sin(a * 3) - .44 * arch;
  pose.size = large;
  pose.half = half;
  return pose;
}

export function paddle(lane, t, pose) {
  const a = tau * wrap(t, 18) / 18;
  course(lane, .17 + (a + .07 * Math.sin(a * 3)) / tau, .86, .57, pose);
  const rise = (.5 + .5 * Math.cos(a * 2 - 1.12)) ** 4;
  const stroke = a * 8 + .42 * Math.sin(a * 8);
  pose.y = seaLevel(pose.x, pose.z, t) - .32 + .31 * rise + .026 * Math.sin(stroke);
  pose.pitch = .064 * Math.cos(stroke) + .14 * rise;
  pose.stroke = stroke;
  return pose;
}

// 海豚接近剖面旁的鱼群时，内侧小鱼先让出一条弧，再跟回原队。按位置算而不累积速度。
export function startle(p, right, along) {
  if (!p) return 0;
  const edge = right ? p.x : p.z;
  if (edge < H - 4) return 0;
  const x = (along - (right ? -p.z : p.x)) / 2.76;
  const high = Math.max(0, p.y - .09) / 1.92;
  const near = Math.max(0, Math.min(1, (edge - H + 4) * .59 - x * x - high * high));
  return near * near * (3 - 2 * near);
}
