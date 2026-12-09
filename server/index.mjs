#!/usr/bin/env node
// The Protocol Chaos reference server: draft 0.3, levels Core, Entities, Authorization,
// Trace, Tasks, Search, Sync, Undo and Remote, keeping the repository in one JSON file
// (store.mjs).
//
//   protocol-chaos [--data <directory>] [--client <name>] [--tools <groups>] [--owner-tools]
//                  [--instructions-in-tools]                                     MCP over stdio (§9.1)
//   protocol-chaos --http [<host>:]<port> [--tls-cert <file> --tls-key <file>]
//                  [--data <directory>] [--tools <groups>] [--owner-tools]        MCP over HTTP (§9.2)
//   protocol-chaos clients add <name> [--tools <groups>] | tools <name> <groups>|default
//                  | list | remove <name> [--data <directory>]
//   protocol-chaos init | uninstall | doctor   connect the agents on this machine (install.mjs)
//   protocol-chaos organize --pending | --sweep | --status   organizing in the background (organize.mjs)
//   protocol-chaos import [--yes] | --status | --undo   import other assistants' memories (memories.mjs)
//   protocol-chaos hook session-start [--format claude|agent-plugins|text]   the map of open matters
//                  for a client's lifecycle hook, such as the Agent Plugin's (hook.mjs)
//
// --data         where the repository lives; default $PROTOCOL_CHAOS_DATA, then ~/.protocol-chaos
// --client       over stdio, the name of the assistant on the other end, such as codex: the
//                instructions tell it to write as {"kind": "agent", "id": <name>}, and writes
//                as anyone else are refused, as over HTTP. Without it, any actor is accepted.
// --tools        which tool groups a connection is offered, so that an assistant's model is
//                not handed definitions it never uses: a comma-separated list of groups
//                (read, record, fields, links, history, sync, entities, owner) and profiles
//                (assistant, writer, all). Default: all. Over HTTP a client can have its own
//                list (clients add --tools, clients tools); the server's levels are those of
//                everything it can offer.
// --instructions-in-tools  also put the server's instructions at the start of the description
//                of context_pack, for clients that show their model the tools but not the
//                instructions and have no file of standing instructions (Claude Desktop).
// --owner-tools  also offer repository_export and repository_import. An export holds
//                everything, so they are off unless the owner asks (§8.6, §10); the
//                conformance tests use them. Without them, the file itself is the export.
// --http         serve MCP streamable HTTP at /mcp instead of stdio. Each client needs a
//                token from `clients add`, and writes only as {"kind": "agent", "id": <its name>}.
//                Plain HTTP only on a loopback address; otherwise give --tls-cert and --tls-key.
//
// Over stdio nothing but MCP messages is written to stdout. Nothing that is said is logged.
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ErrorCode, ListToolsRequestSchema, McpError } from '@modelcontextprotocol/sdk/types.js';
import { CLIENT_NAME, Clients } from './clients.mjs';
import { canonicalEntity } from './entities.mjs';
import { Grants } from './grants.mjs';
import { isLoopback, parseListen, PATH, serveHttp } from './http.mjs';
import { instructions } from './instructions.mjs';
import { importOffer, memoriesTool } from './memories.mjs';
import { ORGANIZER_ACTOR, queueFold, readOrganizer } from './organize.mjs';
import { Store } from './store.mjs';
import { Trace } from './trace.mjs';
import { ACCOUNT_SOURCES, ACTOR_KINDS, ProtocolError, STATES, has, isPlainObject } from './validate.mjs';

const args = process.argv.slice(2);
const VALUED = ['--data', '--http', '--tls-cert', '--tls-key', '--tools', '--client', '--scopes', '--format', '--budget'];
// The installer and the organizer have flags of their own and parse their arguments themselves.
// The command is the first word that is not a flag's value: the launcher puts --data first.
const commandAt = args.findIndex((arg, index) => !arg.startsWith('-') && !VALUED.includes(args[index - 1]));
const rest = commandAt < 0 ? [] : [...args.slice(0, commandAt), ...args.slice(commandAt + 1)];
if (['init', 'uninstall', 'doctor'].includes(args[commandAt])) {
  const { runInstaller } = await import('./install.mjs');
  process.exit(await runInstaller(args[commandAt], rest));
}
if (args[commandAt] === 'organize') {
  const { runOrganize } = await import('./organize.mjs');
  process.exit(await runOrganize(rest));
}
if (args[commandAt] === 'import') {
  const { runImportCommand } = await import('./memories.mjs');
  process.exit(await runImportCommand(rest));
}
if (args[commandAt] === 'hook') {
  const { runHook } = await import('./hook.mjs');
  process.exit(await runHook(rest));
}
const option = (name) => {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
};
const usage = (message) => {
  process.stderr.write(`${message}\n`);
  process.exit(2);
};
for (const name of VALUED) {
  if (args.includes(name) && (!option(name) || option(name).startsWith('--'))) usage(`${name} needs a value`);
}
const positional = [];
for (let index = 0; index < args.length; index += 1) {
  if (VALUED.includes(args[index])) index += 1;
  else if (!args[index].startsWith('--')) positional.push(args[index]);
}
const directory = resolve(option('--data') ?? process.env.PROTOCOL_CHAOS_DATA ?? join(homedir(), '.protocol-chaos'));
const ownerTools = args.includes('--owner-tools');
const instructionsInTools = args.includes('--instructions-in-tools');

// Tool groups (§9.1 lets a server offer a connection only some of its operations). Profiles
// name the usual choices: an assistant whose words an organizer folds into fields later, an
// assistant that brings the fields up to date itself, and everything. People and places are
// an add-on to either, such as "writer,entities": their four tools are as long as all the rest.
const GROUPS = ['read', 'record', 'fields', 'links', 'history', 'sync', 'entities', 'tasks', 'trace', 'grants', 'owner'];
const PROFILES = {
  assistant: ['read', 'record'],
  writer: ['read', 'record', 'fields'],
  all: GROUPS,
};
/** A comma-separated list of groups and profiles, as groups in a fixed order; throws on an unknown name. */
function parseTools(list) {
  const chosen = new Set();
  for (const name of String(list).split(',').map((part) => part.trim()).filter(Boolean)) {
    if (Object.hasOwn(PROFILES, name)) PROFILES[name].forEach((group) => chosen.add(group));
    else if (GROUPS.includes(name)) chosen.add(name);
    else throw new Error(`Unknown tool group "${name}". Groups: ${GROUPS.join(', ')}. Profiles: ${Object.keys(PROFILES).join(', ')}.`);
  }
  if (chosen.size === 0) throw new Error('A tool list needs at least one group or profile.');
  return GROUPS.filter((group) => chosen.has(group));
}

/** The scopes a client with these tool groups had before Grants existed (§8.7). */
/** The names of the agents `init` connected with this repository (its installed.json), or none. */
function installedAgents(dir) {
  try {
    const state = JSON.parse(readFileSync(join(dir, 'installed.json'), 'utf8'));
    return isPlainObject(state?.agents) ? Object.keys(state.agents).filter((id) => CLIENT_NAME.test(id)) : [];
  } catch {
    return [];
  }
}

function scopesForTools(groups, { owner = false } = {}) {
  const scopes = new Set();
  if (groups.some((group) => ['read', 'trace'].includes(group))) scopes.add('read');
  if (groups.some((group) => ['record', 'fields', 'links', 'history', 'sync', 'entities', 'tasks'].includes(group))) scopes.add('write');
  if (owner && groups.includes('owner')) { scopes.add('export'); scopes.add('admin'); }
  if (scopes.size === 0) scopes.add('read');
  return [...scopes];
}
let toolsOption;
try {
  toolsOption = option('--tools') === undefined ? undefined : parseTools(option('--tools'));
} catch (error) {
  usage(error.message);
}

