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
