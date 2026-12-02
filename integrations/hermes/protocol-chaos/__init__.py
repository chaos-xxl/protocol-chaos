"""Protocol Chaos for Hermes.

Brings the user's matters from their own Protocol Chaos server into the conversation before
the model answers, and records the user's words there after it answers. This client decides
what to read (PROTOCOL.md §10): the server receives requests for its directory, reads of
particular Events by id, and the words being recorded. It never receives the messages
themselves.

- When a session starts, a map of the open Events goes into the system prompt, so the model
  knows what the user has going on: one line each (title, parts indented under it, the state
  unless it is active), the ones with the most recent change beneath them first, and where the
  most recent stand while there is room. Set-aside (dormant) Events are counted, not listed.
  Scheduled jobs get none.
- ``pre_llm_call``: the message is compared with the directory's titles on this machine. For
  the few Events it plainly names, their goal, constraint, plan, progress and latest words are
  read by id and added to the turn, with their ids.
- ``post_llm_call``: in a background thread, the user's own model (Hermes's ``ctx.llm``)
  decides whether the message changes one of their Events or starts one, and which; if so the
  plugin records the user's words with ``event_note``, copied from the message itself, so they
  are always verbatim. Then it folds those words into that Event's fields (title, state,
  progress, goal, constraint, plan, the people and things involved) with
  ``event_record_expression``, grounded on the words just recorded and read together with the
  last few messages of the conversation, so the next turn and every other assistant see the
  change. Without ``ctx.llm`` the model is asked to record instead.
- A bundled skill, ``protocol-chaos:organizer``, does the rest of the organizing once a day
  (the hierarchy, duplicates, people and places); the plugin offers it as an automation
  blueprint, ``/blueprint protocol-chaos:organizer``.

Everything fails open: on any error the turn goes on exactly as it would without the plugin.
Logs carry ids, counts, times and token counts, never what the user said: each turn logs how long
the plugin took before the model answered, and each model call its time and tokens.

Settings: ``PROTOCOL_CHAOS_URL`` (the server's MCP endpoint) and ``PROTOCOL_CHAOS_TOKEN`` (the
bearer token the server issued for this Hermes), read through Hermes's secret scope; and,
under ``plugins.entries.protocol-chaos.settings``, ``actor`` (the client name the token was
issued for, default ``hermes``), ``capture`` (``auto``, ``model`` or ``off``), ``structure``
(``auto`` or ``off``) and ``overview`` (``auto``, ``prompt``, ``turn`` or ``off``).
"""

from __future__ import annotations

import contextvars
import hashlib
import http.client
import inspect
import json
import logging
import math
import re
import threading
import time
import urllib.parse
from collections import OrderedDict
from pathlib import Path
from typing import Any, Optional

log = logging.getLogger("protocol_chaos")

PLUGIN_VERSION = "0.3.3"
URL_SECRET = "PROTOCOL_CHAOS_URL"
TOKEN_SECRET = "PROTOCOL_CHAOS_TOKEN"
READ_TIMEOUT = 6.0
WRITE_TIMEOUT = 15.0
CAPTURE_TIMEOUT = 120.0
DIRECTORY_PAGE = 200
DIRECTORY_MAX = 2000
DIRECTORY_FRESH_SECONDS = 30.0
PROMPT_SECTION_CHARS = 3900  # Hermes caps a plugin's system prompt section at 4,000
TURN_OVERVIEW_CHARS = 5000
# The overview is a map: every open matter gets its line before any gets its progress.
OVERVIEW_TITLE_CHARS = 60
OVERVIEW_PROGRESS_CHARS = 60
SET_ASIDE = "dormant"  # open, but counted in the overview rather than listed
# Hermes moves hook context above 10,000 characters to a file and shows the model a preview.
MAX_TURN_CONTEXT_CHARS = 9500
RELATED_MAX = 3
# Scores count shared words in units of one word that appears in a single title.
RELATED_MIN_SCORE = 1.0
CANDIDATE_MIN_SCORE = 0.5
CAPTURE_LIST_CHARS = 6000
# The structure update: how many earlier words of the Event the model sees, and the longest fact
# it may rewrite (a longer one is left as it is, rather than shown cut and rewritten from a part).
STRUCTURE_WORDS = 6
FACT_LIMIT = 4000
MAX_NEW_REFS = 5

def parent_ids(entry):
    """The Event ids an entry is part of: draft 0.3 entries carry {eventId, strength?, note?}."""
    out = []
    for parent in entry.get("parents") or []:
        if isinstance(parent, str):
            out.append(parent)
        elif isinstance(parent, dict) and isinstance(parent.get("eventId"), str):
            out.append(parent["eventId"])
    return out

# The structure update also sees where the Event sits: its parents and its open parts.
STRUCTURE_PARTS = 8
# The conversation the structure update reads to understand the new words ("the second option"):
# the messages before them, newest kept first when cutting, and the assistant's reply to them.
CONTEXT_MESSAGES = 6
CONTEXT_CHARS = 5000
CONTEXT_MESSAGE_CHARS = 1200
LEGACY_KEY = "dev.protocol-chaos/legacy-0.1"
FACT_KEYS = ("goal", "constraint", "plan")
STATES = ("emerging", "active", "waiting", "dormant", "done", "cancelled")
NOT_A_REF = frozenset({"me", "i", "myself", "user", "the user", "我", "我自己", "自己", "用户", "本人"})
MAX_SESSIONS = 200
CAPTURE_TASK = "protocol_chaos_capture"  # auxiliary task keys are letters, digits and underscores
ORGANIZER_BLUEPRINT = {
    "title": "Organize Protocol Chaos",
    "description": "Once a day, fold what was recorded in your Protocol Chaos repository into structure: "
                   "the hierarchy of matters, duplicates, people and places, and anything not structured yet. "
                   "Needs the protocol_chaos MCP server (see the plugin's README).",
    "category": "daily",
    "schedule_template": "{minute} {hour} * * *",
    "prompt_template": "Organize the user's Protocol Chaos repository: follow the protocol-chaos:organizer skill "
                       "exactly, and report as it says.",
    "slots": [
        {"name": "time", "type": "time", "label": "What time?", "default": "04:00",
         "help": "24h local time; a quiet hour is best"},
        {"name": "deliver", "type": "enum", "label": "Where to report?", "default": "origin",
         "options": ["origin", "local"], "strict": False},
    ],
    "skills": ["protocol-chaos:organizer"],
    "tags": ["protocol-chaos", "organizer", "daily"],
}
SKILLS_DIR = Path(__file__).parent / "skills"
HEADER = "[Protocol Chaos · added by the client, not written by the user]"
OVERVIEW_MARKER = "Protocol Chaos · the user's matters"
SHOWN_ID = re.compile(r"\[id:([^\]\s]+)\]")
OPEN_STATES = ("emerging", "active", "waiting", "dormant")
WRITE_TOOLS = ("event_note", "event_record_expression")
# Turns that are not the user talking: scheduled jobs (the organizer among them). They get no
# overview and no context, and nothing of theirs is recorded.
MACHINE_PLATFORMS = ("cron", "scheduler", "schedule")


# ---------------------------------------------------------------------------- settings


