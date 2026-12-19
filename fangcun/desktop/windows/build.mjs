#!/usr/bin/env node
// 用 Zig 的 Windows 工具链打出便携目录。只用明确提供的本地 SDK，不下载或安装运行时。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { windowsIcon } from '../badge.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const arch = process.argv[3] || 'x64';
const target = arch === 'x64' ? 'x86_64' : arch === 'arm64' ? 'aarch64' : null;
if (!process.argv[2] || !target || !process.env.WEBVIEW2_SDK)
  throw new Error('请设置 WEBVIEW2_SDK 为开发包解压目录，并提供一个输出目录和可选的 x64 或 arm64。');
const out = path.resolve(process.argv[2]);
const sdk = path.resolve(process.env.WEBVIEW2_SDK), headers = path.join(sdk, 'build/native/include');
const zig = process.env.ZIG || 'zig';
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'harbor-win-'));
function run(cmd, args) { execFileSync(cmd, args, { cwd: work, stdio: 'inherit' }); }
try {
  run(process.execPath, [path.join(here, '../build.mjs'), work]);
  fs.writeFileSync(path.join(work, 'island.ico'), windowsIcon());
  fs.writeFileSync(path.join(work, 'island.rc'), '101 ICON "island.ico"\n102 RCDATA "Harbor.html"\n');
  // MinGW 没有 Windows SDK 中的这个单字段结构。
  fs.writeFileSync(path.join(work, 'EventToken.h'),
    '#pragma once\n#include <stdint.h>\ntypedef struct EventRegistrationToken { int64_t value; } EventRegistrationToken;\n');
  run(zig, ['rc', 'island.rc', 'island.res']);
  run(zig, ['c++', '-target', target + '-windows-gnu', '-std=c++20', '-Oz', '-s', '-municode',
    '-Wl,--subsystem,windows', '-fno-exceptions', '-fno-rtti', '-Wall', '-Wextra', '-Werror',
    '-I.', '-isystem', headers, path.join(here, 'main.cpp'), 'island.res', '-o', 'OpenWorld.exe',
    '-ldcomp', '-luser32', '-lole32', '-lshell32', '-lshlwapi', '-lcomdlg32', '-lcrypt32', '-lgdi32']);
  const binary = fs.readFileSync(path.join(work, 'OpenWorld.exe'));
  const pe = binary.readUInt32LE(60);
  if (binary.readUInt16LE(pe + 4) !== (arch === 'arm64' ? 0xaa64 : 0x8664) ||
      binary.readUInt16LE(pe + 92) !== 2 || !binary.includes(fs.readFileSync(path.join(work, 'Harbor.html'))))
    throw new Error('程序架构、窗口类型或内置小岛核验失败。');
  fs.mkdirSync(out, { recursive: true });
  for (const name of ['OpenWorld.exe', 'NOTICE', 'LICENSE']) fs.copyFileSync(path.join(work, name), path.join(out, name));
  fs.copyFileSync(path.join(sdk, 'build/native', arch, 'WebView2Loader.dll'), path.join(out, 'WebView2Loader.dll'));
  for (const name of ['LICENSE.txt', 'NOTICE.txt']) fs.copyFileSync(path.join(sdk, name), path.join(out, 'WebView2-' + name));
  const env = execFileSync(zig, ['env'], { cwd: work, encoding: 'utf8' });
  const lib = env.match(/(?:\.lib_dir\s*=|"lib_dir"\s*:)\s*("(?:\\.|[^"\\])*")/);
  if (lib) {
    const dir = path.resolve(work, JSON.parse(lib[1]));
    for (const [name, file] of [['Zig', '../LICENSE'], ['libcxx', 'libcxx/LICENSE.TXT'],
      ['libcxxabi', 'libcxxabi/LICENSE.TXT'], ['libunwind', 'libunwind/LICENSE.TXT'], ['MinGW', 'libc/mingw/COPYING']]) {
      const src = path.join(dir, file);
      if (fs.existsSync(src)) fs.copyFileSync(src, path.join(out, name + '-LICENSE.txt'));
    }
  }
  console.log('Windows', arch, '便携目录已完成，OpenWorld.exe', binary.length, '字节。');
} finally { fs.rmSync(work, { recursive: true, force: true }); }
