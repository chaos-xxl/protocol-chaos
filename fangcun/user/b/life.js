// B 的动态：让世界活起来，但不表示任何状态，也不跟真实的时间、天气走（53 号：时间过去世界不变）。
// 每次打开都从同一个时刻开始，播同样的循环：
//   风：树冠与投影随风依次起伏
//   水：溪面和池面慢慢流，瀑布往下淌，海底光纹游动，岸边白沫涨退
//   粒子：手选的雨雪（雪山默认飘雪）、飘落的叶子和花瓣、瀑布底下的水花、烟囱的烟、屋里的浮尘
//   海豚、海龟、群鸟、林间鹿和过客共用关节网格，池里的锦鲤与缆车各有路线
import * as THREE from 'three';
import { miniatures } from './miniatures.js';
import { flock } from './birds.js';
import { ocean, reefFish } from './ocean.js';
import { startle } from './tide.js';
import { ripples, fresh, tickTouch, waterTouch, boatWave, dive, sprinkle, registerTouches, response } from './touch.js';
import { SEA as OCEAN, TREE, SNOW, startled, eddyLight, driftDirection } from './response.js';
import { beacon, shine, reflection } from './beacon.js';
import { breeze } from './breeze.js';
import { paintGround } from './ground.js';
import { people } from './people.js';
import { glade, butterflies } from './woodland.js';
import { H, SEA, T } from '../core/land/kit.js';
import { LIVE, growWorld } from './grow.js';
import { chairRoute, surfacing, swimAt } from './paths.js';

const toThree = (x, y, z) => [x, z, -y];
const fract = (v) => v - Math.floor(v);
const R = (i, k) => fract(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453);   // 粒子的初始位置，只为好看，不进世界的数据

import { seaWaves } from './waves.js';

// 只在建场景时算一遍石头周围的水。红、绿分记两股绕行的水，蓝是贴石的细沫，透明度记录背水面的回流。
function eddies(stones) {
  const n = stones.length ? 512 : 1, data = new Uint8Array(n * n * 4), k = n / (2 * H);
  function dab(i, v) { if (v > 0) data[i] = Math.max(data[i], Math.round(255 * Math.min(1, v))); }
  for (const { x, y, radius, dx, dy } of stones) {
    const x0 = (x + H) * k, y0 = (y + H) * k, r = radius * k, far = 3.8 * r;
    for (let j = Math.max(0, Math.floor(y0 - far)); j < Math.min(n, y0 + far); j++) {
      for (let i = Math.max(0, Math.floor(x0 - far)); i < Math.min(n, x0 + far); i++) {
        const a = (i + .5 - x0) / r, b = (j + .5 - y0) / r;
        const v = a * dx + b * dy, u = b * dx - a * dy, d = Math.hypot(u, v);
        const at = (i + j * n) * 4;
        const curl = 1 - Math.abs(Math.hypot(u * 0.9, Math.min(0, v)) - 1.16 + .19 * Math.max(0, v)) * 1.35;
        dab(at + (u < 0 ? 0 : 1), curl * Math.max(0, 1 - .28 * Math.max(0, v)));
        dab(at + 2, 1 - 2.7 * Math.abs(d - 1.03));
        dab(at + 3, 1 - Math.hypot(u, (v - 1.37) * .53));
      }
    }
  }
  const tex = new THREE.DataTexture(data, n, n);
  tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true;
  return tex;
}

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
function fallingWater(meshes, time, meteo, a) {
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
      shader.uniforms.uMeteo = meteo;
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

function addSchools(scene, meshes, paths, updates, rig, swimmer) {
  const fish = [], tau = Math.PI * 2;
  let count = 0;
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
      const reef = col === 0 && row % 2 === 0 ? reefFish(rig, (row === 0) !== right) : null;
      fish.push({ right, lane, offset, col, reef, index: reef ? -1 : count++, lag: row + 0.32 * (col + 1) + 0.18 * R(i, 22),
        size: 0.83 + R(i, 23) * 0.35, phase: R(i, 24) * tau, color: colors[(row + col + 1) % 3] });
    }
  }
  if (!fish.length) return;
  // 身、尾和两眼各合成一次绘制；尾巴的转轴落在身体末端。
  const instance = (geometry, color = 0xffffff) => {
    const mesh = new THREE.InstancedMesh(geometry, new THREE.MeshBasicMaterial({ color }), count);
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(mesh);
    return mesh;
  };
  const body = instance(new THREE.SphereGeometry(1, 8, 5).scale(0.21, 0.107, 0.086));
  const tail = instance(new THREE.ConeGeometry(0.104, 0.16, 5).rotateZ(-Math.PI / 2).translate(-0.08, 0, 0).scale(1, 1, 0.38));
  const eyes = instance(new THREE.SphereGeometry(1, 5, 4).scale(0.024, 0.025, 0.088).translate(0.116, 0.018, 0), 0x483336);
  const stamp = new THREE.Object3D();
  fish.forEach(f => {
    if (f.reef) return;
    const c = new THREE.Color(f.color);
    body.setColorAt(f.index, c);
    tail.setColorAt(f.index, c.multiplyScalar(0.81));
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
      const alarm = startle(swimmer, right, along);
      const edge = H - 1.25 + sign * r * Math.cos(turn);
      const out = edge + (H - .23 - edge) * .53 * alarm;
      const depth = -0.4 - sign * Math.cos(turn) * 0.087 * col * spread + 0.062 * Math.sin(3 * phase + f.phase);
      const yaw = turn + (sign < 0 ? Math.PI : 0) + (right ? Math.PI / 2 : 0);
      const wag = Math.sin(phase * 29 + f.phase + .68 * alarm * Math.sin(phase * 12));
      const pose = f.reef ? f.reef.b : stamp;
      pose.position.set(right ? out : along, depth, right ? -along : out);
      pose.rotation.y = yaw + wag * 0.08;
      dive(pose, right, col, i);
      pose.scale.setScalar(f.size * fade);
      if (f.reef) { f.reef.tail.rotation.y = .57 * wag; continue; }
      pose.updateMatrix();
      body.setMatrixAt(f.index, pose.matrix);
      eyes.setMatrixAt(f.index, pose.matrix);
      pose.translateX(-0.17 * f.size * fade);
      pose.rotation.y += 0.57 * wag;
      pose.updateMatrix();
      tail.setMatrixAt(f.index, pose.matrix);
    }
    body.instanceMatrix.needsUpdate = tail.instanceMatrix.needsUpdate = eyes.instanceMatrix.needsUpdate = true;
  });
}

