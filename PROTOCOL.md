# Protocol Chaos — Specification (draft 0.3)

> **Status: draft 0.3, November 2026.** This document is normative: where an implementation disagrees with it, the implementation is wrong, or a change to this document has to be proposed. Drafts carry no compatibility promise. Draft 0.1 was implemented by the `protocol-chaos` package up to 0.1.0-alpha.11 and draft 0.2 up to 0.2.8; Appendix A lists what changed since 0.1, Appendix B since 0.2. Conformance tests for this draft are in [`conformance/`](conformance/README.md).

The key words "MUST", "MUST NOT", "REQUIRED", "SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY" and "OPTIONAL" in this document are to be interpreted as described in RFC 2119 and RFC 8174 when, and only when, they appear in capitals.

## 1. What this is

People tell their AI assistants about trips, renovations, job searches, purchases and ambitions. Each looks like a one-off. Most are not: a trip belongs to a wish to see more of the world, a camera serves a hobby, a move touches the whole family. Protocol Chaos keeps these matters, called **Events**, in one repository that the user holds, so that any assistant can read them, add to them and connect them, and so that they outlast any one assistant.

The protocol standardises the envelope, not the content:

- what an Event is, and how it is identified;
- how the user's words are kept, and how what an agent infers is told apart from them;
- how an Event is connected to larger ones and to the people, places and things it involves, and how strongly;
- how writers change Events without overwriting one another, and how every change is recorded;
- how each client is allowed to read and write, and how the owner takes that back;
- what each client used, kept by reference, so that the owner can ask what was done with it;
- how a single pending action is kept apart from a matter, and when it becomes one;
- how a repository is exported and moved.

What an Event says is natural language. How a client finds the Events a conversation is about, how it ranks and presents them, and when it tidies them up, are the client's choice (§10).

An Event is not a task. A task is one piece of work an agent does and then forgets, such as converting a file. An Event is something in the user's life with a state and a history. It may happen only once, like one trip, and still be connected to others. A **Task** (§8.9) is a single pending action with a time, kept apart from Events until the user's words make it a matter.

### 1.1 Not covered yet

Deletion; Events shared by several people; automatic recognition of the same person across applications (a writer may record the assertion, §6.5, but no server matches on its own); deleting or forgetting what was used (§8.8 records use, it does not remove content); conditions that a grant cannot check (a physical condition in §8.7). See §13.

## 2. Terms

| Term | Meaning |
|---|---|
| Repository | The store of one user's Events and, optionally, Entities, Tasks and use records. |
| Owner, user | The one person the repository belongs to. |
| Agent, client, writer | Software that calls the operations on the user's behalf, such as an AI assistant. A writer writes; it never owns. |
| Actor | `{kind, id, label?}`: who performed a write (§4.1). |
| Event | A matter of the user's, with a state, a version and a history (§4). |
| Account | An immutable text an Event rests on, usually the user's own words (§4.4). |
| Fact | One of three natural-language values of an Event: `goal`, `constraint`, `plan` (§4.5). |
| Parent | A larger Event that an Event is part of, with a strength (§4.7). |
| Revision | An immutable record of one change to an Event (§4.8). |
| Entity | One specific person, animal, thing or place the user refers to (§6). |
| Statement | One natural-language fact about an Entity (§6.2). |
| Link | An assertion that two Entities are the same one (§6.5). |
| Grant | The owner's permission for one client: what it may read, write, deliver, export or administer, and until when (§8.7). |
| Use | One record of a response that carried content: the client, the Events and references, the commit (§8.8). |
| Task | A single pending action with a time, kept apart from Events (§8.9). |
| Directory | A brief list of every Event, from which a client decides what to read (§8.1). |

## 3. Principles

These hold for every server and every writer.

1. **Sparse is normal.** An Event may hold nothing but one Account. Servers MUST NOT reject a write for being incomplete beyond the shapes this document defines.
2. **Words are kept verbatim.** An Account keeps the words it was given, trimmed and otherwise unchanged, and is never edited or removed. Writers MUST pass the user's actual words, never a summary or a third-person paraphrase such as "The user confirmed…". When a message covers several Events, a writer passes the part about this Event, still in the user's words. Interpretation belongs in the fields.
3. **The user's words win.** What a writer adds itself, an inference or something it knows from elsewhere, MUST be marked as such together with its basis: inside the fact text for Events ("Inferred: walks start in Lisbon (basis: Alex lives there)"), and in `basis` for Statements (§6.2). When the user contradicts an inference, writers MUST rewrite the value without it.
4. **Every change is recorded.** Every change to an Event is a Revision that names its writer and the Accounts it rests on (§4.8). A change is reversed by a later write, recorded in the same way.
5. **Servers do not reorganise.** Servers MUST NOT merge, split, delete or re-link Events on their own, and MUST NOT turn a Task into an Event or an Event into a Task. Two Events about the same matter stay two until a writer, acting on the user's words, links them or closes one.
6. **Writers name themselves.** A writer MUST give its own identity as `actor` and MUST NOT write as the owner or as another writer. Every Event belongs to the owner, whoever wrote it.
7. **Clients decide what to send.** A client decides on its own side what it needs from the repository, and sends only that (§10).
8. **The owner grants, the client obeys.** A client may do only what an active Grant permits (§8.7). A grant is always revocable, and the absence of a grant permits nothing. A client never grants itself anything.
9. **What was used is recorded.** Every response that carries content is a Use that names the client, the Events and references it carried, and the commit it was read at (§8.8). A Use never holds the words.
10. **A pending action is not a matter.** A Task stays a Task until the user's words make it a matter; a writer promotes or demotes it, and a server never does (§8.9).

## 4. Events

### 4.1 Identifiers and actors

Ids are opaque strings generated by the server, unique within the repository; none is `current_user` (§6.1). The prefixes `evt_` (Event), `acc_` (Account), `rev_` (Revision), `ent_` (Entity), `stm_` (Statement), `grt_` (Grant), `use_` (Use), `tsk_` (Task) and `lnk_` (Link) are RECOMMENDED. Clients MUST NOT parse ids.

A client MUST NOT supply an id. Creating while offline is not part of this draft: an Event exists only once the server has created it (§5.2).

An **actor** is `{kind, id, label?}`. `kind` is `user`, `agent`, `authorized_external` or `system`; `id` is a non-blank string; `label` is optional display text. The actor says who wrote something into the repository; whose words they are is the Account's `source` (§4.4).

Timestamps are RFC 3339 date-times in UTC, written with `Z`, for example `2026-03-14T09:30:00.000Z`. With dates only, they are `YYYY`, `YYYY-MM` or `YYYY-MM-DD`, and cover their whole period in UTC. A timestamp a writer supplies is kept as written.

Lengths count Unicode code points. Every string this document defines, such as a name, a kind or a fact, is not blank; `metadata` may hold any JSON values. Values are kept as given: only the texts of Accounts and Entity accounts, and aliases, are trimmed.

### 4.2 The Event document

```json
{
  "id": "evt_0001",
  "version": 6,
  "createdAt": "2026-03-14T09:30:00.000Z",
  "updatedAt": "2026-03-21T18:02:11.000Z",
  "title": "Learn street photography",
  "state": "active",
  "progress": { "text": "First photo walk done", "timestamp": "2026-03-21T18:02:11.000Z" },
  "facts": { "goal": "Get good at street photography.", "constraint": "Only at weekends." },
  "refs": [{ "criteria": "the old town" }, { "ref": "ent_0002" }],
  "parents": [{ "eventId": "evt_0042", "strength": "normal" }],
  "metadata": { "dev.example/source": "import" }
}
```

| Field | Type | Meaning |
|---|---|---|
| `id` | string | Set by the server. |
| `version` | integer ≥ 1 | The number of its Revisions (§4.8, §5.2). An Event started with words is at version 2: `event.created`, then `account.added`. |
| `createdAt`, `updatedAt` | timestamp | `updatedAt` changes with every Revision. |
| `title` | string, optional | 1 to 80 characters, not blank: a name that identifies the Event on its own (§7). |
| `state` | enum | §4.3. Always present; it cannot be removed. |
| `progress` | object, optional | Where the Event stands now: `{text, timestamp}`. `text` is not blank. `timestamp` is when it stood so: a writer folding in earlier words passes their time; when a writer omits it, the server sets the time of the write. |
| `facts` | object, optional | `goal`, `constraint` and `plan`, each optional (§4.5). Absent when no fact is set. |
| `refs` | array, optional | The people, places and things it involves (§4.6). Absent rather than empty. |
| `parents` | array | Entries of `{eventId, strength?, note?}` (§4.7); empty when there are none. |
| `metadata` | object, optional | Extension data: string keys, which SHOULD be namespaced (`dev.example/flag`), to JSON values. Absent rather than empty. |

