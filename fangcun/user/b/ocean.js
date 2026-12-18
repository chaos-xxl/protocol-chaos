import * as THREE from 'three';
import { joint } from './miniatures.js';
import { channels, paddle, porpoise, seaLevel } from './tide.js';

// 海豚背部弓起，下颌、腹部接成一道浅色。鲸豚的尾鳍水平，上下拍水。
function dolphin({ root, body, oval, wing }, lane, updates) {
  const fish = joint(root), tail = joint(fish, -.61, -.04);
  const blue = 0x427aa0, slate = 0x77b5cd, cream = 0xfff7e8;
  body(fish, [[-.69,-.053,.082,.105],[-.49,.043,.155,.154],[-.19,.136,.243,.217],
    [.17,.157,.298,.246],[.48,.097,.284,.237],[.67,.052,.239,.212],[.776,.013,.179,.163],
    [.822,-.078,.072,.107],[1.046,-.102,.053,.064],[1.089,-.091,.022,.026]], blue, cream, slate, 12);
  body(tail, [[-.54,-.12,.02,.059],[-.315,-.109,.073,.093],[.02,.009,.097,.111]], blue, cream, slate);
  wing(fish, blue, [.11,.41,0], [-.033,.561,0], [-.259,.64,0], [-.185,.47,0], [-.224,.32,0]);
  for (const s of [-1, 1]) {
    oval(fish, 0x12293c, .682,.038,.206*s,.047,.049,.022);
    oval(fish, 0xfff4d7, .69,.057,.227*s,.014,.014,.009);
    wing(fish, blue, [.415,.04,.203*s], [.172,-.145,.459*s], [-.063,-.178,.533*s],
      [.047,-.086,.34*s], [.202,-.047,.186*s]);
    wing(tail, blue, [-.27,-.117,0], [-.424,-.126,.32*s], [-.64,-.121,.468*s],
      [-.573,-.115,.237*s], [-.545,-.133,.063*s]);
  }
  const p = {};
  updates.push((t, dt, fade = 1) => {
    porpoise(lane, t, p);
    fish.position.set(p.x, p.y, p.z);
    fish.rotation.set(p.roll, p.yaw, p.pitch);
    fish.scale.setScalar(fade * p.size);
    tail.rotation.z = p.tail;
  });
  return p;
}

// 海龟用前鳍划水，后鳍掌舵。甲壳周围留一圈金边，探头换气时背甲也露出水面。
function turtle({ root, body, oval, wing }, lane, updates) {
  const b = joint(root), fins = [];
  const green = 0x538e68, gold = 0xe2b968, dark = 0x255851;
  oval(b, gold, -.04,0,0,.566,.148,.432);
  oval(b, dark, -.042,.064,0,.548,.222,.413);
  for (let k = -1; k <= 1; k++) oval(b, k ? 0x8c9847 : 0xa6a653, -.03+k*.265,.25-.046*k*k,0,.152,.052,.162,-k*.23);
  body(b, [[.338,.032,.11,.115],[.58,.077,.123,.12],[.715,.109,.148,.151],
    [.852,.091,.113,.12],[.893,.078,.035,.037]], green, 0xffe2a5, green);
  for (const s of [-1, 1]) {
    for (let k = -1; k <= 1; k++)
      oval(b, k ? 0x94a044 : 0xb6ae50, -.054+k*.246,.178-.036*k*k,.229*s,.132,.066,.122,-k*.26);
    oval(b, 0x25332e, .78,.143,.119*s,.035,.035,.021);
    oval(b, green, -.477,-.009,.266*s,.193,.059,.11,0,.65*s);
    const fin = joint(b,.251,.012,.29*s);
    fins.push(fin);
    wing(fin, green, [.14,0,0], [.146,.027,.212*s], [-.044,.012,.53*s],
      [-.235,-.033,.649*s], [-.142,-.029,.29*s], [-.135,0,.04*s]);
    wing(fin, dark, [-.135,0,.04*s], [-.235,-.033,.649*s], [-.143,.01,.461*s]);
  }
  const p = {};
  updates.push((t, dt, fade = 1) => {
    paddle(lane, t, p);
    b.position.set(p.x,p.y,p.z);
    b.scale.setScalar(fade * 1.22);
    b.rotation.set(.075 * Math.cos(p.stroke), p.yaw, p.pitch);
    const sweep = -.12 + .37 * Math.sin(p.stroke), reach = .47 * Math.cos(p.stroke);
    fins[0].rotation.set(sweep, -reach, 0);
    fins[1].rotation.set(-sweep, reach, 0);
  });
}

