# Status: what runs, what is verified, what is not

Verification snapshot from 2026-12-02, tested with `protocol-chaos` 0.3.1 (draft 0.3). See the [changelog](../CHANGELOG.md) for subsequent releases and [npm](https://www.npmjs.com/package/protocol-chaos) for the current package. The results below apply to the tested version.

This page exists because "supports 11 assistants" and "verified on 11 assistants" are different
claims, and only the first one is true today. Everything below is derived from the code and the
test suite in this repository, not from intent.

## Four levels, and what each one proves

| Level | What it checks | Needs the app? |
|---|---|---|
| **L1 — setup** | `init` writes the right file or command for this app, and `uninstall` puts it back | No. `server/test/install.test.mjs` |
| **L2 — protocol** | A server answers the operations of draft 0.3 correctly | No. `conformance/` |
| **L3 — plugin** | The Hermes plugin's own behaviour | No. `integrations/hermes/tests` (Python) |
| **L4 — real session** | An assistant's model actually reads the directory, records words, and later reads them back | **Yes.** Not automated. |

L1 to L3 run in CI on every push. **L4 does not run anywhere.** No test can start Claude Code,
Cursor or Hermes and read what their model did. So L4 is a human observation, and the honest
record of it is the column at the bottom of this page.

## Automated today

```
server tests        60 tests      npm run test:server    (one is the round trip between the two implementations)
conformance         89 checks     npm run test:conformance   (core 45, entities 21, authorization 7, trace 4, tasks 3, search 3, sync 3, undo 3)
eval                86 tests      npm run test:eval
Hermes plugin       34 tests      npm run test:hermes
```

`npm test` runs all four. The counts above are from 2026-12-02 on Node 24.13.0.

## The 11 setup adapters

`init` gives every connected app an MCP server named `protocol_chaos`. The columns say what else
it has to do, because the apps differ in whether their model is shown a server's instructions at
all.

| App | `init` writes to | How its model gets the rules | Can be the organizer | Import reads its memories | Real session recorded |
|---|---|---|---|---|---|
| Claude Code | `claude mcp add --scope user` | server instructions | **yes** | yes | no |
| Codex | `~/.codex/config.toml` | standing instructions file | **yes** | yes | no |
| DeepSeek Harness | its MCP client config | server instructions | **yes** (default; `high` thinking) | yes | partly — 2026-11-17, 0.2.4: a plan recorded, then read back in a new session; a changed constraint not yet tried |
| Hermes | `~/.hermes/.env` + `hermes config set` + plugin | server instructions | no (the plugin records) | yes | **yes — the author's daily use** |
| Kiro | `~/.kiro/settings/mcp.json` | global steering file | no | yes | no |
| Cursor | `~/.cursor/mcp.json` | a skill | no | yes | no |
| OpenCode | `opencode.jsonc` / `opencode.json` | server instructions (OpenCode shows them) | no | yes | no |
| OpenClaw | `openclaw mcp set` + `AGENTS.md` | `AGENTS.md` | no | yes (30 newest daily notes) | no |
| Claude Desktop | `claude_desktop_config.json` | `--instructions-in-tools` (a tool's description) | no | yes | no |
| GitHub Copilot | `~/.copilot/mcp-config.json` + instructions file + VS Code `mcp.json` | instructions file | no | yes (chat memories) | no |
| Pi | `~/.pi/agent/mcp.json` | its context file | no | yes | no |

Notes:

- "Can be the organizer" means the app's CLI can run one headless call with a prompt and no
  session. Only `dsh`, `claude-code` and `codex` are wired for that (`--organizer`). An app that
  cannot organize still gets an organizer if one of those three is connected; if none is, the
  assistant is asked to fold the matter itself in the conversation.
- Gemini CLI is an import source only; `init` has no adapter for it yet.
- L1 is covered for all 11. What differs between rows is only L4: recorded for Hermes, and in
  part for DeepSeek Harness.

## What "unverified" means, concretely

For the nine rows marked no (and the third step for DeepSeek Harness), this has not been done:

1. An assistant's model was not observed calling `context_pack` before answering about a matter.
2. An assistant's model was not observed calling `event_note` after the user stated something.
3. A second session was not observed reading back the changed constraint.

Those three are the whole product. Until they are written down for an app, the row is a setup
adapter, not a supported client.

## Daily use, through a remote server

The author's own repository runs on a server of their own (the Remote level, §9.2). In daily use
since October 2026, these assistants find the matter a message is about and record the user's
words on it: Hermes (with the plugin), Codex, Kiro, and Claude Code since 2026-12-01. Their
connections were set up by hand, not by `init`, and the server there still speaks draft 0.2. So
this shows how their models work with the server's instructions and tools; it says nothing about
the files `init` writes (L1 covers those), and it does not replace the checklist below.

## Verifying one adapter

Ten minutes with the app installed:

```sh
npx protocol-chaos init --only <id> --dry-run    # shows every file and command, writes nothing
npx protocol-chaos init --only <id>
```

Then, in the app:

1. Say something about an ongoing matter ("I'm planning a trip to Chengdu in April, budget 6000").
2. Check the tool call: `event_note` with the user's words.
3. New conversation, new process: ask "what did I say about the trip?"
4. Check `context_pack` was called before the answer, and that the budget comes back.
5. Change the constraint, repeat step 3, confirm the new constraint is what comes back.
6. `npx protocol-chaos uninstall --only <id>` — the settings files return byte for byte.

Record it in the table above as `yes (YYYY-MM-DD, app version)`, and put anything that failed in
[CHANGELOG.md](../CHANGELOG.md) as the next release's first line. A row that fails is worth more
than a row that was never tried.

## Where the numbers live

| Number | Place | Why there |
|---|---|---|
| 11 setup adapters | README, first screen | It is the reason to install |
| 180 automated tests, 89 conformance checks | README status section, this page | Proof the thing is built, not sketched |
| Which adapters are verified | **this page** | The README claim stays short; the detail belongs where it can be kept current |
| Import results (matters found, none invented) | README status section, `eval/import/` | The trust question users actually ask |
| Every change, per release | [CHANGELOG.md](../CHANGELOG.md) | Already the project's strongest document |

Do not put a download count in the README. It measures distribution, not quality, and it invites
a comparison the project does not need.
