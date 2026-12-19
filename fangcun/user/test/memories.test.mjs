import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildWorld, landmarkNames } from '../core/world.js';
import { drawingWorld, storiesFor, openStories } from '../core/stories.js';
import { featuresOf, describe } from '../b/features.js';
import { reading, underground, roomAt } from '../b/below.js';

const read = f => JSON.parse(readFileSync(f, 'utf8'));
const file = f => new URL('../examples/' + f, import.meta.url);
const guides = read(file('keepsakes.json'));
const trails = read(file('trails.json'));
const cliffs = { rooms: [
  { key: 0, style: 'study', level: 1, u: 2, s: 1 },
  { key: 1, style: 'geo', level: 0, u: -1, s: 2 },
  { key: 2, style: 'relic', level: 2, u: 0, s: 0 },
] };

test('八条样例路线都能按原记录从地上走进三间洞室，打开地下不会改写原导览', async () => {
  assert.equal(Object.keys(guides).length, 8);
  for (const [name, guide] of Object.entries(guides)) {
    const world = read(file(name + '/world.json')), events = read(file(name + '/matters.json'));
    const items = new Map();
    for (const id of landmarkNames(world)) items.set(id, await import(file(name + '/user/items/' + id + '.js')));
    const { scene } = buildWorld(drawingWorld(world), { items });
    const { entries } = featuresOf(scene);
    const caves = underground(entries, cliffs, zh => zh);
    const past = [];
    const book = storiesFor(world, events, { guide, past, trail: trails[name], details: true });
    const { pairs, paths, stories } = reading(entries, caves, book, past);
    assert.equal(pairs.length, 3, name);
    assert.equal(paths.start.question, trails[name][0][1]);
    for (const [i, [active, dormant, kind]] of guide.entries()) {
      const { source, dest } = pairs[i];
      const target = source.crossing.node;
      assert.equal(source.f.kind, kind);
      assert.equal(source.record.title, events.find(e => e.id === active && e.state === 'active').title);
      assert.equal(target.record.title, events.find(e => e.id === dormant && e.state === 'dormant').title);
      assert.equal(target.f, dest);
      assert.equal(dest.chamber.key, i);
      assert.equal(target.origin, source);
      assert.equal(target.crossing?.node, pairs[i + 1]?.source);
      assert.equal(describe(dest, stories).records[0].title, target.record.title);
      assert.equal(book[dest.keys[0]], undefined);
    }
    assert.deepEqual(reading(entries, caves, null).pairs, []);
  }
});

test('背面、被檐口遮挡与尚未展开的第三层不能隔墙点中', () => {
  const caves = underground([], cliffs, zh => zh);
  const pose = { az: -Math.PI / 4, tilt: .2 };
  const ray = { origin: { x: 0, y: -9, z: 50 }, direction: { x: 0, y: 0, z: -1 } };
  assert.equal(roomAt(caves, pose, ray, true), caves[2]);
  assert.equal(roomAt(caves, pose, ray, false), undefined);
  assert.equal(roomAt(caves, { ...pose, tilt: 1 }, ray, true), undefined);
  assert.equal(roomAt(caves, { ...pose, az: Math.PI }, ray, true), undefined);
});

const key = 'r0p0i0';
const world = { regions: [{ tone: 'beach', parts: [{ count: 2, items: [{ kind: 'boat', eventIds: ['current'] }] }] }] };
const events = [
  { id: 'parent', title: '共同的事', state: 'active' },
  { id: 'current', title: '准备航行', state: 'active', parent: 'parent' },
  { id: 'brother', title: '上次航行', state: 'dormant', parent: 'parent' },
  { id: 'sameTitle', title: '准备航行', state: 'dormant' },
  { id: 'retired', title: '不再做的事', state: 'cancelled', parent: 'current' },
  { id: 'bad', title: '被取消的分支', state: 'dormant', parent: 'retired' },
  { id: 'lost', title: '孤立记录', state: 'dormant', parent: 'missing' },
  { id: 'pending', title: '还在等', state: 'waiting', parent: 'current' },
  { id: 'finished', title: '已经完成', state: 'done', parent: 'current' },
  { id: 'old', title: '旧船帆', state: 'dormant', parents: [{ id: 'current' }], progress: { text: '还差一条边' } },
];
function collect(rows, placed = new Set([key])) {
  const past = [];
  storiesFor(world, rows, { placed, past, guide: guides.ranger });
  return past;
}

