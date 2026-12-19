import * as T from 'three';
import { waveField } from './waves.js';
import { rainTable } from './rainTable.js';
import { SIDE } from '../core/rules.js';
import { rng, hashString } from '../core/rng.js';
// 一组实例只有一个横截面，雨滴、落点、风中的叶子和溅起的白沫各由一张四边形表达。
export function weatherBatch(scene, uniforms, values, vs, fs, key, segments = 1) {
  const g = new T.InstancedBufferGeometry(),
    p = [],
    index = [];
  for (let i = 0; i <= segments; i++) {
    const t = (2 * i) / segments - 1,
      k = 2 * i;
    p.push(-1, t, 0, 1, t, 0);
    if (i) index.push(k - 2, k - 1, k, k, k - 1, k + 1);
  }
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  g.setAttribute('place', new T.InstancedBufferAttribute(new Float32Array(values.a), 4));
  g.setAttribute('dice', new T.InstancedBufferAttribute(new Float32Array(values.b), 4));
  g.setIndex(index);
  g.instanceCount = values.a.length / 4;
  const m = new T.MeshBasicMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, fog: false });
  m.forceSinglePass = true;
  m.customProgramCacheKey = () => key;
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uLive = uniforms.clock;
    shader.uniforms.uMeteo = uniforms.params;
    const common = `uniform float uLive;uniform vec4 uMeteo; varying vec2 vPaper; varying vec4 vShade; varying float vCase;`;
    shader.vertexShader =
      common +
      `
     attribute vec4 place;
     attribute vec4 dice;
     vec3 sideOfView(){return vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);}
     vec3 upOfView(){return vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);}
     ${waveField}
     ` +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
       vPaper=position.xy;
       vec3 transformed=place.xyz;
       float clock=uLive/18.,phase=clock*6.28318530718;
       vCase=0.;vShade=vec4(0.);
       ${vs}
       if(vShade.a<.002)transformed=vec3(0.,-1200.,0.);
     `
      );
    shader.fragmentShader =
      common +
      shader.fragmentShader.replace(
        '#include <color_fragment>',
        `
     #include <color_fragment>
     if(vShade.a<.002)discard;
     diffuseColor=vShade;
     ${fs}
     if(diffuseColor.a<.004)discard;
   `
      );
  };
  const mesh = new T.Mesh(g, m);
  mesh.name = key;
  mesh.frustumCulled = false;
  mesh.renderOrder = 7;
  scene.add(mesh);
  return mesh;
}
const rainV = `
  float wet=uMeteo.x,white=uMeteo.w;
  bool frost=white>wet;
  float opacity=max(wet,white);
  float speed=frost?3.+floor(dice.y*3.):17.+floor(8.*dice.y);
  float age=fract(clock*speed+dice.x);
  float life=age*18./speed;
  float cover=smoothstep(dice.z*.82,dice.z*.82+.18,opacity);
  vec2 p=place.xz;
  float water=place.w;
  float h=water>1.5?waveAt(p,phase,uMeteo.y).x:0.;
  transformed.y+=h+.018;
  if(dice.w<.5){
    float path=1.-age;
    float above=path*(frost?12.3:15.4);
    float gate=cover*smoothstep(.0,.13,path)*(1.-smoothstep(.53,1.,path));
    if(frost){
      transformed.xz+=vec2(.81*sin(phase*6.+dice.x*57.)-uMeteo.y*8.,.56*cos(phase*4.+dice.y*47.))*path;
      transformed.y+=above;
      float w=.043+.052*dice.y;
      transformed+=(position.x*sideOfView()+position.y*upOfView())*w;
      vShade=vec4(1.,.99,.965,.94*gate);
      vCase=2.;
    }else{
      float width=.023+.014*dice.y;
      // 起点略有偏斜，末端回到同一张高度表上的着水点。
      float y=above+(position.y*.5+.5)*(.448+.309*dice.y);
      transformed.xz-=vec2(.164+.45*uMeteo.y,-.034+.139*uMeteo.y)*y;
      transformed.y+=y;
      transformed+=sideOfView()*position.x*width;
      vShade=vec4(mix(vec3(.705,.91,1.03),vec3(.126,.258,.336),smoothstep(3.2,11.8,transformed.y)),gate*(.65+.22*dice.y));
    }
  }else if(!frost&&water>.5){
    float a=min(life/(.37+.083*dice.x),1.);
    float radius=(.044+.325*(a*(1.72-.72*a)))*(.73+.41*dice.y);
    if(water<1.5)radius*=.78;
    radius*=min(1.,fract(water)*3.);
    transformed.xz+=position.xy*radius;
    transformed.y+=.017;
    vShade=vec4(.792,.974,1.03,(1.-a*a)*cover*(.295+.15*dice.y)*smoothstep(.0,.167,a));
    vCase=1.;
  }else if(!frost){
    float a=min(life/.196,1.);
    transformed.y+=.107*4.*a*(1.-a);
    transformed+=sideOfView()*(.03+.04*a)*position.x+upOfView()*(.036*(1.+dice.x))*position.y;
    vShade=vec4(.86,.937,1.,cover*(1.-a)*.68);
    vCase=2.;
  }

`;
const rainF = `
 if(vCase<.5){
   diffuseColor.a*=(1.-smoothstep(.25,1.,abs(vPaper.x)))*(1.-smoothstep(.24,1.,abs(vPaper.y+.16)));
 }else if(vCase<1.5){
   float r=length(vPaper);
   float a=clamp(fwidth(r)*.779,.041,.207);
   float ring=1.-smoothstep(.015,.042+a,abs(r-.78));
   float back=1.-smoothstep(.014,.016+a,abs(r-.461));
   diffuseColor.a*=(ring+.36*back)*(.72+.28*sin(atan(vPaper.y,vPaper.x)*3.));
 }else{
   diffuseColor.a*=1.-smoothstep(.33,1.,length(vPaper));
 }
