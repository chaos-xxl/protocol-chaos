// Tasks (§8.9) of Protocol Chaos draft 0.3: a single pending action with a time,
// kept apart from Events. A Task carries the words and a due time, not facts,
// parents or a Revision history; once promoted, the Event carries the history.
//
// Promotion is a write on the Event and the Task at once, so it lives on the
// repository (Repository.promoteTask) where a transaction can cover both.

import {
  checkMembers, fail, has, invalid, parseActor, parseCount, parseEnum, parseExpectedVersion, parseIdList, parsePartialTime,
  parseText, requireString, TASK_STATES,
} from './validate.mjs';

const clone = (value) => structuredClone(value);

const OPEN_TASK_STATES = ['open', 'done', 'dropped'];

function sourceIds(repo, input) {
  if (!has(input, 'sourceAccountIds')) return undefined;
  const ids = parseIdList(input.sourceAccountIds, 'sourceAccountIds');
  ids.forEach((id, i) => {
    if (!repo.accounts.has(id)) invalid(`sourceAccountIds[${i}] ${JSON.stringify(id)} names no Account. A Task rests on words already recorded on an Event; omit it otherwise.`);
  });
  return ids;
}

function requireTask(repo, id) {
  const task = repo.tasks.get(id);
  if (!task) fail('NOT_FOUND', `taskId ${JSON.stringify(id)} names no Task. Read them with task_list.`);
  return task;
}

function checkEvent(repo, eventId, where = 'eventId') {
  if (!repo.events.has(eventId)) fail('NOT_FOUND', `${where} ${JSON.stringify(eventId)} names no Event. Read the directory (context_pack) for the ids that exist.`);
}

export function renderTask(task) {
  const out = { id: task.id, text: task.text };
  if (task.due !== undefined) out.due = task.due;
  out.state = task.state;
  if (task.eventId !== undefined) out.eventId = task.eventId;
  if (task.promotedTo !== undefined) out.promotedTo = task.promotedTo;
  out.version = task.version;
  out.createdAt = task.createdAt;
  out.updatedAt = task.updatedAt;
  out.actor = clone(task.actor);
  if (task.sourceAccountIds !== undefined) out.sourceAccountIds = [...task.sourceAccountIds];
  return out;
}

export function taskNote(repo, input) {
  checkMembers(input, ['actor', 'text', 'due', 'eventId', 'sourceAccountIds'], 'task_note input');
  const actor = parseActor(input.actor);
  const text = parseText(input.text);
  const due = has(input, 'due') ? parsePartialTime(input.due, 'due') : undefined;
  const eventId = has(input, 'eventId') ? requireString(input.eventId, 'eventId') : undefined;
  if (eventId !== undefined) checkEvent(repo, eventId);
  const sources = sourceIds(repo, input);
  const time = repo.now();
  const task = {
    id: repo.newId('tsk'), text, state: 'open', version: 1, createdAt: time, updatedAt: time, actor: clone(actor),
  };
  if (due !== undefined) task.due = due;
  if (eventId !== undefined) task.eventId = eventId;
  if (sources !== undefined) task.sourceAccountIds = sources;
  repo.tasks.set(task.id, task);
  repo.counter += 1;
  return { task: renderTask(task) };
}

export function taskUpdate(repo, input) {
  checkMembers(input, ['taskId', 'actor', 'expectedVersion', 'text', 'due', 'state', 'eventId'], 'task_update input');
  const taskId = requireString(input.taskId, 'taskId');
  parseActor(input.actor);
  const expectedVersion = has(input, 'expectedVersion') ? parseExpectedVersion(input.expectedVersion) : undefined;
  const task = requireTask(repo, taskId);
  if (expectedVersion !== undefined && expectedVersion !== task.version) {
    fail('VERSION_CONFLICT', `expectedVersion ${expectedVersion} is not the current version of Task ${taskId} (${task.version}): another write came first. Read the Task again (task_list) and reconsider; do not resend it blindly.`);
  }
  if (task.state === 'promoted') invalid(`Task ${taskId} was promoted to Event ${task.promotedTo}; a promoted Task is not reopened. Add to that Event instead.`);
  let did = false;
  if (has(input, 'text')) { task.text = parseText(input.text); did = true; }
  if (has(input, 'due')) { task.due = parsePartialTime(input.due, 'due'); did = true; }
  if (has(input, 'state')) {
    const state = parseEnum(input.state, OPEN_TASK_STATES, 'state');
    if (state !== task.state) { task.state = state; did = true; }
  }
  if (has(input, 'eventId')) {
    const eventId = requireString(input.eventId, 'eventId');
    checkEvent(repo, eventId);
    if (eventId !== task.eventId) { task.eventId = eventId; did = true; }
  }
  if (!did) invalid('task_update changes nothing: give at least one of text, due, state and eventId.');
  task.version += 1;
  task.updatedAt = repo.now();
  repo.counter += 1;
  return { task: renderTask(task) };
}

