#!/usr/bin/env python3
"""Protocol Chaos draft 0.3 -- independent Python implementation.

MCP server over stdio (JSON-RPC 2.0, one JSON object per line).
Standard library only.
"""
import argparse
import base64
import copy
import fcntl
import json
import os
import re
import sys
import uuid
from datetime import datetime, timedelta, timezone

PROTOCOL_VERSION = "draft-0.3"
SCHEMA_VERSION = "0.4.0"
MCP_PROTOCOL_VERSION = "2025-06-18"

STATES = ["emerging", "active", "waiting", "dormant", "done", "cancelled"]
CLOSED_STATES = {"done", "cancelled"}
KINDS = {"user", "agent", "authorized_external", "system"}
ACCOUNT_SOURCES = {"user", "agent_response", "authorized_external"}
FACT_KEYS = ["goal", "constraint", "plan"]
FIELD_ORDER = ["title", "state", "progress", "facts.goal", "facts.constraint",
               "facts.plan", "refs", "metadata"]
SCOPES = {"read", "write", "deliver", "export", "admin"}
CONFIRM_CLASSES = {"write.facts", "write.state", "write.parents",
                   "write.entities", "deliver", "export", "grant.revoke"}
TOPIC_ORDER = ["identity", "home", "family", "work", "skills", "education",
               "personality", "beliefs", "preferences", "interests", "taste",
               "food", "habits", "health", "finance", "accounts",
               "relationship", "details"]
SENSITIVITY_RANK = {"normal": 0, "private": 1, "sensitive": 2}

TS_RE = re.compile(r"^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d{1,9}))?Z$")
DATE_RE = re.compile(r"^(\d{4})-(\d{2})-(\d{2})$")
MONTH_RE = re.compile(r"^(\d{4})-(\d{2})$")
YEAR_RE = re.compile(r"^(\d{4})$")


class ProtocolError(Exception):
    def __init__(self, code, message):
        super().__init__(message)
        self.code = code
        self.message = message


def fail(code, message):
    raise ProtocolError(code, message)


def utcnow():
    return datetime.now(timezone.utc)


