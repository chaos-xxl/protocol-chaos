// ?grow=1。只给 B 的显示网格附一份起点和时刻。世界的顶点和物件编号保持原样。
// 先按物件算包围盒，再按材质拆网格，让同一棵树的枝叶和树干、楼的内外墙一起长。
import * as THREE from 'three';
import { BASE, SIDE } from '../core/rules.js';

export const LIVE = 6.6;

export function growthPlan({ count, pos, mat, materials, obj }) {
  const groups = [], owner = new Uint32Array(count);
  let last = 0;
  for (const id of obj) last = Math.max(last, id);
  for (let i = 0; i < count; i++) {
    // 编号 0 是没包在 object 里的零件。只把连续的一段看作一组，免得把几栋楼的窗户合在一起。
    owner[i] = obj[i] || (i > 0 && !obj[i - 1] ? owner[i - 1] : ++last);
    const g = groups[owner[i]] ??= { x0: Infinity, y0: Infinity, z0: Infinity, x1: -Infinity, y1: -Infinity, z1: -Infinity, ids: new Set() };
    const m = materials[mat[i]];
    g.ids.add(m.id);
    if (m.sway) g.leaves = true;
    for (let j = 9 * i; j < 9 * i + 9; j += 3) {
      g.x0 = Math.min(g.x0, pos[j]); g.x1 = Math.max(g.x1, pos[j]);
      g.y0 = Math.min(g.y0, pos[j + 1]); g.y1 = Math.max(g.y1, pos[j + 1]);
      g.z0 = Math.min(g.z0, pos[j + 2]); g.z1 = Math.max(g.z1, pos[j + 2]);
    }
  }
  // 找到跨层的外墙和楼板，优先用整栋楼的包围盒。灯、窗格和二楼的家具也跟着底层升起。
  const buildings = groups.filter(g => {
    const { ids } = g;
    return g.x1 - g.x0 > 2.3 && g.y1 - g.y0 > 2 &&
      (ids.has('floor_wood') || ids.has('office_core') || ids.has('membrane') || ids.has('shop_green') ||
       ids.has('brick') || ids.has('greenhouse_glass') || ids.has('roof_grey') || ids.has('roof_red') ||
       (ids.has('glass_warm') && ids.has('stone_trim')));
  }).sort((a, b) => (b.z1 - b.z0) - (a.z1 - a.z0));
  const flow = g => Math.max(0, Math.min(1, 0.5 + (g.x0 + g.x1 - g.y0 - g.y1) / 80));
  const origins = groups.map(g => {
    const { ids, x0, x1, y0, y1, z0, z1 } = g, x = (x0 + x1) / 2, y = (y0 + y1) / 2;
    if (ids.has('terrain') || ids.has('soil_a') || z1 < 0 && ids.has('rock')) return [0, -BASE, 0, 0];
    if (ids.has('sea') || ids.has('foam')) return [x, -1.26, -y, 1];
    if (ids.has('water') || ids.has('brook') || ids.has('waterfall')) return [x, z0, -y, 1.5];
    if (ids.has('edge_fall')) return [x, z1, -y, 2];
    // 有些物件是散布全岛的一组花或卵石，沿地面长出，不要从这一组的中心横穿山坡。
    if (ids.has('coral') || ids.has('track_red') || (g.leaves && (x1 - x0 > 12 || y1 - y0 > 12))) return [x, z0, -y, 2.5];
    const house = buildings.find(h => x >= h.x0 - 0.48 && x <= h.x1 + 0.48 && y >= h.y0 - 0.72 && y <= h.y1 + 0.48 &&
      z0 >= h.z0 - 0.21 && z0 < Math.max(h.z1, h.z0 + 4) + 0.12);
    // 负号代表整栋楼，连窗台和屋顶都从同一块地基展开。
    if (house) return [(house.x0 + house.x1) / 2, house.z0, -(house.y0 + house.y1) / 2, -(2.58 + 1.1 * flow(house))];
    const wide = (x1 - x0 > 4 || y1 - y0 > 4) && !ids.has('hull');
    if (wide || ids.has('paving_plaza') || ids.has('stone_wall')) {
      return [x, Math.min(z0, 0), -y, 2.6 + 1.18 * flow(g)];
    }
    if (z1 - z0 > 3 && !g.leaves) return [x, z0, -y, -(2.93 + flow(g))];
    const lag = 0.5 + 0.5 * Math.sin(1.49 * x + 0.71 * y);
    return [x, z0, -y, 4.26 + 1.1 * flow(g) + 0.41 * lag];
  });
  return i => origins[owner[i]];
}