function carp(scene, pond, updates) {
  const center = new THREE.Vector3(...toThree(...pond.at)), fish = [], pose = {}, old = {};
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, side: THREE.DoubleSide });
  const ivory = new THREE.Color('#FFF2D4'), orange = new THREE.Color('#FF6827'), dark = new THREE.Color('#35271D');
  // 鼻头圆、尾柄窄。斑块、眼和一对胸鳍都在同一个网格上，尾鳍在尾柄处单独摆。
  const tailShape = new THREE.BufferGeometry();
  tailShape.setAttribute('position', new THREE.Float32BufferAttribute([
    0,0,0, -.17,.105,.014, -.11,.003,0, 0,0,0, -.11,.003,0, -.15,-.071,-.012,
  ], 3));
  tailShape.computeVertexNormals();
  const tailMat = new THREE.MeshStandardMaterial({ color: '#ED7134', side: THREE.DoubleSide });
  for (let i = 0; i < (pond.count || 3); i++) {
    const vertices = [], colors = [];
    const point = (x, y, z, c) => { vertices.push(x, y, z); colors.push(c.r, c.g, c.b); };
    const oval = (k, a, c) => {
      const h = Math.sin(k * Math.PI / 13) * (0.68 + 0.58 * k / 13);
      point(-0.237 + k * 0.476 / 13, Math.sin(a) * 0.088 * h, Math.cos(a) * 0.101 * h, c);
    };
    for (let k = 0; k < 13; k++) for (let j = 0; j < 12; j++) {
      const a = j * Math.PI / 6, b = a + Math.PI / 6;
      const spot = (k >= 8 && k <= 10 && j < 6) || (k >= 4 && k <= 5 && j >= 1 && j < 5 + i % 2);
      const c = k === 11 && (j === 0 || j === 5) ? dark : spot !== !!(i % 2) ? orange : ivory;
      if (k) { oval(k, a, c); oval(k + 1, a, c); oval(k, b, c); }
      if (k < 12) { oval(k, b, c); oval(k + 1, a, c); oval(k + 1, b, c); }
    }
    for (const s of [-1, 1]) {
      point(.083, .004, .07 * s, ivory); point(-.049, -.01, .177 * s, ivory); point(-.046, -.009, .071 * s, orange);
    }
    const shape = new THREE.BufferGeometry();
    shape.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    shape.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    shape.computeVertexNormals();
    const g = new THREE.Group(), tail = new THREE.Mesh(tailShape, tailMat);
    tail.position.x = -0.216;
    g.rotation.order = 'YXZ';
    g.add(new THREE.Mesh(shape, material), tail);
    scene.add(g); fish.push({ g, tail });
  }
  updates.push(t => {
    for (let i = 0; i < fish.length; i++) {
      swimAt(pond, i, t, pose);
      startled(pond, i, t, pose, fresh.value, old);
      const f = fish[i];
      f.g.position.set(center.x + pose.x, center.y - .008 + .061 * pose.rise - pose.dip, center.z + pose.z);
      f.g.rotation.set(0, pose.yaw + .042 * pose.wag, .21 * pose.rise);
      f.tail.rotation.y = pose.wag * .58;
    }
  });
}