def fmt_dt(dt):
    return dt.strftime("%Y-%m-%dT%H:%M:%S.") + "%03dZ" % (dt.microsecond // 1000)


def now_ts():
    return fmt_dt(utcnow())


def parse_rfc3339(s):
    if not isinstance(s, str):
        return None
    m = TS_RE.match(s)
    if not m:
        return None
    try:
        y, mo, d, h, mi, se = (int(m.group(i)) for i in range(1, 7))
        frac = m.group(7) or ""
        us = int((frac + "000000")[:6])
        return datetime(y, mo, d, h, mi, se, us, tzinfo=timezone.utc)
    except ValueError:
        return None


def parse_partial_start(s):
    """Start of a partial time, or None."""
    dt = parse_rfc3339(s)
    if dt is not None:
        return dt
    if not isinstance(s, str):
        return None
    m = DATE_RE.match(s)
    try:
        if m:
            return datetime(int(m.group(1)), int(m.group(2)), int(m.group(3)),
                            tzinfo=timezone.utc)
        m = MONTH_RE.match(s)
        if m:
            return datetime(int(m.group(1)), int(m.group(2)), 1, tzinfo=timezone.utc)
        m = YEAR_RE.match(s)
        if m:
            return datetime(int(m.group(1)), 1, 1, tzinfo=timezone.utc)
    except ValueError:
        return None
    return None


def parse_partial_end(s):
    """Exclusive end of the period a partial time covers, or None."""
    dt = parse_rfc3339(s)
    if dt is not None:
        return dt
    if not isinstance(s, str):
        return None
    m = DATE_RE.match(s)
    try:
        if m:
            return datetime(int(m.group(1)), int(m.group(2)), int(m.group(3)),
                            tzinfo=timezone.utc) + timedelta(days=1)
        m = MONTH_RE.match(s)
        if m:
            y, mo = int(m.group(1)), int(m.group(2))
            return datetime(y + (mo // 12), (mo % 12) + 1, 1, tzinfo=timezone.utc)
        m = YEAR_RE.match(s)
        if m:
            return datetime(int(m.group(1)) + 1, 1, 1, tzinfo=timezone.utc)
    except ValueError:
        return None
    return None


def is_partial_time(s):
    return parse_partial_start(s) is not None


def is_int(v):
    return isinstance(v, int) and not isinstance(v, bool)


def is_nonblank(v):
    return isinstance(v, str) and v.strip() != ""


def need(cond, code, message):
    if not cond:
        fail(code, message)


def check_keys(obj, allowed, where):
    need(isinstance(obj, dict), "VALIDATION_ERROR", "%s must be an object" % where)
    for k in obj:
        if k not in allowed:
            fail("VALIDATION_ERROR", "unknown member %r in %s" % (k, where))


def check_absent_null(obj, keys, where):
    for k in keys:
        if k in obj and obj[k] is None:
            fail("VALIDATION_ERROR", "%s: optional member %r must be omitted, not null" % (where, k))


def canon(obj):
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def decursor(cur):
    try:
        raw = base64.urlsafe_b64decode(cur.encode("ascii"))
        val = json.loads(raw.decode("utf-8"))
        if isinstance(val, dict) and isinstance(val.get("u"), str) and isinstance(val.get("i"), str):
            return val
    except Exception:
        pass
    fail("VALIDATION_ERROR", "cursor is not one this server issued")


def encursor(u, i):
    raw = json.dumps({"u": u, "i": i}, separators=(",", ":")).encode("utf-8")
    return base64.urlsafe_b64encode(raw).decode("ascii")


class Server:
    def __init__(self, data_dir, client=None):
        self.data_dir = data_dir
        self.path = os.path.join(data_dir, "repository.json")
        self.client_name = client or "local"
        self.explicit_client = client
        self.owner = client is None
        self.current_meta = None
        os.makedirs(data_dir, exist_ok=True)
        if os.path.exists(self.path):
            with open(self.path, "r", encoding="utf-8") as f:
                self.state = json.load(f)
        else:
            self.state = self.blank_state()
            self.save()
        self.dirty = False
        self.content_dirty = False
        self._lock_file = None
        self._last_stat = None
        self._remember_stat()

    def blank_state(self):
        return {
            "schemaVersion": SCHEMA_VERSION,
            "protocolVersion": PROTOCOL_VERSION,
            "commit": 0,
            "repoVersion": "rv_" + uuid.uuid4().hex,
            "counters": {},
            "events": {},
            "entities": {},
            "links": {},
            "tasks": {},
            "uses": [],
            "withdrawals": [],
            "idempotency": {},
            "grants": {},
            "grantsInitialized": False,
            "lastAccountCreatedAt": None,
            "parentMeta": {},
            "ownerActor": None,
        }

    def save(self):
        tmp = self.path + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump(self.state, f, ensure_ascii=False)
        os.replace(tmp, self.path)
        self._remember_stat()

    def _remember_stat(self):
        try:
            st = os.stat(self.path)
            self._last_stat = (st.st_mtime_ns, st.st_size)
        except OSError:
            self._last_stat = None

    def reload_if_changed(self):
        try:
            st = os.stat(self.path)
        except OSError:
            return
        cur = (st.st_mtime_ns, st.st_size)
        if cur != self._last_stat:
            with open(self.path, "r", encoding="utf-8") as f:
                self.state = json.load(f)
            self._last_stat = cur

    def acquire_lock(self):
        lf = open(os.path.join(self.data_dir, ".lock"), "a+")
        fcntl.flock(lf, fcntl.LOCK_EX)
        self._lock_file = lf
        self.reload_if_changed()

    def release_lock(self):
        if self._lock_file is not None:
            try:
                fcntl.flock(self._lock_file, fcntl.LOCK_UN)
            finally:
                self._lock_file.close()
                self._lock_file = None

    def mark(self, content=False):
        self.dirty = True
        if content:
            self.content_dirty = True

    # ---------- ids ----------
    def all_ids(self):
        st = self.state
        for k in ("events", "entities", "links", "tasks", "grants"):
            for i in st[k]:
                yield i
        for rec in st["events"].values():
            for a in rec["accounts"]:
                yield a["id"]
            for r in rec["revisions"]:
                yield r["id"]
        for rec in st["entities"].values():
            for a in rec["accounts"]:
                yield a["id"]
            for s in rec["statements"]:
                yield s["id"]
            for r in rec["revisions"]:
                yield r["id"]
        for u in st["uses"]:
            yield u["id"]
        for w in st["withdrawals"]:
            yield w["id"]

    def new_id(self, prefix):
        used = set(self.all_ids())
        n = self.state["counters"].get(prefix, 0)
        while True:
            n += 1
            cid = "%s_%04d" % (prefix, n)
            if cid not in used:
                self.state["counters"][prefix] = n
                return cid

    # ---------- time ----------
    def clock(self):
        return now_ts()

    def account_clock(self):
        t = utcnow()
        last = self.state.get("lastAccountCreatedAt")
        if last:
            lt = parse_rfc3339(last)
            if lt is not None and t <= lt:
                t = lt + timedelta(milliseconds=1)
        s = fmt_dt(t)
        self.state["lastAccountCreatedAt"] = s
        return s

    # ---------- lookups ----------
    def event_rec(self, eid):
        rec = self.state["events"].get(eid)
        if rec is None:
            fail("NOT_FOUND", "no Event %r" % eid)
        return rec

    def entity_rec(self, eid):
        rec = self.state["entities"].get(eid)
        if rec is None:
            fail("NOT_FOUND", "no Entity %r" % eid)
        return rec

    def owner_entity_id(self):
        for eid, rec in self.state["entities"].items():
            if rec["entity"].get("owner"):
                return eid
        return None

    def resolve_entity_id(self, eid):
        if eid == "current_user":
            oid = self.owner_entity_id()
            if oid is None:
                fail("NOT_FOUND", "the repository has no owner Entity")
            eid = oid
        self.entity_rec(eid)
        seen = set()
        cur = eid
        while True:
            if cur in seen:
                fail("VALIDATION_ERROR", "mergedInto pointers form a cycle")
            seen.add(cur)
            rec = self.entity_rec(cur)
            nxt = rec["entity"].get("mergedInto")
            if not nxt:
                return cur
            cur = nxt

    def resolving_ids(self, canonical):
        out = []
        for eid in self.state["entities"]:
            try:
                if self.resolve_entity_id(eid) == canonical:
                    out.append(eid)
            except ProtocolError:
                continue
        return out

    # ---------- revisions and accounts ----------
    def revision(self, rec, rtype, payload, actor, sources, occurred=None, base=None):
        ev = rec["event"]
        base = ev["version"] if base is None else base
        rev = {
            "id": self.new_id("rev"),
            "targetEventId": ev["id"],
            "type": rtype,
            "payload": payload,
            "actor": actor,
            "sourceAccountIds": list(sources),
            "occurredAt": occurred or self.clock(),
            "baseVersion": base,
            "newVersion": base + 1,
        }
        rec["revisions"].append(rev)
        ev["version"] = base + 1
        ev["updatedAt"] = rev["occurredAt"]
        self.mark(content=True)
        return rev

    def entity_revision(self, rec, rtype, payload, actor, sources, occurred=None, base=None):
        ent = rec["entity"]
        base = ent["version"] if base is None else base
        rev = {
            "id": self.new_id("rev"),
            "targetEntityId": ent["id"],
            "type": rtype,
            "payload": payload,
            "actor": actor,
            "sourceAccountIds": list(sources),
            "occurredAt": occurred or self.clock(),
            "baseVersion": base,
            "newVersion": base + 1,
        }
        rec["revisions"].append(rev)
        ent["version"] = base + 1
        ent["updatedAt"] = rev["occurredAt"]
        self.mark(content=True)
        return rev

    def add_account(self, rec, text, source, via, actor):
        ts = self.account_clock()
        acct = {
            "id": self.new_id("acc"),
            "eventId": rec["event"]["id"],
            "text": text,
            "source": source,
            "actor": actor,
            "createdAt": ts,
        }
        if via is not None:
            acct["via"] = via
        rec["accounts"].append(acct)
        self.revision(rec, "account.added", {"accountId": acct["id"]}, actor,
                      [acct["id"]], occurred=ts)
        return acct

    def add_entity_account(self, rec, text, source, via, actor):
        ts = self.account_clock()
        acct = {
            "id": self.new_id("acc"),
            "entityId": rec["entity"]["id"],
            "text": text,
            "source": source,
            "actor": actor,
            "createdAt": ts,
        }
        if via is not None:
            acct["via"] = via
        rec["accounts"].append(acct)
        return acct

    # ---------- validation ----------
    def actor(self, v):
        need(isinstance(v, dict), "VALIDATION_ERROR", "actor must be an object")
        check_keys(v, {"kind", "id", "label"}, "actor")
        need(v.get("kind") in KINDS, "VALIDATION_ERROR",
             "actor.kind must be one of user, agent, authorized_external or system")
        need(is_nonblank(v.get("id")), "VALIDATION_ERROR", "actor.id must be a non-blank string")
        out = {"kind": v["kind"], "id": v["id"]}
        if "label" in v:
            need(is_nonblank(v["label"]), "VALIDATION_ERROR", "actor.label must be a non-blank string")
            out["label"] = v["label"]
        return out

    def source(self, v):
        if v is None:
            return "user"
        need(v in ACCOUNT_SOURCES, "VALIDATION_ERROR",
             "accountSource must be user, agent_response or authorized_external")
        return v

    def via(self, v):
        if v is None:
            return None
        need(is_nonblank(v), "VALIDATION_ERROR", "via must be a non-blank string")
        return v

    def title(self, v):
        need(isinstance(v, str) and v.strip() != "", "VALIDATION_ERROR",
             "title must be a non-blank string")
        need(len(v) <= 80, "VALIDATION_ERROR", "title must be at most 80 characters")
        return v

    def progress_value(self, v):
        need(isinstance(v, dict), "VALIDATION_ERROR", "progress must be an object")
        check_keys(v, {"text", "timestamp"}, "progress")
        need(is_nonblank(v.get("text")), "VALIDATION_ERROR", "progress.text must be a non-blank string")
        out = {"text": v["text"]}
        if "timestamp" in v:
            need(parse_rfc3339(v["timestamp"]) is not None, "VALIDATION_ERROR",
                 "progress.timestamp must be an RFC 3339 date-time in UTC with Z")
            out["timestamp"] = v["timestamp"]
        else:
            out["timestamp"] = self.clock()
        return out

    def refs_value(self, v):
        need(isinstance(v, list), "VALIDATION_ERROR", "refs must be an array")
        out = []
        for i, entry in enumerate(v):
            need(isinstance(entry, dict), "VALIDATION_ERROR", "each ref must be an object")
            need(len(entry) == 1 and (("criteria" in entry) or ("ref" in entry)),
                 "VALIDATION_ERROR", "each ref has exactly one member, criteria or ref")
            if "criteria" in entry:
                need(is_nonblank(entry["criteria"]), "VALIDATION_ERROR",
                     "refs[%d].criteria must be a non-blank string" % i)
                out.append({"criteria": entry["criteria"]})
            else:
                rid = entry["ref"]
                need(isinstance(rid, str) and rid != "", "VALIDATION_ERROR",
                     "refs[%d].ref must be an Entity id" % i)
                if rid == "current_user":
                    canon_id = self.owner_entity_id()
                else:
                    canon_id = rid
                need(canon_id in self.state["entities"], "VALIDATION_ERROR",
                     "refs[%d].ref names no Entity" % i)
                if self.owner_entity_id() is not None and canon_id == self.owner_entity_id():
                    fail("VALIDATION_ERROR", "a ref must not name the owner Entity")
                out.append({"ref": rid})
        return out

    def facts_value(self, v):
        need(isinstance(v, dict), "VALIDATION_ERROR", "facts must be an object")
        for k in v:
            need(k in FACT_KEYS, "VALIDATION_ERROR",
                 "facts holds only goal, constraint and plan; %r belongs elsewhere" % k)
        out = {}
        for k in FACT_KEYS:
            if k in v:
                val = v[k]
                if val is None:
                    out[k] = None
                else:
                    need(is_nonblank(val), "VALIDATION_ERROR",
                         "facts.%s must be a non-blank string, never an object or a list" % k)
                    out[k] = val
        return out

    def metadata_value(self, v):
        need(isinstance(v, dict), "VALIDATION_ERROR", "metadata must be an object")
        for k in v:
            need(is_nonblank(k), "VALIDATION_ERROR", "metadata keys must be non-blank strings")
        return copy.deepcopy(v)

    def field_set(self, setv):
        """Validate a `set` object and return normalized values (not yet applied)."""
        need(isinstance(setv, dict), "VALIDATION_ERROR", "set must be an object")
        check_keys(setv, {"title", "state", "progress", "facts", "refs", "metadata"}, "set")
        out = {}
        if "title" in setv:
            out["title"] = None if setv["title"] is None else self.title(setv["title"])
        if "state" in setv:
            need(setv["state"] is not None, "VALIDATION_ERROR", "state cannot be removed")
            need(setv["state"] in STATES, "VALIDATION_ERROR",
                 "state must be emerging, active, waiting, dormant, done or cancelled")
            out["state"] = setv["state"]
        if "progress" in setv:
            out["progress"] = None if setv["progress"] is None else self.progress_value(setv["progress"])
        if "facts" in setv:
            out["facts"] = None if setv["facts"] is None else self.facts_value(setv["facts"])
        if "refs" in setv:
            out["refs"] = None if setv["refs"] is None else self.refs_value(setv["refs"])
        if "metadata" in setv:
            out["metadata"] = None if setv["metadata"] is None else self.metadata_value(setv["metadata"])
        return out

    def apply_fields(self, rec, values, actor, sources, changes):
        """Apply normalized set values in commit order and record revisions."""
        ev = rec["event"]
        if "title" in values:
            before = ev.get("title")
            after = values["title"]
            if before != after:
                if after is None:
                    ev.pop("title", None)
                else:
                    ev["title"] = after
                self.revision(rec, "field.changed",
                              {"field": "title", "before": before, "after": after},
                              actor, sources)
                changes.append("title")
        if "state" in values:
            before = ev["state"]
            after = values["state"]
            if before != after:
                ev["state"] = after
                self.revision(rec, "field.changed",
                              {"field": "state", "before": before, "after": after},
                              actor, sources)
                changes.append("state")
        if "progress" in values:
            before = ev.get("progress")
            after = values["progress"]
            if after == {}:
                after = None
            if before != after:
                if after is None:
                    ev.pop("progress", None)
                else:
                    ev["progress"] = after
                self.revision(rec, "field.changed",
                              {"field": "progress", "before": before, "after": after},
                              actor, sources)
                changes.append("progress")
        if "facts" in values:
            factvals = values["facts"]
            if factvals is None:
                factvals = {k: None for k in FACT_KEYS}
            for k in FACT_KEYS:
                if k not in factvals:
                    continue
                before = ev.get("facts", {}).get(k)
                after = factvals[k]
                if before == after:
                    continue
                if after is None:
                    if "facts" in ev:
                        ev["facts"].pop(k, None)
                        if not ev["facts"]:
                            ev.pop("facts", None)
                else:
                    ev.setdefault("facts", {})[k] = after
                self.revision(rec, "field.changed",
                              {"field": "facts." + k, "before": before, "after": after},
                              actor, sources)
                changes.append("facts." + k)
        if "refs" in values:
            before = ev.get("refs")
            after = values["refs"] or None
            if before != after:
                if after is None:
                    ev.pop("refs", None)
                else:
                    ev["refs"] = after
                self.revision(rec, "field.changed",
                              {"field": "refs", "before": before, "after": after},
                              actor, sources)
                changes.append("refs")
        if "metadata" in values:
            before = ev.get("metadata")
            after = values["metadata"] or None
            if before != after:
                if after is None:
                    ev.pop("metadata", None)
                else:
                    ev["metadata"] = after
                self.revision(rec, "field.changed",
                              {"field": "metadata", "before": before, "after": after},
                              actor, sources)
                changes.append("metadata")

    # ---------- receipts ----------
    def receipt(self, rec, account_id, changed):
        ev = rec["event"]
        r = {"eventId": ev["id"], "version": ev["version"], "state": ev["state"],
             "accountId": account_id}
        if "title" in ev:
            r["title"] = ev["title"]
        r["facts"] = dict(ev.get("facts", {}))
        r["changed"] = changed
        return r

    # ---------- permission placeholders (filled by Authorization) ----------
    def acting_client(self, actor=None):
        return actor["id"] if actor is not None else self.client_name

    def is_owner_call(self):
        return self.explicit_client is None

    def owner_actor_id(self):
        return self.state.get("ownerActor")

    def remember_owner_actor(self, actor):
        if self.explicit_client is None and actor is not None and not self.state.get("ownerActor"):
            self.state["ownerActor"] = actor["id"]
            self.mark()

    def call_is_owner(self, actor=None):
        if actor is not None and actor["id"] == self.owner_actor_id():
            return True
        if actor is None and self.explicit_client is None:
            return True
        return False

    def permits(self, client, scope, event_id=None):
        return True

    def check_confirm(self, client, classes, user_ok):
        return

    # ---------- Uses ----------
    def record_use(self, operation, purpose, refs=None, event_ids=None,
                   accounts=0, statements=0, delivered=False, recipient=None, actor=None):
        ts = self.clock()
        use = {
            "id": self.new_id("use"),
            "client": self.acting_client(actor),
            "at": ts,
            "operation": operation,
            "purpose": purpose,
            "refs": list(refs or []),
            "eventIds": list(event_ids or []),
            "delivered": bool(delivered),
            "restorePoint": {"commit": self.state["commit"], "at": ts},
            "counts": {"accounts": int(accounts), "statements": int(statements)},
        }
        if recipient is not None:
            use["recipient"] = recipient
        self.state["uses"].append(use)
        self.mark()
        return use

    # ---------- event helpers ----------
    def create_event(self, actor, text, source, via, title=None, parent_id=None):
        ts = self.clock()
        eid = self.new_id("evt")
        doc = {"id": eid, "version": 1, "createdAt": ts, "updatedAt": ts,
               "state": "emerging", "parents": []}
        rec = {"event": doc, "accounts": [], "revisions": []}
        self.state["events"][eid] = rec
        rev = {"id": self.new_id("rev"), "targetEventId": eid, "type": "event.created",
               "payload": {}, "actor": actor, "sourceAccountIds": [],
               "occurredAt": ts, "baseVersion": 0, "newVersion": 1}
        rec["revisions"].append(rev)
        self.mark(content=True)
        acct = self.add_account(rec, text, source, via, actor)
        changes = ["created", "account"]
        if parent_id is not None:
            self.event_rec(parent_id)
            doc["parents"].append({"eventId": parent_id, "strength": "normal"})
            self.revision(rec, "parent.added",
                          {"parentEventId": parent_id, "strength": "normal"},
                          actor, [acct["id"]])
            changes.append("parent")
        if title is not None:
            doc["title"] = title
            self.revision(rec, "field.changed",
                          {"field": "title", "before": None, "after": title},
                          actor, [acct["id"]])
            changes.append("title")
        return rec, acct, changes

    def would_cycle(self, child_id, parent_id):
        if child_id == parent_id:
            return True
        stack = [parent_id]
        seen = set()
        while stack:
            cur = stack.pop()
            if cur == child_id:
                return True
            if cur in seen:
                continue
            seen.add(cur)
            rec = self.state["events"].get(cur)
            if rec is not None:
                for p in rec["event"]["parents"]:
                    stack.append(p["eventId"])
        return False

    def directory_entry(self, rec):
        ev = rec["event"]
        entry = {"id": ev["id"], "state": ev["state"],
                 "parents": copy.deepcopy(ev["parents"]),
                 "updatedAt": ev["updatedAt"]}
        if "title" in ev:
            entry["title"] = ev["title"]
        if "progress" in ev:
            entry["progress"] = copy.deepcopy(ev["progress"])
        if rec["accounts"]:
            latest = max(a["createdAt"] for a in rec["accounts"])
            entry["lastQuoteAt"] = latest
        return entry

    def ordered_events(self):
        recs = list(self.state["events"].values())
        recs.sort(key=lambda r: r["event"]["id"], reverse=True)
        recs.sort(key=lambda r: r["event"]["updatedAt"], reverse=True)
        return recs

    # ---------- core operations ----------
    def op_event_note(self, p):
        check_keys(p, {"actor", "text", "accountSource", "via", "eventId", "title",
                       "requestId", "parentEventId"}, "event_note")
        check_absent_null(p, ["accountSource", "via", "eventId", "title", "requestId",
                              "parentEventId"], "event_note")
        actor = self.actor(p.get("actor"))
        text = p.get("text")
        need(is_nonblank(text), "VALIDATION_ERROR", "text must be a non-blank string")
        text = text.strip()
        source = self.source(p.get("accountSource"))
        via = self.via(p.get("via"))
        title = self.title(p["title"]) if "title" in p else None
        request_id = p.get("requestId")
        if request_id is not None:
            need(is_nonblank(request_id), "VALIDATION_ERROR", "requestId must be a non-blank string")
        if "eventId" in p and "parentEventId" in p:
            fail("VALIDATION_ERROR", "eventId and parentEventId cannot both be supplied")
        if not self.call_is_owner(actor):
            target = p.get("eventId")
            if not self.permits(actor["id"], "write", target):
                fail("NOT_AUTHORIZED", "this client may not write here")
        idem_key = None
        if request_id is not None:
            idem_key = actor["kind"] + "\x1f" + actor["id"] + "\x1f" + request_id
            stored = self.state["idempotency"].get(idem_key)
            if stored is not None:
                inputs = {k: v for k, v in p.items() if k != "requestId"}
                if canon(inputs) != stored["input"]:
                    fail("VALIDATION_ERROR",
                         "requestId was already used with different input")
                return copy.deepcopy(stored["result"])
        if "eventId" in p:
            rec = self.event_rec(p["eventId"])
            acct = self.add_account(rec, text, source, via, actor)
            changes = ["account"]
            if title is not None and "title" not in rec["event"]:
                rec["event"]["title"] = title
                self.revision(rec, "field.changed",
                              {"field": "title", "before": None, "after": title},
                              actor, [acct["id"]])
                changes.append("title")
            result = self.receipt(rec, acct["id"], changes)
        else:
            parent_id = p.get("parentEventId")
            if parent_id is not None:
                self.event_rec(parent_id)
            rec, acct, changes = self.create_event(actor, text, source, via, title, parent_id)
            result = self.receipt(rec, acct["id"], changes)
        if idem_key is not None:
            inputs = {k: v for k, v in p.items() if k != "requestId"}
            self.state["idempotency"][idem_key] = {
                "key": idem_key, "input": canon(inputs),
                "result": copy.deepcopy(result), "at": self.clock()}
            self.mark(content=True)
        return result

    def op_event_record_expression(self, p):
        check_keys(p, {"eventId", "actor", "text", "accountSource", "via",
                       "expectedVersion", "accountId", "set", "confirmationAccountId"},
                   "event_record_expression")
        check_absent_null(p, ["accountSource", "via", "expectedVersion", "accountId",
                              "set", "confirmationAccountId"], "event_record_expression")
        rec = self.event_rec(p.get("eventId"))
        actor = self.actor(p.get("actor"))
        if not self.call_is_owner(actor) and not self.permits(actor["id"], "write", rec["event"]["id"]):
            fail("NOT_AUTHORIZED", "this client may not write this Event")
        text = p.get("text")
        need(is_nonblank(text), "VALIDATION_ERROR", "text must be a non-blank string")
        text = text.strip()
        if "expectedVersion" in p:
            ev_ver = p["expectedVersion"]
            need(is_int(ev_ver), "VALIDATION_ERROR", "expectedVersion must be an integer")
            if ev_ver != rec["event"]["version"]:
                fail("VERSION_CONFLICT", "the Event is at version %d" % rec["event"]["version"])
        source = self.source(p.get("accountSource"))
        via = self.via(p.get("via"))
        values = self.field_set(p["set"]) if "set" in p else {}
        if values.get("state") is not None and actor["kind"] == "system":
            fail("VALIDATION_ERROR", "a system actor cannot set an Event's state")
        account_id = p.get("accountId")
        if account_id is not None:
            need(isinstance(account_id, str) and account_id != "", "VALIDATION_ERROR",
                 "accountId must be an Account id")
            acct = None
            for a in rec["accounts"]:
                if a["id"] == account_id:
                    acct = a
                    break
            if acct is None:
                fail("VALIDATION_ERROR", "accountId names no Account of this Event")
            if text != acct["text"]:
                fail("VALIDATION_ERROR",
                     "text must equal the Account's text after trimming")
        confirmation_user = False
        if "confirmationAccountId" in p:
            caid = p["confirmationAccountId"]
            cacct = None
            for a in rec["accounts"]:
                if a["id"] == caid:
                    cacct = a
                    break
            if cacct is None:
                fail("VALIDATION_ERROR",
                     "confirmationAccountId names no Account of this Event")
            need(cacct.get("source") == "user", "VALIDATION_ERROR",
                 "confirmationAccountId must name a user-sourced Account")
            confirmation_user = True
        if account_id is None and source == "user":
            confirmation_user = True
        classes = []
        if "facts" in values:
            classes.append("write.facts")
        if "state" in values:
            classes.append("write.state")
        self.check_confirmation(classes, confirmation_user, rec["event"]["id"], actor)
        changes = []
        if account_id is None:
            acct = self.add_account(rec, text, source, via, actor)
            account_id = acct["id"]
            changes.append("account")
        self.apply_fields(rec, values, actor, [account_id], changes)
        return self.receipt(rec, account_id, changes)

    def op_event_add_parent(self, p):
        check_keys(p, {"childEventId", "parentEventId", "actor", "sourceAccountIds",
                       "expectedVersion", "strength", "note"}, "event_add_parent")
        child = self.event_rec(p.get("childEventId"))
        parent_id = p.get("parentEventId")
        self.event_rec(parent_id)
        actor = self.actor(p.get("actor"))
        strength = p.get("strength")
        if strength is not None:
            need(strength in ("strong", "normal", "weak"), "VALIDATION_ERROR",
                 "strength must be strong, normal or weak")
        note_given = "note" in p
        note = p.get("note")
        if note_given and note is not None:
            need(is_nonblank(note), "VALIDATION_ERROR", "note must be a non-blank string")
        if "expectedVersion" in p:
            need(is_int(p["expectedVersion"]), "VALIDATION_ERROR", "expectedVersion must be an integer")
            if p["expectedVersion"] != child["event"]["version"]:
                fail("VERSION_CONFLICT", "the Event is at version %d" % child["event"]["version"])
        sources = self.source_accounts(p.get("sourceAccountIds"), [child, self.event_rec(parent_id)])
        if not self.call_is_owner(actor):
            if not self.permits(actor["id"], "write", child["event"]["id"]):
                fail("NOT_AUTHORIZED", "this client may not write this Event")
            user_ok = any((self.event_account_by_id(s) or {}).get("source") == "user"
                          for s in sources)
            self.check_confirmation(["write.parents"], user_ok, child["event"]["id"], actor)
        if self.would_cycle(child["event"]["id"], parent_id):
            fail("PART_OF_CYCLE", "this link would make an Event part of itself")
        existing = None
        for entry in child["event"]["parents"]:
            if entry["eventId"] == parent_id:
                existing = entry
                break
        if existing is None:
            new_strength = strength or "normal"
            entry = {"eventId": parent_id, "strength": new_strength}
            if note_given and note is not None:
                entry["note"] = note
            child["event"]["parents"].append(entry)
            payload = {"parentEventId": parent_id, "strength": new_strength}
            if note_given and note is not None:
                payload["note"] = note
            self.revision(child, "parent.added", payload, actor, sources)
        else:
            old_strength = existing.get("strength", "normal")
            old_note = existing.get("note")
            new_strength = strength if strength is not None else old_strength
            new_note = note if note_given else old_note
            before = {"strength": old_strength}
            if old_note is not None:
                before["note"] = old_note
            after = {"strength": new_strength}
            if new_note is not None:
                after["note"] = new_note
            if before != after:
                existing["strength"] = new_strength
                if new_note is None:
                    existing.pop("note", None)
                else:
                    existing["note"] = new_note
                self.revision(child, "parent.changed",
                              {"parentEventId": parent_id, "before": before, "after": after},
                              actor, sources)
        return {"eventId": child["event"]["id"], "version": child["event"]["version"],
                "parents": copy.deepcopy(child["event"]["parents"])}

    def op_event_remove_parent(self, p):
        check_keys(p, {"childEventId", "parentEventId", "actor", "sourceAccountIds",
                       "expectedVersion"}, "event_remove_parent")
        child = self.event_rec(p.get("childEventId"))
        parent_id = p.get("parentEventId")
        self.event_rec(parent_id)
        actor = self.actor(p.get("actor"))
        if "expectedVersion" in p:
            need(is_int(p["expectedVersion"]), "VALIDATION_ERROR", "expectedVersion must be an integer")
            if p["expectedVersion"] != child["event"]["version"]:
                fail("VERSION_CONFLICT", "the Event is at version %d" % child["event"]["version"])
        sources = self.source_accounts(p.get("sourceAccountIds"), [child, self.event_rec(parent_id)])
        if not self.call_is_owner(actor):
            if not self.permits(actor["id"], "write", child["event"]["id"]):
                fail("NOT_AUTHORIZED", "this client may not write this Event")
            user_ok = any((self.event_account_by_id(s) or {}).get("source") == "user"
                          for s in sources)
            self.check_confirmation(["write.parents"], user_ok, child["event"]["id"], actor)
        idx = None
        for i, entry in enumerate(child["event"]["parents"]):
            if entry["eventId"] == parent_id:
                idx = i
                break
        if idx is None:
            fail("NOT_FOUND", "the link to %r does not exist" % parent_id)
        entry = child["event"]["parents"].pop(idx)
        rev = self.revision(child, "parent.removed", {"parentEventId": parent_id}, actor, sources)
        self.state.setdefault("parentMeta", {})[rev["id"]] = {
            "strength": entry.get("strength", "normal")}
        if entry.get("note") is not None:
            self.state["parentMeta"][rev["id"]]["note"] = entry["note"]
        return {"eventId": child["event"]["id"], "version": child["event"]["version"],
                "parents": copy.deepcopy(child["event"]["parents"])}

    def source_accounts(self, ids, recs):
        need(isinstance(ids, list) and len(ids) >= 1, "VALIDATION_ERROR",
             "sourceAccountIds must hold at least one Account id")
        known = set()
        for rec in recs:
            for a in rec["accounts"]:
                known.add(a["id"])
        out = []
        for sid in ids:
            need(isinstance(sid, str) and sid != "", "VALIDATION_ERROR",
                 "sourceAccountIds must hold Account ids")
            if sid not in known:
                fail("VALIDATION_ERROR",
                     "sourceAccountIds must name Accounts of the child or the parent")
            out.append(sid)
        return out

    def op_event_get_protocol(self, p):
        check_keys(p, {"eventId", "accounts"}, "event_get_protocol")
        rec = self.event_rec(p.get("eventId"))
        if self.explicit_client is not None and not self.permits(self.client_name, "read", rec["event"]["id"]):
            fail("NOT_FOUND", "no Event %r" % p.get("eventId"))
        want = p.get("accounts", 20)
        if want == "all":
            chosen = rec["accounts"]
        else:
            need(is_int(want) and want >= 0, "VALIDATION_ERROR",
                 "accounts must be a non-negative integer or \"all\"")
            chosen = rec["accounts"][-want:] if want else []
        result = {"event": copy.deepcopy(rec["event"]),
                  "accounts": copy.deepcopy(chosen)}
        entities = []
        seen = set()
        for entry in rec["event"].get("refs", []):
            rid = entry.get("ref")
            if rid is None:
                continue
            try:
                cid = self.resolve_entity_id(rid)
            except ProtocolError:
                continue
            if cid in seen:
                continue
            seen.add(cid)
            ent = self.state["entities"][cid]["entity"]
            entities.append({"id": cid, "kind": ent["kind"], "name": ent["name"]})
        if entities:
            result["entities"] = entities
        self.record_use("event_get_protocol", "read", refs=[e["id"] for e in entities],
                        event_ids=[rec["event"]["id"]], accounts=len(chosen))
        return result

    def op_context_pack(self, p):
        check_keys(p, {"sinceVersion", "state", "limit", "cursor"}, "context_pack")
        check_absent_null(p, ["sinceVersion", "state", "limit", "cursor"], "context_pack")
        version = self.state["repoVersion"]
        if "sinceVersion" in p and p["sinceVersion"] == version:
            return {"protocolVersion": PROTOCOL_VERSION, "version": version,
                    "unchanged": True}
        state_filter = p.get("state")
        if state_filter is not None:
            need(state_filter in STATES or state_filter in ("open", "closed"),
                 "VALIDATION_ERROR", "state must be one of the six states, open or closed")
        limit = p.get("limit")
        if limit is not None:
            need(is_int(limit) and limit > 0, "VALIDATION_ERROR", "limit must be a positive integer")
        cur = decursor(p["cursor"]) if "cursor" in p else None
        recs = self.ordered_events()
        if self.explicit_client is not None:
            recs = [r for r in recs
                    if self.permits(self.client_name, "read", r["event"]["id"])]
        def keep(rec):
            st = rec["event"]["state"]
            if state_filter in (None,):
                return True
            if state_filter == "open":
                return st not in CLOSED_STATES
            if state_filter == "closed":
                return st in CLOSED_STATES
            return st == state_filter
        recs = [r for r in recs if keep(r)]
        if cur is not None:
            recs = [r for r in recs
                    if r["event"]["updatedAt"] < cur["u"]
                    or (r["event"]["updatedAt"] == cur["u"] and r["event"]["id"] < cur["i"])]
        more = False
        cap = self.thresholds(self.client_name, None)["maxEvents"] if self.explicit_client is not None else None
        capped = False
        if cap is not None and (limit is None or cap < limit):
            limit = cap
            capped = True
        if limit is not None and len(recs) > limit:
            recs = recs[:limit]
            more = not capped
        entries = [self.directory_entry(r) for r in recs]
        result = {"protocolVersion": PROTOCOL_VERSION, "version": version, "events": entries}
        if more and entries:
            last = entries[-1]
            result["next"] = encursor(last["updatedAt"], last["id"])
        if entries:
            self.record_use("context_pack", "read",
                            event_ids=[e["id"] for e in entries])
        return result

    def op_event_get_revisions(self, p):
        check_keys(p, {"eventId", "after", "limit"}, "event_get_revisions")
        rec = self.event_rec(p.get("eventId"))
        if self.explicit_client is not None and not self.permits(self.client_name, "read", rec["event"]["id"]):
            fail("NOT_FOUND", "no Event %r" % p.get("eventId"))
        limit = p.get("limit")
        if limit is not None:
            need(is_int(limit) and limit > 0, "VALIDATION_ERROR", "limit must be a positive integer")
        revs = rec["revisions"]
        if "after" in p:
            aid = p["after"]
            need(isinstance(aid, str) and aid != "", "VALIDATION_ERROR", "after must be a Revision id")
            idx = None
            for i, r in enumerate(revs):
                if r["id"] == aid:
                    idx = i
                    break
            if idx is None:
                known = any(r["id"] == aid for rc in self.state["events"].values()
                            for r in rc["revisions"])
                if known:
                    fail("VALIDATION_ERROR", "after names a Revision of another Event")
                fail("NOT_FOUND", "no Revision %r" % aid)
            revs = revs[idx + 1:]
        more = False
        if limit is not None and len(revs) > limit:
            revs = revs[:limit]
            more = True
        out = copy.deepcopy(revs)
        result = {"revisions": out}
        if more:
            result["next"] = out[-1]["id"]
        self.record_use("event_get_revisions", "read",
                        event_ids=[rec["event"]["id"]])
        return result

    # ---------- export and import ----------
    def op_repository_export(self, p):
        check_keys(p, set(), "repository_export")
        if not self.is_owner_call() and not self.permits(self.client_name, "export", None):
            fail("NOT_AUTHORIZED", "this client may not export the repository")
        st = self.state
        exp = {
            "schemaVersion": SCHEMA_VERSION,
            "protocolVersion": PROTOCOL_VERSION,
            "exportedAt": self.clock(),
            "commit": st["commit"],
            "events": [copy.deepcopy(r) for r in st["events"].values()],
            "entities": [copy.deepcopy(r) for r in st["entities"].values()],
            "entityLinks": [copy.deepcopy(l) for l in st["links"].values()],
            "tasks": [copy.deepcopy(t) for t in st["tasks"].values()],
            "uses": copy.deepcopy(st["uses"]),
            "idempotency": [copy.deepcopy(v) for v in st["idempotency"].values()],
        }
        event_ids = list(st["events"].keys())
        ref_ids = list(st["entities"].keys())
        accounts = sum(len(r["accounts"]) for r in st["events"].values())
        statements = sum(len(r["statements"]) for r in st["entities"].values())
        self.record_use("repository_export", "export", refs=ref_ids,
                        event_ids=event_ids, accounts=accounts, statements=statements)
        return exp

    def op_repository_import(self, p):
        check_keys(p, {"snapshot"}, "repository_import")
        if not self.is_owner_call():
            fail("NOT_AUTHORIZED", "only the owner can import a repository")
        need("snapshot" in p, "VALIDATION_ERROR", "snapshot is required")
        snap = p["snapshot"]
        if isinstance(snap, str):
            try:
                snap = json.loads(snap)
            except Exception:
                fail("VALIDATION_ERROR", "snapshot is not JSON")
        need(isinstance(snap, dict), "VALIDATION_ERROR", "snapshot must be an object")
        if self.state["events"] or self.state["entities"]:
            fail("REPOSITORY_NOT_EMPTY",
                 "an import needs a repository with no Events and no Entities")
        new_state = self.validate_import(snap)
        st = self.state
        st["events"] = new_state["events"]
        st["entities"] = new_state["entities"]
        st["links"] = new_state["links"]
        st["tasks"] = new_state["tasks"]
        st["uses"] = new_state["uses"]
        st["idempotency"] = new_state["idempotency"]
        st["withdrawals"] = new_state.get("withdrawals", [])
        st["commit"] = new_state["commit"]
        st["repoVersion"] = "rv_" + uuid.uuid4().hex
        st["lastAccountCreatedAt"] = new_state.get("lastAccountCreatedAt")
        st["counters"] = {}
        self.dirty = True
        self.content_dirty = False
        return {"imported": True}

    def validate_import(self, snap):
        allowed = {"schemaVersion", "protocolVersion", "exportedAt", "commit", "events",
                   "entities", "entityLinks", "tasks", "uses", "idempotency", "withdrawals"}
        for k in snap:
            need(k in allowed, "VALIDATION_ERROR", "unknown export member %r" % k)
        schema = snap.get("schemaVersion")
        need(schema in ("0.4.0", "0.3.0"), "VALIDATION_ERROR",
             "unsupported schemaVersion %r" % (schema,))
        commit = snap.get("commit", 0)
        need(is_int(commit) and commit >= 0, "VALIDATION_ERROR", "commit must be a non-negative integer")
        ids = set()

        def claim(cid):
            need(isinstance(cid, str) and cid != "", "VALIDATION_ERROR", "every id must be a non-blank string")
            need(cid not in ids, "VALIDATION_ERROR", "two items share the id %r" % cid)
            ids.add(cid)
            return cid

        def actor_of(v, where):
            need(isinstance(v, dict), "VALIDATION_ERROR", "%s: actor must be an object" % where)
            check_keys(v, {"kind", "id", "label"}, where + ": actor")
            need(v.get("kind") in KINDS, "VALIDATION_ERROR", "%s: bad actor.kind" % where)
            need(is_nonblank(v.get("id")), "VALIDATION_ERROR", "%s: bad actor.id" % where)
            if "label" in v:
                need(is_nonblank(v["label"]), "VALIDATION_ERROR", "%s: bad actor.label" % where)

        def ts_of(v, where, partial=False):
            if partial:
                need(is_partial_time(v), "VALIDATION_ERROR", "%s: bad timestamp" % where)
            else:
                need(parse_rfc3339(v) is not None, "VALIDATION_ERROR", "%s: bad timestamp" % where)

        # entities first, so refs can be checked
        entities_in = snap.get("entities", [])
        need(isinstance(entities_in, list), "VALIDATION_ERROR", "entities must be an array")
        new_entities = {}
        owner_ids = []
        entity_accounts = {}
        for item in entities_in:
            need(isinstance(item, dict), "VALIDATION_ERROR", "each entity item must be an object")
            for k in item:
                need(k in ("entity", "accounts", "statements", "revisions"), "VALIDATION_ERROR",
                     "unknown entity item member %r" % k)
            ent = item.get("entity")
            need(isinstance(ent, dict), "VALIDATION_ERROR", "entity must be an object")
            for k in ent:
                need(k in ("id", "kind", "name", "aliases", "owner", "mergedInto",
                           "version", "createdAt", "updatedAt"),
                     "VALIDATION_ERROR", "unknown Entity member %r" % k)
            eid = claim(ent.get("id"))
            need(is_nonblank(ent.get("kind")), "VALIDATION_ERROR", "Entity kind must be a non-blank string")
            need(is_nonblank(ent.get("name")), "VALIDATION_ERROR", "Entity name must be a non-blank string")
            need(isinstance(ent.get("aliases"), list), "VALIDATION_ERROR", "Entity aliases must be an array")
            for a in ent["aliases"]:
                need(is_nonblank(a), "VALIDATION_ERROR", "aliases must be non-blank strings")
            need(isinstance(ent.get("owner"), bool), "VALIDATION_ERROR", "Entity owner must be a boolean")
            need(is_int(ent.get("version")) and ent["version"] >= 1, "VALIDATION_ERROR",
                 "Entity version must be an integer >= 1")
            ts_of(ent.get("createdAt"), "Entity createdAt")
            ts_of(ent.get("updatedAt"), "Entity updatedAt")
            if ent["owner"]:
                owner_ids.append(eid)
            accounts = item.get("accounts", [])
            statements = item.get("statements", [])
            revisions = item.get("revisions", [])
            for coll in (accounts, statements, revisions):
                need(isinstance(coll, list), "VALIDATION_ERROR", "Entity collections must be arrays")
            need(ent["version"] == len(revisions), "VALIDATION_ERROR",
                 "Entity %s version does not equal its number of Revisions" % eid)
            for acct in accounts:
                need(isinstance(acct, dict), "VALIDATION_ERROR", "Entity account must be an object")
                for k in acct:
                    need(k in ("id", "entityId", "text", "source", "via", "actor", "createdAt"),
                         "VALIDATION_ERROR", "unknown Entity account member %r" % k)
                claim(acct.get("id"))
                need(acct.get("entityId") == eid, "VALIDATION_ERROR",
                     "an Entity account belongs to another Entity")
                need(is_nonblank(acct.get("text")), "VALIDATION_ERROR", "Entity account text must be non-blank")
                need(acct.get("source") in ACCOUNT_SOURCES, "VALIDATION_ERROR",
                     "Entity account source is invalid")
                actor_of(acct.get("actor"), "Entity account")
                ts_of(acct.get("createdAt"), "Entity account createdAt")
            entity_accounts[eid] = accounts
            for st in statements:
                need(isinstance(st, dict), "VALIDATION_ERROR", "Statement must be an object")
                for k in st:
                    need(k in ("id", "entityId", "text", "topic", "evidence", "basis", "saidAt",
                               "validFrom", "validTo", "status", "reason", "supersedes",
                               "conflictsWith", "sensitivity", "inSummary", "actor",
                               "createdAt", "updatedAt"),
                         "VALIDATION_ERROR", "unknown Statement member %r" % k)
                claim(st.get("id"))
                need(st.get("entityId") == eid, "VALIDATION_ERROR",
                     "a Statement belongs to another Entity")
            for rev in revisions:
                need(isinstance(rev, dict), "VALIDATION_ERROR", "Entity revision must be an object")
                for k in rev:
                    need(k in ("id", "targetEntityId", "type", "payload", "actor",
                               "sourceAccountIds", "occurredAt", "baseVersion", "newVersion",
                               "revertedByRevisionId"),
                         "VALIDATION_ERROR", "unknown Entity revision member %r" % k)
                claim(rev.get("id"))
                need(rev.get("targetEntityId") == eid, "VALIDATION_ERROR",
                     "an Entity revision targets another Entity")
            new_entities[eid] = {"entity": copy.deepcopy(ent),
                                 "accounts": copy.deepcopy(accounts),
                                 "statements": copy.deepcopy(statements),
                                 "revisions": copy.deepcopy(revisions)}
        need(len(owner_ids) <= 1, "VALIDATION_ERROR", "at most one Entity may be the owner")
        owner_id = owner_ids[0] if owner_ids else None
        # entity references
        for eid, rec in new_entities.items():
            ent = rec["entity"]
            if ent.get("mergedInto") is not None:
                need(ent["mergedInto"] in new_entities, "VALIDATION_ERROR",
                     "mergedInto names no Entity")
                need(ent["mergedInto"] != eid, "VALIDATION_ERROR", "an Entity cannot merge into itself")
            acct_ids = {a["id"] for a in rec["accounts"]}
            stmt_ids = {s["id"] for s in rec["statements"]}
            for st in rec["statements"]:
                need(isinstance(st.get("evidence"), list) and st["evidence"], "VALIDATION_ERROR",
                     "a Statement needs at least one Entity account as evidence")
                for ev in st["evidence"]:
                    need(ev in acct_ids, "VALIDATION_ERROR",
                         "Statement evidence names no Entity account of its Entity")
                for key in ("supersedes", "conflictsWith"):
                    if key in st:
                        need(isinstance(st[key], list), "VALIDATION_ERROR", "%s must be an array" % key)
                        for other in st[key]:
                            need(other in stmt_ids, "VALIDATION_ERROR",
                                 "%s names no Statement of the same Entity" % key)
            # mergedInto cycle
            seen = set()
            cur = eid
            while cur in new_entities and new_entities[cur]["entity"].get("mergedInto"):
                need(cur not in seen, "VALIDATION_ERROR", "mergedInto pointers form a cycle")
                seen.add(cur)
                cur = new_entities[cur]["entity"]["mergedInto"]

        # events
        events_in = snap.get("events", [])
        need(isinstance(events_in, list), "VALIDATION_ERROR", "events must be an array")
        new_events = {}
        for item in events_in:
            need(isinstance(item, dict), "VALIDATION_ERROR", "each event item must be an object")
            for k in item:
                need(k in ("event", "accounts", "revisions"), "VALIDATION_ERROR",
                     "unknown event item member %r" % k)
            ev = item.get("event")
            need(isinstance(ev, dict), "VALIDATION_ERROR", "event must be an object")
            for k in ev:
                need(k in ("id", "version", "createdAt", "updatedAt", "title", "state",
                           "progress", "facts", "refs", "parents", "metadata"),
                     "VALIDATION_ERROR", "unknown Event member %r" % k)
            eid = claim(ev.get("id"))
            need(is_int(ev.get("version")) and ev["version"] >= 1, "VALIDATION_ERROR",
                 "Event version must be an integer >= 1")
            need(ev.get("state") in STATES, "VALIDATION_ERROR", "Event state is invalid")
            ts_of(ev.get("createdAt"), "Event createdAt")
            ts_of(ev.get("updatedAt"), "Event updatedAt")
            if "title" in ev:
                need(isinstance(ev["title"], str) and ev["title"].strip() != ""
                     and len(ev["title"]) <= 80, "VALIDATION_ERROR", "Event title is invalid")
            accounts = item.get("accounts", [])
            revisions = item.get("revisions", [])
            need(isinstance(accounts, list) and isinstance(revisions, list), "VALIDATION_ERROR",
                 "Event collections must be arrays")
            need(ev["version"] == len(revisions), "VALIDATION_ERROR",
                 "Event %s version does not equal its number of Revisions" % eid)
            for acct in accounts:
                need(isinstance(acct, dict), "VALIDATION_ERROR", "Account must be an object")
                for k in acct:
                    need(k in ("id", "eventId", "text", "source", "via", "actor", "createdAt"),
                         "VALIDATION_ERROR", "unknown Account member %r" % k)
                claim(acct.get("id"))
                need(acct.get("eventId") == eid, "VALIDATION_ERROR", "an Account belongs to another Event")
                need(is_nonblank(acct.get("text")), "VALIDATION_ERROR", "Account text must be non-blank")
                need(acct.get("source") in ACCOUNT_SOURCES, "VALIDATION_ERROR", "Account source is invalid")
                actor_of(acct.get("actor"), "Account")
                ts_of(acct.get("createdAt"), "Account createdAt")
            for rev in revisions:
                need(isinstance(rev, dict), "VALIDATION_ERROR", "Revision must be an object")
                for k in rev:
                    need(k in ("id", "targetEventId", "type", "payload", "actor",
                               "sourceAccountIds", "occurredAt", "baseVersion", "newVersion",
                               "revertedByRevisionId"),
                         "VALIDATION_ERROR", "unknown Revision member %r" % k)
                claim(rev.get("id"))
                need(rev.get("targetEventId") == eid, "VALIDATION_ERROR",
                     "a Revision targets another Event")
            parents = ev.get("parents", [])
            need(isinstance(parents, list), "VALIDATION_ERROR", "parents must be an array")
            if schema == "0.3.0":
                conv = []
                for p in parents:
                    if isinstance(p, str):
                        conv.append({"eventId": p, "strength": "normal"})
                    else:
                        conv.append(p)
                parents = conv
            else:
                parents = copy.deepcopy(parents)
            clean = []
            for p in parents:
                if isinstance(p, str):
                    p = {"eventId": p, "strength": "normal"}
                need(isinstance(p, dict), "VALIDATION_ERROR", "each parent must be an object")
                for k in p:
                    need(k in ("eventId", "strength", "note"), "VALIDATION_ERROR",
                         "unknown parent member %r" % k)
                need(isinstance(p.get("eventId"), str) and p["eventId"] != "",
                     "VALIDATION_ERROR", "parentEventId must be an id")
                need(p["eventId"] != eid, "VALIDATION_ERROR", "an Event cannot be its own parent")
                if "strength" in p:
                    need(p["strength"] in ("strong", "normal", "weak"), "VALIDATION_ERROR",
                         "parent strength is invalid")
                if "note" in p:
                    need(is_nonblank(p["note"]), "VALIDATION_ERROR", "parent note must be non-blank")
                clean.append(p)
            ev["parents"] = clean
            refs = ev.get("refs")
            if refs is not None:
                need(isinstance(refs, list), "VALIDATION_ERROR", "refs must be an array")
                for entry in refs:
                    need(isinstance(entry, dict) and len(entry) == 1, "VALIDATION_ERROR",
                         "each ref has exactly one member")
                    if "ref" in entry:
                        rid = entry["ref"]
                        need(rid in new_entities, "VALIDATION_ERROR", "a ref names no Entity in the export")
                        need(rid != owner_id, "VALIDATION_ERROR", "a ref must not name the owner")
            new_events[eid] = {"event": copy.deepcopy(ev),
                               "accounts": copy.deepcopy(accounts),
                               "revisions": copy.deepcopy(revisions)}
        # parents exist and form no cycle
        for eid, rec in new_events.items():
            for p in rec["event"]["parents"]:
                need(p["eventId"] in new_events, "VALIDATION_ERROR",
                     "a parent names no Event in the export")
        for eid in new_events:
            seen = set()
            stack = [eid]
            while stack:
                cur = stack.pop()
                if cur in seen:
                    fail("VALIDATION_ERROR", "parent links form a cycle")
                seen.add(cur)
                for p in new_events[cur]["event"]["parents"]:
                    stack.append(p["eventId"])
        # links
        links_in = snap.get("entityLinks", [])
        need(isinstance(links_in, list), "VALIDATION_ERROR", "entityLinks must be an array")
        new_links = {}
        for link in links_in:
            need(isinstance(link, dict), "VALIDATION_ERROR", "Link must be an object")
            claim(link.get("id"))
            need(link.get("from") in new_entities and link.get("to") in new_entities,
                 "VALIDATION_ERROR", "a Link names no Entity in the export")
            need(link["from"] != link["to"], "VALIDATION_ERROR", "a Link joins an Entity to itself")
            need(link.get("state") in ("asserted", "merged", "withdrawn"), "VALIDATION_ERROR",
                 "Link state is invalid")
            new_links[link["id"]] = copy.deepcopy(link)
        # tasks
        tasks_in = snap.get("tasks", [])
        need(isinstance(tasks_in, list), "VALIDATION_ERROR", "tasks must be an array")
        new_tasks = {}
        for task in tasks_in:
            need(isinstance(task, dict), "VALIDATION_ERROR", "Task must be an object")
            claim(task.get("id"))
            for key in ("eventId", "promotedTo"):
                if task.get(key) is not None:
                    need(task[key] in new_events, "VALIDATION_ERROR",
                         "a Task names no Event in the export")
            new_tasks[task["id"]] = copy.deepcopy(task)
        # uses
        uses_in = snap.get("uses", [])
        need(isinstance(uses_in, list), "VALIDATION_ERROR", "uses must be an array")
        new_uses = []
        for use in uses_in:
            need(isinstance(use, dict), "VALIDATION_ERROR", "Use must be an object")
            claim(use.get("id"))
            for rid in use.get("refs", []):
                need(rid in new_entities, "VALIDATION_ERROR", "a Use names no Entity in the export")
            for eid in use.get("eventIds", []):
                need(eid in new_events, "VALIDATION_ERROR", "a Use names no Event in the export")
            need(is_int(use.get("restorePoint", {}).get("commit", 0))
                 and use["restorePoint"]["commit"] <= commit, "VALIDATION_ERROR",
                 "a Use names a commit later than the export's")
            new_uses.append(copy.deepcopy(use))
        # idempotency
        idem_in = snap.get("idempotency", [])
        need(isinstance(idem_in, list), "VALIDATION_ERROR", "idempotency must be an array")
        new_idem = {}
        for rec in idem_in:
            need(isinstance(rec, dict) and isinstance(rec.get("key"), str), "VALIDATION_ERROR",
                 "an idempotency record needs a key")
            new_idem[rec["key"]] = copy.deepcopy(rec)
        last_acct = None
        for rec in list(new_events.values()) + list(new_entities.values()):
            for a in rec["accounts"]:
                if last_acct is None or a["createdAt"] > last_acct:
                    last_acct = a["createdAt"]
        return {"events": new_events, "entities": new_entities, "links": new_links,
                "tasks": new_tasks, "uses": new_uses, "idempotency": new_idem,
                "withdrawals": copy.deepcopy(snap.get("withdrawals", [])),
                "commit": commit, "lastAccountCreatedAt": last_acct}

    # ---------- search ----------
    def op_event_search(self, p):
        check_keys(p, {"query", "state", "limit"}, "event_search")
        need("query" in p and isinstance(p["query"], str), "VALIDATION_ERROR", "query is required")
        q = p["query"]
        need(is_nonblank(q), "VALIDATION_ERROR", "query must be a non-blank string")
        ql = q.lower()
        state_filter = p.get("state")
        if state_filter is not None:
            need(state_filter in STATES or state_filter in ("open", "closed"),
                 "VALIDATION_ERROR", "state must be one of the six states, open or closed")
        limit = p.get("limit")
        if limit is not None:
            need(is_int(limit) and limit > 0, "VALIDATION_ERROR", "limit must be a positive integer")
        matches = []
        for rec in self.state["events"].values():
            if self.explicit_client is not None and not self.permits(self.client_name, "read", rec["event"]["id"]):
                continue
            ev = rec["event"]
            st = ev["state"]
            if state_filter == "open" and st in CLOSED_STATES:
                continue
            if state_filter == "closed" and st not in CLOSED_STATES:
                continue
            if state_filter in STATES and st != state_filter:
                continue
            score = None
            if "title" in ev and ql in ev["title"].lower():
                score = 0
            else:
                for a in rec["accounts"]:
                    if ql in a["text"].lower():
                        score = 1
                        break
                if score is None:
                    for v in ev.get("facts", {}).values():
                        if ql in v.lower():
                            score = 1
                            break
                if score is None:
                    for r in ev.get("refs", []):
                        if "criteria" in r and ql in r["criteria"].lower():
                            score = 1
                            break
            if score is not None:
                matches.append((score, rec))
        matches.sort(key=lambda t: t[1]["event"]["id"], reverse=True)
        matches.sort(key=lambda t: t[1]["event"]["updatedAt"], reverse=True)
        matches.sort(key=lambda t: t[0])
        cap = self.thresholds(self.client_name, None)["maxEvents"] if self.explicit_client is not None else None
        if cap is not None and (limit is None or cap < limit):
            limit = cap
        if limit is not None:
            matches = matches[:limit]
        entries = [self.directory_entry(rec) for _, rec in matches]
        self.record_use("event_search", "search", event_ids=[e["id"] for e in entries])
        return {"events": entries}

    # ---------- sync ----------
    def op_event_words_since(self, p):
        check_keys(p, {"since", "limit"}, "event_words_since")
        need("since" in p, "VALIDATION_ERROR", "since is required")
        since_dt = parse_partial_start(p["since"])
        need(since_dt is not None, "VALIDATION_ERROR", "since must be a timestamp")
        limit = p.get("limit")
        if limit is not None:
            need(is_int(limit) and limit > 0, "VALIDATION_ERROR", "limit must be a positive integer")
        items = []
        for ei, rec in enumerate(self.state["events"].values()):
            if self.explicit_client is not None and not self.permits(self.client_name, "read", rec["event"]["id"]):
                continue
            for ai, acct in enumerate(rec["accounts"]):
                dt = parse_rfc3339(acct["createdAt"])
                if dt is not None and dt > since_dt:
                    items.append((dt, ei, ai, rec, acct))
        items.sort(key=lambda t: (t[0], t[1], t[2]))
        cap = self.thresholds(self.client_name, None)["maxEvents"] if self.explicit_client is not None else None
        if cap is not None and (limit is None or cap < limit):
            limit = cap
        selected = []
        events_in = set()
        cut = len(items)
        for idx, item in enumerate(items):
            dt, ei, ai, rec, acct = item
            eid = rec["event"]["id"]
            if eid not in events_in:
                if limit is not None and len(events_in) >= limit:
                    if selected and dt == selected[-1][0]:
                        pass  # never end a batch between two Accounts of the same instant
                    else:
                        cut = idx
                        break
            events_in.add(eid)
            selected.append(item)
        remaining = len(items) - cut
        checkpoint = selected[-1][4]["createdAt"] if selected else p["since"]
        groups = []
        by_id = {}
        for dt, ei, ai, rec, acct in selected:
            eid = rec["event"]["id"]
            if eid not in by_id:
                by_id[eid] = {"rec": rec, "words": []}
                groups.append(by_id[eid])
            by_id[eid]["words"].append(copy.deepcopy(acct))
        out = []
        for g in groups:
            ev = g["rec"]["event"]
            entry = {"id": ev["id"], "version": ev["version"], "state": ev["state"],
                     "parents": copy.deepcopy(ev["parents"]),
                     "words": g["words"]}
            if "title" in ev:
                entry["title"] = ev["title"]
            if "facts" in ev:
                entry["facts"] = copy.deepcopy(ev["facts"])
            if "refs" in ev:
                entry["refs"] = copy.deepcopy(ev["refs"])
            if "progress" in ev:
                entry["progress"] = copy.deepcopy(ev["progress"])
            out.append(entry)
        self.record_use("event_words_since", "read",
                        event_ids=[e["id"] for e in out], accounts=len(selected))
        return {"version": self.state["repoVersion"], "checkpoint": checkpoint,
                "remaining": remaining, "events": out}

    # ---------- undo ----------
    def op_event_undo_revision(self, p):
        check_keys(p, {"revisionId", "actor"}, "event_undo_revision")
        actor = self.actor(p.get("actor"))
        rid = p.get("revisionId")
        need(isinstance(rid, str) and rid != "", "VALIDATION_ERROR", "revisionId must be a Revision id")
        target = None
        rec = None
        for rc in self.state["events"].values():
            for r in rc["revisions"]:
                if r["id"] == rid:
                    target = r
                    rec = rc
                    break
            if target is not None:
                break
        if target is None:
            for rc in self.state["entities"].values():
                for r in rc["revisions"]:
                    if r["id"] == rid:
                        fail("REVISION_NOT_REVERSIBLE", "Entity revisions cannot be undone")
            fail("NOT_FOUND", "no Revision %r" % rid)
        reversible = ("field.changed", "parent.added", "parent.changed", "parent.removed")
        latest = None
        for r in rec["revisions"]:
            if r["type"] in reversible and not r.get("revertedByRevisionId"):
                latest = r
        if latest is None or latest["id"] != rid:
            fail("REVISION_NOT_REVERSIBLE",
                 "only the latest change of an Event that has not been undone can be undone")
        if not self.call_is_owner(actor) and not self.permits(actor["id"], "write", rec["event"]["id"]):
            fail("NOT_AUTHORIZED", "this client may not write this Event")
        ev = rec["event"]
        payload = target["payload"]
        rtype = target["type"]
        if rtype == "field.changed":
            field = payload["field"]
            before = copy.deepcopy(payload["before"])
            if field.startswith("facts."):
                key = field[len("facts."):]
                if before is None:
                    if "facts" in ev:
                        ev["facts"].pop(key, None)
                        if not ev["facts"]:
                            ev.pop("facts", None)
                else:
                    ev.setdefault("facts", {})[key] = before
            else:
                if before is None:
                    ev.pop(field, None)
                else:
                    ev[field] = before
        elif rtype == "parent.added":
            pid = payload["parentEventId"]
            ev["parents"] = [x for x in ev["parents"] if x["eventId"] != pid]
        elif rtype == "parent.removed":
            pid = payload["parentEventId"]
            if self.would_cycle(ev["id"], pid):
                fail("PART_OF_CYCLE", "restoring this link would make an Event part of itself")
            meta = self.state.get("parentMeta", {}).get(rid, {})
            entry = {"eventId": pid, "strength": meta.get("strength", "normal")}
            if meta.get("note") is not None:
                entry["note"] = meta["note"]
            ev["parents"].append(entry)
        elif rtype == "parent.changed":
            pid = payload["parentEventId"]
            before = payload["before"]
            for entry in ev["parents"]:
                if entry["eventId"] == pid:
                    entry["strength"] = before.get("strength", "normal")
                    if before.get("note") is None:
                        entry.pop("note", None)
                    else:
                        entry["note"] = before["note"]
                    break
        newrev = self.revision(rec, "revision.reverted", {"revisionId": rid}, actor, [])
        target["revertedByRevisionId"] = newrev["id"]
        return copy.deepcopy(newrev)

    # ---------- entity helpers ----------
    def aliases_value(self, v, name):
        need(isinstance(v, list), "VALIDATION_ERROR", "aliases must be an array")
        out = []
        seen = set()
        name_key = name.lower()
        for a in v:
            need(is_nonblank(a), "VALIDATION_ERROR", "an alias must be a non-blank string")
            a = a.strip()
            key = a.lower()
            need(key != name_key, "VALIDATION_ERROR", "an alias must differ from the name")
            need(key not in seen, "VALIDATION_ERROR", "an alias is repeated")
            seen.add(key)
            out.append(a)
        return out

    def new_statement_value(self, v, allow_links):
        allowed = {"text", "topic", "basis", "saidAt", "validFrom", "validTo",
                   "sensitivity", "inSummary"}
        if allow_links:
            allowed |= {"supersedes", "conflictsWith"}
        check_keys(v, allowed, "Statement")
        text = v.get("text")
        need(is_nonblank(text), "VALIDATION_ERROR", "Statement text must be a non-blank string")
        need(len(text) <= 200, "VALIDATION_ERROR", "Statement text must be at most 200 characters")
        topic = v.get("topic")
        need(is_nonblank(topic), "VALIDATION_ERROR", "Statement topic must be a non-blank string")
        out = {"text": text, "topic": topic}
        if "basis" in v:
            need(is_nonblank(v["basis"]), "VALIDATION_ERROR", "basis must be a non-blank string")
            out["basis"] = v["basis"]
        for key in ("saidAt", "validFrom", "validTo"):
            if key in v:
                need(is_partial_time(v[key]), "VALIDATION_ERROR",
                     "%s must be a partial time" % key)
                out[key] = v[key]
        sens = v.get("sensitivity", "normal")
        need(sens in SENSITIVITY_RANK, "VALIDATION_ERROR",
             "sensitivity must be normal, private or sensitive")
        out["sensitivity"] = sens
        ins = v.get("inSummary", False)
        need(isinstance(ins, bool), "VALIDATION_ERROR", "inSummary must be a boolean")
        out["inSummary"] = ins
        for key in ("supersedes", "conflictsWith"):
            if key in v:
                need(isinstance(v[key], list) and v[key], "VALIDATION_ERROR",
                     "%s must be a non-empty array" % key)
                for other in v[key]:
                    need(isinstance(other, str) and other != "", "VALIDATION_ERROR",
                         "%s must name Statement ids" % key)
                out[key] = list(v[key])
        return out

    def statement_status(self, st):
        status = st.get("status", "current")
        if status == "current" and st.get("validTo") is not None:
            end = parse_partial_end(st["validTo"])
            if end is not None and utcnow() >= end:
                return "outdated"
        return status

    def statement_out(self, st):
        out = copy.deepcopy(st)
        out["status"] = self.statement_status(st)
        return out

    def entity_account_by_id(self, aid):
        for rec in self.state["entities"].values():
            for a in rec["accounts"]:
                if a["id"] == aid:
                    return a
        return None

    def statement_rests_on_user(self, st):
        for aid in st.get("evidence", []):
            acct = self.entity_account_by_id(aid)
            if acct is not None and acct.get("source") == "user":
                return True
        return False

    def make_statement(self, rec, data, acct_id, actor, ts):
        st = {
            "id": self.new_id("stm"),
            "entityId": rec["entity"]["id"],
            "text": data["text"],
            "topic": data["topic"],
            "evidence": [acct_id],
            "status": "current",
            "sensitivity": data.get("sensitivity", "normal"),
            "inSummary": data.get("inSummary", False),
            "actor": actor,
            "createdAt": ts,
            "updatedAt": ts,
        }
        for key in ("basis", "saidAt", "validFrom", "validTo", "supersedes", "conflictsWith"):
            if key in data:
                st[key] = copy.deepcopy(data[key])
        rec["statements"].append(st)
        self.mark(content=True)
        return st

    def entity_out(self, eid):
        canonical = self.resolve_entity_id(eid)
        doc = copy.deepcopy(self.state["entities"][canonical]["entity"])
        ids = self.resolving_ids(canonical)
        merged_from = [i for i in ids if i != canonical]
        if merged_from:
            doc["mergedFrom"] = merged_from
        return doc

    def resolved_statements(self, canonical):
        ids = self.resolving_ids(canonical)
        out = []
        for eid in ids:
            out.extend(self.state["entities"][eid]["statements"])
        return out

    def ordered_statements(self, statements):
        def key(st):
            topic = st.get("topic", "")
            idx = TOPIC_ORDER.index(topic) if topic in TOPIC_ORDER else len(TOPIC_ORDER)
            return (idx, topic, st.get("createdAt", ""), st.get("id", ""))
        return sorted(statements, key=key)

    def entity_card(self, canonical, max_rank=None):
        rec = self.state["entities"][canonical]
        ent = rec["entity"]
        card = {"id": ent["id"], "kind": ent["kind"], "name": ent["name"],
                "version": ent["version"]}
        if ent.get("aliases"):
            card["aliases"] = copy.deepcopy(ent["aliases"])
        if ent.get("owner"):
            card["owner"] = True
        count = 0
        for eid in self.resolving_ids(canonical):
            for st in self.state["entities"][eid]["statements"]:
                if max_rank is not None and SENSITIVITY_RANK.get(st.get("sensitivity", "normal"), 0) > max_rank:
                    continue
                if self.statement_status(st) != "outdated":
                    count += 1
        card["statements"] = count
        return card

    def canonical_entity_ids(self):
        out = []
        for eid in self.state["entities"]:
            if self.resolve_entity_id(eid) == eid:
                out.append(eid)
        return out

    # ---------- entity operations ----------
    def op_entity_search(self, p):
        check_keys(p, {"query", "kind", "limit"}, "entity_search")
        if self.explicit_client is not None and not self.permits(self.client_name, "read", None):
            return {"entities": []}
        max_rank = self.thresholds(self.client_name, None)["maxSensitivity"] if self.explicit_client is not None else None
        cap = self.thresholds(self.client_name, None)["maxEvents"] if self.explicit_client is not None else None
        query = p.get("query")
        if query is not None:
            need(isinstance(query, str), "VALIDATION_ERROR", "query must be a string")
            need(is_nonblank(query), "VALIDATION_ERROR", "query must be a non-blank string")
        kind = p.get("kind")
        if kind is not None:
            need(is_nonblank(kind), "VALIDATION_ERROR", "kind must be a non-blank string")
        limit = p.get("limit")
        if limit is not None:
            need(is_int(limit) and limit > 0, "VALIDATION_ERROR", "limit must be a positive integer")
        ql = query.lower() if query is not None else None
        ranked = []
        for idx, eid in enumerate(self.canonical_entity_ids()):
            ent = self.state["entities"][eid]["entity"]
            if kind is not None and ent["kind"] != kind:
                continue
            score = 0
            if ql is not None:
                names = [ent["name"]] + list(ent.get("aliases", []))
                for other in self.resolving_ids(eid):
                    oent = self.state["entities"][other]["entity"]
                    names.extend([oent["name"]] + list(oent.get("aliases", [])))
                best = None
                for nm in names:
                    if nm.lower() == ql:
                        best = 0
                        break
                    if ql in nm.lower() and best is None:
                        best = 1
                if best is None:
                    continue
                score = best
            ranked.append((score, idx, eid))
        ranked.sort(key=lambda t: (t[0], self.state["entities"][t[2]]["entity"]["id"]))
        if cap is not None and (limit is None or cap < limit):
            limit = cap
        if limit is not None:
            ranked = ranked[:limit]
        cards = [self.entity_card(eid, max_rank) for _, _, eid in ranked]
        self.record_use("entity_search", "search", refs=[c["id"] for c in cards])
        return {"entities": cards}

    def op_entity_get(self, p):
        check_keys(p, {"entityId", "view", "topics", "includeHistory", "includeEvents"},
                   "entity_get")
        need("entityId" in p and isinstance(p["entityId"], str) and p["entityId"] != "",
             "VALIDATION_ERROR", "entityId is required")
        view = p.get("view", "full")
        need(view in ("full", "summary"), "VALIDATION_ERROR", "view must be summary or full")
        topics = p.get("topics")
        if topics is not None:
            need(isinstance(topics, list) and topics, "VALIDATION_ERROR",
                 "topics must be a non-empty array")
            for t in topics:
                need(is_nonblank(t), "VALIDATION_ERROR", "topics must hold non-blank strings")
        ih = p.get("includeHistory", False)
        ie = p.get("includeEvents", False)
        need(isinstance(ih, bool), "VALIDATION_ERROR", "includeHistory must be a boolean")
        need(isinstance(ie, bool), "VALIDATION_ERROR", "includeEvents must be a boolean")
        if self.explicit_client is not None and not self.permits(self.client_name, "read", None):
            fail("NOT_FOUND", "no Entity %r" % p["entityId"])
        max_rank = self.thresholds(self.client_name, None)["maxSensitivity"] if self.explicit_client is not None else None
        canonical = self.resolve_entity_id(p["entityId"])
        entity = self.entity_out(canonical)
        sts = self.resolved_statements(canonical)
        if max_rank is not None:
            sts = [s for s in sts
                   if SENSITIVITY_RANK.get(s.get("sensitivity", "normal"), 0) <= max_rank]
        if topics is not None:
            sts = [s for s in sts if s.get("topic") in topics]
        current = [s for s in sts if self.statement_status(s) != "outdated"]
        current = self.ordered_statements(current)
        ev_ids = []
        if view == "summary":
            summary = [self.statement_out(s) for s in current
                       if s.get("inSummary") and s.get("sensitivity") != "sensitive"
                       and self.statement_status(s) == "current"]
            result = {"entity": entity, "summary": summary}
            statements_out = []
        else:
            statements_out = [self.statement_out(s) for s in current]
            result = {"entity": entity, "statements": statements_out}
            if ih:
                history = [s for s in sts if self.statement_status(s) == "outdated"]
                history = self.ordered_statements(history)
                result["history"] = [self.statement_out(s) for s in history]
            if ie:
                refs = []
                for rec in self.state["events"].values():
                    hit = False
                    for entry in rec["event"].get("refs", []):
                        rid = entry.get("ref")
                        if rid is None:
                            continue
                        try:
                            if self.resolve_entity_id(rid) == canonical:
                                hit = True
                                break
                        except ProtocolError:
                            continue
                    if hit:
                        e = {
                            "id": rec["event"]["id"],
                            "state": rec["event"]["state"],
                        }
                        if "title" in rec["event"]:
                            e["title"] = rec["event"]["title"]
                        refs.append(e)
                        ev_ids.append(rec["event"]["id"])
                refs.sort(key=lambda e: e["id"])
                result["referencedBy"] = refs
        ids = self.resolving_ids(canonical)
        if len(ids) > 1:
            result["mergedFrom"] = [i for i in ids if i != canonical]
        self.record_use("entity_get", "read", refs=ids, event_ids=ev_ids,
                        statements=len(result.get("statements", result.get("summary", []))))
        return result

    def op_entity_create(self, p):
        check_keys(p, {"actor", "kind", "name", "accountText", "accountSource", "via",
                       "aliases", "owner", "statements"}, "entity_create")
        check_absent_null(p, ["accountSource", "via", "aliases", "owner", "statements"],
                          "entity_create")
        actor = self.actor(p.get("actor"))
        kind = p.get("kind")
        need(is_nonblank(kind), "VALIDATION_ERROR", "kind must be a non-blank string")
        name = p.get("name")
        need(is_nonblank(name), "VALIDATION_ERROR", "name must be a non-blank string")
        account_text = p.get("accountText")
        need(is_nonblank(account_text), "VALIDATION_ERROR", "accountText must be a non-blank string")
        account_text = account_text.strip()
        source = self.source(p.get("accountSource"))
        via = self.via(p.get("via"))
        if not self.call_is_owner(actor):
            if not self.permits(actor["id"], "write", None):
                fail("NOT_AUTHORIZED", "this client may not write Entities")
            self.check_confirmation(["write.entities"], source == "user", None, actor)
        aliases = self.aliases_value(p.get("aliases", []), name)
        owner = p.get("owner", False)
        need(isinstance(owner, bool), "VALIDATION_ERROR", "owner must be a boolean")
        if owner and self.owner_entity_id() is not None:
            fail("VALIDATION_ERROR", "the repository already has an owner Entity")
        new_sts = []
        if "statements" in p:
            need(isinstance(p["statements"], list), "VALIDATION_ERROR", "statements must be an array")
            for s in p["statements"]:
                need(isinstance(s, dict), "VALIDATION_ERROR", "each Statement must be an object")
                new_sts.append(self.new_statement_value(s, False))
        ts = self.clock()
        eid = self.new_id("ent")
        ent = {"id": eid, "kind": kind, "name": name, "aliases": aliases,
               "owner": owner, "version": 1, "createdAt": ts, "updatedAt": ts}
        rec = {"entity": ent, "accounts": [], "statements": [], "revisions": []}
        self.state["entities"][eid] = rec
        acct = self.add_entity_account(rec, account_text, source, via, actor)
        self.entity_revision(rec, "entity.created",
                             {"name": name, "aliases": aliases, "owner": owner},
                             actor, [acct["id"]], occurred=ts, base=0)
        added = []
        for data in new_sts:
            st = self.make_statement(rec, data, acct["id"], actor, ts)
            added.append(st["id"])
        self.mark(content=True)
        return {"entityId": eid, "version": ent["version"], "accountId": acct["id"],
                "added": added}

    def op_entity_record(self, p):
        check_keys(p, {"entityId", "actor", "text", "accountSource", "via", "expectedVersion",
                       "name", "aliases", "add", "update", "support"}, "entity_record")
        check_absent_null(p, ["accountSource", "via", "expectedVersion"], "entity_record")
        need("entityId" in p and isinstance(p["entityId"], str) and p["entityId"] != "",
             "VALIDATION_ERROR", "entityId is required")
        canonical = self.resolve_entity_id(p["entityId"])
        rec = self.state["entities"][canonical]
        actor = self.actor(p.get("actor"))
        text = p.get("text")
        need(is_nonblank(text), "VALIDATION_ERROR", "text must be a non-blank string")
        text = text.strip()
        source = self.source(p.get("accountSource"))
        via = self.via(p.get("via"))
        if not self.call_is_owner(actor):
            if not self.permits(actor["id"], "write", None):
                fail("NOT_AUTHORIZED", "this client may not write Entities")
            self.check_confirmation(["write.entities"], source == "user", None, actor)
        if "expectedVersion" in p:
            need(is_int(p["expectedVersion"]), "VALIDATION_ERROR", "expectedVersion must be an integer")
            if p["expectedVersion"] != rec["entity"]["version"]:
                fail("VERSION_CONFLICT", "the Entity is at version %d" % rec["entity"]["version"])
        present = [k for k in ("name", "aliases", "add", "update", "support") if k in p]
        need(present, "VALIDATION_ERROR",
             "entity_record needs at least one of name, aliases, add, update or support")
        new_name = None
        if "name" in p:
            new_name = p["name"]
            need(is_nonblank(new_name), "VALIDATION_ERROR", "name must be a non-blank string")
        aliases = None
        if "aliases" in p:
            aliases = self.aliases_value(p["aliases"], new_name or rec["entity"]["name"])
        if new_name is not None and aliases is None:
            for a in rec["entity"].get("aliases", []):
                if a.lower() == new_name.lower():
                    fail("VALIDATION_ERROR", "an alias must differ from the name")
        adds = []
        if "add" in p:
            need(isinstance(p["add"], list) and p["add"], "VALIDATION_ERROR",
                 "add must be a non-empty array")
            for s in p["add"]:
                need(isinstance(s, dict), "VALIDATION_ERROR", "each added Statement must be an object")
                adds.append(self.new_statement_value(s, True))
        updates = []
        if "update" in p:
            need(isinstance(p["update"], list) and p["update"], "VALIDATION_ERROR",
                 "update must be a non-empty array")
            for u in p["update"]:
                need(isinstance(u, dict), "VALIDATION_ERROR", "each update must be an object")
                check_keys(u, {"statementId", "status", "reason", "sensitivity", "inSummary"},
                           "update")
                need(isinstance(u.get("statementId"), str) and u["statementId"] != "",
                     "VALIDATION_ERROR", "update needs a statementId")
                need(any(k in u for k in ("status", "reason", "sensitivity", "inSummary")),
                     "VALIDATION_ERROR", "each update needs at least one change")
                if "status" in u:
                    need(u["status"] in ("current", "outdated", "disputed"),
                         "VALIDATION_ERROR", "status must be current, outdated or disputed")
                if "reason" in u and u["reason"] is not None:
                    need(is_nonblank(u["reason"]), "VALIDATION_ERROR", "reason must be a non-blank string")
                if "sensitivity" in u:
                    need(u["sensitivity"] in SENSITIVITY_RANK, "VALIDATION_ERROR",
                         "sensitivity must be normal, private or sensitive")
                if "inSummary" in u:
                    need(isinstance(u["inSummary"], bool), "VALIDATION_ERROR",
                         "inSummary must be a boolean")
                updates.append(u)
        supports = []
        if "support" in p:
            need(isinstance(p["support"], list) and p["support"], "VALIDATION_ERROR",
                 "support must be a non-empty array")
            for sid in p["support"]:
                need(isinstance(sid, str) and sid != "", "VALIDATION_ERROR",
                     "support must name Statement ids")
                supports.append(sid)
        stmt_by_id = {s["id"]: s for s in rec["statements"]}
        for data in adds:
            for key in ("supersedes", "conflictsWith"):
                for sid in data.get(key, []):
                    need(sid in stmt_by_id, "VALIDATION_ERROR",
                         "%s names no Statement of this Entity" % key)
        for u in updates:
            need(u["statementId"] in stmt_by_id, "VALIDATION_ERROR",
                 "update names no Statement of this Entity")
        for sid in supports:
            need(sid in stmt_by_id, "VALIDATION_ERROR",
                 "support names no Statement of this Entity")
        ts = self.clock()
        acct = self.add_entity_account(rec, text, source, via, actor)
        source_user = source == "user"
        added, merged, changed, supported = [], [], [], []
        ent = rec["entity"]
        if new_name is not None:
            ent["name"] = new_name
        if aliases is not None:
            ent["aliases"] = aliases
        for data in adds:
            for sid in data.get("supersedes", []):
                target = stmt_by_id[sid]
                if not source_user and self.statement_rests_on_user(target):
                    fail("USER_WORDS_PROTECTED",
                         "only the user's own words can supersede this Statement")
                target["status"] = "outdated"
                target["updatedAt"] = ts
            conflicts = data.get("conflictsWith", [])
            norm = data["text"].strip().casefold()
            norm = " ".join(norm.split())
            match = None
            if not conflicts and "supersedes" not in data:
                for st in rec["statements"]:
                    if st.get("topic") != data["topic"]:
                        continue
                    if self.statement_status(st) == "outdated":
                        continue
                    if data["topic"] == "accounts":
                        same = st["text"] == data["text"]
                    else:
                        st_norm = " ".join(st["text"].strip().casefold().split())
                        same = st_norm == norm
                    if same:
                        match = st
                        break
            if match is not None:
                if acct["id"] not in match["evidence"]:
                    match["evidence"].append(acct["id"])
                    match["updatedAt"] = ts
                merged.append(match["id"])
                continue
            data2 = dict(data)
            st = self.make_statement(rec, data2, acct["id"], actor, ts)
            if conflicts:
                st["status"] = "disputed"
                self.mark(content=True)
            for sid in conflicts:
                target = stmt_by_id[sid]
                target.setdefault("conflictsWith", [])
                if st["id"] not in target["conflictsWith"]:
                    target["conflictsWith"].append(st["id"])
                if self.statement_status(target) == "current" and not self.statement_rests_on_user(target):
                    target["status"] = "disputed"
                target["updatedAt"] = ts
            added.append(st["id"])
        for u in updates:
            st = stmt_by_id[u["statementId"]]
            old_status = self.statement_status(st)
            did_change = False
            if "status" in u and u["status"] != old_status:
                if old_status == "disputed" and u["status"] == "current":
                    if not source_user:
                        fail("USER_CONFIRMATION_REQUIRED",
                             "changing a disputed Statement to current needs the user's words")
                elif self.statement_rests_on_user(st) and not source_user:
                    fail("USER_WORDS_PROTECTED",
                         "only the user's own words can change this Statement's status")
                st["status"] = u["status"]
                did_change = True
            elif "status" in u and u["status"] != st.get("status"):
                st["status"] = u["status"]
                did_change = True
            if "reason" in u:
                if u["reason"] is None:
                    if "reason" in st:
                        st.pop("reason")
                        did_change = True
                else:
                    if st.get("reason") != u["reason"]:
                        st["reason"] = u["reason"]
                        did_change = True
            if "sensitivity" in u and st.get("sensitivity") != u["sensitivity"]:
                st["sensitivity"] = u["sensitivity"]
                did_change = True
            if "inSummary" in u and st.get("inSummary") != u["inSummary"]:
                st["inSummary"] = u["inSummary"]
                did_change = True
            if did_change:
                st["updatedAt"] = ts
                changed.append(st["id"])
        for sid in supports:
            st = stmt_by_id[sid]
            if acct["id"] not in st["evidence"]:
                st["evidence"].append(acct["id"])
                st["updatedAt"] = ts
            supported.append(sid)
        self.entity_revision(rec, "entity.recorded",
                             {"name": new_name, "aliases": aliases,
                              "added": added, "merged": merged,
                              "changed": changed, "supported": supported},
                             actor, [acct["id"]], occurred=ts)
        self.mark(content=True)
        result = {"entityId": canonical, "version": ent["version"], "accountId": acct["id"]}
        if added:
            result["added"] = added
        if merged:
            result["merged"] = merged
        if changed:
            result["changed"] = changed
        if supported:
            result["supported"] = supported
        return result

    def op_entity_link_create(self, p):
        check_keys(p, {"actor", "from", "to", "basis"}, "entity_link_create")
        actor = self.actor(p.get("actor"))
        if not self.call_is_owner(actor) and not self.permits(actor["id"], "write", None):
            fail("NOT_AUTHORIZED", "this client may not write Entities")
        frm = p.get("from")
        to = p.get("to")
        need(isinstance(frm, str) and frm != "" and isinstance(to, str) and to != "",
             "VALIDATION_ERROR", "from and to must be Entity ids")
        basis = p.get("basis")
        need(is_nonblank(basis), "VALIDATION_ERROR", "basis must be a non-blank string")
        frm = self.resolve_entity_id(frm)
        to = self.resolve_entity_id(to)
        need(frm != to, "VALIDATION_ERROR", "a Link needs two different Entities")
        link = {
            "id": self.new_id("lnk"),
            "from": frm,
            "to": to,
            "claimedBy": actor,
            "basis": basis,
            "state": "asserted",
            "createdAt": self.clock(),
            "version": 1,
        }
        self.state["links"][link["id"]] = link
        self.mark(content=True)
        return {"link": copy.deepcopy(link)}

    def op_entity_link_list(self, p):
        check_keys(p, {"entityId", "state"}, "entity_link_list")
        entity_id = p.get("entityId")
        if entity_id is not None:
            need(isinstance(entity_id, str) and entity_id != "", "VALIDATION_ERROR",
                 "entityId must be an Entity id")
            entity_id = self.resolve_entity_id(entity_id)
        state = p.get("state")
        if state is not None:
            need(state in ("asserted", "merged", "withdrawn"), "VALIDATION_ERROR",
                 "state must be asserted, merged or withdrawn")
        out = []
        for link in self.state["links"].values():
            if entity_id is not None and entity_id not in (link["from"], link["to"]):
                continue
            if state is not None and link["state"] != state:
                continue
            out.append(copy.deepcopy(link))
        return {"links": out}

    def op_entity_link_decide(self, p):
        check_keys(p, {"linkId", "actor", "decision", "accountText", "accountSource"},
                   "entity_link_decide")
        need("linkId" in p and isinstance(p["linkId"], str) and p["linkId"] != "",
             "VALIDATION_ERROR", "linkId is required")
        link = self.state["links"].get(p["linkId"])
        if link is None:
            fail("NOT_FOUND", "no Link %r" % p["linkId"])
        actor = self.actor(p.get("actor"))
        decision = p.get("decision")
        need(decision in ("merged", "withdrawn"), "VALIDATION_ERROR",
             "decision must be merged or withdrawn")
        if not self.call_is_owner(actor) and not self.permits(actor["id"], "write", None):
            fail("NOT_AUTHORIZED", "this client may not write Entities")
        source = self.source(p.get("accountSource"))
        account_text = p.get("accountText")
        need(is_nonblank(account_text), "VALIDATION_ERROR", "accountText must be a non-blank string")
        account_text = account_text.strip()
        if source != "user":
            fail("USER_CONFIRMATION_REQUIRED",
                 "only a user-sourced decision can merge or withdraw a Link")
        frm_rec = self.state["entities"][link["from"]]
        to_rec = self.state["entities"][link["to"]]
        ts = self.clock()
        if decision == "merged":
            if link["state"] == "merged":
                return {"link": copy.deepcopy(link), "entity": self.entity_out(link["from"])}
            cur = link["to"]
            seen = set()
            while True:
                if cur == link["from"]:
                    fail("VALIDATION_ERROR", "merging would form a cycle of mergedInto pointers")
                if cur in seen:
                    break
                seen.add(cur)
                nxt = self.state["entities"][cur]["entity"].get("mergedInto")
                if not nxt:
                    break
                cur = nxt
            acct = self.add_entity_account(frm_rec, account_text, source, None, actor)
            frm_rec["entity"]["mergedInto"] = link["to"]
            self.entity_revision(frm_rec, "entity.merged",
                                 {"linkId": link["id"], "into": link["to"]},
                                 actor, [acct["id"]], occurred=ts)
            link["state"] = "merged"
            link["version"] += 1
        else:
            if link["state"] == "merged" or frm_rec["entity"].get("mergedInto") == link["to"]:
                acct = self.add_entity_account(frm_rec, account_text, source, None, actor)
                frm_rec["entity"].pop("mergedInto", None)
                self.entity_revision(frm_rec, "entity.unmerged",
                                     {"linkId": link["id"]}, actor, [acct["id"]], occurred=ts)
            link["state"] = "withdrawn"
            link["version"] += 1
        self.mark(content=True)
        return {"link": copy.deepcopy(link), "entity": self.entity_out(link["from"])}

    # ---------- tasks ----------
    def task_rec(self, tid):
        task = self.state["tasks"].get(tid)
        if task is None:
            fail("NOT_FOUND", "no Task %r" % tid)
        return task

    def task_text(self, v):
        need(is_nonblank(v), "VALIDATION_ERROR", "Task text must be a non-blank string")
        v = v.strip()
        need(len(v) <= 500, "VALIDATION_ERROR", "Task text must be at most 500 characters")
        return v

    def due_value(self, v):
        need(is_partial_time(v), "VALIDATION_ERROR", "due must be a partial time")
        return v

    def check_task_accounts(self, ids):
        need(isinstance(ids, list), "VALIDATION_ERROR", "sourceAccountIds must be an array")
        known = set()
        for rec in self.state["events"].values():
            for a in rec["accounts"]:
                known.add(a["id"])
        out = []
        for sid in ids:
            need(isinstance(sid, str) and sid != "", "VALIDATION_ERROR",
                 "sourceAccountIds must hold Account ids")
            need(sid in known, "VALIDATION_ERROR",
                 "sourceAccountIds names no Account of this repository")
            out.append(sid)
        return out

    def op_task_note(self, p):
        check_keys(p, {"actor", "text", "due", "eventId", "sourceAccountIds"}, "task_note")
        check_absent_null(p, ["due", "eventId", "sourceAccountIds"], "task_note")
        actor = self.actor(p.get("actor"))
        if not self.call_is_owner(actor) and not self.permits(actor["id"], "write", None):
            fail("NOT_AUTHORIZED", "this client may not write Tasks")
        text = self.task_text(p.get("text"))
        due = self.due_value(p["due"]) if "due" in p else None
        event_id = p.get("eventId")
        if event_id is not None:
            need(isinstance(event_id, str) and event_id != "", "VALIDATION_ERROR",
                 "eventId must be an Event id")
            rec = self.event_rec(event_id)
            if not self.call_is_owner(actor) and not self.permits(actor["id"], "read", event_id):
                fail("NOT_FOUND", "no Event %r" % event_id)
        sources = self.check_task_accounts(p["sourceAccountIds"]) if "sourceAccountIds" in p else []
        ts = self.clock()
        tid = self.new_id("tsk")
        task = {"id": tid, "text": text, "state": "open", "eventId": event_id,
                "promotedTo": None, "version": 1, "createdAt": ts, "updatedAt": ts,
                "actor": actor, "sourceAccountIds": sources}
        if due is not None:
            task["due"] = due
        self.state["tasks"][tid] = task
        self.mark(content=True)
        return {"task": copy.deepcopy(task)}

    def op_task_update(self, p):
        check_keys(p, {"taskId", "actor", "expectedVersion", "text", "due", "state",
                       "eventId"}, "task_update")
        task = self.task_rec(p.get("taskId"))
        actor = self.actor(p.get("actor"))
        if not self.call_is_owner(actor) and not self.permits(actor["id"], "write", None):
            fail("NOT_AUTHORIZED", "this client may not write Tasks")
        if task["state"] == "promoted":
            fail("VALIDATION_ERROR",
                 "a promoted Task cannot be changed; the Event carries its history now")
        if "expectedVersion" in p:
            need(is_int(p["expectedVersion"]), "VALIDATION_ERROR", "expectedVersion must be an integer")
            if p["expectedVersion"] != task["version"]:
                fail("VERSION_CONFLICT", "the Task is at version %d" % task["version"])
        present = [k for k in ("text", "due", "state", "eventId") if k in p]
        need(present, "VALIDATION_ERROR", "task_update needs at least one change")
        new_state = None
        if "state" in p:
            new_state = p["state"]
            need(new_state in ("open", "done", "dropped"), "VALIDATION_ERROR",
                 "state must be open, done or dropped; use task_promote for promoted")
            if task["state"] in ("done", "dropped") and new_state != task["state"]:
                fail("VALIDATION_ERROR", "a done or dropped Task is not reopened")
        new_text = self.task_text(p["text"]) if "text" in p else None
        new_due = None
        due_given = "due" in p
        if due_given and p["due"] is not None:
            new_due = self.due_value(p["due"])
        event_given = "eventId" in p
        new_event = p.get("eventId") if event_given else None
        if new_event is not None:
            need(isinstance(new_event, str) and new_event != "", "VALIDATION_ERROR",
                 "eventId must be an Event id")
            self.event_rec(new_event)
        ts = self.clock()
        changed = False
        if new_text is not None and new_text != task["text"]:
            task["text"] = new_text
            changed = True
        if due_given:
            if new_due is None:
                if "due" in task:
                    task.pop("due")
                    changed = True
            elif task.get("due") != new_due:
                task["due"] = new_due
                changed = True
        if new_state is not None and new_state != task["state"]:
            task["state"] = new_state
            changed = True
        if event_given and task.get("eventId") != new_event:
            task["eventId"] = new_event
            changed = True
        if changed:
            task["version"] += 1
            task["updatedAt"] = ts
            self.mark(content=True)
        return {"task": copy.deepcopy(task)}

    def op_task_complete(self, p):
        check_keys(p, {"taskId", "actor", "outcome", "expectedVersion"}, "task_complete")
        task = self.task_rec(p.get("taskId"))
        actor = self.actor(p.get("actor"))
        if not self.call_is_owner(actor) and not self.permits(actor["id"], "write", None):
            fail("NOT_AUTHORIZED", "this client may not write Tasks")
        outcome = p.get("outcome")
        need(outcome in ("done", "dropped"), "VALIDATION_ERROR", "outcome must be done or dropped")
        if task["state"] == "promoted":
            fail("VALIDATION_ERROR",
                 "a promoted Task cannot be completed; the Event carries its history now")
        if "expectedVersion" in p:
            need(is_int(p["expectedVersion"]), "VALIDATION_ERROR", "expectedVersion must be an integer")
            if p["expectedVersion"] != task["version"]:
                fail("VERSION_CONFLICT", "the Task is at version %d" % task["version"])
        if task["state"] in ("done", "dropped"):
            if task["state"] == outcome:
                return {"task": copy.deepcopy(task)}
            fail("VALIDATION_ERROR",
                 "a completed Task is not reopened; create a new Task instead")
        task["state"] = outcome
        task["version"] += 1
        task["updatedAt"] = self.clock()
        self.mark(content=True)
        return {"task": copy.deepcopy(task)}

    def op_task_promote(self, p):
        check_keys(p, {"taskId", "actor", "expectedTaskVersion", "title", "text",
                       "accountSource", "parentEventId", "set"}, "task_promote")
        check_absent_null(p, ["accountSource", "parentEventId", "set"], "task_promote")
        task = self.task_rec(p.get("taskId"))
        actor = self.actor(p.get("actor"))
        if not self.call_is_owner(actor) and not self.permits(actor["id"], "write", None):
            fail("NOT_AUTHORIZED", "this client may not write Tasks")
        need("title" in p, "VALIDATION_ERROR", "title is required to promote a Task")
        title = self.title(p["title"])
        if task["state"] != "open":
            fail("VALIDATION_ERROR", "only an open Task can be promoted")
        if "expectedTaskVersion" in p:
            need(is_int(p["expectedTaskVersion"]), "VALIDATION_ERROR",
                 "expectedTaskVersion must be an integer")
            if p["expectedTaskVersion"] != task["version"]:
                fail("VERSION_CONFLICT", "the Task is at version %d" % task["version"])
        text = self.task_text(p["text"]) if "text" in p else task["text"]
        source = self.source(p.get("accountSource"))
        parent_id = p.get("parentEventId")
        if parent_id is not None:
            self.event_rec(parent_id)
        values = self.field_set(p["set"]) if "set" in p else {}
        if values.get("state") is not None and actor["kind"] == "system":
            fail("VALIDATION_ERROR", "a system actor cannot set an Event's state")
        rec, acct, changes = self.create_event(actor, text, source, None, title, parent_id)
        self.apply_fields(rec, values, actor, [acct["id"]], changes)
        ts = self.clock()
        task["state"] = "promoted"
        task["promotedTo"] = rec["event"]["id"]
        task["version"] += 1
        task["updatedAt"] = ts
        self.mark(content=True)
        return {"task": copy.deepcopy(task), "eventId": rec["event"]["id"],
                "version": rec["event"]["version"], "accountId": acct["id"]}

    def op_event_demote(self, p):
        check_keys(p, {"eventId", "actor", "expectedVersion", "due", "text"}, "event_demote")
        rec = self.event_rec(p.get("eventId"))
        actor = self.actor(p.get("actor"))
        if not self.call_is_owner(actor) and not self.permits(actor["id"], "write", rec["event"]["id"]):
            fail("NOT_AUTHORIZED", "this client may not write this Event")
        if "expectedVersion" in p:
            need(is_int(p["expectedVersion"]), "VALIDATION_ERROR", "expectedVersion must be an integer")
            if p["expectedVersion"] != rec["event"]["version"]:
                fail("VERSION_CONFLICT", "the Event is at version %d" % rec["event"]["version"])
        due = self.due_value(p["due"]) if "due" in p and p["due"] is not None else None
        if "text" in p:
            text = self.task_text(p["text"])
        elif "title" in rec["event"]:
            text = self.task_text(rec["event"]["title"])
        elif rec["accounts"]:
            text = self.task_text(rec["accounts"][-1]["text"])
        else:
            fail("VALIDATION_ERROR", "the Event has neither a title nor an Account to use as text")
        ts = self.clock()
        tid = self.new_id("tsk")
        task = {"id": tid, "text": text, "state": "open",
                "eventId": rec["event"]["id"], "promotedTo": None, "version": 1,
                "createdAt": ts, "updatedAt": ts, "actor": actor, "sourceAccountIds": []}
        if due is not None:
            task["due"] = due
        self.state["tasks"][tid] = task
        self.mark(content=True)
        return {"task": copy.deepcopy(task)}

    def op_task_list(self, p):
        check_keys(p, {"state", "eventId", "dueBefore", "limit"}, "task_list")
        state = p.get("state")
        if state is not None:
            need(state in ("open", "done", "dropped", "promoted"), "VALIDATION_ERROR",
                 "state must be open, done, dropped or promoted")
        event_id = p.get("eventId")
        if event_id is not None:
            need(isinstance(event_id, str) and event_id != "", "VALIDATION_ERROR",
                 "eventId must be an Event id")
        due_before = None
        if p.get("dueBefore") is not None:
            due_before = parse_partial_start(p["dueBefore"])
            need(due_before is not None, "VALIDATION_ERROR", "dueBefore must be a timestamp")
        limit = p.get("limit")
        if limit is not None:
            need(is_int(limit) and limit > 0, "VALIDATION_ERROR", "limit must be a positive integer")
        out = []
        for task in self.state["tasks"].values():
            if self.explicit_client is not None:
                if task.get("eventId") is not None:
                    if not self.permits(self.client_name, "read", task["eventId"]):
                        continue
                elif not self.permits(self.client_name, "read", None):
                    continue
            if state is not None and task["state"] != state:
                continue
            if event_id is not None and task.get("eventId") != event_id:
                continue
            if due_before is not None:
                due = parse_partial_start(task.get("due")) if task.get("due") else None
                if due is None or not (due < due_before):
                    continue
            out.append(task)
        def key(task):
            if task.get("due"):
                return (0, parse_partial_start(task["due"]), task["createdAt"], task["id"])
            return (1, datetime.max.replace(tzinfo=timezone.utc), task["createdAt"], task["id"])
        out.sort(key=key)
        if limit is not None:
            out = out[:limit]
        return {"tasks": [copy.deepcopy(t) for t in out]}

    # ---------- trace ----------
    def ref_set(self, ref):
        canonical = self.resolve_entity_id(ref)
        return set(self.resolving_ids(canonical))

    def op_trace_query(self, p):
        check_keys(p, {"ref", "eventId", "client", "purpose", "since", "until",
                       "delivered", "limit", "cursor"}, "trace_query")
        ref = p.get("ref")
        want_refs = None
        if ref is not None:
            need(isinstance(ref, str) and ref != "", "VALIDATION_ERROR", "ref must be an Entity id")
            want_refs = self.ref_set(ref)
        event_id = p.get("eventId")
        if event_id is not None:
            need(isinstance(event_id, str) and event_id != "", "VALIDATION_ERROR",
                 "eventId must be an Event id")
        client = p.get("client")
        if client is not None:
            need(is_nonblank(client), "VALIDATION_ERROR", "client must be a non-blank string")
        purpose = p.get("purpose")
        if purpose is not None:
            need(purpose in ("read", "search", "summarize", "deliver", "export", "organize"),
                 "VALIDATION_ERROR", "purpose is not one of the defined purposes")
        since = None
        if p.get("since") is not None:
            since = parse_partial_start(p["since"])
            need(since is not None, "VALIDATION_ERROR", "since must be a timestamp")
        until = None
        if p.get("until") is not None:
            until = parse_partial_start(p["until"])
            need(until is not None, "VALIDATION_ERROR", "until must be a timestamp")
        delivered = p.get("delivered")
        if delivered is not None:
            need(isinstance(delivered, bool), "VALIDATION_ERROR", "delivered must be a boolean")
        limit = p.get("limit")
        if limit is not None:
            need(is_int(limit) and limit > 0, "VALIDATION_ERROR", "limit must be a positive integer")
        uses = self.state["uses"]
        if not self.is_owner_call():
            mine = self.acting_client()
            uses = [u for u in uses if u.get("client") == mine]
        out = []
        for use in uses:
            if want_refs is not None and not (set(use.get("refs", [])) & want_refs):
                continue
            if event_id is not None and event_id not in use.get("eventIds", []):
                continue
            if client is not None and use.get("client") != client:
                continue
            if purpose is not None and use.get("purpose") != purpose:
                continue
            at = parse_rfc3339(use.get("at", ""))
            if since is not None and (at is None or at < since):
                continue
            if until is not None and (at is None or at >= until):
                continue
            if delivered is not None and bool(use.get("delivered")) != delivered:
                continue
            out.append(use)
        if "cursor" in p:
            cid = p["cursor"]
            idx = None
            for i, u in enumerate(out):
                if u["id"] == cid:
                    idx = i
                    break
            if idx is None:
                fail("VALIDATION_ERROR", "cursor is not a Use id of this result")
            out = out[idx + 1:]
        more = False
        if limit is not None and len(out) > limit:
            out = out[:limit]
            more = True
        result = {"uses": copy.deepcopy(out)}
        if more and out:
            result["next"] = out[-1]["id"]
        return result

    def op_trace_export(self, p):
        check_keys(p, set(), "trace_export")
        if not self.is_owner_call():
            client = self.acting_client()
            if "admin" not in self.client_scopes(client):
                fail("NOT_AUTHORIZED", "trace_export needs the admin scope or the owner")
        return {"uses": copy.deepcopy(self.state["uses"]),
                "withdrawals": copy.deepcopy(self.state["withdrawals"])}

    def op_trace_deliver(self, p):
        check_keys(p, {"actor", "refs", "eventIds", "recipient", "reason", "accountId"},
                   "trace_deliver")
        actor = self.actor(p.get("actor"))
        client = actor["id"]
        if not self.call_is_owner(actor) and not self.permits(client, "deliver", None):
            fail("NOT_AUTHORIZED", "this client may not deliver content")
        recipient = p.get("recipient")
        need(is_nonblank(recipient), "VALIDATION_ERROR", "recipient must be a non-blank string")
        refs_in = p.get("refs", [])
        need(isinstance(refs_in, list), "VALIDATION_ERROR", "refs must be an array")
        event_ids = p.get("eventIds", [])
        need(isinstance(event_ids, list), "VALIDATION_ERROR", "eventIds must be an array")
        need(refs_in or event_ids, "VALIDATION_ERROR", "a delivery names refs and/or eventIds")
        refs = []
        for rid in refs_in:
            need(isinstance(rid, str) and rid != "", "VALIDATION_ERROR",
                 "refs must hold Entity ids")
            cid = self.resolve_entity_id(rid)
            if cid not in refs:
                refs.append(cid)
        for eid in event_ids:
            need(isinstance(eid, str) and eid != "", "VALIDATION_ERROR",
                 "eventIds must hold Event ids")
            self.event_rec(eid)
        user_ok = False
        if p.get("accountId") is not None:
            acct = self.event_account_by_id(p["accountId"])
            if acct is None:
                fail("VALIDATION_ERROR", "accountId names no Account")
            user_ok = acct.get("source") == "user"
        if not self.call_is_owner(actor):
            classes = self.confirm_classes(client, None)
            if "deliver" in classes and not user_ok:
                fail("CONFIRMATION_REQUIRED",
                     "this Grant needs the user's own words before content is delivered")
        use = self.record_use("trace_deliver", "deliver", refs=refs, event_ids=event_ids,
                              delivered=True, recipient=recipient, actor=actor)
        return {"use": copy.deepcopy(use)}

    def op_trace_withdraw(self, p):
        check_keys(p, {"actor", "refs", "eventIds", "since", "reason", "accountId"},
                   "trace_withdraw")
        actor = self.actor(p.get("actor"))
        need("reason" in p and is_nonblank(p["reason"]), "VALIDATION_ERROR",
             "reason must be a non-blank string")
        need("accountId" in p, "VALIDATION_ERROR", "accountId is required: the user's words")
        acct = self.event_account_by_id(p["accountId"])
        if acct is None:
            fail("VALIDATION_ERROR", "accountId names no Account")
        if acct.get("source") != "user":
            fail("VALIDATION_ERROR", "accountId must name a user-sourced Account")
        refs_in = p.get("refs", [])
        need(isinstance(refs_in, list), "VALIDATION_ERROR", "refs must be an array")
        want_refs = set()
        for rid in refs_in:
            need(isinstance(rid, str) and rid != "", "VALIDATION_ERROR",
                 "refs must hold Entity ids")
            want_refs |= self.ref_set(rid)
        event_ids = p.get("eventIds", [])
        need(isinstance(event_ids, list), "VALIDATION_ERROR", "eventIds must be an array")
        for eid in event_ids:
            need(isinstance(eid, str) and eid != "", "VALIDATION_ERROR",
                 "eventIds must hold Event ids")
        since = None
        if p.get("since") is not None:
            since = parse_partial_start(p["since"])
            need(since is not None, "VALIDATION_ERROR", "since must be a timestamp")
        ts = self.clock()
        touched = []
        for use in self.state["uses"]:
            if not use.get("delivered"):
                continue
            if want_refs and not (set(use.get("refs", [])) & want_refs):
                continue
            if event_ids and not (set(event_ids) & set(use.get("eventIds", []))):
                continue
            if since is not None:
                at = parse_rfc3339(use.get("at", ""))
                if at is None or at < since:
                    continue
            use["withdrawnAt"] = ts
            touched.append(use["id"])
        record = {"id": self.new_id("use"), "useIds": touched, "at": ts,
                  "reason": p["reason"], "actor": actor, "accountId": p["accountId"]}
        self.state["withdrawals"].append(record)
        self.mark()
        return {"withdrawn": len(touched), "useId": record["id"]}

    # ---------- authorization ----------
    def event_account_by_id(self, aid):
        for rec in self.state["events"].values():
            for a in rec["accounts"]:
                if a["id"] == aid:
                    return a
        return None

    def active_grants(self, client):
        out = []
        now = utcnow()
        for g in self.state["grants"].values():
            if g.get("client") != client or g.get("state") != "active":
                continue
            val = g.get("validity") or {}
            if val.get("until") is not None:
                u = parse_rfc3339(val["until"])
                if u is not None and now >= u:
                    continue
            if val.get("afterEvent") is not None:
                rec = self.state["events"].get(val["afterEvent"])
                if rec is None or rec["event"]["state"] in CLOSED_STATES:
                    continue
            out.append(g)
        return out

    def client_scopes(self, client):
        scopes = set()
        for g in self.active_grants(client):
            if g.get("binding") == "standing":
                scopes |= set(g.get("scope", []))
        return scopes

    def permits(self, client, scope, event_id=None):
        grants = self.active_grants(client)
        if event_id is not None:
            stand = [g for g in grants if g.get("binding") == "standing"
                     and (not g.get("eventIds") or event_id in g["eventIds"])]
            ev = [g for g in grants if g.get("binding") == "event"
                  and g.get("eventId") == event_id]
            if not stand and not ev:
                return False
            stand_ok = (not stand) or any(scope in g.get("scope", []) for g in stand)
            ev_ok = (not ev) or any(scope in g.get("scope", []) for g in ev)
            return stand_ok and ev_ok
        stand = [g for g in grants if g.get("binding") == "standing"]
        return any(scope in g.get("scope", []) for g in stand)

    def relevant_grants(self, client, event_id):
        grants = self.active_grants(client)
        if event_id is None:
            return [g for g in grants if g.get("binding") == "standing"]
        stand = [g for g in grants if g.get("binding") == "standing"
                 and (not g.get("eventIds") or event_id in g["eventIds"])]
        ev = [g for g in grants if g.get("binding") == "event"
              and g.get("eventId") == event_id]
        return stand + ev

    def confirm_classes(self, client, event_id):
        classes = set()
        for g in self.relevant_grants(client, event_id):
            classes |= set(g.get("confirmBefore", []))
        return classes

    def thresholds(self, client, event_id):
        max_events = None
        max_sens = None
        for g in self.relevant_grants(client, event_id):
            th = g.get("thresholds") or {}
            if th.get("maxEvents") is not None:
                max_events = th["maxEvents"] if max_events is None else min(max_events, th["maxEvents"])
            if th.get("maxSensitivity") is not None:
                rank = SENSITIVITY_RANK[th["maxSensitivity"]]
                max_sens = rank if max_sens is None else min(max_sens, rank)
        return {"maxEvents": max_events, "maxSensitivity": max_sens}

    def require_read(self, event_id):
        if self.explicit_client is None:
            return
        if not self.permits(self.client_name, "read", event_id):
            fail("NOT_FOUND", "no Event %r" % event_id)

    def require_write(self, event_id=None, actor=None):
        if self.call_is_owner(actor):
            return
        if not self.permits(self.acting_client(actor), "write", event_id):
            fail("NOT_AUTHORIZED", "this client may not write here")

    def check_confirmation(self, classes, user_ok, event_id=None, actor=None):
        if self.call_is_owner(actor):
            return
        client = self.acting_client(actor)
        needed = self.confirm_classes(client, event_id) & set(classes)
        if needed and not user_ok:
            fail("CONFIRMATION_REQUIRED",
                 "this Grant needs the user's own words for: " + ", ".join(sorted(needed)))

    def readable_event(self, event_id):
        if self.explicit_client is None:
            return True
        return self.permits(self.client_name, "read", event_id)

    def op_grant_list(self, p):
        check_keys(p, {"client", "state"}, "grant_list")
        client = p.get("client")
        if client is not None:
            need(is_nonblank(client), "VALIDATION_ERROR", "client must be a non-blank string")
        state = p.get("state")
        if state is not None:
            need(state in ("active", "revoked"), "VALIDATION_ERROR",
                 "state must be active or revoked")
        grants = list(self.state["grants"].values())
        if not self.is_owner_call():
            me = self.acting_client()
            if "admin" not in self.client_scopes(me):
                grants = [g for g in grants if g.get("client") == me]
        if client is not None:
            grants = [g for g in grants if g.get("client") == client]
        if state is not None:
            grants = [g for g in grants if g.get("state") == state]
        return {"grants": [copy.deepcopy(g) for g in grants]}

    def op_grant_create(self, p):
        check_keys(p, {"actor", "client", "binding", "eventId", "eventIds", "scope",
                       "thresholds", "confirmBefore", "validity", "accountId"},
                   "grant_create")
        check_absent_null(p, ["eventId", "eventIds", "thresholds", "confirmBefore",
                              "validity", "accountId"], "grant_create")
        actor = self.actor(p.get("actor"))
        client = p.get("client")
        need(is_nonblank(client), "VALIDATION_ERROR", "client must be a non-blank string")
        binding = p.get("binding")
        need(binding in ("standing", "event"), "VALIDATION_ERROR",
             "binding must be standing or event")
        scope = p.get("scope")
        need(isinstance(scope, list) and scope, "VALIDATION_ERROR",
             "scope must be a non-empty array")
        for s in scope:
            need(s in SCOPES, "VALIDATION_ERROR", "unknown scope %r" % (s,))
        if binding == "event":
            need("eventId" in p, "VALIDATION_ERROR", "eventId is required with binding: event")
            need(isinstance(p["eventId"], str) and p["eventId"] != "", "VALIDATION_ERROR",
                 "eventId must be an Event id")
            need("eventIds" not in p, "VALIDATION_ERROR", "eventIds is rejected with binding: event")
            self.event_rec(p["eventId"])
        else:
            need("eventId" not in p, "VALIDATION_ERROR", "eventId is rejected with binding: standing")
            if "eventIds" in p:
                need(isinstance(p["eventIds"], list), "VALIDATION_ERROR", "eventIds must be an array")
                for eid in p["eventIds"]:
                    need(isinstance(eid, str) and eid != "", "VALIDATION_ERROR",
                         "eventIds must hold Event ids")
                    self.event_rec(eid)
        thresholds = p.get("thresholds")
        if thresholds is not None:
            check_keys(thresholds, {"maxSensitivity", "maxEvents"}, "thresholds")
            if "maxSensitivity" in thresholds:
                need(thresholds["maxSensitivity"] in SENSITIVITY_RANK, "VALIDATION_ERROR",
                     "maxSensitivity must be normal, private or sensitive")
            if "maxEvents" in thresholds:
                need(is_int(thresholds["maxEvents"]) and thresholds["maxEvents"] > 0,
                     "VALIDATION_ERROR", "maxEvents must be a positive integer")
        confirm = p.get("confirmBefore")
        if confirm is not None:
            need(isinstance(confirm, list), "VALIDATION_ERROR", "confirmBefore must be an array")
            for c in confirm:
                need(c in CONFIRM_CLASSES, "VALIDATION_ERROR", "unknown confirmBefore class %r" % (c,))
        validity = p.get("validity")
        if validity is not None:
            check_keys(validity, {"until", "afterEvent"}, "validity")
            if "until" in validity:
                need(parse_rfc3339(validity["until"]) is not None, "VALIDATION_ERROR",
                     "validity.until must be an RFC 3339 date-time")
            if "afterEvent" in validity:
                need(isinstance(validity["afterEvent"], str) and validity["afterEvent"] != "",
                     "VALIDATION_ERROR", "validity.afterEvent must be an Event id")
                self.event_rec(validity["afterEvent"])
        account_id = p.get("accountId")
        if account_id is not None:
            acct = self.event_account_by_id(account_id)
            if acct is None:
                fail("VALIDATION_ERROR", "accountId names no Account")
            need(acct.get("source") == "user", "VALIDATION_ERROR",
                 "accountId must name a user-sourced Account")
        if not self.call_is_owner(actor):
            me = self.acting_client(actor)
            if "admin" not in self.client_scopes(me):
                fail("NOT_AUTHORIZED", "grant_create needs the admin scope")
            if client == me:
                fail("NOT_AUTHORIZED", "a client cannot create or widen its own Grant")
            held = self.client_scopes(me)
            for s in scope:
                if s not in held:
                    fail("NOT_AUTHORIZED", "a client cannot grant a scope it does not hold")
        ts = self.clock()
        grant = {"id": self.new_id("grt"), "client": client, "binding": binding,
                 "scope": list(scope), "state": "active", "implicit": False,
                 "createdAt": ts}
        if binding == "event":
            grant["eventId"] = p["eventId"]
        elif "eventIds" in p:
            grant["eventIds"] = list(p["eventIds"])
        if thresholds is not None:
            grant["thresholds"] = copy.deepcopy(thresholds)
        if confirm is not None:
            grant["confirmBefore"] = list(confirm)
        if validity is not None:
            grant["validity"] = copy.deepcopy(validity)
        if account_id is not None:
            grant["createdByAccountId"] = account_id
        self.state["grants"][grant["id"]] = grant
        self.mark(content=True)
        return {"grant": copy.deepcopy(grant)}

    def op_grant_revoke(self, p):
        check_keys(p, {"grantId", "actor", "accountId"}, "grant_revoke")
        need("grantId" in p and isinstance(p["grantId"], str) and p["grantId"] != "",
             "VALIDATION_ERROR", "grantId is required")
        grant = self.state["grants"].get(p["grantId"])
        if grant is None:
            fail("NOT_FOUND", "no Grant %r" % p["grantId"])
        actor = self.actor(p.get("actor"))
        need("accountId" in p and isinstance(p["accountId"], str), "VALIDATION_ERROR",
             "accountId is required: the user's words")
        acct = self.event_account_by_id(p["accountId"])
        if acct is None:
            fail("VALIDATION_ERROR", "accountId names no Account")
        need(acct.get("source") == "user", "VALIDATION_ERROR",
             "accountId must name a user-sourced Account")
        if not self.call_is_owner(actor):
            me = self.acting_client(actor)
            if "admin" not in self.client_scopes(me):
                fail("NOT_AUTHORIZED", "grant_revoke needs the admin scope")
            if grant.get("implicit"):
                fail("NOT_AUTHORIZED", "only the owner may revoke an implicit Grant")
        if grant.get("state") == "revoked":
            return {"grant": copy.deepcopy(grant)}
        grant["state"] = "revoked"
        grant["revokedAt"] = self.clock()
        self.mark(content=True)
        return {"grant": copy.deepcopy(grant)}

    # === METHODS APPEND POINT ===


def main():
    parser = argparse.ArgumentParser(description="Protocol Chaos draft 0.3 server")
    parser.add_argument("--data", required=True, help="repository directory")
    parser.add_argument("--client", default=None, help="client name for local Use records")
    args = parser.parse_args()
    server = Server(args.data, client=args.client)
    out = sys.stdout
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            req = json.loads(line)
        except Exception:
            out.write(json.dumps({"jsonrpc": "2.0", "id": None,
                                  "error": {"code": -32700, "message": "Parse error"}}) + "\n")
            out.flush()
            continue
        if not isinstance(req, dict):
            continue
        resp = handle_message(server, req)
        if resp is not None:
            out.write(json.dumps(resp, ensure_ascii=False) + "\n")
            out.flush()


def handle_message(server, req):
    method = req.get("method")
    rid = req.get("id")
    if rid is None and method and method.startswith("notifications/"):
        return None
    if method == "initialize":
        params = req.get("params") or {}
        ci = params.get("clientInfo") if isinstance(params, dict) else None
        if server.explicit_client is None and isinstance(ci, dict) and isinstance(ci.get("name"), str) and ci["name"].strip():
            server.client_name = ci["name"]
        return {"jsonrpc": "2.0", "id": rid, "result": {
            "protocolVersion": MCP_PROTOCOL_VERSION,
            "capabilities": {"tools": {}},
            "serverInfo": {"name": "protocol-chaos-python", "version": "0.3.0"},
            "instructions": (
                "Protocol Chaos keeps the user's long-lived matters (Events) in a repository they own. "
                "Pass the user's actual words verbatim, trimmed only; never a summary or a third-person paraphrase. "
                "Mark anything you inferred with its basis inside the text. Write as your own actor identity, never "
                "as the user. A client may do only what the owner's Grant permits. Record what changes an Event or "
                "starts one; a single pending action with a time is a Task, not an Event."),
        }}
    if method == "ping":
        return {"jsonrpc": "2.0", "id": rid, "result": {}}
    if method == "tools/list":
        return {"jsonrpc": "2.0", "id": rid, "result": {"tools": tool_list()}}
    if method == "tools/call":
        params = req.get("params") or {}
        name = params.get("name")
        args = params.get("arguments")
        server.acquire_lock()
        try:
            server.current_meta = params.get("_meta")
            server.dirty = False
            server.content_dirty = False
            snapshot = copy.deepcopy(server.state)
            try:
                if args is None:
                    args = {}
                need(isinstance(args, dict), "VALIDATION_ERROR", "arguments must be an object")
                if isinstance(args.get("actor"), dict) and isinstance(args["actor"].get("id"), str):
                    server.remember_owner_actor({"id": args["actor"]["id"]})
                handler = getattr(server, "op_" + str(name), None)
                if handler is None:
                    fail("NOT_FOUND", "no operation named %r" % name)
                result = handler(args)
                if server.content_dirty:
                    server.state["commit"] += 1
                    server.state["repoVersion"] = "rv_" + uuid.uuid4().hex
                    server.dirty = True
                if server.dirty:
                    server.save()
                return {"jsonrpc": "2.0", "id": rid, "result": {
                    "content": [{"type": "text", "text": json.dumps(result, ensure_ascii=False)}],
                    "isError": False}}
            except ProtocolError as e:
                server.state = snapshot
                return {"jsonrpc": "2.0", "id": rid, "result": {
                    "content": [{"type": "text", "text": json.dumps(
                        {"code": e.code, "message": e.message}, ensure_ascii=False)}],
                    "isError": True}}
            except Exception as e:
                server.state = snapshot
                return {"jsonrpc": "2.0", "id": rid, "result": {
                    "content": [{"type": "text", "text": json.dumps(
                        {"code": "INTERNAL_ERROR", "message": str(e) or "internal error"},
                        ensure_ascii=False)}],
                    "isError": True}}
        finally:
            server.release_lock()
    return {"jsonrpc": "2.0", "id": rid,
            "error": {"code": -32601, "message": "Method not found"}}


def tool_list():
    tools = []
    for name, read, destructive in TOOL_SPECS:
        tools.append({
            "name": name,
            "description": tool_description(name),
            "inputSchema": {"type": "object", "additionalProperties": True},
            "annotations": {"readOnlyHint": bool(read),
                            "destructiveHint": bool(destructive)},
        })
    return tools


def tool_description(name):
    if name in ("event_note", "event_record_expression"):
        return ("Records the user's words verbatim, trimmed only, never a summary or a "
                "third-person paraphrase; mark your own inferences with their basis.")
    return "Protocol Chaos operation %s." % name


TOOL_SPECS = [
    ("event_note", False, False),
    ("event_record_expression", False, False),
    ("event_add_parent", False, False),
    ("event_remove_parent", False, True),
    ("event_get_protocol", True, False),
    ("context_pack", True, False),
    ("event_get_revisions", True, False),
    ("event_search", True, False),
    ("event_words_since", True, False),
    ("event_undo_revision", False, True),
    ("entity_search", True, False),
    ("entity_get", True, False),
    ("entity_create", False, False),
    ("entity_record", False, False),
    ("entity_link_create", False, False),
    ("entity_link_list", True, False),
    ("entity_link_decide", False, False),
    ("grant_list", True, False),
    ("grant_create", False, False),
    ("grant_revoke", False, False),
    ("trace_query", True, False),
    ("trace_export", True, False),
    ("trace_deliver", False, False),
    ("trace_withdraw", False, False),
    ("task_note", False, False),
    ("task_update", False, False),
    ("task_complete", False, False),
    ("task_promote", False, False),
    ("event_demote", False, False),
    ("task_list", True, False),
    ("repository_export", True, False),
    ("repository_import", False, False),
]


if __name__ == "__main__":
    main()
