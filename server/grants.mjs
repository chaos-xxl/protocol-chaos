// Grants (§8.7) of Protocol Chaos draft 0.3: what one client may read, write,
// deliver, export or administer, for how long, and what needs the user's own words.
//
// Grants are one installation's permissions, not the user's data, so they live in
// grants.json next to the repository file — never inside it and never in an export
// (§8.6, §10). Like clients.json the file is readable by its owner only, and it is
// read again whenever it changes, so a revocation takes effect at once.

import { closeSync, fsyncSync, mkdirSync, openSync, readFileSync, renameSync, statSync, writeSync } from 'node:fs';
import { join } from 'node:path';
import {
  CONFIRM_CLASSES, SCOPES, checkMembers, fail, has, invalid, isPlainObject, isTimestamp, parseActor, parseBoolean,
  parseCount, parseEnum, requireString,
} from './validate.mjs';

const FILE = 'grants.json';
const SENSITIVITY_RANK = { normal: 0, private: 1, sensitive: 2 };
const BINDINGS = ['standing', 'event'];

const clone = (value) => structuredClone(value);
const nowIso = () => new Date().toISOString();

function validateStoredGrant(grant, at) {
  checkMembers(grant, ['id', 'client', 'binding', 'eventId', 'eventIds', 'scope', 'thresholds', 'confirmBefore', 'validity',
    'state', 'implicit', 'createdAt', 'createdByAccountId', 'revokedAt', 'revokedByAccountId'], at);
  const out = {
    id: requireString(grant.id, `${at}.id`),
    client: requireString(grant.client, `${at}.client`),
    binding: parseEnum(grant.binding, BINDINGS, `${at}.binding`),
    scope: parseScopeList(grant.scope, `${at}.scope`),
    state: parseEnum(grant.state, ['active', 'revoked'], `${at}.state`),
    implicit: parseBoolean(grant.implicit ?? false, `${at}.implicit`),
    createdAt: requireString(grant.createdAt, `${at}.createdAt`),
  };
  if (out.binding === 'event') out.eventId = requireString(grant.eventId, `${at}.eventId`);
  else if (has(grant, 'eventId')) invalid(`${at}.eventId is accepted only with binding "event".`);
  if (has(grant, 'eventIds')) {
    if (!Array.isArray(grant.eventIds) || grant.eventIds.length === 0) invalid(`${at}.eventIds must be a non-empty array of Event ids, or be omitted.`);
    out.eventIds = grant.eventIds.map((id, i) => requireString(id, `${at}.eventIds[${i}]`));
  }
  if (has(grant, 'thresholds')) out.thresholds = parseThresholds(grant.thresholds, `${at}.thresholds`);
  if (has(grant, 'confirmBefore')) out.confirmBefore = parseConfirmList(grant.confirmBefore, `${at}.confirmBefore`);
  if (has(grant, 'validity')) out.validity = parseValidity(grant.validity, `${at}.validity`);
  if (has(grant, 'createdByAccountId')) out.createdByAccountId = requireString(grant.createdByAccountId, `${at}.createdByAccountId`);
  if (has(grant, 'revokedAt')) out.revokedAt = requireString(grant.revokedAt, `${at}.revokedAt`);
  if (has(grant, 'revokedByAccountId')) out.revokedByAccountId = requireString(grant.revokedByAccountId, `${at}.revokedByAccountId`);
  return out;
}

function parseScopeList(value, where) {
  if (!Array.isArray(value) || value.length === 0) invalid(`${where} must be a non-empty array of ${SCOPES.join(', ')}.`);
  const out = [];
  value.forEach((scope, i) => {
    const s = parseEnum(scope, SCOPES, `${where}[${i}]`);
    if (!out.includes(s)) out.push(s);
  });
  return out;
}

function parseConfirmList(value, where) {
  if (!Array.isArray(value)) invalid(`${where} must be an array of ${CONFIRM_CLASSES.join(', ')}.`);
  const out = [];
  value.forEach((entry, i) => {
    const c = parseEnum(entry, CONFIRM_CLASSES, `${where}[${i}]`);
    if (!out.includes(c)) out.push(c);
  });
  return out;
}