// 一圈水、一簇水珠都从真实过水点出发。预先算好两次起跳和入水，拖动到任意时刻都能还原。
function spray(scene, lane, updates, drops) {
  const events = [];
  for (const peak of [2.6, 11.6]) {
    const { half } = porpoise(lane, peak, {});
    for (const s of [-1, 1]) {
      const at = peak + half * s, p = porpoise(lane, at, {});
      events.push({ at, x: p.x, z: p.z, size: p.size * (s > 0 ? 1 : .74) });
    }
  }
  const n = 44, g = new THREE.RingGeometry(.875, 1, n);
  const m = new THREE.MeshBasicMaterial({ color: 0xe5fffa, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const circles = new THREE.Mesh(g, m);
  circles.frustumCulled = false;
  circles.renderOrder = 4;
  const base = g.attributes.position.array.slice(), pos = g.attributes.position;
  pos.setUsage(THREE.DynamicDrawUsage);
  scene.add(circles, drops);
  const particles = drops.geometry.attributes.position;
  drops.renderOrder = 4;
  updates.push((t, dt, fade = 1) => {
    const now = (t % 18 + 18) % 18;
    let age = 18, event;
    for (let j = 0; j < events.length; j++) {
      const elapsed = now - events[j].at;
      if (elapsed >= 0 && elapsed < age) { age = elapsed; event = events[j]; }
    }
    // 始终让材质参加首帧预热。间歇时以透明度收起，避免第一次入水卡顿。
    m.opacity = age < .84 ? .95 * fade * (1 - age * age / .706) : 0;
    drops.material.opacity = age < .83 ? .96 * fade * (1 - age * age / .69) : 0;
    if (!m.opacity) return;
    const r = event.size * (.14 + age * (1.84 - age * .81));
    for (let j = 0; j < pos.count; j++) {
      const f = j % (n + 1), k = r + .042 * Math.sin(f * 5.1 + age * 3);
      const x = event.x + base[3*j] * k, z = event.z + base[3*j+1] * k;
      pos.setXYZ(j, x, seaLevel(x, z, t) + .014, z);
    }
    pos.needsUpdate = true;
    if (!drops.material.opacity) return;
    for (let i = 0; i < particles.count; i++) {
      const a = 2.4 * i, v = 1.27 + .58 * Math.sin(i * 47), h = 2.87 + 1.38 * Math.sin(i * 13);
      const k = v * age * event.size;
      const rise = event.size * age * (h - 4.9 * age);
      particles.setXYZ(i, event.x + Math.cos(a) * k, rise < 0 ? -10 : .13 + rise, event.z + Math.sin(a) * k);
    }
    particles.needsUpdate = true;
  });
}

// 与原来那群小鱼同游。橙白条纹的双锯鱼与背鳍拉长的镰鱼只替换队中几尾，不再叠一群。
export function reefFish({ root, body, wing, oval }, pennant) {
  const b = joint(root), tail = joint(b, -.179);
  const bright = pennant ? 0xffc936 : 0xff7832, dark = 0x253444, light = 0xfff6d9;
  const hue = pennant ? dark : bright, h = pennant ? .154 : .118;
  const a = [-.18,0,.039,.03], c = [-.11,0,h*.71,.059], d = [-.063,0,h*.94,.074];
  const e = [.058,0,h,.082], f = [.105,0,h*.77,.069];
  body(b, [a,c], bright);
  body(b, [c,d], light);
  body(b, [d,e], hue);
  body(b, [e,f], light);
  body(b, [f,[.186,-.018,.044,.041],[.224,-.028,.005,.009]], hue);
  oval(b, pennant ? 0xffd260 : dark, .149,.017,0,.022,.022,.068);
  if (pennant) wing(b, light, [.052,h-.015,0],[-.011,h+.08,0],[-.193,h+.147,0],[-.083,h+.061,0],[-.05,h-.017,0]);
  wing(tail, bright, [0,0,0],[-.125,.101,0],[-.097,0,0],[-.125,-.101,0]);
  return { b, tail };
}

export function ocean(scene, rig, world, updates, droplets) {
  const { jump, turtle: shelf } = channels(world);
  let swimmer;
  if (jump) {
    swimmer = dolphin(rig, jump, updates);
    spray(scene, jump, updates, droplets());
  }
  if (shelf) turtle(rig, shelf, updates);
  return swimmer;
}
