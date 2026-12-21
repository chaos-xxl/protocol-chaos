# 方寸 · 桌角

把离线页的同一座岛带到桌角。窗口里能切天气、碰树梢和海面。展开看一件事，收起只露风景，再次展开时回到原处。

## 先有一座岛

在仓库根目录运行。需要 Node.js 20 或以上，以及项目原有的 `fangcun/viewer/node_modules`。网页、桌角和手机共用一份 three.js 和方寸画法。

```sh
node fangcun/user/fangcun.mjs --first --theme forest --desktop --out /tmp/valley.html
```

- 浏览器打开 `valley.html`。支持文档画中画的电脑浏览器，点「桌角 → 浮在桌面」即可试用。关闭小窗会把画布放回原来的页。
- 桌角应用打开 `valley.island`。也可以在网页写下第一件事，再点「桌角 → 另存桌角文件」。
- `--desktop` 可与 `--input`、`--world`、`--explore` 一起用。`--explore` 另存的 `.local.json` 含真实文字。展开后由本人选取，只载入同一次生成的配套文件。网页中写下或修改的起步记录，离开前请点「保存小清单」。
- 配对时，`.island` 只多带配对码和 0 到 3 的洞室数。有几件关联往事就开几间，没有往事就保留完整岩壁。由网页另存、再从桌角导出时也会保留这个数量。起步岛编辑后解除配对，数量也随之移除。
- 老版配对文件缺少数量，打开时仍为旧记录预留三间。想按实际数量显示，请用新版重新生成配对文件，并在新版桌角应用中打开。旧版应用不认识新增字段。
- 完整体验可用仓库自带的虚构样例。

```sh
node fangcun/user/fangcun.mjs --world fangcun/user/examples/diver/world.json \
  --records fangcun/user/examples/diver/matters.json --explore --desktop --out /tmp/diver.html
```

## Mac

在有命令行开发工具的 Mac 上运行。脚本用本机架构为 macOS 13 及以上版本构建应用，只写入指定目录。使用本机临时签名，没有开发者签名或公证，不会安装、设为登录项或启动服务。

```sh
zsh fangcun/desktop/mac/build.sh /tmp/openworld-mac
open "/tmp/openworld-mac/方寸小岛.app"
```

1. 第一次是一座海湾。菜单栏点山形图标，选「打开小岛文件」或「林谷」。
2. 拖动挪位置，双击展开。点水或树有反馈，点小窗下方能切雨或风。小窗短暂活动后停帧，触碰时再唤起。隐藏或屏幕休眠时暂停。
3. 在大窗看一条记录，点「桌角 → 收回桌角」或关闭窗口。光标穿透、大小、收进菜单栏、回到右上角和退出都在山形菜单里。
4. 只有手动选择「下次还看这座岛」，应用才把风景保存到 `Application Support/dev.fangcun.OpenWorld.Corner/view.island`。通过「清除下次启动的风景」删除副本。不会改原来的文件。

## Windows

