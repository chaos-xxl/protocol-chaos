// 浅草雷门。屋面上窄下宽，柱间的大灯笼留出一圈透光的缝。
export const meta = { name: 'kaminarimon', footprint: [3.4, 2.6], height: 4.0 };

export default function build(b) {
  b.box(-1.61, -0.69, 0, 1.61, 0.69, 0.2, 'stone');
  b.at(0, -0.98, 0, () => b.stairs(2.51, 0.58, 0.2, 'stp_steps', { levels: 2 }));
  for (const s of [-1, 1]) {
    b.at(s * 1.09, 0, 0.2, () => {
      b.colonnade(0.92, 1.34, 2.23, 'column_red', { columns: 2, rows: 2, trim: 'wood_dark' });
      b.facade(0.68, 1.11, 1.9, 'column_red', { trim: 'column_red', glass: 'soil_c', bays: 1, panes: 2 });
      b.box(-0.41, -0.55, 0, -0.32, 0.55, 1.97, 'column_red');
      b.box(0.32, -0.55, 0, 0.41, 0.55, 1.97, 'column_red');
    });
  }
  b.box(-1.62, -0.72, 2.13, 1.62, 0.72, 2.43, 'column_red');
  b.at(0, 0, 2.43, () => b.hipRoof(3.4, 2.47, 1.28, 'roof_grey', { trim: 'frame_dark' }));
  b.at(0, 0, 3.05, () => b.gableRoof(2.49, 1.42, 0.95, 'roof_grey', { end: 'column_red', trim: 'metal_dark' }));
  // 灯笼用扁一点的椭球，黑色的上下口夹一圈金箍。
  b.cyl(0, -0.47, 1.88, 0.058, 0.29, 'gold', { sides: 6 });
  b.sphere(0, -0.47, 1.29, 0.545, 'art_red', { sz: 1.3, segs: 14, rings: 8 });
  for (const z of [0.55, 1.87]) {
    b.cyl(0, -0.47, z, 0.33, 0.15, 'black', { sides: 12 });
    b.cyl(0, -0.47, z + 0.03, 0.344, 0.052, 'gold', { sides: 12 });
  }
  b.cyl(0, -0.47, 0.42, 0.22, 0.14, 'gold', { r2: 0.26, sides: 10 });
}
