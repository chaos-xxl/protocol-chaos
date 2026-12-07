// 虚构的人用的地标：上海东方明珠（照 ITEMS.md 写，只用积木）。
// 认它靠三样：三条斜腿撑成的 A 字底座、上下两颗粉色大球（下面的大）、顶上一颗小球和一根天线针。
export const meta = { name: 'oriental_pearl_tower', footprint: [3.4, 2.6], height: 5.0 };

const LEGS = [15, 135, 255];   // 两条斜腿朝镜头左右张开，一条藏在后面
const rad = (a) => (a * Math.PI) / 180;

export default function build(b) {
  // 塔脚下一圈小圆台，斜腿的脚各踩一块石墩（腿落在外面的地面上，才衬得出来）
  b.object(() => {
    b.cyl(0, 0, 0, 0.62, 0.12, 'stp_steps', { sides: 12 });
    for (const a of LEGS) b.cyl(1.08 * Math.cos(rad(a)), 1.08 * Math.sin(rad(a)), 0, 0.2, 0.08, 'stp_steps', { sides: 8 });
  });
  // 三条斜腿和三根直柱
  b.object(() => {
    for (const a of LEGS) b.at(0, 0, 0, { rot: a }, () => b.extrude([[0.95, 0.08], [1.2, 0.08], [0.3, 1.02], [0.14, 1.02]], 'y', -0.09, 0.09, 'metal_light'));
    for (const a of LEGS) b.cyl(0.12 * Math.cos(rad(a)), 0.12 * Math.sin(rad(a)), 0.12, 0.075, 3.2, 'metal_light', { sides: 8 });
  });
  // 下面的大球
  b.object(() => b.sphere(0, 0, 1.32, 0.56, 'flower_pink', { segs: 16, rings: 10 }));
  // 两颗大球之间串着的小球，比柱子粗一圈
  b.object(() => { for (const z of [1.98, 2.27, 2.56]) b.sphere(0, 0, z, 0.18, 'flower_pink', { segs: 10, rings: 6 }); });
  // 上面的大球，腰上一圈观光层的玻璃
  b.object(() => {
    b.sphere(0, 0, 3.25, 0.46, 'flower_pink', { segs: 16, rings: 10 });
    b.cyl(0, 0, 3.18, 0.475, 0.13, 'glass', { sides: 16 });
  });
  // 往上一节柱子、太空舱小球、天线针
  b.object(() => {
    b.cyl(0, 0, 3.6, 0.1, 0.55, 'metal_light', { sides: 8 });
    b.sphere(0, 0, 4.22, 0.16, 'flower_pink', { segs: 10, rings: 6 });
    b.cyl(0, 0, 4.36, 0.07, 0.25, 'metal_light', { sides: 6 });
    b.cyl(0, 0, 4.6, 0.045, 0.4, 'metal_light', { r2: 0.015, sides: 6 });
  });
}