if (positional[0] === 'clients') clientsCommand(positional.slice(1));
if (positional.length) usage(`Unknown command: ${positional.join(' ')}. Commands: init | uninstall | doctor | organize | import | hook session-start | clients add <name> | tools <name> <groups> | list | remove <name>.`);
const stdioClient = option('--client');
if (stdioClient !== undefined && option('--http')) usage('--client is for stdio. Over HTTP every token names its client (clients add <name>).');
if (stdioClient !== undefined && !CLIENT_NAME.test(stdioClient)) usage(`--client takes a name of lowercase letters, digits, ".", "_" and "-", such as codex; got "${stdioClient}"`);

/** `protocol-chaos clients …`: manages the tokens of the Remote level, then exits. */
function clientsCommand([action, name, ...rest]) {
  const clients = new Clients(directory);
  const say = (text) => process.stdout.write(`${text}\n`);
  try {
    if (action === 'add' && name && !rest.length) {
      const token = clients.add(name, toolsOption);
      // A new client starts with the permission its tools imply, visible and revocable
      // like any other Grant (§8.7); the owner can narrow it at once. --scopes gives
      // the scopes explicitly, for example read,write,export,admin for the owner's own
      // remote connection.
      const explicit = option('--scopes');
      const scopes = explicit === undefined
        ? scopesForTools(toolsOption ?? GROUPS, { owner: ownerTools })
        : explicit.split(',').map((value) => value.trim()).filter(Boolean);
      new Grants(directory).addImplicit(name, scopes);
      say(`Created the client "${name}". Its token, shown only this once:\n\n  ${token}\n`);
      say(`Its Grant: ${scopes.join(', ')}. Change or revoke it with grant_list and grant_revoke.`);
      say(`Give it to that assistant as a bearer token (Authorization: Bearer <token>). It writes as {"kind": "agent", "id": "${name}"}.`);
      if (toolsOption) say(`It is offered the tool groups ${toolsOption.join(', ')}.`);
      say(`To revoke it: protocol-chaos clients remove ${name}`);
    } else if (action === 'tools' && name && rest.length === 1) {
      const tools = rest[0] === 'default' ? undefined : parseTools(rest[0]);
      if (!clients.setTools(name, tools)) {
        process.stderr.write(`There is no client named "${name}".\n`);
        process.exit(1);
      }
      say(tools ? `The client "${name}" is offered the tool groups ${tools.join(', ')}.` : `The client "${name}" is offered the server's tools.`);
    } else if (action === 'list' && !name) {
      const list = clients.list();
      say(list.length ? list.map((client) => `${client.name}  (created ${client.createdAt}${client.tools ? `; tools ${client.tools.join(', ')}` : ''})`).join('\n') : 'No clients.');
    } else if (action === 'remove' && name && !rest.length) {
      if (!clients.remove(name)) {
        process.stderr.write(`There is no client named "${name}".\n`);
        process.exit(1);
      }
      say(`Removed the client "${name}". Its token no longer works.`);
    } else {
      usage('Usage: protocol-chaos clients add <name> [--tools <groups>] | tools <name> <groups>|default | list | remove <name> [--data <directory>]');
    }
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exit(1);
  }
  process.exit(0);
}

const store = new Store(directory);
const grantsStore = new Grants(directory);
const traceStore = new Trace(directory);

// On upgrade, every identity this installation already knew keeps what it could do
// before Grants existed, visibly and revocably (§8.7). A fresh installation marks
// itself migrated with no Grants; clients added later get theirs when they are added.
const knownClients = new Clients(directory);
const migrationActors = knownClients.list().map((entry) => ({
  client: entry.name,
  scopes: scopesForTools(entry.tools ?? GROUPS, { owner: ownerTools }),
}));
if (migrationActors.length > 0 || existsSync(join(directory, 'repository.json'))) {
  grantsStore.ensureImplicit(migrationActors);
}
// The assistants `init` connected (installed.json) reach this server over stdio under their
// own names. One connected before Grants existed, or by an init older than the Grant it now
// writes, has none: it gets the one init gives, read and write, implicit and revocable (§8.7).
// A client with a Grant, active or revoked, keeps it as it is, and a client init did not
// connect gets nothing here, so absence still permits nothing.
const initConnected = installedAgents(directory);
if (initConnected.length) grantsStore.ensureClients(initConnected, ['read', 'write']);

const VERBATIM = "text is the user's own words, unchanged (the part about this Event), never a summary or a paraphrase such as \"The user confirmed…\". Interpretation goes in the fields.";

const VERBATIM_ENTITY = "text and accountText are the user's own words, unchanged (the part about this Entity); Statements are your one-fact reading of them, and an inference carries its basis.";

// The MCP instructions (instructions.mjs) name the client when its name is known.

// ---- input schemas (documentation; the server validates every input itself) ----
// Kept short: every connection sends these definitions to its model with every request.

const nullable = (schema) => ({ anyOf: [schema, { type: 'null' }] });
const actor = {
  type: 'object',
  description: 'You: {"kind": "agent", "id": <your name>}. Never the owner or another writer.',
  properties: { kind: { type: 'string', enum: ACTOR_KINDS }, id: { type: 'string', minLength: 1 }, label: { type: 'string' } },
  required: ['kind', 'id'],
  additionalProperties: false,
};
const text = { type: 'string', minLength: 1, description: "The user's words, verbatim." };
const accountSource = {
  type: 'string', enum: ACCOUNT_SOURCES,
  description: 'user (default); agent_response for your own sentence, such as an inference; authorized_external for words relayed from an app the user authorized.',
};
const via = { type: 'string', description: 'Where the words came from, when not from this conversation.' };
const eventId = { type: 'string', description: 'An Event id.' };
const expectedVersion = { type: 'integer', description: 'The version from your last read or receipt.' };
const factValue = nullable({ type: 'string', minLength: 1 });
const set = {
  type: 'object',
  description: 'The fields to replace. Each replaces the stored one whole: give its complete current content, carrying over what still holds; null removes it.',
  properties: {
    title: nullable({ type: 'string', minLength: 1, maxLength: 80 }),
    state: { type: 'string', enum: STATES },
    progress: nullable({
      type: 'object', description: 'Where it stands now.',
      properties: {
        text: { type: 'string', minLength: 1 },
        timestamp: { type: 'string', description: 'When it was said, in UTC ending in Z, such as 2026-03-14T09:30:00.000Z. Default: now.' },
      },
      required: ['text'], additionalProperties: false,
    }),
    facts: nullable({
      type: 'object', description: 'goal, constraint and plan go here, never directly in set. Each key given replaces that fact; null removes it.',
      properties: {
        goal: { ...factValue, description: 'What it is for, and what would count as done.' },
        constraint: { ...factValue, description: 'Limits, budgets, deadlines, wishes.' },
        plan: { ...factValue, description: 'What is decided: when, where, how, which option.' },
      },
      additionalProperties: false,
    }),
    refs: nullable({
      type: 'array', description: "Who and what it involves, the complete list: {criteria} in the user's words, or {ref}, an Entity id (never the owner).",
      items: {
        anyOf: [
          { type: 'object', properties: { criteria: { type: 'string', minLength: 1 } }, required: ['criteria'], additionalProperties: false },
          { type: 'object', properties: { ref: { type: 'string', minLength: 1 } }, required: ['ref'], additionalProperties: false },
        ],
      },
    }),
    metadata: nullable({ type: 'object', description: 'Extension data, replaced as a whole.', additionalProperties: true }),
  },
  additionalProperties: false,
};
const linkSchema = {
  type: 'object',
  properties: {
    childEventId: eventId,
    parentEventId: eventId,
    actor,
    sourceAccountIds: { type: 'array', minItems: 1, items: { type: 'string' }, description: 'Accounts of the child or the parent that the link rests on.' },
    expectedVersion: { ...expectedVersion, description: "The child's version." },
    strength: { type: 'string', enum: ['strong', 'normal', 'weak'], description: 'How strongly the child belongs: strong when the parent would not be what it is without it or it is a major step toward it, weak when related but not part, normal (default) when in doubt.' },
    note: { type: 'string', minLength: 1, description: 'Why the link is there, in one sentence.' },
  },
  required: ['childEventId', 'parentEventId', 'actor', 'sourceAccountIds'],
  additionalProperties: false,
};
const partialTime = { type: 'string', description: 'YYYY, YYYY-MM, YYYY-MM-DD or an RFC 3339 date-time.' };
const newStatement = {
  type: 'object',
  description: 'One fact about the Entity.',
  properties: {
    text: { type: 'string', minLength: 1, maxLength: 200, description: 'One fact, with absolute dates.' },
    topic: { type: 'string', minLength: 1, description: 'identity, home, family, work, skills, education, personality, beliefs, preferences, interests, taste, food, habits, health, finance, accounts, relationship or details.' },
    basis: { type: 'string', minLength: 1, description: 'For an inference: what it rests on.' },
    saidAt: partialTime,
    validFrom: partialTime,
    validTo: { ...partialTime, description: 'When it stops holding.' },
    sensitivity: { type: 'string', enum: ['normal', 'private', 'sensitive'], description: 'sensitive ones never appear in summaries.' },
    inSummary: { type: 'boolean', description: 'Whether it belongs in the short summary.' },
  },
  required: ['text', 'topic'],
  additionalProperties: false,
};
const statementIds = { type: 'array', items: { type: 'string' } };
const write = { readOnlyHint: false, destructiveHint: false };
const read = { readOnlyHint: true };

