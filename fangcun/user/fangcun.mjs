#!/usr/bin/env node
// 方寸：一条命令，从你的事情库得到一个双击就能打开的网页（0.4，59 号第五节）。私人数据在 ~/.protocol-chaos/fangcun/（或 FANGCUN_DATA）。
//   fangcun                  有快照就先长一遍（grow.mjs），再打出 ~/.protocol-chaos/fangcun/fangcun.html
//   fangcun --first          不读取任何旧记录，从海湾开始。--theme forest 可选林谷
//   fangcun --input <文件>   只带入明确给出的几条记录，支持独立或嵌套条目
//   fangcun --preview-full   将补齐了层级的完整地形写成另一份。--full 确认换景
//   fangcun --private        为本人另存含标题的 .private.html，打开就能看物件的来由
//   fangcun --explore        另写 .local.json，打开风景网页后主动选取记录
//   fangcun --summaries       与 --private 或 --explore 一起用，额外带入获准的近况
//   fangcun --captions       额外带入逐条挑选的本机图注，和近况分开
//   fangcun --records <文件>  使用 --world 时指定同一次生成的记录
//   fangcun --desktop        另写同名 .island，配对时带配对码和洞室数，不含文字、标志或脚本
//   fangcun --open           打完用默认浏览器打开，单独使用不会清理旧记录
//   fangcun --remove-unselected  明确移除上次配套、本次未选的私人版或记录副本
//   fangcun mcp              仅在对话中看虚构风景。启动时可用 --island <文件> 选一座岛
//   fangcun guide            打出给助手的说明（JUDGE.md）
//   fangcun --world <文件>    直接用指定的 world.json，不长（物件和公司标志从它旁边的 user/items/、assets/logos/ 找）
//   fangcun --out <文件>      写到别处
//   fangcun item <文件>       检查一个地标物件文件（照 ITEMS.md 写的）；fangcun materials 看调色板
// 页面不用联网、不用起服务。风景版不带事情的标题和 id，长相的种子事先算好，和带标题时一模一样。
// 拖动可以转，双击回正面；右上角「开声音」放环境声，「存图」存两倍、三倍两张没有文字的 PNG（分享卡）。
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkItemSource } from './core/check.js';
import { randomUUID } from 'node:crypto';
import { firstRecords, firstWorld, incomplete, THEMES } from './core/first.js';
import { exported, present, readJSON, saveGroup } from './core/local.mjs';
import { packIsland, readIsland, MAX_ISLAND } from './core/island.js';
import { drawingWorld, storiesFor } from './core/stories.js';
import { buildWorld, landmarks } from './core/world.js';
import { fallbackName } from './core/landmarks.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const DATA = process.env.FANGCUN_DATA || path.join(os.homedir(), '.protocol-chaos', 'fangcun');
const args = process.argv.slice(2);
function opt(name) {
  const i = args.indexOf(name);
  if (i === -1) return null;
  if (!args[i + 1] || args[i + 1].startsWith('--')) throw new Error(name + ' 需要一个值。');
  return args[i + 1];
}
// fangcun item <文件> …：检查一个地标物件文件；fangcun materials：看调色板（都转给 a/cli.mjs，见 ITEMS.md）
// fangcun guide：把给助手的说明（JUDGE.md）打出来，助手照着导快照、做判断
if (args[0] === 'mcp') {
  // 在构建检查和读取快照之前分流。标准输出只允许协议消息。
  const { serve } = await import('./core/mcp.mjs');
  try { await serve(args.slice(1)); }
  catch (err) { console.error(err.message); process.exitCode = 1; }
  await new Promise(resolve => process.stdout.end(resolve));
  process.exit(process.exitCode || 0);
}
if (args[0] === 'guide') { process.stdout.write(fs.readFileSync(path.join(here, 'JUDGE.md'), 'utf8')); process.exit(0); }
if (args[0] === 'item' || args[0] === 'materials') process.exit(spawnSync(process.execPath, [path.join(here, 'a/cli.mjs'), ...args], { stdio: 'inherit' }).status ?? 1);
const dist = path.join(here, 'dist/fangcun.js');
// 在仓库里跑时，画法的源码比打好的包新就先重打一遍（装好的包里没有 build.mjs，用自带的 dist）
const newest = (p) => { const s = fs.statSync(p); return s.isDirectory() ? Math.max(0, ...fs.readdirSync(p).map((n) => newest(path.join(p, n)))) : s.mtimeMs; };
if (fs.existsSync(path.join(here, 'build.mjs')) && (!fs.existsSync(dist) || ['b', 'web', 'core', 'a'].some((d) => newest(path.join(here, d)) > fs.statSync(dist).mtimeMs))) {
  const result = spawnSync(process.execPath, [path.join(here, 'build.mjs')], { stdio: 'inherit' });
  if (result.status !== 0) process.exit(1);
}
if (!fs.existsSync(dist)) { console.error(`没有 ${dist}：在仓库里先跑 node fangcun/user/build.mjs`); process.exit(1); }

