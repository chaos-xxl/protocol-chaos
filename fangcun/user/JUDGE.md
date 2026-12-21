# 让方寸从用户的事情库长出来：给助手的说明

用户想看自己的方寸时，先弄清这次愿意给出哪些事。方寸只读本机文件，结果保留在本机，不会写回用户的库。

「方寸」是这个东西的名字，英文名 OpenWorld，用户多半不这么叫。他们会说「看看我的小世界」「我的世界」「我的空间」「我的小天地」，英文 "show me my world" "my little world" "my OpenWorld"，日文「わたしの箱庭」「私の世界」。在连着 Protocol Chaos 的对话里，这些说的都是方寸；用户明说的是游戏《我的世界》（Minecraft）的除外。

## 本人看与分享

先区分这次要交付的文件。本人同意在本机网页里保留所选标题时，用 `--private`，把生成的 **`*.private.html`** 交给本人。打开和重开都能读到标题，无需再选记录。提前说明文件含未加密的文字，别转发。只有本人明确要求展示近况且来源已有相关文字时才加 `--summaries`。本人希望看到事情经过时，按第一节选取获准的图注，用 `--captions` 带入。两项可以同时使用。用户只要风景时不带这些参数，交付不带记录的 `*.html` 或「存图」得到的图片。

先用这次实际运行的命令查看 `guide`，例如 `npx protocol-chaos-fangcun guide` 或 `node fangcun/user/fangcun.mjs guide`。不要只看版本号。只有说明列出 `--private` 时才用它，旧版可能忽略未知参数。本人需要立即查看时再加 `--open`，其余情况直接给文件链接。单独的 `--open` 只负责打开页面，不会带入记录。

本人想分开保管时用 `--explore`。npm 0.7.0 支持 `--explore`，但没有私人网页。用这个版本时，先选本机私人目录下未用过的完整输出路径，运行 `npx protocol-chaos-fangcun --explore --out <新网页路径> --open`，告诉本人怎样载入同名 `.local.json`。若需要打开就能读的私人版，请改用支持 `--private` 的源码。不要把风景网页当成私人版交付。

## 先从一件事开始

只想看看风景时，在仓库用 `node fangcun/user/fangcun.mjs --first --open`。默认是一座海湾，喜欢树林可加 `--theme forest`。两座预置风景分开写到 `fangcun.bay.html` 和 `fangcun.forest.html`，不读取既有快照或判断文件。命令需要 Node.js 20 或更高版本，下面的新参数以本地源码为准。

只有一句话或几件零散的小事时，先把本人允许带走的短标题存为本机文件，例如 `notes.json`。不同助手都可以输出这一小份，不要求安装 MCP，也无需导出完整历史。

```json
{"notes":[{"id":"sunrise","title":"周六带相机去拍日出","item":"camera"},{"id":"letter","title":"给朋友回一封信"}]}
```

本人查看时运行 `node fangcun/user/fangcun.mjs --input notes.json --private`，交付 `fangcun.first.private.html`。同时生成的 `fangcun.first.html` 只带风景。没有给出物件的记录去信箱。保留每一件事的稳定编号，用原话，只有明确对应时才写物件。来源不完整或权限失效时不要拿空数组冒充读取成功。

用户希望把这座岛放到桌面时，加 `--desktop` 另存同名 `.island`，在方寸小岛里选择它。文件含地形、物件、位置和可选的配对码，不带记录标题、标志和物件脚本。公开样例地标用内置画法，其他自定义物件使用模板。画面本身也可能透露生活细节，别替人转发。桌角也需要文字时，生成时加 `--explore`，展开后由本人另选配套的 `.local.json`。网页写下的新内容要在离开前点「保存小清单」。它只保存标题、物件和风景选择，原有的摘要、上下级和历史仍留在来源文件。下次可在网页里点「导入小清单」，或从已带上岛的物件旁「找回小清单」。用 `--input` 读取该清单也能保留起步风景。

两处共用 `camera`、`bike`、`dog`、`cat`、`tent`、`guitar`、`bookshelf`、`post`。海湾另有 `surfboard`，林谷另有 `mushrooms`。同一个物件可以带多条记录。未知物件先放信箱。风车、灯塔等预置风景没有个人来由。

## 已有完整的 Protocol Chaos 记忆

