// 确定性的随机数和噪声。只用整数运算和四则运算，不用 Math.random、Math.sin：
// 同一份数据在任何 JS 引擎里都得到同样的数，世界每次打开才一模一样。

export function mix32(h) {
  h ^= h >>> 16; h = Math.imul(h, 0x7feb352d);
  h ^= h >>> 15; h = Math.imul(h, 0x846ca68b);
  h ^= h >>> 16;
  return h >>> 0;
}

/** 几个整数合成一个 32 位哈希。 */
export function hash(a, b = 0, c = 0, seed = 0) {
  let h = mix32((a | 0) ^ Math.imul(seed | 0, 0x9e3779b1));
  h = mix32(h ^ Math.imul(b | 0, 0x85ebca77));
  return mix32(h ^ Math.imul(c | 0, 0xc2b2ae3d));
}

/** [0, 1) 之间的数。 */
export const rnd = (a, b = 0, c = 0, seed = 0) => hash(a, b, c, seed) / 4294967296;

export function hashString(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return h >>> 0;
}

/** 带种子的随机数发生器（mulberry32）。 */
export function rng(seed) {
  let s = seed >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next.range = (a, b) => a + (b - a) * next();
  next.pick = (arr) => arr[Math.floor(next() * arr.length) % arr.length];
  return next;
}

const fade = (t) => t * t * (3 - 2 * t);

export function noise2(x, y, seed = 0) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = fade(x - ix), fy = fade(y - iy);
  const a = rnd(ix, iy, 0, seed), b = rnd(ix + 1, iy, 0, seed), c = rnd(ix, iy + 1, 0, seed), d = rnd(ix + 1, iy + 1, 0, seed);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}

export function noise3(x, y, z, seed = 0) {
  const iz = Math.floor(z), fz = fade(z - iz);
  const a = noise2(x, y, seed + Math.imul(iz, 7919)), b = noise2(x, y, seed + Math.imul(iz + 1, 7919));
  return a + (b - a) * fz;
}

export function fbm2(x, y, seed = 0, octaves = 3) {
  let sum = 0, amp = 0.5, freq = 1, norm = 0;
  for (let k = 0; k < octaves; k++) {
    sum += amp * noise2(x * freq, y * freq, seed + k * 1013);
    norm += amp; amp *= 0.5; freq *= 2;
  }
  return sum / norm;
}
