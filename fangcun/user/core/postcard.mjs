// 助手里的一张小图。共用 A 的像素画法，只读绘图数据，不启动浏览器。
import { frame, pack, renderA, VIEW } from '../a/render.js';
import { encodePng } from '../a/png.js';
import { firstWorld, slotKey } from './first.js';
import { buildWorld } from './world.js';
import { rnd } from './rng.js';

const W = 512, H = 420;
const mix = (a, r, g, b, amount) => pack(
  Math.round((a & 255) * (1 - amount) + r * amount),
  Math.round(((a >> 8) & 255) * (1 - amount) + g * amount),
  Math.round(((a >> 16) & 255) * (1 - amount) + b * amount));

function sky(pixels, ids, scene, snow) {
  for (let i = 0; i < pixels.length; i++) {
    const t = ids[i], air = t < 0 || scene.materials[scene.mat[t]].bg;
    if (air) pixels[i] = mix(pixels[i], 176, 207, 227, snow ? .36 : .48);
    else if (!snow) pixels[i] = mix(pixels[i], 53, 94, 126, .27);
    else {
      // 只在朝上的干燥表面留雪，墙面、海水和亮着的窗保留原色。
      const m = scene.materials[scene.mat[t]], nz = scene.nrm[t * 9 + 2];
      const rests = nz > .52 && !m.emissive && !/water|sea|brook|foam|glass|pond/.test(m.id);
      const cover = rests ? Math.min(.88, nz * .8 + rnd(i) * .22 - .08) : .13;
      pixels[i] = mix(pixels[i], 236, 246, 255, cover);
    }
  }
  const drop = (x, y, a) => {
    if (x < 0 || x >= W || y < 0 || y >= H) return;
    pixels[y * W + x] = mix(pixels[y * W + x], 249, 252, 255, a);
  };
  for (let n = 0; n < (snow ? 410 : 620); n++) {
    const x = Math.floor(rnd(n, 4) * W), y = Math.floor(rnd(n, 6) * H), size = rnd(n, 2);
    if (snow) {
      drop(x, y, .65 + size * .35);
      if (size > .4) { drop(x, y + 1, .72); drop(x + 1, y, .81); drop(x + 1, y + 1, .68); }
      if (size > .87) { drop(x, y - 1, .57); drop(x - 1, y, .66); drop(x + 2, y, .69); drop(x, y + 2, .54); }
    } else {
      for (let k = 0; k <= 3 + size * 6; k++) drop(x - (k >> 2), y + k, (.21 + .42 * size) * (1 - k / 12));
    }
  }
}

export async function postcard(island, { theme = 'bay', piece, weather = 'sun', angle = 0 }) {
  const world = island?.world || firstWorld([], { theme });
  // 试放只替换这一张图的一个位置。已有的同类物件直接走近看。
  const trial = piece && !world.first.spots.some(s => s.kind === piece);
  const drawing = trial ? { ...world, first: { ...world.first, spots: [
    ...world.first.spots, { kind: piece, key: slotKey(piece) },
  ] } } : world;
  const items = new Map();
  const kit = piece || island?.stock.length ? await import('../dist/exhibits.mjs') : null;
  island?.stock.forEach((id, i) => { if (id !== null) items.set('shape_' + i, kit.stock[id]); });
  const { scene, occluders } = buildWorld(drawing, { items });
  let center, S, elev = VIEW.elev;
  if (piece) {
    const selected = kit.featuresOf(scene).entries.find(f => f.kind === piece);
    const view = kit.sight(scene)(selected);
    const [w, d, h] = view.size;
    center = view.center;
    S = W / Math.max(4.5, Math.max(Math.hypot(w, d), h) * 2.25);
    angle = view.angle; elev = view.elevation;
  } else {
    const [w, h] = frame(scene, occluders, W, H, 1, elev, angle).extent;
    S = Math.min((W - 38) / w, (H - 40) / h);
  }
  const a = angle * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), [x, y, z] = VIEW.sun;
  const sun = [x * c - y * s, x * s + y * c, z];
  const triangleIds = weather === 'sun' ? null : new Int32Array(W * H);
  const { pixels } = renderA(scene, occluders, { W, H, S, angle, elev, center, sun, triangleIds });
  if (weather !== 'sun') sky(pixels, triangleIds, scene, weather === 'snow');
  return { png: encodePng(pixels, W, H), trial: !!trial };
}
