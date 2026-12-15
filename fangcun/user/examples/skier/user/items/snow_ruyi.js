// 雪如意。环形俱乐部把中间的天光让出来，雪道起跳处断开，末端弯入看台。
export const meta = { name: 'snow_ruyi', footprint: [3.4, 2.6], height: 3.8 };

export default function build(b) {
  const cx = -0.93;
  for (const y of [-0.55, 0.55]) b.at(cx, y, 0, () =>
    b.tower(0.3, 0.28, 3.22, 'office_core', { levels: 2, taper: 0.1, trim: 'metal_light', glass: null }));
  // 环廊按扇形分块，透过内孔能看见下方的雪道。
  const ring = (r, z, h, mat) => {
    for (let i = 0; i < 20; i++) {
      const point = (j, radius) => [cx + Math.cos(j * Math.PI / 10) * radius, Math.sin(j * Math.PI / 10) * radius];
      b.extrude([point(i, r), point(i + 1, r), point(i + 1, 0.41), point(i, 0.41)], 'z', z, z + h, mat);
    }
  };
  ring(0.73, 3.22, 0.13, 'metal_light');
  ring(0.71, 3.35, 0.29, 'glass');
  ring(0.76, 3.64, 0.16, 'snow');

  const approach = [[cx, 2.99], [-0.65, 2.78], [-0.22, 2.09], [0.02, 1.91], [0.19, 1.89]];
  const slope = [[0.16, 1.7], [0.39, 1.57], [0.56, 1.32], [0.98, 0.54], [1.15, 0.32], [1.32, 0.21], [1.55, 0.17]];
  b.extrude([[0.16, 0], ...slope, [1.55, 0]], 'y', -0.43, 0.43, 'snow');
  b.at(-0.39, 0, 0, () => b.arch(0.81, 0.58, 1.92, 'office_core', { trim: 'metal_light' }));
  b.extrude([[-0.83, 1.92], [-0.83, 2.86], [-0.05, 1.92]], 'y', -0.24, 0.24, 'bridge_stone');
  for (const path of [approach, slope]) {
    const strip = (lo, hi, y, half, mat) => b.extrude([
      ...path.map(([x, z]) => [x, z + lo]), ...path.slice().reverse().map(([x, z]) => [x, z + hi]),
    ], 'y', y - half, y + half, mat);
    if (path === approach) strip(-0.08, 0, 0, 0.43, 'white');
    for (const s of [-1, 1]) {
      strip(-0.08, 0.19, s * 0.44, 0.043, 'book_navy');
      strip(0.19, 0.234, s * 0.44, 0.052, 'metal_light');
    }
  }
  for (const side of [-1, 1]) b.at(1.11, side * 0.89, 0, side < 0 ? 180 : 0, () =>
    b.stairs(0.86, 0.65, 0.47, 'stp_steps', { levels: 3, trim: 'book_blue' }));
  b.at(1.59, 0, 0, -90, () => b.stairs(2.38, 0.22, 0.39, 'bridge_stone', { levels: 2, trim: 'book_blue' }));
}
