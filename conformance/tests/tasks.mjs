// Tasks level: a single pending action with a time, kept apart from Events (§8.9).
export default [
  {
    id: 'tasks.crud', level: 'tasks', ref: '§8.9', title: 'A Task is created, listed, changed and completed, with a version per write',
    async run(t) {
      if (!t.tools.has('task_note')) t.skip('no task operations');
      const text = t.unique('Renew the passport');
      const created = await t.call('task_note', { actor: t.actor, text, due: '2027-03-01' });
      const task = created.task;
      t.equal(task.text, text, 'text is kept');
      t.equal(task.state, 'open', 'a new Task is open');
      t.equal(task.version, 1, 'version 1');
      t.equal(task.due, '2027-03-01', 'due');
      const listed = await t.call('task_list', { state: 'open' });
      t.assert(listed.tasks.some((entry) => entry.id === task.id), 'task_list lists it');
      const changed = await t.call('task_update', {
        taskId: task.id, actor: t.actor, expectedVersion: 1, text: t.unique('Renew the passport early'),
      });
      t.equal(changed.task.version, 2, 'a change adds one to the version');
      const done = await t.call('task_complete', { taskId: task.id, actor: t.actor, outcome: 'done' });
      t.equal(done.task.state, 'done', 'task_complete marks it done');
      const again = await t.call('task_complete', { taskId: task.id, actor: t.actor, outcome: 'done' });
      t.equal(again.task.version, done.task.version, 'completing it again changes nothing');
      await t.fails('VALIDATION_ERROR', () => t.call('task_complete', { taskId: task.id, actor: t.actor, outcome: 'dropped' }), 'a completed Task is not reopened');
    },
  },
  {
    id: 'tasks.promote', level: 'tasks', ref: '§8.9', title: 'Promoting a Task creates the Event and marks the Task in one step',
    async run(t) {
      if (!t.tools.has('task_promote')) t.skip('no task_promote operation');
      const text = t.unique('Plan the move');
      const created = await t.call('task_note', { actor: t.actor, text });
      const promoted = await t.call('task_promote', {
        taskId: created.task.id, actor: t.actor, expectedTaskVersion: 1,
        title: t.unique('Moving house'), set: { facts: { goal: 'Move before the summer.' } },
      });
      t.equal(promoted.task.state, 'promoted', 'the Task is promoted');
      t.equal(promoted.task.promotedTo, promoted.eventId, 'and names the Event');
      t.assert(typeof promoted.accountId === 'string' && Number.isInteger(promoted.version), 'the Event receipt');
      const read = await t.read(promoted.eventId);
      t.equal(read.event.facts.goal, 'Move before the summer.', 'the Event carries the fields');
      t.equal(read.accounts[0].text, text, "the Event's words are the Task's");
      await t.fails('VALIDATION_ERROR', () => t.call('task_update', { taskId: created.task.id, actor: t.actor, expectedVersion: promoted.task.version, text: 'x' }), 'a promoted Task is not changed');
    },
  },
  {
    id: 'tasks.demote', level: 'tasks', ref: '§8.9', title: 'Demoting creates a linked Task and leaves the Event unchanged',
    async run(t) {
      if (!t.tools.has('event_demote')) t.skip('no event_demote operation');
      const event = await t.newEvent(t.unique('A matter that shrank'));
      const demoted = await t.call('event_demote', {
        eventId: event.id, actor: t.actor, expectedVersion: event.version, due: '2027-04-01',
      });
      t.equal(demoted.task.eventId, event.id, 'the Task names the Event');
      t.equal(demoted.task.state, 'open', 'the Task is open');
      const read = await t.read(event.id);
      t.equal(read.event.version, event.version, 'the Event is unchanged');
      const listed = await t.call('task_list', { eventId: event.id });
      t.assert(listed.tasks.some((entry) => entry.id === demoted.task.id), 'task_list finds it by Event');
    },
  },
];
