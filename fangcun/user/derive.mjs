#!/usr/bin/env node
// 从事情库算出 world.json（0.3 的骨架算法，先拿虚构的人验证）：
//   node fangcun/user/derive.mjs <目录> [<目录> ...]    读 <目录>/matters.json，写 <目录>/world.json
// 规则（53 号第五节）：
//   - 按上级建树；已取消的连同它的下级都不算。
//   - 一件事的件数 = 它自己加上所有下级。
//   - 件数最多的三件顶层大事是骨架，每件取件数最多的三处（直接下级）。件数一样时按 id 排，结果确定。
//   - 一处的物件 = 它和它所有下级身上的物件；大事自己身上的物件归到它最大的那一处，第四处以后的归到留下的最后一处。
//   - 其余的事算地面。
//   - 调性写在顶层大事上（真用时由用户的助手判断，见 59 号第四节）。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function deriveWorld(matters, { note = '' } = {}) {
  const live = (m) => m.state !== 'cancelled';
  const children = new Map(matters.map((m) => [m.id, []]));
  const roots = [];
  for (const m of matters) {
    if (m.parent == null) roots.push(m);
    else children.get(m.parent)?.push(m);
  }
  const size = new Map();
  const count = (m) => { let n = 1; for (const c of children.get(m.id)) if (live(c)) n += count(c); size.set(m.id, n); return n; };
  let total = 0;
  for (const r of roots) if (live(r)) total += count(r);
  const order = (a, b) => size.get(b.id) - size.get(a.id) || (a.id < b.id ? -1 : 1);
  const under = (m) => { const out = []; const walk = (x) => { out.push(...(x.items || [])); for (const c of children.get(x.id)) if (live(c)) walk(c); }; walk(m); return out; };
  const norm = (list) => {
    const out = [], seen = new Set();
    for (const it of list) {
      const o = typeof it === 'string' ? { kind: it } : { ...it };
      const k = o.kind === 'landmark' ? `landmark:${o.name}` : o.kind;
      if (!o.kind || seen.has(k)) continue;
      seen.add(k); out.push(o);
    }
    return out;
  };
  const lines = [];
  const big = roots.filter(live).sort(order).slice(0, 3);
  const regions = big.map((r) => {
    const parts = children.get(r.id).filter(live).sort(order);
    const kept = parts.slice(0, 3), dropped = parts.slice(3);
    // 第四处以后的事还是这件大事的，它们的物件归到留下的最后一处（不单独占地方，但东西还在这件大事里）
    const rest = dropped.flatMap(under);
    if (!r.tone) lines.push(`${r.title}：没有标调性`);
    return {
      key: r.id, title: r.title, eventIds: [r.id], tone: r.tone || null, count: size.get(r.id),
      parts: kept.map((p, i) => ({
        key: p.id, title: p.title, eventIds: [p.id], count: size.get(p.id),
        items: norm([...(i === 0 ? r.items || [] : []), ...under(p), ...(i === kept.length - 1 ? rest : [])]),
      })),
    };
  });
  const inWorld = regions.reduce((s, r) => s + r.count, 0);
  lines.unshift(`一共 ${total} 件（不算已取消的）；三件大事 ${regions.map((r) => `${r.title} ${r.count} 件（${Math.round((100 * r.count) / total)}%）`).join('，')}；其余 ${total - inWorld} 件算地面`);
  return { world: { version: 1, source: { fictional: true, derived: 'matters.json', note }, layout: 'place', regions, ground: { count: total - inWorld } }, lines };
}

const here = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === here) {
  for (const dir of process.argv.slice(2)) {
    if (!fs.existsSync(path.join(dir, 'matters.json'))) { console.log(`== ${dir}：没有 matters.json，跳过`); continue; }
    const matters = JSON.parse(fs.readFileSync(path.join(dir, 'matters.json'), 'utf8'));
    const lifeFile = path.join(dir, 'life.md');
    const note = fs.existsSync(lifeFile) ? fs.readFileSync(lifeFile, 'utf8').split('\n')[0].replace(/^#\s*/, '') : '';
    const { world, lines } = deriveWorld(matters, { note });
    fs.writeFileSync(path.join(dir, 'world.json'), JSON.stringify(world, null, 1) + '\n');
    console.log(`== ${path.basename(path.resolve(dir))}：${note}`);
    for (const l of lines) console.log('  ' + l);
    for (const r of world.regions) console.log(`  [${r.tone}] ${r.title} ${r.count}：${r.parts.map((p) => `${p.title} ${p.count}${p.items.length ? `〔${p.items.map((it) => it.name || it.kind).join('、')}〕` : ''}`).join('；')}`);
  }
}
