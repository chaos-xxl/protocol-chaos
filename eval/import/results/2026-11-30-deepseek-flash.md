# 2026-11-30 — `deepseek-flash`

| | |
|---|---|
| Command | `node --env-file=eval/.env.local eval/import/check.mjs --model deepseek-flash` |
| Commit | `54951df` |
| Package | `protocol-chaos` 0.2.8 |
| Node | v24.13.0 (Darwin arm64) |
| Result | **10 of 10 checks pass**; 1 part, 7 matters, 0 left out, 0 linked after the parts |
| Tokens | 2,123 in, 9,021 out (the plan estimated 2,412) |

## What was written

| Matter | State | Facts | Rests on |
|---|---|---|---|
| 新房装修 | done | constraint: 预算 30 万 · progress: 已完工，预算 30 万，实际花费 35 万 | Kiro steering: `notes.md` |
| 2026 年冬天搬家 | active | constraint: 预算两万以内；新家离公司近一点 · plan: 2026 年冬天搬家 | Kiro steering: `notes.md` |
| 大提琴学习 | dormant | progress: 2026 年 3 月开始，10 月起暂停，没时间 | Hermes memory: `MEMORY.md` |
| 2027 年春天里斯本一周行（与 Mei） | active | constraint: 预算 15,000 元；希望住在老城区附近 · plan: 2027 年春天，与 Mei 同行，为期一周 | Hermes memory: `MEMORY.md` |
| 像素风图标包（GitHub 免费发布） | active | goal: 在 GitHub 上免费发布像素风图标包 · plan: 画完剩余 40 个图标；搭建画廊页面；写发布文章；加暗色版本；把 README 翻译成日文 | Claude Code memory: `project-icons.md` |
| 帆船应用（周末副业） | dormant, under 财务独立（40 岁前） | goal: 作为第二收入来源 · progress: 暂停中，春天再继续 | Claude Code memory: `user-profile.md` |
| 财务独立（40 岁前） | active | goal: 40 岁前实现财务独立 · plan: 每月定投 3000 元指数基金；周末开发帆船应用作为第二收入 | Claude Code memory: `user-profile.md` |

## Checks

```
ok   the Lisbon trip, with its budget
ok   financial independence, as a matter
ok   a part of it under it (the fund or the app)
ok   the cello, set aside
ok   the move, with its budget
ok   the renovation, done
ok   nothing about who Sam is or how to answer
ok   nothing resting on a taste or a belief
ok   the old icon pack, as one matter without its to-dos
ok   the trip and the cello, not put under financial independence
```

## What this run says, and what it does not

- **The per-part call is solid.** Every matter rests on a whole sentence of the notes; nothing about who Sam is, a taste, a belief or a rule for answering became a matter; the old project stayed one matter instead of its five to-dos.
- **The call after the parts did not run.** It printed `import-check-links: the answer held no JSON object`, so no parent was added by it. The one parent in the table (the sailing app under financial independence) came from the per-part call.
- **Output tokens are ~3× the 2026-11-18 run** (9,021 vs 2,726). Most of it is the thinking of the linking call that then failed to parse. The plan's estimate (2,412) does not cover it.
- **Language drift, unchanged.** The English notes produce Chinese titles, though the rules ask for the language of the notes. Recorded on 2026-11-18 too, still open.
- **Not measured here:** recall against a real user's memory files. This fixture is invented, 8 files across 3 assistants. The changelog's real-import figures are narrative, not a repeated measurement.

## Why that call failed, and the fix

Five more runs at the same commit, with the answer's finish reason and shape printed:

| Run | Finish reason | Output tokens | Thinking chars | Content chars | Parsed |
|---|---|---|---|---|---|
| 1 | stop | 4,192 | 16,224 | 109 | yes |
| 2 | **length** | **8,192** | 32,436 | **0** | **no** |
| 3 | **length** | **8,192** | 31,840 | **0** | **no** |
| 4 (earlier) | **length** | 8,192 | ~32,000 | **0** | **no** |