// Each tool runs against the repository the store hands it: the store reloads the file
// when another process changed it, so the repository object is not fixed. `group` is the
// tool group (--tools) it belongs to.
const TOOLS = [
  {
    name: 'event_note',
    group: 'record',
    description: `Record the user's words on an Event, or start an Event with them; changes nothing else. With eventId the words are added (and the title, if it has none); without it a new emerging Event starts, with a title that names it on its own and, for a part of a larger Event, parentEventId. Check the directory or search first, so that one matter does not become two. ${VERBATIM} Returns a receipt.`,
    inputSchema: {
      type: 'object',
      properties: {
        actor, text, accountSource, via, eventId,
        title: { type: 'string', minLength: 1, maxLength: 80, description: 'A name that identifies it on its own, with when or which.' },
        parentEventId: { ...eventId, description: 'For a new Event: the larger Event it is part of.' },
        requestId: { type: 'string', minLength: 1, description: 'An idempotency key: repeating the call with it returns the first result and changes nothing.' },
      },
      required: ['actor', 'text'],
      additionalProperties: false,
    },
    annotations: write,
    run: (repo, args) => repo.eventNote(args),
  },
  {
    name: 'event_record_expression',
    group: 'fields',
    description: `Record words together with the changes they support, in one atomic write: title, state, progress, facts (goal, constraint, plan), refs, metadata. To ground the changes on words already recorded, pass that Account's accountId and its exact text. Needs expectedVersion. Mark your own inferences in the text of a fact, with their basis. ${VERBATIM} Returns a receipt.`,
    inputSchema: {
      type: 'object',
      properties: { eventId, actor, text, accountSource, via, expectedVersion, accountId: { type: 'string', description: 'An Account of this Event that the changes rest on.' }, confirmationAccountId: { type: 'string', description: 'A user-sourced Account of this Event confirming a change the Grant requires confirmation for.' }, set },
      required: ['eventId', 'actor', 'text'],
      additionalProperties: false,
    },
    annotations: write,
    run: (repo, args) => repo.recordExpression(args),
  },
  {
    name: 'event_add_parent',
    group: 'links',
    description: 'Link an Event as part of a larger one, only when it plainly is, or is a step toward it (two separate trips are siblings). Say how strongly it belongs (strong, normal, weak) and why. Ground the link on Accounts of either. Returns the child\'s {eventId, version, parents}.',
    inputSchema: linkSchema,
    annotations: write,
    run: (repo, args) => repo.addParent(args),
  },
  {
    name: 'event_remove_parent',
    group: 'links',
    description: 'Remove the link that makes an Event part of another, grounded on Accounts of either. Returns the child\'s {eventId, version, parents}.',
    inputSchema: linkSchema,
    annotations: { readOnlyHint: false, destructiveHint: true },
    run: (repo, args) => repo.removeParent(args),
  },
  {
    name: 'event_get_protocol',
    group: 'read',
    description: 'Read one Event: {event, accounts, entities?}, its document, its most recent Accounts (default 20, or "all"), oldest first, and the Entities its refs name.',
    inputSchema: {
      type: 'object',
      properties: { eventId, accounts: { anyOf: [{ type: 'integer', minimum: 0 }, { type: 'string', enum: ['all'] }] } },
      required: ['eventId'],
      additionalProperties: false,
    },
    annotations: read,
    run: (repo, args) => repo.getProtocol(args),
  },
  {
    name: 'context_pack',
    group: 'read',
    description: 'The directory: every Event in brief (id, title, state, parents, progress, updatedAt, lastQuoteAt), most recently updated first; decide from it what to read. sinceVersion tells whether anything changed; filter by state (also "open" or "closed"); page with limit and cursor.',
    inputSchema: {
      type: 'object',
      properties: {
        sinceVersion: { type: 'string' },
        state: { type: 'string', enum: [...STATES, 'open', 'closed'] },
        limit: { type: 'integer', minimum: 1 },
        cursor: { type: 'string' },
      },
      additionalProperties: false,
    },
    annotations: read,
    run: (repo, args) => repo.contextPack(args),
  },
  {
    name: 'event_get_revisions',
    group: 'history',
    description: 'The history of an Event: its Revisions in commit order. Page with limit and after.',
    inputSchema: {
      type: 'object',
      properties: { eventId, after: { type: 'string' }, limit: { type: 'integer', minimum: 1 } },
      required: ['eventId'],
      additionalProperties: false,
    },
    annotations: read,
    run: (repo, args) => repo.getRevisions(args),
  },
  {
    name: 'event_search',
    group: 'read',
    description: 'Find Events by words, not meaning: titles containing the query first, then facts, progress, refs and recorded words. Search before starting an Event. Filter by state; limit caps the results. Returns {events}, as in the directory.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', minLength: 1 },
        state: { type: 'string', enum: [...STATES, 'open', 'closed'] },
        limit: { type: 'integer', minimum: 1 },
      },
      required: ['query'],
      additionalProperties: false,
    },
    annotations: read,
    run: (repo, args) => repo.search(args),
  },
  {
    name: 'event_words_since',
    group: 'sync',
    description: 'The words recorded since a timestamp, by Event, with each Event\'s current fields, to fold them in later. Returns {version, checkpoint, remaining, events}; pass checkpoint as the next since. limit is the number of Events per batch.',
    inputSchema: {
      type: 'object',
      properties: {
        since: { type: 'string', description: 'A timestamp, such as the previous checkpoint.' },
        limit: { type: 'integer', minimum: 1 },
      },
      required: ['since'],
      additionalProperties: false,
    },
    annotations: read,
    run: (repo, args) => repo.wordsSince(args),
  },
  {
    name: 'event_undo_revision',
    group: 'history',
    description: 'Undo the latest change (fields or a link) of an Event that is not undone yet; Events and words are never removed. After another writer\'s change it fails with REVISION_NOT_REVERSIBLE: read again. Returns the new Revision.',
    inputSchema: {
      type: 'object',
      properties: { revisionId: { type: 'string', description: 'From event_get_revisions.' }, actor },
      required: ['revisionId', 'actor'],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, destructiveHint: true },
    run: (repo, args) => repo.undoRevision(args),
  },
  {
    name: 'entity_search',
    group: 'entities',
    description: 'Find people, animals, things and places (Entities) by name, alias or Statement; search before creating one. Omit query to list all; filter by kind. Returns {entities}: {id, kind, name, aliases?, owner?, version, statements}.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', minLength: 1 },
        kind: { type: 'string', minLength: 1, description: 'person, animal, thing or place.' },
        limit: { type: 'integer', minimum: 1 },
      },
      additionalProperties: false,
    },
    annotations: read,
    run: (repo, args, ctx) => (ctx.canReadAny ? repo.entitySearch(args) : { entities: [] }),
  },
  {
    name: 'entity_get',
    group: 'entities',
    description: 'Read an Entity: an id, or "current_user" for the user. view "summary": the short list for every conversation; "full" (default): every current Statement, with includeHistory the outdated ones, with includeEvents the Events naming it; topics narrows it.',
    inputSchema: {
      type: 'object',
      properties: {
        entityId: { type: 'string' },
        view: { type: 'string', enum: ['summary', 'full'] },
        topics: { type: 'array', minItems: 1, items: { type: 'string', minLength: 1 } },
        includeHistory: { type: 'boolean' },
        includeEvents: { type: 'boolean' },
      },
      required: ['entityId'],
      additionalProperties: false,
    },
    annotations: read,
    run: (repo, args) => repo.entityGet(args),
  },
  {
    name: 'entity_create',
    group: 'entities',
    description: `Create an Entity only for one specific person, animal, thing or place that recurs and has facts to keep; otherwise use a {criteria} ref. Search first. accountText: the words it rests on; statements: its first facts. owner: true only for the user's own Entity. ${VERBATIM_ENTITY} Returns {entityId, version, accountId, added}.`,
    inputSchema: {
      type: 'object',
      properties: {
        actor, kind: { type: 'string', minLength: 1, description: 'person, animal, thing or place.' },
        name: { type: 'string', minLength: 1, description: 'What the user calls it.' },
        accountText: text,
        accountSource, via,
        aliases: { type: 'array', items: { type: 'string', minLength: 1 }, description: 'Other names, each once.' },
        owner: { type: 'boolean' },
        statements: { type: 'array', items: newStatement },
      },
      required: ['actor', 'kind', 'name', 'accountText'],
      additionalProperties: false,
    },
    annotations: write,
    run: (repo, args) => repo.entityCreate(args),
  },
  {
    name: 'entity_record',
    group: 'entities',
    description: `Record words about an Entity with what they change: name, aliases (the complete list), add (new Statements, which may supersede or conflictsWith others), update (status, reason, sensitivity, inSummary) and support. Saying the same thing again adds evidence. Only the user's own words may supersede, or change the status of, a Statement resting on the user's words (USER_WORDS_PROTECTED): add yours with conflictsWith. Needs expectedVersion, the Entity's. ${VERBATIM_ENTITY} Returns {entityId, version, accountId, added?, merged?, changed?, supported?}.`,
    inputSchema: {
      type: 'object',
      properties: {
        entityId: { type: 'string' },
        actor, text, accountSource, via,
        expectedVersion: { type: 'integer', description: "The Entity's version from your last read or write." },
        name: { type: 'string', minLength: 1 },
        aliases: { type: 'array', items: { type: 'string', minLength: 1 } },
        add: { type: 'array', items: { ...newStatement, properties: { ...newStatement.properties, supersedes: statementIds, conflictsWith: statementIds } } },
        update: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              statementId: { type: 'string' },
              status: { type: 'string', enum: ['current', 'outdated', 'disputed'] },
              reason: { type: 'string', minLength: 1 },
              sensitivity: { type: 'string', enum: ['normal', 'private', 'sensitive'] },
              inSummary: { type: 'boolean' },
            },
            required: ['statementId'],
            additionalProperties: false,
          },
        },
        support: statementIds,
      },
      required: ['entityId', 'actor', 'text'],
      additionalProperties: false,
    },
    annotations: write,
    run: (repo, args) => repo.entityRecord(args),
  },
  {
    name: 'entity_link_create',
    group: 'entities',
    description: 'Assert that two Entities are the same one, for example the same person seen by two applications; record why in basis. You may only assert: the user\'s own words decide it with entity_link_decide. Returns {link}.',
    inputSchema: {
      type: 'object',
      properties: {
        actor,
        from: { type: 'string', description: 'The Entity that would be merged into the other.' },
        to: { type: 'string', description: 'The Entity it would become.' },
        basis: { type: 'string', minLength: 1, description: 'Why they are the same, in one sentence.' },
      },
      required: ['actor', 'from', 'to', 'basis'],
      additionalProperties: false,
    },
    annotations: write,
    run: (repo, args) => repo.entityLinkCreate(args),
  },
  {
    name: 'entity_link_list',
    group: 'entities',
    description: 'The Links between Entities: asserted, merged or withdrawn. Filter by Entity or state. A merged Entity is read through its canonical one.',
    inputSchema: {
      type: 'object',
      properties: {
        entityId: { type: 'string' },
        state: { type: 'string', enum: ['asserted', 'merged', 'withdrawn'] },
      },
      additionalProperties: false,
    },
    annotations: read,
    run: (repo, args, ctx) => (ctx.canReadAny ? repo.entityLinkList(args) : { links: [] }),
  },
  {
    name: 'entity_link_decide',
    group: 'entities',
    description: 'Decide an asserted Link with the user\'s own words: merged (from now on they are one Entity, reversibly) or withdrawn. accountText is the user\'s sentence; accountSource must be user. Returns {link, entity}.',
    inputSchema: {
      type: 'object',
      properties: {
        linkId: { type: 'string' },
        actor,
        decision: { type: 'string', enum: ['merged', 'withdrawn'] },
        accountText: text,
        accountSource,
        via,
      },
      required: ['linkId', 'actor', 'decision', 'accountText'],
      additionalProperties: false,
    },
    annotations: write,
    run: (repo, args) => repo.entityLinkDecide(args),
  },
  {
    name: 'grant_list',
    group: 'grants',
    description: 'The Grants that say what each client may read, write, deliver, export or administer. The owner sees every Grant; a client without admin sees only its own. An implicit Grant is one the server carried over at upgrade and the owner can revoke.',
    inputSchema: {
      type: 'object',
      properties: {
        client: { type: 'string' },
        state: { type: 'string', enum: ['active', 'revoked'] },
      },
      additionalProperties: false,
    },
    annotations: read,
    run: (repo, args, ctx) => ({
      grants: ctx.grants.list({
        ...args,
        ...(ctx.owner || ctx.grants.allows(ctx.client, 'admin', {}) ? {} : { client: ctx.client }),
      }),
    }),
  },
  {
    name: 'grant_create',
    group: 'grants',
    description: 'For the owner, or a client with the admin scope: allow one client a set of scopes on every Event or on listed Events, for a time or until an Event closes, and say which actions need the user\'s own words. Absence permits nothing. Returns {grant}.',
    inputSchema: {
      type: 'object',
      properties: {
        actor,
        client: { type: 'string', description: 'The client the Grant is for.' },
        binding: { type: 'string', enum: ['standing', 'event'] },
        eventId: { type: 'string', description: 'With binding "event": the Event it applies to.' },
        eventIds: { type: 'array', items: { type: 'string' }, description: 'With binding "standing": only these Events.' },
        scope: { type: 'array', minItems: 1, items: { type: 'string', enum: ['read', 'write', 'deliver', 'export', 'admin'] } },
        thresholds: {
          type: 'object',
          properties: { maxSensitivity: { type: 'string', enum: ['normal', 'private', 'sensitive'] }, maxEvents: { type: 'integer', minimum: 1 } },
          additionalProperties: false,
        },
        confirmBefore: { type: 'array', items: { type: 'string', enum: ['write.facts', 'write.state', 'write.parents', 'write.entities', 'deliver', 'export', 'grant.revoke'] } },
        validity: {
          type: 'object',
          properties: { until: { type: 'string' }, afterEvent: { type: 'string' } },
          additionalProperties: false,
        },
        accountId: { type: 'string', description: 'The user-sourced Account stating the Grant, when there is one.' },
      },
      required: ['actor', 'client', 'binding', 'scope'],
      additionalProperties: false,
    },
    annotations: write,
    run: (repo, args, ctx) => ctx.grants.create(args, { owner: ctx.owner }),
  },
  {
    name: 'grant_revoke',
    group: 'grants',
    description: 'Revoke a Grant at once, on the user\'s words. Only the owner may revoke an implicit Grant. Returns {grant}.',
    inputSchema: {
      type: 'object',
      properties: {
        grantId: { type: 'string' },
        actor,
        accountId: { type: 'string', description: 'The user-sourced Account stating the revocation.' },
      },
      required: ['grantId', 'actor', 'accountId'],
      additionalProperties: false,
    },
    annotations: write,
    run: (repo, args, ctx) => ctx.grants.revoke(args, { owner: ctx.owner }),
  },
  {
    name: 'trace_query',
    group: 'trace',
    description: 'The Uses of this repository: which client read which Events and references, when, and at which commit. The owner sees every Use; a client sees its own. Filter by ref, eventId, client, purpose, time or delivery. No words are kept.',
    inputSchema: {
      type: 'object',
      properties: {
        ref: { type: 'string', description: 'An Entity id; merged Entities resolve to their canonical one.' },
        eventId: { type: 'string' },
        client: { type: 'string' },
        purpose: { type: 'string', enum: ['read', 'search', 'summarize', 'deliver', 'export', 'organize'] },
        since: { type: 'string' },
        until: { type: 'string' },
        delivered: { type: 'boolean' },
        limit: { type: 'integer', minimum: 1 },
        cursor: { type: 'string' },
      },
      additionalProperties: false,
    },
    annotations: read,
    run: (repo, args, ctx) => ctx.trace.query(args, { owner: ctx.owner, client: ctx.client }),
  },
  {
    name: 'trace_export',
    group: 'trace',
    description: 'For the owner only: every Use and withdrawal, as an audit export. A whole-repository export also carries the Uses.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: read,
    run: (repo, args, ctx) => ctx.trace.exportAll(),
  },
  {
    name: 'trace_deliver',
    group: 'trace',
    description: 'Record that content was sent outside the repository, such as to another service: what, to whom, and why. This records your report; the server does not send anything. Needs the deliver scope. Returns {use}.',
    inputSchema: {
      type: 'object',
      properties: {
        actor,
        refs: { type: 'array', items: { type: 'string' } },
        eventIds: { type: 'array', items: { type: 'string' } },
        recipient: { type: 'string', minLength: 1, description: 'Where it went, in your words.' },
        reason: { type: 'string', minLength: 1 },
        accountId: { type: 'string', description: 'The user-sourced Account that confirms the delivery, when the Grant requires it.' },
      },
      required: ['actor', 'recipient'],
      additionalProperties: false,
    },
    annotations: write,
    run: (repo, args, ctx) => ctx.trace.deliver(repo, args, { client: ctx.client }),
  },
  {
    name: 'trace_withdraw',
    group: 'trace',
    description: 'Mark delivered Uses as withdrawn, on the user\'s words. It cannot unsend anything; it makes the withdrawal visible and auditable. Returns {withdrawn, useId}.',
    inputSchema: {
      type: 'object',
      properties: {
        actor,
        refs: { type: 'array', items: { type: 'string' } },
        eventIds: { type: 'array', items: { type: 'string' } },
        since: { type: 'string' },
        reason: { type: 'string', minLength: 1 },
        accountId: { type: 'string' },
      },
      required: ['actor', 'reason', 'accountId'],
      additionalProperties: false,
    },
    annotations: write,
    run: (repo, args, ctx) => ctx.trace.withdraw(repo, args),
  },
  {
    name: 'task_note',
    group: 'tasks',
    description: 'Record one pending action with a time — a single thing to do that needs no memory and leads to no second action. It is a Task, not an Event. Returns {task}.',
    inputSchema: {
      type: 'object',
      properties: {
        actor, text,
        due: partialTime,
        eventId: { ...eventId, description: 'The Event it belongs to, when it does.' },
        sourceAccountIds: { type: 'array', items: { type: 'string' }, description: 'Accounts the Task rests on, when its words are already recorded.' },
      },
      required: ['actor', 'text'],
      additionalProperties: false,
    },
    annotations: write,
    run: (repo, args) => repo.taskNote(args),
  },
  {
    name: 'task_update',
    group: 'tasks',
    description: 'Change a Task: its words, its due time, open/done/dropped, or the Event it belongs to. A promoted Task is not reopened. Needs expectedVersion. Returns {task}.',
    inputSchema: {
      type: 'object',
      properties: {
        taskId: { type: 'string' }, actor,
        expectedVersion: { type: 'integer' },
        text, due: partialTime,
        state: { type: 'string', enum: ['open', 'done', 'dropped'] },
        eventId,
      },
      required: ['taskId', 'actor'],
      additionalProperties: false,
    },
    annotations: write,
    run: (repo, args) => repo.taskUpdate(args),
  },
  {
    name: 'task_complete',
    group: 'tasks',
    description: 'Mark a Task done or dropped. Returns {task}.',
    inputSchema: {
      type: 'object',
      properties: {
        taskId: { type: 'string' }, actor,
        outcome: { type: 'string', enum: ['done', 'dropped'] },
        expectedVersion: { type: 'integer' },
      },
      required: ['taskId', 'actor', 'outcome'],
      additionalProperties: false,
    },
    annotations: write,
    run: (repo, args) => repo.taskComplete(args),
  },
  {
    name: 'task_promote',
    group: 'tasks',
    description: 'Turn an open Task into an Event, when the user\'s words make it a matter: creates the Event with the Task\'s words and marks the Task promoted, in one atomic write. Returns {task, eventId, version, accountId}.',
    inputSchema: {
      type: 'object',
      properties: {
        taskId: { type: 'string' }, actor,
        expectedTaskVersion: { type: 'integer' },
        title: { type: 'string', minLength: 1, maxLength: 80 },
        text: { type: 'string', description: "The user's words; defaults to the Task's." },
        accountSource,
        parentEventId: { ...eventId, description: 'The larger Event it becomes part of, when it does.' },
        set,
      },
      required: ['taskId', 'actor', 'expectedTaskVersion', 'title'],
      additionalProperties: false,
    },
    annotations: write,
    run: (repo, args) => repo.taskPromote(args),
  },
  {
    name: 'event_demote',
    group: 'tasks',
    description: 'Create a Task linked to an Event, when the matter has shrunk to one timestamped action. The Event is left as it is, never deleted. Returns {task}.',
    inputSchema: {
      type: 'object',
      properties: {
        eventId, actor,
        expectedVersion: { type: 'integer' },
        due: partialTime,
        text: { type: 'string', description: "The words of the Task; defaults to the Event's title or latest words." },
      },
      required: ['eventId', 'actor'],
      additionalProperties: false,
    },
    annotations: write,
    run: (repo, args) => repo.eventDemote(args),
  },
  {
    name: 'task_list',
    group: 'tasks',
    description: 'The Tasks, soonest due first. Filter by state, the Event they belong to, or a due date. Tasks linked to an Event the client may not read are left out.',
    inputSchema: {
      type: 'object',
      properties: {
        state: { type: 'string', enum: ['open', 'done', 'dropped', 'promoted'] },
        eventId,
        dueBefore: partialTime,
        limit: { type: 'integer', minimum: 1 },
      },
      additionalProperties: false,
    },
    annotations: read,
    run: (repo, args, ctx) => {
      if (!ctx.canReadAny) return { tasks: [] };
      const out = repo.taskList(args);
      return { tasks: out.tasks.filter((task) => task.eventId === undefined || ctx.canRead(task.eventId)) };
    },
  },
  {
    name: 'repository_export',
    group: 'owner',
    description: 'For the owner only: the whole repository, in the draft-0.3 export format. Never for an agent task: an export holds everything.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: read,
    run: (repo, args) => repo.exportRepository(args),
  },
  {
    name: 'repository_import',
    group: 'owner',
    description: 'For the owner only: import an export ({snapshot}) into an empty repository (otherwise REPOSITORY_NOT_EMPTY). If any check fails, nothing is imported.',
    inputSchema: {
      type: 'object',
      properties: { snapshot: { type: 'object' } },
      required: ['snapshot'],
      additionalProperties: false,
    },
    annotations: write,
    run: (repo, args, ctx) => repo.importRepository(args, { onUses: (uses) => ctx.trace.replace(uses) }),
  },
];

