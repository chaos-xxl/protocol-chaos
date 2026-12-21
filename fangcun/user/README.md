# 方寸 · OpenWorld

方寸把你和 AI 助手聊过的事变成一个可以离线探索的 3D 小世界。点开有标记的物件，回看相关记录。

OpenWorld (方寸) turns the things you tell your assistant into a tiny 3D world you can explore offline.

[在线演示](https://chaos-xxl.github.io/protocol-chaos/?world=diver&lang=zh) · [生成自己的世界](https://github.com/chaos-xxl/protocol-chaos/blob/main/docs/README.zh-CN.md#你自己的世界) · [English demo](https://chaos-xxl.github.io/protocol-chaos/?world=diver&lang=en) · [Source](https://github.com/chaos-xxl/protocol-chaos/tree/main/fangcun)

## 先放一件事上岛 · Start with one note

在电脑上准备好 Node.js 20 或更新版本。下方命令使用 npm 已发布的 0.8.0，无需先接入助手、导入记忆或克隆仓库。

~~~sh
npx protocol-chaos-fangcun@0.8.0 --first --open
~~~

点「带一件事上岛」，写一句话，挑一件物品，点「放上岛」。离开前点「保存小清单」，下次在起步岛导入它。文件含明文，请留在自己的设备上。

Use Node.js 20 or later. The command opens a preset bay without reading your previous records. Append `?lang=en` to the local page address. Choose **Bring a story**, write a note, choose an object and click **Bring it here**. Choose **Save notes** before closing, then **Import notes** next time. Keep that plain-text file private.

The [online demo](https://chaos-xxl.github.io/protocol-chaos/?world=diver&lang=en) uses eight sets of fictional records. Select an object to see the records linked to it.

From the source checkout, ask your assistant to follow [the guide](JUDGE.md). With your permission, `node fangcun/user/fangcun.mjs --private` makes a private page with readable titles and a separate scenery page. Add `--summaries` only if you want to include existing progress notes. Keep `*.private.html` and `*.local.json` private. They contain unencrypted text. The eight sample tours are scripted. For English controls, append `?lang=en` to the page URL. Your own notes stay in their original language.

## 它是什么

你跟助手说过的长期的事（工作、家、孩子、旅行、爱好……）存在 Protocol Chaos 的事情库里。方寸把件数最多的三件大事变成一个地方：

- 最大的那件定这是一个什么样的地方：山城、港口小镇、海岛、大雪山、田园、大屋、城里的一套、环湖、林谷。
- 另外两件改这个地方的一部分：一排楼、一间剖开的小屋、后面的一座雪山、一片海湾……
- 楼几层、房子几间、山多高，都按事情的件数算。同一份事情库每次长出来都一样。

你可以在同一个镜头里切换黏土与手绘，走到屋里看猫，也可以从一件事找回画面里的物件。风、水和鸟每 18 秒回到原处。事情的文字只出现在画面旁边，世界不会因为时间过去就变样。

## 在源码仓库里试用

也可以从 [GitHub](https://github.com/chaos-xxl/protocol-chaos) 下载源码，在仓库根目录运行下面的命令，用浏览器打开生成的网页。使用 npm 生成自己的世界可以跳过这一步。

```sh
npm install --prefix fangcun/viewer
node fangcun/user/examples/preview.mjs /tmp/fangcun-examples.html
```

八个场景分别由八组虚构记录生成。打开任意场景，放大建筑或物件可以看到标记。点开标记查看相关记录，也可以点「走近看看」按关键词查找。

切到「潜水小岛」，点「下场雨」，再点「吹阵风」。雨丝被吹斜，浪花涌上沙滩。天气菜单里可以调强度，也可以按住看晴天。按 1 到 5 依次选晴、云、雨、风、雪，G 吹一阵风。天气只影响这次观看，重新打开就恢复初始设置。

切到「森林邮站」，点「岛下往事」。跟着林间的录音到地下书房，在桌上找一张没拼完的地图。顺着图注再走几步，到最深的石室时，岩层会再展开一层。

### 从一句话开始 · 源码版

手里只有一句话也可以试。用 Node.js 20 或更新版本，在上一步装好绘图依赖后运行任意一行。这里使用仓库源码。用 npm 时可直接运行上方的起步命令。

```sh
node fangcun/user/fangcun.mjs --first --open
node fangcun/user/fangcun.mjs --first --theme forest --open
```

上面两条命令分别打开预置海湾和林谷。点「带一件事上岛」，写下记录，选一个物件，点「放上岛」。也可以选择信箱。打开记录后，可以更换物件或撤回。

- 关掉网页前，点「保存小清单」。它只保存风景选择、标题和物件。下次在起步岛里「导入小清单」就能接上。别把这份明文文件发给别人。
- 已有几句愿意带来的话，可以[让助手存成一份小清单](JUDGE.md#先从一件事开始)，运行 `node fangcun/user/fangcun.mjs --input notes.json --private --open`。这条命令不需要连接事情库。
- 切到「手捏」，再和「黏土」「手绘」对照。想放在电脑一角，导出 `.island`。它只带风景与物件，个人文字需另选文件。[桌面、手机组件和助手预览](../desktop/README.md)有各自的构建步骤。

**From source** · Run either command above, choose **Bring a story**, write a line and pick an object. **Save notes** before you leave. You can also give `--input` a small JSON file. The scenery opens offline. Use `--private` to keep the titles in a separate page for yourself.

## 用事情库生成完整世界

这条路径需要 Node.js 20 或更新的版本，并且你的助手（Codex、Claude、Hermes、Kiro 等）连着 Protocol Chaos 的 MCP 服务。

可以直接跟助手说「看看我的小世界。把我选的事情标题留在本机，生成私人版和风景版。」让它先读[这份说明](JUDGE.md)，导出只读快照，选地形和物件。它不用往事情库写任何东西。

在仓库根目录运行以下命令，打开私人版。只想先生成文件时去掉 `--open`。

```sh
node fangcun/user/fangcun.mjs --private --open
```

`fangcun.private.html` 打开就能读到自己的事。标题保存在本机文件里，重新打开也在。把 `fangcun.html` 留给只看风景的人。两份画面相同。文件默认在 `~/.protocol-chaos/fangcun/`。如果用的是 npm 版，先看 `npx protocol-chaos-fangcun@latest guide` 是否提到 `--private`。旧版 0.7.0 请用下方的分开保管方式。

拖动旋转，滚轮或双指缩放，双击回到正面。全景里只标出几处能走近的地方。点建筑或对它放大，屋里的物件才会露出圆点。鼠标停在圆点上看提示，点开读图注。没有圆点的地方也可以直接点，或用「走近看看」查找。

右上角可以切换黏土和手绘。点「沉浸」会隐藏圆点、图注和其他操作，仍能旋转、缩放。点「退出沉浸」或按 Esc 回到刚才的位置。「存图」保存当前画风的完整正面，两倍、三倍各一张，不带文字和圆点。

### 在本机看物件和事情的联系

- **自己看。** 私人版首屏有一条可以点开的记录。实心红点有自己的来由，浅色红圈表示几个物件共用一件大事。读个人记录时，只有能对上记录的地点可以点开。纯风景仍在画面里。点「走近看看」能搜标题、图注和近况。房间里的相机和海边的相机可以记着不同的事。
- **找回往事。** 岛下最多有三件与地上相连的往事。进洞后能看到来由，也能回到原来的物件。私人版有几件能核对的往事，就开几间洞室。没有往事时，岩壁保持完整。示例里的狐狸窝不会自动出现在个人世界里。
- **带上近况。** 默认只带标题和物件名。本人希望读到已有近况时，给 `--private` 或 `--explore` 加 `--summaries`。生成后会报告有记录的地上地点、地下往事和近况各有多少。没有记录的起步岛可以先写一句话。
- **保留事情细节。** 只在想保留的那条记录上写 `caption`，用 `--captions` 带入本机图注。例如旅行没有近况，但你想记住当时选这次旅行的缘由。也可以请助手从你指定的记录里选取。图注与近况分开选择，默认都不带。生成时会提示有多少处点进去只有标题。
- **分开保管。** 用下面的命令得到风景网页和配套记录。在网页点「载入记录」，选同一次生成的 `fangcun.local.json`，就能从第一条记录读起。菱形标记表示这里有记录待载入。移除或关闭页面后，下次打开要重新选文件。

```sh
npx protocol-chaos-fangcun@latest --explore --open
```

旧版 0.7.0 没有同名保护。如果同一目录已经有一份岛，给上面的命令加 `--out`，指定本机私人目录下未用过的网页路径。

**`*.private.html` 和 `*.local.json` 都含未加密的文字，请勿转发。** 需要两种本人查看方式时，源码版可同时用 `--private --explore`。使用新版源码同名更新时，请沿用上次选择的 `--private`、`--explore` 或两者。若漏选，程序会保留原文件并提示，单独传 `--open` 也不会删掉私人版。另存风景可用 `--out` 指定一个新网页路径。只有确定要移除这次未选的配套副本时，才加 `--remove-unselected`。

其他用法：

```
npx protocol-chaos-fangcun --world <world.json>
npx protocol-chaos-fangcun --out <文件>
npx protocol-chaos-fangcun item <地标物件.js>
```

第一行直接用一份写好的 world.json，第二行把网页写到别处，第三行检查一个照 `ITEMS.md` 写的地标物件。

## 数据放在哪

都在你自己的电脑上，目录是 `~/.protocol-chaos/fangcun/`（可以用环境变量 `FANGCUN_DATA` 改）：

| 文件 | 是什么 |
|---|---|
| `snapshot.json` | 事情库的目录快照，默认只有 id、标题、状态、上级，近况和图注可选 |
| `judgement.json` | 助手的判断：调性、分法、物件 |
| `world.auto.json` | 长出来的世界 |
| `fangcun.html` | 离线风景版，不含记录 |
| `fangcun.private.html` | 选用 `--private` 时另存的私人版，含明文标题、获准的近况和图注 |
| `fangcun.local.json` | 仅选用 `--explore` 时写出，可能含私密信息 |
| `fangcun.bay.html`、`fangcun.forest.html` | 两座起步岛，分别保存 |
| `fangcun.first.html` | 源码版通过 `--input` 生成的个人小岛，私人版为 `fangcun.first.private.html`，配对版记录为 `fangcun.first.local.json` |
| `*.island` | 源码版通过 `--desktop` 另存的风景，网页中也可以手动导出 |
| `user/items/` | 地标物件（助手照 `ITEMS.md` 写） |
| `assets/logos/` | 公司标志（可选） |

生成和浏览都可在本机完成。风景版网页不带事情标题或来源编号，但自建地标的代码、标志和物件本身仍可能辨认出身份。分享时建议先检查「存图」得到的图片，只发愿意公开的画面。

## 许可

方寸使用 Apache-2.0。手绘模式把 [Derek Yao](https://github.com/yaoderek) 和贡献者在 [Little City](https://littlecity.io/) 中的[描边、排线、水面笔触和纸纹代码](https://github.com/yaoderek/littlecity.io/tree/687cfec8f49414cb1d8a67d303015a98129e5aed/src/render)移植到方寸的场景中。感谢他们开放源码。

网页打包了 three.js，像素画法借鉴了 Pixel Plays 的着色规则。三者均使用 MIT 许可，版权和许可全文见 [NOTICE](https://github.com/chaos-xxl/protocol-chaos/blob/main/fangcun/user/NOTICE)。
