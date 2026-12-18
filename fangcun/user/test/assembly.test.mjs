import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildWorld, landmarkNames } from '../core/world.js';
import { growthPlan } from '../b/assembly.js';

for (const name of ['diver', 'cafe', 'ranger', 'illustrator', 'gardener', 'newmom', 'skier', 'runner']) {
  test(name + ' 拼装按时收齐，重播不改变原场景', async () => {
    const file = f => new URL(`../examples/${name}/${f}`, import.meta.url);
    const world = JSON.parse(readFileSync(file('world.json'), 'utf8'));
    const items = new Map();
    for (const id of landmarkNames(world)) items.set(id, await import(file(`user/items/${id}.js`)));
    const s = buildWorld(world, { items }).scene;
    const pos = s.pos.slice(), obj = s.obj.slice(), mat = s.mat.slice();
    const plan = growthPlan(s), again = growthPlan(s);
    const material = i => s.materials[s.mat[i]].id;
    const plate = plan(s.mat.findIndex((_, i) => material(i) === 'terrain'));
    assert.equal(plate[3], 0);
    const moves = new Map();
    for (let i = 0; i < s.count; i++) {
      const p = plan(i);
      if (!moves.has(p)) {
        assert.equal(p.length, 8);
        assert.ok(p.every(Number.isFinite));
        assert.ok(p[3] >= 0 && p[7] > 0 && p[3] + p[7] <= 2.4);
        assert.deepEqual(p, again(i));
        moves.set(p, again(i));
      }
      assert.equal(moves.get(p), again(i));
      if (['sea', 'foam', 'brook', 'terrain', 'soil_a'].includes(material(i))) assert.equal(p, plate);
    }
    assert.deepEqual(s.pos, pos);
    assert.deepEqual(s.obj, obj);
    assert.deepEqual(s.mat, mat);

    if (name !== 'diver') return;
    const parts = (kind, id) => {
      const { start, end } = s.features.find(f => f.kind === kind);
      const set = new Set();
      for (let i = start; i < end; i++) if (!id || material(i) === id) set.add(plan(i));
      assert.ok(set.size, id || kind);
      return [...set];
    };
    const roof = parts('cottage', 'roof_grey');
    assert.equal(roof.length, 1);
    assert.equal(roof[0], parts('cottage', 'brick')[0]); // 烟囱和屋顶不分家
    assert.ok(roof[0][3] > parts('cottage', 'floor_wood')[0][3]);
    assert.deepEqual(parts('cottage', 'glass_warm'), parts('cottage', 'frame_dark'));
    const boat = parts('boat');
    assert.equal(boat.length, 1);
    assert.ok(boat[0][3] > roof[0][3] && Math.hypot(boat[0][4], boat[0][6]) > 0);
  });
}

test('未编号的相邻面组成一件，隔开的面与含水的地标各自行动', () => {
  const plan = growthPlan({
    count: 5, pos: Array.from({ length: 45 }, (_, i) => i % 3 === 0 ? Math.floor(i / 9) : 0),
    mat: [0, 1, 2, 0, 2], materials: [{ id: 'wood' }, { id: 'brick' }, { id: 'water' }],
    obj: [0, 0, 1, 0, 2], features: [{ kind: 'landmark', start: 4, end: 5 }],
  });
  assert.equal(plan(0), plan(1));
  assert.notEqual(plan(0), plan(3));
  assert.equal(plan(2)[3], 0);
  assert.ok(plan(4)[3] > 0);
});
