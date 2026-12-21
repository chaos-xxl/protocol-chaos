// 完整切面是一块底板，和地表同步下落、受力。只在需要时生成更深的地层。
import * as T from 'three';
import { rng } from '../core/rng.js';
import { xyz } from './edgeMap.js';
import { Brush } from './cutTools.js';
import { makeRills } from './rills.js';
import { bank, land, skerries } from './bluffs.js';
import { room } from './grotto.js';
import { deepCut } from './strata.js';

// 虚构样例有专属陈设。个人世界只摆书册等中性物件，不从地形猜经历或从配套文件改模型。
const props = {
  forest: ['map', 'glass', 'flute'],
  harbor: ['tote', 'table', 'folio'],
  island: ['boat', 'coral', 'boat'],
  farm: ['books', 'jar', 'fungi'],
  flat: ['folio', 'books', 'folio'],
  mountain: ['guitar', 'tent', 'pad'],
  lake: ['studio', 'medal', 'books'],
  house: ['bread', 'glass', 'cat'],
  archive: ['books', 'map', 'folio'],
};

export function edges(scene, rim, clock, lite, fictional, meteo, roomCount = 0) {
  const { map, seed, form } = rim;
  const group = new T.Group(),
    stone = new Brush(),
    light = new Brush();
  const island = map.every((side) => side.spans.length === 1 && side.spans[0].sea && side.spans[0].hi - side.spans[0].lo >= 23.999);
  const count = Number.isInteger(roomCount) ? Math.max(0, roomCount) : 0;
  const opts = {
    map,
    seed,
    form,
    stone,
    light,
    lite,
    clock,
    meteo,
    island,
    doors: [],
    // 个人岛先数实际往事，再开洞。全景、近景与点选都使用同一组真实洞口。
    fictional,
    items: fictional ? (props[form] || props.archive) : ['books', 'folio', 'books'].slice(0, count),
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
  const lamp = light.mesh('amber', clock);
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
    { map, seed, form, island, lite, clock, meteo, doors: opts.doors, items: opts.items, sky: opts.sky },
    group,
    sink
  );
  scene.add(group);
  return {
    group, sink, rooms, den, expanded: false,
    deepen(on) {
      if (on === this.expanded) return;
      this.expanded = on;
      deepen(on);
    },
  };
}
