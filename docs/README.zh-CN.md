<h1 align="center">方寸</h1>

<p align="center"><strong>方寸是一款开源工具，能把你和 AI 助手聊过的事变成一个 3D 小世界。</strong></p>

<p align="center">计划和决定常常散在不同的对话里。<br>点开场景里的建筑或物件，就能回看相关记录，不必翻遍过去的对话。</p>

<p align="center"><strong><a href="https://chaos-xxl.github.io/protocol-chaos/?world=diver&amp;lang=zh#people">在线体验</a></strong> · <a href="#你自己的世界">生成指南</a> · <a href="#protocol-chaos-详解" title="混沌协议">协议</a> · <a href="../README.md" title="English">EN</a></p>

<a name="八个人八个世界"></a>

<p align="center">
  <a href="https://chaos-xxl.github.io/protocol-chaos/?world=diver&amp;lang=zh">
    <picture>
      <source media="(prefers-reduced-motion: no-preference)" type="image/avif" srcset="media/openworld/overview.avif">
      <img src="media/openworld/overview.jpg" width="100%" alt="三组不同的记录生成了林谷、海岛和雪山。点图打开可旋转的 3D 演示。">
    </picture>
  </a>
</p>

<p align="center">三组记录生成了<a href="https://chaos-xxl.github.io/protocol-chaos/worlds/ranger.html?world=ranger&amp;lang=zh&amp;from=people">林谷</a>、<a href="https://chaos-xxl.github.io/protocol-chaos/worlds/diver.html?world=diver&amp;lang=zh&amp;from=people">海岛</a>和<a href="https://chaos-xxl.github.io/protocol-chaos/worlds/skier.html?world=skier&amp;lang=zh&amp;from=people">雪山</a>。<br><a href="https://chaos-xxl.github.io/protocol-chaos/?world=diver&amp;lang=zh#people">从八位虚构岛主中选一位</a>，点画像进入场景，再点有标记的物件查看记录。<br><sub>无需安装、登录或提供个人记录。</sub></p>

## 方寸和混沌协议

**方寸（OpenWorld）让你凭印象找回记忆。** 你选中的记录决定地形、建筑和物件。即使想不起当时用过的关键词，也可以从熟悉的地点找到相关的事，再顺着它们之间的联系回看往事。

