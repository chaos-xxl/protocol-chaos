// 巧克力山。错开一片圆丘，从椰树中间沿长阶走到主峰的观景亭。
export const meta = { name: 'chocolate_hills', footprint: [3.4, 2.6], height: 2.6 };

export default function build(b, { rand }) {
  b.box(-1.68, -1.28, 0, 1.68, 1.28, 0.07, 'meadow');
  // 一道土路在草地上拐弯，和台阶下端对齐。
  b.extrude([[-0.58, -1.27], [-0.26, -1.27], [-0.62, -0.6], [-0.92, -0.6]], 'z', 0.07, 0.085, 'path');
  b.at(-0.76, 0.44, 0.07, () => {
    b.cyl(0, 0, 0, 0.83, 1.06, 'wood_dark', { r2: 0.63 });
    b.cyl(0, 0, 1.06, 0.63, 0.65, 'wood_dark', { r2: 0.36 });
    b.at(0, -0.78, 0, () => b.stairs(0.33, 0.74, 1.71, 'stp_steps', { levels: 11, trim: 'stone_trim' }));
    b.at(0, 0, 1.71, () => b.balcony(0.82, 0.79, 0.31, 'stone', { levels: 1, posts: 4, rail: 'white' }));
    b.at(0, 0.07, 1.76, () => b.colonnade(0.52, 0.45, 0.43, 'white', { columns: 2, rows: 2, sides: 4 }));
    b.at(0, 0.07, 2.19, () => b.hipRoof(0.8, 0.72, 0.34, 'roof_red'));
  });
  for (const [x, y, w, h] of [[0.51, 0.86, 0.82, 1.18], [1.33, 0.92, 0.66, 0.85], [0.38, 0.03, 0.67, 0.78],
    [1.19, 0.01, 0.92, 1.23], [0.18, -0.86, 0.69, 0.73], [1.16, -0.89, 0.72, 0.78], [-1.31, -0.83, 0.67, 0.63]]) {
    b.at(x, y, 0.07, () => b.dome(w, w, h, rand() < 0.25 ? 'soil_bed' : 'wood_dark', { levels: 4, sides: 12, trim: 'moss' }));
  }
  for (const [x, y, h] of [[-0.2, -0.41, 0.89], [0.79, -0.5, 1.03]]) {
    b.cyl(x, y, 0.07, 0.045, h, 'trunk', { sides: 5 });
    for (let i = 0; i < 5; i++) b.at(x, y, 0.07 + h, 72 * i, () =>
      b.extrude([[0, 0], [0.16, 0.11], [0.32, -0.07], [0.14, 0.02], [0, -0.07]], 'y', -0.07, 0.07, 'palm'));
  }
}
