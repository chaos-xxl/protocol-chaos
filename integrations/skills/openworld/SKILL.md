---
name: openworld
description: 用户想看自己的 3D 小世界时使用。用户说「看看我的小世界」「我的世界」「我的空间」「我的小天地」，或者 "show me my world"、"my little world" 时，把他记在 Protocol Chaos 里的事情长成一个只属于他的 3D 小世界（OpenWorld，中文名方寸），打开给他看；也可以只用本人选定的小清单，先说明保存位置和授权范围。用户明说的是游戏《我的世界》（Minecraft）时不用。
version: 1.1.0
---

# OpenWorld 小世界

你平时跟 AI 聊的计划、旅行、工作和家里的事，会长成一个只属于你的 3D 小世界。哪件事最多，就决定这是个什么样的地方：海边小镇、大雪山、海岛、田园、林谷、带院子的大屋、城里的一套，或者一圈跑道绕着的湖；另外两件再改它的一部分。

不用建模，也不用写代码。第一次照下面装好，以后跟助手说一句「看看我的小世界」就行。你的生活变了，世界也跟着变。

- 需要一个能在你电脑上跑命令的助手，比如 Claude Code、Codex；macOS 或 Linux，Node.js 20 以上。
- 方寸在本机绘制。助手读到的文字可能交给它的模型服务商处理。它是一个离线网页，可以拖着转、开环境声，右下角能存一张没有文字的分享卡。
- 开源项目，GitHub 搜 chaos-xxl/openworld。

## 给助手的说明

先按用户的目的选入口。切勿默认安装服务、导入历史或扩大读取范围。

- 只想逛岛，打开[八位虚构岛主](https://chaos-xxl.github.io/openworld/?world=diver&lang=zh#people)。无需个人记录。
- 已有本人选定的小清单，先看 `npx protocol-chaos-fangcun@latest guide` 和 `references/JUDGE.md` 的「先从一件事开始」。在本人同意本地明文保存后，用 `--input`、`--private` 和全新的 `--out` 路径。只有明确获准才加 `--captions` 或 `--summaries`。此路径无需接入记忆服务。
- 希望用 Protocol Chaos 里的事情生成完整地形，再按下面步骤操作。

### 1. 先看 Protocol Chaos 接上没有

你能调用 Protocol Chaos 的 MCP 工具 `context_pack`，就是接上了，直接做第 3 步。

<a name="2-没接上先帮用户装一次"></a>

### 2. 没接上，先预演并等用户确认

Protocol Chaos 是一个开源的记忆协议和 MCP 服务。用户的事情记在他自己电脑上的一个库里，各个助手共用，小世界就是从这个库长出来的。

1. 动手前先跟用户说清楚：会在 `~/.protocol-chaos` 建一个事情库，把他选的助手接上；接入后助手按指引记录。配置了整理助手时，对话后会整理，还可在每天 04:00 补整。`--no-schedule` 只取消定时补整，`--organizer none` 关闭后台整理，`--no-import` 跳过初始导入。用 `npx protocol-chaos uninstall --dry-run` 预览断开，卸载保留事情库。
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
5. 刚装好的库是空的，世界会很小。告诉用户：照常跟助手聊计划、旅行、工作、家里的事，事情会被记下来，世界跟着长；导入已有记忆需另行获得本人同意。不要为了让世界变大替用户编事情。

### 3. 接上了：照 `references/JUDGE.md` 把世界长出来

1. 先说明私人网页和配套记录都会在本机以明文保存。只导出本人同意展示的标题。需要已有近况或所选图注时，按 `references/JUDGE.md` 分别处理。用 `context_pack` 取齐获准的快照，不能用空数组代替读取失败。
2. 先看实际要运行的 `npx protocol-chaos-fangcun guide`。如果从源码运行，把命令前缀换为 `node fangcun/user/fangcun.mjs`，检查同一份源码的 `guide`。
3. 说明列出 `--private` 且本人同意时，用 `npx protocol-chaos-fangcun --private --open`，交付 `*.private.html`。若本人希望分开保管，或当前是只支持 `--explore` 的 0.7.0，改用 `--explore --open`，用 `--out` 另存到本机私人目录下的新路径，并说明如何载入同名 `.local.json`。只传 `--open` 得到的风景页不能代替私人版。
4. 退出码 2 时补齐 `judgement.json`，再用相同选项重跑。退出码 3 时核对记录来源。遇到输出方式不一致，保留原文件，按本人的选择补齐选项或另存。成功后核对本次生成的文件和可读地点数，再告诉本人打开哪一份。

- 整个过程只读，不往用户的库里写任何东西。
- 快照、判断和网页留在本人设备上。默认目录是 `~/.protocol-chaos/fangcun/`，也可以按本人的要求另存。
- `references/JUDGE.md` 是随这个 Skill 一起打包的副本。最新版在 GitHub 仓库 chaos-xxl/openworld 的 `fangcun/user/JUDGE.md`，两者不一样时以仓库里的为准。
