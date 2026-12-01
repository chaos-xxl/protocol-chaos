# Blind judging of draft 0.3

The cases in [docs/cases-draft-0.3.md](../../docs/cases-draft-0.3.md) were written by the author who wrote the specification and the expected answers. That makes them weak evidence: they show what the author thought to ask, not what the text actually decides.

This directory tests the text instead of the author. A model that has never seen the expected answers reads `PROTOCOL.md`, answers one closed question per case, and every disagreement is published with the reason the model gave. A case both agree on matters little; a case the model reads differently either names a gap in the specification or shows that the expected answer here is wrong.

## What is here

| File | |
|---|---|
| `cases.json` | The 60 cases: the question only, the options, the expected answer and a note on what the specification says. Question text and expected answers live in one file so that the answering step can strip one from the other. |
| `judge.mjs` | Builds the prompt, calls a model, scores answers, compares two judges. |
| `answers/` | One file per judge: `{model, answers: [{id, choice, why}]}`. |
| `report.md` | The result, and what was changed because of it. Three judges found three specification gaps and one wrong case; after the fixes, two judges agree on all sixty and one on fifty-nine. |

## Running it

Any model reachable through the endpoints in `eval/models.local.json` works (it is untracked, like the keys it names): DeepSeek, a gateway model, a local Ollama. The one thing that matters is that the model has not seen this repository.

```sh
# The exact text to give a model, or a person, by hand
node eval/judgement/judge.mjs prompt --out /tmp/judge-prompt.md

# Ask a model configured in eval/models.local.json (its key must be in the environment)
node eval/judgement/judge.mjs run --model deepseek-v4-pro --out eval/judgement/answers/deepseek-v4-pro.json

# Score one judge, and compare two
node eval/judgement/judge.mjs score eval/judgement/answers/deepseek-v4-pro.json
node eval/judgement/judge.mjs compare eval/judgement/answers/deepseek-v4-pro.json eval/judgement/answers/claude-opus.json
```

`run` sends one request: the specification and the questions, with a fixed instruction to answer in JSON. `score` compares each choice with `cases.json`; a choice that was not offered counts as invalid, which is itself a finding.

To judge by hand or with another vendor's chat window, run `prompt`, paste the text, and save the answer as `{"model": "...", "answers": [...]}`. A person reading the specification counts too, and is a better judge than any model.

## How a disagreement is read

Each disagreement is classified, by reading the model's reason:

- **Specification gap.** The text does not decide the question, or decides it in a place the reader would not look. The fix is a sentence in `PROTOCOL.md`.
- **Expected answer wrong.** The specification says what the model said, and `cases.json` was wrong. The fix is `cases.json`, and the note becomes a confession in `report.md`.
- **Reading error.** The text is clear and the model misread it. No change; it tells us how likely an implementer is to make the same mistake, which is worth knowing.

## What this does not prove

A model from the same family as the one that wrote the specification shares its habits of reading. If every judge here is a Claude model, the agreement rate overstates how well a different implementer would read the text. The honest claim is narrow: the expected answers were not available to the judge, so the judge is not simply repeating the author. The claim that would mean more — a different vendor, or a person who has never read the author's notes — is one command away, and is worth doing before draft 0.3 is called stable.
