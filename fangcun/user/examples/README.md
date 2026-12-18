# 虚构的人

换人时验证规则用。这里只有虚构的数据：不用真实的人名、公司名、品牌名、产品型号、平台名；城市、景点、公开的比赛可以用真名。

离线试用时，在仓库根目录运行 `node fangcun/user/examples/preview.mjs /tmp/fangcun-examples.html`。它只打包下面这些已标明虚构的人，个人导出走单独的命令。页面左上角换样例，右上角切换黏土和手绘。点「走近看看」，搜「水龙头」，能找到橘猫麦芽。

一个人一个目录：

- `life.md`：这个人的画像。第三人称，八百到一千二百字：年龄、城市、住处、职业和收入大概、家里有谁、一天怎么过、一年怎么过、钱怎么花、身体、朋友、在意什么、最近在烦什么、长期想要什么。开头一行是 `# <名字>，<一句话>`。
- `matters.json`：这个人的事情库，也就是他这一两年跟助手说过的长期的事。
- `world.json`：由 `node fangcun/user/derive.mjs <目录>` 从 `matters.json` 算出来，不手改。
- `user/items/<名字>.js`：地标物件，照 `../ITEMS.md` 写。

先有完整的生活，再有事情库。一个人不会只有一件事：跑马拉松的人也要上班、有家人、要还房贷、会生病。方寸把同调性的顶层大事合在一起，取件数最多的三种当骨架，所以事情的多少、分布和调性都要像真人。

## matters.json

一个数组，每件事一个对象：

```json
{ "id": "m001", "title": "2027 年 3 月东京马拉松", "state": "active", "parent": "m002", "progress": "签证材料交了", "tone": "track", "items": ["finish_arch", { "kind": "landmark", "name": "kaminarimon" }] }
```

- 一共 80 到 120 件。顶层大事五到八件，每件往下两三层；另有十来件零散的顶层小事（没有下级）。
- 生活重心那件（连同所有下级）占全部的 35% 到 55%，第二、第三件明显小一些。
- `title` 自己就能说清是什么；会有下一次的，带上时间或哪一个（「2026 年秋天搬去带阳台的房子」），不写「搬家」这种光秃秃的词。
- `state`：emerging、active、waiting、dormant、done、cancelled。大部分 active、waiting、dormant，有一些 done，少量 cancelled。
- `parent`：上级的 id，顶层是 null。
- `progress`：一句话，最近走到哪了，可以是空字符串。
- `tone`：只写在顶层大事上，选最像这件事发生的地方：
  - `street` 街角：工作、公司、店、学校
  - `room` 室内房间：家、孩子、宠物、在家里做的事
  - `snow_mountain` 雪山：滑雪、登山、高山
  - `beach` 海边：海、潜水、冲浪、海岛
  - `forest` 森林：徒步、露营、林间
  - `meadow` 草地：花园、种菜、田野、公园
  - `track` 运动场：跑步、球类、比赛、健身
- `items`：只写在确实涉及那样东西的事情上，每件事最多两样，只能用这张词表：
  - 屋里：`crib` 婴儿床、`toys` 玩具、`stroller` 推车、`cat` 猫、`dog` 狗、`guitar` 吉他、`laptop` 笔记本、`camera` 相机、`tripod` 三脚架、`espresso_machine` 咖啡机、`window_wall` 落地窗、`curtains` 窗帘、`tall_cabinets` 到顶的柜子、`bookshelf` 书架、`treadmill` 跑步机、`medals` 奖牌墙、`drawing_desk` 画桌、`ceiling_light` 吸顶灯
  - 户外：`tent` 帐篷、`picnic` 野餐垫、`windmill` 风车、`palm` 棕榈、`surfboard` 冲浪板、`umbrella` 遮阳伞、`lounger` 躺椅、`bike` 自行车、`mushrooms` 蘑菇、`boat` 小船、`greenhouse` 温室、`rose_arch` 月季拱门、`vegetable_bed` 菜畦、`track` 跑道、`finish_arch` 终点拱门、`ski_lift` 缆车、`dive_gear` 潜水装备、`ski_mountain`（只写在滑雪的事情上，雪山上会下雪）
  - 地标：去过或要去的、一眼认得出的建筑或景物，写成 `{ "kind": "landmark", "name": "英文蛇形名" }`。一个人一共一到三个，放在最大的三件大事下面。每个地标在 `user/items/` 下有一个物件文件，格子 3.4 米宽、2.6 米深（`footprint: [3.4, 2.6]`），高 2.5 到 5 米。

## 检查

JSON 能解析；id 唯一；parent 都指向存在的 id；没有环；最大的三件顶层大事各有至少三件直接下级；件数分布符合上面的要求；物件文件都过了 `node fangcun/user/a/cli.mjs item <文件> --ground grass`。
