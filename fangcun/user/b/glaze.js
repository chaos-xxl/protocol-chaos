import * as THREE from 'three';

// 只在首次进入手捏版时制一张连续的微表面。低频留手指按压的起伏，细孔靠近才看得见。
function wax() {
  const size = 128, length = size * size;
  const field = new Float32Array(length), bytes = new Uint8Array(4 * length);
  function grit(x, y) {
    let i = Math.imul(x, 2654435761) ^ Math.imul(y, 1597334677);
    i = Math.imul(i ^ (i >>> 16), 0x7feb352d);
    i = Math.imul(i ^ (i >>> 15), 0x846ca68b);
    return ((i ^ (i >>> 16)) >>> 0) / 4294967296 - .5;
  }
  const ease = x => x * x * (3 - 2 * x);
  function wet(x, y, k) {
    const a = x * k / size, b = y * k / size, u = Math.floor(a), v = Math.floor(b);
    const tx = ease(a - u), ty = ease(b - v);
    return (grit(u, v) * (1 - tx) + grit((u + 1) % k, v) * tx) * (1 - ty) +
      (grit(u, (v + 1) % k) * (1 - tx) + grit((u + 1) % k, (v + 1) % k) * tx) * ty;
  }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const p = (x - 70) / 38, q = (y - 66) / 29 - .38 * p, ring = Math.hypot(p, q);
    const dent = Math.max(0, 1 - ring * ring);
    field[y * size + x] = .63 * wet(x, y, 5) + .21 * wet(x, y, 15) + .086 * wet(x, y, 35) +
      .045 * grit(x, y) - .23 * dent + .031 * dent * Math.sin(53 * ring);
  }
  const h = (x, y) => field[(y & 127) * size + (x & 127)];
  const pack = v => Math.min(255, Math.max(0, 128 + v));
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = (y * size + x) * 4;
    bytes[i] = pack((h(x - 1, y) - h(x + 1, y)) * 852);
    bytes[i + 1] = pack((h(x, y - 1) - h(x, y + 1)) * 852);
    bytes[i + 2] = pack(h(x, y) * 208);
    bytes[i + 3] = Math.round(255 * (grit(x + 53, y + 19) + .5));
  }
  const tile = new THREE.DataTexture(bytes, size, size, THREE.RGBAFormat);
  tile.wrapS = tile.wrapT = THREE.RepeatWrapping;
  tile.generateMipmaps = true; tile.magFilter = THREE.LinearFilter;
  tile.minFilter = THREE.LinearMipmapLinearFilter; tile.needsUpdate = true;
  return tile;
}

// 凹痕跟着原顶点走，拼装、船身和风里的叶片都不会让图案滑动。
// 同一批次只装一回，画风切换和天气变化沿用原来的材质与统一时间。
export function glaze(meshes, strength, lite) {
  const tile = { value: null };
  function dress(obj) {
    const m = obj.material, def = obj.userData.def;
    if (!m?.isMeshStandardMaterial || !def || def.bg || def.emissive || def.water || m.transparent || def.id === 'foam') return;
    const before = m.onBeforeCompile, leaf = !!def.sway;
    const key = m.customProgramCacheKey() + (leaf ? '-clay-leaf' : '-clay');
    m.customProgramCacheKey = () => key;
    m.onBeforeCompile = (s, r) => {
      before.call(m, s, r);
      // 原黏土和手捏共用程序。手绘只保留相同的 uniform 表，墨线走原路径。
      s.uniforms.uSculpt = strength;
      s.uniforms.uWax = tile;
      if (m.userData.onPaper) return;
      s.vertexShader = 'varying vec3 vSculpt;\n' + s.vertexShader.replace('#include <project_vertex>',
        'vSculpt=position;\n#include <project_vertex>');
      s.fragmentShader = 'uniform float uSculpt; uniform sampler2D uWax; varying vec3 vSculpt;\n' + s.fragmentShader;
      s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', `
        #include <normal_fragment_maps>
        if (uSculpt > .5) {
          vec2 st = vec2(dot(vSculpt,vec3(.421,.152,.389)),dot(vSculpt,vec3(-.243,.573,.137)));
          vec4 wide = texture2D(uWax,st)-.5;
          vec4 fine = ${lite ? 'vec4(0.)' : 'texture2D(uWax,st.yx*2.53+vec2(.09,.38))-.5'};
          vec2 knead = wide.xy*.218 + fine.yx*.096;
          vec3 d = mat3(viewMatrix) * vec3(knead.x,knead.y,-knead.x*.73+knead.y*.25);
          normal = normalize(normal+d-normal*dot(normal,d));
          float mottle = wide.z*.123 + fine.z*.126 + wide.w*.086 + fine.w*.061;
          diffuseColor.rgb *= 1. + mottle;
          float grey = dot(diffuseColor.rgb,vec3(.21,.68,.11));
          diffuseColor.rgb = max(vec3(.004),mix(vec3(grey),diffuseColor.rgb,1.105));
          ${leaf ? 'diffuseColor.rgb*=vec3(1.07,1.038,.87);' : ''}
        }`);
      s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
        if (uSculpt > .5) {
          float rim = pow(1.-clamp(normal.z,0.,1.),2.4);
          float sunward = clamp(dot(normal,vec3(-.555,.708,.222))+.35,0.,1.);
          float dim = 1.-smoothstep(.045,.75,dot(outgoingLight,vec3(.212,.715,.073)));
          vec3 wax = sqrt(max(vec3(.001),diffuseColor.rgb));
          outgoingLight += wax*vec3(1.,.745,.442)*(.057*sunward+.092*rim+.024*dim);
          outgoingLight += vec3(1.,.832,.664)*rim*(.042+.12*sunward);
        }
        #include <opaque_fragment>`);
    };
  }
  meshes.forEach(dress);
  return on => {
    if (on && !tile.value) tile.value = wax();
    strength.value = Number(on);
  };
}
