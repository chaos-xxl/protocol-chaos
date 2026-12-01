// Uses (§8.8) of Protocol Chaos draft 0.3: an append-only record of every response
// that carried content. The log lives in trace.jsonl next to the repository file,
// never inside it, so that recording a read does not move the repository version
// and does not need the write lock. It holds references and counts, never words.
//
// A Use is one response. A withdrawal is its own record and is projected onto the
// Uses it covers, so the log itself stays append-only.

import { closeSync, mkdirSync, openSync, readFileSync, renameSync, writeSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { join } from 'node:path';
import { currentTimeMs } from './clock.mjs';
import {
  checkMembers, fail, has, invalid, isPlainObject, parseCount, parseEnum, requireString, USE_PURPOSES,
} from './validate.mjs';

const FILE = 'trace.jsonl';

const clone = (value) => structuredClone(value);

function makeId(prefix) {
  return `${prefix}_${Date.now().toString(36)}${randomBytes(4).toString('hex')}`;
}

function readRecords(file) {
  let text;
  try {
    text = readFileSync(file, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  const records = [];
  for (const line of text.split('\n')) {
    if (line.trim() === '') continue;
    try {
      const record = JSON.parse(line);
      if (isPlainObject(record) && typeof record.kind === 'string') records.push(record);
    } catch {
      // A torn final line from a process that stopped mid-write is ignored.
    }
  }
  return records;
}

export class Trace {
  constructor(directory) {
    this.directory = directory;
    this.file = join(directory, FILE);
    mkdirSync(directory, { recursive: true, mode: 0o700 });
  }

  append(record) {
    const fd = openSync(this.file, 'a', 0o600);
    try {
      writeSync(fd, `${JSON.stringify(record)}\n`);
    } finally {
      closeSync(fd);
    }
  }

  /** Replaces the whole log, when an import brings Uses with it (§8.6). */
  replace(uses) {
    const temporary = `${this.file}.${process.pid}.tmp`;
    const fd = openSync(temporary, 'w', 0o600);
    try {
      for (const use of uses) writeSync(fd, `${JSON.stringify({ kind: 'use', ...use })}\n`);
    } finally {
      closeSync(fd);
    }
    renameSync(temporary, this.file);
  }

  records() {
    return readRecords(this.file);
  }

  uses() {
    return this.records()
      .filter((record) => record.kind === 'use')
      .map(({ kind, ...use }) => use);
  }

  /** Uses with the withdrawal that covers them projected as withdrawnAt. */
  projected() {
    const records = this.records();
    const withdrawn = new Map();
    const withdrawals = [];
    for (const record of records) {
      if (record.kind !== 'withdrawal') continue;
      withdrawals.push(record);
      for (const id of record.useIds ?? []) {
        if (!withdrawn.has(id)) withdrawn.set(id, record.at);
      }
    }
    const uses = records
      .filter((record) => record.kind === 'use')
      .map(({ kind, ...use }) => (withdrawn.has(use.id) ? { ...use, withdrawnAt: withdrawn.get(use.id) } : use));
    return { uses, withdrawals };
  }

  /**
   * Records one response. `refs` and `eventIds` are what the response carried;
   * `counts` says how much, never what it said.
   */
  recordUse(repo, { client, operation, purpose, refs = [], eventIds = [], delivered = false, recipient, counts }) {
    // Reading does not move the repository's write clock (§5.2).
    const at = new Date(currentTimeMs()).toISOString();
    const use = {
      id: makeId('use'), client, at, operation, purpose: parseEnum(purpose, USE_PURPOSES, 'purpose'),
      refs: [...new Set(refs.filter(Boolean))], eventIds: [...new Set(eventIds.filter(Boolean))],
      delivered, restorePoint: { commit: repo.commit, at },
    };
    if (recipient !== undefined) use.recipient = recipient;
    if (counts !== undefined) use.counts = counts;
    this.append({ kind: 'use', ...use });
    return use;
  }

  query(input, { owner, client }) {
    checkMembers(input, ['ref', 'eventId', 'client', 'purpose', 'since', 'until', 'delivered', 'limit', 'cursor'], 'trace_query input');
    const ref = has(input, 'ref') ? requireString(input.ref, 'ref') : undefined;
    const eventId = has(input, 'eventId') ? requireString(input.eventId, 'eventId') : undefined;
    const asked = has(input, 'client') ? requireString(input.client, 'client') : undefined;
    const purpose = has(input, 'purpose') ? parseEnum(input.purpose, USE_PURPOSES, 'purpose') : undefined;
    const since = has(input, 'since') ? requireString(input.since, 'since') : undefined;
    const until = has(input, 'until') ? requireString(input.until, 'until') : undefined;
    const delivered = has(input, 'delivered') ? input.delivered : undefined;
    if (delivered !== undefined && typeof delivered !== 'boolean') invalid('delivered, when given, must be true or false.');
    const limit = has(input, 'limit') ? parseCount(input.limit, 'limit', 1) : undefined;
    const cursor = has(input, 'cursor') ? requireString(input.cursor, 'cursor') : undefined;
    if (!owner && asked !== undefined && asked !== client) {
      fail('NOT_AUTHORIZED', 'A client reads only its own Uses. The owner sees every Use.');
    }
    if (!owner) {
      // A client reads its own Uses only.
    }
    const { uses } = this.projected();
    let list = uses.filter((use) => owner || use.client === client);
    if (ref !== undefined) list = list.filter((use) => use.refs?.includes(ref));
    if (eventId !== undefined) list = list.filter((use) => use.eventIds?.includes(eventId));
    if (asked !== undefined) list = list.filter((use) => use.client === asked);
    if (purpose !== undefined) list = list.filter((use) => use.purpose === purpose);
    if (since !== undefined) list = list.filter((use) => use.at >= since);
    if (until !== undefined) list = list.filter((use) => use.at <= until);
    if (delivered !== undefined) list = list.filter((use) => Boolean(use.delivered) === delivered);
    list.sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : a.id < b.id ? -1 : 1));
    let start = 0;
    if (cursor !== undefined) {
      const index = list.findIndex((use) => use.id === cursor);
      if (index < 0) invalid(`cursor ${JSON.stringify(cursor)} is not a Use id this server returned; pass next from the previous page.`);
      start = index + 1;
    }
    const end = limit === undefined ? list.length : Math.min(list.length, start + limit);
    const page = list.slice(start, end);
    const out = { uses: clone(page) };
    if (end < list.length) out.next = page[page.length - 1].id;
    return out;
  }

  exportAll() {
    const { uses, withdrawals } = this.projected();
    return { uses: clone(uses), withdrawals: clone(withdrawals) };
  }

  deliver(repo, input, { client, purpose = 'deliver' }) {
    checkMembers(input, ['actor', 'refs', 'eventIds', 'recipient', 'reason', 'accountId'], 'trace_deliver input');
    const recipient = requireString(input.recipient, 'recipient');
    const reason = has(input, 'reason') ? requireString(input.reason, 'reason') : undefined;
    const refs = has(input, 'refs') ? input.refs : [];
    const eventIds = has(input, 'eventIds') ? input.eventIds : [];
    if (!Array.isArray(refs) || !Array.isArray(eventIds)) invalid('refs and eventIds, when given, must be arrays of ids.');
    if (refs.length === 0 && eventIds.length === 0) invalid('Give at least one ref or eventId: what was sent outside the repository.');
    const use = this.recordUse(repo, {
      client, operation: 'trace_deliver', purpose, refs: refs.map((id, i) => requireString(id, `refs[${i}]`)),
      eventIds: eventIds.map((id, i) => requireString(id, `eventIds[${i}]`)), delivered: true, recipient,
    });
    if (reason !== undefined) {
      this.append({ kind: 'delivery-note', useId: use.id, reason, at: use.at });
    }
    return { use };
  }

  withdraw(repo, input) {
    checkMembers(input, ['actor', 'refs', 'eventIds', 'since', 'reason', 'accountId'], 'trace_withdraw input');
    requireString(input.accountId, 'accountId');
    const refs = has(input, 'refs') ? input.refs : undefined;
    const eventIds = has(input, 'eventIds') ? input.eventIds : undefined;
    if (refs !== undefined && !Array.isArray(refs)) invalid('refs, when given, must be an array of Entity ids.');
    if (eventIds !== undefined && !Array.isArray(eventIds)) invalid('eventIds, when given, must be an array of Event ids.');
    const since = has(input, 'since') ? requireString(input.since, 'since') : undefined;
    const reason = requireString(input.reason, 'reason');
    const { uses } = this.projected();
    const targets = uses.filter((use) => use.delivered && use.withdrawnAt === undefined
      && (refs === undefined || use.refs?.some((id) => refs.includes(id)))
      && (eventIds === undefined || use.eventIds?.some((id) => eventIds.includes(id)))
      && (since === undefined || use.at >= since));
    const at = new Date(currentTimeMs()).toISOString();
    const record = {
      kind: 'withdrawal', id: makeId('wdr'), useIds: targets.map((use) => use.id),
      actor: clone(input.actor), at, reason, accountId: input.accountId,
    };
    this.append(record);
    return { withdrawn: targets.length, useId: record.id };
  }
}
