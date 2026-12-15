// 大阪城。斜石垣托着五重碧瓦，错向的白山花和金鯱打破层层方盒。
export const meta = { name: 'osaka_castle', footprint: [3.4, 2.6], height: 4.5 };

export default function build(b) {
  b.cyl(0, 0, 0, 1.79, 0.83, 'stone_wall', { r2: 1.46, sides: 4, start: 45 });
  b.at(0, -1, 0, () => b.stairs(0.69, 0.58, 0.32, 'stp_steps', { levels: 3 }));
  b.box(-0.26, -1.24, 0.31, 0.26, -0.97, 0.78, 'wood_dark');
  for (let i = 0; i < 5; i++) {
    const z = 0.83 + 0.59 * i, w = 2.1 - i * 0.29, top = i === 4;
    b.at(0, 0, z, () => b.tower(w, w * 0.83, 0.55, top ? 'black' : 'white',
      { levels: 1, bays: top ? 2 : 3, glass: top ? 'gold' : 'frame_dark', trim: top ? 'gold' : 'cream' }));
    b.at(0, 0, z + 0.5, () => {
      if (top) b.hipRoof(1.55, 0.94, 0.57, 'teal', { trim: 'shop_green' });
      else b.sweptRoof(w + 0.43, w * 0.83 + 0.41, 0.38, 'teal', { lift: 0.22, trim: 'shop_green' });
      if (i < 3) for (const side of [0, 180]) b.at(0, 0, 0, (i + 1) * 90 + side, () => {
        b.at(0, -w * (i % 2 ? 0.45 : 0.52), 0.07, () =>
          b.gableRoof(w * 0.54, 0.62, 0.35, 'teal', { ridge: 'y', trim: 'shop_green', end: 'white' }));
      });
    });
  }
  for (const s of [-1, 1]) {
    b.extrude([[0.16 * s, 4.22], [0.34 * s, 4.16], [0.44 * s, 4.5]], 'y', -0.07, 0.07, 'gold');
    b.cyl(s * 1.39, s * 0.87, 0, 0.056, 0.68, 'trunk', { sides: 6 });
    for (const [x, y, z] of [[-0.09, 0, 0.74], [0.08, -0.18, 0.64], [0, 0.12, 0.91]]) {
      b.sphere(1.39 * s + x, s * 0.87 + y, z, 0.22, z > 0.8 ? 'blossom_light' : 'blossom', { segs: 8, rings: 5 });
    }
  }
}
