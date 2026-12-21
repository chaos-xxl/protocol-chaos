// B：three.js（r187，WebGL）实时光照加像素化。和 A 用同一堆积木、同一个镜头和太阳：
// 显卡按真实光照把场景画在 480×400 上（官方的 RenderPixelatedPass，带法线和深度描边），再整数倍放大。
// 砖缝、木纹这类图案用 A 的同一套图案函数生成贴图；雪山的雪和岩石按顶点着色。
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { RenderPixelatedPass } from 'three/addons/postprocessing/RenderPixelatedPass.js';
import { TessellateModifier } from 'three/addons/modifiers/TessellateModifier.js';
import { BG, MATERIALS, hexToRgb } from '../core/materials.js';
import { newSample, samplePattern } from '../core/patterns.js';
import { hashString } from '../core/rng.js';
import { VIEW, frame } from '../a/render.js';
import { loadWorld } from '../web/load.js';
import { addLife } from './life.js';
import { exchange } from './first.js';
import { arrival } from './arrival.js';
import { lodge } from './lodge.js';
import { pottery } from './pottery.js';
import { previewTouch } from './touch.js';
import { crownFlex } from './breeze.js';
import { LIVE, bindGrowth, growthPlan } from './grow.js';
import { ClayPass } from './light.js';
import { PaperPass } from './paper.js';
import { cover } from './ground.js';
import { makeSound } from './sound.js';
import { batches } from './features.js';
import { survey, rimView } from './edgeMap.js';
import { edges } from './edges.js';
import { weather } from './weather.js';
import { cameraView, gestures } from './view.js';
import { explore, previewPins } from './explore.js';

const params = new URLSearchParams(location.search);
const interactive = params.get('ui') !== '0';
const startStyle = params.get('style') || window.__fcDesk?.look || 'clay';
const startOnPaper = startStyle === 'paper', startSoft = startStyle === 'soft';
const grow = params.get('grow') === '1';
// 触屏、窄窗或高于两倍像素的屏幕自动减负。?lite=1 强制开启，?lite=0 可原地比较。
const mobile = navigator.maxTouchPoints > 0 || window.devicePixelRatio > 2 || matchMedia('(pointer: coarse), (max-width: 720px)').matches;
const lite = params.has('lite') ? params.get('lite') === '1' : mobile;
// ?sq=1：方形的画面（宣传页的循环视频用），上下多留出一点背景
const W = 480, H = params.get('sq') === '1' ? 480 : 400, S = 12, PX = 2;
const toThree = (x, y, z) => [x, z, -y];
const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

/** 图案 → 一张可以平铺的贴图（在图案自己的面内坐标里，周期 Lu × Lv 米）。 */
function patternTexture(def, byId) {
  const p = def.pat;
  if (!p || ['mask', 'mountain', 'terrain', 'glass'].includes(p.t)) return null;
  let Lu = 4, Lv = 4;
  if (['tiles', 'bricks', 'blocks'].includes(p.t)) { Lu = p.w * 4; Lv = p.h * 4; }
  if (p.t === 'planks') { Lu = p.w * 2; Lv = p.h * 8; }
  if (p.t === 'rows') { Lu = p.h * 1.7 * 4; Lv = p.h * 4; }
  if (p.t === 'stripes') { Lu = p.w * 2; Lv = 1; }
  if (p.t === 'bands') { Lu = 1; Lv = p.h * 4; }
  const TPU = 24, w = Math.max(8, Math.min(512, Math.round(Lu * TPU))), h = Math.max(8, Math.min(512, Math.round(Lv * TPU)));
  const horizontal = def.ground || p.t === 'rows' || p.along === 'y';
  const seed = hashString(def.id) % 9973, s = newSample();
  const cells = new Uint32Array(w * h), cols = new Array(w * h);
  const base = hexToRgb(def.c);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const u = ((i + 0.5) / w) * Lu, v = (1 - (j + 0.5) / h) * Lv;
    if (horizontal) samplePattern(p, seed, u, v, 0, 0, 0, 1, s); else samplePattern(p, seed, u, 0, v, 0, -1, 0, s);
    const c = s.alt ? hexToRgb(byId.get(s.alt).c) : base, k = 1 + 0.12 * s.off;
    cells[j * w + i] = s.cell; cols[j * w + i] = [c[0] * k, c[1] * k, c[2] * k, s.grout];
  }
  const data = new Uint8Array(w * h * 4);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const n = j * w + i, c = cells[n];
    let [r, g, b, grout] = cols[n];
    const edge = c && ((i > 0 && cells[n - 1] && cells[n - 1] !== c) || (j > 0 && cells[n - w] && cells[n - w] !== c));
    if (edge) { if (grout) [r, g, b] = hexToRgb(byId.get(grout).c); else { r *= 0.72; g *= 0.72; b *= 0.76; } }
    data.set([clamp(r), clamp(g), clamp(b), 255], n * 4);
  }
  const tex = new THREE.DataTexture(data, w, h);
  tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return { tex, Lu, Lv, rows: p.t === 'rows', horizontal };
}

