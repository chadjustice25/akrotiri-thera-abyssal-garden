# 023-the-southern-cliff-and-the-ridge: the restored southern wall as a cliff, and the fall at Xeste 4
**Status:** open · **Branch:** `task/023-the-southern-cliff-and-the-ridge`

Written on 2026-12-11 by a Claude Fable 5.2 agent, in a few minutes, from the terrain's record, its edits file and a search of the checks; it ran nothing. Read by the integrator on 2026-12-17 and corrected from Chad's answers of that day: **D88** governs it, with D71 (when it runs), D72 (the reviewer), D73 (its chooser stays, because pictures decide) and D74 (pausing). Its map of the code is an agent's claim, for the worker to check.

**D88: nothing in this order is decided until its chooser shows the pictures.** The pictures do not exist yet: the lane makes them in Part A. So its choices stay leanings, marked **(leaning)**, and its questions stay "O-new" until Chad answers them on the chooser. **This order waits for Chad** between Part A and Part B. Beside the order's leaning on the ring's volume stands the integrator's advice, to hold it at 15.59 km³ within 0.05 (D88, by D58's reasoning); both go on the chooser.

**When it runs (D71, D88).** Builds run one at a time, because each rebuilds `index.html`. 023 runs after 013 and 014 (D88), and in D71's sequence it is the last of the builds: 010, 011, 012, 013, 014, 022, 017, 015, the painted plants, 018's year control, **023**. It starts from the integrator's branch with every one of those merged.

It runs as **Lane 023** on Claude Fable 5.2 at effort high (D14), and its branch is reviewed by another maker's model, **Astra 6.3 at effort high**, before the integrator checks it (D72). The lane follows "Pausing and resuming" in `docs/tasks/README.md` (D74); its checkpoint file is `.harness/notes/lane-023-checkpoint.md` in its worktree (that folder is ignored by git, so the file stays on disk and is not committed). While it waits for Chad's answers after Part A, the checkpoint says so and names the chooser's address.

**The record is thin, and the order says where.** No checked claim in hand gives the slope, the height of the face or the look of the ring's lost southern wall, and the excavator's "sheer eastward slope" at Xeste 4 comes with no height and no gradient. So Part A measures and lays out candidates, each form is a liberty, and Part B builds only what Chad picks. If Part A finds that no candidate fits inside the limits below, the order stops there, as work order 007 was allowed to.

