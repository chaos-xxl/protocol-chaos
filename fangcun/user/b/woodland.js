import { joint } from './miniatures.js';
import { branch } from './touch.js';

const tau = 2 * Math.PI;
const cycle = t => ((t % 18 + 18) % 18) / 18;
function smooth(u) { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); }

// 鹿的颈和头分别转。低头吃草时吻端贴地，听到动静先竖耳，再抬头。
function deer({ root, body, oval }, updates, a, calf) {
  const animal = joint(root), spine = joint(animal, 0, .88), neck = joint(spine, .34, .023);
  const head = joint(neck, .676, .03), tail = joint(spine, -.576, .127);
  const coat = calf ? 0xd48248 : 0xb76134, back = calf ? 0xcd7538 : 0x994222;
  const white = 0xffe9ba, bark = 0x582f20, ink = 0x301f24, legs = [], ears = [];
  body(spine, [[-.655,.01,.089,.096],[-.555,0,.251,.195],[-.36,0,.303,.244],
    [.1,-.018,.268,.204],[.373,.016,.25,.22],[.517,.086,.162,.151]], back, white, coat);
  body(neck, [[-.109,.022,.217,.211],[.14,.046,.196,.177],[.53,.047,.118,.125],[.704,.033,.12,.128]], coat, white, coat);
  body(head, [[-.157,.042,.092,.102],[-.047,.058,.191,.18],[.116,.028,.17,.157],
    [.299,-.047,.091,.099],[.361,-.051,.062,.074]], coat, white, coat);
  oval(head, ink, .35,-.025,0,.073,.061,.089);
  oval(tail, white, -.104,0,0,.165,.086,.073);
  oval(tail, back, -.111,.046,0,.159,.052,.078);
  for (const s of [-1, 1]) {
    oval(head, ink, .127,.067,s*.149,.039,.056,.029);
    oval(head, white, .145,.089,s*.17,.012,.016,.012);
    const ear = joint(head, -.05,.164,s*.128);
    ears.push(ear);
    oval(ear, coat, -.087,.072,0,.189,.084,.061,-.654);
    oval(ear, 0xffc98b, -.085,.075,s*.035,.136,.056,.037,-.654);
    if (!calf) {
      const horn = joint(head, -.055,.2,s*.068);
      horn.rotation.x = .58 * s;
      oval(horn, bark, -.091,.179,0,.234,.032,.034,-1.08);
      oval(horn, bark, -.136,.394,0,.125,.03,.031,1.16);
      oval(horn, bark, -.018,.178,0,.117,.028,.026,.84);
      oval(horn, bark, -.226,.347,0,.113,.029,.026,-.73);
    }
    for (let j = 0; j < (calf ? 5 : 3); j++) {
      const x = -.487 + (j % 3) * .188 + (j > 2 ? .076 : 0);
      oval(spine, white, x, j > 2 ? .012 : .113 + .029 * (j%2), s*(.194 - (j%3)*.009), .049,.041,.026);
    }
    for (const front of [-1, 1]) {
      const leg = joint(animal, front*.368, .856, s*.135), shin = joint(leg, -.037*front, -.426);
      legs.push({ leg, shin, front });
      oval(leg, coat, -.018*front,-.18,0,front > 0 ? .104 : .139,.302,.098,-.093*front);
      oval(shin, coat, .017*front,-.154,0,.058,.228,.061,.101*front);
      oval(shin, bark, .063*front+.021,-.376,0,.083,.066,.069);
    }
  }
  const [x, y, h] = calf ? a.calf : a.at;
  updates.push((t, dt, fade = 1) => {
    const u = cycle(t), beat = tau * u, sec = (u * 18 + 8) % 9, outward = u * 18 >= 1 && u * 18 < 10;
    // 幼鹿在草地上蹦两步，停一停再掉头。离地后收腿，落下再伸开。
    const hop = calf ? Math.min(sec / 1.25, 1) : 0, arc = hop * 2 % 1;
    const lift = 4 * arc * (1 - arc);
    const walk = outward ? hop : 1 - hop;
    const turn = smooth((sec - 6.63) / 1.25);
    const yaw = calf ? -Math.PI * (outward ? turn : 1 - turn) : .18;
    animal.position.set(x + (calf ? walk * 2.53 : 0), h + .254 * lift, -y);
    animal.scale.setScalar((calf ? .716 : 1) * fade);
    animal.rotation.set(calf ? 0 : a.roll, yaw, calf ? .155 * Math.sin(arc * tau) : a.slope);
    const grazing = calf ? smooth((sec - 2.35) / 1.54) * (1 - smooth((sec - 5.27) / .89))
      : smooth((Math.cos(beat * 2 - 3.87) + .27) * 1.32);
    const look = (1 - grazing) * (.37 * Math.sin(beat * 3 + (calf ? .3 : 2.3)) - .35);
    neck.rotation.set(0, look, .94 - grazing * 1.81 + .043 * Math.sin(beat * 11));
    head.rotation.set(0, look * .36, -1.18 + .89 * grazing + .032 * Math.cos(beat * 15));
    tail.rotation.z = -.16 + .43 * Math.sin(beat * 17) * Math.max(0, Math.cos(beat * 5));
    ears[0].rotation.x = -.66 + .28 * Math.cos(beat * 12);
    ears[1].rotation.x = .66 + .29 * Math.sin(beat * 9);
    const hit = branch.value;
    if (hit.z >= 0) {
      const dx = hit.x - animal.position.x, dz = hit.y - animal.position.z;
      const age = hit.z - .04 * Math.hypot(dx, dz) - (calf ? .11 : 0);
      const q = smooth(age / .17) * (1 - smooth((age - 1.12) / .94));
      ears[0].rotation.x *= 1 - .77 * q; ears[1].rotation.x *= 1 - .77 * q;
      neck.rotation.z += (.98 - neck.rotation.z) * q;
      head.rotation.z += (-.99 - head.rotation.z) * q;
      const lookTo = Math.atan2(-dz, dx) - yaw;
      neck.rotation.y += (Math.max(-.95, Math.min(.95, Math.atan2(Math.sin(lookTo), Math.cos(lookTo)))) - neck.rotation.y) * q;
    }
    for (let k = 0; k < legs.length; k++) {
      const { leg, shin, front } = legs[k];
      leg.rotation.z = (k < 2 ? .048 : -.048) + lift * (.57 * front - .26 * Math.cos(arc * Math.PI));
      shin.rotation.z = -.16 * front - lift * .62 * front;
    }
  });
}

