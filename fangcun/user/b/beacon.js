import * as THREE from 'three';
import { response } from './touch.js';

// 灯塔在海湾后方，灯束越过屋脊扫到海上。两道柔光都不写深度，仍受屋顶和树遮挡。
export const shine = { value: new THREE.Vector4() };

export const reflection = `
  if (uBeacon.z>.001 && vWetPoint.z>.5) {
    vec2 d=vWetPoint.xy-uBeacon.xy, dir=vec2(cos(uBeacon.w),sin(uBeacon.w));
    vec2 uv=vec2(dot(d,dir)*.44,dot(d,vec2(-dir.y,dir.x)));
    float gleam=.72+.28*sin(12.*uv.x+3.12*uv.y+17.*vCrest);
    float r=length(uv)+.063*gleam;
    float glow=uBeacon.z*(1.-smoothstep(.1,1.65,r));
    diffuseColor.rgb+=vec3(1.,.59,.157)*glow*(.62*gleam+.348*glint);
    diffuseColor.a=mix(diffuseColor.a,.84,.68*glow);
  }`;

export function beacon(scene, updates, at) {
  const flare = new THREE.MeshBasicMaterial({
    color: 0xffd57c, transparent: true, depthWrite: false, side: THREE.DoubleSide,
  });
  flare.forceSinglePass = true;
  flare.customProgramCacheKey = () => 'beacon-light';
  flare.onBeforeCompile = shader => {
    shader.vertexShader = 'varying float vAlong, vEdge;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nvAlong = position.y; vEdge = abs(normalize(normalMatrix * normal).z);');
    shader.fragmentShader = 'varying float vAlong, vEdge;\n' + shader.fragmentShader.replace(
      '#include <color_fragment>', `#include <color_fragment>
        diffuseColor.a *= smoothstep(.01,.91,vEdge) * (1.-smoothstep(.24,1.,vAlong));`);
  };
  const shaft = new THREE.CylinderGeometry(2.18, .218, 1, 24, 1, true);
  shaft.translate(0, .5, 0);
  const light = new THREE.Mesh(shaft, flare);
  light.position.set(at[0], at[2], -at[1]);
  const reach = 16.2, height = at[2] - .08;
  light.scale.y = Math.hypot(reach, height) * 1.24;
  light.renderOrder = 7;
  const spark = new THREE.MeshBasicMaterial({ color: 0xffdb84, transparent: true, depthWrite: false });
  spark.customProgramCacheKey = () => 'beacon-glass';
  spark.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec2 vLamp;\n' + shader.vertexShader.replace(
      '#include <project_vertex>', `vLamp = position.xy;
        vec4 mvPosition = modelViewMatrix * vec4(0.,0.,0.,1.);
        mvPosition.xy += position.xy * 5.23;
        mvPosition.z += .72;
        gl_Position = projectionMatrix * mvPosition;`);
    shader.fragmentShader = 'varying vec2 vLamp;\n' + shader.fragmentShader.replace(
      '#include <color_fragment>', `#include <color_fragment>
        float r=length(vLamp);
        diffuseColor.rgb+=vec3(.0,.2,.4)*(1.-smoothstep(.0,.3,r));
        diffuseColor.a*=pow(max(0.,1.-2.*r),2.15);`);
  };
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), spark);
  glow.position.copy(light.position);
  glow.renderOrder = 8;
  scene.add(light, glow);
  const axis = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3();
  let warm = true;
  updates.push((t, dt, fade) => {
    const age = response.glow;
    light.visible = glow.visible = warm || age >= 0;
    warm = false;
    if (age < 0) { shine.value.z = flare.opacity = spark.opacity = 0; return; }
    const u = age / 3.4, a = 1.78 - 2.16 * (u * u * (3 - 2 * u));
    const strength = Math.max(0, Math.min(1, 9 * u, 4.2 * (1 - u))) * fade;
    dir.set(reach * Math.cos(a), -height, reach * Math.sin(a));
    shine.value.set(light.position.x + dir.x, light.position.z + dir.z, strength, a);
    dir.normalize();
    light.quaternion.setFromUnitVectors(axis, dir);
    flare.opacity = .352 * strength;
    spark.opacity = strength * (.68 + .26 * Math.cos(4 * Math.PI * u));
  });
}
