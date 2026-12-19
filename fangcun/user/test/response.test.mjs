import test from 'node:test';
import assert from 'node:assert/strict';
import { swimAt } from '../b/paths.js';
import { startled, wheelTurn } from '../b/response.js';
import { buildWorld } from '../core/world.js';
import { firstWorld } from '../core/first.js';

test('轻触 · 窄河和圆潭里连续三次敲水，鱼不越过岸线，最后回到泳道', () => {
  for (const pond of [
    { at: [3.25, -8.28, .01], rx: 1.7875, ry: 1.105, count: 4, pool: [3.25, 2.21] },
    { at: [4.26, -5, -.02], rx: .4, ry: 1.6, count: 2 },
  ]) {
    const pose = {}, old = {};
    for (let i = 0; i < pond.count; i++) {
      const moment = 17.75, before = swimAt(pond, i, moment, {});
      const hits = [0, .15, .23].map(d => ({ x: pond.at[0] + before.x + d, y: before.z - pond.at[1], z: 0, w: pond.at[2] + .11 }));
      let depth = 0;
      for (let frame = 0; frame <= 180; frame++) {
        const time = moment + frame / 60;
        for (let j = 0; j < hits.length; j++) hits[j].z = frame / 60 - j * .13;
        swimAt(pond, i, time, pose);
        startled(pond, i, time % 18, pose, hits, old);
        const x = pond.pool ? pond.pool[0] : pond.rx * 1.08;
        const z = pond.pool ? pond.pool[1] : pond.ry * 1.08;
        assert.ok(Math.hypot(pose.x / x, pose.z / z) <= 1 + 1e-8);
        assert.ok(Number.isFinite(pose.yaw) && Math.abs(pose.wag) < 4);
        depth = Math.max(depth, pose.dip);
      }
      assert.ok(depth > .08);
      assert.deepEqual(pose, { ...swimAt(pond, i, moment + 3, {}), dip: 0 });
      // 同一平面坐标在三米高的另一条溪里，不能惊动下面的鱼。
      for (const p of hits) { p.z = .5; p.w += 3; }
      startled(pond, i, moment + 3, pose, hits, old);
      assert.deepEqual(pose, { ...swimAt(pond, i, moment + 3, {}), dip: 0 });
    }
  }
});

test('轻触 · 风车转满一圈，结束时角度、速度与原来的风连续', () => {
  assert.equal(wheelTurn(-1), 0);
  assert.equal(wheelTurn(0), 0);
  assert.equal(wheelTurn(1.3), Math.PI);
  assert.equal(wheelTurn(5), 0);
  const dt = 1 / 120;
  for (const t of [dt, 2.6 - dt]) assert.ok(Math.abs(Math.sin(wheelTurn(t))) < .0003);
});

test('轻触 · 空岛和有记录的岛都可以玩，灯塔与风车不会成为个人故事', () => {
  for (const [theme, sign] of [['bay', 'beacon'], ['forest', 'mill']]) {
    for (const items of [[], [{ id: 'fiction', title: '重读童话', items: [{ kind: 'bookshelf' }] }]]) {
      const { scene } = buildWorld(firstWorld(items, { theme }), { editable: true });
      const a = scene.actors.find(v => v.kind === sign);
      assert.ok(a && a.end > a.start && a.end <= scene.count);
      assert.equal(scene.features.some(f => f.start < a.end && f.end > a.start && f.keys.length), false);
      assert(!JSON.stringify(a).includes('重读童话'));
    }
  }
});