`;
export function droplets(scene, world, uni, key, lite, skip) {
  const side = lite ? 84 : 132,
    r = rng(hashString(key + 'weather')),
    { height, water } = rainTable(world, side, skip);
  const values = { a: [], b: [] },
    count = lite ? 26 : 39;
  for (let y = 0; y < count; y++)
    for (let x = 0; x < count; x++) {
      const i = Math.floor(((x + 0.04 + 0.92 * r()) / count) * side),
        j = Math.floor(((y + 0.04 + 0.92 * r()) / count) * side);
      const k = i + j * side,
        h = height[k];
      if (h < -0.1) continue;
      const u = ((i + 0.5) * SIDE) / side - SIDE / 2,
        v = ((j + 0.5) * SIDE) / side - SIDE / 2;
      const a = r(),
        b = r(),
        c = r();
      values.a.push(u, h, v, water[k]);
      values.b.push(a, b, c, 0);
      if (water[k] ? a < 0.717 : c > 0.67) {
        let rr = 1;
        // 不让边缘的涟漪越过栈桥或悬在岛外。
        if (water[k]) {
          for (let z = -2; z <= 2; z++)
            for (let x = -2; x <= 2; x++) {
              if (i + x < 0 || i + x >= side || j + z < 0 || j + z >= side || water[k + z * side + x] !== water[k]) {
                rr = Math.min(rr, Math.max(0.28, ((Math.max(Math.abs(z), Math.abs(x)) - 0.5) * SIDE) / side / 0.34));
              }
            }
        }
        values.a.push(u, h, v, water[k] ? water[k] + rr * 0.34 : 0);
        values.b.push(a, b, c, 1);
      }
    }
  const mesh = weatherBatch(scene, uni, values, rainV, rainF, 'shower');
  return mesh;
}
// 云团共用一份低面数球体。水平方向从画面外经过岛屿，在另一个方向隐去。
export function banks(scene, uni, seed, lite) {
  const rand = rng(hashString(seed + 'veil'));
  const g = new T.IcosahedronGeometry(1, 1);
  const m = new T.MeshStandardMaterial({
    color: 0xfffdf1,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
    roughness: 1,
    fog: false,
  });
  const total = lite ? 3 : 5,
    n = 8;
  const mesh = new T.InstancedMesh(g, m, total * n),
    mat = new T.Matrix4();
  const paths = [];
  for (let j = 0; j < total; j++) {
    const factor = 0.72 + rand() * 0.49;
    const height = 9.73 + rand() * 2.19;
    const z = (j % 2 ? 1 : -1) * (7.13 + rand() * 5.52);
    const lane = (j + rand() * 0.22) / total;
    for (let i = 0; i < n; i++) {
      const dx = (i - 3.5) * 0.721,
        f = 1 - 0.137 * Math.abs(i - 3.5),
        h = (0.664 + rand() * 0.82) * f;
      mat.makeScale(factor * f * (1 + rand() * 0.31), factor * h * 0.911, factor * (0.762 + rand() * 0.61));
      mat.setPosition(factor * dx, height + factor * h * 0.86, z + rand() * 1.36 - 0.62);
      mesh.setMatrixAt(j * n + i, mat);
      paths.push(lane);
    }
  }
  g.setAttribute('flight', new T.InstancedBufferAttribute(new Float32Array(paths), 1));
  m.customProgramCacheKey = () => 'loose-clouds';
  m.onBeforeCompile = (s) => {
    s.uniforms.uMeteo = uni.params;
    s.uniforms.uLive = uni.clock;
    s.vertexShader =
      'uniform float uLive;attribute float flight;varying float vEdge;\n' +
      s.vertexShader
        .replace(
          '#include <begin_vertex>',
          `
     float t=fract(uLive/18.+flight);
     float edge=smoothstep(.04,.239,t)*(1.-smoothstep(.79,.962,t));
     vEdge=edge;
     vec3 transformed=position;
   `
        )
        .replace(
          '#include <project_vertex>',
          `
      vec4 mvPosition=instanceMatrix*vec4(transformed,1.);
      mvPosition.x+=38.*(t-.5);
      mvPosition.y+=.344*sin(6.283185*t*2.);
      mvPosition.z+=.392*sin(6.283185*t);
      vec2 plane=(viewMatrix*vec4(mvPosition.xyz,0.)).xy;
      float air=max(smoothstep(8.,14.,abs(plane.x)),smoothstep(4.6,9.43,plane.y));
      vEdge*=.11+.89*air;
      mvPosition=modelViewMatrix*mvPosition;
      gl_Position=projectionMatrix*mvPosition;
   `
        );
    s.fragmentShader =
      'uniform vec4 uMeteo;varying float vEdge;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
     float density=uMeteo.z;
     diffuseColor.a*=vEdge*smoothstep(0.,.72,density)*.839;
     if(diffuseColor.a<.01)discard;
     outgoingLight=mix(outgoingLight,vec3(.94,.96,1.),.43);
     #include <opaque_fragment>
   `
      );
  };
  mesh.renderOrder = 5;
  mesh.frustumCulled = false;
  mesh.name = 'slow-clouds';
  scene.add(mesh);
  return mesh;
}
