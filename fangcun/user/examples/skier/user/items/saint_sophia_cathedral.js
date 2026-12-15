// 圣索菲亚教堂。十字形红砖墙、拱形钟楼和向上收尖的铜绿洋葱顶。
export const meta = { name: 'saint_sophia_cathedral', footprint: [3.4, 2.6], height: 4.8 };

export default function build(b) {
  const green = 'shop_green', red = 'column_red';
  b.box(-1.55, -0.86, 0, 1.55, 0.93, 0.14, 'stp_steps');
  b.at(0, -1.04, 0, () => b.stairs(1.31, 0.51, 0.23, 'bridge_stone', { levels: 3 }));
  b.box(-0.68, -0.89, 0.14, 0.68, 1.15, 1.95, red);
  b.box(-1.42, -0.5, 0.14, 1.42, 0.72, 1.69, red);
  const cross = (z, r) => {
    b.box(-0.036, -0.036, z, 0.036, 0.036, z + r, 'gold');
    b.box(-r * 0.33, -0.036, z + r * 0.61, r * 0.33, 0.036, z + r * 0.61 + 0.07, 'gold');
  };
  for (const s of [-1, 1]) b.at(s * 1.16, 0.11, 0.14, s * 90, () => {
    b.tower(1.23, 0.77, 1.73, red, { levels: 1, bays: 3, trim: 'stone_trim', glass: 'book_navy' });
    b.at(0, 0, 1.73, () => b.hipRoof(1.39, 1.02, 0.56, green, { trim: 'stone_trim' }));
  });
  b.at(0, 0.97, 0.14, () => b.tower(1.3, 0.56, 1.97, red, { levels: 1, bays: 3, trim: 'stone_trim' }));
  b.at(0, -0.88, 0.2, () => {
    b.box(-0.4, 0, 0, 0.4, 0.16, 1.31, 'wood_dark');
    b.arch(1.03, 0.52, 1.58, red, { opening: 0.52, trim: 'stone_trim' });
    b.at(0, 0, 1.58, () => b.arch(0.85, 0.48, 0.83, red, { trim: 'stone_trim' }));
    b.cyl(0, 0, 2.41, 0.45, 0.82, green, { r2: 0.047, sides: 8, start: 22.5 });
    cross(3.2, 0.28);
  });
  b.at(0, 0.15, 0, () => {
    b.cyl(0, 0, 1.82, 0.84, 1.17, red, { sides: 12, start: 15 });
    for (let i = 0; i < 12; i++) b.at(0, 0, 0, i * 30, () => {
      b.box(-0.078, -0.83, 2.2, 0.078, -0.79, 2.73, 'book_navy');
      b.box(-0.18, -0.84, 2.79, 0.18, -0.78, 2.89, 'brick');
    });
    b.cyl(0, 0, 2.94, 0.9, 0.1, 'stone_trim');
    b.cyl(0, 0, 3.04, 0.71, 0.37, green, { r2: 0.96 });
    b.at(0, 0, 3.41, () => b.dome(2, 2, 0.72, green, { trim: green, levels: 4 }));
    b.cyl(0, 0, 4.01, 0.59, 0.39, green, { r2: 0.071 });
    cross(4.38, 0.42);
  });
}
