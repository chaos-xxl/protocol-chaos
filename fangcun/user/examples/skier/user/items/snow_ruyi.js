// 虚构的人用的地标：雪如意（张家口崇礼古杨树的国家跳台滑雪中心）。照 ITEMS.md 写，只用积木。
// 认它靠两样：高处悬空的一圈环（顶峰俱乐部，两根竖井撑着），和环底下冲下来的 S 形赛道，两边一路是深色的防风墙
// （设计者说这条 S 就是如意的柄）；坡底是马蹄形看台。跳台顺着 +x 往下（画面右前），环在后左，S 形朝 -y（画面左前，受光）。
export const meta = { name: 'snow_ruyi', footprint: [3.4, 2.6], height: 3.8 };

export default function build(b) {
  const cx = -0.95, cy = 0.1;             // 环心
  const ya = cy - 0.33, yb = cy + 0.33;    // 赛道的两条边
  const WALL = 0.26;                       // 防风墙比赛道面高出多少

  // 赛道面的侧影：助滑道从环底下直冲下来 → 起跳台 → 凸起的坡头 → 陡坡 → 凹着收进平的停止区
  const run = [[-0.95, 2.75], [-0.05, 1.8], [0.12, 1.74]];
  const hill = [[0.12, 1.6], [0.3, 1.5], [0.5, 1.22], [0.7, 0.9], [0.9, 0.62], [1.08, 0.4], [1.24, 0.25], [1.4, 0.15], [1.52, 0.12]];
  const band = (pts, z0, z1, y0, y1, mat, opt) => b.extrude([...pts.map(([x, z]) => [x, z + z0]), ...pts.slice().reverse().map(([x, z]) => [x, z + z1])], 'y', y0, y1, mat, opt);

  // ---- 着陆坡：底下是一块雪坡
  b.extrude([[hill[0][0], 0], ...hill, [hill[hill.length - 1][0], 0]], 'y', ya, yb, 'snow');
  // ---- 助滑道：架空的一块斜板，下面两根腿
  band(run, -0.1, 0, ya, yb, 'white', { cap: 'metal_dark' });
  for (const [x, z] of [[-0.6, 2.28], [-0.28, 1.95]]) b.box(x - 0.05, cy - 0.2, 0, x + 0.05, cy + 0.2, z, 'office_core');
  // ---- 两边的防风墙：从环底下到坡底一条连着的 S 形深色带子
  for (const y of [ya - 0.05, yb]) {
    band(run, -0.1, WALL, y, y + 0.05, 'metal_dark');
    band(hill, -0.02, WALL, y, y + 0.05, 'metal_dark');
  }

  // ---- 顶峰俱乐部：两根竖井撑起一圈环（底边浅金属、中间一圈深色玻璃、顶上白）
  const Z = 3.15;
  for (const s of [-1, 1]) b.cyl(cx, cy + s * 0.58, 0, 0.13, Z, 'office_core', { sides: 10 });
  const ring = (z0, z1, rIn, rOut, mat, n = 28) => {
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
      const P = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
      b.extrude([P(rOut, a0), P(rOut, a1), P(rIn, a1), P(rIn, a0)], 'z', z0, z1, mat);
    }
  };
  ring(Z, Z + 0.12, 0.42, 0.74, 'metal_light');
  ring(Z + 0.12, Z + 0.34, 0.43, 0.73, 'glass');
  ring(Z + 0.34, Z + 0.46, 0.42, 0.74, 'white');

  // ---- 坡底的马蹄形看台：一头加两条边，台阶朝里，座位一圈蓝
  b.box(1.52, -1.1, 0, 1.7, 1.1, 0.22, 'stp_steps');
  b.box(1.6, -1.1, 0.22, 1.7, 1.1, 0.38, 'book_blue');
  for (const [y0, y1, yi] of [[-1.1, -0.72, -1.1], [0.82, 1.1, 0.97]]) {
    b.box(0.95, y0, 0, 1.52, y1, 0.18, 'stp_steps');
    b.box(0.95, yi, 0.18, 1.52, yi + 0.13, 0.3, 'book_blue');
  }
}
