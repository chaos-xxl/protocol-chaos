// `protocol-chaos init | uninstall | doctor` in a throwaway home folder: what each agent's
// settings look like afterwards, that the launcher starts a server an agent can use, that a
// second run changes nothing, that entries made by someone else are left alone, and that
// uninstall puts every file back byte for byte.
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import jsonc from 'jsonc-parser';
import { IMPORT_STATIC, instructions } from '../instructions.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const SERVER = join(ROOT, 'server', 'index.mjs');
const homes = [];
after(() => homes.forEach((home) => rmSync(home, { recursive: true, force: true })));

// A stand-in for the claude command: keeps user-scope MCP servers in .claude.json as the
// real one does, and logs how it was called.
const FAKE_CLAUDE = `#!/usr/bin/env node
const { existsSync, readFileSync, writeFileSync, appendFileSync } = require('node:fs');
const { join } = require('node:path');
const args = process.argv.slice(2);
appendFileSync(join(process.env.HOME, 'claude-calls.log'), args.join(' ') + '\\n');
const file = join(process.env.CLAUDE_CONFIG_DIR || process.env.HOME, '.claude.json');
const config = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
config.mcpServers ??= {};
if (args[0] === 'mcp' && args[1] === 'add') {
  const at = args.indexOf('--');
  const scoped = args.slice(2, at);
  const server = scoped[scoped.length - 1];
  if (config.mcpServers[server]) { console.error('exists'); process.exit(1); }
  config.mcpServers[server] = { type: 'stdio', command: args[at + 1], args: args.slice(at + 2), env: {} };
} else if (args[0] === 'mcp' && args[1] === 'remove') {
  const server = args[args.length - 1];
  if (!config.mcpServers[server]) { console.error('missing'); process.exit(1); }
  delete config.mcpServers[server];
} else { process.exit(2); }
writeFileSync(file, JSON.stringify(config, null, 2));
`;

// The only commands a test home has: its own bin folder, with node in it, and the system's.
// Node's own folder is left out of PATH: it often holds the commands of agents installed on
// the machine (kiro, cursor), which a test must not find.
const pathOf = (home) => [join(home, 'bin'), '/usr/bin', '/bin'].join(':');

function freshHome() {
  const home = mkdtempSync(join(tmpdir(), 'protocol-chaos-init-'));
  homes.push(home);
  const bin = join(home, 'bin');
  mkdirSync(bin);
  symlinkSync(process.execPath, join(bin, 'node'));
  writeFileSync(join(bin, 'claude'), FAKE_CLAUDE);
  chmodSync(join(bin, 'claude'), 0o755);
  // DeepSeek Harness's command, found on PATH before any app on this machine; init never runs it.
  writeFileSync(join(bin, 'dsh'), '#!/bin/sh\nexit 0\n');
  chmodSync(join(bin, 'dsh'), 0o755);
  mkdirSync(join(home, '.codex'));
  mkdirSync(join(home, '.dsh'));
  return home;
}

// --runtime runs the server from this clone, so that most tests need not copy it.
function installer(home, ...args) {
  return installerAs(home, [...args, '--runtime', ROOT]);
}

function installerAs(home, args) {
  const env = { HOME: home, PATH: pathOf(home) };
  const result = spawnSync(process.execPath, [SERVER, ...args], { env, encoding: 'utf8', input: '' });
  return { code: result.status, out: result.stdout + result.stderr };
}

const read = (file) => readFileSync(file, 'utf8');
const CODEX_CONFIG = 'model = "gpt-5"\n\n[mcp_servers.figma]\nurl = "http://127.0.0.1:3845/mcp"\n';
const CODEX_RULES = '# My own rules\n\nBe brief.';

function tomlParses(file) {
  const result = spawnSync('python3', ['-c', 'import sys, tomllib, json; print(json.dumps(tomllib.load(open(sys.argv[1], "rb"))))', file], { encoding: 'utf8' });
  if (result.error || result.status !== 0 && /No module named/.test(result.stderr)) return undefined;
  assert.equal(result.status, 0, `${file} is valid TOML: ${result.stderr}`);
  return JSON.parse(result.stdout);
}

