# Connect to and implement Protocol Chaos

[Back to OpenWorld](../README.md)

## Protocol Chaos in detail

**Connected plans. Shared memory. Yours to keep.** An open memory protocol and MCP server for personal AI assistants. This part is for people who want to use the repository on its own, build on it or implement it. The server is also listed on [Glama](https://glama.ai/mcp/servers/chaos-xxl/protocol-chaos), where you can browse its tools.

### Use the memory on its own

**Preview the changes with the first command. Run the second only if you agree.**

**Connect your assistants to one repository.** On macOS or Linux, with Node.js 20 or later:

~~~sh
npx protocol-chaos init --dry-run
~~~

~~~sh
npx protocol-chaos init
~~~

The installer finds the assistants on your computer and connects the ones you choose. It has setup for Claude Code, Codex, DeepSeek Harness, Hermes, Kiro, Cursor, OpenCode, OpenClaw, Claude Desktop, GitHub Copilot and Pi, and it can import their existing memory files after showing you what it would read. [Setup details](../server/README.md#installer).

Or, in Claude Code, Codex or GitHub Copilot CLI, install the plugin instead. It brings the same server, a skill with its instructions, and a map of your open matters before the first answer of a session ([integrations/agent-plugin](../integrations/agent-plugin/README.md)). In Claude Code:
~~~text
/plugin marketplace add chaos-xxl/protocol-chaos
/plugin install protocol-chaos@protocol-chaos
~~~

Once connected, try this across two conversations.

1. **Tell one assistant about an ongoing plan.** For example: “I'd like to get into street photography, but only at weekends.”
2. **Continue in a new conversation.** Ask what you said about photography, in the same assistant or another connected one.
3. **Change a constraint**, and check that the next conversation reads the new plan.

The installer can select a connected assistant to organize newly recorded words in the background. If none is available, your assistant is prompted to update the matter in the conversation. Hermes uses its own [plugin](../integrations/hermes/protocol-chaos/README.md). [How organizing works](../server/README.md#organizing-in-the-background).

Use <code>npx protocol-chaos doctor</code> to check connections and <code>npx protocol-chaos uninstall</code> to undo setup. The repository is kept. [Your data](#your-data).

<details>
<summary>Manual MCP setup and multiple computers</summary>

To connect an assistant by hand instead, add the reference server under the name `protocol_chaos`:

- **Claude Code:**

  ```sh
  claude mcp add --scope user protocol_chaos -- npx -y protocol-chaos@0.3
  ```

- **Codex**, in `~/.codex/config.toml`:

  ```toml
  [mcp_servers.protocol_chaos]
  command = "npx"
  args = ["-y", "protocol-chaos@0.3"]
  ```

- **Claude Desktop, Cursor, Kiro** and other clients configured in JSON (`claude_desktop_config.json`, `~/.cursor/mcp.json`, `~/.kiro/settings/mcp.json`):

  ```json
  { "mcpServers": { "protocol_chaos": { "command": "npx", "args": ["-y", "protocol-chaos@0.3"] } } }
  ```

For assistants on several computers, run the server over HTTP and issue each assistant its own token: [remote setup](../server/README.md#remote).

Manual setups should include the [standing instructions](agent-guide.md#server-instructions), so assistants know when to read and record. The <code>init</code> command sets these up for supported clients.

</details>

### For personal-agent builders

A personal agent needs to keep track of the user's ongoing plans before it can decide what belongs on a home screen or in an answer. A broad goal, a plan within it and a recent change carry different meaning, even when all three could become cards. Protocol Chaos gives them a structure you can maintain over time: each matter has an identity, a current state, goals and constraints, links to larger matters, and the words and revisions behind it.

OpenWorld is one view built from these records. A planning page, a daily summary, or an answer about one matter with the user's current constraints can be built from the same records. Your app decides what to show, how to rank it and how to explain the choice.

Start with the directory returned by <code>context_pack</code>, read selected matters with <code>event_get_protocol</code>, and record new words with <code>event_note</code>. The [agent guide](agent-guide.md) explains how to maintain them.

### What the protocol defines

| Part | What it is |
|---|---|
| **Events** | A matter: its title, state and progress; its goal, constraint and plan, in natural language; the people, places and things it involves; and the larger Events it is part of. |
| **Accounts** | The user's words an Event rests on, kept verbatim and never edited. |
| **Entities** | The people, animals, things and places the user refers to, the user included, each described by one-fact Statements. |
| **Revisions** | Every change, naming who made it and the words it rests on. |
| **Grants** | What each assistant may read, write, deliver, export or administer, for how long, and which actions need the user's own words. |
| **Uses** | Every response that carried content: which assistant, which Events and references, at which commit. Never the words themselves. |
| **Tasks** | One pending action with a time, kept apart from Events until the user's words make it a matter. |
| **Writer rules** | What to record and what not to, so that every assistant writing to the same repository behaves the same way. |
| **Levels** | Core, and the optional levels Entities, Authorization, Trace, Tasks, Search, Sync, Undo and Remote. |

How a client finds the Events a conversation is about, how it ranks them and when it tidies up are left to the client. The full rules are in **[PROTOCOL.md](../PROTOCOL.md)**.

### Implementing the protocol

1. Read [PROTOCOL.md](../PROTOCOL.md) and start with the Core level (§12).
2. Offer the operations as MCP tools (§9.1): over stdio on one computer, or over streamable HTTP, with a credential for each client, when several computers share a repository (§9.2).
3. Test your server, whatever its language, with no need to clone anything:

   ```sh
   npx -y -p protocol-chaos@0.3 protocol-chaos-conformance --stdio "node my-server.js --data {tmp}"
   ```

   `{tmp}` becomes a fresh, empty directory for each server the suite starts. The tests write data, so they refuse to run against a repository that is not empty.

The specification is meant to be enough on its own: you should not need to read the reference server to implement it.

### Your data

- By default, the reference server stores your repository at <code>~/.protocol-chaos/repository.json</code>. It belongs to you and can be exported and moved to another conforming server (§8.6).
- A connected assistant may send the text it reads to its model provider. A background organiser receives the matter and its recent words. If you approve an import, it also receives redacted text from the memory files. Use `--organizer none` and `--no-import` during setup to skip both. [How background processing works](../server/README.md#organizing-in-the-background).
- On servers that implement Authorization and Trace, assistants can read only what their Grants allow. You can revoke a Grant (§8.7) and look up which assistant read which records and versions (§8.8). Check which levels your server implements. When sharing a repository over HTTP, issue [a separate token](../server/README.md#remote) to each assistant.
- Assistants are told never to record passwords, tokens or identity-document numbers (§7).
- The OpenWorld renderer reads a local snapshot without writing back. Keep private pages and notes files on your device.

### Next for the protocol

- Real-session validation of recording, organizing and retrieval, one client at a time, recorded in [the status page](status.md).
- More agents for `init`, a few at a time: next Antigravity, Devin Desktop and Devin CLI, Cline, Kilo Code and Gemini CLI.
- Recognising the same person across applications automatically (§13).
- Deleting or forgetting content, and how that meets the Use log (§13).
- Events held by several people (§13).

The [changelog](../CHANGELOG.md) lists every release.

## FAQ

**Does OpenWorld send my records anywhere?** The [online demo](https://chaos-xxl.github.io/protocol-chaos/?world=diver&lang=en#people) uses fictional records. OpenWorld renders your own world locally. An assistant you authorise may send the titles and content it reads to its model provider.

**Do I need Blender, a GPU service or API keys?** No. The world is computed in JavaScript and drawn by three.js in your browser.

**Can I just look around?** Choose **Hide UI** to hide the dots and captions. The world has no countdowns or progress bars.

**Do I need several assistants?** No. One assistant can use the same matters across new conversations. You can connect more assistants to the same records. You choose which records to bring into OpenWorld.

**What if my AI account becomes unavailable?** The matters already saved in your repository stay on your computer or server. Another compatible assistant can use them, or you can move them to a conforming implementation. Conversations that were never saved there are not covered.

**Which assistants work with it?** Any MCP client. `init` sets up the eleven listed above. Over HTTP, the Remote level, assistants on other computers and cloud assistants that can reach your server share the same repository.

**Where is my data?** The repository is stored where you run the server. Content an assistant reads, or the organizer processes, may be sent to that assistant's model provider. See [Your data](#your-data).

## Repository contents

| Path | |
|---|---|
| [fangcun/](../fangcun/README.md) | OpenWorld (方寸 in Chinese): grows a small 3D world from a repository and packs it into one offline page. The guide for assistants is [JUDGE.md](../fangcun/user/JUDGE.md), and the rules are in [COMPOSE.md](../fangcun/user/COMPOSE.md). |
| [PROTOCOL.md](../PROTOCOL.md) | The specification. Normative. |
| [conformance/](../conformance/README.md) | Conformance tests that check any server over MCP. |
| [server/](../server/README.md) | The reference server, at every level from Core to Remote: over stdio on one computer, or over HTTP for several. |
| [implementations/python/](../implementations/python/README.md) | A second implementation, in Python, written from the specification alone by a writer who had not read the reference server, with its list of the places the text was ambiguous. |
| [docs/agent-guide.md](agent-guide.md) | How an assistant can use a repository well: answer first, record after, organise later. Not normative. |
| [docs/cases-draft-0.3.md](cases-draft-0.3.md) | Sixty cases for draft 0.3 (Grants, Uses, Tasks, strength, Links and the edges) with what the protocol expects. Not normative. |
| [integrations/hermes/](../integrations/hermes/protocol-chaos/README.md) | A plugin for [Hermes Agent](https://github.com/NousResearch/hermes-agent): a session overview, background recording and organizing, and optional per-turn context selection. |
