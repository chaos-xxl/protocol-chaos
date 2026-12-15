// 雷峰塔。五层八角，斜面开窗、正面开门。檐下留一道暖色，最上层的坡加高。
export const meta = { name: 'leifeng_pagoda', footprint: [3.4, 2.6], height: 4.9 };

export default function build(b) {
  const oct = { sides: 8, start: 22.5 };
  b.cyl(0, 0, 0, 1.34, 0.19, 'stp_steps', oct);
  b.cyl(0, 0, 0.19, 1.24, 0.2, 'stp_col', oct);
  for (let side = 0; side < 8; side++) b.at(0, 0, 0, side * 45, () => {
    if (side % 2) b.at(0, -1, 0.39, () => b.balcony(0.85, 0.27, 0.29, 'stone_trim', { rail: 'white', posts: 4, levels: 1 }));
    else b.at(0, -1.09, 0, () => b.stairs(0.68, 0.42, 0.4, 'stone', { trim: 'stp_col', levels: 3 }));
  });
  for (let i = 0; i < 5; i++) {
    const z = 0.39 + 0.73 * i, r = 0.84 - 0.085 * i, eave = r + 0.32;
    b.cyl(0, 0, z, r, 0.51, 'column_red', oct);
    for (let j = 0; j < 8; j++) b.at(0, 0, z, 45 * j, () => {
      const w = r * (j % 2 ? 0.14 : 0.21);
      b.box(-w, -r * 0.97, j % 2 ? 0.19 : 0.08, w, -r * 0.91, 0.44, 'frame_dark');
    });
    b.cyl(0, 0, z + 0.465, r + 0.218, 0.085, 'wood_light', oct);
    b.cyl(0, 0, z + 0.55, eave, 0.21, 'roof_grey', { ...oct, r2: r * 0.77 });
    b.cyl(0, 0, z + 0.72, r * 0.89, 0.065, 'wood_dark', oct);
  }
  b.cyl(0, 0, 4.095, 0.45, 0.28, 'roof_grey', { ...oct, r2: 0.089 });
  b.cyl(0, 0, 4.36, 0.11, 0.54, 'gold', { r2: 0.019, sides: 8 });
  for (const z of [4.43, 4.59]) b.sphere(0, 0, z, 0.13, 'gold', { sz: 0.68, segs: 8, rings: 4 });
}
