# 021-the-shore-and-the-ships: where the sea met the land below the town, and the ships that the evidence allows
**Status:** open · **Branch:** `task/021-the-shore-and-the-ships`

Written on 2026-12-11 by a Claude Fable 5.2 agent. Read by the integrator on 2026-12-17 and corrected from Chad's answers of that day: **D86** governs it (the ships' layers, the coast, the ships' size, number and state), with D71 (when it runs), D72 (the reviewer), D73 (no chooser) and D74 (pausing). Its code map and its reading of the checks are an agent's claims: the worker checks each against the code and the files before relying on it.

**Corrected again on 2026-12-26 from the checked research.** Lane T10 is run and checked (`docs/research/verification/T10.md`). **What it changes:** no source measures where the old shore ran, and no harbour work has been found, so **the coast stays where it is (D86)**. A second drawing of the shore exists and disagrees with the first. A small boat now has a checked size. **Part A can start in its turn. Part B changes only the records. Part C can follow: Chad answered O-new 1 and 2 with yes on 2026-12-26 (D98).** The section "What the T10 check settled" is the reading to build from.

**What it waited for is done.** T10 ran on Astra 6.3 (D93). Its report is `docs/research/astra/T10_Astra.md`, **read only through the check, whose corrections win.** The check confirmed 58 of the report's 100 rows, regraded one, and could not check 41. **A row marked "could not check" may not be used** (law 6). Where each part stands:

| Part | Stands | Why |
|---|---|---|
| A, measuring the coast | can start in its turn (D71) | It needs no answer from Chad and changes no byte of the page |
| B, the shore below the town | **no change to the land;** the records are corrected | No core, survey or cliff fixes the old waterline (T10 §4: "No measured tie from a wall to an ancient waterline was found"), and D86 moves the coast only at a measured point |
| C, the ships | **can follow Parts A and B (D98):** a few ships on a low beach of the present coast, and small boats beside them | Sizes are passed at grade C. The shore they were to be drawn up on is not measured |
| D, harbour works or a beach | **no harbour work is built** | None has been found on Thera (T10-1). The beach goes with Part C |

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
  "docs/research/verification/T10.md",
  "docs/research/astra/T10_Astra.md",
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

