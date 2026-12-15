// 兰普扬山门。外缘层层退台，内侧两道垂直的切口把天光留在正中。
export const meta = { name: 'lempuyang_gate', footprint: [3.4, 2.6], height: 5.0 };

export default function build(b) {
  b.box(-1.69, -0.5, 0, 1.69, 1.22, 0.5, 'stone_wall');
  b.box(-1.7, -0.52, 0.5, 1.7, 1.24, 0.62, 'stp_steps');
  b.at(0, -0.91, 0, () => b.stairs(1.29, 0.78, 0.62, 'rock_garden', { levels: 5, trim: 'bridge_stone' }));
  for (const side of [-1, 1]) {
    const x = side * 0.77;
    b.extrude([[-1.29, 0], [-0.5, 0], [-0.5, 0.98], [-1.03, 0.55], [-1.29, 0.79]], 'x', x - 0.12, x + 0.12, 'mrock');
    b.sphere(x, -1.12, 0.7, 0.145, 'stone_trim', { segs: 7, rings: 4 });
    b.at(side * 1.04, 0.18, 0.62, () => {
      b.tower(1.18, 0.91, 1.63, 'bridge_stone', { levels: 1, glass: null, trim: 'rock_garden' });
      // 门塔两面各嵌一块菱形石饰。
      for (const s of [-1, 1]) {
        const y = s * 0.44;
        b.box(-0.33, y - 0.06, 0.35, 0.33, y + 0.06, 1.28, 'mrock');
        b.extrude([[0, 0.44], [0.27, 0.82], [0, 1.2], [-0.27, 0.82]], 'y', y - 0.08, y + 0.08, 'stone_trim');
      }
    });
    // 整座山门只在外侧收窄。每一层的角饰沿着退台上扬。
    for (let i = 0; i < 6; i++) {
      const z = 2.25 + 0.39 * i, inner = side * 0.46, outer = side * (1.55 - 0.155 * i), d = 0.46 - 0.045 * i;
      b.box(inner, 0.18 - d, z, outer, 0.18 + d, z + 0.11, 'mrock');
      b.box(inner, 0.24 - d, z + 0.11, outer - 0.14 * side, 0.12 + d, z + 0.39, 'bridge_stone');
      b.extrude([[outer - side * 0.26, z + 0.1], [outer, z + 0.07], [outer + side * 0.1, z + 0.42]],
        'y', 0.19 - d, 0.17 + d, 'rock_garden');
    }
    b.extrude([[side * 0.46, 4.59], [side * 0.73, 4.59], [side * 0.46, 5]], 'y', 0.01, 0.35, 'stone_trim');
  }
}
