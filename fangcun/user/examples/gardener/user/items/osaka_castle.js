// 虚构的人用的地标：大阪城天守阁（2027 年春天日本赏樱那趟的第一站）。照 ITEMS.md 写，只用积木。
// 认得出靠三样：往里收的石垣台基；白墙上叠起来的绿铜瓦屋顶，带绿边白山花的三角破风和一个弯的唐破风；最上一层黑墙金饰、屋脊两头的金鯱。四角几棵樱花。
export const meta = { name: 'osaka_castle', footprint: [3.4, 2.6], height: 4.5 };

export default function build(b) {
  // 石垣：两块拉伸面拼成四面往里收的台基
  b.object(() => {
    b.extrude([[-1.0, 0], [1.1, 0], [0.95, 0.8], [-0.85, 0.8]], 'x', -1.0, 1.0, 'stone_wall');
    b.extrude([[-1.15, 0], [1.15, 0], [1.0, 0.8], [-1.0, 0.8]], 'y', -0.85, 0.95, 'stone_wall');
  });

  // 天守：四层白墙，每层一圈绿铜瓦的四坡檐，上一层的墙从下一层的屋面里长出来
  const T = [
    { hx: 0.9, hy: 0.78, z0: 0.8, z1: 1.36, rx: 1.12, ry: 1.0, rise: 0.6, win: 1.08, nf: 4, nr: 3 },
    { hx: 0.76, hy: 0.65, z0: 1.36, z1: 2.02, rx: 0.95, ry: 0.84, rise: 0.5, win: 1.77, nf: 4, nr: 3 },
    { hx: 0.63, hy: 0.53, z0: 2.02, z1: 2.62, rx: 0.8, ry: 0.7, rise: 0.42, win: 2.39, nf: 3, nr: 2 },
    { hx: 0.52, hy: 0.43, z0: 2.62, z1: 3.14, rx: 0.68, ry: 0.58, rise: 0.35, win: 2.93, nf: 3, nr: 2 },
  ];
  // 破风的山花是一圈绿边里的白三角，前面再挂一块金色悬鱼：白三角压在白墙前面也分得出来
  const inner = (c, w, z, rise) => [[c - w * 0.33, z + 0.06], [c + w * 0.33, z + 0.06], [c, z + rise * 0.74]];
  const triFront = (xc, w, yf, yb, z, rise) => {   // 朝前的三角破风
    b.gable(xc - w / 2, yf, xc + w / 2, yb, z, rise, 'teal', { ridge: 'y', over: 0.06, end: 'teal' });
    b.extrude(inner(xc, w, z, rise), 'y', yf - 0.08, yf - 0.06, 'white');
    b.box(xc - 0.05, yf - 0.1, z + rise * 0.26, xc + 0.05, yf - 0.08, z + rise * 0.26 + 0.14, 'gold');
  };
  const triRight = (yc, d, xi, xo, z, rise) => {   // 朝右的三角破风
    b.gable(xi, yc - d / 2, xo, yc + d / 2, z, rise, 'teal', { ridge: 'x', over: 0.06, end: 'teal' });
    b.extrude(inner(yc, d, z, rise), 'x', xo + 0.06, xo + 0.08, 'white');
    b.box(xo + 0.08, yc - 0.05, z + rise * 0.26, xo + 0.1, yc + 0.05, z + rise * 0.26 + 0.14, 'gold');
  };
  b.at(0, 0.05, 0, () => {
    b.object(() => {
      for (const t of T) {
        b.box(-t.hx, -t.hy, t.z0, t.hx, t.hy, t.z1, 'white');
        for (let i = 0; i < t.nf; i++) {
          const x = -t.hx + ((i + 0.5) * 2 * t.hx) / t.nf;
          b.box(x - 0.08, -t.hy - 0.02, t.win - 0.1, x + 0.08, -t.hy, t.win + 0.1, 'metal_dark');
        }
        for (let i = 0; i < t.nr; i++) {
          const y = -t.hy + ((i + 0.5) * 2 * t.hy) / t.nr;
          b.box(t.hx, y - 0.08, t.win - 0.1, t.hx + 0.02, y + 0.08, t.win + 0.1, 'metal_dark');
        }
        b.box(-t.rx, -t.ry, t.z1 - 0.06, t.rx, t.ry, t.z1, 'teal');
        b.pyramid(-t.rx, -t.ry, t.rx, t.ry, t.z1, t.rise, 'teal');
      }
    });
    b.object(() => {
      // 第一层檐：正面、右面各一个大三角破风
      triFront(0, 1.04, -0.98, -0.6, 1.38, 0.5);
      triRight(0, 0.94, 0.62, 1.1, 1.38, 0.48);
      // 第二层檐：正面一个弯的唐破风，右面一个三角破风
      const kz = 2.04;
      b.extrude([[-0.36, kz], [0.36, kz], [0.33, kz + 0.08], [0.24, kz + 0.14], [0.13, kz + 0.2], [0.05, kz + 0.27], [0, kz + 0.31], [-0.05, kz + 0.27], [-0.13, kz + 0.2], [-0.24, kz + 0.14], [-0.33, kz + 0.08]], 'y', -0.88, -0.48, 'teal');
      b.extrude([[-0.22, kz + 0.05], [0.22, kz + 0.05], [0.13, kz + 0.12], [0.05, kz + 0.17], [0, kz + 0.2], [-0.05, kz + 0.17], [-0.13, kz + 0.12]], 'y', -0.9, -0.88, 'white');
      b.box(-0.04, -0.92, kz + 0.07, 0.04, -0.9, kz + 0.17, 'gold');
      triRight(0, 0.68, 0.5, 0.93, 2.04, 0.36);
      // 第三层檐：正面两个小三角破风，右面一个
      triFront(-0.31, 0.48, -0.68, -0.38, 2.64, 0.31);
      triFront(0.31, 0.48, -0.68, -0.38, 2.64, 0.31);
      triRight(0, 0.48, 0.4, 0.78, 2.64, 0.26);
    });
    // 最上一层：黑墙金饰，入母屋顶，屋脊两头一对金鯱
    b.object(() => {
      b.box(-0.41, -0.33, 3.14, 0.41, 0.33, 3.64, 'black');
      b.box(-0.41, -0.35, 3.49, 0.41, -0.33, 3.56, 'gold');
      b.box(0.41, -0.33, 3.49, 0.43, 0.33, 3.56, 'gold');
      for (const x of [-0.19, 0.19]) b.box(x - 0.06, -0.35, 3.3, x + 0.06, -0.33, 3.42, 'gold');
      for (const y of [-0.15, 0.15]) b.box(0.41, y - 0.06, 3.3, 0.43, y + 0.06, 3.42, 'gold');
      b.box(-0.6, -0.52, 3.58, 0.6, 0.52, 3.64, 'teal');
      b.pyramid(-0.6, -0.52, 0.6, 0.52, 3.64, 0.36, 'teal');
      b.gable(-0.31, -0.23, 0.31, 0.23, 3.78, 0.34, 'teal', { ridge: 'x', over: 0.06, end: 'teal' });
      b.extrude(inner(0, 0.46, 3.78, 0.34), 'x', 0.37, 0.39, 'white');
      b.box(0.39, -0.05, 3.84, 0.41, 0.05, 3.96, 'gold');
      for (const s of [-1, 1]) {
        const x = s * 0.31, z = 4.1;
        b.extrude([[x - 0.05 * s, z], [x + 0.05 * s, z], [x + 0.1 * s, z + 0.16], [x + 0.07 * s, z + 0.3], [x - 0.02 * s, z + 0.2]], 'y', -0.04, 0.04, 'gold');
      }
    });
  });

  // 樱花：四角各一棵，前面两棵矮一点，不挡天守
  const sakura = (x, y, h, r) => b.object(() => {
    b.cyl(x, y, 0, 0.06, h, 'trunk', { sides: 6 });
    b.sphere(x, y, h + r * 0.45, r, 'blossom', { segs: 10, rings: 7 });
    b.sphere(x + r * 0.35, y - r * 0.3, h + r * 0.2, r * 0.62, 'blossom_light', { segs: 8, rings: 5 });
    b.sphere(x - r * 0.38, y + r * 0.25, h + r * 0.3, r * 0.6, 'blossom', { segs: 8, rings: 5 });
  });
  sakura(-1.32, -0.92, 0.7, 0.36);
  sakura(-1.3, 0.8, 0.95, 0.38);
  sakura(1.3, 0.85, 0.9, 0.36);
  sakura(1.38, -0.98, 0.55, 0.28);
}