function parseThresholds(value, where) {
  checkMembers(value, ['maxSensitivity', 'maxEvents'], where);
  const out = {};
  if (has(value, 'maxSensitivity')) out.maxSensitivity = parseEnum(value.maxSensitivity, ['normal', 'private', 'sensitive'], `${where}.maxSensitivity`);
  if (has(value, 'maxEvents')) out.maxEvents = parseCount(value.maxEvents, `${where}.maxEvents`, 1);
  if (Object.keys(out).length === 0) invalid(`${where} changes nothing: give maxSensitivity, maxEvents, or omit it.`);
  return out;
}

function parseValidity(value, where) {
  checkMembers(value, ['until', 'afterEvent'], where);
  const out = {};
  if (has(value, 'until')) {
    if (!isTimestamp(value.until)) invalid(`${where}.until must be an RFC 3339 UTC timestamp written with Z, such as 2027-01-01T00:00:00.000Z.`);
    out.until = value.until;
  }
  if (has(value, 'afterEvent')) out.afterEvent = requireString(value.afterEvent, `${where}.afterEvent`);
  if (Object.keys(out).length === 0) invalid(`${where} limits nothing: give until, afterEvent, or omit it. A physical condition cannot be checked and is not accepted.`);
  return out;
}

export class Grants {
  constructor(directory) {
    this.directory = directory;
    this.file = join(directory, FILE);
    this.loaded = undefined;
    this.data = { version: 1, next: 1, migratedAt: undefined, grants: [] };
  }

  load() {
    let stat;
    try {
      stat = statSync(this.file);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      this.data = { version: 1, next: 1, migratedAt: undefined, grants: [] };
      this.loaded = 'none';
      return this.data.grants;
    }
    const identity = `${stat.ino}:${stat.size}:${stat.mtimeMs}`;
    if (identity !== this.loaded) {
      let parsed;
      try {
        parsed = JSON.parse(readFileSync(this.file, 'utf8'));
      } catch (error) {
        fail('INTERNAL_ERROR', `The grants file ${this.file} could not be read (${error.message}). Nothing was changed; fix or remove it before continuing.`);
      }
      if (!isPlainObject(parsed) || !Array.isArray(parsed.grants)) {
        fail('INTERNAL_ERROR', `The grants file ${this.file} is not a grants file. Nothing was changed.`);
      }
      this.data = {
        version: 1,
        next: Number.isInteger(parsed.next) && parsed.next > 0 ? parsed.next : parsed.grants.length + 1,
        migratedAt: typeof parsed.migratedAt === 'string' ? parsed.migratedAt : undefined,
        grants: parsed.grants.map((grant, i) => validateStoredGrant(grant, `grants[${i}]`)),
      };
      this.loaded = identity;
    }
    return this.data.grants;
  }

  save(grants) {
    this.data = { ...this.data, grants };
    mkdirSync(this.directory, { recursive: true, mode: 0o700 });
    const temporary = `${this.file}.${process.pid}.tmp`;
    const fd = openSync(temporary, 'w', 0o600);
    try {
      writeSync(fd, `${JSON.stringify(this.data, null, 2)}\n`);
      fsyncSync(fd);
    } finally {
      closeSync(fd);
    }
    renameSync(temporary, this.file);
    this.loaded = undefined;
  }

  list({ client, state } = {}) {
    let list = this.load();
    if (client !== undefined) list = list.filter((grant) => grant.client === client);
    if (state !== undefined) list = list.filter((grant) => grant.state === state);
    return clone([...list].sort((a, b) => (a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : a.id < b.id ? -1 : 1)));
  }

  get(id) {
    return this.load().find((grant) => grant.id === id);
  }

