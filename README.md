<h1 align="center">OpenWorld</h1>

<p align="center"><strong>Turn memories from your AI conversations into a 3D world you can explore.</strong></p>

<p align="center">The records you choose shape the landscape, buildings and objects.<br>Rotate the scene, zoom in and click an object to read the memories linked to it.</p>

<p align="center"><strong><a href="https://chaos-xxl.github.io/protocol-chaos/?world=diver&amp;lang=en">Live demo</a></strong> · <a href="#your-own-world">Setup</a> · <a href="#protocol-chaos-in-detail">Protocol</a> · <a href="docs/README.zh-CN.md">简体中文</a></p>

<a name="eight-people-eight-worlds"></a>

<p align="center">
  <a href="https://chaos-xxl.github.io/protocol-chaos/?world=diver&amp;lang=en">
    <picture>
      <source media="(prefers-reduced-motion: no-preference)" type="image/avif" srcset="docs/media/openworld/overview.avif">
      <img src="docs/media/openworld/overview.jpg" width="100%" alt="Three sets of records produced a forest, an island and a snowy mountain. Click to open the live demo.">
    </picture>
  </a>
</p>

<p align="center">Explore a <a href="https://chaos-xxl.github.io/protocol-chaos/worlds/ranger.html?world=ranger&amp;lang=en">forest</a>, <a href="https://chaos-xxl.github.io/protocol-chaos/worlds/diver.html?world=diver&amp;lang=en">island</a> and <a href="https://chaos-xxl.github.io/protocol-chaos/worlds/skier.html?world=skier&amp;lang=en">snowy mountain</a> built from different memories.<br><sub>The demo uses fictional records. No installation or sign-in required.</sub></p>

## Your own world

