// 触碰只改变短暂的姿态。每帧从原路线求解，动作结束后不累计角度或位移。
import { swimAt } from './paths.js';

export const SEA = 1, TREE = 2, FRESH = 4, SNOW = 5, MILL = 6, LIGHT = 7;

export function wheelTurn(age) {
  if (age <= 0 || age >= 2.6) return 0;
  // 帆轮多转一整圈再接回风速。起落都从原来的速度开始。
  const t = age / 2.6;
  return 2 * Math.PI * t * t * (3 - 2 * t);
}

// 锦鲤受惊时先摆尾、下潜，散开一点再游回本来的弧线。狭窄水道沿着长轴游。
export function startled(pond, i, t, pose, impacts, old) {
  pose.dip = 0;
  for (let j = 0; j < impacts.length; j++) {
    const p = impacts[j];
    if (p.z < 0 || Math.abs(p.w - pond.at[2]) > .62) continue;
    swimAt(pond, i, t - p.z, old);
    const dx = old.x + pond.at[0] - p.x, dz = old.z - pond.at[1] - p.y;
    const d = Math.hypot(dx, dz);
    const u = (p.z - d * .085 - (i % 3) * .026) / 1.56;
    if (d > 4.4 || u <= 0 || u >= 1) continue;
    const a = Math.sin(Math.PI * Math.sqrt(u)) ** 2 * (1 - d / 4.4);
    const across = dx * Math.sin(old.yaw) + dz * Math.cos(old.yaw);
    const side = Math.abs(across) < .05 ? (i % 2 ? 1 : -1) : Math.sign(across);
    const mag = a / Math.max(d, .12);
    pose.x += (dx * mag * .61 + .28 * a * Math.cos(old.yaw)) * Math.min(1, pond.rx * .61);
    pose.z += (dz * mag * .61 - .28 * a * Math.sin(old.yaw)) * Math.min(1, pond.ry * .61);
    pose.yaw -= a * .75 * side;
    pose.wag += a * .81 * Math.sin(27 * u + i);
    pose.dip = Math.max(pose.dip, .102 * a);
  }
  if (pose.dip) {
    // 只在原有泳道附近活动。用水池半径限幅，不会把鱼推过岸线。
    const x = pond.pool ? pond.pool[0] * .84 : pond.rx * 1.08;
    const z = pond.pool ? pond.pool[1] * .84 : pond.ry * 1.08;
    const scale = Math.max(1, Math.hypot(pose.x / x, pose.z / z));
    pose.x /= scale; pose.z /= scale;
  }
}

// 河和潭各自在自己的水面画波纹。额外记下落点高度，避免溪的上游跟着低处一起亮。
// 溪带的纵向纹理坐标顺流增加，屏幕导数还原水面局部的流向。
export const eddyLight = `
  uniform vec4 uFresh[3];
  varying vec3 vFresh;
  float pondWake(vec3 p, vec2 flow) {
    float total = 0.;
    for (int i=0; i<3; i++) {
      vec4 q=uFresh[i];
      float age=q.z;
      if (age<=0.) continue;
      vec2 d=p.xz-q.xy-flow*age;
      float r=length(d)+.021*sin(dot(d,vec2(4.,3.))+age*4.);
      float delta=r-age*(3.4-.55*age);
      float w=.073+.053*age;
      float wave=1.-smoothstep(.009,w+.03,abs(delta));
      wave+=.67*(1.-smoothstep(.01,w,abs(delta+.36)));
      wave-=.21*(1.-smoothstep(.015,w+.075,abs(delta-.13)));
      float bank=1.-smoothstep(.28,.83,abs(p.y-q.w));
      total+=wave*bank*(1.-smoothstep(.41,1.83,age));
    }
    return clamp(total,-.24,1.36);
  }
`;

export const driftDirection = `
  vec2 du=dFdx(vBrook.xy), dv=dFdy(vBrook.xy);
  vec2 along=du.x*dFdy(vFresh.xz)-dv.x*dFdx(vFresh.xz);
  along*=sign(du.x*dv.y-du.y*dv.x)/max(.0000001,length(along));
`;