  create(input, { owner }) {
    checkMembers(input, ['actor', 'client', 'binding', 'eventId', 'eventIds', 'scope', 'thresholds', 'confirmBefore', 'validity', 'accountId'], 'grant_create input');
    const actor = parseActor(input.actor);
    const client = requireString(input.client, 'client');
    const binding = parseEnum(input.binding, BINDINGS, 'binding');
    const grant = {
      id: '', client, binding, scope: parseScopeList(input.scope, 'scope'),
      state: 'active', implicit: false, createdAt: nowIso(),
    };
    if (binding === 'event') {
      if (!has(input, 'eventId')) invalid('eventId is required with binding "event".');
      grant.eventId = requireString(input.eventId, 'eventId');
      if (has(input, 'eventIds')) invalid('eventIds is accepted only with binding "standing".');
    } else if (has(input, 'eventId')) {
      invalid('eventId is accepted only with binding "event"; use eventIds to limit a standing Grant to some Events.');
    }
    if (has(input, 'eventIds')) {
      if (!Array.isArray(input.eventIds) || input.eventIds.length === 0) invalid('eventIds must be a non-empty array of Event ids, or be omitted for every Event.');
      grant.eventIds = input.eventIds.map((id, i) => requireString(id, `eventIds[${i}]`));
    }
    if (has(input, 'thresholds')) grant.thresholds = parseThresholds(input.thresholds, 'thresholds');
    if (has(input, 'confirmBefore')) grant.confirmBefore = parseConfirmList(input.confirmBefore, 'confirmBefore');
    if (has(input, 'validity')) grant.validity = parseValidity(input.validity, 'validity');
    if (has(input, 'accountId')) grant.createdByAccountId = requireString(input.accountId, 'accountId');
    if (!owner) {
      const admin = this.allows(actor.id, 'admin', {});
      if (!admin) fail('NOT_AUTHORIZED', `The client "${actor.id}" may not create Grants: it has no active Grant with the admin scope. The owner does this from the owner tools, or gives a client admin.`);
    }
    const grants = this.load();
    grant.id = `grt_${String(this.data.next).padStart(4, '0')}`;
    this.data.next += 1;
    grants.push(grant);
    this.save(grants);
    return { grant: clone(grant) };
  }

  revoke(input, { owner }) {
    checkMembers(input, ['grantId', 'actor', 'accountId'], 'grant_revoke input');
    const actor = parseActor(input.actor);
    const grantId = requireString(input.grantId, 'grantId');
    requireString(input.accountId, 'accountId');
    const grants = this.load();
    const grant = grants.find((entry) => entry.id === grantId);
    if (!grant) fail('NOT_FOUND', `grantId ${JSON.stringify(grantId)} names no Grant. Read them with grant_list.`);
    if (grant.state === 'revoked') return { grant: clone(grant) };
    if (!owner && !this.allows(actor.id, 'admin', {})) {
      fail('NOT_AUTHORIZED', `The client "${actor.id}" may not revoke Grants: it has no active Grant with the admin scope.`);
    }
    if (grant.implicit && !owner) {
      fail('NOT_AUTHORIZED', 'Only the owner may revoke an implicit Grant. Use the owner tools.');
    }
    grant.state = 'revoked';
    grant.revokedAt = nowIso();
    grant.revokedByAccountId = requireString(input.accountId, 'accountId');
    this.save(grants);
    return { grant: clone(grant) };
  }

  /** Adds an implicit Grant for one client identity when it has none; used on upgrade and when a client is added. */
  addImplicit(client, scopes, note) {
    const grants = this.load();
    if (grants.some((grant) => grant.client === client)) return undefined;
    const grant = {
      id: `grt_${String(this.data.next).padStart(4, '0')}`,
      client, binding: 'standing', scope: [...new Set(scopes.filter((scope) => SCOPES.includes(scope)))],
      state: 'active', implicit: true, createdAt: nowIso(), ...(note ? { note } : {}),
    };
    if (grant.scope.length === 0) return undefined;
    this.data.next += 1;
    grants.push(grant);
    this.save(grants);
    return clone(grant);
  }

  /** The clients among `clients` with no Grant at all, active or revoked. */
  without(clients) {
    const grants = this.load();
    return [...new Set(clients)].filter((client) => !grants.some((grant) => grant.client === client));
  }

