// 虚构的人用的地标：东京国际展示场（东京湾边的会展中心，夏天和冬天的同人展都在这里办）。照 ITEMS.md 写，只用积木。
// 认它靠三样：四个倒立的金字塔，尖朝下、各自顶在一根柱子上，彼此分开一道缝；银色的塔身上一道道横的窗带；底下一座玻璃大厅，前面广场上插着一把红柄的大锯子雕塑。
// 倒金字塔用 b.cyl 的 sides: 4, start: 45 画：底面半径比顶面小，就是尖朝下的方台；方截面的半边长是 r/√2。
export const meta = { name: 'tokyo_big_sight', footprint: [3.4, 2.6], height: 3.0 };

const SQ = { sides: 4, start: 45 };
const R2 = Math.SQRT2;

export default function build(b) {
  // 广场：前面一块浅色的铺地
  b.object(() => b.box(-1.7, -1.3, 0, 1.7, 1.3, 0.04, 'paving_plaza'));
  // 玻璃大厅：玻璃墙，白色的竖框；屋顶是一块浅米色的平台（倒金字塔就站在这块平台上，颜色和银色的塔分开）
  const HY0 = -0.66, HY1 = 1.24;
  b.object(() => {
    b.box(-1.45, HY0, 0.04, 1.45, HY1, 0.72, 'glass');
    for (let i = 0; i <= 8; i++) {
      const x = -1.45 + (2.9 * i) / 8;
      b.box(x - 0.03, HY0 - 0.02, 0.04, x + 0.03, HY0, 0.72, 'frame_white');
    }
    for (let i = 0; i <= 6; i++) {
      const y = HY0 + ((HY1 - HY0) * i) / 6;
      b.box(1.45, y - 0.03, 0.04, 1.47, y + 0.03, 0.72, 'frame_white');
    }
    b.box(-1.5, HY0 - 0.05, 0.72, 1.5, HY1 + 0.03, 0.8, 'stone_trim');
  });
  // 四个倒金字塔：每个顶在一根方柱上，银色的面上三道窗带，彼此留一道缝
  const CX = [-0.66, 0.66], CY = [-0.24, 0.82];
  const Z_LEG = 0.8, Z_TIP = 1.2, Z_TOP = 2.95, H0 = 0.1, H1 = 0.44;
  const half = (z) => H0 + ((H1 - H0) * (z - Z_TIP)) / (Z_TOP - Z_TIP);
  const bands = [[1.2, 1.62, 'metal_light'], [1.62, 1.73, 'glass'], [1.73, 2.12, 'metal_light'], [2.12, 2.23, 'glass'], [2.23, 2.58, 'metal_light'], [2.58, 2.69, 'glass'], [2.69, 2.95, 'metal_light']];
  for (const cx of CX) for (const cy of CY) b.object(() => {
    b.box(cx - 0.09, cy - 0.09, Z_LEG, cx + 0.09, cy + 0.09, Z_TIP, 'stp_col');
    for (const [z0, z1, m] of bands) b.cyl(cx, cy, z0, half(z0) * R2, z1 - z0, m, { ...SQ, r2: half(z1) * R2 });
  });
  // 广场上那把大锯子：灰白的锯片斜插进地里，上面一个红色的锯柄
  b.object(() => b.at(-1.32, -1.04, 0.04, () => {
    b.extrude([[0, 0], [0.24, 0], [0.74, 0.56], [0.58, 0.7]], 'y', -0.025, 0.025, 'metal_light');
    b.extrude([[0.56, 0.54], [0.88, 0.74], [0.76, 1.02], [0.44, 0.84]], 'y', -0.06, 0.06, 'toy_red');
  }));
}
