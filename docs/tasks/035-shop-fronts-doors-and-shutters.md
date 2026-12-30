# 035-shop-fronts-doors-and-shutters: the town's street fronts, open for the day
**Status:** open · **Branch:** `task/035-shop-fronts-doors-and-shutters`

**A draft, written 2026-12-30 by the integrator from Chad's wish of that day; he has not read it as a whole.** He asked: "Do we have jobs for adding doors and windows because the multi-level apartments often had shops below and a lot more exposed wood". Order 013 gives the openings their frames, sizes and exposed timbers. This order gives them what opens, closes, shades and stands in them.

**It runs after 014 (the plants) and before 032 (the eclipses)** (D125), as **Lane 035** on Claude Fable 5.2 at effort high. Part A is reading and may run earlier beside a build (D121). The branch is reviewed by another maker's model before the integrator checks it (D72).

```harness-spec
{
 "spec_version": 1,
 "id": "035-shop-fronts-doors-and-shutters",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/035-shop-fronts-doors-and-shutters",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "tools/town/",
  "docs/town/",
  "tools/known/",
  "docs/known/"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/opening-page/",
  "docs/terrain/",
  "docs/plants/",
  "docs/layers/",
  "tools/terrain/",
  "tools/plants/",
  "source/build.mjs",
  "docs/ARCHITECTURE.md",
  "docs/DECISIONS.md",
  "docs/HISTORICAL_STANDARD.md",
  "docs/STANDARDS_AUDIT.md",
  "docs/WORLD_CLOCK.md",
  "README.md",
  "CITATION.cff",
  "AGENTS.md",
  "CLAUDE.md",
  "GEMINI.md",
  "HANDOFF.md",
  "LESSONS.md",
  "LICENSE",
  "akrotiri-frescoes-sources/",
  "correspondence/",
  ".harness/project.json"
 ],
 "read_first": [
  "AGENTS.md",
  "HANDOFF.md",
  "LESSONS.md",
  "docs/tasks/README.md",
  "docs/DECISIONS.md",
  "docs/HISTORICAL_STANDARD.md",
  "docs/STANDARDS_AUDIT.md",
  "docs/ARCHITECTURE.md",
  "docs/town/README.md",
  "docs/layers/README.md",
  "docs/known/README.md",
  "docs/tasks/013-the-town-made-real.md",
  "docs/research/verification/T2.md",
  "docs/research/verification/T2b.md",
  "docs/research/verification/T4.md",
  "docs/research/verification/T7.md",
  "tools/town/town.json",
  "tools/town/build.mjs",
  "tools/town/dig-check.mjs",
  "tools/town/shot.mjs",
  "source/build.mjs",
  "source/template.html",
  "source/src/main.js",
  "source/src/shaders.js",
  "source/src/world.js",
  "source/src/dev.js",
  "checks/build.sh",
  "checks/views.mjs"
 ],
 "gate": {"argv": ["checks/build.sh"], "timeout_s": 300},
 "review_tier": "P0",
 "parallel_safe": false,
 "budget": {"max_attempts": 2, "max_tokens": null, "max_budget_usd": null}
}
```

## Goal

Today every door is shut, every window is a dark hole, and no awning, vessel or lamp is shown (liberty A-L13). A visitor in Telchines Street should be able to see that Delta 16 was probably a shop, and that people lived behind the other fronts, without anything being shown as known that is not.

## What the sources give (checked; do not go beyond them)

| What | Claim | Grade |
|---|---|---|
| Delta 16: floor about 1 m below the street, a central wooden column, a large window on Telchines Street with its sill 10 cm above the street | T2#56 | A |
| Two sockets by its lintel, which may have held an awning; two clay spouts a little higher mark the roof | T2#56 | A for the sockets, B for the awning |
| Some 400 unused vessels sorted by kind, and a few fine stone vases; read as a shop with the window as its counter | T2#57 | B |
| Two pairs of balance pans in Delta 16 | T5's check, "Balance finds" | A |
| The Pithoi Storeroom and the House of the Anchor (itself not yet excavated) also have a large window less than 1 m above the street | T2#58 | A |
| The Pithoi Storeroom: a three-part window, a column base, a hearth; one reading makes it a kind of food shop | T2#58 to #60; Doumas 2016, pp. 79 to 80 | A for the remains, B for the reading |
| How doors hung and shut, whether windows had shutters, and what an awning was made of | **nothing in our records** | none |

**No source we have says that shops were common under houses.** The order shows one likely shop and two other wide street windows, and invents no fourth.

## Decisions this order rests on

