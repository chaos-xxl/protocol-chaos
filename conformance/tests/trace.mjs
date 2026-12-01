// Trace level: Uses (§8.8). Every response that carries content is one Use, keyed
// by the Events and references it carried, never holding the words.
export default [
  {
    id: 'trace.records', level: 'trace', ref: '§8.8', title: 'A read records one Use: client, operation, purpose, eventIds and a restore point, never words',
    async run(t) {
      if (!t.tools.has('trace_query')) t.skip('no trace_query operation');
      const event = await t.newEvent(t.unique('Trace matter'));
      await t.read(event.id);
      const result = await t.call('trace_query', { eventId: event.id });
      t.assert(Array.isArray(result.uses), 'trace_query returns {uses}');
      const use = result.uses.find((entry) => entry.eventIds?.includes(event.id) && entry.purpose === 'read');
      t.assert(use, 'a read of the Event is recorded');
      t.assert(typeof use.client === 'string' && typeof use.operation === 'string', 'client and operation');
      t.assert(typeof use.at === 'string', 'at');
      t.assert(use.restorePoint && Number.isInteger(use.restorePoint.commit) && typeof use.restorePoint.at === 'string',
        'restorePoint {commit, at}');
      t.assert(!JSON.stringify(result.uses).includes(t.unique('Trace matter')), 'the words are not in the log');
    },
  },
  {
    id: 'trace.ref', level: 'trace', ref: '§8.8', title: 'A Use names the Entities the response carried, so a reference can be asked about',
    async run(t) {
      if (!t.tools.has('trace_query') || !t.tools.has('entity_create')) t.skip('needs trace_query and entity_create');
      const entity = await t.call('entity_create', {
        actor: t.actor, kind: 'person', name: t.unique('Trace person'),
        accountText: t.unique('Words about the person'), accountSource: 'user',
      });
      const event = await t.newEvent(t.unique('Trace ref matter'));
      const current = await t.read(event.id);
      await t.record(event.id, current.event.version, t.unique('involves them'), {
        refs: [{ ref: entity.entityId }], title: t.unique('Trace ref matter title'),
      });
      await t.read(event.id);
      const result = await t.call('trace_query', { ref: entity.entityId });
      t.assert(result.uses.some((use) => use.refs?.includes(entity.entityId)), 'the use names the Entity');
    },
  },
  {
    id: 'trace.deliver.withdraw', level: 'trace', ref: '§8.8', title: 'A reported delivery is recorded, and a withdrawal is projected onto it',
    async run(t) {
      if (!t.tools.has('trace_deliver') || !t.tools.has('trace_query') || !t.tools.has('trace_withdraw')) {
        t.skip('no trace_deliver, trace_query and trace_withdraw operations');
      }
      const event = await t.newEvent(t.unique('Delivered matter'));
      const delivered = await t.call('trace_deliver', {
        actor: t.actor, eventIds: [event.id], recipient: 'another service', accountId: event.accountId,
      });
      t.assert(delivered.use && delivered.use.delivered === true, 'trace_deliver records delivered true');
      const before = await t.call('trace_query', { eventId: event.id, delivered: true });
      const use = before.uses.find((entry) => entry.id === delivered.use.id);
      t.assert(use && use.recipient === 'another service', 'the recipient is kept');
      const withdrawn = await t.call('trace_withdraw', {
        actor: t.actor, eventIds: [event.id], reason: 'the user asked to withdraw it', accountId: event.accountId,
      });
      t.assert(Number.isInteger(withdrawn.withdrawn) && withdrawn.withdrawn >= 1, 'at least one Use is withdrawn');
      const after = await t.call('trace_query', { eventId: event.id, delivered: true });
      const marked = after.uses.find((entry) => entry.id === delivered.use.id);
      t.assert(marked && typeof marked.withdrawnAt === 'string', 'the Use shows withdrawnAt');
    },
  },
  {
    id: 'trace.export', level: 'trace', ref: '§8.8', title: 'The owner exports every Use and withdrawal',
    async run(t) {
      if (!t.tools.has('trace_export')) t.skip('no trace_export operation');
      await t.newEvent('Trace export matter');
      const result = await t.call('trace_export', {});
      t.assert(Array.isArray(result.uses) && Array.isArray(result.withdrawals), 'trace_export returns {uses, withdrawals}');
    },
  },
];