test('init connects Claude Code, Codex and DeepSeek Harness, and uninstall puts every file back', () => {
  const home = freshHome();
  writeFileSync(join(home, '.codex', 'config.toml'), CODEX_CONFIG);
  writeFileSync(join(home, '.codex', 'AGENTS.md'), CODEX_RULES);
  const launcher = join(home, '.protocol-chaos', 'bin', 'protocol-chaos');

  const first = installer(home, 'init', '--yes');
  assert.equal(first.code, 0, first.out);
  assert.match(first.out, /Connected: Claude Code, Codex, DeepSeek Harness/);

  const claude = JSON.parse(read(join(home, '.claude.json'))).mcpServers.protocol_chaos;
  assert.deepEqual(claude, { type: 'stdio', command: launcher, args: ['--client', 'claude-code', '--tools', 'writer'], env: {} });

  const config = read(join(home, '.codex', 'config.toml'));
  assert.ok(config.startsWith(CODEX_CONFIG), 'the user\'s settings come first, unchanged');
  const parsed = tomlParses(join(home, '.codex', 'config.toml'));
  if (parsed) {
    assert.equal(parsed.model, 'gpt-5');
    assert.deepEqual(parsed.mcp_servers.protocol_chaos, { command: launcher, args: ['--client', 'codex', '--tools', 'writer'], startup_timeout_sec: 30 });
  }
  const rules = read(join(home, '.codex', 'AGENTS.md'));
  assert.ok(rules.startsWith(`${CODEX_RULES}\n\n<!-- protocol-chaos:begin`), 'the block follows the user\'s rules after a blank line');
  assert.ok(rules.includes(`${instructions('codex')}\n\n${IMPORT_STATIC}`), 'Codex gets the server\'s own instructions, naming it, and the import line');

  const patch = read(join(home, '.dsh', 'cordis.patch.yml'));
  assert.match(patch, /serverName: protocol_chaos/);
  assert.ok(patch.includes(`command: '${launcher}'`));
  assert.ok(patch.includes("args: ['--client', 'dsh', '--tools', 'writer']"));

  const organizer = JSON.parse(read(join(home, '.protocol-chaos', 'organizer.json')));
  assert.deepEqual(organizer, { agent: 'dsh', command: join(home, 'bin', 'dsh'), actor: 'organizer', enabled: true, provider: 'deepseek-official', model: 'deepseek-flash', effort: 'off' }, 'DeepSeek Harness organizes first, with a small model and thinking off');
  assert.match(first.out, /Organizing in the background: DeepSeek Harness \(dsh --profile headless\)/);
  assert.match(first.out, /The daily sweep was not scheduled: HOME is not your home folder/, 'a test home never reaches the real scheduler');

  const doctor = installer(home, 'doctor');
  assert.equal(doctor.code, 0, doctor.out);
  assert.match(doctor.out, /the server answers through the launcher; 0 open matters/);
  assert.match(doctor.out, /ok {3}organizer: dsh/);

  const again = installer(home, 'init', '--yes');
  assert.equal(again.code, 0, again.out);
  assert.match(again.out, /Nothing to do/);
  assert.equal(read(join(home, '.codex', 'config.toml')), config, 'a second run changes nothing');

  const removed = installer(home, 'uninstall');
  assert.equal(removed.code, 0, removed.out);
  assert.equal(read(join(home, '.codex', 'config.toml')), CODEX_CONFIG);
  assert.equal(read(join(home, '.codex', 'AGENTS.md')), CODEX_RULES);
  assert.ok(!existsSync(join(home, '.dsh', 'cordis.patch.yml')), 'the patch file init created is gone');
  assert.deepEqual(JSON.parse(read(join(home, '.claude.json'))).mcpServers, {});
  assert.ok(!existsSync(launcher) && !existsSync(join(home, '.protocol-chaos', 'installed.json')));
  assert.ok(!existsSync(join(home, '.protocol-chaos', 'organizer.json')) && !existsSync(join(home, '.protocol-chaos', 'organizer')), 'organizing goes too');
  assert.match(read(join(home, 'claude-calls.log')), /^mcp add --scope user protocol_chaos -- .*\nmcp remove --scope user protocol_chaos\n$/);
});

test('the launcher starts a server that knows which agent it serves', () => {
  const home = freshHome();
  assert.equal(installer(home, 'init', '--yes', '--only', 'codex').code, 0);
  const launcher = join(home, '.protocol-chaos', 'bin', 'protocol-chaos');
  const messages = [
    { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '0' } } },
    { jsonrpc: '2.0', method: 'notifications/initialized' },
    { jsonrpc: '2.0', id: 2, method: 'tools/list' },
  ].map((message) => JSON.stringify(message)).join('\n');
  const result = spawnSync(launcher, ['--client', 'codex', '--tools', 'writer'], { input: `${messages}\n`, encoding: 'utf8', env: { PATH: '/usr/bin:/bin' }, timeout: 15_000 });
  const answers = result.stdout.trim().split('\n').map((line) => JSON.parse(line));
  assert.match(answers[0].result.instructions, /write as \{"kind": "agent", "id": "codex"\}/);
  assert.deepEqual(answers[1].result.tools.map((tool) => tool.name).sort(), ['context_pack', 'event_get_protocol', 'event_note', 'event_record_expression', 'event_search']);
});

/** One MCP session through the launcher; returns the result of each call, by its position. */
function session(launcher, args, calls) {
  const messages = [
    { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '0' } } },
    { jsonrpc: '2.0', method: 'notifications/initialized' },
    ...calls.map(([name, input], index) => ({ jsonrpc: '2.0', id: 2 + index, method: 'tools/call', params: { name, arguments: input } })),
  ].map((message) => JSON.stringify(message)).join('\n');
  const result = spawnSync(launcher, args, { input: `${messages}\n`, encoding: 'utf8', env: { PATH: '/usr/bin:/bin' }, timeout: 15_000 });
  const answers = result.stdout.trim().split('\n').map((line) => JSON.parse(line));
  return calls.map((call, index) => {
    const answer = answers.find((entry) => entry.id === 2 + index)?.result;
    const body = JSON.parse(answer.content[0].text);
    return answer.isError ? { error: body.code } : body;
  });
}