function maskTexture(def, byId) {
  const { mask, alt } = def.pat, on = hexToRgb(byId.get(alt).c), off = hexToRgb(def.c);
  const data = new Uint8Array(mask.w * mask.h * 4);
  for (let j = 0; j < mask.h; j++) for (let i = 0; i < mask.w; i++) {
    const c = mask.data[(mask.h - 1 - j) * mask.w + i] ? on : off;
    data.set([c[0], c[1], c[2], 255], (j * mask.w + i) * 4);
  }
  const tex = new THREE.DataTexture(data, mask.w, mask.h);
  tex.colorSpace = THREE.SRGBColorSpace; tex.magFilter = tex.minFilter = THREE.NearestFilter; tex.needsUpdate = true;
  return tex;
}

// 浪花的四边形按 ABC、ACD 拆开，AB 靠岸，DC 靠海。每个顶点在对边的对应点。
const foamAcross = [5, 2, 1, 5, 1, 0];

/** 积木 → 每种材质一个网格。 */
function toMeshes(scene) {
  const { pos, nrm, materials } = scene;
  const plan = grow && growthPlan(scene);
  const flex = crownFlex(scene);
  const byId = new Map(Object.entries(MATERIALS));
  for (const m of materials) byId.set(m.id, m);
  const meshes = [], smp = newSample();
  batches(scene, interactive, rim?.skip).forEach(({ def, tris, cover: shelter, boat, rotor }) => {
    const P = new Float32Array(tris.length * 9), N = new Float32Array(tris.length * 9), UV = new Float32Array(tris.length * 6), C = new Float32Array(tris.length * 9);
    const tex = def.pat?.t === 'mask' ? null : patternTexture(def, byId);
    const isMask = def.pat?.t === 'mask', isMountain = def.pat?.t === 'mountain' || def.pat?.t === 'terrain';
    const isFoam = def.id === 'foam';
    let hasCaustics = false;
    tris.forEach((t, k) => {
      let order = [0, 1, 2];
      const v = order.map((o) => (t * 3 + o) * 3);
      // 绕向和法线对齐（three 按绕向判断正反面）
      const a = toThree(pos[v[0]], pos[v[0] + 1], pos[v[0] + 2]), b = toThree(pos[v[1]], pos[v[1] + 1], pos[v[1] + 2]), c = toThree(pos[v[2]], pos[v[2] + 1], pos[v[2] + 2]);
      const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      const gn = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
      const sn = toThree(nrm[v[0]] + nrm[v[1]] + nrm[v[2]], nrm[v[0] + 1] + nrm[v[1] + 1] + nrm[v[2] + 1], nrm[v[0] + 2] + nrm[v[1] + 2] + nrm[v[2] + 2]);
      if (gn[0] * sn[0] + gn[1] * sn[1] + gn[2] * sn[2] < 0) order = [0, 2, 1];
      const fn = [nrm[v[0]] + nrm[v[1]] + nrm[v[2]], nrm[v[0] + 1] + nrm[v[1] + 1] + nrm[v[2] + 1], nrm[v[0] + 2] + nrm[v[1] + 2] + nrm[v[2] + 2]];
      const ax = Math.abs(fn[0]), ay = Math.abs(fn[1]), az = Math.abs(fn[2]);
      order.forEach((o, j) => {
        const i = (t * 3 + o) * 3, x = pos[i], y = pos[i + 1], z = pos[i + 2];
        const tp = toThree(x, y, z), tn = toThree(nrm[i], nrm[i + 1], nrm[i + 2]);
        let u = 0, w = 0;
        if (def.flow) {
          const i = (k * 3 + o) * 2;
          u = def.flow[i]; w = def.flow[i + 1];
        }
        if (isFoam) {
          // 取翻转绕向前的序号，U 从岸指向海。只在 B 把 0.16 米窄带两边各铺开 0.4 米，岸侧略抬高。
          const corner = (k % 2) * 3 + o, opposite = foamAcross[corner], other = i + (opposite - corner) * 3;
          u = corner < opposite ? 0 : 1;
          tp[0] += (x - pos[other]) * 2.5;
          tp[2] -= (y - pos[other + 1]) * 2.5;
          tp[1] += (1 - u) * 0.045;
        }
        P.set(tp, (k * 3 + j) * 3); N.set(tn, (k * 3 + j) * 3);
        if (isMask) { const p = def.pat; u = ((x - p.o[0]) * p.U[0] + (y - p.o[1]) * p.U[1]) / p.lu; w = (z - p.o[2]) / p.lv; }
        else if (tex) {
          if (tex.rows) { const across = ax > ay ? x : y, along = ax > ay ? y : x; u = along / tex.Lu; w = across / tex.Lv; }
          else if (az >= ax && az >= ay) { [u, w] = def.pat?.along === 'y' ? [y, x] : [x, y]; u /= tex.Lu; w /= tex.Lv; }
          else if (ax >= ay) { u = y / tex.Lu; w = z / tex.Lv; } else { u = x / tex.Lu; w = z / tex.Lv; }
        }
        if (isMountain) {
          samplePattern(def.pat, hashString(def.id) % 9973, x, y, z, nrm[i], nrm[i + 1], nrm[i + 2], smp);
          const surface = smp.grass || byId.get(smp.alt) || def.pat.lookup?.(smp.alt) || def;
          w = cover(surface);
          // 地形和剖面用顶点色，不贴图。借空着的 U 分量传海底光纹强度，岸上仍为 0。
          if (surface.caustics) { u = surface.caustics; hasCaustics = true; }
          const c = hexToRgb(surface.c), f = 1 + 0.1 * smp.off;
          C.set([c[0], c[1], c[2]].map((q) => toLinear(Math.min(1, (q / 255) * f))), (k * 3 + j) * 3);
        }
        UV.set([u, w], (k * 3 + j) * 2);
      });
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(P, 3));
    if (def.sway) flex(g, tris);
    g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(UV, 2));
    if (isMountain) g.setAttribute('color', new THREE.BufferAttribute(C, 3));
    let m;
    if (def.bg) m = new THREE.ShadowMaterial({ color: 0x514364, opacity: 0.18 });
    else {
      m = new THREE.MeshStandardMaterial({ color: tex || isMask || isMountain ? 0xffffff : new THREE.Color(def.c), roughness: 0.9, metalness: 0 });
      if (tex) m.map = tex.tex;
      if (isMask) m.map = maskTexture(def, byId);
      if (isMountain) m.vertexColors = true;
      if (def.emissive) { m.emissive = new THREE.Color(def.c); m.emissiveIntensity = 1.08; m.color = new THREE.Color(def.c).multiplyScalar(0.4); }
      if (def.water) { m.transparent = true; m.opacity = def.opacity ?? (def.id === 'waterfall' ? 0.82 : 0.72); m.depthWrite = false; m.roughness = 0.25; }
      m.shadowSide = THREE.DoubleSide;
      if (isFoam) { m.transparent = true; m.depthWrite = false; }
      else if (!def.water) m.side = THREE.DoubleSide;   // 世界能转，薄片从背面看也要在
    }
    // 整块海一起对半切长边，顶面和剖面的公共边得到完全相同的采样点。
    const mesh = new THREE.Mesh(def.id === 'sea' ? new TessellateModifier(1.4, 16).modify(g) : g, m);
    mesh.userData.def = def;
    if ((interactive || startOnPaper || startSoft || sample) && !def.bg && !isFoam && def.id !== 'sea') mesh.userData.faces = Uint32Array.from(tris);
    if (shelter) mesh.userData.cover = shelter;
    if (boat) mesh.userData.boat = boat;
    if (rotor) mesh.userData.rotor = rotor;
    if (plan) bindGrowth(mesh, tris, plan.piece);
    if (hasCaustics) mesh.userData.caustics = true;
    mesh.castShadow = !def.bg && !def.water && !isFoam; mesh.receiveShadow = true;
    if (def.water) mesh.renderOrder = 2;
    if (isFoam) mesh.renderOrder = 3;
    meshes.push(mesh);
  });
  return { meshes, hits: plan && plan.hits };
}

