// 虚构的人用的地标：广州塔（海珠区江边的「小蛮腰」）。她想搬去的那套房子，阳台正对着它。照 ITEMS.md 写，只用积木。
// 认它靠三样：细高的沙漏剪影，腰在三分之二高处收得很细、往上又慢慢放开（顶比底窄）；白色斜柱绕着塔身拧上去，和一道道横环织成网；顶上一根细长的天线针。
// 真塔高是底宽的六倍多，格子只有 5 米高，压不下，就把塔画细、腰收得比真的还紧，顶上放得比真的还开。
// 塔身是一层深色的玻璃皮（一节节圆台按轮廓叠起来），斜柱贴着皮拧上去：每根拆成几段直的，每段在一个竖直的平面里，用 b.at 转过去再拉伸一个细长的平行四边形。
export const meta = { name: 'canton_tower', footprint: [3.4, 2.6], height: 5.0 };

const Z0 = 0.2, ZW = 2.55, Z1 = 3.8;    // 塔身底、腰、顶
const RB = 0.6, RW = 0.16, RT = 0.39;   // 底、腰、顶的半径
const rad = (a) => (a * Math.PI) / 180;
// 塔身轮廓：腰附近平缓，越往底、往顶放得越开
const radiusAt = (z) => (z < ZW ? RW + (RB - RW) * Math.pow((ZW - z) / (ZW - Z0), 1.6) : RW + (RT - RW) * Math.pow((z - ZW) / (Z1 - ZW), 1.15));

export default function build(b) {
  // 台基：两级圆台
  b.object(() => {
    b.cyl(0, 0, 0, 0.86, 0.1, 'stp_steps', { sides: 16 });
    b.cyl(0, 0, 0.1, 0.72, 0.1, 'stone_trim', { sides: 16 });
  });
  // 玻璃皮：一节节圆台，顶上往下第三节是亮灯的旋转餐厅；最上一节的顶面就是塔顶，不另加顶板（加了像一只碟子）
  const K = 16, zs = Array.from({ length: K + 1 }, (_, k) => Z0 + ((Z1 - Z0) * k) / K);
  b.object(() => {
    for (let k = 0; k < K; k++) {
      const za = zs[k], zb = zs[k + 1];
      b.cyl(0, 0, za, radiusAt(za) - 0.03, zb - za, k === K - 3 ? 'glass_warm' : 'glass', { r2: radiusAt(zb) - 0.03, sides: 14 });
    }
  });
  // 斜柱：10 根，从底到顶绕过 150 度，每根拆成 16 段直的
  b.object(() => {
    const N = 10, TW = 150, w = 0.07;
    for (let i = 0; i < N; i++) {
      for (let k = 0; k < K; k++) {
        const za = zs[k], zb = zs[k + 1];
        const aa = rad((i * 360) / N + (TW * k) / K), ab = rad((i * 360) / N + (TW * (k + 1)) / K);
        const ra = radiusAt(za), rb = radiusAt(zb);
        const xa = ra * Math.cos(aa), ya = ra * Math.sin(aa), xb = rb * Math.cos(ab), yb = rb * Math.sin(ab);
        const L = Math.hypot(xb - xa, yb - ya), az = (Math.atan2(yb - ya, xb - xa) * 180) / Math.PI;
        b.at(xa, ya, 0, { rot: az }, () => b.extrude([[-w / 2, za], [w / 2, za], [L + w / 2, zb], [L - w / 2, zb]], 'y', -0.025, 0.025, 'white'));
      }
    }
  });
  // 横环：每道是一圈切向的小方条，顶上一道收边
  b.object(() => {
    const ring = (z, r, M, h) => {
      const s = ((2 * Math.PI * r) / M) * 1.12;
      for (let k = 0; k < M; k++) {
        const a = (k * 360) / M;
        b.at(r * Math.cos(rad(a)), r * Math.sin(rad(a)), z, { rot: a + 90 }, () => b.box(-s / 2, -0.025, 0, s / 2, 0.025, h, 'white'));
      }
    };
    for (const z of [0.7, 1.25, 1.8, 2.3, 2.8, 3.25]) ring(z, radiusAt(z) + 0.01, 14, 0.05);
    ring(Z1 - 0.06, RT + 0.01, 14, 0.06);
  });
  // 塔顶：天线的底座，细长的天线针
  b.object(() => {
    b.cyl(0, 0, Z1, 0.12, 0.3, 'metal_light', { r2: 0.065, sides: 8 });
    b.cyl(0, 0, Z1 + 0.3, 0.05, 0.9, 'metal_light', { r2: 0.012, sides: 6 });
  });
  // 两棵木棉，站在画面最左、最右两个角上，不挡塔身：圆圆的树冠，顶上开着几簇红花
  const kapok = (x, y, h) => b.object(() => {
    b.cyl(x, y, 0, 0.06, h, 'trunk', { sides: 6, r2: 0.045 });
    b.sphere(x, y, h + 0.16, 0.3, 'leaf_dark', { segs: 10, rings: 6, sz: 0.8 });
    b.sphere(x - 0.1, y - 0.12, h + 0.3, 0.12, 'flower_red', { segs: 8, rings: 5 });
    b.sphere(x + 0.16, y - 0.1, h + 0.16, 0.11, 'flower_red', { segs: 8, rings: 5 });
    b.sphere(x + 0.02, y + 0.12, h + 0.36, 0.1, 'flower_red', { segs: 8, rings: 5 });
  });
  kapok(-1.32, -0.88, 0.62);
  kapok(1.32, 0.86, 0.7);
}