test('an agent init connected before Grants can read and write again after the update; a revoked Grant stays revoked, and a client init never connected gets nothing', () => {
  const home = freshHome();
  assert.equal(installer(home, 'init', '--yes', '--only', 'codex').code, 0);
  const data = join(home, '.protocol-chaos');
  const launcher = join(data, 'bin', 'protocol-chaos');
  const [matter] = session(launcher, [], [['event_note', { actor: { kind: 'agent', id: 'kiro' }, text: 'I want to repaint the hallway grey.', title: 'Repaint the hallway, 2026' }]]);
  assert.ok(matter.eventId, 'the owner records a matter');
  // What an upgrade to 0.3.0 left: a migrated grants file with no Grant for the agents init had connected.
  const brokenGrants = `${JSON.stringify({ version: 1, next: 1, migratedAt: '2026-12-01T11:46:00.000Z', grants: [] }, null, 2)}\n`;
  writeFileSync(join(data, 'grants.json'), brokenGrants);

  const [pack] = session(launcher, ['--client', 'codex', '--tools', 'writer'], [['context_pack', {}]]);
  assert.deepEqual(pack.events.map((entry) => entry.id), [matter.eventId], 'Codex sees the matter recorded before');
  const [note] = session(launcher, ['--client', 'codex', '--tools', 'writer'], [['event_note', { actor: { kind: 'agent', id: 'codex' }, text: 'My sister will help.', eventId: matter.eventId }]]);
  assert.ok(note.accountId, 'and records words on it');
  const given = JSON.parse(read(join(data, 'grants.json'))).grants;
  assert.deepEqual(given.map(({ client, scope, state, implicit }) => ({ client, scope, state, implicit })), [{ client: 'codex', scope: ['read', 'write'], state: 'active', implicit: true }]);

  const revoked = JSON.parse(read(join(data, 'grants.json')));
  revoked.grants[0].state = 'revoked';
  revoked.grants[0].revokedAt = '2026-12-02T00:00:00.000Z';
  writeFileSync(join(data, 'grants.json'), `${JSON.stringify(revoked, null, 2)}\n`);
  const [hidden, refused] = session(launcher, ['--client', 'codex', '--tools', 'writer'], [['context_pack', {}], ['event_note', { actor: { kind: 'agent', id: 'codex' }, text: 'Not allowed.', eventId: matter.eventId }]]);
  assert.deepEqual(hidden.events, [], 'a revoked Grant is not revived');
  assert.equal(refused.error, 'NOT_AUTHORIZED');
  assert.equal(JSON.parse(read(join(data, 'grants.json'))).grants.length, 1, 'and no new Grant is written');

  const [stranger] = session(launcher, ['--client', 'stranger', '--tools', 'writer'], [['event_note', { actor: { kind: 'agent', id: 'stranger' }, text: 'Hello.', eventId: matter.eventId }]]);
  assert.equal(stranger.error, 'NOT_AUTHORIZED', 'a client init never connected still needs a Grant from the owner');

  writeFileSync(join(data, 'grants.json'), brokenGrants);
  const again = installer(home, 'init', '--yes', '--only', 'codex');
  assert.equal(again.code, 0, again.out);
  assert.match(again.out, /Gave Codex back the permission to read and write: since draft 0\.3 every assistant needs a Grant, and it has none\./);
  const doctor = installer(home, 'doctor');
  assert.equal(doctor.code, 0, doctor.out);
  assert.match(doctor.out, /ok {3}Codex: may read and write the repository/);
});

test('without --runtime, init copies the server and its dependencies, and the copy runs on its own', () => {
  const home = freshHome();
  const result = installerAs(home, ['init', '--yes', '--only', 'codex']);
  assert.equal(result.code, 0, result.out);
  const entry = join(home, '.protocol-chaos', 'runtime', JSON.parse(read(join(ROOT, 'package.json'))).version, 'node_modules', 'protocol-chaos', 'server', 'index.mjs');
  assert.ok(existsSync(entry), 'the server is copied');
  assert.ok(existsSync(join(dirname(dirname(dirname(entry))), '@modelcontextprotocol', 'sdk')), 'with its dependencies');
  assert.ok(read(join(home, '.protocol-chaos', 'bin', 'protocol-chaos')).includes(entry), 'the launcher runs the copy');
  const doctor = spawnSync(process.execPath, [entry, 'doctor'], { env: { HOME: home, PATH: '/usr/bin:/bin' }, encoding: 'utf8' });
  assert.equal(doctor.status, 0, doctor.stdout + doctor.stderr);
  const removed = installerAs(home, ['uninstall']);
  assert.equal(removed.code, 0, removed.out);
  assert.ok(!existsSync(join(home, '.protocol-chaos', 'runtime')), 'uninstall removes the copy, and its folder');
  assert.deepEqual(readdirSync(join(home, '.protocol-chaos')), [], 'nothing of init is left; the repository was never written');
});

test('an agent already connected to a server elsewhere is left alone, and --yes will not split the repository', () => {
  const home = freshHome();
  const remote = `${CODEX_CONFIG}\n[mcp_servers.protocol_chaos]\nurl = "https://example.org/mcp"\n`;
  writeFileSync(join(home, '.codex', 'config.toml'), remote);
  const result = installer(home, 'init', '--yes');
  assert.equal(result.code, 1, result.out);
  assert.match(result.out, /Codex\s+already connected to the server at https:\/\/example\.org\/mcp; left as it is/);
  assert.match(result.out, /would not share it/);
  assert.equal(read(join(home, '.codex', 'config.toml')), remote);
  assert.ok(!existsSync(join(home, '.claude.json')) && !existsSync(join(home, '.dsh', 'cordis.patch.yml')), 'nothing else was connected');
});

test('--dry-run changes nothing, and a patch file init cannot extend is refused', () => {
  const home = freshHome();
  const dry = installer(home, 'init', '--dry-run');
  assert.equal(dry.code, 0, dry.out);
  assert.match(dry.out, /Would do/);
  assert.ok(!existsSync(join(home, '.protocol-chaos')) && !existsSync(join(home, '.claude.json')) && !existsSync(join(home, '.codex', 'config.toml')));

  writeFileSync(join(home, '.dsh', 'cordis.patch.yml'), 'insert: {}\n');
  const refused = installer(home, 'init', '--yes', '--only', 'dsh');
  assert.equal(refused.code, 1, refused.out);
  assert.match(refused.out, /not a block-style YAML list/);
  assert.equal(read(join(home, '.dsh', 'cordis.patch.yml')), 'insert: {}\n');
});

test('without a terminal and without --yes, init asks for --yes instead of guessing', () => {
  const home = freshHome();
  const result = installer(home, 'init');
  assert.equal(result.code, 1, result.out);
  assert.match(result.out, /init --yes/);
  assert.ok(!existsSync(join(home, '.claude.json')));
});

test('the agent guide\'s template is the text the server sends', () => {
  const guide = read(join(ROOT, 'docs', 'agent-guide.md'));
  const template = /## Server instructions[\s\S]*?```text\n([\s\S]*?)\n```/.exec(guide)[1];
  assert.equal(template, instructions());
});

