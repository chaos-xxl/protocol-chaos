// 直接取真实地形的边线，不要求测试环境安装 WebGL。
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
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

// 顶点指纹只覆盖地表。用查看器现有的构建依赖直接检查岩壁网格，不启动浏览器。
const modules = fileURLToPath(new URL('../../viewer/node_modules/', import.meta.url));
const ready = existsSync(join(modules, 'esbuild')) && existsSync(join(modules, 'three'));
test('个人岛按往事开洞，狐狸和巢穴只在虚构样例生成', { skip: !ready }, async t => {
  const dir = mkdtempSync(join(tmpdir(), 'fc-cut-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const { build } = await import(pathToFileURL(join(modules, 'esbuild/lib/main.js')));
  const outfile = join(dir, 'edges.mjs');
  await build({ entryPoints: [fileURLToPath(new URL('../b/edges.js', import.meta.url))],
    bundle: true, format: 'esm', nodePaths: [modules], outfile });
  const { edges } = await import(pathToFileURL(outfile));
  const { scene } = buildWorld({ regions: [], seed: 19, layout: 'place', ground: { count: 0 } });
  const rim = survey(scene);
  const draw = (fictional, n) => edges({ add() {} }, rim, { value: 0 }, true, fictional, {}, n);
  function hasMesh(cut, id) {
    let found = false;
    cut.group.traverse(m => { if (m.userData.def?.id === id) found = true; });
    return found;
  }
  const sample = draw(true);
  assert.ok(sample.den && hasMesh(sample, 'den'));
  for (const n of [0, 1, 2, 3]) {
    const cut = draw(false, n);
    assert.equal(cut.den, undefined);
    assert.ok(!hasMesh(cut, 'den'));
    assert.deepEqual(cut.rooms.map(r => r.style), ['study', 'geo', 'relic'].slice(0, n));
    if (n === 3) cut.deepen(true);
    assert.ok(cut.rooms.every(r => r.focus && r.eye));
    assert.equal(hasMesh(cut, 'amber-lantern'), n > 0);
    if (n === 3) cut.deepen(false);
  }
});
