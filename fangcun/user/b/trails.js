// 一站是一处物件上的一条记录。同一台相机可以记着几件不同的事。
// 图只在装入记录时建，跟镜头、时间无关。移除文件时丢掉整张图。
export function trails(places, stories) {
  const byPlace = new Map(), byKey = new Map();
  let start;
  for (const f of places) {
    const nodes = [];
    for (const key of f.keys) {
      const story = stories?.[key];
      if (!story) continue;
      const group = story.records.map((record, i) => {
        const node = { f, record, options: [] };
        nodes.push(node);
        if (story.start?.to === i) {
          node.question = story.start.question;
          start = { node, question: node.question };
        }
        return node;
      });
      byKey.set(key, group);
    }
    if (nodes.length) byPlace.set(f, nodes);
  }
  let best = 0;
  for (const [key, group] of byKey) {
    for (const link of stories[key].links || []) {
      const from = group[link.from || 0], node = byKey.get(link.key)?.[link.to || 0];
      if (!from || !node || from === node || (from.f === node.f && !['guide', 'part', 'whole'].includes(link.reason))) continue;
      if (link.reason === 'guide') node.question = link.question;
      from.options.push({ node, reason: link.reason, question: link.question });
    }
  }
  // 本机没有预写的问句。优先选一个往后还可以再走一步、且两站内容不同的起点。
  if (!start) for (const nodes of byPlace.values()) for (const node of nodes) {
    let score = 0;
    for (const link of node.options) {
      const onward = link.node.options.some(other => other.node.f !== node.f);
      score = Math.max(score, (link.reason === 'same' || node.f === link.node.f ? 1 : 3) + (onward ? 2 : 0));
    }
    if (score > best) { best = score; start = { node }; }
  }
  function at(f, query = '') {
    const nodes = byPlace.get(f);
    if (!nodes) return null;
    const term = query.trim().toLowerCase();
    return (term && nodes.find(({ record: r }) => r.title.toLowerCase().includes(term) || r.summary?.toLowerCase().includes(term)))
      || (start?.question && start.node.f === f && start.node) || nodes.find(n => n.question) || nodes[0];
  }
  return { start, at, records: f => byPlace.get(f) || [] };
}

// 一次只给出没有走过的去处。没有依据就停下，不按物件列表顺序凑下一站。
export function onward(current, history) {
  if (!current) return [];
  // 一枚奖牌和一座终点拱门可能写着同一场比赛。可以主动换个角度看，
  // 但从下一站沿线索回来时，不要把读过的内容当成一件新事。
  const seen = (a, b) => a === b || a.options.some(o => o.reason === 'same' && o.node === b);
  const result = [];
  for (const link of current.options) {
    const { node, reason } = link;
    if (current.question && reason !== 'guide') continue;
    if (history.some(old => seen(old, node) || (reason !== 'guide' && old.f === node.f))) continue;
    if (!result.some(o => o.node.f === node.f || seen(o.node, node))) result.push(link);
  }
  return result;
}