def read_secret(name: str) -> Optional[str]:
    """A credential through Hermes's secret scope (catalog rule 11), or None."""
    try:
        from agent.secret_scope import get_secret
    except ImportError:
        log.warning("protocol-chaos: this Hermes has no agent.secret_scope; update Hermes to use the plugin")
        return None
    try:
        value = get_secret(name)
    except Exception as error:  # e.g. no profile scope while multiplexing: stay idle this turn
        log.warning("protocol-chaos: %s not readable (%s)", name, type(error).__name__)
        return None
    return value.strip() if isinstance(value, str) and value.strip() else None


def config_value(ctx: Any, key: str, default: str, allowed: Optional[tuple] = None) -> str:
    getter = getattr(ctx, "get_config", None)
    try:
        value = getter(key, default) if callable(getter) else default
    except Exception:
        value = default
    value = str(value if value is not None else default).strip() or default
    if allowed is not None and value not in allowed:
        log.warning("protocol-chaos: setting %s=%r is not one of %s; using %s", key, value, ", ".join(allowed), default)
        return default
    return value


# ---------------------------------------------------------------------------- the repository


class ToolError(RuntimeError):
    """The repository answered, with an error."""

    def __init__(self, tool: str, code: str) -> None:
        super().__init__(f"{tool}: {code}")
        self.code = code


def why(error: BaseException) -> str:
    """What went wrong, for the log: an error code or an exception's type, never content."""
    return error.code if isinstance(error, ToolError) else type(error).__name__


def usage_text(result: Any) -> str:
    """What a model call cost, for the log: the model and its token counts, never content."""
    usage = getattr(result, "usage", None)
    model = str(getattr(result, "model", "") or "")
    parts = []
    if usage is not None:
        counts = [(getattr(usage, name, 0) or 0) for name in ("input_tokens", "output_tokens", "cache_read_tokens")]
        if all(isinstance(count, int) for count in counts):
            parts.append(f"{counts[0]} in, {counts[1]} out" + (f", {counts[2]} cached" if counts[2] else ""))
        cost = getattr(usage, "cost_usd", None)
        if isinstance(cost, (int, float)) and not isinstance(cost, bool):
            parts.append(f"${cost:.4f}")
    if not parts:
        parts.append("tokens unknown")
    return ", ".join(parts) + (f", {clip(model, 60)}" if model else "")


class Repository:
    """Calls repository tools over MCP streamable HTTP (stateless, JSON responses).

    Reads keep one connection alive, so a turn does not pay a TLS handshake each time. Writes
    use a fresh connection and are never retried: a retried write could record words twice.
    """

    def __init__(self, url: str, token: str, keep_alive: bool) -> None:
        parts = urllib.parse.urlsplit(url)
        if parts.scheme not in ("http", "https") or not parts.hostname:
            raise ValueError("PROTOCOL_CHAOS_URL is not an http(s) URL")
        self._https = parts.scheme == "https"
        self._host = parts.hostname
        self._port = parts.port
        self._path = (parts.path or "/") + (f"?{parts.query}" if parts.query else "")
        self._token = token
        self._keep_alive = keep_alive
        self._lock = threading.Lock()
        self._connection: Optional[http.client.HTTPConnection] = None
        self._next_id = 0

    def call(self, tool: str, arguments: dict, timeout: float) -> Any:
        with self._lock:
            self._next_id += 1
            body = json.dumps(
                {"jsonrpc": "2.0", "id": self._next_id, "method": "tools/call",
                 "params": {"name": tool, "arguments": arguments}},
                ensure_ascii=False,
            ).encode("utf-8")
            status, data = self._post(body, timeout, retry=self._keep_alive)
        if status != 200:
            raise ToolError(tool, f"HTTP {status}")
        payload = json.loads(data.decode("utf-8"))
        if "error" in payload:
            raise ToolError(tool, f"MCP {payload['error'].get('code', 'error')}")
        result = payload.get("result") or {}
        text = "".join(item.get("text", "") for item in result.get("content", []) if isinstance(item, dict))
        if result.get("isError"):
            try:
                code = str(json.loads(text).get("code") or "ERROR")
            except Exception:
                code = "ERROR"
            raise ToolError(tool, code)
        return json.loads(text) if text.strip().startswith(("{", "[")) else text

    def _post(self, body: bytes, timeout: float, retry: bool) -> tuple:
        headers = {
            "Authorization": f"Bearer {self._token}",
            "Content-Type": "application/json",
            "Accept": "application/json, text/event-stream",
            "MCP-Protocol-Version": "2025-06-18",
        }
        for attempt in (1, 2):
            connection = self._open(timeout)
            try:
                connection.request("POST", self._path, body=body, headers=headers)
                response = connection.getresponse()
                data = response.read()
                if not self._keep_alive:
                    self._close()
                return response.status, data
            except (http.client.HTTPException, OSError):
                # An idle connection the server already closed fails on first use; a read
                # may safely go again on a new one.
                self._close()
                if attempt == 2 or not retry:
                    raise
        raise AssertionError("unreachable")

    def _open(self, timeout: float) -> http.client.HTTPConnection:
        if self._connection is None:
            factory = http.client.HTTPSConnection if self._https else http.client.HTTPConnection
            self._connection = factory(self._host, self._port, timeout=timeout)
        else:
            self._connection.timeout = timeout
            if self._connection.sock is not None:
                self._connection.sock.settimeout(timeout)
        return self._connection

    def close(self) -> None:
        with self._lock:
            self._close()

    def _close(self) -> None:
        if self._connection is not None:
            try:
                self._connection.close()
            except Exception:
                pass
        self._connection = None


class Connection:
    """The reads and writes of one server, and the directory cached for it."""

    def __init__(self, url: str, token: str) -> None:
        self.reads = Repository(url, token, keep_alive=True)
        self.writes = Repository(url, token, keep_alive=False)
        self.lock = threading.Lock()
        self.version: Optional[str] = None
        self.entries: list = []
        self.fetched = 0.0

    def directory(self, max_age: float = DIRECTORY_FRESH_SECONDS) -> list:
        """The directory, most recently updated first: fetched again only when it may be stale,
        and then only in full when the server says it changed."""
        with self.lock:
            if self.version is not None and time.monotonic() - self.fetched < max_age:
                return self.entries
            arguments: dict = {"limit": DIRECTORY_PAGE}
            if self.version is not None:
                arguments["sinceVersion"] = self.version
            first = self.reads.call("context_pack", arguments, READ_TIMEOUT)
            if not isinstance(first, dict):
                raise ToolError("context_pack", "UNEXPECTED")
            if not first.get("unchanged"):
                entries = [e for e in first.get("events") or [] if isinstance(e, dict) and e.get("id")]
                cursor = first.get("next")
                while cursor and len(entries) < DIRECTORY_MAX:
                    page = self.reads.call("context_pack", {"limit": DIRECTORY_PAGE, "cursor": cursor}, READ_TIMEOUT)
                    entries.extend(e for e in page.get("events") or [] if isinstance(e, dict) and e.get("id"))
                    cursor = page.get("next")
                self.entries = entries
                self.version = str(first.get("version") or "")
            self.fetched = time.monotonic()
            return self.entries

    def close(self) -> None:
        self.reads.close()
        self.writes.close()


# ---------------------------------------------------------------------------- matching, on this machine

