// 虚构的人用的地标：菲律宾薄荷岛的巧克力山（Chocolate Hills）。照 ITEMS.md 写，只用积木。
// 认它靠三样：一片绿色平地上，一座座分开站着、形状一模一样的圆顶褐色小山；
// 后面那座最高的山正面一道笔直的长台阶，山脚一条土路接过来；台阶顶上一个白色的观景台。
export const meta = { name: 'chocolate_hills', footprint: [3.4, 2.6], height: 2.6 };

// 一座「巧克力山」的剖面：[高度的比例, 半径的比例]，几段圆台叠出一个圆顶
const PROFILE = [[0, 1], [0.2, 0.97], [0.4, 0.9], [0.6, 0.76], [0.75, 0.6], [0.87, 0.42], [0.95, 0.24], [1, 0.05]];
const radiusAt = (r, t) => {
  for (let i = 0; i + 1 < PROFILE.length; i++) {
    const [z0, f0] = PROFILE[i], [z1, f1] = PROFILE[i + 1];
    if (t <= z1) return r * (f0 + ((f1 - f0) * (t - z0)) / (z1 - z0));
  }
  return r * PROFILE[PROFILE.length - 1][1];
};
/** 圆顶小山，底面圆心 (cx, cy, z0)；top < 1 时在那个高度削平 */
function hill(b, cx, cy, z0, r, h, top = 1, sides = 14) {
  for (let i = 0; i + 1 < PROFILE.length; i++) {
    const t0 = PROFILE[i][0];
    if (t0 >= top) break;
    const t1 = Math.min(PROFILE[i + 1][0], top);
    b.cyl(cx, cy, z0 + t0 * h, radiusAt(r, t0), (t1 - t0) * h, 'wood_dark', { r2: radiusAt(r, t1), sides });
  }
}

export default function build(b, { rand }) {
  const Z = 0.05;
  // 平地：一块绿草，一条土路通到台阶脚下
  b.box(-1.68, -1.28, 0, 1.68, 1.28, Z, 'meadow');
  b.box(-0.94, -1.28, Z, -0.62, -0.48, Z + 0.015, 'path');

  // 观景的那座：后左，顶上削平放观景台，正面一道长台阶
  const V = { x: -0.78, y: 0.42, r: 0.85, h: 2.05 }, cut = 0.9;
  hill(b, V.x, V.y, Z, V.r, V.h, cut, 16);
  const zt = Z + cut * V.h, rt = radiusAt(V.r, cut);
  b.cyl(V.x, V.y, zt, rt + 0.1, 0.1, 'white', { sides: 10 });
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2, px = V.x + Math.cos(a) * (rt + 0.06), py = V.y + Math.sin(a) * (rt + 0.06);
    b.box(px - 0.03, py - 0.03, zt + 0.1, px + 0.03, py + 0.03, zt + 0.28, 'white');
  }
  b.box(V.x - 0.13, V.y - 0.1, zt + 0.1, V.x + 0.13, V.y + 0.16, zt + 0.48, 'white');
  b.pyramid(V.x - 0.18, V.y - 0.15, V.x + 0.18, V.y + 0.21, zt + 0.48, 0.14, 'roof_red');
  const n = 12;
  for (let k = 0; k < n; k++) {
    const t0 = (k / n) * cut, t1 = ((k + 1) / n) * cut;
    // 每一级的踢面贴着这一级下沿的山坡往外凸一点，踏面往山里伸
    b.box(V.x - 0.15, V.y - radiusAt(V.r, t0) - 0.04, Z + t0 * V.h, V.x + 0.15, V.y - radiusAt(V.r, t1) + 0.25, Z + t1 * V.h, 'bridge_stone');
  }

  // 前面和右边一片同样形状的小山，彼此分开，中间露出草地
  const field = [
    [0.55, 0.95, 0.3, 0.7], [1.35, 0.9, 0.3, 0.68],
    [0.62, 0.15, 0.32, 0.76], [1.38, 0.08, 0.28, 0.66],
    [0.05, -0.75, 0.3, 0.7], [0.95, -0.78, 0.32, 0.74],
    [-1.35, -0.8, 0.3, 0.68],
  ];
  for (const [x, y, r, h] of field) hill(b, x, y, Z, r, h);

  // 山脚零星的灌木
  const bushes = [[-0.35, -1.05, 0.1], [0.5, -1.12, 0.09], [-1.55, -0.25, 0.09], [1.02, 0.55, 0.08], [0.18, 0.45, 0.09], [-0.2, -0.3, 0.08]];
  for (const [x, y, r] of bushes) b.sphere(x, y, Z + r * 0.9, r, rand() < 0.5 ? 'leaf_dark' : 'leaf', { sz: 0.9, segs: 8, rings: 5 });
  // 两棵椰子树
  for (const [x, y, h] of [[0.22, -0.3, 0.9], [1.4, -0.42, 0.8]]) {
    b.cyl(x, y, Z, 0.04, h, 'palm_trunk', { r2: 0.03, sides: 6 });
    for (let k = 0; k < 5; k++) {
      b.at(x, y, Z + h, { rot: k * 72 + 20 }, () => b.extrude([[0, 0.04], [0.17, 0.02], [0.26, -0.09], [0.15, -0.03], [0, 0]], 'y', -0.05, 0.05, 'palm'));
    }
  }
}