export function taskComplete(repo, input) {
  checkMembers(input, ['taskId', 'actor', 'outcome', 'expectedVersion'], 'task_complete input');
  const taskId = requireString(input.taskId, 'taskId');
  parseActor(input.actor);
  const outcome = parseEnum(input.outcome, ['done', 'dropped'], 'outcome');
  const expectedVersion = has(input, 'expectedVersion') ? parseExpectedVersion(input.expectedVersion) : undefined;
  const task = requireTask(repo, taskId);
  if (expectedVersion !== undefined && expectedVersion !== task.version) {
    fail('VERSION_CONFLICT', `expectedVersion ${expectedVersion} is not the current version of Task ${taskId} (${task.version}): another write came first. Read the Task again (task_list).`);
  }
  if (task.state === 'done' || task.state === 'dropped') {
    if (task.state === outcome) return { task: renderTask(task) };
    invalid(`Task ${taskId} is already ${task.state}; a completed Task is not reopened. Create a new Task instead.`);
  }
  if (task.state === 'promoted') invalid(`Task ${taskId} was promoted to Event ${task.promotedTo}; complete that Event instead.`);
  task.state = outcome;
  task.version += 1;
  task.updatedAt = repo.now();
  repo.counter += 1;
  return { task: renderTask(task) };
}

export function taskList(repo, input) {
  checkMembers(input, ['state', 'eventId', 'dueBefore', 'limit'], 'task_list input');
  const state = has(input, 'state') ? parseEnum(input.state, TASK_STATES, 'state') : undefined;
  const eventId = has(input, 'eventId') ? requireString(input.eventId, 'eventId') : undefined;
  const dueBefore = has(input, 'dueBefore') ? requireString(input.dueBefore, 'dueBefore') : undefined;
  const limit = has(input, 'limit') ? parseCount(input.limit, 'limit', 1) : undefined;
  let list = [...repo.tasks.values()];
  if (state !== undefined) list = list.filter((task) => task.state === state);
  if (eventId !== undefined) list = list.filter((task) => task.eventId === eventId);
  if (dueBefore !== undefined) list = list.filter((task) => task.due !== undefined && task.due <= dueBefore);
  list.sort((a, b) => {
    if (a.due !== b.due) {
      if (a.due === undefined) return 1;
      if (b.due === undefined) return -1;
      return a.due < b.due ? -1 : 1;
    }
    return a.createdAt < b.createdAt ? -1 : a.createdAt > b.createdAt ? 1 : a.id < b.id ? -1 : 1;
  });
  if (limit !== undefined) list = list.slice(0, limit);
  return { tasks: list.map(renderTask) };
}

/** Creates a Task linked to an Event, leaving the Event unchanged (§8.9 event_demote). */
export function eventDemote(repo, input) {
  checkMembers(input, ['eventId', 'actor', 'expectedVersion', 'due', 'text'], 'event_demote input');
  const eventId = requireString(input.eventId, 'eventId');
  const actor = parseActor(input.actor);
  const expectedVersion = has(input, 'expectedVersion') ? parseExpectedVersion(input.expectedVersion) : undefined;
  const rec = repo.events.get(eventId);
  if (!rec) fail('NOT_FOUND', `eventId ${JSON.stringify(eventId)} names no Event.`);
  if (expectedVersion !== undefined && expectedVersion !== rec.doc.version) {
    fail('VERSION_CONFLICT', `expectedVersion ${expectedVersion} is not the current version of Event ${eventId} (${rec.doc.version}): another write came first. Read the Event again.`);
  }
  const fallback = rec.doc.title ?? rec.accounts[rec.accounts.length - 1]?.text;
  if (fallback === undefined) invalid(`Event ${eventId} has neither a title nor words to name the Task; pass text.`);
  const text = parseText(has(input, 'text') ? input.text : fallback, 'text');
  const due = has(input, 'due') ? parsePartialTime(input.due, 'due') : undefined;
  const time = repo.now();
  const task = {
    id: repo.newId('tsk'), text, state: 'open', eventId, version: 1, createdAt: time, updatedAt: time, actor: clone(actor),
  };
  if (due !== undefined) task.due = due;
  repo.tasks.set(task.id, task);
  repo.counter += 1;
  return { task: renderTask(task) };
}
