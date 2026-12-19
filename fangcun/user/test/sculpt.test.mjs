import assert from 'node:assert/strict';
import test from 'node:test';
import { Builder } from '../core/geom.js';
import { pine } from '../core/library.js';
import { roundBox, canRound, roundFir, roundPebbles } from '../core/sculpt.js';

// 切换画风不改变底稿。额外的面要封口、绕向正确，且每个点仍能回查原来的纹理。
function closed({ pos, nrm, source }, length) {
  assert.equal(pos.length, length * 9);
  assert.equal(nrm.length, length * 9);
  assert.ok(source.every(i => i < 30));
  const edges = new Map();
  for (let i = 0; i < pos.length; i += 9) {
    const a = pos.slice(i, i + 3), b = pos.slice(i + 3, i + 6), c = pos.slice(i + 6, i + 9);
    const [x, y, z] = b.map((v, j) => v - a[j]), [u, v, w] = c.map((v, j) => v - a[j]);
    const cross = [y*w - z*v, z*u - x*w, x*v - y*u];
    const n = nrm.slice(i, i + 3).map((v, j) => v + nrm[i + 3 + j] + nrm[i + 6 + j]);
    assert.ok(cross.reduce((sum, x, j) => sum + x * n[j], 0) > 0);
    for (let j = i; j < i + 9; j += 3) assert.ok(Math.abs(Math.hypot(...nrm.slice(j, j + 3)) - 1) < 1e-5);
    for (const pair of [[a, b], [b, c], [c, a]]) {
      const edge = pair.map(p => p.join(',')).sort().join('/');
      edges.set(edge, (edges.get(edge) || 0) + 1);
    }
  }
  for (const count of edges.values()) assert.equal(count, 2);
}

test('手捏 · 一块积木补 34 个面，倾斜后圆角仍在原来的包围盒内', () => {
  const b = new Builder();
  for (const rot of [0, 27, -42, 90, 180]) {
    b.at(1.52, -4.94, 3, { rot, scale: 1.32 }, () => b.box(1, 1, 1, 2, 1.5, 2, 'white'));
  }
  b.box(3, 1, 1, 3.01, 1.5, 2, 'white');
  const { pos, boxStarts } = b.finish();
  const before = pos.slice();
  assert.equal(boxStarts.length, 5);
  for (const start of boxStarts) {
    const soft = roundBox(pos, start, 'white');
    closed(soft, 44);
    const old = pos.subarray(start * 9, start * 9 + 90);
    for (let axis = 0; axis < 3; axis++) {
      const v = old.filter((_, i) => i % 3 === axis);
      const after = soft.pos.filter((_, i) => i % 3 === axis);
      assert.ok(Math.min(...after) > Math.min(...v) - 1e-5 && Math.max(...after) < Math.max(...v) + 1e-5);
    }
  }
  assert.deepEqual(pos, before);
  assert.equal(roundBox(pos, 50, 'white'), null);
  for (const id of ['frame', 'track', 'soil', 'glass', 'fence']) assert.equal(canRound({ id }), false);
  assert.equal(canRound({ id: 'seat' }), true);
  for (const key of ['ground', 'sway', 'emissive', 'water', 'bg']) assert.equal(canRound({ [key]: true }), false);
});

test('手捏 · 雪松和常绿松每层仍为 48 面，留着各自的树尖，底部合拢', () => {
  const b = new Builder();
  for (const snow of [true, false]) b.at(2, 3, 1, 34, () => pine(b, 3.7, snow));
  const { pos, firStarts } = b.finish();
  const before = pos.slice();
  assert.equal(firStarts.length, 2);
  for (const tree of firStarts) for (let layer = 0; layer < 3; layer++) {
    const start = tree + layer * 48;
    const fir = roundFir(pos, start, layer);
    closed(fir, 48);
    assert.deepEqual(fir.pos.slice(24, 27), before.slice(start * 9 + 24, start * 9 + 27));
    assert.deepEqual(roundFir(pos, start, layer).pos, fir.pos);
  }
  assert.deepEqual(pos, before);
});

test('手捏 · 石头正反两面保留方向，不影响相邻木料', () => {
  const pos = Float32Array.from([0, 2, 1, 0, -2, 1, 1, 2, 1]);
  const n = Float32Array.from([0, 1, 0, 0, 1, 0, 0, 0, 1]);
  const out = roundPebbles(pos, n, [0, 6, 0, 0, 0, 1, 2, 1]);
  assert.ok(out[1] > 0 && out[4] > 0 && out[2] > 0 && out[5] < 0);
  assert.deepEqual(out.slice(6), n.slice(6));
  assert.equal(n[2], 0);
});
