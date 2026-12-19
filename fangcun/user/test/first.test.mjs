// 场景与输入只用本文件造出的虚构记录。临时目录同时接管 HOME 和 FANGCUN_DATA。
import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { firstRecords, firstWorld, placesFor, slotKey } from '../core/first.js';
import { exported } from '../core/local.mjs';
import { buildWorld } from '../core/world.js';
import { drawingWorld, storiesFor, openStories } from '../core/stories.js';
import { planLand } from '../core/land/index.js';

const examples = [
  { id: 'new-photo', title: '旧相机再拍一次海边的日出', progress: { text: '只在本人选择后看见' } },
  { id: 'seaside', title: '周末去试冲浪' },
  { id: 'bike', title: '骑车去码头' },
];
const judgement = { items: { 'new-photo': [{ kind: 'camera' }], seaside: ['surfboard'], bike: ['bike'] } };
const world = (items, opts) => firstWorld(firstRecords(items), opts);

test('初见 · 空白有完整海湾和林谷，预置建筑没有故事和记录数', () => {
  for (const theme of ['bay', 'forest']) {
    const scene = world([], { theme });
    assert.deepEqual(scene.regions, []);
    assert.equal(scene.ground.count, 0);
    const { scene: built } = buildWorld(scene);
    assert.equal(built.features.length, 0);
    assert.equal(built.first.slots.length, placesFor(theme).length);
    assert(built.actors.some(a => a.kind === (theme === 'bay' ? 'fish' : 'blades')));
    assert(built.actors.some(a => a.kind === 'birds'));
    assert.deepEqual(storiesFor(scene, examples), {});
    assert.equal(planLand(scene).form, theme === 'bay' ? 'island' : 'forest');
  }
});

test('初见 · 一到十条没有层级的记录、纯文本和未知物件都找得到', () => {
  for (const count of [1, 3, 10]) {
    const rows = firstRecords({ notes: Array.from({ length: count }, (_, i) => ({
      title: '写给海边的第' + i + '封信', id: 'letter' + i, item: 'unavailable',
    })) });
    const w = firstWorld(rows), book = storiesFor(w, rows);
    assert.equal(book[slotKey('post')].records.length, count);
    assert.deepEqual(w.first.spots.map(s => s.kind), ['post']);
  }
  assert.equal(firstRecords({ memories: ['一件小事'] })[0].title, '一件小事');
  assert.deepEqual(world(examples, { judgement }).first.spots.map(s => s.kind), ['camera', 'bike', 'surfboard']);
  assert.equal(world(examples).first.spots[0].kind, 'post');
});

test('初见 · 改标题、重排、嵌套和同位置多条都保持原来的小岛', () => {
  const a = firstRecords(examples), b = firstRecords([{ ...examples[0], title: '一张新照片', children: examples.slice(1) }]);
  const withItem = entries => drawingWorld(firstWorld(entries, { judgement }));
  assert.deepEqual(withItem(a), withItem(b.reverse()));
  const twice = firstRecords([{ ...examples[0], item: 'camera' }, { id: 'again', item: 'camera', title: '另一台' }]);
  assert.equal(storiesFor(firstWorld(twice), twice)[slotKey('camera')].records.length, 2);
  const s = withItem(a);
  assert(!JSON.stringify(s).includes(examples[0].id));
  assert.deepEqual(drawingWorld(s), s);
});

test('初见 · 两种场景的所有预留位置绑定正确。新记录只替换自己的位置', () => {
  for (const theme of ['bay', 'forest']) {
    const kinds = placesFor(theme);
    const rows = kinds.map(kind => ({ id: 'source-' + kind, title: '一件关于' + kind + '的小事', item: kind }));
    const a = buildWorld(world([], { theme }), { editable: true }).scene;
    const b = buildWorld(world(rows, { theme }), { editable: true }).scene;
    const c = buildWorld(world(rows, { theme })).scene;
    assert.deepEqual(a.first.slots, b.first.slots);
    assert.deepEqual(a.pos, b.pos);
    assert.equal(c.features.length, kinds.length);
    for (const kind of kinds) {
      const f = c.features.find(f => f.kind === kind);
      assert.deepEqual(f.keys, [slotKey(kind)]);
      assert(f.start < f.end);
    }
    assert(b.count < 1.25 * c.count);
  }
});

