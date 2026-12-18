# 021-the-shore-and-the-ships: where the sea met the land below the town, and the ships that the evidence allows
**Status:** open · **Branch:** `task/021-the-shore-and-the-ships`

Written on 2026-12-11 by a Claude Fable 5.2 agent, as a draft that neither the integrator nor Chad has read. Its code map and its reading of the checks are an agent's claims: the worker checks each against the code and the files before relying on it.

**This order cannot start as a whole until research lane T10 has been run and checked.** The prompt was written on 2026-12-11 and has not been run (`docs/research/prompts/T10-harbour-and-old-shore.md`). Its report goes to `docs/research/neon/` and its check to `docs/research/verification/` as `T10.md`; neither exists yet. What waits on what:

| Part | Waits on | Why |
|---|---|---|
| A, measuring the coast | nothing: it changes no byte of the page | It can run now, if the integrator says so, and its table is what the T10 check is then read against |
| B, the shore below the town | T10 topics A, B and C checked (its assumptions T10-2, T10-3, T10-4) | Today the only drawn shore is an "indicative" sketch, grade C (T2b#61), and no sea level is measured on Santorini (T1c verdict; T-L13) |
| C, the ships | T10 topic E checked (T10-5, T10-6), with the rows the T5 check already passes | The T5 check passes hull types at grade B and sizes at grade C, and no count of paddlers |
| D, harbour works or a beach | T10 topics D and F checked (T10-1) | No harbour work, quay, ship shed or anchor is on record (T5 check, "Gaps"; T1#36, T1#37) |

It runs as **Lane 021** on Claude Fable 5.2 at effort high (D14), and its branch is reviewed by another maker's model, Astra 6.2 at high, before the integrator checks it (D68). Chad's choices are written as leanings, marked **(leaning)**; their questions are called "O-new" until the integrator numbers them.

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
  "docs/shore/"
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
  "source/src/main.js",
  "source/src/shaders.js",
  "source/src/world.js",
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
3. **Ships, only as far as the evidence goes:** what is found, kept apart from what is only painted ("shown is not present", historical law 2).
4. **A harbour work only if one has been found.** Otherwise a beach, written down as a liberty.

**The evidence sets the limits.** If the T10 check passes no shore better than the sketch, the coast may stay where it is and the order ends after Part A with a record of why. A short honest order is a good result. Nothing in this order is filled in from a worker's own knowledge of the Bronze Age.

**No ship moves under sail or oar, and none carries a crew,** until the order for people (019, a draft) is settled and merged. A ship in this order lies empty: drawn up or at anchor.

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. Then `docs/DECISIONS.md` (the decisions listed below), `docs/HISTORICAL_STANDARD.md` (the six laws, §3 and §6) and `docs/STANDARDS_AUDIT.md` (its summary and §5). `docs/ARCHITECTURE.md`: the sections on layers, years and speed.
- The land: `docs/terrain/README.md`, `docs/terrain/build-report.json`, `tools/terrain/edits.json`, `tools/terrain/build.mjs`, `tools/terrain/shore.mjs`, `tools/terrain/compare.mjs` and `tools/terrain/lib.mjs`. `docs/tasks/007-pre-kameni-and-the-ring.md` with its Result is the model for measuring before building.
- The town: `docs/town/README.md` (§3 above all), `tools/town/build.mjs`, `tools/town/town.json`, `tools/town/traced.json`, and `tools/town/shot.mjs` for pictures from any place.
- The page: `source/template.html`, `source/src/main.js`, `source/src/shaders.js` and `source/src/world.js`. The checks, which this order may not change: `checks/build.sh` and `checks/views.mjs`.
- The research: `docs/research/prompts/T10-harbour-and-old-shore.md` (what was asked), and the checks `docs/research/verification/T5.md`, `docs/research/verification/T2b.md`, `docs/research/verification/T1c.md` and `docs/research/verification/T1.md`.
- **What is already checked, and what it passes** (read the rows themselves; these are an agent's summaries):
  - **The shore.** T2b#60 (grade C): a map after Palyvou with a present and an "indicative prehistoric" coastline. T2b#61 (grade C, partly confirmed): the check's own measurements from that map are 36–43 m south, 12–15 m west and 25–29 m east of the walls, widened in its corrections to south 35–55 m, west 10–40 m, east 25–50 m, with a tongue of land about 120–200 m wide. T2b#58 (grade B): Xeste 3 and Xeste 4 "a short distance from the coast".
  - **The harbour's place.** T1#36, T1#37: not found. T1c#17 (grade B/C): the better harbour south of the site, with a possible buried former cliff. T1c#34 (grade C, a conditional argument): the embayment between Mesovouna and Mavro Rachidi. T1c#16 (grade B): no bay at Potamos; one scholar still places an eastern harbour there (T1c correction 4). T1c#13 (grade B): about 1 m of black marine sand in the earlier Mavro Rachidi cores, with no elevations.
  - **Sea level.** T1#51, T1#52, T1c#37 (grade C): 3.60 ± 0.20 m below today's, against "less than 0.5 m"; neither is measured on Santorini (T-L13, edit E1).
  - **Ships** (`docs/research/verification/T5.md`, verdict and "Gaps"): "as grade-B hull types with grade-C dimensions". Length about 10–24 m (9.7–23.6 m, Guttandin, Panagiotopoulos and Plath 2010, no method stated) up to 33.75 m (Marinatos 1974); beam about 1/5 to 1/6.5 of the length (Gillmer 1978, scaled). The painted fleet is 14 craft: 7 large ships with cabins, 6 canoes and 1 rowed craft with a canopy. **Not passed:** paddlers per ship, hull colours, decoration, sail colour or cloth, freeboard, cabin sizes, any anchor, any description of the small boats.
- **Decisions:** D19 (the harbour waits), D22 (the town is placed to within about 10 m), D26 (Theran art is grade B, art from elsewhere C), D31 and D38 (what each layer holds), D37 (the years run through the end), D57 to D59 (work order 007, the model for measuring first), D62 (the look).
- **Liberties:** T-L6, T-L13, T-L14 and A-L14 in `docs/HISTORICAL_STANDARD.md` §6.

### The code map (claims: check each before relying on it)

- **The terrain grid is 640 cells of 40 m** (`grid` in `tools/terrain/edits.json`). Every distance in T2b#61 is one cell or less. A shore placed to tens of metres cannot be held by that grid alone: find what finer ground the page draws round the town (edit E8's terrace, `site` at about (−135, 5937), `radiusMetres` 330) and whether a coast can be drawn finer than a cell there.
- **The coast below the town is not an edit of its own.** E8's note says "the coast is left as the data and E3 give it: no harbour is cut". E1 sets the sea level; E3 strips the eruption's deposits. A new shore is a new named edit or a new block of E8.
- **`tools/terrain/shore.mjs` draws only the ring's shore on the bay** round Pre-Kameni (work order 007). It is the model for a shore drawn by a rule with a `--check`, and it does not touch the south coast.
- **`node tools/terrain/build.mjs --edits FILE --dump OUT`** builds from another edits file and writes only the grid it is given; `tools/terrain/compare.mjs` reads such dumps. This is how work order 007 measured candidates without changing the page.
- **The town reads the ground from the built terrain** (`tools/town/build.mjs` decodes `source/src/terrain-data.js` with the decoder in `source/src/world.js`). After any terrain change the town is rebuilt, then the page.
- **The edge of the excavated walls** is `edge` in `tools/town/traced.json` (97 points). Distances to a shore are measured from it.
- **Nothing in the page draws a ship, a boat or a floating thing,** and no creature code of upstream's survives (the agent that wrote order 016 reported so). A ship is a new kind of mesh.
- **The plants are placed by the graphics card on the land as it is built.** Where land becomes sea, check what the plants' rules do there without changing them.

## You may change

- `index.html`, by building only.
- `source/src/` and `source/template.html`: the ships' drawing and any sentence of the page's text this order makes untrue.
- `tools/terrain/` and `docs/terrain/`: the measuring tool, the shore's edit, the rebuilt terrain data's source and the record.
- `tools/town/` and `docs/town/`: the rebuilt town and the record's §3.
- `tools/ships/`: new, the ships' data file and its check.
- `docs/shore/`: new, this order's record.

Nothing else. The standard's liberties table is the integrator's: list every liberty in the Result. Save nothing downloaded into the repository.

## What the lane owes

- The Result in its final report: what was built part by part, what stopped and why, every liberty for the integrator to copy into the standard, every sentence of the page changed, the measurements with their commands, and who looked. The worker may not write into this file.
- The integrator pastes the Result into this order, merges and publishes. The closing report does not tell Chad to merge, and does not tell him which page to judge: he asks the integrator.

## Build

### Part A: measure the coast (no page change; may run before T10)

1. Write `tools/terrain/coast.mjs`. From the built terrain it prints, along at least sixteen directions from the centre of `edge` in `tools/town/traced.json`, the distance from the excavated walls to the page's shoreline at E1's sea level, and the same with the sea level at the other estimate (under 0.5 m). Give each present value in `docs/shore/README.md` with the command that measured it.
2. In `docs/shore/README.md`, set the page's distances beside T2b#61's (south 35–55 m, west 10–40 m, east 25–50 m), and beside today's shore as the T2b check gives it. Say which of the record's figures (the "about 350 m" of `docs/town/README.md` §3) the measurement bears out.
3. Write candidate shores as separate edits files under `tools/terrain/` (none of them `edits.json`): at least the sketch's shore, the coast as it is, and one for each harbour place the checks name (the embayment between Mesovouna and Mavro Rachidi; none at Potamos unless T10 overturns T1c#16). For each, with `--dump` and `tools/terrain/compare.mjs`, report: cells that change between land and sea, the land's volume moved, whether E8's terrace or ridge is cut, how many of the town's buildings by rule would stand in water, and what viewpoints 1 to 9 would see of it.
4. Say in `docs/shore/README.md` whether the 40 m grid can hold each candidate, and what it would take if it cannot.
5. Stop here if T10 is not checked. The Result then says "Part A only", and `git status` shows that `index.html`, `source/src/` and `tools/terrain/edits.json` are unchanged.

### Part B: the shore below the town (waits on T10)

6. Read the T10 check. Build in `tools/terrain/edits.json` only a shore that the check passes, as a named edit with its claim numbers, its grade, and a `--check` in the manner of `tools/terrain/shore.mjs`. **(leaning, O-new 1)** The coast moves only if a measured point (a core, a survey, a buried cliff: grade A or B) supports the new line; a shore that rests on the sketch alone (grade C) is not built, and the disagreement stays recorded. Build and measure every option of O-new 1, not only the leaning.
7. Rebuild the town with `tools/town/build.mjs` and report from `docs/town/build-report.json` what changed. No excavated building may move; a building by rule that would stand in water is removed by the rule, not by hand.
8. Rewrite `docs/town/README.md` §3's table ("Beyond the edge") and its last paragraph for the shore as built, and `docs/terrain/README.md` for the new edit.
9. If Part B stops, Parts C and D place nothing on the present coast: `docs/shore/README.md` and the Result say so, and ships wait.

### Part C: the ships (waits on T10 and on the T5 check's passed rows)

10. Write `tools/ships/ships.json` cell by cell from the T5 and T10 checks, each cell marked `sourced`, `inferred`, `weak` or `none` with its claim number, and `tools/ships/check.mjs` for its shape. Kinds of evidence stay apart in the file: found (a hull, a wreck, a measured remain), painted on Thera (at most grade B), painted or found elsewhere or later (grade C).
11. Build in `source/src/` only what has a `sourced` or `inferred` cell. As the T5 check stands, that is a plain hull of the painted type, its length a parameter and a liberty (**(leaning, O-new 2)** the 10–24 m range, with 33.75 m built and measured as the other option), its beam by the checked ratio. **The check passes too little for anything more:** no colour, ornament, cabin size, sail, rigging detail, anchor or small boat is built unless the T10 check passes it. Say so in the record, plainly.
12. **(leaning, O-new 3)** The layer of a ship: Inferred for a hull type the checks pass at grade B, Imagined for anything known only from a painting's detail. Read D31 and D38 for what each layer admits and build the layer as a field of `tools/ships/ships.json`, tried at both settings.
13. **(leaning, O-new 4)** How many ships and where: no source counts Akrotiri's ships (the painted fleet of 14 is a painting of a fleet). The leaning is few, drawn up on the shore Part B built, every number and place a field of `tools/ships/ships.json` and a liberty.
14. Ships are empty and still: nothing in `source/src/` moves one, and nothing suggests a crew.

### Part D: harbour works, or a beach (may stop)

15. Build a quay, a slipway, a ship shed or a mooring in `source/src/` only if the T10 check passes one found on Thera, with its claim. If it passes none (its assumption T10-1 confirmed), the shore is a beach: its material and colour from T10 topic F if passed, otherwise one liberty recorded in `docs/shore/README.md`.
16. If Part D stops, the shore of Part B keeps the ground's own finish and `docs/shore/README.md` says why.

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

- **T10 is not run.** Everything in Parts B to D is written against a check that does not exist.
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
- `git diff --stat main` lists only paths under "You may change".
- All of Chad's choices are on one chooser page with pick buttons and a note box whose answer a session can read (`db_list` on its answers), with every option built and measured.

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
(To be filled in after the review by another maker's model, the integrator's check, and Chad's look.)
