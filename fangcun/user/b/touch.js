import * as THREE from 'three';
import { seaLevel } from './tide.js';
import { SEA, TREE, FRESH, SNOW, MILL, LIGHT, wheelTurn } from './response.js';

// 每个浏览器页面只画一座岛。最多留最近三次触碰，直接复用着色器向量。
// 位置用场景坐标，年龄用 life 传来的连续时间，越过第 18 秒也不会重放。
const waves = Array.from({ length: 3 }, () => new THREE.Vector4(0, 0, -1, 0));
export const fresh = { value: waves.map(() => new THREE.Vector4(0, 0, -1, 0)) };
export const response = { spin: 0, glow: -1 };
let millAt = -Infinity, lightAt = -Infinity, mill, tower, meteo;
const events = waves.map(() => ({ x: 0, y: 0, z: 0, at: -Infinity, kind: 0, age: -1 }));
export const ripples = { value: waves }, branch = { value: new THREE.Vector4(0, 0, -1, 0) };
let next = 0, now = 0;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

export function registerTouches(world, sky) {
  tower = world.actors.find(a => a.kind === 'beacon');
  mill = world.actors.find(a => a.kind === 'mill');
  meteo = sky;
}

export function touchKind(h) {
  const { def, faces } = h.object.userData;
  const index = faces?.[h.faceIndex];
  if (tower && index >= tower.start && index < tower.end) return LIGHT;
  if (mill && index >= mill.start && index < mill.end) return MILL;
  const id = def?.id, up = h.face.normal.y;
  if (id === 'sea' && up > .64) return SEA;
  if ((id === 'water' || id === 'brook') && up > .22) return FRESH;
  if (id === 'snow_cap' || ((id === 'snow' || id === 'ski_run') && up > .25)) return SNOW;
  const wintry = meteo?.value[3] > .31;
  if (id === 'terrain' && up > .31) {
    // 地表里滑雪道、裸岩和青草共用一张网格，取实际命中的顶点色。
    const color = h.object.geometry.attributes.color;
    if ((wintry && h.point.y > .15) || (color && color.getX(h.face.a) > .77 && color.getZ(h.face.a) > .75)) return SNOW;
  }
  if (def?.sway && id !== 'seaweed' && id !== 'moss' && h.point.y > .62) return wintry ? SNOW : TREE;
  return 0;
}

export function tap(kind, p) {
  if (!kind || reduce.matches) return;
  if (kind === MILL) { if (now - millAt >= 2.6) millAt = now; return; }
  if (kind === LIGHT) { lightAt = now; return; }
  const e = events[next];
  e.at = now; e.kind = kind; e.x = p.x; e.y = p.y; e.z = p.z;
  next = (next + 1) % events.length;
}

export function tickTouch(t, capture) {
  const clear = !capture && (t < now || reduce.matches);
  if (!capture) now = t;
  if (clear) lightAt = millAt = -Infinity;
  response.glow = capture || t - lightAt > 3.4 ? -1 : t - lightAt;
  response.spin = capture ? 0 : wheelTurn(t - millAt);
  let last = Infinity;
  for (let i = 0; i < events.length; i++) {
    const e = events[i];
    if (clear) e.at = -Infinity;   // 重播拼装要清空。临时拍分享卡只隐藏，返回时继续。
    const a = t - e.at;
    e.age = capture || a < 0 || a > 3.4 ? -1 : a;
    waves[i].set(e.x, e.z, e.kind === SEA && e.age < 2.1 ? e.age : -1, 1);
    fresh.value[i].set(e.x, e.z, e.kind === FRESH && e.age < 2.1 ? e.age : -1, e.y);
    if ((e.kind === TREE || e.kind === SNOW) && e.age >= 0 && e.age < last) {
      last = a;
      branch.value.set(e.x, e.z, a, e.y);
    }
  }
  if (last === Infinity) branch.value.z = -1;
}

