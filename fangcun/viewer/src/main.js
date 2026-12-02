// 方寸 · 第一版主视觉：只看、旋转、缩放。画面全部来自 Blender 烘焙，浏览器里不打光。
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;   // 烘焙贴图里已经带了 AgX
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const manifest = await (await fetch('manifest.json')).json();

// Blender 是 Z 朝上，glTF/three 是 Y 朝上：(x, y, z) → (x, z, -y)
const fromBlender = ([x, y, z]) => new THREE.Vector3(x, z, -y);
const target = fromBlender(manifest.camera.target);
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 500);
camera.position.copy(fromBlender(manifest.camera.location));
camera.up.set(0, 1, 0);
camera.lookAt(target);

function fit() {
  const aspect = window.innerWidth / window.innerHeight;
  const half = manifest.camera.ortho_scale / 2;
  if (aspect >= 1) { camera.left = -half * aspect; camera.right = half * aspect; camera.top = half; camera.bottom = -half; }
  else { camera.left = -half; camera.right = half; camera.top = half / aspect; camera.bottom = -half / aspect; }
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
fit();
window.addEventListener('resize', () => { fit(); requestRender(); });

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

// 烘焙好的网格：换成不受光的材质，贴图就是最终画面
const maxAniso = renderer.capabilities.getMaxAnisotropy();
const loader = new GLTFLoader();
await Promise.all(manifest.parts.map((part) => new Promise((resolve, reject) => {
  loader.load(part.file, (gltf) => {
    gltf.scene.traverse((o) => {
      if (!o.isMesh) return;
      const map = o.material.map;
      if (map) { map.anisotropy = maxAniso; map.colorSpace = THREE.SRGBColorSpace; }
      o.material = new THREE.MeshBasicMaterial({ map, color: 0xffffff });
    });
    scene.add(gltf.scene);
    resolve();
  }, undefined, reject);
})));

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

// 按需渲染：不动的时候不画
let pending = true;
function requestRender() { pending = true; }
controls.addEventListener('change', requestRender);
function loop() {
  const moving = controls.update();
  if (pending || moving) { renderer.render(scene, camera); pending = false; }
  requestAnimationFrame(loop);
}
loop();
document.getElementById('veil').classList.add('gone');
window.__fangcun = { camera, controls, renderer, requestRender };   // 调试用
