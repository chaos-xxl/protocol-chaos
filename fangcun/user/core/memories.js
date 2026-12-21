// 地下最多留三件往事。位置和原文分开，入口仍是实际摆出来的物件。
// 传给页面的只是该页已有的物件键、记录序号和题目，不带原始 id 或时间。
const text = v => typeof v === 'string' ? v.trim() : '';
// 近况与本次选定的图注分别授权。两者都没有时只带标题，不读取整份资料或对话。
export function storyRecord(e, details, captions) {
  const title = text(e?.title);
  if (!title || title === e.id) return null;
  const summary = details && text(e.progress?.text ?? e.progress);
  const caption = captions && text(e.caption);
  return { title, ...(summary && { summary }), ...(caption && caption !== title && caption !== summary && { caption }) };
}

// 读入时合在同一张卡里，让搜索、悬浮和地下往事读到相同的文字。兼容旧版配对文件。
export function storyText(row) {
  return [text(row?.caption), text(row?.summary)].filter(Boolean).join('\n');
}

// 日期只在快照已有时用来排位。不要求用户补历史，也不把几次修改推断成活跃了多久。
function stamp(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\d(?:$|T.*(?:Z|[+-]\d\d:\d\d)$)/.test(value)) return null;
  const ms = Date.parse(value);
  return Number.isFinite(ms) ? ms : null;
}

const links = ['part', 'whole', 'peer', 'descendant', 'ancestor', 'branch'];

export function memories({ by, parents, usable, sources, details, captions, guide, picks, explain, report }) {
  // 只给仓库虚构样例使用。每一个问题都对应原样例里能核实的两条记录。
  if (guide) {
    const rows = [];
    for (const [a, b, kind, now, old, question] of guide) {
      if (!usable(a) || !usable(b) || by.get(a).state !== 'active' || by.get(b).state !== 'dormant') continue;
      const origin = storyRecord(by.get(a), details, captions), past = storyRecord(by.get(b), details, captions);
      if (origin && past) rows.push({ kind, now, old, question, origin, past });
    }
    return rows.slice(0, 3);
  }
  // 先找到地上真正有记录的物件。上级和具体物件都能作入口时，优先具体物件的首条记录。
  const active = new Map();
  const rank = source => Number(!!source.kind) * 2 + Number(source.index === 0);
  for (const source of sources) {
    if (by.get(source.id)?.state !== 'active') continue;
    const current = active.get(source.id);
    if (!current || rank(source) > rank(current)) active.set(source.id, source);
  }
  if (!active.size) return [];
  const children = new Map(), childOf = new Map();
  function prefer(map, id, source) {
    if (!map.has(id) || rank(source) > rank(map.get(id))) map.set(id, source);
  }
  for (const [id, ps] of parents) {
    if (!usable(id)) continue;
    for (const p of ps) {
      if (!usable(p)) continue;
      children.set(p, (children.get(p) || 0) + 1);
      if (active.has(id)) prefer(childOf, p, active.get(id));
    }
  }
  const selected = [], used = new Set(), places = new Set();
  const onSurface = new Set(sources.map(s => s.id));
  function keep({ from, id, past, relation, bridge }) {
    if (selected.length === 3 || used.has(id)) return;
    used.add(id); places.add(from.key);
    selected.push({ key: from.key, index: from.index, past, ...(explain && { relation }), ...(explain && bridge && { bridge }) });
  }
  // 判断文件只能选真实的端点。隔一层时还必须点明中间那件事，并核对方向。原始编号不进网页。
  if (Array.isArray(picks)) for (const choice of picks.slice(0, 3)) {
    const from = active.get(choice?.from), id = choice?.to, via = choice?.via;
    if (!from || by.get(id)?.state !== 'dormant' || !usable(id)) continue;
    const past = storyRecord(by.get(id), details, captions);
    if (!past) continue;
    const a = parents.get(from.id), b = parents.get(id);
    let relation, bridge;
    if (b.includes(from.id)) relation = 'part';
    else if (a.includes(id)) relation = 'whole';
    else if (a.some(p => usable(p) && b.includes(p))) relation = 'peer';
    else if (via !== id && via !== from.id && usable(via)) {
      bridge = storyRecord(by.get(via), false)?.title;
      if (!bridge) continue;
      const middle = parents.get(via);
      if (b.includes(via) && middle.includes(from.id)) relation = 'descendant';
      else if (a.includes(via) && middle.includes(id)) relation = 'ancestor';
      // 两份同项目的记录中，地上有一份、另一份下有旧事。必须主动选中后者，才可借它指路。
      else if (b.includes(via) && a.some(p => usable(p) && middle.includes(p))) relation = 'branch';
    }
    if (relation) keep({ from, id, past, relation, bridge });
  }
  if (report) report.chosen = selected.length;
  // 自动寻找只走一步父子或共同上级。没有依据时，即使同名也不把往事放进洞里。
  const candidates = [];
  for (const [id, e] of by) {
    if (e.state !== 'dormant' || !usable(id) || used.has(id)) continue;
    const ps = parents.get(id);
    const parent = active.get(ps.find(p => active.has(p)));
    const from = parent || childOf.get(id) || childOf.get(ps.find(p => childOf.has(p)));
    const relation = parent ? 'part' : childOf.has(id) ? 'whole' : 'peer';
    const past = from && storyRecord(e, details, captions);
    if (!past) continue;
    const first = stamp(e.createdAt), last = stamp(e.progress?.timestamp);
    const span = first !== null && last !== null ? Math.max(0, last - first) : 0;
    candidates.push({ from, id, past, relation, direct: relation !== 'peer', visible: onSurface.has(id),
      span, last, count: children.get(id) || 0 });
  }
  // 优先直接关联、曾有长时间记录且沉寂较久的事。精简快照没有日期，按已有分支和快照顺序稳定选择。
  candidates.sort((a, b) => b.direct - a.direct || a.visible - b.visible || b.span - a.span ||
    (a.last ?? Infinity) - (b.last ?? Infinity) || b.count - a.count || rank(b.from) - rank(a.from));
  // 同等关系下，先给不同物件留入口。只有一个物件也可以读到三件往事。
  for (const direct of [true, false]) {
    for (const c of candidates) if (c.direct === direct && !places.has(c.from.key)) keep(c);
    for (const c of candidates) if (c.direct === direct) keep(c);
  }
  return selected;
}

// 旧版没有此段仍能打开。本机文件不能指定镜头、问句或样例路线。
export function readMemories(data, stories) {
  if (!Array.isArray(data.memories)) return [];
  const rows = [];
  for (const row of data.memories.slice(0, 3)) {
    const key = row?.key, index = row?.index;
    if (typeof key !== 'string' || !Object.hasOwn(stories, key) || !Number.isInteger(index) || index < 0) continue;
    if (!stories[key].records[index] || data.stories[key].records.length !== stories[key].records.length) continue;
    const title = text(row.past?.title), summary = storyText(row.past);
    const relation = links.includes(row.relation) ? row.relation : null;
    const bridge = ['descendant', 'ancestor', 'branch'].includes(relation) && text(row.bridge);
    if (title) rows.push({ key, index, past: summary ? { title, summary } : { title },
      ...(relation && { relation }), ...(bridge && { bridge }) });
  }
  return rows;
}
