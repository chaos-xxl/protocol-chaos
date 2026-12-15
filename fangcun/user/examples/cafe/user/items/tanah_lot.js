// 海神庙。礁石下留一道穿洞，两座茅顶塔从林冠间冒出来。
export const meta = { name: 'tanah_lot', footprint: [3.4, 2.6], height: 4.0 };

export default function build(b, { rand }) {
  b.at(0, 0, 0, () => b.arch(2.42, 1.42, 0.74, 'mrock_cut', { opening: 0.36, trim: 'rock' }));
  for (const [r, z, h, mat] of [[1.64, 0.67, 0.3, 'cliff'], [1.52, 0.97, 0.23, 'rock'], [1.43, 1.2, 0.11, 'moss']]) {
    const rim = Array.from({ length: 14 }, (_, i) => {
      const a = i * Math.PI / 7, k = r * (1 - rand() * 0.1);
      return [k * Math.cos(a), k * 0.73 * Math.sin(a)];
    });
    b.extrude(rim, 'z', z, z + h, mat);
  }
  for (const [x, y, r] of [[-1.1, -0.62, 0.45], [0.92, -0.84, 0.36], [1.29, 0.42, 0.31], [0.5, 0.79, 0.26]]) {
    b.sphere(x, y, r * 0.8, r, 'rock_garden', { sz: 0.8, segs: 7, rings: 4 });
  }

  const shrine = (levels, size) => {
    b.tower(0.95, 0.9, 0.65, 'brick', { levels: 1, bays: 1, glass: 'wood_dark' });
    // 每重黑檐下面露一截浅木色的梁。
    for (let i = 0; i < levels; i++) {
      const w = size - i * 0.176;
      b.at(0, 0, 0.65 + i * 0.36, () => {
        b.hipRoof(w, w, i === levels - 1 ? 0.39 : 0.25, 'black', { trim: 'roof_grey' });
        if (i < levels - 1) b.box(-w * 0.28, -w * 0.28, 0.17, w * 0.28, w * 0.28, 0.36, 'wood_light');
      });
    }
    b.cyl(0, 0, 0.62 + levels * 0.36, 0.09, 0.27, 'gold', { sides: 6, r2: 0.015 });
  };
  b.at(-0.36, 0.07, 1.31, () => shrine(5, 1.48));
  b.at(0.78, 0.32, 1.31, { scale: 0.83 }, () => shrine(3, 1.13));
  b.at(-0.36, -0.69, 1.31, () => b.stairs(0.58, 0.5, 0.28, 'stp_steps', { levels: 3 }));
  for (const [x, y, r, h] of [[-1.15, 0.18, 0.38, 0.7], [0.03, 0.78, 0.36, 0.5], [-0.92, -0.55, 0.26, 0.2],
    [0.25, -0.73, 0.25, 0.18], [0.84, -0.46, 0.32, 0.26], [1.29, 0, 0.2, 0.12]]) {
    b.cyl(x, y, 1.26, 0.06, h, 'trunk', { sides: 5 });
    b.sphere(x, y, 1.31 + h, r, 'leaf_dark', { segs: 8, rings: 5 });
    b.sphere(x + 0.12, y - 0.05, 1.4 + h, r * 0.78, 'leaf', { segs: 7, rings: 4 });
  }
}
