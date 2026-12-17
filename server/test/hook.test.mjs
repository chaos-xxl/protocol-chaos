// The map of open matters (overview.mjs) and `protocol-chaos hook session-start` (hook.mjs),
// which a client's lifecycle hook runs before the session's first model request.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { MIN_BUDGET } from '../hook.mjs';
import { HEADER, RECORDING_NOTE, clip, overview, overviewText, sessionContext } from '../overview.mjs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const SERVER = join(ROOT, 'server', 'index.mjs');
const HERMES = join(ROOT, 'integrations', 'hermes', 'protocol-chaos', '__init__.py');
const directories = [];
after(() => directories.forEach((directory) => rmSync(directory, { recursive: true, force: true })));
function freshDirectory() {
  const directory = mkdtempSync(join(tmpdir(), 'protocol-chaos-hook-'));
  directories.push(directory);
  return directory;
}
const length = (text) => [...text].length;

// Directory entries as context_pack lists them, fictional.
const entry = (id, title, { state = 'active', parents = [], progress, updatedAt = '2026-03-01T00:00:00.000Z' } = {}) => ({
  id, title, state, parents: parents.map((eventId) => ({ eventId, strength: 'normal' })), updatedAt,
  ...(progress ? { progress: { text: progress, timestamp: updatedAt } } : {}),
});
const ENTRIES = [
  entry('evt_trip', 'Lisbon trip, spring 2027', { progress: 'Flights booked', updatedAt: '2026-03-05T10:00:00.000Z' }),
  entry('evt_hotel', 'Hotel near the old town', { state: 'waiting', parents: ['evt_trip'], progress: 'Waiting for two quotes', updatedAt: '2026-03-07T10:00:00.000Z' }),
  entry('evt_photo', 'Learn street photography', { progress: 'First photo walk done', updatedAt: '2026-03-06T10:00:00.000Z' }),
  entry('evt_move', 'Move house, autumn 2026', { state: 'dormant', updatedAt: '2026-02-01T10:00:00.000Z' }),
  entry('evt_bike', 'Buy a road bike', { state: 'done', updatedAt: '2026-03-08T10:00:00.000Z' }),
  entry('evt_gym', '健身计划，每周三次', { state: 'emerging', updatedAt: '2026-03-04T10:00:00.000Z' }),
];

test('the map lists open matters, parts under their matter, the most recent change first', () => {
  const text = overviewText(ENTRIES, 3000, { ids: true });
  const lines = text.split('\n');
  // The hotel changed last, so the trip it belongs to comes first, with the hotel under it.
  const trip = lines.findIndex((line) => line.startsWith('- Lisbon trip, spring 2027'));
  assert.ok(trip > 0);
  assert.match(lines[trip + 1], /^ {2}- Hotel near the old town · waiting \[id:evt_hotel\]/);
  assert.ok(lines.findIndex((line) => line.startsWith('- Learn street photography')) > trip);
  assert.match(text, /- 健身计划，每周三次 · emerging \[id:evt_gym\]/);
  assert.doesNotMatch(text, /Buy a road bike/, 'done matters are left out');
  assert.doesNotMatch(text, /Move house/, 'set-aside matters are counted, not listed');
  assert.ok(lines.includes('- and 1 set aside (dormant), not listed'));
  assert.match(text, /\[id:evt_trip\] · Flights booked/, 'where the latest stand, while room allows');
  assert.doesNotMatch(lines.find((line) => line.includes('evt_trip')), / · active/, 'active is the default state');
});

test('the map keeps the most recently changed, with what they belong to, when not every line fits', () => {
  const many = Array.from({ length: 40 }, (_, index) => entry(`evt_${String(index).padStart(2, '0')}`, `Matter number ${index}`, {
    updatedAt: `2026-03-${String((index % 28) + 1).padStart(2, '0')}T${String(index % 24).padStart(2, '0')}:00:00.000Z`,
  }));
  many.push(entry('evt_part', 'A part of matter 0', { parents: ['evt_00'], updatedAt: '2026-04-01T00:00:00.000Z' }));
  const { text, listed } = overview(many, 900, { ids: true });
  assert.ok(length(text) <= 900);
  assert.match(text, /- … and \d+ more \(context_pack lists every matter\)/);
  assert.ok(listed.includes('evt_part') && listed.includes('evt_00'), 'the newest is kept with the matter it belongs to');
  assert.ok(listed.length < many.length);
  for (const id of listed) assert.ok(text.includes(`[id:${id}]`));
});

