// 只用仓库里的示例参数，预览不会打开用户的世界。用法见 ITEMS.md。
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CATEGORIES, landmarkTemplate } from '../core/landmarks.js';
import { buildItemPreview } from '../core/world.js';
import { encodePng } from '../a/png.js';
import { renderA } from '../a/render.js';

const parts = {
  gableRoof: [4.8, 3, 1.5, 'roof_red', { end: 'cream' }],
  hipRoof: [5, 3.2, 1.6, 'roof_grey', { trim: 'stone_trim' }],
  sweptRoof: [4, 4, 2.15, 'roof_grey', { levels: 2, trim: 'column_red', end: 'wood_dark' }],
  arch: [3.5, 0.85, 3.6, 'stone', { levels: 2, trim: 'stp_col' }],
  colonnade: [5.2, 1.6, 2.7, 'stp_col', { columns: 5, rows: 2, trim: 'stone_dark' }],
  tower: [2.6, 2.4, 5, 'brick', { levels: 3, trim: 'stone_trim' }],
  dome: [3.5, 3.5, 2.4, 'teal', { levels: 5, trim: 'gold' }],
  facade: [4.8, 0.5, 3, 'brick', { levels: 2, bays: 3, glass: (i, k) => i === k ? 'glass_warm' : 'glass' }],
  balcony: [3.8, 1.45, 1.2, 'stone_trim', { levels: 2, posts: 8, rail: 'wood_dark' }],
  stairs: [3.8, 2.2, 1.5, 'stone_dark', { levels: 6, trim: 'stp_col' }],
};

const [out = '/tmp/astra', ...args] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const fallback = args.includes('--fallback');
for (const name of fallback ? CATEGORIES : Object.keys(parts)) {
  const mod = fallback ? landmarkTemplate({ category: name }) : null;
  const [w, d, h] = mod ? [...mod.meta.footprint, mod.meta.height] : parts[name];
  const draw = mod ? mod.default : b => b[name](...parts[name]);
  for (const angle of args.includes('--all') ? [0, 90, 180, 270] : [0]) {
    const footprint = angle % 180 === 0 ? [w, d] : [d, w];
    const pv = buildItemPreview({ default: b => b.at(0, 0, 0, angle, () => draw(b)) }, { footprint });
    const { min, max } = pv.bounds;
    const limit = [footprint[0] / 2, footprint[1] / 2, h];
    if (limit.some((v, i) => min[i] < (i === 2 ? 0 : -v) - 1e-6 || max[i] > v + 1e-6)
        || !pv.triangles || !pv.scene.pos.every(Number.isFinite) || !pv.scene.nrm.every(Number.isFinite)) {
      throw new Error(name + ' 尺寸或顶点有误');
    }
    const W = 420, H = 340, S = Math.min(358 / ((w + d + 2.4) * 0.708), 278 / (h * 0.87 + (w + d + 2.4) * 0.354));
    const image = renderA(pv.scene, pv.occluders, { W, H, S });
    const file = join(out, (fallback ? 'fallback-' : 'parts-') + name + '-' + angle + '-after.png');
    writeFileSync(file, encodePng(image.pixels, W, H, 2));
    console.log(name, angle + '°', pv.triangles, '个三角形', file);
  }
}
