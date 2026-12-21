// 与绘制分开。仅在载入、移除或改动本页记录时核对，移动镜头不需要重新查找来源。
export function origin(f, paths, pending, coverage) {
  const node = paths.at(f);
  if (node) return node.record.background ? 'context' : 'story';
  if (pending) {
    // 旧版桌角文件没有地点清单，只给可能匹配的入口提供载入按钮。狐狸窝始终是风景。
    const possible = f.chamber ? f.chamber.key < (coverage?.rooms ?? 3) :
      f.keys.some(key => !coverage || coverage.keys.includes(key));
    if (possible) return 'waiting';
  }
  return 'scenery';
}

// 有本人记录时，目录、圆点和镜头只能到达有来源的地方。风景版和虚构导览保持原样。
export function explorePlaces(places, paths, withRecords) {
  return withRecords ? places.filter(f => paths.records(f).length > 0) : places;
}

export const priorityOf = { story: 0, context: 1, waiting: 2, scenery: 3 };

export function tag(state, tr) {
  if (state === 'story') return tr('有记录', 'Story');
  if (state === 'context') return tr('共同背景', 'Shared background');
  if (state === 'waiting') return tr('待载入', 'Load notes');
  return tr('看风景', 'Scenery');
}

// 只从点进去能直接看到的地上记录出发。没有分支、只有一句话的起步岛也有入口。
export function firstStory(places, paths) {
  let pick, best = -1;
  for (const f of places) {
    if (f.chamber) continue;
    const node = paths.at(f);
    if (!node) continue;
    const score = (node.record.background ? 0 : 12) + (node.record.summary ? 4 : 0) +
      (node.memories?.length ? 3 : 0) + (node.options.length ? 2 : 0) + (f.inside ? 0 : 1);
    if (score > best) { best = score; pick = node; }
  }
  return pick;
}

// 只说两条记录确实存在的关系。旧文件缺少关系类型时仍然能按原路返回。
export function connection(node, tr) {
  const title = node.origin.record.title;
  switch (node.relation) {
    case 'part': return tr(`这是「${title}」里搁下的一件小事。`, `A detail you set aside in “${title}”.`);
    case 'whole': return tr(`地上的「${title}」是这件事的一部分。`, `“${title}” is part of this earlier story.`);
    case 'peer': return tr(`它和「${title}」同属一件大事。`, `It belongs to the same story as “${title}”.`);
    case 'descendant': return node.bridge ? tr(`从「${title}」里的「${node.bridge}」找到了这段往事。`,
      `From “${title}”, through “${node.bridge}”.`) : '';
    case 'ancestor': return node.bridge ? tr(`从这里，沿着「${node.bridge}」就能回到「${title}」。`,
      `“${node.bridge}” connects this story to “${title}”.`) : '';
    case 'branch': return node.bridge ? tr(`从「${title}」出发，顺着同一件事里的「${node.bridge}」，就找到了这段往事。`,
      `“${title}” and “${node.bridge}” belong to the same story. This memory comes from the latter.`) : '';
    default: return '';
  }
}