// 每个三角形的三个顶点用同一个起点。海水在 B 里另有细分，整块共用同一组参数。
export function bindGrowth(mesh, tris, plan) {
  const n = mesh.geometry.attributes.position.count, data = new Float32Array(n * 4);
  const sea = mesh.userData.def.id === 'sea';
  for (let j = 0; j < n; j += 3) {
    const p = plan(tris[sea ? 0 : j / 3]);
    data.set(p, j * 4); data.set(p, j * 4 + 4); data.set(p, j * 4 + 8);
  }
  if (mesh.userData.def.id === 'fall_pool' || mesh.userData.def.id === 'froth') {
    for (let j = 0; j < data.length; j += 4) {
      data[j + 1] = -BASE;
      data[j + 3] = 2.25;
    }
  }
  mesh.geometry.setAttribute('sprout', new THREE.BufferAttribute(data, 4));
}

const sprout = `
  attribute vec4 sprout;
  uniform float growing;
  vec3 rise(vec3 p) {
    if (growing >= ${LIVE.toFixed(1)}) return p;
    float s = sprout.w;
    vec3 root = sprout.xyz;
    float lag = clamp(0.5 + (position.x + position.z) * 0.021, 0., 1.);
    if (s < 0.) {
      float t = growing + s;
      if (t <= 0.) return root;
      p.xz = mix(root.xz, p.xz, smoothstep(0., 0.94, t));
      p.y = mix(root.y - 0.08, p.y, smoothstep(0., 1.42, t));
    } else if (s == 0.) {
      // 底座各层共用变换，山头稍迟。从背后向前推，公共边不裂开。
      float base = smoothstep(0., 1.45, growing);
      p.xz *= smoothstep(0., 1.14, growing);
      p.y = mix(root.y, min(p.y, 0.), base) + max(p.y, 0.) * smoothstep(0.46, 1.67 + 0.45 * lag, growing);
    } else if (s < 2.) {
      // 海水从沙底抬高，溪水、池水从各自的河床里漫上来。
      if (growing < 1.32) return root;
      float fill = smoothstep(1.32 + 0.43 * lag, 2.42 + 0.49 * lag, growing);
      if (s == 1.) p.y = mix(root.y, p.y, fill);
      else p.y -= (1. - fill) * (0.84 + max(0., p.y - root.y) * 0.46);
    } else if (s == 2.) {
      if (growing < 2.55) return root;
      float fall = smoothstep(2.55, 3.29, growing);
      p.xz = mix(min(p.xz, vec2(${(SIDE / 2).toFixed(1)})), p.xz, fall);
      p.y = mix(root.y, p.y, fall * fall);
    } else if (s == 2.25) {
      p = mix(root, p, smoothstep(3.22, 3.57, growing));
    } else if (s == 2.5) {
      if (growing < 4.41) return root;
      float t = smoothstep(4.41 + lag, 5.43 + lag, growing);
      p.y -= (1. - t) * 2.;
    } else if (s < 4.) {
      // 跑道、栈桥、垫台沿原来的轮廓升起。
      if (growing <= s) return root;
      p.y = mix(root.y, p.y, smoothstep(s, s + 1.34, growing));
    } else {
      float t = smoothstep(s, s + 0.8, growing);
      if (t < 1.) p = root + (p - root) * vec3(t, t * (1. + 0.47 * (1. - t)), t);
    }
    return p;
  }
`;

export function growWorld(meshes, normalMaterial) {
  const clock = { value: 0 };
  // 可见表面、投影和像素模式的法线用同一个时钟。海底光纹要等水漫上来再显现。
  const hook = (material, caustics = false) => {
    const prior = material.onBeforeCompile, key = material.customProgramCacheKey();
    material.customProgramCacheKey = () => key + '-grow';
    material.onBeforeCompile = (shader, renderer) => {
      prior.call(material, shader, renderer);
      shader.uniforms.growing = clock;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\n' + sprout)
        .replace('#include <project_vertex>', `transformed = rise(transformed);
          ${caustics ? 'vCaustics.z *= smoothstep(1.52, 2.75, growing);' : ''}
          #include <project_vertex>`);
    };
  };
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  hook(depth);
  if (normalMaterial) hook(normalMaterial);
  for (const mesh of meshes) {
    if (mesh.userData.def.bg) continue;
    hook(mesh.material, mesh.userData.caustics);
    if (mesh.castShadow) mesh.customDepthMaterial = depth;
  }
  return t => { clock.value = t; };
}