const t0 = performance.now();
// ?world=<名字>：画仓库里 examples/<名字>/ 下的虚构的人（换人时验证规则用），不给就画本机的私人数据
// ?auto=1：画从用户自己的库长出来的那份（grow.mjs 写的 world.auto.json）
const embedded = document.getElementById('fangcun-data');
const sample = embedded?.dataset.example;
const desktop = window.__fcDesk;
let compact = false;
const who = sample || params.get('world');
const base = who && /^[a-z0-9_-]+$/.test(who) ? `/examples/${who}/` : '/data/';
const file = !who && params.get('auto') === '1' ? 'world.auto.json' : 'world.json';
const { scene: world, occluders, lines, stories, past, pair, fictional, personal, coverage, scenery, roomCount } = await loadWorld(base, { layout: params.get('layout') || 'place', file, withStories: interactive, editable: interactive });
const tBuild = performance.now();
const F = frame(world, occluders, W, H, S);
const renderer = new THREE.WebGLRenderer({
  antialias: false, preserveDrawingBuffer: true, alpha: !!desktop, premultipliedAlpha: !desktop,
});
if (desktop) renderer.setClearColor(0, 0);
renderer.setPixelRatio(1);
renderer.setSize(W * PX, H * PX);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
// 桌面上树影、鸟影跟着风和飞行移动。轻量模式关掉活动物体的投影，静止视角可复用树影。
renderer.shadowMap.autoUpdate = !lite;
renderer.toneMapping = params.get('tone') === 'agx' ? THREE.AgXToneMapping : THREE.NoToneMapping;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(BG);
scene.fog = new THREE.Fog(0xf3e7d9, 148, 236);
const rim = survey(world);
const { meshes, hits } = toMeshes(world);
const time = { value: 0 };
for (const m of meshes) scene.add(m);
const target = new THREE.Vector3(...toThree(...F.target));
const sun = new THREE.DirectionalLight(0xffd9ac, Number(params.get('sun') || 2.65));
sun.target.position.copy(target);
sun.castShadow = true;
const shadowSize = lite ? 2048 : 4096;
sun.shadow.mapSize.set(shadowSize, shadowSize);
Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 140 });
sun.shadow.bias = -0.00035; sun.shadow.normalBias = 0.036; sun.shadow.radius = 4.5 * shadowSize / 4096;
scene.add(sun, sun.target);
scene.add(new THREE.HemisphereLight(0xd7e5ff, 0xb9a2a0, Number(params.get('sky') || 1.65)));
const lamps = [];
for (const l of world.lights || []) {
  const p = new THREE.PointLight(l.color, l.intensity * Number(params.get('lamps') || 2.5), l.distance, 1.6);
  p.position.set(...toThree(...l.p));
  scene.add(p); lamps.push(p);
}
const sound = makeSound(world.actors || [], { seed: hashString((world.actors || []).map((a) => a.kind).join(',')) });
const sky = weather({ scene, world, sun, clock: time, lite, options: params, skip: rim?.skip, sound });
const cliffs = rim && edges(scene, rim, time, lite, fictional, sky.params, roomCount);
const motion = grow && { hits, cliffs, feedback: !matchMedia('(prefers-reduced-motion: reduce)').matches };
const camera = new THREE.OrthographicCamera(-W / (2 * S), W / (2 * S), H / (2 * S), -H / (2 * S), 0.1, 400);
camera.up.set(0, 1, 0);
// 转动（D-233）：拖动绕着底座转，松手有一点惯性，双击回到正面，左右方向键也能转；?az=<度> 从某个角度开始。
// 太阳跟着镜头一起转：从哪个方向看，光都是调好的那样（从左前方低低地照过来）。
const still = params.get('still') === '1';
let ui, finish;
const orbit = cameraView({
  camera, target, frame: F, renderer, sun, overview: cliffs && rimView(world.pos), sunlight: new THREE.Vector3(...toThree(...VIEW.sun)),
  angle: Number(params.get('az')) || 0, still,
  onChange(look, tilt, full) { finish?.pose?.(look, tilt, camera); if (!full) ui?.project(); },
});
// 默认不像素化：按屏幕分辨率画（视网膜屏最多两倍），4 倍多重采样抗锯齿。?px=1 改回像素画
const HD = params.get('px') !== '1';
// 触屏和窄窗照样能另存 .island。小窗由浏览器能力决定，画质仍走原来的轻量判断。
const canLodge = HD && interactive && (desktop || (embedded && !sample && window === window.top));
if (HD) { renderer.setPixelRatio(Math.min(lite ? 1 : 2, window.devicePixelRatio || 1)); renderer.setSize(W * PX, H * PX); }
if (mobile || lite) {
  // 画布等比放进横屏和竖屏。存图时仍由 card 单独指定两倍、三倍。
  Object.assign(renderer.domElement.style, { width: 'auto', height: 'auto', maxWidth: '100vw', maxHeight: '100vh', imageRendering: HD ? 'auto' : 'pixelated' });
}
const dpr = renderer.getPixelRatio();
// 手机不支持半浮点颜色时用普通颜色缓冲。颜色和深度都支持两倍采样时才开抗锯齿。
const gl = renderer.getContext();
const half = !lite || renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float');
const supports2x = format => gl.getInternalformatParameter(gl.RENDERBUFFER, format, gl.SAMPLES)?.includes(2);
const samples = !lite ? 4 : supports2x(half ? gl.RGBA16F : gl.RGBA8) && supports2x(gl.DEPTH_COMPONENT24) ? 2 : 0;
const composer = HD ? new EffectComposer(renderer, new THREE.WebGLRenderTarget(W * PX * dpr, H * PX * dpr, {
  samples, type: half ? THREE.HalfFloatType : THREE.UnsignedByteType, depthTexture: new THREE.DepthTexture(W * PX * dpr, H * PX * dpr),
})) : new EffectComposer(renderer);
composer.setPixelRatio(dpr);
composer.setSize(W * PX, H * PX);
const renderPass = HD ? new RenderPass(scene, camera) : new RenderPixelatedPass(PX, scene, camera, { normalEdgeStrength: 0.3, depthEdgeStrength: 0.4 });
composer.addPass(renderPass);
finish = HD ? new ClayPass(camera, target, F, lite) : new OutputPass();
const sink = cliffs?.sink || { value: -90 };
if (HD) {
  finish.uniforms.uSink = sink;
  finish.uniforms.uHaze.value = scene.background;
}
composer.addPass(finish);
// 手绘把颜色、表面朝向与墨线编号一次画完。切换时保留相机、动画时刻与当前物件。
let paper, clay;
function changeStyle(on, soft = false) {
  clay.change(!on && soft);
  if (on && !paper) {
    paper = new PaperPass(scene, camera, sun, world, sink, sky.params);
    composer.addPass(paper);
  }
  renderPass.enabled = finish.enabled = !on;
  paper?.switchStyle(on);
  sky.warm();
}
// 交互页铺到视口边缘，静帧/分享卡仍使用既定的取景与像素数。超宽屏限制总像素。
let vpW = W * PX, vpH = H * PX, vpRatio = dpr;
// 只给原生手机里的窄画布多留一点细节。低内存或持续掉帧就沿用网页轻量档。
let density = desktop?.phone && lite && (navigator.deviceMemory || 4) >= 4
  ? Math.min(1.5, window.devicePixelRatio || 1) : dpr;
