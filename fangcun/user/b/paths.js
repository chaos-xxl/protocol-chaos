// 行进路线只认世界的十八秒。演出和它留下的痕迹共用一条路线，直接跳到任意时刻也一样。
const tau = Math.PI * 2;
export const surfacing = (count, beat) => (count - beat) % count;

// 以水塘中心为原点，方向取椭圆切线。每六秒有一尾鱼抬头，在当时的鱼嘴处留下一圈水纹。
export function swimAt(pond, i, seconds, pose) {
  const t = (seconds % 18 + 18) % 18, count = pond.count || 3;
  const phase = tau * t / 18, start = tau * i / count, dir = i % 2 ? 1 : -1;
  const a = start + (phase + 0.17 * Math.sin(phase * 2 + start)) * dir;
  const lane = dir > 0 ? 0.73 : 1.08;
  pose.x = pond.rx * lane * Math.cos(a);
  pose.z = -pond.ry * lane * Math.sin(a);
  pose.yaw = Math.atan2(pond.ry * Math.cos(a) * dir, -pond.rx * Math.sin(a) * dir);
  const beat = Math.round(t / 6);
  const rise = i === surfacing(count, beat % 3) ? Math.max(0, 1 - Math.abs(t - 6 * beat) / 0.84) : 0;
  pose.rise = rise * rise * (3 - 2 * rise);
  pose.wag = Math.sin(phase * 26 + start);
  return pose;
}

// 吊椅在两条直缆之间沿站内水平轮绕半圈。直线按三维弧长分配时间，转弯时椅面沿切线转身。
export function chairRoute(lift) {
  const { pts, off = 0.62, count = 12 } = lift, last = pts.length - 1;
  const lengths = [];
  let length = 0;
  for (let i = 0; i < last; i++) {
    const a = pts[i], b = pts[i + 1];
    lengths.push(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]));
    length += lengths[i];
  }
  const half = length + Math.PI * off, spaces = Math.max(1, Math.round(count * 0.216));
  const dx = pts[last][0] - pts[0][0], dz = pts[0][1] - pts[last][1];
  const yaw = Math.atan2(dx, dz), fx = Math.sin(yaw), fz = Math.cos(yaw);
  // 同款吊椅在十八秒内前进整数个椅距，首尾处由前面的椅子接上。
  return (i, t, pose) => {
    const u = ((i + (t % 18) / 18 * spaces) / count + 1) % 1;
    const sign = u < 0.5 ? 1 : -1, d = (u * 2 % 1) * half;
    const theta = Math.max(0, d - length) / off;
    let along = sign > 0 ? Math.min(length, d) : Math.max(0, length - d), k = 0;
    while (k < last - 1 && along > lengths[k]) { along -= lengths[k]; k++; }
    const a = pts[k], b = pts[k + 1], f = along / (lengths[k] || 1);
    const across = sign * off * Math.cos(theta), out = sign * off * Math.sin(theta);
    pose.x = a[0] + (b[0] - a[0]) * f - fz * across + fx * out;
    pose.z = -a[1] - (b[1] - a[1]) * f + fx * across + fz * out;
    pose.y = a[2] + (b[2] - a[2]) * f;
    pose.yaw = yaw + theta + (sign > 0 ? 0 : Math.PI);
    return pose;
  };
}
