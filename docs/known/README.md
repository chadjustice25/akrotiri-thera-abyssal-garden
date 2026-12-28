# How it is known: the record

Work order 012 (`docs/tasks/012-how-it-is-known.md`), built by Lane 012 (Claude Opus 5.6, an AI agent) from 2026-12-28 on `task/012-how-it-is-known`. The page links to the project's records, and the world answers "how do we know?" where the viewer asks. The decisions behind it are D25, D42, D45, D77, D103 and D104.

## 1. The words of the link

**Status: proposed, not yet approved.** The words are Chad's to approve (D77).

**In the About text**, at the head of the notice, before "Thera (Santorini) is the island's later name":

> How each thing here is known is in the project's records: [its evidence rules and its table of liberties], [a check of this work against the London Charter and the Seville Principles, made by an AI agent, with the gaps it found], and [everything else]. No archaeologist has reviewed this work.

The words in brackets are the links. They are the order's own proposed words; only which of them carry each link was the lane's to settle.

| Link | Address | Answered |
|---|---|---|
| its evidence rules and its table of liberties | <https://github.com/chadjustice25/akrotiri-thera-abyssal-garden/blob/main/docs/HISTORICAL_STANDARD.md> | 200 |
| a check of this work ... | <https://github.com/chadjustice25/akrotiri-thera-abyssal-garden/blob/main/docs/STANDARDS_AUDIT.md> | 200 |
| everything else | <https://github.com/chadjustice25/akrotiri-thera-abyssal-garden> | 200 |

Tried on 2026-12-28 at 09:39 (Pacific time) with a plain request, signed in to nothing.

**On the opening page**, one line under "Everything here is either tied to published evidence and graded, or listed as a guess.":

> The records of how each thing here is known are [open to read].

The link goes to the repository. It stands there because it backs the sentence above it, and it is seen before the button that enters the world.

**What each statement rests on:**

| Statement | The sentence it rests on |
|---|---|
| The evidence rules and the liberties are in the records | `README.md`: "The evidence rules, the grades and the liberties table" (of `docs/HISTORICAL_STANDARD.md`) |
| The work was checked against the two standards, by an AI agent | `README.md`: "That audit was made by an AI research agent on 7 December 2026 from the texts themselves, and told to be strict." |
| The check found gaps | `README.md`: "the check of the project against the London Charter and the Seville Principles, with its gaps, in `docs/STANDARDS_AUDIT.md`" |
| No archaeologist has reviewed the work | `README.md`: "**No archaeologist has reviewed it yet,**"; `docs/STANDARDS_AUDIT.md`: "No archaeologist and no outside reviewer has checked it." |

**How they behave.** They are plain anchors that open in a new tab, the first in the page. The page never follows one by itself and nothing is fetched ahead: no `preconnect` or `prefetch` was added, `checks/build.sh` passes, and `checks/views.mjs`, which fails on any address the page asks for by itself, passes. In the world the mouse is locked to the view, so a link can be followed only with the menu open; both stand in the menu.
