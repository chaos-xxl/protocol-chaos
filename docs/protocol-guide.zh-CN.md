# Protocol Chaos 接入与实现

[回到混沌协议](README.zh-CN.md) · [OMP 贡献](omp.zh-CN.md)

## Protocol Chaos 详解

**Connected plans. Shared memory. Yours to keep.** 一份开放的记忆协议，也是可以直接运行的 MCP 服务端。这一部分写给想单独用这个库、在它上面做产品，或者自己实现它的人。服务端也登记在 [Glama](https://glama.ai/mcp/servers/chaos-xxl/protocol-chaos) 上，可以在那里看它提供的工具。

### 单独用记忆

先用第一条命令预演。确认同意后才执行第二条。

**把你的助手接到同一个库。** 需要 macOS 或 Linux、Node.js 20 以上：

~~~sh
npx protocol-chaos init --dry-run
~~~

~~~sh
npx protocol-chaos init
~~~

安装器找出这台电脑上已有的助手，把你选的接进来。已适配 Claude Code、Codex、DeepSeek Harness、Hermes、Kiro、Cursor、OpenCode、OpenClaw、Claude Desktop、GitHub Copilot 和 Pi；也可以导入它们已有的记忆文件，先列出要读什么，你同意了才导。详见[接入说明](../server/README.md#installer)。

用 Claude Code、Codex 或 GitHub Copilot CLI 的话，也可以改装插件。它带来同一个服务器、一份写着使用约定的技能，还会在每次会话第一次回答之前，把你未完结的事列成一张图交给模型（[integrations/agent-plugin](../integrations/agent-plugin/README.md)）。在 Claude Code 里：
~~~text
/plugin marketplace add chaos-xxl/protocol-chaos
/plugin install protocol-chaos@protocol-chaos
~~~

接入后，可以这样试。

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

[方寸](https://github.com/chaos-xxl/openworld/blob/main/docs/README.zh-CN.md)就是从这些记录长出来的一种视图。计划页、每日摘要、按最新约束回答某一件事，也可以从同一份记录长出来。展示什么、怎样排序、如何解释出现的理由，由你的产品决定。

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
- 接入的助手可能把读到的文字交给模型服务商处理。开启后台整理时，整理助手会收到相关的事情和最近的原话。同意导入后，它还会收到经遮盖处理的记忆文件内容。可以在安装时选用 `--organizer none` 和 `--no-import`，跳过这两步。[了解后台整理和导入](../server/README.md#organizing-in-the-background)。
- 使用支持授权与追溯的服务端时，助手只能读取授权范围内的内容。你可以随时收回授权（§8.7），也能从读取记录里查到哪个助手读了哪些事、用的是哪个版本（§8.8）。使用其他实现前，请先核对它支持的级别。通过 HTTP 让多台电脑共用同一份库时，给每个助手[单独的令牌](../server/README.md#remote)。
- 助手被要求永远不记录密码、令牌和证件号码（§7）。
- 方寸在本机读取快照，不回写事情库。私人页和配套记录含明文，请留在自己的设备上。

### 协议接下来

- 真实会话验证记录、整理和读取，一次一个宿主，结果记在[状态页](status.md)。
- `init` 接更多的 Agent，每次几家：下一批是 Antigravity、Devin Desktop 和 Devin CLI、Cline、Kilo Code、Gemini CLI。
- 跨应用自动认出同一个人（§13）。
- 删除或遗忘内容，以及它和读取记录怎么配合（§13）。
- 多人共有的事情（§13）。

每个版本的变化见[更新记录](../CHANGELOG.md)。

## 常见问题

**方寸会把我的事发到别处吗？** [在线演示](https://chaos-xxl.github.io/openworld/?world=diver&lang=zh#people)只使用虚构记录。生成自己的世界时，方寸在本机绘制场景。你授权的助手可能把它读到的标题和内容交给模型服务商处理。

**要装 Blender、要 GPU 服务或者 API 吗？** 不用。世界由 JavaScript 算出来，在浏览器里用 three.js 画。

**只想安静地看一会儿？** 点「沉浸」就能隐藏圆点和图注。世界里没有倒计时，也没有进度条。

**只用一个助手可以吗？** 可以。同一个助手的新对话能接着用已有的事情；接入更多助手以后，它们共用这些记录，方寸按你选入的记录生成世界。

**AI 账号失效了怎么办？** 已经存在库里的事情还在你的电脑或服务器上，可以交给另一个兼容的助手继续用，也可以迁到另一个合格的实现。没存进库的聊天记录不在这个范围内。

**哪些助手能用？** 任何 MCP 客户端。`init` 能直接装上面列的十一个；用 HTTP（远程级别）运行时，其他电脑上的助手、能连到你服务器的云端助手，也能共用同一个库。

**我的数据在哪？** 库存在你运行服务端的地方；助手读取、后台整理处理的内容，可能会发给相应助手的模型服务商。见[你的数据](#你的数据)。

## 仓库里有什么

| 路径 | |
|---|---|
| [示例](../examples/) | [改期演示](../examples/reschedule.mjs)、[会话启动测量](omp.zh-CN.md)。[方寸](openworld-guide.zh-CN.md)独立维护。 |
| [PROTOCOL.md](../PROTOCOL.md) | 规范，有约束力。 |
| [conformance/](../conformance/README.md) | 兼容性测试，通过 MCP 检查任何服务端。 |
| [server/](../server/README.md) | 参考服务端，从 Core 到远程全部级别都支持：一台电脑上用 stdio，几台电脑共用时用 HTTP。 |
| [implementations/python/](../implementations/python/README.md) | 第二个实现，用 Python 写，作者没读过参考服务端、只看规范，附有规范里写得含糊的地方。 |
| [docs/agent-guide.md](agent-guide.md) | 助手怎么用好一个库：先回答，后记录，晚点整理。不是规范。 |
| [docs/cases-draft-0.3.md](cases-draft-0.3.md) | draft 0.3 的六十个案例（授权、读取记录、待办、上下级强弱、实体链接和边界情况）以及协议期望的做法。不是规范。 |
| [integrations/hermes/](../integrations/hermes/protocol-chaos/README.md) | [Hermes Agent](https://github.com/NousResearch/hermes-agent) 的插件：会话概览、后台记录与整理，以及可选的逐轮上下文选择。 |
