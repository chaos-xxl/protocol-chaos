# 方寸物件规范（第三稿）

一个地标写成一个 JS 文件。第一步是让它缩到世界里也认得出，第二步才是把近看时的结构补齐。优先用下表的组合积木搭主体，特殊的曲线和装饰再用基本形状。A 的像素图和 B 的三维世界共用这份文件。

## 从格子定比例

1. **定外框。** 文件名与 `meta.name` 都用判断文件里的英文蛇形名。把任务给的格子写成 `footprint: [宽, 深]`，连同屋檐、树冠、台阶一起放进这个框。单位是米。原点是地面中心，x 向右，y 向后，z 向上，正面朝 -y。3.4 × 2.6 的格子左右各有 1.7 米，前后各有 1.3 米。
2. **找两个特征。** 如山门的中缝与退台、塔的细腰与天线。一座 4 米的塔可先留 0.4 米台基、2.8 米主体、0.8 米塔冠。把最有辨识度的一段略微放大。写入 `meta.height` 的总高要算到最高处，含屋脊、塔尖、树冠。
3. **先看缩略图。** 初始镜头在右前上方，水平转 45°，俯看 30°。每米约 12 像素，0.17 米宽的东西只剩两像素。若放进世界还要缩到 0.8 倍，至少留 `2 / (12 × 0.8) ≈ 0.21` 米。保留大片主色、一道对比色边和一个小亮点，少用密集细线。
4. **再转到背面。** 顶部、正面和右面一开始都看得见。转到左后方时也要有结构，可把门窗、梁柱或外廊绕楼重复，背面少开一扇窗或留一道台阶。相邻地块可能遮住底层，把最重要的轮廓放高些。

## 组合积木

统一写成 `b.名称(宽, 深, 高, 主材质, 选项)`。原点在底面中心，尺寸含檐口、栏杆和柱础，放到别处用 `b.at`。选项可省略，`trim` 指边饰材质，`levels` 的含义见表。

| 积木 | 可调的部分 | 短例子 |
|---|---|---|
| 带檐坡屋顶 | `levels` 叠几重檐，`ridge` 沿 x 或 y，默认沿长边，`end` 是山墙 | `b.gableRoof(4.8, 3, 1.5, 'roof_red', { end: 'cream' })` |
| 四坡顶 | `levels` 重檐，`ridge` 同上，方的攒尖 | `b.hipRoof(5, 3.2, 1.6, 'roof_grey', { trim: 'stone_trim' })` |
| 翘檐 | `levels` 重檐，`lift` 是翘角高度占单层高度的比例，`end` 是檐间墙 | `b.sweptRoof(4, 4, 2.15, 'roof_grey', { levels: 2, lift: 0.34, trim: 'column_red' })` |
| 拱门 | `levels` 拱券的圈数，`opening` 为洞宽占比，过矮时收窄洞口 | `b.arch(3.5, 0.85, 3.6, 'stone', { levels: 2, opening: 0.6 })` |
| 柱廊 | `levels` 竖向层数，`columns` 横排柱数，`rows` 纵深排数，`sides` 柱子边数 | `b.colonnade(5.2, 1.6, 2.7, 'stp_col', { columns: 5, rows: 2 })` |
| 塔身 | `levels` 层数，`taper` 顶层收窄的比例，`bays` 每面窗数，`glass: null` 省去窗 | `b.tower(2.6, 2.4, 5, 'brick', { levels: 3, taper: 0.24 })` |
| 穹顶 | `levels` 自下而上的圈数，`sides` 周向分段，向上取到 4 的倍数 | `b.dome(3.5, 3.5, 2.4, 'teal', { levels: 5, trim: 'gold' })` |
| 窗格立面 | `levels` 层数，`bays` 每层窗数，`panes` 每扇分几格，`transom` 顶部横档，`glass` 可传材质或 `(列, 层) => 材质`。贴墙用 `back: false` | `b.facade(4.8, 0.5, 3, 'brick', { levels: 2, bays: 3 })` |
| 阳台 | `levels` 横栏道数，`posts` 前排立柱数，`rail` 栏杆材质，`slabHeight` 楼板厚 | `b.balcony(3.8, 1.45, 1.2, 'stone_trim', { levels: 2, rail: 'wood_dark' })` |
| 台阶 | 从 -y 向 +y 登高，`levels` 级数，`trim` 是踏步材质 | `b.stairs(3.8, 2.2, 1.5, 'stone_dark', { levels: 6, trim: 'stp_col' })` |

在仓库根目录运行 `node fangcun/user/dev/preview.mjs /tmp/astra --all`，逐块检查尺寸和顶点，输出四向的 `parts-积木名-角度-after.png`。省去 `--all` 只画正面。此命令仅随开发源码提供。

## 三个短范例

