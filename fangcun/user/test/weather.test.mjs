// 天气只看生命时钟。这里不需要 DOM 或显卡。
import test from 'node:test';
import assert from 'node:assert/strict';
import { forecast, weathers, gustSeconds } from '../b/forecast.js';
import { rainTable } from '../b/rainTable.js';

const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} 与 ${b} 不同`);

test('晴、云、雨、风、雪切换复用同一份数值，输入越界也不会产生无效强度', () => {
  const f = forecast('unknown', NaN);
  assert.equal(f.target, 'sun');
  assert.equal(f.strength, 1);
  const uniform = f.value;
  for (const key of weathers) {
    f.choose(key, 8, true);
    f.update(12);
    assert.equal(f.value, uniform);
    assert.deepEqual(Array.from(uniform), ['rain', 'wind', 'cloud', 'snow'].map(k => +(key === k)));
    assert.equal(f.update(30), false);
  }
  f.choose('rain', -1);
  f.update(31);
  close(f.value[0], .16);
});

test('跨过 18 秒时照常转场，中途改选从当下的天空开始', () => {
  const f = forecast('sun');
  f.update(17.8);
  f.choose('rain');
  f.update(18.1);
  const wet = f.value[0];
  assert.ok(wet > 0 && wet < 1);
  f.choose('snow', .7);
  assert.equal(f.update(18.1), false);
  f.update(18.25);
  assert.ok(f.value[3] > 0 && f.value[0] < wet);
  f.update(18.9);
  close(f.value[3], .7);
  assert.equal(f.value[0], 0);
  assert.equal(f.update(36.9), false);
});

test('阵风在雨里来去，按住看晴天可松手复原，换天气不残留风力', () => {
  const f = forecast('rain', .62);
  f.update(17);
  f.gust();
  f.update(17 + gustSeconds / 4);
  assert.ok(f.blowing);
  close(f.value[1], 1);
  close(f.value[0], .62);
  f.compare(true);
  f.update(18.3);
  assert.ok(f.value.every(x => x === 0));
  f.compare(false);
  f.update(18.3);
  close(f.value[0], .62);
  assert.ok(f.value[1] > 0);
  f.update(17 + gustSeconds + .01);
  assert.equal(f.blowing, false);
  assert.equal(f.value[1], 0);
  assert.equal(f.target, 'rain');
  f.gust(true);
  f.update(22);
  assert.ok(f.value[1] > 0);
  f.choose('sun', 1, true);
  f.update(22);
  assert.ok(f.value.every(x => x === 0));
});

test('暂停时可直接预览或收回阵风，不推进时钟', () => {
  const f = forecast('snow');
  f.update(4);
  for (const wind of [1, 0]) {
    f.gust(true);
    f.update(4);
    assert.deepEqual(Array.from(f.value), [0, wind, 0, 1]);
  }
});

test('雨水在最高处停住，屋檐下不冒水圈，落点能区分淡水与海浪', () => {
  const body = {
    count: 5, materials: ['sea', 'roof', 'water', 'foam', 'edge_fall'].map(id => ({ id })), mat: [0, 1, 2, 3, 4],
    pos: [
      -12, -12, .1, 12, -12, .1, -12, 12, .1,
      -9, -9, 1, 0, -9, 4, -9, 0, 1,
      12, 12, .2, -12, 12, .2, 12, -12, .2,
      -12, -12, 5, 12, -12, 5, -12, 12, 5,
      12, 12, 6, -12, 12, 6, 12, -12, 6,
    ],
  };
  const { height, water } = rainTable(body, 4);
  close(height[12], 1);
  assert.equal(water[12], 0);
  close(height[13], 3);
  close(height[8], 1);
  close(height[14], .1);
  assert.equal(water[14], 2);
  close(height[3], .2);
  assert.equal(water[3], 1);
  const open = rainTable(body, 4, [0, 1]);
  assert.equal(open.water[12], 2);
  close(open.height[12], .1);
});
