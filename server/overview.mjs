// The overview of the user's open matters that a client puts in front of the model before it
// answers: one line per open matter, parts indented under the matter they belong to, the
// matter with the most recent change beneath it first, and, while room allows, where the
// latest stand. Set-aside (dormant) matters are counted, not listed; finished ones are left out.
// Every line carries the matter's id, so the model can open one with a single read.
//
// It is the Hermes plugin's overview (integrations/hermes/protocol-chaos/__init__.py) in
// JavaScript, so the two clients show the same map. Lengths count code points, as Python does.

export const OPEN_STATES = ['emerging', 'active', 'waiting', 'dormant'];
const SET_ASIDE = 'dormant';
export const OVERVIEW_TITLE_CHARS = 60;
export const OVERVIEW_PROGRESS_CHARS = 60;
export const HEADER = '[Protocol Chaos · added by the client, not written by the user]';
export const OVERVIEW_MARKER = "Protocol Chaos · the user's matters";
export const RECORDING_NOTE = "After answering, if the user's words change one of their matters or start one, record them with "
  + 'one event_note: the id of the most specific matter shown with an [id:…] above, or a title, and '
  + 'parentEventId when it belongs under one, for a new matter. A bare question or a one-off such as '
  + 'a meal is not recorded; a feeling, news or progress said with it is. Do not re-read the '
  + 'repository for what is shown here.';

const length = (text) => [...text].length;

/** Whitespace collapsed, and cut to `limit` code points with an ellipsis when longer. */
export function clip(text, limit) {
  const flat = String(text ?? '').replace(/\s+/g, ' ').trim();
  const chars = [...flat];
  return chars.length <= limit ? flat : `${chars.slice(0, Math.max(0, limit - 1)).join('').trimEnd()}…`;
}

/** A directory entry's parents as ids: draft 0.3 writes {eventId}, draft 0.2 wrote strings. */
const parentIds = (entry) => (Array.isArray(entry.parents) ? entry.parents : [])
  .map((parent) => (typeof parent === 'string' ? parent : parent?.eventId))
  .filter((id) => typeof id === 'string' && id !== '');

/** id -> the first of the entry's parents that is also listed (never itself), or null. */
function placement(entries) {
  const listed = new Set(entries.map((entry) => entry.id));
  return new Map(entries.map((entry) => [
    entry.id,
    parentIds(entry).find((id) => listed.has(id) && id !== entry.id) ?? null,
  ]));
}

/** [depth, entry] pairs: each entry under the first of its listed parents, the order kept at every level. */
export function forest(entries) {
  const under = placement(entries);
  const children = new Map();
  const roots = [];
  for (const entry of entries) {
    const parent = under.get(entry.id);
    if (parent === null) roots.push(entry);
    else {
      if (!children.has(parent)) children.set(parent, []);
      children.get(parent).push(entry);
    }
  }
  const out = [];
  const seen = new Set();
  const walk = (entry, depth) => {
    if (seen.has(entry.id)) return;
    seen.add(entry.id);
    out.push([depth, entry]);
    for (const child of children.get(entry.id) ?? []) walk(child, Math.min(depth + 1, 4));
  };
  for (const root of roots) walk(root, 0);
  for (const entry of entries) walk(entry, 0); // what a cycle left over still shows
  return out;
}

/**
 * The entries in the order that makes forest() list, at every level, the matter with the most
 * recent change anywhere beneath it first. Ties keep the directory's order.
 */
export function byRecentActivity(entries) {
  const under = placement(entries);
  const stamp = new Map(entries.map((entry) => [entry.id, String(entry.updatedAt ?? '')]));
  const latest = new Map(stamp);
  for (const key of stamp.keys()) {
    const seen = new Set([key]);
    let parent = under.get(key);
    while (parent !== null && parent !== undefined && !seen.has(parent)) {
      if (stamp.get(key) > latest.get(parent)) latest.set(parent, stamp.get(key));
      seen.add(parent);
      parent = under.get(parent);
    }
  }
  const position = new Map(entries.map((entry, index) => [entry.id, index]));
  return [...entries].sort((a, b) => {
    const left = latest.get(a.id);
    const right = latest.get(b.id);
    if (left !== right) return left > right ? -1 : 1;
    return position.get(a.id) - position.get(b.id);
  });
}

