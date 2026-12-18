# 021-the-shore-and-the-ships: where the sea met the land below the town, and the ships that the evidence allows
**Status:** open · **Branch:** `task/021-the-shore-and-the-ships`

Written on 2026-12-11 by a Claude Fable 5.2 agent. Read by the integrator on 2026-12-17 and corrected from Chad's answers of that day: **D86** governs it (the ships' layers, the coast, the ships' size, number and state), with D71 (when it runs), D72 (the reviewer), D73 (no chooser) and D74 (pausing). Its code map and its reading of the checks are an agent's claims: the worker checks each against the code and the files before relying on it.

**This order waits for research lane T10, and does not start until T10 has been run and checked** (D86). The prompt is `docs/research/prompts/T10-harbour-and-old-shore.md`, written 2026-12-11; D71 has it run now on Gemini Neon, beside the builds. Its report goes to `docs/research/neon/` and its check to `docs/research/verification/` as `T10.md`; neither exists yet. Part A changes no byte of the page and could be run earlier, but alone it has little value (the integrator's reading of 2026-12-17), so it runs with the rest, once T10 is checked. What each part reads from T10:

| Part | Reads | Why |
|---|---|---|
| A, measuring the coast | the T10 check, for the candidate shores it names | Its table is what the T10 check is set against |
| B, the shore below the town | T10 topics A, B and C checked (its assumptions T10-2, T10-3, T10-4) | Today the only drawn shore is an "indicative" sketch, grade C (T2b#61), and no sea level is measured on Santorini (T1c verdict; T-L13) |
| C, the ships | T10 topic E checked (T10-5, T10-6), with the rows the T5 check already passes | The T5 check passes hull types at grade B and sizes at grade C, and no count of paddlers |
| D, harbour works or a beach | T10 topics D and F checked (T10-1) | No harbour work, quay, ship shed or anchor is on record (T5 check, "Gaps"; T1#36, T1#37) |

**When it runs (D71).** Builds run one at a time, because each rebuilds `index.html`. 021 is among the orders that come after D71's sequence of builds (010, 011, 012, 013, 014, 022, 017, 015, the painted plants, 018's year control, 023), with the orders that wait for research; D71 names it last of them. It starts from the integrator's branch as it stands then, with every order merged before it.

It runs as **Lane 021** on Claude Fable 5.2 at effort high (D14), and its branch is reviewed by another maker's model, **Astra 6.3 at effort high**, before the integrator checks it (D72). The lane follows "Pausing and resuming" in `docs/tasks/README.md` (D74); its checkpoint file is `.harness/notes/lane-021-checkpoint.md` in its worktree (that folder is ignored by git, so the file stays on disk and is not committed). Chad's four choices for this order are decided (D86) and are written below as decided; no chooser page is built (D73).

```harness-spec
{
 "spec_version": 1,
 "id": "021-the-shore-and-the-ships",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/021-the-shore-and-the-ships",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "tools/terrain/",
  "docs/terrain/",
  "tools/town/",
  "docs/town/",
  "tools/ships/",
  "docs/shore/",
  "source/build.mjs"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/opening-page/",
  "docs/layers/",
  "docs/plants/",
  "tools/plants/",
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
  "docs/DECISIONS.md",
  "docs/HISTORICAL_STANDARD.md",
  "docs/STANDARDS_AUDIT.md",
  "docs/ARCHITECTURE.md",
  "docs/terrain/README.md",
  "docs/terrain/build-report.json",
  "docs/town/README.md",
  "docs/research/prompts/T10-harbour-and-old-shore.md",
  "docs/research/verification/T5.md",
  "docs/research/verification/T2b.md",
  "docs/research/verification/T1c.md",
  "docs/research/verification/T1.md",
  "docs/tasks/007-pre-kameni-and-the-ring.md",
  "tools/terrain/edits.json",
  "tools/terrain/build.mjs",
  "tools/terrain/shore.mjs",
  "tools/terrain/compare.mjs",
  "tools/terrain/lib.mjs",
  "tools/town/build.mjs",
  "tools/town/town.json",
  "tools/town/traced.json",
  "tools/town/shot.mjs",
  "source/template.html",
  "source/build.mjs",
  "source/src/main.js",
  "source/src/shaders.js",
  "source/src/world.js",
  "docs/tasks/README.md",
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

The island has no harbour and no ship, and its coast below the town is today's, moved only by the sea level (liberty T-L14: "The pre-eruption coast is not known, and the harbour has not been found"). The town's record keeps a disagreement "for the harbour order" (`docs/town/README.md` §3): the one published sketch of the old shore puts the sea a few tens of metres from the excavated walls (T2b#61, grade C, "indicative" by its author's word), and the page's coast lies, by that record, about 350 m south of them. D19 left the harbour to a later order. This is that order.

1. **Measure first.** Where the page's coast lies round the town today, how the sketch differs, and what each candidate shore would move. No byte of the page changes.
2. **The shore below the town, as the checked evidence places it,** as one named terrain edit with its claims, its grade and its liberty.
3. **Ships, only as far as the evidence goes:** what is found, kept apart from what is only painted ("shown is not present", historical law 2). **D86 sets their layers:** a ship's hull and size, in the form all the sources share, go in **Inferred**; what only the Ship Fresco shows (D86 names its festive decoration, cabins and banners) goes in **Imagined** only. D86 is a reading of D31, which puts "things known only from paintings" in the third layer: a ship is not known only from paintings, but its decoration is.
4. **A harbour work only if one has been found.** Otherwise a beach, written down as a liberty.

**The evidence sets the limits.** If the T10 check passes no shore better than the sketch, the coast stays where it is (D86: the coast moves only where a point is measured) and the record says why. A short honest order is a good result. Nothing in this order is filled in from a worker's own knowledge of the Bronze Age.

**No ship moves under sail or oar, and none carries a crew,** until the order for people (019, a draft) is settled and merged; no person is shown before the archaeologists of the excavation have commented on the work (D84). A ship in this order is empty and drawn up on the shore (D86).

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. Then `docs/DECISIONS.md` (the decisions listed below), `docs/HISTORICAL_STANDARD.md` (the six laws, §3 and §6) and `docs/STANDARDS_AUDIT.md` (its summary and §5). `docs/ARCHITECTURE.md`: the sections on layers, years and speed.
- The land: `docs/terrain/README.md`, `docs/terrain/build-report.json`, `tools/terrain/edits.json`, `tools/terrain/build.mjs`, `tools/terrain/shore.mjs`, `tools/terrain/compare.mjs` and `tools/terrain/lib.mjs`. `docs/tasks/007-pre-kameni-and-the-ring.md` with its Result is the model for measuring before building.
- The town: `docs/town/README.md` (§3 above all), `tools/town/build.mjs`, `tools/town/town.json`, `tools/town/traced.json`, and `tools/town/shot.mjs` for pictures from any place.
- The page: `source/template.html`, `source/build.mjs` (its list of files, line 17), `source/src/main.js`, `source/src/shaders.js` and `source/src/world.js`. How a lane pauses and resumes: `docs/tasks/README.md`. The checks, which this order may not change: `checks/build.sh` and `checks/views.mjs`.
- The research: `docs/research/prompts/T10-harbour-and-old-shore.md` (what was asked), and the checks `docs/research/verification/T5.md`, `docs/research/verification/T2b.md`, `docs/research/verification/T1c.md` and `docs/research/verification/T1.md`.
- **What is already checked, and what it passes** (read the rows themselves; these are an agent's summaries):
  - **The shore.** T2b#60 (grade C): a map after Palyvou with a present and an "indicative prehistoric" coastline. T2b#61 (grade C, partly confirmed): the check's own measurements from that map are 36–43 m south, 12–15 m west and 25–29 m east of the walls, widened in its corrections to south 35–55 m, west 10–40 m, east 25–50 m, with a tongue of land about 120–200 m wide. T2b#58 (grade B): Xeste 3 and Xeste 4 "a short distance from the coast".
  - **The harbour's place.** T1#36, T1#37: not found. T1c#17 (grade B/C): the better harbour south of the site, with a possible buried former cliff. T1c#34 (grade C, a conditional argument): the embayment between Mesovouna and Mavro Rachidi. T1c#16 (grade B): no bay at Potamos; one scholar still places an eastern harbour there (T1c correction 4). T1c#13 (grade B): about 1 m of black marine sand in the earlier Mavro Rachidi cores, with no elevations.
  - **Sea level.** T1#51, T1#52, T1c#37 (grade C): 3.60 ± 0.20 m below today's, against "less than 0.5 m"; neither is measured on Santorini (T-L13, edit E1).
  - **Ships** (`docs/research/verification/T5.md`, verdict and "Gaps"): "as grade-B hull types with grade-C dimensions". Length about 10–24 m (9.7–23.6 m, Guttandin, Panagiotopoulos and Plath 2010, no method stated) up to 33.75 m (Marinatos 1974); beam about 1/5 to 1/6.5 of the length (Gillmer 1978, scaled). The painted fleet is 14 craft: 7 large ships with cabins, 6 canoes and 1 rowed craft with a canopy. **Not passed:** paddlers per ship, hull colours, decoration, sail colour or cloth, freeboard, cabin sizes, any anchor, any description of the small boats.
  - **Hull form from things other than the Theran paintings.** D86's reason says hull form is known also "from clay and lead models and seals". The T5 check passes seals (rows 18, 37 and 40) and a silver model found in Egypt (row 41); this order's corrector found no clay or lead ship model in a T5 row. The lane names, for every Inferred cell, the T5 or T10 row it rests on, and writes down any part of D86's reason that no checked row bears out.
- **Decisions:** D19 (the harbour waits), D22 (the town is placed to within about 10 m), D26 (Theran art is grade B, art from elsewhere C), D31 and D38 (what each layer holds), D37 (the years run through the end), D57 to D59 (work order 007, the model for measuring first), D62 (the look), D71 (the order the drafts run in), D72 (the reviewer), D73 (choosers only where pictures decide), D74 (pausing), D84 (no person before the excavation has commented), **D86 (this order's choices)**.
- **Liberties:** T-L6, T-L13, T-L14 and A-L14 in `docs/HISTORICAL_STANDARD.md` §6.

### The code map (claims: check each before relying on it)

- **The terrain grid is 640 cells of 40 m** (`grid` in `tools/terrain/edits.json`). Every distance in T2b#61 is one cell or less. A shore placed to tens of metres cannot be held by that grid alone: find what finer ground the page draws round the town (edit E8's terrace, `site` at about (−135, 5937), `radiusMetres` 330) and whether a coast can be drawn finer than a cell there.
- **The coast below the town is not an edit of its own.** E8's note says "the coast is left as the data and E3 give it: no harbour is cut". E1 sets the sea level; E3 strips the eruption's deposits. A new shore is a new named edit or a new block of E8.
- **`tools/terrain/shore.mjs` draws only the ring's shore on the bay** round Pre-Kameni (work order 007). It is the model for a shore drawn by a rule with a `--check`, and it does not touch the south coast.
- **`node tools/terrain/build.mjs --edits FILE --dump OUT`** builds from another edits file and writes only the grid it is given; `tools/terrain/compare.mjs` reads such dumps. This is how work order 007 measured candidates without changing the page.
- **The town reads the ground from the built terrain** (`tools/town/build.mjs` decodes `source/src/terrain-data.js` with the decoder in `source/src/world.js`). After any terrain change the town is rebuilt, then the page.
- **The edge of the excavated walls** is `edge` in `tools/town/traced.json` (97 points). Distances to a shore are measured from it.
- **Nothing in the page draws a ship, a boat or a floating thing,** and no creature code of upstream's survives (the agent that wrote order 016 reported so). A ship is a new kind of mesh.
- **A new file in `source/src/` is not bundled by itself.** `source/build.mjs` line 17 holds a fixed list, `FILES`, in the order the files are joined (read on 2026-12-17: `quality.js`, `math.js`, `terrain-data.js`, `town-data.js`, `plants-data.js`, `world.js`, `shaders.js`, `main.js`, `audio.js`). If the ships' data or drawing goes in a new file, its name is added to that list, in its place in the order; that one line is the only change this order may make to `source/build.mjs`.
- **The plants are placed by the graphics card on the land as it is built.** Where land becomes sea, check what the plants' rules do there without changing them.

## You may change

- `index.html`, by building only.
- `source/src/` and `source/template.html`: the ships' drawing and any sentence of the page's text this order makes untrue.
- `source/build.mjs`: its list of files on line 17 only, to add the name of a new file in `source/src/`, and nothing else in it.
- `tools/terrain/` and `docs/terrain/`: the measuring tool, the shore's edit, the rebuilt terrain data's source and the record.
- `tools/town/` and `docs/town/`: the rebuilt town and the record's §3.
- `tools/ships/`: new, the ships' data file and its check.
- `docs/shore/`: new, this order's record.

Nothing else. The standard's liberties table is the integrator's: list every liberty in the Result. Save nothing downloaded into the repository.

## What the lane owes

- The Result in its final report: what was built part by part, what stopped and why, every liberty for the integrator to copy into the standard, every sentence of the page changed, the measurements with their commands, and who looked. The worker may not write into this file.
- A commit at every clean stopping point, staged by path, and the checkpoint file kept up to date after each finished step ("Pausing and resuming", `docs/tasks/README.md`, D74). The lane never merges into `main` and never pushes.
- The integrator pastes the Result into this order and checks the branch after Astra's review; Chad merges into `main` and pushes (`AGENTS.md` §3). The closing report does not tell Chad to merge, and does not tell him which page to judge: he asks the integrator.

## Build

### Part A: measure the coast (no page change)

1. Write `tools/terrain/coast.mjs`. From the built terrain it prints, along at least sixteen directions from the centre of `edge` in `tools/town/traced.json`, the distance from the excavated walls to the page's shoreline at E1's sea level, and the same with the sea level at the other estimate (under 0.5 m). Give each present value in `docs/shore/README.md` with the command that measured it.
2. In `docs/shore/README.md`, set the page's distances beside T2b#61's (south 35–55 m, west 10–40 m, east 25–50 m), and beside today's shore as the T2b check gives it. Say which of the record's figures (the "about 350 m" of `docs/town/README.md` §3) the measurement bears out.
3. Write candidate shores as separate edits files under `tools/terrain/` (none of them `edits.json`): at least the sketch's shore, the coast as it is, one for each harbour place the checks name (the embayment between Mesovouna and Mavro Rachidi; none at Potamos unless T10 overturns T1c#16), and one for each measured point the T10 check passes. For each, with `--dump` and `tools/terrain/compare.mjs`, report: cells that change between land and sea, the land's volume moved, whether E8's terrace or ridge is cut, how many of the town's buildings by rule would stand in water, and what viewpoints 1 to 9 would see of it.
4. Say in `docs/shore/README.md` whether the 40 m grid can hold each candidate, and what it would take if it cannot.
5. Commit Part A by path. At this commit `git status` and `git diff main --stat` show that `index.html`, `source/src/` and `tools/terrain/edits.json` are unchanged. (The lane does not start before T10 is checked; if it finds the check missing, it stops here and says so.)

### Part B: the shore below the town (waits on T10)

6. Read the T10 check. Build in `tools/terrain/edits.json` only a shore that the check passes, as a named edit with its claim numbers, its grade, and a `--check` in the manner of `tools/terrain/shore.mjs`. **Decided (D86): the coast moves only where a point is measured** (a core, a survey, a buried cliff: grade A or B), and only as far as that point carries it. A shore that rests on the sketch alone (grade C) is not built, and the disagreement stays recorded in `docs/town/README.md` §3. If T10 passes no measured point, Part B builds nothing, and the record says so.
7. Rebuild the town with `tools/town/build.mjs` and report from `docs/town/build-report.json` what changed. No excavated building may move; a building by rule that would stand in water is removed by the rule, not by hand.
8. Rewrite `docs/town/README.md` §3's table ("Beyond the edge") and its last paragraph for the shore as built, and `docs/terrain/README.md` for the new edit.
9. If Part B builds nothing, Parts C and D place nothing on the present coast: `docs/shore/README.md` and the Result say so, and ships wait. (Ships drawn up on a shore that no measured point supports would place the harbour by guess.) Commit Part B by path.

### Part C: the ships (waits on T10 and on the T5 check's passed rows)

10. Write `tools/ships/ships.json` cell by cell from the T5 and T10 checks, each cell marked `sourced`, `inferred`, `weak` or `none` with its claim number, and `tools/ships/check.mjs` for its shape. Kinds of evidence stay apart in the file: found (a hull, a wreck, a measured remain), painted on Thera (at most grade B), painted or found elsewhere or later (grade C).
11. Build in `source/src/` only what has a `sourced` or `inferred` cell. As the T5 check stands, that is a plain hull of the painted type, its beam by the checked ratio. **Decided (D86): ships are 10–24 m long**, within the range of T5 (9.7–23.6 m, Guttandin, Panagiotopoulos and Plath 2010, grade C); each ship's length is a field and the choice of the range is a liberty. The 33.75 m of Marinatos 1974 is not built. **The check passes too little for anything more:** no colour, ornament, cabin size, sail, rigging detail, anchor or small boat is built unless the T10 check passes it. Say so in the record, plainly.
12. **Decided (D86): the layer of each part of a ship.** The hull and its size, in the form all the sources share, are **Inferred**. What only the Ship Fresco shows (its festive decoration, cabins and banners) is **Imagined** only, and is built only as far as a checked row passes it (historical law 1; as the T5 check stands, it passes none of these, so they wait for what T10 passes). Each part's layer is a field of `tools/ships/ships.json`, with the D-number and the claim beside it. Read D31 and D38 for what each layer admits.
13. **Decided (D86): few ships, drawn up on the shore that Part B built, and empty.** No source counts Akrotiri's ships (the painted fleet of 14 is a painting of a fleet). How many and where is the lane's, inside "few": every number and place is a field of `tools/ships/ships.json`, and together they are one liberty with its reason. None is at anchor or afloat.
14. Ships are empty and still: nothing in `source/src/` moves one, and nothing suggests a crew. If the ships' data or drawing is a new file in `source/src/`, its name is added to `FILES` in `source/build.mjs` (line 17) and nothing else in that file changes. Commit Part C by path.

### Part D: harbour works, or a beach (may stop)

15. Build a quay, a slipway, a ship shed or a mooring in `source/src/` only if the T10 check passes one found on Thera, with its claim. If it passes none (its assumption T10-1 confirmed), the shore is a beach: its material and colour from T10 topic F if passed, otherwise one liberty recorded in `docs/shore/README.md`.
16. If Part D stops, the shore of Part B keeps the ground's own finish and `docs/shore/README.md` says why. Commit Part D by path.

### What a viewer sees (fill every cell in the record, from a scripted run)

| | Flying | On foot at the new shore | Swimming to a ship |
|---|---|---|---|
| Found | | | |
| Inferred | | | |
| Imagined | | | |
| During a change of layer | | | |
| During a play of the dig | | | |

A walker must not be left inside a hull or under new water; say what stops them.

## Known gaps

- **T10 was not run when this order was corrected (2026-12-17).** Everything in Parts B to D is written against a check that does not exist yet; the lane reads the check as it is and corrects nothing in it.
- **D86's reason names clay and lead ship models;** no T5 row read by the corrector passes one (see "Read first"). If no checked row bears it out, the Inferred hull rests on the seals, the silver model and the paintings, and the record says so.
- The Mavro Rachidi cores, the best local test of the sea level, are not dated (HANDOFF; T-L13). Whether the cores of 2025 are published is one of T10's questions.
- No number of paddlers, and so no crew, is sourced (T5 check, "Gaps").
- The town is placed only to within about 10 m (D22), and a shore drawn to tens of metres inherits that.
- What the shore looks like in the years after the opening year (D37) is not in this order.
- No iPad or phone has seen any of it, and the views check is one Mac's.
- The agent that wrote this ran no tool and built nothing: every figure above is copied from a record.

## Done when

- `checks/build.sh` PASSes.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` PASSes. If a ship adds a pass, `#diag` gains a band for it.
- `node tools/terrain/coast.mjs` runs, and its figures are in `docs/shore/README.md` with their commands.
- `node tools/terrain/build.mjs` run twice gives the same terrain data, and `git status` after it shows nothing changed (the committed data is what the tool writes).
- `node tools/town/build.mjs` runs, and `docs/town/build-report.json` shows no excavated building moved.
- `node tools/ships/check.mjs` passes, and has been made to fail on purpose with a wrong cell. Every shore, ship and harbour thing in the page names its checked claims and grade in the data.
- `git diff main -- source/template.html source/src/` shows no sentence about the past that is not built from a field of the data; any other sentence the page gained is quoted in the Result.
- `node tools/town/shot.mjs` took the pictures the record shows, and the record says who looked at them and that no iPad or phone has seen it.
- `git diff --stat main` lists only paths under "You may change"; `git diff main -- source/build.mjs` shows, at most, one name added to `FILES`.
- Every decided choice of D86 is built as decided, with its D-number in `tools/ships/ships.json` and `node tools/ships/check.mjs` refusing a cell that breaks it: the coast moved only at a measured point, ships 10–24 m, few, drawn up and empty, the hull in Inferred and what only the Ship Fresco shows in Imagined only. No chooser page is built (D73).
- The checkpoint file is up to date, and `git status --short` shows nothing left uncommitted.

## Out of scope

- People, crews, and any ship under way: the order for people (019) comes first.
- Trade goods, cargo, fishing gear and nets.
- The harbour's place in the years after the opening year, the eruption and the island it left (D37).
- The sea floor (T-L14 keeps today's), the ring's shore on the bay (work order 007) and any other coast of the island.
- The second pass on the town, and anything inside a building.
- Changing the checks, the standard, the decisions or the research files.

## Result
(To be filled in by the worker's report and the integrator.)

## Review
(To be filled in after the review by Astra 6.3 at high (D72), the integrator's check, and Chad's look.)