Optional fields appear only when set. A write that supplies any other field, or an unknown member inside one of these, MUST fail with `VALIDATION_ERROR`.

### 4.3 States

| `state` | Meaning |
|---|---|
| `emerging` | Recorded, not yet clearly pursued. Every Event starts here. |
| `active` | Being pursued. |
| `waiting` | Waiting on someone or something. |
| `dormant` | Open but untouched. Dormant is not finished. |
| `done` | Finished. |
| `cancelled` | Given up, or not going to happen. |

`done` and `cancelled` are closed; the other four are open. Setting an open state reopens a closed Event. Writers SHOULD set `active` when the user is pursuing an Event, rather than leaving it `emerging`.

Only a writer moves an Event between states. A server MUST NOT change a state on its own, including moving an Event to `dormant`; a writer that does MUST rest the change on the Accounts that support it, and a `system` actor MUST NOT do it.

### 4.4 Accounts

| Field | Type | Meaning |
|---|---|---|
| `id` | string | |
| `eventId` | string | The Event it belongs to. |
| `text` | string, not blank | The words, trimmed and otherwise as received. |
| `source` | enum | Whose words they are: `user` (the user's own), `agent_response` (the writer's own sentence, such as an inference it records) or `authorized_external` (relayed from an application the user authorized). |
| `via` | string, optional | Where the words came from when they were not said in this conversation, for example `example-export`. |
| `actor` | actor | Who wrote them into the repository. |
| `createdAt` | timestamp | |

Accounts are only appended. A server MAY return an existing Account of the same Event instead of appending one whose text, source and actor id are identical.

### 4.5 Facts

| Key | Holds |
|---|---|
| `goal` | What the Event is meant to achieve, including what would count as done. |
| `constraint` | Conditions it must meet: limits, deadlines, budgets, wishes and preferences, even when a wish is about a place or a time. |
| `plan` | The arrangement as currently decided: when, where, how, which option. |

Each value is natural-language text that is clear on its own, a sentence or a paragraph, never an object or a list. Servers MUST reject any other key, and any value that is not a non-blank string, with `VALIDATION_ERROR`; the message SHOULD say where the information belongs instead.

### 4.6 Refs

Each entry of `refs` has exactly one member:

- `criteria`: a description in the user's terms, such as "the old town" or "my sister";
- `ref`: the id of an existing Entity (§6).

Any other shape, or a `ref` that names no Entity, fails with `VALIDATION_ERROR`. A ref MUST NOT name the owner, and one that does fails with `VALIDATION_ERROR`: every Event already belongs to the user, and such a ref would make every Event look related. A server without the Entities level (§12) MUST reject `ref` entries.

### 4.7 Parents

An Event MAY have several parents, so Events form overlapping trees: the parent links form a directed acyclic graph. `parents` is a set of entries `{eventId, strength?, note?}`; its order carries no meaning.

- `strength` is `strong`, `normal` or `weak`, and is `normal` when omitted. `note` is optional natural-language text on why the link is there.
  - `strong`: the parent would not be what it is without this child, or the child is a major step toward it.
  - `normal`: the child is plainly part of the parent.
  - `weak`: the child is related to the parent and kept for context, but is not part of it.
- A link is added, changed and removed only by the operations of §8.1, each grounded on at least one Account of the child or of the parent; no Account, or an Account of any other Event, fails with `VALIDATION_ERROR`.
- Servers MUST reject a link from an Event to itself, or one that would close a cycle, with `PART_OF_CYCLE`.
- Adding a link that does not exist creates it with the given strength and note. Adding a link that exists with the same strength and note changes nothing; with a different strength or note it changes them and records a `parent.changed` Revision. Removing a link that does not exist fails with `NOT_FOUND`.
- A link belongs to the child: it changes the child's version and Revisions, not the parent's.
- A server MUST keep the strength and note as written and return them unchanged. An omitted `strength` or `note` leaves the stored one as it is, so changing only the strength keeps the note; `note: null` removes the note. Strength is the writer's judgement, not a number the server computes, and the protocol does not decide between `strong` and `normal` for a given case: what the user says about the link, and the writer's reading of it, do. It is not a Statement's confidence, which does not exist (§6.2).

Two Events are connected when one is the parent of the other, when they share a parent, or when their refs name the same Entity or Entities that a Link joins (§6.5).

Draft 0.2 stored parents as ids. An import of a draft 0.2 export turns each id into `{eventId, strength: "normal"}` (§8.6).

### 4.8 Revisions

```json
{ "id": "rev_0006", "targetEventId": "evt_0001", "type": "field.changed",
  "payload": { "field": "facts.plan", "before": null, "after": "Saturday-morning photo walks in the old town, with Sam." },
  "actor": { "kind": "agent", "id": "laptop" }, "sourceAccountIds": ["acc_0005"],
  "occurredAt": "2026-03-21T18:02:11.000Z", "baseVersion": 5, "newVersion": 6 }
```

| `type` | `payload` |
|---|---|
| `event.created` | `{}`. Fields set in the same call follow as their own Revisions. |
| `account.added` | `{accountId}` |
| `field.changed` | `{field, before, after}`. `field` is `title`, `state`, `progress`, `facts.goal`, `facts.constraint`, `facts.plan`, `refs` or `metadata`; `before` and `after` are whole values, `null` when absent. |
| `parent.added`, `parent.removed` | `{parentEventId}`, with `strength` and `note` when given. `parent.removed` carries only `parentEventId`, even when the link had a strength: a server that must restore it on undo keeps it itself, and a moved repository restores `normal`. |
| `parent.changed` | `{parentEventId, before: {strength, note?}, after: {strength, note?}}`. |
| `revision.reverted` | `{revisionId}`: only with the Undo level (§8.4). |

Each Revision records one change. `sourceAccountIds` are the Accounts it rests on: empty for `event.created` and `revision.reverted`, the new Account for `account.added`, and the call's Accounts for the others. `newVersion` is `baseVersion + 1`. Revisions are immutable, apart from `revertedByRevisionId` (§8.4), and are listed in commit order.

One call can produce several Revisions. They are committed in this order: `event.created`, `account.added`, `parent.added`, `parent.changed`, and then the `field.changed` Revisions in the order `title`, `state`, `progress`, `facts.goal`, `facts.constraint`, `facts.plan`, `refs`, `metadata`.

## 5. Writing

### 5.1 Atomicity and concurrency

Each operation is atomic: everything it changes is committed, or nothing is. A rejected call leaves no Account and no Revision behind. Servers MUST serialise the writes to a repository and MUST NOT let one writer overwrite what another has committed. Reads observe committed state. A server MUST NOT merge two writers' values into one: where a writer changes a field based on a value it read, it passes `expectedVersion` (§5.2).

### 5.2 Versions

- Every Revision adds one to the Event's version. A call that changes nothing leaves it unchanged.
- The writes that can overwrite something take `expectedVersion`, an integer: `event_record_expression`, `event_add_parent`, `event_remove_parent`, `task_update`, `event_demote` and `entity_record`; `task_promote` takes `expectedTaskVersion`, the Task's version. When it is supplied, the server MUST compare it with the current version before changing anything, even if the call would change nothing, and fail with `VERSION_CONFLICT` on a mismatch. A local server MAY treat it as optional; a remote server MUST require it (§9.2).
- On `VERSION_CONFLICT` a writer MUST read the Event or Entity again and reconsider its change. It MUST NOT resend the same change blindly.
- `event_note` overwrites nothing, because it sets a title only where there is none and a parent only on a new Event, and so takes no version.
- `progress` is one register. The protocol does not choose between two values written at the same time and a server MUST NOT merge them: the later writer reads again and writes a complete value, or gives up. This is how concurrent writers settle a matter's progress.
- A repository also has a **repository version**: an opaque string that changes whenever anything in the repository changes, so that a client can tell whether what it cached is still current (§8.1). It is not accepted as `expectedVersion`.
- A repository also has a **commit**: a non-negative integer that increases by one with every committed content write, once per call rather than once per Revision. Unlike the repository version it survives restarts and moves, so a Use can name the state it was read at (§8.8). Writing a Use does not move it.
- Ids are issued by the server (§4.1). A client never creates an Event offline; there is no client-supplied id to reconcile.

