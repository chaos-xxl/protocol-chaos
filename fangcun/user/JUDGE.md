# 让方寸从用户的事情库长出来：给助手的说明

用户想看自己的方寸时，先弄清这次愿意给出哪些事。方寸只读本机文件，结果保留在本机，不会写回用户的库。

「方寸」是这个东西的名字，英文名 OpenWorld，用户多半不这么叫。他们会说「看看我的小世界」「我的世界」「我的空间」「我的小天地」，英文 "show me my world" "my little world" "my OpenWorld"，日文「わたしの箱庭」「私の世界」。在连着 Protocol Chaos 的对话里，这些说的都是方寸；用户明说的是游戏《我的世界》（Minecraft）的除外。

## 先从一件事开始

只想看看风景时，在仓库用 `node fangcun/user/fangcun.mjs --first --open`。默认是一座海湾，喜欢树林可加 `--theme forest`。两座预置风景分开写到 `fangcun.bay.html` 和 `fangcun.forest.html`，不读取既有快照或判断文件。命令需要 Node.js 20 或更高版本，下面的新参数以本地源码为准。

只有一句话或几件零散的小事时，先把本人允许带走的短标题存为本机文件，例如 `notes.json`。不同助手都可以输出这一小份，不要求安装 MCP，也无需导出完整历史。

```json
{"notes":[{"id":"sunrise","title":"周六带相机去拍日出","item":"camera"},{"id":"letter","title":"给朋友回一封信"}]}
```

运行 `node fangcun/user/fangcun.mjs --input notes.json --explore --open`。它生成 `fangcun.first.html` 和本人手动选取的 `fangcun.first.local.json`。没有给出物件的记录去信箱。只想要画面就去掉 `--explore`。保留每一件事的稳定编号，用原话，只有明确对应时才写物件。来源不完整或权限失效时不要拿空数组冒充读取成功。

用户希望把这座岛放到桌面时，加 `--desktop` 另存同名 `.island`，在方寸小岛里选择它。文件含地形、物件、位置和可选的配对码，不带记录标题、标志和物件脚本。公开样例地标用内置画法，其他自定义物件使用模板。画面本身也可能透露生活细节，别替人转发。需要文字时，展开后由本人另选 `.local.json`。网页写下的新内容要在离开前点「保存小清单」。它只保存标题、物件和风景选择，原有的摘要、上下级和历史仍留在来源文件。下次可在网页里点「导入小清单」，或从已带上岛的物件旁「找回小清单」。用 `--input` 读取该清单也能保留起步风景。

两处共用 `camera`、`bike`、`dog`、`cat`、`tent`、`guitar`、`bookshelf`、`post`。海湾另有 `surfboard`，林谷另有 `mushrooms`。同一个物件可以带多条记录。未知物件先放信箱。风车、灯塔等预置风景没有个人来由。

## 已有完整的 Protocol Chaos 记忆

在本人要求使用事情库、助手能调用 `context_pack` 时，按下面四步做。方寸的命令有两种拿法。

- npm 上有的时候：`npx protocol-chaos-fangcun`，下面写的 `npx protocol-chaos-fangcun …` 直接用。
- 从 GitHub 拿：`git clone https://github.com/chaos-xxl/protocol-chaos`，再 `npm install --prefix protocol-chaos/fangcun/viewer`（只为第一次把画法打包，装 three.js 和 esbuild），以后把 `npx protocol-chaos-fangcun` 换成 `node protocol-chaos/fangcun/user/fangcun.mjs`。

## 一、导出快照（只读）

1. 用 Protocol Chaos 的 MCP 工具 `context_pack`，`limit` 给大一些（比如 500）；返回里有 `next` 就带上 `cursor` 接着取，直到没有 `next`。
2. 合成一份 JSON，每件事只留四个字段，存成 `~/.protocol-chaos/fangcun/snapshot.json`：

```json
{ "protocolVersion": "draft-0.2", "version": "<context_pack 返回的 version>", "exportedAt": "2026-12-07", "events": [ { "id": "evt_…", "title": "…", "state": "active", "parents": ["evt_…"] } ] }
```

默认省去进展、时间与原始对话。只有本人明确想在自己的网页查看近况时，才为有关的事情额外保留快照已有的 `progress.text`，没有的留空。不要自行编写近况或引语。整个过程对事情库只读。