test('--organizer picks another agent or turns organizing off, and the choice holds on the next run', () => {
  const home = freshHome();
  assert.equal(installer(home, 'init', '--yes', '--only', 'claude-code,dsh', '--organizer', 'claude-code').code, 0);
  const config = JSON.parse(read(join(home, '.protocol-chaos', 'organizer.json')));
  assert.equal(config.agent, 'claude-code');
  assert.equal(config.model, 'haiku', 'a small model, with a spending cap per call');
  assert.equal(config.budgetUsd, 0.2);
  const off = installer(home, 'init', '--yes', '--organizer', 'none');
  assert.equal(off.code, 0, off.out);
  assert.match(off.out, /Organizing in the background: off/);
  assert.ok(!existsSync(join(home, '.protocol-chaos', 'organizer.json')));
  const again = installer(home, 'init', '--yes');
  assert.match(again.out, /Nothing to do/, 'once turned off, it stays off');
  const refused = installer(home, 'init', '--yes', '--organizer', 'codex');
  assert.equal(refused.code, 1, refused.out);
  assert.match(refused.out, /--organizer codex: it is not connected here/);
  const removed = installer(home, 'uninstall', '--only', 'dsh');
  assert.equal(removed.code, 0, removed.out);
  assert.equal(installer(home, 'init', '--yes', '--organizer', 'claude-code').code, 0);
  const gone = installer(home, 'uninstall', '--only', 'claude-code');
  assert.match(gone.out, /off, since its agent was disconnected|organizing in the background: off/);
  assert.ok(!existsSync(join(home, '.protocol-chaos', 'organizer.json')));
});

// A stand-in for the hermes command: logs how it was called.
const FAKE_HERMES = `#!/usr/bin/env node
require('node:fs').appendFileSync(require('node:path').join(process.env.HOME, 'hermes-calls.log'), process.argv.slice(2).join(' ') + '\\n');
`;

test('Hermes gets a token, the server over HTTP, its .env, an MCP server and the plugin; its own words are not queued', async () => {
  const home = freshHome();
  writeFileSync(join(home, 'bin', 'hermes'), FAKE_HERMES);
  chmodSync(join(home, 'bin', 'hermes'), 0o755);
  mkdirSync(join(home, '.hermes'));
  const original = 'OPENAI_API_KEY=sk-test\n';
  writeFileSync(join(home, '.hermes', '.env'), original, { mode: 0o600 });
  const data = join(home, '.protocol-chaos');

  const result = installer(home, 'init', '--yes', '--only', 'hermes,dsh');
  assert.equal(result.code, 0, result.out);
  assert.match(result.out, /Connected: DeepSeek Harness, Hermes|Connected: Hermes, DeepSeek Harness/);
  assert.match(result.out, /not set to start at login \(HOME is not your home folder\)/);
  const env = read(join(home, '.hermes', '.env'));
  assert.ok(env.startsWith(original));
  const url = /PROTOCOL_CHAOS_URL=(http:\/\/127\.0\.0\.1:(\d+)\/mcp)/.exec(env);
  const token = /PROTOCOL_CHAOS_TOKEN=(pc_[A-Za-z0-9_-]+)/.exec(env)?.[1];
  assert.ok(url && token);
  const { Clients } = await import('../clients.mjs');
  assert.equal(new Clients(data).verify(token), 'hermes', 'the token in .env is the one issued');
  const calls = read(join(home, 'hermes-calls.log'));
  assert.ok(calls.includes('config set mcp_servers.protocol_chaos.url ${PROTOCOL_CHAOS_URL}'));
  assert.ok(calls.includes('config set mcp_servers.protocol_chaos.headers.Authorization Bearer ${PROTOCOL_CHAOS_TOKEN}'));
  assert.ok(calls.includes('plugins install chaos-xxl/protocol-chaos#integrations/hermes/protocol-chaos --enable'));
  assert.deepEqual(JSON.parse(read(join(data, 'organizer.json'))).selfOrganizing, ['hermes'], 'Hermes folds its own words');

  // The service would start the server at login; here the test starts it.
  const server = spawn(process.execPath, [SERVER, '--data', data, '--http', `127.0.0.1:${url[2]}`], { stdio: 'ignore' });
  try {
    await new Promise((done) => setTimeout(done, 800));
    const doctor = await new Promise((done) => {
      const child = spawn(process.execPath, [SERVER, 'doctor', '--runtime', ROOT], { env: { HOME: home, PATH: pathOf(home) } });
      let out = '';
      child.stdout.on('data', (chunk) => { out += chunk; });
      child.on('close', (code) => done({ code, out }));
    });
    assert.match(doctor.out, /ok {3}Hermes: the server at http:\/\/127\.0\.0\.1:\d+\/mcp answers Hermes's token/, doctor.out);
    const note = await fetch(url[1], {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'event_note', arguments: { actor: { kind: 'agent', id: 'hermes' }, text: 'Hermes records this itself', title: 'Recorded by Hermes, 2026' } } }),
    });
    assert.equal(note.status, 200);
    await new Promise((done) => setTimeout(done, 300));
    const queue = join(data, 'organizer', 'queue');
    assert.ok(!existsSync(queue) || readdirSync(queue).length === 0, 'Hermes\'s words are not queued for the organizer');
  } finally {
    server.kill();
  }

  const removed = installer(home, 'uninstall');
  assert.equal(removed.code, 0, removed.out);
  assert.equal(read(join(home, '.hermes', '.env')), original, '.env is as it was');
  assert.equal(new Clients(data).verify(token), undefined, 'the token is revoked');
  const after = read(join(home, 'hermes-calls.log'));
  assert.ok(after.includes('plugins remove protocol-chaos') && after.includes('config unset mcp_servers.protocol_chaos'));
});

