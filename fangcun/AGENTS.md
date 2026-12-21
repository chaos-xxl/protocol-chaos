# 给 agent 的说明：改方寸（OpenWorld）的画面

方寸在 `fangcun/user/`：用 three.js r187 按数据现场算出一个小世界，没有模型，也没有贴图文件。世界要守的规则在 [`user/COMPOSE.md`](user/COMPOSE.md)，代码地图在 [`README.md`](README.md)。

## 文件在哪

| 路径 | 是什么 |
|---|---|
| `user/core/land/` | 每种地形一个文件；`kit.js` 是共用的：地形、岩层、海（`seaBody`）、从边上落下去的水（`edgeFall`）、溪 |
| `user/core/place/` | 山城 |
| `user/core/library.js` | 物件库：树、楼的零件、家具和其他常见物件 |
| `user/core/geom.js` | 搭积木用的 builder：`box`、`cyl`、`sphere`、`extrude`、`quad`、`tri`、`object`、`at` |
| `user/core/materials.js`、`patterns.js` | 材质和颜色；图案全部用代码算 |
| `user/core/tones.js`、`land/dress.js` | 楼 |
| `user/b/main.js` | 渲染：光、影子、后期 |
| `user/b/life.js`、`sound.js` | 动画；环境声 |
| `user/examples/` | 七个虚构的人：runner、cafe、skier、gardener、diver、newmom、illustrator |

## 规则

1. 动画只取决于 `b/life.js` 里 update 传进来的时间 t，是固定的循环。不用 `Math.random`、`Date.now`、`performance.now`。要随机，builder 里用 `ctx.rand('名字')`，`life.js` 里用 `R(i, k)`。同一份数据每次长得一样。
2. 世界里不放文字，不显示进度和状态；时间过去它不变，没有昼夜和季节。
3. 不加新依赖（three.js 自带的 `examples/jsm` 可以用），不加图片、模型、音频文件。
4. 七个世界在近几年的 Mac 上保持 60 帧：不在每一帧里新建对象，三角形不要成倍地涨。
5. 四个方向（`?az=0`、`90`、`180`、`270`）都要好看，背面和左面也一样。
6. 只用虚构的数据。
7. 一单只做一件事，不顺手重构别的。代码注释照现有的写法用中文。
8. 不动协议那边的代码：`server/`、`conformance/`、`PROTOCOL.md`、`integrations/`。

## 隐私边界

- `~/.protocol-chaos/` 是用户自己的数据：他自己的世界、事情快照、公司标志这类。不要读取、列出或搜索它；在仓库里找文件时也要把它排除掉。
- 打开页面时，网址里永远带 `?world=` 加七个人之一的名字。不要打开不带 `?world=` 的 `/b/` 或 `/a/`，也不要用 `?auto=1`，那些会读用户自己的数据。
- 只在这个仓库里找文件，不要搜整个用户目录。

## 怎么看效果

```sh
mkdir -p /tmp/astra
node fangcun/user/serve.mjs
```
如果提示端口被占用，说明服务器已经在跑，直接用就行。

截图优先用应用内浏览器的后台标签页，只打开上面带虚构样例名的地址。macOS 上若这台机器曾因测试 Chrome 弹出钥匙串提示，后续不要再批量启动 Chrome。不要动系统钥匙串、用户的浏览器设置或正在使用的窗口。测试自动打开时使用替身命令，只核对目标路径。

以下 Chrome 命令仅供没有上述弹窗的环境使用，world、az、t 按需要换。
```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --use-angle=metal --enable-gpu --ignore-gpu-blocklist --virtual-time-budget=6000 --window-size=960,800 --screenshot=/tmp/astra/<任务>-diver-0-t3-before.png "http://127.0.0.1:5176/b/?world=diver&still=1&t=3&ui=0&az=0"
```
- `still=1` 让画面停在时间 t；换几个 t 截图，就能看出它有没有在动。
- 动手前先截 before，改完截同样的 after，对比着调。文件名用任务名开头。

## 做完以后

- 开始前如果工作区不干净，先停下来问。
- 每做完一单，在本地提交一次，说明里写清做了什么、为什么。不要 push，审查的人看过再推。
- 告诉审查的人：改了哪些文件，每处为什么这么改，截图是 `/tmp/astra/` 里的哪几张。
- 指纹（每个世界几何体的哈希，就是页面里的 `window.__fcB.hash()`）、帧数和私人词扫描，由审查的人来查。任务里会写明哪些世界的指纹允许变。
