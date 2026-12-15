// 东方明珠。三根支腿之间留空，两颗主球用不同宽度的观景带。
export const meta = { name: 'oriental_pearl_tower', footprint: [3.4, 2.6], height: 5.0 };

export default function build(b) {
  b.cyl(0, 0, 0, 1.03, 0.12, 'stp_steps', { sides: 16 });
  b.at(0, -1.04, 0, () => b.stairs(0.83, 0.48, 0.12, 'stone_trim', { levels: 2 }));
  b.at(0, 0, 0.12, () => b.dome(1.26, 1.26, 0.4, 'glass', { levels: 3, trim: 'metal_light' }));
  for (const angle of [15, 135, 255]) b.at(0, 0, 0, angle, () => {
    b.cyl(1.04, 0, 0, 0.24, 0.18, 'bridge_stone', { sides: 8 });
    b.extrude([[0.9, 0.18], [1.18, 0.18], [0.33, 1.23], [0.13, 1.23]], 'y', -0.11, 0.11, 'metal_light');
    b.cyl(0.15, 0, 0.22, 0.066, 3.1, 'frame_white', { sides: 6 });
  });
  for (const [z, r, band] of [[1.35, 0.61, 0.08], [3.31, 0.48, 0.15], [4.23, 0.18, 0.06]]) {
    b.sphere(0, 0, z, r, 'flower_pink', { segs: 16, rings: 8 });
    b.cyl(0, 0, z - band / 2, r * 1.04, band, 'glass');
    b.cyl(0, 0, z - band / 2 - 0.05, r * 1.055, 0.05, 'metal_light');
  }
  for (let i = 0; i < 3; i++) b.sphere(0, 0, 2.05 + i * 0.32, 0.225, 'coral', { sz: 0.68, segs: 10, rings: 6 });
  b.cyl(0, 0, 3.72, 0.12, 0.56, 'metal_light', { sides: 8 });
  b.cyl(0, 0, 4.35, 0.07, 0.65, 'frame_white', { sides: 6, r2: 0.025 });
  b.cyl(0, 0, 4.57, 0.067, 0.13, 'column_red', { sides: 6 });
}