每段都可以单独存为一个物件文件。需要变化时用 `build(b, { rand })` 传入的 `rand()`，结果在 [0, 1) 内，同一份数据每次相同。

### 山口的拱门

正面留出阶梯的深度。斜着看，能看穿的宽度约为洞宽减墙厚，厚墙容易堵住视线。

```js
export const meta = { name: 'valley_gate', footprint: [3.4, 2.6], height: 3.2 };
export default function build(b) {
  b.box(-1.52, -0.52, 0, 1.52, 0.84, 0.36, 'stone');
  b.at(0, -0.9, 0, () => b.stairs(1.9, 0.76, 0.36, 'stp_steps', { levels: 3 }));
  b.at(0, 0.16, 0.36, () => b.arch(2.94, 0.68, 2.23, 'brick', { opening: 0.57 }));
  b.at(0, 0.16, 2.59, () => b.hipRoof(3.36, 1.58, 0.61, 'roof_grey'));
}
```

### 岬角的灯塔

下宽上窄。顶层窗带用亮色，穹顶与窗带之间留一道深色收边。

```js
export const meta = { name: 'cape_light', footprint: [3.4, 2.6], height: 4 };
export default function build(b) {
  b.tower(1.86, 1.86, 2.89, 'cream', { levels: 3, taper: 0.34, bays: 1, trim: 'roof_red' });
  b.cyl(0, 0, 2.89, 0.76, 0.12, 'metal_dark');
  b.cyl(0, 0, 3.01, 0.48, 0.55, 'glass_warm', { sides: 8 });
  b.at(0, 0, 3.56, () => b.dome(1.32, 1.32, 0.44, 'roof_red', { trim: 'metal_dark' }));
}
```

### 林边的亭子

用两排柱子留出透空的四面。先栽柱，再把翘檐放在柱头上。

```js
export const meta = { name: 'forest_pavilion', footprint: [3.4, 2.6], height: 2.7 };
export default function build(b) {
  b.box(-1.32, -0.97, 0, 1.32, 0.97, 0.22, 'stone');
  b.at(0, 0, 0.22, () => b.colonnade(2.35, 1.65, 1.63, 'column_red',
    { columns: 3, rows: 2, trim: 'wood_dark' }));
  b.at(0, 0, 1.85, () => b.sweptRoof(3.27, 2.52, 0.85, 'teal', { trim: 'gold' }));
}
```

## 基本形状与坐标

`b.at` 里的高度从新的局部原点算起，宽度和深度包含两边。在一个物件内嵌套多次时，先在纸上写出每段从哪里起、到哪里止。旋转角度用度。

| 积木 | 用法 |
|---|---|
| `b.box(x0, y0, z0, x1, y1, z1, mat)` | 方块，两个对角 |
| `b.cyl(cx, cy, z0, r, h, mat, { r2, sides, start })` | 竖着的圆柱或圆台；`r2` 是顶面半径，0 就是圆锥。`r` 是外接圆半径：`sides: 6` 是六棱柱（六角亭的屋顶、台基），`sides: 4, start: 45` 是方的，这时方截面的半边长是 r/√2 |
| `b.cylX(x0, x1, cy, cz, r, mat, { sides })`、`b.cylY(y0, y1, cx, cz, r, mat, { sides })` | 横着的圆柱，沿 x 或 y |
| `b.sphere(cx, cy, cz, r, mat, { sx, sy, sz, segs, rings })` | 球或椭球；`segs`、`rings` 是经纬的分段数（默认 14、9），小东西用 8、5 省三角形 |
| `b.extrude(points, axis, w0, w1, mat, { side, cap })` | 把平面多边形拉成实体。`axis: 'y'` 时多边形画在立面上（点是 `[x, z]`），沿 y 从 w0 拉到 w1；`'x'` 时点是 `[y, z]`；`'z'` 时是平面图（点是 `[x, y]`），从高度 w0 拉到 w1。三角山花、斜撑、翘角、十字架、圆窗下角都用它 |
| `b.gable(x0, y0, x1, y1, z, rise, mat, { ridge: 'x', over, end })` | 两坡屋顶，檐口高 z，屋脊高出 rise；`end` 是山墙的材质 |
| `b.pyramid(x0, y0, x1, y1, z, rise, mat)` | 四坡攒尖。六角、八角攒尖用 `b.cyl(..., { sides: 6, r2: 0 })` |
| `b.wall(x0, x1, y0, y1, z0, z1, mat, openings)` | 带洞口的墙，墙在 x-z 立面上，厚度从 y0 到 y1，正面在 y0。洞口 `{ x, z, w, h, arch, niche, back, glass }`：x 是中线，z 是洞底（绝对高度），w 宽，h 总高；`arch: true` 顶上是半圆（只有半圆一种）；`niche: 深度` 是壁龛（不打穿），后壁用 `back` 材质；`glass: 材质` 是嵌一块玻璃；都不给就是通的。沿 y 方向的墙，用 `b.at(x, y, z, { rot: 90 }, () => b.wall(...))` 转过去 |
| `b.at(x, y, z, { rot, scale }, fn)` | 在 (x, y, z) 处、转 rot 度、放大 scale 倍画 fn 里的东西。也可以写 `b.at(x, y, z, fn)`。方的东西转角用 90 度的倍数，像素线才整齐；六角、八角和圆的东西不受这条限制 |
| `b.object(fn)` | 把一组部件包成一个物体。现在只用来统计和检查，描边不看它 |