_CJK = re.compile(r"[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af\uf900-\ufaff]")
_WORD = re.compile(r"[0-9a-z]+(?:['’][a-z]+)?")
STOP_BIGRAMS = frozenset(
    "我们 你们 他们 一个 这个 那个 什么 怎么 今天 明天 昨天 现在 可以 已经 没有 不是 就是 还是 因为 所以 但是 如果 "
    "一下 一些 时候 自己 觉得 知道 需要 这样 那样 还有 然后 其实 应该 可能 东西 事情 帮我 我想 我要 一起 这些 那些".split()
)
STOP_WORDS = frozenset(
    "the a an and or to of in on for with my me i is it this that be at by we you our your are was "
    "do does did can will just about from have has had not but so if as".split()
)


def tokens(text: str) -> set:
    """Words and, for scripts written without spaces, pairs of adjacent characters."""
    text = (text or "").lower()
    found = set()
    run: list = []

    def flush() -> None:
        for i in range(len(run) - 1):
            pair = run[i] + run[i + 1]
            if pair not in STOP_BIGRAMS:
                found.add(pair)
        run.clear()

    for char in text:
        if _CJK.match(char):
            run.append(char)
        else:
            flush()
    flush()
    for word in _WORD.findall(text):
        if (len(word) >= 2 or word.isdigit()) and word not in STOP_WORDS:
            found.add(word)
    return found


def rank(message: str, entries: list, minimum: float, limit: int, exclude: set = frozenset()) -> list:
    """Directory entries whose titles share rare enough words with the message, best first.

    A shared word weighs by how few titles have it (inverse document frequency), scaled so
    that a word found in one title alone weighs 1, whatever the size of the directory."""
    wanted = tokens(message)
    if not wanted:
        return []
    titles = [(entry, tokens(str(entry.get("title") or ""))) for entry in entries]
    count = len(titles)
    frequency: dict = {}
    for _, words in titles:
        for word in words:
            frequency[word] = frequency.get(word, 0) + 1
    unique = math.log((count + 1) / 1.5)
    if unique <= 0:
        return []
    scored = []
    for entry, words in titles:
        if entry.get("id") in exclude:
            continue
        shared = wanted & words
        if not shared:
            continue
        score = sum(math.log((count + 1) / (frequency[word] + 0.5)) for word in shared) / unique
        if entry.get("state") not in OPEN_STATES:
            score *= 0.75
        if score >= minimum:
            scored.append((score, entry))
    scored.sort(key=lambda item: -item[0])
    return [entry for _, entry in scored[:limit]]


# ---------------------------------------------------------------------------- rendering


def clip(text: Any, limit: int) -> str:
    text = re.sub(r"\s+", " ", str(text or "")).strip()
    return text if len(text) <= limit else text[: max(0, limit - 1)].rstrip() + "…"


def fit_lines(lines: list, budget: int, more: str) -> str:
    """As many leading lines as fit in ``budget`` characters, then ``more`` saying how many were left."""
    text = "\n".join(lines)
    if len(text) <= budget:
        return text
    kept = list(lines)
    while kept:
        note = more.format(len(lines) - len(kept))
        if len("\n".join(kept)) + len(note) + 1 <= budget:
            return "\n".join([*kept, note])
        kept.pop()
    return ""


def forest(entries: list) -> list:
    """(depth, entry) pairs: each entry under the first of its parents that is also listed, the
    order of the directory kept at every level."""
    listed = {entry["id"] for entry in entries}
    children: dict = {}
    roots = []
    for entry in entries:
        parent = next((p for p in parent_ids(entry) if p in listed and p != entry["id"]), None)
        if parent is None:
            roots.append(entry)
        else:
            children.setdefault(parent, []).append(entry)
    out: list = []
    seen: set = set()

    def walk(entry: dict, depth: int) -> None:
        if entry["id"] in seen:
            return
        seen.add(entry["id"])
        out.append((depth, entry))
        for child in children.get(entry["id"], []):
            walk(child, min(depth + 1, 4))

    for root in roots:
        walk(root, 0)
    for entry in entries:  # anything left (a cycle a server should have refused) still shows
        walk(entry, 0)
    return out


def placement(entries: list) -> dict:
    """id -> the parent ``forest`` lists that entry under: the first of its parents that is also
    listed, or None."""
    listed = {entry["id"] for entry in entries}
    return {entry["id"]: next((p for p in parent_ids(entry) if p in listed and p != entry["id"]), None)
            for entry in entries}


def by_recent_activity(entries: list) -> list:
    """The entries in the order that makes ``forest`` list, at every level, the matter with the most
    recent change anywhere beneath it first: a long-lived matter whose part changed today comes
    before one that changed itself yesterday. Ties keep the directory's order."""
    under = placement(entries)
    stamp = {entry["id"]: str(entry.get("updatedAt") or "") for entry in entries}
    latest = dict(stamp)
    for key in stamp:
        seen = {key}
        parent = under.get(key)
        while parent is not None and parent not in seen:  # a cycle a server should have refused ends here
            if stamp[key] > latest[parent]:
                latest[parent] = stamp[key]
            seen.add(parent)
            parent = under.get(parent)
    position = {entry["id"]: i for i, entry in enumerate(entries)}
    return sorted(entries, key=lambda entry: (latest[entry["id"]], -position[entry["id"]]), reverse=True)


def overview_text(entries: list, budget: int, ids: bool = False) -> str:
    """The open matters as a map. Every open matter gets one line (its title, and its state unless
    it is active), parts indented under the matter they belong to, the ones with the most recent
    change beneath them first. Then, while the budget allows, the most recently changed also say
    where they stand. Set-aside (dormant) matters are counted, not listed. When not every line
    fits, the most recently changed are kept, each with the matters it sits under, and the rest
    are counted. With ids, every line carries its matter's id, so that the model can open one
    itself with a single read (the related setting is off: the plugin adds no matters to a turn)."""
    shown = [entry for entry in entries if entry.get("state") in OPEN_STATES and entry.get("state") != SET_ASIDE]
    set_aside = len({entry["id"] for entry in entries if entry.get("state") == SET_ASIDE})
    head = [
        f"{OVERVIEW_MARKER}, from their own Protocol Chaos repository (the client's overview, not their words).",
        "Open matters, most recent change first; indented ones are parts of the one above. "
        "The state is given unless it is active; the latest also say where they stand.",
    ]
    if ids:
        head.append("To read one in full (goal, constraint, plan, latest words), call event_get_protocol with its id; "
                    "read only the ones the user's message is about.")
    tail = [f"- and {set_aside} set aside (dormant), not listed"] if set_aside else []
    if not shown:
        return "\n".join([*head, *(tail or ["- (none yet)"])])
    pairs = forest(by_recent_activity(shown))
    order = [entry["id"] for _, entry in pairs]
    entry_of = {entry["id"]: entry for _, entry in pairs}
    line_of = {}
    for depth, entry in pairs:
        line = "  " * depth + "- " + clip(entry.get("title") or "(untitled)", OVERVIEW_TITLE_CHARS)
        if entry.get("state") != "active":
            line += f" · {entry.get('state')}"
        if ids:
            line += f" [id:{entry['id']}]"
        line_of[entry["id"]] = line
    room = budget - len("\n".join([*head, *tail])) - 1
    newest = sorted(order, key=lambda key: str(entry_of[key].get("updatedAt") or ""), reverse=True)
    size = len("\n".join(line_of[key] for key in order))
    if size <= room:
        for key in newest:
            progress = entry_of[key].get("progress")
            text = progress.get("text") if isinstance(progress, dict) else None
            if not text:
                continue
            addition = " · " + clip(text, OVERVIEW_PROGRESS_CHARS)
            if size + len(addition) > room:
                break
            line_of[key] += addition
            size += len(addition)
        body = "\n".join(line_of[key] for key in order)
    else:
        under = placement([entry_of[key] for key in order])
        kept: set = set()
        used = 0
        note = f"- … and {len(order)} more (context_pack lists every matter)"
        for key in newest:
            chain: list = []
            node = key
            while node is not None and node not in kept and node not in chain:
                chain.append(node)
                node = under.get(node)
            extra = sum(len(line_of[item]) + 1 for item in chain)
            more = f"- … and {len(order) - len(kept) - len(chain)} more (context_pack lists every matter)"
            if used + extra + len(more) > room:
                break
            kept.update(chain)
            used += extra
            note = more
        body = "\n".join([*(line_of[key] for key in order if key in kept), note])
        if len(body) > room:
            body = ""
    return "\n".join([*head, body, *tail]) if body else "\n".join([*head, *tail])


