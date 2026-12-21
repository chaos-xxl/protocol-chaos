#!/usr/bin/env node
// 从用户自己的事情库长出方寸（0.3，59 号第四节）。私人数据都在 ~/.protocol-chaos/fangcun/（或 FANGCUN_DATA），不进仓库：
//   snapshot.json    库的目录快照：助手用 context_pack 导出，只读（JUDGE.md 第一步）
//   judgement.json   助手的判断：顶层大事的调性、几处怎么分、每件事摆什么。只存在本机，不写回库
//   world.auto.json  这条命令算出来的世界，B 用 http://127.0.0.1:5176/b/?auto=1 打开
//   world.json       以前手工归组的那份（有的话拿来对照）
//
//   node fangcun/user/grow.mjs            检查、算世界、和手工那份对照；缺判断时写出 judgement.todo.json，退出码 2
//   node fangcun/user/grow.mjs --check    只检查快照和判断，不写世界
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { firstRecords, firstWorld, incomplete } from './core/first.js';
import { present, readJSON, saveLocal } from './core/local.mjs';
import { deriveWorld, TONES } from './derive.mjs';
import { worldSeed } from './core/scene.js';
import { BUILDING_KINDS, OUTDOOR } from './core/place/kinds.js';
import { IN_ROOM } from './core/land/house.js';
import { floorsFor } from './core/rules.js';
import { CATEGORIES, validColor, fallbackName } from './core/landmarks.js';

const DATA = process.env.FANGCUN_DATA || path.join(os.homedir(), '.protocol-chaos', 'fangcun');
const file = (name) => path.join(DATA, name);
const KINDS = new Set([...Object.keys(OUTDOOR), ...BUILDING_KINDS, ...IN_ROOM, 'landmark', 'ski_mountain', 'ski_lift', 'track', 'finish_arch']);
const checkOnly = process.argv.includes('--check');
const preview = process.argv.includes('--preview-full'), full = preview || process.argv.includes('--full');
const theme = process.argv.includes('--theme') ? process.argv[process.argv.indexOf('--theme') + 1] : null;

if (!present(file('snapshot.json'))) {
  console.error(`没有快照：${file('snapshot.json')}。让助手照说明第一步，用 context_pack 导出一份目录快照存在那里（说明：npx protocol-chaos-fangcun guide）。`);
  process.exit(1);
}
const snap = readJSON(file('snapshot.json'));
if (!Array.isArray(snap?.events) || incomplete(snap)) {
  console.error('快照不完整或未获授权。请先完成读取，保留上一次的岛。');
  process.exit(1);
}
const events = snap.events;
const judgement = present(file('judgement.json')) ? readJSON(file('judgement.json')) : {};
const previous = present(file('world.auto.json')) ? readJSON(file('world.auto.json')) : null;
const ids = new Set(events.map((e) => e.id));
const problems = [], notes = [];

