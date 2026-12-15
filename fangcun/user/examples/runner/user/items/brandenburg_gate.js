// 勃兰登堡门。前后两排六柱分成左右两翼，正中的门洞略宽。
export const meta = { name: 'brandenburg_gate', footprint: [3.4, 2.6], height: 4.3 };

export default function build(b) {
  b.box(-1.7, -0.57, 0, 1.7, 0.57, 0.16, 'bridge_stone');
  for (const side of [-1, 1]) {
    b.at(0, side * 0.79, 0, side < 0 ? 0 : 180, () => b.stairs(3.34, 0.44, 0.16, 'stp_steps', { levels: 2 }));
    b.at(0.946 * side, 0, 0.16, () => b.colonnade(1.37, 0.89, 2.16, 'stp_col',
      { columns: 3, rows: 2, trim: 'stone_trim', sides: 10 }));
    for (const x of [0.4, 0.95, 1.49]) b.box(side * x - 0.074, -0.23, 0.16, side * x + 0.074, 0.23, 2.14, 'stone_dark');
  }
  b.box(-1.68, -0.49, 2.19, 1.68, 0.49, 2.37, 'stp_col');
  b.box(-1.62, -0.43, 2.37, 1.62, 0.43, 2.76, 'stone');
  b.box(-1.67, -0.49, 2.76, 1.67, 0.49, 2.86, 'stone_trim');
  b.at(0, 0, 2.84, () => b.tower(1.67, 1.08, 0.26, 'stone_dark', { levels: 1, glass: null, trim: 'stp_col' }));
  // 四匹马从青铜车轮前探出，宽侧影比零碎的装饰更醒目。
  for (const x of [-0.54, -0.18, 0.18, 0.54]) {
    b.extrude([[-0.42, 3.1], [-0.32, 3.1], [-0.23, 3.35], [0.12, 3.35], [0.22, 3.1], [0.33, 3.1],
      [0.27, 3.56], [-0.21, 3.56], [-0.31, 3.87], [-0.62, 3.73], [-0.59, 3.59], [-0.43, 3.62]], 'x', x - 0.108, x + 0.108, 'teal');
  }
  for (const s of [-1, 1]) b.cylX(0.31 * s - 0.06, 0.31 * s + 0.06, 0.37, 3.33, 0.24, 'shop_green', { sides: 10 });
  b.cyl(0, 0.29, 3.1, 0.21, 0.76, 'teal', { r2: 0.115, sides: 8 });
  for (const s of [-1, 1]) b.extrude([[0, 3.7], [0.55 * s, 4.19], [0.16 * s, 4.01]], 'y', 0.21, 0.36, 'shop_green');
  b.cyl(0, 0.26, 3.81, 0.044, 0.4, 'teal', { sides: 6 });
  b.sphere(0, 0.26, 4.19, 0.11, 'teal', { segs: 8, rings: 4 });
}
