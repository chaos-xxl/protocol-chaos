// 两种摆放（0.1 切块、0.2 融合）共用的部分：上下文（随机数、报告、放地标）、底座、背景板。
import { hashString, noise2, rng } from './rng.js';
import { BASE, SIDE } from './rules.js';

export function boundsOf(P, start) {
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = start; i < P.length; i += 3) for (let k = 0; k < 3; k++) { if (P[i + k] < min[k]) min[k] = P[i + k]; if (P[i + k] > max[k]) max[k] = P[i + k]; }
  return { min, max };
}

export function worldSeed(world) {
  // 离线的那一份（fangcun.mjs）把标题去掉了，种子事先算好放在 seed 里，长得和有标题时一模一样
  if (Number.isInteger(world.seed)) return world.seed >>> 0;
  // 有标题的（从事情库算出来的）把标题也算进去，免得 id 一样的两个人长得一样
  return hashString(JSON.stringify(world.regions.map((r) => (r.title ? [r.key, r.title, r.parts.map((p) => `${p.key}|${p.title || ''}`)] : [r.key, r.parts.map((p) => p.key)]))));
}

/** ctx 给调性和摆放用：带标签的随机数、一行行的报告、公司标志、放地标。 */
export function makeContext(b, seed, { logo = null, items = new Map() }, lines) {
  if (logo) b.custom.logo = { id: 'logo', c: `#${logo.hex}`, pat: null, figure: true };
  const ctx = {
    logo: logo?.mask || null,
    rand: (tag) => rng(seed ^ hashString(tag)),
    report: (s) => lines.push(s),
    itemMeta: (name) => items.get(name)?.meta || null,
    placeLandmark(name, slot, partKey, item) {
      const mod = items.get(name);
      const start = b.P.length;
      if (!mod) {
        b.object(() => b.at(slot.x, slot.y, slot.z, () => {
          b.box(-0.7, -0.35, 0, 0.7, 0.35, 1.1, 'stone');
          b.pyramid(-0.75, -0.4, 0.75, 0.4, 1.1, 0.5, 'stone_dark');
        }));
        b.tag(start / 9, item, 'landmark');
        lines.push(`地标 ${name}（${partKey}）：还没有画法，先放一块石碑`);
        return;
      }
      const [fw, fd] = mod.meta?.footprint || [slot.w, slot.d];
      const s = Math.min(slot.w / fw, slot.d / fd, mod.meta?.maxScale ?? 3);
      b.object(() => b.at(slot.x, slot.y, slot.z, { scale: s, rot: slot.rot || 0 }, () => mod.default(b, { rand: ctx.rand(`item:${item?.key || partKey}`) })));
      b.tag(start / 9, item, 'landmark');
      const box = boundsOf(b.P, start);
      const over = box.min[0] < slot.x - slot.w / 2 - 0.15 || box.max[0] > slot.x + slot.w / 2 + 0.15 || box.min[1] < slot.y - slot.d / 2 - 0.15 || box.max[1] > slot.y + slot.d / 2 + 0.15;
      const source = mod.category ? mod.category + ' 模板' : '用户物件';
      lines.push(`地标 ${name}（${partKey}）：${source}，放大 ${s.toFixed(2)} 倍，${(b.P.length - start) / 9} 个三角形${over ? '，超出了格子' : ''}`);
    },
  };
  return ctx;
}

/** 底座最上面两层土的总厚度：有海的时候这两层不画，由地面的剖面接上，海水就能一直剖到这个深度。 */
export const TOP_LAYERS = 1.25;
/** 剖面的岩层：底座顶面往上一米二以内照原来的（土），再往上是一层层的岩石，层厚七十厘米上下、略有起伏。 */
export const strata = (cut, top) => (x, y, z) => {
  const h = z - top;
  if (h < 1.2) return cut(x, y, z);
  const k = Math.floor(h / 0.7 + (noise2(x * 0.18, y * 0.18, 5) - 0.5) * 0.9);
  const m = cut(x, y, z);
  if (m !== 'mrock_cut' && m !== 'soil_top' && m !== 'soil_b') return m;
  return k % 3 === 1 ? 'rock' : 'mrock_cut';
};
/**
 * 底座：五层土，两个看得见的侧面嵌一些石子。
 * skipTop：不画最上面两层（有海时由地面的剖面接上）；skipPebble(side, u, z)：这颗石子不画（海的剖面里）。
 */
export function plinth(b, ctx, { skipTop = false, skipPebble = null } = {}) {
  b.object(() => {
    const layers = [[0.35, 'soil_top', 0], [0.9, 'soil_b', 0.02], [0.7, 'soil_a', 0], [0.9, 'soil_c', 0.03], [0.75, 'rock', 0.01]];
    let z = 0;
    layers.forEach(([t, m, grow], i) => {
      const h = SIDE / 2 + grow / 2;
      if (!(skipTop && i < 2)) b.box(-h, -h, z - t, h, h, z, m);
      z -= t;
    });
  });
  const rp = ctx.rand('pebbles');
  b.object(() => {
    for (const side of ['front', 'right']) for (let k = 0; k < 26; k++) {
      const u = -SIDE / 2 + 0.8 + rp() * (SIDE - 1.6), zz = -BASE + 0.3 + rp() * (BASE - 0.8), r = 0.12 + rp() * 0.2;
      const m = k % 3 ? 'rock' : 'soil_top';
      if (skipPebble?.(side, u, zz + r)) continue;
      if (side === 'front') b.sphere(u, -SIDE / 2 - 0.02, zz, r, m, { sx: 1.2, sy: 0.5, sz: 0.8, segs: 8, rings: 5 });
      else b.sphere(SIDE / 2 + 0.02, u, zz, r, m, { sx: 0.5, sy: 1.2, sz: 0.8, segs: 8, rings: 5 });
    }
  });
}

/** 背景板：接住方块的投影。 */
export function background(b) { b.object(() => b.box(-200, -200, -BASE - 0.1, 200, 200, -BASE, 'bg')); }
