// ?grow=1。只让显示网格参与拼装，画完仍是原先的世界。
import * as THREE from 'three';
export { growthPlan } from './assembly.js';

export const LIVE = 2.4;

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
  vec3 assemble(vec3 p) {
    if (growing >= ${LIVE}) return p;
    float u = (growing - dropPlan.x) / dropPlan.z;
    if (u >= 1.) return p;
    if (u < 0.) return vec3(0.);
    // 每件只在竖直方向平移，快到时收速，贴合后不回弹。
    float left = 1. - u;
    p.y += dropPlan.y * left * (.08 + .92 * left * left);
    return p;
  }
`;

export function growWorld(meshes, normalMaterial) {
  const clock = { value: 0 };
  // 可见表面、投影和像素模式的法线用同一个时钟。海底光纹等海水落定后再显现。
  const hook = (material, caustics = false) => {
    const prior = material.onBeforeCompile, key = material.customProgramCacheKey();
    material.customProgramCacheKey = () => key + '-grow';
    material.onBeforeCompile = (shader, renderer) => {
      prior.call(material, shader, renderer);
      shader.uniforms.growing = clock;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\n' + assembly)
        .replace('#include <project_vertex>', `transformed = assemble(transformed);
          ${caustics ? 'vCaustics.z *= smoothstep(.13, .38, growing);' : ''}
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