## 二、跑命令

```
npx protocol-chaos-fangcun --open
```

在仓库里开发时是 `node fangcun/user/fangcun.mjs --open`。它先从快照长出世界（`grow.mjs`），再打出一个网页 `~/.protocol-chaos/fangcun/fangcun.html`，`--open` 会用默认浏览器打开。这个网页双击就能打开，不用联网、不用起服务，里面不带事情的标题。右上角「存图」存两张没有文字的分享卡（两倍、三倍）。

- 退出码 0 表示写好了，把网页的路径告诉用户。首次没有分组或调性，或只有海边或森林主题而没有物件时，先生成起步岛。没有物件入口的完整地形可以在水边读到这片风景的来由。如果提示补调性，可以先看现有风景。已在使用起步岛时，补齐层级后先加 `--preview-full` 另存预览。只有本人决定换景时才用 `--full`。
- 退出码 2：有顶层大事还没有调性，列在 `~/.protocol-chaos/fangcun/judgement.todo.json`。照第三节判断，并进 `judgement.json`，再跑一次。
- 退出码 1：快照或判断写错了，照提示改。

本人要求查看物件的来源时，加 `--explore`。只有同时需要近况时才加 `--summaries`。默认生成的网页和配套记录是两个文件，只有用户在网页里主动选择本次的 `.local.json` 后才显示事情。告诉用户两份文件的路径和「载入记录」「移除记录」入口。记录是本机明文，配对码只防拿错文件。使用 `--world` 时还须用 `--records` 指向这次生成所用的快照。仓库内的 `examples/preview.mjs` 只用于虚构样例。

从 0.7.0 开始，`--explore` 还会把最多三件与地上物件有关的 `dormant` 往事放进同一份本机记录。地面上正在做的事和往事须有直接上下级关系，或同属一个有效上级。没有符合条件的旧事，就只看岩洞和书房。沿用上面的四字段快照即可，无须为了排序补时间、推断沉寂时长或改动事情状态。

## 三、判断

写在 `~/.protocol-chaos/fangcun/judgement.json`：

```json
{
  "repositoryVersion": "<快照的 version>",
  "judgedBy": "<你的名字>",
  "tones": { "<顶层大事的 id>": "street", "<另一件>": null },
  "groups": { "<这件大事里件数最多那件的 id>": [ { "key": "work", "title": "职场", "events": ["<id>", "<id>"] } ] },
  "items": { "<事的 id>": ["laptop", { "kind": "landmark", "name": "lighthouse", "category": "tower", "color": "#CF7954" }] }
}
```

**tones（必填）。** 每件有下级的顶层事一个调性，选这件事最常发生的地方：

| 调性 | 什么样的事 |
|---|---|
| `street` 街角 | 工作、公司、店、学校、对外做的项目和作品 |
| `room` 室内房间 | 家、孩子、宠物、在家里做的事、家里的钱 |
| `snow_mountain` 雪山 | 滑雪、登山、出门旅行（地标站在山上） |
| `beach` 海边 | 海、潜水、冲浪、海岛 |
| `forest` 森林 | 徒步、露营、林间 |
| `meadow` 草地 | 花园、种菜、田野、公园 |
| `track` 运动场 | 跑步、球类、比赛、健身、减脂塑形 |

- 讲的是同一摊事的几件顶层事（比如出国旅行和国内旅行），给同一个调性，它们会合成一件大事。调性相同的顶层事总是合在一起再比大小，所以别把不相干的事硬归到同一个调性里去凑件数。
- 已经做完、很小、不该在世界里占地方的，写 `null`，算地面。
- 只有自己一件、没有下级的顶层事不用判断，算地面。

**groups（可选）。** 一件大事的下级是平铺的一堆单件事时（比如装修下面二十件收尾和维修），按讲的是什么分成两三处，每一处列几件事的 id（列一件就连同它的下级）。几件顶层事合成一件大事时，也可以把每件顶层事当一处，`groups` 的键用件数最多那件的 id。没列进去的事不单独占地方，物件归到最小的一处；写在顶层那件大事自己身上的物件，归到件数最多的一处。不给分法，就用件数最多的三个直接下级，合进来的别的顶层事各当一处。

**items（可选）。** 只给确实涉及那样东西的事，只能用这张词表：

