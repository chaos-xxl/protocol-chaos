// 只连接已经能走近的物件。端点是本页的局部编号与记录序号，不携带事情 id、上级名称或原文。
const relations = ['part', 'whole', 'peer', 'same'];
const offsets = (from, to) => ({ ...(from && { from }), ...(to && { to }) });

export function connect(stories, sources, parents, usable, trail) {
  const direct = new Map(), children = new Map();
  function add(index, id, row) {
    if (!index.has(id)) index.set(id, []);
    index.get(id).push(row);
  }
  for (const row of sources) {
    add(direct, row.id, row);
    row.parents = parents.get(row.id).filter(usable);
    for (const parent of row.parents) add(children, parent, row);
  }
  // 样例可另外写一条导览，提问依附于已有的记录。个人记录没有这一步。
  if (trail?.length) {
    let last;
    for (const [id, question, kind] of trail) {
      const row = direct.get(id)?.find(r => !kind || r.kind === kind);
      if (!row) break;
      if (!last) stories[row.key].start = { question, to: row.index };
      else (stories[last.key].links ??= []).push({ key: row.key, reason: 'guide', question, ...offsets(last.index, row.index) });
      last = row;
    }
  }
  // 最多只看一层。即使一个大分区下面有许多记录，也不凭位置、同名或相似文字猜联系。
  for (const a of sources) {
    const seen = new Set();
    function connectTo(targets, reason) {
      if (!targets) return;
      for (const b of targets) {
        if (seen.size >= 5) break;
        if (a === b || seen.has(b.key)) continue;
        if (a.key === b.key && reason !== 'part' && reason !== 'whole') continue;
        if (a.key !== b.key && a.kind === b.kind && (a.kind === 'cat' || a.kind === 'dog')) continue;
        // 另一处也来自同一条记录时，不要误标成同级小事。
        if (reason === 'peer' && a.id === b.id) continue;
        seen.add(b.key);
        (stories[a.key].links ??= []).push({ key: b.key, reason, ...offsets(a.index, b.index) });
      }
    }
    connectTo(children.get(a.id), 'part');
    for (const id of a.parents) connectTo(direct.get(id), 'whole');
    for (const id of a.parents) connectTo(children.get(id), 'peer');
    connectTo(direct.get(a.id), 'same');
  }
}

// 本机文件里只认四种关系，不接受自带问题、网址或超出配对记录范围的跳转。
export function readLinks(stories, raw) {
  for (const [key, source] of Object.entries(stories)) {
    if (!Array.isArray(raw[key].links) || raw[key].records.length !== source.records.length) continue;
    for (const link of raw[key].links) {
      if (typeof link?.key !== 'string' || !Object.hasOwn(stories, link.key) || !relations.includes(link.reason)) continue;
      const from = link.from ?? 0, to = link.to ?? 0;
      if (raw[link.key].records.length !== stories[link.key].records.length) continue;
      if (link.key === key && (from === to || !['part', 'whole'].includes(link.reason))) continue;
      if (!Number.isInteger(from) || !Number.isInteger(to) || !source.records[from] || !stories[link.key].records[to]) continue;
      (source.links ??= []).push({ key: link.key, reason: link.reason, ...offsets(from, to) });
    }
  }
}
