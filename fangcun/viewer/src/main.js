// 方寸 · 第一版主视觉：只看、旋转、缩放。
// 画面来自 Blender 烘焙；浏览器只做镜头：移轴、窗户和灯的柔光、调色、暗角。打开时不调用任何模型。
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { HorizontalTiltShiftShader } from 'three/addons/shaders/HorizontalTiltShiftShader.js';
import { VerticalTiltShiftShader } from 'three/addons/shaders/VerticalTiltShiftShader.js';

const params = new URLSearchParams(location.search);
const POST = params.get('post') !== '0';

const renderer = new THREE.WebGLRenderer({ antialias: !POST, alpha: false, preserveDrawingBuffer: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;   // 烘焙贴图里已经带了 AgX
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const glowScene = new THREE.Scene();          // 只放发光的部分，单独做柔光
glowScene.background = new THREE.Color(0x000000);

// 背景：暖白的径向渐变，画进场景里（分享卡也会带上）
function gradientTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(256, 200, 20, 256, 256, 420);
  grd.addColorStop(0, '#f7f3ed');
  grd.addColorStop(0.55, '#ede6dc');
  grd.addColorStop(1, '#ddd4c7');
  g.fillStyle = grd;
  g.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
scene.background = gradientTexture();

const manifest = await (await fetch('manifest.json')).json();

// Blender 是 Z 朝上，glTF/three 是 Y 朝上：(x, y, z) → (x, z, -y)
const fromBlender = ([x, y, z]) => new THREE.Vector3(x, z, -y);
const target = fromBlender(manifest.camera.target);
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 500);
camera.position.copy(fromBlender(manifest.camera.location));
camera.up.set(0, 1, 0);
camera.lookAt(target);

// 只能转和缩放：水平转角限制在默认视角两侧，俯角限制在一个舒服的范围
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(target);
controls.enablePan = false;
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.rotateSpeed = 0.55;
controls.zoomSpeed = 0.8;
controls.minZoom = 0.85;
controls.maxZoom = 3.2;
const az0 = Math.atan2(camera.position.x - target.x, camera.position.z - target.z);
controls.minAzimuthAngle = az0 - THREE.MathUtils.degToRad(50);
controls.maxAzimuthAngle = az0 + THREE.MathUtils.degToRad(50);
controls.minPolarAngle = THREE.MathUtils.degToRad(38);
controls.maxPolarAngle = THREE.MathUtils.degToRad(70);
controls.update();

// 固定机位（对比板和截图用）：?view=default|front|street|home|travel
const VIEWS = {
  default: { target: manifest.camera.target, zoom: 1.0, az: 0 },
  front: { target: manifest.camera.target, zoom: 1.0, az: -45 },
  street: { target: [-6, 1.5, 4.0], zoom: 2.1, az: 0 },
  home: { target: [6, -5.2, 1.2], zoom: 2.5, az: 0 },
  travel: { target: [6.2, 6.0, 2.6], zoom: 2.2, az: 0 },
};
function setView(name) {
  const v = VIEWS[name] || VIEWS.default;
  const t = fromBlender(v.target);
  const offset = camera.position.clone().sub(controls.target);
  offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(v.az));
  controls.target.copy(t);
  camera.position.copy(t).add(offset);
  camera.zoom = v.zoom;
  camera.updateProjectionMatrix();
  controls.update();
}
setView(params.get('view') || 'default');

// 烘焙好的网格：换成不受光的材质，贴图就是最终画面；发光贴图另做一份柔光用的网格
const maxAniso = renderer.capabilities.getMaxAnisotropy();
const loader = new GLTFLoader();
const glowMat = new Map();
// 透明玻璃（店面、落地窗、露台栏杆）不烘焙：画成淡淡的一层，不挡后面的柔光
const glassMat = new THREE.MeshBasicMaterial({
  color: 0xdbe9f3, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide,
});
await Promise.all(manifest.parts.map((part) => new Promise((resolve, reject) => {
  loader.load(part.file, (gltf) => {
    if (part.kind === 'glass') {
      gltf.scene.traverse((o) => { if (o.isMesh) { o.material = glassMat; o.renderOrder = 2; } });
      scene.add(gltf.scene);
      resolve();
      return;
    }
    gltf.scene.traverse((o) => {
      if (!o.isMesh) return;
      const { map, emissiveMap } = o.material;
      if (map) { map.anisotropy = maxAniso; map.colorSpace = THREE.SRGBColorSpace; }
      o.material = new THREE.MeshBasicMaterial({ map });
      // 柔光层：发光的地方用发光贴图，其余一律画成黑色挡住后面的光
      if (emissiveMap) emissiveMap.colorSpace = THREE.SRGBColorSpace;
      const g = new THREE.Mesh(o.geometry, emissiveMap
        ? new THREE.MeshBasicMaterial({ map: emissiveMap })
        : new THREE.MeshBasicMaterial({ color: 0x000000 }));
      g.matrixAutoUpdate = false;
      glowMat.set(g, o);
      glowScene.add(g);
    });
    scene.add(gltf.scene);
    resolve();
  }, undefined, reject);
})));
scene.updateMatrixWorld(true);
for (const [g, o] of glowMat) g.matrix.copy(o.matrixWorld);