test('初见 · 不带入已撤回的记录、后代或重复编号，保留有其他可见上级的事', () => {
  const rows = firstRecords([
    { id: 'x', title: '要撤回的事', children: [{ id: 'c', title: '不该看见' }] },
    { id: 'x', excluded: true }, { id: 'd', state: 'cancelled', title: '已取消' },
    { id: 'b', title: '出门' }, { id: 'b', title: '重复' },
    { id: 'y', parents: [{ id: 'd' }, 'b'], title: '在路上' },
  ]);
  assert.deepEqual(rows.map(r => r.title), ['出门', '在路上']);
  assert.deepEqual(rows.at(-1).parents, ['b']);
  assert.deepEqual(firstRecords([{ id: 'gone', allowed: false }]), []);
  assert.deepEqual(firstRecords([{ title: '未获授权', authorized: false, children: ['不能显示'] }]), []);
  assert.throws(() => firstRecords({ notes: ['两份记录'], events: [] }));
  const loop = { title: '循环对象' };
  loop.children = [loop];
  assert.throws(() => firstRecords([loop]));
  for (const invalid of [null, {}, { partial: true, events: [] }, { authorized: false, events: [] },
    { next: 'more', events: [] }, [null], [{ id: 'x', parent: 'x', title: '环' }], [{}], [{ id: '__proto__', title: '注入' }]]) {
    assert.throws(() => firstRecords(invalid));
  }
});