```harness-spec
{
 "spec_version": 1,
 "id": "023-the-southern-cliff-and-the-ridge",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/023-the-southern-cliff-and-the-ridge",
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
  "docs/opening-page/",
  "docs/layers/",
  "docs/plants/",
  "tools/plants/",
  "source/template.html",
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
  "docs/research/verification/T1.md",
  "docs/research/verification/T1b.md",
  "docs/research/verification/T1c.md",
  "docs/research/verification/T2b.md",
  "docs/tasks/001-terrain-and-sea.md",
  "docs/tasks/007-pre-kameni-and-the-ring.md",
  "tools/terrain/edits.json",
  "tools/terrain/build.mjs",
  "tools/terrain/compare.mjs",
  "tools/terrain/shore.mjs",
  "tools/terrain/lib.mjs",
  "tools/town/build.mjs",
  "tools/town/town.json",
  "tools/town/shot.mjs",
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

Two faults of the land are named in the records and owned by no order.

- **The restored southern wall.** The terrain's record lists under "Known weaknesses": "The restored southern wall is a slope with gullies, not a cliff like the surviving walls." Work order 001 noted it, and work order 007 left it: under what it did not take, the record has "A steeper inner wall for the ring (E4's `wallWidthMetres`; the order names the shore, not the wall)".
- **The fall at Xeste 4.** The town's record, §9: "The ridge is gentle where the excavator describes a sheer fall at Xeste 4." The terrain's record says why: "The 40 m grid cannot hold a sheer slope."

Since D62 the look aimed for is photorealism in every layer. From the bay (views 2, 3 and 5) the inner wall of the restored ring is the largest thing in the picture that is modelled and not measured, and it is a smooth ramp beside real cliffs.

When this order is done, the ring's inner wall on the bay has a form Chad chose from measured candidates, the ground at Xeste 4 falls to the east as steeply as the page can honestly carry, the volumes of work order 007 are kept inside a stated tolerance, the town stands on the new ground, and the record says which numbers are sourced and which are liberties.

## Decisions this order rests on

- **D62:** photorealism in every layer; no size budget; the frame-pace floor of the views check is the limit.
- **D57, D58, D59:** the ring and Pre-Kameni as work order 007 built them. The dome keeps 2.40 km³ and its rounded profile. This order does not move the dome or the shore.
- **D29:** edit E4 puts back more land. The source's range is 9.1 to 17.1 km³ and it prefers 17.1 (T1#14, as read in the addendum of the T1 check).
- **D22:** the town is placed to within about 10 m.
- **D28:** grades for claims about the land are read as lane T1 read them.

- **D71, D72, D73, D74:** when it runs, the reviewer, the chooser, pausing (above).
- **D88:** nothing is decided until the chooser shows the pictures; it runs after 013 and 014; the integrator's advice on the ring's volume stands beside the order's leaning.

Nothing here amends a decision. If the worker finds that a candidate needs one amended, that candidate goes to Chad as a question and is not built.

## Read first

In this order:

- The rules and where things stand: `AGENTS.md`, `HANDOFF.md`, `LESSONS.md`, "Pausing and resuming" in `docs/tasks/README.md`, `docs/DECISIONS.md` (D22, D28, D29, D57 to D59, D62, D71 to D74, D88), `docs/HISTORICAL_STANDARD.md` (§3 and the liberties T-L2, T-L6, T-L7, T-L8, T-L15), `docs/STANDARDS_AUDIT.md` (its summary and §5), `docs/ARCHITECTURE.md` (how the ground is stored and drawn).
- The land's record, above all: `docs/terrain/README.md` whole (the edits table, "E4", "E8", "Known weaknesses", the note on work order 007's Part A) and `docs/terrain/build-report.json`.
- The town's record: `docs/town/README.md` §3 to §9.
- The checks the claims below come from: `docs/research/verification/T1.md` (rows 4, 14, 18 to 20 and the addendum), `docs/research/verification/T1b.md` (row 12), `docs/research/verification/T1c.md` (row 24), `docs/research/verification/T2b.md` (rows 36 to 38 and its gaps).
- The two orders that shaped the land, with their Results: `docs/tasks/001-terrain-and-sea.md` and `docs/tasks/007-pre-kameni-and-the-ring.md`. Work order 007 is the model for this one: measure first, build second, limits that stop it.
- The land's tools: `tools/terrain/edits.json` (E4, E8 and `grid`), `tools/terrain/build.mjs`, `tools/terrain/compare.mjs`, `tools/terrain/shore.mjs`, `tools/terrain/lib.mjs`.
- The town's tools: `tools/town/build.mjs`, `tools/town/town.json`, `tools/town/shot.mjs`.
- The page: `source/src/main.js`, `source/src/shaders.js`, `source/src/world.js`. Read also the Results of the orders merged before this one (013, 014 and 018's year control above all), which change the ground's finish, the plants and the page this map describes.
- The checks, which the lane runs and never changes: `checks/build.sh` and `checks/views.mjs`.

### How the land works today, as mapped on 2026-12-11

An agent mapped this by reading and searching, and ran nothing. **Check each point against the code before relying on it.**

- **The data is a 40 m grid.** `tools/terrain/edits.json` has `grid: {cells: 640, cellMetres: 40, coarseFactor: 4}`. `tools/terrain/build.mjs` applies the edits E0 to E9 to today's elevation and writes `source/src/terrain-data.js` and `docs/terrain/build-report.json`. The record says the packed form is within 0.35 m rms of the model on land and several metres off at worst on the steepest cliffs, because "the step between storable heights grows with the local slope".
- **The page bakes a finer map than the data.** In `source/src/main.js`, `decodeTerrain` (in `source/src/world.js`) reads the grid, and the shader `W_BAKEH` in `source/src/shaders.js` bakes height maps from it, with `W_BAKEN` and `W_DETAIL` beside it. The CPU keeps a copy for the camera and the walker: `HG`, 2048 samples a side, which the comment there calls a 12.5 m grid, read by `hAt(x, z)`. So the ground the viewer sees and walks on has samples every 12.5 m, three times finer than the data.
- **Detail finer than 40 m is already added in the bake,** and it is liberty T-L15: "gullies and spurs on slopes, ledges on cliffs", zero mean, within a few metres, fading at the shore. A cliff's ledges exist as a look; a cliff's form does not.
- **E4's inner wall is two numbers.** `E4.wallWidthMetres` is 430 and `E4.wallExponent` shapes the fall from the rim crest (`E4.rimMaxMetres`, 260 m along the restored arc) to the bay. `E4.erosion` then cuts the gullies and gives back what they remove (`giveBack`, `rimKeepMetres`). The shore and the crest's line come from `E4.fromTheBay`, `E4.rimCrest` and `E4.shoreRule`, which `tools/terrain/shore.mjs --check` guards.
- **The ridge under the town is edit E8.** `E8.ridge` holds the crest's line, a level top and a fall "6% down each side", "by 9 m at most" in the record's words. `E8.sourcedLevels` holds the two sourced levels. Everything else there is liberty T-L6.
- **The town reads the ground.** `tools/town/build.mjs` places the town on the terrain, and the record says "The town is built on the packed ground when the page loads". After any change to the land the town is rebuilt, and where rule-built houses may stand on the east side depends on the slope (the town's record: "East | Eight houses, where the ground allows | The ground falls at Xeste 4").
- **Shadows are one map of the whole island at about 9 m a texel** (the terrain's record, "Known weaknesses"). A new cliff face will be lit and shaded at that grain.
- **Four edits carry no `grade` field in the edits file:** E0, E3, E6 and E8 (read with a script on 2026-12-11; E3, E6 and E8 carry a `liberty` instead). An earlier agent counted five. The worker reports the count it finds; adding grades is the integrator's call, not this order's.
- **Not mapped:** whether the plants' placement reads the slope (a steeper wall may gain or lose scrub), and whether the walker can stand on or climb a face of a given steepness. The worker finds both before Part B.

### The checked claims this order builds from

Read each row in its check before using it. The wording below is the check's own row, not the source's sentence.

| Claim | What the check has | Grade | What it gives this order |
|---|---|---|---|
| T1c#24 | "Composite caldera, >100 ka; S, SE, NW cliffs fresh, landslides; N, NE, E walls three cliff generations, two pre-Minoan" | B | Today's southern cliffs were cut by the eruption, so they are not the old wall. The northern walls partly predate it |
| T1#4, T1#19 | much of the northern cliff line predates the eruption | B | The only cliffs of the old bay that survive are in the north |
| T1b#12 | "cliffs lower before 300–400 m collapse" (Karátson 2020, p. 9) | B | The worker reads the row and its source's page before using "lower" for any number |
| T1#14 with the T1 check's addendum | the ring's volume, 9.1 to 17.1 km³; the larger has the "rim at 260 m" and "only the cliffs known to predate the eruption left untouched" | C | The volume's limits. The source's surface is smooth; it gives no wall profile |
| T2b#38 | "Xeste 4: \"sheer eastward slope\"; Curetes Street steep, cul-de-sac; two unexcavated buildings to its south" (Doumas p. 42) | A/B | That a sheer slope to the east exists at Xeste 4. No height, no gradient, no line |
| T2b#37 | the town grew along a ridge running north to south | A | The ridge exists |
| T2#19, T2#80, T2b#36 | two levels: about 19.5 m above today's sea at Xeste 3; a basement floor at 18.1–18.2 m at the east edge by Xeste 2 | A | The two levels the ground must still meet |

**What no claim in hand gives:** the slope or profile of the ring's southern inner wall before the eruption; whether it was a cliff at all; the height of the fall at Xeste 4, where it begins and how far it runs. The T2b check's gaps say no street gradient is measured. So every form this order builds is a liberty, and the nearest thing to evidence for the wall is an analogy with the surviving northern walls, which is grade C at best and is the worker's reading until a reviewer agrees.

## You may change

- `tools/terrain/` (the edits file: E4's wall and E8's ridge only; the build, to carry a new wall form; a new measuring script for slopes)
- `tools/town/` (the build and the data only as far as the new ground requires; the picture tool only to reach a new place)
- `source/src/` (the generated terrain and town data; the bake and the ground's shading if the chosen form needs them). No new file goes in `source/src/`: the build script bundles only the fixed list of files on its line 17, and this order may not change that script.
- `index.html` (rebuilt from the source folder, never edited by hand)
- `docs/terrain/` and `docs/town/` (the records)
- `.gitignore`

It does not change E1, E2, E3, E5, E6, E7 or E9, the shore, the crest's line, the dome, the plants, the layers or any text of the page. Everything else belongs to the integrator. If this work shows that one of those files is wrong, say so in the Result.

## What the lane owes

unghost's `~/Developer/agent-lab/unghost/docs/harness/CONTRACTS.md` §1.4 holds for this order. In short:

1. The deliverable is commits on the task branch. Uncommitted work is not done.
2. Never weaken a check or its input to make it pass.
3. Never bend the page to fit a check. If the order, a check and a rule cannot all be met, stop on that item and write it in the Result under **Spec conflict**.
4. A blank this order leaves is a question for the Result, not a thing to fill from a neighbouring file. That holds above all for a slope, a height or a source.
5. Write what got in the way in the Result under **Harness note**.
6. The Result comes back in the lane's final report, and the integrator pastes it into this file. The lane never merges into `main` and never pushes. The report does not tell Chad to merge anything or which page to judge: the integrator checks the branch after Astra's review, Chad merges into `main` and pushes (`AGENTS.md` §3), and Chad asks the integrator which page to look at.
7. The checkpoint file brought up to date after each finished step, and a commit at every clean stopping point, by path (D74).

## Build

Commit each part by itself. Stage by path, never `git add -A`. A new worktree needs `(cd source && npm ci)`, and the terrain's two datasets: the cache `tools/terrain/cache/` exists only in the main folder (`~/Developer/akrotiri-thera-abyssal-garden`), so run `node tools/terrain/fetch.mjs` once in the worktree. It fetches both over the network into the worktree's own `tools/terrain/cache/`, which git ignores (`.gitignore`). Do not copy or link the main folder's cache.

### Part A: measure, and change nothing in the page

`index.html`, `source/src/terrain-data.js` and `source/src/town-data.js` stay byte for byte as they are in this part; `git status` proves it.

- **The slopes today.** Add a measuring script under `tools/terrain/` that reads a grid written by `node tools/terrain/build.mjs --edits FILE --dump OUT` (which writes only the grid it is given) and prints, along the restored wall from Thera's abutment to Therasia's cape: the mean and steepest slope from crest to shore, in degrees, every few hundred metres; and the same for the surviving northern and eastern walls, as the comparison. It prints the same for the ground east of Xeste 4 (`xeste4_w` and `xeste4_e` in `tools/town/town.json`), in the 40 m data and in the 12.5 m map the page bakes. This order gives no present slope: the worker measures them and writes the command beside each figure.
- **What a face can carry.** Say, from the code, how steep a face the 40 m data, the packed form and the 12.5 m bake can each hold, and what the packing's error becomes on a steeper wall (the record's worst case is on cliffs already).
- **Candidates for the wall,** each built to a dump outside the repository's tracked files and measured, with `--measures` for the ring's volume and the bay's area:
  - (a) as it is;
  - (b) a narrower wall by the two numbers E4 already has;
  - (c) a wall in two parts, a steep upper face over a gentler foot, as a new form in the build;
  - (d) the form sharpened only in the page's bake, with the data unchanged.
  For each: the ring's volume, the slopes, the packed size, the packing's worst error, and pictures from views 2, 3 and 5 and from the water under the wall, taken from a copy of the page outside the repository as work order 007 did.
- **Candidates for the fall at Xeste 4:** (a) as it is; (b) a steeper side in `E8.ridge` as far as the 40 m data carries; (c) the ridge's east side sharpened in the bake or as a small patch of finer ground under the town. No wall, revetment or step is built as a made thing: nothing in hand says one stood there. Each candidate is checked against the two sourced levels and for what it does to the excavated buildings' footing and to the rule-built houses on the east side.
- **The limits, which stop a candidate:**
  - the dome (E7) and the bay's outline do not change at all: `node tools/terrain/shore.mjs --check` passes and the bay's area is the same;
  - the ring's volume does not fall below 15.54 km³ and does not pass 17.1 km³, so that both answers to O-new 1 can be shown. Each candidate's table marks whether it holds 15.59 km³ within 0.05 (the integrator's advice, D88) or rises above it (the order's leaning), and by how much. Where a wall form can be built both ways, both are built and measured;
  - the rim crest stays at 260 m and on its line;
  - the model's ground stays within 0.3 m of what it gives today at the two sourced levels **(leaning)**;
  - the 19 excavated buildings and the 13 reconstructed inside the plan keep their outlines and places; a change in the count of rule-built houses is reported, not hidden;
  - the views floor holds.
- **If no wall candidate but (a) passes the limits, the wall is left and the order goes on with the ridge alone. If no ridge candidate but (a) passes, the reverse. If neither, the order stops after Part A with its measurements as the result.**

Commit Part A by path, publish the chooser, and stop. The checkpoint says the lane waits for Chad's answers and gives the chooser's address. The lane resumes when the integrator says the answers are in.

### Part B: build what Chad chose

- Apply the chosen wall and the chosen fall in `tools/terrain/edits.json` and, where the form needs it, in `tools/terrain/build.mjs` or in the bake in `source/src/shaders.js`. Every new number is a named parameter in the edits file with its claim or its liberty beside it.
- If the form lives in the bake, the CPU's copy (`HG`, `hAt`) must show the same ground, so that the camera, the walker and the town's houses stand on what is drawn. Check it by script at a line of points across the face.
- Run `node tools/terrain/build.mjs`, then `node tools/terrain/compare.mjs` against a dump of the land before, then `node tools/town/build.mjs`, then `cd source && npm run build`. Build the land twice and show the bytes are the same.
- Walk it by script (`tools/town/shot.mjs`): a walker at the top of the fall at Xeste 4, at its foot, and on the new wall. Say what happens at each: no falling through, no climbing a face that reads as sheer **(leaning: a face steeper than the walker's present limit stops the walker; the worker finds that limit in the code)**.
- Look at every one of the nine views and at the layers Found and Inferred, and a play of the dig, for a house left hanging or buried.

### Part C: rock in the face (may stop)

A steeper face shows more rock. If Part B built a cliff, give its face the look of rock by the classes the build already has (`rock` in the edits file, liberty T-L7) and the colours of liberty T-L8, with the banding only where a rock class supports it. One liberty for each material, not for each detail (D62). No new rock class is invented: the restored land's default class stands unless a checked claim names another. If the face cannot be made to read as rock inside the views floor, or needs a claim that is not in hand, this part stops and the face keeps the ground's present shading. Parts A and B stand without it.

### Choices for Chad: one small chooser, not a gallery

This chooser stays (D73, D88): cliff or slope is a visual choice, and Chad decides it from the pictures. One page, **Thera Cliff 023**, with pick buttons on each option and a note box, stored with the page so that a session can read the answer. Each option is defined in one sentence, with its cost and its drawback beside it, and the pictures are of the same three places for every option. The chooser shows choices and nothing more: the decision is Chad's, on the page.

- **O-new 1: the ring's volume.** Two options, each with its pictures and figures, side by side and given the same weight:
  - **held at 15.59 km³ within 0.05: the integrator's advice (D88).** By D58's reasoning, a gain below about half a cubic kilometre is not worth changing the land under a published page, its town and all nine views; and a gain from a wall shaped by analogy is not evidence;
  - **allowed to rise towards the source's preferred 17.1 km³** if the steeper wall adds land: the order's leaning.
- **O-new 2: the wall's form.** The candidates of Part A that passed, side by side **(leaning: none; it depends on the pictures and on what the analogy with the northern walls will bear)**.
- **O-new 3: the fall at Xeste 4.** The candidates that passed **(leaning: the steepest that keeps both sourced levels and every excavated building's footing)**.
- **O-new 4: whether an unsourced cliff is better than an unsourced slope.** Both are liberties. Leaving the wall as it is, and saying so in the page's record, is an honest option and is on the chooser **(leaning: build the cliff, because the surviving old walls of the same bay are cliffs; this is an analogy, grade C)**.

Every option shown is built and measured, not only the leaning.

### The record

- `docs/terrain/README.md`: the edits table's rows for E4 and E8, a section for this order with Part A's tables and the commands that made them, the two weaknesses struck or kept with the reason, and who looked at which pictures.
- `docs/town/README.md`: §9's line on the ridge, the "Sourced and not shown" line on the sheer slope at Xeste 4, the ground's row, and the counts if they changed.
- The liberties, for the integrator to copy into the standard: T-L2 and T-L6 reworded, and a new one for the wall's profile and one for the height and line of the fall, each with its reason and where its parameters live. The lane does not edit the standard.
- A line that no iPad or phone has seen the change.

## Measure

Every time is this Mac's. Take the baseline in the same run, before any change, and run each set more than once; report the runs that disagree.

- `checks/build.sh` on its own line, then `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`, before and after.
- The land: volume of the ring, area of the bay, the dome's volume, highest point, the two sourced levels, slopes along the wall and at Xeste 4, the packed size and the packing's error, before and after, in one table.
- The page's size, printed by the gate. It is not judged.
- If a new pass is added, `#diag` gains a band for it. A change inside the bake adds no pass; say which it was.

