// 手绘版用现有颜色和正交深度。共用黏土版的场景、阴影、动画、拾取和离线存图。
// 纸纤维在纸上不动，物件的阴影线锚在三维坐标上，转动和放大时仍画在同一道墙上。
import * as THREE from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { BASE } from '../core/rules.js';
import { hash } from '../core/rng.js';

// 两种细度的纸纹和淡淡的横纤维只算一次。存图时随纸张分辨率缩放。
function stock() {
  const n = 256, bytes = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const h = hash(x, y, 89), i = (x + y * n) * 4;
    bytes[i] = h & 255; bytes[i + 1] = (h >>> 8) & 255;
    bytes[i + 2] = (h >>> 16) & 255; bytes[i + 3] = 255;
  }
  const tex = new THREE.DataTexture(bytes, n, n);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

// 先在物件上铺色，最后再勾线。只改图上能看见的颜色，不碰深度、法线和投影。
// 透明水面沿用 life.js 的海浪。水平方向留白像碎光，剖面用深一档的蓝。
export function paintSurfaces(meshes) {
  const enabled = { value: 0 };
  const colors = {
    roof_red: [1.36, 1.15, 0.86], roof_grey: [1.02, 1.26, 1.72], teal: [0.92, 1.22, 1.01],
    wall: [1.0, 0.96, 0.91], shop_green: [1.04, 1.34, 1.26], grass: [1.25, 1.14, 0.82],
    brick: [1.25, 1.08, 0.99], wood: [1.16, 1.03, 0.94], curtain: [0.9, 1.06, 1.15],
    soil_a: [1.23, 1.36, 1.28], soil_b: [1.36, 1.45, 1.39], soil_c: [1.38, 1.58, 1.44],
  };
  for (const mesh of meshes) {
    const m = mesh.material, def = mesh.userData.def;
    if (def.bg || def.id === 'foam' || def.emissive) continue;
    const sea = def.id === 'sea', water = !!def.water && def.id !== 'greenhouse_glass';
    const tint = colors[def.id] || (def.sway ? [1.22, 1.22, 1.04] : [1.04, 1.05, 1.02]);
    const dye = { value: new THREE.Vector3(...tint) };
    const old = m.onBeforeCompile, key = m.customProgramCacheKey();
    m.customProgramCacheKey = () => key + (sea ? '-paperSea' : water ? '-paperWater' : '-paper');
    m.onBeforeCompile = (shader, renderer) => {
      old.call(m, shader, renderer);
      shader.uniforms.uPaper = enabled;
      shader.uniforms.uTint = dye;
      if (sea) shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vBrine;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBrine = vec3(position.xz, normal.y);');
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>',
        '#include <common>\nuniform float uPaper; uniform vec3 uTint;\n' + (sea ? 'uniform float uTime; varying vec3 vBrine;' : ''))
        .replace('#include <opaque_fragment>', `#include <opaque_fragment>
          if (uPaper > 0.5) {
            ${sea ? `
              float phase = mod(uTime, 18.) * (PI2 / 18.);
              vec2 p = vBrine.xy;
              // 每个水格只留一小截短笔，位置错开；跟着同一阵涌浪浮现、隐去。
              vec2 q = vec2((p.x - p.y) * .82, (p.x + p.y) * 1.75);
              vec2 cell = floor(q);
              vec3 h = fract(vec3(cell.xyx) * vec3(.118, .1653, .473));
              h += dot(h, h.yzx + 19.93);
              vec3 seed = fract((h.xyz + h.yxx) * h.zyx);
              vec2 at = fract(q) - .5 - .45 * (seed.xy - .5);
              at.y += .045 * sin(11. * at.x + phase * 2. + seed.z * PI2);
              vec2 size = vec2(.12 + seed.z * .17, .08 + .035 * seed.x);
              float spark = (1. - smoothstep(.4, 1.12, length(at / size))) *
                smoothstep(-.35, .98, sin(phase * 3. + seed.x * PI2 + p.x));
              float surface = step(.5, vBrine.z);
              vec3 blue = mix(vec3(.135,.35,.525), vec3(.294,.57,.79), surface);
              gl_FragColor.rgb = blue + .16 * gl_FragColor.rgb + .37 * surface * spark + vCrest * .44;
              gl_FragColor.a = mix(.66, .755, surface);
            ` : water ? `
              gl_FragColor.rgb = gl_FragColor.rgb * .7 + vec3(.07,.17,.29);
            ` : `
              vec3 dry = diffuseColor.rgb * uTint;
              float tone = dot(outgoingLight / (dry + .04), vec3(.25, .58, .17));
              float bands = .61 + .33 * smoothstep(.48, .55, tone) + .26 * smoothstep(.94, 1.11, tone);
              gl_FragColor.rgb = mix(outgoingLight, dry * bands, .64);
            `}
          }`);
    };
  }
  return on => { enabled.value = on ? 1 : 0; };
}

