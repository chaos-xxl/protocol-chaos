#!/bin/zsh
# 仅生成本机包，不启动、不安装，也不更改登录项。构建产物与源码目录分开。
set -euo pipefail
sourceDir="$(cd "$(dirname "$0")" && pwd -P)"
if [[ $# -ne 1 ]]; then echo "用法：zsh mac/build.sh 输出目录"; exit 1; fi
mkdir -p "$1"
out="$(cd "$1" && pwd -P)"
bundle="$out/方寸小岛.app/Contents"
mkdir -p "$bundle/Resources" "$bundle/MacOS" "$out/obj" "$out/Corner.iconset"
cp "$sourceDir/Info.plist" "$bundle/"
/usr/bin/plutil -lint "$bundle/Info.plist"
node "$sourceDir/../build.mjs" "$bundle/Resources"
/usr/bin/swiftc -swift-version 5 -module-cache-path "$out/obj" "$sourceDir/Cover.swift" -o "$out/cover-tool"
"$out/cover-tool" "$out/Corner.iconset"
/usr/bin/iconutil --convert icns -o "$bundle/Resources/Corner.icns" "$out/Corner.iconset"
arch="$(uname -m)"
/usr/bin/swiftc -swift-version 5 -module-cache-path "$out/obj" -O -target "$arch-apple-macosx13.0" \
  -framework AppKit -framework WebKit "$sourceDir"/{main,Files,Check}.swift -o "$bundle/MacOS/OpenWorldCorner"
/usr/bin/codesign --force --sign - "$out/方寸小岛.app"
/usr/bin/codesign --verify --strict --verbose=2 "$out/方寸小岛.app"
du -sh "$out/方寸小岛.app"
