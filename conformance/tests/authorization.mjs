// Authorization level: Grants (§8.7) and their enforcement on every read and write.
// A second client on the same repository is started through context.second, so a
// server must accept the client's name on its command line (--client); otherwise
// these tests are skipped.
const readerName = (t) => t.unique('reader').toLowerCase().replace(/[^a-z0-9._-]+/gu, '-').replace(/^-+|-+$/gu, '');

async function grant(t, input) {
  const result = await t.call('grant_create', { actor: t.actor, ...input });
  t.assert(result && result.grant && typeof result.grant.id === 'string', 'grant_create returns {grant} (§8.7)');
  return result.grant;
}

async function second(t, name) {
  if (!t.second) t.skip('needs a stdio server with {tmp} and --client support');
  try {
    return await t.second(name);
  } catch (error) {
    t.skip(`the server could not start a second client: ${error.message}`);
  }
}

export default [
  {
    id: 'authorization.grant.crud', level: 'authorization', ref: '§8.7',
    title: 'A Grant lists its client, binding, scopes and limits; it can be listed and revoked',
    async run(t) {
      if (!t.tools.has('grant_create') || !t.tools.has('grant_list') || !t.tools.has('grant_revoke')) t.skip('no grant operations');
      const event = await t.newEvent('Grant words');
      const client = readerName(t);
      const created = await grant(t, {
        client, binding: 'standing', scope: ['read'], confirmBefore: ['write.facts'],
        validity: { until: '2099-01-01T00:00:00.000Z' },
      });
      t.equal(created.client, client, 'client');
      t.equal(created.binding, 'standing', 'binding');
      t.equal(created.scope, ['read'], 'scope');
      t.equal(created.state, 'active', 'state');
      t.equal(created.implicit, false, 'a Grant the owner wrote is not implicit');
      t.equal(created.validity, { until: '2099-01-01T00:00:00.000Z' }, 'validity');
      const listed = await t.call('grant_list', { client });
      t.assert(listed.grants.some((entry) => entry.id === created.id), 'grant_list lists it');
      const revoked = await t.call('grant_revoke', { grantId: created.id, actor: t.actor, accountId: event.accountId });
      t.equal(revoked.grant.state, 'revoked', 'grant_revoke sets state revoked');
      t.assert(typeof revoked.grant.revokedAt === 'string', 'and records when');
      const after = await t.call('grant_list', { client, state: 'revoked' });
      t.assert(after.grants.some((entry) => entry.id === created.id), 'the revoked Grant is still listed');
    },
  },
  {
    id: 'authorization.read.denied', level: 'authorization', ref: '§8.7',
    title: 'Without a Grant a client reads nothing; with read it reads; a revocation takes effect at once',
    async run(t) {
      if (!t.tools.has('grant_create') || !t.tools.has('grant_list')) t.skip('no grant operations');
      const event = await t.newEvent('Guarded matter');
      const client = readerName(t);
      const side = await second(t, client);
      try {
        await side.fails('NOT_FOUND', () => side.read(event.id), 'a client with no Grant');
        const directory = await side.call('context_pack', {});
        t.assert(Array.isArray(directory.events) && directory.events.length === 0, 'the directory hides every Event from a client with no Grant');
        const created = await grant(t, { client, binding: 'standing', scope: ['read'] });
        const seen = await side.read(event.id);
        t.equal(seen.event.id, event.id, 'the Event is readable once the Grant exists');
        const listed = await side.call('context_pack', {});
        t.assert(listed.events.some((entry) => entry.id === event.id), 'and appears in the directory');
        await t.call('grant_revoke', { grantId: created.id, actor: t.actor, accountId: event.accountId });
        await side.fails('NOT_FOUND', () => side.read(event.id), 'after the Grant is revoked');
      } finally {
        await side.close();
      }
    },
  },
  {
    id: 'authorization.write.denied', level: 'authorization', ref: '§8.7',
    title: 'A read-only Grant cannot write; a later write Grant adds the permission',
    async run(t) {
      if (!t.tools.has('grant_create')) t.skip('no grant operations');
      const event = await t.newEvent('Write guarded');
      const client = readerName(t);
      const side = await second(t, client);
      try {
        await grant(t, { client, binding: 'standing', scope: ['read'] });
        await side.fails('NOT_AUTHORIZED', () => side.note(t.unique('not allowed'), { eventId: event.id }), 'a write under a read-only Grant');
        const writeGrant = await grant(t, { client, binding: 'standing', scope: ['read', 'write'] });
        const receipt = await side.note(t.unique('allowed words'), { eventId: event.id });
        t.assert(receipt.eventId === event.id, 'the write succeeds once the Grant permits it');
        await t.call('grant_revoke', { grantId: writeGrant.id, actor: t.actor, accountId: event.accountId });
      } finally {
        await side.close();
      }
    },
  },
  {
    id: 'authorization.confirm', level: 'authorization', ref: '§8.7', title: 'A change in confirmBefore needs a user-sourced Account',
    async run(t) {
      if (!t.tools.has('grant_create')) t.skip('no grant operations');
      const event = await t.newEvent('Confirmed change');
      const client = readerName(t);
      const side = await second(t, client);
      try {
        await grant(t, { client, binding: 'standing', scope: ['read', 'write'], confirmBefore: ['write.facts'] });
        const current = await side.read(event.id);
        await side.fails('CONFIRMATION_REQUIRED', () => side.record(event.id, current.event.version, t.unique('an inference'), { facts: { goal: 'inferred' } }, { accountSource: 'agent_response' }), 'facts without the user\'s words');
        const accepted = await side.record(event.id, current.event.version, t.unique('an inference'), { facts: { goal: 'inferred' } }, {
          accountSource: 'agent_response', confirmationAccountId: event.accountId,
        });
        t.assert(accepted.eventId === event.id, 'with a user-sourced Account it succeeds');
      } finally {
        await side.close();
      }
    },
  },
  {
    id: 'authorization.eventIds', level: 'authorization', ref: '§8.7', title: 'A standing Grant limited to eventIds permits only those Events',
    async run(t) {
      if (!t.tools.has('grant_create')) t.skip('no grant operations');
      const allowed = await t.newEvent('Allowed matter');
      const hidden = await t.newEvent('Hidden matter');
      const client = readerName(t);
      const side = await second(t, client);
      try {
        await grant(t, { client, binding: 'standing', scope: ['read'], eventIds: [allowed.id] });
        t.equal((await side.read(allowed.id)).event.id, allowed.id, 'the listed Event is readable');
        await side.fails('NOT_FOUND', () => side.read(hidden.id), 'another Event is not');
        const directory = await side.call('context_pack', {});
        const ids = directory.events.map((entry) => entry.id);
        t.assert(ids.includes(allowed.id) && !ids.includes(hidden.id), 'the directory lists only the permitted Event');
      } finally {
        await side.close();
      }
    },
  },
  {
    id: 'authorization.admin', level: 'authorization', ref: '§8.7', title: 'Only a client with the admin scope creates or revokes Grants',
    async run(t) {
      if (!t.tools.has('grant_create')) t.skip('no grant operations');
      const event = await t.newEvent('Admin guarded');
      const client = readerName(t);
      const side = await second(t, client);
      try {
        await grant(t, { client, binding: 'standing', scope: ['read'] });
        await side.fails('NOT_AUTHORIZED', () => side.call('grant_create', {
          actor: side.actor, client: readerName(t), binding: 'standing', scope: ['read'],
        }), 'grant_create without admin');
        const adminGrant = await grant(t, { client, binding: 'standing', scope: ['read', 'admin'] });
        const made = await side.call('grant_create', {
          actor: side.actor, client: readerName(t), binding: 'standing', scope: ['read'],
        });
        t.assert(typeof made.grant.id === 'string', 'grant_create with admin');
        await side.call('grant_revoke', { grantId: made.grant.id, actor: side.actor, accountId: event.accountId });
        await t.call('grant_revoke', { grantId: adminGrant.id, actor: t.actor, accountId: event.accountId });
      } finally {
        await side.close();
      }
    },
  },

  {
    id: 'authorization.thresholds', level: 'authorization', ref: '§8.7',
    title: 'maxEvents cuts a list and drops next; maxSensitivity keeps a Statement from being sent',
    async run(t) {
      if (!t.tools.has('grant_create')) t.skip('no grant operations');
      for (let index = 0; index < 3; index += 1) await t.newEvent(`Threshold matter ${index}`);
      const event = await t.newEvent('Threshold holder');
      const client = readerName(t);
      const side = await second(t, client);
      try {
        await grant(t, { client, binding: 'standing', scope: ['read'], thresholds: { maxEvents: 2 } });
        const directory = await side.call('context_pack', {});
        t.assert(Array.isArray(directory.events), 'the directory is still a list');
        t.assert(directory.events.length <= 2, `at most two entries, got ${directory.events.length}`);
        t.equal(directory.next, undefined, 'a cut list carries no next');
        const search = await side.call('event_search', { query: 'Threshold' });
        t.assert(search.events.length <= 2, 'the search is cut too');
      } finally {
        await side.close();
      }
      if (!t.tools.has('entity_create')) return;
      const created = await t.call('entity_create', {
        actor: t.actor, kind: 'person', name: t.unique('Sensitive person'), accountText: t.unique('Words about them'),
        accountSource: 'user', statements: [{ text: t.unique('A private fact'), topic: 'health', sensitivity: 'private' }],
      });
      const other = readerName(t);
      const limited = await second(t, other);
      try {
        await grant(t, { client: other, binding: 'standing', scope: ['read'], thresholds: { maxSensitivity: 'normal' } });
        const read = await limited.call('entity_get', { entityId: created.entityId });
        t.assert(Array.isArray(read.statements), 'entity_get returns statements');
        t.assert(!read.statements.some((statement) => statement.sensitivity === 'private'),
          'a Statement above maxSensitivity is not sent');
      } finally {
        await limited.close();
      }
      void event;
    },
  },
];
