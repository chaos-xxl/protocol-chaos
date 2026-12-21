import * as T from 'three';
import { H, B, lerp, smooth, xyz } from './edgeMap.js';
import { curve, wave } from './rills.js';
import { Brush, dye, mix } from './cutTools.js';
import { room } from './grotto.js';
import { blades, moss, shrooms, trail } from './bluffs.js';
import { rng } from '../core/rng.js';
import { streamOut } from './streamOut.js';
import { keepsake } from './keepsake.js';

const grey = ['#736358', '#69605a', '#88705e', '#79665b', '#806451', '#8d7971', '#584e4a'];
const rim = [
  '#543c33',
  '#836047',
  '#8d6552',
  '#715447',
  '#564640',
  '#62514b',
  '#806550',
  '#856a56',
  '#665044',
  '#735948',
  '#66584c',
  '#554942',
];
const shale = [
  '#544541',
  '#5b4e4f',
  '#66585a',
  '#786257',
  '#6f615c',
  '#655658',
  '#605454',
  '#554849',
  '#756456',
  '#705855',
  '#584c4c',
  '#524b48',
];
const wetRock = [
  '#4c6968',
  '#607a77',
  '#476560',
  '#496563',
  '#657c76',
  '#657974',
  '#476667',
  '#5c6d6a',
  '#657474',
  '#535c5a',
  '#6c7b76',
  '#485959',
];
const a = [0, 0.052, 0.131, 0.202, 0.252, 0.32, 0.425, 0.484, 0.633, 0.71, 0.84, 0.94, 1];
const dx = [-0.09, 0.1, 0.16, 0.027, 0.19, 0.58, 0.48, 0.18, 0.12, 0.474, 0.343, 0.135, 0.03];
const outside = (slots, u) => slots.reduce((d, r) => Math.min(d, Math.abs(r.u - u) - r.width), 99);
function slot(s, u, key, level, style) {
  const study = style === 'study',
    w = study ? 2.88 : 1.72,
    depth = study ? 2.08 : 1.62;
  const floor = B + (study ? 0.47 : 0.31),
    rise = study ? 2.62 : 2.13;
  const roof = (x) => {
    const q = (x - u) / w;
    if (Math.abs(q) > 1) return B;
    const arc = Math.sqrt(Math.max(0, 1 - q * q));
    return Math.min(
      -0.28,
      floor +
        rise * (study ? 0.61 + 0.39 * arc : 0.19 + 0.81 * arc) +
        (!study ? 0.101 * Math.sin(x * 4.2) + 0.061 * Math.cos(x * 3.7) : 0)
    );
  };
  return { key, s, u, level, style, hero: study, width: w, depth, floor, rise, roof };
}
// 第一层完整沿用叠泉的岩壁。只在下面接续地层，留门的地方确实挖掉岩石。
function spaces({ form, map, island, doors, items }) {
  const harbor = form === 'harbor';
  const slots = [];
  const x = [harbor ? -2.5 : -4.75, 0.5, 5.5, -7.25, 7].find((u) => map[1].dry(u) > 3.88);
  slots.push(slot(1, x ?? -2.25, 0, 1, 'study'));
  // 有背洞就直接摆进洞口；四周环海或河道较宽时，把它放到下层水帘后。
  const rear = doors.find((door) => !door.hero);
  if (rear) slots.push(slot(rear.s, rear.u, 1, 0, 'geo'));
  else slots.push(slot(0, [-4, 4, -8, 8].find((x) => map[0].dry(x) > 2.6) ?? -4, 1, 1, 'geo'));
  const third = harbor ? 1 : 0;
  const u = island ? 4.75 : ([harbor ? 6.25 : -0.75, -6.5, 4.5, 8.5].find((u) => map[third].dry(u) > 2.56) ?? -5.25);
  slots.push(slot(third, u, 2, 2, 'relic'));
  return slots.slice(0, items.length);
}
function wall(o, side, row, level, b) {
  const { seed } = o,
    { s } = side,
    rand = rng(seed + 18721 + level * 5123 + s * 121);
  const wet = side.spans.some((w) => w.sea),
    colors = level > 1 ? shale : rim;
  const k = level * 17 + 7;
  let prev;
  for (let j = 0; j <= 96; j++) {
    const u = j / 4 - H,
      n = (f, a) => wave(seed, s, u, a, f) - 0.5;
    const dr = outside(row, u);
    if (j % (wet && side.dry(u) < -0.85 ? 4 : 2) && dr > 1.087 && Math.abs(u) < 10.64) continue;
    const gap = smooth(1, -0.27, dr),
      water = 1 - smooth(0.12, 0.89, side.dry(u));
    const sea = wet ? water : 0,
      set = 1 - 0.58 * gap;
    const n0 = n(0.12, k),
      n1 = n(0.52, k + 18),
      n2 = n(1.43, k + 7);
    const roof = row.reduce((h, r) => Math.max(h, r.roof(u)), B);
    const points = [];
    for (let i = 0; i < a.length; i++) {
      const t = a[i],
        vary = Math.sin(t * Math.PI);
      const h = Math.max(
        roof,
        lerp(0.119, B, t) + vary * (0.77 * n0 + 0.31 * n1 + 0.11 * n2 + 0.18 * n(0.41, k + Math.floor(i / 2)))
      );
      let d = dx[i] + (0.74 * n0 + 0.48 * n1 + 0.29 * n2 + 0.46 * n(0.35, Math.floor(i / 3) + 24 + k)) * (0.17 + 0.83 * vary);
      d = lerp(d, 0.045 - 0.056 * t + 0.083 * n2, gap * smooth(-0.01, 0.24, t));
      if (!i) d = -0.42;
      if (roof > B && h === roof) d = -0.045;
      if (i === a.length - 1 && roof === B) d = 0.012 + n0 * 0.15;
      let x = mix(colors[Math.min(i, 11)], wetRock[Math.min(i, 11)], sea * 0.96 * set);
      const brightness = 0.917 + 0.17 * n0 + 0.16 * n1 + 0.066 * n2 + 0.084 * n(0.31, i + 12) + 0.049 * n(3, i);
      x = dye(x, brightness * (1 - 0.12 * smooth(0.67, 0.995, t)));
      const p = { pt: [...curve(u, d), h], col: x };
      points.push(p);
      if (i && j) {
        b.ink(54211 + i + level * 15);
        const l = prev[i],
          q = prev[i - 1],
          v = points[i - 1];
        b.quad(l.pt, p.pt, v.pt, q.pt, dye(l.col, 0.9), dye(x, 0.9), v.col, q.col);
      }
    }
    prev = points;
  }
  // 一截接缝藏在岩帽和苔藓后，地层中段刻意留白。
  for (let j = 0; j < 8; j++) {
    const u = -10.59 + (j + rand() * 0.59) * 2.81,
      z = -0.38 - rand() * 1.37;
    const width = 0.49 + 0.73 * rand(),
      near = outside(row, u);
    if (near < width + 0.45 || (side.dry(u) < 0.6 && !wet)) continue;
    if (!wet && level > 1 && rand() < 0.35) continue;
    const c = rand.pick(grey),
      v = rand() * 1.6 - 0.8;
    b.lump(u, 0.374, z - 0.37, width, 0.62, 0.75 + rand() * 0.39, c, rand(), 0, 7);
    b.lump(u + v, 0.392, z - 0.696, width * 0.78, 0.63, 0.49, rand.pick(grey), rand(), 2);
    if ((rand() < 0.73 && level === 1) || z > -0.56) {
      moss(b, rand, u + v * 0.2, 0.66, z + 0.144, width * 0.74, 0.29);
      if (rand() > 0.31) trail(b, rand, u, 0.88, z + 0.21, rand() * 1.1 + 0.41);
      if (rand() > 0.67 && side.dry(u) > 1.45) blades(b, rand, u + 0.1, 0.79, z + 0.244, 0.6);
    }
  }
  for (let j = 0; j < 4; j++) {
    const x = rand() * 22 - 11;
    if (outside(row, x) < 0.68 || side.dry(x) < 0.12) continue;
    const h = rand() * 1.2 + 0.42;
    b.stem(
      [
        [x, 0, 0.02],
        [x + 0.17, 0.402, -0.35],
        [x - 0.041, 0.485, -h * 0.68],
        [x - 0.322, 0.56, -h],
      ],
      0.057,
      '#634432',
      4,
      0.011
    );
  }
}
function decorate(opts, side, r, rng0) {
  const { stone: b, light: l } = opts,
    { u, s, level, floor: f, style, width: w } = r;
  if (level > 0) {
    room({ ...opts, entrance: r }, side);
    if (style === 'study') {
      const ledge = (x, d, z, w, l, h, c) => b.lump(x, d, z, w, l, h, c, rng0(), 2, 7);
      ledge(u, 0.336, B + 0.132, 3.51, 1.095, 0.31, '#704d36');
      for (let j of [-1, 1]) {
        for (let k = 0; k < 5; k++) {
          const a = u + j * (w + (0.024 + rng0() * 0.344)),
            h = f + 0.14 + k * 0.414;
          const t = 0.46 + rng0() * 0.213;
          b.lump(a, 0.12, h, t, 0.48, 0.38, rng0.pick(grey), rng0(), 0);
          if (k === 4 || k === 1) moss(b, rng0, a + 0.109, 0.412, h + 0.157, 0.56, 0.33);
        }
        trail(b, rng0, u + j * (w + 0.2), 0.662, f + 2.026, 0.97 + rng0() * 0.654);
        shrooms(b, rng0, u + j * 2.42, 0.91, f - 0.085);
      }
    }
  }
  if (style !== 'study') {
    const hx = u - 0.18;
    b.lump(hx, 0.171, f + 0.052, 0.83, 0.58, 0.175, '#655245', rng0(), 2, 8);
    b.lump(hx, 0.174, f + 0.18, 0.738, 0.528, 0.088, '#a68759', rng0(), 2, 8);
  }
  const h = style === 'study' ? f + 0.89 : f + 0.269;
  // 有水幕时洞上方的岩脊把水分到左右，书房前留一块可以落脚的石台。
  if (side.dry(u) < w && level === 1) {
    for (let j = -2; j <= 2; j++) {
      const x = u + j * w * 0.39,
        d = 1.82 + 0.18 * rng0(),
        z = 0.016 + Math.cos(j * 1.3) * 0.101;
      b.lump(x, d, z, w * 0.382, 0.69, 0.282, rng0.pick(grey), rng0(), 2, 7);
      if (j % 2 !== 0) moss(b, rng0, x, d + 0.18, z + 0.23, 0.43, 0.43);
    }
  }
  const center = keepsake(opts, r, h);
  r.focus = xyz(s, center[0], center[1], center[2] + level * B);
  r.eye = xyz(s, u, 0.11, f + 1.24 + B * level);
  if (style === 'relic') {
    for (let j of [-1, 1]) trail(b, rng0, u + j * 1.051, 0.4, f + 1.963, 0.69);
  }
}
// 底部没有水平盖板。逐渐缩进的岩带和细石柱延伸到雾层里。
function skirt(o, map) {
  const b = new Brush();
  b.minimum = -6.1;
  const { seed } = o;
  const steps = [0.048, -0.132, -0.5, -0.79, -1.17, -1.51, -2.03, -2.55, -3.01, -3.69, -4.51, -5.32];
  for (const side of map) {
    const { s } = side;
    b.side = s;
    const wet = side.spans.some((j) => j.sea);
    let prev;
    for (let i = 0; i <= 32; i++) {
      const u = -H + i * 0.75;
      const n = (a, k) => wave(seed, s, u, k + 71, a) - 0.5;
      const z = n(0.24, 12),
        p = n(0.71, 0),
        f = n(0.116, 5);
      const damp = (1 - smooth(0.03, 1, side.dry(u))) * (wet ? 0.91 : 0.29);
      const ring = [];
      for (let j = 0; j < steps.length; j++) {
        const t = j / (steps.length - 1);
        const y = steps[j] + Math.sin(t * Math.PI) * (0.44 * f + 0.57 * z + 0.14 * p + 0.18 * n(0.33, j));
        let d =
          -0.18 -
          0.65 * t * t +
          Math.min(1, t * 6) * (0.68 * f + 0.83 * z + 0.22 * p + 0.44 * n(0.34, Math.floor(j / 2))) +
          0.21 * Math.sin(t * 15 + 1.3 * p);
        if (!j) d = -0.3;
        const col = dye(mix(shale[j], wetRock[j], damp), 0.844 + 0.27 * f + 0.17 * z + 0.096 * p + 0.07 * n(0.7, j));
        const a = { pt: [...curve(u, d), y], col };
        ring.push(a);
        if (j && i) {
          b.ink(50800 + j);
          const l = prev[j],
            q = prev[j - 1],
            v = ring[j - 1];
          b.quad(l.pt, a.pt, v.pt, q.pt, l.col, col, v.col, q.col);
        }
      }
      prev = ring;
    }
    const rand = rng(seed + s * 4173);
    for (let j = 0; j < 10; j++) {
      const u = -11.54 + (j + 0.29 + 0.64 * rand()) * 2.28;
      const h = 0.52 + rand() * 1.55;
      const r = 0.48 + rand() * 0.93;
      b.lump(u, 0.125, -h * 0.72, r, 0.51 + rand() * 0.31, h * 0.91, rand.pick(grey), rand(), 0, 6);
      if (rand() > 0.7 && side.dry(u) > 1) trail(b, rand, u, 0.72, -0.065, 0.69 + 0.89 * rand());
    }
  }
  const m = b.mesh('deep-bed');
  m.castShadow = false;
  const material = m.material,
    old = material.onBeforeCompile;
  m.userData.desk = { value: 0 };
  material.customProgramCacheKey = () => 'basalt-air';
  material.onBeforeCompile = (shader) => {
    old(shader);
    shader.uniforms.uAir = { value: o.sky };
    shader.uniforms.uOnDesk = m.userData.desk;
    shader.fragmentShader = 'uniform vec3 uAir; uniform float uOnDesk;\n' + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <fog_fragment>',
      `#include <fog_fragment>
   vec3 p=vDirt;
   float drift=.217*sin(p.x*1.62-p.z*.69)+.133*sin(p.z*4.56+p.x*5.4)+.23*cos(p.z*1.33+p.x*.83);
   float h=-p.y+drift;
   float air=smoothstep(-.23,3.64,h);
   vec3 paperDust=uAir;
   #ifdef HILLCUT_INK
     paperDust=vec3(.93011,.86316,.70838);
   #endif
   gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.365,.32,.285),.128*smoothstep(.17,1.95,h));
   if (uOnDesk > .5) gl_FragColor *= 1. - smoothstep(.035, .91, air);
   else gl_FragColor.rgb=mix(gl_FragColor.rgb,paperDust,air*air*(1.879-.879*air));`
    );
  };
  return m;
}
export function deepCut(o, group, sink) {
  const { map, seed } = o,
    rooms = spaces(o);
  const surfaces = new Map();
  function layer(level) {
    const stone = new Brush(),
      light = new Brush(),
      part = new T.Group();
    const opts = { ...o, stone, light };
    for (const side of map) {
      light.side = stone.side = side.s;
      const row = rooms.filter((r) => r.s === side.s && r.level === level);
      if (level > 0) wall(opts, side, row, level, stone);
      for (const r of row) decorate(opts, side, r, rng(seed + 715 * side.s + level * 142));
    }
    // 各层使用同一套岩壁、灯光材质，后造的地层也继承当前画风。
    for (const m of [stone.mesh('in-the-hill'), light.mesh('amber-lantern', o.clock)]) {
      if (!m) continue;
      const key = m.userData.def.id;
      if (surfaces.has(key)) m.material = surfaces.get(key);
      else surfaces.set(key, m.material);
      part.add(m);
    }
    part.position.y = level * B;
    group.add(part);
    return part;
  }
  layer(0);
  layer(1);
  const air = skirt(o, map);
  group.add(air, ...streamOut(o, rooms, sink));
  // 第三层只在第一次往下探索时搭建。雾和下游水幕随最底层走，回到全景时收起。
  let last;
  function deepen(on) {
    if (on && !last) last = layer(2);
    if (last) last.visible = on;
    sink.value = air.position.y = on ? 3 * B : 2 * B;
  }
  deepen(false);
  return { rooms, deepen };
}
