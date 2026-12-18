import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { drawingWorld, openStories, storiesFor } from '../core/stories.js';
import { buildWorld } from '../core/world.js';
import { featuresOf } from '../b/features.js';
import { onward, trails } from '../b/trails.js';

const sample = path => JSON.parse(readFileSync(new URL('../examples/' + path + '.json', import.meta.url)));
const scripts = sample('trails');

function example(name, guided = false) {
  const world = sample(name + '/world'), events = sample(name + '/matters');
  const { scene } = buildWorld(drawingWorld(world));
  const { entries } = featuresOf(scene);
  const placed = new Set(entries.flatMap(f => f.keys));
  const book = storiesFor(world, events, { details: true, placed, trail: guided ? scripts[name] : null });
  const notes = guided ? book : openStories({ format: 'fangcun-local-1', pair: 'sample', stories: book }, 'sample');
  return { entries, events, notes, paths: trails(entries, notes) };
}

test('八条导览的每一步都有已放置的物件和原记录，换一条记录可以留在同一台相机前', () => {
  for (const [name, stops] of Object.entries(scripts)) {
    const { paths, events } = example(name, true);
    let next = paths.start;
    const visited = [];
    for (const [id, question] of stops) {
      const e = events.find(r => r.id === id);
      assert.equal(next.question, question, name);
      assert.equal(next.node.question, question, name);
      if (!visited.length) assert.equal(paths.at(next.node.f), next.node);
      assert.equal(next.node.record.title, e.title, name);
      assert.equal(next.node.record.summary, e.progress?.text ?? e.progress, name);
      const links = onward(next.node, visited);
      assert.ok(links.length < 2);
      visited.push(next.node);
      next = links[0];
    }
    assert.equal(next, undefined);
    assert.ok(new Set(visited.map(n => n.f)).size >= 3, name);
    if (name === 'newmom') assert.equal(visited[2].f, visited[3].f);
    if (name === 'cafe') assert.notEqual(visited[3].f, visited[4].f);
  }
});

test('没有样例导览时，八份配套文件照样能走。只走有依据的地方，不来回绕圈', () => {
  for (const name of Object.keys(scripts)) {
    const { paths, notes } = example(name);
    assert.doesNotMatch(JSON.stringify(notes), /m\d{3}|question|guide/);
    const visited = [];
    let next = paths.start;
    while (next) {
      const { node } = next;
      assert.ok(!visited.includes(node));
      next = onward(node, visited)[0];
      visited.push(node);
    }
    assert.ok(visited.length >= 2, name);
  }
  const { paths, entries } = example('cafe');
  const first = paths.at(entries.find(f => f.kind === 'cat'), '水龙头');
  assert.match(first.record.summary, /水龙头/);
  const second = onward(first, [])[0].node;
  assert.equal(second.f, first.f);
  assert.match(second.record.title, /尿结晶/);
  assert.equal(onward(second, [first])[0].node.f.kind, 'cottage');
});

test('同一场比赛可以从两处看，沿着别的比赛走下去时不会反复推荐读过的内容', () => {
  const { paths, entries } = example('runner');
  const first = paths.at(entries.find(f => f.kind === 'medals'));
  const offers = onward(first, []);
  assert.ok(offers.some(o => o.reason === 'same' && o.node.f.kind === 'finish_arch'));
  const next = offers.find(o => o.reason === 'peer').node;
  const other = onward(next, [first]);
  assert.ok(other.length && other.every(o => o.node.record.title !== first.record.title));
});

test('两只猫的共同背景不能使一只猫的就诊记录串进另一只的线索', () => {
  const { paths, entries } = example('illustrator');
  const cats = entries.filter(f => f.kind === 'cat');
  assert.equal(cats.length, 2);
  for (const f of cats) {
    for (const node of paths.records(f)) assert.ok(!node.options.some(o => o.node.f.kind === 'cat'));
  }
});

test('只用已放置、未取消的直接来源，同名、已取消的共同上级和未入选的记录不连线', () => {
  const events = [
    { id: 'hidden-root', title: '不带出的共同背景' },
    { id: 'other', title: '另一个分支' },
    { id: 'gone', title: '已取消', state: 'cancelled' },
    { id: 'a', title: '相机', parents: ['hidden-root', 'gone'], progress: '没有选择带出的近况' },
    { id: 'b', title: '相机', parents: ['other', { id: 'gone' }] },
    { id: 'c', title: '草稿纸', parent: 'hidden-root' },
    { id: 'd', title: '只出现在未放置的物件上', parent: 'a' },
  ];
  const items = ['a', 'b', 'c', 'd', 'gone'].map(id => ({ kind: 'camera', eventIds: [id] }));
  const world = { regions: [{ tone: 'room', count: 5, parts: [{ count: 5, items }] }] };
  const placed = new Set([0, 1, 2, 4].map(i => 'r0p0i' + i));
  const notes = storiesFor(world, events, { placed, trail: [['a', '不能注入问题']] });
  assert.deepEqual(notes.r0p0i0.links, [{ key: 'r0p0i2', reason: 'peer' }]);
  assert.ok(!notes.r0p0i1.links);
  assert.doesNotMatch(JSON.stringify(notes), /r0p0i[34]|hidden-root|取消|带出|未放置|注入问题/);
});

test('本机文件兼容旧版，坏链接、跨界序号和冒充导览的文字不能成为下一站', () => {
  const data = { format: 'fangcun-local-1', pair: 'p', stories: {
    r1: { records: [{ title: '家' }], start: { question: '假问题' }, links: [
      { key: 'r2', reason: 'guide', question: '假问题' }, { key: 'r1', reason: 'part' },
      { key: 'r2', reason: 'part', to: -1 }, { key: 'r2', reason: 'part', from: '0' },
      { key: '__proto__', reason: 'part' }, { key: 'r7', reason: 'peer' },
      { key: 'r2', reason: 'part', question: '不可信' },
    ] },
    r2: { records: [{ title: '书架' }] },
  } };
  const notes = openStories(data, 'p');
  assert.deepEqual(notes.r1.links, [{ key: 'r2', reason: 'part' }]);
  assert.doesNotMatch(JSON.stringify(notes), /假问题|不可信|guide/);
  delete data.stories.r1.links;
  assert.equal(trails([{ keys: ['r1'] }], openStories(data, 'p')).start, undefined);
});