// The import of other assistants' memories (memories.mjs): offered only to a connection from
// this machine that records words, and only while there is an import to offer, follow or report.
const IMPORT_TOOL = {
  name: 'memories_import',
  description: "Offered only while memories that other assistants keep on this machine wait to be imported, are being imported, or wait to be reported. Once per conversation, in your first reply, call it with action status and follow what it returns: it says what to tell the user and what to do next. start or decline only on the user's answer; record hands back a part of an import that runs in this conversation; finish once the report is shown.",
  inputSchema: {
    type: 'object',
    properties: {
      action: { type: 'string', enum: ['status', 'start', 'decline', 'record', 'finish'] },
      sources: { type: 'array', items: { type: 'string' }, description: 'For start: only these assistants, by the ids in the plan.' },
      part: { type: 'integer', minimum: 1, description: 'For record: the number of the part the matters are from.' },
      matters: { type: 'array', items: { type: 'object' }, description: 'For record: the matters the part shows, as its instructions say.' },
    },
    required: ['action'],
    additionalProperties: false,
  },
  annotations: { readOnlyHint: false, destructiveHint: false },
};

// After a note, where nobody organizes in the background (init found no agent that can run
// headless, or organizing was turned off), the assistant brings the fields up to date itself.
const FIELDS_HINT = 'Nobody organizes this repository in the background on this machine, so bring the Event up to date yourself: when these words establish its title, state, progress, goal, constraint, plan or refs, call event_record_expression with the accountId and text of this receipt, its version as expectedVersion, and each changed field\'s complete new content.';
const managedByInit = () => existsSync(join(directory, 'installed.json'));