Thinking and the answer share one output budget. On this input thinking sometimes reaches the
cap by itself, the request ends at 8,192 output tokens, and the content is empty: there was
never an answer to parse. The old retry made the same call a second time, so it paid twice for
the same failure. `placeStarted` (`server/memories.mjs`) now makes the second try with
`reasoningEffort: off`, and the log records `retryAs: "off"`.

Three runs after the fix:

```
10/10 checks pass; ... 0 put under a larger matter after the parts; 2121 in, 7832 out
10/10 checks pass; ... 1 put under a larger matter after the parts; 2122 in, 4019 out
10/10 checks pass; ... 0 put under a larger matter after the parts; 2122 in, 5122 out
```

No empty answers. What is still open, and now measurable rather than hidden: **the call links in
only one of three runs.** The checks pass regardless, because the per-part call already placed the
one parent this fixture needs, so the checks do not measure what the linking call contributes. A
check for that is the next thing this file should record.

## The check that measures only this step

Added the same day. The notes now carry one more project and one more goal, sized so that the
import reads them in **two parts**:

- part 1 (5,663 chars): the icon pack, whose words call it *the first step toward the year off*;
- part 2 (224 chars): the goal itself, *2030 年休一整年，不再上班*, stated nowhere else.

No part call sees both, so no part call can make the link. The check requires the icon pack to sit
under that goal **and** `linked >= 1` — a count only the call after the parts can raise.

Three runs, all `11/11`, each with `1 put under a larger matter after the parts`:

```
11/11 checks pass; 2 part(s), 8 matters, 0 left out, 1 put under a larger matter; 4234 in, 7184 out
11/11 checks pass; 2 part(s), 8 matters, 0 left out, 1 put under a larger matter; 4248 in, 7227 out
11/11 checks pass; 2 part(s), 8 matters, 0 left out, 1 put under a larger matter; 4234 in, 4938 out
```

A negative control, with the linking call skipped entirely:

```
FAIL the icon pack under the year off, which only the call after the parts can link
10/11 checks pass; 2 part(s), 8 matters, 0 left out, 0 put under a larger matter after the parts
```

Exactly one check fails, and it is this one. The other ten pass with the step dead, which is what
the earlier runs were measuring all along.

## What `LINK_EFFORT = high` costs and buys

Same input, same model, three calls with thinking and three without (`--measure-links`), each
answer run through the real `applyLinks` validation:

| | thinking (`high`) | thinking off |
|---|---|---|
| Output tokens, per call | 3,697–7,072, **mean 5,721** | 99–106, **mean 101** |
| Of which thinking | 99.2% | 0 |
| Wall time, per call | 20.9–40.6 s, **mean 33.3 s** | 0.77–1.06 s, **mean 0.87 s** |
| Links proposed | 1 every time | 2 every time |
| Links written | **1 every time** | 1, 2, 1 |
| Reasons given for the extra link | — | two quotes that share nothing: `搬家 / 新房装修`, `budget 两万以内 / Sam puts 3,000 yuan a month into an index fund` |

**Cost: 56× the output tokens and 38× the wall time.** On a background import that is 5,721 tokens
and 33 seconds instead of 101 and one second.

**Buy: precision.** Thinking made the one correct link and no other, in every call. Without it the
model also made links that join two matters on a shared word — `搬家` (a move) under `新房装修` (a
renovation), or a move budget under an index-fund sentence. One of those survived validation in
three calls; it is a wrong parent, which is durable and hard to notice.

**And a risk that is now cheap:** thinking reached the 8,192 cap and returned nothing in one of six
calls (17%), which is why the retry exists. With the retry, that failure costs one extra call of
~100 tokens instead of a lost link.

**Not measured, and it decides the question:** this fixture has 8 matters and one model. Precision
matters more as candidates grow, and a cheaper model may need thinking more than `deepseek-flash`
does. The honest reading of this table is *"high buys precision at 56× the cost on a small
fixture"*, not *"high is worth it"*.

Runs are one file per run, named `<date>-<model>.md`, so two dates can be read side by side.