export function glade(rig, a, updates) {
  deer(rig, updates, a, false);
  if (a.calf) deer(rig, updates, a, true);
}

// 两片前翅宽、后翅圆。花丛上方绕回，接近花时停一下再上升。
export function butterflies({ root, wing, oval }, a, updates, lite) {
  const [x, y, z] = a.at;
  const colors = [0xffbc22, 0x47cfe3, 0xffefd2, 0xff7334, 0x4a9dff];
  for (let k = 0; k < a.count; k++) {
    if (lite && k % 2) continue;
    const insect = joint(root), wings = [], brown = 0x4a302e, color = colors[k % 5];
    oval(insect, brown, 0,0,0,.116,.016,.018);
    for (const s of [-1, 1]) {
      const part = joint(insect);
      wings.push(part);
      wing(part, color, [0,0,0],[.062,0,0],[.178,0,s*.173],[.117,0,s*.229],[.035,0,s*.201],[-.025,0,s*.126]);
      wing(part, brown, [.178,0,s*.173],[.192,0,s*.215],[.144,0,s*.255],[.117,0,s*.229]);
      wing(part, color, [0,0,0],[-.031,0,s*.135],[-.076,0,s*.188],[-.16,0,s*.168],[-.176,0,s*.078],[-.079,0,0]);
      wing(part, brown, [-.076,0,s*.188],[-.168,0,s*.19],[-.16,0,s*.168]);
    }
    updates.push((t, dt, fade = 1) => {
      const b = tau * cycle(t), p = 2 * b + 2.399 * k + x, v = p + .71 * Math.sin(p);
      const pulse = .56 + .77 * Math.sin(b * (69 + 5 * k) + k + Math.sin(4 * p));
      const h = -.49 * Math.cos(p) ** 4 + .38 * Math.sin(v * 2) + .12 * Math.sin(11 * b + k);
      insect.position.set(x + a.r * .88 * Math.sin(v), z + h, -y + 1.07 * Math.sin(v * 2 + k) + .16 * Math.sin(7 * b));
      insect.rotation.set(.32 * Math.sin(3 * p), Math.atan2(-2.14 * Math.cos(v * 2 + k), a.r * .88 * Math.cos(v)), .24 * Math.sin(p * 3));
      insect.scale.setScalar(fade * (.95 + .13 * (k%3)));
      const hit = branch.value;
      if (hit.z >= 0) {
        const lag = hit.z - .07 * k - .05 * Math.hypot(hit.x - x, hit.y + y);
        const q = smooth(lag / .57) * (1 - smooth((lag - .76) / 1.45));
        insect.position.y += q * (1.55 + .65 * Math.sin(k));
        insect.position.x += q * 1.52 * Math.cos(2.4 * k);
        insect.position.z += q * 1.6 * Math.sin(2.4 * k);
      }
      wings[0].rotation.x = pulse;
      wings[1].rotation.x = -pulse;
    });
  }
}
