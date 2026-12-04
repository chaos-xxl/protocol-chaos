// 虚构的人用的地标：灯塔（照 ITEMS.md 写，只用积木）。红白相间的塔身往上收，顶上一圈栏杆、亮着的灯室和红帽。
export const meta = { name: 'lighthouse', footprint: [2.4, 2.4], height: 4.6 };
export default function build(b) {
  b.cyl(0, 0, 0, 1.0, 0.3, 'stone', { sides: 10 });
  const bands = 5, z0 = 0.3, bh = 0.62;
  for (let k = 0; k < bands; k++) {
    const r0 = 0.58 - k * 0.04, r1 = 0.58 - (k + 1) * 0.04;
    b.cyl(0, 0, z0 + k * bh, r0, bh, k % 2 ? 'toy_red' : 'white', { r2: r1, sides: 12 });
  }
  const zg = z0 + bands * bh;
  b.box(-0.17, -0.6, z0, 0.17, -0.5, z0 + 0.7, 'wood_dark');
  b.box(-0.12, -0.56, z0 + 1.5, 0.12, -0.45, z0 + 1.85, 'glass_warm');
  b.cyl(0, 0, zg, 0.62, 0.08, 'metal_dark', { sides: 12 });
  for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; b.box(Math.cos(a) * 0.56 - 0.02, Math.sin(a) * 0.56 - 0.02, zg + 0.08, Math.cos(a) * 0.56 + 0.02, Math.sin(a) * 0.56 + 0.02, zg + 0.36, 'metal_dark'); }
  b.cyl(0, 0, zg + 0.08, 0.34, 0.55, 'glass_warm', { sides: 8 });
  b.light(0, 0, zg + 0.35, '#FFE2A0', 1.3, 4.5);
  b.cyl(0, 0, zg + 0.63, 0.42, 0.42, 'toy_red', { r2: 0.06, sides: 8 });
  b.sphere(0, 0, zg + 1.08, 0.07, 'metal_dark', { segs: 6, rings: 4 });
}
