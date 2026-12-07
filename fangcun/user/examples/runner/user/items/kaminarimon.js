// 虚构的人用的地标：东京浅草的雷门（照 ITEMS.md 写，只用积木）。
// 认它靠三样：正中一间垂下来的大红灯笼、两边封起来的红色次间（风神、雷神的龛）、上面一顶压得很低的深灰歇山顶。
// 歇山顶的拼法：一个四坡攒尖垫底（四面坡），上面压一道和它前后坡同坡度的两坡顶，两坡顶的山墙只在上半截露出来。
export const meta = { name: 'kaminarimon', footprint: [3.4, 2.6], height: 4.0 };

export default function build(b) {
  // 台基
  b.box(-1.65, -0.85, 0, 1.65, 0.85, 0.14, 'stp_steps');
  b.box(-0.95, -1.15, 0, 0.95, -0.85, 0.07, 'stp_steps');

  // 柱子：前后两排，每排四根；正中一间最宽，灯笼整只露出来
  const top = 2.1;
  const xs = [-1.56, -0.86, 0.86, 1.56];
  for (const y of [-0.62, 0.62]) for (const x of xs) b.cyl(x, y, 0.14, 0.12, top - 0.14, 'column_red', { sides: 8 });

  // 两边的次间：风神、雷神的龛，看过去是深色的；外侧封红墙
  for (const s of [-1, 1]) {
    b.box(s * 0.92, -0.5, 0.14, s * 1.5, 0.5, top, 'black');
    b.box(s * 0.92, -0.6, 0.14, s * 1.5, -0.5, 0.4, 'column_red');                     // 龛前的矮栏
    b.box(s * 0.92, -0.6, 1.92, s * 1.5, -0.5, top, 'column_red');                     // 龛上的横枋
  }
  // 正中一间的后半截上部是暗的（门洞里的影子），衬出灯笼；下半截通着
  b.box(-0.86, 0.52, 1.0, 0.86, 0.6, top, 'black');
  b.box(1.54, -0.6, 0.14, 1.62, 0.6, top, 'column_red');                                // 右侧的山墙面

  // 梁：一道大额枋，上面一圈深色的斗拱带
  b.box(-1.62, -0.7, top, 1.62, 0.7, top + 0.18, 'column_red');
  b.box(-1.66, -0.76, top + 0.18, 1.66, 0.76, top + 0.4, 'wood_dark');

  // 歇山顶：出檐很深，压得低
  const z = top + 0.4, x0 = -1.7, x1 = 1.7, y0 = -1.28, y1 = 1.28, rise = 1.3;
  b.pyramid(x0, y0, x1, y1, z, rise, 'roof_grey');
  b.extrude([[y0, z], [y1, z], [0, z + rise]], 'x', -1.0, 1.0, 'roof_grey', { cap: 'column_red' });
  b.box(-1.04, -0.07, z + rise - 0.06, 1.04, 0.07, z + rise + 0.12, 'black');          // 屋脊
  b.box(x0, y0, z - 0.1, x1, y0 + 0.08, z, 'black');                                  // 檐口
  b.box(x1 - 0.08, y0, z - 0.1, x1, y1, z, 'black');

  // 大灯笼：红的灯身，上下两圈粗黑箍，挂在正中一间，几乎塞满门洞
  const ly = -0.12;
  b.cyl(0, ly, 0.55, 0.45, 0.17, 'black', { sides: 16 });
  b.cyl(0, ly, 0.72, 0.44, 0.22, 'flower_red', { r2: 0.56, sides: 16 });
  b.cyl(0, ly, 0.94, 0.56, 0.7, 'flower_red', { sides: 16 });
  b.cyl(0, ly, 1.64, 0.56, 0.22, 'flower_red', { r2: 0.44, sides: 16 });
  b.cyl(0, ly, 1.86, 0.45, 0.17, 'black', { sides: 16 });
  b.box(-0.05, ly - 0.05, 2.03, 0.05, ly + 0.05, top, 'black');                       // 吊钩
}