// ---------------------------------------------------------------- 检查判断
for (const [id, t] of Object.entries(judgement.tones || {})) {
  if (!ids.has(id)) notes.push(`调性：${id} 不在快照里（可能已经删了），不用`);
  else if (t !== null && !TONES.includes(t)) problems.push(`调性：${id} 的「${t}」不在词表里（${TONES.join('、')}，或者 null 表示不算大事）`);
}
for (const [lead, parts] of Object.entries(judgement.groups || {})) {
  if (!ids.has(lead)) { notes.push(`分法：${lead} 不在快照里，不用`); continue; }
  if (!Array.isArray(parts) || !parts.length) { problems.push(`分法：${lead} 要是一个非空数组`); continue; }
  for (const p of parts) {
    if (!p.key || !Array.isArray(p.events) || !p.events.length) problems.push(`分法：${lead} 里每一处要有 key 和 events`);
    for (const id of p.events || []) if (!ids.has(id)) notes.push(`分法：${lead}/${p.key} 里的 ${id} 不在快照里，不算`);
  }
}
const landmarks = new Map();
for (const [id, list] of Object.entries(judgement.items || {})) {
  if (!ids.has(id)) { notes.push(`物件：${id} 不在快照里，不用`); continue; }
  for (const it of list) {
    const kind = typeof it === 'string' ? it : it?.kind;
    if (!KINDS.has(kind)) problems.push(`物件：${id} 的「${kind}」不在词表里`);
    if (it?.coat != null && (!['cat', 'dog'].includes(kind) || !['black', 'ginger', 'tan', 'white', 'grey'].includes(it.coat))) problems.push(`物件：${id} 的毛色要写 black、ginger、tan、white 或 grey`);
    if (it?.room != null && (kind !== 'curtains' || !['nursery', 'bedroom'].includes(it.room))) problems.push(`物件：${id} 的 room 只用于窗帘，填 nursery 或 bedroom`);
    if (it?.rack != null && (!['bike', 'surfboard'].includes(kind) || typeof it.rack !== 'boolean')) problems.push(`物件：${id} 的 rack 只用于侧挂配对的自行车和冲浪板，填 true 或 false`);
    if (kind === 'landmark') {
      if (!/^[a-z0-9_]+$/.test(it.name || '')) problems.push(`物件：${id} 的地标要有英文蛇形的 name`);
      else landmarks.set(it.name, landmarks.get(it.name) ?? it.category);
      if (it.category != null && !CATEGORIES.includes(it.category)) notes.push(`地标 ${it.name} 的类型不在词表里，可选 ${CATEGORIES.join('、')}`);
      if (it.color != null && !validColor(it.color)) notes.push(`地标 ${it.name} 的主色应为 #RRGGBB 或材质名，先用模板原色`);
    }
    if (kind === 'logo_sign') { if (!it.brand) problems.push(`物件：${id} 的 logo_sign 要写 brand`); else if (!fs.existsSync(file(`assets/logos/${it.brand}.svg`))) notes.push(`物件：公司标志 ${it.brand} 还没有 assets/logos/${it.brand}.svg，画的时候是一块空牌子`); }
  }
}
for (const [name, category] of landmarks) if (!fs.existsSync(file(`user/items/${name}.js`))) notes.push(`地标 ${name} 还没有物件文件 user/items/${name}.js，先用${fallbackName(category)}`);
if (judgement.repositoryVersion && judgement.repositoryVersion !== snap.version) notes.push(`判断是照 ${judgement.repositoryVersion} 做的，快照是 ${snap.version}：只有新出现的顶层大事要补调性，新的事要不要摆东西看情况`);

// 旧判断仍保留地点和物件的位置。过期的往事选择不沿用，改由本次快照里的真实关系补足。
let keepsakes;
if (judgement.keepsakes !== undefined) {
  if (!Array.isArray(judgement.keepsakes)) problems.push('keepsakes 请填写从地上到地下的记录对。');
  else if (snap.version == null || judgement.repositoryVersion !== snap.version) notes.push('往事选择没有对应当前快照版本，已改为自动查找。');
  else keepsakes = judgement.keepsakes.slice(0, 3).map(row => ({ from: row?.from, to: row?.to, via: row?.via }));
}

// ---------------------------------------------------------------- 算世界
const { world: rich, lines, needTone, tree } = deriveWorld(events, { judgement, source: { protocolVersion: snap.protocolVersion, repositoryVersion: snap.version, judgedFor: judgement.repositoryVersion || null, highlights: judgement.highlights, keepsakes } });
for (const n of notes) console.log('注意：' + n);
for (const p of problems) console.log('问题：' + p);
if (problems.length) process.exit(1);

// 空白和独立记录也能入岛。已有完整图时继续原规则，已有起步岛时不因补齐层级突然换景。
const ready = rich.regions.length > 0 && !needTone.length;
const keep = !!previous?.first && !full;
// 第一次只给出海边或森林、还没有物件时，同一处风景也可以先住进起步岛。
const [only] = rich.regions;
const bare = !previous?.regions?.length && rich.regions.length === 1 &&
  (only.tone === 'beach' || only.tone === 'forest') && only.parts.every(p => !p.items.length);
