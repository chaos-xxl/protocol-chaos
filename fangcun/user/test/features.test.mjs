// 运行 node --test test/*.test.mjs。每个样例从原始虚构记录一直验证到场景中的面。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildWorld, landmarkNames } from '../core/world.js';
import { drawingWorld, storiesFor } from '../core/stories.js';
import { deriveWorld } from '../derive.mjs';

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
    for (const f of scene.features) {
      assert.ok(f.start >= 0 && f.start < f.end && f.end <= scene.count);
      if (f.scenery) assert.equal(f.keys.length, 0);
      else assert.ok(f.keys.length && f.keys.every(k => book[k]?.records.length), f.kind);
      if (f.roof) assert.ok(scene.covers.some(c => c.key === f.inside));
    }
    const of = kind => scene.features.filter(f => f.kind === kind).map(f => book[f.keys[0]]);
    if (name === 'cafe') {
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
    if (name === 'ranger') assert.match(of('dog')[0].records[0].title, /饭团/);
  });
}
