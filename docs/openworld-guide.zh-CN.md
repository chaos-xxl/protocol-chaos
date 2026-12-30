# 从一件事到一座岛

**[方寸已独立建仓](https://github.com/chaos-xxl/openworld/blob/main/docs/README.zh-CN.md)** · [在线参观八座岛](https://chaos-xxl.github.io/openworld/?world=diver&lang=zh#people) · [English](openworld-guide.md) · [混沌协议](README.zh-CN.md)

<a name="八个人八个世界"></a>
<a name="方寸如何根据记忆生成-3d-场景"></a>
<a name="怎么运作"></a>
<a name="下层protocol-chaos-保管事情"></a>
<a name="上层方寸把它们画出来"></a>

## 哪些内容交给方寸

[改期示例](../examples/reschedule.mjs)里的合影从周六改到了周日。这家人只想让相机记住最后的安排。示例只交出四项内容，分别是这张清单自己的编号、选中的标题、物件和同意带上岛的图注。事情库的编号、对话原文和修改过程都留在协议一侧。

~~~json
{"notes":[{"id":"photo-1","title":"给爸妈拍一张海边合影","item":"camera","caption":"周日去海边，带上爸爸的老相机。"}]}
~~~

<a name="跑起来"></a>
<a name="在自己电脑上看这八个世界"></a>

## 不接个人库也能验证

在 macOS 或 Linux 上准备 Node.js 20 或更新版本，从协议仓库根目录运行下面几行。第一行安装协议依赖，最后一行单独获取方寸。每次都新建临时目录。

~~~sh
npm ci --ignore-scripts
out=$(mktemp -d)
node examples/reschedule.mjs --openworld > "$out/photo.json"
npx protocol-chaos-fangcun@0.8.0 --input "$out/photo.json" --private --captions --out "$out/photo.html"
~~~

按输出路径打开 `photo.private.html`，点相机可以读到「周日去海边，带上爸爸的老相机」。`photo.html` 只带风景。自己的私人页和 `.local.json` 含明文，请留在本机。分享风景前也要留意能辨认身份的细节。

处理本人的事情时，先选择允许使用的字段。[方寸 Skill](https://github.com/chaos-xxl/openworld/blob/main/integrations/skills/openworld/SKILL.md) 也解释了怎样准备只读快照。[查看数据和权限](protocol-guide.zh-CN.md#你的数据)。

<a name="一起来做"></a>

## 以前的入口

[最新场景指南与开发说明](https://github.com/chaos-xxl/openworld/blob/main/docs/openworld-guide.zh-CN.md) · [拆仓前的源码](https://github.com/chaos-xxl/protocol-chaos/tree/9ba7500e44ecec4ac452e24b7eb4096ec088b556/fangcun) · [原指南](https://github.com/chaos-xxl/protocol-chaos/blob/9ba7500e44ecec4ac452e24b7eb4096ec088b556/docs/openworld-guide.zh-CN.md) · [旧命令](../fangcun/README.md)