const initial = !full && (bare || (!rich.regions.length && (!needTone.length || !previous?.regions?.length)));
const start = keep || initial;
if (full && !rich.regions.length && !needTone.length) {
  console.error('暂时没有足够的分组生成完整地形。保留原来的岛。'); process.exit(2);
}
if (needTone.length) {
  const todo = {
    repositoryVersion: snap.version,
    说明: '照说明第三节判断（npx protocol-chaos-fangcun guide），把结果并进 judgement.json（tones 必填；groups、items 可选），再跑一次',
    tones: Object.fromEntries(needTone.map((r) => [r.id, null])),
    要判断的顶层大事: needTone.map((r) => ({ id: r.id, title: r.title || '', 件数: tree.size(r.id), 下级: tree.children(r.id).slice(0, 12).map((c) => c.title || c.id) })),
  };
  saveLocal(file('judgement.todo.json'), JSON.stringify(todo, null, 1) + '\n');
  console.log(`还有 ${needTone.length} 件顶层大事没有调性，写在 ${file('judgement.todo.json')}。照说明第三节判断（npx protocol-chaos-fangcun guide），并进 judgement.json 再跑一次。`);
  if (!start || checkOnly) {
    for (const l of lines) console.log('  ' + l);
    process.exit(2);
  }
}
if (!preview && !needTone.length && present(file('judgement.todo.json'))) fs.unlinkSync(file('judgement.todo.json'));
if (start && !checkOnly) {
  const records = firstRecords(snap);
  const world = firstWorld(records, { judgement, theme: theme || previous?.first?.theme, version: snap.version });
  saveLocal(file('world.auto.json'), JSON.stringify(world, null, 1) + '\n');
  console.log(`起步岛 · ${world.first.theme === 'bay' ? '海湾' : '林谷'}。带入 ${records.length} 件事，${world.first.spots.length} 处可找。布景不代表个人经历。`);
  if (ready) console.log('已经能生成完整地形。用 --preview-full 先看另一份，喜欢再用 --full 换到新地形。');
  process.exit(0);
}
const world = rich;
for (const l of lines) console.log('  ' + l);
for (const r of world.regions) console.log(`  [${r.tone}] ${r.title} ${r.count}：${r.parts.map((p) => `${p.title} ${p.count}${p.items.length ? `〔${p.items.map((it) => it.name || it.kind).join('、')}〕` : ''}`).join('；')}`);
if (checkOnly) process.exit(0);
// 同一个世界改标题不挪动树和房子。换了主要事情或地形则重新取种子。
const outline = w => JSON.stringify(w.regions.map(r => [r.tone, r.eventIds, r.parts.map(p => [p.key, p.eventIds])]));
if (previous && !previous.first && outline(previous) === outline(world)) world.seed = worldSeed(previous);
world.seed ??= worldSeed(world);
const target = file(preview ? 'world.preview.json' : 'world.auto.json');
saveLocal(target, JSON.stringify(world, null, 1) + '\n');
console.log(`写好了：${target}。`);
if (preview) process.exit(0);

// ---------------------------------------------------------------- 和手工那份对照
if (fs.existsSync(file('world.json'))) {
  const hand = JSON.parse(fs.readFileSync(file('world.json'), 'utf8'));
  const itemsOf = (p) => (p.items || []).map((it) => it.name || it.kind).sort().join('、') || '—';
  console.log('\n和手工那份对照（手工 → 自动）：');
  const used = new Set();
  for (const h of hand.regions) {
    const a = world.regions.find((r) => !used.has(r) && (r.eventIds || []).some((id) => (h.eventIds || []).includes(id))) || world.regions.find((r) => !used.has(r) && r.tone === h.tone);
    if (!a) { console.log(`  ${h.key}（${h.tone} ${h.count}）→ 自动的没有这件`); continue; }
    used.add(a);
    console.log(`  ${h.key} → ${a.title}：调性 ${h.tone}${h.tone === a.tone ? '' : ` → ${a.tone}`}，件数 ${h.count} → ${a.count}`);
    const pUsed = new Set();
    for (const hp of h.parts) {
      const ap = a.parts.find((p) => !pUsed.has(p) && (p.key === hp.key || (p.eventIds || []).some((id) => (hp.eventIds || []).includes(id))));
      if (!ap) { console.log(`    ${hp.key} ${hp.count} 件 ${floorsFor(hp.count)} 层〔${itemsOf(hp)}〕→ 没有`); continue; }
      pUsed.add(ap);
      const same = hp.count === ap.count && itemsOf(hp) === itemsOf(ap);
      console.log(`    ${hp.key} ${hp.count} 件 ${floorsFor(hp.count)} 层〔${itemsOf(hp)}〕→ ${same ? '一样' : `${ap.count} 件 ${floorsFor(ap.count)} 层〔${itemsOf(ap)}〕`}`);
    }
    for (const ap of a.parts) if (!pUsed.has(ap)) console.log(`    （手工没有）→ ${ap.title} ${ap.count} 件〔${itemsOf(ap)}〕`);
  }
  for (const a of world.regions) if (!used.has(a)) console.log(`  （手工没有）→ ${a.title}（${a.tone} ${a.count}）`);
  console.log(`  地面 ${hand.ground?.count ?? '?'} → ${world.ground.count}`);
}
