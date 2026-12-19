// 只用虚构样例和隔离的临时目录。node --test test/*.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deriveWorld, normItems } from '../derive.mjs';
import { buildWorld } from '../core/world.js';
import { drawingWorld, storiesFor, openStories } from '../core/stories.js';

const load = path => JSON.parse(readFileSync(path, 'utf8'));
const example = (name, file) => load(new URL(`../examples/${name}/${file}.json`, import.meta.url));
const keyOf = (world, id) => {
  let key;
  drawingWorld(world, { visit: (row, k) => { if (row.kind && row.eventIds.includes(id)) key = k; } });
  return key;
};

test('被挪到别的分区的物件仍然认原来的事，房间和海滩上的相机互不串用', () => {
  const events = example('cafe', 'matters'), world = example('cafe', 'world');
  const book = storiesFor(world, events, { details: true });
  for (const id of ['m069', 'm068', 'm079', 'm054', 'm063']) {
    const story = book[keyOf(world, id)];
    assert.deepEqual(story.records.map(r => r.title), [events.find(e => e.id === id).title]);
  }
  assert.match(book[keyOf(world, 'm080')].records[0].summary, /水龙头/);
  assert.match(book.r0p0.records[0].title, /9 点开门/);
  assert.deepEqual(storiesFor(world, example('diver', 'matters')), {});
});

test('同一物件去重时保留多条来由，两只猫用各自的 ref，不能串成同一只', () => {
  const it = { kind: 'crib', eventIds: ['a'] };
  const merged = normItems([it, { kind: 'crib', eventIds: ['b', 'a'] }]);
  assert.deepEqual(merged[0].eventIds, ['a', 'b']);
  assert.deepEqual(it.eventIds, ['a']);
  const w = example('illustrator', 'world');
  const cat = w.regions.flatMap(r => r.parts.flatMap(p => p.items)).filter(i => i.kind === 'cat');
  assert.deepEqual(cat.map(it => it.eventIds), [['m078', 'm079'], ['m078', 'm083']]);
  assert.notEqual(keyOf(w, 'm079'), keyOf(w, 'm083'));
  const book = storiesFor(w, example('illustrator', 'matters'), { highlights: { m078: 'm079' } });
  const a = book[keyOf(w, 'm079')].records, b = book[keyOf(w, 'm083')].records;
  assert.match(a[0].title, /墨鱼的慢性肾病/);
  assert.match(b[0].title, /年糕.*绝育/);
  assert.equal(b.length, 2);
  assert.match(a[1].title, /两只猫/);
  assert.deepEqual(a[1], b[1]);
});

test('取消、只剩取消的上级、伪造的来源或无关的重点不出现在记录里', () => {
  const events = [
    { id: 'a', tone: 'beach', title: '出海' },
    { id: 'b', parent: 'a', title: '船', items: [{ kind: 'boat', eventIds: ['c'] }], progress: { text: '明天整理甲板' } },
    { id: 'c', parent: 'a', title: '别的事' },
    { id: 'd', parent: 'a', title: '已取消', state: 'cancelled', items: ['bike'] },
    { id: 'e', parent: 'd', title: '随上级取消', items: ['cat'] },
    { id: 'f', parents: [{ id: 'd' }, 'a'], title: '仍有上级', items: ['dog'] },
  ];
  const { world } = deriveWorld(events);
  const book = storiesFor(world, events, { highlights: { b: 'c' } });
  assert.deepEqual(book[keyOf(world, 'b')].records, [{ title: '船' }]);
  assert.equal(keyOf(world, 'd'), undefined);
  assert.equal(keyOf(world, 'e'), undefined);
  assert.ok(keyOf(world, 'f'));
  assert.equal(storiesFor(world, events, { details: true })[keyOf(world, 'b')].records[0].summary, '明天整理甲板');
  events[1].state = 'cancelled';
  assert.equal(storiesFor(world, events)[keyOf(world, 'b')], undefined);
});

