# Protocol Chaos

<a name="protocol-chaos-混沌协议"></a>

混沌协议是开源的 AI 记忆协议和 MCP 服务。你保管自己的记忆库，决定哪些助手能用它。

**跨助手协作**　授权两个助手访问同一个库，Claude&nbsp;Code 就能读到 Codex 记下的进展。

**按事情组织**　一趟旅行对应一条记录。哪怕分十次聊，预算和行程也能记在一起。

**记录原话**&emsp;&emsp;原话逐字保留，助手的推断单独标注。改动都有据可查。

<a href="https://chaos-xxl.github.io/protocol-chaos/memory/?lang=zh#demo">
  <picture>
    <source media="(max-width: 700px)" srcset="media/memory-zh-narrow.webp">
    <img src="media/memory-zh.webp" alt="模拟交接。Codex 记下周六拍照和带老相机的要求，Claude Code 只把日期改到周日。两条原话都保存在这件事里。">
  </picture>
</a>

**[体验一次交接 →](https://chaos-xxl.github.io/protocol-chaos/memory/?lang=zh#demo)** · [接入](#接入助手) · [规范](../PROTOCOL.md) · [English](../README.md)

<a name="方寸"></a>

来找小岛？[方寸 OpenWorld 的独立仓库](https://github.com/chaos-xxl/openworld/blob/main/docs/README.zh-CN.md)

## 一次改期

这是一次模拟交接。你在 Codex 里说要带相机去海边给爸妈拍照，后来只在 Claude&nbsp;Code 里提了改期。两条原话都记在同一件事里。

**如果 Codex 还拿着旧版本，能把日期写回周六吗？**

服务端检查版本，拒绝这次写入，并返回 `VERSION_CONFLICT`。重新打开同一件事，能读到周日的安排、相机和两句原话。

用 Git 和 Node.js 20+ [在本地跑一次](../examples/reschedule.mjs)。脚本用两个 MCP 客户端模拟交接，再开一个会话核对结果。运行时只用临时空库，无需启动 Codex、Claude&nbsp;Code 或调用模型。

~~~sh
git clone https://github.com/chaos-xxl/protocol-chaos.git
cd protocol-chaos
npm ci --ignore-scripts
node examples/reschedule.mjs
~~~

这个实验验证存储层怎样处理修改。助手能否识别出改期、下次能否找对相关记录，属于[另外一组评测](../eval/matters/README.md)。

<a name="protocol-chaos-详解"></a>
<a name="下层protocol-chaos-保管事情"></a>
<a name="给-personal-agent-开发者"></a>
<a name="协议定义了什么"></a>

## 一件事怎样记下去

- **Event · 事情**　两位助手用同一个编号找到这次合影。它可以是「全家海边旅行」的一部分。

- **Account · 原话**　最初说要带相机，后来只说改期。两次说的话逐条保留，更新计划不会改写它们。

- **Revision · 修改记录**　每次修改都记下是哪位助手、依据哪句原话、改了哪些字段。

| 你要解决的问题 | 协议里的约定 | 可核对的实现 |
| --- | --- | --- |
| 新开对话，从哪里接着做 | [先看目录，再读相关事项](../PROTOCOL.md#81-core) | [会话概览](../server/overview.mjs) |
| 怎么保护已经改过的安排 | [结构化修改检查版本](../PROTOCOL.md#52-versions) | [冲突测试](../conformance/tests/core.mjs) |
| 怎么限定访问、核对使用记录 | [授权](../PROTOCOL.md#87-authorization)和[追踪](../PROTOCOL.md#88-trace) | [服务端工具](../server/README.md#tool-groups) |
| 换个实现能否继续用 | [导出与导入](../PROTOCOL.md#86-export-and-import) | [Node → Python → Node 往返测试](../server/test/portability.test.mjs) |

<a name="单独用记忆"></a>

## 接入助手

在 macOS 或 Linux 上使用 Node.js 20+，先预演安装。检查将接入哪些助手、是否导入已有记忆、是否启用后台整理。确认后再去掉 `--dry-run`。

~~~sh
npx protocol-chaos init --dry-run
~~~

若只接入 Codex，且暂不导入旧记忆或开启后台整理，可以这样预演。

~~~sh
npx protocol-chaos init --only codex --organizer none --no-import --dry-run
~~~

把 `codex` 换成你要接入的助手。可用范围见[适配与实测情况](status.md)。

[安装与卸载](../server/README.md#installer) · [助手插件](../integrations/agent-plugin/README.md) · [手动接入](protocol-guide.zh-CN.md#单独用记忆) · [跨设备访问](../server/README.md#remote)

### 你的数据

接入的助手决定何时写入。配置了[后台整理](../server/README.md#organizing-in-the-background)后，整理助手可以在对话后和定时任务中处理记录。助手读到的内容可能会交给模型服务商。

运行 `npx protocol-chaos uninstall --dry-run` 可以预览断开连接的影响。卸载后[事情库](../server/README.md#storage)保留。

## Open Memory Protocol

**新对话开始时，能给助手看多少记忆？**

我们按每件在列事项的标题和一行近况做了测量。在 8 组可复算的虚构样本里，4,000 个 Unicode 码点能装下 7 份完整目录，最后一份只差 4 个码点。

[拖动预算，试试 4,004 →](https://chaos-xxl.github.io/protocol-chaos/memory/?lang=zh#omp)

加上另外 16 组模拟数据，[全部 24 组的结果](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117#issuecomment-7793602182)显示，4,000 个码点能装下其中 **23 组**。标题多数为中文。这项实验只测文本长度，不能据此判断召回质量或 token 节省。

[已合入的运行时草案 R-9](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/blob/f9c5fa398ee09077eda6db138146623133e68a32/core-protocol/RUNTIME.md#L657) 引用了这个结果，预算仍由实现自行决定。

[#117](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117) 由 Siva Ragavan 撰写。[我们的评审](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117#pullrequestreview-6343279275)推动澄清了预算怎么算、清空或压缩上下文后能否再次请求记忆。[复算八组公开样本，了解仍在讨论的提案](omp.zh-CN.md)。

<a name="八个人八个世界"></a>
<a name="方寸和混沌协议"></a>
<a name="你自己的世界"></a>
<a name="当一件事变成很多件事"></a>
<a name="用已有的记忆生成"></a>
<a name="如何生成自己的世界"></a>
<a name="浏览和回看"></a>
<a name="怎么运作"></a>
<a name="上层方寸把它们画出来"></a>
<a name="跑起来"></a>
<a name="在自己电脑上看这八个世界"></a>

## 应用案例 · 方寸

[方寸 OpenWorld](https://github.com/chaos-xxl/openworld/blob/main/docs/README.zh-CN.md) 把你选出的事情画成可以探索的 3D 世界。前面改期的合影，在岛上是一台相机。点开它，可以读到「周日去海边，带上爸爸的老相机」。

[参观八座虚构岛屿](https://chaos-xxl.github.io/openworld/?world=diver&lang=zh#people) · [试试只交给方寸四个字段](openworld-guide.zh-CN.md) · [生成自己的世界](https://github.com/chaos-xxl/openworld/blob/main/docs/README.zh-CN.md#你自己的世界)

<a name="实现这份协议"></a>
<a name="协议接下来"></a>
<a name="常见问题"></a>
<a name="仓库里有什么"></a>

## 现在走到哪了

协议处在 **0.3 草案**。[Node](../server/README.md) 和 [Python](../implementations/python/README.md) 两个实现分别通过 [89 项原生一致性测试](../conformance/README.md)。[往返测试](../server/test/portability.test.mjs)验证记录能从 Node 转到 Python，再转回 Node。

安装器提供 11 种助手适配，[实际会话证据](status.md)覆盖其中一部分。

[实现说明](protocol-guide.zh-CN.md#实现这份协议) · [后续方向](protocol-guide.zh-CN.md#协议接下来) · [更新记录](../CHANGELOG.md) · [常见问题](protocol-guide.zh-CN.md#常见问题) · [仓库目录](protocol-guide.zh-CN.md#仓库里有什么)

<a name="L215"></a>

## 一起来做

遇到丢失、误用或错改记忆的情况，可以用虚构数据写一个最小例子。[贡献指南](../CONTRIBUTING.md) · [反馈问题](https://github.com/chaos-xxl/protocol-chaos/issues) · [私下报告安全问题](../SECURITY.md)

想给小岛画草图、加物件或测试手机交互？[去方寸一起造岛](https://github.com/chaos-xxl/openworld/blob/main/docs/README.zh-CN.md#一起来造岛吧)。

## 关于

由 [Xue Xinglong](https://github.com/chaos-xxl) 创建。[Apache 2.0](../LICENSE) · [npm](https://www.npmjs.com/package/protocol-chaos) · [评测方法与结果](../eval/README.md) · [持续集成](../.github/workflows/test.yml)
