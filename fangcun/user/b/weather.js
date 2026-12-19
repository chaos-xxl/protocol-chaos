// 雨雪共用一次落点投影。切换天气只改变同一组数值，所有材质复用原来的光照和动画。
import * as THREE from 'three';
import { droplets, banks } from './meteor.js';
import { squall } from './squall.js';
import { forecast } from './forecast.js';

const skyTerms = 'varying vec3 vSkyPos; varying float vUp;\n';
const whitecaps = `
  if (uMeteo.y > .001) {
    vec2 w = vSkyPos.xz;
    float phase = uLive * .34906585;
    float chop = sin(dot(w,vec2(1.98,2.46))-phase*9.) + .44*sin(dot(w,vec2(1.42,2.29))-phase*6.)
               + .16*sin(w.x*4.93+w.y*1.22-phase*14.);
    float cap = smoothstep(.937,1.53,chop)*smoothstep(.018,.27,vCrest);
    diffuseColor.rgb += uMeteo.y * vec3(.67,.737,.689)*cap;
    diffuseColor.a = mix(diffuseColor.a,.97,min(1.,uMeteo.y*cap));
  }`;

function exposed(mesh, uniforms) {
  const def = mesh.userData.def, id = def?.id;
  if (!id || def.bg) return;
  const leaf = !!def.sway, sea = id === 'sea', water = sea || id === 'brook' || id === 'water';
  if (!(leaf || water || id === 'terrain' || def.ground || /^(roof|rock|stone|forest|brick|balcony|canopy|mountain|land|bush|grass|deck)/.test(id))) return;
  const m = mesh.material, prior = m.onBeforeCompile, program = m.customProgramCacheKey();
  const tint = leaf ? 'vec3(.52,.739,.766)' : water ? 'vec3(.719,.821,.95)' : 'vec3(.728,.821,.932)';
  // 按朝向着雪，垂直墙面和水面保持干净。云影在世界坐标里移动，不跟着镜头走。
  const snow = water ? '' : `
    if (uMeteo.w > .001) {
      float flake = .085*sin(vSkyPos.x*5.31+vSkyPos.z*3.23)+.052*cos(vSkyPos.z*8.11+vSkyPos.x*4.);
      float drift = smoothstep(.41,.88,vUp+flake)*smoothstep(-.09,.67,vSkyPos.y);
      float cover = smoothstep(.12,.89,uMeteo.w+.36*flake);
      diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.873,.937,1.006),drift*cover*${leaf ? '.91' : '.82'});
    }`;
  m.customProgramCacheKey = () => program + '-sky-' + (leaf ? 'leaf' : sea ? 'sea' : water ? 'pond' : 'ground');
  m.onBeforeCompile = (shader, renderer) => {
    prior.call(m, shader, renderer);
    shader.uniforms.uMeteo = uniforms.params;
    shader.uniforms.uLive = uniforms.clock;
    shader.vertexShader = skyTerms + shader.vertexShader.replace('#include <project_vertex>', `
      vSkyPos = transformed;
      vUp = normal.y;
      #include <project_vertex>`);
    shader.fragmentShader = 'uniform vec4 uMeteo; uniform float uLive;\n' + skyTerms + shader.fragmentShader
      .replace('#include <roughnessmap_fragment>', `
        diffuseColor.rgb *= mix(vec3(1.),${tint},uMeteo.x);
        float cloud = uMeteo.z+uMeteo.y*.59;
        if (cloud > .001) {
          float phase = uLive*.34906585;
          vec2 v = vSkyPos.xz+vec2(.27,.117)*vSkyPos.y;
          float haze = sin(.342*v.x+.29*v.y-phase*3.)+.42*sin(.493*v.x-.261*v.y-phase*2.+sin(phase*2.)*.19)
                     + .19*cos(.817*v.y+.37*v.x-phase*3.);
          diffuseColor.rgb *= 1.+cloud*(.117-.38*smoothstep(-.66,.76,haze));
        }
        ${snow}
        ${sea ? whitecaps : ''}
        #include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor,max(.219,roughnessFactor*.52),uMeteo.x);`);
  };
}

