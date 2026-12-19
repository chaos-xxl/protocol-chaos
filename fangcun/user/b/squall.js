import { rng, hashString } from '../core/rng.js';
import { weatherBatch } from './meteor.js';

// 树叶沿着树梢弯曲的方向漂出；海沫从岛岸的实际坐标起跳。
const flecksV = `
 float force=uMeteo.y;
 if(place.w>.5){
   vec2 p=place.xz;
   float lag=1.1*cos(dot(p,vec2(.72,.41)))+.55*sin(dot(p,vec2(-.48,1.05))-phase);
   float cycle=fract((phase*9.+lag*1.74)/6.28318531-.425-.147*dice.w);
   float life=clamp(cycle*2.08,0.,1.);
   vec2 outway=dice.xy;
   transformed.xz+=outway*(.33-.56*life+.31*(dice.z-.5));
   transformed.xz+=vec2(-outway.y,outway.x)*(dice.w-.54)*life*.57;
   transformed.y+=.033+waveAt(p,phase,uMeteo.y).x*(.7-.54*life)+(.231+.51*dice.w)*4.*life*(1.-life)*force;
   float size=(.031+.056*dice.w)*(1.-.53*life);
   transformed+=sideOfView()*(position.x*size)+upOfView()*(position.y*size*(1.33-.51*life));
   float alpha=smoothstep(.004,.136,life)*(1.-smoothstep(.44,1.,life));
   vShade=vec4(1.0,1.054,1.017,alpha*.766*smoothstep(.15,.99,force));
 }else{
   float a=fract(clock*(3.+floor(dice.y*3.))+dice.x);
   float flap=a*18.85+phase*4.+dice.z*57.;
   transformed.xz+=vec2(1.,.545)*(a-.5)*28.;
   transformed.z+=sin(7.2*a+dice.w*7.)*1.8;
   transformed.y+=sin(9.51*a+dice.x*12.)*.95+.26*sin(flap*.5)-2.7*(a-.4);
   float l=.18+.143*dice.w;
   vec3 dir=vec3(1.,.42*sin(flap),.29+.47*cos(flap));
   transformed+=position.y*dir*l+position.x*upOfView()*l*(.24+.165*sin(flap*3.));
   float gate=smoothstep(0.,.193,a)*(1.-smoothstep(.73,1.,a));
   vShade=vec4(mix(vec3(.161,.412,.079),vec3(1.,.473,.075),dice.z*dice.z),.98*gate*smoothstep(.08+dice.w*.61,.34+dice.w*.61,force));
   vCase=1.;
 }
`;
const flecksF = `
 if(vCase<.5)diffuseColor.a*=1.-smoothstep(.47,1.,length(vPaper));
 else{
   if(abs(vPaper.x)+vPaper.y*vPaper.y>1.)discard;
   diffuseColor.rgb*=1.+.27*vPaper.x;
 }
`;
const breezeV = `
  float f=uMeteo.y;
  float a=fract(clock*(3.+floor(dice.z*3.))+dice.y);
  float x=(a-.5)*31.+position.y*3.93;
  float v=x*.53+dice.x*23.;
  vec3 dir=vec3(1.,.0,.16);
  transformed+=dir*x;
  transformed.z+=1.58*sin(.64*v)+dice.x*.17;
  transformed.y+=.532*cos(v)+.791*sin(v*.54+phase);
  float w=.055*(1.-position.y*position.y);
  transformed+=upOfView()*position.x*w;
  float a1=smoothstep(.02,.32,a)*(1.-smoothstep(.65,1.,a));
  vShade=vec4(.935,1.,1.,a1*.883*smoothstep(.13,.91,f));
`;
const breezeF = `diffuseColor.a*=(1.-smoothstep(.05,1.,abs(vPaper.x)))*(1.-smoothstep(.49,.94,abs(vPaper.y)));`;
export function squall(scene, world, uniforms, seed, lite) {
  const v = { a: [], b: [] },
    wind = { a: [], b: [] },
    r = rng(hashString(seed + 'blow'));
  for (let i = 0; i < (lite ? 38 : 68); i++) {
    v.a.push(0, 2.75 + r() * 6.73, -11.98 + r() * 23.9, 0);
    v.b.push(r(), r(), r(), r());
  }
  for (let i = 0; i < (lite ? 8 : 15); i++) {
    wind.a.push(0, 1.52 + r() * 5.93, -10.22 + r() * 20.6, 0);
    wind.b.push(r(), r(), r(), r());
  }
  const { mat, materials, pos: P } = world;
  // 海岸每两面为一个条带，第一、二点在近岸，第三点在外。
  for (let i = 0; i < mat.length; i++)
    if (materials[mat[i]].id === 'foam') {
      const m = i * 9,
        l = P[m + 3] - P[m],
        t = P[m + 4] - P[m + 1];
      const dx = (P[m + 6] - P[m + 3]) / 0.16,
        dz = (P[m + 4] - P[m + 7]) / 0.16;
      const n = Math.max(1, Math.min(12, Math.round(Math.hypot(l, t) * (lite ? 2.93 : 5.88))));
      for (let k = 0; k < n; k++) {
        const u = (k + r()) / n;
        v.a.push(P[m] + l * u, P[m + 2], -P[m + 1] - t * u, 1);
        v.b.push(dx, dz, r(), r());
      }
      ++i;
    }
  return [
    weatherBatch(scene, uniforms, v, flecksV, flecksF, 'flying-leaves'),
    weatherBatch(scene, uniforms, wind, breezeV, breezeF, 'breeze-threads', 25),
  ];
}