// 地面上的影子：一张透明阴影片
if (manifest.shadow) {
  const tex = await new THREE.TextureLoader().loadAsync(manifest.shadow.file);
  tex.colorSpace = THREE.SRGBColorSpace;
  const [w, d] = manifest.shadow.size;
  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(w, d),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.42, depthWrite: false }),
  );
  plane.rotation.x = -Math.PI / 2;
  plane.position.y = manifest.shadow.z + 0.01;
  plane.renderOrder = -1;
  scene.add(plane);
}

// ---------------------------------------------------------------- 镜头

const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    tGlow: { value: null },
    glow: { value: 0.35 },
    saturation: { value: 1.12 },
    contrast: { value: 1.06 },
    warm: { value: new THREE.Vector3(1.03, 1.0, 0.95) },      // 亮部偏暖
    cool: { value: new THREE.Vector3(0.97, 1.0, 1.05) },      // 暗部偏冷
    vignette: { value: 0.32 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform sampler2D tGlow;
    uniform float glow, saturation, contrast, vignette;
    uniform vec3 warm, cool;
    varying vec2 vUv;
    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      vec3 c = base.rgb + texture2D(tGlow, vUv).rgb * glow;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, saturation);
      c = (c - 0.18) * contrast + 0.18;
      c *= mix(cool, warm, smoothstep(0.05, 0.6, l));
      vec2 d = vUv - 0.5;
      c *= 1.0 - vignette * smoothstep(0.25, 0.85, dot(d, d) * 2.2);
      gl_FragColor = vec4(max(c, 0.0), base.a);
    }`,
};

let composer = null, glowComposer = null, gradePass = null, tiltH = null, tiltV = null;
function setupPost() {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
  composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));

  glowComposer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType }));
  glowComposer.renderToScreen = false;
  glowComposer.addPass(new RenderPass(glowScene, camera));
  glowComposer.addPass(new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.55, 0.35, 0.12));

  tiltH = new ShaderPass(HorizontalTiltShiftShader);
  tiltV = new ShaderPass(VerticalTiltShiftShader);
  const amount = Number(params.get('tilt') || 1.3);
  tiltH.uniforms.h.value = amount / size.x;
  tiltV.uniforms.v.value = amount / size.y;
  tiltH.uniforms.r.value = tiltV.uniforms.r.value = Number(params.get('focus') || 0.45);
  composer.addPass(tiltH);
  composer.addPass(tiltV);

  gradePass = new ShaderPass(GradeShader);
  gradePass.uniforms.tGlow.value = glowComposer.readBuffer.texture;
  composer.addPass(gradePass);
  composer.addPass(new OutputPass());
}

function fit() {
  const aspect = window.innerWidth / window.innerHeight;
  const half = manifest.camera.ortho_scale / 2;
  if (aspect >= 1) { camera.left = -half * aspect; camera.right = half * aspect; camera.top = half; camera.bottom = -half; }
  else { camera.left = -half; camera.right = half; camera.top = half / aspect; camera.bottom = -half / aspect; }
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  if (POST) {
    if (!composer) setupPost();
    const size = renderer.getDrawingBufferSize(new THREE.Vector2());
    composer.setSize(window.innerWidth, window.innerHeight);
    glowComposer.setSize(window.innerWidth, window.innerHeight);
    tiltH.uniforms.h.value = Number(params.get('tilt') || 1.3) / size.x;
    tiltV.uniforms.v.value = Number(params.get('tilt') || 1.3) / size.y;
  }
}
fit();
window.addEventListener('resize', () => { fit(); requestRender(); });

// 按需渲染：不动的时候不画
let pending = true;
function requestRender() { pending = true; }
controls.addEventListener('change', requestRender);
function draw() {
  if (POST) {
    glowComposer.render();
    gradePass.uniforms.tGlow.value = glowComposer.readBuffer.texture;
    composer.render();
  } else {
    renderer.render(scene, camera);
  }
}
function loop() {
  const moving = controls.update();
  if (pending || moving) { draw(); pending = false; }
  requestAnimationFrame(loop);
}
loop();
document.getElementById('veil').classList.add('gone');
window.__fangcun = { camera, controls, renderer, requestRender, setView };   // 调试用
