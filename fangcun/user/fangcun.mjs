#!/usr/bin/env node
// 方寸：一条命令，从你的事情库得到一个双击就能打开的网页（0.4，59 号第五节）。私人数据在 ~/.protocol-chaos/fangcun/（或 FANGCUN_DATA）。
//   fangcun                  有快照就先长一遍（grow.mjs），再打出 ~/.protocol-chaos/fangcun/fangcun.html
//   fangcun --explore        另写一份仅留在本机的 .local.json，主动选中后能看物件的来由
//   fangcun --summaries       与 --explore 一起用，记录里额外带快照已有的近况
//   fangcun --records <文件>  使用 --world 时为 --explore 指定同一次生成的记录
//   fangcun --open           打完用默认浏览器打开
//   fangcun guide            打出给助手的说明（JUDGE.md）
//   fangcun --world <文件>    直接用指定的 world.json，不长（物件和公司标志从它旁边的 user/items/、assets/logos/ 找）
//   fangcun --out <文件>      写到别处
//   fangcun item <文件>       检查一个地标物件文件（照 ITEMS.md 写的）；fangcun materials 看调色板
// 页面不用联网、不用起服务。里面不带事情的标题和 id（页面可能被转发），长相的种子事先算好，和带标题时一模一样。
// 拖动可以转，双击回正面；右上角「开声音」放环境声，「存图」存两倍、三倍两张没有文字的 PNG（分享卡）。
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkItemSource } from './core/check.js';
import { randomUUID } from 'node:crypto';
import { drawingWorld, storiesFor } from './core/stories.js';
import { buildWorld, landmarks } from './core/world.js';
import { fallbackName } from './core/landmarks.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const DATA = process.env.FANGCUN_DATA || path.join(os.homedir(), '.protocol-chaos', 'fangcun');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
// fangcun item <文件> …：检查一个地标物件文件；fangcun materials：看调色板（都转给 a/cli.mjs，见 ITEMS.md）
// fangcun guide：把给助手的说明（JUDGE.md）打出来，助手照着导快照、做判断
if (args[0] === 'guide') { process.stdout.write(fs.readFileSync(path.join(here, 'JUDGE.md'), 'utf8')); process.exit(0); }
if (args[0] === 'item' || args[0] === 'materials') process.exit(spawnSync(process.execPath, [path.join(here, 'a/cli.mjs'), ...args], { stdio: 'inherit' }).status ?? 1);
const dist = path.join(here, 'dist/fangcun.js');
// 在仓库里跑时，画法的源码比打好的包新就先重打一遍（装好的包里没有 build.mjs，用自带的 dist）
const newest = (p) => { const s = fs.statSync(p); return s.isDirectory() ? Math.max(0, ...fs.readdirSync(p).map((n) => newest(path.join(p, n)))) : s.mtimeMs; };
if (fs.existsSync(path.join(here, 'build.mjs')) && (!fs.existsSync(dist) || ['b', 'web', 'core', 'a'].some((d) => newest(path.join(here, d)) > fs.statSync(dist).mtimeMs))) {
  spawnSync(process.execPath, [path.join(here, 'build.mjs')], { stdio: 'inherit' });
}
if (!fs.existsSync(dist)) { console.error(`没有 ${dist}：在仓库里先跑 node fangcun/user/build.mjs`); process.exit(1); }

// ---------------------------------------------------------------- 1. 长：有快照就跑 grow.mjs，缺判断时它会列出来（退出码 2）
let worldFile = opt('--world');
if (!worldFile) {
  if (fs.existsSync(path.join(DATA, 'snapshot.json'))) {
    const r = spawnSync(process.execPath, [path.join(here, 'grow.mjs')], { stdio: 'inherit', env: { ...process.env, FANGCUN_DATA: DATA } });
    if (r.status !== 0) process.exit(r.status ?? 1);
  }
  worldFile = ['world.auto.json', 'world.json'].map((f) => path.join(DATA, f)).find((f) => fs.existsSync(f));
  if (!worldFile) { console.error(`${DATA} 里既没有快照，也没有 world.json。让助手照说明第一步导出一份快照（说明：npx protocol-chaos-fangcun guide）。`); process.exit(1); }
}
const world = JSON.parse(fs.readFileSync(worldFile, 'utf8'));
const dir = path.dirname(path.resolve(worldFile));
const out = opt('--out') || path.join(DATA, 'fangcun.html');

