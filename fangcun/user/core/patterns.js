// 表面图案。按世界坐标取样，所以合并、移动以后纹理照样对齐。
// 返回四样东西，写进 out：
//   cell     这一格属于哪块砖、哪块板（0 表示没有分块）。A 在相邻两格的 cell 不同处画一像素宽的缝，
//            缝的宽度和朝向无关，永远正好一像素。
//   off      明暗偏移，单位是色阶的档。
//   alt      换成另一种材质的颜色（条纹、花、雪和岩石），没有就是 null。
//   grout    缝的画法：null 表示压暗一档，否则是缝用的材质（比如砖缝的灰浆色）。
import { hash, rnd, noise2, noise3 } from './rng.js';

const frac = (v) => v - Math.floor(v);
const FLOWERS = ['flower_pink', 'flower_yellow', 'flower_white'];

export function newSample() { return { cell: 0, off: 0, alt: null, grout: null, grass: null }; }

/** pat 是材质的图案定义；seed 区分不同材质；(x,y,z) 世界坐标；(nx,ny,nz) 法线。 */
export function samplePattern(pat, seed, x, y, z, nx, ny, nz, out) {
  out.cell = 0; out.off = 0; out.alt = null; out.grout = null; out.grass = null;
  if (!pat) return out;
  const ax = Math.abs(nx), ay = Math.abs(ny), az = Math.abs(nz);
  // 面内坐标：朝上的面用 (x, y)，朝 x 的面用 (y, z)，朝 y 的面用 (x, z)
  let u, v, plane;
  if (az >= ax && az >= ay) { u = x; v = y; plane = 0; } else if (ax >= ay) { u = y; v = z; plane = 1; } else { u = x; v = z; plane = 2; }
  switch (pat.t) {
    case 'tiles': case 'bricks': case 'blocks': {
      const w = pat.w, h = pat.h;
      const row = Math.floor(v / h);
      const stagger = pat.t !== 'tiles' || pat.stagger ? (row & 1) * 0.5 : 0;
      const col = Math.floor(u / w + stagger);
      out.cell = (hash(col, row, plane, seed) | 1) >>> 0;
      out.off = (rnd(col, row, plane, seed + 1) - 0.5) * (pat.amp ?? (pat.t === 'tiles' ? 0.45 : 0.6));
      if (pat.t === 'blocks') out.off += (rnd(Math.floor(u * 14), Math.floor(v * 14), plane, seed + 2) - 0.5) * 0.35;
      out.grout = pat.mortar || null;
      return out;
    }
    case 'planks': {
      // 板沿 x 铺；along: 'y' 时朝上的面改成沿 y 铺（房间地板顺着进深）
      if (pat.along === 'y' && plane === 0) [u, v] = [v, u];
      const row = Math.floor(v / pat.h);
      const shift = rnd(row, 0, plane, seed + 3);
      const col = Math.floor(u / pat.w + shift);
      out.cell = (hash(col, row, plane, seed) | 1) >>> 0;
      out.off = (rnd(col, row, plane, seed + 1) - 0.5) * 0.55 + (noise2(u * 5, v * 30, seed) - 0.5) * 0.35;
      return out;
    }
    case 'rows': {
      // 瓦：一排一排平行于屋脊。坡面朝 x 就按 x 分排，朝 y 就按 y 分排
      const across = ax > ay ? x : y, along = ax > ay ? y : x;
      const row = Math.floor(across / pat.h);
      const col = Math.floor(along / (pat.h * 1.7) + (row & 1) * 0.5);
      out.cell = (hash(col, row, 7, seed) | 1) >>> 0;
      out.off = (rnd(col, row, 7, seed + 1) - 0.5) * 0.5;
      return out;
    }
    case 'bands': {
      if (plane === 0) return out;
      const row = Math.floor(z / pat.h);
      out.cell = (hash(row, 0, plane, seed) | 1) >>> 0;
      out.off = (rnd(row, 0, plane, seed + 1) - 0.5) * 0.2;
      return out;
    }
    case 'stripes': {
      if (Math.floor(u / pat.w) & 1) out.alt = pat.alt;
      return out;
    }
    case 'rock': {
      // 天然岩石：大块的深浅（三维噪声）、细一点的颗粒、稀疏的裂缝；立面上再带一点层理。不分块，免得像砌的墙
      out.off = (noise3(x * 0.7, y * 0.7, z * 0.7, seed) - 0.5) * 1.5 + (noise3(x * 3, y * 3, z * 3, seed + 7) - 0.5) * 0.55;
      if (Math.abs(noise3(x * 1.3, y * 1.3, z * 0.8, seed + 13) - 0.5) < 0.022) out.off -= 1.1;
      if (plane !== 0) {
        const layer = z + noise2(u * 0.5, z * 0.4, seed + 3) * 0.42;
        out.off += (noise2(u * 0.44, layer * 4.2, seed + 9) - 0.5) * 1.08;
        if (frac(layer * 2.5) < 0.1) out.off -= 0.58;
      }
      return out;
    }
    case 'sand': {
      const drift = noise2(u * 0.68, v * 0.8, seed) + 0.15 * noise2(u * 2.1, v * 3.8, seed + 4);
      const ripple = frac(v * 3.2 + u * 0.82 + drift * 1.4);
      out.off = (drift - 0.56) * 0.62 + (ripple < 0.14 ? -0.31 : ripple < 0.3 ? 0.26 : 0)
        + (rnd(Math.floor(u * 16), Math.floor(v * 16), plane, seed) - 0.5) * 0.32;
      return out;
    }
    case 'speckle': {
      const a = pat.amp ?? 0.4;
      out.off = (noise2(u * 6, v * 6, seed) - 0.5) * a + (rnd(Math.floor(u * 12), Math.floor(v * 12), plane, seed) - 0.5) * a * 0.9;
      return out;
    }
    case 'strata': {
      const bed = z + 0.34 * noise2(u * 0.43, z * 0.7, seed) + 0.05 * noise2(u * 2.5, z * 2, seed + 3);
      const band = frac(bed * 3.6);
      out.off = (noise2(u * 0.48, bed * 5.4, seed + 5) - 0.5) * 1.28
        + (band < 0.13 ? -0.48 : band < 0.27 ? 0.28 : 0)
        + (rnd(Math.floor(u * 16), Math.floor(z * 16), plane, seed) - 0.5) * 0.54;
      return out;
    }
    case 'grass': {
      const fx = Math.floor(x * 10), fy = Math.floor(y * 10);
      const patch = noise2(x * 0.54, y * 0.54, seed + 9);
      out.off = (patch - 0.5) * 1.44 + (noise2(x * 1.9, y * 1.9, seed) - 0.5) * 0.84 + (rnd(fx, fy, 0, seed) - 0.5) * 0.48;
      // 草里零星几朵花；花毯（pat.flowers 给了）是密的、只用 pat.palette 里的颜色
      const pal = pat.palette || FLOWERS;
      if (rnd(fx, fy, 1, seed) < (pat.flowers ?? 0.007)) out.alt = pal[hash(fx, fy, 2, seed) % pal.length];
      return out;
    }
    case 'leaves': {
      out.off = (rnd(Math.floor(x * 9), Math.floor(y * 9), Math.floor(z * 9), seed) - 0.5) * 1.15;
      return out;
    }
    case 'snow': {
      out.off = (noise2(x * 0.7, y * 0.7, seed) - 0.5) * 0.4 + (rnd(Math.floor(x * 10), Math.floor(y * 10), 0, seed) - 0.5) * 0.18;
      return out;
    }
    case 'water': {
      out.off = (noise2(x * 0.9, y * 2.4, seed) - 0.5) * 1.2;
      if (rnd(Math.floor(x * 8), Math.floor(y * 8), 3, seed) < 0.035) out.off += 1.4;
      return out;
    }
    case 'glass': {
      const f = frac((u * 0.7 + v) / 1.3);
      out.off = f < 0.16 ? 0.9 : f < 0.24 ? 0.4 : -0.1;
      return out;
    }
    case 'mountain': {
      // 平缓、高处积雪，陡坡露岩石（宣传版 mountain_mat 的同一条规则）
      const alt = Math.max(0, Math.min(1, (z - (pat.z0 ?? 0)) / (pat.peak ?? 6)));
      const fac = 0.62 * nz + 0.42 * alt + (noise3(x * 1.4, y * 1.4, z * 1.4, seed) - 0.5) * 0.55;
      if (fac > 0.56) {
        out.alt = pat.snow;
        out.off = (noise2(x * 0.7, y * 0.7, seed) - 0.5) * 0.4;
        return out;
      }
      samplePattern(ROCK, seed + 11, x, y, z, nx, ny, nz, out);
      out.alt = pat.rock;
      return out;
    }
    case 'terrain': {
      // 一整片地：由摆放给的函数按位置挑材质（街镇铺地、草、雪、岩石……），再用那种材质自己的图案
      const id = pat.fn(x, y, z, nx, ny, nz);
      const def = pat.lookup(id);
      samplePattern(def.pat, seed + (id.length * 131), x, y, z, nx, ny, nz, out);
      // A 按像素画花，B 在草地底色上另外画，避免一朵花被拉到整个三角形上。
      if (def.pat?.t === 'grass') out.grass = def;
      if (!out.alt) out.alt = id;
      return out;
    }
    case 'falls': {
      // 瀑布：竖着的水流条纹，偶尔一道白
      out.off = (rnd(Math.floor(u * 9), 0, plane, seed) - 0.5) * 1.2 + (noise2(u * 3, z * 1.2, seed) - 0.5) * 0.6;
      if (rnd(Math.floor(u * 9), Math.floor(z * 3), plane, seed + 1) < 0.08) out.off += 1.2;
      return out;
    }
    case 'mask': {
      const dx = x - pat.o[0], dy = y - pat.o[1];
      const uu = (dx * pat.U[0] + dy * pat.U[1]) / pat.lu, vv = (z - pat.o[2]) / pat.lv;
      if (uu >= 0 && uu < 1 && vv >= 0 && vv < 1) {
        const m = pat.mask, mx = Math.floor(uu * m.w), my = Math.floor((1 - vv) * m.h);
        if (m.data[my * m.w + mx]) out.alt = pat.alt;
      }
      return out;
    }
    default:
      return out;
  }
}

const ROCK = { t: 'rock' };
