// 把 Little City 的画笔接到方寸的材质上。上游源码和许可在 littleCity.js 中。
// 黏土和手绘共用同一批网格，摇动的树、收起的屋顶和长出来的楼只画一次。
import * as THREE from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { composite, penNoise, penWidth, pencil, waves } from './littleCity.js';

// 批次按材质合并，墨线按物体和材质分。每个三角形的三个顶点写同一个两字节编号。
// 0 留给纸面，末字节 255 留给水。只在第一次打开手绘时准备。
function inkIds(mesh, world, ids) {
  const faces = mesh.userData.faces;
  const bytes = new Uint8Array(faces.length * 6);
  for (let i = 0; i < faces.length; i++) {
    const t = faces[i], key = world.obj[t] * world.materials.length + world.mat[t];
    let id = ids.get(key);
    if (!id) { id = 1 + ids.size % 65279; ids.set(key, id); }
    const k = i * 6;
    bytes[k] = bytes[k + 2] = bytes[k + 4] = id & 255;
    bytes[k + 1] = bytes[k + 3] = bytes[k + 5] = id >>> 8;
  }
  mesh.geometry.setAttribute('inkId', new THREE.BufferAttribute(bytes, 2, true));
}

// 用手绘的屋顶和海岛色卡换掉黏土的底色。保留瓦片、叶子、砖和木板各自的明暗。
const colors = {
  roof_red: '#e47a66', roof_grey: '#6d8ccf', teal: '#7cbf9b', shop_green: '#69a58e', brick: '#e89b7b',
  grass: '#b9dc94', rock: '#b8ab9e', forest_floor: '#92b46b', sand: '#f0e2b6',
  leaf: '#a2cc72', leaf_light: '#b9dc86', leaf_dark: '#80b35d', pine: '#609961', cypress: '#77a265',
  crown: '#a3cf80', crown_light: '#bbdb88', crown_shade: '#77ac64', pine_tip: '#9fc576',
  soil_top: '#dbb183', soil_a: '#cd9d72', soil_b: '#e2be96', soil_c: '#b78863', wood_dark: '#ad7650',
};

function brush(mesh, shared) {
  const m = mesh.material, def = mesh.userData.def;
  const sea = def?.id === 'sea', paint = !!def && !m.transparent;
  const tint = new THREE.Vector3(1, 1, 1);
  if (colors[def?.id]) {
    const src = new THREE.Color(def.c), ink = new THREE.Color(colors[def.id]);
    tint.set(ink.r / src.r, ink.g / src.g, ink.b / src.b);
  }
  const prior = m.onBeforeCompile, name = m.customProgramCacheKey();
  const water = def?.water && def.id !== 'greenhouse_glass';
  const inkName = name + (paint ? '-pencil' : sea ? '-waves' : water ? '-water' : m.transparent ? '-wash' : '-prop');
  let drawing;
  m.customProgramCacheKey = () => drawing ? inkName : name;
  m.onBeforeCompile = (shader, renderer) => {
    prior.call(m, shader, renderer);
    // three r187 缓存同一材质的多套程序，只有一份 uniform 表。从任一画风首次进入都要保留纸上用的值。
    if (paint || sea) shader.uniforms.uCss = shared.uCss;
    if (paint) {
      shader.uniforms.uLight = shared.uLight;
      shader.uniforms.uDye = { value: tint };
    }
    if (!drawing) return;
    // r187 传来的 defines 与材质共用。只给这次编译加纸色，否则切回黏土时岛底仍淡入纸黄。
    if (def?.id === 'deep-bed') shader.defines = { ...shader.defines, HILLCUT_INK: 1 };
    let vertex = '', fragment = '', ink = 'vec4(0.)';
    if (paint || sea) {
      vertex = 'varying vec3 vWorldInk;';
      fragment = vertex;
      let prepare = 'vWorldInk = (modelMatrix * vec4(transformed, 1.)).xyz;';
      let stroke;
      if (sea) {
        fragment += waves;
        ink = 'vec4(.5, .5, step(.5, up.y), 1.)';
        stroke = `
          vec3 up = inverseTransformDirection(normal, viewMatrix);
          gl_FragColor.rgb = watercolour(vWorldInk, up, gl_FragColor.rgb, vCrest);
          gl_FragColor.a = mix(.73, .78, step(.5, up.y));`;
      } else {
        vertex += 'attribute vec2 inkId; varying vec2 vInk;';
        prepare += 'vInk = inkId;';
        fragment += 'uniform vec3 uDye; varying vec2 vInk;' + pencil;
        ink = 'vec4(normalize(normal).xy * .5 + .5, vInk)';
        if (def.id === 'deep-bed') ink = 'vDirt.y < -.73 ? vec4(.5,.5,.33,1.) : ' + ink;
        stroke = `
          vec3 nInk = inverseTransformDirection(normal, viewMatrix);
          float level = toneOf(nInk);
          vec3 dry = diffuseColor.rgb * uDye;
          // 保留窗灯、投影、地表花纹和水下光纹。排线固定在物体坐标上。
          float lit = dot(outgoingLight / (diffuseColor.rgb + .035), vec3(.25, .58, .17));
          float sInk = level * mix(.85, 1., smoothstep(.34, .82, lit));
          vec3 wash = mix(shade(dry, sInk), outgoingLight, .21);
          gl_FragColor.rgb = graphite(wash, nInk, vWorldInk, vInk, sInk) + totalEmissiveRadiance * .79;`;
      }
      shader.vertexShader = vertex + '\n' + shader.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n' + prepare);
      shader.fragmentShader = shader.fragmentShader.replace('#include <tonemapping_fragment>', stroke + '\n#include <tonemapping_fragment>');
    } else if (water) {
      if (def.id === 'beyond') ink = 'gl_FragColor.a > .003 ? vec4(.5,.5,.33,1.) : vec4(0.)';
      if (def.id === 'water-over') ink = 'vFall.x < 3.5 && gl_FragColor.a > .16 ? vec4(.5,.5,1.,1.) : vec4(0.)';
      shader.fragmentShader = shader.fragmentShader.replace('#include <tonemapping_fragment>',
        'gl_FragColor.rgb = .72 * gl_FragColor.rgb + vec3(.076, .165, .25);\n#include <tonemapping_fragment>');
    } else if (!m.transparent) {
      // 游鱼和滑雪缆车等独立的活动物件。不透明物件参与深度描边。
      ink = 'vec4(.5, .5, 1., .75)';
    }
    // 烟、泡沫和投影写透明，保持下方物件的编号。所有可见材质都需要写第二个输出。
    shader.fragmentShader = 'layout(location = 1) out vec4 fcInk;\n' + shader.fragmentShader
      .replace('#include <common>', '#include <common>\n' + fragment + '\n')
      .replace(/}\s*$/, '\n  fcInk = ' + ink + ';\n}');
  };
  return on => {
    // 手绘已由墨线编号分离水幕，避免在透明的水丝边缘再勾出一条深度线。
    if (def?.id === 'beyond') m.depthWrite = !on;
    drawing = on;
    m.userData.onPaper = on;
    m.needsUpdate = true;
  };
}