test('at the smallest budget the hook takes, the session context stays within it and lists a matter', () => {
  const many = Array.from({ length: 40 }, (_, index) => entry(`evt_${String(index).padStart(2, '0')}`, `Matter number ${index}`, {
    updatedAt: `2026-03-${String((index % 28) + 1).padStart(2, '0')}T00:00:00.000Z`,
  }));
  const { text, listed } = sessionContext(many, { budget: MIN_BUDGET });
  assert.ok(length(text) <= MIN_BUDGET, `${length(text)} code points at a budget of ${MIN_BUDGET}`);
  assert.ok(listed.length >= 1);
  assert.ok(length(sessionContext([], { budget: MIN_BUDGET }).text) <= MIN_BUDGET, 'the fixed text alone fits');
  // Long ids, long titles, and the newest matter three levels deep: nothing may fit, but the budget holds.
  const id = (n) => `evt_${String(n).padStart(8, '0')}-0c6e-4369-81b6-4da43d4275c6`;
  const deep = Array.from({ length: 30 }, (_, n) => entry(id(n), '长'.repeat(60), {
    state: 'emerging', parents: n % 3 ? [id(n - 1)] : [], updatedAt: `2026-03-01T00:${String(n).padStart(2, '0')}:00.000Z`,
  }));
  assert.ok(length(sessionContext(deep, { budget: MIN_BUDGET }).text) <= MIN_BUDGET);
});
test('the empty map, and titles cut by code points', () => {
  assert.ok(overviewText([], 3000).endsWith('\n- (none yet)'));
  assert.equal(clip('  a   b  ', 10), 'a b');
  assert.equal(clip('😀'.repeat(10), 5), `${'😀'.repeat(4)}…`);
  assert.equal(length(clip('长'.repeat(80), 60)), 60);
});

test('the session context says who added it, carries the map with ids, and says when to record', () => {
  const { text, listed } = sessionContext(ENTRIES, { budget: 3000 });
  assert.ok(text.startsWith(`${HEADER}\n\n`));
  assert.ok(text.endsWith(`\n\n${RECORDING_NOTE}`));
  assert.ok(length(text) <= 3000);
  assert.deepEqual(new Set(listed), new Set(['evt_trip', 'evt_hotel', 'evt_photo', 'evt_gym']));
});

