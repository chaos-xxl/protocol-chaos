// 直接取真实地形的边线，不要求测试环境安装 WebGL。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildWorld, landmarkNames } from '../core/world.js';
import { drawingWorld } from '../core/stories.js';
import { survey, rimView, H, xyz } from '../b/edgeMap.js';
import { batches } from '../b/features.js';

test('四个转角两侧的边线缝合，旧布局无新底座时仍可绘制', () => {
  for (let s = 0; s < 4; s++) assert.deepEqual(xyz(s, H, 0, 1), xyz((s + 1) % 4, -H, 0, 1));
  assert.equal(survey({}), null);
  assert.equal(survey({ rim: { bands: [], outlets: [] }, count: 0 }), null);
});

for (const name of ['diver', 'cafe', 'ranger', 'illustrator', 'runner', 'newmom', 'gardener', 'skier', 'town']) {
  test(name + ' 的所有出口均有水，旧底座退场后物件面号不变', async () => {
    const file = (f) => new URL(`../examples/${name === 'town' ? 'ranger' : name}/${f}`, import.meta.url);
    const world = drawingWorld(JSON.parse(readFileSync(file('world.json'), 'utf8')));
    if (name === 'town') world.regions = [];
    const items = new Map();
    for (const id of landmarkNames(world)) items.set(id, await import(file('user/items/' + id + '.js')));
    const { scene } = buildWorld(world, { items });
    const { map, skip } = survey(scene);
    const { tilt, y, zoom } = rimView(scene.pos);
    let highest = -Infinity;
    for (let i = 0; i < scene.pos.length; i += 3) {
      const p = scene.pos;
      if (p[i + 2] < 4) continue;
      const h = (p[i + 2] - y) * Math.cos(tilt) + Math.hypot(p[i], p[i + 1]) * Math.sin(tilt);
      highest = Math.max(highest, h * zoom);
    }
    assert.ok(highest < 16);
    const seen = new Uint8Array(scene.count);
    for (const { tris, def } of batches(scene, true, skip)) {
      assert.ok(!def.bg && !['terrain_cut', 'edge_fall', 'fall_pool'].includes(def.id));
      for (const i of tris) {
        assert.equal(seen[i]++, 0);
        if (def.id === 'sea') assert.ok(scene.nrm[i * 9 + 2] > 0.9);
      }
    }
    for (const { start, end } of scene.features) assert.ok(seen.subarray(start, end).every((v) => v === 1));
    for (const { s, u } of scene.rim.outlets) assert.ok(map[s].dry(u) <= 0);
    for (const side of map) {
      assert.ok(Math.abs(side.top(H) - map[(side.s + 1) % 4].top(-H)) < 1e-5);
      let prev = -H;
      for (const { lo, hi, z } of side.spans) {
        assert.ok(lo >= prev && hi > lo && hi <= H && Number.isFinite(z));
        prev = hi;
      }
    }
    if (name === 'diver') assert.ok(map.every((s) => s.dry(0) === -H && s.spans[0].sea));
    if (name === 'cafe') assert.ok(map[0].dry(0) < 0 && map[2].dry(0) > 0);
    if (name === 'illustrator') assert.equal(map.filter((side) => side.spans.length).length, 2);
    if (name === 'town') assert.equal(scene.rim.outlets.length, 2);
  });
}
