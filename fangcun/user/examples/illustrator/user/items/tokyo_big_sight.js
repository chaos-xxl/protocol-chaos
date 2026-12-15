// 东京国际展示场。玻璃厅压低，四个倒金字塔之间留出能看穿的十字缝。
export const meta = { name: 'tokyo_big_sight', footprint: [3.4, 2.6], height: 3.0 };

export default function build(b) {
  b.at(0, -1, 0, () => b.stairs(1.86, 0.56, 0.24, 'stp_steps', { levels: 3 }));
  b.box(-1.57, -0.74, 0, 1.57, 1.14, 0.24, 'bridge_stone');
  b.box(-1.48, -0.61, 0.24, 1.48, 1.01, 0.92, 'glass');
  for (const side of [0, 90, 180, 270]) b.at(0, 0.2, 0.24, side, () => {
    const long = side % 180 === 0;
    b.at(0, long ? -0.84 : -1.51, 0, () => b.facade(long ? 3.1 : 1.64, 0.17, 0.68, 'glass',
      { bays: long ? 5 : 3, panes: 1, trim: 'frame_white', back: false }));
  });
  b.box(-1.62, -0.82, 0.92, 1.62, 1.2, 1.02, 'stone_trim');
  // 四棱台的半边长乘 √2 得到外接圆半径。三圈银灰幕墙之间夹两条窗带。
  for (const x of [-0.7, 0.7]) for (const y of [-0.59, 0.68]) {
    b.cyl(x, y, 1.02, 0.17, 0.43, 'stp_col', { sides: 8 });
    const tier = (a, c, mat) => b.cyl(x, y, 1.45 + a, (0.14 + a * 0.3) * Math.SQRT2, c - a, mat,
      { r2: (0.14 + c * 0.3) * Math.SQRT2, sides: 4, start: 45 });
    tier(0, 0.46, 'metal_light');
    tier(0.46, 0.55, 'glass');
    tier(0.55, 0.92, 'metal_light');
    tier(0.92, 1.03, 'glass');
    tier(1.03, 1.45, 'metal_light');
    b.box(x - 0.59, y - 0.59, 2.9, x + 0.59, y + 0.59, 2.98, 'frame_white');
    b.box(x - 0.32, y - 0.32, 2.98, x + 0.32, y + 0.32, 3, 'art_sky');
  }
  // 广场一角的红柄雕塑。
  b.extrude([[-1.6, 0], [-1.32, 0], [-0.99, 0.56], [-1.21, 0.71]], 'y', -1.19, -1.07, 'metal_light');
  b.extrude([[-1.36, 0.71], [-0.93, 0.48], [-0.84, 0.78], [-1.13, 0.92]], 'y', -1.24, -1.02, 'art_red');
}
