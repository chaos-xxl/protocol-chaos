# Protocol Chaos and Open Memory Protocol

[Protocol Chaos](../README.md) · [中文](omp.zh-CN.md) · [Implementation report](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/discussions/133)

**Evidence as of 30 December 2026.** Protocol Chaos has its own [draft 0.3](../PROTOCOL.md), implementations and conformance suite. Our contributions to Open Memory Protocol (OMP) include a runtime review, measurements and proposals. Use the links below to distinguish the text that landed from the ideas under review.

## How much fits at session start?

Siva Ragavan authored [PR #117](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117), merged on 29 December. It adds optional `prime` to the [runtime v0.1 proposal](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/blob/f9c5fa398ee09077eda6db138146623133e68a32/core-protocol/RUNTIME.md#L493-L508). A harness can ask a memory system for a short list before the first turn.

- [Our review](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117#pullrequestreview-6343279275) raised two implementation questions. The [author confirmed both changes](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117#issuecomment-7790947882). A harness may call `prime` again after clearing or compacting context. The budget counts Unicode code points in returned titles and bodies, excluding the harness’s formatting.
- Credit for the budget and the **omitted count** is shared with [@arvindram27 in the PR description](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117). The count helps distinguish a short list from one cut for size.
- [R-9](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/blob/f9c5fa398ee09077eda6db138146623133e68a32/core-protocol/RUNTIME.md#L657) cites [our measurements](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117#issuecomment-7793602182). The draft sets **no default, floor or ceiling**. A 4,000-character allowance was one measurement. The [native hook](../server/hook.mjs) instead budgets the full rendered text, including instructions and IDs. Its own settings serve that separate purpose.

| Complete lists of titles plus one-line progress | 3,000 code points | 4,000 code points |
| --- | ---: | ---: |
| Reported on #117, 16 simulated and 8 fictional stores | 19 / 24 | 23 / 24 |
| Reproducible subset here, 8 public fictional stores | 3 / 8 | 7 / 8 |

Most titles were Chinese. This measures fit, without testing recall quality or token savings. A [follow-up](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117#issuecomment-7838408297) reports English translations of one fictional store. Those translations cannot establish the distribution of a real English-language store.

### Reproduce the public subset

From a checkout with Node.js 20+, run the following command. It needs no installation or credentials.

~~~sh
node examples/prime-budget.mjs
~~~

The [script](../examples/prime-budget.mjs) uses the [native overview](../server/overview.mjs) to find the listed entries in the [eight frozen fixtures](../fangcun/user/examples/). It counts each title and progress line by code point. Dormant records are counted separately by the map and excluded from this list. The largest example totals 4,004. The other 16 simulated stores from the [benchmark](../eval/matters/README.md) are outside this checkout.

## Two proposals from implementation work

| Question | Native evidence | OMP status |
| --- | --- | --- |
| What if a writer edits an old version? | [The fixed test cited upstream](https://github.com/chaos-xxl/protocol-chaos/blob/cfdb37265b0f5a168011c1f1c17437c4acd9dd0a/conformance/tests/core.mjs#L402-L415) rejects a stale write without adding words. [Try two clients](../examples/reschedule.mjs). | [PC-2, #139](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/issues/139) proposes keeping branching as the default and letting a store declare refusal and the scope of its atomic check. [Author’s summary and limits of the locking evidence](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/issues/139#issuecomment-8208630071). Open. |
| Is this the user’s exact wording, or did the user ask the assistant to write it? | [Accounts](../PROTOCOL.md#44-accounts) keep source words. [Revisions](../PROTOCOL.md#48-revisions) connect changes to evidence. | [PC-5, #149](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/issues/149) proposes a caller-declared `verbatim` hint for the whole text of one revision. It gives no extra authority or proof of authorship. Open. |

The [contributed proposal #94](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/94) and the [experimental registry submission](https://github.com/The-AI-Disclosures-Project/omp-implementations/pull/3) are pending. See the [scope clarification](https://github.com/The-AI-Disclosures-Project/omp-implementations/pull/3#issuecomment-8056052992). The [89 checks](../conformance/README.md) test **Protocol Chaos**. No OMP certification is claimed. The experimental adapter is outside this release.

Run the Node and Python checks independently against temporary repositories on a POSIX system with Python 3.

~~~sh
npm ci --ignore-scripts
npm run test:conformance
node conformance/run.mjs --stdio "python3 implementations/python/server.py --data {tmp}" --levels core,entities,authorization,trace,tasks,search,sync,undo
node --test server/test/portability.test.mjs
~~~
