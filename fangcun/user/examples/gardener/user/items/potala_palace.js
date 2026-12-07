// 虚构的人用的地标：布达拉宫（她这辈子想去一次的拉萨）。照 ITEMS.md 写，只用积木。
// 认得出靠三样：红山上一层层往里收的白宫墙和成排的黑窗；正中高出一截的红宫，墙头一道深褐色的边玛墙；红宫顶上的几座金顶。
export const meta = { name: 'potala_palace', footprint: [3.4, 2.6], height: 3.2 };

export default function build(b) {
  // 往里收的墙：正面（-y）和右面（+x）每升高一米各收进 k 米。两块拉伸面拼起来，左面和背面看不见，做成直的
  const block = (x0, x1, y0, y1, z0, z1, k, mat) => {
    const d = k * (z1 - z0);
    b.extrude([[y0, z0], [y1, z0], [y1, z1], [y0 + d, z1]], 'x', x0, x1 - d, mat);
    b.extrude([[x0, z0], [x1, z0], [x1 - d, z1], [x0, z1]], 'y', y0 + d, y1, mat);
  };
  // 一座楼：墙身，墙头一圈边玛墙（只露在正面和右面），平顶是浅色的阿嘎土
  const hall = (x0, x1, y0, y1, z0, z1, k, mat) => {
    const zb = z1 - 0.16, d = k * (zb - z0), d2 = k * (z1 - z0);
    block(x0, x1, y0, y1, z0, zb, k, mat);
    block(x0, x1 - d, y0 + d, y1, zb, z1, k, 'trunk');
    b.box(x0, y0 + d2 + 0.04, z1, x1 - d2 - 0.04, y1, z1 + 0.02, 'stone_trim');
  };
  // 一排黑窗：正面的窗贴着斜墙走，右面的窗贴着右墙走
  const rowFront = (xs, y0, z0, k, z) => { const y = y0 + k * (z - z0); for (const x of xs) b.box(x - 0.065, y - 0.02, z - 0.09, x + 0.065, y + 0.02, z + 0.09, 'black'); };
  const rowRight = (ys, x1, z0, k, z) => { const x = x1 - k * (z - z0); for (const y of ys) b.box(x - 0.02, y - 0.065, z - 0.09, x + 0.02, y + 0.065, z + 0.09, 'black'); };
  const span = (a, c, n) => Array.from({ length: n }, (_, i) => a + ((c - a) * (i + 0.5)) / n);

  // 红山：宫殿脚下一圈往外斜的岩坡，坡上几丛灌木
  b.object(() => {
    block(-1.68, 1.68, -1.27, 1.22, 0, 0.34, 0.7, 'cliff');
    block(-1.68, -0.86, -1.27, 1.0, 0, 0.62, 0.5, 'cliff');   // 左下角的山坡高一截，宫墙像是从山上长出来的
  });
  for (const [x, y, r] of [[-1.42, -1.12, 0.16], [-1.05, -1.08, 0.13], [-1.5, -0.86, 0.12], [1.5, -0.95, 0.15], [1.52, -0.35, 0.13], [1.5, 0.35, 0.15], [0.95, -1.1, 0.12]]) b.sphere(x, y, r, r, 'leaf_dark', { segs: 8, rings: 5 });

  // 最下面一长条宫墙，顶上一排小窗，两条之字形的台阶斜着爬上去
  b.object(() => {
    hall(-1.6, 1.6, -1.02, 1.0, 0.1, 1.0, 0.12, 'white');
    rowFront(span(-1.5, 1.42, 11), -1.02, 0.1, 0.12, 0.78);
    rowRight(span(-0.8, 0.8, 4), 1.6, 0.1, 0.12, 0.78);
    const stair = (xa, za, xb, zb) => b.extrude([[xa, za], [xb, zb], [xb, zb + 0.15], [xa, za + 0.15]], 'y', -1.08, -0.96, 'stone_trim');
    stair(-0.84, 0.26, -0.22, 0.56);
    stair(1.38, 0.2, 0.28, 0.56);
  });

  // 白宫：左右两翼，右边（东边）那翼更高
  const wing = (x0, x1, y0, z1, rows) => b.object(() => {
    const k = 0.12;
    hall(x0, x1, y0, 0.95, 1.0, z1, k, 'white');
    for (const z of rows) rowFront(span(x0 + 0.08, x1 - 0.14, 3), y0, 1.0, k, z);
    if (x1 > 0) for (const z of rows) rowRight(span(y0 + 0.2, 0.8, 3), x1, 1.0, k, z);
  });
  wing(-1.5, -0.56, -0.64, 1.66, [1.24]);
  wing(0.56, 1.5, -0.68, 1.94, [1.24, 1.54]);

  // 红宫：正中高出一截，下面一段还是白墙
  b.object(() => {
    block(-0.58, 0.58, -0.52, 0.92, 1.0, 1.3, 0.1, 'white');
    rowFront(span(-0.44, 0.44, 3), -0.52, 1.0, 0.1, 1.15);
    hall(-0.54, 0.54, -0.49, 0.92, 1.3, 2.6, 0.08, 'column_red');
    for (const z of [1.58, 1.9, 2.22]) rowFront(span(-0.4, 0.4, 3), -0.49, 1.3, 0.08, z);
    for (const z of [1.58, 1.9, 2.22]) rowRight(span(-0.2, 0.7, 3), 0.54, 1.3, 0.08, z);
  });

  // 金顶：红宫顶上三座金色的歇山小殿，中间那座最大；墙头立着金色的经幢
  b.object(() => {
    for (const [x, w, d, r] of [[-0.3, 0.28, 0.4, 0.22], [0.02, 0.4, 0.5, 0.3], [0.33, 0.28, 0.4, 0.22]]) {
      const y0 = -0.2 + (0.5 - d) / 2, z = 2.62;
      b.box(x - w / 2 + 0.03, y0 + 0.03, z, x + w / 2 - 0.03, y0 + d - 0.03, z + 0.12, 'column_red');
      b.gable(x - w / 2, y0, x + w / 2, y0 + d, z + 0.12, r, 'gold', { ridge: 'x', over: 0.06, end: 'gold' });
      b.cyl(x, y0 + d / 2, z + 0.12 + r - 0.02, 0.035, 0.14, 'gold', { sides: 6 });
    }
    for (const x of [-0.45, 0.45]) b.cyl(x, -0.3, 2.62, 0.05, 0.2, 'gold', { sides: 6 });
    for (const x of [0.72, 1.3]) b.cyl(x, -0.46, 1.96, 0.045, 0.16, 'gold', { sides: 6 });
  });
}
