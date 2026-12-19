// A：代码逐格画。不用显卡，也不用 three.js：普通 JavaScript 把三角形一格一格画进 480×400 的格子，
// 每一格涂哪种颜色按规则定。规则大多借自 Pixel Plays（MIT，版权归 Amir Mushich，见本目录 NOTICE）：
//   - 每种材质五档色阶，暗部往紫偏，亮部往暖黄偏；档与档之间用 4×4 Bayer 抖色
//   - 小物件平涂不抖色，大块地面抖得更开
//   - 物体在地面上压出一圈深色轮廓，盖在别的物体上时左上沿一道暖边
// 和 Pixel Plays 不同的地方：投影用真算的阴影图（任何形状都对），砖缝、板缝按格子边界画，永远一像素宽。
// 在浏览器和 Node 里都能跑，不依赖任何库。
import { BG, MATERIALS, WARM, hexToRgb, rampOf } from '../core/materials.js';
import { newSample, samplePattern } from '../core/patterns.js';
import { hashString } from '../core/rng.js';

const SQ = Math.SQRT1_2;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
const norm = (v) => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };

/** 固定视角：镜头在右前方、水平转 45°，俯角 30°（2:1 的像素线）。太阳和宣传版一样，从左前方低低地照过来。 */
export const VIEW = { elev: 30, sun: norm([-0.522, -0.668, 0.53]) };

export const pack = (r, g, b) => ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;

/** 屏幕正中对应的世界点和像素原点。A、B 用同一套，两边每个点落在同一个像素上。 */
export function frame(scene, occluders, W, H, S, elev = VIEW.elev, angle = 0, center = null) {
  const c = Math.cos(angle * Math.PI / 180), s = Math.sin(angle * Math.PI / 180);
  const se = Math.sin((elev * Math.PI) / 180), ce = Math.cos((elev * Math.PI) / 180);
  let u0 = Infinity, u1 = -Infinity, q0 = Infinity, q1 = -Infinity;
  const { pos, mat, materials } = scene;
  for (let t = 0; t < scene.count; t++) {
    if (materials[mat[t]].bg) continue;
    for (let v = 0; v < 3; v++) {
      const i = (t * 3 + v) * 3, x = pos[i], y = pos[i + 1], z = pos[i + 2];
      const a = (x + y) * SQ, b = (x - y) * SQ;
      const u = a * c - b * s, q = (a * s + b * c) * se - z * ce;
      if (u < u0) u0 = u; if (u > u1) u1 = u; if (q < q0) q0 = q; if (q > q1) q1 = q;
    }
  }
  // 对话小图可以直接取物件的正面，不改变模型坐标、纹理方向和场景指纹。
  let u = (u0 + u1) / 2, q = (q0 + q1) / 2;
  if (center) {
    const [x, y, z] = center, a = (x + y) * SQ, b = (x - y) * SQ;
    u = a * c - b * s; q = (a * s + b * c) * se - z * ce;
  }
  const OX = Math.round(W / 2 - u * S), OY = Math.round(H / 2 - q * S);
  // 屏幕正中那条视线上、深度为 0 的世界点（给 B 的镜头对准用）
  const uc = (W / 2 - OX) / S, qc = (H / 2 - OY) / S, vd = qc * se, z = -qc * ce;
  const a = uc * c + vd * s, b = vd * c - uc * s;
  return { OX, OY, S, W, H, se, ce, target: [(a + b) * SQ, (a - b) * SQ, z], extent: [u1 - u0, q1 - q0] };
}

function raster(n, X, Y, D, W, H, depth, ids, skip) {
  for (let t = 0; t < n; t++) {
    if (skip && skip[t]) continue;
    const i0 = t * 3, i1 = i0 + 1, i2 = i0 + 2;
    const x0 = X[i0], y0 = Y[i0], x1 = X[i1], y1 = Y[i1], x2 = X[i2], y2 = Y[i2];
    const area = (x1 - x0) * (y2 - y0) - (y1 - y0) * (x2 - x0);
    if (area > -1e-9 && area < 1e-9) continue;
    const minX = Math.max(0, Math.floor(Math.min(x0, x1, x2))), maxX = Math.min(W - 1, Math.ceil(Math.max(x0, x1, x2)));
    const minY = Math.max(0, Math.floor(Math.min(y0, y1, y2))), maxY = Math.min(H - 1, Math.ceil(Math.max(y0, y1, y2)));
    if (minX > maxX || minY > maxY) continue;
    const inv = 1 / area, d0 = D[i0], d1 = D[i1], d2 = D[i2];
    for (let py = minY; py <= maxY; py++) {
      const cy = py + 0.5;
      for (let px = minX; px <= maxX; px++) {
        const cx = px + 0.5;
        const w0 = ((x2 - x1) * (cy - y1) - (y2 - y1) * (cx - x1)) * inv;
        if (w0 < -1e-7) continue;
        const w1 = ((x0 - x2) * (cy - y2) - (y0 - y2) * (cx - x2)) * inv;
        if (w1 < -1e-7) continue;
        const w2 = 1 - w0 - w1;
        if (w2 < -1e-7) continue;
        const d = w0 * d0 + w1 * d1 + w2 * d2, k = py * W + px;
        if (d > depth[k]) { depth[k] = d; if (ids) ids[k] = t; }
      }
    }
  }
}

