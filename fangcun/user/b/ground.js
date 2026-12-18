// 地形的顶点只负责大块颜色。细到一片草、一颗小石子的部分在世界坐标里补，转镜头时不会滑动。
import { Color } from 'three';
import { MATERIALS } from '../core/materials.js';
import { SIDE } from '../core/rules.js';
import { windField } from './breeze.js';

// 和海底光纹共用现有 UV 的另一半。花毯的颜色由草地材质定。
const carpet = { carpet_yellow: 2, carpet_pink: 3, carpet_blue: 4 };
export function cover(def) {
  if (def.pat?.t === 'grass') return carpet[def.id] || 1;
  if (def.id === 'sand') return -1;
  if (def.pat?.t === 'rock' || def.pat?.t === 'strata') return -2;
  return 0;
}

const rgb = id => `vec3(${new Color(MATERIALS[id].c).toArray().map(v => v.toFixed(5)).join(',')})`;
const grain = `
  varying vec4 vGround;
  float speck(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.11369, 0.13787));
    q += dot(q, q.yzx + 19.19);
    return fract((q.x + q.y) * q.z);
  }`;
const lawn = `
  vec2 p = vGround.xy;
  float kind = vGround.w;
  float fleck = (speck(floor(p * 18.0)) - 0.5) * (1.0 - smoothstep(0.045, 0.15, length(fwidth(p))));
  if (kind > 0.55) {
    float tufts = sin(p.x * 2.3 + sin(p.y * 2.5)) * cos(p.y * 1.8 - p.x * 0.64);
    float breeze = vBreeze * (.77 + .23 * tufts);
    diffuseColor.rgb *= 1.0 + tufts * 0.08 + fleck * 0.09 + (breeze - .19) * vec3(.31,.19,.08);
    // 每个格子里的花都错开一点，花毯比野草密，边缘留出断续的草色。
    vec2 cell = floor(p * 5.0);
    float seed = speck(cell + 4.5);
    if (seed < mix(0.011, 0.37, smoothstep(1.1, 1.9, kind)) * (1.0 + tufts * 0.65)) {
      vec2 q = fract(p * 5.0) - 0.32 - 0.36 * vec2(speck(cell), speck(cell.yx + 7.2));
      q -= breeze * vec2(.043,-.026);
      float d = length(q);
      float flower = 1.0 - smoothstep(0.16, 0.35, d);
      float hue = kind > 1.5 ? kind : 1.5 + 2.0 * speck(cell.yx + 1.4);
      vec3 petal = hue < 2.5 ? ${rgb('flower_yellow')} : hue < 3.5 ? ${rgb('flower_pink')} : ${rgb('hydrangea')};
      if (speck(cell + 7.8) > 0.72) petal = ${rgb('flower_white')};
      diffuseColor.rgb = mix(diffuseColor.rgb, petal, 0.86 * flower);
    }
  } else if (abs(kind + 1.0) < 0.34) {
    float crest = sin(4.0 * p.x + 19.0 * p.y + 2.8 * sin(p.x * 1.42 + p.y) + 0.46 * sin(p.x * 4.0));
    diffuseColor.rgb *= 1.0 + 0.061 * crest + 0.073 * fleck;
  } else if (kind < -1.45) {
    float vein = 18.0 * vGround.z + 3.8 * sin(p.x * 0.74 - p.y * 0.46);
    diffuseColor.rgb *= 1.0 + 0.066 * sin(vein) + 0.12 * fleck;
  }`;

const strata = `
  vec2 p = vec2(vGround.x + vGround.y, vGround.z);
  float bend = 0.088 * sin(p.x * 0.83 + p.y) + 0.035 * sin(1.66 * p.x - 2.0 * p.y) + 0.013 * sin(p.x * 5.3);
  float h = p.y + bend;
  // 让相邻的土色跨过底座的水平分界，嵌在侧面的立体石子保留原色。
  if (vGround.w > 0.995) {
    vec3 earth = mix(${rgb('rock')}, ${rgb('soil_c')}, smoothstep(-2.93, -2.79, h));
    earth = mix(earth, ${rgb('soil_a')}, smoothstep(-2.02, -1.89, h));
    earth = mix(earth, ${rgb('soil_b')}, smoothstep(-1.32, -1.19, h));
    earth = mix(earth, ${rgb('soil_top')}, smoothstep(-0.42, -0.29, h));
    diffuseColor.rgb = mix(diffuseColor.rgb, earth, 0.79);
  }
  float line = sin(21.0 * h + 0.64 * sin(p.x * 3.6));
  diffuseColor.rgb *= 1.0 + 0.089 * line + 0.078 * sin(7.4 * h) + 0.099 * (speck(floor(p * 19.0)) - 0.5);
  vec2 q = vec2(p.x * 3.3, h * 5.7), cell = floor(q);
  float k = speck(cell);
  if (k > 0.79 + 0.1 * sin(p.x * 1.2 + h * 5.1)) {
    vec2 dp = fract(q) - 0.29 - vec2(speck(cell + 19.0), speck(cell + 0.2)) * 0.42;
    dp.y += dp.x * (speck(cell - 1.5) - 0.5);
    float stone = 1.0 - smoothstep(0.09, 0.21 + 0.13 * speck(cell + 5.7), length(dp));
    diffuseColor.rgb = mix(diffuseColor.rgb, k > 0.90 ? ${rgb('stone_rim')} : ${rgb('soil_c')}, 0.35 * stone);
  }`;

export function paintGround(meshes, time) {
  for (const mesh of meshes) {
    const id = mesh.userData.def?.id, terrain = id === 'terrain';
    const base = ['soil_top', 'soil_a', 'soil_b', 'soil_c', 'rock'].includes(id);
    if (!terrain && id !== 'terrain_cut' && !base) continue;
    // 保留之前注入的海底光纹，两者都在漫反射阶段生效。
    const m = mesh.material, prior = m.onBeforeCompile, key = m.customProgramCacheKey();
    m.customProgramCacheKey = () => key + (terrain ? '-lawn' : base ? '-base' : '-cut');
    m.onBeforeCompile = (shader, renderer) => {
      prior.call(m, shader, renderer);
      if (terrain) {
        // 一阵风从树冠掠向花田。按顶点求强度，只在草地上用，水下和石头保留原色。
        shader.uniforms.uGrassTime = time;
        shader.vertexShader = shader.vertexShader
          .replace('#include <common>', `#include <common>
            uniform float uGrassTime; varying float vBreeze;
            ${windField}`)
          .replace('#include <begin_vertex>', `#include <begin_vertex>
            float wave = windField(position.xz) - uGrassTime * (PI2 / 9.) + .76;
            vBreeze = smoothstep(-.08, 1., cos(wave));`);
        shader.fragmentShader = 'varying float vBreeze;\n' + shader.fragmentShader;
      }
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec4 vGround;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vGround = vec4(position.x, -position.z, position.y, ${terrain ? 'uv.y' : '0.0'});
          ${base ? `if (abs(normal.y) < 0.001 && abs(max(abs(position.x),abs(position.z)) - ${(SIDE / 2).toFixed(1)}) < 0.021) vGround.w = 1.0;` : ''}`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\n' + grain)
        .replace('#include <color_fragment>', '#include <color_fragment>\n' + (terrain ? lawn : strata));
    };
  }
}