export class PaperPass extends ShaderPass {
  constructor(camera) {
    super({
      name: 'FangcunPaper',
      uniforms: {
        tDiffuse: { value: null }, depthMap: { value: null }, fibre: { value: null },
        mid: { value: new THREE.Vector2(.5,.5) }, pixel: { value: new THREE.Vector2() }, width: { value: camera.right - camera.left },
        clipZ: { value: new THREE.Vector2(camera.near, camera.far - camera.near) },
        basis: { value: new THREE.Matrix4() }, base: { value: BASE },
      },
      vertexShader: `
        varying vec2 st;
        void main() {
          st = uv;
          gl_Position = vec4(position.xy, 0., 1.);
        }`,
      fragmentShader: `
        varying vec2 st;
        uniform sampler2D tDiffuse, fibre;
        uniform highp sampler2D depthMap;
        uniform vec2 mid, pixel, clipZ;
        uniform float width, base;
        uniform mat4 basis;

        float depthAt(vec2 p) { return clipZ.x + clipZ.y * texture2D(depthMap, p).r; }
        vec3 rgb(vec2 p) { return sqrt(clamp(texture2D(tDiffuse, p).rgb, 0., 1.)); }
        float value(vec3 c) { return dot(c, vec3(.28, .58, .14)); }
        float edge(vec2 dir, float z, float scale) {
          vec2 v = dir * pixel;
          float a = depthAt(st - v) - z, b = depthAt(st + v) - z;
          // 一整块斜坡上两侧的坡度一致。物件外缘用重笔，凹处与折角用细笔。
          float stepHeight = abs(a + b);
          float gap = smoothstep(.035 + scale * 1.15, .22 + scale * 3.5, stepHeight);
          // 树梢、船索比一个像素还细时，两侧都露出了背景。减轻孤立的墨点。
          float thin = smoothstep(.07, .31, min(a, b));
          float rim = mix(.45, 1. - .40 * thin, smoothstep(-.04, .05, max(a, b)));
          float crease = smoothstep(.65, 2.8, stepHeight / scale) * .28;
          return max(crease, gap) * rim;
        }
        float outline(float r, float z, float m) {
          float x = edge(vec2(r, 0.), z, m);
          float y = edge(vec2(0., r), z, m);
          float a = edge(vec2(r, r), z, 1.414 * m);
          float b = edge(vec2(r,-r), z, 1.414 * m);
          return .51 * max(x, y) + .16 * (x + y) + .17 * (a + b);
        }
        // 平面上的颜色接缝（砖、屋瓦、窗框等）不一定有深度差。
        float seam(vec2 v, vec3 c) {
          vec3 d = abs(rgb(st + v) - c);
          return max(max(d.r, d.g), d.b);
        }
        float hatch(float phase, float cycle, float stepWorld) {
          // 每放大一倍，在两道线中间补一笔。笔宽按纸张像素限制，近看也不会变成条纹地毯。
          float d = abs(fract(phase * cycle) - .5) / (cycle * stepWorld);
          return 1. - smoothstep(.08, .94, d);
        }
        void main() {
          vec2 paper = st * 960. / vec2(1., pixel.y / pixel.x);
          vec3 grit = texture2D(fibre, paper / 256.).rgb - .5;
          float pulp = texture2D(fibre, vec2(paper.x * .22 + paper.y * .39, paper.y) / 256.).g - .5;
          float cloud = texture2D(fibre, paper / 4096.).b - .5;
          vec3 sheet = vec3(.982, .954, .883) + cloud * .026;
          float tooth = grit.r * .035 + grit.b * .015 + pulp * .025;
          float z = depthAt(st), metres = width * pixel.x, zoom = 40. / width;
          vec3 xyz = (basis * vec4((st - mid) * width * vec2(1., pixel.x / pixel.y), -z, 1.)).xyz;
          vec3 c = rgb(st);
          float l = value(c);
          float ground = max(1. - smoothstep(.004, .024, abs(xyz.y + base)), step(clipZ.x + clipZ.y - .02, z));
          float nearView = smoothstep(1., 5., zoom);
          // 颜色留在纸上。用暖黄提起明处，压缩过深的体积阴影，给纸上的水留一片浅蓝。
          float grass = smoothstep(.02, .18, min(c.g - c.r, c.g - c.b));
          float water = smoothstep(.08, .25, c.b - c.r) * smoothstep(.04, .16, c.g - c.r);
          ground *= 1. - smoothstep(.025, .12, c.b - c.r);
          float soft = .09 * smoothstep(.04, .25, l) + .17 * (1. - l);
          vec3 wash = mix(c, sheet, soft);
          wash += grass * vec3(.129, .080, -.013);
          wash = mix(wash, vec3(.5, .712, .826) + (l - .58) * vec3(.67, .57, .46), water * .42);
          // 给浅色局部留出区分，窗沿和陶土砖的色温比树荫高一些。
          float warm = smoothstep(.06,.27,c.r-c.b);
          wash += vec3(.047,.009,-.017) * warm;
          float lum = value(wash);
          wash += (floor(lum * 7. + .5) / 7. - lum) * .22;
          wash = mix(wash, sheet - vec3(.93 - min(.93, l)) * .72, ground);
          // 正交投影下的深度还原成物件坐标，横竖面都能留下斜排线。
          vec2 uvp = xyz.xz + xyz.y * vec2(.54, -.72);
          vec3 fleck = texture2D(fibre, uvp * .042).rgb - .5;
          float line = dot(xyz, vec3(3.85, 2.83, -2.74)) + .076 * fleck.x;
          float level = clamp(log2(max(zoom, 1.)), 0., 4.);
          float freq = exp2(floor(level)), pitch = .178 / zoom;
          float stroke = mix(hatch(line, freq, pitch), hatch(line, freq * 2., pitch), smoothstep(.24,.95,fract(level)));
          float shadow = 1. - smoothstep(.32, .59, l);
          wash -= (1. - ground) * (1. - water) * shadow * stroke * (.058 + .036 * nearView);
          wash += fleck.z * .037 * (1. - ground);
          // 墨色外轮廓。用同一张固定纹理改变笔触的浓淡，录循环不会闪。
          float pressure = .90 + .29 * fleck.y + .16 * grit.g;
          // 深度图只能按整像素采样。相机推进时，连续过渡到更粗一档，避免全屏突然加粗。
          float radius = max(1., (.58 + .28 * nearView) / (960. * pixel.x));
          float r = floor(radius);
          float ridge = outline(r, z, metres * r);
          if (radius > r) ridge = mix(ridge, outline(r + 1., z, metres * (r + 1.)), fract(radius));
          vec2 delta = pixel * max(1., radius * .74);
          float split = max(max(seam(vec2(delta.x, 0.), c), seam(vec2(-delta.x, 0.), c)),
                            max(seam(vec2(0., delta.y), c), seam(vec2(0., -delta.y), c)));
          float detail = smoothstep(.065, .29, split) * (.46 + .22 * nearView);
          float wet = max(water, smoothstep(.03,.13,c.b-c.r) * smoothstep(.045,.13,c.g-c.r));
          float mark = max(ridge, detail) * pressure * (1. - .84 * wet) * (1. - .37 * ground);
          vec3 ink = vec3(.169, .139, .140) + wash * .103;
          vec3 result = mix(wash, min(ink, wash * .84), min(mark * .92, .96));
          gl_FragColor = vec4(result + tooth, 1.);
        }`,
    });
    this.uniforms.fibre.value = stock();
    this.uniforms.basis.value = camera.matrixWorld;
    this.camera = camera;
  }
  setSize(w, h) { this.uniforms.pixel.value.set(1 / w, 1 / h); }
  render(renderer, writeBuffer, readBuffer) {
    this.uniforms.depthMap.value = readBuffer.depthTexture;
    const p = this.camera.projectionMatrix.elements;
    this.uniforms.mid.value.set(.5 + .5 * p[12], .5 + .5 * p[13]);
    this.uniforms.width.value = (this.camera.right - this.camera.left) / this.camera.zoom;
    super.render(renderer, writeBuffer, readBuffer);
  }
  dispose() {
    this.uniforms.fibre.value.dispose();
    super.dispose();
  }
}
