// 广州塔。上下两圈错开 145°，一根根直柱就能围出中间收紧的腰身。
export const meta = { name: 'canton_tower', footprint: [3.4, 2.6], height: 5.0 };

export default function build(b) {
  b.cyl(0, 0, 0, 1.05, 0.13, 'stp_steps');
  b.at(0, 0, 0.13, () => b.dome(1.88, 1.88, 0.39, 'glass', { trim: 'frame_white', levels: 3 }));
  b.at(0, -1.05, 0, () => b.stairs(0.74, 0.48, 0.14, 'stone_trim', { levels: 2 }));
  const angle = 145 * Math.PI / 180, r = 0.73, dx = 0.44 * Math.cos(angle) - r, dy = 0.44 * Math.sin(angle);
  const radius = t => Math.hypot(r + dx * t, dy * t);
  const length = Math.hypot(dx, dy), turn = Math.atan2(dy, dx) * 180 / Math.PI;
  for (let i = 0; i < 10; i++) b.at(0, 0, 0.21, 36 * i, () =>
    b.at(r, 0, 0, turn, () => b.extrude([[-0.04, 0], [0.04, 0], [length + 0.04, 3.66], [length - 0.04, 3.66]],
      'y', -0.035, 0.035, 'frame_white')));
  for (let i = 0; i < 12; i++) {
    const z = 0.21 + i * 0.305, a = radius(i / 12), c = radius((i + 1) / 12);
    b.cyl(0, 0, z, a - 0.038, 0.305, i === 10 ? 'glass_warm' : 'glass', { r2: c - 0.038, sides: 12 });
    if (i % 2 === 0) b.cyl(0, 0, z, a + 0.042, 0.054, 'metal_light', { sides: 12 });
  }
  b.cyl(0, 0, 3.81, 0.48, 0.09, 'frame_white');
  b.cyl(0, 0, 3.9, 0.13, 0.41, 'metal_light', { r2: 0.07, sides: 8 });
  b.cyl(0, 0, 4.31, 0.057, 0.69, 'frame_dark', { r2: 0.014, sides: 6 });
  for (const s of [-1, 1]) b.at(s * 1.27, s * 0.88, 0, () => {
    b.cyl(0, 0, 0, 0.056, 0.64, 'trunk', { sides: 6 });
    b.sphere(0, 0, 0.79, 0.33, 'leaf_dark', { sz: 0.85, segs: 9, rings: 5 });
    for (const a of [0, 120, 240]) b.at(0, 0, 0.96, a, () =>
      b.sphere(0.19, 0, 0, 0.12, 'flower_red', { segs: 6, rings: 4 }));
  });
}
