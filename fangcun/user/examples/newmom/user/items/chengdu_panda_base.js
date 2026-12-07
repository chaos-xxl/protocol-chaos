// 虚构的人用的地标：成都大熊猫繁育研究基地（照 ITEMS.md 写，只用积木）。她打算在女儿一岁那周带一家人去。
// 认它靠三样：一只黑白分明、坐着抱竹子的大熊猫（黑耳朵、黑眼圈、黑四肢、肩上一圈黑）；
// 它坐的原木平台和左边一座原木栖架；后面一丛丛高竹子。熊猫放大一点、转 45° 朝着镜头，脸露在画面正中。
export const meta = { name: 'chengdu_panda_base', footprint: [3.4, 2.6], height: 3.8 };

const W = 'white', K = 'black';

// 一只坐着的熊猫。局部坐标：面朝 -y，x 是它的左右，原点在屁股底下
function panda(b) {
  b.object(() => {
    for (const s of [-1, 1]) b.sphere(s * 0.36, -0.3, 0.22, 0.26, K, { sx: 0.95, sy: 1.35, sz: 0.85, segs: 10, rings: 6 });  // 往前伸的后腿
    b.sphere(0, 0.05, 0.55, 0.55, W, { sy: 0.9 });                                                                        // 肚子和屁股
    b.sphere(0, 0.06, 1.1, 0.45, W, { sy: 0.9, sz: 0.95 });                                                               // 胸口
    b.sphere(0, 0.12, 1.22, 0.5, K, { sx: 1.12, sy: 0.85, sz: 0.42 });                                                    // 肩上一圈黑，两边露出黑肩膀
    for (const s of [-1, 1]) b.sphere(s * 0.3, -0.25, 1.0, 0.2, K, { sx: 0.85, sy: 0.9, sz: 1.5, segs: 10, rings: 6 });  // 垂在胸前的前腿
    b.sphere(0, -0.05, 1.7, 0.42, W, { sx: 1.08, sy: 0.95, sz: 0.9 });                                                    // 头
    b.sphere(0, -0.38, 1.57, 0.15, W, { sx: 1.2, sy: 0.85, sz: 0.8, segs: 10, rings: 6 });                               // 嘴
    b.sphere(0, -0.5, 1.62, 0.055, K, { segs: 8, rings: 5 });                                                             // 鼻头
    for (const s of [-1, 1]) {
      b.sphere(s * 0.31, 0, 2.02, 0.14, K, { sy: 0.7, segs: 8, rings: 5 });                                              // 耳朵
      b.sphere(s * 0.16, -0.4, 1.73, 0.11, K, { sx: 0.85, sy: 0.55, sz: 1.25, segs: 8, rings: 5 });                      // 眼圈
    }
  });
  // 左手抱着的一根竹子，顶上一簇叶子
  b.object(() => {
    b.cyl(0.36, -0.46, 0.7, 0.045, 1.5, 'seaweed', { sides: 6 });
    b.sphere(0.4, -0.46, 2.22, 0.18, 'leaf_light', { sz: 0.55, segs: 8, rings: 5 });
    b.sphere(0.26, -0.5, 2.08, 0.12, 'leaf', { sz: 0.55, segs: 8, rings: 5 });
  });
}

// 一丛竹子：几根笔直的竿，叶子密密地长在上面四成，一片片朝外斜伸
function bamboo(b, rand, stalks) {
  b.object(() => {
    for (const [x, y, h] of stalks) {
      b.cyl(x, y, 0, 0.055, h, 'seaweed', { sides: 6 });
      for (let k = 0; k < 9; k++) {
        const z = h * (0.6 + 0.045 * k), a = rand() * 360;
        b.at(x, y, z, { rot: a }, () => b.sphere(0.14, 0, 0, 0.12, k % 2 ? 'leaf' : 'leaf_light', { sx: 1.6, sy: 0.65, sz: 0.42, segs: 8, rings: 5 }));
      }
      b.sphere(x, y, h + 0.04, 0.1, 'leaf_light', { sz: 1.4, segs: 8, rings: 5 });
    }
  });
}

export default function build(b, { rand }) {
  // 熊猫坐的矮原木平台：一排沿 x 的原木，圆头朝画面右前
  const D = { x0: -0.45, x1: 1.15, y0: -0.85, y1: 0.4, z: 0.45 };
  b.object(() => {
    for (const [x, y] of [[D.x0 + 0.12, D.y0 + 0.1], [D.x1 - 0.12, D.y0 + 0.1], [D.x0 + 0.12, D.y1 - 0.1], [D.x1 - 0.12, D.y1 - 0.1]]) b.cyl(x, y, 0, 0.07, 0.3, 'trunk', { sides: 6 });
    for (const x of [D.x0 + 0.12, D.x1 - 0.12]) b.cylY(D.y0, D.y1, x, 0.26, 0.07, 'trunk', { sides: 8 });
    for (let y = D.y0 + 0.08; y < D.y1; y += 0.175) b.cylX(D.x0, D.x1, y, D.z - 0.08, 0.08, 'wood', { sides: 10 });
  });
  b.at(0.36, -0.22, D.z, { rot: 45, scale: 1.2 }, () => panda(b));

  // 左边一座高原木栖架：四根柱子，顶上一排沿 y 的原木，正面一道斜撑，一根原木斜搭到地上
  const F = { x0: -1.62, x1: -0.98, y0: -0.2, y1: 0.6, z: 1.7 };
  b.object(() => {
    for (const [x, y] of [[F.x0 + 0.08, F.y0 + 0.08], [F.x1 - 0.08, F.y0 + 0.08], [F.x0 + 0.08, F.y1 - 0.08], [F.x1 - 0.08, F.y1 - 0.08]]) b.cyl(x, y, 0, 0.08, F.z - 0.1, 'trunk', { sides: 6 });
    for (const y of [F.y0 + 0.08, F.y1 - 0.08]) b.cylX(F.x0, F.x1, y, F.z - 0.14, 0.06, 'trunk', { sides: 8 });
    for (let x = F.x0 + 0.06; x < F.x1; x += 0.13) b.cylY(F.y0 - 0.05, F.y1 + 0.03, x, F.z - 0.02, 0.065, 'wood', { sides: 8 });
    b.extrude([[F.x0 + 0.1, 0.15], [F.x0 + 0.24, 0.15], [F.x1 - 0.1, F.z - 0.25], [F.x1 - 0.24, F.z - 0.25]], 'y', F.y0 + 0.04, F.y0 + 0.12, 'trunk');
    b.extrude([[-1.2, 0], [-1.04, 0], [F.y0 + 0.1, F.z - 0.05], [F.y0 - 0.06, F.z - 0.05]], 'x', -1.38, -1.24, 'wood_dark');
  });

  // 竹子：右后一大丛、左后一丛、左前两根，都不挡熊猫的脸
  bamboo(b, rand, [[1.02, 0.6, 3.1], [1.24, 0.84, 3.5], [1.34, 0.5, 2.9], [0.98, 0.92, 3.3], [1.34, 0.96, 3.0]]);
  bamboo(b, rand, [[-1.32, 0.88, 3.2], [-1.02, 0.95, 3.5], [-0.72, 0.9, 2.9]]);
  bamboo(b, rand, [[-1.32, -0.78, 2.4], [-1.1, -0.96, 2.1]]);
  // 平台脚下两块石头
  b.object(() => {
    for (const [x, y, r] of [[-0.7, -1.0, 0.2], [1.36, -0.55, 0.18]]) b.sphere(x, y, r * 0.6, r, 'rock', { sz: 0.6, segs: 8, rings: 5 });
  });
}
