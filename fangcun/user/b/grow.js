// ?grow=1。只让显示网格参与拼装，画完仍是原先的世界。
import * as THREE from 'three';
export { growthPlan } from './assembly.js';

export const LIVE = 2.4;

// 着色器合批前已经确定每个面的行程。三个顶点共享同一个变换，细分的海水也一样。
export function bindGrowth(mesh, tris, plan) {
  const n = mesh.geometry.attributes.position.count, data = new Float32Array(n * 8);
  const sea = mesh.userData.def.id === 'sea';
  for (let j = 0; j < n; j += 3) {
    const p = plan(tris[sea ? 0 : j / 3]);
    data.set(p, j * 8); data.set(p, j * 8 + 8); data.set(p, j * 8 + 16);
  }
  const moves = new THREE.InterleavedBuffer(data, 8);
  mesh.geometry.setAttribute('piece', new THREE.InterleavedBufferAttribute(moves, 4, 0));
  mesh.geometry.setAttribute('flight', new THREE.InterleavedBufferAttribute(moves, 4, 4));
}

const assembly = `
  attribute vec4 piece, flight;
  uniform float growing;
  vec3 assemble(vec3 p) {
    if (growing >= ${LIVE}) return p;
    float u = (growing - piece.w) / flight.w;
    if (u >= 1.) return p;
    if (piece.w == 0.) {
      // 底座带着整个地表一同就位，留出时间让目光跟上第一组积木。
      float drop = pow(1. - clamp(u, 0., 1.), 3.);
      return mix(p, piece.xyz, .52 * drop) + flight.xyz * drop;
    }
    if (u <= 0.) return piece.xyz;
    // 出场只用开头几帧等比显形。先收拢平面位置，再沿竖直方向扣下最后一小段。
    float appear = smoothstep(0., .23, u);
    float slide = 1. - smoothstep(.045, .8, u);
    float seat = 1. - smoothstep(.18, .86, u);
    float snap = 1. - smoothstep(.78, 1., u);
    vec3 travel = flight.xyz * vec3(slide, .84 * seat + .16 * snap, slide);
    return mix(piece.xyz, p, appear) + travel;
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
