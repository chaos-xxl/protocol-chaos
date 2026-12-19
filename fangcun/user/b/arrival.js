import * as THREE from 'three';
import { ARRIVAL, arrivalHeight } from './assembly.js';

// 只有可编辑的起步岛才准备。用原面号记住九处位置，同一个网格中的屋顶和木板不会跟着掉下来。
export function arrival(world, renderer, settled) {
  const { slots } = world.first;
  const move = { value: new THREE.Vector2() };
  const less = matchMedia('(prefers-reduced-motion: reduce)');
  let now = 0, start = -Infinity, active = null;
  function hook(material) {
    const prior = material.onBeforeCompile, key = material.customProgramCacheKey();
    material.customProgramCacheKey = () => key + '-place';
    material.onBeforeCompile = (shader, r) => {
      prior.call(material, shader, r);
      shader.uniforms.uPlace = move;
      shader.vertexShader = 'attribute float slotId; uniform vec2 uPlace;\n' +
        shader.vertexShader.replace('#include <project_vertex>',
          'if (slotId == uPlace.x) transformed.y += uPlace.y;\n#include <project_vertex>');
    };
  }
  function bind(meshes) {
    const selected = new Uint8Array(world.count), shadows = new Map();
    slots.forEach((s, i) => selected.fill(i + 1, s.mid, s.end));
    for (const mesh of meshes) {
      const { faces } = mesh.userData;
      if (!faces?.some(id => selected[id])) continue;
      const ids = new Uint8Array(faces.length * 3);
      for (let i = 0; i < faces.length; i++) ids.fill(selected[faces[i]], i*3, i*3+3);
      mesh.geometry.setAttribute('slotId', new THREE.BufferAttribute(ids, 1));
      hook(mesh.material);
      // 一些树冠和拼装物件共用投影材质。只为带位置编号的批次多留一份。
      if (!mesh.castShadow) continue;
      const old = mesh.customDepthMaterial;
      if (!shadows.has(old)) {
        const depth = old?.clone() || new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
        if (old) {
          depth.onBeforeCompile = old.onBeforeCompile;
          depth.customProgramCacheKey = old.customProgramCacheKey;
        }
        hook(depth);
        shadows.set(old, depth);
      }
      mesh.customDepthMaterial = shadows.get(old);
    }
  }
  function cancel() {
    if (!active) return;
    active = null;
    move.value.set(0, 0);
    renderer.shadowMap.needsUpdate = true;
  }
  function step(t, capture) {
    if (!capture) now = t;
    if (!active) return;
    const age = t - start;
    // 首次触地也有一帧高度为零，不要在那一帧截掉回弹。手动停住镜头后仍让图注归位。
    if (!capture && (age >= ARRIVAL || less.matches)) { cancel(); settled(); return; }
    move.value.y = capture ? 0 : arrivalHeight(age);
    renderer.shadowMap.needsUpdate = true;
  }
  return {
    bind, cancel, step,
    place(kind) {
      const i = slots.findIndex(s => s.kind === kind);
      if (i < 0 || less.matches) return;
      active = kind; start = now; move.value.x = i + 1;
      step(now, false);
    },
    lift(kind) { return kind === active ? move.value.y : 0; },
  };
}
