#!/usr/bin/env node
// 把同一份网页、桌面入口与公开地标打成一个离线文件。没有加载器、外部资源或后台服务。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { exhibits } from '../user/core/exhibits.js';

const here = path.dirname(fileURLToPath(import.meta.url));
if (!process.argv[2]) throw new Error('请指定构建输出目录。');
const out = path.resolve(process.argv[2]);
fs.mkdirSync(out, { recursive: true });
const modules = path.resolve(here, '../viewer/node_modules');
const { build } = await import(pathToFileURL(path.join(modules, 'esbuild/lib/main.js')).href);
const imports = exhibits.map(([key, digest], i) => {
  const [person, name] = key.split('/');
  const file = '../user/examples/' + person + '/user/items/' + name + '.js';
  const src = fs.readFileSync(path.join(here, file), 'utf8').replaceAll('\r\n', '\n');
  if (createHash('sha256').update(src).digest('hex') !== digest) throw new Error('请核对公开地标和编号表：' + key);
  return `import * as m${i} from '${file}';`;
});
const source = `${imports.join('\n')}
import { prepare } from './boot.js';
await prepare([${imports.map((_, i) => 'm' + i).join(',')}]);
await import('../user/b/main.js');
document.getElementById('opening')?.remove();
window.__fcDesk.send('painted');`;
const result = await build({
  stdin: { contents: source, resolveDir: here, sourcefile: 'entry.js' },
  nodePaths: [modules], minify: true, format: 'esm', target: 'es2022',
  legalComments: 'inline', bundle: true, write: false, logLevel: 'error',
});
const code = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const policy = "default-src 'none'; base-uri 'none'; form-action 'none'; script-src 'unsafe-inline'; img-src data: blob:; connect-src data:; style-src 'unsafe-inline'; object-src 'none'; frame-src 'none'";
const page = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${policy}">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>方寸 · OpenWorld</title><style>
html,body{height:100%;margin:0;background:transparent;overflow:hidden}
#opening{position:fixed;inset:0;display:grid;place-items:center;pointer-events:none}
#opening:after{content:"";background:#498067;width:18px;height:18px;transform:rotate(45deg) skew(-12deg,-12deg);border-radius:4px;box-shadow:5px 5px #c98250}
</style></head><body><div id="opening" aria-label="正在准备小岛"></div>
<script id="fangcun-data" type="application/json"></script>
<script type="module">${code}</script></body></html>`;
fs.writeFileSync(path.join(out, 'Harbor.html'), page);
for (const name of ['NOTICE', 'LICENSE']) fs.copyFileSync(path.join(here, '../user', name), path.join(out, name));
console.log('桌角离线页面', Math.round(Buffer.byteLength(page) / 1024), 'KB，已核对', exhibits.length, '个内置地标。');