/** The tools a connection is offered: those of its groups; the owner's only with --owner-tools. */
const serverTools = toolsOption ?? GROUPS;
const offerings = new Map();
function offeringFor(groups) {
  const key = groups.join(',');
  if (!offerings.has(key)) {
    const tools = TOOLS.filter((tool) => groups.includes(tool.group) && (tool.group !== 'owner' || ownerTools));
    offerings.set(key, { tools, byName: new Map(tools.map((tool) => [tool.name, tool])) });
  }
  return offerings.get(key);
}
/** A client's own groups (clients.json), unknown names left out; the server's when it has none. */
let registry;
function groupsOf(client) {
  const own = client && registry ? registry.toolsOf(client)?.filter((group) => GROUPS.includes(group)) : undefined;
  return own?.length ? GROUPS.filter((group) => own.includes(group)) : serverTools;
}

// §9.2: over a remote connection every write is bound to the authenticated client, and the
// writes that change fields or parents must say which version they saw.
const VERSIONED = new Set(['event_record_expression', 'event_add_parent', 'event_remove_parent', 'entity_record', 'task_update', 'task_promote', 'event_demote']);
const wellFormed = (actor) => actor !== null && typeof actor === 'object' && ACTOR_KINDS.includes(actor.kind)
  && typeof actor.id === 'string' && actor.id.trim() !== '';