test('a second run repairs a launcher whose Node.js is gone', () => {
  const home = freshHome();
  assert.equal(installer(home, 'init', '--yes', '--only', 'codex').code, 0);
  const stateFile = join(home, '.protocol-chaos', 'installed.json');
  const launcher = join(home, '.protocol-chaos', 'bin', 'protocol-chaos');
  const state = JSON.parse(read(stateFile));
  writeFileSync(stateFile, JSON.stringify({ ...state, runtime: { ...state.runtime, node: '/gone/node' } }));
  writeFileSync(launcher, read(launcher).replace(process.execPath, '/gone/node'));
  const broken = installer(home, 'doctor');
  assert.equal(broken.code, 1, broken.out);
  const repaired = installer(home, 'init', '--yes');
  assert.equal(repaired.code, 0, repaired.out);
  assert.match(repaired.out, /launcher: runs protocol-chaos [\d.]+ with /);
  assert.ok(read(launcher).includes(process.execPath) && !read(launcher).includes('/gone/node'));
  assert.equal(installer(home, 'doctor').code, 0);
  assert.match(installer(home, 'init', '--yes').out, /Nothing to do/, 'once repaired, nothing more to do');
});

const KIRO_SETTINGS = '{\n    "mcpServers": {\n        "figma": {\n            "url": "http://127.0.0.1:3845/mcp"\n        }\n    },\n    "powers": {}\n}\n';
const CURSOR_SETTINGS = '{\n  "mcpServers": {\n    "figma-mcp": {\n      "command": "npx",\n      "args": ["figma-mcp"]\n    }\n  }\n}';

