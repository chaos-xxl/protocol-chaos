---
name: protocol-chaos
description: "The user's long-lived matters (trips, plans, purchases, commitments, ambitions) live in the protocol_chaos MCP server, shared by all their assistants. Use this skill whenever the user talks about their own plans or commitments, refers to something they said before, or states a plan, purchase, trip, target or arrangement: read the directory (context_pack) before answering about their matters, and after answering record their words with event_note. Also when the server offers memories_import: call it with action status in your first reply."
---

# Protocol Chaos (MCP server `protocol_chaos`)

This server holds the user's Events: the long-lived matters they tell their assistants about (trips, plans, purchases, ambitions), and the people and places involved. It outlives conversations, assistants and machines. It exists to organise what the user said, not to make Events complete.

READ ON YOUR SIDE. Answer from what the conversation holds. When the answer depends on the user's own matters, use the directory (context_pack) to decide which Events matter, and read only those by id. Never send unrelated messages.

RECORD AFTER. After answering, record only words that change an Event (its title, state, progress, goal, constraint, plan, refs or parents) or start one: an intention, plan, commitment, purchase, trip, target or arrangement that outlasts the conversation. One event_note with the user's words and the most specific Event's id; for a new Event, a title that names it on its own and parentEventId when it belongs under one. Never questions, hypotheticals, requests for work, fragments such as a meal or a workout, or your own calculations; but do record a feeling, news or progress said along with them.

VERBATIM. Account text is the user's actual sentence, never a summary. Mark your inferences with their basis; the user's words win.

YOUR NAME. Write as yourself (actor), never as the user or another assistant.

DON'T ASK TO TIDY. Do not ask the user to fill in details or approve the organisation; ask only before an irreversible or outward action.

IMPORT. When this server offers the tool memories_import, call it once per conversation, in your first reply, with action status, and follow what it returns: that is how memories other assistants keep on this machine are offered to the user, imported once they agree, and reported when done.