  /**
   * Gives each of `clients` that has no Grant at all an implicit one with `scopes`, in one
   * write: the assistants `init` connected before Grants existed, which keep what they could
   * do (§8.7). A client with a Grant, active or revoked, keeps it as it is, so a revocation is
   * never undone. Returns the clients it gave one.
   */
  ensureClients(clients, scopes) {
    const missing = this.without(clients);
    const scope = [...new Set(scopes.filter((value) => SCOPES.includes(value)))];
    if (!missing.length || !scope.length) return [];
    const grants = this.load();
    for (const client of missing) {
      grants.push({
        id: `grt_${String(this.data.next).padStart(4, '0')}`,
        client, binding: 'standing', scope, state: 'active', implicit: true, createdAt: nowIso(),
      });
      this.data.next += 1;
    }
    this.save(grants);
    return missing;
  }

  /**
   * Called once per installation: gives every client identity it already knows the
   * permissions it had before Grants existed, visibly and revocably. A fresh
   * installation marks itself migrated with no Grants, because it has no clients yet.
   */
  ensureImplicit(actors) {
    this.load();
    if (this.data.migratedAt !== undefined) return;
    const grants = this.load();
    for (const { client, scopes } of actors) {
      if (!client || grants.some((grant) => grant.client === client)) continue;
      const scope = [...new Set(scopes.filter((value) => SCOPES.includes(value)))];
      if (scope.length === 0) continue;
      grants.push({
        id: `grt_${String(this.data.next).padStart(4, '0')}`,
        client, binding: 'standing', scope, state: 'active', implicit: true, createdAt: nowIso(),
      });
      this.data.next += 1;
    }
    this.data.migratedAt = nowIso();
    this.save(grants);
  }

  /** Whether the grant is active now: not revoked, before until, and its Event not closed. */
  isActive(grant, { eventState, now = nowIso() }) {
    if (grant.state !== 'active') return false;
    if (grant.validity?.until !== undefined && !(now < grant.validity.until)) return false;
    if (grant.validity?.afterEvent !== undefined && (eventState?.(grant.validity.afterEvent) === 'done' || eventState?.(grant.validity.afterEvent) === 'cancelled')) return false;
    return true;
  }

  /** The Grants that apply to one client and, when given, one Event. */
  applicable(client, { eventId, eventState, now } = {}) {
    const grants = this.load().filter((grant) => grant.client === client && this.isActive(grant, { eventState, now }));
    const standing = grants.filter((grant) => grant.binding === 'standing'
      && (eventId === undefined || grant.eventIds === undefined || grant.eventIds.includes(eventId)));
    const event = eventId === undefined
      ? []
      : grants.filter((grant) => grant.binding === 'event' && grant.eventId === eventId);
    return { standing, event };
  }

  /**
   * Whether the client may do `scope`, most-restrictive-wins (§8.7): the standing
   * layer and the event layer must both permit it; an event layer with no Grant
   * does not limit. Without an Event, only the standing layer is consulted.
   */
  allows(client, scope, { eventId, eventState, now } = {}) {
    const { standing, event } = this.applicable(client, { eventId, eventState, now });
    const standingOk = standing.some((grant) => grant.scope.includes(scope));
    const eventOk = event.length === 0 ? true : event.some((grant) => grant.scope.includes(scope));
    return standingOk && eventOk;
  }

  /** The strictest thresholds and the union of confirmation classes of the Grants that apply. */
  limits(client, { eventId, eventState, now } = {}) {
    const { standing, event } = this.applicable(client, { eventId, eventState, now });
    const all = [...standing, ...event];
    let maxSensitivity;
    let maxEvents;
    const confirmBefore = new Set();
    for (const grant of all) {
      const rank = SENSITIVITY_RANK[grant.thresholds?.maxSensitivity];
      if (rank !== undefined && (maxSensitivity === undefined || rank < SENSITIVITY_RANK[maxSensitivity])) {
        maxSensitivity = grant.thresholds.maxSensitivity;
      }
      if (grant.thresholds?.maxEvents !== undefined) {
        maxEvents = maxEvents === undefined ? grant.thresholds.maxEvents : Math.min(maxEvents, grant.thresholds.maxEvents);
      }
      for (const value of grant.confirmBefore ?? []) confirmBefore.add(value);
    }
    return { maxSensitivity, maxEvents, confirmBefore };
  }
}