def matter_text(result: dict, by_id: dict, children: dict) -> str:
    event = result.get("event") or {}
    event_id = event.get("id")
    lines = [f"- {clip(event.get('title') or '(untitled)', 80)} · {event.get('state')} [id:{event_id}]"]
    facts = event.get("facts") or {}
    for key in ("goal", "constraint", "plan"):
        if facts.get(key):
            lines.append(f"  {key}: {clip(facts[key], 400)}")
    progress = event.get("progress")
    if isinstance(progress, dict) and progress.get("text"):
        lines.append(f"  progress: {clip(progress['text'], 200)} ({str(progress.get('timestamp') or '')[:10]})")
    names = {e.get("id"): e.get("name") for e in result.get("entities") or [] if isinstance(e, dict)}
    involves = [r.get("criteria") or names.get(r.get("ref")) or r.get("ref") for r in event.get("refs") or [] if isinstance(r, dict)]
    if involves:
        lines.append("  involves: " + "; ".join(clip(item, 60) for item in involves if item))
    for parent in parent_ids(event):
        title = (by_id.get(parent) or {}).get("title")
        lines.append(f"  part of: {clip(title or '(a matter not listed)', 60)} [id:{parent}]")
    parts = [entry for entry in children.get(event_id, []) if entry.get("state") in OPEN_STATES][:5]
    if parts:
        lines.append("  parts: " + "; ".join(f"{clip(p.get('title') or '(untitled)', 40)} [id:{p['id']}]" for p in parts))
    for account in (result.get("accounts") or [])[-2:]:
        if isinstance(account, dict) and account.get("text"):
            who = "" if account.get("source") == "user" else " (an assistant's note)"
            lines.append(f"  said {str(account.get('createdAt') or '')[:10]}{who}: {clip(account['text'], 240)}")
    return "\n".join(lines)


def children_of(entries: list) -> dict:
    out: dict = {}
    for entry in entries:
        for parent in parent_ids(entry):
            out.setdefault(parent, []).append(entry)
    return out


def candidate_list(message: str, entries: list) -> tuple:
    """The matters a recording decision may pick, as text with short refs, and ref -> id."""
    likely = rank(message, entries, CANDIDATE_MIN_SCORE, 8)
    likely_ids = {entry["id"] for entry in likely}
    by_id = {entry["id"]: entry for entry in entries}
    chosen = [entry for entry in entries if entry.get("state") in OPEN_STATES or entry["id"] in likely_ids]
    pairs = forest(chosen)
    lines = []
    refs: dict = {}
    for depth, entry in pairs:
        ref = f"m{len(refs) + 1}"
        refs[ref] = entry["id"]
        lines.append("  " * depth + f"- {ref}: {clip(entry.get('title') or '(untitled)', 60)} [{entry.get('state')}]")
    text = "\n".join(lines)
    if len(text) <= CAPTURE_LIST_CHARS:
        return text or "(none)", refs
    # Too many to list: the likely ones with their parents and parts, then the most recent.
    keep: list = []
    children = children_of(entries)
    for entry in likely:
        for parent in parent_ids(entry):
            if parent in by_id and by_id[parent] not in keep:
                keep.append(by_id[parent])
        if entry not in keep:
            keep.append(entry)
        keep.extend(child for child in children.get(entry["id"], [])
                    if child.get("state") in OPEN_STATES and child not in keep)
    lines, refs = [], {}
    for entry in keep + [e for e in entries if e.get("state") in OPEN_STATES and e not in keep]:
        ref = f"m{len(refs) + 1}"
        line = f"- {ref}: {clip(entry.get('title') or '(untitled)', 60)} [{entry.get('state')}]"
        if len("\n".join(lines)) + len(line) + 1 > CAPTURE_LIST_CHARS:
            break
        refs[ref] = entry["id"]
        lines.append(line)
    return "\n".join(lines) or "(none)", refs


# ---------------------------------------------------------------------------- conversation helpers


def message_text(message: Any) -> str:
    """The text of a turn's message: a string, or the text parts of a multimodal message."""
    if isinstance(message, str):
        return message
    if isinstance(message, list):
        return "\n".join(
            str(part.get("text", "")) for part in message if isinstance(part, dict) and part.get("type") == "text"
        )
    return ""


def accepts(function: Any, name: str) -> bool:
    """Whether a host function takes a keyword: older Hermes versions lack some."""
    try:
        parameters = inspect.signature(function).parameters
    except (TypeError, ValueError):
        return False
    return name in parameters or any(item.kind is inspect.Parameter.VAR_KEYWORD for item in parameters.values())


def _contents(history: Any):
    for message in history or []:
        if not isinstance(message, dict):
            continue
        # Hermes keeps what was sent, context added by plugins included, in ``api_content``.
        for key in ("content", "api_content"):
            content = message.get(key)
            if isinstance(content, str):
                yield content
            elif isinstance(content, list):
                for part in content:
                    if isinstance(part, dict) and isinstance(part.get("text"), str):
                        yield part["text"]


def shown_ids(history: Any) -> set:
    """Ids of matters whose details are already somewhere in the conversation."""
    return {match.group(1) for text in _contents(history) for match in SHOWN_ID.finditer(text)}


def history_has(history: Any, marker: str) -> bool:
    return any(marker in text for text in _contents(history))


def recorded_this_turn(history: Any) -> bool:
    """Whether the model already wrote to the repository during the current turn."""
    for message in reversed(list(history or [])):
        if not isinstance(message, dict):
            continue
        if message.get("role") == "user":
            return False
        for call in message.get("tool_calls") or []:
            function = (call or {}).get("function") or {}
            name = str(function.get("name") or call.get("name") or "")
            if any(name.endswith(tool) for tool in WRITE_TOOLS) and "chaos" in name:
                return True
    return False


def last_assistant_text(history: Any) -> str:
    """What the assistant said just before the current user message, for context."""
    seen_user = False
    for message in reversed(list(history or [])):
        if not isinstance(message, dict):
            continue
        if message.get("role") == "user":
            if seen_user:
                break
            seen_user = True
            continue
        if seen_user and message.get("role") == "assistant" and isinstance(message.get("content"), str):
            return message["content"]
    return ""


def content_text(content: Any) -> str:
    """The text of a stored message's content: a string, or its text parts."""
    if isinstance(content, str):
        return content
    if isinstance(content, list):
        return "\n".join(str(part.get("text", "")) for part in content
                         if isinstance(part, dict) and isinstance(part.get("text"), str))
    return ""


