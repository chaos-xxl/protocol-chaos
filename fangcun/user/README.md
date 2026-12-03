# 方寸用户版（内部开发说明，未公开）

本地分支 `fangcun`，不推送。目标和两条路的实测结果见工作区文档 58 号，决策 D-221。

用户版不装 Blender、不配 API：摆放由程序定，格子里的东西常见的来自内置物件库，少见的（地标等）由用户的代码模型照 `ITEMS.md` 现写。同一份场景有两种画法，正在比：

- **A**（`a/`）：普通 JavaScript 逐像素画，不依赖任何库，Node 里不开浏览器就能出 PNG。
- **B**（`b/`）：three.js r187（WebGL2）实时光照，官方 RenderPixelatedPass 像素化。

## 目录

- `core/`：两条路共用。`world.js` 摆放和入口，`tones.js` 三种调性（街角、剖面房间、雪山），`library.js` 内置物件，`geom.js` 积木，`materials.js` 调色板，`patterns.js` 表面图案，`svg.js` 标志转格子，`check.js` 物件文件的检查，`rules.js` 世界规则里的常数。
- `a/`：A 的画法（`render.js`）、PNG 编码、命令行、浏览器页面。
- `b/`：B 的页面。
- `web/load.js`：浏览器里读私人数据。
- `serve.mjs`：本机预览服务，只听 127.0.0.1。
- `ITEMS.md`：给写物件的模型看的规范。

私人数据不进仓库，都在 `~/.protocol-chaos/fangcun/`：`world.json`、`assets/logos/<品牌>.svg` 和 `<品牌>.json`（标志的颜色）、`user/items/<物件>.js`（模型写的物件）、`user/` 下的出图。

## 跑法

```
node fangcun/user/a/cli.mjs
node fangcun/user/a/cli.mjs item ~/.protocol-chaos/fangcun/user/items/ruins_of_st_paul.js
node fangcun/user/a/cli.mjs materials
node fangcun/user/serve.mjs
```

第一条把整个世界画成 `~/.protocol-chaos/fangcun/user/a.png`（另有 2 倍、3 倍）。第四条起服务后打开 http://127.0.0.1:5176/a/ 和 http://127.0.0.1:5176/b/ 。B 用宣传版查看器装好的 three（`fangcun/viewer/node_modules/three`）。

## 许可

A 的着色规则（五档色阶的配法、抖色、描边）借自 Pixel Plays，MIT，版权声明见 `NOTICE`；它的画风参考了 shawn. 的 Small plays。其余代码是自己写的。
