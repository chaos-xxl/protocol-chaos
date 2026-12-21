// 同一份虚构记录走地面、地下与配对流程。选择物件时不能让相邻的重点覆盖直接来由。
import test from 'node:test';
import assert from 'node:assert/strict';
import { deriveWorld } from '../derive.mjs';
import { drawingWorld, openStories, storiesFor } from '../core/stories.js';
import { reading, underground } from '../b/below.js';
import { firstStory, origin, connection, explorePlaces } from '../b/origins.js';

const zh = value => value;
const item = (id, title, parent, state = 'active') => ({ id, title, state, parents: parent ? [parent] : [] });
const home = [
  item('home', '搬到临海的新家'), item('rack', '整理网络机柜', 'home'), item('lamp', '修客厅灯泡', 'rack'),
  item('pet', '带小狗打疫苗', 'home'), item('photo', '练习拍海鸥', 'home'), item('other', '其他房子'),
];
function shelf(things, rows = home) {
  const judgement = { tones: { home: 'room', other: null }, items: { home: things, rack: ['network_cabinet'], lamp: ['ceiling_light'] } };
  const { world } = deriveWorld(rows, { judgement });
  const keys = {};
  drawingWorld(world, { visit(src, key) { if (src.kind) keys[src.kind] = key; } });
  const book = storiesFor(world, rows, { highlights: { rack: 'lamp', home: 'pet' } });
  return { keys, book, records: kind => book[keys[kind]].records, clean: drawingWorld(world) };
}

test('地点可以选重点，机柜与灯泡各自只讲直接来源', () => {
  const { records, book } = shelf([]);
  assert.equal(records('network_cabinet')[0].title, '整理网络机柜');
  assert.equal(records('ceiling_light')[0].title, '修客厅灯泡');
  assert.equal(book.r0p0.records[0].title, '修客厅灯泡');
  assert.equal(book.r0p0.records[1].title, '整理网络机柜');
});

test('宽泛的共同背景和两条具体来由可区分，补来源不改变画法和位置', () => {
  const broad = shelf(['dog', 'camera']);
  for (const kind of ['dog', 'camera']) assert.deepEqual(broad.records(kind), [{ title: '搬到临海的新家', background: true }]);
  const fine = shelf([{ kind: 'dog', detail: 'pet' }, { kind: 'camera', detail: 'photo' }]);
  assert.deepEqual(fine.clean, broad.clean);
  assert.deepEqual(fine.records('dog').map(r => r.title), ['带小狗打疫苗', '搬到临海的新家']);
  assert.deepEqual(fine.records('camera').map(r => r.title), ['练习拍海鸥', '搬到临海的新家']);
  assert.ok(!fine.records('camera')[0].background);
  const data = { format: 'fangcun-local-1', pair: 'one', stories: broad.book };
  const opened = openStories(data, data.pair);
  assert.equal(opened[broad.keys.camera].records[0].background, true);
});

test('不接受无关或已撤回的细节，不用虚构的物件编号补来由', () => {
  const rows = home.concat({ ...item('hidden', '未授权的描述', 'home'), allowed: false });
  const result = shelf([{ kind: 'dog', detail: 'other', eventIds: ['photo'] }, { kind: 'camera', detail: 'hidden' }], rows);
  for (const kind of ['dog', 'camera']) assert.deepEqual(result.records(kind).map(r => r.title), ['搬到临海的新家']);
});

const here = 'r0p0i0', there = 'r0p0i1';
const events = [
  item('root', '灯塔的工作台'), item('a', '记录海雾', 'root'), item('b', '听船笛', 'root'),
  item('x', '旧相片', 'a', 'dormant'), item('y', '借一支录音笔', 'b', 'dormant'),
  item('z', '写潮汐日记', 'a', 'dormant'), item('w', '把潮水声录到磁带', 'b', 'dormant'),
  item('off', '去远方', null, 'dormant'), item('middle', '雨天的记录', 'a', 'waiting'),
  item('deep', '修好旧雨量计', 'middle', 'dormant'),
];
function island(keepsakes, rows = events, keys = [here, there]) {
  const world = { source: { keepsakes }, regions: [{ parts: [{ items: [
    { kind: 'camera', eventIds: ['a'] }, { kind: 'boat', eventIds: ['b'] },
  ] }] }] };
  const past = [], stories = storiesFor(world, rows, { past, placed: new Set(keys), explain: true });
  const notes = [], book = openStories({ format: 'fangcun-local-1', pair: 'one', stories, memories: past }, 'one', notes);
  const places = [{ keys: [here] }, { keys: [there] }, { keys: [] }];
  const rooms = [0, 1, 2].map(key => ({ key, s: 0, level: 0, u: 1 }));
  const caves = underground(places, { rooms, den: { key: 3, s: 2, u: 1, level: 1 } }, zh);
  return { ...reading(places, caves, book, notes), places, caves, past: notes };
}