export function weather({ scene, world, sun, clock, lite, options, skip, sound }) {
  const mountain = world.actors?.some(a => a.kind === 'snow') && !options.has('weather');
  const state = forecast(mountain ? 'snow' : options.get('weather'), mountain ? .38 : Number(options.get('strength') || 1));
  const params = { value: state.value }, uniforms = { clock, params };
  const seed = world.rim?.seed ?? 1;
  const rain = droplets(scene, world, uniforms, seed, lite, skip);
  const [leaves, stream] = squall(scene, world, uniforms, seed, lite);
  const clouds = banks(scene, uniforms, seed, lite);
  const hemi = scene.children.find(m => m.isHemisphereLight);
  const initial = {
    sun: sun.intensity, light: sun.color.clone(), sky: hemi.intensity, blue: hemi.color.clone(),
    fog: scene.fog.color.clone(), near: scene.fog.near, far: scene.fog.far, bg: scene.background.clone(),
  };
  const cooler = new THREE.Color(0xcee3ff), grey = new THREE.Color(0xb1c8d5), wind = new THREE.Color(0xe2eadf);
  const ice = new THREE.Color(0xc6d8eb), mist = new THREE.Color(0xc3d6de);
  let warm = 2, assembled = true, blowing = false;
  function light(wet, blow, cloud, frost) {
    const shade = Math.min(1, wet + .57*cloud + .18*blow + .83*frost);
    sun.intensity = initial.sun * (1 - .708*wet - .431*cloud - .135*blow - .574*frost);
    sun.color.copy(initial.light).lerp(cooler, shade);
    hemi.color.copy(initial.blue).lerp(cooler, shade * .48);
    hemi.intensity = initial.sky * (1 + .067*wet + .128*cloud + .046*blow + .137*frost);
    scene.fog.color.copy(initial.fog).lerp(mist, shade);
    scene.fog.near = initial.near - 6.14*wet - 2.35*cloud - 4.9*frost;
    scene.fog.far = initial.far - 31*wet - 21*frost;
    scene.background.copy(initial.bg).lerp(grey, wet).lerp(wind, blow*(1-wet)*(1-frost)*(1-cloud))
      .lerp(ice, frost).lerp(grey, .437*cloud);
    if (!sky.capturing) sound.setWeather(wet, blow, frost);
  }
  function update(t, fade) {
    if (sky.capturing) return;
    const changed = state.update(t);
    const active = fade > 0;
    if (changed) light(state.value[0], state.value[1], state.value[2], state.value[3]);
    if (blowing !== state.blowing) {
      blowing = state.blowing;
      sky.onGust?.(blowing);
    }
    if (changed || warm || active !== assembled) {
      const v = state.value;
      clouds.visible = active && (warm === 2 || v[2] > .002);
      rain.visible = active && (warm === 2 || v[0] + v[3] > .002);
      leaves.visible = stream.visible = active && (warm === 2 || v[1] > .001);
      assembled = active;
      // 首帧预热，下帧关掉当前天气用不到的绘制批次。
      if (warm && active) warm--;
    }
  }
  const sky = {
    params, state, update, capturing: false,
    prepare(meshes) { for (const mesh of meshes) exposed(mesh, uniforms); },
    warm() { warm = 2; },
    // 组件只在本人要求时拍照。不触碰正在过渡的天气、强度、阵风、声音或时钟。
    snapshots(shoot) {
      const keep = state.value.slice();
      const show = [clouds.visible, leaves.visible, stream.visible, rain.visible];
      try {
        clouds.visible = leaves.visible = stream.visible = false;
        return ['sun', 'rain', 'snow'].map(mode => {
          state.value.set([mode === 'rain' ? 1 : 0, 0, 0, mode === 'snow' ? 1 : 0]);
          rain.visible = mode !== 'sun';
          light(...state.value);
          return shoot();
        });
      } finally {
        state.value.set(keep);
        [clouds.visible, leaves.visible, stream.visible, rain.visible] = show;
        light(...keep);
      }
    },
  };
  return sky;
}
