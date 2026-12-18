// B 的动态：让世界活起来，但不表示任何状态，也不跟真实的时间、天气走（53 号：时间过去世界不变）。
// 每次打开都从同一个时刻开始，播同样的循环：
//   风：树叶、藤、松针按高度轻轻摆
//   水：溪面和池面慢慢流，瀑布往下淌，海底光纹游动，岸边白沫涨退
//   粒子：山顶的雪（只在那件大事里有滑雪时才有）、飘落的叶子和花瓣、瀑布底下的水花、烟囱的烟、屋里的浮尘
//   小东西：池里的锦鲤、天上的鸟；灯笼和屋里的灯微微闪
import * as THREE from 'three';
import { H, SEA, T } from '../core/land/kit.js';
import { LIVE, growWorld } from './grow.js';

const toThree = (x, y, z) => [x, z, -y];
const fract = (v) => v - Math.floor(v);
const R = (i, k) => fract(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453);   // 粒子的初始位置，只为好看，不进世界的数据

// 三道长涌。海面、剖面、白沫和海底光纹共用同一水位；后两项是沿 x、z 的坡度。
const seaWaves = `
  uniform float uTime;
  vec3 seaWave(vec2 p) {
    float phase = mod(uTime, 18.0) * (PI2 / 18.0);
    vec2 a = vec2(0.32, 0.61), b = vec2(-0.78, 0.46), c = vec2(0.42, -0.18);
    vec3 angle = vec3(dot(p, a) + 2.0 * phase, dot(p, b) + 3.0 * phase, dot(p, c) - phase);
    vec3 amp = vec3(0.034, 0.019, 0.012);
    vec3 slope = amp * cos(angle);
    return vec3(dot(amp, sin(angle)), a * slope.x + b * slope.y + c * slope.z);
  }`;

function circleTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const g = c.getContext('2d'), grd = g.createRadialGradient(16, 16, 2, 16, 16, 15);
  grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.6, 'rgba(255,255,255,0.9)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 32, 32);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function points(count, place, colors, { size, opacity = 1, hd, blending = THREE.NormalBlending }) {
  const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos.set(place(i), i * 3);
    const c = new THREE.Color(colors[i % colors.length]);
    col.set([c.r, c.g, c.b], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = new THREE.PointsMaterial({ size, vertexColors: true, transparent: true, opacity, depthWrite: false, blending, map: hd ? circleTexture() : null, alphaTest: hd ? 0.05 : 0 });
  const p = new THREE.Points(g, m);
  p.frustumCulled = false; p.renderOrder = 3;
  return p;
}

