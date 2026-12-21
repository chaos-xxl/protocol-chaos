import { B, lerp, smooth } from './edgeMap.js';
import { add, dye, Brush, sub, mul, norm, cross } from './cutTools.js';
import { grass, blades } from './bluffs.js';
import { rng } from '../core/rng.js';

const PI = Math.PI;
const rock = ['#887365', '#96785a', '#736057', '#796356', '#968574', '#60534b', '#665956'];
const timber = ['#b46837', '#a95a2e', '#bb723b', '#ae6844', '#d89a54', '#ae6c38'];
const ink = '#4b3228',
  iron = '#453d37';
function settle(side, { form, fictional, items }) {
  const { s, dry, top } = side,
    town = form === 'harbor';
  // 狐狸是虚构样例里的角色。本人没有这处来由时，连洞口也不挖，岩壁照常长出植物。
  const hero = fictional && s === (town ? 1 : 0),
    small = items.length >= 2 && s === (town ? 3 : 2);
  if (!hero && !small) return;
  const width = hero ? 1.94 : 1.64;
  const u = [hero ? (town ? 1.5 : -3.75) : 2, -4.5, 3, 6, -7.5, 0, 8.5].find((x) => dry(x) > width + 1.36);
  if (u == null) return;
  const floor = B + 0.31,
    rise = hero ? 2.28 : 2.04;
  const roof = (x) => {
    const r = (x - u) / width;
    if (Math.abs(r) > 1) return B;
    const a = Math.sqrt(Math.max(0, 1 - r * r)),
      q = 0.14 * Math.sin(x * 4.6) + 0.07 * Math.cos(x * 2.6);
    return Math.min(top(x) - 0.24, floor + rise * (0.18 + 0.82 * a) + q);
  };
  return { hero, u, width, floor, roof, depth: hero ? 2.49 : 1.54, rise };
}
export function room(opts, side) {
  const opening = opts.entrance || settle(side, opts);
  if (!opening) return null;
  const { stone: b, light: l, seed } = opts;
  const { hero, u, width: w, floor: f, roof, depth, rise } = opening;
  const r = rng(seed + 39012 + 3 * side.s),
    cave = opening.style !== 'study';
  const n = 2 * Math.floor(w * 4);
  const arch = Array.from({ length: n + 1 }, (_, k) => {
    const x = (k - n / 2) * 0.25;
    return [u + x, -0.045, roof(u + x)];
  });
  arch.unshift([u - w + 0.055, -0.045, f - 0.21]);
  arch.push([u + w - 0.055, -0.045, f - 0.21]);
  const rear = arch.map(([x, d, h]) => [u + (x - u) * (cave ? 0.71 : 1), -depth, h - (cave ? 0.19 : 0)]);
  for (let k = 1; k < arch.length; k++) {
    b.ink(52062);
    b.quad(
      arch[k - 1],
      arch[k],
      rear[k],
      rear[k - 1],
      cave ? '#493329' : '#936038',
      cave ? '#503b31' : '#946242',
      cave ? '#211d23' : '#a75328',
      cave ? '#222025' : '#a25934'
    );
    b.face(
      [u, -depth, f - 0.26],
      rear[k - 1],
      rear[k],
      cave ? '#301d17' : '#ed9b44',
      cave ? '#221c20' : '#a05629',
      cave ? '#201d20' : '#a8562c'
    );
  }
  b.block(u, -depth * 0.5 + 0.27, f - (f - B) * 0.5 - 0.029, w * 2 + 0.04, depth + 0.69, f - B + 0.032, cave ? '#6c4b35' : '#785036');
  if (cave) {
    for (let i = 0; i <= 11; i++) {
      const t = (i * PI) / 11,
        x = u + Math.cos(t) * w;
      const h = lerp(f + 0.29, roof(x) + 0.04, smooth(0, 0.63, Math.sin(t)));
      const a = 0.31 + 0.34 * r();
      b.lump(x, 0.11, h, 0.54 + (0.45 - a) * 0.52, 0.49, 0.41 + 0.13 * r(), r.pick(rock), r(), 2, 6);
      if (i === 5 || r() < 0.36) b.lump(x, 0.27, h + 0.321, 0.51, 0.34, 0.175, r.pick(grass), r(), 1, 6);
    }
    for (const s of [-1, 1]) {
      const x = u + s * w;
      b.lump(x, 0.2, f + 0.96, 0.48, 0.54, 0.62, r.pick(rock), r(), 2, 6);
      b.lump(x + s * 0.33, 0.06, f + 0.5, 0.68, 0.47, 0.77, r.pick(rock), r(), 0, 7);
      for (let j = 0; j < 4; j++) {
        const a = 0.19 + 0.21 * r(),
          p = [x + s * (j * 0.36 - 0.25), 0.55 + 0.51 * r(), B + 0.09];
        b.lump(...p, a * 0.98, a, 0.41 + r() * 0.32, r.pick(rock), r(), 0, 7);
      }
      blades(b, r, x + s * 0.39, 0.87, f, 0.41);
    }
    b.lump(u, 0.33, B + 0.084, w + 0.26, 1.08, 0.254, '#896240', r(), 2, 11);
    b.lump(u, 0.42, B + 0.279, w - 0.06, 0.82, 0.134, '#778941', r(), 1, 10);
    for (let j = 0; j < 6; j++) {
      const a = 0.19 + r() * 0.18,
        x = u + (j % 2 ? -1 : 1) * (w - 0.53) + r() * 0.37,
        d = 0.32 + r() * 0.6;
      b.lump(x, d, f + 0.076, a, a, 0.31 * a, r.pick(grass), r(), 1, 5);
      if (j % 2) {
        b.rod([x, d + 0.06, f], [x, d + 0.06, f + 0.3], 0.053, 0.035, '#f0d9ad', 5);
        b.lump(x, d + 0.06, f + 0.31, 0.14, 0.127, 0.087, '#dd5e30', r(), 1);
        b.lump(x + 0.04, d + 0.16, f + 0.352, 0.025, 0.02, 0.025, '#fff2ce', r(), 1, 4);
      }
    }
    if (hero) den(opts, side, opening, r);
    else if (opening.style === 'relic') {
      for (let j = 0; j < 9; j++) {
        const x = u + (j - 4) * 0.257;
        b.block(x, -1.18, f + 0.58, 0.252, 0.15, 1.49, j % 2 ? '#563028' : '#603b29');
      }
      for (const s of [-1, 1]) {
        const x = u + s * 0.984;
        b.block(x, -0.61, f + 0.322, 0.51, 0.6, 0.617, '#8d5330');
        for (const y of [0.033, 0.418, 0.595]) b.block(x, -0.602, f + y, 0.57, 0.63, 0.057, '#bc8144');
        for (let j = 0; j < 3; j++)
          b.block(x + 0.108 * (j - 1), -0.536, f + 0.82, 0.085, 0.302, 0.39 + 0.083 * j, r.pick(['#579586', '#9e4228', '#d58b36']));
        const h0 = f + 1.47,
          t = u + 0.765 * s;
        b.rod([t, -0.126, h0], [t, -0.126, h0 + 0.411], 0.016, 0.017, ink, 4);
        l.block(t, -0.126, h0 - 0.19, 0.229, 0.224, 0.309, '#ffbf54');
        for (const y of [h0, h0 - 0.378]) b.block(t, -0.126, y, 0.317, 0.298, 0.072, '#533628');
        for (const i of [-1, 1]) b.block(t + 0.113 * i, -0.011, h0 - 0.182, 0.021, 0.021, 0.364, '#73411e');
      }
    } else cavePool(b, l, opening, r);
  } else {
    // 楔形拱砖围成洞口，木书架和灯坐在地下室里面。
    for (const sign of [-1, 1]) {
      for (let j = 0; j < 4; j++)
        b.block(u + sign * w, 0.094, f + 0.188 + j * 0.388, 0.34, 0.59, 0.377, r.pick(['#ab7752', '#975736', '#bc7950']));
      b.block(u + sign * w, 0.1, f + 1.53, 0.48, 0.67, 0.17, '#d29963');
      b.block(u + sign * w, 0.1, f + 0.082, 0.51, 0.72, 0.18, '#896247');
    }
    const p = (a, d, h) => [u + Math.cos(a) * (w + h), d, f + 1.54 + Math.sin(a) * (rise - 1.54 + h)];
    const steps = 23;
    for (let k = 0; k < steps; k++) {
      b.ink();
      const a = (PI * (k + 0.012)) / steps,
        z = (PI * (k + 0.987)) / steps,
        t = k === 11 ? 0.336 : 0.257;
      const c = k === 11 ? '#e6b477' : r.pick(['#b06945', '#ce9263', '#b87b55', '#c48b59', '#9b563c']);
      const q = k === 11 ? 0.59 : 0.46;
      b.quad(p(a, q, -0.092), p(z, q, -0.092), p(z, q, t), p(a, q, t), c);
      for (const j of [t, -0.092]) b.quad(p(a, q, j), p(z, q, j), p(z, -0.34, j), p(a, -0.34, j), dye(c, 0.79));
      for (const j of [a, z]) b.quad(p(j, q, t), p(j, -0.34, t), p(j, -0.34, -0.092), p(j, q, -0.092), dye(c, 0.69));
    }
    study(b, l, opening, r);
  }
  return opening;
}
function den(opts, side, { u, width: w, floor: f }, r) {
  const { stone: b } = opts;
  const fox = new Brush();
  opts.fox = fox;
  fox.side = side.s;
  const y = f + 0.12;
  b.lump(u, -0.18, y - 0.055, 1.52, 0.9, 0.14, '#ad743b', r(), 1, 11);
  b.lump(u - 0.22, 0.074, y + 0.008, 1.19, 0.71, 0.125, '#9c6032', r(), 1, 11);
  const red = '#e6702b',
    fur = '#ff9737',
    milk = '#fff0c8',
    black = '#381f1c';
  fox.lump(u + 0.22, -0.11, y + 0.49, 0.89, 0.633, 0.562, red, 0.22, 1, 10);
  fox.lump(u - 0.39, -0.012, y + 0.51, 0.59, 0.502, 0.447, milk, 0.03, 1, 9);
  const x = u - 0.46,
    z = y + 0.812,
    d = 0.21;
  fox.lump(x, d, z, 0.545, 0.472, 0.44, fur, 0.37, 1, 10);
  for (const a of [-1, 1]) {
    const v = [x + 0.317 * a, d - 0.02, z + 0.254],
      peak = [x + 0.487 * a, d - 0.002, z + 0.722];
    fox.ink();
    fox.rod(v, peak, 0.244, 0.023, red, 5, true);
    fox.face(
      [v[0] - 0.134, d + 0.174, z + 0.36],
      [v[0] + 0.128, d + 0.174, z + 0.36],
      [peak[0] - 0.012 * a, d + 0.054, peak[2] - 0.079],
      '#6e3829'
    );
    fox.lump(x + a * 0.217, d + 0.27, z - 0.108, 0.296, 0.202, 0.139, milk, 0.28, 1, 7);
    fox.stem(
      [
        [x + a * 0.134, d + 0.46, z + 0.057],
        [x + a * 0.207, d + 0.446, z + 0.025],
        [x + a * 0.298, d + 0.39, z + 0.075],
      ],
      0.023,
      black,
      5,
      0.019
    );
  }
  fox.lump(x, d + 0.429, z - 0.106, 0.215, 0.16, 0.136, milk, 0.37, 1, 9);
  fox.lump(x, d + 0.572, z - 0.042, 0.088, 0.065, 0.061, black, 0.36, 1, 7);
  fox.lump(x - 0.074, d + 0.076, z + 0.407, 0.104, 0.096, 0.092, red, 0.4, 1, 6);
  const tail = [
    [u + 0.62, 0.03, y + 0.33],
    [u + 0.96, 0.307, y + 0.39],
    [u + 0.88, 0.65, y + 0.42],
    [u + 0.526, 0.83, y + 0.381],
    [u + 0.04, 0.87, y + 0.303],
    [u - 0.48, 0.945, y + 0.244],
    [u - 0.884, 0.87, y + 0.29],
  ];
  const sw = [0.16, 0.235, 0.268, 0.283, 0.252, 0.163, 0.016];
  fox.ink();
  let last;
  for (let i = 0; i < tail.length; i++) {
    const t = norm(sub(tail[Math.min(i + 1, 6)], tail[Math.max(0, i - 1)]));
    const a = norm(cross(t, [0, 0, 1])),
      b = cross(t, a),
      ring = [];
    const c = i > 4 ? milk : i > 2 ? fur : red;
    for (let j = 0; j < 10; j++) {
      const f = PI * j * 0.2,
        dir = add(mul(a, Math.cos(f)), mul(b, Math.sin(f)));
      ring.push(add(tail[i], mul(dir, sw[i])));
    }
    if (last) {
      if (i === 5) fox.ink();
      for (let j = 0; j < 10; j++) fox.quad(last[j], last[(j + 1) % 10], ring[(j + 1) % 10], ring[j], c);
    }
    last = ring;
  }
  for (let k = 0; k < 8; k++) {
    const a = k * 0.8,
      h = 0.08 + r() * 0.05;
    b.lump(
      u + Math.cos(a) * 1.21,
      0.23 + Math.sin(a) * 0.8,
      y + 0.08,
      h,
      h * 0.51,
      h * 0.45,
      r.pick(['#d9a044', '#cc6334', '#ab8126']),
      r(),
      1,
      5
    );
  }
}
function cavePool(b, l, { u, width: w, floor: f, roof }, r) {
  b.lump(u, -0.3, f + 0.078, w * 0.78, 0.82, 0.092, '#357e7d', 0.66, 1, 10);
  for (let k = 0; k < 14; k++) {
    const x = u + (r() - 0.5) * w * 1.82,
      d = -1.17 + r() * 1.18,
      h = 0.14 + r() * 0.78;
    b.ink();
    const p = [x, d, roof(x) - 0.07];
    b.rod(p, add(p, [r() * 0.18, 0, -h]), 0.08 + 0.16 * r(), 0.01, r.pick(rock), 5);
    const s = k % 2 ? 1 : -1,
      q = [u + s * (0.46 + r() * 0.57), d, f];
    const a = add(q, [s * 0.13 * r(), 0.04, h]);
    const obj = k % 3 ? b : l;
    const c = k % 3 ? r.pick(['#699e9f', '#8ba6bc', '#5d8c8d']) : '#77c1b8';
    obj.ink();
    obj.rod(q, a, 0.12, 0.091, c, 5);
    obj.rod(a, add(a, [0.04, 0.016, 0.175]), 0.091, 0, c, 5);
  }
}

