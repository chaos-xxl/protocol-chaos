import { joint } from './miniatures.js';
import { foot, onBridge, onTrack } from './footpaths.js';

// 穿不同颜色衣服的过路人，只是景物，不代表用户或事情里的某个人。
function person({ root, oval }, updates, move, run, index, shirt, hat, skin) {
  const doll = joint(root), hips = joint(doll), chest = joint(hips), head = joint(chest, .016, .622);
  const hair = 0x462c29, shorts = 0x254455, cream = 0xfff1cf;
  oval(hips, shorts, 0, 0, 0, .13, .12, .157);
  oval(chest, shirt, 0, .242, 0, .157, .30, .207);
  oval(chest, cream, 0, .28, 0, .161, .058, .212);
  oval(chest, skin, .01, .48, 0, .082, .156, .085);
  oval(head, skin, .028, 0, 0, .194, .195, .195);
  oval(head, hair, -.062, .048, 0, .185, .213, .205);
  oval(head, hat, 0, .145, 0, .225, .153, .223);
  oval(head, hat, .178, .113, 0, run ? .153 : .184, .024, .16, -.08);
  if (run && index === 1) oval(head, hair, -.231, .033, 0, .107, .108, .108);
  if (!run) {
    oval(head, hat, -.024, .1, 0, .294, .037, .293);
    oval(chest, 0x28675e, -.156, .295, 0, .118, .218, .154);
    oval(chest, 0x74af95, -.244, .271, 0, .055, .102, .113);
  }
  const arms = [], legs = [], calves = [], shoes = [];
  for (const s of [-1, 1]) {
    oval(head, hair, .202, -.003, s * .083, .025, .032, .021);
    const arm = joint(chest, 0, .381, s * .193), fore = joint(arm, 0, -.215);
    arms.push(arm);
    oval(arm, shirt, 0, -.081, 0, .077, .142, .072);
    oval(arm, skin, 0, -.181, 0, .055, .088, .053);
    fore.rotation.z = run ? 1.33 : .27;
    oval(fore, skin, 0, -.103, 0, .053, .15, .052);
    oval(fore, skin, 0, -.232, 0, .062, .073, .058);
    const thigh = joint(hips, 0, 0, s * .081), shin = joint(thigh, 0, -.32), shoe = joint(shin, 0, -.32);
    legs.push(thigh); calves.push(shin); shoes.push(shoe);
    oval(thigh, run ? skin : shorts, 0, -.216, 0, .074, .157, .064);
    oval(thigh, shorts, 0, -.087, 0, .104, .165, .088);
    oval(shin, run ? skin : shorts, 0, -.128, 0, .061, .183, .056);
    oval(shin, run ? cream : shorts, 0, -.24, 0, .063, .098, .057);
    oval(shoe, run ? hat : 0x844131, .045, -.006, 0, .134, .062, .071);
    oval(shoe, cream, .05, -.043, 0, .129, .027, .07);
  }
  const p = {}, leg = {};
  updates.push((t, dt, fade = 1) => {
    move(t, p, index);
    const phase = p.step * 2 * Math.PI;
    const bob = run ? .62 - .047 * Math.cos(phase * 2) : .66 + .019 * Math.cos(phase * 2);
    const hip = .69 + (bob - .69) * p.pace;
    doll.position.set(p.x, p.y, p.z);
    doll.rotation.y = p.yaw;
    doll.scale.setScalar(fade);
    hips.position.y = hip;
    chest.rotation.set(.031 * Math.sin(phase) * p.pace, .13 * Math.cos(phase) * p.pace, run ? -.185 : -.064 * p.pace);
    head.rotation.set(0, p.look * .61 - chest.rotation.y * .6, -.186 * Math.abs(p.look) - chest.rotation.z * .65);
    for (let j = 0; j < 2; j++) {
      foot(p, run, j, hip, leg);
      legs[j].rotation.z = leg.thigh;
      calves[j].rotation.z = leg.shin;
      shoes[j].rotation.z = leg.shoe;
      arms[j].rotation.z = leg.arm - (run ? .39 : .1);
    }
  });
}

export function people(rig, a, updates, lite) {
  if (a.kind === 'walk') {
    person(rig, updates, onBridge(a), false, 0, 0xea5934, 0xffc447, 0xe99c69);
  } else {
    const move = onTrack(a);
    person(rig, updates, move, true, 0, 0xffad21, 0xfff7dc, 0x965138);
    person(rig, updates, move, true, 1, 0x108481, 0xf54728, 0xf4b280);
    if (!lite) person(rig, updates, move, true, 2, 0xfff1cf, 0x347ac7, 0xc17950);
  }
}