test('配套记录仅包含能走近的地点和物件，没摆出来的分区不带出', t => {
  const dir = mkdtempSync(join(tmpdir(), 'fc-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = name => fileURLToPath(new URL('../examples/cafe/' + name + '.json', import.meta.url));
  execFileSync(process.execPath, [
    fileURLToPath(new URL('../fangcun.mjs', import.meta.url)), '--world', file('world'),
    '--explore', '--records', file('matters'), '--summaries',
  ], { env: { ...process.env, HOME: dir, FANGCUN_DATA: dir } });
  const { scene } = buildWorld(load(file('world')));
  const keys = new Set(scene.features.flatMap(f => f.keys));
  const { stories } = load(join(dir, 'fangcun.local.json'));
  assert.deepEqual(new Set(Object.keys(stories)), keys);
  const all = storiesFor(load(file('world')), load(file('matters')));
  const left = Object.keys(all).filter(k => !keys.has(k));
  assert.ok(left.length);
  assert.match(JSON.stringify(stories), /水龙头/);
  assert.match(JSON.stringify(stories), /9 点开门/);
});

test('地标比格子多时，只给放得下的地标打包记录，排位时不执行用户源码', t => {
  const dir = mkdtempSync(join(tmpdir(), 'fc-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, 'user', 'items'), { recursive: true });
  const events = [{ id: 'beach', title: '海边', tone: 'beach' }];
  for (const n of [1, 2, 3, 4]) {
    const name = 'tower_' + n;
    events.push({ id: name, parent: 'beach', title: '第' + n + '座塔', items: [{ kind: 'landmark', name }] });
    writeFileSync(join(dir, 'user', 'items', name + '.js'),
      'export const meta = { footprint: [1, 1], height: ' + n + ' };\n' +
      'throw new Error("打包时不应执行物件源码");\nexport default function build(b) {}');
  }
  writeFileSync(join(dir, 'snapshot.json'), JSON.stringify({ version: 1, events }));
  execFileSync(process.execPath, [fileURLToPath(new URL('../fangcun.mjs', import.meta.url)), '--explore'],
    { env: { ...process.env, HOME: dir, FANGCUN_DATA: dir } });
  const { stories } = load(join(dir, 'fangcun.local.json'));
  // “海边”是地形自己的记录。三座塔各自有图注，没挤进岛上的第一座塔没有。
  const { r0, ...towers } = stories;
  assert.deepEqual(r0.records, [{ title: '海边' }]);
  const names = Object.values(towers).flatMap(s => s.records.map(r => r.title));
  assert.deepEqual(names.sort(), ['第2座塔', '第3座塔', '第4座塔']);
});

test('生成前后改名不重排，离线主文件无记录，配对不符时拒绝打开', t => {
  const dir = mkdtempSync(join(tmpdir(), 'fc-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const env = { ...process.env, HOME: dir, FANGCUN_DATA: dir };
  const run = (file, ...args) => execFileSync(process.execPath, [fileURLToPath(new URL('../' + file, import.meta.url)), ...args], { env });
  const events = [
    { id: 'example_root_private', title: '内部标题甲', parents: [] },
    { id: 'example_item_private', title: '内部标题乙', parents: ['example_root_private'], progress: '私下准备买板' },
  ];
  const save = () => writeFileSync(join(dir, 'snapshot.json'), JSON.stringify({ version: 2, events }));
  save();
  writeFileSync(join(dir, 'judgement.json'), JSON.stringify({
    tones: { example_root_private: 'beach' },
    items: { example_item_private: [{ kind: 'surfboard', ref: '隐私名称', label: '私人别名', comment: '内部备注' }] },
  }));
  run('grow.mjs');
  const before = drawingWorld(load(join(dir, 'world.auto.json')));
  events[1].title = '内部标题丙';
  save();
  run('fangcun.mjs', '--explore');
  assert.deepEqual(drawingWorld(load(join(dir, 'world.auto.json'))), before);
  const page = readFileSync(join(dir, 'fangcun.html'), 'utf8');
  const data = JSON.parse(page.match(/<script id="fangcun-data"[^>]*>([\s\S]*?)<\/script>/)[1]);
  assert.doesNotMatch(page, /example_(root|item)_private|内部标题|私下准备|隐私名称|私人别名|内部备注/);
  assert.doesNotMatch(JSON.stringify(data), /eventIds|summary|progress|stories/);
  const f = join(dir, 'fangcun.local.json'), local = load(f);
  if (process.platform !== 'win32') assert.equal(statSync(f).mode & 0o077, 0);
  assert.match(JSON.stringify(openStories(local, data.pair)), /内部标题丙/);
  assert.doesNotMatch(JSON.stringify(local), /私下准备|example_item_private|内部备注/);
  assert.throws(() => openStories(local, 'other'), /不匹配/);
  run('fangcun.mjs', '--explore', '--summaries');
  assert.match(JSON.stringify(load(f)), /私下准备/);
  assert.throws(() => openStories(load(f), data.pair), /不匹配/);
});
