// 林谷。山脊托着瞭望台，水从鞍部穿林而下，绕过营地和木桥，流进前沿的潭。
//   森林各处 → 件数决定脊高和林子的疏密，帐篷旁点一圈营火，相机、野餐垫和蘑菇留在林间。
//   室内房间 → 西岸坡上一间带前廊的木屋    街角 → 东边山腰的小镇
//   雪山 → 山脊升高、积雪，滑雪时飘雪      海边 → 下游的潭换成海湾
//   草地 → 西南林缘开出花圃和菜畦          运动场 → 沿西南缓坡一圈林间跑道
import * as L from '../library.js';
import { noise2 } from '../rng.js';
import { floorsFor } from '../rules.js';
import { FIT, OUTDOOR } from '../place/kinds.js';
import { ROOM_KINDS } from '../place/home.js';
import { campfire, flowers, hydrangea, railing } from '../place/parts.js';
import { byCount, regionHas, resample, ribbon, smooth } from '../place/util.js';
import { valleyGarden } from './welcome.js';
import { assignMarks, cottage, itemsOf, marksOf, placeOutdoor, settlement } from './dress.js';
import { BAY_MATS, bay, bayBed, bayGround, begin, carve, claims, distTo, drawCreek, edgeFall, edgeTrees, end, flatten,
  groundMaterials, H, label, pond, pondBed, rim, routeCreek, scatter, seaBody, SEA, streamStone, T, terrain, TOP_LAYERS, tree } from './kit.js';

