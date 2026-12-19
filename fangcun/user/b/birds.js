import { joint } from './miniatures.js';
import { branch } from './touch.js';
import { flight, skyline } from './flight.js';

export function flock(rig, a, world, updates, lite) {
  const { root, body, wing, oval } = rig;
  const sea = world.actors.some(actor => actor.kind === 'fish');
  const ground = skyline(world.pos), birds = [];
  const n = lite ? 5 : Math.min(7, (a.count || 3) + 4);
  // 林间惊起的小鸟沿用同一套骨骼和合批，海边不多算这一群。
  const startled = sea ? 0 : lite ? 3 : 5;
  for (let i = 0; i < n + startled; i++) {
    const swift = i >= 3, kite = !sea && i === 2, tern = sea && i === 2;
    const back = swift ? 0x263b55 : kite ? 0x855034 : 0xa9b9c0;
    const belly = swift ? 0xf6cfa6 : kite ? 0xdb9149 : 0xfff5da;
    const tip = kite ? 0x463635 : 0x2d3b4d, head = swift ? 0x26344d : kite ? 0x784029 : 0xfff7dd;
    const b = joint(root), arms = [], wrists = [];
    body(b, [[-.188,.016,.004,.005],[-.05,0,.052,.045],[.072,.004,.057,.05],
      [.134,.031,.038,.036],[.172,.03,.023,.022],[.19,.03,.003,.002]], back, belly, head, 6);
    body(b, [[.157,.027,.018,.019],[tern ? .267 : .239,.019,.002,.001]], swift ? tip : tern ? 0xe5421d : 0xe78f2c, undefined, undefined, 4);
    if (tern) oval(b, tip, .133,.056,0,.05,.019,.034);
    for (const s of [-1, 1]) {
      oval(b, 0x17252b, .136,.039,.034*s,.009,.009,.005);
      // 燕鸥黑顶红嘴、长尾开叉，鸢展开指状飞羽，海鸥有一道灰白的后缘和墨色的翼尖。
      wing(b, tern ? belly : back, [-.1,.012,0], [-.14,.012,.025*s], [swift || tern ? -.345 : -.24,.04,.092*s], [-.21,.03,0]);
      const arm = joint(b, .022, .018, .026 * s), wrist = joint(arm, .024, .037, .208 * s);
      arms.push(arm); wrists.push(wrist);
      wing(arm, back, [.069,0,0], [.064,.037,.208*s], [-.061,.037,.208*s], [-.108,0,0]);
      wing(arm, swift ? back : belly, [-.11,.002,0], [-.061,.037,.208*s], [-.088,.033,.208*s], [-.14,0,0]);
      const end = (swift ? .33 : .27) * s;
      if (kite) {
        wing(wrist, back, [.04,0,0],[.018,.005,.17*s],[-.125,0,.185*s],[-.124,0,0]);
        for (let k = 0; k < 4; k++) {
          const x = .026 - k * .04;
          wing(wrist, tip, [x,0,.13*s], [x-.033,.018,end], [x-.078,.016,end*.91], [x-.054,0,.13*s]);
        }
      } else {
        wing(wrist, back, [.04,0,0], [-.023,0,.163*s], [-.12,0,.173*s], [-.112,0,0]);
        wing(wrist, tip, [-.023,0,.163*s], [swift ? -.235 : -.127,.016,end],
          [-.15,.01,end*.85], [-.12,0,.173*s]);
      }
    }
    birds.push({ b, arms, wrists, fly: i < n ? flight(a, i, sea, ground) : null });
  }
  const p = {};
  updates.push((t, dt, fade = 1) => {
    for (let i = 0; i < birds.length; i++) {
      const { b, arms, wrists, fly } = birds[i];
      if (!fly) {
        const q = branch.value, j = i - n, u = q.z - .065 * j - .035 * Math.sin(2 * j);
        if (u <= 0 || u >= 3.01) { b.scale.setScalar(0); continue; }
        const a = (j % 2 === 0 ? 1 : -1), w = 5.56 + j * .49;
        const dx = a * u * w, dz = u * (j === 1 ? 4.3 : j === 2 ? -4.1 : 1.6 * j - 2.05);
        const height = 1.06 + (.39 + .07 * j) * u + 4.25 * (1 - Math.exp(-1.45 * u)) + .31 * Math.sin(u * 3 + j * 2);
        const arc = Math.min(u * 3, 1);
        b.position.set(q.x + dx + .75 * Math.sin(u * 2.9 + j), q.w + height - .94 * (1 - arc), q.y + dz + .58 * Math.sin(u * 2.4 + j * 3));
        b.scale.setScalar((1.14 + j * .085) * Math.min(1, 10 * u, 1.36 * (3.01 - u)) * fade);
        b.rotation.set(.23 * Math.sin(j + u * 2), Math.atan2(-dz, dx), .89 * Math.exp(-2.3 * u) + .11 * Math.cos(j + u * 3));
        const beat = 1.04 * Math.sin(31 * u + 2 * j) * (.31 + .69 * Math.max(0, 1 - u * .52));
        arms[0].rotation.x = beat; arms[1].rotation.x = -beat;
        wrists[0].rotation.x = .26 + .39 * Math.sin(31 * u + j * 2 - .48);
        wrists[1].rotation.x = -wrists[0].rotation.x;
        continue;
      }
      fly(t, p);
      b.position.set(p.x, p.y, p.z);
      b.scale.setScalar(p.span * fade);
      b.rotation.set(p.bank, p.yaw, p.pitch);
      arms[0].rotation.x = p.shoulder; arms[1].rotation.x = -p.shoulder;
      wrists[0].rotation.x = p.wrist; wrists[1].rotation.x = -p.wrist;
    }
  });
}
