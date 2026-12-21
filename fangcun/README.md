# OpenWorld

OpenWorld is an open-source tool that turns memories from your AI conversations into a 3D world. Your records shape the terrain, buildings and objects. Click a marked object to read its linked records.

**[Live demo](https://chaos-xxl.github.io/protocol-chaos/?world=diver&lang=en)** · [Generate a world](../README.md#your-own-world) · [中文](#中文)

[Protocol Chaos](../README.md#protocol-chaos-in-detail) stores the records on your computer or server. OpenWorld draws the scene with three.js and packages it as an offline web page. You can also run the [eight fictional datasets](user/examples/README.md) without connecting an assistant.

**Start with a single note.** With Node.js 20 or later, run `npx protocol-chaos-fangcun@0.8.0 --first --open`. No assistant or memory import required. Append `?lang=en` to the local page address for English controls. Choose **Bring a story**, choose an object for your note, then **Save notes** before you leave. [More on saving and privacy](../README.md#your-own-world).

### Run it

No accounts and no API keys.

```sh
git clone https://github.com/chaos-xxl/protocol-chaos
cd protocol-chaos
npm install --prefix fangcun/viewer
node fangcun/user/serve.mjs
```

Then open `http://127.0.0.1:5176/b/?world=runner&lang=en` and try `cafe`, `skier`, `gardener`, `diver`, `newmom`, `illustrator` or `ranger`. Drag to turn the world, double-click to come back to the front, and switch on the ambient sound in the corner. `?az=180` starts from behind, `?still=1` stops the motion.

Open `http://127.0.0.1:5176/b/?world=diver&style=paper&lang=en` for the hand-drawn view. Select a marked object to see its records. **Hide UI** hides annotations, and **Clay** changes the art style while keeping the same camera angle.

Try `http://127.0.0.1:5176/b/?world=diver&lang=en`. Click **Make it rain**, then **Send a gust**. Watch the boat lean into the waves while the rain slants sideways. Open the weather menu and press **Hold for sun** to compare the same view.

In `?world=ranger&lang=en` choose **Past stories**. Follow the ranger’s recordings into a study under the forest, then down to the crystal cave and the deepest chamber. These fictional tours have handpicked stories in Chinese. For your own notes, have your assistant follow [the guide](user/JUDGE.md). Run `node fangcun/user/fangcun.mjs --private` to open stories directly in `fangcun.private.html`. Keep that page private. The separate `fangcun.html` contains no notes. With `--explore` you can keep the text in a separate file and choose it each time.

### Start with one thing you care about

From the repository root, run `node fangcun/user/fangcun.mjs --first --open`. Add `--theme forest` for a windmill in the woods. The bay and the forest open even if your assistant has no saved history. Switch to **Soft** to see the same world in rounded clay.

Choose **Bring a story**, write a line, and put it on an object. Choose **Save notes** before closing the page. Keep that file private. See [desktop, mobile and in-chat previews](desktop/README.md) to take the island with you.

To grow a world from a full set of memories, give an assistant that is connected to Protocol Chaos [`user/JUDGE.md`](user/JUDGE.md) and ask it to show you your little world.

### Hand-drawn mode

Thanks to [Derek Yao](https://github.com/yaoderek), [Nano-AI](https://github.com/Nano-AI) and the contributors to [Little City](https://littlecity.io/) for sharing [their renderer](https://github.com/yaoderek/littlecity.io/tree/687cfec8f49414cb1d8a67d303015a98129e5aed/src/render). We [adapted the code](user/b/littleCity.js) for outlines, hatching, water strokes and paper grain to OpenWorld’s own geometry, camera and 18-second loop. The [MIT notice](user/NOTICE#L49-L75) travels with the code in the offline page.

### Where things are

| Path | What it does |
|---|---|
| [`user/COMPOSE.md`](user/COMPOSE.md) | The rules: one place, stacked vertically; the biggest matter picks the land; what every change must pass |
| `user/core/land/` | One file per landform (`island.js`, `lake.js`, `mountain.js`, `farm.js`, `house.js`, `flat.js`, `harbor.js`, `forest.js`) and the shared parts (`kit.js`, `dress.js`) |
| `user/core/place/` | The hill town, for people whose biggest matter is work |
| `user/core/library.js`, `geom.js` | Sixty-odd procedural props, and the builder they are made with |
| `user/core/materials.js`, `patterns.js` | The palette and the surface patterns (bricks, planks, tiles), computed, not painted |
| `user/b/edges.js`, `user/b/below.js`, `user/core/memories.js` | Waterfalls, rooms under the island and links to older stories |
| `user/b/weather.js`, `user/b/forecast.js` | Rain, snow, clouds and gusts on the same clock as the sea |
| `user/b/` | The renderer (three.js r187), the motion loops (`life.js`) and the ambient sound (`sound.js`) |
| `user/derive.mjs`, `grow.mjs`, `fangcun.mjs` | From matters to `world.json`; from a user's repository; to one offline page |
| [`user/ITEMS.md`](user/ITEMS.md) | How an assistant writes a landmark as code |

### Where help is wanted

- Terrain and water: more natural hills, slopes, creeks and waterfalls, the cut-away sea
- Light, materials and style: softer light on clay and steadier ink lines in motion
- Animation: wind, water, birds and the camera, as fixed loops that never show progress
- The prop library: more buildings, trees, furniture and landmarks, and finer ones
- Performance on phones, picking small objects by touch and a photo mode

[Try the mobile tour](https://github.com/chaos-xxl/protocol-chaos/issues/6), or open an issue or a pull request. Before a pull request, look at the eight people from four directions (`?az=0`, `90`, `180`, `270`) and check that the motion stays at 60 frames. Use fictional data only: no real names, companies or brands. Working with a coding agent? Point it to [AGENTS.md](AGENTS.md): the rules, how to check its work, and what it must not read.

`viewer/` supplies three.js and esbuild to the code above. Its own page is left from an earlier experiment that showed a Blender-baked scene; the files it needs are not in the repository.

---

## 中文

方寸（OpenWorld）把你和 AI 助手聊过的事变成一个可以探索的 3D 小世界。记录的内容和数量决定地形、建筑和物件。点击有标记的物件，可以查看相关记录。

方寸从 [Protocol Chaos](../docs/README.zh-CN.md#protocol-chaos-详解) 读取获准使用的记录，用 three.js 在本机绘制，生成一个可离线打开的网页。也可以使用[八组虚构数据](user/examples/README.md)直接查看[在线演示](https://chaos-xxl.github.io/protocol-chaos/?world=diver&lang=zh)。

**先试一句话。** 电脑上有 Node.js 20 或更新版本，运行 `npx protocol-chaos-fangcun@0.8.0 --first --open` 即可。无需接入助手。离开前点「保存小清单」，文件含明文，请留在自己设备上。

**从源码跑起来。** 照上面英文部分的四行命令，然后打开 `http://127.0.0.1:5176/b/?world=runner`，换成 `cafe`、`skier`、`gardener`、`diver`、`newmom`、`illustrator`、`ranger` 就是另外几个人。拖动可以转，双击回正面，右上角能开环境声。

打开 `http://127.0.0.1:5176/b/?world=diver&style=paper&lang=zh` 查看手绘画面。点开有标记的物件可以查看关联记录。点「沉浸」收起标注，切到「黏土」可以在同一个视角对比两种画风。

在 `?world=diver` 里点「下场雨」，再点「吹阵风」。看雨丝被吹斜，船跟着浪起伏，水顺着岩阶流进雾里。天气菜单里有「按住看晴天」，松手就回到刚才的雨里。

在 `?world=ranger` 里点「岛下往事」。沿着巡护员最近在录的林间声音，走进地下书房，找到他没拼完的声音地图。再往下走，岛底还会展开一层。虚构样例含预设导览。想看自己的事，让助手读[生成说明](user/JUDGE.md)。用 `node fangcun/user/fangcun.mjs --private` 生成后，打开 `fangcun.private.html` 就能查看。另存的 `fangcun.html` 不含记录。想把记录单独保管时用 `--explore`。

**从一句话开始**　用源码运行 `node fangcun/user/fangcun.mjs --first --open` 去海湾，加 `--theme forest` 去林谷。点「带一件事上岛」，写下周末想做的事，给它挑件物品。关掉网页前点「保存小清单」，下次可以重新导入。试试点灯塔、碰风车，或者切到「手捏」看松枝。想把同一座岛放在电脑、手机或助手里，见[桌角说明](desktop/README.md)。

**手绘画法**　感谢 [Derek Yao](https://github.com/yaoderek)、[Nano-AI](https://github.com/Nano-AI) 和 [Little City](https://littlecity.io/) 的贡献者公开[渲染代码](https://github.com/yaoderek/littlecity.io/tree/687cfec8f49414cb1d8a67d303015a98129e5aed/src/render)。我们把描边、排线、水面笔触和纸纹[移植到方寸](user/b/littleCity.js)，沿用方寸的几何体、相机和 18 秒循环。[MIT 许可全文](user/NOTICE#L49-L75)随代码保留在离线网页里。

**想看自己的：** 把 [`user/JUDGE.md`](user/JUDGE.md) 交给连着 Protocol Chaos 的助手，跟它说「看看我的小世界」。

**最需要帮忙的：** 地形和水、光和材质、动画、物件库、手机上的性能和交互。规则在 [`user/COMPOSE.md`](user/COMPOSE.md)，开发说明在 [`user/DEVELOP.md`](user/DEVELOP.md)。可以先[试试手机上的方寸](https://github.com/chaos-xxl/protocol-chaos/issues/6)，提 issue、发 PR 都欢迎；提 PR 前请把八个人从四个方向看一遍，保持 60 帧，只用虚构的数据。
