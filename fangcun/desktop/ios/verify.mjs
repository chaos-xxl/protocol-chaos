#!/usr/bin/env node
// 在 Mac 上核对生成工程。额外传 --simulator 才会调用完整 Xcode。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { packIsland } from '../../user/core/island.js';
import { firstWorld } from '../../user/core/first.js';

if (!process.argv[2]) throw new Error('请提供生成工程所在的目录。');
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.resolve(process.argv[2]);
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'island-ios-'));
const run = (tool, args) => execFileSync(tool, args, { cwd: out, stdio: 'inherit' });
const parse = file => JSON.parse(execFileSync('plutil', ['-convert', 'json', '-o', '-', file], { cwd: out, encoding: 'utf8' }));
try {
  const group = parse('Island.entitlements')['com.apple.security.application-groups'];
  assert.deepEqual(group, [parse('Island.plist').FangcunGroup]);
  assert.equal(group[0], parse('Widget.plist').FangcunGroup);
  const { objects, rootObject } = parse('OpenWorld.xcodeproj/project.pbxproj');
  const targets = objects[rootObject].targets.map(id => objects[id]);
  assert.deepEqual(targets.map(t => t.name), ['OpenWorld', 'OpenWorldWidget']);
  function files(target, phase) {
    const step = target.buildPhases.map(id => objects[id]).find(o => o.isa === 'PBX' + phase + 'BuildPhase');
    return step.files.map(id => objects[objects[id].fileRef].path).sort();
  }
  const [app, extension] = targets;
  assert.deepEqual(files(app, 'CopyFiles'), ['OpenWorldWidget.appex']);
  assert.equal(objects[objects[app.dependencies[0]].target], extension);
  assert.deepEqual(files(extension, 'Resources'), ['Preview.png']);
  assert.deepEqual(files(extension, 'Sources'), ['ChangeWeather.swift', 'Corner.swift', 'Scenery.swift']);
  assert.deepEqual(files(app, 'Sources'), ['ChangeWeather.swift', 'OpenWorld.swift', 'Phone.swift', 'Scenery.swift']);
  for (const name of [...files(app, 'Resources'), ...files(app, 'Sources'), ...files(extension, 'Sources')])
    assert(fs.existsSync(path.join(out, name)), name);
  run('xmllint', ['--noout', 'OpenWorld.xcodeproj/xcshareddata/xcschemes/OpenWorld.xcscheme']);
  const png = fs.readFileSync(path.join(out, 'Assets.xcassets/AppIcon.appiconset/Island.png'));
  assert.equal(png[25], 2);
  assert.equal(png.readUInt32BE(16), 1024); assert.equal(png.readUInt32BE(20), 1024);
  fs.copyFileSync(path.join(out, 'Preview.png'), path.join(work, 'Preview.png'));
  fs.writeFileSync(path.join(work, 'sample.island'), await packIsland(firstWorld([])));
  const flags = ['-swift-version', '5', '-parse-as-library', '-module-cache-path', path.join(work, 'modules'),
    '-target', os.arch() + '-apple-macosx14.0'];
  if (os.arch() === 'x64') flags[flags.length - 1] = 'x86_64-apple-macosx14.0';
  run('swiftc', [...flags, 'Scenery.swift', path.join(here, 'Check.swift'), '-o', path.join(work, 'Test')]);
  run(path.join(work, 'Test'), [work]);
  run('swiftc', [...flags, '-typecheck', '-application-extension', ...files(extension, 'Sources')]);
  run('swiftc', [...flags, '-typecheck', 'Phone.swift', 'ChangeWeather.swift', 'Scenery.swift']);
  console.log('已检查 Xcode 工程、组件和主程序共享代码。以上使用 macOS SDK。');
  if (process.argv.includes('--simulator'))
    run('xcodebuild', ['-project', 'OpenWorld.xcodeproj', '-scheme', 'OpenWorld', '-configuration', 'Debug',
      '-destination', 'generic/platform=iOS Simulator', '-derivedDataPath', path.join(work, 'build'), 'CODE_SIGNING_ALLOWED=NO', 'build']);
} finally { fs.rmSync(work, { recursive: true, force: true }); }