### 5.3 Replacing and removing fields

A write replaces each field it supplies as a whole, so a writer MUST supply the complete current content and carry over what still holds: a new `plan` replaces the old one, and a new `refs` list replaces the old list. Fields that are not supplied are unchanged. Supplying `null` removes a field, and so does an empty `refs` list or `metadata` object; `facts: null` removes every fact. `state` cannot be removed. Writing the stored value again changes nothing.

### 5.4 Errors

A failure is `{code, message}`. Messages are written for agents and say how to fix the call. They can quote user input, so servers MUST NOT log them.

| Code | When |
|---|---|
| `VALIDATION_ERROR` | The input breaks a rule of this document. This includes unknown members, and ids inside the input that name nothing of the right kind, such as an Account of another Event or a Statement of another Entity. |
| `NOT_FOUND` | The Event, Entity, Revision, Task, Grant or Link that an operation reads or changes does not exist, including a parent named by `parentEventId`. A server at the Authorization level also returns it for an Event the client may not read, so that a title or an id does not confirm that the Event exists. |
| `VERSION_CONFLICT` | `expectedVersion` is not the current version. |
| `VERSION_REQUIRED` | A remote write that needs `expectedVersion` has none (§9.2). |
| `ACTOR_MISMATCH` | A remote write names an actor other than the authenticated client (§9.2). |
| `PART_OF_CYCLE` | A parent link would join an Event to itself or close a cycle. |
| `REVISION_NOT_REVERSIBLE` | An undo that is not allowed (§8.4). |
| `USER_WORDS_PROTECTED`, `USER_CONFIRMATION_REQUIRED` | The Entity rules of §6.3. |
| `NOT_AUTHORIZED` | No active Grant permits the action (§8.7). |
| `CONFIRMATION_REQUIRED` | The Grant requires the user's confirmation for the action, and the call did not rest on a user-sourced Account (§8.7). |
| `REPOSITORY_BUSY` | The server could not take the write now. Nothing changed; retry later. |
| `REPOSITORY_NOT_EMPTY` | An import into a repository that already holds data (§8.6). |
| `INTERNAL_ERROR` | Anything else. |

When a call breaks several rules, the server reports one of them; which one is its choice. Servers MAY define further codes; clients treat an unknown code as a failure.

## 6. Entities

This section applies to servers at the Entities level (§12).

### 6.1 Entities and their Accounts

| Field | Type | Meaning |
|---|---|---|
| `id` | string | Set by the server. |
| `kind` | string | `person`, `animal`, `thing` or `place`. Other values are kept as written, and readers MUST NOT reject an Entity because of its kind. |
| `name` | string | What the user calls it. |
| `aliases` | array of strings | Other names, empty when there are none. Each is trimmed; a blank alias, a repeated one, or one equal to `name`, compared ignoring case, fails with `VALIDATION_ERROR`. |
| `owner` | boolean | `true` only for the user's own Entity. At most one Entity is the owner: creating a second fails with `VALIDATION_ERROR`. |
| `mergedInto` | string, optional | The Entity this one is merged into (§6.5). Absent when it stands alone. |
| `version` | integer ≥ 1 | 1 at creation, then one more per write. |
| `createdAt`, `updatedAt` | timestamp | |

Everything known about an Entity is a Statement. Every Entity write appends exactly one **Entity account**, shaped like an Account (§4.4) with `entityId` instead of `eventId`, and records an **Entity revision** `{id, targetEntityId, type, payload, actor, sourceAccountIds, occurredAt, baseVersion, newVersion}` with `type` `entity.created`, `entity.recorded`, `entity.merged` or `entity.unmerged`, kept for audit. `sourceAccountIds` names the write's Entity account; `payload` is an object of the server's choosing that describes the write, and an import accepts any object there. In every Entity operation the id `current_user` refers to the owner Entity; before an owner exists it fails with `NOT_FOUND`.

### 6.2 Statements

| Field | Type | Meaning |
|---|---|---|
| `id` | string | Set by the server. |
| `entityId` | string | |
| `text` | string, 1 to 200 characters | One fact, in natural language, with absolute dates. |
| `topic` | string | One of `identity`, `home`, `family`, `work`, `skills`, `education`, `personality`, `beliefs`, `preferences`, `interests`, `taste`, `food`, `habits`, `health`, `finance`, `accounts`, `relationship`, `details`; other topics are accepted. `accounts` holds identifiers such as handles. |
| `evidence` | array, at least one | Ids of Entity accounts of the same Entity. |
| `basis` | string, optional | Present only when the Statement is an inference: what it rests on. |
| `saidAt`, `validFrom`, `validTo` | partial time, optional | When it was said, if not now; when it holds. A partial time is `YYYY`, `YYYY-MM`, `YYYY-MM-DD` or an RFC 3339 date-time, and covers its whole period in UTC: `validTo: "2020"` has passed from `2021-01-01T00:00:00Z`. |
| `status` | enum | `current`, `outdated` or `disputed`. A `current` Statement whose `validTo` has passed reads as `outdated`: it is returned with that status. |
| `reason` | string, optional | Why the status changed. |
| `supersedes`, `conflictsWith` | arrays, optional | Statements this one replaces, and Statements it contradicts. |
| `sensitivity` | enum | `normal` (default), `private` or `sensitive`. |
| `inSummary` | boolean | Whether it belongs in the Entity's summary. Default `false`. |
| `actor` | actor | Who wrote it. |
| `createdAt`, `updatedAt` | timestamp | |

A Statement carries no confidence: what is known is kept as said, and what conflicts is marked `disputed` (§6.3), never scored.

Saying the same thing again is more evidence, not a second fact: a server SHOULD add the new Entity account to the evidence of an existing Statement of the same Entity and topic, not reading as `outdated`, whose text is the same, rather than create another. How loosely texts count as the same is the server's choice, except that for the topic `accounts` they are compared exactly, because in a handle the punctuation and case are the name.

The **summary** of an Entity is its Statements that have `inSummary: true`, read as `current` and are not `sensitive`. Servers SHOULD keep summaries short enough to load into every conversation, and MUST NOT include `sensitive` Statements.

### 6.3 Protecting the user's words

A Statement rests on the user's words when any of its evidence has source `user`.

- A write whose own Entity account is not `user`-sourced, whether `agent_response` or `authorized_external`, MUST NOT supersede such a Statement or change its status; it fails with `USER_WORDS_PROTECTED`. The writer adds its own version with `conflictsWith` instead. Its `reason`, `sensitivity` and `inSummary` can still be changed.
- A Statement added with `conflictsWith` is `disputed`. Each Statement it names gains a back-link: the new Statement's id in its own `conflictsWith`. A named Statement that reads as `current` and does not rest on the user's words also becomes `disputed`.
- Changing a `disputed` Statement to `current` requires a `user`-sourced write; otherwise it fails with `USER_CONFIRMATION_REQUIRED`, also when the Statement rests on the user's words.
- `supersedes` marks the replaced Statements `outdated`.

### 6.4 When to create an Entity

A writer SHOULD create an Entity only when all three hold: it is one specific individual, not a category; it recurs across Events or applications and needs to be recognised as the same one; and there is user-specific information to accumulate about it. Otherwise it uses a `criteria` ref. What progresses and ends is an Event; who someone is, and how things stand with them, is a Statement: "wants to adopt a second dog in 2027" is an Event, "has a dog called Biscuit" a Statement.

### 6.5 Linking two Entities

Two Entities may be the same one, for example the same person recognised by two applications. One application must not silently decide for the others, so the assertion is a record of its own:

```json
{ "id": "lnk_0001", "from": "ent_0002", "to": "ent_0007",
  "claimedBy": { "kind": "agent", "id": "laptop" }, "basis": "Both are Sam's Instagram account",
  "state": "asserted", "createdAt": "2026-03-21T18:05:00.000Z", "version": 1 }
```

