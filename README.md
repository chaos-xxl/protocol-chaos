# Protocol Chaos

**An open memory protocol and MCP server that lets AI assistants pick up a plan where you left it.** Keep the current plan, its history and the words behind each change in one repository you control. One assistant can resume in a fresh chat. Several can work on the same record.

**[Run the example](#try-a-change-of-plan)** · [Read the spec](PROTOCOL.md) · [Connect an assistant](#connect-an-assistant) · [Open Memory Protocol contributions](#open-memory-protocol) · [中文](docs/README.zh-CN.md)

<a name="openworld"></a>

> Looking for the 3D islands? **[OpenWorld now has its own repository](https://github.com/chaos-xxl/openworld)** · [Explore eight worlds](https://chaos-xxl.github.io/openworld/?world=diver&lang=en#people)

## Try a change of plan

You want a family photo at the beach on Saturday. Bring Dad’s old camera. In another chat, you move the trip to Sunday. What should the next assistant see?

| What happens | What the next reader gets |
| --- | --- |
| The first assistant records the plan and a constraint. | Saturday · Dad’s camera |
| The second changes only the day. | **Sunday** · Dad’s camera |
| The first tries to write from its old copy. | `VERSION_CONFLICT` · still **Sunday** · Dad’s camera |

Run two MCP clients against an empty temporary repository with Node.js 20+. The [example](examples/reschedule.mjs) reopens the record in a third session and checks both original messages. It removes its temporary files on exit. No model or assistant setup required.

~~~sh
git clone https://github.com/chaos-xxl/protocol-chaos.git
cd protocol-chaos
npm ci --ignore-scripts
node examples/reschedule.mjs
~~~

This exercises the storage contract. Whether an assistant notices a change or recalls the right record is a [separate evaluation](eval/matters/README.md).

<a name="protocol-chaos-in-detail"></a>
<a name="underneath-protocol-chaos-keeps-the-matters"></a>
<a name="for-personal-agent-builders"></a>
<a name="what-the-protocol-defines"></a>

## What an assistant can rely on

A long-running matter is an **Event** with a stable ID. A user’s words are stored as **Accounts**. A **Revision** records who changed which fields and the evidence they used. You can follow a project into its parts, correct one detail and trace it back to the original statement.

| Need | Protocol rule | Working code |
| --- | --- | --- |
| Resume a conversation | [Read a directory, then open the relevant records](PROTOCOL.md#81-core) | [Session map](server/overview.mjs) |
| Keep a correction intact | [Check the version on a structured edit](PROTOCOL.md#52-versions) | [Conflict tests](conformance/tests/core.mjs) |
| Limit and review access | [Grants](PROTOCOL.md#87-authorization) and [Trace](PROTOCOL.md#88-trace) | [Server](server/README.md#tool-groups) |
| Move to another implementation | [Export and import](PROTOCOL.md#86-export-and-import) | [Node → Python → Node](server/test/portability.test.mjs) |

<a name="use-the-memory-on-its-own"></a>

## Connect an assistant

On macOS or Linux with Node.js 20+, preview which settings would change. Review the proposed assistants, imports and background work before running the command without `--dry-run`.

~~~sh
npx protocol-chaos init --dry-run
~~~

For a narrower setup, try `npx protocol-chaos init --only codex --organizer none --no-import --dry-run`. Replace `codex` with the assistant you use. [Installer and uninstall](server/README.md#installer) · [Agent plugin](integrations/agent-plugin/README.md) · [Manual setup](docs/protocol-guide.md#use-the-memory-on-its-own) · [Remote access](server/README.md#remote)

### Your data

Connected assistants decide what to record. A configured [organizer](server/README.md#organizing-in-the-background) can process new notes after a turn and on a schedule. A model provider may receive the text an assistant or organizer reads. `npx protocol-chaos uninstall --dry-run` previews disconnection. Uninstalling keeps the [data](server/README.md#storage).

## Open Memory Protocol

How much memory fits at the start of a session? In [24 simulated and fictional stores](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117#issuecomment-7793602182), a budget of 4,000 Unicode code points held all listed titles and one-line updates in **23 of 24**. Most titles were Chinese. [R-9 in the merged runtime draft](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/blob/f9c5fa398ee09077eda6db138146623133e68a32/core-protocol/RUNTIME.md#L657) cites the measurement and leaves the budget to implementations.

Siva Ragavan authored [#117](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117). [Our review](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117#pullrequestreview-6343279275) helped clarify what counts against the budget and when an assistant can request memory again. [Reproduce the eight public cases and see the open proposals](docs/omp.md).

<a name="eight-people-eight-worlds"></a>
<a name="openworld-and-protocol-chaos"></a>
<a name="when-one-story-becomes-many"></a>
<a name="build-from-saved-memories"></a>
<a name="your-own-world"></a>
<a name="explore-your-world"></a>
<a name="how-it-works"></a>
<a name="on-top-openworld-draws-them"></a>
<a name="run-it"></a>
<a name="the-eight-worlds-on-your-computer"></a>

## Built with Protocol Chaos

[OpenWorld (方寸)](https://github.com/chaos-xxl/openworld) turns records you select into an explorable 3D scene. In the example above, the camera on the island can tell you about **Sunday’s photo**. Try the [four-field handoff](docs/openworld-guide.md) or [make your own world](https://github.com/chaos-xxl/openworld#your-own-world).

<a name="implementing-the-protocol"></a>
<a name="next-for-the-protocol"></a>
<a name="faq"></a>
<a name="repository-contents"></a>

## Where it stands

The protocol is at **draft 0.3**. The [Node](server/README.md) and [Python](implementations/python/README.md) implementations pass the [89 conformance checks](conformance/README.md). A [round-trip test](server/test/portability.test.mjs) moves records from Node to Python and back. Eleven assistants have setup adapters. [Real-session evidence](docs/status.md) covers a smaller set.

[Specification](PROTOCOL.md) · [Implement a server](docs/protocol-guide.md#implementing-the-protocol) · [Next steps](docs/protocol-guide.md#next-for-the-protocol) · [Changelog](CHANGELOG.md) · [FAQ](docs/protocol-guide.md#faq) · [Repository map](docs/protocol-guide.md#repository-contents)

## Build it with us

Bring a small, fictional case where a memory was lost, used out of context or changed incorrectly. [Propose a test](CONTRIBUTING.md) · [Issues](https://github.com/chaos-xxl/protocol-chaos/issues) · [Report security concerns privately](SECURITY.md)

## About

Created by [Xue Xinglong](https://github.com/chaos-xxl). [Apache 2.0](LICENSE). [npm](https://www.npmjs.com/package/protocol-chaos) · [Evaluation methods and results](eval/README.md) · [Test workflow](.github/workflows/test.yml)
