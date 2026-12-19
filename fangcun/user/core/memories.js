// 地下最多留三件往事。位置和原文分开，入口仍是实际摆出来的物件。
// 传给页面的只是该页已有的物件键、记录序号和题目，不带原始 id 或时间。
const text = v => typeof v === 'string' ? v.trim() : '';
function record(e, details) {
  const title = text(e?.title);
  if (!title || title === e.id) return null;
  const summary = details && text(e.progress?.text ?? e.progress);
  return summary ? { title, summary } : { title };
}

// 日期只在快照已有时用来排位。不要求用户补历史，也不把几次修改推断成活跃了多久。
function stamp(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d\d-\d\d(?:$|T.*(?:Z|[+-]\d\d:\d\d)$)/.test(value)) return null;
  const ms = Date.parse(value);
  return Number.isFinite(ms) ? ms : null;
}

export function memories({ by, parents, usable, sources, details, guide }) {
  // 只给仓库虚构样例使用。每一个问题都对应原样例里能核实的两条记录。
  if (guide) {
    const rows = [];
    for (const [a, b, kind, now, old, question] of guide) {
      if (!usable(a) || !usable(b) || by.get(a).state !== 'active' || by.get(b).state !== 'dormant') continue;
      const origin = record(by.get(a), details), past = record(by.get(b), details);
      if (origin && past) rows.push({ kind, now, old, question, origin, past });
    }
    return rows.slice(0, 3);
  }
  // 只沿一条父子边或同一个有效上级找回应。无关联的旧事即使同名也不放进来。
  const active = new Map(), siblings = new Map();
  for (const source of sources) {
    if (by.get(source.id)?.state !== 'active') continue;
    const current = active.get(source.id);
    if (!current || (!current.kind && source.kind)) active.set(source.id, source);
  }
  if (!active.size) return [];
  for (const source of active.values()) {
    for (const p of parents.get(source.id)) if (usable(p) && !siblings.has(p)) siblings.set(p, source);
  }
  const childOf = new Map(), children = new Map();
  for (const [id, ps] of parents) {
    if (!usable(id)) continue;
    for (const p of ps) {
      children.set(p, (children.get(p) || 0) + 1);
      if (active.has(id) && !childOf.has(p)) childOf.set(p, active.get(id));
    }
  }
  const candidates = [];
  for (const [id, e] of by) {
    if (e.state !== 'dormant' || !usable(id)) continue;
    const ps = parents.get(id);
    const direct = childOf.get(id) || active.get(ps.find(p => active.has(p) && usable(p)));
    const from = direct || siblings.get(ps.find(p => siblings.has(p)));
    const past = from && record(e, details);
    if (!past) continue;
    const first = stamp(e.createdAt), last = stamp(e.progress?.timestamp);
    const span = first !== null && last !== null ? Math.max(0, last - first) : 0;
    candidates.push({ direct: !!direct, span, last, count: children.get(id) || 0,
      row: { key: from.key, index: from.index, past } });
  }
  // 优先直接关联、曾有长时间记录且沉寂较久的事。精简快照没有日期，按已有分支和快照顺序稳定选择。
  candidates.sort((a, b) => b.direct - a.direct || b.span - a.span ||
    (a.last ?? Infinity) - (b.last ?? Infinity) || b.count - a.count);
  return candidates.slice(0, 3).map(c => c.row);
}

// 旧版没有此段仍能打开。本机文件不能指定镜头、问句或样例路线。
export function readMemories(data, stories) {
  if (!Array.isArray(data.memories)) return [];
  const rows = [];
  for (const row of data.memories.slice(0, 3)) {
    const key = row?.key, index = row?.index;
    if (typeof key !== 'string' || !Object.hasOwn(stories, key) || !Number.isInteger(index) || index < 0) continue;
    if (!stories[key].records[index] || data.stories[key].records.length !== stories[key].records.length) continue;
    const title = text(row.past?.title), summary = text(row.past?.summary);
    if (title) rows.push({ key, index, past: summary ? { title, summary } : { title } });
  }
  return rows;
}
