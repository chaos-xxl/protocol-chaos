# Protocol Chaos

An open memory protocol and MCP server for AI assistants. You control the store and who can access it.

**Across assistants**　With a shared store, Claude&nbsp;Code can read updates from Codex.

**By project or plan**　Ten chats about one trip can share a single itinerary and budget.

**In your own words**　Each edit links to your exact words. Inferences get a separate label.

<a href="https://chaos-xxl.github.io/protocol-chaos/memory/?lang=en#demo">
  <picture>
    <source media="(max-width: 700px)" srcset="docs/media/memory-en-narrow.webp">
    <img src="docs/media/memory-en.webp" alt="In this simulation, Codex records Saturday and Dad’s camera. Claude Code changes the date to Sunday. Both messages stay with one plan.">
  </picture>
</a>

**[Try the handoff →](https://chaos-xxl.github.io/protocol-chaos/memory/?lang=en#demo)** · [Setup](#connect-an-assistant) · [Spec](PROTOCOL.md) · [中文](docs/README.zh-CN.md)

<a name="openworld"></a>

Looking for the islands? [OpenWorld has its own repository](https://github.com/chaos-xxl/openworld).

## Try a change of plan

In this simulation, you tell Codex to remember the camera for a family photo. Later you mention only the new date to Claude&nbsp;Code. Both messages belong to one plan.

**Can Codex put Saturday back using its old copy?**

The server rejects the stale edit with `VERSION_CONFLICT`. A fresh session reads Sunday, Dad’s old camera and both original messages.

[Run the example](examples/reschedule.mjs) with Git and Node.js 20+. Two MCP clients simulate the handoff in a temporary store. A third session checks the result. The script runs without Codex, Claude&nbsp;Code or a model.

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

- **Event** · A stable ID connects both assistants to the photo plan. The plan can be part of a larger trip.

- **Account** · The request and the change of date each keep their original wording. Later edits leave both intact.

- **Revision** · Each edit identifies the assistant, the fields it changed and the message it relied on.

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

To preview a Codex-only setup without importing existing notes or running a background organizer, use the following command.

~~~sh
npx protocol-chaos init --only codex --organizer none --no-import --dry-run
~~~

Replace `codex` with your assistant. See [adapter coverage and real-session evidence](docs/status.md).

[Installer and uninstall](server/README.md#installer) · [Agent plugin](integrations/agent-plugin/README.md) · [Manual setup](docs/protocol-guide.md#use-the-memory-on-its-own) · [Remote access](server/README.md#remote)

### Your data

Connected assistants decide what to record. A configured [organizer](server/README.md#organizing-in-the-background) can process new notes after a turn and on a schedule. A model provider may receive the text an assistant or organizer reads.

`npx protocol-chaos uninstall --dry-run` previews disconnection. Uninstalling keeps the [data](server/README.md#storage).

## Open Memory Protocol

**How much memory fits at the start of a chat?**

Count each listed title and one line of progress. In eight public, fictional stores, 4,000 Unicode code points held seven complete lists. The last one needed just four more.

[Try a budget of 4,004 →](https://chaos-xxl.github.io/protocol-chaos/memory/?lang=en#omp)

Including 16 more simulated stores, [our full measurement](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/pull/117#issuecomment-7793602182) found that 4,000 code points held **23 of 24** lists. Most titles were Chinese. This measures how much text fits. Recall and token savings require separate tests.

[R-9 in the merged runtime draft](https://github.com/The-AI-Disclosures-Project/Open-Memory-Protocol/blob/f9c5fa398ee09077eda6db138146623133e68a32/core-protocol/RUNTIME.md#L657) cites the measurement and leaves the budget to implementations.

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

[OpenWorld (方寸)](https://github.com/chaos-xxl/openworld) turns records you select into an explorable 3D scene. In the example above, the camera on the island can tell you about **Sunday’s photo**.

[Explore eight fictional worlds](https://chaos-xxl.github.io/openworld/?world=diver&lang=en#people), try the [four-field handoff](docs/openworld-guide.md) or [make your own world](https://github.com/chaos-xxl/openworld#your-own-world).

<a name="implementing-the-protocol"></a>
<a name="next-for-the-protocol"></a>
<a name="faq"></a>
<a name="repository-contents"></a>

## Where it stands

The protocol is at **draft 0.3**. The [Node](server/README.md) and [Python](implementations/python/README.md) implementations pass the [89 conformance checks](conformance/README.md). A [round-trip test](server/test/portability.test.mjs) moves records from Node to Python and back.

Eleven assistants have setup adapters. [Real-session evidence](docs/status.md) covers a smaller set.

[Specification](PROTOCOL.md) · [Implement a server](docs/protocol-guide.md#implementing-the-protocol) · [Next steps](docs/protocol-guide.md#next-for-the-protocol) · [Changelog](CHANGELOG.md) · [FAQ](docs/protocol-guide.md#faq) · [Repository map](docs/protocol-guide.md#repository-contents)

## Build it with us

Bring a small, fictional case where a memory was lost, used out of context or changed incorrectly. [Propose a test](CONTRIBUTING.md) · [Issues](https://github.com/chaos-xxl/protocol-chaos/issues) · [Report security concerns privately](SECURITY.md)

## About

Created by [Xue Xinglong](https://github.com/chaos-xxl). [Apache 2.0](LICENSE). [npm](https://www.npmjs.com/package/protocol-chaos) · [Evaluation methods and results](eval/README.md) · [Test workflow](.github/workflows/test.yml)
