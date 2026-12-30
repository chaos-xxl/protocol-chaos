# Protocol Chaos 混沌协议

**给 AI 助手用的开源记忆协议和 MCP 服务。** 一件事可能聊过十几次。Protocol Chaos 把最新安排、历次修改和你当时的原话保存在自己掌握的同一份记录里。换个会话，甚至换个助手，都可以从上次说到的地方接着做。

**[跑一次改期示例](#一次改期)** · [读规范](../PROTOCOL.md) · [接入助手](#接入助手) · [我们在 OMP 的贡献](#open-memory-protocol) · [English](../README.md)

<a name="方寸"></a>

> 来找小岛？**[方寸有了独立仓库](https://github.com/chaos-xxl/openworld/blob/main/docs/README.zh-CN.md)** · [直接参观八座岛](https://chaos-xxl.github.io/openworld/?world=diver&lang=zh#people)

## 一次改期

你打算周六去海边给爸妈拍张合影，特意交代要带上爸爸的老相机。后来换了个对话，说周六下雨，改到周日。下次再问，助手还能看到什么？

| 对话里发生的事 | 下一次读到的记录 |
| --- | --- |
| 第一个助手记下时间和要求 | 周六去海边，带上爸爸的老相机 |
| 第二个助手只改时间 | **周日**去海边，带上爸爸的老相机 |
| 第一个助手还拿着旧版本，试图写回周六 | 服务返回 `VERSION_CONFLICT`，**周日和老相机都保留** |

用 Node.js 20 或更新版本，运行[这个例子](../examples/reschedule.mjs)。两个 MCP 客户端同时连接临时空库，第三次连接重新读取并核对两条原话。无需调用模型或配置助手，运行结束自动清理临时库。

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

每件持续推进的事情都有一个稳定的编号，协议称它为 **Event**。每次说过的原话记作 **Account**。一次修改留下一个 **Revision**，可以追到哪位助手依据哪句话改了什么。大事可以拆成小事，更新其中一项时，没改的要求继续有效。

| 你要解决的问题 | 协议里的约定 | 可核对的实现 |
| --- | --- | --- |
| 新开对话，从哪里接着做 | [先看目录，再读相关事项](../PROTOCOL.md#81-core) | [会话概览](../server/overview.mjs) |
| 怎么保护已经改过的安排 | [结构化修改检查版本](../PROTOCOL.md#52-versions) | [冲突测试](../conformance/tests/core.mjs) |
| 怎么限定访问、核对使用记录 | [授权](../PROTOCOL.md#87-authorization)和[追踪](../PROTOCOL.md#88-trace) | [服务端工具](../server/README.md#tool-groups) |
| 换个实现能否继续用 | [导出与导入](../PROTOCOL.md#86-export-and-import) | [Node → Python → Node 往返测试](../server/test/portability.test.mjs) |

<a name="单独用记忆"></a>

## 接入助手

macOS 或 Linux 上安装 Node.js 20 或更新版本，先预演。看清楚会接入哪些助手、是否导入已有记忆、是否启用后台整理。同意后再去掉 `--dry-run`。

~~~sh
npx protocol-chaos init --dry-run
~~~

只想接一个助手、暂时不导入也不开后台整理，可以预演 `npx protocol-chaos init --only codex --organizer none --no-import --dry-run`。把 `codex` 换成你用的助手。[安装与卸载](../server/README.md#installer) · [助手插件](../integrations/agent-plugin/README.md) · [手动接入](protocol-guide.zh-CN.md#单独用记忆) · [跨设备访问](../server/README.md#remote)

### 你的数据

接入的助手决定何时写入。配置了[后台整理](../server/README.md#organizing-in-the-background)后，整理助手可以在对话后和定时任务中处理记录。助手读到的内容可能会交给模型服务商。运行 `npx protocol-chaos uninstall --dry-run` 可以预览断开连接的影响。卸载后[事情库](../server/README.md#storage)保留。

## Open Memory Protocol

新对话开始时，给助手多少记忆才装得下？我们在 [24 组模拟和虚构数据](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117#issuecomment-7793602182)里实测，4,000 个 Unicode 码点能装下其中 **23 组**的全部在列标题和一行近况。标题多数为中文。[已合入的运行时草案 R-9](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/blob/f9c5fa398ee09077eda6db138146623133e68a32/core-protocol/RUNTIME.md#L657) 引用了这个结果，预算仍由实现自行决定。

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

[方寸 OpenWorld](https://github.com/chaos-xxl/openworld/blob/main/docs/README.zh-CN.md) 把你选出的事情画成可以探索的 3D 世界。前面改期的合影，在岛上是一台相机。点开它，可以读到「周日去海边，带上爸爸的老相机」。[试试只交给方寸四个字段](openworld-guide.zh-CN.md) · [生成自己的世界](https://github.com/chaos-xxl/openworld/blob/main/docs/README.zh-CN.md#你自己的世界)

<a name="实现这份协议"></a>
<a name="协议接下来"></a>
<a name="常见问题"></a>
<a name="仓库里有什么"></a>

## 现在走到哪了

协议处在 **0.3 草案**。[Node](../server/README.md) 和 [Python](../implementations/python/README.md) 两个实现分别通过 [89 项原生一致性测试](../conformance/README.md)。安装器提供 11 种助手适配，[实际会话证据](status.md)覆盖其中一部分。

[实现说明](protocol-guide.zh-CN.md#实现这份协议) · [后续方向](protocol-guide.zh-CN.md#协议接下来) · [更新记录](../CHANGELOG.md) · [常见问题](protocol-guide.zh-CN.md#常见问题) · [仓库目录](protocol-guide.zh-CN.md#仓库里有什么)

<a name="L215"></a>

## 一起来做

遇到丢失、误用或错改记忆的情况，可以用虚构数据写一个最小例子。[贡献指南](../CONTRIBUTING.md) · [反馈问题](https://github.com/chaos-xxl/protocol-chaos/issues) · [私下报告安全问题](../SECURITY.md)

想给小岛画草图、加物件或测试手机交互？[去方寸一起造岛](https://github.com/chaos-xxl/openworld/blob/main/docs/README.zh-CN.md#一起来造岛吧)。

## 关于

由 [Xue Xinglong](https://github.com/chaos-xxl) 创建。[Apache 2.0](../LICENSE) · [npm](https://www.npmjs.com/package/protocol-chaos) · [评测方法与结果](../eval/README.md) · [持续集成](../.github/workflows/test.yml)
