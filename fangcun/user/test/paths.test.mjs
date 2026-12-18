import test from 'node:test';
import assert from 'node:assert/strict';
import { surfacing, swimAt } from '../b/paths.js';

test('锦鲤依次触水，碰水时刻与生成涟漪的位置一致，倒放不积累误差', () => {
  for (const count of [3, 4, 5]) {
    const pond = { count, rx: 1.8, ry: 1.1 };
    const poses = Array.from({ length: count }, () => ({}));
    for (let beat = 0; beat < 3; beat++) {
      const i = surfacing(count, beat), t = 6 * beat;
      const hit = swimAt(pond, i, t, {});
      for (let j = 0; j < count; j++) assert.equal(swimAt(pond, j, t, poses[j]).rise, j === i ? 1 : 0);
      const p = poses[i];
      assert.ok(swimAt(pond, i, t - 0.01, p).rise > 0.99);
      assert.equal(swimAt(pond, i, t + 1, p).rise, 0);
      assert.deepEqual(swimAt(pond, i, t + 18, p), hit);
      for (let k = 360; k >= 0; k--) {
        swimAt(pond, i, t + k / 60, p);
        assert.ok(Math.hypot(p.x / pond.rx, p.z / pond.ry) < 1.09);
      }
      assert.deepEqual(p, hit);
    }
  }
});