test('个人世界只用已放置的有效关系。简表不推断时长，不用同名、取消、等待、孤立或已完成的事', () => {
  assert.deepEqual(collect(events), [
    { key, index: 0, past: { title: '旧船帆' } }, { key, index: 0, past: { title: '上次航行' } },
  ]);
  assert.deepEqual(collect(events, new Set()), []);
  assert.deepEqual(collect(events.map(e => e.id === 'parent' ? { ...e, state: 'cancelled' } : e)), []);
  const full = collect(events.concat(
    { id: 'a', title: '长线', state: 'dormant', parent: 'current', createdAt: '2024-05-01', progress: { timestamp: '2026-05-01' } },
    { id: 'b', title: '短线', state: 'dormant', parent: 'current', createdAt: '2024-05-01', progress: { timestamp: '2024-09-01' } },
    { id: 'c', title: '久别', state: 'dormant', parent: 'current', createdAt: '2021-05-01', progress: { timestamp: '2023-05-01' } },
  ));
  assert.deepEqual(full.map(r => r.past.title), ['久别','长线','短线']);
  assert.doesNotMatch(JSON.stringify(full), /202[0-9]|timestamp|createdAt/);
});

test('个人配对兼容旧文件，过滤越界记录、脚本字段和损坏的索引', () => {
  const data = { format: 'fangcun-local-1', pair: 'one', stories: storiesFor(world, events) };
  const load = () => { const past = []; openStories(data, data.pair, past); return past; };
  assert.deepEqual(load(), []);
  const row = { key, index: 0, kind: 'boat', question: '冒用提问', past: { title: '保留的旧事', id: 'bad' } };
  data.memories = [{ ...row, index: -1 }, { ...row, key: '__proto__' }, row];
  assert.deepEqual(load(), [{ key, index: 0, past: { title: '保留的旧事' } }]);
  data.stories[key].records.unshift({});
  assert.deepEqual(load(), []);
  assert.throws(() => openStories(data, 'two', []), /不匹配/);
});

test('打包时不把旧事写入 HTML，仅在本人明确要求时把近况写入配套文件', t => {
  const dir = mkdtempSync(join(tmpdir(), 'fc-below-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const run = (...args) => execFileSync(process.execPath, [fileURLToPath(new URL('../fangcun.mjs', import.meta.url)), '--explore', ...args],
    { env: { ...process.env, HOME: dir, FANGCUN_DATA: dir } });
  const data = events.filter(e => ['parent', 'current', 'old'].includes(e.id)).map(e => ({ ...e, parents: e.parent ? [e.parent] : e.id === 'old' ? ['current'] : [] }));
  writeFileSync(join(dir, 'snapshot.json'), JSON.stringify({ version: 1, events: data }));
  writeFileSync(join(dir, 'judgement.json'), JSON.stringify({ tones: { parent: 'beach' }, items: { current: [{ kind: 'surfboard' }] } }));
  run();
  const page = () => readFileSync(join(dir, 'fangcun.html'), 'utf8');
  const local = () => read(join(dir, 'fangcun.local.json'));
  assert.equal(local().memories[0].past.title, '旧船帆');
  assert.doesNotMatch(JSON.stringify(local()), /还差一条边/);
  assert.doesNotMatch(page(), /还差一条边|旧船帆|准备航行/);
  run('--summaries');
  assert.equal(local().memories[0].past.summary, '还差一条边');
  assert.doesNotMatch(page(), /还差一条边|旧船帆|准备航行/);
});
