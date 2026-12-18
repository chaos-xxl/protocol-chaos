import test from 'node:test';
import assert from 'node:assert/strict';
import { chairRoute, surfacing, swimAt } from '../b/paths.js';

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

test('上下站吊椅在同一平面绕轮转身，走过十八秒与相邻同款椅子接上', () => {
  const lift = { count: 12, off: 0.62, pts: [[1, -3, 3.2], [-0.5, 0, 4.9], [-3, 5, 9.1]] };
  const route = chairRoute(lift), p = {}, prev = {};
  const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8);
  for (let i = 0; i < lift.count; i++) {
    route(i + 3, 0, p);
    route(i, 18 - 1e-9, prev);
    for (const k of ['x', 'y', 'z']) near(p[k], prev[k]);
    near(Math.cos(p.yaw - prev.yaw), 1);
    route(i, 0, prev);
    for (let k = 1; k <= 1080; k++) {
      route(i, k / 60 - 1e-10, p);
      assert.ok(Math.hypot(p.x - prev.x, p.y - prev.y, p.z - prev.z) < .01);
      assert.ok(Math.cos(p.yaw - prev.yaw) > .999);
      if (p.y === 3.2 || p.y === 9.1) {
        const station = p.y === 3.2 ? lift.pts[0] : lift.pts.at(-1);
        near(Math.hypot(p.x - station[0], p.z + station[1]), lift.off);
      }
      Object.assign(prev, p);
    }
  }
});
