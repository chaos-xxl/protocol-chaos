---
name: openworld
description: 用户想看自己的 3D 小世界时使用。用户说「看看我的小世界」「我的世界」「我的空间」「我的小天地」，或者 "show me my world"、"my little world" 时，把他记在 Protocol Chaos 里的事情长成一个只属于他的 3D 小世界（OpenWorld，中文名方寸），打开给他看；还没装 Protocol Chaos 的，先帮他装好。用户明说的是游戏《我的世界》（Minecraft）时不用。
version: 1.0.0
---

# OpenWorld 小世界

你平时跟 AI 聊的计划、旅行、工作和家里的事，会长成一个只属于你的 3D 小世界。哪件事最多，就决定这是个什么样的地方：海边小镇、大雪山、海岛、田园、林谷、带院子的大屋、城里的一套，或者一圈跑道绕着的湖；另外两件再改它的一部分。

不用建模，也不用写代码。第一次照下面装好，以后跟助手说一句「看看我的小世界」就行。你的生活变了，世界也跟着变。

- 需要一个能在你电脑上跑命令的助手，比如 Claude Code、Codex；macOS 或 Linux，Node.js 20 以上。
- 世界只存在你自己的电脑上，不上传。它是一个离线网页，可以拖着转、开环境声，右下角能存一张没有文字的分享卡。
- 开源项目，GitHub 搜 protocol-chaos。

## 给助手的说明

用户想看自己的小世界时，照下面做。

### 1. 先看 Protocol Chaos 接上没有

你能调用 Protocol Chaos 的 MCP 工具 `context_pack`，就是接上了，直接做第 3 步。

### 2. 没接上：先帮用户装一次

Protocol Chaos 是一个开源的记忆协议和 MCP 服务。用户的事情记在他自己电脑上的一个库里，各个助手共用，小世界就是从这个库长出来的。

1. 动手前先跟用户说清楚：会在 `~/.protocol-chaos` 建一个事情库，把他选的助手接上；默认每天 04:00 用接上的助手在后台整理一次，不要的话加 `--no-schedule`。
2. 先跑一遍不改任何东西的预演，把要改的地方给用户看：

   ```
   npx protocol-chaos init --dry-run
   ```

3. 用户同意后再装。只接你自己时，把 `<你>` 换成 `claude-code`、`codex` 这样的名字（全部名字见 `npx protocol-chaos init --help`）：

   ```
   npx protocol-chaos init --only <你> --yes
   ```

   用户想把电脑上找到的助手都接上，就去掉 `--only <你>`。
4. 装完照安装程序最后的提示，让用户开一个新会话（有的助手要完全退出再打开），在新会话里再说一次「看看我的小世界」。
5. 刚装好的库是空的，世界会很小。告诉用户：照常跟助手聊计划、旅行、工作、家里的事，事情会被记下来，世界跟着长；新会话里助手也会问要不要导入它们已有的记忆。不要为了让世界变大替用户编事情。

### 3. 接上了：照 `references/JUDGE.md` 把世界长出来

一共四步：用 `context_pack` 导出一份只读快照；跑 `npx protocol-chaos-fangcun --open`；退出码是 2 时，判断每件顶层大事的调性，写进 `judgement.json` 再跑；网页打开后，把路径告诉用户。细节、物件词表和退出码都在 `references/JUDGE.md`。

- 整个过程只读，不往用户的库里写任何东西。
- 快照、判断和网页都只在 `~/.protocol-chaos/fangcun/`，不发出去。
- `references/JUDGE.md` 是随这个 Skill 一起打包的副本。最新版在 GitHub 仓库 chaos-xxl/protocol-chaos 的 `fangcun/user/JUDGE.md`，两者不一样时以仓库里的为准。
