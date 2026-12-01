# Blind judging of draft 0.3 — result

**Question.** Do the sixty cases in [docs/cases-draft-0.3.md](../../docs/cases-draft-0.3.md) follow from `PROTOCOL.md`, or do they follow from what the author happened to think?

**Method.** Three models that had never seen the cases, the expected answers or this repository were given one text: `PROTOCOL.md`, then the sixty questions, each with its own closed list of options. They were told to answer only from that text and to choose `unspecified` where it is silent. Every answer is kept in [`answers/`](answers/). The cases, options and expected answers are in [`cases.json`](cases.json); `judge.mjs` builds the prompt, scores answers and compares judges.

There is no model here from another vendor: the endpoints in `eval/models.local.json` need a key that was not set. The three judges are three Claude models of different sizes, each a fresh process with nothing but the prompt. That removes the author's expected answers from the judge's world; it does not remove the author's model family. See **What this does not prove**.

## Round 1 — against the text as committed

| Judge | Agreed with the expected answer |
|---|---|
| opus | 56 / 60 |
| fable | 57 / 60 |
| haiku | 56 / 60 |

Sixteen of the forty possible disagreements did not happen: on all but four cases the three judges and the expected answers agreed, and the judges agreed with each other on all but one. Four cases were read differently, and the three judges read three of them the same way — which is the useful signal: three independent readings converging against the author means the text, not the reader.

| Case | Expected | All three read | Classification | Change |
|---|---|---|---|---|
| **A13** | a directory is cut to `maxEvents` | "unspecified" — the text never says what happens when a list would exceed the threshold | **Specification gap, and worse: the implementation ignored the threshold entirely** | §8.7 now says a list is cut and carries no `next`, and a Statement above `maxSensitivity` is not sent; `server/index.mjs` now enforces both; `authorization.thresholds` tests it; the option list gained the capped answer it had been missing |
| **C6** | `task_update` on a promoted Task fails | "success" — only reopening was forbidden, and changing the text leaves the state alone | **Specification gap** | §8.9 now says a promoted Task cannot be changed at all; `task_update` says so too. The implementation already refused; the text had not said why |
| **D5** | an omitted note keeps the stored one | "yes", the note is replaced | **Specification gap** | §4.7 now says an omitted note is kept and `note: null` removes it; the implementation learned `null`, and a test covers both |
| **D2** | `strong` | "normal" — the user's words say the child *is part of* the aim, which is the definition of `normal` | **The case was wrong, not the text** | The protocol defines the three strengths and deliberately leaves the case to the writer (§4.7). The expected answer is now "the specification leaves the choice to the writer", and the note says why |

The most useful of the four is A13, because it was not a wording problem at all. The specification described a threshold; nothing in the reference server applied it. A blind reader noticed the hole by trying to answer a question the code silently failed.

## Round 2 — after the four fixes

The same three models, fresh processes, a regenerated prompt.

| Judge | Agreed |
|---|---|
| opus | 60 / 60 |
| haiku | 60 / 60 |
| fable | 59 / 60 |

The one remaining disagreement is D2, and it is the expected one: fable read the user's words and called the link `normal`, which is exactly the judgement the protocol leaves to writers. The case now asks what the text does rather than what the author thinks; fable's answer is a defensible application of the text to a case the text does not decide. It is recorded rather than scored away.

## What this does not prove

- **Same family.** Three Claude models share habits of reading. Agreement between them and the author is weaker evidence than agreement with a different vendor's model or with a person who has never read the author's notes. The harness takes any OpenAI-compatible endpoint; `node eval/judgement/judge.mjs run --model <id>` is the whole rerun, once `eval/models.local.json` names it and its key is set.
- **Sixty cases, authored by the specification's author.** The cases are a checklist of what the author thought to ask. A case nobody wrote cannot disagree.
- **Closed options shape answers.** Each question offers four to six readings. A model can choose the least wrong one without the text supporting it. The `why` fields are kept for this reason; the report quotes them.
- **Round 2 is not independent of round 1.** The fixes were made by the author after reading round 1, so round 2 measures whether the new sentences say what they meant to say — not whether an independent implementer would have read the old text differently.

The claim this supports is narrow and worth having: **the expected answers were not available to the judges, and the judges found three places where the text did not say what the cases assumed — one of which was a threshold the implementation never enforced.** The stronger claim, a different vendor or a person, is one command away.
