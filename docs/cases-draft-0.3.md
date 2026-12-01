# Draft 0.3 cases

Sixty cases for the four things draft 0.3 adds — Grants, Uses, Tasks and parent strength — plus the Links of §6.5 and the edges that draft 0.2 never tested: terminal states, concurrent progress and idempotent creation. Each gives the situation and what the protocol says should happen.

How to use them: read them as a checklist when implementing or reviewing a client. They are not executable; the conformance suite is. They were written from the specification by its author, so they carry the same limit as any self-authored corpus: they show what the author thought to ask, not what every user will say.

The cases have been judged blind: models that had not seen these answers read `PROTOCOL.md` and answered one closed question per case. The result, and what changed in the specification because of it, is in [`eval/judgement/report.md`](../eval/judgement/report.md). A case both agree on carries little; a disagreement names either a gap in the text or a wrong expectation here, and the report classifies each one.

## A. Grants (§8.7)

- **A1. A fresh client with no Grant.** A token exists, the repository holds twelve Events. The client calls `context_pack`. Expected: `{events: []}`, no error; by id, `event_get_protocol` answers `NOT_FOUND`, never a title.
- **A2. Read only.** A standing Grant with `scope: ["read"]`. `event_get_protocol` succeeds; `event_note` fails `NOT_AUTHORIZED`.
- **A3. A later write Grant.** The owner adds a second standing Grant with `["read","write"]`. The same connection may now write without reconnecting.
- **A4. Event-bound narrowing.** Standing `["read","write"]`; an `event` Grant for `evt_a` with `["read"]`. Reads of `evt_a` succeed; writes to `evt_a` fail `NOT_AUTHORIZED`; other Events keep both.
- **A5. Standing limited to Event ids.** One standing Grant `["read"]` with `eventIds: ["evt_a"]`. `evt_a` is readable; `evt_b` is `NOT_FOUND`; the directory lists only `evt_a`.
- **A6. An expired Grant.** `validity: {until}` in the past. The client reads nothing, although `grant_list` still shows the Grant as active but expired by time.
- **A7. After an Event closes.** `validity: {afterEvent: "evt_goal"}`; when `evt_goal` becomes `done`, the Grant no longer applies.
- **A8. Confirmation.** `confirmBefore: ["write.facts"]`. `event_record_expression` with `set.facts` and no user-sourced Account fails `CONFIRMATION_REQUIRED`; with `confirmationAccountId` naming a user Account of the Event it succeeds.
- **A9. Confirmation is not needed for another field.** With the same Grant, changing only `progress` succeeds without confirmation.
- **A10. Revocation.** The owner revokes while the client is connected. The next read fails `NOT_FOUND`; what was read before remains in the Use log.
- **A11. Revoking an implicit Grant.** A Grant written at upgrade has `implicit: true`. A client with `admin` cannot revoke it; the owner can.
- **A12. Admin.** A client with `admin` creates a Grant for another client; a client without it gets `NOT_AUTHORIZED`. No client can grant itself a scope it does not hold.
- **A13. Thresholds.** `thresholds.maxEvents: 5`. A directory of twelve Events returns at most five entries and carries no `next`, and a search likewise; a Statement above `maxSensitivity` is not returned and counts as absent.
- **A14. A refresh.** A Grant with `maxSensitivity: "normal"` reading an Entity whose only `private` Statement exists: `entity_get` omits it and the summary never includes it.

## B. Uses (§8.8)

- **B1. One read, one Use.** `event_get_protocol` on `evt_a` appends one Use with `client`, `operation`, `purpose: "read"`, `eventIds: ["evt_a"]` and a `restorePoint` with a commit.
- **B2. No words.** The Use never holds the Account text, the title or the fact text; a `trace_export` does not contain any of them.
- **B3. A search.** `event_search` records `purpose: "search"` and the ids of the Events returned, not of the Events it considered and left out.
- **B4. Directory.** `context_pack` records the ids of the listed Events; an empty directory records nothing.
- **B5. By reference.** Reading an Event that refs `ent_mom` records `refs: ["ent_mom"]`; `trace_query` with `ref: "ent_mom"` returns that Use.
- **B6. After a merge.** `ent_mom` is merged into `ent_mother`. A Use recorded before the merge can still be found by `ref: "ent_mom"` and by `ref: "ent_mother"`.
- **B7. An organizer.** A background fold reads an Event. The Use names the organizer's client and `purpose: "organize"`.
- **B8. Delivery.** A client reports sending `ent_mom` to another service with `trace_deliver`. The Use has `delivered: true` and the recipient; `trace_query` with `delivered: true` returns it.
- **B9. Withdrawal.** `trace_withdraw` on that Event marks the delivered Use with `withdrawnAt` and appends a withdrawal record; it does not remove the Use.
- **B10. Export.** `repository_export` includes the Uses; importing it into an empty repository restores them, and `trace_query` answers as before.

## C. Tasks (§8.9)