OpenWorld generates a web page on your computer that you can open offline. Use your saved memories to build a world, or [try it with one note](#try-it-with-one-note).

<a name="when-one-story-becomes-many"></a>

### Build from saved memories

OpenWorld reads the records you choose from [Protocol Chaos](#protocol-chaos-in-detail), the open memory protocol in this repository. It lets authorised AI assistants share the same records.

1. On macOS or Linux with Node.js 20 or later, send the instructions below to an assistant that can run commands on your computer.
2. Review the [setup and import options](integrations/skills/openworld/SKILL.md) on first use. Choose the records to include. Your assistant groups them by subject, and OpenWorld builds the scene.
3. Open the private page and click a marked object to see its records. By default, you see the titles. You can also [keep the text in a separate file](fangcun/user/README.md#在本机看物件和事情的联系) and load it when needed.

<details>
<summary>Copy these instructions for your AI assistant</summary>

~~~text
Read https://github.com/chaos-xxl/protocol-chaos/blob/main/integrations/skills/openworld/SKILL.md
Check whether Protocol Chaos is connected. Show me a dry run and wait for my approval before installing or importing anything.
Use only the records I choose. Ask whether to put them in a private page or in a separate file.
Show me how to open my world and which files contain personal information.
~~~

</details>

Private pages and notes files contain plain text. Your assistant may send what it reads to its model provider. [Review data and permissions](#your-data).

### Try it with one note

Place one note in a preset bay without connecting an assistant or importing any history. With [Node.js 20 or later](https://nodejs.org/) on your computer, run this in a terminal.

~~~sh
npx protocol-chaos-fangcun@0.8.0 --first --open
~~~

For English controls, append `?lang=en` to the local page address.

1. Choose **Bring a story**, write a note, pick an object and select **Bring it here**.
2. Click the object in the scene to read your note.
3. **Choose Save notes before you close the page.** Next time, choose **Bring a story → Import notes** and select the file. Keep it private. It contains plain text.

<details>
<summary>Watch how to add and read a note using fictional data</summary>

<p align="center">
  <a href="fangcun/user/README.md">
    <picture>
      <source media="(prefers-reduced-motion: no-preference)" type="image/avif" srcset="docs/media/openworld/camera-en.avif">
      <img src="docs/media/openworld/camera-en.jpg" width="100%" alt="Add one note to a preset scene, choose an object and click it to read the note.">
    </picture>
  </a>
</p>

</details>

## Explore your world

- **Find a memory.** On your private page, use **Explore** to search for a record and locate its object. Follow links to older records when available.
- **Change the view.** Switch the weather and art style, hide markers or save a picture of the scene.
- **Keep it on your desktop.** The desktop app can fold into a small floating window. [Supported platforms and build instructions](fangcun/desktop/README.md).

<details>
<summary>Watch the weather and art style change</summary>

<p align="center">
  <a href="https://chaos-xxl.github.io/protocol-chaos/worlds/diver.html?world=diver&amp;lang=en&amp;weather=rain">
    <picture>
      <source media="(prefers-reduced-motion: no-preference)" type="image/avif" srcset="docs/media/openworld/weather.avif">
      <img src="docs/media/openworld/weather.jpg" width="100%" alt="Rain falls on the same island before it changes from clay to ink.">
    </picture>
  </a>
</p>

</details>

<details>
<summary>See the desktop window expand and fold</summary>

<p align="center">
  <a href="fangcun/desktop/README.md">
    <picture>
      <source media="(prefers-reduced-motion: no-preference)" type="image/avif" srcset="docs/media/openworld/desktop-en.avif">
      <img src="docs/media/openworld/desktop-en.jpg" width="100%" alt="The full bay and its compact desktop view with weather controls.">
    </picture>
  </a>
</p>

</details>

## How it works

<a name="on-top-openworld-draws-them"></a>

Your assistant groups related records and identifies places and objects. The largest group determines the terrain. Two other groups add details. OpenWorld renders the scene locally with three.js. The one-note trial uses a preset scene. The online demos include hand-written tours.

[How records shape a scene](docs/openworld-guide.md) · [Composition rules](fangcun/user/COMPOSE.md) · [Source code](fangcun/README.md)

<a name="run-it"></a>
<a name="the-eight-worlds-on-your-computer"></a>

[Explore eight scenes in your browser](https://chaos-xxl.github.io/protocol-chaos/?lang=en) or [run them from source](fangcun/README.md#run-it).

## Protocol Chaos in detail

<a name="underneath-protocol-chaos-keeps-the-matters"></a>

**Protocol Chaos is an open memory protocol for AI assistants.** This repository includes a standalone MCP server. Keep your records on your own computer or server and let authorised assistants use them across conversations.

Each record preserves the original words, its revision history and links to related records. You can review what each assistant has read and revoke its access. OpenWorld uses these records to build a 3D scene.

<a name="for-personal-agent-builders"></a>
<a name="what-the-protocol-defines"></a>
<a name="implementing-the-protocol"></a>

### Use the memory on its own

On macOS or Linux with Node.js 20+, preview setup first. If you agree with the proposed changes, run it again without `--dry-run`.

~~~sh
npx protocol-chaos init --dry-run
~~~

[Installer and background organiser](server/README.md#installer) · [Agent plugin](integrations/agent-plugin/README.md) · [Manual MCP setup](docs/protocol-guide.md#use-the-memory-on-its-own) · [For agent builders](docs/protocol-guide.md#for-personal-agent-builders) · [Data model](docs/protocol-guide.md#what-the-protocol-defines)

### Your data

- Save the starter’s notes file, `*.private.html` and `*.local.json` on your device. They contain **unencrypted text**. Share a scenery image only after checking what the scene reveals.
- The offline renderer does not upload your records. A connected assistant may send the content it reads to its model provider. Review permissions, imports and background processing [before connecting](docs/protocol-guide.md#your-data).

<a name="next-for-the-protocol"></a>
<a name="faq"></a>
<a name="repository-contents"></a>

## Where it stands

<p align="center">
  <a href="https://www.npmjs.com/package/protocol-chaos"><img alt="npm: protocol-chaos" src="https://img.shields.io/npm/v/protocol-chaos?label=protocol-chaos"></a>
  <a href="https://www.npmjs.com/package/protocol-chaos-fangcun"><img alt="npm: protocol-chaos-fangcun" src="https://img.shields.io/npm/v/protocol-chaos-fangcun?label=openworld"></a>
  <a href="PROTOCOL.md"><img alt="Specification: draft 0.3" src="https://img.shields.io/badge/specification-draft%200.3-informational"></a>
  <a href="https://github.com/chaos-xxl/protocol-chaos/actions/workflows/test.yml"><img alt="Tests" src="https://github.com/chaos-xxl/protocol-chaos/actions/workflows/test.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="License: Apache 2.0" src="https://img.shields.io/badge/license-Apache_2.0-blue"></a>
</p>

The protocol is at **draft 0.3**. The [Node](server/README.md) and [Python](implementations/python/README.md) implementations pass the [89 conformance checks](conformance/README.md). A [round-trip test](server/test/portability.test.mjs) moves records from Node to Python and back. Eleven assistants have setup adapters. [Real-session evidence](docs/status.md) covers a smaller set.

[Specification](PROTOCOL.md) · [Implement a server](docs/protocol-guide.md#implementing-the-protocol) · [Next steps](docs/protocol-guide.md#next-for-the-protocol) · [Changelog](CHANGELOG.md) · [FAQ](docs/protocol-guide.md#faq) · [Repository map](docs/protocol-guide.md#repository-contents)

## Build it with us

[Report a mobile issue](https://github.com/chaos-xxl/protocol-chaos/issues/6), [work on a scene](docs/openworld-guide.md#build-it-with-us) or contribute to the protocol and server. If you find the project useful, you can **star the repository**.

[Discussions](https://github.com/chaos-xxl/protocol-chaos/discussions) · [Issues](https://github.com/chaos-xxl/protocol-chaos/issues) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

## About

OpenWorld and Protocol Chaos were created by Xue Xinglong ([@chaos-xxl](https://github.com/chaos-xxl)), and are part of the Chaos family, alongside Doctor Chaos. They are licensed under the [Apache License 2.0](LICENSE). OpenWorld draws with [three.js](https://threejs.org) (MIT).

The ink outlines, hatching, water strokes and paper texture in OpenWorld’s hand-drawn mode are adapted from [Little City’s rendering code](https://github.com/yaoderek/littlecity.io/tree/687cfec8f49414cb1d8a67d303015a98129e5aed/src/render). Thanks to [Derek Yao](https://github.com/yaoderek) and the contributors to [Little City](https://littlecity.io/) for sharing their work under the [MIT license](fangcun/user/NOTICE#L49-L75).