test('Kiro gets an entry in its mcp.json and a steering file, Cursor an entry and a skill; uninstall puts both back byte for byte', () => {
  const home = freshHome();
  mkdirSync(join(home, '.kiro', 'settings'), { recursive: true });
  writeFileSync(join(home, '.kiro', 'settings', 'mcp.json'), KIRO_SETTINGS);
  mkdirSync(join(home, '.cursor'));
  writeFileSync(join(home, '.cursor', 'mcp.json'), CURSOR_SETTINGS, { mode: 0o600 });
  const launcher = join(home, '.protocol-chaos', 'bin', 'protocol-chaos');

  const first = installer(home, 'init', '--yes', '--only', 'kiro,cursor');
  assert.equal(first.code, 0, first.out);
  assert.match(first.out, /Connected: Kiro, Cursor/);

  const kiro = JSON.parse(read(join(home, '.kiro', 'settings', 'mcp.json')));
  assert.deepEqual(kiro.mcpServers.protocol_chaos, { command: launcher, args: ['--client', 'kiro', '--tools', 'writer'] });
  assert.deepEqual(kiro.mcpServers.figma, { url: 'http://127.0.0.1:3845/mcp' }, 'the other servers are kept');
  assert.deepEqual(kiro.powers, {}, 'and the other settings');
  assert.match(read(join(home, '.kiro', 'settings', 'mcp.json')), /^ {4}"mcpServers"/m, 'with the file\'s own indentation');
  const steering = read(join(home, '.kiro', 'steering', 'protocol-chaos.md'));
  assert.ok(!steering.startsWith('---'), 'no front matter: Kiro includes it in every conversation');
  assert.ok(steering.includes(`${instructions('kiro')}\n\n${IMPORT_STATIC}`));

  const cursor = JSON.parse(read(join(home, '.cursor', 'mcp.json')));
  assert.deepEqual(cursor.mcpServers.protocol_chaos, { command: launcher, args: ['--client', 'cursor', '--tools', 'writer'] });
  assert.equal(statSync(join(home, '.cursor', 'mcp.json')).mode & 0o777, 0o600, 'the file keeps its mode');
  const skill = read(join(home, '.cursor', 'skills', 'protocol-chaos', 'SKILL.md'));
  const front = /^---\nname: protocol-chaos\ndescription: (".*")\n---\n/.exec(skill);
  assert.ok(front, 'a skill: name and description in front matter');
  const description = JSON.parse(front[1]);
  assert.ok(description.length <= 1024 && description.includes('context_pack') && description.includes('event_note'), 'the description carries the main rule, within 1,024 characters');
  assert.ok(skill.includes(`${instructions('cursor')}\n\n${IMPORT_STATIC}`));

  const doctor = installer(home, 'doctor');
  assert.equal(doctor.code, 0, doctor.out);
  assert.match(doctor.out, /ok {3}Kiro: protocol_chaos runs the launcher/);
  assert.match(doctor.out, /ok {3}Cursor: protocol_chaos runs the launcher/);
  assert.match(first.out, /none of the connected agents can run headless here, so each assistant brings a matter's fields up to date itself/, 'neither organizes in the background');
  assert.match(installer(home, 'init', '--yes', '--only', 'kiro,cursor').out, /Nothing to do/);

  const removed = installer(home, 'uninstall');
  assert.equal(removed.code, 0, removed.out);
  assert.equal(read(join(home, '.kiro', 'settings', 'mcp.json')), KIRO_SETTINGS);
  assert.equal(read(join(home, '.cursor', 'mcp.json')), CURSOR_SETTINGS);
  assert.equal(statSync(join(home, '.cursor', 'mcp.json')).mode & 0o777, 0o600);
  assert.ok(!existsSync(join(home, '.kiro', 'steering')), 'the steering folder init made is gone');
  assert.ok(!existsSync(join(home, '.cursor', 'skills')), 'and the skills folder');
});

test('a folder that holds only skills, as `npx skills add` leaves for many agents, is not taken for an install', () => {
  const home = freshHome();
  rmSync(join(home, '.codex'), { recursive: true });
  for (const folder of ['.codex', '.kiro', '.cursor']) mkdirSync(join(home, folder, 'skills', 'some-skill'), { recursive: true });
  const result = installer(home, 'init', '--yes', '--only', 'codex,kiro,cursor');
  assert.equal(result.code, 0, result.out);
  assert.match(result.out, /Codex\s+not found: \S+\.codex holds only skills/);
  assert.match(result.out, /Kiro\s+not found: \S+\.kiro holds only skills/);
  assert.match(result.out, /Cursor\s+not found: \S+\.cursor holds only skills/);
  assert.match(result.out, /No agent to connect/);
  assert.ok(!existsSync(join(home, '.cursor', 'mcp.json')) && !existsSync(join(home, '.kiro', 'settings')));
});

test('Kiro and Cursor: settings edited since are kept, an entry elsewhere is left alone, and files init cannot read are refused', () => {
  const home = freshHome();
  mkdirSync(join(home, '.kiro', 'steering'), { recursive: true });
  writeFileSync(join(home, '.kiro', 'steering', 'my-rules.md'), 'Use the protocol_chaos server for my plans.\n');
  mkdirSync(join(home, '.cursor'));
  assert.equal(installer(home, 'init', '--yes', '--only', 'kiro,cursor').code, 0);
  assert.ok(!existsSync(join(home, '.kiro', 'steering', 'protocol-chaos.md')), 'a steering file mentions the server already: none is added');
  const settings = join(home, '.cursor', 'mcp.json');
  const edited = JSON.parse(read(settings));
  edited.mcpServers.other = { command: 'other' };
  writeFileSync(settings, JSON.stringify(edited));
  const removed = installer(home, 'uninstall');
  assert.equal(removed.code, 0, removed.out);
  assert.deepEqual(JSON.parse(read(settings)), { mcpServers: { other: { command: 'other' } } }, 'only the entry init added goes');
  assert.ok(!existsSync(join(home, '.kiro', 'settings', 'mcp.json')), 'the settings file init created, unchanged since, goes');

  const remote = '{"mcpServers": {"protocol_chaos": {"url": "https://example.org/mcp", "headers": {}}}}';
  mkdirSync(join(home, '.kiro', 'settings'));
  writeFileSync(join(home, '.kiro', 'settings', 'mcp.json'), remote);
  writeFileSync(settings, '{\n  // my servers\n  "mcpServers": {}\n}\n');
  const refused = installer(home, 'init', '--yes', '--only', 'kiro,cursor');
  assert.equal(refused.code, 1, refused.out);
  assert.match(refused.out, /Kiro\s+already connected to the server at https:\/\/example\.org\/mcp; left as it is/);
  assert.equal(read(join(home, '.kiro', 'settings', 'mcp.json')), remote);
  assert.match(refused.out, /would not share it/, 'connecting Cursor to a second repository needs a choice');

  writeFileSync(join(home, '.kiro', 'settings', 'mcp.json'), '{"mcpServers": {}}');
  const commented = installer(home, 'init', '--yes', '--only', 'cursor');
  assert.equal(commented.code, 0, commented.out);
  assert.ok(read(settings).startsWith('{\n  // my servers\n  "mcpServers": {'), 'the comment stays');
  assert.equal(jsonc.parse(read(settings)).mcpServers.protocol_chaos.args[1], 'cursor');
  assert.equal(installer(home, 'uninstall', '--only', 'cursor').code, 0);
  assert.equal(read(settings), '{\n  // my servers\n  "mcpServers": {}\n}\n', 'and the file is as it was');

  writeFileSync(settings, '{\n  "mcpServers": {\n');
  const unreadable = installer(home, 'init', '--yes', '--only', 'cursor');
  assert.equal(unreadable.code, 1, unreadable.out);
  assert.match(unreadable.out, /Cursor: not connected\. \S+mcp\.json cannot be read as JSON/);
  assert.equal(read(settings), '{\n  "mcpServers": {\n');
});

test('init shows what an import of other assistants\' memories would read and cost; with --yes it leaves the offer to the assistants', () => {
  const home = freshHome();
  mkdirSync(join(home, '.hermes', 'memories'), { recursive: true });
  writeFileSync(join(home, '.hermes', 'memories', 'MEMORY.md'), 'Planning a week in Portugal with friends next spring.\n§\nLearning to sail this summer.');
  const dry = installer(home, 'init', '--dry-run', '--only', 'codex');
  assert.match(dry.out, /offer to import the memories of other assistants found here \(1 file\)/);
  assert.ok(!existsSync(join(home, '.protocol-chaos')), 'a dry run plans without writing');

  const result = installer(home, 'init', '--yes', '--only', 'codex');
  assert.equal(result.code, 0, result.out);
  assert.match(result.out, /Memories other assistants keep on this machine:\n {2}Hermes +1 file, \d+ characters/);
  assert.match(result.out, /Importing them: 1 part, about [\d,]+ tokens/);
  assert.match(result.out, /the next assistant you talk to offers it, and asks you first/);
  const state = JSON.parse(read(join(home, '.protocol-chaos', 'import', 'state.json')));
  assert.equal(state.status, 'pending');
  assert.match(installer(home, 'init', '--yes').out, /^(?![\s\S]*Memories other assistants)/, 'offered once: a second run does not show it again');

  const declined = installer(home, 'init', '--yes', '--no-import', '--only', 'codex');
  assert.equal(declined.code, 0, declined.out);
  assert.equal(JSON.parse(read(join(home, '.protocol-chaos', 'import', 'state.json'))).status, 'declined', '--no-import takes back a pending offer');
});

// Where Claude Desktop and VS Code keep their settings, in a home folder, on this platform.
const appData = (home) => (process.platform === 'darwin' ? join(home, 'Library', 'Application Support') : join(home, '.config'));
const OPENCODE_SETTINGS = '{\n  "$schema": "https://opencode.ai/config.json",\n  // my servers\n  "mcp": {\n    "figma": { "type": "remote", "url": "http://127.0.0.1:3845/mcp" },\n  },\n}\n';
const DESKTOP_SETTINGS = '{\n  "preferences": {\n    "sidebarMode": "chat"\n  },\n  "coworkUserFilesPath": "/tmp/cowork"\n}';
const VSCODE_SETTINGS = '{\n\t"servers": {\n\t\t"other": {\n\t\t\t"type": "stdio",\n\t\t\t"command": "other"\n\t\t}\n\t},\n\t"inputs": []\n}';
const PI_NOTES = '# My Pi notes\n\nKeep answers short.\n';

test('OpenCode, Claude Desktop, GitHub Copilot and Pi get their entries, comments kept, and the instructions where each model reads them; uninstall puts every file back', () => {
  const home = freshHome();
  const launcher = join(home, '.protocol-chaos', 'bin', 'protocol-chaos');
  mkdirSync(join(home, '.local', 'share', 'opencode'), { recursive: true });
  mkdirSync(join(home, '.config', 'opencode'), { recursive: true });
  const opencodeFile = join(home, '.config', 'opencode', 'opencode.jsonc');
  writeFileSync(opencodeFile, OPENCODE_SETTINGS);
  const desktopFile = join(appData(home), 'Claude', 'claude_desktop_config.json');
  mkdirSync(dirname(desktopFile), { recursive: true });
  writeFileSync(desktopFile, DESKTOP_SETTINGS, { mode: 0o600 });
  mkdirSync(join(home, '.copilot'));
  writeFileSync(join(home, '.copilot', 'config.json'), '{}\n');
  const vscodeFile = join(appData(home), 'Code', 'User', 'mcp.json');
  mkdirSync(dirname(vscodeFile), { recursive: true });
  writeFileSync(vscodeFile, VSCODE_SETTINGS);
  mkdirSync(join(home, '.pi', 'agent'), { recursive: true });
  writeFileSync(join(home, '.pi', 'agent', 'settings.json'), '{}\n');
  writeFileSync(join(home, '.pi', 'agent', 'CLAUDE.md'), PI_NOTES);

  const first = installer(home, 'init', '--yes', '--only', 'opencode,claude-desktop,copilot,pi');
  assert.equal(first.code, 0, first.out);
  assert.match(first.out, /Connected: OpenCode, Claude Desktop, GitHub Copilot, Pi/);
  assert.match(first.out, /If they are open, start them again so they load the server\. OpenCode: .*\. Claude Desktop: quit it completely and open it again\./);

  const opencode = read(opencodeFile);
  assert.ok(opencode.includes('// my servers'), 'OpenCode: the comment stays');
  const opencodeValue = jsonc.parse(opencode);
  assert.deepEqual(opencodeValue.mcp.protocol_chaos, { type: 'local', command: [launcher, '--client', 'opencode', '--tools', 'writer'], enabled: true });
  assert.deepEqual(opencodeValue.mcp.figma, { type: 'remote', url: 'http://127.0.0.1:3845/mcp' });
  assert.ok(!existsSync(join(home, '.config', 'opencode', 'AGENTS.md')), 'OpenCode shows the server\'s instructions: no AGENTS.md');

  const desktop = JSON.parse(read(desktopFile));
  assert.deepEqual(desktop.mcpServers.protocol_chaos, { command: launcher, args: ['--client', 'claude-desktop', '--tools', 'writer', '--instructions-in-tools'] });
  assert.deepEqual(desktop.preferences, { sidebarMode: 'chat' }, 'the app\'s own keys stay');
  assert.equal(statSync(desktopFile).mode & 0o777, 0o600);

  assert.deepEqual(JSON.parse(read(join(home, '.copilot', 'mcp-config.json'))).mcpServers.protocol_chaos,
    { type: 'local', command: launcher, args: ['--client', 'copilot', '--tools', 'writer'], tools: ['*'] });
  assert.ok(read(join(home, '.copilot', 'copilot-instructions.md')).includes(`${instructions('copilot')}\n\n${IMPORT_STATIC}`));
  const vscode = read(vscodeFile);
  assert.match(vscode, /^\t\t"protocol_chaos": \{$/m, 'VS Code\'s tabs are kept');
  assert.deepEqual(jsonc.parse(vscode).servers.protocol_chaos, { type: 'stdio', command: launcher, args: ['--client', 'copilot', '--tools', 'writer'] });
  assert.ok(jsonc.parse(vscode).servers.other);

  assert.deepEqual(JSON.parse(read(join(home, '.pi', 'agent', 'mcp.json'))).mcpServers.protocol_chaos,
    { command: launcher, args: ['--client', 'pi', '--tools', 'writer'], exposure: 'direct' });
  const notes = read(join(home, '.pi', 'agent', 'CLAUDE.md'));
  assert.ok(notes.startsWith(PI_NOTES) && notes.includes(instructions('pi')), 'the block goes into the context file Pi reads, after the user\'s notes');
  assert.ok(!existsSync(join(home, '.pi', 'agent', 'AGENTS.md')), 'no AGENTS.md, which would hide CLAUDE.md from Pi');

  const doctor = installer(home, 'doctor');
  assert.equal(doctor.code, 0, doctor.out);
  for (const name of ['OpenCode', 'Claude Desktop', 'GitHub Copilot', 'Pi']) assert.match(doctor.out, new RegExp(`ok {3}${name}: protocol_chaos runs the launcher`));

  const removed = installer(home, 'uninstall');
  assert.equal(removed.code, 0, removed.out);
  assert.equal(read(opencodeFile), OPENCODE_SETTINGS);
  assert.equal(read(desktopFile), DESKTOP_SETTINGS);
  assert.equal(read(vscodeFile), VSCODE_SETTINGS);
  assert.equal(read(join(home, '.pi', 'agent', 'CLAUDE.md')), PI_NOTES);
  for (const file of [join(home, '.copilot', 'mcp-config.json'), join(home, '.copilot', 'copilot-instructions.md'), join(home, '.pi', 'agent', 'mcp.json')]) {
    assert.ok(!existsSync(file), `${file} was created by init and is gone`);
  }
  assert.deepEqual(readdirSync(join(home, '.copilot')), ['config.json']);
});

// A stand-in for the openclaw command: keeps mcp.servers in openclaw.json as the real one does, and logs how it was called.
const FAKE_OPENCLAW = `#!/usr/bin/env node
const { existsSync, readFileSync, writeFileSync, appendFileSync } = require('node:fs');
const { join } = require('node:path');
const args = process.argv.slice(2);
appendFileSync(join(process.env.HOME, 'openclaw-calls.log'), JSON.stringify(args) + '\\n');
const file = join(process.env.HOME, '.openclaw', 'openclaw.json');
const config = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
config.mcp ??= {}; config.mcp.servers ??= {};
if (args[0] === 'mcp' && args[1] === 'set') config.mcp.servers[args[2]] = JSON.parse(args[3]);
else if (args[0] === 'mcp' && args[1] === 'unset') { if (!config.mcp.servers[args[2]]) process.exit(1); delete config.mcp.servers[args[2]]; }
else process.exit(2);
writeFileSync(file, JSON.stringify(config, null, 2));
`;

test('OpenClaw: openclaw mcp set, and the instructions in the AGENTS.md of the workspace its settings name; uninstall runs openclaw mcp unset', () => {
  const home = freshHome();
  writeFileSync(join(home, 'bin', 'openclaw'), FAKE_OPENCLAW);
  chmodSync(join(home, 'bin', 'openclaw'), 0o755);
  mkdirSync(join(home, '.openclaw'));
  writeFileSync(join(home, '.openclaw', 'openclaw.json'), JSON.stringify({ meta: { lastTouchedVersion: '2026.11.4' }, agents: { defaults: { workspace: '~/claw' } } }, null, 2));
  mkdirSync(join(home, 'claw'));
  const rules = '# Agent rules\n\nBe kind.\n';
  writeFileSync(join(home, 'claw', 'AGENTS.md'), rules);
  const launcher = join(home, '.protocol-chaos', 'bin', 'protocol-chaos');

  const result = installer(home, 'init', '--yes', '--only', 'openclaw');
  assert.equal(result.code, 0, result.out);
  const calls = read(join(home, 'openclaw-calls.log')).trim().split('\n').map((line) => JSON.parse(line));
  assert.deepEqual(calls[0], ['mcp', 'set', 'protocol_chaos', JSON.stringify({ command: launcher, args: ['--client', 'openclaw', '--tools', 'writer'] })]);
  const agents = read(join(home, 'claw', 'AGENTS.md'));
  assert.ok(agents.startsWith(`${rules}\n<!-- protocol-chaos:begin`) && agents.includes(`${instructions('openclaw')}\n\n${IMPORT_STATIC}`));
  const doctor = installer(home, 'doctor');
  assert.match(doctor.out, /ok {3}OpenClaw: protocol_chaos runs the launcher/, doctor.out);

  const removed = installer(home, 'uninstall');
  assert.equal(removed.code, 0, removed.out);
  assert.deepEqual(read(join(home, 'openclaw-calls.log')).trim().split('\n').map((line) => JSON.parse(line)).at(-1), ['mcp', 'unset', 'protocol_chaos']);
  assert.equal(read(join(home, 'claw', 'AGENTS.md')), rules);
});

test('Pi older than 0.99, which has no MCP, is left out with the reason, and the other agents still connect', () => {
  const home = freshHome();
  const pkg = join(home, 'lib', 'node_modules', '@earendil-works', 'pi-coding-agent');
  mkdirSync(pkg, { recursive: true });
  writeFileSync(join(pkg, 'cli.js'), '#!/bin/sh\necho 0.73.1\n');
  chmodSync(join(pkg, 'cli.js'), 0o755);
  symlinkSync(join(pkg, 'cli.js'), join(home, 'bin', 'pi'));
  const result = installer(home, 'init', '--yes', '--only', 'pi,codex');
  assert.equal(result.code, 1, result.out);
  assert.match(result.out, /Pi: not connected\. Pi 0\.73\.1 has no MCP support; Pi 0\.99 and later have/);
  assert.match(result.out, /Connected: Codex\./);
  assert.ok(!existsSync(join(home, '.pi', 'agent', 'mcp.json')));
});

test('--instructions-in-tools opens the description of context_pack with the server\'s instructions', () => {
  const home = freshHome();
  const messages = [
    { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '0' } } },
    { jsonrpc: '2.0', method: 'notifications/initialized' },
    { jsonrpc: '2.0', id: 2, method: 'tools/list' },
  ].map((message) => JSON.stringify(message)).join('\n');
  const list = (...flags) => {
    const result = spawnSync(process.execPath, [SERVER, '--data', join(home, 'data'), '--client', 'claude-desktop', '--tools', 'writer', ...flags], { input: `${messages}\n`, encoding: 'utf8', env: { HOME: home, PATH: '/usr/bin:/bin' }, timeout: 15_000 });
    return JSON.parse(result.stdout.trim().split('\n')[1]).result.tools;
  };
  const plain = list().find((tool) => tool.name === 'context_pack').description;
  const described = list('--instructions-in-tools').find((tool) => tool.name === 'context_pack').description;
  assert.ok(described.includes(instructions('claude-desktop')) && described.endsWith(plain));
  assert.ok(!plain.includes('RECORD AFTER'));
});
