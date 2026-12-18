// 运行 node --test test/*.test.mjs。每个样例从原始虚构记录一直验证到场景中的面。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildWorld, landmarkNames } from '../core/world.js';
import { drawingWorld, storiesFor } from '../core/stories.js';
import { deriveWorld } from '../derive.mjs';
import { batches, describe, featuresOf, matchStory } from '../b/features.js';
import { sight } from '../b/sight.js';

for (const name of ['cafe', 'diver', 'ranger', 'newmom', 'illustrator', 'runner', 'skier', 'gardener']) {
  test(name + ' 的物件只指向有来源且画出来的面，纯画面与原场景相同', async () => {
    const file = f => new URL(`../examples/${name}/${f}`, import.meta.url);
    const read = f => JSON.parse(readFileSync(file(f), 'utf8'));
    const events = read('matters.json'), world = read('world.json');
    const { world: derived } = deriveWorld(events);
    assert.deepEqual(derived.regions, world.regions);
    const book = storiesFor(world, events, { details: true });
    const items = new Map();
    for (const id of landmarkNames(world)) items.set(id, await import(file(`user/items/${id}.js`)));
    const scene = buildWorld(world, { items }).scene;
    const visual = buildWorld(drawingWorld(world), { items }).scene;
    assert.deepEqual(scene.pos, visual.pos);
    assert.deepEqual(scene.features, visual.features);
    assert.ok(scene.features.length >= 5);
    assert.ok(scene.pos.every(Number.isFinite));
    const brook = scene.materials.find(m => m.id === 'brook');
    if (brook) {
      const index = scene.materials.indexOf(brook);
      assert.equal(brook.flow.length, scene.mat.filter(m => m === index).length * 6);
      for (const p of brook.stones) {
        assert.ok(p.radius > 0 && Number.isFinite(p.x) && Number.isFinite(p.y));
        assert.ok(Math.abs(Math.hypot(p.dx, p.dy) - 1) < 1e-6);
      }
      assert.deepEqual(brook.stones, visual.materials.find(m => m.id === 'brook').stones);
    }
    for (const f of scene.features) {
      assert.ok(f.start >= 0 && f.start < f.end && f.end <= scene.count);
      if (f.scenery) assert.equal(f.keys.length, 0);
      else assert.ok(f.keys.length && f.keys.every(k => book[k]?.records.length), f.kind);
      if (f.roof) assert.ok(scene.covers.some(c => c.key === f.inside));
    }
    const { entries, face } = featuresOf(scene), viewpoint = sight(scene);
    // 译名只改变标签，不能移动点、改变归属或改写本人的记录。
    const en = featuresOf(scene, true);
    assert.deepEqual(en.face, face);
    for (const f of en.entries) {
      assert.match(f.word, /^[A-Z]/);
      assert.notEqual(f.word, 'Object', f.kind);
      assert.deepEqual(describe(f, book).records, describe(entries[f.id], book).records);
      if (f.kind === 'camera') assert.match(describe(f, null).title, /Camera/);
      const named = f.keys.find(k => book[k]?.label);
      assert.equal(describe(f, book).title, named ? book[named].label : f.caption);
    }
    const painted = new Uint8Array(scene.count);
    for (const batch of batches(scene, true)) for (const i of batch.tris) {
      assert.equal(painted[i]++, 0);
      assert.equal(batch.def, scene.materials[scene.mat[i]]);
      if (batch.boat) assert.equal(entries[face[i]].kind, 'boat');
    }
    assert.ok(painted.every(n => n === 1));
    for (const f of entries) {
      assert.ok(face.subarray(f.start, f.end).includes(f.id), f.kind);
      assert.equal(describe(f, null).records.length, 0);
      assert.equal(describe(f, book).records.length > 0, !f.scenery);
      if (f.kind === 'landmark') assert.notEqual(describe(f, book).title, '地标');
      const v = viewpoint(f);
      assert.ok(Number.isFinite(v.angle) && v.elevation > 0 && v.elevation < 80);
      if (typeof f.inside === 'string' && f.roof) assert.ok(scene.covers.some(c => c.key === f.inside));
    }
    const of = kind => scene.features.filter(f => f.kind === kind).map(f => book[f.keys[0]]);
    if (name === 'cafe') {
      assert.equal(entries.filter(e => e.kind === 'shop').length, 1);
      const machine = entries.find(e => e.kind === 'espresso_machine');
      assert.equal(face[machine.start], machine.id);
      assert.ok(scene.covers.some(c => c.key === machine.inside));
      assert.equal(of('camera').length, 2);
      assert.match(of('camera')[0].records[0].title, /求婚/);
      assert.match(of('camera')[1].records[0].title, /冲浪/);
      assert.match(of('bike')[0].records[0].title, /侧挂/);
      const bike = scene.features.find(f => f.kind === 'bike');
      const board = scene.features.find(f => f.kind === 'surfboard');
      assert.equal(bike.companion, board.keys[0]);
      assert.equal(board.companion, bike.keys[0]);
      assert.notEqual(of('bike')[0].records[0].title, of('surfboard')[0].records[0].title);
      const single = drawingWorld(world);
      for (const r of single.regions) for (const p of r.parts) for (const it of p.items) if (it.kind === 'bike') delete it.rack;
      assert.ok(!buildWorld(single, { items }).scene.features.some(f => f.companion));
    }
    if (name === 'diver') {
      const gear = of('dive_gear');
      assert.equal(gear.length, 2);
      assert.match(gear[0].records[0].title, /自己/);
      assert.match(gear[1].records[0].title, /气瓶/);
    }
    if (name === 'illustrator') assert.deepEqual(of('cat').map(o => o.label), ['黑猫墨鱼', '橘白猫年糕']);
    if (name === 'newmom') assert.equal(of('crib')[0].records.length, 2);
    if (name === 'gardener') {
      assert.match(of('rose_arch')[0].records[0].title, /西墙/);
      assert.match(of('rose')[0].records[0].title, /扦插/);
      assert.match(of('greenhouse')[0].records[0].title, /多肉/);
    }
    if (name === 'ranger') assert.match(of('dog')[0].records[0].title, /饭团/);
  });
}

test('按事情查找时匹配全部直接记录，只查当前已经载入的文字', () => {
  const f = { kind: 'cat', word: '猫', keys: ['r0p0i0'] };
  const stories = { r0p0i0: { label: '麦芽', records: [
    { title: '换粮' }, { title: '猫用饮水机', summary: '还是喜欢水龙头' },
  ] } };
  const info = describe(f, stories);
  assert.equal(matchStory(f, info, '麦芽').line, '换粮');
  assert.equal(matchStory(f, info, '饮水').line, '猫用饮水机');
  assert.match(matchStory(f, info, '龙头').line, /水龙头/);
  assert.equal(matchStory(f, info, '狗'), null);
  assert.equal(matchStory(f, describe(f, null), '麦芽'), null);
  assert.equal(matchStory(f, describe(f, null), '饮水'), null);
});
