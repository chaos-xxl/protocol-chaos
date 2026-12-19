import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildWorld, landmarkNames } from '../core/world.js';
import { ARRIVAL, arrivalHeight, boardAt, growthPlan, LIVE } from '../b/assembly.js';

for (const name of ['diver', 'cafe', 'ranger', 'illustrator', 'gardener', 'newmom', 'skier', 'runner']) {
  test(name + ' 从正上方落定，重播不改变原场景', async () => {
    const file = f => new URL(`../examples/${name}/${f}`, import.meta.url);
    const world = JSON.parse(readFileSync(file('world.json'), 'utf8'));
    const items = new Map();
    for (const id of landmarkNames(world)) items.set(id, await import(file(`user/items/${id}.js`)));
    const s = buildWorld(world, { items }).scene;
    const pos = s.pos.slice(), obj = s.obj.slice(), mat = s.mat.slice();
    const { piece: plan, hits } = growthPlan(s), again = growthPlan(s);
    const material = i => s.materials[s.mat[i]].id;
    const plate = plan(s.mat.findIndex((_, i) => material(i) === 'terrain'));
    assert.equal(plate[0], 0);
    assert.deepEqual(hits, again.hits);
    assert.equal(new Set(hits.map(h => h.at)).size, hits.length);
    assert.equal(hits.filter(h => h.at === plate[2]).length, 1);
    const pose = {};
    for (let n = 0; n <= LIVE * 240; n++) {
      assert.equal(boardAt(hits, n / 240, pose), pose);
      assert.ok(Math.abs(pose.sink) <= .235 && Math.hypot(pose.rx, pose.rz) <= .024);
    }
    assert.deepEqual(pose, { sink: 0, rx: 0, rz: 0 });
    const moves = new Map();
    for (let i = 0; i < s.count; i++) {
      const p = plan(i);
      if (!moves.has(p)) {
        assert.equal(p.length, 3); // 仅有时刻、垂直落差和时长
        assert.ok(p.every(Number.isFinite));
        const [start, height, duration] = p;
        assert.ok(start >= 0 && height > 0 && duration > 0 && start + duration <= LIVE - .2);
        assert.deepEqual(p, again.piece(i));
        moves.set(p, again.piece(i));
      }
      assert.equal(moves.get(p), again.piece(i));
      if (['sea', 'foam', 'brook', 'terrain', 'soil_a'].includes(material(i))) assert.equal(p, plate);
      if (['trunk', 'birch', 'palm_trunk'].includes(material(i))) assert.notEqual(p, plate);
    }
    assert.deepEqual(s.pos, pos);
    assert.deepEqual(s.obj, obj);
    assert.deepEqual(s.mat, mat);

    // 屋顶上的设备跟屋顶同时落下。没有单独物件编号的窗也要赶在封顶之前。
    for (const f of s.features) {
      if (!['office', 'flat', 'studio'].includes(f.kind)) continue;
      let roof, window;
      for (let i = f.start; i < f.end; i++) {
        if (material(i) === 'membrane' || (f.kind === 'studio' && material(i) === 'deck')) roof = plan(i);
        if (!s.obj[i] && material(i) === 'glass') window = plan(i);
      }
      if (roof && window) assert.ok(window[0] < roof[0]);
      if (f.kind === 'office' && roof) {
        for (let i = f.start; i < f.end; i++) if (material(i) === 'solar') assert.deepEqual(plan(i), roof);
      }
    }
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
    assert.ok(roof[0][0] > parts('cottage', 'floor_wood')[0][0]);
    assert.deepEqual(parts('cottage', 'glass_warm'), parts('cottage', 'frame_dark'));
    const boat = parts('boat');
    assert.equal(boat.length, 1);
    assert.ok(boat[0][0] > roof[0][0]);
    assert.deepEqual(boat[0].slice(1), roof[0].slice(1));
  });
}

test('未编号的相邻面组成一件，隔开的面与含水的地标各自行动', () => {
  const { piece: plan } = growthPlan({
    count: 5, pos: Array.from({ length: 45 }, (_, i) => i % 3 === 0 ? Math.floor(i / 9) : 0),
    mat: [0, 1, 2, 0, 2], materials: [{ id: 'wood' }, { id: 'brick' }, { id: 'water' }],
    obj: [0, 0, 1, 0, 2], features: [{ kind: 'landmark', start: 4, end: 5 }],
  });
  assert.equal(plan(0), plan(1));
  assert.notEqual(plan(0), plan(3));
  assert.equal(plan(2)[0], 0);
  assert.ok(plan(4)[0] > 0);
});

test('触地后先向落点一侧下沉，再回弹。跳帧、倒放的结果相同', () => {
  const hit = [{ at: .5, load: 1, x: .6, y: -.4 }];
  const rest = { sink: 0, rx: 0, rz: 0 };
  const pose = {};
  for (const t of [0, .49, .5, .71, LIVE]) assert.deepEqual(boardAt(hit, t, pose), rest);
  const first = boardAt(hit, .535, {});
  assert.ok(first.sink < 0 && first.rx > 0 && first.rz < 0);
  boardAt(hit, .63, pose);
  assert.ok(pose.sink > 0 && pose.rx < 0 && pose.rz > 0);
  assert.deepEqual(boardAt(hit, .535, pose), first);
  boardAt([{ at: .5, load: .1, x: 0, y: 0 }], .535, pose);
  assert.ok(pose.sink > first.sink && pose.sink < 0 && !pose.rx && !pose.rz);
});

test('同一拍落下的积木只触地一次，两边等重时底座只下沉', () => {
  const boats = (...xs) => growthPlan({
    count: xs.length, pos: xs.flatMap(x => [x - 1, -1, 0, x + 1, -1, 0, x, 1, 1]),
    obj: xs.map((_, i) => i + 1), mat: xs.map(() => 0), materials: [{ id: 'hull' }],
  }).hits;
  const one = boats(6), both = boats(6, -6);
  assert.equal(both.length, 1);
  assert.equal(one[0].at, both[0].at);
  assert.ok(one[0].load < both[0].load);
  const pose = boardAt(both, both[0].at + .035, {});
  assert.ok(pose.sink < 0 && !pose.rx && !pose.rz);
});

test('同一位置的大件比小件重，细碎的花叶不单独震动底板', () => {
  const hits = (size, sway = false) => growthPlan({
    count: 1, pos: [2 - size, -1, 0, 2 + size, -1, 0, 2, 1, 2],
    obj: [1], mat: [0], materials: [{ id: sway ? 'leaf' : 'wood', sway }],
  }).hits;
  const small = hits(.5)[0], large = hits(2)[0];
  assert.equal(small.at, large.at);
  assert.ok(small.load < large.load && small.x < large.x);
  assert.deepEqual(hits(.1, true), []);
});
test('手放的物件竖直落下，触地后只回弹一次，早于镜头停稳', () => {
  assert.ok(ARRIVAL < .62);
  assert.equal(arrivalHeight(0), 3.1);
  for (let i = 1; i <= 460; i++) assert.ok(arrivalHeight(i / 1000) < arrivalHeight((i - 1) / 1000));
  assert.equal(arrivalHeight(.46), 0);
  const peak = arrivalHeight(.535);
  assert.ok(peak > .09 && peak < .1);
  assert.ok(arrivalHeight(.5) < peak && arrivalHeight(.56) < peak);
  for (const age of [-1, ARRIVAL, .62, 18, 180]) assert.equal(arrivalHeight(age), 0);
});