function windowSeat(b, l, x, d, h, rad) {
  const p = (dz) => [x, d + dz, h];
  b.ink();
  b.rod(p(-0.13), p(0.035), rad * 1.21, rad * 1.21, ink, 16, true);
  l.ink();
  l.rod(p(0.038), p(0.052), rad, rad, '#ffb442', 18, true);
  for (const s of [-1, 1]) {
    b.block(x + s * 0.28 * rad, d + 0.093, h, rad * 0.12, 0.084, rad * 1.97, ink);
    b.block(x, d + 0.088, h + s * 0.29 * rad, rad * 1.93, 0.085, rad * 0.11, ink);
  }
}
function pot(b, r, x, d, h, k) {
  const z = k * 0.48;
  b.ink();
  b.rod([x, d, h], [x, d, h + z], k * 0.228, k * 0.337, '#c76038', 7, true);
  b.rod([x, d, h + 0.82 * z], [x, d, h + z], k * 0.36, k * 0.36, '#df8047', 7, true);
  for (let j = 0; j < 8; j++) {
    const a = j * 2.4,
      n = k * (0.1 + r() * 0.31);
    b.lump(x + Math.cos(a) * n, d + Math.sin(a) * n, h + z + (0.46 - n) * k, 0.155 * k, 0.14 * k, 0.23 * k, r.pick(grass), r(), 1, 5);
  }
}
function study(b, l, { u, width: w, depth, floor: f }, r) {
  const tile = (x, d, z, a, c, h, col, rot = 0) => b.block(u + x, d, z + f, a, c, h, col, rot);
  const oak = '#a76336',
    gold = '#ffba63',
    planks = ['#9a5937', '#c87b3f', '#d6904e', '#bc6837'];
  for (let i = 0; i < 12; i++) tile(0, -1.91 + i * 0.242, -0.04, w * 2 + 0.26, 0.237, 0.1, r.pick(planks));
  tile(0, 0.914, -0.094, w * 2 + 0.36, 0.18, 0.23, '#8b4b30');
  tile(0, 0.89, -0.262, w * 2 + 0.41, 0.22, 0.115, '#75412c');
  // 短矮台阶沿草坡落到地上
  for (let j = 0; j < 3; j++)
    tile(0.38, 1.108 + j * 0.237, -0.153 - j * 0.115, 1.93 + j * 0.114, 0.274, 0.216, r.pick(['#ab8b6d', '#bc976b', '#ba8357']));
  for (let j = 0; j < 12; j++) {
    const x = -2.53 + j * 0.46,
      z = 1.59 + 0.98 * Math.sqrt(1 - (x / w) ** 2);
    tile(x, -depth + 0.042, z / 2, 0.461, 0.084, z, '#bb6730');
  }
  for (const s of [-1, 1]) {
    tile(2.64 * s, -0.31, 0.804, 0.174, 2.81, 1.59, ink);
    tile(2.53 * s, 0.63, 0.78, 0.16, 0.16, 1.58, oak);
    tile(2.53 * s, 0.63, 1.48, 0.229, 0.22, 0.15, '#d48d4b');
  }
  // 壁龛书架，用少量换色拼出有厚度的书脊
  tile(-1.697, -1.56, 0.938, 1.62, 0.18, 1.805, '#4f3022');
  for (const x of [-2.45, -0.95]) tile(x, -1.395, 0.902, 0.095, 0.494, 1.813, oak);
  const spines = ['#db6550', '#206a66', '#437979', '#d29a37', '#634e48', '#b7bea6', '#9d4125'];
  for (let j = 0; j < 5; j++) {
    const z = 0.068 + j * 0.434;
    tile(-1.7, -1.39, z, 1.63, 0.58, 0.071, j === 4 ? '#d18941' : '#98552c');
    if (j === 4) break;
    for (let x = -2.34; x < -1.124; ) {
      const a = 0.084 + r() * 0.102,
        h = 0.253 + 0.13 * r();
      tile(x + a / 2, -1.311, z + 0.033 + h * 0.5, a - 0.006, 0.302, h, r.pick(spines));
      if (r() > 0.56) tile(x + a / 2, -1.153, z + h * 0.83, a - 0.009, 0.017, 0.019, '#ebaf58');
      x += a + 0.012 + (r() > 0.81 ? 0.11 : 0);
    }
  }
  windowSeat(b, l, u + 0.03, -depth + 0.154, f + 1.496, 0.47);
  for (const x of [1.58, 2.06]) {
    tile(x, -1.74, 0.815, 0.092, 0.11, 1.687, ink);
    tile(x, -1.76, 0.977, 0.11, 0.095, 1.651, '#824127');
  }
  for (let y = 0.16; y < 1.81; y += 0.28) tile(1.82, -1.68, y, 0.58, 0.1, 0.064, '#e2944b');
  tile(0.18, -0.365, 0.029, 2.243, 1.321, 0.032, '#aa4730');
  for (const x of [-0.83, 1.19]) tile(x, -0.365, 0.049, 0.056, 1.247, 0.018, '#edad5e');
  for (const x of [-0.56, 0.73]) for (const d of [-0.827, -0.26]) tile(x, d, 0.413, 0.085, 0.085, 0.771, oak);
  tile(0.1, -0.552, 0.806, 1.693, 0.862, 0.112, '#d5964c');
  tile(0.07, -0.133, 0.714, 1.482, 0.092, 0.108, '#774126');
  tile(-0.16, -0.399, 0.891, 0.52, 0.342, 0.062, '#6f422b', 0.14);
  for (let j = 0; j < 2; j++) tile(-0.283 + j * 0.236, -0.39, 0.935, 0.229, 0.293, 0.028, '#fff7cd', 0.135);
  const lamp = u + 0.768,
    deck = -0.55;
  b.ink();
  b.rod([lamp, deck, f + 0.881], [lamp, deck, f + 0.948], 0.155, 0.14, iron, 9, true);
  b.rod([lamp, deck, f + 0.94], [lamp, deck, f + 1.31], 0.032, 0.032, '#efab42', 6);
  l.ink();
  l.rod([lamp, deck, f + 1.164], [lamp, deck, f + 1.482], 0.249, 0.127, '#ffa538', 9, true);
  b.rod([lamp, deck, f + 1.489], [lamp, deck, f + 1.539], 0.059, 0.032, ink, 6, true);
  // 墨绿色靠椅，偏开桌面让灯和书都看得清
  tile(-1.4, 0.035, 0.39, 0.768, 0.716, 0.264, '#29584e', 0.16);
  tile(-1.59, -0.25, 0.768, 0.818, 0.219, 0.695, '#3b7862', 0.16);
  tile(-1.4, 0.079, 0.564, 0.706, 0.634, 0.151, '#60a785', 0.16);
  for (const x of [-1.71, -1.072]) {
    for (const d of [-0.21, 0.332]) tile(x, d, 0.161, 0.088, 0.078, 0.312, '#603c26');
    tile(x, 0.02, 0.578, 0.142, 0.62, 0.254, '#326354', 0.16);
  }
  b.lump(u - 1.426, 0.072, f + 0.793, 0.266, 0.16, 0.23, '#e7a347', 0.12, 2, 7);
  b.ink();
  b.rod([u + 0.37, 0.248, f + 0.025], [u + 0.37, 0.248, f + 0.476], 0.136, 0.16, '#a46132', 8);
  b.rod([u + 0.37, 0.248, f + 0.476], [u + 0.37, 0.248, f + 0.577], 0.302, 0.296, '#e2a250', 9, true);
  pot(b, r, u + 1.82, 0.165, f + 0.017, 0.86);
  for (const s of [-1, 1]) pot(b, r, u + s * 2.37, 0.736, f + 0.012, 0.48);
  const x = u - 1.117,
    z = f + 2.438;
  b.rod([x, -0.375, z], [x, -0.375, z - 0.4], 0.022, 0.021, iron, 6);
  b.rod([x, -0.375, z - 0.42], [x, -0.375, z - 0.31], 0.213, 0.068, '#9d5329', 9, true);
  l.lump(x, -0.375, z - 0.47, 0.127, 0.127, 0.128, '#ffcb48', 0.27, 1, 8);
}
