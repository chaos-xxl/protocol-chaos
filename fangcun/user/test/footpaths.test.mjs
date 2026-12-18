import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildWorld } from '../core/world.js';
import { drawingWorld } from '../core/stories.js';
import { foot, onBridge, onTrack } from '../b/footpaths.js';

function actor(name, kind) {
  const w = JSON.parse(readFileSync(new URL(`../examples/${name}/world.json`, import.meta.url)));
  return buildWorld(w).scene.actors.find(a => a.kind === kind);
}

test('栈桥和木桥上的行人在桥面范围内往返，两头停留，转身无跳帧', () => {
  for (const name of ['diver', 'ranger', 'cafe']) {
    const a = actor(name, 'walk'), move = onBridge(a);
    const p = move(0, {});
    assert.equal(p.pace, 0);
    for (let i = 1; i <= 1080; i++) {
      const { x, z, yaw } = p;
      move(i / 60, p);
      assert.equal(p.y, a.at[2]);
      assert.ok((p.x - a.at[0]) * (p.x - a.to[0]) <= 1e-8);
      assert.ok((p.z + a.at[1]) * (p.z + a.to[1]) <= 1e-8);
      assert.ok(Math.hypot(x - p.x, z - p.z) < .026 && Math.cos(p.yaw - yaw) > .996);
    }
    assert.deepEqual(p, move(0, {}));
    assert.equal(move(9, p).pace, 0);
    assert.ok(Math.hypot(a.to[0] - p.x, a.to[1] + p.z) < 1e-8);
  }
});

test('环湖跑者各走一圈，经过桥和山脚不爬台阶、不重叠，着地脚踩在路面上', () => {
  const a = actor('runner', 'runners'), move = onTrack(a);
  const group = [0, 1, 2].map(i => move(0, {}, i));
  for (let f = 1; f <= 1080; f++) {
    for (let i = 0; i < group.length; i++) {
      const p = group[i], { x, y, z, yaw } = p;
      move(f / 60, p, i);
      assert.ok(Math.hypot(p.x - x, p.z - z) < .05 && Math.abs(p.y - y) < .023);
      assert.ok(Math.cos(p.yaw - yaw) > .999);
      for (let j = 0; j < i; j++) assert.ok(Math.hypot(p.x - group[j].x, p.z - group[j].z) > 4);
      const hip = .62 - .047 * Math.cos(p.step * Math.PI * 4);
      for (const side of [0, 1]) {
        const { thigh, shin } = foot(p, true, side, hip, {});
        const h = hip - .32 * (Math.cos(thigh) + Math.cos(thigh + shin)) - .064;
        assert.ok(h > -1e-8);
        if (Math.abs((p.step + (side ? 0 : .5)) % 1 - .5) <= .145) assert.ok(h < .001);
      }
    }
  }
  for (let i = 0; i < group.length; i++) assert.deepEqual(group[i], move(0, {}, i));
});

test('鹿跟着林间空地选位置，没有花田也能落脚，没有平地时留空', () => {
  const w = drawingWorld(JSON.parse(readFileSync(new URL('../examples/ranger/world.json', import.meta.url))));
  const clearing = world => buildWorld(world).scene.actors.find(a => a.kind === 'glade');
  assert.ok(clearing(w).calf);
  const forest = w.regions[0];
  for (const [seed, tone] of [[7900], [7902, 'beach'], [7906, 'track']]) {
    const regions = tone ? [forest, { tone, count: 10, parts: [] }] : [forest];
    const { at, roll, slope, calf } = clearing({ ...w, seed, regions });
    assert.ok(at[2] > .18 && Math.abs(roll) < .3 && Math.abs(slope) < .2);
    assert.equal(calf, null);
    if (tone === 'track') assert.ok(at[0] > 0);
  }
  assert.equal(clearing({ ...w, seed: 7904, regions: [forest, { tone: 'meadow', count: 10, parts: [] }] }), undefined);
});
