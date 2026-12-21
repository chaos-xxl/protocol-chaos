// 画面只需要局部编号和画法。事情的标题、来由只进本人明确选择的私人版或配套记录。
// 编号由原始顺序决定，在排序、合并和分配空位之前生成。哪怕有三台相机，也各自对应自己的来源。
import { firstDrawing, withdrawnIds } from './first.js';
import { worldSeed } from './scene.js';
import { connect, readLinks } from './threads.js';
import { memories, readMemories } from './memories.js';

const text = value => typeof value === 'string' ? value.trim() : '';

/** 只选绘制用到的字段。开发报告可保留标题；打包时不带。 */
export function drawingWorld(world, { report = false, visit = null } = {}) {
  function entry(raw, key, fields) {
    if (visit) visit(raw, key);
    if (report && raw.title) fields.title = raw.title;
    return { key, ...fields };
  }
  if (world.first) return {
    version: 1, seed: world.first.theme === 'forest' ? 2560723788 : 2783812517,
    layout: 'place', regions: [], ground: { count: 0 }, first: firstDrawing(world.first, visit),
  };
  const regions = world.regions.map((r, i) => {
    const rid = 'r' + i;
    const parts = (r.parts || []).map((p, j) => {
      const pid = rid + 'p' + j;
      const items = (p.items || []).map((it, k) => {
        const obj = { kind: it.kind };
        if (it.kind === 'landmark') {
          obj.name = it.name;
          if (it.category) obj.category = it.category;
          if (it.color) obj.color = it.color;
        }
        if (it.kind === 'dog' || it.kind === 'cat') {
          if (['tan', 'black', 'grey', 'ginger', 'white'].includes(it.coat)) obj.coat = it.coat;
        }
        if (it.kind === 'curtains' && ['nursery', 'bedroom'].includes(it.room)) obj.room = it.room;
        if (it.rack === true && (it.kind === 'bike' || it.kind === 'surfboard')) obj.rack = true;
        return entry(it, pid + 'i' + k, obj);
      });
      return entry(p, pid, { count: p.count, items });
    });
    return entry(r, rid, { tone: r.tone, count: r.count, parts });
  });
  return { version: 1, seed: worldSeed(world), layout: 'place', regions, ground: { count: world.ground?.count ?? 0 } };
}

/** 只关联直接来源；可额外指定一件直属的小事。进展只在明确要求时读取，绝不从标题生成引语。 */
export function storiesFor(world, events, { details = false, highlights = world.source?.highlights || {}, placed, trail, past, guide, explain = false, report } = {}) {
  const removed = withdrawnIds(events);
  const by = new Map(), parents = new Map(), alive = new Map();
  for (const e of events || []) if (typeof e?.id === 'string' && e.id) {
    by.set(e.id, e);
    const ps = Array.isArray(e.parents) ? e.parents : e.parent ? [e.parent] : [];
    parents.set(e.id, ps.map(p => typeof p === 'string' ? p : p?.id).filter(Boolean));
  }
  function usable(id) {
    if (alive.has(id)) return alive.get(id);
    const e = by.get(id);
    if (!e || removed.has(id)) return false;
    alive.set(id, false);
    const ps = parents.get(id);
    const ok = !ps.length || ps.some(usable);
    alive.set(id, ok);
    return ok;
  }
  // 不同样例可能恰好都有 m001。防止错用同号、不同人的记录。
  for (const region of world.regions) {
    const lead = region.eventIds?.[0];
    if (lead && region.title && by.get(lead)?.title !== region.title && world.source?.derived) return {};
  }
  const result = {}, sources = [], owners = new Map();
  // 同一条笼统的记录挂了几样东西时，保留来处，但不把它写成每个物件自己的详细经历。
  if (!world.first) drawingWorld(world, { visit(src, key) {
    if (!src.kind || (placed && !placed.has(key))) return;
    for (const id of new Set(src.eventIds || [])) owners.set(id, (owners.get(id) || 0) + 1);
  } });
  function visit(src, key) {
    if (placed && !placed.has(key)) return;
    const ids = Array.isArray(src.eventIds) ? src.eventIds.filter(usable) : [];
    // 一只猫可能既出现在「家里两只猫」，也出现在自己的就诊记录里。
    // 先读这只猫直接关联的小事，再读共用的背景。共用上级选的另一只猫不能挤到前面。
    const object = src.kind && !world.first;
    const shared = object && ids.length > 1 ? new Set(ids.flatMap(id => parents.get(id))) : null;
    const focus = [];
    for (const id of ids) {
      if (shared?.has(id)) continue;
      // 地点的重点不能覆盖机柜、相机等物件的直接来源。只有虚构样例保留作者写在原记录上的导览。
      const child = object ? (world.source?.fictional && by.get(id).highlight) : highlights[id] || by.get(id).highlight;
      if (child && usable(child) && parents.get(child).includes(id)) focus.push(child);
    }
    if (shared) for (const id of ids) if (!shared.has(id)) focus.push(id);
    const records = [];
    for (const id of new Set([...focus, ...ids])) {
      const e = by.get(id), title = text(e.title);
      if (!title || title === id) continue;
      const summary = details && text(e.progress?.text ?? e.progress);
      if (!shared?.has(id)) sources.push({ key, id, kind: src.kind, index: records.length });
      const background = object && (shared?.has(id) || (owners.get(id) > 1 && ids.length === 1));
      records.push({ title, ...(summary && { summary }), ...(background && { background: true }) });
    }
    if (records.length) {
      const label = text(src.label) || text(by.get(ids[0])?.label);
      result[key] = label ? { label, records } : { records };
    }
  }
  drawingWorld(world, { visit });
  const fictional = world.source?.fictional === true;
  connect(result, sources, parents, usable, fictional ? trail : null);
  if (past) past.push(...memories({ by, parents, usable, sources, details, guide: fictional ? guide : null, picks: world.source?.keepsakes, explain, report }));
  return result;
}

/** 只接受这一次生成的本机记录。校验完才整份替换，错误文件不改变已有画面。 */
export function openStories(data, pair, past) {
  if (!pair || data?.format !== 'fangcun-local-1' || data.pair !== pair) throw new Error('这份记录和当前方寸不匹配，请选择一起生成的 .local.json 文件。');
  const out = {};
  for (const [key, value] of Object.entries(data.stories || {})) {
    if (!/^r\d+(?:p\d+(?:i\d+)?)?$/.test(key) || !Array.isArray(value?.records)) continue;
    const records = value.records.filter(r => text(r?.title)).map(r => ({
      title: text(r.title), summary: text(r.summary), ...(r.background === true && { background: true }),
    }));
    if (records.length) out[key] = { label: text(value.label), records };
  }
  if (!Object.keys(out).length) throw new Error('这份文件里没有能查看的记录。');
  readLinks(out, data.stories);
  if (past) past.push(...readMemories(data, out));
  return out;
}