使用 Windows 10 的较新版本或 Windows 11，先检查电脑已安装 [Microsoft Edge WebView2 运行时](https://developer.microsoft.com/microsoft-edge/webview2/)。便携目录里的 `OpenWorld.exe` 和 `WebView2Loader.dll` 需对应同一架构。解压后在目录里运行程序，保留旁边的授权说明。自行构建的程序没有商业签名。

- 单击托盘里的灯塔，展开或收回。右键可切换风景、下雨、刮风、隐藏、调整大小、移回右上角或退出。双击岛也能展开，拖动挪位置。
- 将 `.island` 拖到小岛，或用「打开小岛文件」。看文字要先展开，再选「载入记录」。关闭大窗会收回桌角，退出请用托盘菜单。还有未保存的内容时，先回到岛上另存小清单。
- 手动选「下次还看这座岛」才会保存 `%LOCALAPPDATA%\OpenWorldCorner\view.island`。可用菜单清除这份副本。WebView2 在同一目录下单独维护运行时配置。应用不改登录项、注册表文件关联或默认浏览器。
- 页面随主程序编译，WebView2 从内嵌资源读取，窗口用 [DirectComposition](https://learn.microsoft.com/en-us/microsoft-edge/webview2/reference/win32/icorewebview2compositioncontroller) 显示。桌角只留风景。展开和收回共用同一页面。

构建时使用 [Zig](https://ziglang.org/download/) 0.17.1 和解压后的 [WebView2 SDK](https://www.nuget.org/packages/Microsoft.Web.WebView2/1.0.4402.50)。环境变量 `WEBVIEW2_SDK` 指向包含 `build/native` 的目录，`ZIG` 可选，填编译器绝对路径。构建脚本不联网，可从其他系统交叉编译。

```sh
node fangcun/desktop/windows/build.mjs out/win-x64 x64
node fangcun/desktop/windows/build.mjs out/win-arm64 arm64
```

构建会检查 PE 架构、窗口子系统与内嵌页面。实机验收时，请用上面的虚构样例，分别检查两块不同缩放比例的屏幕、移动小窗、展开、用中文输入法录入、未保存时换岛、保存后退出、再打开、休眠与唤醒。交叉编译无法覆盖这些操作。

## Android

手机上直接打开小岛。点「我的岛」换到林谷、打开 `.island`，或把当前风景送到桌面。第一次请在系统弹窗确认添加。启动器如果没有弹窗，或反复试装后桌面没出现组件，可以长按桌面，在小组件里找「方寸小岛」重新添加。

- [桌面组件](https://developer.android.com/develop/ui/views/appwidgets/advanced)只存风景和三个天气画面。晴、雨、雪按钮只换图片，点岛才回到 3D。组件之间共用同一个选择。桌面上的物件对旁人可见。
- 点「我的岛 → 清除桌面风景」清掉副本。删掉组件或关闭应用不会删除选好的风景。文字留在这次打开的页面里，退出或系统回收前请另外保存小清单。需要时在「添一件事」中重新导入。删除应用前也请把要保留的文件另存。
- Android 8 以上，系统 WebView 需支持 WebGL 2。应用不申请联网或全盘读取权限。文件由本人通过系统选取器打开或另存。没有后台定时器、推送和广告服务。

从源码试装需要 JDK 17、Android SDK 36 及 Build Tools 36.1.0。请设置 `JAVA_HOME` 和 `ANDROID_HOME`，在 macOS 或 Linux 上运行。`FC_BUILD_TOOLS` 可覆盖工具版本。

```sh
node fangcun/desktop/android/build.mjs out/android
```

只构建本机试用的 `OpenWorld.apk`。每次都会重新生成签名，不能覆盖上一份试用包。试用数据另存后再卸载旧包。公开分发需要单独安排持续签名和设备验证。构建使用仓库的绘图代码生成组件预览图，源码里不附带图片。

## iPhone 与 iPad

从当前源码生成 iOS 17 起的 Xcode 工程。输出目录需为空。真机请将示例应用标识换成自己的，应用和扩展用同一开发团队，并检查两边的 [App Groups 配置](https://developer.apple.com/documentation/xcode/configuring-app-groups)。生成工程不接入开发者账号，不会签名或发布。

```sh
node fangcun/desktop/ios/build.mjs out/ios dev.example.OpenWorld
open out/ios/OpenWorld.xcodeproj
```

- App 里点「我的岛 → 放到手机桌面」，确认后在主屏幕添加「方寸小岛」小组件。只有选定的风景和物件会进入共享目录。应用切入后台时暂停绘制，用一层纯色遮住原页面。退出前请保存小清单，选取存储位置时留意云盘与设备本地的区别。
- [点天气按钮](https://developer.apple.com/documentation/widgetkit/adding-interactivity-to-widgets-and-live-activities)切换三张图片。[轻点岛](https://developer.apple.com/documentation/widgetkit/linking-to-specific-app-scenes-from-your-widget-or-live-activity)回到应用。若还在看同一座岛就保留所在位置，已经换岛时先检查未保存内容。小、中两种尺寸共用风景和天气。清除桌面风景后，上次画面的按钮失效。
- 应用目标包含离线页，WidgetKit 扩展只带预置海湾图和本地读图功能。需要独立测设备上的签名、共享目录权限、组件点击、文件选取、旋转与系统回收后返回。

在有 Swift 和 macOS 14 以上 SDK 的 Mac 上，可以先检查工程、风景读写和两端共享的 Swift 代码。加上 `--simulator` 才会使用完整 Xcode 和 iOS SDK 构建模拟器目标。

```sh
node fangcun/desktop/ios/verify.mjs out/ios
node fangcun/desktop/ios/verify.mjs out/ios --simulator
```

## 在对话中看一眼

本机跑一次 `node fangcun/user/build.mjs`。在支持本地 MCP 标准输入输出和图片的助手中，把命令设成 `node`，参数依次填仓库中 `fangcun/user/fangcun.mjs` 的绝对路径、`mcp`。例如下面这份通用配置。请将示例路径替换成实际路径。不同客户端的外层配置名可能不同。

```json
{
  "mcpServers": {
    "openworld": {
      "command": "node",
      "args": ["/path/to/protocol-chaos/fangcun/user/fangcun.mjs", "mcp"]
    }
  }
}
```

- 默认只看虚构风景。试着说「用 show_island 给我看看下雪的林谷，再走近小木屋旁的信箱」。小图沿用方寸 A 的像素画法，无需浏览器。工具返回一张 512 × 420 的静态 PNG，不能直接旋转。
- 想看自己的岛，在启动参数末尾追加 `"--island", "/path/to/valley.island"`。文件只在进程启动时读取一次，换岛或更新后需要重启这个工具。只接收方寸桌面文件，不能传网页、脚本、记录文件或配对信息。
- `show_island` 可选 `weather`（sun、rain、snow）和全景 `angle`（0、90、180、270）。未指定文件时还可选 `theme`（bay、forest）。起步岛可以改用 `piece` 看物件特写，例如 `camera`、`dog` 或 `post`。已有物件原地取景，空位只试摆一次，不保存。完整地形只看全景。
- 工具不联网，不能从对话指定文件，也不接收标题。**图片会返回给调用它的助手，可能随对话交给模型。** 岛上的建筑、物件和形状也可能透露偏好。只在愿意分享画面的客户端使用，保留客户端的调用确认。
- 实现只提供一个只读工具，支持 [旧版初始化](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle) 和[按请求声明版本](https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning)。只在收到请求时绘制，最多暂存四张图，退出即释放。

## 数据与边界

- `.island` 是绘图数据。带布局、局部编号、物件、画风，配对时还有配对码和洞室数。选好「手捏」或「手绘」再导出，换设备打开时会沿用这份画风。不会载入外部页面、图片、公司标志或脚本。自定义地标使用模板，16 个公开地标用内置编号。画面本身也可能包含个人偏好，请谨慎分享。
- 标题和摘要不进入桌角文件，配对码只防止拿错，不能加密。没有网络服务、同步或自动寻找配套文件。新文件要重新选择，已记住的风景要手动更新。
- `build.mjs` 只允许打包仓库内已核对的 16 个地标，编号见 `user/core/exhibits.js`。修改样例画法时核对 LF 换行版本的摘要，不重排已有编号。第三方说明与应用一起打包在 `NOTICE` 和 `LICENSE`。

## Mac 自测

只用虚构样例，先按上面的命令生成 `/tmp/diver.island` 和 `/tmp/valley.island`。测试目录会写入程序本身的画布和不含正文的检查值。桌面数据不会在自测期间写入应用目录。

```sh
check="$(mktemp -d)"
(
  cd "$check" || exit 1
  "/tmp/openworld-mac/方寸小岛.app/Contents/MacOS/OpenWorldCorner" \
    --self-test --island /tmp/diver.island --records /tmp/diver.local.json --other /tmp/valley.island --ink
)
node fangcun/desktop/mac/verify.mjs "$check"
```

可见屏幕上使用实时时钟。遇到系统屏幕休眠导致 WebKit 停帧时，额外传 `--fixed-frames` 检查固定时刻的画面、天气、展开、收起、隐藏、恢复、切换风格和换岛。固定时刻测试不代表实时帧率。
