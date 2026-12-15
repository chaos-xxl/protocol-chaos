// 望江楼。下方上八角的四层崇丽阁，两重碧瓦的檐角向上挑起。
export const meta = { name: 'wangjiang_tower', footprint: [3.4, 2.6], height: 5.0 };

export default function build(b) {
  b.box(-1.14, -0.84, 0, 1.14, 1.02, 0.29, 'stone');
  b.at(0, -1.07, 0, () => b.stairs(1.12, 0.46, 0.29, 'stp_steps', { levels: 3 }));
  b.at(0, 0.09, 0.29, () => {
    for (let i = 0; i < 2; i++) {
      const w = 1.78 - 0.29 * i;
      b.at(0, 0, i * 1.03, () => {
        b.tower(w, w, 0.91, 'column_red', { levels: 1, trim: 'wood_dark', bays: 2, glass: 'black' });
        b.at(0, 0, 0.9, () => b.sweptRoof(w + 0.6, w + 0.6, 0.59, 'teal', { lift: 0.48, trim: 'gold' }));
      });
    }
    for (let i = 0; i < 2; i++) {
      const z = 2.06 + i * 1.01, r = 0.68 - 0.13 * i, eave = r + 0.34;
      const oct = { sides: 8, start: 22.5 };
      b.cyl(0, 0, z, r, 0.85, 'column_red', oct);
      b.cyl(0, 0, z + 0.84, eave, 0.26, 'teal', { ...oct, r2: r * 0.87 });
      for (let j = 0; j < 8; j++) b.at(0, 0, z, 45 * j, () => {
        b.box(-0.12, -r * 0.95, 0.22, 0.12, -r * 0.9, 0.7, 'black');
        b.at(0, 0, 0, 22.5, () => b.extrude([[eave - 0.28, 0.84], [eave, 0.8], [eave + 0.1, 1.02]],
          'y', -0.035, 0.035, 'gold'));
      });
    }
    b.cyl(0, 0, 4.17, 0.49, 0.25, 'teal', { sides: 8, start: 22.5, r2: 0.11 });
    b.sphere(0, 0, 4.51, 0.13, 'gold', { segs: 8, rings: 5 });
    b.cyl(0, 0, 4.6, 0.071, 0.11, 'gold', { sides: 8, r2: 0.025 });
  });
  for (const s of [-1, 1]) for (let j = 0; j < 3; j++) {
    const x = (1.26 + 0.115 * j) * s, y = (0.93 - 0.32 * j) * s, h = [2.4, 3, 1.97][j];
    b.cyl(x, y, 0, 0.04, h, 'seaweed', { sides: 6 });
    for (let k = 0; k < 6; k++) b.at(x, y, h - k * 0.15, 115 * k, () =>
      b.sphere(0.086, 0, 0, 0.11, k % 2 ? 'leaf_light' : 'leaf', { sy: 1.6, sz: 0.48, segs: 6, rings: 4 }));
  }
}