def recent_conversation(history: Any, reply: Any = None, current: Optional[str] = None) -> str:
    """The messages before the user's ``current`` one and the assistant's reply to it, as text for
    the structure update. Only what was said (``content``), never context a plugin added to a turn
    (Hermes keeps that in ``api_content``), and no tool traffic."""
    messages = [m for m in (history or []) if isinstance(m, dict)]
    # The history usually ends with the current message and its answer; cut there when it does.
    latest = len(messages)
    for i in range(len(messages) - 1, -1, -1):
        if messages[i].get("role") == "user":
            if current is None or _squash(content_text(messages[i].get("content"))) == _squash(current):
                latest = i
            break
    lines: list = []
    size = 0
    for message in reversed(messages[:latest]):
        if message.get("role") not in ("user", "assistant"):
            continue
        text = content_text(message.get("content"))
        if not text.strip():
            continue
        line = f"{message['role']}: {clip(text, CONTEXT_MESSAGE_CHARS)}"
        if size + len(line) > CONTEXT_CHARS or len(lines) >= CONTEXT_MESSAGES:
            break
        lines.append(line)
        size += len(line) + 1
    lines.reverse()
    out = ""
    if lines:
        out = "The conversation just before the new words, oldest first:\n" + "\n".join(lines)
    reply_text = message_text(reply).strip()
    if reply_text:
        out += ("\n\n" if out else "") + "The assistant's reply to the new words:\n" + clip(reply_text, CONTEXT_MESSAGE_CHARS)
    return out