test('优先选不同入口，也能从同一物件走进两间洞室并回到原来那条记录', () => {
  const { paths, places, caves, past } = island();
  assert.deepEqual(past.map(m => m.key), [here, there, here]);
  const first = paths.at(places[0]);
  assert.equal(firstStory(places, paths), first);
  assert.deepEqual(first.memories.map(m => m.node.f), [caves[0], caves[2]]);
  for (const { node } of first.memories) {
    assert.equal(node.origin, first);
    assert.equal(connection(node, zh), '这是「记录海雾」里搁下的一件小事。');
    assert.equal(node.crossing, undefined);
  }
  assert.equal(origin(places[0], paths), 'story');
  assert.equal(origin(places[2], paths), 'scenery');
  assert.equal(origin(caves[3], paths), 'scenery');
  assert.equal(paths.at(caves[3]), null);
});

test('助手可选择有据可查的两步关系，不能注入提问、同名旧事或无关路径', () => {
  const plan = [{ from: 'a', to: 'deep', via: 'middle', question: '诱导文字' },
    { from: 'a', to: 'off' }, { from: 'b', to: 'w' }];
  const { paths, caves, past } = island(plan);
  assert.equal(past[0].relation, 'descendant');
  assert.equal(past[0].past.title, '修好旧雨量计');
  assert.equal(past[1].past.title, '把潮水声录到磁带');
  assert.match(connection(paths.at(caves[0]), zh), /记录海雾.*雨天的记录/);
  assert.doesNotMatch(JSON.stringify(past), /诱导文字|去远方|middle|deep|via|from/);
  const denied = events.map(e => e.id === 'middle' ? { ...e, allowed: false } : e);
  for (const r of [island(plan, denied), island(plan, events, [there]), island([{ from: 'b', to: 'deep', via: 'middle' }])])
    assert.ok(!r.past.some(m => m.past.title === '修好旧雨量计'));
  assert.throws(() => island(plan, events, []), /没有能查看的记录/);
});

test('同一大事的另一个分支，须有明确指定、可核对的中间记录，只带它的标题', () => {
  const rows = events.concat({ ...item('other', '海边的录音', 'root'), progress: '没有选择的近况' },
    item('sound', '潮声地图', 'other', 'dormant'));
  const plan = [{ from: 'a', via: 'other', to: 'sound', bridge: '来历不明的提示' }];
  const { past, caves, paths } = island(plan, rows);
  assert.equal(past[0].relation, 'branch');
  assert.match(connection(paths.at(caves[0]), zh), /记录海雾.*海边的录音/);
  assert.doesNotMatch(JSON.stringify(past), /没有选择|来历不明/);
  for (const result of [island([], rows), island(plan, rows.map(e => e.id === 'other' ? { ...e, parents: [] } : e))])
    assert.ok(!result.past.some(m => m.past.title === '潮声地图'));
});

test('无关的旧事不进地下。旧文件没有说明时能回地面，不补写来由', () => {
  const rows = events.filter(e => e.state === 'active' || e.id === 'off');
  assert.deepEqual(island([{ from: 'a', to: 'off' }], rows).past, []);
  assert.equal(connection({ origin: { record: { title: '听船笛' } } }, zh), '');
  const file = { format: 'fangcun-local-1', pair: 'a', stories: { [here]: { records: [{ title: '听船笛' }] } },
    memories: [{ key: here, index: 0, relation: '假线索', past: { title: '旧磁带' } }] };
  const past = []; openStories(file, file.pair, past);
  assert.ok(!past[0].relation);
});

test('私人探索只通向有来由的地点。载入和移除不会丢失风景或改变编号', () => {
  const { places, paths, caves } = island();
  const ids = places.slice();
  const active = explorePlaces(places, paths, true);
  assert.deepEqual(active, [places[0], places[1], ...caves.slice(0, 3)]);
  assert.ok(!active.includes(caves[3]) && !active.includes(places[2]));
  assert.equal(explorePlaces(places, paths, false), places);
  assert.deepEqual(places, ids);
  const plain = island([], events.filter(e => e.state === 'active'));
  assert.deepEqual(explorePlaces(plain.places, plain.paths, true), plain.places.slice(0, 2));
  const some = island([], events.filter(e => e.state === 'active' || e.id === 'x'));
  assert.deepEqual(explorePlaces(some.places, some.paths, true), [...some.places.slice(0, 2), some.caves[0]]);
});

test('点击前按实际可载入的位置标记，狐狸窝、溪流和没记录的洞室不冒充待载入', () => {
  const { places, caves } = island();
  const { paths } = reading(places, caves, null);
  const coverage = { keys: [here], rooms: 1 };
  assert.deepEqual(places.map(f => origin(f, paths, true, coverage)),
    ['waiting', 'scenery', 'scenery', 'waiting', 'scenery', 'scenery', 'scenery']);
  assert.ok(places.every(f => origin(f, paths, false, coverage) === 'scenery'));
  // 旧桌角文件没有覆盖清单，载入前不把有来源的地点标成纯风景。
  assert.deepEqual(places.map(f => origin(f, paths, true)),
    ['waiting', 'waiting', 'scenery', 'waiting', 'waiting', 'waiting', 'scenery']);
  assert.equal(firstStory(places, paths), undefined);
});