// ---------------------------------------------------------------- 1. 长：有快照就跑 grow.mjs，缺判断时它会列出来（退出码 2）
const input = opt('--input'), theme = opt('--theme');
const preview = args.includes('--preview-full'), full = args.includes('--full'), first = args.includes('--first');
let worldFile = opt('--world'), records = null, world;
const independent = first || !!input;
if ((theme && !THEMES.includes(theme)) || [independent, !!worldFile, preview, full].filter(Boolean).length > 1 ||
    (input && first) || (independent && opt('--records')) || (theme && (worldFile || preview || full)))
  throw new Error('请选择一份来源。--first 或 --input 文件 可配 --theme bay 或 forest。');
// 看一眼预置风景不会覆盖刚导入的个人岛或它的记录。
const filename = first ? `fangcun.${theme || 'bay'}.html` : input ? 'fangcun.first.html' : preview ? 'fangcun.preview.html' : 'fangcun.html';
const out = path.resolve(opt('--out') || path.join(DATA, filename));
const stem = out.replace(/\.html?$/i, ''), local = stem + '.local.json';
const personal = args.includes('--private'), paired = args.includes('--explore');
const removeUnselected = args.includes('--remove-unselected');
const privateFile = stem + '.private.html';
if (/\.private\.html?$/i.test(out)) throw new Error('请给 --out 指定风景网页的名字。私人版会自动加上 .private.html。');
const desktop = args.includes('--desktop') ? stem + '.island' : null;
if (desktop && present(desktop)) {
  if (fs.statSync(desktop).size > MAX_ISLAND) throw new Error('请用 --out 另起文件名。');
  readIsland(fs.readFileSync(desktop, 'utf8'));
}
if (preview && [path.resolve(DATA, 'fangcun.html'), path.resolve(DATA, 'fangcun.first.html')].includes(out))
  throw new Error('预览请另存，不要覆盖原来的岛。');
