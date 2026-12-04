// 虚构的人用的地标：鸟居（照 ITEMS.md 写，只用积木）。两根红柱、两道横梁，最上面一道两头翘起来的黑色笠木。
export const meta = { name: 'torii_gate', footprint: [3.4, 1.2], height: 3.0 };
export default function build(b) {
  for (const s of [-1, 1]) {
    b.cyl(s * 1.0, 0, 0, 0.2, 0.22, 'black', { sides: 10 });
    b.cyl(s * 1.0, 0, 0.22, 0.15, 2.3, 'column_red', { r2: 0.13, sides: 10 });
  }
  b.box(-1.38, -0.1, 1.85, 1.38, 0.1, 2.02, 'column_red');                       // 贯
  b.box(-0.09, -0.08, 2.02, 0.09, 0.08, 2.42, 'column_red');                      // 额束
  b.box(-1.5, -0.14, 2.42, 1.5, 0.14, 2.6, 'column_red');                         // 岛木
  b.extrude([[-1.62, 2.66], [-1.5, 2.6], [1.5, 2.6], [1.62, 2.66], [1.7, 2.86], [1.2, 2.76], [0, 2.73], [-1.2, 2.76], [-1.7, 2.86]], 'y', -0.2, 0.2, 'black');   // 笠木
}
