// protocol-chaos hook <event>: the command a client's lifecycle hook runs, such as the Agent
// Plugin's SessionStart hook (integrations/agent-plugin).
//
// session-start prints the map of the user's open matters (overview.mjs) as context for the
// session's first model request. It reads the repository on this machine as its owner, and
// records what it showed as a Use (§8.8): which matters, never what they say. It sends nothing
// anywhere; the client decides on its side what to show (§10).
//
// It fails open. Whatever goes wrong (no repository yet, a damaged file, a slow disk), it prints
// nothing, or only the empty map, and exits 0, so the session starts as it would without it.
// What it writes to standard error names the problem and never quotes the repository.
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { sessionContext } from './overview.mjs';

const EVENTS = ['session-start'];
const FORMATS = ['claude', 'agent-plugins', 'text'];
const VALUED = ['--data', '--format', '--budget', '--client'];
const DIRECTORY_PAGE = 200;
const DIRECTORY_MAX = 2000;
const STDIN_WAIT_MS = 2000;
// The smallest budget the hook takes. Its fixed text (the marking, how to read and how to record)
// is about 900 code points; below about 1,050 no matter fits beside it, and a budget under the
// fixed text could not be kept at all.
export const MIN_BUDGET = 1200;
const USAGE = `Usage: protocol-chaos hook session-start [--format claude|agent-plugins|text] [--budget chars, at least ${MIN_BUDGET}] [--client name] [--data dir]`;

/** The hook's input is read and set aside: the map does not depend on it, and a client that writes it must not block. */
function drain(stdin) {
  if (!stdin || stdin.isTTY) return Promise.resolve();
  return new Promise((done) => {
    const finish = () => {
      clearTimeout(timer);
      stdin.removeListener('data', ignore);
      stdin.removeListener('end', finish);
      stdin.removeListener('error', finish);
      stdin.pause();
      done();
    };
    const ignore = () => {};
    const timer = setTimeout(finish, STDIN_WAIT_MS);
    stdin.on('data', ignore);
    stdin.once('end', finish);
    stdin.once('error', finish);
    stdin.resume();
  });
}

/** Every open matter in brief, as context_pack lists them, up to DIRECTORY_MAX. */
function directoryOf(repo) {
  const entries = [];
  let cursor;
  do {
    const page = repo.contextPack(cursor === undefined ? { limit: DIRECTORY_PAGE } : { limit: DIRECTORY_PAGE, cursor });
    entries.push(...(page.events ?? []));
    cursor = page.next;
  } while (cursor !== undefined && entries.length < DIRECTORY_MAX);
  return entries.slice(0, DIRECTORY_MAX);
}

function render(format, text) {
  if (format === 'text') return `${text}\n`;
  if (format === 'agent-plugins') return `${JSON.stringify({ additional_context: text })}\n`;
  return `${JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: text } })}\n`;
}

const write = (stream, text) => new Promise((done) => {
  if (!text) done();
  else stream.write(text, () => done());
});

/** Runs one hook; resolves to the exit status. */
export async function runHook(argv, { env = process.env, stdin = process.stdin, stdout = process.stdout, stderr = process.stderr } = {}) {
  const option = (name) => {
    const index = argv.indexOf(name);
    return index >= 0 ? argv[index + 1] : undefined;
  };
  const positional = argv.filter((arg, index) => !arg.startsWith('--') && !VALUED.includes(argv[index - 1]));
  const event = positional[0];
  const format = option('--format') ?? 'claude';
  const budget = option('--budget') === undefined ? 3000 : Number(option('--budget'));
  const client = option('--client') ?? 'local';
  if (!EVENTS.includes(event) || positional.length > 1 || !FORMATS.includes(format)
      || !Number.isInteger(budget) || budget < MIN_BUDGET || VALUED.some((name) => argv.includes(name) && option(name) === undefined)) {
    await write(stderr, `${USAGE}\n`);
    return 2;
  }

  await drain(stdin);
  let shown = { text: '', listed: [] };
  try {
    const directory = resolve(option('--data') ?? env.PROTOCOL_CHAOS_DATA ?? join(env.HOME || homedir(), '.protocol-chaos'));
    let entries = [];
    let store;
    // No repository yet: show the empty map, and leave the folder for the server to create.
    if (existsSync(join(directory, 'repository.json'))) {
      const { Store } = await import('./store.mjs');
      store = new Store(directory);
      entries = store.read((repo) => directoryOf(repo));
    }
    shown = sessionContext(entries, { budget });
    if (store && shown.listed.length) {
      store.read((repo) => store.trace.recordUse(repo, {
        client, operation: 'context_pack', purpose: 'read', eventIds: shown.listed, counts: { accounts: 0, statements: 0 },
      }));
    }
  } catch (error) {
    await write(stderr, `protocol-chaos hook: the repository could not be read (${error?.code ?? error?.name ?? 'error'}); the session goes on without the map.\n`);
    return 0;
  }
  await write(stdout, render(format, shown.text));
  return 0;
}