// 落雪和飘叶从初始位置求解，跳帧或回放不累积误差。18 秒下落整段高度的整数倍，
// 每片的起始相位与快慢不同，在上下边界渐隐后接回。颜色的第四个分量是透明度。
function drift(points, box, snow) {
  const [x0, , z0, x1, , z1] = box, h = z1 - z0;
  const pos = points.geometry.attributes.position, base = pos.array.slice(), rgb = points.geometry.attributes.color;
  const color = new THREE.BufferAttribute(new Float32Array(4 * pos.count), 4);
  const laps = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    color.setXYZW(i, rgb.getX(i), rgb.getY(i), rgb.getZ(i), 1);
    const speed = snow ? 0.55 + R(i, 4) * 0.35 : 0.25 + R(i, 8) * 0.2;
    laps[i] = Math.max(1, Math.round(18 * speed / h));
  }
  points.geometry.setAttribute('color', color);
  return t => {
    const cycle = (t % 18) / 18, p = cycle * 2 * Math.PI;
    for (let i = 0; i < pos.count; i++) {
      const j = i * 3, a = i * 1.7;
      const fall = fract((base[j + 1] - z0) / h - cycle * laps[i] + 0.028 * (Math.cos(p * 2 + i) - Math.cos(i)));
      const dx = snow ? (Math.cos(i) - Math.cos(p * 3 + i)) * 0.28 :
        0.66 * Math.sin(p + i) + (Math.cos(a) - Math.cos(p * 4 + a)) * 0.32;
      const dz = snow ? 0 : (Math.sin(p * 3 + i) - Math.sin(i)) * 0.27;
      pos.setXYZ(i, Math.max(x0, Math.min(x1, base[j] + dx)), z0 + h * fall, base[j + 2] + dz);
      color.setW(i, Math.min(1, 10 * fall, 10 * (1 - fall)));
    }
    pos.needsUpdate = color.needsUpdate = true;
  };
}

