// 完整切面是一块底板，和地表同步下落、受力。只在需要时生成更深的地层。
import * as T from 'three';
import { rng } from '../core/rng.js';
import { xyz } from './edgeMap.js';
import { Brush } from './cutTools.js';
import { makeRills } from './rills.js';
import { bank, land, skerries } from './bluffs.js';
import { room } from './grotto.js';
import { deepCut } from './strata.js';

// 陈设只取决于地形。配对前后、导出分享图时和没有记录的世界中，外观一致。
const props = {
  forest: ['map', 'glass', 'flute'],
  harbor: ['tote', 'table', 'folio'],
  island: ['boat', 'coral', 'boat'],
  farm: ['books', 'jar', 'fungi'],
  flat: ['folio', 'books', 'folio'],
  mountain: ['guitar', 'tent', 'pad'],
  lake: ['studio', 'medal', 'books'],
  house: ['bread', 'glass', 'cat'],
  town: ['books', 'glass', 'map'],
};

export function edges(scene, rim, clock, lite) {
  const { map, seed, form } = rim;
  const group = new T.Group(),
    stone = new Brush(),
    light = new Brush();
  const island = map.every((side) => side.spans.length === 1 && side.spans[0].sea && side.spans[0].hi - side.spans[0].lo >= 23.999);
  const opts = {
    map,
    seed,
    form,
    stone,
    light,
    lite,
    clock,
    island,
    doors: [],
    items: props[form] || props.town,
    sky: scene.background,
  };
  const stream = makeRills(clock, opts);
  for (const side of map) {
    stone.side = light.side = side.s;
    const door = room(opts, side);
    if (door) opts.doors.push({ s: side.s, u: door.u, hero: door.hero });
    land(opts, side, door);
    bank(opts, side, door);
    const rand = rng(seed + side.s * 1023);
    for (const span of side.spans) {
      skerries(opts, side, span);
      stream.stream(side, span, rand);
    }
  }
  group.add(stone.mesh('stone-cut'), ...stream.finish());
  const lamp = light.mesh('amber', true);
  if (lamp) group.add(lamp);
  let den;
  if (opts.fox) {
    const fox = opts.fox.mesh('den');
    fox.material.customProgramCacheKey = () => 'den-breathe';
    fox.material.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = clock;
      shader.vertexShader =
        'uniform float uTime;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
         float breath=sin(uTime*(PI2/18.)*5.)*.034;
         transformed.y+=smoothstep(-3.15,-2.22,position.y)*breath;`
        );
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <color_fragment>',
        `#include <color_fragment>
         totalEmissiveRadiance+=diffuseColor.rgb*.27;`
      );
    };
    group.add(fox);
    const { s, u } = opts.doors.find((d) => d.hero);
    den = { s, u, key: 3, style: 'den', level: 0, eye: xyz(s, u, 0.18, -2.061), focus: xyz(s, u, 0.41, -2.52) };
  }
  const sink = { value: 0 };
  // 后续的惰性生成只保留地形参数，释放首层合批前的顶点数组。
  const { rooms, deepen } = deepCut(
    { map, seed, form, island, lite, clock, doors: opts.doors, items: opts.items, sky: opts.sky },
    group,
    sink
  );
  scene.add(group);
  return { group, sink, rooms, den, deepen };
}