- `from` and `to` name two existing Entities and are different. `basis` is natural-language text saying why. `claimedBy` is the client actor.
- `state` is `asserted`, `merged` or `withdrawn`.
- Only a `user`-sourced decision, through `entity_link_decide` (§8.5), moves a Link to `merged` or `withdrawn`. A writer MUST NOT merge on its own; it may only assert.
- A `merged` Link merges `from` into `to`: the server sets `mergedInto` on `from`, records an `entity.merged` Entity revision, and readers treat `from` as `to`. `entity_get` on either returns the canonical Entity, following a chain of `mergedInto` to its end, with `mergedFrom` listing the ids that resolve to it. A cycle fails with `VALIDATION_ERROR`. Nothing is deleted: the Statements of both remain, and refs keep the id they were written with.
- A merge is reversible: a later user-sourced decision sets the Link to `withdrawn`, clears `mergedInto`, and records `entity.unmerged`. Nothing else is rewritten.
- Uses follow the Link: `trace_query` for an id returns the Uses of every id that resolves to it (§8.8).
- An Entity that is merged into another is not returned by `entity_search` on its own; it is reachable through the canonical Entity.

## 7. Writer rules

Every writer shares one repository, so careless writing by one harms all the others. Writers SHOULD follow these rules.

1. **Record what changes an Event.** Record words that change an Event (its title, state, progress, facts, refs or parents) or that start one: an intention, plan, commitment, purchase, trip, target or arrangement that outlasts the conversation, long-horizon aims included. Do not record questions, hypotheticals, instructions to the agent, fragments that change no Event (a meal, a workout), or the writer's own calculations. A single action with a time that needs no memory and leads to no second action is a Task, not an Event (§8.9).
   - **A request is not a record, but what it reveals can be.** A bare request ends when it is answered: the calories in a meal, the nearest Hunan restaurant. When the same message also says how the user feels about one of their matters, what is happening in their life, or how far they have got, record that part: "…that felt like far too much, I'm trying to lose weight and daren't eat like this" is a limit on the weight-loss Event; "…friends from Hunan are coming to stay and I want to get ready" starts an Event of its own; "three days of healthy eating so far" is progress on the healthy-eating Event.
2. **Write on the most specific Event.** Put the words on the most specific Event they are about, following parents to find it. When the words start a concrete part of a larger Event, start a new Event under it.
3. **Titles identify.** A title names the Event on its own: what it is, plus when or which wherever a similar Event could follow ("Lisbon trip, spring 2027", never "Lisbon").
4. **Check before creating.** Before creating an Event or an Entity, check what is already known, in the directory or by search, so that one matter does not become two.
5. **Link only what plainly belongs.** Add a parent only when the Event is plainly part of the other, or a step toward it. Two separate trips are siblings, not parent and child. Say how strongly it belongs: `strong` when the parent would not be what it is without the child or the child is a major step toward it, `weak` when the child is related but not part of it, and `normal` when in doubt.
6. **Write facts plainly.** Make relative times concrete when the date of speaking fixes them ("New Year's Eve 2026" rather than "this New Year's Eve"), and keep them as said when they depend on something else ("before I turn 40"). Never write "the user" into facts or refs. Where an Event stands goes in `progress`, not in a fact. A wish moves from `constraint` to `plan` once it is decided, and is never in both.
7. **No secrets.** Never record passwords, tokens or identity-document numbers.
8. **Keep a pending action apart.** A single action with a time that needs no memory and leads to no second action is a Task (§8.9), not an Event. When the user comes back to it and it turns out to need memory or to lead to several actions, promote it (or start an Event from it) and mark the Task `promoted`; never delete the Task.
9. **Merge only on the user's words.** Assert that two Entities are the same one only when the user's words or a handle make it plain, and record why in `basis`. Never merge on your own (§6.5).

## 8. Operations

Every operation takes one JSON object and returns one JSON value, or a failure (§5.4). Clients MUST NOT send members that are not listed; servers reject them (§4.2). A few rules hold for every operation:

- An optional input that is not used is omitted, never `null`; `null` has a meaning only inside `set` (§5.3).
- Where words are recorded, `accountSource` is `user` when omitted; clients SHOULD state it.
- `limit` is a positive integer. Without it, the server chooses: `context_pack` and `event_get_revisions` return everything or a page that `next` continues, `event_words_since` everything or one batch, with `remaining` counting what is left, and the searches as many results as the server sees fit.
- Where this document compares texts "ignoring case", it compares their Unicode lowercase mappings. Everywhere else texts are compared exactly.
- At the Authorization level (§8.7), every operation is subject to the client's Grants: a read that is not permitted fails with `NOT_FOUND` for an id, or is left out of a list; a write that is not permitted fails with `NOT_AUTHORIZED`.

### 8.1 Core

#### `event_note`

Records words on an Event, or starts a new Event with them. Changes nothing else.

- Input: `actor`; `text`; `accountSource`; optional `via`; optional `eventId`; optional `title` (§4.2); optional `requestId`. For a new Event: optional `parentEventId`.
- With `eventId`: appends the Account (§4.4), and sets `title` only when the Event has none.
- Without `eventId`: creates an Event in state `emerging` with this Account, the title if given, and a link to `parentEventId` if given, with strength `normal`. An unknown parent fails with `NOT_FOUND`; `eventId` together with `parentEventId` fails with `VALIDATION_ERROR`.
- `requestId` is an idempotency key: a repeated `requestId` from the same actor returns the result of the first call and changes nothing. A `requestId` reused with different input fails with `VALIDATION_ERROR`. A server MUST keep what it needs to recognise a repeat for at least 24 hours and MUST NOT lose it on restart.
- Returns a receipt (below).

```json
{ "actor": { "kind": "agent", "id": "phone" }, "accountSource": "user", "eventId": "evt_0001",
  "text": "Sam wants to come along on Saturday mornings." }
```

#### `event_record_expression`

Records words together with the changes they support, atomically.

- Input: `eventId`, `actor`, `text`, `accountSource`, optional `via`, `expectedVersion` (§5.2), optional `accountId`, and optional `set`, and optional `confirmationAccountId`.
- `accountId` grounds the changes on an existing Account of this Event instead of appending one: this is how words recorded earlier are folded into fields later. `text` MUST then equal that Account's text after trimming; `accountSource` and `via` are not used. An `accountId` that is not an Account of this Event, or a `text` that differs from it, fails with `VALIDATION_ERROR`.
- `set` holds any of `title`, `state`, `progress`, `facts`, `refs` and `metadata`. Each supplied field replaces the stored one (§5.3). Inside `facts`, each supplied key replaces that fact and the others are unchanged; `null` removes a fact.
- When the client's Grant lists the change in `confirmBefore` (§8.7), the call MUST rest on a user-sourced Account: either the Account it appends with `accountSource: "user"`, or the Account `confirmationAccountId` names, which MUST be a user-sourced Account of this Event. Otherwise it fails with `CONFIRMATION_REQUIRED`.
- Returns a receipt.

```json
{ "eventId": "evt_0001", "actor": { "kind": "agent", "id": "organizer" }, "expectedVersion": 7,
  "accountId": "acc_0005", "accountSource": "user", "text": "Sam wants to come along on Saturday mornings.",
  "set": { "refs": [{ "criteria": "the old town" }, { "ref": "ent_0002" }],
           "facts": { "plan": "Saturday-morning photo walks in the old town, with Sam." } } }
```

#### Receipt

Both write operations answer with a short receipt rather than the whole Event:

| Member | Content |
|---|---|
| `eventId`, `version`, `state` | The Event after the call; `version` is the `expectedVersion` for the next write. |
| `accountId` | The Account the call rests on. |
| `accountReused` | `true` when an identical Account was returned instead of appended (§4.4); otherwise absent or `false`. |
| `title`, `facts` | The current title, when set, and `facts`, an object with the current facts (empty when there are none), so that the next write can carry over what still holds. |
| `changed` | What this call changed, in commit order: `created`, `account`, `parent`, `title`, `state`, `progress`, `facts.goal`, `facts.constraint`, `facts.plan`, `refs`, `metadata`. Empty when nothing changed. |

#### `event_add_parent`, `event_remove_parent`