/**
 * scene：Builder.finish() 的结果；occluders：投影物的包围盒。
 * 返回 { pixels: Uint32Array（RGBA），W, H, frame, ms }。
 */
export function renderA(scene, occluders, { W = 480, H = 400, S = 12, sun = VIEW.sun, triangleIds = null, angle = 0, elev, center } = {}) {
  const t0 = performance.now(), ms = {};
  const F = frame(scene, occluders, W, H, S, elev, angle, center);
  const cos = Math.cos(angle * Math.PI / 180), sin = Math.sin(angle * Math.PI / 180);
  const { OX, OY, se, ce } = F;
  const { pos, nrm, mat, obj, materials, count } = scene;
  const nV = count * 3;
  // ---------------------------------------------------------------- 材质表
  const byId = new Map(Object.entries(MATERIALS));
  for (const m of materials) byId.set(m.id, m);
  const colorIds = [], colorIndex = new Map(), RAMP = [];
  const colorOf = (id) => {
    let i = colorIndex.get(id);
    if (i !== undefined) return i;
    const def = byId.get(id);
    if (!def) throw new Error(`没有这种材质：${id}`);
    i = colorIds.length; colorIds.push(def); colorIndex.set(id, i);
    for (const c of rampOf(hexToRgb(def.c))) RAMP.push(pack(c[0], c[1], c[2]));
    return i;
  };
  const M = materials.map((m) => ({ def: m, color: colorOf(m.id), seed: hashString(m.id) % 9973, grout: m.pat?.mortar ? colorOf(m.pat.mortar) : -1 }));
  const isBgTri = new Uint8Array(count);
  for (let t = 0; t < count; t++) isBgTri[t] = materials[mat[t]].bg ? 1 : 0;
  // ---------------------------------------------------------------- 投影到屏幕
  const X = new Float32Array(nV), Y = new Float32Array(nV), Dp = new Float32Array(nV);
  for (let v = 0; v < nV; v++) {
    const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2];
    const a = (x + y) * SQ, b = (x - y) * SQ, vd = a * sin + b * cos;
    X[v] = OX + (a * cos - b * sin) * S; Y[v] = OY + (vd * se - z * ce) * S; Dp[v] = vd * ce + z * se;
  }
  // ---------------------------------------------------------------- 阴影图（从太阳看过去的深度）
  const f = sun, r = norm([-f[1], f[0], 0]), up = [f[1] * r[2] - f[2] * r[1], f[2] * r[0] - f[0] * r[2], f[0] * r[1] - f[1] * r[0]];
  let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
  const LA = new Float32Array(nV), LB = new Float32Array(nV), LC = new Float32Array(nV);
  for (let v = 0; v < nV; v++) {
    const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2];
    LA[v] = x * r[0] + y * r[1] + z * r[2]; LB[v] = x * up[0] + y * up[1] + z * up[2]; LC[v] = x * f[0] + y * f[1] + z * f[2];
    if (isBgTri[(v / 3) | 0]) continue;
    if (LA[v] < a0) a0 = LA[v]; if (LA[v] > a1) a1 = LA[v]; if (LB[v] < b0) b0 = LB[v]; if (LB[v] > b1) b1 = LB[v];
  }
  const SM = 1024, sScale = (SM - 4) / Math.max(a1 - a0, b1 - b0);
  for (let v = 0; v < nV; v++) { LA[v] = 2 + (LA[v] - a0) * sScale; LB[v] = 2 + (b1 - LB[v]) * sScale; }
  const shadow = new Float32Array(SM * SM).fill(-Infinity);
  raster(count, LA, LB, LC, SM, SM, shadow, null, isBgTri);
  ms.shadow = performance.now() - t0;
  const sunlit = (x, y, z) => {   // 五个点取平均，边上一圈是半影，再交给抖色
    const la = 2 + (x * r[0] + y * r[1] + z * r[2] - a0) * sScale, lb = 2 + (b1 - (x * up[0] + y * up[1] + z * up[2])) * sScale;
    const lc = x * f[0] + y * f[1] + z * f[2] + 0.05, R = 0.07 * sScale;
    let lit = 0;
    for (const [du, dv] of [[0, 0], [R, 0], [-R, 0], [0, R], [0, -R]]) {
      const sx = Math.floor(la + du), sy = Math.floor(lb + dv);
      if (sx < 0 || sy < 0 || sx >= SM || sy >= SM || shadow[sy * SM + sx] <= lc) lit++;
    }
    return lit / 5;
  };
  // ---------------------------------------------------------------- 画进格子
  const N = W * H;
  const depth = new Float32Array(N).fill(-Infinity), ids = (triangleIds ?? new Int32Array(N)).fill(-1);
  raster(count, X, Y, Dp, W, H, depth, ids, null);
  ms.raster = performance.now() - t0 - ms.shadow;
  // ---------------------------------------------------------------- 第一遍：每格的光、图案
  const LV = new Float32Array(N), CM = new Int32Array(N).fill(-1), CELL = new Uint32Array(N), GR = new Int32Array(N).fill(-1);
  const PX = new Float32Array(N), PY = new Float32Array(N), PZ = new Float32Array(N), NZ = new Float32Array(N);
  const FLAG = new Uint8Array(N);   // 1 地面，2 小物件，4 发光，8 背景板
  const smp = newSample();
  const [Lx, Ly, Lz] = sun;
  for (let k = 0; k < N; k++) {
    const t = ids[k];
    if (t < 0) continue;
    const i0 = t * 3, i1 = i0 + 1, i2 = i0 + 2;
    const cx = (k % W) + 0.5, cy = ((k / W) | 0) + 0.5;
    const x0 = X[i0], y0 = Y[i0], x1 = X[i1], y1 = Y[i1], x2 = X[i2], y2 = Y[i2];
    const inv = 1 / ((x1 - x0) * (y2 - y0) - (y1 - y0) * (x2 - x0));
    const w0 = ((x2 - x1) * (cy - y1) - (y2 - y1) * (cx - x1)) * inv, w1 = ((x0 - x2) * (cy - y2) - (y0 - y2) * (cx - x2)) * inv, w2 = 1 - w0 - w1;
    const p0 = i0 * 3, p1 = i1 * 3, p2 = i2 * 3;
    const px = w0 * pos[p0] + w1 * pos[p1] + w2 * pos[p2], py = w0 * pos[p0 + 1] + w1 * pos[p1 + 1] + w2 * pos[p2 + 1], pz = w0 * pos[p0 + 2] + w1 * pos[p1 + 2] + w2 * pos[p2 + 2];
    let nx = w0 * nrm[p0] + w1 * nrm[p1] + w2 * nrm[p2], ny = w0 * nrm[p0 + 1] + w1 * nrm[p1 + 1] + w2 * nrm[p2 + 1], nz = w0 * nrm[p0 + 2] + w1 * nrm[p1 + 2] + w2 * nrm[p2 + 2];
    const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
    PX[k] = px; PY[k] = py; PZ[k] = pz; NZ[k] = nz;
    const m = M[mat[t]], def = m.def;
    if (def.bg) { FLAG[k] = 9; CM[k] = m.color; LV[k] = sunlit(px, py, pz); continue; }
    samplePattern(def.pat, m.seed, px, py, pz, nx, ny, nz, smp);
    const cdef = smp.alt ? byId.get(smp.alt) : def;
    CM[k] = smp.alt ? colorOf(smp.alt) : m.color;
    CELL[k] = smp.cell; GR[k] = smp.grout ? colorOf(smp.grout) : -1;
    FLAG[k] = (cdef.ground ? 1 : 0) | (cdef.figure ? 2 : 0) | (cdef.emissive ? 4 : 0);
    if (cdef.emissive) { LV[k] = 3.45 + smp.off * 0.5; continue; }
    const lam = nx * Lx + ny * Ly + nz * Lz;
    const sh = lam > 0 ? sunlit(px + nx * 0.06, py + ny * 0.06, pz + nz * 0.06) : 0;
    LV[k] = 1.4 + 1.0 * Math.max(0, nz) + 1.85 * Math.max(0, lam) * sh + smp.off;
  }
  ms.shade = performance.now() - t0 - ms.shadow - ms.raster;
  // ---------------------------------------------------------------- 第二遍：缝、接触阴影、量化成色阶
  const out = new Uint32Array(N);
  const bg = hexToRgb(BG), bgLit = pack(...bg), bgShade = pack(Math.round(bg[0] * 0.86), Math.round(bg[1] * 0.85), Math.round(bg[2] * 0.92));
  const AO = [[-3, 0], [3, 0], [0, -3], [0, 3], [-2, -2], [2, -2], [-2, 2], [2, 2], [-5, -2], [5, -2], [0, -5], [-5, 1], [5, 1]];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const k = y * W + x;
    if (ids[k] < 0) { out[k] = bgLit; continue; }
    const th = BAYER[(y & 3) * 4 + (x & 3)];
    if (FLAG[k] & 8) { out[k] = LV[k] > th * 0.9 + 0.05 ? bgLit : bgShade; continue; }
    let level = LV[k], cm = CM[k];
    const c = CELL[k];
    if (c) {
      const l = x > 0 ? k - 1 : -1, u = y > 0 ? k - W : -1;
      const edge = (l >= 0 && CM[l] === cm && CELL[l] && CELL[l] !== c) || (u >= 0 && CM[u] === cm && CELL[u] && CELL[u] !== c);
      if (edge) { if (GR[k] >= 0) cm = GR[k]; else level -= 1.0; }
    }
    if (NZ[k] > 0.55 && !(FLAG[k] & 4)) {
      let hits = 0;
      for (const [dx, dy] of AO) {
        const qx = x + dx, qy = y + dy;
        if (qx < 0 || qy < 0 || qx >= W || qy >= H) continue;
        const q = qy * W + qx;
        if (ids[q] < 0 || FLAG[q] & 8) continue;
        if (PZ[q] - PZ[k] > 0.2 && Math.hypot(PX[q] - PX[k], PY[q] - PY[k]) < 1.2) hits++;
      }
      level -= Math.min(hits, 7) * 0.2;
    }
    const fig = FLAG[k] & 2, spread = fig ? 0 : FLAG[k] & 1 ? 0.9 : 0.72;
    let idx = Math.floor(level + (th - 0.5) * spread);
    idx = idx < (fig ? 1 : 0) ? (fig ? 1 : 0) : idx > 4 ? 4 : idx;
    out[k] = RAMP[cm * 5 + idx];
  }
  // ---------------------------------------------------------------- 第三遍：轮廓（Pixel Plays 的描边规则）
  const tint = (k, rr, gg, bb) => { const p = out[k]; out[k] = pack(Math.round((p & 255) * rr), Math.round(((p >> 8) & 255) * gg), Math.round(((p >> 16) & 255) * bb)); };
  const warm = (k, s) => { const p = out[k]; out[k] = pack(Math.round((p & 255) + (WARM[0] - (p & 255)) * s), Math.round(((p >> 8) & 255) + (WARM[1] - ((p >> 8) & 255)) * s), Math.round(((p >> 16) & 255) + (WARM[2] - ((p >> 16) & 255)) * s * 0.75)); };
  const EDGE = 0.4, mark = new Uint8Array(N);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const k = y * W + x;
    if (ids[k] < 0 || FLAG[k] & 8 || FLAG[k] & 1) continue;
    const d = depth[k];
    const ground = (q) => ids[q] >= 0 && FLAG[q] & 1 && depth[q] < d - 0.3;
    if (ground(k - W) || ground(k + W) || ground(k - 1) || ground(k + 1)) { mark[k] = 1; continue; }
    if (depth[k - W] < d - EDGE - 0.15 || depth[k - 1] < d - EDGE) mark[k] = 2;
    else if (depth[k + 1] > d + EDGE || depth[k + W] > d + EDGE + 0.15) mark[k] = 3;
  }
  for (let k = 0; k < N; k++) {
    if (mark[k] === 1) tint(k, 0.68, 0.66, 0.76);
    else if (mark[k] === 2) warm(k, 0.3);
    else if (mark[k] === 3) tint(k, 0.74, 0.72, 0.82);
  }
  ms.total = performance.now() - t0;
  ms.post = ms.total - ms.shadow - ms.raster - ms.shade;
  return { pixels: out, W, H, frame: F, ms, triangles: count };
}

export function fnv(u32) {
  let h = 0x811c9dc5;
  for (let i = 0; i < u32.length; i++) { h ^= u32[i]; h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}
