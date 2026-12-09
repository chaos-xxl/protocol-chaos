#!/usr/bin/env node
// Writes the generated files of the Agent Plugin (integrations/agent-plugin) and of the
// repository's plugin marketplace (.claude-plugin/marketplace.json): the package version they
// pin comes from package.json, and the skill is the server's instructions, so neither drifts.
//
//   node scripts/agent-plugin.mjs           write the files
//   node scripts/agent-plugin.mjs --check   exit 1 if a file differs from what would be written
//
// The plugin carries each file twice where clients disagree: plugin.json and mcp.json in the
// portable Agent Plugins 1.0.0 format (Codex, and clients that implement the standard), and
// .claude-plugin/plugin.json and .mcp.json for Claude Code and clients that read its format
// (Copilot CLI). The hooks are in the format Claude Code and Codex share, hooks/hooks.json:
// Agent Plugins 1.0.0 has no portable hooks, and its 1.1.0 hooks are still a working draft.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CURSOR_SKILL_DESCRIPTION, standingInstructions } from '../server/install.mjs';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
export const PLUGIN_DIR = 'integrations/agent-plugin';
const SERVER_NAME = 'protocol_chaos';
const NAME = 'protocol-chaos';
const AUTHOR = { name: 'Chaos Xue', url: 'https://github.com/chaos-xxl' };
const REPOSITORY = 'https://github.com/chaos-xxl/protocol-chaos';
const HOMEPAGE = `${REPOSITORY}/tree/main/${PLUGIN_DIR}`;
const DESCRIPTION = "The user's long-lived matters, kept from their own words in a repository on their machine and shared by every assistant they use: an MCP server, a skill for reading and recording, and a map of the open matters before the first answer.";
const KEYWORDS = ['memory', 'mcp', 'personal-context', 'shared-memory', 'protocol-chaos'];

const json = (value) => `${JSON.stringify(value, null, 2)}\n`;

/** Every generated file, by its path from the repository root. */
export function pluginFiles(version = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version) {
  const pinned = `${NAME}@${version}`;
  const serverArgs = ['-y', pinned, '--tools', 'writer'];
  const skill = [
    '---',
    `name: ${NAME}`,
    `description: ${JSON.stringify(CURSOR_SKILL_DESCRIPTION)}`,
    '---',
    '',
    `# Protocol Chaos (MCP server \`${SERVER_NAME}\`)`,
    '',
    standingInstructions(),
    '',
  ].join('\n');
  return {
    [`${PLUGIN_DIR}/plugin.json`]: json({
      $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
      name: NAME,
      version,
      description: DESCRIPTION,
      author: AUTHOR,
      homepage: HOMEPAGE,
      repository: REPOSITORY,
      license: 'Apache-2.0',
      keywords: KEYWORDS,
      extensions: {
        'com.openai': {
          interface: {
            displayName: 'Protocol Chaos',
            shortDescription: "The user's long-lived matters, shared by all their assistants",
            developerName: AUTHOR.name,
            category: 'Productivity',
          },
        },
      },
    }),
    [`${PLUGIN_DIR}/mcp.json`]: json({
      $schema: 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json',
      mcpServers: { [SERVER_NAME]: { type: 'stdio', command: 'npx', args: serverArgs } },
    }),
    [`${PLUGIN_DIR}/.claude-plugin/plugin.json`]: json({
      name: NAME,
      version,
      description: DESCRIPTION,
      author: AUTHOR,
      homepage: HOMEPAGE,
      repository: REPOSITORY,
      license: 'Apache-2.0',
      keywords: KEYWORDS,
    }),
    [`${PLUGIN_DIR}/.mcp.json`]: json({
      mcpServers: { [SERVER_NAME]: { command: 'npx', args: serverArgs } },
    }),
    [`${PLUGIN_DIR}/hooks/hooks.json`]: json({
      description: "Before a session's first answer, the map of the user's open matters, read from the repository on this machine.",
      hooks: {
        SessionStart: [{
          matcher: 'startup|clear|compact',
          hooks: [{ type: 'command', command: `npx -y ${pinned} hook session-start`, timeout: 30 }],
        }],
      },
    }),
    [`${PLUGIN_DIR}/skills/${NAME}/SKILL.md`]: skill,
    '.claude-plugin/marketplace.json': json({
      name: NAME,
      owner: AUTHOR,
      metadata: { description: 'The Protocol Chaos plugin: one repository of the user\'s matters, shared by Claude Code, Codex, Copilot CLI and their other assistants.' },
      plugins: [{
        name: NAME,
        source: `./${PLUGIN_DIR}`,
        description: DESCRIPTION,
        version,
        homepage: HOMEPAGE,
        license: 'Apache-2.0',
      }],
    }),
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const check = process.argv.includes('--check');
  const differing = [];
  for (const [path, text] of Object.entries(pluginFiles())) {
    const file = join(ROOT, path);
    let current;
    try {
      current = readFileSync(file, 'utf8');
    } catch {
      current = undefined;
    }
    if (current === text) continue;
    differing.push(path);
    if (!check) {
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, text);
    }
  }
  if (check && differing.length) {
    process.stderr.write(`Out of date: ${differing.join(', ')}. Run node scripts/agent-plugin.mjs.\n`);
    process.exit(1);
  }
  process.stdout.write(differing.length ? `${check ? 'differ' : 'wrote'}: ${differing.join(', ')}\n` : 'up to date\n');
}
