// 风沿山谷斜着吹过去。高度从每棵树的根部算，山上的低灌木也不会整团滑动。
// 只在合批时求一次，相同积木的深、浅树冠共用一个原点，每个叶顶点一个字节。
import * as THREE from 'three';

// 树梢先弯，脚下的草地稍晚一点泛起亮边。两边用同一个世界坐标，镜头转动不改变风向。
export const windField = `float windField(vec2 p) {
  return dot(p, vec2(.39, .25)) + .27 * sin(p.y * .64);
}`;

export function crownFlex({ obj, pos }) {
  const roots = [];
  for (let i = 0; i < obj.length; i++) {
    const j = i * 9, id = obj[i];
    roots[id] = Math.min(roots[id] ?? Infinity, pos[j + 2], pos[j + 5], pos[j + 8]);
  }
  return (g, tris) => {
    const vertices = g.attributes.position, flex = new Uint8Array(vertices.count);
    for (let i = 0; i < vertices.count; i++) {
      const h = vertices.getY(i) - roots[obj[tris[Math.floor(i / 3)]]];
      flex[i] = Math.min(255, Math.max(0, Math.round((h - .12) * 66)));
    }
    g.setAttribute('flex', new THREE.BufferAttribute(flex, 1, true));
  };
}

export function breeze(meshes, time, meteo) {
  function sway(m, shadow) {
    m.customProgramCacheKey = () => shadow ? 'sway-depth' : 'sway';
    m.onBeforeCompile = shader => {
      shader.uniforms.uTime = time;
      shader.uniforms.uMeteo = meteo;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>
          uniform float uTime; uniform vec4 uMeteo; attribute float flex; varying float vSun;
          ${windField}`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          float phase = mod(uTime, 18.) * (PI2 / 18.);
          float field = windField(position.xz);
          float wave = field - 2. * phase + .46 * flex;
          float gust = smoothstep(-.08, 1., cos(wave));
          float rustle = sin(phase * 8. - field * 2. + position.y);
          float strength = uMeteo.y + .18 * uMeteo.x;
          float push = .48 + .52 * sin(field * 1.27 - 5. * phase);
          float bend = (.068 + .26 * gust + strength * (.494 + .62 * gust + .29 * push)) * flex;
          transformed.y -= .15 * strength * flex * flex * (.5 + gust);
          transformed.x += bend * (.67 + .42 * rustle) + .056 * flex * sin(wave * 2.);
          transformed.z += bend * (.42 + .33 * cos(phase * 5. - field));
          transformed.y -= .084 * gust * flex * flex;
          vSun = (.17 + .83 * flex) * (gust * (.72 + .28 * rustle) - .21);`);
      if (!shadow) shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vSun;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          diffuseColor.rgb *= 1. + vSun * vec3(.49, .32, .16);`);
    };
  }
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  sway(depth, true);
  for (const mesh of meshes) if (mesh.userData.def?.sway) {
    sway(mesh.material, false);
    mesh.customDepthMaterial = depth;
  }
}
