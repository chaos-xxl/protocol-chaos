import test from 'node:test';
import assert from 'node:assert/strict';
import { groupPins, surfaceLocator } from '../b/pins.js';
import { blocks } from '../b/sight.js';
import { featuresOf } from '../b/features.js';

test('同一种小物件可以在不同建筑里。只向包含它的最小一层建筑归组', () => {
  const [home, shop, a, b, c] = groupPins([
    { kind: 'house', start: 0, end: 90 },
    { kind: 'shop', start: 10, end: 32 },
    { kind: 'cat', start: 14, end: 20, inside: 'shop-front' },
    { kind: 'cat', start: 44, end: 51, inside: 'home-roof' },
    { kind: 'cat', start: 98, end: 100 },
  ]);
  assert.equal(shop.children, 1);
  assert.equal(a.parent, shop);
  assert.equal(shop.room, 'shop-front');
  assert.equal(home.children, 1);
  assert.equal(b.parent, home);
  assert.equal(home.room, 'home-roof');
  assert.equal(c.parent, null);
  assert.equal(c.room, null);
});

test('遮挡时不把圆点和图注画在屋顶上，移开屋顶后投影跟着取景中心移动', () => {
  const square = (r, z) => [-r, -r, z, r, -r, z, r, r, z, r, r, z, -r, r, z, -r, -r, z];
  const world = {
    count: 6, pos: [...square(1, 0), ...square(2, 2), ...square(3, 3)],
    materials: [{}, { water: true }], mat: [0, 0, 0, 0, 1, 1],
    features: [{ start: 0, end: 2, kind: 'cat', keys: ['a'], inside: 'tile' }],
    covers: [{ start: 2, end: 4, key: 'tile' }],
  };
  const { entries, face } = featuresOf(world), [p] = groupPins(entries);
  const locator = surfaceLocator(world, face, blocks(world));
  const camera = {
    matrixWorld: { elements: [1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0, 0, 150, 0, 1] },
    projectionMatrix: { elements: [0.2, 0, 0, 0, 0, 0.2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1] },
  };
  locator.frame(camera, 1000, 800, null);
  assert.equal(locator.locate(p, false, false), false);
  assert.equal(locator.locate(p, true, true), false);
  locator.frame(camera, 1000, 800, 'tile');
  assert.ok(locator.locate(p, false, false));
  assert.equal(p.x, 500);
  assert.ok(locator.locate(p, true, true));
  const x = p.x, y = p.y;
  camera.projectionMatrix.elements[12] = -.25;
  camera.projectionMatrix.elements[13] = -.1;
  locator.frame(camera, 1000, 800, 'tile');
  assert.ok(locator.locate(p, true, true));
  assert.equal(p.x, x - 125);
  assert.equal(p.y, y + 40);
});
