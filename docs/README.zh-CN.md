<p align="center">
  <a href="https://chaos-xxl.github.io/protocol-chaos/?lang=zh">
    <picture>
      <source type="image/avif" srcset="https://raw.githubusercontent.com/chaos-xxl/protocol-chaos/main/docs/media/hero-zh.avif">
      <img src="https://raw.githubusercontent.com/chaos-xxl/protocol-chaos/main/docs/media/hero-zh.jpg" width="100%" alt="七个慢慢转动的小小三维世界：环湖、港口小镇、大雪山、田园、海岛、林谷、城里的一套，各自从一个虚构的人的事情长出来。第八块写着：下一个世界，可能由你来造。">
    </picture>
  </a>
</p>

<h1 align="center">方寸</h1>

<p align="center"><sub>建在 <a href="#下层protocol-chaos-保管事情">Protocol Chaos</a> 之上</sub></p>

<p align="center"><b>事情组成人，人长成一个世界。</b></p>

<p align="center">
  <a href="https://chaos-xxl.github.io/protocol-chaos/?lang=zh"><b>看世界动起来</b></a> ·
  <a href="#跑起来">跑起来</a> ·
  <a href="#怎么运作">怎么运作</a> ·
  <a href="#一起来做">一起来做</a> ·
  <a href="../README.md">English</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/protocol-chaos"><img alt="npm: protocol-chaos" src="https://img.shields.io/npm/v/protocol-chaos?label=protocol-chaos"></a>
  <a href="https://www.npmjs.com/package/protocol-chaos-fangcun"><img alt="npm: protocol-chaos-fangcun" src="https://img.shields.io/npm/v/protocol-chaos-fangcun?label=openworld"></a>
  <a href="../PROTOCOL.md"><img alt="Specification: draft 0.3" src="https://img.shields.io/badge/specification-draft%200.3-informational"></a>
  <a href="https://github.com/chaos-xxl/protocol-chaos/actions/workflows/test.yml"><img alt="Tests" src="https://github.com/chaos-xxl/protocol-chaos/actions/workflows/test.yml/badge.svg"></a>
  <a href="../LICENSE"><img alt="License: Apache 2.0" src="https://img.shields.io/badge/license-Apache_2.0-blue"></a>
</p>

平时把自己的事讲给 AI 助手听，方寸就把它们长成一个只属于你的小小三维世界（英文名 OpenWorld）。件数最多的那件事决定这是一个什么样的地方：山城、港口小镇、海岛、大雪山、田园、大屋、城里的一套、一圈跑道绕着的湖，或者林谷。另外两件改这个地方的一部分，大小跟着每件事装了多少。

这些事情由 **Protocol Chaos（混沌协议）** 保管，它是这个仓库里的开放记忆协议。你的助手（Claude Code、Codex、Hermes、Kiro 等）把你说的记进同一个由你掌握的库：按一件件事情存，保留原话，每次改动都有记录，所以换一个助手也能接着做。方寸读这个库的一份快照，把它画出来。世界是这个项目的上层，协议是它站着的那一层。

