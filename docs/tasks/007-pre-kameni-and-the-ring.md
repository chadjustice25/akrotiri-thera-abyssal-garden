# 007-pre-kameni-and-the-ring: redraw the island in the bay, so that the ring can hold more land
**Status:** merged · **Branch:** `task/007-pre-kameni-and-the-ring`

Written on 2026-12-03 by the integrator, after Chad decided that Pre-Kameni is to be redrawn together with the restored ring (D57). It needs no new research. Two questions about it are open (O29): the order is written to their leanings, which are marked **(leaning)** below, and Chad may change them before he starts the session.

```harness-spec
{
 "spec_version": 1,
 "id": "007-pre-kameni-and-the-ring",
 "family": "code",
 "task_type": "procedural-world",
 "status": "merged",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/007-pre-kameni-and-the-ring",
 "owns": [
  "index.html",
  "source/src/",
  "tools/terrain/",
  "tools/town/",
  "docs/terrain/",
  "docs/town/",
  ".gitignore"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/layers/",
  "docs/opening-page/",
  "source/template.html",
  "source/build.mjs",
  "docs/ARCHITECTURE.md",
  "docs/DECISIONS.md",
  "docs/HISTORICAL_STANDARD.md",
  "docs/WORLD_CLOCK.md",
  "README.md",
  "AGENTS.md",
  "CLAUDE.md",
  "GEMINI.md",
  "HANDOFF.md",
  "LESSONS.md",
  "LICENSE",
  "akrotiri-frescoes-sources/",
  ".harness/project.json"
 ],
 "read_first": [
  "AGENTS.md",
  "HANDOFF.md",
  "LESSONS.md",
  "docs/DECISIONS.md",
  "docs/HISTORICAL_STANDARD.md",
  "docs/terrain/README.md",
  "docs/terrain/build-report.json",
  "docs/research/verification/T1.md",
  "docs/research/verification/T1b.md",
  "docs/research/verification/T1c.md",
  "docs/tasks/004-layers-and-time.md",
  "docs/town/README.md",
  "tools/terrain/edits.json",
  "tools/terrain/build.mjs",
  "tools/terrain/compare.mjs",
  "tools/town/build.mjs",
  "tools/town/shot.mjs",
  "source/src/world.js",
  "source/src/spike-island.js",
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

Work order 004 raised the land that the eruption destroyed (terrain edit E4) from 13.16 to 14.98 km³. Its source gives a range of 9.1 to 17.1 km³ and prefers 17.1. The order stopped at 14.98 because Pre-Kameni, the island in the bay (edit E7), fills the middle of the bay, and it was not allowed to move it.

This order redraws **Pre-Kameni, the bay round it and the ring's shore on the bay together**, so that the restored land comes as near to 17.1 km³ as the checked evidence allows. It is done in two steps, and the first can end the order:

- **Part A, measure the room.** No change to the page. A table of what fits.
- **Part B, build it**, if Part A finds enough room (the threshold is below).

**The evidence sets the limits, not the target.** 17.1 km³ is where to aim. A shape the sources do not support is not a way to reach it. Stopping short with the reason written down is a good result.

## Decisions this order rests on

| | |
|---|---|
| D11, D17 | One self-contained page, nothing loaded at run time, 256 kB. The page is 181,122 bytes today |
| D14, D39 | Build work runs on Claude Fable 5.2, effort high, in its own session and worktree |
| D28 | How grades are read for claims about the land |
| D29 | E4 is to add at least 14.4 km³, and towards 17.1 km³ as far as the sourced outline of the bay and the 260 m rim allow. Work order 004 reached 14.98 |
| D57 | Pre-Kameni is redrawn together with E4, in this order, before the plant order (005) |
| O29 | **(leaning)** Pre-Kameni keeps its volume of 2.4 km³. And the land is rebuilt only if Part A finds room for 15.5 km³ or more |

## Read first
- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. The lessons of work orders 001 and 002 are about this kind of work: every figure a parameter, nothing read by eye off a picture, and print what the tool decided.
- `docs/DECISIONS.md`: the decisions in the table above. `docs/HISTORICAL_STANDARD.md`, §3 and §6: how a claim about the land is graded, and the liberties table that T-L2, T-L3 and T-L5 belong to.
- `docs/terrain/README.md`: how the island is built, edit by edit. Read the rows and notes for **E4, E5, E6 and E7**, and liberties **T-L2, T-L3 and T-L5**. The note "E4, enlarged by work order 004" says what was tried and why it stopped.
- `docs/terrain/build-report.json`: today's figures (E4 14.98 km³; the bay 38.37 km²; Pre-Kameni 2.40 km³, 230.9 m, 16.31 km²).
- `docs/research/verification/T1.md` with its addendum of 2026-11-18, `docs/research/verification/T1b.md` with its corrections, and `docs/research/verification/T1c.md`: the checked claims below. **Build from the checks, not from the reports.**
- `docs/tasks/004-layers-and-time.md`, Part A and its Result: the method this order continues.
- `tools/terrain/edits.json` and `tools/terrain/build.mjs`: the parameters and the build with its guards. `tools/terrain/compare.mjs`: it shows what a change moved and what it left alone.
- `tools/town/build.mjs` and `docs/town/README.md`: the town reads its ground from the terrain, so it is rebuilt after it. `tools/town/shot.mjs` takes a picture from any place, for the views this order compares.
- `source/src/world.js`: the viewpoints (keys 1 to 9). `source/src/spike-island.js`: work order 003's stand-in island, which is generated against the terrain.
- `checks/build.sh` (the gate) and `checks/views.mjs` (the views check). You may not change either.

### The checked claims this order builds from

| Claim | What it says | Grade | What it limits here |
|---|---|---|---|
| T1#14, with the addendum to `T1.md` | The destroyed ring: 9.1 to 17.1 km³, measured between the restored surface and today's surface, sea floor included. 17.1 is "the largest spatially possible": a rim at 260 m and the smallest caldera, with only the cliffs known to predate the eruption left untouched. A separate estimate from rock fragments is 14.4 ± 0.8 km³ | C | E4's volume, and how it is measured |
| T1b#51 | The rim at 260 m in the preferred reconstruction (200 m in the other) | C | The rim crest: 260 m and no higher |
| T1#19 | The old caldera wall is preserved in north Thera and at Fira harbour | B | The bay reaches south of Fira harbour |
| T1#20 | At Athinios the eruption's collapse exhumed an old cliff and shore | B | The bay stops north of Athinios |
| T1c#24 | The south, south-east and north-west cliffs of today's caldera are fresh; the north, north-east and east walls are older, with two generations from before the eruption | B | Which cliffs the new land may cover, and which it may not |
| T1c#26 | The old caldera lay over at least the northern half of today's | B | How far north the ring's shore may come: **read the check's row and say how you read "the northern half"** |
| T1b#46 | The bay was shallow, "no more than a few meters" (contested; liberty T-L3) | B, to verify | The bay stays a shallow lagoon; its depth is not changed here |
| T1#13, T1b#40 | Pre-Kameni: black glassy andesite, 2.2 to 2.5 km³ (2.2 preferred, as a minimum), from the rock fragments | B | **The dome's volume does not go below 2.2 km³** |
| T1#15 | A terrain model gives a low dome of 2.4 km³. No height or diameter is published | C | The value built today |
| T1#14, T1b#42 | In the same paper as the ring's range: Pre-Kameni 1.6 km³ with the 9.1 km³ ring and 3.0 km³ with the 17.1 km³ ring, "still small", about the size of today's two Kameni islands together | C | **A larger ring does not come with a smaller dome in the source** (see O29) |
| T1b#39 | The eruption's first vent was on Pre-Kameni, 1 to 2 km west of modern Fira | B | A point 1 to 2 km west of Fira lies on the dome |
| T1b#19 | The eruption's crater is in the north of the caldera, between Thera and Therasia; Pre-Kameni "must have stood there" | C | The dome is in the north of the bay |
| T1b correction 1 | A dome scaled from today's Kameni shield would stand 340 to 420 m above the sea, higher than the rim; the "low dome" reading is kept | — | The summit stays below 260 m (the build fails otherwise) |

## You may change
- `tools/terrain/` (edits **E4, E5 and E7 only**: their parameters, and the parts of the build and of the comparing tool that build, guard and compare them)
- `tools/town/` (to rebuild the town on the new ground; no change to its plan or rules)
- `source/src/` (the generated terrain and town data; work order 003's stand-in island, regenerated; a viewpoint only under the rule in Part B; nothing else)
- `index.html` (rebuilt from the source folder, never edited by hand)
- `docs/terrain/` and `docs/town/` (the records)
- `.gitignore`

Everything else belongs to the integrator. If this work shows that one of those files is wrong, say so in the Result.

## Build

### Part A: measure the room (no change to the page)

Answer one question with numbers: **how much more of today's caldera can be land, inside the limits in the table above?**

- **What may give way.** Three things can change, and a candidate may change any of them:
  1. **The ring's shore on the bay** (E4's `fromTheBay`, and with it the rim crest about 500 m inland): where it runs between the two ends that work order 004 already moved.
  2. **Pre-Kameni's place**: within the north of the bay (T1b#19), with a point 1 to 2 km west of Fira on it (T1b#39). The build already prints where those two points fall on the dome.
  3. **Pre-Kameni's outline and profile**: its axes, their direction, and how flat its top is, at **a volume of 2.4 km³ (leaning, O29)** and a summit below 260 m. No height or footprint is published (T1#15), so these are liberty T-L5 and free inside those two numbers. A steeper-sided dome with a flatter top covers less of the bay at the same volume; say where that stops looking like a "low dome".
- **What may not.**
  - The rim crest: 260 m along the restored arc, and no higher.
  - The bay on the Thera side still reaches south of the latitude of Fira harbour, and still ends north of Athinios. Today the margins are 1.0 km and 2.4 km. State both for every candidate.
  - No new land covers a cliff that T1c#24 calls older than the eruption (the north, north-east and east walls).
  - T1c#26, as you read it.
  - **Open water all the way round Pre-Kameni.** It was an island in a bay. State the narrowest water between the dome and any shore for every candidate (it is 709 m today, on the south: **wrong**, see the Result; the worker measured 186 m, off Skaros). Do not let it fall below 400 m **(leaning)**: less than that and the bay reads as a moat.
  - Edits E0 to E3, E6, E8 and E9 are not touched. The channel to the sea (E6) keeps its course.
  - The bay's depth stays 5 m.
- **Take no outline from a picture.** The source's own maps of its two reconstructions (Karátson et al. 2020, Fig. 10) would settle the shore, but a coordinate read by eye off a figure is not data (`LESSONS.md`, work order 002), and the figure's licence has not been checked. Do not trace it and do not type numbers off it. If you think tracing it by rule is what this needs, say so in the Result: it would be a research task with its own check.
- **The table.** At most five candidates, each a set of parameters that the build can run: E4's volume, land area and highest point; the bay's area and the open water in it; the two margins on the Thera side; the narrowest water round the dome; the dome's volume, summit, area and where the two vent points fall. Include today's build as the first row, and the candidate you recommend.
- **Then decide, by the threshold (leaning, O29):**
  - **If the recommended candidate holds 15.5 km³ or more**, go on to Part B with it.
  - **If nothing inside the limits reaches 15.5 km³**, stop here. Commit the table and the reasoning in `docs/terrain/README.md`, change nothing else, and report. A gain of less than half a cubic kilometre is not worth moving the land under a published page; that is Chad's call to change.

Part A changes no file the page is built from: run each candidate from a copy of the parameters outside the repository (`node tools/terrain/build.mjs --edits <file> --dump <grid>`, as the header of `tools/terrain/compare.mjs` shows). Commit it by itself.

### Part B: build it

- **Build the recommended candidate** as parameters in `tools/terrain/edits.json`. Every figure stays a parameter with its claim or its liberty beside it, as now.
- **The build's guards stay, and gain two.** It still fails outside 9.1 to 17.1 km³, if the bay leaks, if the dome touches land, if the summit reaches 260 m, or if the page's decoder does not give back the grid that was written. Add: it fails if the dome's volume is outside 2.2 to 3.0 km³, and if the narrowest water round the dome is under the limit used.
- **Nothing else moves.** Show with `tools/terrain/compare.mjs` that the model is the same outside E4's land, the bay and the dome. Extend the tool so that it sorts the bay and the dome apart. The packed data will re-round everywhere within its accuracy, as it did in work order 004: say by how much at the Akrotiri terrace.
- **Run the build twice** and show that it writes the same `terrain-data.js` both times.
- **Rebuild the town** (`node tools/town/build.mjs`) and say whether `town-data.js` came out byte for byte the same, as it did in work order 004. If it did not, say what moved and by how much.
- **Regenerate work order 003's stand-in island** against the new terrain, as work order 004 did, so that the development build still runs.
- **The viewpoints.** Keys 2 and 5 are about the bay and the dome ("The north bay and Pre-Kameni from the ring rim"; "Sea level inside the bay"), and 3 and 4 show them from afar. Change a viewpoint only if the new land or the moved dome leaves it under ground, inside the dome, or looking at nothing it was made to show. Keep its subject and its name. Say which you changed and why.
- **The layers and the date are not touched.** The Found layer draws the land in its plain tone whatever its shape. Check one picture of view 3 in Found.
- **Look at the pictures.** Take the nine views again (`cd source && npm run views`) and look at views 2, 3, 4 and 5 beside the ones from before. Look for: a dome that reads as a low island and not as a plug or a table; a shore without a step or a seam where the new land meets the old; gullies that reach the new shore; water all the way round.
- **The record.** Update `docs/terrain/README.md`: the rows for E4, E5 and E7, a note like the one for work order 004 (what changed, the volume after each change, what limits it, why it stops where it does), and liberties T-L2, T-L3 and T-L5 where their wording changed. Update `docs/terrain/build-report.json` and `docs/town/README.md` (its table of views, and anything about the ground under the town that moved).
- **Publish the nine pictures to Thera Views** (<https://claude.ai/artifact/EAM2iAgZHr4toJ39qt9C9L>): the page first, then four or five pictures a call.

Commit Part B by itself, with the gate and the views check passing.

### One choice for Chad, if there is one

If two candidates inside the limits differ in a way a viewer would see (for example, a dome moved north against a dome made steeper where it stands), put that one choice to Chad:

- One page in a new private artifact named **Thera Pre-Kameni 007**: the choice defined in one sentence, at most three options side by side, each with its volume, its drawback and the claim that limits it, and your recommendation. **Six pictures at most.**
- Build your recommendation, so that the order is finished whether or not Chad changes it.
- If only one candidate is defensible, publish no page and say so.

## Measure

Every time is this Mac's. Take the baseline in the same run.

- E4's added volume, land area and highest point, before and after.
- The bay's area and open water; the two margins on the Thera side; the narrowest water round the dome.
- Pre-Kameni's volume, summit, area, and where the two vent points fall.
- The page's size before and after (`cd source && npm run size`). Work order 004's Part A added 1,384 bytes; **if this adds more than 3 kB, stop and report**.
- The frame rate at the nine views (`node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`).

## Known gaps

- **No outline or height of Pre-Kameni is published**, and no outline of the bay. Both stay liberties (T-L3, T-L5) whatever this order draws.
- **The source's own maps have not been traced**, and may not be here (Part A).
- **The dome's volume and the ring's volume come paired in the source** (T1#14, T1b#42): 3.0 km³ with 17.1. This order builds 2.4 km³ by the leaning of O29. If Chad chooses to follow the pairing, there is less room, not more.
- **Nobody but Claude will have looked at the pictures** when the order ends. Say so.
- **No iPad.**

## Done when
- Part A is committed by itself: `docs/terrain/README.md` has the table of candidates, and `git show --stat` for that commit lists no file under `source/` or `tools/`, and not `index.html`.
- Either the order stopped there with its reason (nothing reached 15.5 km³; `git log --oneline main..HEAD` then shows that one commit), or all of the following hold.
- `node tools/terrain/build.mjs` reports E4's added volume, at 15.5 km³ or more, and writes the same `source/src/terrain-data.js` twice (compare the two files' checksums).
- `node tools/terrain/compare.mjs` on the grids before and after exits 0: the model moved only in E4's land, the bay and the dome.
- `node tools/town/build.mjs` has been run, and the Result says whether `source/src/town-data.js` changed.
- `checks/build.sh` prints PASS, and `cd source && npm run size` shows the page under 256 kB with what the change added.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS, and its pictures are published to Thera Views.
- `cd source && npm run build:dev` builds a `dev.html` in which work order 003's two remaining prototypes still run (key `P`).
- `docs/terrain/README.md`, `docs/terrain/build-report.json` and `docs/town/README.md` are complete (`git status` shows nothing uncommitted).
- Everything is committed on `task/007-pre-kameni-and-the-ring` (`git log --oneline main..HEAD`). Nothing is pushed or merged.
- The final report gives the Result: the table, what was built, every liberty whose wording changed, and who looked at what (`AGENTS.md` §6). The integrator pastes it into this file.

If a part cannot be done inside its limits, **stop and report** instead of working around it.

## Out of scope

- Any terrain edit but E4, E5 and E7. The sea level, the deposits, the channel, the Akrotiri terrace and the summits stay as they are.
- The bay's depth, and the old shore and harbour (liberty T-L14; a later order with its own research).
- The town's plan, its rules and its look.
- The layers, the date, the opening page and the menu.
- Plants (work order 005) and anything that grows.
- Buildings, paths or anything else on Pre-Kameni: no source supports them (the gap noted in `T1b.md`).
- Tracing the source's figures.
- A cliff form for the restored southern wall (noted by work order 001; its own order).

## Result
Carried out on 2026-12-03 by the worker's session (Claude Fable 5.2, effort high) in `~/Developer/akrotiri-thera-007`, on `task/007-pre-kameni-and-the-ring`. What follows is the worker's report, then what the integrator checked on 2026-12-06.

**Part A** is commit `5469699` (`docs/terrain/README.md` only). It measured five candidates:

| | 0. Before | 1. Dome moved, shore by rule | **2. Same profile, 245 m (built)** | 3. Flatter top | 4. Table |
|---|--:|--:|--:|--:|--:|
| E4 adds, km³ | 14.98 | 15.36 | **15.59** | 15.78 | 15.98 |
| Restored land, km² | 47.12 | 48.71 | 49.63 | 50.45 | 51.48 |
| Highest restored point, m | 260 | 260 | 260 | 260 | 260 |
| Bay with island, km² | 38.37 | 36.78 | 35.86 | 35.03 | 34.00 |
| Bay as share of today's caldera | 56.7% | 54.3% | 53.0% | 51.8% | 50.2% |
| Open water, km² | 22.06 | 20.60 | 20.60 | 21.26 | 21.27 |
| Narrowest water round the dome, m | 186 | 400 | 407 | 416 | 426 |
| Dome summit, m | 230.9 | 231.4 | 245.0 | 246.8 | 250.1 |
| Dome area, km² | 16.31 | 16.17 | 15.26 | 13.77 | 12.73 |

In every row the dome holds 2.40 km³, and the bay ends 0.96 km south of Fira's latitude and 2.44 km north of Athinios.

**Part B** is commit `fde7b9b`. It builds row 2:
- **Pre-Kameni:** moved 450 m north-north-west, 1 km² smaller, 245 m high (231 before), same profile and volume.
- **Shore:** drawn by rule round the dome's south end, no further north than the middle of today's caldera. A new tool, `tools/terrain/shore.mjs`, draws it and checks that `tools/terrain/edits.json` holds what the rule draws.
- **Guards added:** the build fails on a dome outside 2.2–3.0 km³ or on water under 400 m, as ordered. The worker added two the order did not ask for: no point 1–2 km west of Fira on the island, and a bay under half of today's caldera.
- **Nothing else moved:** `compare.mjs` exits 0, and the build writes the same `terrain-data.js` twice.
- **Town:** `source/src/town-data.js` is byte-identical. Its report shows ground heights moved by 0.2 m at most, from repacking.
- **Page:** 404 bytes smaller than before, by the worker's count.
- **Checks:** the gate passes. The views check passes with all nine views at 60 fps and 100% resolution, the same as before.
- **Development build:** it builds, and work order 003's two prototypes run with key `P`.
- **Viewpoint 2** was left looking at bare ground behind the new rim, so the worker moved it onto the new rim under the order's rule (same subject and name). Viewpoints 3, 4 and 5 are unchanged.
- **Liberties whose wording changed** (`docs/terrain/README.md`): T-L2 (the rule that draws the shore round Pre-Kameni), T-L3 (the shore's middle moved north, and how T1c#26 is read), T-L5 (the island's place, its height of 245 m, and the 400 m of water as a choice).
- **Who looked (the worker's words):** Claude (Fable 5.2) looked at views 2–5 before and after, at view 3 in Found, and at the candidate pictures. The nine views are on Thera Views.

**What the worker found that the order did not expect:**
- **The order's "709 m" was wrong.** The old land had only 186 m of water, off the Skaros headland, so it already broke the 400 m limit, and every candidate had to move the dome. How the order's writer (the integrator) got 709 m is not recorded.
- **17.1 km³ is not reachable inside the order's limits.** The land stops near 16.0 km³. The worker read T1c#26 as "no new land north of the middle of today's caldera, and the bay stays at least half of it". That reading is the worker's, and it is written down as part of liberty T-L3.
- **The first vent is met only narrowly.** The island now covers just the stretch from 1.85 to 2.0 km west of Fira (from 1.45 km before). That is the price of the 400 m of water at Skaros.
- **The build does not run the shore check itself.** After a change to the dome or the rule, run `node tools/terrain/shore.mjs --check`.

**The one choice, the dome's profile.** The worker published a chooser, Thera Pre-Kameni 007 (<https://claude.ai/artifact/GfojK5BgCb2DU8miDAHPWQ>): A, rounded as before (built, 15.59 km³); B, a flatter top with a shoulder (15.78 km³, with a new liberty about the shape); C, a table (15.98 km³, which the worker judged no longer a "low dome"). Chad chose A (D59).

**What the integrator checked on 2026-12-06**, in the worker's folder at `fde7b9b`, on this Mac:
- Part A's commit lists `docs/terrain/README.md` and nothing else.
- `node tools/terrain/build.mjs --dump` twice gave the same grid; the full build left `terrain-data.js` and `build-report.json` as committed. It reports 15.59 km³ added, a dome of 2.40 km³ with its summit at 245 m, 407 m of water at the narrowest, and a bay of 35.86 km².
- `node tools/terrain/compare.mjs` against the land of `main` exits 0. Outside E4's land, the island and the bay floor beside the shore, the model is the same in every cell; as packed, other land differs by 0.45 m (rms) and 6.25 m at most, and the terrace under the town by 0.23 m (rms) and 1.25 m at most, which is the packing re-rounding.
- `node tools/terrain/shore.mjs --check` passes. `node tools/town/build.mjs` changes nothing.
- `checks/build.sh` passes. The page is 180,717 bytes by `wc -c` (181,122 before: 405 fewer).
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` passes: nine views at 60 fps and 100% resolution, GPU time 4.3 to 12.3 ms.
- **Looked at, by the integrator (Claude Fable 5.2):** views 2 and 3 of that run. The dark dome stands in pale water with land all round the bay; from high in the south (view 3) the dome fills most of the bay, and the water on its far side is hidden behind it.
- **Brought up to date by the integrator:** `docs/spike/island-report.json`, which the order kept the worker out of (regenerated with `node tools/terrain/build.mjs --second`; the stand-in island's file was already current), and the three liberties in `docs/HISTORICAL_STANDARD.md` §6.
- Not re-checked by the integrator: the development build's two prototypes (key `P`).

## Review
Written by the integrator on 2026-12-06, before the land was published, and completed on 2026-12-07.

- **Chad's choice:** A, the rounded dome that is built (D59). He answered the chooser on 2026-12-03 with "Yes, I did not realize it was such an easy answer"; the worker took that as A and said so to him, and he did not correct it.
- **What Chad looked at:** the chooser's six pictures. Nobody is on record as having told him the nine views were on Thera Views, or as having heard that he looked at them. No reading on an iPad or a phone.
- **The order's aim was not reached and cannot be inside its limits:** 15.59 km³ of a preferred 17.1. The record says so (`docs/terrain/README.md`), and names what would change it: tracing the source's own map (Karátson et al. 2020, Fig. 10B), a research task with its own check.
- **Two things in the land rest on the worker's reading, not on a checked claim,** and are written down as liberties: how "at least the northern half" (T1c#26) is drawn, and the 400 m of water (D58).
- **The chooser could not take an answer.** Chad had to come back to the terminal, and asked that future choosers take his answer in the page (`HANDOFF.md`, "Choosers").
- **The integrator did not know the order had finished.** The worker reported to Chad in its own session on 2026-12-03, and on 2026-12-06 Chad and the integrator both took it to be still running (`LESSONS.md`).
- **Merged into the integrator's branch on 2026-12-06** (`task/004-layers-and-time`). **Published by Chad's push:** he reported it on 2026-12-07 ("Step 1 completed"), and GitHub's `main` read `9ca015d` that day, as did the Mac's `main`.
