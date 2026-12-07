// 虚构的人用的地标：成都望江楼公园里的崇丽阁（望江楼，照 ITEMS.md 写，只用积木）。她家的新房在公园对面。
// 认它靠三样：四层楼阁，下两层四方、上两层八角，一层比一层收；每层一道绿琉璃瓦的出檐，檐角金色起翘；
// 顶上一个金色的葫芦宝顶。楼身是红的，比塔高挑：出檐压得窄，红墙和深色门洞露得多。
// 公园以竹子出名，阁的左前、右后各一丛竹子，不挡正面。
export const meta = { name: 'wangjiang_tower', footprint: [3.4, 2.6], height: 5.0 };

const SQ = { sides: 4, start: 45 };      // r 是外接圆半径，方截面半边长 = r / √2
const OCT = { sides: 8, start: 22.5 };   // 八个面正对 x、y 和四个斜向
const R2 = Math.SQRT2;
const AP = Math.cos(Math.PI / 8);        // 八角的边心距 / 外接圆半径

// 檐角起翘：一片金色的小三角，沿着角的方向往外、往上挑
function tip(b, x, y, z, deg, len = 0.22, rise = 0.17) {
  b.at(x, y, z, { rot: deg }, () => b.extrude([[-0.05, 0], [len * 0.55, 0.02], [len, rise], [len * 0.3, 0.09]], 'y', -0.035, 0.035, 'gold'));
}

// 一道出檐：下面一圈金色斗拱带，上面一圈绿瓦坡面，角上起翘。rBand、rOut、rIn 都是外接圆半径
function eave(b, cx, cy, z, shape, rBand, rOut, rIn, h) {
  const opt = shape === 'sq' ? SQ : OCT;
  b.cyl(cx, cy, z, rBand, 0.1, 'gold', opt);
  b.cyl(cx, cy, z + 0.1, rOut, h, 'teal', { ...opt, r2: rIn });
  const n = shape === 'sq' ? 4 : 8, a0 = shape === 'sq' ? 45 : 22.5;
  for (let i = 0; i < n; i++) {
    const a = a0 + (360 / n) * i, t = (a * Math.PI) / 180;
    tip(b, cx + Math.cos(t) * rOut * 0.97, cy + Math.sin(t) * rOut * 0.97, z + 0.08, a);
  }
  return z + 0.1 + h;
}

// 一层方的楼身：红墙，朝 -y、+x 两面各一道深色门洞
function squareStory(b, cx, cy, z, half, h) {
  b.box(cx - half, cy - half, z, cx + half, cy + half, z + h, 'column_red');
  const w = half * 0.6, z0 = z + h * 0.1, z1 = z + h * 0.8;
  b.box(cx - w / 2, cy - half - 0.03, z0, cx + w / 2, cy - half + 0.02, z1, 'black');
  b.box(cx + half - 0.02, cy - w / 2, z0, cx + half + 0.03, cy + w / 2, z1, 'black');
  return z + h;
}

// 一层八角的楼身：朝 -y、+x 和朝镜头的斜面各一道门洞
function octStory(b, cx, cy, z, r, h) {
  b.cyl(cx, cy, z, r, h, 'column_red', OCT);
  const a = r * AP, w = r * 0.52, z0 = z + h * 0.12, z1 = z + h * 0.8;
  for (const rot of [90, 45, 0]) {   // 把画在 -y 面上的门洞转到 +x、斜前、-y 三个面
    b.at(cx, cy, 0, { rot }, () => b.box(-w / 2, -a - 0.03, z0, w / 2, -a + 0.02, z1, 'black'));
  }
  return z + h;
}

// 一丛竹子
function bamboo(b, rand, stalks) {
  b.object(() => {
    for (const [x, y, h] of stalks) {
      b.cyl(x, y, 0, 0.05, h, 'seaweed', { sides: 6 });
      for (let k = 0; k < 9; k++) {
        const z = h * (0.58 + 0.047 * k), a = rand() * 360;
        b.at(x, y, z, { rot: a }, () => b.sphere(0.13, 0, 0, 0.11, k % 2 ? 'leaf' : 'leaf_light', { sx: 1.6, sy: 0.65, sz: 0.42, segs: 8, rings: 5 }));
      }
      b.sphere(x, y, h + 0.04, 0.09, 'leaf_light', { sz: 1.4, segs: 8, rings: 5 });
    }
  });
}

export default function build(b, { rand }) {
  const cx = 0.05, cy = 0.1;
  // 台基：两级石台，正面一道台阶
  b.object(() => {
    b.box(cx - 0.95, cy - 0.95, 0, cx + 0.95, cy + 0.95, 0.14, 'stp_steps');
    b.box(cx - 0.84, cy - 0.84, 0.14, cx + 0.84, cy + 0.84, 0.28, 'stp_col');
    b.box(cx - 0.32, cy - 1.13, 0, cx + 0.32, cy - 0.95, 0.07, 'stp_steps');
    b.box(cx - 0.32, cy - 0.95, 0.14, cx + 0.32, cy - 0.84, 0.21, 'stp_steps');
  });
  // 四层楼身和出檐：下两层方，上两层八角，出檐窄、楼身高
  b.object(() => {
    let z = 0.28;
    z = squareStory(b, cx, cy, z, 0.62, 0.86);
    z = eave(b, cx, cy, z, 'sq', 0.68 * R2, 0.9 * R2, 0.52 * R2, 0.22);
    z = squareStory(b, cx, cy, z, 0.5, 0.7);
    z = eave(b, cx, cy, z, 'sq', 0.56 * R2, 0.76 * R2, 0.42 * R2, 0.2);
    z = octStory(b, cx, cy, z, 0.5, 0.6);
    z = eave(b, cx, cy, z, 'oct', 0.56, 0.8, 0.4, 0.2);
    z = octStory(b, cx, cy, z, 0.4, 0.48);
    // 顶层：八角攒尖，绿瓦，角上起翘
    b.cyl(cx, cy, z, 0.46, 0.1, 'gold', OCT);
    b.cyl(cx, cy, z + 0.1, 0.7, 0.55, 'teal', { ...OCT, r2: 0 });
    for (let i = 0; i < 8; i++) {
      const a = 22.5 + 45 * i, t = (a * Math.PI) / 180;
      tip(b, cx + Math.cos(t) * 0.68, cy + Math.sin(t) * 0.68, z + 0.08, a);
    }
    z += 0.65;
    // 宝顶：金色的座、上下两颗珠子叠成葫芦、一根尖
    b.cyl(cx, cy, z - 0.1, 0.09, 0.16, 'gold', { sides: 8 });
    b.sphere(cx, cy, z + 0.14, 0.14, 'gold', { segs: 10, rings: 6 });
    b.sphere(cx, cy, z + 0.33, 0.09, 'gold', { segs: 10, rings: 6 });
    b.cyl(cx, cy, z + 0.4, 0.04, 0.12, 'gold', { sides: 6, r2: 0.01 });
  });
  // 竹子：左前一丛、右后一丛，站在台基外面
  bamboo(b, rand, [[-1.36, -0.5, 2.6], [-1.22, -0.92, 2.2], [-1.38, -0.05, 3.0]]);
  bamboo(b, rand, [[1.36, 0.55, 3.2], [1.25, 0.92, 3.6], [1.38, 0.15, 2.7]]);
}
