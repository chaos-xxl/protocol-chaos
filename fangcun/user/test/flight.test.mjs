import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildWorld } from '../core/world.js';
import { flight, skyline } from '../b/flight.js';

test('八处地形的鸟群各自转弯，跨过树冠和屋顶，离开画面后仍能接回原来的飞行姿势', () => {
  for (const name of ['cafe', 'diver', 'ranger', 'runner', 'gardener', 'illustrator', 'newmom', 'skier']) {
    const world = JSON.parse(readFileSync(new URL(`../examples/${name}/world.json`, import.meta.url)));
    const { scene } = buildWorld(world);
    const birds = scene.actors.find(a => a.kind === 'birds'), sea = scene.actors.some(a => a.kind === 'fish');
    const height = skyline(scene.pos);
    const routes = Array.from({ length: Math.min(7, birds.count + 4) }, (_, i) => flight(birds, i, sea, height));
    const flock = routes.map(route => route(0, {}));
    let outside = false;
    for (let frame = 1; frame <= 1080; frame++) {
      for (let i = 0; i < routes.length; i++) {
        const bird = flock[i], { x, y, z } = bird;
        routes[i](frame / 60, bird);
        assert.ok(bird.y > height(bird.x, bird.z) + .56, name);
        assert.ok(Math.hypot(bird.x - x, bird.y - y, bird.z - z) < .32, name);
        if (Math.abs(bird.x - bird.z) > 20 * Math.SQRT2) outside = true;
        for (let j = 0; j < i; j++) {
          const a = flock[j];
          assert.ok(Math.hypot(bird.x - a.x, bird.y - a.y, bird.z - a.z) > .65, name);
        }
      }
    }
    assert.ok(outside, name);
    routes.forEach((fly, i) => {
      assert.deepEqual(flock[i], fly(0, {}));
      assert.deepEqual(fly(3.75, {}), fly(21.75, {}));
    });
  }
});