export function addLife(scene, meshes, world, { landing, hd = false, lights = [], grow = false, lite = false, normalMaterial, time = { value: 0 }, cliffs, sky } = {}) {
  const updates = [];
  const meteo = sky?.params || { value: new Float32Array(4) };
  registerTouches(world, meteo);
  // 风车帆和帆杆绕轮毂转动。角度在十八秒后连同风速扰动一起回到起点。
  for (const group of world.actors) if (group.kind === 'blades') {
    const sails = meshes.filter(o => o.userData.rotor === group);
    const axis = new THREE.Vector3(...toThree(...group.normal)).normalize();
    const pivot = new THREE.Vector3(...toThree(...group.at));
    const q = new THREE.Quaternion(), delta = new THREE.Vector3();
    updates.push(t => {
      const p = t * Math.PI / 9;
      q.setFromAxisAngle(axis, -2 * p - response.spin - (.08 + .27 * meteo.value[1]) * Math.sin(3 * p));
      delta.copy(pivot).applyQuaternion(q).negate().add(pivot);
      for (let i = 0; i < sails.length; i++) {
        sails[i].quaternion.copy(q);
        sails[i].position.copy(delta);
      }
    });
  }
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
      let dy = 0.034 * Math.sin(a) + 0.019 * Math.sin(d) + 0.012 * Math.sin(c);
      // 船身跟随风浪升降，短浪只轻轻带动船头，避免小艇剧烈翻转。
      const wind = meteo.value[1];
      const chop = x * .84 + z * 1.35 - 5 * p;
      if (wind) dy += wind * (.096 * Math.sin(chop) + .055 * Math.sin(x * 2.26 + z * .88 - 9 * p)
        + .032 * Math.sin(x * 1.37 - z * .63 - 7 * p));
      const u = 0.034 * Math.cos(a), v = 0.019 * Math.cos(d), w = 0.012 * Math.cos(c);
      tilt.set(-(0.61 * u + 0.46 * v - 0.18 * w), 0, 0.32 * u - 0.78 * v + 0.42 * w);
      tilt.x -= .042 * wind * Math.cos(chop);
      tilt.z += .029 * wind * Math.cos(chop);
      const rock = boatWave(x, z);
      dy += .22 * rock; tilt.x -= .084 * rock; tilt.z += .095 * rock;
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
  // 飘散的粒子保留相同种子的前半组。飞鸟、行人和蝴蝶在各自的路线中减量。
  const particles = n => lite ? Math.ceil(n / 2) : n;
  breeze(meshes, time, meteo);
  // ---------------------------------------------------------------- 海面：上沿跟着涌，剖面往下渐渐收住。只让朝上的面反光。
  for (const mesh of meshes) {
    if (mesh.userData.def?.id !== 'sea') continue;
    const tower = world.actors.some(a => a.kind === 'beacon');
    const m = mesh.material;
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uTouch = ripples;
      if (tower) shader.uniforms.uBeacon = shine;
      shader.uniforms.uTime = time;
      shader.uniforms.uMeteo = meteo;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>
          ${seaWaves}
          varying float vCrest; varying vec3 vWetPoint;`)
        .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
          vec3 wave = seaWave(position.xz);
          float top = step(0.5, normal.y); vWetPoint=vec3(position.xz,top);
          objectNormal.xz -= top * wave.yz;
          vCrest = top * (wave.x + wave.z);
          #ifdef USE_MAP
            float cycle = mod(uTime, 18.0) / 18.0;
            vMapUv += vec2(cycle, 0.07 * sin(PI2 * cycle)) + top * wave.yz;
          #endif`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          transformed.y += wave.x * smoothstep(-1.2, 0.05, position.y);`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vCrest;' + waterTouch + (tower ? 'uniform vec4 uBeacon;' : ''))
        .replace('#include <color_fragment>', `#include <color_fragment>
          float glint = smoothstep(0.018, 0.072, vCrest);
          diffuseColor.rgb += vec3(0.11, 0.15, 0.14) * glint;
          float waveLight=0.;
          if(vWetPoint.z>.5){
            for(int n=0;n<3;n++)waveLight+=echoLight(vWetPoint.xy,uTouch[n]);
          }
          diffuseColor.rgb += vec3(.78,.78,.67) * clamp(waveLight,-.13,1.2);
          diffuseColor.a+=max(0.,waveLight)*.28;
          ${tower ? reflection : ''}`);
    };
    m.customProgramCacheKey = () => tower ? 'sea-glow' : 'sea';
  }
  // ---------------------------------------------------------------- 海底：斜投影让一张光网从沙面接到正面和右边的剖面
  for (const mesh of meshes) {
    if (!mesh.userData.caustics) continue;
    const m = mesh.material;
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = time;
      shader.uniforms.uMeteo = meteo;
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
      shader.uniforms.uMeteo = meteo;
      shader.uniforms.uTime = time;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\n${seaWaves}\nvarying vec3 vSurf;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          transformed.y += seaWave(position.xz).x + uMeteo.y * (.022 + .049 * (1.-uv.x));
          vSurf = vec3(position.xz, uv.x);`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float uTime; uniform vec4 uMeteo;\nvarying vec3 vSurf;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          vec2 p = vSurf.xy;
          if (max(abs(p.x), abs(p.y)) > ${H.toFixed(1)}) discard;
          // 每 18 秒三次涨退。沿岸错开相位，闭合的岛岸在接缝处也连续。
          float phase = mod(uTime, 18.0) * (PI2 / 18.0);
          float lag = 1.1 * cos(dot(p, vec2(0.72, 0.41)))
                    + 0.55 * sin(dot(p, vec2(-0.48, 1.05)) - phase);
          float swell = 0.5 - 0.5 * cos(3.0 * phase + lag);
          float rush = .5 - .5 * cos(9. * phase + 1.74 * lag);
          swell = mix(swell, rush, min(1., uMeteo.y));
          float ripple = sin(p.x * 3.1 + p.y * 2.3 + phase) * sin(p.y * 4.7 - p.x * 1.9 - phase);
          float crest = mix(0.74, 0.34, swell) + 0.075 * ripple;
          crest -= uMeteo.y * .102 * swell;
          float width = mix(0.14, 0.30, swell) + uMeteo.y * (.103 + .164 * swell);
          float d = vSurf.z - crest;
          // 泡沫近岸一侧厚，往海里散成细碎的泡点。
          vec2 q = p * 13.0 + 1.4 * sin(p.yx * 6.2 + p * 3.3 + phase);
          float bubbles = sin(q.x + 4.0 * p.y + phase) * sin(q.y - 5.0 * p.x - phase);
          float foam = 1.0 - smoothstep(0.025, width, abs(d) + 0.09 * bubbles);
          float flecks = smoothstep(0.15, 0.85, bubbles) * (1.0 - smoothstep(0.0, 0.2, abs(d - width)));
          float patches = sin(2.6 * p.x - 1.7 * p.y + phase) + sin(3.8 * p.y + p.x - phase);
          foam = max(foam, uMeteo.y * (.21 + .41 * swell) * (1. - smoothstep(.069,.22,abs(d-.365)-.068*bubbles)));
          patches += uMeteo.y * .67;
          diffuseColor.a *= 1. + uMeteo.y * .27;
          float fade = smoothstep(0.0, 0.1, min(vSurf.z, 1.0 - vSurf.z));
          diffuseColor.rgb *= vec3(1.1, 1.12, 1.15);
          diffuseColor.a *= max(foam, 0.58 * flecks) * fade * smoothstep(-1.55, 0.15, patches) * mix(0.55, 0.93, swell);
          diffuseColor.a = min(1., diffuseColor.a);`);
    };
    m.customProgramCacheKey = () => 'surf';
  }
  // ---------------------------------------------------------------- 溪水：横向看离岸多远，纵向沿河道量，过了弯流向仍然接得上
  for (const mesh of meshes) {
    if (mesh.userData.def?.id !== 'brook') continue;
    const m = mesh.material;
    const pond = world.actors?.find(a => a.kind === 'koi' && a.pool);
    const eddy = eddies(mesh.userData.def.stones);
    m.roughness = 0.48;
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = time;
      shader.uniforms.uEddy = { value: eddy };
      shader.uniforms.uFresh = fresh;
      // 进潭处轻轻隐去水带，免得透明面重叠画出一块方片。
      shader.uniforms.uPond = { value: pond
        ? new THREE.Vector4(pond.at[0], -pond.at[1], 1 / pond.pool[0], 1 / pond.pool[1])
        : new THREE.Vector4(100, 100, 1, 1) };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec4 vBrook; varying vec2 vBed; varying vec3 vFresh; uniform vec4 uPond;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFresh = position; vBed = position.xz * vec2(1.,-1.) / ' + (2 * H).toFixed(1) + ' + 0.5; vBrook = vec4(uv, 1.0 - normal.y, length((position.xz - uPond.xy) * uPond.zw));');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec4 vBrook; varying vec2 vBed; uniform sampler2D uEddy; uniform float uTime;' + eddyLight)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float spin = mod(uTime, 18.0) * (6.28318531 / 18.0);
          vec4 wake = texture2D(uEddy, vBed);
          float shore = abs(vBrook.x * 2.0 - 1.0);
          float u = vBrook.x + .104 * (wake.r - wake.g);
          float v = vBrook.y + .073 * wake.a;
          float drift = v * 6.4 - spin * 10.0 + 0.7 * sin(u * 7.0 + v * 2.0 + spin * 3.0);
          float swell = sin(drift) + 0.52 * cos(v * 13.0 - spin * 21.0 - u * 6.2);
          float ridge = smoothstep(0.93, 1.52, swell);
          float jet = sin(v * 9.0 - spin * 17.0 + 0.82 * cos(u * 17.0 + v * 2.0 + spin * 2.0));
          float fan = u + 0.062 * sin(v * 4.0 - spin * 3.0 + u * 6.2);
          float sheet = 0.62 * cos(fan * 43.0 + jet) + 0.38 * sin(fan * 66.0 - 2.0 * jet);
          float threads = smoothstep(0.34, 0.92, sheet) * smoothstep(-0.65, 0.8, jet);
          float edge = smoothstep(0.42, 1.0, shore + 0.14 * sin(drift * 0.5 + u * 3.0));
          float white = 0.34 * ridge + 0.27 * threads + 0.054 * jet + 0.10 * edge;
          white += smoothstep(0.013, 0.38, vBrook.z) * (0.18 + 0.13 * sheet + 0.18 * ridge);
          vec3 tint = mix(vec3(0.037, 0.28, 0.32), vec3(0.19, 0.60, 0.55),
              0.43 + 0.22 * sin(v * 2.1) + 0.14 * swell + 0.12 * cos(u * 14.0 + spin * 2.0));
          float splash = .52 + .28 * sheet + .20 * sin(drift * 2. + u * 23.);
          white += (.67 * wake.b + .36 * max(wake.r, wake.g)) * splash + .36 * wake.a * threads;
          diffuseColor.rgb = tint * (1.0 - edge * 0.17 - wake.a * .23) + vec3(0.72, 0.92, 0.85) * max(white, -0.032);
          diffuseColor.a *= smoothstep(0.91, 1.055, vBrook.w);
          diffuseColor.a *= 1.0 - 0.52 * smoothstep(0.82, 1.0, shore);`)
        .replace('#include <opaque_fragment>', `#include <opaque_fragment>
          // 林荫里也能看见碎沫。亮痕贴住石缘，绕过去后分成断续的细线。
          float turn = max(wake.r, wake.g);
          float flecks = smoothstep(.24, .83, .58 * jet + .42 * sheet);
          float glint = wake.b * (.15 + .29 * splash) + turn * (.09 + .20 * flecks);
          ${driftDirection}
          float ripple = pondWake(vFresh, along * 1.31);
          gl_FragColor.rgb += vec3(.69, .9, .83) * glint + vec3(.8,.91,.81) * ripple;
          gl_FragColor.a = min(1., gl_FragColor.a*(1.+.48*ripple));`);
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
      const touches = [0, 1, 2].map(i => {
        if (!pond) return new THREE.Vector2(100, 100);
        const q = swimAt(pond, surfacing(pond.count || 3, i), i * 6, {});
        return new THREE.Vector2(q.x + .185 * Math.cos(q.yaw), q.z - .185 * Math.sin(q.yaw));
      });
      if (pond) m.opacity = 0.57;
      m.roughness = 0.47;
      m.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = time;
        shader.uniforms.uExtent = { value: new THREE.Vector2(1 / (pond?.pool?.[0] || 100), 1 / (pond?.pool?.[1] || 100)) };
        shader.uniforms.uTouch = { value: touches };
        shader.uniforms.uFresh = fresh;
        shader.uniforms.uPool = { value: new THREE.Vector2(pond?.at[0] ?? 0, -(pond?.at[1] ?? 0)) };
        shader.vertexShader = shader.vertexShader
          .replace('#include <common>', '#include <common>\nvarying vec2 vPond; varying vec3 vFresh;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPond = position.xz; vFresh = position;');
        shader.fragmentShader = shader.fragmentShader
          .replace('#include <common>', '#include <common>\nvarying vec2 vPond; uniform vec2 uPool, uTouch[3], uExtent; uniform float uTime;' + eddyLight)
          .replace('#include <color_fragment>', `#include <color_fragment>
            vec2 p = vPond - uPool;
            float t = mod(uTime, 18.0) / 18.0;
            float a = sin(3.7 * p.x + p.y * 2.1 + PI2 * t);
            float b = sin(10.1 * p.y + a + 2.0 * sin(p.x - PI2 * t * 2.0) + PI2 * t * 4.0);
            float c = sin(4.0 * p.x - 5.0 * p.y + b + PI2 * t * 3.0);
            float light = smoothstep(1.71, 2.85, a + b + c);
            float u = fract(3.0 * t);
            vec2 src = uTouch[int(min(2., floor(t * 3.)))];
            float r = length(p - src) - 1.74 * u * (1.4 - 0.4 * u) + 0.011 * c;
            float band = min(abs(r), abs(r + 0.16) + 0.008);
            float rings = (1.0 - smoothstep(0.004, 0.039 + min(0.024, fwidth(r)), band))
              * smoothstep(0.0, 0.054, u) * (1.0 - smoothstep(0.17, 0.96, u));
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.042, 0.39, 0.43), 0.68)
              + vec3(0.62, 0.92, 0.83) * (0.18 * light + 0.32 * rings + 0.032 * c + 0.018 * b);`)
          .replace('#include <opaque_fragment>', `#include <opaque_fragment>
            // 潭心比溪水深些。浅处透出岸边底色，波峰留一笔天光。
            float shallows = smoothstep(0.6, 1.03, length(p * uExtent) + .03 * b);
            vec3 sky = mix(vec3(.028,.341,.398), vec3(.18,.51,.481), shallows);
            gl_FragColor.rgb = mix(gl_FragColor.rgb, sky, .39)
              + vec3(.74,.98,.90) * (.30 * rings + .104 * light + .029 * a + .013 * b);
            gl_FragColor.a *= 1. - .19 * shallows;
            float tapRing = pondWake(vFresh, vec2(0.));
            gl_FragColor.rgb += vec3(.88,.97,.9) * tapRing;
            gl_FragColor.a = min(1., gl_FragColor.a * (1.+.46*tapRing));`);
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
  const first = scene.children.length, rig = miniatures();
  for (const a of world.actors || []) {
    if (a.kind === 'snow') {
      if (sky) continue;
      const [x0, y0, z0, x1, y1, z1] = a.box, n = particles(a.count || 200);
      const p = points(n, (i) => toThree(x0 + R(i, 1) * (x1 - x0), y0 + R(i, 2) * (y1 - y0), z0 + R(i, 3) * (z1 - z0)), ['#FFFFFF', '#EEF4FF'], { size: sz(2), opacity: 0.95, hd });
      scene.add(p);
      updates.push(drift(p, a.box, true));
    } else if (a.kind === 'leaves') {
      const [x0, y0, z0, x1, y1, z1] = a.box, n = particles(a.count || 50);
      const p = points(n, (i) => toThree(x0 + R(i, 5) * (x1 - x0), y0 + R(i, 6) * (y1 - y0), z0 + R(i, 7) * (z1 - z0)), ['#F2B3C6', '#E8A24A', '#A9CF72', '#F9D6E0', '#D9853B'], { size: sz(2), hd });
      scene.add(p);
      updates.push(drift(p, a.box, false));
    } else if (a.kind === 'spray' || a.kind === 'smoke') {
      // 外沿水花已跟叠泉合批；山间跌水与烟雾照旧。
      if (cliffs && a.kind === 'spray' && a.at[2] < -3) continue;
      const smoke = a.kind === 'smoke', n = particles(a.count || 20), [cx, cy, cz] = toThree(...a.at), life = smoke ? 3 : 0.9;
      if (a.zTop != null) {
        fallingWater(meshes, time, meteo, a);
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
          const clock = (t % 18) / life + R(i, 11);
          const age = fract(clock), k = Math.floor(clock) % (smoke ? 6 : 20);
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
        const phase = (t % 18) * Math.PI / 9;
        for (let i = 0; i < n; i++) pos.setXYZ(i, base[i * 3] + Math.sin(phase + i) * 0.25, base[i * 3 + 1] + Math.sin(phase + i * 2) * 0.2, base[i * 3 + 2] + Math.cos(phase + i) * 0.25);
        pos.needsUpdate = true;
      });
    } else if (a.kind === 'koi') {
      carp(scene, a, updates);
    } else if (a.kind === 'fish') {
      const swimmer = ocean(scene, rig, world, updates, () => points(particles(34), () => [0, 0, 0],
        ['#FFFFFF', '#C9F2EF'], { size: sz(2.2), hd }));
      if (a.paths.length) addSchools(scene, meshes, a.paths, updates, rig, swimmer);
    } else if (a.kind === 'lift' && a.pts?.length > 1) {
      // 吊椅、靠背、护栏和挂钩共用一批方块。挂钩始终在缆绳上，站内圆弧与两侧缆绳相切。
      const n = a.count || 12, route = chairRoute(a), pose = {}, parts = [];
      const red = 0xd9483a, rod = 0x423c40;
      function piece(x, y, z, w, h, d, color) {
        parts.push({ local: new THREE.Matrix4().makeScale(w, h, d).setPosition(x, y, z), color });
      }
      piece(0, -.78, 0, .55, .085, .36, red);
      piece(0, -.59, -.16, .55, .31, .06, red);
      piece(0, -.49, -.19, .54, .048, .029, 0xffe4aa);
      piece(0, -.04, -.075, .046, .06, .21, rod);
      piece(0, -.35, -.18, .04, .61, .04, rod);
      for (const s of [-1, 1]) {
        piece(s * .255, -.59, 0, .032, .035, .37, rod);
        piece(s * .255, -.69, .14, .032, .18, .035, rod);
      }
      const seats = new THREE.InstancedMesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial({ roughness: .65 }), n * parts.length);
      const frame = new THREE.Object3D(), stamp = new THREE.Matrix4(), dye = new THREE.Color();
      for (let i = 0; i < seats.count; i++) seats.setColorAt(i, dye.setHex(parts[i % parts.length].color));
      seats.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      seats.castShadow = !lite;
      // 吊椅用实例矩阵，群鸟用普通顶点。分开深度材质，避免拼完的第一帧重新编译两种投影。
      if (!lite) seats.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
      seats.userData.ownerFace = a.face;
      seats.boundingSphere = new THREE.Sphere().setFromPoints(a.pts.map(p => new THREE.Vector3(...toThree(...p))));
      seats.boundingSphere.radius += 1.7;
      scene.add(seats);
      updates.push((t, dt, fade = 1) => {
        frame.scale.setScalar(fade);
        for (let i = 0; i < n; i++) {
          route(i, t, pose);
          frame.position.set(pose.x, pose.y, pose.z);
          frame.rotation.y = pose.yaw;
          frame.updateMatrix();
          for (let j = 0; j < parts.length; j++)
            seats.setMatrixAt(i * parts.length + j, stamp.multiplyMatrices(frame.matrix, parts[j].local));
        }
        seats.instanceMatrix.needsUpdate = true;
      });
    } else if (a.kind === 'walk' || a.kind === 'runners') {
      people(rig, a, updates, lite);
    } else if (a.kind === 'beacon') {
      beacon(scene, updates, a.at);
    } else if (a.kind === 'glade') {
      glade(rig, a, updates);
    } else if (a.kind === 'butterflies') {
      butterflies(rig, a, updates, lite);
    } else if (a.kind === 'birds') {
      flock(rig, a, world, updates, lite);
    }
  }
  if (meshes.some(m => ['sea', 'water', 'brook'].includes(m.userData.def?.id))) sprinkle(scene, updates, OCEAN, lite);
  if (meshes.some(m => m.userData.def?.sway)) sprinkle(scene, updates, TREE, lite);
  if (sky || meshes.some(m => m.userData.def?.id === 'snow_cap')) sprinkle(scene, updates, SNOW, lite);
  rig.mount(scene, updates, lite);
  paintGround(meshes, time);
  // 在传到显卡的单精度时钟之前就折回周期。开场的淡入只做一次，不跟着环境重播。
  function animate(t, dt, fade) {
    time.value = (t % 18 + 18) % 18;
    tickTouch(t, sky?.capturing);
    landing?.step(t, sky?.capturing);
    sky?.update(t, fade);
    for (let i = 0; i < updates.length; i++) updates[i](time.value, dt, fade);
  }
  // ---------------------------------------------------------------- 灯微微闪
  lights.forEach((l, i) => {
    const base = l.intensity;
    updates.push(t => {
      const phase = (t % 18) * Math.PI / 9;
      l.intensity = base * (1 + 0.06 * Math.sin(phase * 21 + i * 1.9) * Math.sin(phase * 8 + i));
    });
  });
  if (grow) {
    const rise = growWorld(meshes, normalMaterial, grow);
    const actors = scene.children.slice(first);
    const opacity = actors.map(a => a.isPoints ? a.material.opacity : 1);
    let held = false;
    return (t, dt) => {
      rise(t);
      // 拼装期间环境时钟始终为零。回拖时复位一次，无需每帧重算鱼群和粒子。
      if (held && t <= LIVE) return;
      held = t <= LIVE;
      const age = Math.max(0, t - LIVE);
      const u = Math.min(1, age / 0.46), fade = u * u * (3 - 2 * u);
      for (let i = 0; i < actors.length; i++) {
        const a = actors[i];
        a.visible = fade > 0;
        if (a.isPoints) a.material.opacity = opacity[i] * fade;
        else if (a.isGroup) a.scale.setScalar(fade);
      }
      animate(age, dt, fade);
      for (let i = 0; i < lights.length; i++) lights[i].intensity *= fade;
    };
  }
  return (t, dt) => animate(t, dt, 1);
}