const python = spawnSync('python3', ['--version'], { encoding: 'utf8' });
test('the map is the one the Hermes plugin shows', { skip: python.status !== 0 && 'python3 is not available' }, () => {
  const script = [
    'import importlib.util, json, sys, types',
    'agent = types.ModuleType("agent"); agent.__path__ = []',
    'scope = types.ModuleType("agent.secret_scope"); scope.get_secret = lambda name, default=None: default',
    'sys.modules["agent"] = agent; sys.modules["agent.secret_scope"] = scope',
    `spec = importlib.util.spec_from_file_location("pc_overview_parity", ${JSON.stringify(HERMES)})`,
    'module = importlib.util.module_from_spec(spec); spec.loader.exec_module(module)',
    'cases = json.load(sys.stdin)',
    'print(json.dumps([module.overview_text(c["entries"], c["budget"], ids=c["ids"]) for c in cases]))',
  ].join('\n');
  const many = Array.from({ length: 30 }, (_, index) => entry(`evt_${index}`, `事情 ${index} ${'长'.repeat(index)}`, {
    state: ['active', 'waiting', 'emerging', 'dormant'][index % 4],
    parents: index % 5 === 0 || index < 2 ? [] : [`evt_${index - (index % 5)}`],
    progress: index % 3 ? `进展 ${index}` : undefined,
    updatedAt: `2026-03-${String((index * 7) % 28 + 1).padStart(2, '0')}T00:00:00.000Z`,
  }));
  const cases = [
    { entries: ENTRIES, budget: 3000, ids: true },
    { entries: ENTRIES, budget: 3000, ids: false },
    { entries: many, budget: 3000, ids: true },
    { entries: many, budget: 700, ids: true },
    { entries: [], budget: 3000, ids: true },
  ];
  const result = spawnSync('python3', ['-c', script], { input: JSON.stringify(cases), encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  const expected = JSON.parse(result.stdout);
  cases.forEach((item, index) => assert.equal(overviewText(item.entries, item.budget, { ids: item.ids }), expected[index], `case ${index}`));
});

// ---- the command

async function seed(directory) {
  const client = new Client({ name: 'hook-test', version: '0.0.0' });
  await client.connect(new StdioClientTransport({ command: process.execPath, args: [SERVER, '--data', directory], stderr: 'ignore' }));
  const call = async (name, args) => JSON.parse((await client.callTool({ name, arguments: args })).content[0].text);
  const actor = { kind: 'agent', id: 'laptop' };
  const trip = await call('event_note', { actor, accountSource: 'user', text: 'We want to go to Lisbon next spring', title: 'Lisbon trip, spring 2027' });
  await call('event_record_expression', { eventId: trip.eventId, actor, accountSource: 'user', text: 'Flights are booked', set: { state: 'active', progress: { text: 'Flights booked' } } });
  const hotel = await call('event_note', { actor, accountSource: 'user', text: 'Something near the old town', title: 'Hotel near the old town', parentEventId: trip.eventId });
  const shelf = await call('event_note', { actor, accountSource: 'user', text: 'Maybe a new bookshelf one day', title: 'A new bookshelf' });
  await call('event_record_expression', { eventId: shelf.eventId, actor, accountSource: 'user', text: 'Not now', set: { state: 'dormant' } });
  await client.close();
  return { trip: trip.eventId, hotel: hotel.eventId, shelf: shelf.eventId };
}

const hook = (args, { input = '{"hook_event_name":"SessionStart","session_id":"s1","cwd":"/tmp","source":"startup"}', env = {} } = {}) => spawnSync(
  process.execPath, [SERVER, 'hook', ...args], { input, encoding: 'utf8', env: { PATH: process.env.PATH, HOME: process.env.HOME, ...env } },
);

test('hook session-start prints the map as SessionStart context and records what it showed', async () => {
  const directory = freshDirectory();
  const ids = await seed(directory);
  const result = hook(['session-start', '--data', directory, '--client', 'claude-code']);
  assert.equal(result.status, 0, result.stderr);
  const output = JSON.parse(result.stdout);
  assert.equal(output.hookSpecificOutput.hookEventName, 'SessionStart');
  const context = output.hookSpecificOutput.additionalContext;
  assert.ok(context.startsWith(HEADER));
  assert.match(context, new RegExp(`- Lisbon trip, spring 2027 \\[id:${ids.trip}\\] · Flights booked`));
  assert.match(context, new RegExp(` {2}- Hotel near the old town · emerging \\[id:${ids.hotel}\\]`));
  assert.match(context, /- and 1 set aside \(dormant\), not listed/);
  assert.doesNotMatch(context, /We want to go to Lisbon/, 'the user\'s words are not in the map');
  const uses = readFileSync(join(directory, 'trace.jsonl'), 'utf8').trim().split('\n').map((line) => JSON.parse(line))
    .filter((record) => record.kind === 'use' && record.operation === 'context_pack');
  assert.equal(uses.length, 1);
  assert.equal(uses[0].client, 'claude-code');
  assert.deepEqual(new Set(uses[0].eventIds), new Set([ids.trip, ids.hotel]), 'a Use names what was shown, not the dormant one');
});

test('hook session-start speaks the portable and plain formats', async () => {
  const directory = freshDirectory();
  await seed(directory);
  const portable = hook(['session-start', '--data', directory, '--format', 'agent-plugins']);
  assert.equal(portable.status, 0, portable.stderr);
  assert.deepEqual(Object.keys(JSON.parse(portable.stdout)), ['additional_context']);
  const plain = hook(['session-start', '--format', 'text'], { env: { PROTOCOL_CHAOS_DATA: directory } });
  assert.equal(plain.status, 0, plain.stderr);
  assert.ok(plain.stdout.startsWith(HEADER));
  const uses = readFileSync(join(directory, 'trace.jsonl'), 'utf8').trim().split('\n').map((line) => JSON.parse(line))
    .filter((record) => record.kind === 'use' && record.operation === 'context_pack');
  assert.deepEqual(uses.map((use) => use.client), ['local', 'local']);
});

test('hook session-start with no repository yet shows the empty map and creates nothing', () => {
  const directory = join(freshDirectory(), 'not-yet');
  const result = hook(['session-start', '--data', directory]);
  assert.equal(result.status, 0, result.stderr);
  assert.match(JSON.parse(result.stdout).hookSpecificOutput.additionalContext, /- \(none yet\)/);
  assert.equal(existsSync(directory), false);
});

test('hook session-start fails open on a damaged repository', () => {
  const directory = freshDirectory();
  writeFileSync(join(directory, 'repository.json'), '{ not json');
  const result = hook(['session-start', '--data', directory]);
  assert.equal(result.status, 0);
  assert.equal(result.stdout, '');
  assert.match(result.stderr, /the session goes on without the map/);
  assert.doesNotMatch(result.stderr, /not json/, 'the file is never quoted');
});

test('hook refuses what it does not know', () => {
  assert.equal(hook(['user-prompt-submit']).status, 2);
  assert.equal(hook(['session-start', '--format', 'xml']).status, 2);
  assert.equal(hook(['session-start', '--budget', '10']).status, 2);
  assert.equal(hook(['session-start', '--budget', '500']).status, 2, 'the fixed text alone is longer than 500');
  assert.equal(hook(['session-start', '--budget', String(MIN_BUDGET - 1)]).status, 2);
});