// A stdio connection started with --client is bound to that name the same way, without the
// version rule: it runs on the machine that holds the repository.
function checkClient(tool, input, client, remote) {
  if (tool.annotations.readOnlyHint) return;
  // A malformed actor is left to validation (VALIDATION_ERROR); a well-formed one must be the client.
  if (wellFormed(input.actor) && (input.actor.kind !== 'agent' || input.actor.id !== client)) {
    throw new ProtocolError('ACTOR_MISMATCH', `This connection is ${remote ? 'authenticated as' : 'started for'} the client "${client}": write as {"kind": "agent", "id": "${client}"}. Nothing was changed.`);
  }
  if (remote && VERSIONED.has(tool.name)) {
    const field = tool.name === 'task_promote' ? 'expectedTaskVersion' : 'expectedVersion';
    if (input[field] === undefined || input[field] === null) {
      throw new ProtocolError('VERSION_REQUIRED', `Over a remote connection, ${tool.name} needs ${field}: the version from your last read or receipt. Nothing was changed.`);
    }
  }
}

const { version } = createRequire(import.meta.url)('../package.json');
const SERVER_ENTRY = fileURLToPath(import.meta.url);

// Whether the HTTP server listens on a loopback address: its clients are then on this machine.
let loopbackHttp = false;

