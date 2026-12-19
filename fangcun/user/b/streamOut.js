import * as T from 'three';
import { B, lerp, smooth, sat, xyz } from './edgeMap.js';
import { falls, wave, curve } from './rills.js';
import { rng } from '../core/rng.js';

const vs = `
  attribute vec4 strand;
  attribute vec4 course;
  uniform float uTime,uSink;
  uniform vec4 uMeteo;
  varying vec4 vStrand;
  varying vec3 vCourse;
`;
const move = `
  float phi=PI2*uTime/18.;
  float q=strand.x,t=strand.y;
  vStrand=strand;
  vCourse=vec3(course.zw,-uSink);
  vec3 transformed=position;
  float age=max(t,0.);
  float curl=(sin(2.17*q-4.*phi+3.47*age)+.66*sin(4.52*q+phi*5.-age*4.56))*age;
  vec2 d=course.xy;
  transformed.xz+=d*age*(1.28-.481*age+.116*curl)+vec2(-d.y,d.x)*curl*.086;
  transformed.xz+=vec2(1.,.48)*uMeteo.y*age*age*(.78+.23*curl);
  transformed.y+=min(0.,(uSink-.77)*age*age)+.029*curl;
`;
const fs = `
 uniform float uTime;
 varying vec4 vStrand;
 varying vec3 vCourse;
 float atom(float a){float u=fract(a*.1337);u*=u+37.53;return fract(u*(u+u));}
 float sm(float x){
   float i=floor(x),f=fract(x);return mix(atom(i),atom(i+1.),f*f*(3.-2.*f));
 }
 float lineAt(float a,float s){return 1.-smoothstep(0.,s,abs(a));}
 vec4 current(){
   float k=uTime*6.28318530718/18.;
   float q=vStrand.x,t=vStrand.y,flow=vStrand.z,end=vStrand.w;
   float wet=min(vCourse.x,mix(1.,vCourse.y,step(9.1,vCourse.z)*smoothstep(.19,.52,t)));
   float n=max(0.,t);
   float x=q+.037*sin(4.1*q+3.*k+n*6.)+.024*cos(1.32*q-2.*k-2.*n);
   float wide=sm(x*1.32+192.73),bristle=sm(x*12.75+7.986),hair=sm(x*29.35);
   float ribbons=sm(x*4.953+.5*sin(3.*x+2.*k));
   float slow=sin(2.66*x+2.*k-.7*n)*.5+.5;
   float soft=sm(3.61*x+.58*sin(1.21*q+k*3.));
   vec3 light=vec3(.83,.97,.932);
   if(t<0.){
     float a=1.+t;
     float foam=lineAt(a-.31-.096*ribbons-.051*sin(2.*k+q*3.56),.085);
     float edge=lineAt(a-.905+.075*bristle+.036*slow,.068);
     float caustic=.5+.5*cos(5.*k+sin(q*3.)+a*9.+ribbons*5.);
     float wash=.45*foam*(.31+.69*slow)+.29*edge*(.29+.71*wide)+.66*(1.-smoothstep(.06,.35,a+.07*slow-.15*bristle));
     vec3 still=mix(vec3(.046,.292,.339),vec3(.18,.528,.516),.47*soft+.22*slow+.31*caustic);
     return vec4(mix(still,light,min(1.,wash+.061*pow(caustic,4.))), (.33+.63*smoothstep(.08,.53,a))*end );
   }
   float z=vCourse.z;
   float beat=18.+step(9.1,z)*3.;
   float jet=.5+.5*cos(15.*n-k*beat+4.*wide+3.*soft+2.5*bristle+.5*sin(11.*q+k*5.));
   float glimmer=.5+.5*cos(23.*n-k*(beat+7.)+2.*q+7.*hair);
   float flakes=smoothstep(.47,.98,jet*.63+glimmer*.37);
   float vein=smoothstep(.33,.962,.47*bristle+.53*soft+.17*slow);
   float cord=.56*flow+.34*wide+.39*ribbons+.154*bristle+.091*hair+.072*slow;
   float contact=smoothstep(.0,.328,n);
   float froth=(.51+.49*cos(q*7.24+sin(q*9.32+k*5.)+k*3.+n*76.))*smoothstep(.08,.47,bristle);
   float plume=1.-smoothstep(.012,.094,n-.033*ribbons);
   float full=mix(.97,wet*(.401+.599*smoothstep(.27,.873,cord)),contact);
   float glaze=pow(.31*hair+.45*bristle+.24*ribbons,2.)*1.17;
   float spray=lineAt(n-.099-.03*bristle-.026*ribbons,.04)*(.44+.31*jet);
   float peak=smoothstep(.59,.95,vein)*(.36*jet+.64*flakes);
   float white=clamp(.335*spray+(.046+.39*froth)*plume+.469*vein*(.4+.66*flakes)+.53*peak+.16*glaze,0.,.934);
   vec3 c=mix(vec3(.033,.335,.396),vec3(.24,.578,.633),.42*slow+.23*soft+.22*flow+.24*jet);
   c=mix(c,light,white);
   c=mix(c,vec3(.615,.823,.799),.34*smoothstep(.35,.9,n));
   float tail=min(.994,mix(.614+.157*flow+.054*wide,.973,.38*vein+.457*ribbons)+.052*jet+.068*bristle);
   float fade=1.-smoothstep(tail-.248,tail+.012,n);
   float thick=mix(.971,(.961-.176*smoothstep(.33,.801,n))*(.709+.454*vein)+.29*glaze+.12*glimmer,contact);
   float spark=.69*lineAt(n-.765-.126*sin(k*13.+q*3.34),.034)*smoothstep(.71,.87,bristle)*smoothstep(.62,.91,jet);
   float alpha=clamp((thick*full*fade+spark*full)*end,0.,.978);
   return vec4(c,alpha);
 }
`;
export function streamOut(o, rooms, sink) {
  const { map, seed, clock, meteo } = o;
  const pts = [],
    strands = [],
    courses = [],
    idx = [],
    spr = [],
    dist = [],
    vel = [];
  for (const side of map) {
    const s = side.s,
      r = rng(seed + 15794 + s * 1813);
    for (const w of side.spans) {
      const { lo, hi, sea } = w,
        mid = (lo + hi) * 0.5,
        width = (hi - lo) * 0.5;
      const center = falls(o, side, w, mid);
      const segments = sea ? Math.ceil((width * 2) / (o.lite ? 0.49 : 0.384)) : 14;
      const last = [];
      for (let i = 0; i <= segments; i++) {
        const a = i / segments,
          x = a * 2 - 1,
          u = lerp(lo, hi, a),
          q = s * 24 + 12 + u;
        const n = (f, k) => wave(seed, s, u, k, f);
        const { into, out } = falls(o, side, w, u);
        const len = Math.min(lo > -11.99 ? u - lo : 12, hi < 11.99 ? hi - u : 12);
        let gap = 1,
          lowGap = 1;
        if (sea)
          for (const slot of rooms)
            if (slot.s === s) {
              const g = Math.abs(u - slot.u) - slot.width;
              if (slot.level === 2) lowGap = Math.min(lowGap, smooth(-0.43, 1.19, g));
              else gap = Math.min(gap, smooth(-0.14, 1.23, g));
            }
        const power = sea
          ? sat(0.05 + 0.76 * smooth(0.24, 0.734, n(0.323, 10) * 0.81 + 0.24 * n(0.81, 23)) + 0.24 * n(1.47, 22))
          : 0.845 + 0.11 * n(1, 21);
        const force = sea ? 0.52 + power * 0.59 + 0.228 * n(0.46, 11) : 0.91;
        const wet = sea ? gap : 1;
        const end = sea ? smooth(0, 0.45, len) : smooth(0, 0.175, 1 - Math.abs(x));
        const start = sea ? into - 0.22 : center.into - 0.21;
        const stop = sea ? out - 0.11 + 0.073 * n(1.22, 7) + 0.269 * n(0.74, 18) : center.out - 0.69 + 0.252 * n(1.66, 9);
        const angle = sea ? Math.PI * 0.25 * Math.sign(u) * smooth(10.54, 12, Math.abs(u)) : 0;
        const aim = xyz(s, Math.sin(angle) * force, Math.cos(angle) * force, 0),
          ref = xyz(s, 0, 0, 0);
        const vx = aim[0] - ref[0],
          vz = aim[2] - ref[2];
        const count = sea ? (o.lite ? 8 : 10) : 16;
        for (let j = 0; j <= count; j++) {
          const t = j < 4 ? (j - 4) / 4 : (j - 4) / (count - 4);
          const d = lerp(start, stop, Math.min(1, 1 + t));
          const span = sea ? u : mid + x * ((width + 0.23) * (1 - 0.208 * smooth(-0.67, 0.01, t)) + 0.081 * Math.sin(3.46 * t));
          const pos = xyz(s, ...curve(span, d), B + 0.046 + 0.008 * Math.cos(Math.PI * 2 * t));
          const k = pts.length / 3;
          pts.push(...pos);
          strands.push(q, t, power, end);
          courses.push(vx, vz, wet, lowGap);
          if (i && j) idx.push(last[j], k, k - 1, last[j], k - 1, last[j - 1]);
          last[j - 1] = k - 1;
          if (j === count) last[j] = k;
        }
        if ((!sea || r() < 0.5 + power * 0.35) && end * wet > 0.31) {
          const p = xyz(s, ...curve(sea ? u : mid + x * (width + 0.15), stop), B + 0.059);
          for (let k = 0; k < (sea ? 1 : 2); k++) {
            const rot = 0.64 + r() * 0.93,
              skew = (r() - 0.5) * 0.55;
            spr.push(...p);
            dist.push(vx * rot - vz * skew, vz * rot + vx * skew, r(), r() * 0.81 + 0.22);
            vel.push(r(), 9 + Math.floor(12 * r()), 0.048 + 0.048 * r(), 0.6 + 0.44 * r());
          }
        }
      }
    }
  }
  const out = [];
  if (!pts.length) return out;
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pts, 3));
  g.setAttribute('strand', new T.Float32BufferAttribute(strands, 4));
  g.setAttribute('course', new T.Float32BufferAttribute(courses, 4));
  g.setIndex(idx);
  // 这是岩壁外最后一道水幕，放在海水和岸沫后画。让后期取到水面的深度，避免把后面岩层的阴影画到瀑布上。
  const m = new T.MeshBasicMaterial({ transparent: true, depthWrite: true, side: T.FrontSide });
  m.customProgramCacheKey = () => 'running-over-v1';
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = clock;
    shader.uniforms.uSink = sink;
    shader.uniforms.uMeteo = meteo;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\n' + vs)
      .replace('#include <begin_vertex>', move);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\n' + fs)
      .replace('#include <color_fragment>', 'diffuseColor=current();if(diffuseColor.a<.001)discard;');
  };
  const flow = new T.Mesh(g, m);
  flow.frustumCulled = false;
  flow.renderOrder = 5;
  flow.userData.def = { water: true, id: 'beyond' };
  out.push(flow);
  if (spr.length) {
    const gp = new T.BufferGeometry();
    gp.setAttribute('position', new T.Float32BufferAttribute(spr, 3));
    gp.setAttribute('drip', new T.Float32BufferAttribute(dist, 4));
    gp.setAttribute('dive', new T.Float32BufferAttribute(vel, 4));
    const md = new T.PointsMaterial({ transparent: true, depthWrite: false, sizeAttenuation: false, color: 0xe1fff9 });
    md.customProgramCacheKey = () => 'splatter-over';
    md.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = clock;
      shader.uniforms.uSink = sink;
      shader.uniforms.uMeteo = meteo;
      shader.vertexShader =
        'uniform float uTime,uSink;uniform vec4 uMeteo;attribute vec4 drip, dive; varying float spray;\n' +
        shader.vertexShader
          .replace(
            '#include <begin_vertex>',
            `vec3 transformed=position;
       float a=fract(dive.x+uTime*dive.y/18.);
       transformed.xz+=drip.xy*(a*.91+.085)+vec2(1.,.48)*uMeteo.y*a*a;
       transformed.y+=(uSink-.7)*a*a*dive.w;
       spray=sin(a*PI)*drip.w*smoothstep(.11,.58,a);`
          )
          .replace('gl_PointSize = size;', 'gl_PointSize=clamp(dive.z*size*projectionMatrix[0][0],1.,27.);');
      shader.fragmentShader =
        'varying float spray;\n' +
        shader.fragmentShader.replace(
          '#include <color_fragment>',
          'diffuseColor.a*=spray*(1.-smoothstep(.11,.5,length(gl_PointCoord-.5)));'
        );
    };
    const spray = new T.Points(gp, md),
      size = new T.Vector2();
    spray.onBeforeRender = (r) => {
      md.size = (0.5 * r.getDrawingBufferSize(size).x) / r.getPixelRatio();
    };
    spray.renderOrder = 7;
    spray.frustumCulled = false;
    out.push(spray);
  }
  return out;
}