// 底座外的水帘。用落差的平方根当作飞行时间，同一根亮纹越往下越长。
function fallingWater(meshes, time, a) {
  const impact = new THREE.Vector3(...toThree(...a.at));
  const sea = meshes.some(m => m.userData.def?.id === 'sea');
  for (const mesh of meshes) {
    const id = mesh.userData.def?.id;
    if (id !== 'edge_fall' && id !== 'fall_pool' && id !== 'froth') continue;
    const m = mesh.material;
    if (id === 'edge_fall') mesh.renderOrder = 3;
    m.customProgramCacheKey = () => id + (sea ? '-sea' : '');
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = time;
      shader.uniforms.uImpact = { value: impact };
      shader.uniforms.uTop = { value: a.zTop };
      shader.uniforms.uAcross = { value: new THREE.Vector2(a.front ? 1 : 0, a.front ? 0 : -1) };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>
          ${seaWaves}
          uniform float uTop;
          uniform vec3 uImpact;
          uniform vec2 uAcross;
          varying vec3 vFall;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vec2 delta = position.xz - uImpact.xz;
          vFall = vec3(delta, uTop - position.y);
          ${id === 'edge_fall' && sea ? 'transformed.y += seaWave(position.xz).x * (1.0 - smoothstep(0.0, 0.6, vFall.z));' : ''}
          ${id === 'froth' ? `
            float roll = mod(uTime, 1.125) * (PI2 / 1.125) + dot(delta, vec2(4.3, 6.7));
            transformed.y += 0.054 * sin(roll);
            transformed.xz += vec2(-uAcross.y, uAcross.x) * 0.06 * cos(roll);` : ''}`);
      if (id === 'froth') return;
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>
          uniform float uTime;
          uniform vec2 uAcross;
          varying vec3 vFall;`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float cycle = mod(uTime, 2.25) / 2.25;
          ${id === 'edge_fall' ? `
            float flight = sqrt(max(0.0, vFall.z) + 0.012);
            float x = dot(vFall.xy, uAcross);
            float lane = x * 26.0 + 0.55 * sin(7.0 * x + PI2 * cycle - flight);
            float rush = 9.2 * flight - PI2 * 4.0 * cycle + 2.8 * sin(x * 12.0);
            float silk = 0.5 + 0.5 * cos(lane);
            float streak = smoothstep(0.15, 0.92, cos(rush)) * silk;
            float sheen = 0.22 * silk + 0.74 * streak + 0.22 * (1.0 - smoothstep(0.0, 0.18, vFall.z));
            diffuseColor.a *= 0.77 + 0.36 * sheen;
          ` : `
            float age = fract(2.0 * cycle);
            float d = length(vFall.xy);
            float ring = 1.0 - smoothstep(0.01, 0.09, abs(d - 0.26 - age * 1.14));
            float sheen = 0.72 * ring * sin(PI * age) + 0.28 * (1.0 - smoothstep(0.1, 0.66, d));
          `}
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.03, 1.08, 1.10), sheen);
          totalEmissiveRadiance += vec3(0.12, 0.16, 0.18) * sheen;`);
    };
  }
}

// 在两个剖面旁各找一段连续的深水。只读已生成的地形和鱼的路径，不动珊瑚和海草的随机序列。
function swimLane(meshes, right) {
  const steps = H * 2 * 4, shallow = new Uint8Array(steps + 1);
  for (const mesh of meshes) {
    const id = mesh.userData.def?.id;
    if (id !== 'terrain' && id !== 'deck' && id !== 'edge_fall') continue;
    const p = mesh.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      if (H - (right ? x : z) > 2.5 || p.getY(i) < -0.78) continue;
      shallow[Math.round((H + (right ? -z : x)) * 4)] = 1;
    }
  }
  let start = 0, length = 0;
  for (let i = 0, run = 0; i <= steps; i++) {
    run = shallow[i] ? 0 : run + 1;
    if (run > length) { length = run; start = i - run + 1; }
  }
  return { center: (start + (length - 1) / 2) / 4 - H, radius: Math.min(4.2, (length - 1) / 8 - 0.68) };
}

function addSchools(scene, meshes, paths, updates) {
  const fish = [], tau = Math.PI * 2;
  for (const right of [false, true]) {
    const lane = swimLane(meshes, right);
    if (lane.radius < 0.65) continue;
    const rows = lane.radius < 1.6 ? 2 : 4;
    lane.straight = (lane.radius - 0.64) * 2;
    lane.half = lane.straight + Math.PI * 0.64;
    const colors = right ? ['#FFD36C', '#FF8157', '#FFF1CC'] : ['#FF9246', '#FFBF4B', '#FFF0C2'];
    const offset = paths[right && paths.length > 1 ? 1 : 0][3] + (right ? Math.PI : 0);
    for (let row = 0; row < rows; row++) for (let col = -1; col <= 1; col++) {
      const i = fish.length;
      fish.push({ right, lane, offset, col, lag: row + 0.32 * (col + 1) + 0.18 * R(i, 22),
        size: 0.83 + R(i, 23) * 0.35, phase: R(i, 24) * tau, color: colors[(row + col + 1) % 3] });
    }
  }
  if (!fish.length) return;
  // 身、尾和两眼各合成一次绘制；尾巴的转轴落在身体末端。
  const instance = (geometry, color = 0xffffff) => {
    const mesh = new THREE.InstancedMesh(geometry, new THREE.MeshBasicMaterial({ color }), fish.length);
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(mesh);
    return mesh;
  };
  const body = instance(new THREE.SphereGeometry(1, 8, 5).scale(0.21, 0.107, 0.086));
  const tail = instance(new THREE.ConeGeometry(0.104, 0.16, 5).rotateZ(-Math.PI / 2).translate(-0.08, 0, 0).scale(1, 1, 0.38));
  const eyes = instance(new THREE.SphereGeometry(1, 5, 4).scale(0.024, 0.025, 0.088).translate(0.116, 0.018, 0), 0x483336);
  const pose = new THREE.Object3D();
  fish.forEach((f, i) => {
    const c = new THREE.Color(f.color);
    body.setColorAt(i, c);
    tail.setColorAt(i, c.multiplyScalar(0.81));
  });
  updates.push((t, dt, fade = 1) => {
    const phase = (t % 18) * tau / 18;
    for (let i = 0; i < fish.length; i++) {
      const f = fish[i], { right, lane, col } = f;
      // 以走过的弧长排队，跟着领头鱼走直道、拐半圆。转弯时外圈快一些，队尾不会挤成一团。
      const spread = 0.84 + 0.22 * Math.sin(phase * 2 + f.offset);
      const lap = phase * (lane.radius < 1.6 ? 2 : 1) + f.offset;
      const d = fract(lap / tau - f.lag * spread / (2 * lane.half)) * 2 * lane.half;
      const sign = d < lane.half ? 1 : -1, u = d % lane.half;
      const turn = Math.max(0, u - lane.straight) / 0.64;
      const r = 0.64 + (0.16 + 0.14 * spread) * col + 0.026 * Math.sin(4 * phase + f.phase);
      const along = lane.center + sign * (Math.min(u, lane.straight) - lane.straight / 2 + r * Math.sin(turn));
      const edge = H - 1.25 + sign * r * Math.cos(turn);
      const depth = -0.4 - sign * Math.cos(turn) * 0.087 * col * spread + 0.062 * Math.sin(3 * phase + f.phase);
      const yaw = turn + (sign < 0 ? Math.PI : 0) + (right ? Math.PI / 2 : 0);
      const wag = Math.sin(phase * 29 + f.phase);
      pose.position.set(right ? edge : along, depth, right ? -along : edge);
      pose.rotation.y = yaw + wag * 0.08;
      pose.scale.setScalar(f.size * fade);
      pose.updateMatrix();
      body.setMatrixAt(i, pose.matrix);
      eyes.setMatrixAt(i, pose.matrix);
      pose.translateX(-0.17 * f.size * fade);
      pose.rotation.y += 0.57 * wag;
      pose.updateMatrix();
      tail.setMatrixAt(i, pose.matrix);
    }
    body.instanceMatrix.needsUpdate = tail.instanceMatrix.needsUpdate = eyes.instanceMatrix.needsUpdate = true;
  });
}

// 鸟身朝本地 -z。浅色胸腹、深色翅尖和分开的尾羽留出清楚的剪影。
// 整群鸟只画三批，转弯时身体略微侧倾，翅膀绕各自的肩膀扇动。
function flock(scene, a, updates) {
  const n = a.count || 3, [x, y, z] = toThree(...a.at), birds = [];
  const pale = 0xf6ebce, back = 0x79888b, tip = 0x3e4550;
  const material = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, vertexColors: true });
  function shape(draw) {
    const pos = [], colors = [], col = new THREE.Color();
    draw((color, a, b, c) => {
      col.setHex(color);
      pos.push(...a, ...b, ...c);
      for (let j = 0; j < 3; j++) colors.push(col.r, col.g, col.b);
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mesh = new THREE.InstancedMesh(geo, material, n);
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(mesh);
    return mesh;
  }
  const body = shape(tri => {
    const crown = [0, 0.063, -0.127], keel = [0, -0.06, -0.036], rump = [0, 0.022, 0.147];
    for (const s of [-1, 1]) {
      const cheek = [s * 0.045, 0.013, -0.158], hip = [s * 0.067, 0, 0.032];
      tri(0xd88634, cheek, crown, [0, 0.012, -0.23]);
      tri(pale, cheek, crown, hip); tri(pale, cheek, keel, hip);
      tri(pale, hip, keel, rump); tri(back, hip, crown, rump);
      tri(tip, hip, [s * 0.09, 0.051, 0.238], rump);
    }
  });
  const wings = [-1, 1].map(s => shape(tri => {
    const root = [0, 0.021, -0.088], end = [0, 0.01, 0.073];
    const elbow = [s * 0.237, 0.103, -0.118], wrist = [s * 0.302, 0.087, 0.036];
    tri(back, root, elbow, wrist);
    tri(back, root, end, wrist);
    tri(tip, elbow, [s * 0.504, 0.018, 0.084], wrist);
    tri(tip, wrist, [s * 0.453, 0.012, 0.119], [s * 0.184, 0.068, 0.065]);
  }));
  for (let i = 0; i < n; i++) birds.push({
    offset: i / n * Math.PI * 2 + R(i, 19), r: a.r * (0.7 + R(i, 20) * 0.4), h: (R(i, 21) - 0.5) * 2,
  });
  const pose = new THREE.Object3D();
  updates.push((t, dt, fade = 1) => {
    const phase = (t % 18) * Math.PI / 9;
    for (let i = 0; i < n; i++) {
      const b = birds[i], ang = phase + b.offset, rise = phase * 2 + b.offset;
      const bank = 0.19 + 0.13 * Math.cos(rise);
      const flap = 0.074 + 0.56 * Math.sin(phase * 29 + i) * Math.pow(0.5 + 0.5 * Math.sin(rise * 2), 2);
      pose.position.set(x + Math.cos(ang) * b.r, y + b.h + 0.47 * Math.sin(rise), z - Math.sin(ang) * b.r);
      pose.scale.setScalar(fade);
      pose.rotation.set(0.13 * Math.cos(rise), ang, bank, 'YXZ');
      pose.updateMatrix(); body.setMatrixAt(i, pose.matrix);
      for (let k = 0; k < 2; k++) {
        pose.rotation.z = bank + (k ? flap : -flap);
        pose.updateMatrix(); wings[k].setMatrixAt(i, pose.matrix);
      }
    }
    body.instanceMatrix.needsUpdate = wings[0].instanceMatrix.needsUpdate = wings[1].instanceMatrix.needsUpdate = true;
  });
}

// 录制生长时要能跳帧和倒回。沿初始位置直接算下落和摆动，越过下沿就从上方接上。
function drift(pos, box, snow) {
  const [x0, , z0, x1, , z1] = box, base = pos.array.slice(), h = z1 - z0;
  return t => {
    for (let i = 0; i < pos.count; i++) {
      const j = i * 3, speed = snow ? 0.55 + R(i, 4) * 0.35 : 0.25 + R(i, 8) * 0.2;
      const y = z0 + h * fract((base[j + 1] - z0 - t * speed) / h);
      const dx = snow ? (Math.cos(i) - Math.cos(t * 0.9 + i)) * 0.28 :
        0.18 * t + (Math.cos(i * 1.7) - Math.cos(t * 1.3 + i * 1.7)) * 0.35;
      const dz = snow ? 0 : (Math.sin(t * 1.1 + i) - Math.sin(i)) * 0.27;
      pos.setXYZ(i, x0 + (x1 - x0) * fract((base[j] - x0 + dx) / (x1 - x0)), y, base[j + 2] + dz);
    }
    pos.needsUpdate = true;
  };
}

export function addLife(scene, meshes, world, { hd = false, lights = [], grow = false, lite = false, normalMaterial } = {}) {
  const time = { value: 0 };
  const updates = [];
  // 整条船跟随船底处的长涌，吃水、前后俯仰和左右轻晃都取自海面相同的三道波。
  // 网格仍在世界坐标里。绕水线转动后反向平移，让浮心留在原地，也让点选跟着走。
  const boats = new Map();
  for (const mesh of meshes) if (mesh.userData.boat) {
    const pivot = mesh.userData.boat;
    if (!boats.has(pivot)) boats.set(pivot, []);
    boats.get(pivot).push(mesh);
  }
  for (const [pivot, hull] of boats) {
    const { x, y, z } = pivot, origin = new THREE.Vector3(x, y, z), offset = new THREE.Vector3();
    const tilt = new THREE.Euler(), rotation = new THREE.Quaternion();
    updates.push(t => {
      const p = (t % 18) * Math.PI / 9;
      const a = x * 0.32 + z * 0.61 + p * 2, d = -x * 0.78 + z * 0.46 + p * 3, c = x * 0.42 - z * 0.18 - p;
      const dy = 0.034 * Math.sin(a) + 0.019 * Math.sin(d) + 0.012 * Math.sin(c);
      const u = 0.034 * Math.cos(a), v = 0.019 * Math.cos(d), w = 0.012 * Math.cos(c);
      tilt.set(-(0.61 * u + 0.46 * v - 0.18 * w), 0, 0.32 * u - 0.78 * v + 0.42 * w);
      rotation.setFromEuler(tilt);
      offset.copy(origin).applyQuaternion(rotation).negate().add(origin);
      offset.y += dy;
      for (let i = 0; i < hull.length; i++) {
        hull[i].position.copy(offset);
        hull[i].quaternion.copy(rotation);
      }
    });
  }
  const sz = (px) => (hd ? px * 2 : px);
  // 只减少飘散的粒子，保留相同种子的前半组。鸟、鱼和缆车仍按原数画。
  const particles = n => lite ? Math.ceil(n / 2) : n;
  // ---------------------------------------------------------------- 风：叶子按高度摆
  for (const mesh of meshes) {
    const def = mesh.userData.def;
    if (!def?.sway) continue;
    const m = mesh.material;
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = time;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uTime;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          float ph = position.x * 0.55 + position.z * 0.4;
          float k = smoothstep(0.3, 7.0, position.y);
          float breeze = mod(uTime, 18.0) * (PI2 / 18.0);
          transformed.x += (sin(breeze * 5.0 + ph) + 0.4 * sin(breeze * 9.0 + ph * 2.3)) * 0.055 * k;
          transformed.z += cos(breeze * 4.0 + ph * 1.2) * 0.033 * k;`);
    };
    m.customProgramCacheKey = () => 'sway';
  }
  // ---------------------------------------------------------------- 海面：上沿跟着涌，剖面往下渐渐收住。只让朝上的面反光。
  for (const mesh of meshes) {
    if (mesh.userData.def?.id !== 'sea') continue;
    const m = mesh.material;
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = time;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>
          ${seaWaves}
          varying float vCrest;`)
        .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
          vec3 wave = seaWave(position.xz);
          float top = step(0.5, normal.y);
          objectNormal.xz -= top * wave.yz;
          vCrest = top * (wave.x + wave.z);
          #ifdef USE_MAP
            float cycle = mod(uTime, 18.0) / 18.0;
            vMapUv += vec2(cycle, 0.07 * sin(PI2 * cycle)) + top * wave.yz;
          #endif`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          transformed.y += wave.x * smoothstep(-1.2, 0.05, position.y);`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vCrest;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          float glint = smoothstep(0.018, 0.072, vCrest);
          diffuseColor.rgb += vec3(0.11, 0.15, 0.14) * glint;`);
    };
    m.customProgramCacheKey = () => 'sea';
  }
  // ---------------------------------------------------------------- 海底：斜投影让一张光网从沙面接到正面和右边的剖面
  for (const mesh of meshes) {
    if (!mesh.userData.caustics) continue;
    const m = mesh.material;
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = time;
      // xy 是投影坐标，z 是材质强度，w 是水深。按插值后的水深收住岸边跨过水线的三角形。
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\n${seaWaves}\nvarying vec4 vCaustics;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          float depth = ${T + SEA} - position.y;
          if (abs(depth) < 0.4) depth += seaWave(position.xz).x;
          vCaustics = vec4(position.xz - position.y * vec2(0.65, 0.75), uv.x, depth);`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>
          uniform float uTime;
          varying vec4 vCaustics;
          float caustics(vec2 p) {
            // 两组波把网格慢慢揉弯，18 秒回到原位。
            float phase = mod(uTime, 18.0) * (PI2 / 18.0);
            p += 0.22 * vec2(cos(phase), sin(phase));
            p += 0.18 * sin(p.yx * vec2(2.7, 2.3) + vec2(phase, -phase));
            p += 0.07 * sin(p.yx * 5.1 + p * 2.2 - 2.0 * phase);
            // Voronoi：到最近两点的距离越接近，光越集中。
            vec2 cell = floor(p), f = fract(p);
            float d1 = 8.0, d2 = 8.0;
            for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
              vec2 offset = vec2(x, y);
              vec2 jitter = sin(mat2(127.1, 269.5, 311.7, 183.3) * (cell + offset) + phase);
              vec2 delta = offset + 0.5 + 0.31 * jitter - f;
              float d = dot(delta, delta);
              d2 = min(d2, max(d1, d));
              d1 = min(d1, d);
            }
            float edge = 1.0 - smoothstep(0.0, 0.24, sqrt(d2) - sqrt(d1));
            return edge * (0.5 + 0.65 * smoothstep(0.04, 0.42, d1));
          }`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float strength = vCaustics.z * smoothstep(0.0, 0.1, vCaustics.w);
          if (strength > 0.0) {
            diffuseColor.rgb *= 1.0 + vec3(0.65, 0.57, 0.39) * strength * caustics(vCaustics.xy);
          }`);
    };
    m.customProgramCacheKey = () => 'caustics';
  }
  // ---------------------------------------------------------------- 浪花：向岸涌时铺开，退回海里时变薄
  for (const mesh of meshes) {
    if (mesh.userData.def?.id !== 'foam') continue;
    const m = mesh.material;
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = time;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\n${seaWaves}\nvarying vec3 vSurf;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          transformed.y += seaWave(position.xz).x;
          vSurf = vec3(position.xz, uv.x);`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float uTime;\nvarying vec3 vSurf;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          vec2 p = vSurf.xy;
          if (max(abs(p.x), abs(p.y)) > ${H.toFixed(1)}) discard;
          // 每 18 秒三次涨退。沿岸错开相位，闭合的岛岸在接缝处也连续。
          float phase = mod(uTime, 18.0) * (PI2 / 18.0);
          float lag = 1.1 * cos(dot(p, vec2(0.72, 0.41)))
                    + 0.55 * sin(dot(p, vec2(-0.48, 1.05)) - phase);
          float swell = 0.5 - 0.5 * cos(3.0 * phase + lag);
          float ripple = sin(p.x * 3.1 + p.y * 2.3 + phase) * sin(p.y * 4.7 - p.x * 1.9 - phase);
          float crest = mix(0.74, 0.34, swell) + 0.075 * ripple;
          float width = mix(0.14, 0.30, swell);
          float d = vSurf.z - crest;
          // 泡沫近岸一侧厚，往海里散成细碎的泡点。
          vec2 q = p * 13.0 + 1.4 * sin(p.yx * 6.2 + p * 3.3 + phase);
          float bubbles = sin(q.x + 4.0 * p.y + phase) * sin(q.y - 5.0 * p.x - phase);
          float foam = 1.0 - smoothstep(0.025, width, abs(d) + 0.09 * bubbles);
          float flecks = smoothstep(0.15, 0.85, bubbles) * (1.0 - smoothstep(0.0, 0.2, abs(d - width)));
          float patches = sin(2.6 * p.x - 1.7 * p.y + phase) + sin(3.8 * p.y + p.x - phase);
          float fade = smoothstep(0.0, 0.1, min(vSurf.z, 1.0 - vSurf.z));
          diffuseColor.rgb *= vec3(1.1, 1.12, 1.15);
          diffuseColor.a *= max(foam, 0.58 * flecks) * fade * smoothstep(-1.55, 0.15, patches) * mix(0.55, 0.93, swell);`);
    };
    m.customProgramCacheKey = () => 'surf';
  }
  // ---------------------------------------------------------------- 溪水：横向看离岸多远，纵向沿河道量，过了弯流向仍然接得上
  for (const mesh of meshes) {
    if (mesh.userData.def?.id !== 'brook') continue;
    const m = mesh.material;
    const pond = world.actors?.find(a => a.kind === 'koi' && a.pool);
    m.roughness = 0.48;
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = time;
      // 进潭处轻轻隐去水带，免得透明面重叠画出一块方片。
      shader.uniforms.uPond = { value: pond
        ? new THREE.Vector4(pond.at[0], -pond.at[1], 1 / pond.pool[0], 1 / pond.pool[1])
        : new THREE.Vector4(100, 100, 1, 1) };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec4 vBrook; uniform vec4 uPond;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBrook = vec4(uv, 1.0 - normal.y, length((position.xz - uPond.xy) * uPond.zw));');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec4 vBrook; uniform float uTime;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          float spin = mod(uTime, 18.0) * (6.28318531 / 18.0);
          float u = vBrook.x, v = vBrook.y;
          float shore = abs(u * 2.0 - 1.0);
          float drift = v * 6.4 - spin * 10.0 + 0.7 * sin(u * 7.0 + v * 2.0 + spin * 3.0);
          float swell = sin(drift) + 0.52 * cos(v * 13.0 - spin * 21.0 - u * 6.2);
          float ridge = smoothstep(0.93, 1.52, swell);
          float jet = sin(v * 9.0 - spin * 17.0 + 0.82 * cos(u * 17.0 + v * 2.0 + spin * 2.0));
          float fan = u + 0.062 * sin(v * 4.0 - spin * 3.0 + u * 6.2);
          float sheet = 0.62 * cos(fan * 43.0 + jet) + 0.38 * sin(fan * 66.0 - 2.0 * jet);
          float threads = smoothstep(0.34, 0.92, sheet) * smoothstep(-0.65, 0.8, jet);
          float edge = smoothstep(0.42, 1.0, shore + 0.14 * sin(drift * 0.5 + u * 3.0));
          float white = 0.44 * ridge + 0.27 * threads + 0.054 * jet + 0.10 * edge;
          white += smoothstep(0.013, 0.38, vBrook.z) * (0.18 + 0.13 * sheet + 0.18 * ridge);
          vec3 tint = mix(vec3(0.037, 0.28, 0.32), vec3(0.19, 0.60, 0.55),
              0.43 + 0.22 * sin(v * 2.1) + 0.14 * swell + 0.12 * cos(u * 14.0 + spin * 2.0));
          diffuseColor.rgb = tint * (1.0 - edge * 0.17) + vec3(0.72, 0.92, 0.85) * max(white, -0.032);
          diffuseColor.a *= smoothstep(0.91, 1.055, vBrook.w);
          diffuseColor.a *= 1.0 - 0.52 * smoothstep(0.82, 1.0, shore);`);
    };
    m.customProgramCacheKey = () => 'brook';
  }
  // ---------------------------------------------------------------- 潭面：浅青色的倒影，鱼不时碰出细圈。和溪、海共用十八秒的时钟。
  for (const mesh of meshes) {
    const def = mesh.userData.def;
    if (!def?.water || def.id === 'sea' || !mesh.material.map) continue;
    const m = mesh.material, map = m.map;
    if (def.id === 'water') {
      const pond = world.actors?.find(a => a.kind === 'koi');
      if (pond) m.opacity = 0.61;
      m.roughness = 0.47;
      m.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = time;
        shader.uniforms.uPool = { value: new THREE.Vector2(pond?.at[0] ?? 0, -(pond?.at[1] ?? 0)) };
        shader.vertexShader = shader.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec2 vPond;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPond = position.xz;');
        shader.fragmentShader = shader.fragmentShader
          .replace('#include <common>', '#include <common>\nvarying vec2 vPond; uniform vec2 uPool; uniform float uTime;')
          .replace('#include <color_fragment>', `#include <color_fragment>
            vec2 p = vPond - uPool;
            float t = mod(uTime, 18.0) / 18.0;
            float a = sin(3.7 * p.x + p.y * 2.1 + PI2 * t);
            float b = sin(10.1 * p.y + a + 2.0 * sin(p.x - PI2 * t * 2.0) + PI2 * t * 4.0);
            float c = sin(4.0 * p.x - 5.0 * p.y + b + PI2 * t * 3.0);
            float light = smoothstep(1.71, 2.85, a + b + c);
            float u = fract(3.0 * t);
            vec2 src = vec2(0.67, 0.55) * sin(PI2 * floor(t * 3.0) / 3.0 + vec2(1.2, 4.2));
            float r = length(p - src) - 1.38 * u;
            float rings = (1.0 - smoothstep(0.0, 0.046, min(abs(r), abs(r + 0.17)))) * sin(u * PI);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.061, 0.36, 0.36), 0.61)
              + vec3(0.62, 0.92, 0.83) * (0.16 * light + 0.23 * rings + 0.032 * c + 0.018 * b);`);
      };
      m.customProgramCacheKey = () => 'pond';
    }
    const fall = def.id === 'waterfall';
    updates.push(t => {
      const cycle = (t % 18) / 18;
      map.offset.set(fall ? 0 : cycle, fall ? cycle * 16 : 0.105 * Math.sin(cycle * 2 * Math.PI));
    });
  }
  // ---------------------------------------------------------------- 粒子和小东西
  const first = scene.children.length;
  for (const a of world.actors || []) {
    if (a.kind === 'snow') {
      const [x0, y0, z0, x1, y1, z1] = a.box, n = particles(a.count || 200);
      const p = points(n, (i) => toThree(x0 + R(i, 1) * (x1 - x0), y0 + R(i, 2) * (y1 - y0), z0 + R(i, 3) * (z1 - z0)), ['#FFFFFF', '#EEF4FF'], { size: sz(2), opacity: 0.95, hd });
      scene.add(p);
      const pos = p.geometry.attributes.position;
      if (grow) { updates.push(drift(pos, a.box, true)); continue; }
      updates.push((t, dt) => {
        for (let i = 0; i < n; i++) {
          let y = pos.getY(i) - dt * (0.55 + R(i, 4) * 0.35);
          let x = pos.getX(i) + Math.sin(t * 0.9 + i) * dt * 0.25;
          if (y < z0) { y = z1; x = x0 + R(i, Math.floor(t)) * (x1 - x0); }
          pos.setXY(i, x, y);
        }
        pos.needsUpdate = true;
      });
    } else if (a.kind === 'leaves') {
      const [x0, y0, z0, x1, y1, z1] = a.box, n = particles(a.count || 50);
      const p = points(n, (i) => toThree(x0 + R(i, 5) * (x1 - x0), y0 + R(i, 6) * (y1 - y0), z0 + R(i, 7) * (z1 - z0)), ['#F2B3C6', '#E8A24A', '#A9CF72', '#F9D6E0', '#D9853B'], { size: sz(2), hd });
      scene.add(p);
      const pos = p.geometry.attributes.position;
      if (grow) { updates.push(drift(pos, a.box, false)); continue; }
      updates.push((t, dt) => {
        for (let i = 0; i < n; i++) {
          let y = pos.getY(i) - dt * (0.25 + R(i, 8) * 0.2);
          const x = pos.getX(i) + (Math.sin(t * 1.3 + i * 1.7) * 0.45 + 0.18) * dt, z = pos.getZ(i) + Math.cos(t * 1.1 + i) * 0.3 * dt;
          if (y < z0) { y = z1; pos.setXYZ(i, x0 + R(i, Math.floor(t) + 9) * (x1 - x0), y, -(y0 + R(i, Math.floor(t) + 10) * (y1 - y0))); continue; }
          pos.setXYZ(i, x > x1 ? x0 : x, y, z);
        }
        pos.needsUpdate = true;
      });
    } else if (a.kind === 'spray' || a.kind === 'smoke') {
      const smoke = a.kind === 'smoke', n = particles(a.count || 20), [cx, cy, cz] = toThree(...a.at), life = smoke ? 3.2 : 0.9;
      if (a.zTop != null) {
        fallingWater(meshes, time, a);
        const mist = points(particles(9), () => [cx, cy, cz], ['#ECFAFF'], { size: sz(8), opacity: 0.12, hd: true });
        mist.renderOrder = 4;
        scene.add(mist);
        const spray = mist.geometry.attributes.position;
        updates.push((t) => {
          for (let i = 0; i < spray.count; i++) {
            const age = (t % 18) * (Math.PI * 2 / 1.5) + i * 2.4;
            const x = (R(i, 31) - 0.5) * a.width + 0.12 * Math.sin(age), d = 0.18 + 0.12 * Math.cos(age);
            spray.setXYZ(i, cx + (a.front ? x : d), cy + 0.2 + 0.18 * Math.sin(age), cz + (a.front ? d : x));
          }
          spray.needsUpdate = true;
        });
      }
      const p = points(n, () => [cx, cy, cz], smoke ? ['#D8D4CE', '#C9C4BD'] : ['#FFFFFF', '#E4F4FA'], { size: sz(smoke ? 3 : 2), opacity: smoke ? 0.55 : 0.9, hd });
      if (a.cover) p.userData.cover = a.cover;
      scene.add(p);
      const pos = p.geometry.attributes.position;
      updates.push((t) => {
        for (let i = 0; i < n; i++) {
          const clock = (smoke ? t : t % 18) / life + R(i, 11);
          const age = fract(clock), k = smoke ? Math.floor(clock) : Math.floor(clock) % 20;
          const dx = (R(i, 12 + k) - 0.5) * (smoke ? 0.4 : 1.0), dz = (R(i, 13 + k) - 0.5) * (smoke ? 0.4 : 0.8);
          if (smoke) pos.setXYZ(i, cx + dx * age + age * 0.9, cy + age * 2.4, cz + dz * age);
          else pos.setXYZ(i, cx + dx * age, cy + Math.sin(age * Math.PI) * (0.35 + R(i, 14) * 0.35), cz + dz * age);
        }
        pos.needsUpdate = true;
      });
    } else if (a.kind === 'motes') {
      const [x0, y0, z0, x1, y1, z1] = a.box, n = particles(a.count || 30);
      const p = points(n, (i) => toThree(x0 + R(i, 15) * (x1 - x0), y0 + R(i, 16) * (y1 - y0), z0 + R(i, 17) * (z1 - z0)), ['#FFE2B0', '#FFF1D6'], { size: sz(1), opacity: 0.85, hd, blending: THREE.AdditiveBlending });
      scene.add(p);
      const pos = p.geometry.attributes.position, base = Float32Array.from(pos.array);
      updates.push((t) => {
        for (let i = 0; i < n; i++) pos.setXYZ(i, base[i * 3] + Math.sin(t * 0.3 + i) * 0.25, base[i * 3 + 1] + Math.sin(t * 0.21 + i * 2) * 0.2, base[i * 3 + 2] + Math.cos(t * 0.27 + i) * 0.25);
        pos.needsUpdate = true;
      });
    } else if (a.kind === 'koi') {
      const n = a.count || 3, [cx, cy, cz] = toThree(...a.at), fish = [];
      for (let i = 0; i < n; i++) {
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 6), new THREE.MeshStandardMaterial({ color: i % 2 ? '#F08A3C' : '#F4EEE6', roughness: 0.6 }));
        body.scale.set(2.3, 0.7, 0.9);
        const spot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 5), new THREE.MeshStandardMaterial({ color: i % 2 ? '#F4EEE6' : '#E2552F', roughness: 0.6 }));
        spot.position.set(0.07, 0.037, 0); spot.scale.set(1.2, 0.64, 1.15);
        const tail = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.14, 6), body.material);
        tail.rotation.z = -Math.PI / 2; tail.position.x = -0.27;
        g.add(body, spot, tail); scene.add(g); fish.push({ g, tail, ph: (i / n) * Math.PI * 2, sp: Math.PI / 9, dir: i % 2 ? 1 : -1 });
      }
      updates.push((t) => {
        for (const f of fish) {
          const phase = (t % 18) * f.sp, ang = f.ph + (phase + 0.17 * Math.sin(phase * 2 + f.ph)) * f.dir;
          const lane = f.dir > 0 ? 0.75 : 1.08;
          const x = cx + Math.cos(ang) * a.rx * lane, z = cz - Math.sin(ang) * a.ry * lane;
          f.g.position.set(x, cy, z);
          const vx = -Math.sin(ang) * a.rx * f.dir, vz = -Math.cos(ang) * a.ry * f.dir;
          f.g.rotation.y = Math.atan2(-vz, vx);
          f.tail.rotation.y = Math.sin(phase * 26 + f.ph) * 0.56;
          f.tail.position.z = Math.sin(f.tail.rotation.y) * 0.074;
        }
      });
    } else if (a.kind === 'fish') {
      if (a.paths.length) addSchools(scene, meshes, a.paths, updates);
    } else if (a.kind === 'lift') {
      // 缆车：吊椅沿缆绳一侧上山、另一侧下山，循环
      const pts = (a.pts || []).map((p) => new THREE.Vector3(...toThree(...p)));
      if (pts.length < 2) continue;
      const seg = [], total = pts.slice(1).reduce((s, p, i) => { const l = p.distanceTo(pts[i]); seg.push(l); return s + l; }, 0);
      const side = new THREE.Vector3().subVectors(pts[pts.length - 1], pts[0]).setY(0).normalize().cross(new THREE.Vector3(0, 1, 0)).multiplyScalar(a.off || 0.62);
      const mat = new THREE.MeshStandardMaterial({ color: '#D9483A', roughness: 0.6 }), rod = new THREE.MeshStandardMaterial({ color: '#3B3A44', roughness: 0.7 });
      const n = a.count || 12, chairs = [];
      for (let i = 0; i < n; i++) {
        const g = new THREE.Group();
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.34), mat); seat.position.y = -0.78;
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.05), mat); back.position.set(0, -0.62, -0.15);
        const hang = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.75, 0.03), rod); hang.position.y = -0.38;
        g.add(seat, back, hang); scene.add(g); chairs.push({ g, s: i / n });
      }
      const at = (p, d) => {
        let k = 0;
        while (k < seg.length - 1 && d > seg[k]) { d -= seg[k]; k++; }
        return p.lerpVectors(pts[k], pts[k + 1], Math.min(1, d / seg[k]));
      };
      const ang = Math.atan2(side.x, side.z);
      updates.push((t) => {
        for (const c of chairs) {
          const u = (c.s + t * 0.012) % 1, up = u < 0.5, d = (up ? u * 2 : (1 - u) * 2) * total;
          at(c.g.position, d).addScaledVector(side, up ? 1 : -1);
          c.g.rotation.y = ang;
        }
      });
    } else if (a.kind === 'birds') {
      flock(scene, a, updates);
    }
  }
  // ---------------------------------------------------------------- 灯微微闪
  lights.forEach((l, i) => { const base = l.intensity; updates.push((t) => { l.intensity = base * (1 + 0.06 * Math.sin(t * 7.3 + i * 1.9) * Math.sin(t * 2.9 + i)); }); });
  if (grow) {
    const rise = growWorld(meshes, normalMaterial);
    const actors = scene.children.slice(first);
    const opacity = actors.map(a => a.isPoints ? a.material.opacity : 1);
    return (t, dt) => {
      rise(t);
      time.value = Math.max(0, t - LIVE);
      const u = Math.min(1, time.value / 0.46), fade = u * u * (3 - 2 * u);
      for (let i = 0; i < actors.length; i++) {
        const a = actors[i];
        a.visible = fade > 0;
        if (a.isPoints) a.material.opacity = opacity[i] * fade;
        else if (a.isGroup) a.scale.setScalar(fade);
      }
      for (let i = 0; i < updates.length; i++) updates[i](time.value, dt, fade);
      for (let i = 0; i < lights.length; i++) lights[i].intensity *= fade;
    };
  }
  return (t, dt) => { time.value = t; for (const u of updates) u(t, dt); };
}