## Known gaps

- **No source gives the wall's form.** The cliff, if built, is an analogy with walls on the other side of the bay. A research question for it does not exist yet; the worker writes the question in the Result and does not answer it.
- **"Sheer" has no number.** The fall will be as steep as the page carries and the levels allow, which may still not be sheer. The record says how steep it came out.
- **The old shore and the harbour are not here** (T-L14; research lane T10 is checked and gives no measured shore). The ground south of the town is not touched.
- **Shadows stay at about 9 m a texel,** so a new face will be softly shaded up close.
- **The plants on the new face** follow whatever rule they follow today (after 014). If that looks wrong, it is reported for the integrator, not mended here.
- **Nobody but AI agents will have looked** until Chad opens the chooser. No iPad or phone has seen it.
- **This order rebuilds `index.html` and both data files,** so it cannot run beside another order that does. It runs after 013 and 014 (D88), last of D71's builds.

## Done when

- Part A's tables and pictures are in the record and on the chooser, and `git diff --stat main -- index.html source/src/` on Part A's commit shows the page's bytes unchanged.
- Chad's answers are read from the chooser's storage (the artifact server's `db_list`, collection `answers`) and quoted in the Result, or the order stopped after Part A with the reason. The chooser showed both answers to O-new 1, the integrator's advice and the leaning, each built and measured.
- No new file in `source/src/`: `git diff --stat main -- source/build.mjs` shows nothing.
- The land builds the same twice; `node tools/terrain/shore.mjs --check` passes; `compare.mjs` shows the dome and the bay unchanged and the ring inside the chosen limits.
- The town is rebuilt, `node tools/town/dig-check.mjs` passes, and the counts of buildings are stated.
- `checks/build.sh` PASSes and the views check PASSes at `--views 9 --min-fps 55 --min-scale 60`.
- The scripted walk, run with `node tools/town/shot.mjs`, is reported place by place.
- The Result lists the liberties, the spec conflicts, what was not checked and who looked at which pictures, and `git status --short` is clean on the branch.

## Out of scope

- The dome, the shore, the bay's depth, the opening to the sea, the sea level and the deposits.
- The harbour and the old shore.
- The town's finish (013), the plants (014), the sky (011), the sound (017).
- Any built thing at the fall: a wall, a stair, a terrace.
- The grades missing from the edits file.

## Result

*(The lane's final report, pasted by the integrator.)*

## Review

*(Filled in by the reviewer and the integrator.)*
