// A repository moves between implementations and keeps going (§8.6): what the reference server
// exports, the second implementation (implementations/python, written from the specification
// alone) imports, takes new words on, and exports again; the reference server imports that,
// and every matter, word, link with its strength, fact and Revision is still there.
// Skipped when python3 is not on PATH.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const NODE_SERVER = fileURLToPath(new URL('../index.mjs', import.meta.url));
const PYTHON_SERVER = fileURLToPath(new URL('../../implementations/python/server.py', import.meta.url));
const folders = [];
after(() => folders.forEach((folder) => rmSync(folder, { recursive: true, force: true })));
const python = spawnSync('python3', ['--version'], { encoding: 'utf8' });
const hasPython = !python.error && python.status === 0;

/** The owner's connection to one server; call() returns the parsed result or throws its code. */
async function owner(command, args) {
  const folder = mkdtempSync(join(tmpdir(), 'protocol-chaos-portability-'));
  folders.push(folder);
  const mcp = new Client({ name: 'portability-test', version: '0' });
  await mcp.connect(new StdioClientTransport({ command, args: [...args, '--data', folder], stderr: 'ignore' }));
  const call = async (name, input = {}) => {
    const result = await mcp.callTool({ name, arguments: input });
    const body = JSON.parse(result.content[0].text);
    if (result.isError) throw Object.assign(new Error(`${name}: ${body.code}: ${body.message}`), { code: body.code });
    return body;
  };
  return { call, close: () => mcp.close() };
}

const me = { kind: 'agent', id: 'kiro' };

/** What must survive a move: titles, states, facts, progress, words, links with strength, history. */
async function picture(server, ids) {
  const out = {};
  for (const id of ids) {
    const { event, accounts } = await server.call('event_get_protocol', { eventId: id, accounts: 'all' });
    const { revisions } = await server.call('event_get_revisions', { eventId: id });
    out[id] = {
      title: event.title, state: event.state, version: event.version, facts: event.facts ?? {}, progress: event.progress?.text,
      parents: (event.parents ?? []).map((parent) => (typeof parent === 'string' ? { eventId: parent } : parent)),
      words: accounts.map((account) => `${account.actor.id}: ${account.text}`),
      revisions: revisions.map((revision) => revision.type),
    };
  }
  return out;
}

test('an export of the reference server is imported by the second implementation, goes on there, and comes back whole', { skip: !hasPython && 'python3 is not on PATH' }, async () => {
  const first = await owner(process.execPath, [NODE_SERVER, '--owner-tools']);
  let ids;
  let before;
  let snapshot;
  try {
    const aim = await first.call('event_note', { actor: me, text: 'Long-term goal: a year off by 2030, paid by side projects.', title: 'A year off by 2030' });
    const icons = await first.call('event_note', { actor: me, text: 'Pixel icon set: 120 icons, free to use, the first side project.', title: 'Pixel icon set', parentEventId: aim.eventId });
    const linked = await first.call('event_add_parent', { childEventId: icons.eventId, parentEventId: aim.eventId, actor: me, sourceAccountIds: [icons.accountId], strength: 'strong', note: 'The first side project toward the year off.' });
    await first.call('event_record_expression', {
      eventId: icons.eventId, actor: me, accountId: icons.accountId, text: 'Pixel icon set: 120 icons, free to use, the first side project.', expectedVersion: linked.version,
      set: { state: 'active', facts: { goal: 'Publish a free pixel icon set of 120 icons.' }, progress: { text: '40 icons left to draw.', timestamp: '2026-12-01T09:00:00.000Z' } },
    });
    ids = [aim.eventId, icons.eventId];
    before = await picture(first, ids);
    snapshot = await first.call('repository_export');
  } finally {
    await first.close();
  }
  assert.deepEqual(before[ids[1]].parents, [{ eventId: ids[0], strength: 'strong', note: 'The first side project toward the year off.' }]);
  assert.equal(snapshot.protocolVersion, 'draft-0.3');

  const second = await owner('python3', [PYTHON_SERVER]);
  let moved;
  let after2;
  let back;
  try {
    await second.call('repository_import', { snapshot });
    moved = await picture(second, ids);
    assert.deepEqual(moved, before, 'the second implementation holds what the first exported');
    const directory = await second.call('context_pack');
    assert.deepEqual(directory.events.map((entry) => entry.title).sort(), ['A year off by 2030', 'Pixel icon set']);
    await second.call('event_note', { actor: { kind: 'agent', id: 'codex' }, text: 'Twenty more icons done this week.', eventId: ids[1] });
    after2 = await picture(second, ids);
    back = await second.call('repository_export');
  } finally {
    await second.close();
  }
  assert.deepEqual(after2[ids[1]].words.slice(-1), ['codex: Twenty more icons done this week.'], 'it takes new words there');

  const third = await owner(process.execPath, [NODE_SERVER, '--owner-tools']);
  try {
    await third.call('repository_import', { snapshot: back });
    assert.deepEqual(await picture(third, ids), after2, 'and the reference server takes it back whole');
  } finally {
    await third.close();
  }
});
