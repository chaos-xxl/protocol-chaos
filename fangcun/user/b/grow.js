// ?grow=1。只让显示网格参与拼装，画完仍是原先的世界。
import * as THREE from 'three';
import { SIDE } from '../core/rules.js';
import { boardAt, LIVE, plate } from './assembly.js';
export { growthPlan, LIVE } from './assembly.js';

// 着色器合批前已经确定每个面的行程。三个顶点共享同一个变换，细分的海水也一样。
export function bindGrowth(mesh, tris, plan) {
  const n = mesh.geometry.attributes.position.count, data = new Float32Array(n * 3);
  const sea = mesh.userData.def.id === 'sea';
  for (let j = 0; j < n; j += 3) {
    const p = plan(tris[sea ? 0 : j / 3]);
    data.set(p, j * 3); data.set(p, j * 3 + 3); data.set(p, j * 3 + 6);
  }
  mesh.geometry.setAttribute('dropPlan', new THREE.BufferAttribute(data, 3));
}

const assembly = `
  attribute vec3 dropPlan;
  uniform float growing;
  uniform mat4 board;
  float phase() { return (growing - dropPlan.x) / dropPlan.z; }
  // 空中的积木沿竖直方向落下，接近落点才跟随底板，已落地的物体保持刚性连接。
  float attached() { return smoothstep(.84, 1., phase()); }
  vec3 assemble(vec3 p) {
    if (growing >= ${LIVE.toFixed(1)}) return p;
    float u = phase();
    if (u < 0.) return vec3(0.);
    float left = max(0., 1. - u);
    vec3 base = mix(p, (board * vec4(p, 1.)).xyz, attached());
    base.y += dropPlan.y * left * (.26 + .74 * left * left);
    return base;
  }
`;

export function growWorld(meshes, normalMaterial, plan) {
  const clock = { value: 0 }, board = { value: new THREE.Matrix4() };
  const tilt = new THREE.Euler(), pose = {};
  const floor = meshes.find(mesh => mesh.userData.def.bg);
  // 可见表面、投影和像素模式的法线用同一个时钟。海底光纹等海水落定后再显现。
  const hook = (material, caustics = false) => {
    const prior = material.onBeforeCompile, key = material.customProgramCacheKey();
    material.customProgramCacheKey = () => key + '-grow';
    material.onBeforeCompile = (shader, renderer) => {
      prior.call(material, shader, renderer);
      shader.uniforms.growing = clock;
      shader.uniforms.board = board;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\n' + assembly)
        .replace('#include <defaultnormal_vertex>', `if (growing < ${LIVE.toFixed(1)}) {
            objectNormal = mix(objectNormal, mat3(board) * objectNormal, attached());
          }
          #include <defaultnormal_vertex>`)
        .replace('#include <project_vertex>', `transformed = assemble(transformed);
          ${caustics ? 'vCaustics.z *= smoothstep(.13, .38, growing);' : ''}
          #include <project_vertex>`);
    };
  };
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  hook(depth);
  const shadows = new Set([depth]);
  if (normalMaterial) hook(normalMaterial);
  for (const mesh of meshes) {
    if (mesh.userData.def.bg) continue;
    hook(mesh.material, mesh.userData.caustics);
    if (mesh.castShadow) {
      const m = mesh.customDepthMaterial ??= depth;
      // 所有树冠共用一份随风的深度材质，拼装变换也只能叠加一次。
      if (!shadows.has(m)) { hook(m); shadows.add(m); }
    }
  }
  // 新岩层、水帘和地表是同一块底板。复用底板的行程和着陆矩阵，整组只算一次。
  const rim = plan.cliffs?.group;
  if (rim) rim.matrixAutoUpdate = false;
  function follow(t, board) {
    const left = Math.max(0, 1 - t / plate[2]);
    rim.matrix.copy(board);
    rim.matrix.elements[13] += plate[1] * left * (.26 + .74 * left * left);
    rim.matrixWorldNeedsUpdate = true;
  }
  return t => {
    if (t >= LIVE && clock.value >= LIVE) return;
    clock.value = t;
    const m = board.value;
    if (t >= LIVE || !plan.feedback) {
      m.identity();
      if (rim) follow(t, m);
      if (floor) floor.position.y = 0;
      return;
    }
    boardAt(plan.hits, t, pose);
    m.makeRotationFromEuler(tilt.set(pose.rx, 0, pose.rz));
    m.setPosition(0, pose.sink, 0);
    if (rim) follow(t, m);
    // 接影面始终不高于底板最低的角，翘起的一侧自然露出空隙。
    if (floor) floor.position.y = Math.min(0, pose.sink - SIDE / 2 * (Math.abs(m.elements[1]) + Math.abs(m.elements[9])));
  };
}