for (const source of [input, worldFile, opt('--records'), ...['snapshot.json', 'judgement.json', 'world.auto.json', 'world.json'].map(f => path.join(DATA, f))]) {
  if (source && [out, local, privateFile, desktop].includes(path.resolve(source))) throw new Error('请将输出另存，不要覆盖输入文件。');
}
// 旧助手可能只传 --open。先核对输出方式，避免重写地形或把私人版悄悄换成风景版。
const prior = (present(local) || present(privateFile)) ? exported(out) : null;
const hadPrivate = prior?.edition && present(privateFile), hadPair = prior?.pair && present(local);
if (!removeUnselected && ((hadPrivate && !personal) || (hadPair && !paired))) {
  const previous = [hadPrivate && '--private', hadPair && '--explore'].filter(Boolean).join(' ');
  console.error(`上次的网页和记录已保留，未打开新页面。更新原文件请用 ${previous}，或用 --out 新名字.html 另存。`);
  console.error('只有确定要移除本次未选的配套副本时，才加 --remove-unselected。');
  process.exit(1);
}
if (independent) {
  const source = input ? readJSON(input) : [];
  records = firstRecords(source);
  const saved = source.format === 'fangcun-notes-1' ? source.theme : null;
  world = firstWorld(records, { theme: theme || saved });
} else if (!worldFile) {
  const snap = path.join(DATA, 'snapshot.json');
  const existing = ['world.auto.json', 'world.json'].map(f => path.join(DATA, f)).find(present);
  if (present(snap)) {
    const options = preview ? ['--preview-full'] : full ? ['--full'] : theme ? ['--theme', theme] : [];
    const r = spawnSync(process.execPath, [path.join(here, 'grow.mjs'), ...options],
      { stdio: 'inherit', env: { ...process.env, FANGCUN_DATA: DATA } });
    if (r.status !== 0) process.exit(r.status ?? 1);
    worldFile = path.join(DATA, preview ? 'world.preview.json' : 'world.auto.json');
  } else if (preview || full) throw new Error('换景需要完整的快照。已保留上一次的岛。');
  else if (existing) worldFile = existing;
  else {
    const prior = exported(out);
    const empty = prior?.world?.first?.spots?.length === 0 && !prior.pair;
    if ((present(out) && !empty) || present(local) || present(path.join(DATA, 'judgement.json')))
      throw new Error('没有读到上次的来源，已有文件保持不动。用 --first 可单独打开一座空白岛。');
    records = [];
    world = firstWorld(records, { theme: theme || prior?.world?.first?.theme });
  }
}
world ||= readJSON(worldFile);
const dir = worldFile ? path.dirname(path.resolve(worldFile)) : path.dirname(out);
if (world.first && records?.length === 0)
  console.log('先看看预置风景。打开网页就能带第一件事上岛，无需提供完整的记忆。');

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
// 仅为本人版或配对版打包时执行。地标只读约定的数字高度来排座次，绝不在 Node 里执行物件源码。
function placedSites() {
  const marks = new Map();
  for (const [name, src] of Object.entries(shapes)) {
    const meta = src.match(/export\s+const\s+meta\s*=\s*\{([^{}]*)\}/)?.[1];
    const height = Number(meta?.match(/\bheight["']?\s*:\s*([\d.]+)\s*(?:,|$)/)?.[1]) || 3;
    marks.set(name, { meta: { height }, default(b) { b.box(-0.5, -0.5, 0, 0.5, 0.5, 1, 'stone'); } });
  }
  const { scene } = buildWorld(clean, { items: marks });
  // 和浏览器 featuresOf 一致。外摆区和店内可能属于同一地点，一个地点也可能挂了几条记录。
  const sites = new Map();
  for (const f of scene.features) if (f.keys.length) sites.set(f.kind + '/' + f.keys.join('/'), f.keys);
  return [...sites.values()];
}

let book, coverage;
if (personal || paired) {
  // 指定了世界时只读明确提供的配套记录，不去另一个人的目录里找同名 id。
  const recordsFile = opt('--records') || (opt('--world') ? null : path.join(dir, 'snapshot.json'));
  if (!records && (!recordsFile || !present(recordsFile))) {
    console.error('探索需要配套的记录。指定 --world 时，请用 --records 指向同一次生成的快照。');
    process.exit(1);
  }
  const source = records || readJSON(recordsFile);
  if (incomplete(source)) {
    console.error('记录不完整或未获授权，已保留上一次的岛。');
    process.exit(1);
  }
  if (world.source?.repositoryVersion != null && source.version !== world.source.repositoryVersion) {
    console.error('世界与快照版本不匹配。请用同一份快照重新生成。');
    process.exit(1);
  }
  const events = records || (world.first ? firstRecords(source) : Array.isArray(source) ? source : source.events);
  if (!Array.isArray(events)) { console.error('记录文件里没有事情列表。'); process.exit(1); }
  const sites = world.first ? clean.first.spots.map(s => [s.key]) : placedSites();
  const placed = new Set(sites.flat()), past = [], report = {};
  const stories = storiesFor(world, events, { details: args.includes('--summaries'), captions: args.includes('--captions'), placed, past, explain: true, report });
  const keys = Object.keys(stories);
  const visible = sites.filter(site => site.some(k => stories[k]));
  const displayed = Object.values(stories).flatMap(entry => entry.records).concat(past.map(m => m.past));
  const notes = new Set(displayed.filter(r => r.summary).map(r => JSON.stringify([r.title, r.summary]))).size;
  const captions = new Set(displayed.filter(r => r.caption).map(r => JSON.stringify([r.title, r.caption]))).size;
  const bare = visible.filter(site => {
    const first = site.map(k => stories[k]?.records[0]).find(Boolean);
    return !first.summary && !first.caption;
  }).length + past.filter(m => !m.past.summary && !m.past.caption).length;
  coverage = { keys, sites: visible.length, rooms: past.length, notes };
  console.log(`可读内容 · 地上 ${coverage.sites} 处 · 地下 ${coverage.rooms} 件往事 · ${notes} 条近况（相同内容只算一次）`);
  if (visible.length) {
    // 配对码只防拿错文件，不参与画法和动画，也不是加密密钥。
    book = { format: 'fangcun-local-1', pair: randomUUID(), stories, ...(past.length && { memories: past }) };
    if (args.includes('--captions')) console.log(`另带入 ${captions} 条所选图注。`);
    if (bare) console.log(`${bare} 处首条记录只有标题。请核对是否还有本人愿意展示的近况或图注。`);
    if (!notes && !captions) console.log(args.includes('--summaries') ? '可读记录中没有近况，只展示已有标题。' : '默认只带标题。本人允许带入近况时可加 --summaries。');
    if (world.source?.keepsakes?.length) console.log(`手选往事核实 ${report.chosen || 0} / ${world.source.keepsakes.length} 组。其余位置按现有关系查找。`);
    if (!past.length && !world.first) console.log('没有可从地上核对的往事，本次不开地下洞室。');
    const broad = keys.filter(k => stories[k].records[0].background);
    if (broad.length) console.log(`${broad.length} 处物件只有共同背景。可在 judgement.json 的 items 里分别选定具体小事（detail）。`);
  } else if (events.length || !world.first) {
    console.error('没有找到可核对的来源。请核对世界和记录是否来自同一次生成，并给已摆出的物件指定具体来源。未替换已有网页。');
    process.exit(3);
  } else {
    console.log('还没有可展示的记录。本次只生成起步风景，打开后可以带一件事上岛。');
    if (personal && !first) process.exitCode = 3;
  }
} else if (args.includes('--summaries') || args.includes('--captions')) console.log('仅生成风景。要看自己的记录，请加 --private 或 --explore。');

// ---------------------------------------------------------------- 4. 风景版只带画法。私人版另存，所有文字只进入数据块。
const pair = paired ? book?.pair : undefined;
const companion = pair && JSON.stringify(book);
const edition = personal ? book?.pair : undefined;
const code = fs.readFileSync(dist, 'utf8').replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
function page(mine) {
  const data = mine ? { personal: book, edition } : { pair, edition, coverage: pair ? coverage : undefined };
  const json = JSON.stringify({ world: clean, logo, items: shapes, ...data }).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${mine ? '方寸 · 私人版 · 请勿转发' : '方寸'}</title>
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
}

// 只有旧网页和旁边的记录配对时才移除这份过期副本。用户给的快照和同名无关文件保留。
let matched = false;
if (present(local)) {
  try {
    const book = readJSON(local);
    matched = book?.format === 'fangcun-local-1' && !!book.pair && book.pair === prior?.pair;
  } catch { /* 无法核实来源，原文件保持原样。 */ }
}
if (companion && present(local) && !matched)
  throw new Error('旁边已有不配套的同名记录。请用 --out 指定一个新文件名。');
const html = page(false), files = [[out, html]];
if (present(privateFile) && (edition || prior?.edition)) {
  const old = exported(privateFile);
  const ours = !!prior?.edition && prior.edition === old?.edition &&
    old.personal?.format === 'fangcun-local-1' && old.personal.pair === old.edition;
  if (!ours && edition) throw new Error('同名私人版无法核对。请用 --out 指定新文件名。');
  if (ours && !edition && (personal || removeUnselected)) files.push([privateFile, null]);
}
if (edition) files.push([privateFile, page(true)]);
if (companion || (matched && (paired || removeUnselected))) files.push([local, companion || null]);
if (desktop) files.push([desktop, await packIsland(clean, { pair, rooms: coverage?.rooms, items: shapes })]);
saveGroup(files);
if (files.some(([file, value]) => file === privateFile && value === null)) console.log('已切换输出方式，已移除上次与此网页配套的私人版。');
if (files.some(([file, value]) => file === local && value === null)) console.log('已移除上次与此网页配套的 .local.json。');
if (companion) {
  console.log(`仅供本人查看：${local}（包含事情，请勿转发）。打开网页后点「载入记录」选择它。`);
}
if (desktop) {
  console.log('桌角小岛：' + desktop + '（不含标题。自定义地标使用模板，标志留白）。');
}
console.log(`风景版：${out}（${Math.round(Buffer.byteLength(html) / 1024)} KB）。不含记录。`);
if (edition) console.log(`本人请打开：${privateFile}（内含明文记录，请勿转发）。`);
else if (!paired && !first && !world.first) console.log('想打开就看到自己的事，请在本机用 --private --open 重新生成。');
if (args.includes('--open') && !process.exitCode) {
  const target = edition ? privateFile : out;
  const [cmd, ...rest] = process.platform === 'darwin' ? ['open', target] : process.platform === 'win32' ? ['cmd', '/c', 'start', '', target] : ['xdg-open', target];
  const result = spawnSync(cmd, rest, { stdio: 'ignore' });
  if (result.status !== 0) console.error('未能自动打开，请双击 ' + target);
}
