# 方寸用户版：开发说明

给想改代码的人看的。项目是什么、怎么跑、哪里最需要帮忙，见上一级的 [README](../README.md)；构图规则见 [COMPOSE.md](COMPOSE.md)。

用户版不装 Blender、不配 API：摆放由程序定，格子里的东西常见的来自内置物件库，少见的（地标等）由用户的代码模型照 `ITEMS.md` 现写。同一份场景有两种画法，用户的是 B（D-222）：

- **B**（`b/`）：three.js r187（WebGL2）实时光照，带动态；默认按屏幕分辨率画，可切换黏土和手绘，`?px=1` 是像素画。
- **A**（`a/`）：普通 JavaScript 逐像素画，不依赖任何库，Node 里不开浏览器就能出 PNG，用来检查模型写的物件。

## 目录

- `core/`：两条路共用。`world.js` 入口，`land/` 按件数最多的那件大事定地形（海岛、大雪山、田园、大屋、城里的一套、环湖、港口小镇、林谷），另外两件改它的一部分；街角最大的是山城，由 `plan.js` 定每件大事放在哪一部分、`place/` 去画（规则都在 `COMPOSE.md`），`tones.js` 楼和 0.1 的切块摆放，`fuse.js` 0.2 第一稿，`library.js` 内置物件，`geom.js` 积木，`materials.js` 调色板，`patterns.js` 表面图案，`svg.js` 标志转格子，`check.js` 物件文件的检查，`rules.js` 世界规则里的常数。
- `examples/`：虚构的人（只有虚构的数据），换人时验证规则用。每人一份生活小传 `life.md` 和事情库 `matters.json`，`world.json` 由 `derive.mjs` 算出来，用到的地标物件在 `user/items/` 下。写法见 `examples/README.md`。
- `derive.mjs`：从事情库算 `world.json`：同调性的顶层大事先合在一起，按件数取前三，每件取件数最多的三处（或照判断的分法），物件归到它所在的那一处。虚构的人和用户自己的库用的是同一套。
- `grow.mjs`：从用户自己的库长出方寸（0.3）。读本机的快照和助手的判断，写 `world.auto.json`，并和手工那份逐条对照。给助手的说明在 `JUDGE.md`。
- `fangcun.mjs`：给用户的那一条命令（0.4）。先长（`grow.mjs`），再把画法、世界、地标物件、公司标志打进一个双击就能打开的 `fangcun.html`（不带事情的标题，种子事先算好），右上角「存图」存两倍、三倍的分享卡。
- `build.mjs`：开发用，用宣传版查看器装好的 esbuild 把 B 和 three.js 打成 `dist/fangcun.js`（不进仓库；`fangcun.mjs` 发现源码更新会自动重打，`npm pack` 时也会重打）。
- `package.json`：单独一个包 `protocol-chaos-fangcun`，`bin` 是 `fangcun`，没有依赖。用户 12-07 定了发 npm（D-232）。给外部用户看的说明是 `README.md`，这份开发说明不进包。
- `a/`：A 的画法（`render.js`）、PNG 编码、命令行、浏览器页面。
- `b/` 负责实时渲染。`main.js` 组织场景和相机，`life.js` 让水、树、动物和粒子在 18 秒内循环，`paths.js` 计算锦鲤和缆车的位置，`paper.js` 在手绘模式下同时绘出颜色、法线和墨线编号，`littleCity.js` 负责笔触、纸纹和合成。`sound.js` 用 WebAudio 合成环境声。
- `core/stories.js` 把绘制字段和本机文字分开。`core/geom.js` 在合批前标记物件的面和可收起的屋顶。`b/features.js` 保留原面号，供点选与查找共用。`b/sight.js` 按遮挡选取视角，`b/pins.js` 复用面片分块，找出圆点和引线可落在的表面。`b/view.js` 处理镜头和手势，`b/caption.js` 按留白安排取景和引线，`b/explore.js` 管理悬停、图注、沉浸、目录和本机记录。
- `b/edgeMap.js` 提取原地形的岸线，`b/edges.js` 组织岩壁和水流，`b/strata.js` 首次进入最深石室时才创建第三层。底座只在 B 合批时替换，A 和原始场景的顶点指纹不变。`b/below.js` 负责洞口拾取、镜头和往返路线。
- `core/memories.js` 只从已放置的来源找关联往事，最多三件。`--explore` 把它们放进 `fangcun.local.json` 的可选 `memories` 数组，旧文件仍可打开。已有快照中的日期只用于排序，页面和配套文件都不增加日期与原始编号。`examples/keepsakes.json` 只用于虚构样例。
- `b/forecast.js` 管天气转场和阵风。`b/weather.js` 把同一组参数交给光照、材质、海浪和环境声。`b/rainTable.js` 生成一次落点高度表，`b/meteor.js` 和 `b/squall.js` 批量绘制雨雪、云、飞叶和浪沫。`b/skyUI.js` 管菜单、按住对照和快捷键。
- `web/load.js` 区分虚构样例与个人导出。
- `serve.mjs`：本机预览服务，只听 127.0.0.1。
- `ITEMS.md`：给写物件的模型看的规范。

