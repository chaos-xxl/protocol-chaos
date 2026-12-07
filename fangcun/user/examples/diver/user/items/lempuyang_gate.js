// 虚构的人用的地标：巴厘岛东部 Lempuyang 寺的「天堂之门」（candi bentar，从正中劈开的山门）。照 ITEMS.md 写，只用积木。
// 认它靠三样：从正中劈开的一对门塔；门塔外沿一层层往里收的檐，檐角翘起火焰形的角饰；门前带两道龙形扶栏的台阶。
export const meta = { name: 'lempuyang_gate', footprint: [3.4, 2.6], height: 5.0 };

export default function build(b) {
  const G = 0.4; // 门缝的半宽：缝宽 0.8 米，比门塔的进深大，斜着看才看得出是劈开的

  // 台基：灰石砌的平台，门塔站在上面
  b.box(-1.7, -0.62, 0, 1.7, 1.3, 0.6, 'rock_garden');
  b.box(-1.7, -0.66, 0.56, 1.7, 1.3, 0.62, 'stp_steps');

  // 台阶：正对门缝，四级
  const steps = 4, sx = 0.62, y0 = -1.3, y1 = -0.62;
  for (let k = 0; k < steps; k++) {
    const yy = y0 + ((y1 - y0) * k) / steps;
    b.box(-sx, yy, 0, sx, y1, (0.6 * (k + 1)) / steps, 'stp_steps');
  }
  // 两道龙形扶栏：顺着台阶往上，下端是抬起来的龙头
  for (const s of [-1, 1]) {
    const xa = s * sx, xb = s * (sx + 0.24);
    b.at(0, 0, 0, () => b.extrude([[-1.3, 0], [-0.62, 0], [-0.62, 1.0], [-1.06, 0.5], [-1.3, 0.42]], 'x', Math.min(xa, xb), Math.max(xa, xb), 'mrock'));
    b.box(Math.min(xa, xb) - 0.02, -1.3, 0, Math.max(xa, xb) + 0.02, -1.08, 0.72, 'mrock');
  }

  // 门塔：[z0, z1, 外沿 x, 半进深, 材质]。外沿一层层往里收，凸出来的薄檐用深一点的石头
  const tiers = [
    [0.6, 0.86, 1.62, 0.5, 'rock_garden'],   // 塔脚
    [0.86, 2.3, 1.42, 0.38, 'bridge_stone'], // 塔身
    [2.3, 2.46, 1.58, 0.47, 'rock_garden'],  // 第一道檐
    [2.46, 2.86, 1.26, 0.34, 'bridge_stone'],
    [2.86, 2.97, 1.38, 0.41, 'rock_garden'],
    [2.97, 3.32, 1.1, 0.31, 'bridge_stone'],
    [3.32, 3.42, 1.21, 0.37, 'rock_garden'],
    [3.42, 3.72, 0.95, 0.28, 'bridge_stone'],
    [3.72, 3.81, 1.05, 0.33, 'rock_garden'],
    [3.81, 4.07, 0.81, 0.25, 'bridge_stone'],
    [4.07, 4.15, 0.9, 0.29, 'rock_garden'],
    [4.15, 4.38, 0.69, 0.22, 'bridge_stone'],
    [4.38, 4.45, 0.77, 0.25, 'rock_garden'],
  ];
  for (const s of [-1, 1]) {
    const X = (x) => s * x;
    for (const [z0, z1, xo, yh, mat] of tiers) b.box(Math.min(X(G), X(xo)), -yh, z0, Math.max(X(G), X(xo)), yh, z1, mat);
    // 塔身正面一块深色的浮雕板
    b.box(Math.min(X(G + 0.2), X(1.22)), -0.42, 1.12, Math.max(X(G + 0.2), X(1.22)), -0.38, 2.08, 'rock_garden');
    // 每道檐的外角翘起一片火焰形的角饰
    for (const [z0, z1, xo, yh, mat] of tiers) {
      if (mat !== 'rock_garden' || z0 < 1) continue;
      const pts = [[X(xo - 0.2), z1], [X(xo + 0.02), z1], [X(xo + 0.08), z1 + 0.32]];
      b.extrude(pts, 'y', -yh, yh, 'rock_garden');
    }
    // 塔顶：贴着门缝的一边最高，像一座山从中间劈开
    b.extrude([[X(G), 4.45], [X(0.72), 4.45], [X(G), 4.95]], 'y', -0.2, 0.2, 'bridge_stone');
  }
}
