// 虚构的人用的地标：巴厘岛海神庙（Tanah Lot，照 ITEMS.md 写，只用积木）。
// 认它靠三样：海里一块底部被浪掏空的礁石、石顶上一圈树、从树里冒出来的黑色多层茅草塔（meru）。
export const meta = { name: 'tanah_lot', footprint: [3.4, 2.6], height: 4.0 };

export default function build(b, { rand }) {
  // 不规则的椭圆轮廓（平面图），每层抖得不一样
  const blob = (rx, ry, n, j) => {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, k = 1 - j * rand();
      pts.push([Math.cos(a) * rx * k, Math.sin(a) * ry * k]);
    }
    return pts;
  };
  const TOP = 1.38;
  // 礁石：底下被浪掏空一圈（颜色最深），中间一道层理，上面外凸，顶上一层青苔
  b.object(() => {
    b.extrude(blob(1.18, 0.86, 14, 0.1), 'z', 0, 0.38, 'rock');
    b.extrude(blob(1.6, 1.2, 18, 0.14), 'z', 0.38, 0.92, 'mrock_cut');
    b.extrude(blob(1.5, 1.12, 18, 0.1), 'z', 0.92, 1.3, 'cliff');
    b.extrude(blob(1.42, 1.04, 16, 0.06), 'z', 1.3, TOP, 'moss');
  });
  // 礁石脚下几块落石
  b.object(() => {
    for (const [x, y, r] of [[-0.75, -1.0, 0.28], [0.55, -0.98, 0.22], [1.32, -0.3, 0.26]]) b.sphere(x, y, r * 0.6, r, 'rock', { segs: 8, rings: 5, sz: 0.6 });
  });
  // 多层茅草塔：红砖台基、灰石檐；黑色的方形屋檐一层层摞上去，层间留宽一点，露出浅色的木构（远看才分得出层），顶上一点金
  const meru = (x, y, tiers, hw0, step) => b.object(() => {
    const zb = TOP, s = hw0 * 0.72;
    b.box(x - s, y - s, zb, x + s, y + s, zb + 0.28, 'brick');
    b.box(x - s - 0.05, y - s - 0.05, zb + 0.28, x + s + 0.05, y + s + 0.05, zb + 0.34, 'stone_trim');
    const z0 = zb + 0.34, top = z0 + 0.12 + tiers * step;
    b.box(x - hw0 * 0.36, y - hw0 * 0.36, z0, x + hw0 * 0.36, y + hw0 * 0.36, z0 + 0.12, 'wood');
    for (let k = 0; k < tiers; k++) {
      const t = tiers > 1 ? k / (tiers - 1) : 0, hw = hw0 * (1 - 0.55 * t), zk = z0 + 0.12 + k * step;
      b.cyl(x, y, zk, hw * Math.SQRT2, 0.14, 'black', { sides: 4, start: 45, r2: hw * 0.62 * Math.SQRT2 });
      const c = hw * 0.56;
      b.box(x - c, y - c, zk + 0.14, x + c, y + c, zk + step, 'wood_light');
    }
    b.cyl(x, y, top, 0.07, 0.26, 'gold', { sides: 6, r2: 0.01 });
  });
  meru(-0.3, 0.2, 5, 0.68, 0.36);
  meru(0.8, 0.42, 3, 0.44, 0.32);
  // 石顶上的树和灌木：树在后面，灌木沿着边，前面留出塔的身子
  b.object(() => {
    for (const [x, y, h, r] of [[-1.05, 0.62, 0.7, 0.4], [0.25, 0.85, 0.55, 0.34]]) {
      b.cyl(x, y, TOP, 0.05, h, 'trunk', { sides: 6 });
      b.sphere(x, y, TOP + h + r * 0.6, r, 'leaf', { segs: 9, rings: 6, sz: 0.85 });
    }
  });
  b.object(() => {
    for (const [x, y, r, m] of [[-1.2, -0.25, 0.26, 'leaf_dark'], [-0.95, -0.7, 0.22, 'leaf'], [0.35, -0.75, 0.2, 'leaf_dark'], [1.05, -0.45, 0.25, 'leaf'], [1.25, 0.1, 0.22, 'leaf_dark'], [-1.35, 0.25, 0.2, 'leaf']]) {
      b.sphere(x, y, TOP + r * 0.55, r, m, { segs: 8, rings: 5, sz: 0.8 });
    }
  });
}
