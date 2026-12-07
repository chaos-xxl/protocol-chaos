// 浏览器里读私人数据：world.json、公司标志、用户物件（先过检查再读）。A、B 两个页面共用。
// 两种来源：本机服务（serve.mjs 的 /data/）；或者离线的那一份 HTML（fangcun.mjs 打出来的），数据都嵌在页面的 #fangcun-data 里。
import { checkItemSource } from '../core/check.js';
import { svgMask } from '../core/svg.js';
import { buildWorld, landmarkNames } from '../core/world.js';

/** 离线页面里嵌着的数据：{ world, logo: { svg, hex } | null, items: { 名字: 源码 } }；不是离线页面时是 null。 */
export function embeddedData() {
  const el = typeof document !== 'undefined' ? document.getElementById('fangcun-data') : null;
  return el ? JSON.parse(el.textContent) : null;
}

/** 物件源码 → 模块。离线页面没有文件可读，用 blob 地址 import。 */
async function importSource(src) {
  const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
  try { return await import(url); } finally { URL.revokeObjectURL(url); }
}

// file：默认 world.json；从库长出来的那份是 world.auto.json（grow.mjs 写的）
export async function loadWorld(base = '/data/', { layout = 'place', file = 'world.json' } = {}) {
  const data = embeddedData();
  if (data) {
    const items = new Map(), notes = [];
    for (const [name, src] of Object.entries(data.items || {})) {
      const problems = checkItemSource(src);
      if (problems.length) { notes.push(`${name}.js 没通过检查：${problems.join('；')}`); continue; }
      items.set(name, await importSource(src));
    }
    const logo = data.logo ? { mask: svgMask(data.logo.svg, 32, 32), hex: data.logo.hex || '888888' } : null;
    const built = buildWorld(data.world, { logo, items, layout });
    return { ...built, lines: [...notes, ...built.lines] };
  }
  const world = await (await fetch(`${base}${file}`)).json();
  let logo = null;
  const brand = world.regions.flatMap((r) => r.parts.flatMap((p) => p.items || [])).find((it) => it.kind === 'logo_sign')?.brand;
  if (brand) {
    const svg = await fetch(`${base}assets/logos/${brand}.svg`);
    if (svg.ok) {
      const meta = await fetch(`${base}assets/logos/${brand}.json`);
      logo = { mask: svgMask(await svg.text(), 32, 32), hex: meta.ok ? (await meta.json()).hex : '888888' };
    }
  }
  const items = new Map(), notes = [];
  for (const name of landmarkNames(world)) {
    const url = `${base}user/items/${name}.js`, res = await fetch(url);
    if (!res.ok) continue;
    const problems = checkItemSource(await res.text());
    if (problems.length) { notes.push(`${name}.js 没通过检查：${problems.join('；')}`); continue; }
    items.set(name, await import(url));
  }
  const built = buildWorld(world, { logo, items, layout });
  return { ...built, lines: [...notes, ...built.lines] };
}
