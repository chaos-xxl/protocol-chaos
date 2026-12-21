// 桌面、手机和浏览器间只交换一种数据。渲染器来自本地程序，文件里从不带 HTML 或物件代码。
import { drawingWorld } from './stories.js';
import { placesFor } from './first.js';
import { exhibits } from './exhibits.js';
import { BUILDING_KINDS, OUTDOOR } from './place/kinds.js';
import { IN_ROOM } from './land/house.js';
import { CATEGORIES, validColor } from './landmarks.js';

const tones = ['street', 'room', 'snow_mountain', 'beach', 'forest', 'meadow', 'track'];
const kinds = new Set([...Object.keys(OUTDOOR), ...BUILDING_KINDS, ...IN_ROOM,
  'landmark', 'ski_mountain', 'ski_lift', 'track', 'finish_arch']);
const format = 'fangcun-island-1';
export const MAX_ISLAND = 256 * 1024;

function expect(test) {
  if (!test) throw new Error('无法识别这座岛，请选择方寸导出的 .island 文件。');
}
const count = n => Number.isSafeInteger(n) && n >= 0 && n <= 10000000;
const list = (a, limit) => Array.isArray(a) && a.length <= limit;

// 在重建投影之前限制输入规模，拒绝不存在的风景、物件和外部资源。
function check(world, pair) {
  expect(pair === undefined || (typeof pair === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(pair)));
  expect(world?.version === 1 && world.layout === 'place' && world.seed === (world.seed >>> 0));
  expect(list(world.regions, 12) && count(world.ground?.count));
  if (world.first) {
    expect(!world.regions.length && list(world.first.spots, 9));
    const options = placesFor(world.first.theme);
    for (const s of world.first.spots) expect(options.includes(s?.kind));
  }
  let parts = 0, items = 0;
  for (const region of world.regions) {
    expect(tones.includes(region?.tone) && count(region.count) && list(region.parts, 96));
    parts += region.parts.length;
    expect(parts <= 192);
    for (const part of region.parts) {
      expect(count(part?.count) && list(part.items, 192));
      items += part.items.length;
      expect(items <= 512);
      for (const it of part.items) {
        expect(kinds.has(it?.kind));
        if (it.kind !== 'landmark') continue;
        expect(typeof it.name === 'string' && it.name.length > 0 && it.name.length <= 256);
        expect(it.category === undefined || CATEGORIES.includes(it.category));
        expect(it.color === undefined || validColor(it.color));
      }
    }
  }
}

function aliases(world) {
  const map = new Map();
  for (const r of world.regions) for (const p of r.parts) for (const it of p.items) {
    if (it.kind !== 'landmark') continue;
    if (!map.has(it.name)) map.set(it.name, 'shape_' + map.size);
    it.name = map.get(it.name);
  }
  return [...map.keys()];
}

async function known(source) {
  if (!source || !globalThis.crypto?.subtle) return null;
  const bytes = new TextEncoder().encode(source.replaceAll('\r\n', '\n'));
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const hash = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
  const index = exhibits.findIndex(([, value]) => hash === value);
  return index < 0 ? null : index;
}

export async function packIsland(source, { items, pair, rooms, stock, look } = {}) {
  const world = drawingWorld(source);
  check(world, pair);
  const names = aliases(world);
  const refs = stock ?? await Promise.all(names.map(name => known(Object.hasOwn(items || {}, name) ? items[name] : null)));
  // 只带开洞需要的数量。取消配对时，数量也一起去掉。
  const data = { format, world, stock: refs, ...(pair && { pair, rooms }) };
  if (look !== undefined && look !== 'clay') data.look = look;
  const text = JSON.stringify(data);
  readIsland(text);
  return text;
}

// 用已知字段重新组出绘图对象，再逐项核对，连标题、原始编号和多余属性都不允许夹带。
function equal(a, b) {
  if (a === b) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every(k => Object.hasOwn(b, k) && equal(a[k], b[k]));
}

export function readIsland(text) {
  try {
    expect(typeof text === 'string' && text.length <= MAX_ISLAND);
    const data = JSON.parse(text);
    expect(data?.format === format);
    const { pair, rooms, stock, look } = data;
    expect(look === undefined || look === 'soft' || look === 'paper');
    check(data.world, pair);
    const world = drawingWorld(data.world);
    const names = aliases(world);
    expect(list(stock, 512) && names.length === stock.length);
    for (const id of stock) expect(id === null || (Number.isInteger(id) && id >= 0 && id < exhibits.length));
    const canonical = { format, world, stock: [...stock], ...(pair && { pair }) };
    if (rooms !== undefined) {
      expect(pair && Number.isInteger(rooms) && rooms >= 0 && rooms <= 3);
      canonical.rooms = rooms;
    }
    if (look) canonical.look = look;
    expect(equal(canonical, data));
    return canonical;
  } catch {
    throw new Error('无法识别这座岛，请选择方寸导出的 .island 文件。');
  }
}
