// 虚构的人用的地标：西湖边夕照山上的雷峰塔（照 ITEMS.md 写，只用积木）。她的跑团每周六在塔下集合环湖。
// 认它靠三样：八角五层、一层一道深色的出檐，越往上越收；底下一座白石栏杆的大台基；塔顶一根金色的塔刹。
// 八角用 b.cyl 的 sides: 8, start: 22.5，八个面正对着 x、y 和四个斜向，门洞开在朝镜头的面上。
export const meta = { name: 'leifeng_pagoda', footprint: [3.4, 2.6], height: 4.9 };

const OCT = { sides: 8, start: 22.5 };
const AP = Math.cos(Math.PI / 8);   // 八角的边心距 / 外接圆半径

export default function build(b) {
  // 台基：两级，上面一级是白石的平台
  b.cyl(0, 0, 0, 1.38, 0.18, 'stp_steps', OCT);
  b.cyl(0, 0, 0.18, 1.22, 0.18, 'stp_col', OCT);

  // 五层塔身，每层一道出檐
  const tiers = [
    { r: 0.8, h: 0.6, eave: 1.06, rise: 0.2 },
    { r: 0.73, h: 0.5, eave: 0.98, rise: 0.18 },
    { r: 0.67, h: 0.46, eave: 0.9, rise: 0.16 },
    { r: 0.61, h: 0.42, eave: 0.83, rise: 0.15 },
    { r: 0.55, h: 0.38, eave: 0.78, rise: 0.42 },
  ];
  let z = 0.36;
  tiers.forEach((t, i) => {
    b.cyl(0, 0, z, t.r, t.h, 'column_red', OCT);
    // 门洞：朝前（-y）、朝右（+x）两个面
    const a = t.r * AP, w = t.r * 0.42, dz = t.h * 0.14;
    b.box(-w / 2, -a - 0.02, z + dz, w / 2, -a + 0.04, z + t.h - dz * 1.6, 'black');
    b.box(a - 0.04, -w / 2, z + dz, a + 0.02, w / 2, z + t.h - dz * 1.6, 'black');
    z += t.h;
    const top = i === tiers.length - 1;
    const next = top ? 0 : tiers[i + 1].r - 0.04;
    b.cyl(0, 0, z, t.eave, 0.08, 'gold', OCT);                                        // 檐口一圈金色的斗拱
    b.cyl(0, 0, z + 0.08, t.eave, t.rise, 'roof_grey', { ...OCT, r2: next });          // 檐面
    z += 0.08 + t.rise;
  });

  // 塔刹：金色的宝珠、相轮和顶珠
  b.sphere(0, 0, z + 0.06, 0.1, 'gold', { segs: 8, rings: 5 });
  b.cyl(0, 0, z, 0.05, 0.52, 'gold', { sides: 6 });
  for (const k of [0.18, 0.29, 0.4]) b.cyl(0, 0, z + k, 0.13 - k * 0.12, 0.06, 'gold', { sides: 8 });
  b.sphere(0, 0, z + 0.55, 0.07, 'gold', { segs: 8, rings: 5 });
}