// 宣传页覆盖了一层旋转手势。只接受画布内的归一化坐标，不向外返回物件或记录。
export function previewTouch(camera, meshes) {
  const surfaces = meshes.filter(m => m.userData.def?.id === 'sea' || m.userData.faces);
  const ray = new THREE.Raycaster(), point = new THREE.Vector2(), hits = [];
  return (x, y) => {
    if (!(x >= 0 && x <= 1 && y >= 0 && y <= 1)) return false;
    point.set(x * 2 - 1, 1 - y * 2);
    ray.setFromCamera(point, camera);
    hits.length = 0;
    ray.intersectObjects(surfaces, false, hits);
    for (const h of hits) {
      if (!h.object.visible) continue;
      const kind = touchKind(h);
      if (kind) {
        tap(kind, h.point);
        return !reduce.matches;
      }
      if (!h.object.userData.def?.water) return false;
    }
    return false;
  };
}

export function boatWave(x, z) {
  let q = 0;
  for (let i = 0; i < waves.length; i++) {
    const p = waves[i];
    if (p.z < 0) continue;
    const d = Math.hypot(x - p.x, z - p.y);
    const s = p.z - Math.max(0, d - .65) / 5.8;
    if (s > 0 && s < 1.45 && d < 10) q += Math.sin(9.9 * s) * Math.exp(-s * 2.6) * (1 - d * .09);
  }
  return Math.max(-1, Math.min(1, q));
}

// 在本帧既有路线的基础上避开落点。波消失后自然游回原来的位置。
export function dive(fish, right, col, i) {
  const pos = fish.position;
  for (let k = 0; k < waves.length; k++) {
    const p = waves[k];
    if (p.z < 0) continue;
    const dx = pos.x - p.x, dz = pos.z - p.y, d = Math.hypot(dx, dz);
    const u = (p.z - d * .085 - (i % 3) * .03) / 1.48;
    if (d > 5 || u <= 0 || u >= 1) continue;
    const a = Math.sin(Math.PI * Math.sqrt(u)) ** 2 * (1 - .19 * d);
    const across = (right ? dz : dx), s = across > .06 ? 1 : across < -.06 ? -1 : i % 2 ? 1 : -1;
    const run = (.88 + .24 * Math.cos(i * 2.2)) * a * s;
    const deep = .23 * a * (1 - col * .16);
    if (right) { pos.z = Math.max(-11.65, Math.min(11.65, pos.z + run)); pos.x += a * .55 * (11.77 - pos.x); }
    else { pos.x = Math.max(-11.65, Math.min(11.65, pos.x + run)); pos.z += a * .55 * (11.77 - pos.z); }
    pos.y -= deep;
    fish.rotation.y += a * (.48 * s + .11 * Math.sin(u * 32));
  }
}

