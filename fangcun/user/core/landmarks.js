// 缺物件文件时才用。每个模板和用户物件一样给出占地和高度，交给原来的格子选址、缩放。
import { MATERIALS } from './materials.js';

const templates = {
  tower: {
    footprint: [2.6, 2.6], height: 4.7, color: 'brick',
    draw(b, main) {
      b.tower(2.5, 2.5, 3.15, main, { levels: 3, taper: 0.36, trim: 'stone_trim' });
      b.at(0, 0, 3.15, () => b.colonnade(1.47, 1.47, 0.76, main, { rows: 2, columns: 2, trim: 'cream' }));
      b.cyl(0, 0, 3.15, 0.33, 0.62, 'glass_warm', { sides: 8 });
      b.at(0, 0, 3.91, () => b.hipRoof(1.93, 1.93, 0.61, 'roof_grey'));
      b.sphere(0, 0, 4.56, 0.14, 'gold', { segs: 8, rings: 4 });
    },
  },
  gate: {
    footprint: [4, 2], height: 3.25, color: 'column_red',
    draw(b, main) {
      b.arch(3.54, 1, 2.38, main, { opening: 0.48, trim: 'stone_trim' });
      for (const s of [-1, 1]) {
        b.at(s * 1.51, 0, 0, () => b.tower(0.64, 1.4, 2.37, main, { levels: 1, glass: null }));
        b.box(s * 1.51 - 0.39, -0.83, 0, s * 1.51 + 0.39, 0.83, 0.25, 'stone_dark');
      }
      b.at(0, 0, 2.38, () => b.sweptRoof(4, 2, 0.87, 'roof_grey', { trim: 'gold' }));
    },
  },
  temple: {
    footprint: [4.4, 3.6], height: 3.4, color: 'column_red',
    draw(b, main) {
      b.box(-2.15, -1.13, 0, 2.15, 1.69, 0.41, 'stone');
      b.at(0, -1.46, 0, () => b.stairs(1.8, 0.66, 0.41, 'stone_trim', { levels: 3 }));
      b.at(0, 0.28, 0.41, () => {
        b.colonnade(3.87, 2.56, 1.68, main, { columns: 4, rows: 2, trim: 'gold' });
        b.box(-1.32, -0.62, 0, 1.32, 0.77, 1.65, main);
        b.at(0, -0.69, 0, () => b.facade(1.85, 0.15, 1.32, main, { bays: 3, back: false, trim: 'wood_dark', glass: 'glass_warm' }));
        b.at(0, 0.83, 0.51, 180, () => b.facade(2.18, 0.12, 0.71, main, { bays: 3, back: false, trim: 'wood_dark' }));
      });
      b.at(0, 0.22, 2.09, () => b.sweptRoof(4.4, 3.16, 1.31, 'roof_grey', { levels: 2, trim: main, end: 'wood_dark' }));
    },
  },
  bridge: {
    footprint: [5, 2.2], height: 1.9, color: 'stone',
    draw(b, main) {
      for (const x of [-1.6, 0, 1.6]) {
        b.at(x, 0, 0, () => b.arch(1.6, 1.45, 1.28, main, { opening: 0.77, trim: 'stone_trim' }));
      }
      b.box(-2.5, -0.91, 1.28, 2.5, 0.91, 1.42, main);
      for (const y of [-0.84, 0.84]) {
        b.box(-2.5, y - 0.07, 1.69, 2.5, y + 0.07, 1.78, 'wood_dark');
        for (let i = -4; i <= 4; i++) {
          b.box(i * 0.59 - 0.066, y - 0.08, 1.42, i * 0.59 + 0.066, y + 0.08, 1.87, main);
          b.cyl(i * 0.59, y, 1.87, 0.094, 0.03, 'gold', { sides: 6 });
        }
      }
    },
  },
  statue: {
    footprint: [3.2, 2.4], height: 3.06, color: 'teal',
    draw(b, main) {
      b.tower(1.88, 1.88, 1.04, 'stone', { levels: 2, glass: null });
      // 正要起飞的水鸟，两侧各有三片逐渐张开的飞羽。
      for (const s of [-1, 1]) {
        b.cyl(s * 0.14, 0, 1.04, 0.058, 0.49, 'metal_dark', { sides: 6 });
        for (let i = 0; i < 3; i++) {
          const y = 0.2 * i - 0.23, tip = 1.57 - i * 0.16;
          b.extrude([[s * 0.12, 1.57], [s * 0.85, 1.93], [s * tip, 3.06 - i * 0.24], [s * 0.67, 2.31], [s * 0.16, 1.97]], 'y', y, y + 0.15, main);
        }
      }
      b.sphere(0, 0, 1.7, 0.39, main, { sy: 1.62, segs: 10, rings: 6 });
      b.sphere(0, -0.43, 2.02, 0.21, main, { sz: 1.94, segs: 8, rings: 6 });
      b.sphere(0, -0.56, 2.4, 0.23, main, { segs: 8, rings: 5 });
      b.extrude([[-0.7, 2.34], [-1.11, 2.4], [-0.7, 2.47]], 'x', -0.076, 0.076, 'gold');
    },
  },
  hill: {
    footprint: [4.4, 3.8], height: 2.68, color: 'leaf',
    draw(b, main) {
      for (const [x, y, r, h] of [[0.1, 0.23, 1.47, 2.14], [-1.18, -0.32, 0.97, 1.35], [1.14, -0.48, 1, 1.08]]) {
        b.cyl(x, y, 0, r, h * 0.56, 'rock_garden', { r2: r * 0.73, sides: 9 });
        b.at(x, y, h * 0.39, () => b.dome(r * 1.72, r * 1.64, h * 0.61, main, { levels: 4, sides: 12, trim: 'moss' }));
      }
      b.at(0.1, 0.23, 2.05, () => b.colonnade(0.71, 0.67, 0.4, 'wood_dark', { columns: 2, rows: 2 }));
      b.at(0.1, 0.23, 2.45, () => b.sweptRoof(1, 1, 0.23, 'roof_red'));
    },
  },
  building: {
    footprint: [4.2, 3.2], height: 3.42, color: 'brick',
    draw(b, main) {
      b.box(-1.82, -1.21, 0, 1.82, 1.21, 2.52, main);
      for (let side = 0; side < 4; side++) b.at(0, 0, 0, side * 90, () => {
        const d = side % 2 ? 1.82 : 1.21, w = side % 2 ? 2.14 : 3.36;
        for (const z of [0.31, 1.49]) b.at(0, -d - 0.067, z, () => b.facade(w * 0.94, 0.14, 0.82, main,
          { bays: side % 2 ? 2 : 3, back: false, trim: 'stone_trim' }));
      });
      b.at(0, -1.41, 0, () => b.facade(1.12, 0.16, 1.32, main, { bays: 1, back: false, trim: 'wood_dark', glass: 'glass_warm' }));
      b.at(0, 0, 2.52, () => b.hipRoof(4.2, 3.2, 0.9, 'roof_grey'));
    },
  },
  ruin: {
    footprint: [4.4, 3.1], height: 3.02, color: 'stone',
    draw(b, main) {
      b.box(-2.16, -1.45, 0, 2.16, 1.45, 0.18, 'stone_dark');
      b.at(-0.56, 0.68, 0.18, () => b.arch(2.82, 0.78, 2.84, main, { levels: 2, trim: 'stone_trim' }));
      b.at(-0.89, -0.89, 0.18, () => b.colonnade(2.22, 0.61, 1.95, main, { columns: 3 }));
      for (const [x, y, h] of [[1.55, 0.72, 2.14], [1.55, -0.82, 0.88], [0.59, -0.82, 0.47]]) {
        b.cyl(x, y, 0.18, 0.33, 0.12, 'stone_trim', { sides: 8 });
        b.cyl(x, y, 0.3, 0.25, h, main, { r2: 0.21, sides: 8 });
      }
      b.at(0.53, 0.04, 0.18, -24, () => b.cylX(-0.24, 0.83, 0, 0.2, 0.21, main, { sides: 8 }));
    },
  },
};

export const CATEGORIES = Object.keys(templates);
export const validColor = c => typeof c === 'string' && (/^#[0-9a-f]{6}$/i.test(c) || (Object.hasOwn(MATERIALS, c) && !MATERIALS[c].bg));
export const fallbackName = category => CATEGORIES.includes(category) ? category + ' 模板' : '石碑';

export function landmarkTemplate({ category, color }) {
  if (!CATEGORIES.includes(category)) return null;
  const spec = templates[category];
  return {
    category,
    meta: { footprint: spec.footprint, height: spec.height },
    default(b) {
      const c = validColor(color) ? color : spec.color;
      // 只借色值，不让楼身继承树叶的风摆、玻璃的透明或灯的自发光。
      const hex = c.startsWith('#') ? c : MATERIALS[c].c;
      const id = 'landmark_' + hex.slice(1).toLowerCase();
      b.custom[id] = { id, c: hex };
      spec.draw(b, id);
    },
  };
}