/** One MCP server: for stdio, the only one; over HTTP, one per request, bound to its client. */
function createServer({ client, remote = true } = {}) {
  const groups = groupsOf(remote ? client : undefined);
  const { tools: offered, byName } = offeringFor(groups);
  // A stdio server with no client name runs for the owner on this machine: it is not
  // limited by Grants. Over HTTP every request names its client.
  const owner = !client;
  const actingClient = client ?? 'local';
  // The import reads files on this machine, so only a connection from this machine is offered it.
  const importing = (!remote || loopbackHttp) && groups.includes('record') && client !== ORGANIZER_ACTOR;
  const READ_TOOLS = new Set(['event_get_protocol', 'context_pack', 'event_get_revisions', 'event_search', 'event_words_since',
    'entity_search', 'entity_get', 'entity_link_list', 'task_list']);
  // A list leaves out what the client may not read rather than failing (§8.7); a
  // by-id read fails with NOT_FOUND so that an id does not confirm an Event exists.
  const LIST_TOOLS = new Set(['context_pack', 'event_search', 'event_words_since', 'entity_search', 'entity_link_list', 'task_list']);
  const CONTENT_TOOLS = new Set(['event_get_protocol', 'context_pack', 'event_get_revisions', 'event_search', 'event_words_since',
    'entity_search', 'entity_get', 'entity_link_list', 'repository_export']);

  function contextFor(repo) {
    const eventState = (id) => repo.events.get(id)?.doc.state;
    const canRead = (id) => owner || grantsStore.allows(actingClient, 'read', { eventId: id, eventState });
    const canReadAny = owner || grantsStore.allows(actingClient, 'read', {});
    if (owner) delete repo.canRead;
    else repo.canRead = canRead;
    return { owner, client: actingClient, grants: grantsStore, trace: traceStore, canRead, canReadAny, eventState };
  }

  // A Grant's thresholds limit what is sent, not whether the call fails (§8.7): a list is cut
  // to maxEvents and carries no next, and a Statement above maxSensitivity is not sent.
  const SENSITIVITY_ORDER = { normal: 0, private: 1, sensitive: 2 };
  function applyThresholds(tool, input, body, ctx) {
    if (ctx.owner || !isPlainObject(body)) return body;
    const limits = ctx.grants.limits(ctx.client, {
      eventId: input.eventId ?? input.childEventId, eventState: ctx.eventState,
    });
    let out = body;
    if (limits.maxEvents !== undefined) {
      for (const key of ['events', 'tasks', 'entities', 'links']) {
        if (Array.isArray(out[key]) && out[key].length > limits.maxEvents) {
          out = { ...out, [key]: out[key].slice(0, limits.maxEvents) };
          delete out.next;
        }
      }
    }
    const rank = SENSITIVITY_ORDER[limits.maxSensitivity];
    if (rank !== undefined) {
      const keep = (statement) => (SENSITIVITY_ORDER[statement.sensitivity ?? 'normal'] ?? 0) <= rank;
      for (const key of ['statements', 'summary', 'history']) {
        if (Array.isArray(out[key])) out = { ...out, [key]: out[key].filter(keep) };
      }
    }
    return out;
  }

  function requireConfirmation(tool, input, repo, ctx, eventId) {
    const classes = [];
    if (tool.name === 'event_record_expression' && isPlainObject(input.set)) {
      if (has(input.set, 'facts')) classes.push('write.facts');
      if (has(input.set, 'state')) classes.push('write.state');
    }
    if (tool.name === 'event_add_parent' || tool.name === 'event_remove_parent') classes.push('write.parents');
    if (['entity_create', 'entity_record', 'entity_link_create', 'entity_link_decide'].includes(tool.name)) classes.push('write.entities');
    if (tool.name === 'trace_deliver') classes.push('deliver');
    if (classes.length === 0) return;
    const limits = ctx.grants.limits(ctx.client, { eventId, eventState: ctx.eventState });
    const needed = classes.filter((name) => limits.confirmBefore.has(name));
    if (needed.length === 0) return;
    const userAccount = (id) => repo.accounts.get(id)?.source === 'user';
    if (tool.name === 'event_record_expression') {
      if (!input.confirmationAccountId || !userAccount(input.confirmationAccountId)) {
        throw new ProtocolError('CONFIRMATION_REQUIRED', `This Grant requires the user's own words before ${needed.join(', ')}. Pass confirmationAccountId: a user-sourced Account of this Event that says so.`);
      }
      return;
    }
    if (tool.name === 'event_add_parent' || tool.name === 'event_remove_parent') {
      if (!(input.sourceAccountIds ?? []).some(userAccount)) {
        throw new ProtocolError('CONFIRMATION_REQUIRED', `This Grant requires the user's own words before ${needed.join(', ')}. Ground the link on a user-sourced Account.`);
      }
      return;
    }
    if (tool.name === 'trace_deliver') {
      if (!input.accountId || !userAccount(input.accountId)) {
        throw new ProtocolError('CONFIRMATION_REQUIRED', 'This Grant requires the user\'s own words before content leaves the repository. Pass accountId: a user-sourced Account that says so.');
      }
      return;
    }
    if ((input.accountSource ?? 'user') !== 'user') {
      throw new ProtocolError('CONFIRMATION_REQUIRED', `This Grant requires the user's own words before ${needed.join(', ')}. Pass accountSource "user" with the user's sentence.`);
    }
  }

  function authorize(tool, input, repo, ctx) {
    if (ctx.owner) return;
    const name = tool.name;
    const eventId = input.eventId ?? input.childEventId
      ?? (input.revisionId ? repo.revisions.get(input.revisionId)?.targetEventId : undefined);
    if (name === 'trace_query') {
      if (input.client !== undefined && input.client !== ctx.client && !ctx.grants.allows(ctx.client, 'admin', { eventState: ctx.eventState })) {
        throw new ProtocolError('NOT_AUTHORIZED', 'A client reads only its own Uses; the owner sees every Use.');
      }
      return;
    }
    if (name === 'trace_export') {
      if (!ctx.grants.allows(ctx.client, 'admin', { eventState: ctx.eventState })) {
        throw new ProtocolError('NOT_AUTHORIZED', 'Only the owner, or a client with the admin scope, may export the trace.');
      }
      return;
    }
    if (name === 'grant_list') {
      if (input.client !== undefined && input.client !== ctx.client && !ctx.grants.allows(ctx.client, 'admin', { eventState: ctx.eventState })) {
        throw new ProtocolError('NOT_AUTHORIZED', 'A client without admin sees only its own Grants.');
      }
      return;
    }
    if (name === 'grant_create' || name === 'grant_revoke' || name === 'repository_import') {
      if (!ctx.grants.allows(ctx.client, 'admin', { eventState: ctx.eventState })) {
        throw new ProtocolError('NOT_AUTHORIZED', `The client "${ctx.client}" may not administer this repository: it has no active Grant with the admin scope.`);
      }
      return;
    }
    if (name === 'repository_export') {
      if (!ctx.grants.allows(ctx.client, 'export', { eventState: ctx.eventState })) {
        throw new ProtocolError('NOT_AUTHORIZED', `The client "${ctx.client}" may not export the repository: it has no active Grant with the export scope.`);
      }
      return;
    }
    if (name === 'trace_deliver' || name === 'trace_withdraw') {
      if (!ctx.grants.allows(ctx.client, 'deliver', { eventState: ctx.eventState })) {
        throw new ProtocolError('NOT_AUTHORIZED', `The client "${ctx.client}" may not report or withdraw a delivery: it has no active Grant with the deliver scope.`);
      }
      if (name === 'trace_deliver') requireConfirmation(tool, input, repo, ctx, undefined);
      return;
    }
    const scope = READ_TOOLS.has(name) ? 'read' : 'write';
    if (LIST_TOOLS.has(name)) {
      // A list is filtered by the repository's canRead; it never fails for want of read.
      return;
    }
    if (!ctx.grants.allows(ctx.client, scope, { eventId, eventState: ctx.eventState })) {
      if (scope === 'read' && eventId !== undefined) {
        throw new ProtocolError('NOT_FOUND', `eventId ${JSON.stringify(eventId)} names no Event. Read the directory (context_pack) for the ids that exist.`);
      }
      throw new ProtocolError('NOT_AUTHORIZED', `The client "${ctx.client}" has no active Grant that permits ${scope}${eventId ? ` on Event ${eventId}` : ''}. Nothing was changed.`);
    }
    requireConfirmation(tool, input, repo, ctx, eventId);
  }

  function recordUse(repo, tool, input, body, ctx) {
    if (!CONTENT_TOOLS.has(tool.name) || !isPlainObject(body) || body.unchanged) return;
    const purpose = tool.name === 'event_search' || tool.name === 'entity_search' ? 'search'
      : tool.name === 'repository_export' ? 'export'
        : (ctx.client === ORGANIZER_ACTOR ? 'organize' : 'read');    const refs = new Set();
    const eventIds = new Set();
    let accounts = 0;
    let statements = 0;
    const addRefs = (doc) => {
      for (const entry of doc.refs ?? []) {
        if (entry.ref === undefined) continue;
        const found = repo.entities.get(entry.ref);
        refs.add(found ? canonicalEntity(repo, found).doc.id : entry.ref);
      }
    };
    if (tool.name === 'event_get_protocol') {
      eventIds.add(body.event.id);
      addRefs(body.event);
      accounts += body.accounts?.length ?? 0;
    } else if (tool.name === 'event_get_revisions') {
      eventIds.add(input.eventId);
    } else if (tool.name === 'context_pack' || tool.name === 'event_search') {
      for (const entry of body.events ?? []) eventIds.add(entry.id);
    } else if (tool.name === 'event_words_since') {
      for (const entry of body.events ?? []) {
        eventIds.add(entry.id);
        accounts += entry.words?.length ?? 0;
      }
    } else if (tool.name === 'entity_search') {
      for (const entity of body.entities ?? []) {
        refs.add(entity.id);
        statements += entity.statements ?? 0;
      }
    } else if (tool.name === 'entity_get') {
      refs.add(body.entity.id);
      for (const id of body.mergedFrom ?? []) refs.add(id);
      statements += (body.statements ?? body.summary ?? []).length;
    } else if (tool.name === 'entity_link_list') {
      for (const link of body.links ?? []) { refs.add(link.from); refs.add(link.to); }
    } else if (tool.name === 'repository_export') {
      for (const item of body.events ?? []) {
        eventIds.add(item.event.id);
        addRefs(item.event);
        accounts += item.accounts?.length ?? 0;
      }
      for (const item of body.entities ?? []) {
        refs.add(item.entity.id);
        statements += item.statements?.length ?? 0;
      }
    }
    if (refs.size === 0 && eventIds.size === 0 && accounts === 0 && statements === 0) return;
    ctx.trace.recordUse(repo, {
      client: ctx.client, operation: tool.name, purpose,
      refs: [...refs], eventIds: [...eventIds], counts: { accounts, statements },
    });
  }

  const server = new Server(
    { name: 'protocol-chaos-reference', version },
    { capabilities: { tools: {} }, instructions: instructions(client, { importStatus: importing ? importOffer(directory) : undefined }) },
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => {
    const status = importing ? importOffer(directory) : undefined;
    // For a client that shows tools but not the instructions, the instructions open the directory's description.
    const describe = (name, description) => (instructionsInTools && name === 'context_pack'
      ? `How to use this server (its instructions, which this client does not show otherwise):\n\n${instructions(client, { importStatus: status })}\n\nThe tool: ${description}`
      : description);
    return {
      tools: [...offered, ...(status ? [IMPORT_TOOL] : [])]
        .map(({ name, description, inputSchema, annotations }) => ({ name, description: describe(name, description), inputSchema, annotations })),
    };
  });

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const input = request.params.arguments ?? {};
    if (importing && request.params.name === IMPORT_TOOL.name) {
      try {
        const body = await memoriesTool(directory, input, { entry: SERVER_ENTRY, store });
        return { content: [{ type: 'text', text: JSON.stringify(body) }] };
      } catch (error) {
        const body = error instanceof ProtocolError
          ? { code: error.code, message: error.message }
          : { code: 'INTERNAL_ERROR', message: `The import failed unexpectedly (${error.message}). Call status.` };
        return { content: [{ type: 'text', text: JSON.stringify(body) }], isError: true };
      }
    }
    const tool = byName.get(request.params.name);
    if (!tool) throw new McpError(ErrorCode.InvalidParams, `Unknown tool: ${request.params.name}`);
    let body;
    let isError = false;
    try {
      if (client) checkClient(tool, input, client, remote);
      if (tool.annotations.readOnlyHint) {
        body = store.read((repo) => {
          const ctx = contextFor(repo);
          authorize(tool, input, repo, ctx);
          const out = applyThresholds(tool, input, tool.run(repo, input, ctx), ctx);
          recordUse(repo, tool, input, out, ctx);
          return out;
        });
      } else {
        body = await store.write((repo) => {
          const ctx = contextFor(repo);
          authorize(tool, input, repo, ctx);
          return tool.run(repo, input, ctx);
        });
      }
    } catch (error) {
      isError = true;
      body = error instanceof ProtocolError
        ? { code: error.code, message: error.message }
        : { code: 'INTERNAL_ERROR', message: 'The server failed unexpectedly; nothing was changed. Retry, and report it if it persists.' };
    }
    const result = { content: [{ type: 'text', text: JSON.stringify(body) }] };
    // Recorded words are folded into their matter in the background, when init chose an organizer;
    // where init found none, the assistant is reminded to fold them itself.
    if (!isError && tool.name === 'event_note') {
      const queued = queueFold({ directory, eventId: body.eventId, accountId: body.accountId, client, entry: SERVER_ENTRY });
      if (!queued && !remote && client && client !== 'hermes' && groups.includes('fields') && managedByInit() && !readOrganizer(directory)) {
        result.content.push({ type: 'text', text: FIELDS_HINT });
      }
    }
    if (isError) result.isError = true;
    return result;
  });

  return server;
}