## 材质

只能用内置的材质。完整的表（颜色、图案、图案尺寸）用这条命令打出来：

```sh
npx protocol-chaos-fangcun materials
```

下表列出常用材质。

| 用途 | 材质 |
|---|---|
| 石头、砖 | `stone`（米黄方石，0.6 × 0.3 米一块）、`stone_dark`、`stp_col`（几乎白的石头，柱子、雕像）、`stp_steps`（灰色花岗岩台阶）、`bridge_stone`（浅灰白，没有图案）、`brick`（红砖，浅色灰缝）、`stone_trim`（浅米色，没有图案）、`rock_garden`（灰色景石） |
| 屋顶 | `roof_red`（红瓦）、`roof_grey`（深灰瓦） |
| 木头 | `wood`、`wood_light`、`wood_dark`、`column_red`（中式红柱） |
| 地面 | `paving`、`paving_plaza`、`sand`、`grass`、`water`、`snow` |
| 植物 | `leaf`、`leaf_dark`、`leaf_light`、`pine`、`trunk`、`lotus`、`lotus_pink`、`flower_*` |
| 墙面和白色 | `white`、`cream`、`wall`、`pink` |
| 金属、玻璃 | `metal_dark`、`metal_light`、`black`、`glass`（深色玻璃）、`glass_warm`（亮着灯的窗） |
| 灯 | `lamp`（暖白，自己发光） |

图案太细的材质在世界里会变成噪点。`travertine`（0.36 × 0.16 米）、`stp_face`（0.3 × 0.14 米）一块只有两三个像素，只适合小面积。大面积的墙用没有图案或者块大的材质。

## 容易踩的坑

- **层叠后糊成一片。** 两道深色屋顶之间露出一截浅木梁。A 的深度描边约从 0.4 米的落差开始，同色薄片要靠材质反差分开。
- **旋转后越界。** 45° 转过的正方形对角线变成外框宽度。长檐、叶尖和螺旋柱也要检查。地面最低点放在 z = 0。
- **闪动、穿插或悬空。** 窗框略微凸出墙面，避免两张面占同一位置。台阶最高处与门槛齐平。不要让柱子靠一条线托住整座屋檐。
- **小部件太密。** 同一排窗可合并成几个大窗。小球用 `segs: 8, rings: 5`。雕花和砖纹只留一种。每件上限 20000 个三角形。
- 不画文字、人脸、旗帜和商标。积木文件只负责画形状，禁止导入模块、访问文件、网络、全局对象、计时器、`Math.random`、`eval` 和 `b` 的内部字段（含 `b.custom`）。完整检查见 `core/check.js`。

## 预览和打分

```sh
npx protocol-chaos-fangcun item valley_gate.js --scale 1 --ground paving
```

在源码仓库根目录也可以用 `node fangcun/user/fangcun.mjs item <文件.js>`。格子足够大时 `--scale` 通常为 1，按任务给出的实际倍数检查小格子。地台用 `--ground` 指定，例如街面用 `paving`、雪地用 `snow`。

命令先检查文件，再写两张图。先看 `-world.png`（每米 12 像素，放大 4 倍），再看 `-near.png`（近看，放大 3 倍）。有问题按提示只改一处，重画比较。

| 项目 | 满分条件 | 没达到时先看哪里 |
|---|---|---|
| 三角形 25 分 | 不超过 20000 个 | 降低球体分段，合并看不见的小构件 |
| 边界 25 分 | x、y 在占地内，底部在地面上（最多高出 0.05 米） | 看实际范围，检查旋转和檐口 |
| 高度 25 分 | 最高点与正数 `meta.height` 相差不超过 10% | 核对塔尖、基座和各层高度 |
| 细节密度 25 分 | 可见至少 24 像素，物件内部相邻像素有 4% 到 36% 的材质分界 | 太少加大窗或层次，太密减少细格。偏稀或偏密得 12 分，看不见、过小或全无分界得 0 分 |

细节密度按世界尺寸图横向和纵向相邻的可见像素计算，忽略地台、背景和被挡住的面。单色雕塑也可能得到低分。分数供排查尺寸和密度，像不像原物仍要看图。
