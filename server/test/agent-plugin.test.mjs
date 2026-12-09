// The Agent Plugin (integrations/agent-plugin) and the repository's marketplace: the generated
// files are up to date, follow Agent Plugins 1.0.0 and Agent Skills where they claim to, and pin
// the package version this repository is at.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { instructions } from '../instructions.mjs';
import { PLUGIN_DIR, pluginFiles } from '../../scripts/agent-plugin.mjs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const read = (path) => readFileSync(join(ROOT, path), 'utf8');
const readJson = (path) => JSON.parse(read(path));
const { version } = readJson('package.json');
const pinned = `protocol-chaos@${version}`;
const onlyKeys = (object, allowed, what) => {
  for (const key of Object.keys(object)) assert.ok(allowed.includes(key), `${what} has no field ${key}`);
};

test('the generated files are up to date', () => {
  const result = spawnSync(process.execPath, [join(ROOT, 'scripts', 'agent-plugin.mjs'), '--check'], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  for (const [path, text] of Object.entries(pluginFiles())) assert.equal(read(path), text, path);
});

test('plugin.json and mcp.json follow Agent Plugins 1.0.0', () => {
  const manifest = readJson(`${PLUGIN_DIR}/plugin.json`);
  onlyKeys(manifest, ['$schema', 'name', 'version', 'description', 'author', 'homepage', 'repository', 'license', 'keywords', 'extensions'], 'plugin.json');
  assert.equal(manifest.$schema, 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json');
  assert.match(manifest.name, /^(?!.*(?:--|\.\.))[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/);
  onlyKeys(manifest.author, ['name', 'email', 'url'], 'author');
  for (const value of Object.values(manifest.extensions)) assert.equal(typeof value, 'object');
  const mcp = readJson(`${PLUGIN_DIR}/mcp.json`);
  onlyKeys(mcp, ['$schema', 'mcpServers'], 'mcp.json');
  assert.equal(mcp.$schema, 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json');
  const server = mcp.mcpServers.protocol_chaos;
  onlyKeys(server, ['type', 'command', 'args', 'env', 'cwd'], 'the stdio server');
  assert.equal(server.type, 'stdio');
  assert.equal(server.command, 'npx', 'a bare executable name, not a shell command');
});

test('the skill follows Agent Skills and carries the server\'s instructions', () => {
  const text = read(`${PLUGIN_DIR}/skills/protocol-chaos/SKILL.md`);
  const [, front, body] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const name = front.match(/^name: (.*)$/m)[1];
  const description = JSON.parse(front.match(/^description: (.*)$/m)[1]);
  assert.equal(name, 'protocol-chaos', 'the name is the folder\'s');
  assert.match(name, /^(?!.*--)[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/);
  assert.ok(description.length >= 1 && description.length <= 1024);
  assert.ok(body.includes(instructions()), 'the server\'s instructions, naming no client');
});

test('every copy names the same plugin and pins this package version', () => {
  const portable = readJson(`${PLUGIN_DIR}/plugin.json`);
  const claude = readJson(`${PLUGIN_DIR}/.claude-plugin/plugin.json`);
  const marketplace = readJson('.claude-plugin/marketplace.json');
  const [listed] = marketplace.plugins;
  assert.equal(portable.version, version);
  assert.equal(claude.version, version);
  assert.equal(listed.version, version);
  assert.equal(claude.name, portable.name);
  assert.equal(listed.name, portable.name);
  assert.ok(existsSync(join(ROOT, listed.source, '.claude-plugin', 'plugin.json')), 'the marketplace points at the plugin');
  assert.ok(readJson(`${PLUGIN_DIR}/mcp.json`).mcpServers.protocol_chaos.args.includes(pinned));
  assert.ok(readJson(`${PLUGIN_DIR}/.mcp.json`).mcpServers.protocol_chaos.args.includes(pinned));
  const [handler] = readJson(`${PLUGIN_DIR}/hooks/hooks.json`).hooks.SessionStart[0].hooks;
  assert.equal(handler.command, `npx -y ${pinned} hook session-start`);
});
