import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2];
const steps = JSON.parse(fs.readFileSync(path.join(dir, 'apple.json'), 'utf8'));
const by = Object.fromEntries(steps.map(s => [s.name, s]));
assert.equal(steps.length, 17);
for (const s of steps) {
  assert.equal(s.host, 'mac');
  assert.equal(s.renderer, 'WebGL 2.0');
  assert(s.webgl && s.nativeMini === s.small && s.islandPanel === s.small, s.name);
  assert.equal(s.hidden, !s.nativeVisible);
  if (!s.hidden) assert(s.onScreen, s.name);
  if (s.small) assert.equal(s.showing, false);
  if (!['corner', 'changed'].includes(s.name)) assert.equal(s.weather, 'rain');
  if (s.name !== 'changed') assert.equal(s.hash, by.corner.hash);
}
assert.notEqual(by.changed.hash, by.corner.hash);
assert.equal(by.invalid.invalid, 1);
assert(by.pin.pinned);
assert(by.record.showing && by.returned.showing);
assert.equal(by.returned.notes, by.record.notes);
assert.equal(by.returned.paper, by.corner.paper);
assert.notEqual(by.art.paper, by.corner.paper);
assert(by.knead.soft && by.again.soft && !by.again.paper);
assert(!by.idle.awake && !by.hidden.awake);
assert.equal(by.idle.frames, by.still.frames);
assert.equal(by.still.frames, by.hidden.frames);
if (by.corner.fixedFrames) {
  console.log('固定时刻的原生交互测试。运行帧率请另测。');
  assert(!fs.readFileSync(path.join(dir, 'rain.png')).equals(fs.readFileSync(path.join(dir, 'corner.png'))));
} else if (!by.corner.reduced) {
  assert(by.back.frames > by.still.frames && by.wind.frames > by.back.frames);
  assert(by.rain.frames > by.corner.frames);
}
for (const name of ['corner','rain','open','record','fold','back','wind','returned','art','knead','again','changed']) {
  assert(fs.statSync(path.join(dir, name + '.png')).size > 10000, name);
}
console.log('17 个检查点通过。休息和隐藏时帧计数均为', by.still.frames, '。换岛前后', by.corner.hash, by.changed.hash);
