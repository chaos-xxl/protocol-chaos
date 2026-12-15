# 给模型看的物件规范（方寸用户版，第二稿）

方寸的摆放是程序定的：哪几件大事、几处、几层、每样东西占哪一格。格子里的东西，常见的有内置物件库（`core/library.js`），库里没有的（去过的地标、少见的物件）由你来写。你写的是一个 JS 文件，用一套积木画出这件东西。同一个文件在两种画法里都能用：A 在 CPU 上逐像素画，B 交给 three.js 用显卡画。

> 第二稿按第一轮三个模型的反馈改过：尺度怎么定、镜头角度、预览图怎么看、材质表、检查规则。

## 文件格式

```js
// 文件名就是物件名：ruins_of_st_paul.js
export const meta = { name: 'ruins_of_st_paul', footprint: [4.2, 2.8], height: 5.0 };

export default function build(b, { rand }) {
  b.box(-1, -0.5, 0, 1, 0.5, 2, 'stone');   // 一块 2 × 1 × 2 米的石头
}
```

- **按格子的大小画。** 任务会告诉你格子多大（比如 4.2 米宽、2.8 米深），`footprint` 就写这个数，`[宽, 深]`，x 方向是宽、y 方向是深。世界按 footprint 和格子的比例缩放，这样就正好是 1 倍。真实的建筑往往几十米，不要照真实尺寸写 footprint，那样一缩小，细节全没了。
- 比例可以夸张：高度、标志性的部件可以比真实的大，认得出比准确重要。
- `height` 是大概的高度。检查时如果实际比它高一成以上会提示。
- `rand()` 返回 [0, 1) 的数，带固定种子。要随机就用它，世界才每次打开都一样。

## 坐标、镜头和光

- 原点在占地中心的地面上。x 向右，y 向后，z 向上，单位是米。正面朝 -y。
- 镜头固定：从右前方（+x、-y 一侧）水平转 45° 看过来，往下俯 30°，正交投影。地面上的线是 2:1 的像素斜线。
- 初始视角看得见顶面、朝 -y 和朝 +x 的面。B 可以旋转，背面和左面也要有交代。
- 太阳在左前方，比较低。受光的顶面最亮，受光的 -y 面暗一档，+x 面和阴影里再暗一档；三种面自然分得开，所以台阶的踏面和踢面也分得开。影子往画面右后方落。
- 世界里每米 12 像素。0.17 米以下的东西只剩一两个像素。

## 积木

尺寸都是米，角度是度。所有 z 都是物件自己坐标里的绝对高度（不是相对于哪块墙）。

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
| `b.object(fn)` | 把一组部件包成一个物体。现在只用来统计和检查，描边不看它（见画风规则第 5 条） |

### 组合积木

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

## 材质

只能用内置的材质。完整的表（颜色、图案、图案尺寸）用这条命令打出来：

```sh
npx protocol-chaos-fangcun materials
```

常用的：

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

图案太细的材质在世界里会变成噪点：`travertine`（0.36 × 0.16 米）、`stp_face`（0.3 × 0.14 米）一块只有两三个像素，只适合小面积。大面积的墙用没有图案或者块大的材质。

## 画风规则

1. **先剪影。** 一眼认出它靠的是轮廓和两三样标志性的部件，不靠细节。先只用几个方块搭出大轮廓，出图看认不认得出，再加部件。
2. **太小的不画。** 小于 2 像素的部件会变成噪点。宁可把标志性的部件放大，也不要堆细节。
3. **洞口要宽，墙要薄。** 45° 看过去，能看穿的宽度大约是洞宽减墙厚。洞后面在世界里常常是暗的（山、影子），不像预览里是浅色背景。
4. **颜色靠材质。** 相邻的两块用对比明显的材质，同一种颜色的深浅交给光照。
5. **轮廓靠深度和对比。** A 只在深度差 0.4 米以上、或者东西立在地面上的地方描边。同色的部件前后叠在一起（比如深色翘角压在深色屋面前）会糊成一块，要靠颜色或者背景衬出来。
6. **不画文字、人脸、旗帜和商标。**
7. **不出界。** 东西不能超出 `footprint`，不能沉到地面以下（z < 0）。三角形不超过 20000 个。
8. **只画积木。** 检查会拒绝这些：`import`、`require`、`process`、`globalThis`，`window.`、`document.`、`self.` 这类全局对象的访问，`fetch`、`XMLHttpRequest`、`WebSocket`、`Worker`，`eval`、`Function(`，`Math.random`，`Date`、`performance`、`setTimeout`、`setInterval`，以及 `b` 的内部字段（`b.custom`、`b.P` 等）。注释和字符串里的字不算。变量叫 `window` 没关系。

## 怎么检查

```sh
npx protocol-chaos-fangcun item <你的文件.js> --scale <格子的放大倍数> --ground <格子下面的地面>
```

- `--scale`：按上面的写法，一般是 1。
- `--ground`：格子下面是什么地面，任务里会给（雪山那边是 `snow`，街角是 `paving`）。预览会在物件下面铺一块比占地大一圈的这种地面。

它先查文件，再单独把这件东西画出来，打印三角形数和实际范围，写两张图：

- `<文件名>-near.png`：近看，每米 24 像素，放大 3 倍显示，看结构对不对。
- `<文件名>-world.png`：放进世界里的实际大小，每米 12 像素，放大 4 倍显示。**认不认得出，以这张为准。**

看图，改，再画。认得出、没有明显的破面和穿插，就可以停了。

## 已知的不足（下一稿）

- 格子在画面上会互相挡：右前格的东西会压在中间格前面。现在写物件时不知道哪一面会被挡。
