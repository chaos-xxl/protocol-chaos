#!/usr/bin/env node
// 开发用：把 B 的画法（b/main.js 和它用到的 core/、web/、three.js）打成一个文件 dist/fangcun.js（0.4，59 号第五节）。
// 用户那边不用装依赖：fangcun.mjs 只把这个文件和数据塞进一个 HTML。打包时（npm pack）自动跑。
//   node fangcun/user/build.mjs
// esbuild 和 three 用宣传版查看器装好的那一份（fangcun/viewer/node_modules）。
import fs from 'node:fs';
import { stockSource } from './exhibit-build.mjs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const modules = path.resolve(here, '../viewer/node_modules');
if (!fs.existsSync(path.join(modules, 'esbuild')) || !fs.existsSync(path.join(modules, 'three'))) {
  console.error(`要先在 fangcun/viewer 里装好依赖（npm install），找不到 ${modules}/esbuild 或 three`);
  process.exit(1);
}
const { build } = await import(pathToFileURL(path.join(modules, 'esbuild/lib/main.js')).href);
const three = JSON.parse(fs.readFileSync(path.join(modules, 'three/package.json'), 'utf8')).version;
const outfile = path.join(here, 'dist/fangcun.js');
const result = await build({
  entryPoints: [path.join(here, 'b/main.js')],
  bundle: true, format: 'esm', target: 'es2022', minify: true,
  nodePaths: [modules], outfile, legalComments: 'eof', logLevel: 'error', metafile: true,
  banner: { js: `/* 方寸 B 的画法，含 three.js ${three}（MIT，Copyright 2010-2026 Three.js Authors），见 NOTICE */` },
});
// 对话小图独立带走公开地标和避开遮挡的取景算法，不给双击网页增加体积。
await build({
  stdin: { contents: stockSource('./') + `
    export { stock };
    export { sight } from './b/sight.js';
    export { featuresOf } from './b/features.js';`, resolveDir: here },
  bundle: true, format: 'esm', target: 'es2022', minify: true, logLevel: 'error',
  outfile: path.join(here, 'dist/exhibits.mjs'),
});
const kb = (n) => `${Math.round(n / 1024)} KB`;
const inputs = Object.entries(result.metafile.outputs[path.relative(process.cwd(), outfile)]?.inputs || {});
const threeBytes = inputs.filter(([f]) => f.includes('node_modules/three')).reduce((s, [, v]) => s + v.bytesInOutput, 0);
console.log(`写好了：${outfile}（${kb(fs.statSync(outfile).size)}，其中 three.js ${three} 约 ${kb(threeBytes)}）`);