在本人要求使用事情库、助手能调用 `context_pack` 时，按下面四步做。方寸的命令有两种拿法。

- npm 上有的时候：`npx protocol-chaos-fangcun`，下面写的 `npx protocol-chaos-fangcun …` 直接用。
- 从 GitHub 拿：`git clone https://github.com/chaos-xxl/protocol-chaos`，再 `npm install --prefix protocol-chaos/fangcun/viewer`（只为第一次把画法打包，装 three.js 和 esbuild），以后把 `npx protocol-chaos-fangcun` 换成 `node protocol-chaos/fangcun/user/fangcun.mjs`。

## 一、导出快照（只读）

1. 用 Protocol Chaos 的 MCP 工具 `context_pack`，`limit` 给大一些（比如 500）；返回里有 `next` 就带上 `cursor` 接着取，直到没有 `next`。
2. 合成一份 JSON，每件事默认只留四个字段，存成 `~/.protocol-chaos/fangcun/snapshot.json`：

```json
{ "protocolVersion": "draft-0.2", "version": "<context_pack 返回的 version>", "exportedAt": "2026-12-07", "events": [ { "id": "evt_…", "title": "…", "state": "active", "parents": ["evt_…"] } ] }
```

默认省去进展、时间与原始对话。只有本人明确想在自己的网页查看近况时，才为有关的事情额外保留快照已有的 `progress.text`，没有的留空。不要自行编写近况或引语。整个过程对事情库只读。

**让图注讲清为什么。** 当本人希望看见已有细节，先选好能走近的地点和地下往事。目录里没写近况，不代表没有细节。优先检查只有标题的物件和本人提到的地标，按对应编号调用 `event_get_protocol`。从本人允许展示的计划、目标或原有图注里选一两句，核对时间和是否已发生，写入本次快照中那条记录的 `caption`。不要把计划写成已完成的经历，也不要把整份事实、对话、私人路径或账号打包进去。只有标题时保留标题即可。

例如一座灯塔代表海边之行，记录只提到计划去海边拍日出。可以写 `"caption": "当时你想带上旧相机，去海边等日出。岛上的灯塔代表那趟计划。"`，前提是相机、日出和行程都有来处。不能凭模型断定本人去过这座灯塔。用 `--private --captions` 或 `--explore --captions` 输出所选文字。`--summaries` 单独使用时只带近况。起步清单同样支持 `caption`。

## 二、生成并核对

从仓库根目录运行，已安装支持此功能的版本时也可以用 `npx protocol-chaos-fangcun` 代替 `node fangcun/user/fangcun.mjs`。

```sh
node fangcun/user/fangcun.mjs --private
```

默认位置是 `~/.protocol-chaos/fangcun/`。把 `fangcun.private.html` 作为本人入口。需要立即查看时，`--private --open` 会打开这一份。`fangcun.html` 只带风景。封面和个人地标也可能透露身份，分享前请本人检查。

- **核对结果。** 看命令返回的地上地点数、地下往事数和去重后的近况数，确认本人文件实际生成。首屏应能看到与物件相符的第一条记录，并能走到它的出处。若只有共同背景，先核对有无更具体的直接来源。地上为零时不要说「已经能读到你的事」。地下为零就说明没有找到可以连起来的旧事。图注与近况分别统计。注意「首条记录只有标题」的数量，不能只看地点总数。若本人希望看详情，用一处只有计划的地标和一处地下往事实测，搜内容里的词，检查首屏正文与返回位置。
- 退出码 0 表示已写入。首次缺调性、只有零散记录，或只有海边或森林主题且未指定物件时，可先看起步岛。补齐层级后先加 `--preview-full` 另存预览。只有本人决定换景时才用 `--full`。
- 退出码 2 表示还缺判断。按 `judgement.todo.json` 补齐第三节里的内容，重跑同一条命令。
- 退出码 3 表示没有可核对的记录。检查来源是否完整、世界与快照是否配套、物件是否摆出并有对应记录。确实为空时只会有起步风景。读取失败或权限不明时不要用空文件覆盖已有结果。
- 退出码 1 表示输入、权限或写入有问题，按提示处理。

