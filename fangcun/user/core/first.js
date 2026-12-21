// 首次带进来的可以只是一条独立记录。画面只认位置和物件种类，标题不参与布景或取种。
export const THEMES = ['bay', 'forest'];
const kinds = ['camera', 'bike', 'surfboard', 'mushrooms', 'dog', 'tent', 'post', 'cat', 'bookshelf', 'guitar'];
const own = (obj, key) => obj && Object.hasOwn(obj, key) ? obj[key] : undefined;
const string = value => typeof value === 'string' ? value.trim() : '';
export const slotKey = kind => 'r0p0i' + kinds.indexOf(kind);
export function placesFor(theme) {
  return kinds.filter(k => k !== (theme === 'forest' ? 'surfboard' : 'mushrooms'));
}

// 这是两套地形的构图尺寸，只在绘制时借用原有的土地与楼层规则。不写回记录或统计。
export function backdrop(theme) {
  const zone = (tone, count, heights) => ({
    tone, key: 'set.' + tone, count,
    parts: heights.map((h, i) => ({ key: 'set.' + tone + i, count: h, items: [], kiosk: tone === 'street' && i === 0 })),
  });
  return theme === 'forest'
    ? [zone('forest', 23, [16, 7]), zone('room', 9, [6]), zone('meadow', 8, [4, 4])]
    : [zone('beach', 12, [10]), zone('room', 7, [6]), zone('street', 6, [4, 2])];
}

// 起步、换景、单独打包图注都用同一条授权规则。一处撤回，不被后来的同号条目盖掉。
export function incomplete(source) {
  return !source || !!source.error || !!source.next || !!source.partial || source.complete === false || source.authorized === false;
}
const withdrawn = row => row.state === 'cancelled' || !!row.excluded || row.allowed === false || row.authorized === false;
export function withdrawnIds(events) {
  const ids = new Set();
  for (const row of events || []) if (row && withdrawn(row)) ids.add(row.id);
  return ids;
}

// 对话工具或本地文件可以给一份平表，也可以给带父子关系的列表。拒绝残页、读取错误和歧义输入。
// 同一编号只取一次。若它在任意一处被撤回，以撤回为准。多上级有一条仍有效即可。
export function firstRecords(input) {
  if (incomplete(input))
    throw new Error('记录不完整或未获授权，已保留上一次的岛。');
  const sets = Array.isArray(input) ? [input] : ['events', 'notes', 'memories'].filter(k => Object.hasOwn(input, k)).map(k => input[k]);
  if (sets.length > 1) throw new Error('每次请选择一份记录列表。');
  const [list] = sets;
  if (!Array.isArray(list)) throw new Error('请给出记录数组或含 events、notes、memories 的文件。');
  const branches = new WeakSet();
  const rows = new Map(), queue = list.map(value => ({ value, parent: null }));
  for (let i = 0; i < queue.length; i++) {
    const { value, parent } = queue[i];
    const row = typeof value === 'string' ? { title: value } : value;
    if (!row || typeof row !== 'object' || Array.isArray(row)) throw new Error('记录格式不正确，已保留上一次的岛。');
    const id = row.id == null ? 'local.' + i : string(row.id);
    if (!id || id === '__proto__' || id === 'constructor' || id === 'prototype') throw new Error('记录需要有效的编号。');
    const removed = withdrawn(row);
    const ps = row.parents ?? (row.parent == null ? [] : [row.parent]);
    if (!Array.isArray(ps) || (row.children != null && !Array.isArray(row.children))) throw new Error('记录的上下级应当是数组。');
    const parents = ps.map(p => string(typeof p === 'string' ? p : p?.id));
    if (parents.some(p => !p)) throw new Error('上级记录缺少编号。');
    if (parent) parents.push(parent);
    const title = string(row.title) || string(row.text);
    const old = rows.get(id);
    if (old) {
      if (old.synthetic || row.id == null) throw new Error('记录编号重复，请提供稳定的编号。');
      old.removed ||= removed;
      for (const p of parents) old.parents.add(p);
    } else {
      rows.set(id, { id, row, title, synthetic: row.id == null, parents: new Set(parents), removed });
    }
    if (row.children?.length) {
      if (branches.has(row)) throw new Error('下级记录不能重复嵌套同一组对象。');
      branches.add(row);
      for (const child of row.children) queue.push({ value: child, parent: id });
    }
  }
  // 从可用根向下走。单独的循环引用和无来处的子项都不会被当成授权。
  const children = new Map(), live = new Set();
  for (const r of rows.values()) {
    if (r.removed) continue;
    if (!r.parents.size) live.add(r.id);
    for (const p of r.parents) {
      if (!children.has(p)) children.set(p, []);
      children.get(p).push(r.id);
    }
  }
  for (const id of live) for (const c of children.get(id) || []) live.add(c);
  const records = [];
  for (const { id, row, title, parents } of rows.values()) {
    if (!live.has(id) || !title || title === id) continue;
    const progress = string(row.progress?.text ?? row.progress) || string(row.summary);
    const caption = string(row.caption);
    const items = Array.isArray(row.items) ? row.items : row.item ? [row.item] : [];
    records.push({ id, title, parents: [...parents].filter(p => live.has(p) && rows.get(p).title && rows.get(p).title !== p),
      tone: row.tone, items, ...(progress && { progress }), ...(caption && { caption }) });
  }
  if (list.length && !records.length && ![...rows.values()].some(r => r.removed))
    throw new Error('没有可展示的记录，请检查标题或上下级。已保留上一次的岛。');
  return records;
}

export function firstWorld(records, { theme, judgement = {}, version } = {}) {
  if (theme && !THEMES.includes(theme)) throw new Error('风景可以选 bay 或 forest。');
  const tone = e => own(judgement.tones, e.id) ?? e.tone;
  // 只采用明示的调性。未选择时从海湾开始，不根据用户的一句话猜生活。
  theme ||= records.some(e => tone(e) === 'forest') && !records.some(e => tone(e) === 'beach') ? 'forest' : 'bay';
  const order = placesFor(theme), slots = new Map();
  for (const e of records) {
    const given = own(judgement.items, e.id);
    const options = Array.isArray(given) ? given : e.items || [];
    const kind = options.map(v => typeof v === 'string' ? v : v?.kind).find(k => order.includes(k)) || 'post';
    if (!slots.has(kind)) slots.set(kind, { kind, eventIds: [] });
    slots.get(kind).eventIds.push(e.id);
  }
  // 同类事情共用位置，一次列完。重排、改标题或多一件事都不会改变已有建筑。
  const spots = order.filter(k => slots.has(k)).map(k => slots.get(k));
  return {
    version: 1, layout: 'place', seed: theme === 'forest' ? 2560723788 : 2783812517,
    source: { repositoryVersion: version }, regions: [], ground: { count: 0 },
    first: { theme, spots },
  };
}

export function firstDrawing(first, visit) {
  if (!THEMES.includes(first?.theme) || !Array.isArray(first.spots)) throw new Error('无法识别这座起步岛。');
  const order = placesFor(first.theme);
  const spots = order.filter(k => first.spots.some(s => s.kind === k)).map(kind => {
    const key = slotKey(kind);
    if (visit) visit(first.spots.find(s => s.kind === kind), key);
    return { key, kind };
  });
  return { theme: first.theme, spots };
}