export const waterTouch = `
  uniform vec4 uTouch[3];
  varying vec3 vWetPoint;
  float echoLight(vec2 here,vec4 ripple) {
    float age=ripple.z;
    if(age<0.)return 0.;
    vec2 p=here-ripple.xy;
    float r=length(p)+.02*sin(4.2*p.x+2.5*p.y+age*2.);
    float rad=age*(6.15-.59*age);
    float v=r-rad;
    float w=.065+.078*age;
    float peak=1.-smoothstep(.04,w+.10,abs(v));
    float next=1.-smoothstep(.01,w+.033,abs(v+.64));
    float last=1.-smoothstep(.01,w,abs(v+1.15));
    float shade=1.-smoothstep(.0,w+.16,abs(v-.23));
    float flick=.79+.21*sin(p.x*3.8+p.y*2.3)*sin(p.x*1.5-p.y*4.2);
    return (peak+.65*next+.34*last-.26*shade)*flick*(1.-smoothstep(.19,1.63,age));
  }
`;
// 短促的水花和树冠翻出的叶片合批，在同一处接收命中点，不追着相机走。
export function sprinkle(scene, updates, kind, lite) {
  const wood = kind === TREE, snow = kind === SNOW;
  const n = lite ? 13 : 23;
  const g = wood || snow ? new THREE.OctahedronGeometry(1, 0) : new THREE.SphereGeometry(1, 6, 4);
  const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const dust = new THREE.InstancedMesh(g, mat, events.length * n);
  dust.frustumCulled = false;
  dust.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const obj = new THREE.Object3D(), c = new THREE.Color();
  const colors = snow ? [0xfffefa, 0xdef2ff, 0xb8d5e6, 0xffffff, 0xfff1da] : wood ? [0x9bb24c, 0xf7cf63, 0xec9b4b, 0xfde498, 0xa3c475, 0xc7db60] : [0xeefeff, 0x99dfe4, 0xe9fff8, 0xc4eef1];
  for (let k = 0; k < n * events.length; k++) dust.setColorAt(k, c.setHex(colors[k % colors.length]));
  scene.add(dust);
  const seed = (j, a) => { const x = Math.sin(j * 78.163 + a * 92.85) * 1307.32; return x - Math.floor(x); };
  const parts = Array.from({ length: n }, (_, j) => {
    const angle = j * 2.399 + .43 * seed(j, 1);
    return { r: seed(j, 2), h: seed(j, 3), f: seed(j, 4), x: Math.cos(angle), z: Math.sin(angle) };
  });
  let warm = true;
  updates.push((t, dt, fade) => {
    let count = 0;
    for (let i = 0; i < events.length; i++) {
      const e = events[i];
      if (e.age < 0 || e.age > (wood || snow ? 3.1 : 1.23)) continue;
      const inland = e.kind === FRESH;
      if (e.kind !== kind && !(inland && kind === SEA)) continue;
      for (let j = 0; j < n; j++) {
        const p = parts[j], a = e.age - p.r * (wood ? .32 : .095);
        if (a <= 0) continue;
        if (snow) {
          const u = a / (1.19 + 1.27 * p.f);
          if (u >= 1) continue;
          const r = (.48 + p.h * 1.56) * (1 - Math.exp(-3.31 * a));
          const size = (.068 + .126 * p.r) * Math.min(1, 13 * u, 3.2 * (1 - u)) * fade;
          obj.position.set(e.x + p.x * r + .75 * a + .26 * u * Math.sin(4.8*a + j),
            e.y + .056 + (.74 + p.h*1.23) * (1 - Math.exp(-5.2*a)) - u*u*(2.84 + p.f*3.4),
            e.z + p.z * r + .14 * a + .26 * u * Math.sin(2.7*a + j));
          obj.rotation.set(a * 2.4 + j, j, a * 4.5);
          obj.scale.set(size, size * .79, size * .87);
        } else if (wood) {
          const u = a / (1.88 + .8 * p.f);
          if (u >= 1) continue;
          const r = (.63 + p.h * 1.8) * (1 - Math.exp(-3.3 * a));
          const size = (.107 + .138 * p.f) * Math.min(1, 11 * u, 5 * (1 - u)) * fade;
          obj.position.set(e.x + p.x * r + .63 * a + .49 * Math.sin(3.6 * a + p.h * 5) * u,
            e.y + .12 + (1.15 + p.h * 1.6) * (1 - Math.exp(-a * 5)) - u * u * (4.2 + 1.9 * p.f) + .11 * Math.cos(a * 8 + p.r * 9),
            e.z + p.z * r + .46 * Math.cos(p.h * 4 + 2.8 * a) * u + .18 * a);
          obj.rotation.set(j + a * 5, p.r * 5 + a * 3.6, j * 2.2 + Math.sin(a * 6 + p.f * 4));
          obj.scale.set(size, size * .115, size * .55);
        } else {
          const r = a * (.83 + p.r * 2.38) * (inland ? .63 : 1);
          const rise = a * (2.43 + p.h * 2.26 - 4.9 * a) * (inland ? .78 : 1);
          if (rise < 0) continue;
          const x = e.x + p.x * r, z = e.z + p.z * r;
          if (Math.abs(x) > 12 || Math.abs(z) > 12) continue;
          const size = (.036 + .060 * p.f) * Math.min(1, 7 * rise) * fade;
          obj.position.set(x, (inland ? e.y : seaLevel(x, z, t)) + rise + .07, z);
          obj.rotation.set(p.z * .48, 0, -p.x * .48); obj.scale.set(size, size * 1.38, size);
        }
        obj.updateMatrix(); dust.setMatrixAt(count++, obj.matrix);
      }
    }
    // 首帧预热材质，空闲时不提交粒子绘制。
    if (warm && !count) {
      obj.scale.setScalar(0); obj.updateMatrix();
      dust.setMatrixAt(0, obj.matrix); count = 1;
    }
    warm = false; dust.count = count; dust.visible = !!count;
    if (count) dust.instanceMatrix.needsUpdate = true;
  });
}
