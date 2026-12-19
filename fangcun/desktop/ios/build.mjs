#!/usr/bin/env node
// 向新目录生成独立工程，包内页面和图标都来自当前源码。不会申请证书或连接开发者账户。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { widgetPreview } from '../preview.mjs';
import { iosIcon } from '../badge.mjs';
import { project } from './project.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const [, , target, identifier = 'dev.fangcun.OpenWorld'] = process.argv;
if (!target || !/^[A-Za-z][A-Za-z0-9-]*(\.[A-Za-z][A-Za-z0-9-]*)+$/.test(identifier) || identifier.length > 160)
  throw new Error('用法：node ios/build.mjs 输出目录 [个人应用标识]');
const out = path.resolve(target), group = 'group.' + identifier;
const folder = name => fs.mkdirSync(path.join(out, name), { recursive: true });
const write = (name, data) => fs.writeFileSync(path.join(out, name), data);
if (fs.existsSync(out) && fs.readdirSync(out).length) throw new Error('请用一个新目录，避免覆盖已配置签名的工程。');
folder('OpenWorld.xcodeproj/xcshareddata/xcschemes');
folder('Assets.xcassets/AppIcon.appiconset');
execFileSync(process.execPath, [path.join(here, '../build.mjs'), out], { stdio: 'inherit' });
for (const file of ['Phone.swift', 'OpenWorld.swift', 'Corner.swift', 'Scenery.swift', 'ChangeWeather.swift'])
  fs.copyFileSync(path.join(here, file), path.join(out, file));
const info = { author: 'xcode', version: 1 };
write('Assets.xcassets/Contents.json', JSON.stringify({ info }));
write('Assets.xcassets/AppIcon.appiconset/Contents.json', JSON.stringify({ info,
  images: [{ idiom: 'universal', platform: 'ios', filename: 'Island.png', size: '1024x1024' }] }));
write('Assets.xcassets/AppIcon.appiconset/Island.png', iosIcon());
write('Preview.png', widgetPreview());

const plist = body => `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
${body}
</dict></plist>
`;
const header = type => `<key>CFBundlePackageType</key><string>${type}</string>
<key>CFBundleExecutable</key><string>$(EXECUTABLE_NAME)</string>
<key>CFBundleIdentifier</key><string>$(PRODUCT_BUNDLE_IDENTIFIER)</string>
<key>CFBundleInfoDictionaryVersion</key><string>6.0</string>
<key>CFBundleName</key><string>$(PRODUCT_NAME)</string>
<key>CFBundleDisplayName</key><string>方寸小岛</string>
<key>CFBundleShortVersionString</key><string>$(MARKETING_VERSION)</string>
<key>CFBundleVersion</key><string>$(CURRENT_PROJECT_VERSION)</string>
<key>FangcunGroup</key><string>${group}</string>
`;
write('Island.entitlements', plist(`<key>com.apple.security.application-groups</key><array><string>${group}</string></array>`));
write('Island.plist', plist(header('APPL') + `<key>LSRequiresIPhoneOS</key><true/>
<key>UILaunchScreen</key><dict/>
<key>UIApplicationSceneManifest</key><dict><key>UIApplicationSupportsMultipleScenes</key><false/></dict>
<key>UISupportedInterfaceOrientations</key><array>
  <string>UIInterfaceOrientationPortrait</string><string>UIInterfaceOrientationPortraitUpsideDown</string>
  <string>UIInterfaceOrientationLandscapeLeft</string><string>UIInterfaceOrientationLandscapeRight</string>
</array>
<key>CFBundleURLTypes</key><array><dict>
  <key>CFBundleURLName</key><string>${identifier}</string>
  <key>CFBundleURLSchemes</key><array><string>fangcun-corner</string></array>
</dict></array>
<key>UTExportedTypeDeclarations</key><array><dict>
  <key>UTTypeIdentifier</key><string>${identifier}.island</string>
  <key>UTTypeDescription</key><string>方寸小岛</string>
  <key>UTTypeConformsTo</key><array><string>public.data</string></array>
  <key>UTTypeTagSpecification</key><dict>
    <key>public.filename-extension</key><array><string>island</string></array>
  </dict>
</dict></array>`));
write('Widget.plist', plist(header('XPC!') + `<key>NSExtension</key><dict>
  <key>NSExtensionPointIdentifier</key><string>com.apple.widgetkit-extension</string>
</dict>`));
const { text, scheme } = project(identifier);
write('OpenWorld.xcodeproj/project.pbxproj', text);
write('OpenWorld.xcodeproj/xcshareddata/xcschemes/OpenWorld.xcscheme', scheme);
console.log('已生成 OpenWorld.xcodeproj。应用与组件的 App Group 均为 ' + group + '。');