The island has no harbour and no ship, and its coast below the town is today's, moved only by the sea level (liberty T-L14: "The pre-eruption coast is not known, and the harbour has not been found"). The town's record keeps a disagreement "for the harbour order" (`docs/town/README.md` §3). Two published drawings put the old shore near the excavated walls: one about 35–55 m south of them (T2b#61, T10#1, #79), the other about 44–86 m south (T10#2 and T10 §3). Both are grade C and they do not agree. The page's coast lies, by that record, about 350 m south. D19 left the harbour to a later order. This is that order.

1. **Measure first.** Where the page's coast lies round the town today, how the sketch differs, and what each candidate shore would move. No byte of the page changes.
2. **The shore below the town stays where it is,** because no checked source measures it (D86). The records say so, and name what would change it.
3. **Ships, only as far as the evidence goes:** what is found, kept apart from what is only painted ("shown is not present", historical law 2). **D86 sets their layers:** a ship's hull and size, in the form all the sources share, go in **Inferred**; what only the Ship Fresco shows (D86 names its festive decoration, cabins and banners) goes in **Imagined** only. D86 is a reading of D31, which puts "things known only from paintings" in the third layer: a ship is not known only from paintings, but its decoration is.
4. **No harbour work, because none has been found** (T10-1). Where boats are drawn up, the ground is a beach, written down as a liberty.

**The evidence sets the limits.** The T10 check passes no shore better than a drawing, so the coast stays where it is (D86: the coast moves only where a point is measured) and the record says why. A short honest order is a good result. Nothing in this order is filled in from a worker's own knowledge of the Bronze Age.

**No ship moves under sail or oar, and none carries a crew,** until the order for people (019, a draft) is settled and merged; no person is shown before the archaeologists of the excavation have commented on the work (D84). A ship in this order is empty and drawn up on the shore (D86). The painting also shows two boats afloat, each with one person aboard (T10#71, B). They are not built, with or without the person: an empty boat afloat needs a mooring, and nothing found shows one.

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. Then `docs/DECISIONS.md` (the decisions listed below), `docs/HISTORICAL_STANDARD.md` (the six laws, §3 and §6) and `docs/STANDARDS_AUDIT.md` (its summary and §5). `docs/ARCHITECTURE.md`: the sections on layers, years and speed.
- The land: `docs/terrain/README.md`, `docs/terrain/build-report.json`, `tools/terrain/edits.json`, `tools/terrain/build.mjs`, `tools/terrain/shore.mjs`, `tools/terrain/compare.mjs` and `tools/terrain/lib.mjs`. `docs/tasks/007-pre-kameni-and-the-ring.md` with its Result is the model for measuring before building.
- The town: `docs/town/README.md` (§3 above all), `tools/town/build.mjs`, `tools/town/town.json`, `tools/town/traced.json`, and `tools/town/shot.mjs` for pictures from any place.
- The page: `source/template.html`, `source/build.mjs` (its list of files, line 17), `source/src/main.js`, `source/src/shaders.js` and `source/src/world.js`. How a lane pauses and resumes: `docs/tasks/README.md`. The checks, which this order may not change: `checks/build.sh` and `checks/views.mjs`.
- The research: `docs/research/verification/T10.md` **whole** (it corrects `docs/research/astra/T10_Astra.md`), and the checks `docs/research/verification/T5.md`, `docs/research/verification/T2b.md`, `docs/research/verification/T1c.md` and `docs/research/verification/T1.md`.
- **What is already checked, and what it passes** (read the rows themselves; these are an agent's summaries):
  - **The shore.** T2b#60 (grade C): a map after Palyvou with a present and an "indicative prehistoric" coastline. T2b#61 (grade C, partly confirmed): the check's own measurements from that map are 36–43 m south, 12–15 m west and 25–29 m east of the walls, widened in its corrections to south 35–55 m, west 10–40 m, east 25–50 m, with a tongue of land about 120–200 m wide. T2b#58 (grade B): Xeste 3 and Xeste 4 "a short distance from the coast". **T10 adds a second drawing** (Morgan 2007, fig. 14.3; T10#2, C). Measured by the check, its coast is about 55 m at the nearest from the south-west buildings and about 44 m from the south-east ones, and 46–86 m straight south (T10 §3). Neither drawing is a survey.
  - **The harbour's place.** T1#36, T1#37: not found. T1c#17 (grade B/C): the better harbour south of the site, with a possible buried former cliff. T1c#34 (grade C, a conditional argument): the embayment between Mesovouna and Mavro Rachidi. T1c#16 (grade B): no bay at Potamos; one scholar still places an eastern harbour there (T1c correction 4). T1c#13 (grade B): about 1 m of black marine sand in the earlier Mavro Rachidi cores, with no elevations. T10 agrees and leaves the harbour unplaced: between Mavro Rachidi and Mesovouna (T10#73, #94, C); to the south-east, on a stretch of some 700 m between Mavro Rachidi and Potamos (T10#3, #28, C); a second harbour at Potamos (T10#8, C), where the survey found "no evidence of a former bay" (T10#10, B).
  - **Sea level.** T1#51, T1#52, T1c#37 (grade C): 3.60 ± 0.20 m below today's, against "less than 0.5 m"; neither is measured on Santorini (T-L13, edit E1). T10 found nothing better (T10#23 to #25, C; T10-4), so E1 is not touched. Marinatos wrote that the southern shore "has been lightly submerged" (T10 §4, C); he gives no figure.
  - **Ships** (`docs/research/verification/T5.md`, verdict and "Gaps"): "as grade-B hull types with grade-C dimensions". Length about 10–24 m (9.7–23.6 m, Guttandin, Panagiotopoulos and Plath 2010, no method stated) up to 33.75 m (Marinatos 1974); beam about 1/5 to 1/6.5 of the length (Gillmer 1978, scaled). The painted fleet is 14 craft: 7 large ships with cabins, 6 canoes and 1 rowed craft with a canopy. T10 adds one ship's figures as a set: 24.0 m between the hull's ends, 16.2 m at the waterline, 5.0 m at the widest, 4.2 m wide at the waterline, 1.0 m of draught (Gillmer 1989, T10#95, #96, C). So the beam runs from 1/4.8 to 1/6.5 of the length. T10 also gives a small boat (below). **Not passed:** a ship-by-ship count of paddlers, hull colours, sail colour or cloth, the hull's full depth or freeboard, cabin sizes. **Could not be checked, so not used:** the eight Heidelberg hulls one by one (T10#86 to #90) and every crew count of T10#47 to #55.
  - **Hull form from things other than the Theran paintings.** D86's reason, as corrected there, rests on seals (T5#18, #37 and #40) and a silver model found in Egypt (T5#41, B; seen again at T10#45, C). No checked row has a clay or lead ship model. No Aegean hull of the period has been found (T10-5; T10#45), so the hull's form rests on images and on one older boat from the mainland (T10#44). The lane names, for every Inferred cell, the T5 or T10 row it rests on, and writes down any part of D86's reason that no checked row bears out.
- **Decisions:** D19 (the harbour waits), D22 (the town is placed to within about 10 m), D26 (Theran art is grade B, art from elsewhere C), D31 and D38 (what each layer holds), D37 (the years run through the end), D57 to D59 (work order 007, the model for measuring first), D62 (the look), D71 (the order the drafts run in), D72 (the reviewer), D73 (choosers only where pictures decide), D74 (pausing), D84 (no person before the excavation has commented), **D86 (this order's choices)**.
- **Liberties:** T-L6, T-L13, T-L14 and A-L14 in `docs/HISTORICAL_STANDARD.md` §6.

### What the T10 check settled

Read on 2026-12-26 from `docs/research/verification/T10.md`. Check each cell against it before copying it.

**Every measurement near the old shore, against what a shore needs: a place, a height and a date**

| What was measured | Grade | What it lacks | Does it move the coast? |
|---|---|---|---|
| Black marine sand, about 1 m, under the ash and over the ignimbrite, in earlier cores in the Mavro Rachidi valley (T10#14, T1c#13) | B | height, date, and the places of those cores. It is the sequence the project *expected* in 2025 | no. **It is the best lead:** sand under the ash points to sea or beach there before the eruption (INFERENCE) |
| Two borings of September 2025, about 200 and 130 m from today's shore (T10#13, T1c#14) | B | the results: dates are promised and none is published (T10 §4) | no |
| Lava about 25 m down in the same valley (T10#9) | A | it is the depth of old rock, not of a shore (T1 correction 1) | no |
| A cliff buried south of the town (T10#12) | C | everything: "Maybe there existed a former cliff" | no |
| No sign of a bay at Potamos (T10#10, T1c#16) | B | — | no. It is a reason to cut no bay there |
| Rock at 15 shafts under the shelter, 17.25 to 23.70 m above today's sea (T10#20) | A | it stops at the shelter's edge | no. It shows land, not sea, under the whole excavation |
| Contours of the rock, 25 in the north to 9 in the south-east (Doumas 2013, fig. 2; T10 §4) | B, INFERENCE that they are metres above the sea | it stops at the shelter's edge | no. The same |

**What can be built of ships and boats**

| | Size | Form | Not sourced: a liberty, or left out |
|---|---|---|---|
| Ship | 10–24 m long (D86; T5#4, T10#58, C); beam 1/4.8 to 1/6.5 of it (T5#7, T10#96, C) | long; its two ends rise unequally (T5#20, B, painted); no ribs (T5#18, C) | the hull's full depth, its timber and its colour |
| Small boat (only if O-new 2 is yes) | 5.5–6 m long, 1 m wide or a little more, shell 2 cm thick (T10#44, C) | a hollowed trunk opened out (T10#46, C). It is a boat from Mitrou on the mainland, c. 1900 BCE, about 270 years before 1628 BCE. The painting's smallest craft "perhaps" were such boats (T10#97, C) | its full depth and its colour. The wood at Mitrou was probably oak (T10#46); Thera's is not known |

**Drawn up on the shore:** the painting shows three small boats partly pulled up (T10#71, T5#23; B, painted). **No checked row shows a large ship drawn up on Thera.** So a drawn-up ship of 10–24 m is D86's liberty, and is written down as one.

**Found, and not drawn: the anchor stone.** A holed black stone about 60 cm long, 65 kg, comes from the "town square of Akrotiri" (T10#27, B). Two more from Complex Delta are lost. It is the first anchor on this project's record. It was found in the town and not on the shore, its width is not given, and which square is not said. It goes in `tools/ships/ships.json` as found, and no ship carries it.

### The code map (claims: check each before relying on it)

- **The terrain grid is 640 cells of 40 m** (`grid` in `tools/terrain/edits.json`). The distances in the two drawings (T2b#61, T10 §3) are about one cell, and two at most. A shore placed to tens of metres cannot be held by that grid alone: find what finer ground the page draws round the town (edit E8's terrace, `site` at about (−135, 5937), `radiusMetres` 330) and whether a coast can be drawn finer than a cell there.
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

1. Write `tools/terrain/coast.mjs`. From the built terrain it prints, along at least sixteen directions from the centre of `edge` in `tools/town/traced.json`, the distance from the excavated walls to the page's shoreline at E1's sea level, and the same with the sea level at the other estimate (under 0.5 m). For each point of the shore it also prints the height of the ground 40 m and 80 m inland, because a boat can be drawn up only where the shore is low. Give each present value in `docs/shore/README.md` with the command that measured it.
2. In `docs/shore/README.md`, set the page's distances beside T2b#61's (south 35–55 m, west 10–40 m, east 25–50 m), beside T10 §3's (44–86 m south), and beside today's shore as the T2b check gives it (198–220 m from the shelter's roof, T2b#27). Say that the first drawing, scaled the same way, puts *today's* shore only 133–156 m off (T2b#61), so its distances may be too short. Say which of the record's figures (the "about 350 m" of `docs/town/README.md` §3) the measurement bears out.
3. Write candidate shores as separate edits files under `tools/terrain/` (none of them `edits.json`): the coast as it is, the shore of each of the two drawings, and the embayment between Mesovouna and Mavro Rachidi. None at Potamos (T10#10 bears out T1c#16). None for a measured point, because the check passes none. **None of them is built:** they show what is at stake if a core is published. For each, with `--dump` and `tools/terrain/compare.mjs`, report: cells that change between land and sea, the land's volume moved, whether E8's terrace or ridge is cut, how many of the town's buildings by rule would stand in water, and what viewpoints 1 to 9 would see of it.
4. Say in `docs/shore/README.md` whether the 40 m grid can hold each candidate, and what it would take if it cannot.
5. Commit Part A by path. At this commit `git status` and `git diff main --stat` show that `index.html`, `source/src/` and `tools/terrain/edits.json` are unchanged.

### Part B: the shore below the town (records only)

6. **The land is not changed, and `tools/terrain/edits.json` is not touched. Decided (D86): the coast moves only where a point is measured** (a core, a survey, a buried cliff: grade A or B), and only as far as that point carries it. The T10 check passes no such point (the table above). A shore that rests on a drawing alone (grade C) is not built. **What would reopen this:** the dates and heights of the Mavro Rachidi cores (T10#13). Before starting, ask the integrator whether they have been published since 2026-12-26.
7. The town (`tools/town/town.json`) is not rebuilt, because the ground under it does not change.
8. Correct `docs/town/README.md` §3 (its table "Beyond the edge" and its last paragraph) and the line on the old shoreline in `docs/terrain/README.md`: two drawings and not one, their distances, that they disagree, and why the coast was not moved. The integrator corrects the reason for T-L14 in the standard.
9. **Parts C and D waited for O-new 1, which is answered yes (D98).** If the answer is no, they build nothing, `docs/shore/README.md` and the Result say so, and the page is left as it was. Commit Part B by path.

### Part C: the ships (O-new 1 and 2 answered yes, D98)

10. Write `tools/ships/ships.json` cell by cell from the T5 and T10 checks, each cell marked `sourced`, `inferred`, `weak` or `none` with its claim number, and `tools/ships/check.mjs` for its shape. Kinds of evidence stay apart in the file: found (a hull, a wreck, a measured remain), painted on Thera (at most grade B), painted or found elsewhere or later (grade C).
11. Build in `source/src/` only what has a `sourced` or `inferred` cell: a plain, bare hull, by the table "What can be built of ships and boats". **Decided (D86): ships are 10–24 m long** (T5#4, T10#58, C); each ship's length is a field and the choice of the range is a liberty. The lengths of about 33 m (T5#6, T10#56) are not built. A drawn-up hull shows its whole depth, and no source gives it. Only a draught of 1.0 m for a 24 m ship is checked (T10#96, C). So the depth is a liberty, and so are the timber's look and colour. **No mast is raised:** the painting shows some masts taken down (T5#11, B), and a sail would need a colour nobody gives. No oar, paddle or anchor is drawn.
12. **Decided (D86): the layer of each part of a ship.** The hull and its size, in the form all the sources share, are **Inferred**. What only the Ship Fresco shows (its festive decoration, cabins and banners) is **Imagined** only, and is built only as far as a checked row passes it (historical law 1). **None is built now.** The checks pass that the painted ships have a stern cabin (T5#17), a bowsprit with a figurehead (T5#14) and a stern fitting tied on with two lines (T5#15, T10#60), all grade B. They pass no size or colour for any of them. The painting's working ships lack the figureheads, and only the ships of the procession have the stern fitting. A plain ship on a beach is not in a procession. No checked row of T5 or T10 describes a banner. Each part's layer is a field of `tools/ships/ships.json`, with the D-number and the claim beside it. Read D31 and D38 for what each layer admits.
13. **Decided (D86): few ships, drawn up on the shore, and empty.** They stand where Chad's answer to O-new 1 puts them. No source counts Akrotiri's ships (the painted fleet of 14 is a painting of a fleet). How many and where is the lane's, inside "few": every number and place is a field of `tools/ships/ships.json`, and together they are one liberty with its reason. The reason says that the painting shows only small boats drawn up (T10#71). None is at anchor or afloat.
14. Ships are empty and still: nothing in `source/src/` moves one, and nothing suggests a crew. If the ships' data or drawing is a new file in `source/src/`, its name is added to `FILES` in `source/build.mjs` (line 17) and nothing else in that file changes. Commit Part C by path.

### Part D: harbour works, or a beach (may stop)

15. **No quay, slipway, ship shed or mooring is built** in `source/src/`. None has been found on Thera (T10-1). The quay and the shed that scholars name are read from paintings (T10#8, #28, C), and the slipways and sheds that are found are on Crete (T10#29, B, for Kommos). Where boats stand, the shore is a beach. Its colour is a liberty: dark sand, because the only shore sand on record near the town is black (T10#14, B, in one valley, undated). The painting's boats also lie on sand (T5#23, B).
16. If O-new 1 is no, the shore keeps the ground's own finish and `docs/shore/README.md` says why. Commit Part D by path.

### What a viewer sees (fill every cell in the record, from a scripted run)

| | Flying | On foot at the shore | Swimming to the beach |
|---|---|---|---|
| Found | | | |
| Inferred | | | |
| Imagined | | | |
| During a change of layer | | | |
| During a play of the dig | | | |

A walker must not be left inside a hull or under new water; say what stops them.

## Questions for Chad, in words (D73)

**Both are answered: yes and yes (Chad, 2026-12-26, D98).** Wherever this order says "if O-new 1 is no" or "only if O-new 2 is yes", read it by these answers.

- **O-new 1: may ships be drawn up on the coast as the page has it?** D86 wants a few on the shore, and moves the coast only at a measured point. T10 found no such point. *Yes* puts a few on a low beach of the present coast. The page goes on saying that no harbour has been found, and their place is written down as a liberty. *No* leaves the shore empty until a core is published. **The integrator's advice: yes.**
- **O-new 2: may small boats of 5.5–6 m stand beside them?** D86 allows ships of 10–24 m only. Small boats are the only craft the painting shows drawn up (T10#71, B). Their size comes from a boat found on the mainland (T10#44, C). They would go in Inferred, by D86's own reasoning, since the form is known not only from paintings. **The integrator's advice: yes.**

## Known gaps

- **41 of T10's 100 rows could not be checked** (paywalls and sites that refuse robots). None is used here. **Palyvou 2005** would settle six of them (T10#4, #5, #66 to #69): the streets and squares south of Xeste 3 and Xeste 4, and one view of the harbour. By the report's unchecked reading its shore is drawn and not surveyed, so the book alone would not move the coast.
- **D86's reason names clay and lead ship models;** no T5 row read by the corrector passes one (see "Read first"). If no checked row bears it out, the Inferred hull rests on the seals, the silver model and the paintings, and the record says so.
- The Mavro Rachidi cores, the best local test of the sea level, are not dated (HANDOFF; T-L13). The two of 2025 are not published: the university's page promises dates and gives none (T10#13, §4).
- No ship-by-ship count of paddlers is checked (T5 check, "Gaps"; T10-6, T10#47 to #55). Three modern studies give 21 or 23, all for the largest or best-kept ship (T10#56, #95, #97, C). No ship here is manned, so none is used.
- **The rock heights under the shelter (T10#20, A) have not been set against the page's ground** (liberty T-L6). That belongs to an order for the terrace, not to this one.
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
- Every decided choice of D86 is built as decided, with its D-number in `tools/ships/ships.json` and `node tools/ships/check.mjs` refusing a cell that breaks it: the coast moved only at a measured point, ships 10–24 m, few, drawn up and empty, the hull in Inferred and nothing that only the Ship Fresco shows. Small boats are there only if O-new 2 is yes. If O-new 1 is no, there is no ship and `index.html` is unchanged. No chooser page is built (D73).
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
