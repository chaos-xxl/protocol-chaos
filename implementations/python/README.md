# Protocol Chaos draft 0.3 — independent Python implementation

A second implementation of [Protocol Chaos draft 0.3](../../PROTOCOL.md), written from
`PROTOCOL.md` and `conformance/README.md` alone. The reference server (`server/*.mjs`) and the
conformance test source (`conformance/tests/*.mjs`) were not read. Standard library only.

## Run

```sh
python3 implementations/python/server.py --data /path/to/repository
```

The server speaks MCP over stdio: JSON-RPC 2.0, one JSON object per line. Only protocol
messages go to stdout. `run.sh <directory>` is the same command as a convenience.

* `--data DIR` — the repository directory. It is created if missing. The whole repository is
  one file, `DIR/repository.json` (plus `DIR/.lock`), readable and movable.
* `--client NAME` — optional. A connection without it is the **owner**; a connection with it
  acts as the client `NAME` ([§8.7](../../PROTOCOL.md#87-authorization)). The conformance suite
  starts one owner connection and one `--client` connection per authorization test.

Requires Python 3.7+ on a POSIX system (`fcntl` is used for the repository lock). No packages.

## Conformance

```
node conformance/run.mjs --stdio "python3 implementations/python/server.py --data {tmp}" \
  --levels core,entities,authorization,trace,tasks,search,sync,undo
```

| Level | Result |
|---|---|
| Core | 45 passed, 0 failed |
| Entities | 21 passed, 0 failed |
| Authorization | 7 passed, 0 failed |
| Trace | 4 passed, 0 failed |
| Tasks | 3 passed, 0 failed |
| Search | 3 passed, 0 failed |
| Sync | 3 passed, 0 failed |
| Undo | 3 passed, 0 failed |

89 tests, no failures. Remote (§9.2) is not implemented and was not requested.

## Design

* **One file, one lock.** `repository.json` holds Events, Entities, Links, Tasks, Uses,
  idempotency records and Grants. Every tool call takes an exclusive `flock` on
  `repository.json`'s sibling `.lock`, reloads the file if another process changed it, applies
  the call, and writes by `os.replace` (atomic). This lets several server processes share one
  repository — which the conformance suite's owner and client connections do — without
  overwriting one another.
* **Atomic calls.** Before dispatching, the state is deep-copied; a failure restores the copy,
  so a rejected call leaves no Account or Revision behind.
* **Monotonic words.** An Account's `createdAt` is forced later than every Account already in
  the repository, which makes `event_words_since` checkpoints lossless across ties and restarts.
* **Uses are log records.** Recording a Use persists it but does not move the repository version
  or the commit (see the ambiguity note below).

## Where the specification was ambiguous, silent or self-contradictory

Each item quotes the text and gives the reading this implementation chose.

1. **Who is the owner on a local stdio connection.** §8.7 says only: *"A connection the server
   treats as the owner, such as a local owner tool rather than an agent's credential, is not
   limited by Grants."* It does not say how a server distinguishes one. Reading: a connection
   without `--client` is the owner; a connection with `--client NAME` is that client. The actor
   used on the owner connection (the first actor seen there) is remembered as the owner's actor,
   so a grant can be administered from an agent connection by writing with that actor. This is
   what makes the suite's owner/client pair work.

2. **Where `mergedFrom` lives.** §6.5: *"`entity_get` on either returns the canonical Entity,
   following a chain of `mergedInto` to its end, with `mergedFrom` listing the ids that resolve to
   it."* Reading: `mergedFrom` is a member of the returned Entity, and the `entity_get` result
   also carries it at the top level.

3. **`parent.removed` payload versus undo.** §4.8: *"`parent.added`, `parent.removed` |
   `{parentEventId}`, with `strength` and `note` when given."* §8.4: *"The server restores what the
   Revision changed, including a parent's strength and note."* If the payload may not carry the
   removed link's strength, undo has nothing to restore. Reading: the payload is exactly
   `{parentEventId}` (the conformance suite checks this); the removed entry's strength and note
   are kept in a server-private side table, not in the export, and undo restores them. After an
   import that table is gone, so undoing such a removal restores `strength: "normal"`.

4. **The strength of a link made by `event_note`.** §8.1: *"a link to `parentEventId` if given,
   with strength `normal`."* §4.8 says payloads carry strength *"when given"*. Reading: the
   payload includes `strength: "normal"`, because the operation fixes it.

5. **Idempotency record shape and export.** §8.6 calls them *"the idempotency records a client's
   retries rest on"* but does not shape them. Reading: `{key, input, result, at}`, exported as an
   array; the key is the actor's `kind` + `id` + `requestId`, and `input` is the canonical call
   without `requestId`. They survive restarts and moves.

6. **`trace_withdraw`'s return.** §8.8: *"Returns `{withdrawn, useId}`."* Reading: `withdrawn` is
   the number of Uses marked, and `useId` is the id of the appended withdrawal record, which uses
   the `use_` id space.

7. **`trace_deliver`'s return.** Not stated. Reading: `{use}` with the recorded Use.

8. **How `event_search` matches.** §8.2: *"How the server matches is its own choice."* Reading:
   case-insensitive substring over the title, Account texts, fact values and `criteria` refs;
   title matches rank first, then recency. Every title match is returned when `limit` allows.

9. **Blank queries.** §4.1: *"Every string this document defines ... is not blank."* Reading:
   `event_search` requires a non-blank `query`; `entity_search.query` may be omitted to list all,
   but a supplied blank query is `VALIDATION_ERROR`.

10. **Searching a merged Entity's old name.** §6.5 says a merged Entity *"is not returned by
    `entity_search` on its own; it is reachable through the canonical Entity."* Reading: the
    canonical card is returned, and matching considers the names and aliases of every id that
    resolves to it, so the old name still finds it.

11. **When two Statements say the same thing.** §6.2: *"How loosely texts count as the same is
    the server's choice, except that for the topic `accounts` they are compared exactly."*
    Reading: case-folded with whitespace collapsed; `accounts` compared exactly. A match gains
    the new Entity account as evidence and is reported in `merged`; no second Statement is made.

12. **Whether a Link decision is an Entity write.** §6.1: *"Every Entity write appends exactly one
    **Entity account** ... and records an **Entity revision**."* §6.5 does not say whether
    `entity_link_decide` counts. Reading: yes — one Entity account is appended to `from` for the
    user's words, and one `entity.merged` or `entity.unmerged` revision is recorded on `from`.

13. **Which Entity `entity_link_decide` returns.** §8.5: *"Returns `{link, entity}`."* Reading:
    the canonical Entity of `from` after the write — the `to` side after a merge, the separated
    `from` after a withdrawal.

14. **Unknown ids in `entity_link_create`.** §5.4 offers both `NOT_FOUND` for a missing Entity and
    `VALIDATION_ERROR` for *"ids inside the input that name nothing of the right kind"*. Reading:
    unknown Entity ids are `NOT_FOUND`; `from == to` and a blank `basis` are `VALIDATION_ERROR`.

15. **Completing an already completed Task.** §8.9: *"A `done` or `dropped` Task is not reopened
    either; a writer creates a new Task instead."* Reading: repeating the same outcome returns the
    Task unchanged (no new version); switching to the other terminal state fails `VALIDATION_ERROR`
    (a completed Task does not change).

16. **Is `task_promote.title` required?** The input list gives `title` without "optional".
    Reading: required.

17. **Order of Tasks without a due time.** §8.9: *"Returns `{tasks}`, soonest due first, then by
    creation."* Reading: dated Tasks first by due time, then undated ones by creation time and id.

18. **A title supplied for a titled Event.** §8.1: *"sets `title` only when the Event has none."*
    Reading: the supplied title is validated and then ignored; no Revision and no `changed` entry.

19. **Re-writing the same `progress`.** §5.3: *"Writing the stored value again changes nothing."*
    §4.2: *"when a writer omits it, the server sets the time of the write."* Reading: an omitted
    timestamp makes the new value differ (the server's time is part of it), so re-sending the same
    text is a real write; an explicit, identical `{text, timestamp}` changes nothing.

20. **The code for a `system` actor setting a state.** §4.3: *"a `system` actor MUST NOT do it"*
    but names no error. Reading: `VALIDATION_ERROR`.

21. **Undoing a change whose `before` was null.** §5.3 makes `null` remove a field; §8.4 restores
    what the Revision changed. Reading: the field is removed again.

22. **Quoting an Account with `accountId`.** §8.1: *"`text` MUST then equal that Account's text
    after trimming."* Reading: the trimmed input must equal the stored (already trimmed) text.

23. **What "rest on a user-sourced Account" means per operation.** §8.7: *"A call in one of them
    MUST rest on a user-sourced Account, as §8.1 says."* Reading: an Event write rests on one when
    the Account it appends has `source: "user"` or `confirmationAccountId` names such an Account;
    a parent write when one of its `sourceAccountIds` is user-sourced; an Entity write when its own
    Entity account is user-sourced; a delivery when `accountId` is user-sourced.

24. **Grants a non-owner may create.** §8.7: *"A client can never create or widen its own Grant."*
    Reading: a non-owner needs `admin`, cannot name itself as `client`, and may grant only scopes
    it already holds in a standing Grant.

25. **Does recording a Use change the repository version?** §5.2: the version *"changes whenever
    anything in the repository changes"*; §8.8 says Uses are append-only records of responses.
    Reading: content writes and Grants move the version and the commit; appending a Use does not.
    A read therefore leaves the version it was read at usable for `sinceVersion`.

26. **How far the commit moves.** §5.2: *"increases by one with every committed write."* Reading:
    once per successful content write, not once per Revision; an import keeps the exported commit.

27. **An empty directory and Uses.** §8.8: *"A server MUST record a Use for every response that
    carries content."* Reading: an empty `context_pack` carries no content and records no Use.

28. **`remaining` after a sync batch.** §8.3: *"`remaining` counts the Accounts after the batch."*
    Reading: Accounts, not Events.

29. **Partial times where a "timestamp" is asked for.** `since` and `dueBefore` are called
    timestamps, while §4.1 defines partial times too. Reading: both accepted; a partial is read as
    the start of its period.

30. **`supersedes`/`conflictsWith` on creation.** §8.5 defines a new Statement as
    *"{text, topic, basis?, saidAt?, validFrom?, validTo?, sensitivity?, inSummary?}"* but
    `entity_record.add` *"MAY also carry `supersedes` and `conflictsWith`."* Reading: rejected
    inside `entity_create`'s `statements`; allowed only in `entity_record.add`.

31. **How strict an import is.** §8.6 lists the checks that MUST pass. Reading: also rejects
    unknown members, accepts a draft 0.2 export (`schemaVersion: "0.3.0"`) by turning string
    parents into `{eventId, strength: "normal"}`, and does not export withdrawals because the
    export shape lists only `uses` (a Use's own `withdrawnAt` survives).

32. **Statements above a Grant's sensitivity.** §8.7: *"a Statement more sensitive than
    `maxSensitivity` is not sent, and counts as absent."* Reading: omitted from `entity_get` and
    from the Statement counts on `entity_search` cards.

33. **`maxEvents` versus `limit`.** §8.7: *"A list is cut to `maxEvents` entries and carries no
    `next`."* Reading: the effective size is `min(limit, maxEvents)`, and no `next`/cursor is
    emitted when `maxEvents` is what cuts the list.

34. **A Grant whose `afterEvent` does not exist.** §8.7 makes the Grant active while *"that Event
    is not `done` or `cancelled`"*. Reading: a missing Event cannot be open, so the Grant does not
    apply.

35. **`event_get_protocol.accounts`.** §8.1: *"a non-negative integer, default 20, or `all`."*
    Reading: `0` returns no Accounts; an unknown string or negative number is `VALIDATION_ERROR`.

36. **`event_get_revisions.after` naming another Event's Revision.** §5.4 separates `NOT_FOUND`
    (does not exist) from `VALIDATION_ERROR` (an id of the wrong kind). Reading: an unknown
    Revision id is `NOT_FOUND`; a Revision that belongs to another Event is `VALIDATION_ERROR`.

37. **Writing to a merged Entity.** §6.5: *"readers treat `from` as `to`."* Reading: writes
    addressed to a merged id are applied to the canonical Entity.

38. **MCP protocol version.** PROTOCOL.md fixes `protocolVersion: "draft-0.3"` for directory
    results and exports but not the MCP version. Reading: `initialize` answers MCP `2025-06-18`.

## Not implemented, and why

* **Remote (§9.2).** No HTTP/TLS transport, credentials or Origin checks. Optional level.
* **Implicit Grants on upgrade (§8.7).** Fresh repositories have no recognised client identities
  to grant, and this server never upgrades an installation. An import that carries no Grants
  likewise creates none; the owner grants clients explicitly.
* **Credential removal (§8.7).** There are no credentials on a stdio connection.
* **Organizer/importer Use records with `purpose: "organize"` (§8.8).** There is no background
  organizer; every Use comes from a client call.
* **Archiving old Uses (§8.8).** Optional; all Uses stay in the file and are always returned.
* **Export/import of withdrawals.** Follows the export shape in §8.6, which has `uses` only.
* §13's open issues (deletion, shared Events, other relations, Entity undo, offline creation,
  Task history) are outside this draft.

## Time

About two hours, most of it on the Authorization identity model and the cross-process repository
lock, which the specification does not describe and the suite only reveals by its behaviour.