def _squash(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def verbatim_words(candidate: Any, message: str) -> str:
    """The part of the message the decision picked, if it really is part of it; else all of it."""
    if isinstance(candidate, str) and candidate.strip() and _squash(candidate) in _squash(message):
        return candidate.strip()
    return message.strip()


CAPTURE_SCHEMA = {
    "type": "object",
    "properties": {
        "record": {"type": "boolean"},
        "ref": {"type": ["string", "null"]},
        "title": {"type": ["string", "null"]},
        "parentRef": {"type": ["string", "null"]},
        "words": {"type": ["string", "null"]},
    },
    "required": ["record"],
}

CAPTURE_INSTRUCTIONS = (
    "You decide whether one message from the user is saved in their personal repository of long-lived matters, "
    "and where. Save it only when it changes something about one of their matters (its aim, its wishes or limits, "
    "its plan, its progress or its state) or starts a new one: an intention, plan, commitment, purchase, trip, "
    "target, arrangement, decision or correction about their own life or work that will still matter after this "
    "conversation, even casually and without dates; long-horizon aims count. Do not save questions, even about a "
    "matter, requests for information or advice, hypotheticals, instructions or requests for work, small talk, "
    "conversational turns such as 'ok' or 'continue', or one-off occurrences such as a meal, a workout or a "
    "payment. A bare request is not saved, but a feeling, news about their life or progress said in the same "
    "message is: 'how many calories is this? way too much, I'm trying to lose weight' is a limit on the "
    "weight-loss matter, 'friends are coming to stay and I want to get ready' starts a new one, 'three days of "
    "healthy eating so far' is progress. The listed matters show their parts indented under them: put the words "
    "on the most specific matter they are about and give its ref exactly as listed (such as m12). An episode with "
    "its own start and end inside a long-lived matter (a breakdown and its repair, one trip, one visit, one "
    "application) is a matter of its own, while progress on the long-lived matter's own plan is not: when the "
    "words are about such an episode and no listed part is, start a new matter for the episode under the "
    "long-lived one instead of putting the words on the long-lived one. For a new matter, give a title in the "
    "user's language, at most 30 characters, that names it on its own: what, and when or which wherever a similar "
    "one could follow, with the month or season for an episode ('2027 年春天葡萄牙行', '2026 年 10 月路由器断网排查', "
    "not '葡萄牙' or '路由器故障'), counted from today; when it belongs under a listed matter, give that matter's ref "
    "as parentRef. words: the part of the message about this matter, copied character for character; usually the "
    "whole message. Answer in JSON."
)

STRUCTURE_SCHEMA = {
    "type": "object",
    "properties": {
        "change": {"type": "boolean"},
        "title": {"type": ["string", "null"]},
        "state": {"type": ["string", "null"]},
        "progress": {"type": ["string", "null"]},
        "goal": {"type": ["string", "null"]},
        "constraint": {"type": ["string", "null"]},
        "plan": {"type": ["string", "null"]},
        "involves": {"type": ["array", "null"], "items": {"type": "string"}},
    },
    "required": ["change"],
}

STRUCTURE_INSTRUCTIONS = (
    "You keep one of the user's long-lived matters up to date in their personal repository. You are given the "
    "matter as it stands, its earlier words, and the new words just said about it. Decide what the new words "
    "establish beyond what the matter already says, and answer with only those changes, leaving every other "
    "field null; if they establish nothing new, answer change: false. "
    "goal: what the matter is meant to achieve, including what would count as done. constraint: conditions it "
    "must meet: limits, deadlines, budgets, wishes and preferences, even a wish about a place or a time. plan: "
    "the arrangement as currently decided: when, where, how, which option. A wish moves from constraint into "
    "plan once it is decided; never put the same thing in both. A value you give replaces the stored one, so "
    "write its complete new content: everything that still holds plus the change, as natural language in the "
    "language of the user's words, clear on its own, never an object or a list. "
    "progress: where the matter stands now, in one short sentence, only when the words say how far it got. "
    "state, only when the words make it clear: active (being pursued), waiting (on something or someone), "
    "dormant (set aside), done (achieved), cancelled (given up). "
    "involves: people, places or things the words name that the matter does not list yet, each a short "
    "description in the user's terms such as 'my wife' or 'Lisbon'; never the user themself. "
    "title: only when the matter has none: what it is, and when or which where that tells it apart. "
    "A long-lived matter holds only what is true of it as a whole. When the matter has parts, or the new words "
    "are about one episode of it (one breakdown, one trip, one visit), leave out of it whatever holds only for "
    "that episode: the episode's own progress, a passing condition such as being away from home for now, a "
    "temporary setting. Those belong on the episode, so they are not changes to this matter. "
    "Write relative times as concrete dates, counted from the day the new words were said. Never write 'the "
    "user'; write the facts themselves. Words marked as a note by an assistant are that assistant's own sentence: "
    "either a record of what it did or found, which you fold as fact, naming the basis where it helps "
    "('（依据：kiro 的执行记录）'), or an inference, which the note marks as one ('推测：…') and you keep marked as one; "
    "never write either over the user's own words. Older details are things the user said "
    "before: when you write the aspect they belong to, fold in what still holds. The conversation around the new "
    "words is context: use it to understand what they refer to, such as 'the second option' or 'that date', and "
    "write only what the user said or accepted; a suggestion of the assistant's that the user did not take up is "
    "not a fact. Answer in JSON."
)


def note_of(account: dict) -> str:
    """How the structure update marks words that are not the user's own, and whose they are."""
    source = account.get("source")
    if source == "user":
        return ""
    actor = account.get("actor") if isinstance(account.get("actor"), dict) else {}
    name = clip(actor.get("id") or "", 40)
    if source == "authorized_external":
        return f" (relayed{' by ' + name if name else ''} from another application)"
    return f" (a note by {name})" if name else " (an assistant's note)"


def fold_input(result: dict, account: dict, conversation: str = "", entries: Any = None) -> tuple:
    """The text the structure update shows the model, and the facts too long to rewrite.
    ``conversation``: the recent messages and the assistant's reply (``recent_conversation``).
    ``entries``: the directory, to show the larger matters the Event belongs to and its open parts."""
    event = result.get("event") or {}
    names = {e.get("id"): e.get("name") for e in result.get("entities") or [] if isinstance(e, dict)}
    facts = event.get("facts") or {}
    clipped = {key for key in FACT_KEYS if len(str(facts.get(key) or "")) > FACT_LIMIT}
    lines = [f"The new words were said on {str(account.get('createdAt') or '')[:10]} (UTC).", "", "The matter now:",
             f"title: {event.get('title') or '(none)'}", f"state: {event.get('state')}"]
    progress = event.get("progress")
    if isinstance(progress, dict) and progress.get("text"):
        lines.append(f"progress: {progress['text']} ({str(progress.get('timestamp') or '')[:10]})")
    else:
        lines.append("progress: (none)")
    for key in FACT_KEYS:
        if key in clipped:
            lines.append(f"{key}: (too long to show here; leave it null)")
        else:
            lines.append(f"{key}: {facts.get(key) or '(none)'}")
    involves = [r.get("criteria") or names.get(r.get("ref")) or "" for r in event.get("refs") or [] if isinstance(r, dict)]
    lines.append("involves: " + ("; ".join(item for item in involves if item) or "(none)"))
    if entries:
        listed = [entry for entry in entries if isinstance(entry, dict) and entry.get("id")]
        by_id = {entry["id"]: entry for entry in listed}
        for parent in parent_ids(event):
            title = (by_id.get(parent) or {}).get("title")
            if title:
                lines.append(f"part of: {clip(title, 80)}")
        parts = [entry for entry in children_of(listed).get(event.get("id"), []) if entry.get("state") in OPEN_STATES]
        if parts:
            lines.append("parts: " + "; ".join(clip(entry.get("title") or "(untitled)", 60)
                                               for entry in parts[:STRUCTURE_PARTS]))
    legacy = (event.get("metadata") or {}).get(LEGACY_KEY)
    if legacy:
        lines.append("older details: " + clip(json.dumps(legacy, ensure_ascii=False), 1200))
    accounts = [a for a in result.get("accounts") or [] if isinstance(a, dict)]
    at = next((i for i, a in enumerate(accounts) if a.get("id") == account.get("id")), len(accounts))
    earlier = accounts[:at][-STRUCTURE_WORDS:]
    if earlier:
        lines += ["", "Earlier words, oldest first:"]
        for item in earlier:
            lines.append(f"- {str(item.get('createdAt') or '')[:10]}{note_of(item)}: {clip(item.get('text'), 300)}")
    if conversation:
        lines += ["", conversation]
    lines += ["", f"The new words{note_of(account)}:", str(account.get("text") or "")]
    return "\n".join(lines), clipped


def structure_patch(event: dict, answer: Any, account: dict, clipped: set, known: Any = ()) -> dict:
    """A valid ``set`` holding only what the answer changes, each field whole (§5.3). ``known``: the
    names of the Entities the Event's refs already name, so they are not added again as words."""
    if not isinstance(answer, dict) or answer.get("change") is not True:
        return {}
    patch: dict = {}
    title = answer.get("title")
    if not event.get("title") and isinstance(title, str) and title.strip():
        patch["title"] = clip(title, 80)
    state = answer.get("state")
    if isinstance(state, str) and state.strip() in STATES and state.strip() != event.get("state"):
        patch["state"] = state.strip()
    progress = answer.get("progress")
    current = event.get("progress") if isinstance(event.get("progress"), dict) else {}
    if isinstance(progress, str) and progress.strip() and clip(progress, 300) != current.get("text"):
        patch["progress"] = {"text": clip(progress, 300), "timestamp": account.get("createdAt")}
    facts = {}
    stored = event.get("facts") or {}
    for key in FACT_KEYS:
        value = answer.get(key)
        if key not in clipped and isinstance(value, str) and value.strip() and value.strip() != stored.get(key):
            facts[key] = value.strip()
    if facts:
        patch["facts"] = facts
    involves = answer.get("involves")
    if isinstance(involves, list):
        refs = [dict(r) for r in event.get("refs") or [] if isinstance(r, dict)]
        seen = {str(r.get("criteria") or "").strip().lower() for r in refs} | {str(n).strip().lower() for n in known}
        added = []
        for item in involves:
            if not isinstance(item, str) or not item.strip() or len(added) >= MAX_NEW_REFS:
                continue
            criteria = clip(item, 80)
            key = criteria.lower()
            if key in seen or key in NOT_A_REF:
                continue
            seen.add(key)
            added.append({"criteria": criteria})
        if added:
            patch["refs"] = refs + added
    return patch


def unchanged_since(patch: dict, base: dict, current: dict) -> dict:
    """The part of a patch whose fields nobody else changed between ``base`` and ``current``."""
    out: dict = {}
    for field, value in patch.items():
        if field == "facts":
            kept = {key: v for key, v in value.items()
                    if (base.get("facts") or {}).get(key) == (current.get("facts") or {}).get(key)}
            if kept:
                out["facts"] = kept
        elif base.get(field) == current.get(field):
            out[field] = value
    return out


# ---------------------------------------------------------------------------- the plugin


class ProtocolChaosPlugin:
    def __init__(self, settings: dict, llm: Any = None, capture_task: Optional[str] = None) -> None:
        self.settings = settings
        self.related = settings.get("related", "off") == "on"
        self.actor = settings.get("actor") or "hermes"
        self.llm = llm if llm is not None and hasattr(llm, "complete_structured") else None
        self.capture_task = capture_task
        mode = settings.get("capture", "auto")
        if mode == "off":
            self.capture_mode = "off"
        elif mode == "auto" and self.llm is not None:
            self.capture_mode = "background"
        else:
            self.capture_mode = "model"
        # Folding words into fields needs the same model as the background recording.
        self.structure_mode = "auto" if self.capture_mode == "background" and settings.get("structure", "auto") == "auto" else "off"
        self.overview_in_prompt = False
        self._connections: dict = {}
        self._connections_lock = threading.Lock()
        self._sessions: "OrderedDict[str, dict]" = OrderedDict()
        self._sessions_lock = threading.Lock()
        self.threads: list = []  # background recordings, kept for tests

    # -- the server, per profile: the URL and token come from the active secret scope

    def connection(self) -> Optional[Connection]:
        url = read_secret(URL_SECRET)
        token = read_secret(TOKEN_SECRET)
        if not url or not token:
            return None
        key = hashlib.sha256(f"{url}\n{token}".encode("utf-8")).hexdigest()
        with self._connections_lock:
            connection = self._connections.get(key)
            if connection is None:
                try:
                    connection = Connection(url, token)
                except ValueError as error:
                    log.warning("protocol-chaos: %s", error)
                    return None
                self._connections[key] = connection
            return connection

    def close(self) -> None:
        with self._connections_lock:
            for connection in self._connections.values():
                connection.close()
            self._connections.clear()

    def _session(self, session_id: Any) -> dict:
        key = str(session_id or "default")
        with self._sessions_lock:
            state = self._sessions.pop(key, None) or {"overview_done": False, "shown": set(), "machine": False}
            self._sessions[key] = state
            while len(self._sessions) > MAX_SESSIONS:
                self._sessions.popitem(last=False)
            return state

    # -- reading

    def recording_note(self) -> str:
        if self.capture_mode == "background":
            return ("Recording happens in the background after you answer: do not call event_note for this message, "
                    "and do not search or re-read the repository for what is shown here.")
        if self.capture_mode == "model":
            return ("After answering, if the user's words change one of their matters or start one, record them with "
                    "one event_note: the id of the most specific matter shown with an [id:…] above, or a title, and "
                    "parentEventId when it belongs under one, for a new matter. A bare question or a one-off such as "
                    "a meal is not recorded; a feeling, news or progress said with it is. Do not re-read the "
                    "repository for what is shown here.")
        return "Do not search or re-read the repository for what is shown here."

    def prompt_section(self, session_info: Any = None) -> str:
        """The system prompt section of a new session: the overview, built once and cache-safe.
        A scheduled job gets none: its prompt is not the user talking, and a job that needs the
        matters (the organizer) reads them with the repository's tools. Hermes tells a section the
        session's platform but not whether it is a subagent's, so subagents still get it."""
        info = session_info if hasattr(session_info, "get") else {}
        if str(info.get("platform") or "") in MACHINE_PLATFORMS:
            log.info("protocol-chaos: no overview for a scheduled job")
            return ""
        try:
            connection = self.connection()
            if connection is None:
                return ""
            note = self.recording_note()
            overview = overview_text(connection.directory(max_age=0), PROMPT_SECTION_CHARS - len(note) - 2, ids=not self.related)
            text = f"{overview}\n\n{note}"
            log.info("protocol-chaos: overview of %d characters in the system prompt", len(text))
            return text
        except Exception as error:  # fail open: no section
            log.warning("protocol-chaos: overview skipped (%s)", why(error))
            return ""

    def pre_llm_call(self, session_id: Any = None, user_message: Any = None, conversation_history: Any = None,
                     is_first_turn: bool = False, **kwargs: Any) -> Optional[dict]:
        state = self._session(session_id)
        # A subagent's message is another agent's task, and a scheduled job's is a prompt: neither
        # is the user talking, so they get no context and nothing of theirs is recorded.
        state["machine"] = bool(kwargs.get("parent_session_id")) or str(kwargs.get("platform") or "") in MACHINE_PLATFORMS
        if state["machine"]:
            return None
        connection = self.connection()
        if connection is None:
            return None
        # What this hook adds to the wait before the model answers: logged on every turn.
        started = time.monotonic()
        try:
            entries = connection.directory()
        except Exception as error:
            log.warning("protocol-chaos: directory unavailable after %.2fs (%s)", time.monotonic() - started, why(error))
            return None
        parts = []
        related = 0
        overview_added = False
        if (not self.overview_in_prompt and self.settings.get("overview", "auto") in ("auto", "turn")
                and not state["overview_done"] and not history_has(conversation_history, OVERVIEW_MARKER)):
            parts.append(overview_text(entries, TURN_OVERVIEW_CHARS, ids=not self.related))
            overview_added = True
        state["overview_done"] = True
        text = message_text(user_message)
        # Off by default: the model reads the overview and opens what the message is about itself.
        if self.related and text.strip() and not text.lstrip().startswith("/"):
            exclude = set(state["shown"]) | shown_ids(conversation_history)
            matches = rank(text, entries, RELATED_MIN_SCORE, RELATED_MAX, exclude)
            if matches:
                by_id = {entry["id"]: entry for entry in entries}
                children = children_of(entries)
                blocks = []
                for entry in matches:
                    try:
                        # Only the id goes to the server: the message stays on this machine.
                        result = connection.reads.call("event_get_protocol", {"eventId": entry["id"], "accounts": 3}, READ_TIMEOUT)
                    except Exception as error:
                        log.warning("protocol-chaos: a matter could not be read (%s)", why(error))
                        continue
                    if isinstance(result, dict) and isinstance(result.get("event"), dict):
                        blocks.append(matter_text(result, by_id, children))
                        state["shown"].add(entry["id"])
                if blocks:
                    parts.append("Matters this message may be about (picked by the client from their titles):\n"
                                 + "\n".join(blocks))
                    related = len(blocks)
        log.info("protocol-chaos: turn context in %.2fs (%d related matter(s)%s)", time.monotonic() - started, related,
                 ", and the overview" if overview_added else "")
        if not parts:
            return None
        note = self.recording_note()
        budget = MAX_TURN_CONTEXT_CHARS - len(HEADER) - len(note) - 6
        body = "\n\n".join(parts)
        if len(body) > budget:
            body = body[: budget - 1].rstrip() + "…"
        return {"context": "\n\n".join([HEADER, body, note])}

    # -- writing

    def post_llm_call(self, session_id: Any = None, user_message: Any = None, assistant_response: Any = None,
                      conversation_history: Any = None, **kwargs: Any) -> None:
        if self.capture_mode != "background":
            return None
        platform = str(kwargs.get("platform") or "")
        text = message_text(user_message).strip()
        state = self._session(session_id)
        if (len(text) < 4 or text.startswith("/") or state.get("machine") or platform in MACHINE_PLATFORMS
                or kwargs.get("parent_session_id") or recorded_this_turn(conversation_history)):
            return None
        before = last_assistant_text(conversation_history)
        conversation = (recent_conversation(conversation_history, assistant_response, text)
                        if self.structure_mode == "auto" else "")
        # The worker carries this turn's context (Hermes's secret scope among it), so it reads
        # the same profile's credentials as the turn.
        run = contextvars.copy_context().run
        thread = threading.Thread(target=run, args=(self.capture, text, before, conversation), daemon=True,
                                  name="protocol-chaos-capture")
        self.threads = [item for item in self.threads if item.is_alive()] + [thread]
        thread.start()
        return None

    def decide(self, text: str, listed: str, before: str) -> Optional[dict]:
        context = f"What the assistant had just said (context only):\n{before[:600]}\n\n" if before else ""
        # The date, so a new matter's title can say when ("2026 年 10 月…").
        today = time.strftime("%Y-%m-%d")
        arguments: dict = {
            "instructions": CAPTURE_INSTRUCTIONS,
            "input": [{"type": "text", "text": f"Today is {today}.\n\n{context}The user's matters in the repository:\n"
                                               f"{listed}\n\nThe user's message:\n{text}"}],
            "json_schema": CAPTURE_SCHEMA,
            "purpose": "protocol-chaos.capture",
            "temperature": 0.0,
            "max_tokens": 300,
            "timeout": CAPTURE_TIMEOUT,
        }
        if self.capture_task and accepts(self.llm.complete_structured, "task"):
            arguments["task"] = self.capture_task
        started = time.monotonic()
        result = self.llm.complete_structured(**arguments)
        parsed = getattr(result, "parsed", None)
        decided = "record" if isinstance(parsed, dict) and parsed.get("record") is True else "skip"
        log.info("protocol-chaos: recording decided in %.1fs, %s (%s)", time.monotonic() - started, decided,
                 usage_text(result))
        return parsed if isinstance(parsed, dict) else None

    def capture(self, text: str, before: str = "", conversation: str = "") -> Optional[dict]:
        try:
            connection = self.connection()
            if connection is None:
                return None
            entries = connection.directory()
            listed, refs = candidate_list(text, entries)
            decision = self.decide(text, listed, before)
            if not decision or decision.get("record") is not True:
                return None
            arguments: dict = {
                "actor": {"kind": "agent", "id": self.actor},
                "accountSource": "user",
                "text": verbatim_words(decision.get("words"), text),
            }
            # Only refs that were listed count; anything else starts a new matter.
            event_id = refs.get(str(decision.get("ref") or "").strip())
            if event_id:
                arguments["eventId"] = event_id
            else:
                title = decision.get("title")
                if isinstance(title, str) and title.strip():
                    arguments["title"] = clip(title, 80)
                parent_id = refs.get(str(decision.get("parentRef") or "").strip())
                if parent_id:
                    arguments["parentEventId"] = parent_id
            receipt = connection.writes.call("event_note", arguments, WRITE_TIMEOUT)
            if not isinstance(receipt, dict):
                return None
            with connection.lock:
                connection.fetched = 0.0  # the directory changed
            log.info("protocol-chaos: recorded on %s (%s)", receipt.get("eventId"), ",".join(receipt.get("changed") or []))
        except Exception as error:
            log.warning("protocol-chaos: recording skipped (%s)", why(error))
            return None
        if self.structure_mode == "auto":
            self.structure(connection, receipt, conversation, entries)
        return receipt

    def fold_answer(self, text: str) -> Optional[dict]:
        arguments: dict = {
            "instructions": STRUCTURE_INSTRUCTIONS,
            "input": [{"type": "text", "text": text}],
            "json_schema": STRUCTURE_SCHEMA,
            "purpose": "protocol-chaos.structure",
            "temperature": 0.0,
            "max_tokens": 2000,
            "timeout": CAPTURE_TIMEOUT,
        }
        if self.capture_task and accepts(self.llm.complete_structured, "task"):
            arguments["task"] = self.capture_task
        started = time.monotonic()
        result = self.llm.complete_structured(**arguments)
        log.info("protocol-chaos: structure answered in %.1fs (%s)", time.monotonic() - started, usage_text(result))
        parsed = getattr(result, "parsed", None)
        return parsed if isinstance(parsed, dict) else None

    def structure(self, connection: Connection, receipt: dict, conversation: str = "",
                  entries: Any = None) -> Optional[dict]:
        """Folds the words just recorded into their Event's fields: the per-message part of
        organizing, grounded on those words (``accountId``). When someone else wrote in between,
        it reads again once and keeps whatever they changed. ``entries``: the directory read before
        recording, to show where the Event sits."""
        event_id, account_id = receipt.get("eventId"), receipt.get("accountId")
        if not event_id or not account_id:
            return None
        answer = None
        base: dict = {}
        try:
            for attempt in (1, 2):
                result = connection.reads.call(
                    "event_get_protocol", {"eventId": event_id, "accounts": STRUCTURE_WORDS + 1}, READ_TIMEOUT
                )
                event = result.get("event") if isinstance(result, dict) else None
                accounts = [a for a in (result or {}).get("accounts") or [] if isinstance(a, dict)] if isinstance(result, dict) else []
                account = next((a for a in accounts if a.get("id") == account_id), None)
                if not isinstance(event, dict) or account is None:
                    return None
                if answer is None:
                    text, clipped = fold_input(result, account, conversation, entries)
                    answer = self.fold_answer(text)
                    base = event
                else:
                    clipped = {key for key in FACT_KEYS if len(str((event.get("facts") or {}).get(key) or "")) > FACT_LIMIT}
                known = [e.get("name") for e in result.get("entities") or [] if isinstance(e, dict) and e.get("name")]
                patch = structure_patch(event, answer, account, clipped, known)
                if attempt == 2:
                    patch = unchanged_since(patch, base, event)
                if not patch:
                    return None
                try:
                    done = connection.writes.call("event_record_expression", {
                        "eventId": event_id,
                        "actor": {"kind": "agent", "id": self.actor},
                        "text": account.get("text"),
                        "accountSource": account.get("source") or "user",
                        "accountId": account_id,
                        "expectedVersion": event.get("version"),
                        "set": patch,
                    }, WRITE_TIMEOUT)
                except ToolError as error:
                    if error.code == "VERSION_CONFLICT" and attempt == 1:
                        continue
                    raise
                with connection.lock:
                    connection.fetched = 0.0
                if isinstance(done, dict):
                    log.info("protocol-chaos: structured %s (%s)", event_id, ",".join(done.get("changed") or []))
                return done if isinstance(done, dict) else None
        except Exception as error:
            log.warning("protocol-chaos: structure skipped (%s)", why(error))
        return None


def register(ctx: Any) -> None:
    """Called by Hermes when the plugin loads. Nothing here reads a credential: the URL and token
    are read on each use, under the profile the turn runs in."""
    settings = {
        "actor": config_value(ctx, "actor", "hermes"),
        "capture": config_value(ctx, "capture", "auto", ("auto", "model", "off")),
        "structure": config_value(ctx, "structure", "auto", ("auto", "off")),
        "overview": config_value(ctx, "overview", "auto", ("auto", "prompt", "turn", "off")),
        "related": config_value(ctx, "related", "off", ("on", "off")),
    }
    try:
        llm = getattr(ctx, "llm", None)
    except Exception:  # building the facade can fail on a misconfigured host
        llm = None
    task = None
    if llm is not None and hasattr(llm, "complete_structured") and hasattr(ctx, "register_auxiliary_task"):
        try:
            options: dict = {
                "display_name": "Protocol Chaos capture",
                "description": "Decides, after each answer, whether the user's message is worth recording, and where.",
            }
            # Where supported, use the model configured for compression: a small, cheap one.
            if accepts(ctx.register_auxiliary_task, "inherit_from"):
                options["inherit_from"] = "compression"
            ctx.register_auxiliary_task(CAPTURE_TASK, **options)
            task = CAPTURE_TASK
        except Exception as error:
            log.info("protocol-chaos: auxiliary task not registered (%s)", type(error).__name__)
    if hasattr(ctx, "register_skill") and SKILLS_DIR.is_dir():
        for child in sorted(SKILLS_DIR.iterdir()):
            skill = child / "SKILL.md"
            if child.is_dir() and skill.is_file():
                try:
                    ctx.register_skill(child.name, skill)
                except Exception as error:
                    log.info("protocol-chaos: skill %s not registered (%s)", child.name, type(error).__name__)
    if hasattr(ctx, "register_automation_blueprint"):  # Hermes 0.21.7 and later
        try:
            ctx.register_automation_blueprint("organizer", **ORGANIZER_BLUEPRINT)
        except Exception as error:
            log.info("protocol-chaos: organizer blueprint not registered (%s)", type(error).__name__)
    plugin = ProtocolChaosPlugin(settings, llm=llm, capture_task=task)
    if settings["overview"] in ("auto", "prompt") and hasattr(ctx, "register_system_prompt_section"):
        try:
            ctx.register_system_prompt_section(
                "protocol-chaos.overview", plugin.prompt_section, position="after_memory", max_chars=4000
            )
            plugin.overview_in_prompt = True
        except Exception as error:
            log.info("protocol-chaos: the overview goes into the first turn instead (%s)", type(error).__name__)
    ctx.register_hook("pre_llm_call", plugin.pre_llm_call)
    ctx.register_hook("post_llm_call", plugin.post_llm_call)
    log.info(
        "protocol-chaos %s: overview in %s, related matters %s, recording %s, structure %s",
        PLUGIN_VERSION, "system prompt" if plugin.overview_in_prompt else "first turn",
        "on" if plugin.related else "off", plugin.capture_mode, plugin.structure_mode,
    )