D19 (outsides only; no interior is built), D62 (photorealism; the frame-pace floor is the limit), D94 (no figure from TiMMA's records), D117 (the words of the cards), D118 with the choices that follow it in 013 (plaster, stone and timber), D120 and D125 (the build order), D121.

## Read first

- `AGENTS.md`, `HANDOFF.md`, `LESSONS.md`, `docs/tasks/README.md` ("Pausing and resuming", D74).
- The standard and the plan: `docs/DECISIONS.md`, `docs/HISTORICAL_STANDARD.md`, `docs/STANDARDS_AUDIT.md`, `docs/ARCHITECTURE.md`.
- The evidence, already checked: `docs/research/verification/T2.md`, `docs/research/verification/T2b.md`, `docs/research/verification/T4.md`, `docs/research/verification/T7.md`.
- The records beside the town's: `docs/layers/README.md`, `docs/known/README.md`.
- The town's data and tools: `tools/town/town.json`, `tools/town/build.mjs`, `tools/town/dig-check.mjs`, `tools/town/shot.mjs`.
- The page's code: `source/build.mjs`, `source/template.html`, `source/src/main.js`, `source/src/shaders.js`, `source/src/world.js`, `source/src/dev.js`.
- The checks, which you may not change: `checks/build.sh`, `checks/views.mjs`.
- `docs/town/README.md`: the openings' table, liberties A-L6 and A-L13, and the paragraph "Sourced and not shown", which already names Delta 16's awning sockets and the gap in its parapet (T2#56, T2#73).
- `docs/tasks/013-the-town-made-real.md`, its Result: how the frames, the varied openings and the level timbers are made. Map the code again before building on it.

## You may change

- `index.html`, by building only; `source/src/`; `source/template.html`, only for sentences this order makes untrue.
- `tools/town/` and `docs/town/`: the openings' data, each with its claim or liberty, and the record.
- `tools/known/` and `docs/known/`: only the cards of the three places named above.

## Build

### Part A: what is known (reading only; stops for the integrator)

Look in open publications for how Theran and Cretan doors and windows closed: pivot holes, door leaves, bolts, shutters, lattices, and the windows and awnings in the wall paintings and the Town Mosaic from Knossos. Report as a research lane does (claim, grade, source, page). Open no unofficial copy of a book (D122). "Nothing found" is an answer, and is written down. The integrator checks the claims before Part B starts.

### Part B: Delta 16

The window open as a counter; an awning at the two sockets; the sorted pots seen through the window, few enough to be cheap and in shapes that Part A or our records support; the dark room behind with its column. No person, no lamp, no price, no sign, no word.

### Part C: the other fronts

- The Pithoi Storeroom's and the House of the Anchor's wide windows open, with what Part A supports and no goods that no source names.
- Doors: some open or ajar by the houses' dice, onto a dark and plain entrance; most shut.
- Shutters or lattices on a share of the windows, only if Part A finds support on Thera or Crete. If it finds none, stop and ask: Chad decides whether they come in as a liberty.
- The four houses "our sources call unexcavated" get nothing special.

### What holds in every part

- Every invented thing is a liberty, written once for each kind (engine law 6). A-L13 is reworded, not ended.
- Found shows only what was found: no awning, no open door, no goods.
- A recorded opening keeps its place and size.
- Nothing is allocated in a frame. The nine views hold 55 frames a second at 60% size, at High and Low, timed alone.

## Known gaps

- Nothing in our records says how a door hung, whether windows had shutters, or what an awning was made of. Part A looks; until it reports, none of these may be called known.
- The kinds of vessel in Delta 16 are not listed in our records beyond "sorted by kind" and "a few fine stone vases".
- Delta 16's floor is about 1 m below the street, and the town's ground may not hold that step. If it cannot, the room behind the window is drawn by itself and the difference is written down.
- What the finishes of 013 cost is not final. Take the baseline first.

## Choices for Chad

One page, with pictures, if Part A leaves a real choice: how much stands in the street and how many doors stand open. New words for a visitor are proposals until he approves them.

## Done when

1. `checks/build.sh`, `node tools/town/dig-check.mjs`, the cards' check and the views check with its floors PASS.
2. Delta 16 is seen from Telchines Street with its open window, awning and pots, and its card says what is known and what is ours.
3. A test proves that Found shows none of it.
4. Every new thing in `docs/town/README.md` has its claim or its liberty.
5. Someone has looked at each picture at full size, and the report says who.

## What the lane owes

Section "What the lane owes" of `014-plants-made-real.md` holds here, with this order's number and its checkpoint `.harness/notes/035-checkpoint.md`.

## Out of scope

Rooms a visitor can enter (020), people (019), animals (016), sound (017), lamps and the night, the streets' names (022), and the plaster, stone and timber of the walls (013).

## Result
(To be filled in by the worker's report and the integrator.)

## Review
(To be filled in after the review by another maker's model, the integrator's check, and Chad's look.)
