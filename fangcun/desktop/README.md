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

## 数据与边界

- `.island` 是绘图数据。带布局、局部编号、物件、画风和可选配对码。选好「手捏」或「手绘」再导出，换设备打开时会沿用这份画风。不会载入外部页面、图片、公司标志或脚本。自定义地标使用模板，16 个公开地标用内置编号。画面本身也可能包含个人偏好，请谨慎分享。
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
