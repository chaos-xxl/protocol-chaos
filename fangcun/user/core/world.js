// world.json → 积木。摆放在这里、tones.js（0.1 切块）和 fuse.js（0.2 融合）里定，同一份数据每次得到同一堆三角形。
// 用户的模型写的物件（地标等）从外面传进来：loadItem(name) 返回 { default: build, meta }，没有就返回 null。
import { drawingWorld } from './stories.js';
import { buildFused } from './fuse.js';
import { buildPlace } from './place/index.js';
import { buildLand } from './land/index.js';
import { Builder } from './geom.js';
import { MATERIALS } from './materials.js';
import { rng } from './rng.js';
import { SIDE } from './rules.js';
import { background, boundsOf, makeContext, plinth, worldSeed } from './scene.js';
import { TONES } from './tones.js';
import { landmarkTemplate } from './landmarks.js';
import * as L from './library.js';

/** 一处里出现过的地标名字，用来事先把用户写的物件读进来。 */
export const landmarks = world => world.regions.flatMap(r => r.parts.flatMap(p => (p.items || []).filter(it => it.kind === 'landmark')));
export const landmarkNames = world => landmarks(world).map(it => it.name);

/**
 * world：world.json 的内容
 * logo：{ mask, hex }（公司标志的格子和颜色，本机取得；没有就只留白招牌）
 * items：Map(name → 物件模块)，事先用 loadItem 读好
 * layout：'place'（0.2：最大的那件大事定地形，61 号）、'town'（第 3 轮：每个人都是山城）、'fused'（0.2 第一稿）、'tiles'（0.1，切成几块地）
 */
export function buildWorld(world, { logo = null, items = new Map(), layout = 'place', editable = false } = {}) {
  world = drawingWorld(world, { report: true });
  // 各种地形都按名字查物件。局部补缺，用户写的文件总是优先，也不污染调用方的缓存。
  items = new Map(items);
  for (const mark of landmarks(world)) {
    if (items.has(mark.name)) continue;
    const mod = landmarkTemplate(mark);
    if (mod) items.set(mark.name, mod);
  }
  if (layout === 'place' || world.first) return buildLand(world, { logo, items, editable });
  if (layout === 'town') return buildPlace(world, { logo, items });
  if (layout === 'fused') return buildFused(world, { logo, items });
  const seed = worldSeed(world);
  const b = new Builder({ seed });
  const lines = [];
  const ctx = makeContext(b, seed, { logo, items }, lines);
  plinth(b, ctx);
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
  background(b);
  return { scene: b.finish(), occluders: occ, lines };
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
  return { scene: b.finish(), occluders: occ, bounds: box, firstTriangle: start / 9, triangles, footprint: [fw, fd] };
}

export { MATERIALS, L as library };