**分开保管。** `--explore` 会生成 `fangcun.html` 和 `fangcun.local.json`。告诉本人两份文件的位置。网页上点「载入记录」，选择一起生成的文件。离开或移除后需重新选择。配对码只防拿错文件。配套记录含明文，不能转发。若还需要可反复打开的私人版，两个选项可并用。指定 `--world` 时，须用 `--records` 指向同一次生成的快照。仓库里的 `examples/preview.mjs` 仅供有预设导览的虚构样例使用。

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

**点到哪件物品，就先读它自己的来由。** 把物件写在直接提到它的那件事下面。同一物件合并后保留多条来由。地点可以用 `"highlights": { "上级的 id": "直属下级的 id" }` 指定重点。地点的重点不会替换机柜、相机、地标等物件自己的首条记录。

旧判断若把狗和相机都放在「搬家」这件事下，而记录里确实有对应的小事，可用 `detail` 选一条有效的直属下级，物件不用换位置。没有依据就保留共同背景，别为填满画面编故事。下面的代号只用于说明，实际要用本次快照里的完整编号。

```json
{
  "items": {
    "home": [
      { "kind": "dog", "detail": "pet" },
      { "kind": "camera", "detail": "photo" }
    ]
  },
  "keepsakes": [{ "from": "photo", "to": "old-album" }]
}
```

**岛下往事。** 选最多三组让本人读得懂的联系，写入 `judgement.json` 的 `keepsakes`，同时填入本次快照的 `repositoryVersion`。`from` 须是地上实际可读的 `active` 记录，`to` 须为 `dormant`。两件事应有直接上下级关系，或同属一个有效上级。若指定 `via`，它必须是本人允许展示标题的中间记录。可以连接隔一层的祖孙，也可以从同一大事中的另一条记录走到它的直属旧事。只带这条中间记录的标题，不带它的近况。页面根据核实过的关系说明来由。只选端点，不自写提问、对白或用户没说过的话。失效的选择会被跳过，剩余位置自动从直接有关的记录中寻找。本人读记录时，只有能核对来由的地点才可走近。个人世界里的具体角色、专属物件和地下房间都要有来源。没有关联就不放，不要靠隐藏圆点、改写介绍或找一条无关记录来填空。狐狸和它的巢穴只属于虚构导览。私人版按能核对的往事数量开洞，没往事就保留连续岩壁。溪水、树木和飞鸟等环境仍随地形生成。无需补时间、推断搁置时长或改动事情状态。

同类物件有明确区别时，可把字符串换成对象。没有依据的字段省略，沿用原画法。

- `{ "kind": "cat", "ref": "cat1", "label": "麦芽", "coat": "ginger" }`。两只不同的猫给不同的本机代号，反复提到同一只沿用同一代号。`label` 只出现在记录里。猫和狗的 `coat` 可选 `black`、`white`、`grey`、`tan`、`ginger`。
- 明确讲过自行车侧挂冲浪板时，把同一片地方的 `bike` 和 `surfboard` 都加上 `"rack": true`。有相邻空位时会把车和板摆在一起，两边仍可分别查看。
- 有婴儿房或卧室的户型，可以给窗帘写 `{ "kind": "curtains", "room": "nursery" }` 或 `"room": "bedroom"`。其他情况按房间和空位摆放。

## 四、以后再更新

`judgement.json` 一直留着。库变了，重新导快照，按 id 复用判断，只有新出现的顶层大事要补调性。重导前核对同一来源上一版的图注，保留仍然获准且有事实依据的细节。记录撤回或不再匹配时，连同旧图注一起移除。不要按照地标、物件名或摆放位置跨记录搬运文字。

同名更新要带齐本人仍然需要的 `--private`、`--explore` 及获准的文字选项。漏选上一版的输出方式时，新版会在重新生成前退出，保留原来的成套文件。要另存风景或保留上一版，用 `--out` 指向本机私人目录下未用过的网页路径。只有本人明确要移除本次未选的配套副本时才用 `--remove-unselected`，不要为了解除提示自行添加。

`snapshot.json`、`judgement.json`、`world.auto.json`、`fangcun.html` 和可选的 `fangcun.private.html`、`fangcun.local.json` 默认都只在 `~/.protocol-chaos/fangcun/`，不进仓库、不发出去，也不往用户的库里写任何东西。要分享，用「存图」存下来的分享卡，图上没有文字。
