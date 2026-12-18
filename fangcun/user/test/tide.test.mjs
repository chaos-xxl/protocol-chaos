import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildWorld } from '../core/world.js';
import { channels, paddle, porpoise, seaLevel } from '../b/tide.js';

for (const name of ['diver', 'cafe']) test(name + ' 海豚过水两次，海龟划水换气，路线避开浅滩和栈桥', () => {
  const w = JSON.parse(readFileSync(new URL(`../examples/${name}/world.json`, import.meta.url)));
  const { scene } = buildWorld(w);
  const { jump, turtle } = channels(scene);
  assert.ok(jump && turtle);
  const floor = new Map();
  const key = (x, z) => Math.round(x * 4) + 128 * Math.round(z * 4);
  for (let i = 0; i < scene.count; i++) {
    if (scene.materials[scene.mat[i]].id !== 'terrain') continue;
    const p = scene.pos;
    for (let j = 9 * i; j < 9 * i + 9; j += 3) floor.set(key(p[j], -p[j+1]), p[j+2]);
  }
  for (const [lane, swim] of [[jump, porpoise], [turtle, paddle]]) {
    const p = swim(lane, 0, {});
    for (let i = 1; i <= 1080; i++) {
      const { x, y, z } = p;
      swim(lane, i / 60, p);
      assert.ok(Math.hypot(p.x - x, p.y - y, p.z - z) < .14);
      assert.ok(Math.max(Math.abs(p.x), Math.abs(p.z)) < 11.45);
      assert.ok(p.y - floor.get(key(p.x, p.z)) > .13);
    }
    assert.deepEqual(p, swim(lane, 0, {}));
  }
  for (const peak of [2.6, 11.6]) {
    const top = porpoise(jump, peak, {});
    assert.ok(top.y > .94);
    for (const sign of [-1, 1]) {
      const t = peak + sign * top.half, hit = porpoise(jump, t, {});
      assert.ok(Math.abs(hit.y - seaLevel(hit.x, hit.z, t)) < 1e-8);
      assert.ok(sign * hit.pitch < 0);
    }
  }
});

test('没有适合的水道时，不把海豚或海龟放上岸', () => {
  assert.deepEqual(channels({ pos: [], materials: [], mat: [], features: [] }), { jump: undefined, turtle: undefined });
});