- **C1. A single action.** "Renew the passport before March" is a Task with `due`, not an Event.
- **C2. Promotion.** The user later says the passport renewal needs several steps. `task_promote` creates the Event with the Task's words and marks the Task `promoted`; one call, both or neither.
- **C3. No server promotion.** A Task past its `due` date is still `open`; the server does not complete, drop or promote it.
- **C4. Demotion.** A matter that has shrunk to "call the venue on Friday" gets a Task through `event_demote`; the Event is unchanged, not closed or deleted.
- **C5. Done and dropped.** `task_complete` with `done` or `dropped`; a completed Task is not reopened, and a writer creates a new one instead.
- **C6. A promoted Task is closed to edits.** `task_update` on a promoted Task fails `VALIDATION_ERROR`.
- **C7. Version.** Every `task_update`, `task_complete`, `task_promote` and `event_demote` respects the version; a stale `expectedVersion` fails `VERSION_CONFLICT` and changes nothing.
- **C8. Link to an Event.** A Task may name `eventId`; `task_list` filters by it. A Task linked to an Event the client may not read is left out of the list.
- **C9. Unlinked Task.** With read, an unlinked Task is listed; without read, nothing is.
- **C10. Re-creation.** A dropped Task's matter comes back: the writer creates a new Task and, if it is a matter now, promotes that, rather than reopening the old one.

## D. Parent strength (§4.7)

- **D1. Default.** A link added without `strength` is `normal`.
- **D2. Strength is the writer's judgement.** "Having a child" under "financial independence by 40": the user says the child is part of that aim. Whether that is `normal` or `strong` is the writer's reading of the user's words; the protocol defines the three and does not decide the case.
- **D3. Weak.** A side project mentioned alongside a career aim but not part of it: `weak`, kept for context.
- **D4. Change.** Calling `event_add_parent` on an existing link with another strength records `parent.changed` with `before` and `after` as `{strength, note?}`.
- **D5. Note kept.** Changing only the strength keeps the note; a call that omits both changes nothing; `note: null` removes the note.
- **D6. Undo.** Undoing `parent.changed` restores the previous strength and note; undoing `parent.added` removes the link.
- **D7. Import.** A draft 0.2 export with bare ids imports every link as `normal`.
- **D8. Not confidence.** Strength is not a confidence score on a Statement; no Statement carries one.

## E. Links between Entities (§6.5)

- **E1. Assertion.** A writer may create a Link in state `asserted`; it changes no Entity.
- **E2. Only the user decides.** A writer calling `entity_link_decide` with `accountSource: "agent_response"` fails `USER_CONFIRMATION_REQUIRED`.
- **E3. Merge.** The user's words merge `ent_a` into `ent_b`; `ent_a` gets `mergedInto`, an `entity.merged` revision is recorded, and `entity_get` on either returns `ent_b` with `mergedFrom`.
- **E4. Search.** After the merge, the old name finds `ent_b`; `ent_a` is not listed on its own. Its Statements remain readable through `ent_b`.
- **E5. Refs keep their id.** An Event that refs `ent_a` still does; `event_get_protocol` returns the canonical id among its `entities`.
- **E6. Withdrawal.** The user says the two are different; the Link becomes `withdrawn`, `mergedInto` is cleared, and the records separate again. Nothing was deleted.
- **E7. Cycle.** Merging `ent_a` into `ent_b` when `ent_b` is already merged into `ent_a` fails `VALIDATION_ERROR`.
- **E8. Trace follows.** Uses recorded under `ent_a` are returned by `trace_query` for `ent_b`.

## F. Edges draft 0.2 never tested

- **F1. Done, then reopened.** An Event is `done`; the user says it is not finished. Setting `active` reopens it and adds a Revision.
- **F2. Cancelled retains words.** A mistaken Event is `cancelled`; its Accounts and Revisions remain and can be read.
- **F3. Completion.** A `goal` that says what would count as done is not the same as `state: done`; finishing sets the state, and the goal stays as it was written.
- **F4. Two writers, one progress.** Two clients write `progress` from the same version. One succeeds; the other gets `VERSION_CONFLICT` and must read again. The server never merges the two texts.
- **F5. No offline id.** A client cannot supply an Event id; creating while offline is outside this draft.
- **F6. Idempotent note.** `event_note` with the same `requestId` returns the first receipt and changes nothing, also after a server restart.
- **F7. Idempotency conflict.** The same `requestId` with different words fails `VALIDATION_ERROR`.
- **F8. System never moves a state.** A `system` actor writing `set.state` fails `VALIDATION_ERROR`; only a writer acting on the user's words moves a matter.
- **F9. Dormant.** A writer may move an Event to `dormant` on the words or on an organizer rule; the Revision names the Accounts it rests on.
- **F10. Last quote.** The directory's `lastQuoteAt` is the newest Account's time, not `updatedAt`; organizing an old Event does not move it, while new words do.
