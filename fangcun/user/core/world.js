// world.json → 积木。摆放全部在这里和 tones.js 里定，同一份数据每次得到同一堆三角形。
// 用户的模型写的物件（地标等）从外面传进来：loadItem(name) 返回 { default: build, meta }，没有就返回 null。
import { Builder } from './geom.js';
import { MATERIALS } from './materials.js';
import { hashString, rng } from './rng.js';
import { BASE, SIDE } from './rules.js';
import { TONES } from './tones.js';
import * as L from './library.js';

/** 一处里出现过的地标名字，用来事先把用户写的物件读进来。 */
export function landmarkNames(world) {
  return world.regions.flatMap((r) => r.parts.flatMap((p) => (p.items || []).filter((it) => it.kind === 'landmark').map((it) => it.name)));
}

/**
 * world：world.json 的内容
 * logo：{ mask, hex }（公司标志的格子和颜色，本机取得；没有就只留白招牌）
 * items：Map(name → 物件模块)，事先用 loadItem 读好
 */
export function buildWorld(world, { logo = null, items = new Map() } = {}) {
  const seed = hashString(JSON.stringify(world.regions.map((r) => [r.key, r.parts.map((p) => p.key)])));
  const b = new Builder({ seed });
  const lines = [];
  if (logo) b.custom.logo = { id: 'logo', c: `#${logo.hex}`, pat: null, figure: true };
  const ctx = {
    logo: logo?.mask || null,
    rand: (tag) => rng(seed ^ hashString(tag)),
    report: (s) => lines.push(s),
    placeLandmark(name, slot, partKey) {
      const mod = items.get(name);
      const start = b.P.length;
      if (!mod) {
        b.object(() => b.at(slot.x, slot.y, slot.z, () => {
          b.box(-0.7, -0.35, 0, 0.7, 0.35, 1.1, 'stone');
          b.pyramid(-0.75, -0.4, 0.75, 0.4, 1.1, 0.5, 'stone_dark');
        }));
        lines.push(`地标 ${name}（${partKey}）：还没有画法，先放一块石碑`);
        return;
      }
      const [fw, fd] = mod.meta?.footprint || [slot.w, slot.d];
      const s = Math.min(slot.w / fw, slot.d / fd, mod.meta?.maxScale ?? 3);
      b.object(() => b.at(slot.x, slot.y, slot.z, { scale: s }, () => mod.default(b, { rand: ctx.rand(`item:${name}`) })));
      const box = boundsOf(b.P, start);
      const over = Math.max(box.min[0] - (slot.x - slot.w / 2) < -0.15 ? 1 : 0, (slot.x + slot.w / 2) - box.max[0] < -0.15 ? 1 : 0,
        box.min[1] - (slot.y - slot.d / 2) < -0.15 ? 1 : 0, (slot.y + slot.d / 2) - box.max[1] < -0.15 ? 1 : 0);
      lines.push(`地标 ${name}（${partKey}）：用户物件，放大 ${s.toFixed(2)} 倍，${(b.P.length - start) / 9} 个三角形${over ? '，超出了格子' : ''}`);
    },
  };
  // 底座：五层土，两个看得见的侧面嵌一些石子
  b.object(() => {
    const layers = [[0.35, 'soil_top', 0], [0.9, 'soil_b', 0.02], [0.7, 'soil_a', 0], [0.9, 'soil_c', 0.03], [0.75, 'rock', 0.01]];
    let z = 0;
    for (const [t, m, grow] of layers) {
      const h = SIDE / 2 + grow / 2;
      b.box(-h, -h, z - t, h, h, z, m);
      z -= t;
    }
  });
  const rp = ctx.rand('pebbles');
  b.object(() => {
    for (const side of ['front', 'right']) for (let k = 0; k < 26; k++) {
      const u = -SIDE / 2 + 0.8 + rp() * (SIDE - 1.6), zz = -BASE + 0.3 + rp() * (BASE - 0.8), r = 0.12 + rp() * 0.2;
      const m = k % 3 ? 'rock' : 'soil_top';
      if (side === 'front') b.sphere(u, -SIDE / 2 - 0.02, zz, r, m, { sx: 1.2, sy: 0.5, sz: 0.8, segs: 8, rings: 5 });
      else b.sphere(SIDE / 2 + 0.02, u, zz, r, m, { sx: 0.5, sy: 1.2, sz: 0.8, segs: 8, rings: 5 });
    }
  });
  // 区域：L 形。件数最多的占左半，第二占右前，第三占右后（53 号第五节）
  const regions = [...world.regions].sort((a, c) => c.count - a.count).slice(0, 3);
  const half = SIDE / 2;
  const rects = regions.length === 1 ? [{ x0: -half, x1: half, y0: -half, y1: half }]
    : regions.length === 2 ? [{ x0: -half, x1: 0, y0: -half, y1: half }, { x0: 0, x1: half, y0: -half, y1: half }]
      : [{ x0: -half, x1: 0, y0: -half, y1: half }, { x0: 0, x1: half, y0: -half, y1: 0 }, { x0: 0, x1: half, y0: 0, y1: half }];
  regions.forEach((r, i) => {
    const tone = TONES[r.tone];
    if (!tone) { lines.push(`区域 ${r.key}：没有 ${r.tone} 这种调性`); return; }
    lines.push(`区域 ${r.key}：${r.count} 件，调性 ${r.tone}，占 x ${rects[i].x0}…${rects[i].x1}、y ${rects[i].y0}…${rects[i].y1}`);
    tone(b, ctx, rects[i], r);
  });
  const occ = { min: [...b.min], max: [...b.max] };
  // 背景板：接住方块的投影
  b.object(() => b.box(-200, -200, -BASE - 0.1, 200, 200, -BASE, 'bg'));
  return { scene: b.finish(), occluders: occ, lines };
}

function boundsOf(P, start) {
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = start; i < P.length; i += 3) for (let k = 0; k < 3; k++) { if (P[i + k] < min[k]) min[k] = P[i + k]; if (P[i + k] > max[k]) max[k] = P[i + k]; }
  return { min, max };
}

/** 单独画一件物件（给模型自己检查用）：一块小地台，物件放在正中。 */
export function buildItemPreview(mod, { footprint = null, ground = 'paving', scale = 1 } = {}) {
  const b = new Builder({ seed: 1 });
  const [fw, fd] = footprint || mod.meta?.footprint || [3, 3];
  const pad = 0.6;
  b.object(() => b.box((-fw / 2 - pad) * scale, (-fd / 2 - pad) * scale, -0.3, (fw / 2 + pad) * scale, (fd / 2 + pad) * scale, 0, ground));
  const start = b.P.length;
  b.object(() => b.at(0, 0, 0, { scale }, () => mod.default(b, { rand: rng(12345) })));
  const box = boundsOf(b.P, start), triangles = (b.P.length - start) / 9;
  for (const v of [box.min, box.max]) for (let i = 0; i < 3; i++) v[i] /= scale;
  const occ = { min: [...b.min], max: [...b.max] };
  b.object(() => b.box(-30, -30, -0.4, 30, 30, -0.3, 'bg'));
  return { scene: b.finish(), occluders: occ, bounds: box, triangles, footprint: [fw, fd] };
}

export { MATERIALS, L as library };