function sandbox(t) {
  const dir = mkdtempSync(join(tmpdir(), 'fc-lite-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = name => join(dir, name);
  const save = (name, obj) => writeFileSync(file(name), JSON.stringify(obj));
  const load = name => JSON.parse(readFileSync(file(name), 'utf8'));
  const run = (args = [], status = 0) => {
    const cmd = spawnSync(process.execPath, [fileURLToPath(new URL('../fangcun.mjs', import.meta.url)), ...args],
      { cwd: dir, env: { ...process.env, HOME: dir, FANGCUN_DATA: dir }, encoding: 'utf8' });
    assert.equal(cmd.status, status, cmd.stderr.slice(0, 400));
    return cmd.stdout;
  };
  return { file, save, load, run };
}
const bundled = existsSync(new URL('../dist/fangcun.js', import.meta.url)) ||
  existsSync(new URL('../../viewer/node_modules/three', import.meta.url));

test('离线 · 第一次没有数据可重复进入。失败、部分输入或错配的记录不覆盖既有成果', { skip: !bundled }, t => {
  const { file, run, save, load } = sandbox(t);
  run(['--explore']); run();
  assert.equal(exported(file('fangcun.html')).world.first.theme, 'bay');
  save('snapshot.json', { version: 3, events: examples });
  save('judgement.json', judgement);
  run(['--explore']);
  const old = exported(file('fangcun.html')), data = load('fangcun.local.json');
  assert.equal(Object.keys(openStories(data, old.pair)).length, 3);
  assert(!JSON.stringify(data).includes('只在本人选择后看见'));
  assert(!JSON.stringify(data).includes(examples[0].id));
  for (const row of examples) assert(!readFileSync(file('fangcun.html'), 'utf8').includes(row.title));
  if (process.platform !== 'win32') assert.equal(statSync(file('fangcun.local.json')).mode & 0o077, 0);
  for (const bad of [{ error: 'failed', events: [] }, {}, { next: 'more', events: [] }]) {
    save('snapshot.json', bad); run(['--explore'], 1);
    assert.equal(exported(file('fangcun.html')).pair, old.pair);
    assert.deepEqual(load('fangcun.local.json'), data);
  }
  save('snapshot.json', { version: 4, events: [] });
  run(['--explore']);
  assert.deepEqual(exported(file('fangcun.html')).world.first.spots, []);
  assert(!existsSync(file('fangcun.local.json')));
});

test('离线 · 单独给文件不看旁边的快照，标题和摘要从配对文件读取', { skip: !bundled }, t => {
  const { file, run, save, load } = sandbox(t);
  save('snapshot.json', { error: true });
  save('mine.json', { notes: [{ ...examples[0], item: 'camera' }] });
  run(['--input', 'mine.json', '--theme', 'forest', '--explore', '--summaries']);
  const page = exported(file('fangcun.first.html')), data = load('fangcun.first.local.json');
  assert.equal(page.world.first.theme, 'forest');
  assert(!JSON.stringify(page).includes('只在本人选择后看见'));
  assert.equal(openStories(data, page.pair)[slotKey('camera')].records[0].summary, '只在本人选择后看见');
  assert.throws(() => openStories(data, 'wrong-pair'));
  run(['--input', 'mine.json', '--out', 'mine.json'], 1);
  assert.equal(load('mine.json').notes.length, 1);
  for (const theme of ['bay', 'forest']) {
    run(['--first', '--theme', theme, '--desktop']);
    assert.equal(exported(file('fangcun.' + theme + '.html')).world.first.theme, theme);
    assert(existsSync(file('fangcun.' + theme + '.island')));
    assert.deepEqual(exported(file('fangcun.first.html')), page);
    assert.deepEqual(load('fangcun.first.local.json'), data);
  }
});

test('离线 · 完整地形和图注都遵守单条授权，同号的撤回优先，有其他上级的事仍然可用', { skip: !bundled }, t => {
  const { save, run, load } = sandbox(t);
  const available = [
    { id: 'shore', tone: 'beach', title: '海滨假日' },
    { id: 'journey', title: '骑车到海边', parents: ['shore', 'withdrawn'], items: ['bike'] },
  ];
  const hidden = [
    { id: 'withdrawn', title: '撤回的愿望', parent: 'shore', items: ['camera'], progress: '撤回的细节' },
    { id: 'only', title: '撤回的子项', parent: 'withdrawn' },
    { id: 'other', title: '撤回的旧事', parent: 'shore', state: 'dormant', authorized: false },
  ];
  const permit = { id: 'withdrawn', authorized: false };
  for (const denied of [[permit, ...hidden], [...hidden, permit]]) {
    const events = [...available, ...denied];
    save('snapshot.json', { version: 6, events });
    run(['--explore', '--summaries']);
    const generated = load('world.auto.json');
    assert.equal(generated.regions[0].count, 2);
    assert.equal(generated.ground.count, 0);
    assert(!JSON.stringify(generated).includes('撤回的'));
    assert(!JSON.stringify(load('fangcun.local.json')).includes('撤回的'));
    const old = { ...generated, regions: [{ ...generated.regions[0], eventIds: ['shore', 'withdrawn', 'only', 'other', 'journey'] }] };
    const caption = JSON.stringify(storiesFor(old, events, { details: true }));
    assert(caption.includes('骑车到海边'));
    assert(!caption.includes('撤回的'));
  }
});

test('离线 · 明确指定世界和记录时也拒绝残页或未授权文件，保留原配对', { skip: !bundled }, t => {
  const { file, save, run, load } = sandbox(t);
  const snapshot = { version: 7, events: [{ id: 'a', title: '山路', tone: 'forest' }, { id: 'b', parent: 'a', title: '背上帐篷', items: ['tent'] }] };
  save('snapshot.json', snapshot);
  run(['--full', '--explore']);
  const original = load('fangcun.local.json');
  for (const flag of [{ next: 'next' }, { partial: true }, { complete: false }, { authorized: false }, { error: 'missing' }]) {
    save('copy.json', { ...snapshot, ...flag });
    run(['--world', 'world.auto.json', '--records', 'copy.json', '--explore'], 1);
    assert.equal(exported(file('fangcun.html')).pair, original.pair);
    assert.deepEqual(load('fangcun.local.json'), original);
  }
});

test('离线 · 网页保存的小清单会在下次生成时保留林谷，显式选景优先', { skip: !bundled }, t => {
  const { file, run, save } = sandbox(t);
  const notes = [{ title: '林地里的一张照片', item: 'camera' }, { title: '溪流边的蘑菇', item: 'mushrooms' }];
  save('my-notes.json', { format: 'fangcun-notes-1', theme: 'forest', notes });
  run(['--input', 'my-notes.json']);
  const page = () => exported(file('fangcun.first.html')).world.first;
  assert.equal(page().theme, 'forest');
  assert.deepEqual(page().spots.map(s => s.kind), ['camera', 'mushrooms']);
  run(['--input', 'my-notes.json', '--theme', 'bay']);
  assert.equal(page().theme, 'bay');
  assert.deepEqual(page().spots.map(s => s.kind), ['camera', 'post']);
});

test('离线 · 只有地形时第一次也能读到来由。选择完整地形后不再退回起步岛', { skip: !bundled }, t => {
  for (const [tone, theme] of [['beach', 'bay'], ['forest', 'forest'], ['snow_mountain', null]]) {
    const { file, save, run, load } = sandbox(t);
    const events = [{ id: 'start', tone, title: '早起去看日出' }, { id: 'part', parent: 'start', title: '带上外婆的围巾' }];
    save('snapshot.json', { events });
    run(['--explore']);
    const initial = exported(file('fangcun.html'));
    assert.equal(initial.world.first?.theme ?? null, theme);
    const records = () => Object.values(load('fangcun.local.json').stories).flatMap(s => s.records.map(r => r.title)).sort();
    assert.deepEqual(records(), events.map(e => e.title).sort());
    run(['--full', '--explore']);
    run(['--explore']);
    const full = exported(file('fangcun.html'));
    assert.equal(full.world.regions[0].tone, tone);
    const story = buildWorld(full.world).scene.features.filter(f => f.landStory);
    assert.equal(story.length, 1);
    assert.deepEqual(story[0].keys, ['r0', 'r0p0']);
    assert.deepEqual(records(), events.map(e => e.title).sort());
  }
});

test('离线 · 一件大事有了独立物件，换景后还能在原有入口读到地形的来由', { skip: !bundled }, t => {
  for (const tone of ['forest', 'beach', 'snow_mountain', 'street', 'meadow', 'room', 'track']) {
    const { file, save, run, load } = sandbox(t);
    const events = [
      { id: 'trip', title: '跟着风声走', tone },
      { id: 'ride', title: '骑过一座旧桥', parent: 'trip', items: ['bike'] },
      { id: 'photo', title: '给风车拍张照', parent: 'trip', items: ['camera'] },
    ];
    save('snapshot.json', { events });
    run(['--full', '--explore']);
    const page = exported(file('fangcun.html'));
    const features = buildWorld(page.world).scene.features;
    const source = features.filter(f => f.keys.includes('r0'));
    assert.equal(source.length, 1, tone);
    if (source[0].landStory) assert.deepEqual(source[0].keys, ['r0']);
    const { stories } = load('fangcun.local.json');
    assert.deepEqual(stories.r0.records, [{ title: events[0].title }]);
    if (tone === 'forest') {
      assert.equal(source[0].kind, 'pond');
      assert.deepEqual(Object.values(stories).flatMap(s => s.records.map(r => r.title)).sort(), events.map(e => e.title).sort());
    }
  }
});

test('离线 · 缺调性先安放。补齐后预览独立输出，确认换景才改变已生成的岛', { skip: !bundled }, t => {
  const { file, run, save, load } = sandbox(t);
  const events = examples.map((e, i) => i ? { ...e, parents: [examples[0].id] } : e);
  save('snapshot.json', { version: 1, events });
  run(['--explore']);
  assert(existsSync(file('judgement.todo.json')));
  assert.equal(load('world.auto.json').first.spots[0].kind, 'post');
  save('judgement.json', { ...judgement, tones: { 'new-photo': 'forest' } });
  run(['--explore']);
  const kept = exported(file('fangcun.html'));
  assert.equal(kept.world.first.theme, 'bay');
  run(['--explore', '--preview-full']);
  assert.equal(exported(file('fangcun.html')).pair, kept.pair);
  assert.equal(exported(file('fangcun.preview.html')).world.regions[0].tone, 'forest');
  assert(load('world.auto.json').first);
  run(['--full', '--explore']);
  assert.equal(exported(file('fangcun.html')).world.regions[0].tone, 'forest');
  assert(!load('world.auto.json').first);
})
