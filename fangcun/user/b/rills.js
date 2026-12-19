import * as T from 'three';
import { H, B, xyz, lerp, smooth, sat } from './edgeMap.js';
import { noise2 } from '../core/rng.js';
import { seaWaves } from './waves.js';

// 让水绕过拐角。四条边共享起落和宽窄，在对角线上交换同一个端点。
export function curve(u, d) {
  const a = 0.7853981634 * smooth(H - 1.46, H, Math.abs(u)) * Math.sign(u);
  return [u + d * Math.sin(a), d * Math.cos(a)];
}
function at(s, u, d, h) {
  const [a, b] = curve(u, d);
  return xyz(s, a, b, h);
}
const phase = (s, u) => s * 24 + u + H;
export function wave(seed, s, u, k, f) {
  const x = phase(s, u);
  return lerp(noise2(x * f, k, seed), noise2((x - 96) * f, k, seed), smooth(90, 96, x));
}
export function falls(opts, side, span, u) {
  const { seed } = opts,
    { lo, hi, z, sea } = span,
    { s } = side;
  const n = (a, k) => wave(seed, s, u, k, a);
  const end = smooth(0, sea ? 1.2 : 0.18, Math.min(lo > -11.999 ? u - lo : 10, hi < 11.999 ? hi - u : 10));
  const strength = sat(0.08 + 0.68 * n(0.34, 6) + 0.35 * n(1.13, 21) + 0.15 * n(3.5, 2));
  const mass = lerp(0.2, sea ? strength : 0.86, end);
  const jet = sea ? 0.32 + 0.61 * strength + 0.28 * n(0.73, 1) : 0.65 + Math.min(1, hi - lo) * 0.29;
  const shelf = smooth(0.26, 0.73, 0.89 * n(0.147, 28) + 0.22 * n(0.74, 3));
  const d1 = jet * (0.59 + 0.14 * (1 - shelf));
  const z1 = z - (0.92 + 0.75 * n(0.182, 26) + 1.17 * (1 - shelf) + 0.13 * n(0.62, 13));
  const d2 = d1 + 0.11 + 0.71 * shelf + 0.14 * n(1.05, 10);
  const into = d2 + jet * 0.55 * (0.69 + 0.31 * end);
  const out = into + (sea ? 0.44 + n(0.28, 15) * 0.75 + n(0.84, 14) * 0.18 : 1.07 + 0.72 * n(0.7, 14));
  const basin = B + 0.012;
  return { mass, jet, end, z1, d1, d2, into, out, shelf, basin };
}

