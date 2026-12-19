/*!
Adapted from Little City, https://github.com/yaoderek/littlecity.io
Revision 687cfec8f49414cb1d8a67d303015a98129e5aed
src/render/shaders/{composite,surface}.ts, src/render/index.ts, src/style/{look,palette}.ts
Orthographic ink, surface shading, water strokes, paper grain and pen noise.
Modified for Fangcun's scene data, animation loop and camera.

MIT License

Copyright (c) 2026 Derek Yao and contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
// 仅移植 Little City 的正交日景画法。方寸负责场景、光、投影、相机和循环时间。
// 上游的文件、版本和完整许可随这个模块一起进入离线包。
import * as THREE from 'three';

// index.ts 里固定的三维笔触噪声表。坐标落在物体表面，移动镜头时墨线不会在纸上滑动。
export function penNoise() {
  const noiseData = new Uint8Array(32 * 32 * 32 * 4);
  for (let i = 0, h = 0x2545f491; i < noiseData.length; i++) {
    h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
    h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
    noiseData[i] = (h ^ (h >>> 15)) & 255;
  }
  const noiseTex = new THREE.Data3DTexture(noiseData, 32, 32, 32);
  noiseTex.format = THREE.RGBAFormat;
  noiseTex.minFilter = noiseTex.magFilter = THREE.LinearFilter;
  noiseTex.wrapS = noiseTex.wrapT = noiseTex.wrapR = THREE.RepeatWrapping;
  noiseTex.unpackAlignment = 1;
  noiseTex.needsUpdate = true;
  return noiseTex;
}

// 同一套运算分别用于表面的排线、海面短笔和最后的纸张颗粒。
const noise = `
float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h1(i), h1(i + vec2(1.0, 0.0)), f.x), mix(h1(i + vec2(0.0, 1.0)), h1(i + vec2(1.0, 1.0)), f.x), f.y); }`;

// surface.ts。局部色和投影由方寸供给，排线间距按屏幕像素计算。
export const pencil = `
${noise}
uniform vec3 uLight;
uniform float uCss;
#define CSS uCss
const float uHatchSpacing = 5.5, uHatch = 0.55;
float toneOf(vec3 n){
  float d = dot(n, uLight);
  return d > 0.75 ? 1.0 : (d > 0.35 ? 0.9 : (d > -0.1 ? 0.79 : (d > -0.42 ? 0.71 : 0.66)));
}
vec3 shade(vec3 c, float s){
  return c * s * mix(vec3(1.0), vec3(0.93, 0.92, 1.06), (1.0 - s) * 3.0);
}
float hatchLayer(vec2 p, vec2 dir, float seed){
  float lod = log2(max(CSS, 1.0) / 32.0);
  float o = floor(lod), fr = lod - o, scr = exp2(fr);
  vec2 q = p * (32.0 * exp2(o) / uHatchSpacing);
  float hv = dot(q, vec2(-dir.y, dir.x)) + (mix(n2(q * 0.16 + seed), n2(q * 0.32 + seed), fr) - 0.5) * 1.1 / scr;
  float ha = dot(q, dir);
  float d = abs(fract(hv) - 0.5);
  float stroke = 1.0 - smoothstep(0.14 / scr, 0.36 / scr, d);
  float between = (1.0 - smoothstep(0.14 / scr, 0.36 / scr, 0.5 - d)) * smoothstep(0.1, 0.9, fr);
  float lifted = mix(n2(vec2(hv * 0.9 + seed, ha * 0.2)), n2(vec2(hv * 1.8 + seed, ha * 0.4)), fr);
  return max(stroke, between) * smoothstep(0.3, 0.62, lifted);
}
vec3 graphite(vec3 col, vec3 n, vec3 vW, vec2 vId, float s) {
  vec2 tang = normalize(vec2(-n.z, n.x) + vec2(0.00001, 0.0));
  bool flatish = abs(n.y) > 0.7;
  vec2 hp = flatish ? vW.xz : vec2(dot(vW.xz, tang), vW.y);
  float ang = (flatish ? 0.35 : 0.95) + (h1(vId * 91.7) - 0.5) * 0.4;
  vec2 hd = vec2(cos(ang), sin(ang));
  float depth = s > 0.95 ? 0.22 : (s > 0.85 ? 0.5 : (s > 0.75 ? 0.8 : 1.0));
  float amount = hatchLayer(hp, hd, 0.0) * depth;
  if (s < 0.75) {
    amount = max(amount, hatchLayer(hp / 1.3, vec2(-hd.y, hd.x), 9.0) * 0.6);
  }
  col *= 1.0 - uHatch * amount * 0.17;
  return col;
}`;

// 波纹用方寸传来的 18 秒相位和整数倍频率。把反向 smoothstep 展开，避免驱动间的差异。
export const waves = `
${noise}
uniform float uTime;
uniform float uCss;
float waveMarks(vec2 p, vec2 r, float C, float j, float seed, float lenA, float lenB, float taper,
                float wFreq, float wAmp, float wSpeed, float lifeSpeed, float keep, float w, float fw){
  vec2 id = floor(p / C);
  float rr = h1(id + seed);
  if (rr < keep) return 0.0;
  vec2 d = p - (id + 0.5) * C - (vec2(h1(id + seed + 1.7), h1(id + seed + 5.3)) - 0.5) * 2.0 * j;
  vec2 lp = vec2(dot(d, r), dot(d, vec2(-r.y, r.x)));
  float len = lenA + rr * lenB;
  float phase = mod(uTime, 18.0) * (PI2 / 18.0);
  float wav = sin(lp.x * wFreq + rr * 6.0 + phase * wSpeed) * wAmp;
  float life = 0.5 + 0.5 * sin(phase * lifeSpeed + rr * 40.0);
  return (1.0 - smoothstep(w - fw, w + fw, abs(lp.y - wav))) * (1.0 - smoothstep(len - taper, len, abs(lp.x))) * smoothstep(0.25, 0.7, life);
}
vec3 watercolour(vec3 vW, vec3 n, vec3 base, float crest) {
  vec2 r2 = normalize(vec2(viewMatrix[0][0], viewMatrix[2][0]));
  float fwq = fwidth(dot(vW.xz, vec2(-r2.y, r2.x))) * 1.2;
  float face = step(0.5, n.y), close = smoothstep(24., 61., uCss);
  vec2 drift = 0.19 * vec2(cos(mod(uTime, 18.) * PI2 / 18.), sin(mod(uTime, 18.) * PI2 / 18.));
  float marks = 0.0;
  if (close > 0.0) marks += close * 0.85 * waveMarks(vW.xz - drift, r2, 0.55, 0.1, 0.0, 0.11, 0.08, 0.05, 26.0, 0.014, 4., 2., 0.45, 0.011, fwq);
  if (close < 1.0) marks += (1.0 - close) * 0.7 * waveMarks(vW.xz - drift * 1.7, r2, 1.9, 0.12, 31.0, 0.4, 0.4, 0.2, 5.5, 0.05, 3., 1., 0.34, max(0.03, 0.75 / uCss), fwq);
  vec3 sea = mix(vec3(.238,.468,.745), vec3(.373,.628,.871), face);
  return mix(sea * .85 + base * .15 + crest * .35, vec3(.98), marks * face);
}`;

// composite.ts 的正交分支。画在纸上的线分三种，外轮廓看深度跳变，接缝看墨线编号，折痕看表面朝向。
// 半透明海水保留海底的深度，蓝色水面使用保留的编号，避免把海底小石子的轮廓勾到水上。
export const composite = `
varying vec2 vUv;
uniform float uSink, uDesk;
uniform vec4 uMeteo;
uniform sampler2D tColor, tId;
uniform highp sampler2D tDepth;
uniform highp sampler3D tNoise;
uniform vec2 uOut;
uniform vec3 uEye, uRight, uUp, uForward, uWeights;
uniform float uNear, uDepthRange, uCss, uPR, uThick, uInner;
const float uDepthT = .07, uWobble = 1.0;
const vec3 uInk = vec3(58.,47.,42.) / 255.;
const vec3 sheet = vec3(247.,239.,219.) / 255.;
${noise}
vec3 toLinear(vec3 c){ return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c)); }
vec3 toSrgb(vec3 c){ c = max(c, vec3(0.0)); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c)); }
vec4 n3(vec3 p){
  vec3 i = floor(p), f = p - i;
  return texture(tNoise, (i + f * f * (3.0 - 2.0 * f) + 0.5) / 32.0);
}

vec4 penAt(vec2 uv, float t){
  vec2 r = 2.0 * uPR / uOut;
  float d = texture(tDepth, uv).x;
  d = min(d, min(texture(tDepth, uv + vec2(r.x, 0.0)).x, texture(tDepth, uv - vec2(r.x, 0.0)).x));
  d = min(d, min(texture(tDepth, uv + vec2(0.0, r.y)).x, texture(tDepth, uv - vec2(0.0, r.y)).x));

  vec2 ndc = uv * 2.0 - 1.0;
  vec3 p = uEye + uRight * ndc.x + uUp * ndc.y + uForward * (uNear + d * uDepthRange) + t;
  float lod = log2(max(uCss, 1e-3));

  float o = floor(lod), fr = lod - o, s = exp2(o);
  vec2 slow = mix(n3(p * s * 0.04 + 41.0).zw, n3(p * s * 0.08 + 41.0).zw, fr);
  vec2 wob = mix(n3(p * s * 0.21).xy, n3(p * s * 0.42).xy, fr);
  return vec4(wob - 0.5, slow);

}

vec3 decN(vec4 s){ vec2 xy = s.xy * 2.0 - 1.0; return vec3(xy, sqrt(max(0.0, 1.0 - dot(xy, xy)))); }

// 雾脚和水帘压在空白上时，相邻的纸面像素同样不能勾轮廓。
bool fades(vec4 id) { return id.w > .99 && abs(id.z-.33) < .012; }
float surfaceEdgeAt(vec2 uv, vec2 px){
  vec4 s0 = texture(tId, uv);
  vec3 n0 = decN(s0);
  vec2 ox = vec2(px.x * uInner, 0.0), oy = vec2(0.0, px.y * uInner);
  vec4 sa = texture(tId, uv + ox), sb = texture(tId, uv - ox), sc = texture(tId, uv + oy), sd = texture(tId, uv - oy);
  if (fades(s0) || fades(sa) || fades(sb) || fades(sc) || fades(sd)) return 0.;
  float eId = step(0.5 / 255.0, abs(sa.z - s0.z) + abs(sa.w - s0.w));
  eId = max(eId, step(0.5 / 255.0, abs(sb.z - s0.z) + abs(sb.w - s0.w)));
  eId = max(eId, step(0.5 / 255.0, abs(sc.z - s0.z) + abs(sc.w - s0.w)));
  eId = max(eId, step(0.5 / 255.0, abs(sd.z - s0.z) + abs(sd.w - s0.w)));
  float turn = min(min(dot(n0, decN(sa)), dot(n0, decN(sb))), min(dot(n0, decN(sc)), dot(n0, decN(sd))));
  float eN = 1.0 - smoothstep(0.8, 0.9, turn);
  return max(eId * uWeights.y, eN * uWeights.z);
}

float depthEdgeAt(vec2 uv, vec2 px){
  ivec2 size = textureSize(tDepth, 0);
  ivec2 o = min(max(ivec2(1), ivec2(px * vec2(size) + 0.5)), (size - 1) / 2);
  ivec2 c = clamp(ivec2(floor(uv * vec2(size))), o, size - 1 - o);
  float dm = texelFetch(tDepth, c, 0).x;
  float da = texelFetch(tDepth, c + ivec2(o.x, 0), 0).x, db = texelFetch(tDepth, c - ivec2(o.x, 0), 0).x;
  float dc = texelFetch(tDepth, c + ivec2(0, o.y), 0).x, dd = texelFetch(tDepth, c - ivec2(0, o.y), 0).x;
  float jump = max(abs(da + db - 2.0 * dm), abs(dc + dd - 2.0 * dm)) * uDepthRange;

  vec4 s0 = texture(tId, uv);
  float drawn = step(0.5 / 255.0, s0.z + s0.w) * (1.0 - step(0.999, s0.w));
  return smoothstep(uDepthT, uDepthT * 2.0, jump) * drawn * uWeights.x;
}

float edge(vec2 uv, float thick){
  vec2 px = thick * uPR * 0.5 / uOut;
  vec2 q = 0.5 / uOut;
  vec2 t1 = vec2(q.x, 0.5 * q.y), t2 = vec2(-0.5 * q.x, q.y), t3 = vec2(-q.x, -0.5 * q.y), t4 = vec2(0.5 * q.x, -q.y);
#ifdef FINE_DEPTH
  return 0.25 * (max(surfaceEdgeAt(uv + t1, px), depthEdgeAt(uv + t1, px)) + max(surfaceEdgeAt(uv + t2, px), depthEdgeAt(uv + t2, px))
               + max(surfaceEdgeAt(uv + t3, px), depthEdgeAt(uv + t3, px)) + max(surfaceEdgeAt(uv + t4, px), depthEdgeAt(uv + t4, px)));
#else
  float surf = 0.25 * (surfaceEdgeAt(uv + t1, px) + surfaceEdgeAt(uv + t2, px) + surfaceEdgeAt(uv + t3, px) + surfaceEdgeAt(uv + t4, px));
  float depth = 0.5 * (depthEdgeAt(uv + t1, px) + depthEdgeAt(uv + t3, px));
  return max(surf, depth);
#endif
}
void main() {
  vec2 fc = gl_FragCoord.xy / uPR;
  float steady = min(uWobble, 1.0);
  vec4 pen = penAt(vUv, 0.0);
  float thick = uThick;
  float weight = mix(1.0, 0.72 + 0.56 * pen.z, steady);
  float e = edge(vUv + pen.xy * uWobble * uPR / uOut, thick * weight);
  vec4 c0 = texture(tColor, vUv);
  vec4 sid = texture(tId, vUv);
  float bg = 1.0 - step(0.5 / 255.0, sid.z + sid.w);
  vec3 g = toSrgb(c0.rgb + toLinear(sheet) * (1.0 - c0.a));
  g = mix(g, sheet, .11 * (1.0 - bg));
  float dens = mix(1.0, 0.8 + 0.2 * pen.w, steady);
  g = mix(g, uInk, clamp(e * 1.07, 0.0, 1.0) * dens);

  // 岩层隐入纸面，远处不留一圈墨线。
  if (uSink > -50.) {
    float depth = texture(tDepth, vUv).x;
    vec2 ndc = vUv*2.-1.;
    vec3 p = uEye+uRight*ndc.x+uUp*ndc.y+uForward*(uNear+depth*uDepthRange);
    if (depth < .99999 && p.y < uSink+1.3) {
      float drift = .21*sin(p.x*1.62-p.z*.69) + .12*sin(p.z*4.56+p.x*5.4) + .19*cos(p.z*1.33+p.x*.83);
      float air = smoothstep(-.47, 3.63, uSink - p.y + drift);
      if (fades(sid)) g = mix(g, toSrgb(c0.rgb+toLinear(sheet)*(1.-c0.a)), air);
      bg = mix(bg, 1., air);
    }
  }
  float speck = h1(floor(fc)) - 0.5;
  float fibre = n2(vec2(fc.x * 0.08 + fc.y * 0.03, fc.y * 0.9 - fc.x * 0.25)) - 0.5;
  float mott = (n2(fc * 0.011) - 0.5) + 0.6 * (n2(fc * 0.032 + 5.0) - 0.5);
  float fleck = step(0.9965, h1(floor(fc * 0.5) + 3.1));
  float grain = speck * 0.05 + fibre * 0.04 + mott * 0.05 - fleck * 0.06;
  g += grain * mix(0.36, 1.0, bg);
  float damp = uMeteo.x + .28*uMeteo.y + .46*uMeteo.z + .6*uMeteo.w;
  g = mix(g, g*vec3(.791,.886,.964)+vec3(.032,.052,.059), damp*(.53+.47*bg));
  float opacity = 1.;
  if (uDesk > .5) {
    // 桌角也保留手绘的墨边。外面的纸只参与着色，不遮住桌面。
    float ink = clamp(e * dens, 0., 1.) * (1. - bg);
    opacity = max(c0.a, ink) * smoothstep(0., .135, vUv.y);
    if (c0.a < .003) opacity = 0.;
  }
  gl_FragColor = vec4(g, opacity);
}`;

// index.ts / look.ts。相机越近，轮廓比内部接缝越粗。全景小屏保留建筑轮廓，淡化细部。
export function penWidth(cu, css) {
  const near = Math.max(LOOK.inkFarPx + 1, LOOK.inkNearPx);
  const closeness = Math.min(1, Math.max(0, (css - LOOK.inkFarPx) / (near - LOOK.inkFarPx)));
  const beyond = Math.min(1, Math.max(0.3, css / Math.max(1, LOOK.inkFarPx)));
  const detail = (LOOK.inkDetailFar + (1 - LOOK.inkDetailFar) * closeness) * beyond;
  const outline = (LOOK.inkWidthFar + (LOOK.inkWidth - LOOK.inkWidthFar) * closeness) * Math.max(0.7, beyond);
  const ease = Math.min(1, Math.max(0, (closeness - 0.25) / 0.6));
  const inner = outline + (Math.min(outline, LOOK.inkWidthInner) - outline) * ease * ease * (3 - 2 * ease);
  cu.uThick.value = outline;
  cu.uInner.value = inner / Math.max(1e-3, outline);
  cu.uWeights.value.set(LOOK.inkSilhouette, LOOK.inkSeam * detail, LOOK.inkCrease * detail);
}
const LOOK = {
  inkWidth: 1.5, inkWidthInner: .85, inkWidthFar: .95, inkNearPx: 110, inkFarPx: 18,
  inkSilhouette: 1, inkSeam: .95, inkCrease: .8, inkDetailFar: .6,
};
