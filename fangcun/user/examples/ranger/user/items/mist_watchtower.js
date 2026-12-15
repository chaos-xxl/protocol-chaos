// 雾铃望台。四根落地木柱间的斜撑、窗外一圈走廊和檐下的铜铃。
export const meta = { name: 'mist_watchtower', footprint: [3.4, 2.6], height: 4.6 };

export default function build(b) {
  b.colonnade(2.01, 1.75, 2.48, 'wood_dark', { columns: 2, rows: 2, trim: 'wood', sides: 6 });
  for (const side of [0, 90, 180, 270]) b.at(0, 0, 0, side, () => {
    const x = side % 180 ? 0.6 : 0.73, y = side % 180 ? 0.73 : 0.6;
    for (const s of [-1, 1]) b.extrude([[-x * s, 0.25], [(-x + 0.18) * s, 0.25], [x * s, 1.99], [(x - 0.18) * s, 1.99]],
      'y', -y - 0.074, -y + 0.074, 'wood_dark');
  });
  b.box(-1.49, -1.16, 2.36, 1.49, 1.16, 2.51, 'wood_dark');
  for (const s of [-1, 1]) b.at(0, 0.91 * s, 2.49, s < 0 ? 0 : 180, () =>
    b.balcony(2.93, 0.51, 0.49, 'wood', { levels: 1, posts: 5, rail: 'wood_light' }));
  b.box(-0.99, -0.54, 2.51, 0.99, 0.54, 3.76, 'chalet_wood');
  for (const a of [0, 90, 180, 270]) b.at(0, 0, 2.8, a, () => {
    const front = a % 180 === 0;
    b.at(0, front ? -0.57 : -1.02, 0, () => b.facade(front ? 2 : 1.16, 0.15, 0.91, 'wood_dark',
      { bays: front ? 3 : 2, glass: 'glass_warm', panes: 1, transom: false, back: false, trim: 'wood_dark' }));
  });
  b.at(0, 0, 3.72, () => b.hipRoof(3.24, 2.53, 0.88, 'teal', { trim: 'shop_green' }));
  b.cyl(1.3, -0.95, 3.47, 0.038, 0.27, 'wood_dark', { sides: 6 });
  b.cyl(1.3, -0.95, 3.29, 0.15, 0.21, 'gold', { r2: 0.065, sides: 8 });
}