私人数据不进仓库，都在 `~/.protocol-chaos/fangcun/`：`world.json`（手工归组的那份）、`snapshot.json`（库的目录快照）、`judgement.json`（助手的判断）、`world.auto.json`（从库长出来的那份）、`assets/logos/<品牌>.svg` 和 `<品牌>.json`（标志的颜色）、`user/items/<物件>.js`（模型写的物件）、`user/` 下的出图。

## 跑法

```
node fangcun/user/a/cli.mjs
node fangcun/user/a/cli.mjs item ~/.protocol-chaos/fangcun/user/items/ruins_of_st_paul.js
node fangcun/user/a/cli.mjs materials
node fangcun/user/serve.mjs
```

第一条把整个世界画成 `~/.protocol-chaos/fangcun/user/a.png`（另有 2 倍、3 倍）。第四条起服务后打开 http://127.0.0.1:5176/a/ 和 http://127.0.0.1:5176/b/ 。

从自己的库长出来：照 `JUDGE.md` 让助手导出快照、做判断，然后跑 `node fangcun/user/fangcun.mjs --open`，得到双击就能打开的 `~/.protocol-chaos/fangcun/fangcun.html`。只想在 B 里看，跑 `node fangcun/user/grow.mjs`，再打开 http://127.0.0.1:5176/b/?auto=1 。B 用宣传版查看器装好的 three（`fangcun/viewer/node_modules/three`）。

离线检查可以运行 `node fangcun/user/examples/preview.mjs /tmp/fangcun-examples.html`。在仓库根目录运行 `node --test fangcun/user/test/*.test.mjs` 检查来源、成对物件、镜头和隐私隔离。浏览器里用 `?world=cafe&style=paper` 直接看手绘，用 `?world=cafe&still=1&t=3&az=90&ui=0` 检查固定镜头。交互页和手绘页保留原面号，用于点选或给合批前的物件分配墨线编号。

固定天气可用 `?world=diver&weather=rain&strength=0.7&still=1&t=3`。`weather` 接受 `sun`、`cloud`、`rain`、`wind`、`snow`，强度范围 0.16 到 1。切换用 0.71 秒，一阵风持续约 3.3 秒。稳态和物件共用 18 秒循环，录制时留出转场时间。固定帧里点击阵风可在风力峰值和原状间切换。切换虚构样例时带上手选的天气，个人页不在地址里写入记录或操作。

检查画风往返时，打开 `?world=ranger&still=1&t=4`，在黏土模式取 `window.__fcB.card(1)`，切手绘再切回黏土。再次取同一个值，两个字符串应当相同。换成 `&weather=rain` 再测一次，尤其留意岛底渐隐的边缘不能残留纸色。

虚构样例可用 `?world=cafe&style=paper&visit=shop` 直接走到咖啡馆，`?world=illustrator&visit=cat.2` 看第二只猫。`visit` 只认物件种类及从 1 开始的同类序号。个人导出、无界面或生长动画不会响应这个参数。

虚构的人：B 加 `?world=<名字>`（比如 http://127.0.0.1:5176/b/?world=runner ），A 用 `node fangcun/user/a/cli.mjs --world fangcun/user/examples/runner/world.json --items fangcun/user/examples/runner/user/items --out <目录>`。改了某个人的事情库以后，`node fangcun/user/derive.mjs fangcun/user/examples/runner` 重算他的 `world.json`。

## 许可

A 的着色规则（五档色阶的配法、抖色、描边）借自 Pixel Plays，MIT，版权声明见 `NOTICE`；它的画风参考了 shawn. 的 Small plays。

B 的可选手绘风格使用了 Derek Yao 和贡献者的 [Little City](https://github.com/yaoderek/littlecity.io)（[MIT](https://github.com/yaoderek/littlecity.io/blob/687cfec8f49414cb1d8a67d303015a98129e5aed/LICENSE)）。移植自上游 `src/render/shaders/{surface,composite}.ts`、`src/render/index.ts` 和 `src/style/` 中的笔宽、配色设置。保留正交日景分支，接入方寸的相机、材质、遮挡、投影和 18 秒动画时钟。没有引入游戏逻辑、外部资源或统计服务。

修改画笔后，从黏土和手绘分别进入同一镜头，切换两次，固定时刻应逐像素回到原画。检查 `NOTICE` 和 `b/littleCity.js` 顶部的完整许可。构建时保留 `/*!` 注释，确认 `dist/fangcun.js` 和导出的 HTML 内都能找到 `Copyright (c) 2026 Derek Yao and contributors`。
