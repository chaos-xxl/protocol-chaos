// 浏览器里读私人数据：world.json、公司标志、用户物件（先过检查再读）。A、B 两个页面共用。
import { checkItemSource } from '../core/check.js';
import { svgMask } from '../core/svg.js';
import { buildWorld, landmarkNames } from '../core/world.js';

// file：默认 world.json；从库长出来的那份是 world.auto.json（grow.mjs 写的）
export async function loadWorld(base = '/data/', { layout = 'place', file = 'world.json' } = {}) {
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