let slow = 0;
function screenRatio(w, h) {
  const budget = !lite ? 3300000 : desktop?.phone ? 900000 : 1250000;
  return Math.min(density, Math.sqrt(budget / (w * h)));
}
function filmSize(w, h, ratio) {
  if (renderer.getPixelRatio() !== ratio) {
    renderer.setPixelRatio(ratio); composer.setPixelRatio(ratio);
  }
  renderer.setSize(w, h, false);
  composer.setSize(w, h);
}
function compose(w, h, x, y, s) {
  if (compact) return;
  if (w !== vpW || h !== vpH) {
    vpW = w; vpH = h;
    vpRatio = screenRatio(w, h);
    filmSize(w, h, vpRatio);
  }
  orbit.compose(w, h, x, y, s);
  if (still) composer.render();
}
const art = HD ? {
  paper: () => !finish.enabled,
  soft: () => clay.enabled,
  change(on, soft = false) { changeStyle(on, soft); firstFrame(currentTime); },
} : null;
// 动态：?still=1 不动（截图、分享卡用），?t= 从某个时刻开始
const landing = HD && world.first?.editable && !still ? arrival(world, renderer, () => ui?.project()) : null;
const life = addLife(scene, meshes, world, { landing, hd: HD, lights: lamps, grow: motion, lite, time, cliffs, sky, normalMaterial: renderPass._normalMaterial });
sky.prepare(meshes);
landing?.bind(meshes);
const exchangeSlots = world.first?.editable ? exchange(world, meshes, renderer) : null;
if (HD) {
  clay = pottery(world, meshes, sun, renderer, lite, finish.uniforms.uSculpt, cliffs?.group);
  if (startOnPaper || startSoft) changeStyle(startOnPaper, startSoft);
}
// 一次只让开目标所在的屋顶或栏杆。烟也跟着对应的烟囱收起。
const covers = scene.children.filter(m => m.userData.cover);
let currentTime = 0, hidden = null;
function reveal(room) {
  hidden = room;
  for (const mesh of covers) mesh.visible = mesh.userData.cover !== room && (!mesh.isPoints || !grow || currentTime > LIVE);
  renderer.shadowMap.needsUpdate = true;
}
function update(t, dt) {
  if (grow) {
    if (lite && (t < LIVE || currentTime < LIVE)) renderer.shadowMap.needsUpdate = true;
    sound.setReady(t >= LIVE);
  }
  currentTime = t;
  life(t, dt);
  if (grow && hidden) for (let i = 0; i < covers.length; i++) if (covers[i].userData.cover === hidden) covers[i].visible = false;
  if (grow && ui) ui.ready(t >= LIVE);
}
// 拼完才出现的鱼、鸟和烟雾也要编译材质、上传顶点。开场和中途换画风时
// 先画一次完整场景，同一轮里恢复到指定时刻，再交给浏览器显示。
function firstFrame(t) {
  if (grow && t <= LIVE) {
    life(LIVE + .5, 0);
    composer.render();
  }
  update(t, 0);
  composer.render();
}
const tStart = Number(params.get('t') || 0);
firstFrame(tStart);
renderer.getContext().finish();
if (!still && !canLodge) {
  const t0 = performance.now();
  let last = t0;
  const loop = (now) => {
    // 初次回调可能带着编译前的帧时间。保留已画好的起点，别倒放到积木还没入场的负时间。
    now = Math.max(now, last);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    update(tStart + (now - t0) / 1000, dt);
    orbit.tick(dt);
    composer.render();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
function deskAlpha(on) {
  const alpha = on && desktop ? 1 : 0;
  finish.uniforms.uDesk.value = alpha;
  if (paper) paper.uniforms.uDesk.value = alpha;
  scene.traverse(m => { if (m.userData.desk) m.userData.desk.value = alpha; });
}
// 分享卡只拍正面的完整世界。无论顺利存图与否，原来的取景、屋顶、动画、像素比都要恢复。
const card = (scale = 2, widget = false) => {
  const keep = { ...orbit.pose }, room = hidden, deep = cliffs?.expanded;
  try {
    // 存图固定物件和水面的相位，保留按下按钮时的天气，不让转场和阵风跟着倒回去。
    sky.capturing = true;
    if (deep) cliffs.deepen(false);
    filmSize(W * PX, H * PX, scale); reveal(null); orbit.frameAt(orbit.front, true);
    if (widget && desktop) {
      deskAlpha(true);
      try {
        return sky.snapshots(() => {
          life(grow ? LIVE + .5 : tStart, 0);
          const bg = scene.background;
          scene.background = null;
          try { composer.render(); } finally { scene.background = bg; }
          return renderer.domElement.toDataURL('image/png').split(',')[1];
        });
      } finally { deskAlpha(compact); }
    }
    life(grow ? LIVE + 0.5 : tStart, 0);
    composer.render();
    return renderer.domElement.toDataURL('image/png');
  } finally {
    sky.capturing = false;
    if (deep) cliffs.deepen(true);
    filmSize(vpW, vpH, vpRatio); reveal(room); orbit.frameAt(keep);
    update(currentTime, 0); composer.render();
  }
};
// 场景指纹：和 hash.mjs 算法一样（顶点坐标的 FNV-1a），用来核对离线那一份和服务上的是同一堆三角形
const hash = () => { let h = 2166136261 >>> 0; const u8 = new Uint8Array(Float32Array.from(world.pos).buffer); for (let i = 0; i < u8.length; i++) { h ^= u8[i]; h = Math.imul(h, 16777619) >>> 0; } return h.toString(16); };
if (interactive) {
  ui = explore({
    canvas: renderer.domElement, camera, world, meshes, orbit, compose, reveal, sound, card, who, pair, stories, past, fictional, personal, coverage, scenery, cliffs, art, sky, still,
    landing,
    swap(keys) { landing?.cancel(); exchangeSlots(keys); clay?.refresh(); },
    moving: scene.children.filter(m => m.userData.ownerFace != null),
    visit: !grow && params.get('visit'),
    english: params.get('lang') === 'en',
    redraw(weatherChanged) {
      if (still && !compact) {
        if (weatherChanged === true) {
          renderer.shadowMap.needsUpdate = true;
          update(currentTime, 0);
        }
        composer.render();
      }
    },
  });
  ui.ready(!grow || currentTime >= LIVE);
  if (world.first) composer.render();
} else {
  // 宣传页的无界面嵌入版仍然可以拖动。
  const noop = () => {};
  const changed = () => { if (still) composer.render(); };
  gestures(renderer.domElement, orbit, {
    pick: noop, hover: noop, leave: noop, close: noop, changed, home() { orbit.go(orbit.front); changed(); },
  });
}
const view = deg => { orbit.step(deg); composer.render(); };
// 录循环视频用（配 ?still=1）：按顺序一帧帧走，t 秒、转到 deg 度
const step = (t, deg, dt = 1 / 30) => { update(grow ? t : tStart + t, dt); view(deg); };
window.__fcB = { ready: true, ms: { build: tBuild - t0, render: performance.now() - tBuild, total: performance.now() - t0 }, get triangles() { return world.count + (clay?.extra || 0); }, original: world.count, get sculpted() { return clay?.count || 0; }, lines, gl: renderer.getContext().getParameter(renderer.getContext().VERSION), card, hash, view, step, sound, az: () => (orbit.pose.az * 180) / Math.PI };
// 宣传页自己控制时钟。只有嵌入的虚构样例可用这些入口，个人网页不对外提供物件和文字。
if (!interactive && sample && art) {
  window.__fcB.setPaper = on => art.change(on);
  window.__fcB.setLook = look => art.change(look === 'paper', look === 'soft');
  window.__fcB.touch = previewTouch(camera, meshes);
  // 首页与全屏共用天气和拼装时间，切换时保留相机和已载入的场景。
  window.__fcB.weather = sky.state;
  if (grow) {
    window.__fcB.assembledAt = LIVE;
    window.__fcB.setImpact = on => { motion.feedback = !!on; };
  }
  window.__fcB.pin = previewPins(world, camera, W * PX, H * PX);
}

// 小窗只改变构图和清屏方式。保留选中的记录、天气、画风及屋顶开口，文字不会搬到小窗。
if (canLodge) {
  let restore;
  window.islandHost = lodge({
    canvas: renderer.domElement, ui: ui.desk, native: desktop, sky, still, time: tStart,
    touch: previewTouch(camera, meshes), paper: art.paper, soft: art.soft,
    paint(t, dt) {
      if (density > dpr) {
        slow = dt > .024 ? slow + dt : Math.max(0, slow - 2 * dt);
        if (slow > 2) {
          density = dpr;
          vpRatio = screenRatio(vpW, vpH); filmSize(vpW, vpH, vpRatio);
        }
      }
      update(t, dt);
      if (!compact) orbit.tick(dt);
      if (!compact || !desktop) { composer.render(); return; }
      const bg = scene.background;
      scene.background = null;
      try { composer.render(); } finally { scene.background = bg; }
    },
    compact(on) {
      if (compact === on) return;
      compact = on;
      deskAlpha(on);
      vpW = vpH = -1;
      if (on) {
        ui.desk.park(true);
        restore = { pose: orbit.destination(), room: hidden, deep: cliffs?.expanded };
        if (restore.deep) cliffs.deepen(false);
        reveal(null); orbit.stop(); orbit.frameAt(orbit.front);
      } else {
        if (restore.deep) cliffs.deepen(true);
        reveal(restore.room); orbit.stop(); orbit.frameAt(restore.pose);
        ui.desk.park(false);
      }
      renderer.shadowMap.needsUpdate = true;
    },
    resize(w, h) {
      if (!compact) return;
      const size = Math.min(w * .99, h * 1.28, 570);
      filmSize(w, h, Math.min(2, Math.max(1, Math.sqrt(215000 / (w * h)))));
      orbit.compose(w, h, w * .5, h * .507, size);
      orbit.frameAt(orbit.front);
    },
  });
}