export function buildForest(world, plan, opts) {
  const { main, extras } = plan, { room, meadow, street, beach, track, snow_mountain: snow } = extras;
  const size = r => floorsFor(byCount(r?.parts || [])[0]?.count || r?.count || 1);
  const shore = beach && bay(0, size(beach));
  const { b, ctx, seed, lines } = begin(world, opts, shore ? { sea: true, seaAt: shore.seaAt } : {});
  lines.push(...plan.lines);
  const rand = ctx.rand('forest'), coast = beach && bay(seed, size(beach));
  const peak = 3.8 + 0.48 * size(main) + (snow ? 1.4 + 0.44 * size(snow) : 0);
  const pool = { x: 3.25, y: -8.28, rx: 3.25, ry: 2.21, level: -0.08 };
  const shoreDist = (x, y) => coast ? coast.signed(x, y) :
    (Math.hypot((x - pool.x) / pool.rx, (y - pool.y) / pool.ry) - 1) * pool.ry;
  const pads = [], cl = claims();
  function pad(x, y, w, d, h, edge = 1.16) {
    const p = { x, y, w, d, h, edge };
    pads.push(p);
    cl.add(x, y, w, d);
    return p;
  }
  // 两岸各一小块平地，坡脚之间是溪谷。小屋朝前的视线留到桥头。
  const home = room && pad(-7.1, 0.67, 7.75, 6.38, 1.23);
  if (home) cl.add(-5.4, -3.4, 7.94, 2.2);
  const town = street && pad(6.74, 6.26, 9.98, 6.06, 2.56);
  const camp = pad(5.82, coast ? 0.81 : -0.31, 6.3, 4.58, 0.86);
  const field = (meadow || track) && pad(coast ? -8.02 : -6.57, -7.76, coast ? 6.22 : track ? 9.43 : 8.32, track ? 6.16 : 5.65, 0.35);
  const bridge = pad(0.52, -1.15, 4.51, 1.56, 0.79, 0.96);
  const slots = [
    { x: -5.22, y: 8.94, h: peak * 0.83, key: 'ridge' },
    { x: 6.31, y: town ? 10.56 : 8.39, h: town ? 3.42 : peak * 0.59, key: 'east' },
    { x: -9.52, y: 6.58, h: 2.94, key: 'west' },
  ].map(s => ({ ...s, w: 3.4, d: 2.6 }));
  const marks = assignMarks(ctx, [main, ...Object.values(extras)].flatMap(marksOf), slots, lines);
  for (const { slot: s } of marks) pad(s.x, s.y, s.w + 0.33, s.d + 0.32, s.h);

  const mill = opts.first && slots[0];
  if (mill) {
    pad(mill.x, mill.y, 3.62, 3.22, mill.h);
    marks.push({ slot: mill });
  }
  // 山梁的走向随种子稍微弯折。在背后也留一片缓坡，转过去能望见树林里的小径。
  const ridge = x => 9.46 + 1.08 * Math.sin(x * 0.48 + seed % 7);
  const hill = (x, y) => Math.exp(-x * x - y * y);
  const slope = (x, y) => {
    const spine = peak * hill((x + 4.62) / 8.4, (y - ridge(x)) / 4.78)
      + peak * 0.54 * hill((x - 8) / 6.25, (y - 9) / 4.72);
    const slopeNoise = noise2(x * 0.27, y * 0.28, seed + 45) - 0.5;
    const bump = (spine + 0.8 * slopeNoise) * smooth(0, 7, y);
    const banks = 0.11 + smooth(-10, 7, y) * 1.03 + 0.18 * slopeNoise + 0.68 * hill((x + 10) / 5, (y + 2) / 4);
    return flatten(banks + bump, x, y, pads);
  };
  const bend = rand() * 1.1 - 0.48;
  const course = [[-0.8, 10.2], [0.2, 9.4], [1.03, 8.33], [0.36, 6.93], [-1.37, 5.5],
    [-1.32 + bend, 4.2], [-0.98, 3.05], [0.38, 1.68], [0.58, 0.62], [0.52, -1.5], [-0.08, -2.91],
    [0.32, -3.86], [2.1, -5.2], [3.3, -6.87]];
  const creek = routeCreek(course, slope, { level: coast ? SEA : pool.level, wet: (x, y) => shoreDist(x, y) < 0.15 });
  const outlet = coast ? null : routeCreek([[pool.x, -9.98], [pool.x, -H]], slope, { level: pool.level, wet: () => true });
  const trails = [
    [[-9.75, -9.78], [-7.84, -5.22], [-5.08, -3.21], [-2.46, -2.37], [-1.52, -1.15], [2.56, -1.15], [4.13, camp.y]],
    [[-2.46, -2.37], [-2.27, 1.56], [-3.35, 4.28], [-5.88, 5.39], [-5.2, 7.91]],
    [[4.14, camp.y], [3.46, 2.54], [4.4, 4.68], [6.18, 6.81]],
  ];
  const pathDist = (x, y) => Math.min(...trails.map(t => distTo(x, y, t)));
  const streamDist = (x, y) => Math.min(distTo(x, y, course), outlet ? distTo(x, y, outlet) : Infinity);
  const height = (x, y) => {
    let h = carve(slope(x, y), x, y, creek, { inner: 0.54, outer: 1.3, depth: .21 });
    if (coast) return Math.max(-1.21, bayBed(h, x, y, coast, seed));
    h = pondBed(h, x, y, pool);
    return Math.max(-0.58, carve(h, x, y, outlet, { inner: 0.43, outer: 1.03 }));
  };
  groundMaterials(b, { peak: snow ? peak : 0 });
  const ground = (x, y, z, nx, ny, nz) => {
    const bank = coast && bayGround(x, y, coast, seed);
    if (bank) return bank;
    if (streamDist(x, y) < 0.68 || shoreDist(x, y) < 0.06) return 'mrock';
    if (snow && z > T + peak * 0.48) return 'mountain_scene';
    if (nz < 0.67) return 'mrock';
    if (pathDist(x, y) < 0.4) return 'path';
    const patches = noise2(x * 0.32, y * 0.33, seed + 67);
    if (meadow && Math.hypot((x - field.x) / 4.53, (y - field.y) / 3.4) < 1)
      return patches > 0.56 ? 'carpet_yellow' : patches < 0.38 ? 'carpet_pink' : 'meadow';
    if (!cl.free(x, y) || shoreDist(x, y) < 1.24) return patches > 0.5 ? 'meadow' : 'grass';
    return patches < 0.3 ? 'leaf_litter' : patches > 0.58 ? 'grass' : 'forest_floor';
  };
  const cut = (x, y, z) => z > T + 1.2 ? 'mrock_cut' : coast && coast.signed(x, y) < 0.2 ? 'sea_floor_mid' : 'soil_top';
  const zAt = terrain(b, { height, ground, cut, base: coast ? -TOP_LAYERS : 0,
    mats: ['mrock', 'path', 'grass', 'meadow', 'forest_floor', 'leaf_litter', 'soil_top', 'carpet_yellow', 'carpet_pink',
      ...(coast ? BAY_MATS : []), ...(snow ? ['mountain_scene'] : [])] });

  // 溪从木桥下穿过去，进潭和出潭两处都给水留缺口。
  drawCreek(b, creek, 1.26, { banks: ctx.rand('forest:brook') });
  if (coast) seaBody(b, ctx, { coast, zAt, seed });
  else {
    pond(b, ctx, pool, zAt, { koi: 4, skip: (x, y) => streamDist(x, y) < 0.65, outlet: [pool.x, pool.y - pool.ry] });
    drawCreek(b, outlet, 1.02);
    edgeFall(b, 'front', pool.x, T + pool.level + 0.02, { w: 1.06 });
  }
  b.object(() => b.at(bridge.x, bridge.y, T + bridge.h, () => {
    for (const s of [-1, 1]) {
      b.box(-1.91, s * 0.46 - 0.08, -0.08, 1.91, s * 0.46 + 0.08, 0.1, 'wood_dark');
      railing(b, -1.78, s * 0.55, 1.78, s * 0.55, 0.18, { h: 0.59, every: 0.93 });
    }
    for (let i = -6; i <= 6; i++) b.box(i * 0.3 - 0.14, -0.68, 0.09, i * 0.3 + 0.14, 0.68, 0.2, 'wood');
  }));
  b.actor('walk', { at: [bridge.x - 1.67, bridge.y, T + bridge.h + .2], to: [bridge.x + 1.67, bridge.y, T + bridge.h + .2] });
  // 山道上的踏石和水边的小石块。
  const rocks = ctx.rand('forest:rocks');
  for (const [x, y] of resample(trails[1].map(p => [...p, 0]), 0.54)) {
    if (streamDist(x, y) > 0.94) b.object(() => b.sphere(x, y, zAt(x, y), 0.31, 'stone_rim',
      { sx: 1.2, sy: 0.78, sz: 0.38, segs: 6, rings: 4 }));
  }
  for (let i = 0; i < creek.length; i += 3) {
    const [x, y, h] = creek[i], s = rocks() < 0.5 ? -1 : 1;
    if (Math.abs(y - bridge.y) < 0.9 || shoreDist(x, y) < 0.2) continue;
    const radius = 0.16 + rocks() * 0.19;
    streamStone(b, creek, i, x + s * .74, y, radius);
    b.object(() => b.sphere(x + s * 0.74, y, T + h + 0.07, radius,
      i % 4 ? 'rock_garden' : 'stone_rim', { sz: 0.94, segs: 7, rings: 4 }));
  }

  // 山脊地标、西岸小屋、东坡的楼。
  for (const { slot, m } of marks) if (m) ctx.placeLandmark(m.name, { ...slot, z: T + slot.h }, m.part, m.item);
  const loose = [];
  if (home) {
    const hut = cottage(b, ctx, room, { x: home.x, y: 1.25, w: 6.97, d: 4.46, z: T + home.h }, { wall: 'chalet_wood' });
    b.object(() => b.at(-5.83, -2.69, T + home.h - 0.58, () => b.stairs(1.86, 0.92, 0.7, 'wood_dark', { levels: 4, trim: 'wood' })));
    lines.push(`林谷 · ${label(room)}：溪西木屋，屋里有 ${[...hut.placed].join('、') || '起居室'}`);
    loose.push(...hut.left);
  }
  if (town) settlement(b, ctx, street, { x0: 1.99, x1: 11.47, y0: 4.72, z: T + town.h }, { lines });
  if (track) {
    const loop = Array.from({ length: 65 }, (_, i) => {
      const a = Math.PI * i / 32;
      return [field.x + (field.w / 2 - 0.52) * Math.cos(a), field.y + 2.51 * Math.sin(a), 0];
    });
    b.feature(extras.track, 'track', () => b.object(() => ribbon(b, loop, 0.77, 'track_red', () => T + field.h + 0.034)));
    if (regionHas(track, 'finish_arch')) b.object(() => b.at(field.x, field.y - 2.51, T + field.h, 90, () => L.finishArch(b, 1.7)));
    lines.push(`林谷 · ${label(track)}：林间跑道沿缓坡绕一圈`);
  }
  if (meadow) lines.push(`林谷 · ${label(meadow)}：西南向阳处的花圃`);

  // 先放帐篷和野餐垫，再留小件。帐篷带营火，和山城里的营地相同。
  const seen = new Set(['ski_mountain', 'ski_lift', 'track', 'finish_arch']);
  for (const region of [main, ...Object.values(extras)]) for (const it of itemsOf(region)) {
    if (region === room && ROOM_KINDS.has(it.kind)) continue;
    if (region === street && ['logo_sign', 'mini_pc', 'tiny_cube', 'espresso_machine', 'laptop'].includes(it.kind)) continue;
    if (!seen.has(it.kind)) { seen.add(it.kind); loose.push(it); }
  }
  const priority = k => k === 'tent' ? 0 : k === 'picnic' ? 1 : OUTDOOR[k]?.size === 'big' ? 2 : 3;
  loose.sort((a, c) => priority(a.kind) - priority(c.kind));
  const spots = [
    { x: 4.77, y: camp.y + 0.72, size: 'big', rot: 19 },
    { x: 7.27, y: camp.y - 0.86, size: 'big', rot: -13 },
    { x: 3.43, y: camp.y - 1.39, size: 'small' },
    { x: 6.87, y: camp.y + 1.24, size: 'small' },
    { x: 4.71, y: camp.y - 1.62, size: 'small', rot: 35 },
    { x: -2.41, y: -3.45, size: 'small' },
    { x: 10.08, y: 1.93, size: 'tall' },
    { x: coast ? 5.84 : pool.x, y: coast ? -8.42 : pool.y, z: T + (coast ? SEA : pool.level) + 0.02, size: 'water' },
  ];
  if (meadow) {
    const beds = loose.filter(it => it.kind === 'greenhouse' || it.kind === 'vegetable_bed');
    const offsets = track && beds.length <= 1 ? [0] : [-1.43, 1.49];
    const plots = offsets.map(dx => ({ x: field.x + dx, y: field.y, size: 'big', z: T + field.h }));
    placeOutdoor(b, ctx, beds, plots, zAt, lines, '林缘', { OUTDOOR, FIT });
    for (const it of beds) loose.splice(loose.indexOf(it), 1);
    const garden = ctx.rand('forest:flowers');
    if (!track) b.object(() => b.at(field.x, field.y, T + field.h, () => {
      const wide = field.w * 0.43;
      for (const s of [-1, 1]) {
        railing(b, s * wide, -1.92, s * wide, 1.93, 0, { h: 0.44, mat: 'wood_light' });
        railing(b, s * wide, -1.92, s * 0.7, -1.92, 0, { h: 0.44, mat: 'wood_light' });
      }
      for (const p of plots) if (!p.used) {
        for (const dx of [-0.53, 0.43]) for (const y of [-0.91, 0, 0.91])
          b.at(p.x - field.x + dx, y, 0, () => hydrangea(b, garden));
      }
    }));
    const open = (x, y) => !plots.some(p => p.used && Math.abs(x - p.x) < 1.69 && Math.abs(y - p.y) < 1.28);
    for (const [x, y] of scatter(garden, { n: 10 + size(meadow) * 3, gap: 0.7, tries: 150,
      box: [field.x - field.w * 0.46, field.y - 2.42, field.x + field.w * 0.46, field.y + 2.42],
      ok: (x, y) => open(x, y) && (!track || Math.hypot((x - field.x) / (field.w / 2 - 0.52), (y - field.y) / 2.51) < 0.68) })) {
      b.object(() => b.at(x, y, zAt(x, y), () => flowers(b, garden, { n: 4, r: 0.33 })));
    }
  }
  for (const s of spots) s.z ??= zAt(s.x, s.y);
  placeOutdoor(b, ctx, loose, spots, zAt, lines, '林谷', { OUTDOOR, FIT });
  for (const spot of spots) if (spot.used) {
    cl.add(spot.x, spot.y, 1.56, 1.56);
    if (spot.used === 'tent') {
      const x = spot.x + 0.8, y = spot.y - 1.48, z = zAt(x, y);
      b.object(() => b.at(x, y, z, () => campfire(b)));
      b.actor('smoke', { at: [x, y, z + 0.43], count: 9 });
    }
  }

  if (opts.first) valleyGarden(b, ctx, opts.first, { T, zAt, camp, home, mill, field, cl, spots });
  // 背坡留高松，前景是矮松和白桦。地标、屋门、桥头留出一条斜向镜头的空隙。
  const woods = ctx.rand('forest:canopy'), taken = [];
  const open = (x, y, r) => cl.free(x, y, r) && streamDist(x, y) > r + 0.49 && shoreDist(x, y) > r + 0.36 && pathDist(x, y) > r + 0.24;
  const vista = (x, y) => !marks.some(({ slot: m }) => {
    const d = m.y - y;
    return d > 0 && d < 5.5 && Math.abs(x - m.x - d) < 1.92;
  });
  const total = 82 + size(main) * 9;
  const nearBridge = (x, y) => x > -0.6 && y < 2.8 && y > -5.9 && Math.abs(x + y) < 3.26;
  const nearCamp = (x, y) => y < camp.y && y > camp.y - 4.96 && Math.abs(x + y - camp.y - 5.81) < 2.3;
  const canopy = scatter(woods, { n: total, box: [-11.37, -11.25, 11.37, 11.31], gap: 1.29, taken,
    ok: (x, y) => open(x, y, 0.58) && vista(x, y) && !nearBridge(x, y) && !nearCamp(x, y) && (!snow || zAt(x, y) - T < peak * 0.84) });
  for (const [x, y] of canopy) {
    const h = zAt(x, y), high = h - T > 2.49;
    const kind = snow && high ? 'snowpine' : woods() < (high ? 0.88 : 0.61) ? 'pine' :
      woods() < 0.53 ? 'birch' : woods() < 0.82 ? 'round' : 'blossom';
    const scale = 0.76 + 0.44 * woods() + 0.46 * smooth(-9, 6, y) - 0.24 * smooth(5, 11, x);
    tree(b, x, y, h - 0.11, kind, woods, scale);
  }
  const low = ctx.rand('forest:understory');
  if (room) for (const x of opts.first ? [-9.7, -8.94, -8.2] : [-9.7, -8.94, -8.2, -4.37, -3.74]) {
    const y = -2.86 + low() * 0.21;
    b.object(() => b.at(x, y, zAt(x, y) - 0.05, () => hydrangea(b, low)));
  }
  for (const [x, y] of scatter(low, { n: 88, box: [-11.52, -11.34, 11.52, 11.25], gap: 0.68, taken, ok: (x, y) => open(x, y, 0.14) })) {
    b.object(() => b.at(x, y, zAt(x, y) - 0.06, () => {
      if (low() < 0.76) L.bush(b, 0.24 + low() * 0.22, 3, low);
      else b.sphere(0, 0, 0.12, 0.29 + low() * 0.34, 'rock_garden', { sy: 0.81, sz: 0.76, segs: 7, rings: 4 });
    }));
  }
  const edge = edgeTrees(b, zAt, woods, [[-11.56, 4.15, 'round'], [-9.9, -11.5, 'birch'], [11.55, 0.68, 'round']],
    (x, y) => shoreDist(x, y) < 0.81);
  rim(b, ctx.rand('rim'), zAt, (side, u) => coast ? coast.seaAt(side, u) : side === 'front' && Math.abs(u - pool.x) < 0.98);
  // 顺着两岸找林间空地，让开房屋、花田、跑道和实际摆下的物件。树太密就不放鹿。
  const clear = (x0, x1, y, r) => !taken.some(([a, c]) => Math.hypot(Math.max(x0 - a, a - x1, 0), y - c) < r);
  search: for (const side of [-1, 1]) for (let row = 0; row < 8; row++) for (let col = 0; col < 10; col++) {
    const x = side * (3.34 + col * .65), y = -4.18 - row * .72;
    if (pads.some(p => Math.abs(p.x - x) < p.w / 2 + 1.53 && Math.abs(p.y - y) < p.d / 2 + .48)
      || spots.some(p => p.used && Math.abs(p.x - x) < 2 && Math.abs(p.y - y) < 1.21)
      || streamDist(x, y) < 2.32 || shoreDist(x, y) < 1.65 || !clear(x - .64, x + 1.08, y, .64)) continue;
    // 顺着身体和横跨两蹄分别量坡度。身体偏向溪水约十度。
    const rise = zAt(x + .44, y + .08) - zAt(x - .44, y - .08);
    const bank = zAt(x - .036, y + .2) - zAt(x + .036, y - .2);
    if (Math.abs(rise) > .18 || Math.abs(bank) > .12) continue;
    const fawn = meadow && !coast && !track && x < 0 && row === 0 && clear(-6.6, -3.39, -5.54, .48);
    b.actor('glade', { at: [x, y, zAt(x, y)], slope: Math.atan2(rise, .894), roll: Math.atan2(bank, .406),
      calf: fawn ? [-6.3, -5.54, T + field.h] : null });
    break search;
  }
  if (meadow) b.actor('butterflies', { at: [field.x, field.y, T + field.h + 1.24], r: field.w * .37, count: 5 });
  b.actor('butterflies', { at: [bridge.x, bridge.y + .9, T + bridge.h + 1.57], r: 1.66, count: 3 });
  b.actor('leaves', { box: [-11, -10, 0.62, 11, 9, 7.8], count: 62 });
  b.actor('birds', { at: [0, 2.8, peak + 5.6], r: 6.8, count: 3 });
  if (snow && regionHas(snow, 'ski_mountain')) b.actor('snow', { box: [-11, 4, 1, 11, 12, peak + 4.5], count: 200 });
  lines.push(`林谷 · ${label(main)}：${canopy.length + edge} 棵树，溪水过木桥${coast ? '流入海湾' : '穿过水潭，从前沿泻下'}`);
  return end(b, lines);
}