**[混沌协议（Protocol Chaos）](#protocol-chaos-详解)让不同的 AI 助手共用一份记忆。** 助手把记录按事情整理，保存在你的电脑或服务器上。换个助手时，你可以授权它查看目标和最新进展，省去从头交代背景的麻烦。

<a name="你自己的世界"></a>
<a name="当一件事变成很多件事"></a>
<a name="用已有的记忆生成"></a>

## 如何生成自己的世界

你决定哪些记录可以用。方寸在你的电脑上生成一个可以离线打开的网页。

1. 在 macOS 或 Linux 上准备好 [Node.js 20 或更新版本](https://nodejs.org/)。把下方指令发给能在电脑上运行命令的 AI 助手。
2. 首次接入时，先确认[安装和导入范围](../integrations/skills/openworld/SKILL.md)。选择要用的记录，助手给它们归类，方寸据此生成场景。
3. 打开私人网页，点开有标记的物件。默认能看到记录标题，你也可以选择带上已有的近况，或把文字[另存为配套文件](../fangcun/user/README.md#在本机看物件和事情的联系)，需要时再载入。

<details>
<summary>复制给 AI 助手的指令</summary>

~~~text
请先阅读 https://github.com/chaos-xxl/protocol-chaos/blob/main/integrations/skills/openworld/SKILL.md
检查我是否已接入 Protocol Chaos。如需安装或导入，先给我看预演结果，等我确认。
运行 npx protocol-chaos-fangcun@latest guide，按当前版本的说明操作。
只用我选中的记录。先问我想把记录放进私人网页，还是另存为配套文件。
生成后告诉我如何打开，以及哪些文件含有个人信息。
~~~

</details>

私人网页和配套文件含有明文。助手可能把读到的文字交给模型服务商处理。[了解数据和授权](#你的数据)

## 浏览和回看

- **查找记录。** 可以拖动旋转、放大场景。在私人网页里，点「走近看看」搜索记录，定位到对应的物件。有相关往事时，还能沿着物件找到过去的记录。
- **调整画面。** 可以切换天气和画风，隐藏标记，或保存风景图。
- **放在桌角。** 桌面版可以把场景收进一个小窗。[查看支持的平台和构建方法](../fangcun/desktop/README.md)

<details>
<summary>演示天气与画风切换</summary>

<p align="center">
  <a href="https://chaos-xxl.github.io/protocol-chaos/worlds/diver.html?world=diver&amp;lang=zh&amp;weather=rain">
    <picture>
      <source media="(prefers-reduced-motion: no-preference)" type="image/avif" srcset="media/openworld/weather.avif">
      <img src="media/openworld/weather.jpg" width="100%" alt="同一座海岛从晴天到下雨，再换成手绘画风。">
    </picture>
  </a>
</p>

</details>

<details>
<summary>演示桌面小窗</summary>

<p align="center">
  <a href="../fangcun/desktop/README.md">
    <picture>
      <source media="(prefers-reduced-motion: no-preference)" type="image/avif" srcset="media/openworld/desktop-zh.avif">
      <img src="media/openworld/desktop-zh.jpg" width="100%" alt="同一座海湾展开能逛，收起来还能切换天气。">
    </picture>
  </a>
</p>

</details>

## 怎么运作

<a name="上层方寸把它们画出来"></a>

助手先把相关记录分组，识别其中的地点和物件。方寸用记录最多的一组决定主要地形，再用另外两组补充细节。三维画面由 three.js 在本机绘制。在线演示里的导览单独编写。

[生成规则与数据对照](openworld-guide.zh-CN.md) · [场景构成](../fangcun/user/COMPOSE.md) · [方寸源码](../fangcun/README.md)

<a name="跑起来"></a>
<a name="在自己电脑上看这八个世界"></a>

[在线探索八个世界](https://chaos-xxl.github.io/protocol-chaos/?world=diver&lang=zh#people) · [从源码运行示例](../fangcun/README.md#中文)

## Protocol Chaos 详解

<a name="下层protocol-chaos-保管事情"></a>

**Protocol Chaos 是一套开放的 AI 记忆协议。** 这个仓库提供了可以独立使用的 MCP 服务端。即使不生成 3D 世界，你也可以用它在多个助手之间共用记录。

每件事保留原话、修改历史和相关事项。你可以查看助手读过哪些记录，也可以撤销它的授权。方寸是使用这份记忆生成 3D 场景的应用。

<a name="给-personal-agent-开发者"></a>
<a name="协议定义了什么"></a>
<a name="实现这份协议"></a>

### 单独用记忆

在 macOS 或 Linux 上，准备好 Node.js 20 或更新版本。先预演，看清会改哪些配置，同意后再去掉 `--dry-run` 运行。

~~~sh
npx protocol-chaos init --dry-run
~~~

[安装与后台整理](../server/README.md#installer) · [助手插件](../integrations/agent-plugin/README.md) · [手动配置 MCP](protocol-guide.zh-CN.md#单独用记忆) · [给助手开发者](protocol-guide.zh-CN.md#给-personal-agent-开发者) · [数据结构](protocol-guide.zh-CN.md#协议定义了什么)

### 你的数据

- `*.private.html` 和 `*.local.json` 都含有**未加密的文字**，请留在自己的设备上。分享风景图前，先检查里面的地标和物件。
- 离线绘制不会把你的记录上传。接入的助手可能把它读到的文字交给模型服务商处理。[接入前了解授权、导入和后台整理](protocol-guide.zh-CN.md#你的数据)。

<a name="协议接下来"></a>
<a name="常见问题"></a>
<a name="仓库里有什么"></a>

## 现在走到哪了

<p align="center">
  <a href="https://www.npmjs.com/package/protocol-chaos"><img alt="npm: protocol-chaos" src="https://img.shields.io/npm/v/protocol-chaos?label=protocol-chaos"></a>
  <a href="https://www.npmjs.com/package/protocol-chaos-fangcun"><img alt="npm: protocol-chaos-fangcun" src="https://img.shields.io/npm/v/protocol-chaos-fangcun?label=openworld"></a>
  <a href="../PROTOCOL.md"><img alt="Specification: draft 0.3" src="https://img.shields.io/badge/specification-draft%200.3-informational"></a>
  <a href="https://github.com/chaos-xxl/protocol-chaos/actions/workflows/test.yml"><img alt="Tests" src="https://github.com/chaos-xxl/protocol-chaos/actions/workflows/test.yml/badge.svg"></a>
  <a href="../LICENSE"><img alt="License: Apache 2.0" src="https://img.shields.io/badge/license-Apache_2.0-blue"></a>
</p>

协议目前为 **draft 0.3**。[Node 参考服务端](../server/README.md)和 [Python 实现](../implementations/python/README.md)均通过 [89 项兼容性检查](../conformance/README.md)。[往返测试](../server/test/portability.test.mjs)会把数据从 Node 搬到 Python 再搬回来。安装器已适配 11 个助手，[真实会话验证](status.md)只覆盖其中一部分。

[协议规范](../PROTOCOL.md) · [自己实现服务端](protocol-guide.zh-CN.md#实现这份协议) · [下一步](protocol-guide.zh-CN.md#协议接下来) · [更新日志](../CHANGELOG.md) · [常见问题](protocol-guide.zh-CN.md#常见问题) · [仓库地图](protocol-guide.zh-CN.md#仓库里有什么)

## 一起来做

欢迎[反馈手机上的使用体验](https://github.com/chaos-xxl/protocol-chaos/issues/6)、[改进画面](openworld-guide.zh-CN.md#一起来做)，或参与协议和服务端的开发。喜欢这个项目，可以在仓库顶部点 **Star**。

[讨论](https://github.com/chaos-xxl/protocol-chaos/discussions) · [问题反馈](https://github.com/chaos-xxl/protocol-chaos/issues) · [贡献说明](../CONTRIBUTING.md) · [安全问题](../SECURITY.md)

## 关于

方寸和混沌协议由薛星龙（[@chaos-xxl](https://github.com/chaos-xxl)）创建，是混沌系列的一员，另一个是 Doctor Chaos。采用 [Apache License 2.0](../LICENSE) 许可。方寸用 [three.js](https://threejs.org)（MIT）来画。

方寸手绘模式的描边、排线、水面笔触和纸纹改编自 [Little City 的渲染代码](https://github.com/yaoderek/littlecity.io/tree/687cfec8f49414cb1d8a67d303015a98129e5aed/src/render)。感谢 [Derek Yao](https://github.com/yaoderek) 和 [Little City](https://littlecity.io/) 的贡献者以 [MIT 许可](../fangcun/user/NOTICE#L49-L75) 公开这些代码。
