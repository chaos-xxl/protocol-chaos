# 方寸 · OpenWorld

从你的 Protocol Chaos 事情库长出一个小小的三维世界，打成一个双击就能打开的网页。

OpenWorld (方寸) grows a tiny 3D world from your Protocol Chaos matter repository and packs it into one HTML page that opens offline.

[给海岛下一场雨](https://chaos-xxl.github.io/protocol-chaos/?world=diver&lang=zh&weather=rain) · [去森林找一支旧竹笛](https://chaos-xxl.github.io/protocol-chaos/worlds/ranger.html?world=ranger&lang=zh&visit=below) · [Explore in English](https://chaos-xxl.github.io/protocol-chaos/?world=diver&lang=en) · [Source](https://github.com/chaos-xxl/protocol-chaos/tree/main/fangcun)

**0.7.0** · 给小岛下一场雨，再吹一阵风。顺着一件还在做的事，走进岩层里的书房，找回你曾经搁下的心愿。

Try the [island in the rain](https://chaos-xxl.github.io/protocol-chaos/?world=diver&lang=en&weather=rain) and send a gust across the water. In the [forest](https://chaos-xxl.github.io/protocol-chaos/worlds/ranger.html?world=ranger&lang=en&visit=below), follow a ranger’s recordings to an old bamboo flute. The eight interactive examples are fictional.

Run `npx protocol-chaos-fangcun@latest guide` with a connected assistant to get started. Use `--explore` to export a separate, private file of object notes. Open the HTML page and select that file to see your notes. Keep the unencrypted JSON file on your device. For English controls, append `?lang=en` to the page URL. Your own notes stay in their original language.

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

八个样例都是虚构的。先去海边咖啡馆，点右边小屋上的红点。屋顶让开后，试着把鼠标停在猫身上，再点一下，顺着细线就能读到麦芽和饮水机的故事。也可以点「走近看看」，搜「半小时」，看看这家店为什么改成九点开门。

切到「潜水小岛」，点「下场雨」，再点「吹阵风」。雨丝被吹斜，浪花涌上沙滩。天气菜单里可以调强度，也可以按住看晴天。按 1 到 5 依次选晴、云、雨、风、雪，G 吹一阵风。天气只影响这次观看，重新打开就恢复初始设置。

切到「森林邮站」，点「岛下往事」。跟着林间的录音到地下书房，在桌上找一张没拼完的地图。顺着图注再走几步，到最深的石室时，岩层会再展开一层。

### 从一句话开始 · 源码版

手里只有一句话也可以试。用 Node.js 20 或更新版本，在上一步装好绘图依赖后运行任意一行。这里的命令用当前仓库的源码，npm 0.7.0 仍走下面的事情库流程。

```sh
node fangcun/user/fangcun.mjs --first --open
node fangcun/user/fangcun.mjs --first --theme forest --open
```

第一行去海湾，第二行去林谷。试试点亮灯塔，再点「带一件事上岛」。比如写「周日带上老相机，给妈妈拍张照片」，选相机，点「放上岛」。没想好用什么物件就放进信箱。走近以后，可以换物件或撤回。

- 关掉网页前，点「保存小清单」。它只保存风景选择、标题和物件。下次在起步岛里「导入小清单」就能接上。别把这份明文文件发给别人。
- 已有几句愿意带来的话，可以[让助手存成一份小清单](JUDGE.md#先从一件事开始)，运行 `node fangcun/user/fangcun.mjs --input notes.json --explore --open`。这条命令不需要连接事情库。
- 切到「手捏」，再和「黏土」「手绘」对照。想放在电脑一角，导出 `.island`。它只带风景与物件，个人文字需另选文件。[桌面、手机组件和助手预览](../desktop/README.md)有各自的构建步骤。

**From source** · Run either command above, choose **Bring a story**, write a line and pick an object. **Save notes** before you leave. You can also give `--input` a small JSON file. The scenery opens offline. Your note file is plain text and stays separate.

## 用事情库生成完整世界

这条路径需要 Node.js 20 或更新的版本，并且你的助手（Codex、Claude、Hermes、Kiro 等）连着 Protocol Chaos 的 MCP 服务。

1. 跟助手说「看看我的方寸」，让它先跑 `npx protocol-chaos-fangcun@latest guide` 读给助手的说明，再照着做两件事：导出一份事情库的只读快照，再判断每件大事属于哪种地方、摆哪些东西。助手不会往你的库里写任何东西。
2. 运行：

```
npx protocol-chaos-fangcun@latest --open
```

命令会把世界长出来，写出 `~/.protocol-chaos/fangcun/fangcun.html`，再用默认浏览器打开。还缺判断时，它会停下来列出要判断的地方，交给助手补完再跑一次。

拖动旋转，滚轮或双指缩放，双击回到正面。全景里只标出几处能走近的地方。点建筑或对它放大，屋里的物件才会露出圆点。鼠标停在圆点上看提示，点开读图注。没有圆点的地方也可以直接点，或用「走近看看」查找。

右上角可以切换黏土和手绘。点「沉浸」会隐藏圆点、图注和其他操作，仍能旋转、缩放。点「退出沉浸」或按 Esc 回到刚才的位置。「存图」保存当前画风的完整正面，两倍、三倍各一张，不带文字和圆点。

### 在本机看物件和事情的联系

默认生成的网页只看景和物件。想查看自己物件背后的故事，可以在已有快照和判断后运行下方命令。

```sh
npx protocol-chaos-fangcun@latest --explore --open
```

网页打开后，点左上角「载入记录」，选择本次生成的 `fangcun.local.json`。停在物件上预览，点开读完整标题，也能按词查找。用「移除记录」清掉本页的文字，原文件留在本机。重新生成后需要用新网页和新记录配对。

配套文件保存能走近的地点和物件的标题、物件名。方寸还会从与它们相关的事里，选出最多三件暂时搁下的往事，放进同一份本机记录。没有可核对的关联时，仍然可以点「去岛下」看风景。本人想看近况且快照已包含相应文字时，加 `--summaries`。记录文件是**未加密的明文**，请单独保管。网页不会自行加载它。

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
| `snapshot.json` | 事情库的目录快照，默认只有 id、标题、状态、上级，近况可选 |
| `judgement.json` | 助手的判断：调性、分法、物件 |
| `world.auto.json` | 长出来的世界 |
| `fangcun.html` | 双击就能打开的网页 |
| `fangcun.local.json` | 仅选用 `--explore` 时写出，可能含私密信息 |
| `fangcun.bay.html`、`fangcun.forest.html` | 源码版的两座起步岛，分别保存 |
| `fangcun.first.html` | 源码版通过 `--input` 生成的个人小岛，`--explore` 的配套文件名为 `fangcun.first.local.json` |
| `*.island` | 源码版通过 `--desktop` 另存的风景，网页中也可以手动导出 |
| `user/items/` | 地标物件（助手照 `ITEMS.md` 写） |
| `assets/logos/` | 公司标志（可选） |

生成和浏览都可在本机完成。个人网页不带事情标题或来源编号，但自建地标的代码、标志和物件本身仍可能辨认出身份。分享时建议先检查「存图」得到的图片，只发愿意公开的画面。

## 许可

方寸使用 Apache-2.0。手绘模式把 [Derek Yao](https://github.com/yaoderek) 和贡献者在 [Little City](https://littlecity.io/) 中的[描边、排线、水面笔触和纸纹代码](https://github.com/yaoderek/littlecity.io/tree/687cfec8f49414cb1d8a67d303015a98129e5aed/src/render)移植到方寸的场景中。感谢他们开放源码。

网页打包了 three.js，像素画法借鉴了 Pixel Plays 的着色规则。三者均使用 MIT 许可，版权和许可全文见 [NOTICE](https://github.com/chaos-xxl/protocol-chaos/blob/main/fangcun/user/NOTICE)。