export class PaperPass extends ShaderPass {
  constructor(scene, camera, sun, world, sink, meteo) {
    super({
      name: 'FangcunLittleCity',
      uniforms: {
        tColor: { value: null }, tId: { value: null }, tDepth: { value: null }, tNoise: { value: null },
        uOut: { value: new THREE.Vector2() }, uPR: { value: 1 }, uCss: { value: 24 },
        uEye: { value: new THREE.Vector3() }, uRight: { value: new THREE.Vector3() },
        uUp: { value: new THREE.Vector3() }, uForward: { value: new THREE.Vector3() },
        uNear: { value: camera.near }, uDepthRange: { value: camera.far - camera.near },
        uDesk: { value: 0 }, uThick: { value: 1 }, uInner: { value: 1 }, uWeights: { value: new THREE.Vector3() },
      },
      vertexShader: `varying vec2 vUv;
        void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
      fragmentShader: composite,
    }, 'tColor');
    this.camera = camera;
    this.uniforms.uSink = sink;
    this.uniforms.uMeteo = meteo;
    this.sun = sun;
    this.scene = scene;
    this.clear = new THREE.Color();
    this.page = new THREE.WebGLRenderTarget(1, 1, {
      count: 2, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter,
      depthTexture: new THREE.DepthTexture(1, 1),
    });
    this.page.texture.minFilter = this.page.texture.magFilter = THREE.LinearFilter;
    this.uniforms.tId.value = this.page.textures[1];
    this.uniforms.tDepth.value = this.page.depthTexture;
    this.uniforms.tNoise.value = penNoise();
    this.light = new THREE.Vector3();
    this.brushes = [];
    const ids = new Map(), seen = new Set();
    const shared = { uLight: { value: this.light }, uCss: this.uniforms.uCss };
    scene.traverse(mesh => {
      const m = mesh.material;
      if (!m || seen.has(m)) return;
      if (mesh.userData.def && !m.transparent && !mesh.geometry.attributes.inkId) inkIds(mesh, world, ids);
      this.brushes.push(brush(mesh, shared));
      seen.add(m);
    });
  }
  switchStyle(on) {
    this.enabled = on;
    for (const apply of this.brushes) apply(on);
  }
  setSize(w, h) {
    this.uniforms.uOut.value.set(Math.floor(w), Math.floor(h));
    // 低分辨率屏幕多取一档采样，避免一扇窗只剩下一团黑。高分屏和导出时直接用原像素。
    const scale = w * h <= 1500000 ? 2 : 1;
    this.page.setSize(Math.floor(w) * scale, Math.floor(h) * scale);
    if (this.material.defines.FINE_DEPTH !== (scale > 1)) {
      this.material.defines.FINE_DEPTH = scale > 1;
      this.material.needsUpdate = true;
    }
  }
  render(renderer, writeBuffer) {
    const { scene, camera, sun, page, uniforms: u } = this;
    const m = camera.matrixWorld, p = camera.projectionMatrix.elements;
    const w = 1 / p[0], h = 1 / p[5], ratio = renderer.getPixelRatio();
    u.uPR.value = ratio;
    u.uCss.value = u.uOut.value.x / (2 * w * ratio);
    penWidth(u, u.uCss.value);
    this.light.subVectors(sun.position, sun.target.position).normalize();
    u.uRight.value.setFromMatrixColumn(m, 0).multiplyScalar(w);
    u.uUp.value.setFromMatrixColumn(m, 1).multiplyScalar(h);
    u.uForward.value.setFromMatrixColumn(m, 2).negate();
    // 图注把取景中心移到左侧。还原空间位置时也扣掉这个偏移。
    u.uEye.value.copy(camera.position).addScaledVector(u.uRight.value, -p[12]).addScaledVector(u.uUp.value, -p[13]);
    const bg = scene.background, a = renderer.getClearAlpha();
    renderer.getClearColor(this.clear);
    try {
      scene.background = null;
      renderer.setClearColor(0, 0);
      renderer.setRenderTarget(page);
      renderer.render(scene, camera);
    } finally {
      renderer.setClearColor(this.clear, a);
      scene.background = bg;
    }
    super.render(renderer, writeBuffer, page);
  }
  dispose() {
    this.page.dispose();
    this.uniforms.tNoise.value.dispose();
    super.dispose();
  }
}
