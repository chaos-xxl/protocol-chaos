# 方寸 · OpenWorld

从你的 Protocol Chaos 事情库长出一个小小的三维世界，打成一个双击就能打开的网页。

OpenWorld (方寸) grows a tiny 3D world from your Protocol Chaos matter repository and packs it into one HTML page that opens offline.

## 它是什么

你跟助手说过的长期的事（工作、家、孩子、旅行、爱好……）存在 Protocol Chaos 的事情库里。方寸把件数最多的三件大事变成一个地方：

- 最大的那件定这是一个什么样的地方：山城、港口小镇、海岛、大雪山、田园、大屋、城里的一套、环湖。
- 另外两件改这个地方的一部分：一排楼、一间剖开的小屋、后面的一座雪山、一片海湾……
- 楼几层、房子几间、山多高，都按事情的件数算。同一份事情库每次长出来都一样。

世界只表达你的事情是怎么组成的。它不显示文字，不显示进度，时间过去也不会变。风吹树叶、水流、鸟飞这些动态是固定的循环。

## 用法

需要 Node.js 20 或更新的版本，并且你的助手（Codex、Claude、Hermes、Kiro 等）连着 Protocol Chaos 的 MCP 服务。

1. 跟助手说「看看我的方寸」，让它先跑 `npx protocol-chaos-fangcun guide` 读给助手的说明，再照着做两件事：导出一份事情库的只读快照，再判断每件大事属于哪种地方、摆哪些东西。助手不会往你的库里写任何东西。
2. 运行：

```
npx protocol-chaos-fangcun --open
```

命令会把世界长出来，写出 `~/.protocol-chaos/fangcun/fangcun.html`，再用默认浏览器打开。还缺判断时，它会停下来列出要判断的地方，交给助手补完再跑一次。

在网页里拖动可以把世界转一圈，双击回到正面。右下角「开声音」放环境声（风、水、浪、鸟叫，跟着世界里的动态走），「存图」存两张分享卡（两倍和三倍大小，正面那一眼），图上没有文字。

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
| `snapshot.json` | 事情库的目录快照，每件事只有 id、标题、状态、上级 |
| `judgement.json` | 助手的判断：调性、分法、物件 |
| `world.auto.json` | 长出来的世界 |
| `fangcun.html` | 双击就能打开的网页 |
| `user/items/` | 地标物件（助手照 `ITEMS.md` 写） |
| `assets/logos/` | 公司标志（可选） |

命令不联网，也不上传任何东西。网页里不带事情的标题；要分享，用「存图」存下来的分享卡。

## 许可

Apache-2.0。网页里打包了 three.js（MIT）；像素画法借了 Pixel Plays 的着色规则（MIT）。见 `NOTICE`。