> [!IMPORTANT]
> **方寸还很早期，正在找做 3D 世界的人。** 产品定义、规则和路线已经想清楚，整条链路今天就能跑通：从你跟助手说的一句话，到屏幕上的一个世界。最需要帮忙的是世界本身：地形、水、光、材质、动画。[一起来做](#一起来做)
>
> 想以后也有一个自己的小世界，点页面上方的 ⭐ Star，之后的进展都能看到。

## 八个人，八个世界

[fangcun/user/examples/](../fangcun/user/examples/README.md) 里有八个虚构的人，上面是其中七个的世界。每人有一份生活小传和一百一十多件事，存成一个 Protocol Chaos 的库。没有一处是手摆的：同一套规则从每个人的库算出他的世界。下面挑三个，说说每一部分是从哪件事长出来的。点图片打开实时的世界。

<table>
<tr>
<td width="40%" valign="top"><a href="https://chaos-xxl.github.io/protocol-chaos/worlds/newmom.html"><img src="https://raw.githubusercontent.com/chaos-xxl/protocol-chaos/main/docs/media/worlds/newmom.jpg" width="100%" alt="一栋带院子的大屋，正面剖开，看得见六间屋。"></a></td>
<td valign="top">

**罗佳宁 · 大屋。** 产品设计师，女儿九个月大。

- **女儿汤圆，79 件。** 最大的这件让这里成了一栋带院子的大屋，正面整面剖开像娃娃屋，这件事的每一处一间屋。婴儿床在婴儿房，装修买的到顶柜子和窗帘在客厅，推车停在院子的小路边，玩具摊在草地的毯子上。
- **工作，14 件。** 旁边两栋楼，是件数最多的两处。
- **产后恢复，7 件。** 院子里一圈跑道。
- **地标也来自事情。** 熊猫是汤圆一岁那周全家要去的熊猫基地，那座楼阁在新家对面的望江楼公园。

</td>
</tr>
<tr>
<td width="40%" valign="top"><a href="https://chaos-xxl.github.io/protocol-chaos/worlds/cafe.html"><img src="https://raw.githubusercontent.com/chaos-xxl/protocol-chaos/main/docs/media/worlds/cafe.jpg" width="100%" alt="一座港口小镇：三栋楼沿石砌码头站成一排，前面的海里一块礁石上有座神庙。"></a></td>
<td valign="top">

**郑屿 · 港口小镇。** 开咖啡馆、自己烘豆，天亮先下海冲浪再开门。

- **咖啡馆，57 件。** 一座港口小镇：三栋楼沿码头站成一排，是咖啡馆件数最多的三处，一处一栋，楼层按每一处的件数。有咖啡机的那一处在海边步道上摆出桌椅和遮阳伞。
- **冲浪，16 件。** 海占了前面三分之一，剖面看得见水下，沙滩上有棕榈和冲浪板。
- **家，29 件。** 他和阿禾、橘猫麦芽住在店楼上：坡上一间剖开的小屋。
- **地标。** 礁石上的神庙是冲浪营那趟要去看日落的巴厘岛海神庙；后面的电视塔是上海，他正在那边看第二家店的铺面。

</td>
</tr>
<tr>
<td width="40%" valign="top"><a href="https://chaos-xxl.github.io/protocol-chaos/worlds/skier.html"><img src="https://raw.githubusercontent.com/chaos-xxl/protocol-chaos/main/docs/media/worlds/skier.jpg" width="100%" alt="一座大雪山，山上是松林和缆车，山脚有一片湖。"></a></td>
<td valign="top">

**隋峰 · 大雪山。** 在北京写结算系统，雪季的周末都在崇礼教人滑单板。

- **单板滑雪，50 件。** 一座 11 米高的大雪山，林子里两条雪道，一条缆车，吊椅会动。这件事里有滑雪，所以整座山都在下雪。
- **家，27 件。** 山脚一间剖开的木屋，摆着给爸妈翻新老房的到顶柜子和窗帘。
- **工作，18 件。** 山脚两栋写字楼，是件数最多的两处。
- **地标。** 跳台是他合租的雪季房阳台正对着的雪如意，教堂在爸妈家两条街外。

</td>
</tr>
</table>

<p align="center"><img src="https://raw.githubusercontent.com/chaos-xxl/protocol-chaos/main/docs/media/turn-family-house.jpg" width="100%" alt="大屋从正面、右面、背面、左面看。"></p>

<p align="center"><sub>大屋从正面、右面、背面、左面看。在<a href="https://chaos-xxl.github.io/protocol-chaos/?lang=zh">实时的页面</a>里拖动可以转，还能开环境声。</sub></p>

## 怎么运作

~~~mermaid
flowchart LR
  you(["你"]) -->|说起自己的事| agents["你的 AI 助手<br/>Claude Code · Codex<br/>Hermes · Kiro · …"]
  agents <-->|"通过 MCP<br/>读和记"| repo[("你的库<br/>事情 · 原话<br/>每一次改动")]
  repo -->|"只读快照"| world["方寸<br/>一个离线网页"]
~~~

### 下层：Protocol Chaos 保管事情

人们跟助手说起旅行、装修、换工作、孩子、训练计划。每件听起来都是一次性的，其实大多属于一件更大的事。Protocol Chaos 把它们存成**事情**（规范里叫 Event），放在用户自己掌握的一个库里，接进来的每个助手都能读、能补充、能把它们连起来。

- **一件事**有标题和状态、现在走到哪了，以及用自然语言写的目标、约束和计划。它可以属于更大的事，也可以指向涉及的人、地方和东西。
- **原话原样保存。** 助手自己推断的内容要标明依据，用户的纠正优先。
- **每次改动都是一条修订**，写明是哪个助手改的、依据的是哪句原话。助手用自己的名字写，不冒充用户；服务端不会自己合并、拆分或改动事情。
- **先回答，后记录。** 助手先回答你，再记下变化；整理的助手晚些把记下的原话整理进事情里。所以下一次对话，不管在同一个助手还是另一个，都从事情现在的样子接着来。
- **库属于你。** 它是你电脑上的一个文件，几台电脑共用时放在你自己的服务器上。Protocol Chaos 没有自己的服务。

任何 MCP 客户端都能接进来。[规范](../PROTOCOL.md)定义记录和操作，[兼容性测试](../conformance/README.md)检查任何服务端是否符合。

下面是罗佳宁的库的一部分，那栋大屋就是从它长出来的。每个数字是这件事连同它所有下级的件数。

~~~text
79  女儿汤圆（2026 年 3 月 3 日元宵节出生）
16  ├── 装修望江楼公园对面那套二手房，2027 年夏天搬进去
 9  ├── 汤圆的吃：母乳、冻奶和辅食
 8  ├── 家里的钱：房贷、房租和装修（每月光住就要 9,100）
 7  ├── 和婆婆住在一起（她 2026 年 3 月从南充来帮忙带汤圆）
 6  ├── 汤圆的睡眠：夜醒和睡眠训练
 6  ├── 汤圆的湿疹（两个月大起反反复复）
    └── …
14  在互联网公司做产品设计师（2019 年入职，2026 年 10 月产假后返岗）
 7  产后恢复（2026 年 3 月剖宫产）：盆底、腹直肌和腰
~~~

### 上层：方寸把它们画出来

方寸读取这棵树的一份快照，默认只取每件事的 id、标题、状态和上级。

1. **数件数。** 一件最上层的事算它自己加上所有下级；取消了的不算；讲同一种地方的几件最上层的事合在一起算。
2. **判断。** 由你自己的助手读这些标题，判断每件最上层的事属于哪种地方，每件事涉及什么东西：婴儿床、冲浪板、缆车、地标。判断写在快照旁边的一个文件里。方寸自己不调用任何模型。
3. **搭。** 最大的那件定地形，另外两件改它的一部分。大小跟着件数：一处一栋楼，楼层按那一处的件数；一处一间剖开的屋；山多高、田多宽。地标是你的助手写的小程序，方寸先检查再画（[ITEMS.md](../fangcun/user/ITEMS.md)）。
4. **打包。** JavaScript 算出形状和表面纹理，three.js r187 画出场景。风景版离线就能打开，里面不带事情的标题。

同一份数据每次长出来的世界都一样。用仓库源码生成时，可以[选择自己的查看方式](../fangcun/user/README.md#在本机看物件和事情的联系)。私人版打开就能读到标题，也可以把记录单独保管，每次打开网页时手动选择。`*.private.html` 和 `*.local.json` 都有明文记录，请勿转发。

| 最大的那件事讲的是 | 这个地方是 |
|---|---|
| 工作、店、工作室 | 山城；另外两件里有海边时，是港口小镇 |
| 海：潜水、冲浪、海岛 | 海岛 |
| 滑雪、登山、旅行 | 大雪山 |
| 花园、田地 | 田园 |
| 家，有孩子或狗 | 带院子的大屋 |
| 家，没有孩子也没有狗 | 城里一栋旧公寓楼里的一套 |
| 跑步和其他运动 | 一圈跑道绕着的湖 |
| 森林：徒步、露营 | 林谷 |

完整规则（包括另外两件在每种地方变成什么）在 [COMPOSE.md](../fangcun/user/COMPOSE.md)。

## 跑起来

### 在自己电脑上看这八个世界

不用账号、不用 API，要 Node.js 20 以上。

~~~sh
git clone https://github.com/chaos-xxl/protocol-chaos
cd protocol-chaos
npm install --prefix fangcun/viewer
node fangcun/user/serve.mjs
~~~

**海边这家咖啡馆为什么九点才开门？** 启动本地服务后，打开 `http://127.0.0.1:5176/b/?world=cafe&style=paper`。鼠标停在咖啡馆的红点上看提示，点一下，店主的故事就写在画面旁边。切到「黏土」再切回「手绘」，可以在同一个角度看两种画法。

拖动旋转，双击回正面，点「沉浸」隐藏圆点和图注。[更多样例和操作](../fangcun/README.md#中文)。

### 你自己的世界

1. **把你的助手接到同一个库。** 需要 macOS 或 Linux、Node.js 20 以上：

   ~~~sh
   npx protocol-chaos init
   ~~~

   安装器找出这台电脑上已有的助手，把你选的接进来。已适配 Claude Code、Codex、DeepSeek Harness、Hermes、Kiro、Cursor、OpenCode、OpenClaw、Claude Desktop、GitHub Copilot 和 Pi；也可以导入它们已有的记忆文件，先列出要读什么，你同意了才导。详见[接入说明](../server/README.md#installer)。

   用 Claude Code、Codex 或 GitHub Copilot CLI 的话，也可以改装插件。它带来同一个服务器、一份写着使用约定的技能，还会在每次会话第一次回答之前，把你未完结的事列成一张图交给模型（[integrations/agent-plugin](../integrations/agent-plugin/README.md)）。在 Claude Code 里：
   ~~~text
   /plugin marketplace add chaos-xxl/protocol-chaos
   /plugin install protocol-chaos@protocol-chaos
   ~~~
2. **像平时一样聊。** 计划、旅行、工作、家里的事，说到了就会成为一件件事情。
3. **说一句「看看我的小世界」。** 把下面这份说明交给一个能在你电脑上跑命令的助手：

   ~~~text
   https://github.com/chaos-xxl/protocol-chaos/blob/main/fangcun/user/JUDGE.md
   ~~~

   告诉助手哪些标题可以保存在本机。在源码仓库运行 `node fangcun/user/fangcun.mjs --private`，打开 **`fangcun.private.html`** 就能读到自己的事。想分享时，先检查画面，再选「存图」或不含记录的 `fangcun.html`。如果已装版本的 `guide` 里没有 `--private`，可先用 `--explore`，在网页里选择配套记录。

## 现在走到哪了

| | 已经能用 | 还没有 |
|---|---|---|
| **方寸主线源码** | 九种地方，八个虚构样例，自己的世界可以打成一个离线网页。能切换黏土和手绘，走进屋里，点开物件读背后的故事。 | 继续在手机真机、Safari、Firefox 和 Windows 上验证。 |
| **Protocol Chaos draft 0.3** | 规范、89 项兼容性检查、参考服务端（npm 上是 0.3.1），以及一个只看规范写出来的 Python 实现，两个实现都通过全部检查。十一个助手的安装和卸载都有测试。 | 大多数助手的真实会话记录：Hermes 有，DeepSeek Harness 有一部分。删除、多人共有的事情、跨应用认出同一个人。 |

[状态页](status.md)逐个列了每个助手、它的模型看到什么，以及怎么用十分钟验证它。

## 一起来做

方寸刚刚起步。它是什么、世界遵守哪些规则、接下来往哪走，我已经想清楚了，也会一直推下去。现在最需要的是做 3D 世界的人：技术美术、图形程序员、独立游戏开发者，或者只是喜欢做好看小世界的民间大神。如果你是，诚邀你一起来做。

—— Chaos（[@chaos-xxl](https://github.com/chaos-xxl)）

**最需要帮忙的地方**

| 方向 | 需要什么 |
|---|---|
| **地形和水** | 更自然的山、坡、溪和瀑布；海的剖面 |
| **光、材质和画面风格** | 让黏土的光影更柔和，镜头移动时手绘线条更稳定 |
| **动画** | 风、水、鸟和镜头，做成固定的循环，不表达进度 |
| **物件库** | 六十多种程序化的楼、树、家具和地标；越多越好，越精致越好 |
| **手机和交互** | 提升手机缩放的流畅度，让小物件更容易点中，加入拍照模式 |

**从哪下手。** 先把八个世界跑起来，挑一个从四个方向看（`?az=0`、`90`、`180`、`270`）。最让你难受的那一处就是很好的起点；也可以直接挑一个 [good first issue](https://github.com/chaos-xxl/protocol-chaos/labels/good%20first%20issue)。代码是普通的 JavaScript，运行时只用 three.js：每种地形一个文件，在 [fangcun/user/core/land/](../fangcun/user/core/land/)（山城在 [core/place/](../fangcun/user/core/place/)）；物件在 [library.js](../fangcun/user/core/library.js)；渲染、动画和声音在 [fangcun/user/b/](../fangcun/user/b/)。提 PR 前，把八个人从四个方向看一遍，保持 60 帧，只用虚构的数据。

**协议这边也欢迎帮忙。** 真实使用里协议不够用的案例；其他语言的实现（兼容性测试会告诉你写对了没有）；给更多助手做安装适配（每个助手是 [server/install.mjs](../server/install.mjs) 里的一个对象）；你常用的助手的真实会话验证。

**在哪聊。** 问题和想法去 [Discussions](https://github.com/chaos-xxl/protocol-chaos/discussions)，bug 和提案去 [issues](https://github.com/chaos-xxl/protocol-chaos/issues)，安全问题按 [SECURITY.md](../SECURITY.md) 私下报告。改动怎么决定，见 [CONTRIBUTING.md](../CONTRIBUTING.md)（英文）。

## Protocol Chaos 详解

**Connected plans. Shared memory. Yours to keep.** 一份开放的记忆协议，也是可以直接运行的 MCP 服务端。这一部分写给想单独用这个库、在它上面做产品，或者自己实现它的人。服务端也登记在 [Glama](https://glama.ai/mcp/servers/chaos-xxl/protocol-chaos) 上，可以在那里看它提供的工具。

### 单独用记忆

装好 `npx protocol-chaos init` 以后：

1. **跟一个助手说一件长期的事。** 例如：“我想学街头摄影，不过只能周末去。”
2. **开一个新对话接着聊。** 在同一个助手或另一个接入的助手里，问自己之前说过摄影什么。
3. **改一次条件**，再确认下一次对话读到的是新的安排。

安装器可以选一个已接入的助手，在后台整理新记下的原话；没有可用的后台助手时，会提示当前助手在对话中更新事情。Hermes 用它自己的[插件](../integrations/hermes/protocol-chaos/README.md)整理。详见[后台整理](../server/README.md#organizing-in-the-background)。

用 <code>npx protocol-chaos doctor</code> 检查连接，用 <code>npx protocol-chaos uninstall</code> 撤销安装配置；事情库保留。另见[你的数据](#你的数据)。

<details>
<summary>手动配置 MCP 与跨设备使用</summary>

想手动接，就把参考服务端加到助手里，名字用 `protocol_chaos`：

- **Claude Code：**

  ```sh
  claude mcp add --scope user protocol_chaos -- npx -y protocol-chaos@0.3
  ```

- **Codex**，写在 `~/.codex/config.toml` 里：

  ```toml
  [mcp_servers.protocol_chaos]
  command = "npx"
  args = ["-y", "protocol-chaos@0.3"]
  ```

- **Claude Desktop、Cursor、Kiro** 等用 JSON 配置的客户端（`claude_desktop_config.json`、`~/.cursor/mcp.json`、`~/.kiro/settings/mcp.json`）：

  ```json
  { "mcpServers": { "protocol_chaos": { "command": "npx", "args": ["-y", "protocol-chaos@0.3"] } } }
  ```

多台电脑上的助手共用时，通过 HTTP 运行服务端，给每个助手单独的令牌：见[远程接入](../server/README.md#remote)。

手动配置时也应装上[常驻指引](agent-guide.md#server-instructions)，让助手知道什么时候读、什么时候记。<code>init</code> 会为支持的客户端配置这些指引。

</details>

### 给 Personal Agent 开发者

Personal Agent 要先持续掌握用户正在推进的事情，才能决定首页呈现什么、回答引用什么。一个长期目标、它下面的具体计划、刚发生的一次变化，含义各不相同，即使都能装进一张卡片。Protocol Chaos 为这些内容提供可以持续维护的结构：每件事有身份、当前状态、目标和约束、所属的更大事情，以及原话与修订记录。

方寸就是从这些记录长出来的一种视图。计划页、每日摘要、按最新约束回答某一件事，也可以从同一份记录长出来。展示什么、怎样排序、如何解释出现的理由，由你的产品决定。

从 <code>context_pack</code> 返回的目录开始，用 <code>event_get_protocol</code> 读取所需事情，用 <code>event_note</code> 记下新的原话。[接入指引](agent-guide.md)说明怎样维护。

### 协议定义了什么

| 部分 | 是什么 |
|---|---|
| **事情（Event）** | 一件事：标题、状态、进展；用自然语言写的目标、约束、计划；涉及的人、地方和东西；以及它属于哪件更大的事。 |
| **原话（Account）** | 一件事所依据的用户原话，原样保存，永不修改。 |
| **实体（Entity）** | 用户提到的人、动物、东西和地方，包括用户本人，每条陈述只说一件事。 |
| **修订（Revision）** | 每一次改动，写明是谁改的、依据的是哪句原话。 |
| **授权（Grant）** | 每个助手能读、写、送达、导出或管理什么，多长时间，哪些动作需要用户亲口说。 |
| **读取记录（Use）** | 每一次带出内容的回应：哪个助手、哪些事情和引用、读的是哪个版本。从不存原话。 |
| **待办（Task）** | 一个带时间的单独待办动作，在用户的话让它成为一件事之前，和事情分开存。 |
| **写入规则** | 什么该记、什么不该记，让往同一个库里写的每个助手做法一致。 |
| **级别** | Core，以及可选的实体、授权、追溯、待办、搜索、同步、撤销和远程。 |

客户端怎么判断一段对话涉及哪些事、怎么排序、什么时候整理，由客户端自己决定。完整规则见 **[PROTOCOL.md](../PROTOCOL.md)**（英文）。

### 实现这份协议

1. 读 [PROTOCOL.md](../PROTOCOL.md)，先做 Core 级别（§12）。
2. 把各项操作做成 MCP 工具（§9.1）：一台电脑用 stdio；几台电脑共用一个库时，用 streamable HTTP，每个客户端一个凭证（§9.2）。
3. 测你的服务端，不管它用什么语言写，也不用克隆仓库：

   ```sh
   npx -y -p protocol-chaos@0.3 protocol-chaos-conformance --stdio "node my-server.js --data {tmp}"
   ```

   套件每启动一个服务端，`{tmp}` 就换成一个新的空目录。测试会写数据，所以库不是空的就拒绝运行。

规范的目标是光看它就够写出实现，不用去读参考服务端的代码。

### 你的数据

- 参考服务端默认把事情库保存在 <code>~/.protocol-chaos/repository.json</code>。它属于你，可以导出、搬到另一个合格的服务端（§8.6）。
- 参考服务端把库存在它所在电脑上的一个文件里。混沌协议没有自己的服务器，参考服务端也不往任何这类服务器发东西。会离开这台电脑的只有两样，都是发给你接上的某个 Agent 的模型、经由那个 Agent 的服务商：`init` 设了整理的助手时，正在整理的那件事和它最近的原话；你同意导入时，导入读到的记忆文件的文字（密钥、令牌和长串数字会先遮掉）。用 HTTP 运行时，它只应答持有你发的令牌的助手。
- 助手只能读它的授权允许的内容，库的主人可以随时收回授权（§8.7）。每一次带出内容的回应都会记成一条读取记录，写明是哪个助手、哪些事情和引用、读的是哪个版本（§8.8），所以主人可以查一个人或一件事被拿去做了什么。没有授权和追溯这两个级别的服务端什么都能读、什么都不记；只接入你愿意把全部内容交给它的助手。助手读到的内容会进入它的模型上下文，由它的服务商处理。
- 助手被要求永远不记录密码、令牌和证件号码（§7）。
- 方寸读的是你电脑上的快照，网页也只写在你电脑上。不上传任何东西，也不往库里写。

### 协议接下来

- 真实会话验证记录、整理和读取，一次一个宿主，结果记在[状态页](status.md)。
- `init` 接更多的 Agent，每次几家：下一批是 Antigravity、Devin Desktop 和 Devin CLI、Cline、Kilo Code、Gemini CLI。
- 跨应用自动认出同一个人（§13）。
- 删除或遗忘内容，以及它和读取记录怎么配合（§13）。
- 多人共有的事情（§13）。

每个版本的变化见[更新记录](../CHANGELOG.md)。

## 常见问题

**方寸会把我的事发到别处吗？** 不会。它读你电脑上的快照，网页也写在你电脑上。判断是你自己的助手做的，所以它读到的标题会发给那个助手的模型服务商，和它读到的其他内容一样。

**要装 Blender、要 GPU 服务或者 API 吗？** 不用。世界由 JavaScript 算出来，在浏览器里用 three.js 画。

**只想安静地看一会儿？** 点「沉浸」就能隐藏圆点和图注。世界里没有倒计时，也没有进度条。

**只用一个助手可以吗？** 可以。同一个助手的新对话能接着用已有的事情；接入更多助手以后，它们共用这些记录，世界也从所有记录长出来。

**AI 账号失效了怎么办？** 已经存在库里的事情还在你的电脑或服务器上，可以交给另一个兼容的助手继续用，也可以迁到另一个合格的实现。没存进库的聊天记录不在这个范围内。

**哪些助手能用？** 任何 MCP 客户端。`init` 能直接装上面列的十一个；用 HTTP（远程级别）运行时，其他电脑上的助手、能连到你服务器的云端助手，也能共用同一个库。

**我的数据在哪？** 库存在你运行服务端的地方；助手读取、后台整理处理的内容，可能会发给相应助手的模型服务商。见[你的数据](#你的数据)。

## 仓库里有什么

| 路径 | |
|---|---|
| [fangcun/](../fangcun/README.md) | 方寸（OpenWorld）：从库里长出一个小小的三维世界，打成一个离线就能打开的网页。给助手的说明是 [JUDGE.md](../fangcun/user/JUDGE.md)，规则在 [COMPOSE.md](../fangcun/user/COMPOSE.md)。 |
| [PROTOCOL.md](../PROTOCOL.md) | 规范，有约束力。 |
| [conformance/](../conformance/README.md) | 兼容性测试，通过 MCP 检查任何服务端。 |
| [server/](../server/README.md) | 参考服务端，从 Core 到远程全部级别都支持：一台电脑上用 stdio，几台电脑共用时用 HTTP。 |
| [implementations/python/](../implementations/python/README.md) | 第二个实现，用 Python 写，作者没读过参考服务端、只看规范，附有规范里写得含糊的地方。 |
| [docs/agent-guide.md](agent-guide.md) | 助手怎么用好一个库：先回答，后记录，晚点整理。不是规范。 |
| [docs/cases-draft-0.3.md](cases-draft-0.3.md) | draft 0.3 的六十个案例（授权、读取记录、待办、上下级强弱、实体链接和边界情况）以及协议期望的做法。不是规范。 |
| [integrations/hermes/](../integrations/hermes/protocol-chaos/README.md) | [Hermes Agent](https://github.com/NousResearch/hermes-agent) 的插件：会话概览、后台记录与整理，以及可选的逐轮上下文选择。 |

## 关于

方寸和混沌协议由薛星龙（[@chaos-xxl](https://github.com/chaos-xxl)）创建，是混沌系列的一员，另一个是 Doctor Chaos。采用 [Apache License 2.0](../LICENSE) 许可。方寸用 [three.js](https://threejs.org)（MIT）来画。

方寸手绘模式的描边、排线、水面笔触和纸纹改编自 [Little City 的渲染代码](https://github.com/yaoderek/littlecity.io/tree/687cfec8f49414cb1d8a67d303015a98129e5aed/src/render)。感谢 [Derek Yao](https://github.com/yaoderek) 和 [Little City](https://littlecity.io/) 的贡献者以 [MIT 许可](../fangcun/user/NOTICE#L49-L75) 公开这些代码。