Add, change or remove the link "child is part of parent" (§4.7).

- Input: `childEventId`, `parentEventId`, `actor`, `sourceAccountIds` (at least one Account of the child or of the parent), `expectedVersion` (the child's), and, for `event_add_parent`, optional `strength` and `note`.
- `event_add_parent` creates the link, or changes its strength and note when it exists. `event_remove_parent` removes it.
- Returns `{eventId, version, parents}` for the child, with entries as in §4.2.

#### `event_get_protocol`

Reads one Event.

- Input: `eventId`; optional `accounts`: how many of the most recent Accounts to return, a non-negative integer, default 20, or `"all"`.
- Returns `{event, accounts, entities?}`: the document (§4.2); the Accounts, oldest first; and, when refs name Entities, `entities` as `[{id, kind, name}]`. History is read with `event_get_revisions`. A `ref` whose Entity is merged returns the canonical id (§6.5).

#### `context_pack`

The directory: every Event in brief, from which a client decides on its own side what to read (§10).

- Input: optional `sinceVersion`, `state` (one of the six states, or `open` or `closed`), `limit` and `cursor`.
- Returns `{protocolVersion, version, unchanged: true}` when `sinceVersion` equals the current repository version. Otherwise `{protocolVersion, version, events, next?}`: `events` lists `{id, title?, state, parents, progress?, updatedAt, lastQuoteAt?}`, most recently updated first, and Events updated at the same instant by `id` in descending code-point order, so that the order depends only on the documents and survives a move (§8.6); `next`, present when there are more, is passed as `cursor` for the next page. `lastQuoteAt` is the `createdAt` of the Event's most recent Account, which `updatedAt` cannot stand in for because organizing and imports move it.
- A cursor stays valid when the repository changes, but an Event updated between two pages can then appear twice or not at all; the repository version tells a client that this may have happened.
- A server MAY also return a `text` rendering of the same list, for clients that place it straight into a prompt.

#### `event_get_revisions`

Reads the history of an Event.

- Input: `eventId`; optional `after` (a Revision id) and `limit`.
- Returns `{revisions, next?}` in commit order; `next`, present when there are more, is passed as `after` for the next page.

### 8.2 Search

#### `event_search`

Finds Events for a query the client chose.

- Input: `query`; optional `state` (as in `context_pack`) and `limit`.
- Returns `{events}`, as in the directory, best matches first, only Events the client may read. How the server matches is its own choice: by words, by meaning, or both. A server SHOULD document which. Whatever else it matches, it MUST return every Event whose title contains the query, ignoring case, unless `state` leaves it out or there are more of them than `limit`, so that a writer checking before it creates (§7) finds a matter by its name.

### 8.3 Sync

#### `event_words_since`

The words recorded since a moment, for writers that fold words into fields later, and for clients that keep a cache.

- Input: `since`, a timestamp (a first sync passes `1970-01-01T00:00:00.000Z`); optional `limit`, the number of Events per batch.
- A batch is the Accounts created after `since`, in the order they were created, cut before the Account that would bring in one Event more than `limit`. It never ends between two Accounts with the same `createdAt`, so it can then hold more Events than `limit`.
- Returns `{version, checkpoint, remaining, events}`. `version` is the repository version (§5.2). `events` holds each Event with Accounts in the batch, with its current fields, as `{id, version, title?, state, facts?, refs?, progress?, parents, words}`; `words` are its Accounts in the batch, oldest first. An Event can appear again in a later batch. `checkpoint` is the `createdAt` of the batch's last Account, or `since` when the batch is empty; passing it as the next `since` continues. `remaining` counts the Accounts after the batch.
- A new Account's `createdAt` is later than that of every Account already in the repository, so that a checkpoint never skips words written after it.
- Going over the same words twice changes nothing, because field writes carry the complete current content.

### 8.4 Undo

#### `event_undo_revision`

- Input: `revisionId`, `actor`.
- Only changes can be undone: the Revision MUST be a `field.changed`, `parent.added`, `parent.changed` or `parent.removed` Revision, and the latest such Revision of its Event that has not been undone. Words recorded in between do not count. `event.created` and `account.added` cannot be undone, because Events and words are never removed; an undo cannot be undone; and neither can an Entity revision (§13). Otherwise the call fails with `REVISION_NOT_REVERSIBLE`; an unknown `revisionId` fails with `NOT_FOUND`.
- The server restores what the Revision changed, including a parent's strength and note, records a `revision.reverted` Revision and sets `revertedByRevisionId` on the undone one. Restoring a removed link that would now close a cycle fails with `PART_OF_CYCLE`. Undoing, in a later call, the change before it walks further back. Returns the new Revision.
- Because only the latest change can be undone, an undo needs no `expectedVersion`: after another writer's change, the call fails with `REVISION_NOT_REVERSIBLE`.

### 8.5 Entities

An Entity is returned as in §6.1, and a Statement as in §6.2. A **new Statement** is `{text, topic, basis?, saidAt?, validFrom?, validTo?, sensitivity?, inSummary?}`.

- **`entity_search`.** Input: optional `query` (omitted lists every Entity), `kind`, `limit`. Returns `{entities}`: cards `{id, kind, name, aliases?, owner?, version, statements}`, where `statements` counts the Statements not reading as `outdated`. Whatever else it matches, the result MUST include every Entity of that kind whose name or one of whose aliases equals the query, ignoring case, unless there are more of them than `limit`. An Entity merged into another is not listed on its own (§6.5).
- **`entity_get`.** Input: `entityId` (an id or `current_user`); optional `view`, `summary` or `full` (default); optional `topics`, `includeHistory` and `includeEvents`. `summary` returns `{entity, summary}`, where `summary` lists the summary Statements (§6.2). `full` returns `{entity, statements}`, the Statements not reading as `outdated`, ordered by topic in the order of §6.2 and then by creation; with `includeHistory`, also `history`, the ones reading as `outdated`; with `includeEvents`, also `referencedBy`, the Events whose refs name the Entity, as `[{id, title?, state}]`. `topics` restricts the Statements returned in either view; `includeHistory` and `includeEvents` apply to the `full` view only. The Entity is returned canonical: an id that is merged into another resolves to the end of its chain, and `mergedFrom` lists the ids that resolve to it.
- **`entity_create`.** Input: `actor`, `kind`, `name`, `accountText`, `accountSource`, optional `via`, `aliases`, `owner` and `statements` (new Statements). Returns `{entityId, version, accountId, added}`, `added` listing the ids of the Statements created.
- **`entity_record`.** Input: `entityId`, `actor`, `text`, `accountSource`, optional `via`, `expectedVersion` (the Entity's, §5.2), and at least one of: `name`; `aliases` (the complete new list); and non-empty lists `add` (new Statements, which MAY also carry `supersedes` and `conflictsWith`), `update` (`[{statementId, status?, reason?, sensitivity?, inSummary?}]`, each with at least one change) and `support` (ids of Statements these words also support). Returns `{entityId, version, accountId, added?, merged?, changed?, supported?}`, each a list of Statement ids: created, merged into an existing Statement (§6.2), changed by `update`, and given these words as evidence by `support`.
- **`entity_link_create`.** Input: `actor`, `from`, `to`, `basis`. Creates a Link in state `asserted`. The two ids MUST name existing, different Entities; `basis` is not blank. Returns `{link}`.
- **`entity_link_list`.** Input: optional `entityId` and `state`. Returns `{links}` naming either id. A client sees the Links it may read; the owner sees all.
- **`entity_link_decide`.** Input: `linkId`, `actor`, `decision` (`merged` or `withdrawn`), and `accountText` with `accountSource: "user"`: the user's words deciding it. Only a user-sourced decision is accepted, otherwise `USER_CONFIRMATION_REQUIRED`. Merging sets `mergedInto` and records `entity.merged`; withdrawing clears it and records `entity.unmerged`. Returns `{link, entity}`.

### 8.6 Export and import

A server MUST let the owner export the whole repository in this format, and import such an export into an empty repository. It need not offer either as an operation agents can call; because an export holds everything, it SHOULD NOT (§10). A server that offers them as operations, for example on a local binding used by the owner, names them `repository_export` (no input; returns the export) and `repository_import` (`{snapshot}`; returns `{imported: true}`, and fails with `REPOSITORY_NOT_EMPTY` unless the repository holds no Events and no Entities).

```json
{ "schemaVersion": "0.4.0", "protocolVersion": "draft-0.3", "exportedAt": "2026-03-21T18:05:00.000Z",
  "commit": 482,
  "events": [{ "event": { "id": "evt_0001", "…": "…" }, "accounts": [], "revisions": [] }],
  "entities": [{ "entity": { "id": "ent_0002", "…": "…" }, "accounts": [], "statements": [], "revisions": [] }],
  "entityLinks": [], "tasks": [], "uses": [], "idempotency": [] }
```

The export holds the content the owner holds: Events, Entities, Links, Tasks and Uses, and the idempotency records a client's retries rest on. It does not hold Grants: those are one installation's permissions, not the user's data, and moving a repository does not move who may open it (§8.7).

Before changing anything, an import MUST check that: no two items of the export share an id; every Account, Revision, Statement and Entity account belongs to the Event or Entity it is listed under; parents exist and form no cycle; each version equals the number of Revisions; at most one Entity is the owner; refs name Entities in the export, never the owner; Statements rest on Entity accounts of their own Entity; `supersedes` and `conflictsWith` name Statements of the same Entity; Links name existing Entities, do not join an Entity to itself, and their `mergedInto` pointers form no cycle; Tasks name existing Events where they link or promote; and every Use names an Event or Entity in the export and a `commit` no later than the export's. A server without the Entities level also rejects an export that holds Entities; without Tasks, one that holds Tasks; without Trace, one that holds Uses. An import that fails any check fails with `VALIDATION_ERROR` and imports nothing. An import keeps every id, timestamp, version and commit as exported, so that a moved repository answers as the original did. Moving a repository is an export followed by an import into an empty repository.

A server at the Authorization level that imports an export with no Grants (such as a draft 0.2 export) MUST create its implicit Grants on the next connection, as it does on upgrade (§8.7).

### 8.7 Authorization

This section applies to servers at the Authorization level (§12).

Every client acts under a **Grant**, a record of what the owner allows it to do. A client can never create or widen its own Grant.

```json
{ "id": "grt_0001", "client": "laptop", "binding": "standing",
  "scope": ["read", "write", "deliver", "export"],
  "eventIds": ["evt_0012", "evt_0019"],
  "thresholds": { "maxSensitivity": "normal", "maxEvents": 50 },
  "confirmBefore": ["write.facts", "deliver"],
  "validity": { "until": "2027-01-01T00:00:00.000Z" },
  "state": "active", "implicit": false,
  "createdAt": "2026-03-21T18:05:00.000Z", "createdByAccountId": "acc_0044" }
```

| Field | Type | Meaning |
|---|---|---|
| `id` | string | Set by the server. |
| `client` | string | The actor id of the client it applies to. |
| `binding` | enum | `standing` for every Event, or `event` for the one named by `eventId`. |
| `eventId` | string, only with `binding: event` | |
| `scope` | array | Some of `read`, `write`, `deliver`, `export`, `admin`. See below. |
| `eventIds` | array, optional | With `binding: standing`, limits the Grant to these Events. Absent means every Event. |
| `thresholds` | object, optional | `maxSensitivity` (`normal`, `private` or `sensitive`) and `maxEvents` (positive integer): the most sensitive Statement and the largest result set the Grant permits. A list is cut to `maxEvents` entries and carries no `next`; a Statement more sensitive than `maxSensitivity` is not sent, and counts as absent. |
| `confirmBefore` | array, optional | Actions that need the user's own words in the call; see below. |
| `validity` | object, optional | `until`, an RFC 3339 date-time, and `afterEvent`, an Event id: the Grant is active only while now is before `until` and that Event is not `done` or `cancelled`; neither member means it does not limit. A physical condition is not machine-checkable and is not accepted here (§13). |
| `state` | enum | `active` or `revoked`. |
| `implicit` | boolean | `true` for a Grant a server created itself while upgrading, which the owner did not write. |
| `createdAt` | timestamp | |
| `createdByAccountId` | string, optional | The user-sourced Account stating the Grant, when the owner gave one. |

The scopes:

- `read`: the directory, search, an Event, its revisions, and Entities.
- `write`: every write to Events and Entities.
- `deliver`: sending content outside the repository, such as to another service. A server cannot observe that, so a client MUST hold it before it calls `trace_deliver` (§8.8).
- `export`: a whole-repository export.
- `admin`: creating and revoking Grants.

`confirmBefore` holds action classes: `write.facts`, `write.state`, `write.parents`, `write.entities`, `deliver`, `export`, `grant.revoke`. A call in one of them MUST rest on a user-sourced Account, as §8.1 says.

**Evaluation.** For an action, the server collects every active, currently-valid Grant whose `client` is the actor and whose binding applies: the standing Grants that apply to the Event, and the `event`-bound Grants for it. Within the standing layer a scope is permitted when some standing Grant permits it; within the event layer, when some event-bound Grant permits it; a layer with no Grant for the Event does not limit. An action is permitted only when both layers permit it, and an Event with no applicable Grant at all is not readable. A Grant permits the scopes in `scope`, on the Events it applies to, and nothing else. Thresholds take the strictest value; `confirmBefore` is the union. This is most-restrictive-wins: a standing Grant that permits a scope does not widen an `event` Grant that omits it, and an `event` Grant never widens a standing one.

- **Reading.** A client may read an Event only if the result of evaluation includes `read`. Lists (`context_pack`, `event_search`, `event_words_since`, `entity_search`) MUST leave out what it may not read before applying limits, rankings, cursors and counts; a by-id read of an Event it may not read fails with `NOT_FOUND`. A title is content: it must not leak.
- **Writing.** A write needs `write`; changing `facts`, `state`, `parents` or Entities also needs the matching `confirmBefore` class when it is listed.
- **Export.** `repository_export` needs `export`.
- **Owner.** A connection the server treats as the owner, such as a local owner tool rather than an agent's credential, is not limited by Grants. How a server tells the two apart is its own choice; the reference servers make a stdio connection without a client name the owner, and a remote connection always a named client. A server at this level MUST offer such a path for the owner to administer Grants.
- **Implicit Grants.** A server that upgrades from draft 0.2 MUST create one `implicit: true` standing Grant for every client identity it already recognises, including its own organizer, importer and any named local client, with the scopes and tools that identity already had. The owner MUST be able to see and revoke every implicit Grant; a server MUST NOT hide one.
- **Revocation** takes effect at once. What was read before is in the Use log (§8.8); revocation does not erase it.
- **Removing a client's credential** denies it even while a Grant for it is still active.

#### `grant_list`

- Input: optional `client` and `state`.
- Returns `{grants}`. The owner and a client with `admin` see every Grant; any other client sees only its own. An `implicit` Grant is marked as such.

#### `grant_create`

- Input: `actor`, `client`, `binding`, optional `eventId` and `eventIds`, `scope`, optional `thresholds`, `confirmBefore` and `validity`, and optional `accountId`, the user-sourced Account stating the Grant.
- Requires `admin`; otherwise `NOT_AUTHORIZED`. `scope` MUST be non-empty and hold only known scopes; `eventId` is REQUIRED with `binding: event` and rejected with `binding: standing`; `eventIds` is rejected with `binding: event`.
- Returns `{grant}`.

#### `grant_revoke`

- Input: `grantId`, `actor`, and `accountId`, a user-sourced Account stating the revocation.
- Requires `admin`; only the owner may revoke an `implicit` Grant. Sets `state: revoked` and the revocation time; revoking twice changes nothing. Returns `{grant}`.

### 8.8 Trace

This section applies to servers at the Trace level (§12).

A **Use** records one response that carried content. Uses are append-only and hold no words: they name what was read, never what it said.

```json
{ "id": "use_0001", "client": "laptop", "at": "2026-03-21T18:05:00.000Z",
  "operation": "event_get_protocol", "purpose": "read",
  "refs": ["ent_0002"], "eventIds": ["evt_0001"],
  "delivered": false, "restorePoint": { "commit": 482, "at": "2026-03-21T18:05:00.000Z" },
  "counts": { "accounts": 3, "statements": 0 } }
```

| Field | Meaning |
|---|---|
| `id` | Set by the server. |
| `client` | The actor id of the client. |
| `at` | When the response was made. |
| `operation` | The operation that carried the content. |
| `purpose` | `read`, `search`, `summarize`, `deliver`, `export` or `organize`. |
| `refs` | The Entities whose content the response carried. Empty when none. |
| `eventIds` | The Events whose content it carried. Empty when none. |
| `delivered` | `true` only for content the client reported sending outside the repository (§`trace_deliver`). |
| `recipient` | With `delivered`, where it went, in the client's words. |
| `restorePoint` | The commit and time the content was read at (§5.2). |
| `withdrawnAt` | Set when a later `trace_withdraw` covers this Use. |
| `counts` | How many Accounts and Statements the response carried. No text. |

**Recording.** A server MUST record a Use for every response that carries content: `event_get_protocol`, `event_get_revisions`, `context_pack`, `event_words_since`, `event_search`, `entity_get`, `entity_search`, `repository_export`, and any extension that returns Event or Entity content. One response is one Use, with the union of its refs and eventIds. A server MUST NOT record words, fact text, titles or Statement text in a Use. Reads made by the server's own organizer, importer or scheduled work are recorded with `purpose: "organize"` and the client of that work.

What each part makes visible:

- Without `client` and `purpose`, the owner cannot tell which assistant used a reference and why.
- Without `refs` and `eventIds`, "what have you done with my mother" has no answer.
- Without `at` and `restorePoint`, a use cannot be ordered against a revocation, and the state it was read at cannot be found.
- Without `delivered` and `recipient`, what left the machine is invisible.
- Without `withdrawnAt`, a withdrawal that was made cannot be shown.

#### `trace_query`

- Input: optional `ref`, `eventId`, `client`, `purpose`, `since`, `until`, `delivered`, `limit` and `cursor`.
- Returns `{uses, next?}`, oldest first, only the Uses the caller may see: the owner sees all, a client its own. A `ref` also returns the Uses of every Entity that resolves to it through a Link (§6.5).

#### `trace_export`

- Owner, or a client with the `admin` scope. Returns `{uses, withdrawals}`, every Use and withdrawal record. A whole-repository export also carries the Uses (§8.6).

#### `trace_deliver`

- Input: `actor`, `refs` and/or `eventIds`, `recipient`, optional `reason` and `accountId`.
- Requires `deliver`. Records a Use with `delivered: true`, `purpose: "deliver"`, and the given recipient. It records the client's report; it does not send anything.

#### `trace_withdraw`

- Input: `actor`, optional `refs`, `eventIds` and `since`, `reason`, and `accountId`, a user-sourced Account stating the withdrawal.
- Marks every matching Use that was `delivered` with `withdrawnAt`, and appends a withdrawal record naming the Uses. It cannot unsend anything; it makes the withdrawal visible and auditable. Returns `{withdrawn, useId}`.

A server MAY archive old Uses, but an archived Use MUST still be returned by `trace_query` and `trace_export`.

### 8.9 Tasks

This section applies to servers at the Tasks level (§12).

A **Task** is one pending action with a time. It is not an Event: it carries no facts, no parents and no Revision history. Once it becomes a matter, the Event carries the history.

```json
{ "id": "tsk_0001", "text": "Renew the passport before March", "due": "2027-03-01",
  "state": "open", "eventId": null, "promotedTo": null, "version": 1,
  "createdAt": "2026-03-21T18:05:00.000Z", "updatedAt": "2026-03-21T18:05:00.000Z",
  "actor": { "kind": "agent", "id": "laptop" }, "sourceAccountIds": ["acc_0007"] }
```

| Field | Meaning |
|---|---|
| `id` | Set by the server. |
| `text` | The user's words, verbatim and trimmed, 1 to 500 characters. |
| `due` | A partial time, optional. |
| `state` | `open`, `done`, `dropped` or `promoted`. |
| `eventId` | The Event it belongs to, optional. |
| `promotedTo` | The Event it became, set only with `state: promoted`. |
| `version` | 1 at creation, then one more per write. |
| `createdAt`, `updatedAt`, `actor`, `sourceAccountIds` | As for an Event; `sourceAccountIds` names the Accounts the Task rests on, when it has any. |

- A server MUST NOT create, promote, complete or drop a Task on its own. Only a writer does, on the user's words (§7).
- A promoted Task cannot be changed at all: `task_update` and `task_complete` fail with `VALIDATION_ERROR`, because the Event carries its history now. A `done` or `dropped` Task is not reopened either; a writer creates a new Task instead. Asking for the state a Task already has changes nothing.

#### `task_note`

- Input: `actor`, `text`, optional `due`, `eventId` and `sourceAccountIds`.
- Creates a Task in state `open`. A named `eventId` MUST exist and be readable. Returns `{task}`.

#### `task_update`

- Input: `taskId`, `actor`, `expectedVersion`, and at least one of `text`, `due`, `state` (`open`, `done` or `dropped`) and `eventId`.
- Returns `{task}`. It cannot set `promoted`; use `task_promote`. A promoted Task is not changed at all (§8.9).

#### `task_complete`

- Input: `taskId`, `actor`, `outcome` (`done` or `dropped`), optional `expectedVersion`.
- Returns `{task}`.

#### `task_promote`

- Input: `taskId`, `actor`, `expectedTaskVersion`, `title`, optional `text` (defaults to the Task's `text`), `accountSource`, `parentEventId`, `set`.
- Creates the Event and marks the Task in one atomic operation: the Event is created with an Account from `text`, and the Task becomes `promoted` with `promotedTo` naming it. A failure leaves neither. Returns `{task, eventId, version, accountId}`.

#### `event_demote`

- Input: `eventId`, `actor`, `expectedVersion`, optional `due`, `text` (defaults to the Event's title or its latest Account).
- Creates a Task linked to the Event (`eventId`) and leaves the Event unchanged. Returns `{task}`. It is the writer's move, not a deletion: the Event stays as it is.

#### `task_list`

- Input: optional `state`, `eventId`, `dueBefore`, `limit`.
- Returns `{tasks}`, soonest due first, then by creation. A client sees the Tasks it may read: one linked to an Event it may not read is left out; an unlinked Task needs `read`.

## 9. Bindings

### 9.1 MCP

- Each operation is an MCP tool of the same name. Its arguments are the operation's input; a success is a tool result whose single text item holds the JSON result; a failure is a tool result with `isError: true` whose text holds `{code, message}`.
- Read operations carry `readOnlyHint: true`; `event_remove_parent` and `event_undo_revision` carry `destructiveHint: true`. Because MCP assumes a write is destructive unless told otherwise, the other writes SHOULD carry `destructiveHint: false`.
- A server MAY offer a connection only some of its operations, for example reading and `event_note` to an assistant whose words an organizer folds into fields later, and the rest to the organizer: every definition offered is sent to the agent's model. The levels a server states (§12) are those of everything it can offer.
- Many clients show an agent only the server's `instructions` and the tool descriptions. A server SHOULD therefore send short `instructions` in its `initialize` result covering principles 2, 3, 6 and 8 and the writer rules of §7, and SHOULD repeat the verbatim rule in the descriptions of the write tools. The [agent guide](docs/agent-guide.md) has a template.

### 9.2 Remote

For a server reached from another machine, for example over MCP streamable HTTP:

- the connection MUST use TLS;
- each client SHOULD have its own credential, such as a bearer token, that can be revoked alone;
- the server MUST bind writes to the authenticated client: the `actor` of every write MUST be `{kind: "agent", id: <client name>}`, otherwise `ACTOR_MISMATCH`;
- the server MUST apply the client's Grants to everything it sends and accepts; a credential identifies the client the Grant names (§8.7);
- `expectedVersion` is REQUIRED on `event_record_expression`, `event_add_parent`, `event_remove_parent`, `task_update`, `task_promote`, `event_demote` and `entity_record`, otherwise `VERSION_REQUIRED`;
- the server SHOULD reject requests that carry a browser `Origin` header.

A credential identifies the client, not the person speaking: `accountSource: "user"` remains the client's assertion.

## 10. Privacy

- **Who can read what.** At the Authorization level, a client reads only what an active Grant permits, and the owner can revoke it at any time (§8.7). A server without that level reads everything to every client; a user should connect only clients they would trust with the whole repository. What a cloud-backed agent reads enters its model context and is processed by its provider.
- **What was read is recorded.** At the Trace level, every response that carries content is a Use naming the client, the references, and the commit (§8.8). The owner can ask what was done with a person or a matter, and what left the machine.
- **Clients decide on their own side.** A client SHOULD decide locally, from what it already has (the directory, its own model), whether and what to read, and SHOULD send the repository only what it decided it needs: an id to read, a query it chose, the words it decided to record. A server MUST NOT require clients to send messages that are not about the user's matters. An operation that takes a whole message and finds the related Events itself is an optional extension of a server, not part of this protocol.
- **Exports** hold everything and SHOULD be available to the owner only. Copies SHOULD be deleted once they have served their purpose.
- **Sensitive Statements** never appear in summaries (§6.2), and a Grant's `maxSensitivity` limits what a client is sent.
- **Grants are not in an export.** They are one installation's permissions, not the user's data (§8.6).

## 11. Versioning and compatibility

- This is draft 0.3. `protocolVersion`, in directory results and exports, says which draft a server implements: `draft-0.3`.
- Exports in this draft have `schemaVersion` `0.4.0`. Servers MAY also import exports of earlier drafts: a draft 0.2 export (schema `0.3.0`) is read with string parents turned into `{eventId, strength: "normal"}`, no Tasks, Links, Uses or idempotency records, and no Grants.
- Servers MUST keep `metadata` keys, Entity kinds and Statement topics they do not know, as written. Any other unknown member or value is rejected (§4.2).
- A reader that meets a `state` it does not know SHOULD treat the Event as `emerging`. A reader that meets a `strength` it does not know SHOULD treat it as `normal`. A reader that meets a scope it does not know denies it.

## 12. Conformance

A server states the levels it implements. Every level includes Core.

| Level | Requires |
|---|---|
| Core | §3, §4, §5, the core operations of §8.1, export and import (§8.6), §9.1, §10 and §11. |
| Entities | §6 and §8.5. |
| Authorization | §8.7 and the enforcement §8 says. |
| Trace | §8.8. |
| Tasks | §8.9. |
| Search | §8.2. |
| Sync | §8.3. |
| Undo | §8.4. |
| Remote | §9.2. |

A conforming client follows principles 2, 3, 6, 8 and 10 (§3); supplies the complete content of each field it changes (§5.3); handles versions as §5.2 says; and follows the writer rules (§7).

Every requirement on servers is checked by a test of the conformance suite in [`conformance/`](conformance/README.md), which runs against any server over MCP; its README maps each requirement to its tests and names the few that cannot be checked from outside. Requirements on writers cannot be checked against a server: they are checked by reading what a writer wrote.

## 13. Open issues

1. **Automatic recognition across applications.** A writer may assert that two Entities are the same (§6.5), but no server matches names, handles or faces on its own. A rule for doing so, and for the conflicts it would create, is not designed.
2. **Deletion and forgetting.** Events, Accounts, Entities, Tasks and Uses cannot be deleted; a mistaken Event is closed as `cancelled`. What it would mean to forget content, and how that meets the Use log, is not designed.
3. **Events held by several people.** Draft 0.1 modelled several holders of one Event and never used it; it was removed. Shared Events are to be designed when a real case needs them.
4. **Other relations.** Draft 0.1 stored other kinds of relation between Events; they were removed. Parents now carry a strength, but no other kind (contains, caused, premise) is defined. A new kind of relation will be added when a real case needs one.
5. **Undo of Entity writes.** Entity writes are kept for audit and reversed by later writes; there is no undo.
6. **Offline creation.** Ids come from the server and a client cannot create an Event while offline (§4.1). A design for offline creation, with client-supplied keys and conflict resolution, is not specified.
7. **Conditions a grant cannot check.** `validity` covers a time and an Event, not a physical condition such as "only at home"; a condition is not accepted, because a server cannot check it (§8.7).
8. **Delivery.** A server cannot observe content leaving the repository; `trace_deliver` records what a client reports (§8.8). A binding that could observe it is not designed.
9. **Task history.** Tasks carry no Revisions; after promotion the Event carries the history (§8.9). Whether a Task needs its own history is open.

## Appendix A. Changes from draft 0.1

- One `state` replaces the Event lifecycle and `shared.activity`; `done` and `cancelled` replace `fulfilled`, `cancelled` and `closed`.
- The document is flat: `title`, `state`, `progress`, `facts`, `refs`, `parents` and `metadata`. Everything else in draft 0.1's document is gone: the per-holder perspectives, the list of relations, and the fields that were stored without behaviour. `progress` loses `source`; refs lose `role`.
- Parents are set only by `event_note` (on creation), `event_add_parent` and `event_remove_parent`.
- Unknown members are rejected instead of dropped; `null` removes a field.
- `event_record_expression` takes `set` with `facts` as an object, instead of `protocol.shared`, `protocol.perspectives` and a list of facts.
- Seven core operations and four optional levels. `context_for`, `event_create`, `event_get`, `event_list`, `event_set_lifecycle`, `event_get_children`, `event_get_ancestors`, `event_get_tree`, `account_add`, `event_add_claim`, `event_supersede_claim`, and export and import as agent tools, are left to implementations.
- `context_pack` returns structured entries and a cursor; `event_get_protocol` returns the most recent Accounts and leaves history to `event_get_revisions`.
- Revisions record field changes (`field.changed`) instead of Claims; exports are organised by Event and Entity (`schemaVersion` `0.3.0`). Claims and storage keys are no longer part of the protocol.
- Accounts gain `via`. `account.added` can no longer be undone.
- Entity ids need no fixed prefix: a ref names an Entity by its `ref` member.
- New: the writer rules (§7) and the principle that clients decide on their own side what to send (§10).
- Moved out of the protocol, as choices each implementation makes for itself: matching, embedding models, short ids, storage, token files, usage logs and the text of server instructions. How agents should use a repository is in the [agent guide](docs/agent-guide.md), which is not normative.

## Appendix B. Changes from draft 0.2

- **Parents carry strength.** `parents` entries become `{eventId, strength?, note?}` with strength `strong`, `normal` or `weak`, default `normal`; `parent.changed` records a change. A draft 0.2 export imports with `normal`. This is not a Statement confidence, which still does not exist.
- **Grants.** New §8.7: a Grant binds a client to scopes, Events, thresholds, confirmation classes and validity; evaluation is most-restrictive-wins; absence permits nothing; Grants are revocable, never writable by their client, and are not part of an export. A server upgrading writes visible implicit Grants for the clients it already recognises. New operations `grant_list`, `grant_create`, `grant_revoke`; new errors `NOT_AUTHORIZED` and `CONFIRMATION_REQUIRED`.
- **Uses.** New §8.8: every response that carries content appends a reference-keyed Use with client, operation, purpose, refs, eventIds, commit and counts, never words. New operations `trace_query`, `trace_export`, `trace_deliver`, `trace_withdraw`. `repository_export` carries Uses; `commit` joins the export.
- **Tasks.** New §8.9: an optional level with `task_note`, `task_update`, `task_complete`, `task_promote`, `event_demote` and `task_list`. Promotion creates the Event and marks the Task atomically; demotion creates a linked Task and leaves the Event unchanged; a server never does either.
- **Links.** New §6.5: an Entity can carry `mergedInto`; a Link records an assertion and a user-sourced decision; a merge is reversible and Uses follow it. New operations `entity_link_create`, `entity_link_list`, `entity_link_decide`; new Entity revision types `entity.merged` and `entity.unmerged`.
- **Hardenings.** `event_note` takes `requestId` and a server keeps it across restarts; a `system` actor cannot set a state; `context_pack` entries carry `lastQuoteAt`; a repository carries a durable `commit`; concurrent progress writes are settled by versions, never merged; `NOT_FOUND` is also the answer to a read a Grant does not permit.
- **Privacy.** §10 now states what can be read and what was read, instead of "every connected client can read everything".
- **Conformance.** New levels Authorization, Trace and Tasks; exports move to `schemaVersion` `0.4.0` and `protocolVersion` `draft-0.3`.
- **Open issues** drop per-client visibility, idempotent creation and cross-app identity as gaps; what remains is automatic recognition, deletion, shared Events, other relations, Entity undo, offline creation, uncheckable conditions, delivery observation and Task history.