const common = `
  attribute vec4 run;
  attribute vec4 fall;
  varying vec4 vRun;
  varying vec4 vFall;
  varying vec3 vPlace;
  ${seaWaves}
`;
const motion = `
  vRun=run; vFall=fall;
  vec3 transformed=position;
  float clock=PI2/18.*uTime;
  float q=run.x, stage=fall.x;
  if(stage>3.5)transformed.y+=seaWave(position.xz).x;
  else if(stage<2.5){
    float shiver=.018*sin(q*4.7+3.*clock)+.03*sin(q*1.4-4.*clock);
    vec2 dir=normalize(position.xz*pow(abs(position.xz)/12.,vec2(13.)));
    transformed.xz+=dir*(fall.z*shiver+.018*sin(q*1.93-2.*clock)*sin(PI*run.y));
    transformed.y+=seaWave(position.xz).x*fall.y+(stage>1.5?shiver*sin(PI*run.y):0.);
  }
  vPlace=transformed;
`;
const water = `
  uniform float uTime;
  varying vec4 vRun;
  varying vec4 vFall;
  varying vec3 vPlace;
  float n11(float p){
    float q=fract(p*.1031);q*=q+33.33;return fract(q*(q+q));
  }
  float soft(float x){
    float a=floor(x),f=fract(x);
    return mix(n11(a),n11(a+1.),f*f*(3.-2.*f));
  }
  float sq(float x){return x*x;}
  float ridge(float x,float w){return 1.-smoothstep(0.,max(.02,w),abs(x));}
  vec4 pour(){
    float clock=PI2*uTime/18.;
    float q=vRun.x, t=clamp(vRun.y,.0,1.), power=vRun.z, rim=vRun.w;
    float kind=vFall.x, roll=vFall.w;
    float shift=sin(1.78*q+clock*3.-t*3.)*.036+cos(3.3*q-clock*2.+t*2.1)*.016;
    float x=q+shift;
    float wave=.5+.5*sin(4.*x+clock*2.-t*1.8);
    float broad=soft(x*2.4+22.32), fine=soft(x*11.2+17.21);
    float broken=soft(x*5.17);
    float hair=soft(x*28.7);
    float veins=smoothstep(.35,.86,broken*.6+fine*.5+.18*wave);
    vec3 pearl=vec3(.85,.97,.92);
    if(kind>3.5){
      float rip=smoothstep(.2,.96,t);
      float gloss=.34*ridge(t-.49+.12*sin(x*8.-clock*5.0)+.052*wave,.07)*smoothstep(.52,.92,fine);
      vec3 top=mix(vec3(.059,.335,.394),vec3(.27,.60,.62),broken*.7);
      return vec4(mix(top,pearl,.21*veins+gloss),t*gloss+.19*rip*rim);
    }
    if(kind>2.5){
      vec2 pt=vPlace.xz;
      float light=.5+.5*sin(pt.x*7.+.6*sin(pt.y*6.+clock*3.)-clock*4.)*cos(pt.y*5.+clock);
      float a=.5+.5*sin(t*21.-clock*7.+2.7*broad+sin(x*3.));
      float ring=ridge(t-.24-.065*sin(4.*x-3.*clock)-.09*broken,.044+.038*a);
      float thin=ridge(t-.61-.095*broad-.09*sin(q*2.5+clock*3.),.036)*smoothstep(.56,.81,wave);
      float foamLevel=.12+.07*wave+.07*fine;
      float froth=1.-smoothstep(.0,foamLevel+.21,abs(vRun.y)+.11*light-.09*broken);
      float bead=ridge(sin(x*19.+4.*clock)+cos(t*44.+clock*9.),.37)*smoothstep(.55,.91,light)*froth;
      float gleam=.46*froth+.66*bead+.59*ring*(.18+.82*wave)+.65*thin;
      vec3 pool=mix(vec3(.042,.29,.348),vec3(.218,.54,.52),t*.78+.2*light);
      pool=mix(pool,pearl,clamp(gleam,0.,.95));
      return vec4(pool,(.89-.18*t+.1*a)*(1.-smoothstep(.92,1.,t))*rim);
    }
    float flick=.5+.5*sin(10.4*t-14.*clock+q*2.9+7.*broad+sin(q*11.));
    float fleck=.5+.5*sin(18.*t-21.*clock+q*3.7+5.2*fine);
    float flash=smoothstep(.46,.98,.69*flick+.31*fleck);
    if(kind>1.5){
      float rip=sin(t*16.-clock*12.+broken*5.)*.5+.5;
      float fuzz=(1.-smoothstep(.03,.33+.4*fine,t))*(.73+.27*rip);
      vec3 c=mix(vec3(.035,.25,.286),vec3(.126,.45,.51),wave*.48+.32*power+.2*rip);
      return vec4(mix(c,pearl,clamp(.63*fuzz+.27*flash*veins,0.,1.)),.87*rim);
    }
    float thick=clamp(.60*power+.24*broad+.31*broken+.1*fine-.16,0.,1.);
    float body=smoothstep(.065,.47,thick-.065*t+.03*wave);
    float sheet=(.22+.61*body)*(1.-.16*smoothstep(.25,.7,t));
    float lanes=soft(x*.82+2.6);
    float lines=(.36*veins+.49*smoothstep(.68,.94,fine)+.18*hair)*(.27+lanes*1.08);
    float thread=lines*(.37+.48*flash+.12*wave)*smoothstep(0.,.33,t);
    float crown=ridge(t-(.125+.038*wave+.048*broad),.065)*(.27+.39*broken+.24*wave);
    float bubble=smoothstep(.76+.13*broad,.995,t+.09*broken+.065*fleck);
    float head=smoothstep(.0,.45,t);
    float ice=.28+.6*soft(q*1.22)+.22*wave;
    float gleam=clamp(thread*.56+crown*.26+bubble*.44*ice+.14*flash*veins,0.,.97);
    vec3 blue=mix(vec3(.027,.197,.267),vec3(.034,.407,.462),power*.6+wave*.2+broad*.2);
    vec3 c=mix(blue,vec3(.242,.514,.547),head*(.14+.32*veins+.14*t+.16*wave));
    c=mix(c,pearl,gleam);
    float opacity=mix(.88+.075*wave,sheet,smoothstep(.31,.71,t))+.16*gleam;
    float pulse=smoothstep(.46,.94,soft(7.*x+sin(3.68*t-clock*4.)*.41));
    float frothy=ridge(t-(.88+.057*wave+.065*broad+.085*fine-.056*flick),.075+.068*broken);
    c=mix(c,pearl*.92,.53*frothy*pulse);
    float stream=ridge(.5+.4*sin(6.*x+7.*broad)-t+.12*sin(9.*t-14.*clock+3.*fine),.22);
    c=mix(c,vec3(.63,.84,.821),stream*.087*body);
    c*=.84+.155*abs(normalize(vPlace.xz).y)+.065*lanes;
    c=mix(c,vec3(.72,.921,.88),.26*pow(flick,5.)*pow(fleck,2.)*(.14+.86*veins));
    if(roll>.25 && roll<.75){
      float apron=smoothstep(.75,.99,t+.08*broken+.04*wave+.04*flick);
      float film=smoothstep(.73,.98,t+.16*fine-.083*wave+.07*fleck);
      float backlight=.17*veins*(1.-apron)*smoothstep(.4,.7,t);
      c=mix(c,mix(vec3(.093,.422,.463),pearl,.37+.55*film),apron*.65);
      c+=vec3(.037,.059,.067)*flash*body;
      opacity=max(opacity,.9-backlight-.095*wave);
    }
    return vec4(c,clamp(max(opacity,(1.-smoothstep(.83,1.89,-vPlace.y))*.94),.16,.98)*rim);
  }
`;
export function makeRills(time, opts) {
  const { meteo } = opts;
  const p = [],
    run = [],
    fall = [],
    idx = [],
    drops = [],
    seed = [],
    beads = [];
  function v(pos, a, b) {
    const i = p.length / 3;
    p.push(...pos);
    run.push(...a);
    fall.push(...b);
    return i;
  }
  function splash(s, u, z, d, size, r) {
    const [x, y] = curve(u, d);
    drops.push(...xyz(s, x, y, z));
    const a = xyz(s, x + r() * 0.15 - 0.075, y + size * (0.48 + 0.49 * r()), z);
    const from = xyz(s, x, y, z);
    seed.push(r(), Math.floor(15 + r() * 11), size * (0.57 + r()), size * (0.118 + 0.142 * r()));
    beads.push(a[0] - from[0], a[2] - from[2], r());
  }
  function stream(side, span, rand) {
    const { lo, hi, z, sea } = span,
      s = side.s,
      len = hi - lo;
    const n = Math.max(9, Math.ceil(len / (sea ? (opts.lite ? 0.46 : 0.38) : 0.15)));
    // 先画上层石台和下层积水，再画两段跌水与入海接缝。
    const k = sea ? (opts.lite ? 3 : 4) : 6;
    const rows = [
      [2, 1],
      [3, sea ? 3 : 9],
      [1, k],
      [0, k],
    ];
    if (sea) rows.push([4, 1]);
    const stages = rows.map(() => []),
      center = falls(opts, side, span, (lo + hi) / 2);
    for (let i = 0; i <= n; i++) {
      const u = lerp(lo, hi, i / n),
        q = phase(s, u);
      const { d1, d2, z1, jet, into, out, shelf, mass, end, basin } = falls(opts, side, span, u);
      for (let step = 0; step < rows.length; step++) {
        const [kind, N] = rows[step],
          row = stages[step];
        for (let j = 0; j <= N; j++) {
          const t = j / N;
          let depth,
            height,
            sync = 0,
            ripple = 0,
            uu = u,
            amount = mass,
            rate = t,
            cover = 0.75 + 0.25 * end;
          if (kind === 4) {
            depth = lerp(-0.52, 0.006, t);
            height = z + 0.013;
          } else if (kind === 3) {
            const x = lerp(-0.53, 1, t);
            if (sea) {
              const w = Math.sqrt(Math.max(0, 1 - ((t - 0.39) / 0.64) ** 2));
              const skew =
                smooth(0.42, 0, (u - lo) / len) * (lo < -11.99 ? 0 : -1) + smooth(0.58, 1, (u - lo) / len) * (hi > 11.99 ? 0 : 1);
              uu = u + skew * 0.35 * w;
              depth = lerp(into, out, x);
              rate = x;
            } else {
              const ang = (t - 0.5) * Math.PI;
              const mouth = (hi - lo) * 0.5,
                mid = (lo + hi) * 0.5;
              const z = 0.5 * (center.into + center.out - 0.73),
                lenD = (center.out - center.into + 0.79) * 0.5;
              depth = z + Math.sin(ang) * lenD;
              uu = mid + ((i / n) * 2 - 1) * (mouth + 0.55) * Math.cos(ang);
              rate = Math.hypot(Math.max(0, Math.abs(uu - mid) - mouth) * 1.21, depth - center.into) / (center.out - center.into);
            }
            height = basin + 0.016 + 0.007 * (1 - t);
          } else if (kind === 2) {
            depth = lerp(d1, d2, t);
            height = z1;
            ripple = 0;
          } else {
            const start = kind === 0;
            const a = start ? (sea ? 0.006 : -0.014) : d2,
              b = start ? d1 : into;
            depth = lerp(a, b, t * (1.68 - 0.68 * t));
            height = lerp(start ? z : z1, start ? z1 : basin + 0.042, t * t);
            sync = start && sea ? 1 - smooth(0, 0.58, t) : 0;
            ripple = Math.sin(Math.PI * t);
            if (!start) amount = sat(0.95 * mass + shelf * 0.21 - 0.11);
            if (!sea) uu += (start ? 0 : t) * (0.06 + 0.02 * jet) * (i / n - 0.5);
          }
          const tag = v(at(s, uu, depth, height), [q, rate, amount, cover], [kind, sync, ripple, sea ? 0.5 : 1]);
          if (j && i) {
            const a = row[j - 1],
              b = row[j],
              c = tag,
              d = tag - 1;
            idx.push(b, c, d, b, d, a);
          }
          row[j - 1] = tag - 1;
          if (j === N) row[j] = tag;
        }
      }
      if (i > 0 && i < n) {
        if (rand() < 0.28 + 0.63 * mass) splash(s, u, basin + 0.061, into, 0.34 + rand() * 0.29, rand);
        if (!sea || rand() < 0.36) splash(s, u, basin + 0.055, into + 0.07, 0.24 + rand() * 0.18, rand);
        if (rand() < 0.63) splash(s, u, z1 + 0.01, d1 + 0.02, 0.28 + rand() * 0.18, rand);
      }
    }
  }
  function finish() {
    if (!p.length) return [];
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
    g.setAttribute('run', new T.Float32BufferAttribute(run, 4));
    g.setAttribute('fall', new T.Float32BufferAttribute(fall, 4));
    g.setIndex(idx);
    const m = new T.MeshBasicMaterial({ transparent: true, depthWrite: false, side: T.FrontSide });
    m.forceSinglePass = true;
    m.customProgramCacheKey = () => 'full-rim-water';
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = time;
      shader.uniforms.uMeteo = meteo;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\n' + common)
        .replace('#include <begin_vertex>', motion);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\n' + water)
        .replace('#include <color_fragment>', 'diffuseColor=pour();');
    };
    const mesh = new T.Mesh(g, m);
    mesh.renderOrder = 4;
    mesh.userData.def = { id: 'water-over', water: true };
    if (!drops.length) return [mesh];
    const geom = new T.BufferGeometry();
    geom.setAttribute('position', new T.Float32BufferAttribute(drops, 3));
    geom.setAttribute('spin', new T.Float32BufferAttribute(seed, 4));
    geom.setAttribute('arc', new T.Float32BufferAttribute(beads, 3));
    const waterDrop = new T.PointsMaterial({ transparent: true, depthWrite: false, color: 0xe7fff9, sizeAttenuation: false });
    waterDrop.customProgramCacheKey = () => 'little-splashes';
    waterDrop.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = time;
      shader.vertexShader =
        'attribute vec4 spin; attribute vec3 arc; uniform float uTime; varying float vWet;\n' +
        shader.vertexShader
          .replace(
            '#include <begin_vertex>',
            `vec3 transformed=position;
        float t=fract(spin.x+uTime*spin.y/18.);
        transformed.y+=spin.z*2.67*t*(1.-t); transformed.xz+=arc.xy*t;
        vWet=sin(3.141593*t)*(.64+.35*arc.z);`
          )
          .replace('gl_PointSize = size;', 'gl_PointSize=clamp(spin.w*size*projectionMatrix[0][0],1.,25.);');
      shader.fragmentShader =
        'varying float vWet;\n' +
        shader.fragmentShader.replace(
          '#include <color_fragment>',
          'diffuseColor.a*=vWet*(1.-smoothstep(.18,.5,length(gl_PointCoord-.5)));'
        );
    };
    const spray = new T.Points(geom, waterDrop);
    spray.renderOrder = 6;
    const dst = new T.Vector2();
    spray.onBeforeRender = (r) => {
      waterDrop.size = (0.5 * r.getDrawingBufferSize(dst).x) / r.getPixelRatio();
    };
    return [mesh, spray];
  }
  return { stream, finish };
}