// ---------------------------------------------------------------- 2. 只带这个世界用到的地标物件（先过检查）和公司标志
const items = {};
for (const { name, category } of landmarks(world)) {
  if (!/^[a-z0-9_]+$/i.test(name)) continue;
  const f = path.join(dir, 'user/items', `${name}.js`);
  if (!fs.existsSync(f)) { console.log(`注意：地标 ${name} 还没有物件文件，先用${fallbackName(category)}`); continue; }
  const src = fs.readFileSync(f, 'utf8'), problems = checkItemSource(src);
  if (problems.length) { console.log(`注意：${name}.js 没通过检查（${problems.join('；')}），先用${fallbackName(category)}`); continue; }
  items[name] = src;
}
let logo = null;
const brand = world.regions.flatMap((r) => r.parts.flatMap((p) => p.items || [])).find((it) => it.kind === 'logo_sign')?.brand;
if (brand && /^[a-z0-9_-]+$/i.test(brand)) {
  const svg = path.join(dir, 'assets/logos', `${brand}.svg`), meta = path.join(dir, 'assets/logos', `${brand}.json`);
  if (fs.existsSync(svg)) logo = { svg: fs.readFileSync(svg, 'utf8'), hex: fs.existsSync(meta) ? JSON.parse(fs.readFileSync(meta, 'utf8')).hex : '888888' };
  else console.log(`注意：公司标志 ${brand} 没有 assets/logos/${brand}.svg，楼上是一块空牌子`);
}

// ---------------------------------------------------------------- 3. 画面只带绘制字段，私人的对应表另存、另选
const clean = drawingWorld(world);
const shapes = {}, aliases = new Map();
for (const it of landmarks(clean)) {
  if (!aliases.has(it.name)) aliases.set(it.name, 'shape_' + aliases.size);
  const name = aliases.get(it.name);
  if (Object.hasOwn(items, it.name)) shapes[name] = items[it.name];
  it.name = name;
}
// 装入本机记录之前先按同一套摆放规则走一遍。没摆出来的分区、放不下的物件都不带出。
// 仅在 --explore 打包时执行。地标只读约定的数字高度来排座次，绝不在 Node 里执行物件源码。
function placedKeys() {
  const marks = new Map();
  for (const [name, src] of Object.entries(shapes)) {
    const meta = src.match(/export\s+const\s+meta\s*=\s*\{([^{}]*)\}/)?.[1];
    const height = Number(meta?.match(/\bheight["']?\s*:\s*([\d.]+)\s*(?:,|$)/)?.[1]) || 3;
    marks.set(name, { meta: { height }, default(b) { b.box(-0.5, -0.5, 0, 0.5, 0.5, 1, 'stone'); } });
  }
  const { scene } = buildWorld(clean, { items: marks });
  return new Set(scene.features.flatMap(f => f.keys));
}

let pair, companion;
if (args.includes('--explore')) {
  // 指定了世界时只读明确提供的配套记录，不去另一个人的目录里找同名 id。
  const recordsFile = opt('--records') || (opt('--world') ? null : path.join(dir, 'snapshot.json'));
  if (!recordsFile || !fs.existsSync(recordsFile)) {
    console.error('探索需要配套的记录。指定 --world 时，请用 --records 指向同一次生成的快照。');
    process.exit(1);
  }
  const source = JSON.parse(fs.readFileSync(recordsFile, 'utf8'));
  if (world.source?.repositoryVersion && source.version !== world.source.repositoryVersion) {
    console.error('世界与快照版本不匹配。请用同一份快照重新生成。');
    process.exit(1);
  }
  const events = Array.isArray(source) ? source : source.events;
  if (!Array.isArray(events)) { console.error('记录文件里没有事情列表。'); process.exit(1); }
  const placed = placedKeys();
  const available = storiesFor(world, events, { details: args.includes('--summaries') });
  const stories = Object.fromEntries(Object.entries(available).filter(([key]) => placed.has(key)));
  if (Object.keys(stories).length) {
    // 配对码仅用于防止拿错文件，不参与画法和动画，也不是加密密钥。
    pair = randomUUID();
    companion = JSON.stringify({ format: 'fangcun-local-1', pair, stories });
  } else console.log('没有找到可核对的来源，保留纯画面。');
}

// ---------------------------------------------------------------- 4. 一个 HTML
const json = JSON.stringify({ world: clean, logo, items: shapes, pair }).replace(/</g, '\\u003c');
const code = fs.readFileSync(dist, 'utf8').replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>方寸</title>
<style>
  html, body { margin: 0; height: 100%; background: #EFE9E1; }
  body { display: grid; place-items: center; overflow: hidden; }
  canvas { width: auto !important; height: auto !important; max-width: min(960px, 100vw); max-height: min(800px, 100vh); }
</style>
</head>
<body>
<script id="fangcun-data" type="application/json">${json}</script>
<script type="module">${code}</script>
</body>
</html>
`;
if (companion) {
  const local = out.replace(/\.html?$/i, '') + '.local.json';
  const temp = local + '.' + pair + '.tmp';
  try {
    fs.writeFileSync(temp, companion, { mode: 0o600, flag: 'wx' });
    fs.renameSync(temp, local);
  } finally { fs.rmSync(temp, { force: true }); }
  console.log(`仅供本人查看：${local}（包含事情，请勿转发）。打开网页后点「载入记录」选择它。`);
}
fs.writeFileSync(out, html);
console.log(`写好了：${out}（${Math.round(Buffer.byteLength(html) / 1024)} KB）。双击就能打开，不用联网。`);
if (args.includes('--open')) {
  const [cmd, ...rest] = process.platform === 'darwin' ? ['open', out] : process.platform === 'win32' ? ['cmd', '/c', 'start', '', out] : ['xdg-open', out];
  spawnSync(cmd, rest, { stdio: 'ignore' });
}