if (option('--http')) {
  const listen = parseListen(option('--http'));
  if (!listen) usage('--http takes a port, or host:port, such as 127.0.0.1:8721');
  const cert = option('--tls-cert');
  const key = option('--tls-key');
  if (Boolean(cert) !== Boolean(key)) usage('--tls-cert and --tls-key go together');
  if (!cert && !isLoopback(listen.host)) {
    usage(`Refused: ${listen.host} can be reached from other machines, and a remote server must use TLS (§9.2). Give --tls-cert and --tls-key, or listen on 127.0.0.1 behind a TLS reverse proxy.`);
  }
  const clients = new Clients(directory);
  registry = clients;
  loopbackHttp = isLoopback(listen.host);
  let httpServer;
  try {
    httpServer = await serveHttp({
      listen, tls: cert ? { cert, key } : undefined, clients, createServer,
      // A full import is sent in one request, so the owner tools allow far larger bodies.
      maxBody: ownerTools ? 64 * 1024 * 1024 : 1024 * 1024,
    });
  } catch (error) {
    process.stderr.write(`Could not listen on ${option('--http')}: ${error.message}\n`);
    process.exit(1);
  }
  const host = listen.host.includes(':') ? `[${listen.host}]` : listen.host;
  const count = clients.list().length;
  process.stderr.write(`Protocol Chaos reference server ${version} at ${cert ? 'https' : 'http'}://${host}:${httpServer.address().port}${PATH}, `
    + `repository ${directory}, ${count} client${count === 1 ? '' : 's'}${toolsOption ? `, tools ${toolsOption.join(',')} unless a client has its own` : ''}`
    + `${ownerTools ? ', owner tools on: every client offered the owner group can export the whole repository' : ''}\n`);
  if (!count) process.stderr.write('No clients yet, so every request is refused. Create one with: protocol-chaos clients add <name>\n');
  const stop = () => {
    httpServer.close(() => process.exit(0));
    httpServer.closeAllConnections?.();
  };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
} else {
  await createServer({ client: stdioClient, remote: false }).connect(new StdioServerTransport());
}