/**
 * The map of open matters within `budget` code points, and the ids of the matters it lists.
 * When not every line fits, the most recently changed are kept, each with the matters it sits
 * under, and the rest are counted.
 */
export function overview(entries, budget, { ids = false } = {}) {
  const shown = entries.filter((entry) => OPEN_STATES.includes(entry.state) && entry.state !== SET_ASIDE);
  const setAside = new Set(entries.filter((entry) => entry.state === SET_ASIDE).map((entry) => entry.id)).size;
  const head = [
    `${OVERVIEW_MARKER}, from their own Protocol Chaos repository (the client's overview, not their words).`,
    'Open matters, most recent change first; indented ones are parts of the one above. '
      + 'The state is given unless it is active; the latest also say where they stand.',
  ];
  if (ids) {
    head.push('To read one in full (goal, constraint, plan, latest words), call event_get_protocol with its id; '
      + "read only the ones the user's message is about.");
  }
  const tail = setAside ? [`- and ${setAside} set aside (dormant), not listed`] : [];
  if (shown.length === 0) return { text: [...head, ...(tail.length ? tail : ['- (none yet)'])].join('\n'), listed: [] };

  const pairs = forest(byRecentActivity(shown));
  const order = pairs.map(([, entry]) => entry.id);
  const entryOf = new Map(pairs.map(([, entry]) => [entry.id, entry]));
  const lineOf = new Map();
  for (const [depth, entry] of pairs) {
    let line = `${'  '.repeat(depth)}- ${clip(entry.title || '(untitled)', OVERVIEW_TITLE_CHARS)}`;
    if (entry.state !== 'active') line += ` · ${entry.state}`;
    if (ids) line += ` [id:${entry.id}]`;
    lineOf.set(entry.id, line);
  }
  const room = budget - length([...head, ...tail].join('\n')) - 1;
  const updated = (key) => String(entryOf.get(key).updatedAt ?? '');
  const newest = [...order].sort((a, b) => (updated(a) === updated(b) ? 0 : updated(a) > updated(b) ? -1 : 1));
  let size = length(order.map((key) => lineOf.get(key)).join('\n'));
  let body;
  let listed;
  if (size <= room) {
    for (const key of newest) {
      const progress = entryOf.get(key).progress;
      const text = progress !== null && typeof progress === 'object' ? progress.text : undefined;
      if (!text) continue;
      const addition = ` · ${clip(text, OVERVIEW_PROGRESS_CHARS)}`;
      if (size + length(addition) > room) break;
      lineOf.set(key, lineOf.get(key) + addition);
      size += length(addition);
    }
    body = order.map((key) => lineOf.get(key)).join('\n');
    listed = order;
  } else {
    const under = placement(order.map((key) => entryOf.get(key)));
    const kept = new Set();
    let used = 0;
    let note = `- … and ${order.length} more (context_pack lists every matter)`;
    for (const key of newest) {
      const chain = [];
      let node = key;
      while (node !== null && node !== undefined && !kept.has(node) && !chain.includes(node)) {
        chain.push(node);
        node = under.get(node);
      }
      const extra = chain.reduce((sum, item) => sum + length(lineOf.get(item)) + 1, 0);
      const more = `- … and ${order.length - kept.size - chain.length} more (context_pack lists every matter)`;
      if (used + extra + length(more) > room) break;
      chain.forEach((item) => kept.add(item));
      used += extra;
      note = more;
    }
    listed = order.filter((key) => kept.has(key));
    body = [...listed.map((key) => lineOf.get(key)), note].join('\n');
    if (length(body) > room) {
      body = '';
      listed = [];
    }
  }
  return { text: (body ? [...head, body, ...tail] : [...head, ...tail]).join('\n'), listed };
}

/** The map alone, as text. */
export const overviewText = (entries, budget, options) => overview(entries, budget, options).text;

/**
 * What a client adds before the session's first model request: who added it, the map with ids,
 * and when to record. `budget` bounds the whole text, in code points.
 */
export function sessionContext(entries, { budget = 3000 } = {}) {
  const room = budget - length(HEADER) - length(RECORDING_NOTE) - 4;
  const { text, listed } = overview(entries, room, { ids: true });
  return { text: `${HEADER}\n\n${text}\n\n${RECORDING_NOTE}`, listed };
}