- 屋里：`crib` 婴儿床、`toys` 玩具、`stroller` 推车、`cat` 猫、`dog` 狗、`guitar` 吉他、`laptop` 笔记本、`camera` 相机、`tripod` 三脚架、`espresso_machine` 咖啡机、`window_wall` 落地窗、`curtains` 窗帘、`tall_cabinets` 到顶的柜子、`bookshelf` 书架、`treadmill` 跑步机、`medals` 奖牌墙、`drawing_desk` 画桌、`ceiling_light` 吸顶灯、`network_cabinet` 网络机柜
- 楼里：`logo_sign` 公司标志、`mini_pc` 小主机、`tiny_cube` 小方寸
- 户外：`tent` 帐篷、`picnic` 野餐垫、`windmill` 风车、`palm` 棕榈、`surfboard` 冲浪板、`umbrella` 遮阳伞、`lounger` 躺椅、`bike` 自行车、`mushrooms` 蘑菇、`boat` 小船、`greenhouse` 温室、`rose_arch` 月季拱门、`vegetable_bed` 菜畦、`dive_gear` 潜水装备
- 地形的一部分：`track` 跑道、`finish_arch` 终点拱门、`ski_lift` 缆车，只在对应的地形里画得出来，画不出来的会报出来；`ski_mountain` 只写在滑雪的事情上，雪山上会下雪
- 地标：见下面

- 物件要有库里的依据：这件事讲的就是它，或者库里有别的事说明它在（比如有一件讲到家里的狗）。用户画像里有、库里没有的，不加。
- 公司标志写成 `{ "kind": "logo_sign", "brand": "<品牌>" }`，本机要有 `~/.protocol-chaos/fangcun/assets/logos/<品牌>.svg` 和 `<品牌>.json`（颜色）。
- 地标选去过或要去的、有辨识度的建筑或景物。每件大事一到三个，`name` 用英文蛇形名。尽量同时给出可选的类型 `category` 和主色 `color`，例如 `{ "kind": "landmark", "name": "lighthouse", "category": "tower", "color": "#CF7954" }`。
- 类型可选 `tower` 塔、`gate` 门、`temple` 庙、`bridge` 桥、`statue` 雕像、`hill` 山丘、`building` 楼、`ruin` 遗址。主色用六位十六进制色值（如 `#A45B42`）或内置材质名（如 `teal`）。省略主色时沿用模板配色。
- 要表现独有轮廓时，照 `ITEMS.md` 写 `user/items/<名字>.js`，用 `npx protocol-chaos-fangcun item <文件>` 检查。通过检查的物件优先。没有物件文件时按类型套模板，旧判断没写类型的地标依然用石碑。

**物件的来由。** 物件写在直接讲到它的事情下面。合并时会保留多条来由。想在一个地点优先看到某件小事，可以在 `judgement.json` 顶层写 `"highlights": { "上级的 id": "直接下级的 id" }`。只接受确有父子关系的记录，不会把旁边的事拼进来。

同类物件有明确区别时，可把字符串换成对象。没有依据的字段省略，沿用原画法。

- `{ "kind": "cat", "ref": "cat1", "label": "麦芽", "coat": "ginger" }`。两只不同的猫给不同的本机代号，反复提到同一只沿用同一代号。`label` 只出现在记录里。猫和狗的 `coat` 可选 `black`、`white`、`grey`、`tan`、`ginger`。
- 明确讲过自行车侧挂冲浪板时，把同一片地方的 `bike` 和 `surfboard` 都加上 `"rack": true`。有相邻空位时会把车和板摆在一起，两边仍可分别查看。
- 有婴儿房或卧室的户型，可以给窗帘写 `{ "kind": "curtains", "room": "nursery" }` 或 `"room": "bedroom"`。其他情况按房间和空位摆放。

## 四、以后再更新

`judgement.json` 一直留着。库变了，重新导快照、重跑：判断照 id 复用，只有新出现的顶层大事要补调性；新的事要不要摆东西，看它是不是改了这个人的生活。

`snapshot.json`、`judgement.json`、`world.auto.json`、`fangcun.html` 和可选的 `fangcun.local.json` 默认都只在 `~/.protocol-chaos/fangcun/`，不进仓库、不发出去，也不往用户的库里写任何东西。要分享，用「存图」存下来的分享卡，图上没有文字。
