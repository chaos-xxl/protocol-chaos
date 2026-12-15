// 布达拉宫。两翼白宫沿山势逐级上升，红宫的深色墙帽衬出三座金顶。
export const meta = { name: 'potala_palace', footprint: [3.4, 2.6], height: 3.2 };

export default function build(b) {
  const wing = (x, y, z, w, d, h, levels, mat, bays) => b.at(x, y, z, () => {
    b.tower(w, d, h, mat, { levels, bays, trim: mat, glass: 'black', taper: 0.08 });
    b.box(-w * 0.465, -d * 0.46, h - 0.08, w * 0.465, d * 0.46, h + 0.035, 'soil_c');
  });
  b.extrude([[-1.66, 0], [1.67, 0], [1.5, 0.56], [0.34, 0.94], [-1.43, 0.8]], 'y', -0.83, 0.98, 'stone_dark');
  wing(0, 0.05, 0.51, 3.21, 1.89, 0.69, 1, 'cream', 9);
  wing(-1.11, 0.16, 1.2, 0.95, 1.55, 0.88, 2, 'white', 3);
  wing(1.01, 0.08, 1.2, 1.08, 1.67, 0.74, 2, 'white', 3);
  wing(-0.08, 0.16, 1.2, 1.49, 1.73, 1.53, 3, 'column_red', 4);
  wing(0.39, -0.57, 1.2, 0.77, 0.59, 0.88, 2, 'wall', 2);
  for (const [x, y, z, w] of [[-0.3, 0.02, 2.76, 0.92], [0.37, 0.31, 2.76, 0.56], [0.96, 0.08, 1.97, 0.72]]) {
    b.at(x, y, z, () => {
      b.box(-w * 0.36, -0.13, 0, w * 0.36, 0.13, 0.14, 'wood_dark');
      b.at(0, 0, 0.14, () => b.sweptRoof(w, w * 0.7, 0.3, 'gold', { trim: 'wood_light', lift: 0.42 }));
    });
  }
  // 两段阶梯沿白墙上山。
  b.at(-0.74, -1.03, 0, -90, () => b.stairs(0.39, 1.46, 0.65, 'bridge_stone', { levels: 7, trim: 'white' }));
  b.at(0.42, -1.03, 0.65, -90, () => b.stairs(0.39, 0.88, 0.55, 'bridge_stone', { levels: 5, trim: 'white' }));
  b.box(-0.04, -1.22, 0, 0.86, -0.82, 0.65, 'stone_wall');
  b.box(0.68, -1.245, 0.19, 0.86, -1.22, 0.82, 'wood_dark');
  for (const x of [-1.48, 1.12, 1.38]) b.sphere(x, -0.98, 0.19, 0.21, 'leaf_dark', { segs: 7, rings: 4, sz: 0.9 });
}
