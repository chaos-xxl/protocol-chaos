# Protocol Chaos as an agent plugin

One plugin that connects Claude Code, Codex and GitHub Copilot CLI to the same Protocol Chaos repository on your machine, so that the matters you tell one assistant about are there for the others.

It adds three things to each assistant:

- **The `protocol_chaos` MCP server.** It runs on this machine with `npx protocol-chaos`, and keeps the repository in `~/.protocol-chaos`, or in `$PROTOCOL_CHAOS_DATA` when that is set. Every assistant on the machine shares that one repository.
- **The skill `protocol-chaos`.** When to read the directory and open the matters a message is about, and when to record the user's words: the server's own instructions, for assistants that do not show those to their model.
- **A `SessionStart` hook.** Before a session's first answer, a map of the open matters: one line each, parts under the matter they belong to, the most recently changed first, each with its id. Nothing is added to later turns; the model opens the matters a message is about itself, by id.

You need Node.js 20 or later, for `npx`.

## Install

**Claude Code**

```text
/plugin marketplace add chaos-xxl/protocol-chaos
/plugin install protocol-chaos@protocol-chaos
```

**Codex**

```sh
codex plugin marketplace add chaos-xxl/protocol-chaos
```

Then install Protocol Chaos from the plugin directory. Codex runs a plugin's hooks only after you trust them: open `/hooks` in the CLI, or **Settings > Hooks** in the desktop app, and trust the `SessionStart` hook.

**GitHub Copilot CLI**

```sh
copilot plugin marketplace add chaos-xxl/protocol-chaos
copilot plugin install protocol-chaos@protocol-chaos
```

If `npx protocol-chaos init` already connected an assistant, that assistant has the server twice once the plugin is installed. Keep one: `npx protocol-chaos uninstall --only claude-code` (or `codex`, `copilot`) removes what init added for it, and leaves the repository as it is.

## What leaves this machine

- The server and the hook run on this machine and read the repository file there. Neither sends your messages anywhere: the assistant decides on its side what to read, and asks for it by id (§10 of the [protocol](../../PROTOCOL.md)).
- What the assistant reads, the map included, goes into its model's context, and so to the provider of that model.
- The map lists the open matters (emerging, active, waiting), counts the ones set aside (dormant), and leaves out the ones done or cancelled. It is cut to about 3,000 characters. Each time it is shown, a Use in `trace.jsonl` records which matters it listed, never what they say (§8.8).
- The hook fails open: when the repository cannot be read, it adds nothing and the session starts as it would without it.

## How it is put together

- The server runs as the repository's owner, without `--client`, so each assistant names itself when it writes, as the skill says.
- The plugin pins the package version it was released with (`protocol-chaos@0.3.2` in this version). Updating the plugin moves the pin.
- `plugin.json` and `mcp.json` follow [Agent Plugins](https://agent-plugins.org) 1.0.0, which Codex reads. `.claude-plugin/plugin.json` and `.mcp.json` are the same in Claude Code's format, which Copilot CLI also reads. The hook is in `hooks/hooks.json`, in the format Claude Code and Codex share: Agent Plugins 1.0.0 has no portable hooks, and the hooks of 1.1.0 are a working draft.
- These files are generated: edit `scripts/agent-plugin.mjs` and run `node scripts/agent-plugin.mjs`. A test fails when they are out of date.
- The hook is `protocol-chaos hook session-start` (`server/hook.mjs`). The map is the one the Hermes plugin shows (`server/overview.mjs`); a test checks the two give the same text.

## Status

- `claude plugin validate` passes for the plugin and the marketplace on Claude Code 2.1.7. In one Claude Code 2.1.7 session with the plugin loaded by `--plugin-dir`, on a fictional repository, the model listed the open matters the hook had shown, and the hook recorded the Use.
- The hook's output is the `SessionStart` format that Claude Code and Codex document (`hookSpecificOutput.additionalContext`).
- Not tried yet in Codex or Copilot CLI. Copilot CLI's handling of a `SessionStart` hook's context is not checked.
- A repository on another machine (the Remote setup in [server/README.md](../../server/README.md#remote)) is not covered by the plugin: connect it as that section describes.
