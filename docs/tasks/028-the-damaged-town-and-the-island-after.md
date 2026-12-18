# 028-the-damaged-town-and-the-island-after: the town of the last months, and the island the eruption left
**Status:** open · **Branch:** `task/028-the-damaged-town-and-the-island-after`

Written on 2026-12-17 by a Claude agent for the integrator, from the old Parts B and C of the draft order 018 (written 2026-12-11) and from the integrator's reading of that draft the same day (`.harness/notes/drafts-010-025-review-2026-12-17.md` in the 004 worktree). D83 split 018: the year control stays in `docs/tasks/018-the-years-of-the-end.md`, and the eruption itself is `docs/tasks/029-the-eruption.md`. Governed by D37, D71, D72, D73, D74 and D83. **It is a draft and it cannot start yet.** Both parts wait for research lane T12, "the island just after the eruption, and which earthquake each feature cleared in the town belongs to" (prompt `docs/research/prompts/T12-after-the-eruption.md`), to be run and checked (`docs/research/verification/T12.md`). The damaged town also waits until the excavators' reports have been read (D83). Its open questions are Chad's, answered in words (D73), and are called "O-new" until the integrator numbers them.

It runs as **Lane 028** on Claude Fable 5.2 at effort high (D14). Its branch is reviewed by another maker's model, Astra 6.3 at effort high, before the integrator checks it (D72). It follows "Pausing and resuming" in `docs/tasks/README.md` (D74), with its checkpoint file at `.harness/notes/lane-028-checkpoint.md` in its worktree.

**When it runs (D71).** Builds run one at a time. This order comes after every build of D71's first sequence (010 to 023, with 018's year control), and after the air (D76). D71 lists it before the eruption (029). The integrator may run its two parts as two sessions if T12 settles one before the other.

```harness-spec
{
 "spec_version": 1,
 "id": "028-the-damaged-town-and-the-island-after",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/028-the-damaged-town-and-the-island-after",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "source/build.mjs",
  "tools/town/",
  "tools/terrain/",
  "docs/town/",
  "docs/terrain/",
  "docs/layers/",
  "docs/end/",
  ".gitignore"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/opening-page/",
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
  "docs/WORLD_CLOCK.md",
  "docs/tasks/README.md",
  "docs/layers/README.md",
  "docs/town/README.md",
  "docs/terrain/README.md",
  "docs/plants/README.md",
  "docs/spike/003-measurements.md",
  "docs/research/verification/T7.md",
  "docs/research/verification/T1.md",
  "docs/research/verification/T1b.md",
  "docs/research/verification/T1c.md",
  "docs/research/prompts/T12-after-the-eruption.md",
  "docs/tasks/003-measuring-spike.md",
  "docs/tasks/007-pre-kameni-and-the-ring.md",
  "docs/tasks/010-the-page-measures-itself.md",
  "docs/tasks/018-the-years-of-the-end.md",
  "docs/tasks/029-the-eruption.md",
  "tools/town/town.json",
  "tools/town/build.mjs",
  "tools/town/shot.mjs",
  "tools/town/layers.mjs",
  "tools/terrain/build.mjs",
  "tools/terrain/edits.json",
  "tools/terrain/lib.mjs",
  "source/build.mjs",
  "source/template.html",
  "source/src/main.js",
  "source/src/shaders.js",
  "source/src/world.js",
  "source/src/dev.js",
  "source/src/spike-year.js",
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

Chad decided that Thera's years run through the end of the town: "the damaged and emptied town, the eruption and the island it left" (D37). Order 018 builds the year control, and marks "to come" every year it cannot yet show honestly: from about 1623 BCE, the earliest the town can have stood damaged (`docs/WORLD_CLOCK.md` §1, an inference), to the end of D83's span. This order opens two stretches of that control:

1. **Part A, the town of the last months,** from about 1623 BCE to the eruption: only the damage, clearing and repair that a checked row places at a named place, with the years each stands for.
2. **Part B, the island after the eruption,** from the eruption to the span's end: the island as the checked research draws it just after the eruption, which is not today's island.

**The evidence sets the limits.** Ruin is easy to invent, and the people who dug this town may open the page (D46). A damaged wall, a heap or a fallen stair that no checked row places is not drawn. Stopping a part short, with the reason written down, is a good result.

**Why each part waits (D83).**
- **The damaged town:** the checked record (T7) places one heap of debris, in the street south of Xeste 4 (T7#12). One heap in a whole town would say the town was barely damaged, which T7#1 contradicts ("pumice froze a partial ruin"). Which earthquake each cleared feature belongs to is also open (T7, Correction 2). The excavators' yearly reports would settle both, and T12 is asked to read them.
- **The island after:** the only later surface `tools/terrain/build.mjs` holds is today's island, and today's island includes the Kameni islands, which formed much later (D83). T12 is asked what the island looked like just after the eruption.

## Decisions this order rests on

| | |
|---|---|
| D19, D36 | In the opening year, 1628 BCE, the town is whole and thriving; nothing of the last phase is shown then. |
| D34 | Every thing carries the years it stands for, with a grade for that dating. |
| D37 | The years run through the end of the town. What the end looks like "rests on lane T7 and its check, and on new research where they are thin". |
| D83 | The span, the eruption's year (about 1607 BCE, a liberty) and its band (1618–1584 BCE); the split; the damaged town waits for the excavators' reports; the island after waits for research. |
| D31, D38 | Three layers. What the evidence points to is Inferred. |
| D46 | The work is shown to the excavation for comment, and the page claims nothing of them. |
| D62 | Photorealism in every layer; a finish that is invented is a liberty, written once for each kind of thing. |
| D69, D70 | The dig's own year is a second year, in Found only. This order does not change it. |
| D73 | Chad answers in words; a chooser page only where pictures decide. |
| D71, D72, D74 | The run order, the reviewer, and pausing and resuming. |

## Read first

Everything in the header's `read_first`:

- The rules and where things stand: `AGENTS.md`, `HANDOFF.md`, `LESSONS.md`, `docs/DECISIONS.md` (D19, D31, D34, D36, D37, D46, D62, D69 to D74, D83), `docs/HISTORICAL_STANDARD.md` (§3, §4, §6, §7), `docs/STANDARDS_AUDIT.md` (its summary and §5, before any work on what the viewer sees), `docs/ARCHITECTURE.md` (§4.3, §6 and §9), `docs/WORLD_CLOCK.md` (§1), `docs/tasks/README.md` ("Pausing and resuming").
- The records: `docs/layers/README.md` (§3), `docs/town/README.md`, `docs/terrain/README.md`, `docs/plants/README.md` (how the plants are placed), `docs/spike/003-measurements.md`, and 018's record of the control and its years in `docs/end/` (written by 018).
- The research: **the T12 check, whole, when it exists** (`docs/research/verification/T12.md`, from the prompt `docs/research/prompts/T12-after-the-eruption.md`); the T7 check, `docs/research/verification/T7.md`, above all its "Corrections to apply before building", its "Can the timeline be used?" table and its "Gaps"; and the land's checks, `docs/research/verification/T1.md`, `docs/research/verification/T1b.md` and `docs/research/verification/T1c.md`.
- The orders: `docs/tasks/003-measuring-spike.md` (the second island measured), `docs/tasks/007-pre-kameni-and-the-ring.md` (the island in the bay), `docs/tasks/010-the-page-measures-itself.md` (the budget), `docs/tasks/018-the-years-of-the-end.md` (the control) and `docs/tasks/029-the-eruption.md` (what follows the eruption's mark). Read the records of 010 and 018 as merged.
- The tools: `tools/town/town.json`, `tools/town/build.mjs`, `tools/town/shot.mjs`, `tools/town/layers.mjs`, `tools/terrain/build.mjs`, `tools/terrain/edits.json`, `tools/terrain/lib.mjs`, and `source/build.mjs` (its `FILES` list).
- The page: `source/template.html`, `source/src/main.js`, `source/src/shaders.js`, `source/src/world.js`, `source/src/dev.js`, `source/src/spike-year.js`, `source/src/spike-island.js`.
- The checks, which the lane reads and may not change: `checks/build.sh`, `checks/views.mjs`.

### How the page works, as mapped on 2026-12-11

A read-only map by the agent that wrote the draft 018. **Each line is a claim: check it against the code before relying on it** (`LESSONS.md`, work order 009). Every build of D71's first sequence runs before this order and will have changed some of it.

- **The town's table has a first and a last year a row** (`struct TB`, written from `tools/town/build.mjs`), and `vis()` in `source/src/shaders.js` multiplies by them. **A building can be hidden by its years, not changed.** A building that is whole until a year and damaged after it needs two things with two windows, or a new field. Nothing carries a state of damage.
- **The plants carry no years** (`tools/plants/rules.json` has days, not years), and neither do the land's edits in `tools/terrain/edits.json`.
- **A second island was measured and not kept.** `node tools/terrain/build.mjs --second` writes today's island on the page's grid as `source/src/spike-island.js`, a difference from the island of 1628 BCE, for the development build only. `docs/spike/003-measurements.md` gives it as 41.3 kB of page, 28.6 kB with heights to 2 m, 133 MB of GPU memory on High and 37 MB on Medium and Low, and blending inside the noise. Those are one Mac's figures of 2026-11-19, on a stand-in: measure again.
- **That stand-in is today's island, not the island the eruption left.** The spike says so itself.
- **The build bundles only the files in the fixed `FILES` list** at `source/build.mjs:17`. A later island kept in the released page as its own file needs its name in that list.

### The checked claims this order builds from

From `docs/research/verification/T7.md` (rows as corrected there) and `docs/WORLD_CLOCK.md` §1. The lane copies each row's wording from the check, not from this table, and adds the rows of the T12 check when it exists.

| What | Rows | Grade | Limit |
|---|---|---|---|
| Earthquake damage before the eruption; pumice froze a partial ruin | T7#1 | A | From an abstract. |
| Two earthquakes, not one; the decades and the tens of days measure different intervals | T7 Corrections 1–3, #6, #16, #46 | B | **Which earthquake each street heap belongs to is open** (Correction 2). |
| Return to clear and rebuild: walled upper doors, new walls, pots, baskets and beds moved outside | T7#9 | A | "A short interval". No row places each in a street. |
| Rubble heaped in main streets behind dry-stone walls | T7#11 | A | Which earthquake: open. The Ministry's caption for Telchines Street ties the raised street level to the first rebuilding. |
| Debris left in streets, for example south of Xeste 4 | T7#12 | A | One place named. No plan of the heap, no height. |
| West House, an upper bedroom half plastered, vessels of plaster and paint | T7#13 | A | An interior; out of scope here. |
| Doors shut; valuables taken; no bodies | T7#17, #18, #28 | A / B | Holds for the tenth of the town that is dug (#32). |
| Flows through the town, at least four, two cut deep; the seaward part of Xeste 3 eroded nearly to bedrock | T7#61 | B | |
| Collapse 33.1 ± 1.2 km³; a caldera of about 83 km² | T7#66 | B | A volume and an area, not a map. |
| The earliest the town can have stood damaged, about 1623 BCE | WORLD_CLOCK §1 | INFERENCE | The clock's own inference. |
| The makeshift camp | T7#5 | — | **The Ministry's supposition, not a find. Not built.** |

**What the T7 check does not hold, and the lane does not supply:** a list of which building was damaged how; a plan of the heaps; the height of any fallen wall; a map of the deposits' thickness (liberty T-L1); a drawn shore or surface for the island just after the eruption. T12 is asked for these; what its check does not pass stays out.

## You may change

- The page: `index.html` (only as a fresh build), `source/src/`, `source/template.html`.
- `source/build.mjs`: **one line only, its fixed list of files (line 17)**, to add the name of a new released file this order writes (for example the later island's data). Nothing else in that file.
- The tools: `tools/town/`, `tools/terrain/`.
- The records: `docs/town/`, `docs/terrain/`, `docs/layers/`, and this order's own sections of the record in `docs/end/`.
- `.gitignore`, if a tool gains a cache.

Nothing else. **The plants' tools stay forbidden:** the plants are hidden by the year in the page's code (Part B, step 4), not by a change to their rules. If that cannot be done, stop and say so. The standard's liberties table is the integrator's: list each new or reworded liberty in the record and in the final report.

## What the lane owes

- Commit each step on its branch, by path. **Never push and never merge.** The integrator checks the branch; Chad merges it into `main` and pushes (`AGENTS.md` §3).
- Keep the checkpoint file and stop cleanly when asked to pause, or at each stop this order names ("Pausing and resuming", `docs/tasks/README.md`). The session that resumes reads the checkpoint first, then this order.
- The Result comes back in the lane's final report; the integrator pastes it into this order.
- The closing report does not tell Chad to merge, and does not tell him which page to judge: he asks the integrator.
- Say who looked at every picture. Say that no iPad or phone has seen any of it.

## Build

### Before either part

1. Read the T12 check, `docs/research/verification/T12.md`. If it does not exist, stop: this order cannot start.
2. Write in the checkpoint which of Parts A and B the check gives enough to build, row by row. A part the check does not support stops here, with its reason.

### Part A: the town of the last months

Only what a checked row places. In `tools/town/town.json` and `tools/town/build.mjs`:

1. Each feature as a thing with years in `tools/town/town.json`: its place (a building id or a named street from the town's data), its form as far as the row gives it, its claim and grade, and the earthquake it belongs to as the T12 check assigns it. A feature whose earthquake the check leaves open is not built, and is listed under Known gaps.
2. The years each stands for are a range from `docs/WORLD_CLOCK.md` §1 and the T12 check, shown as a range, never as one year.
3. **If the checked record still places only one or two features,** stop and report in `docs/end/README.md`: D83's reason holds against building them as they are (one heap in a whole town would say "barely damaged", against T7#1). The integrator puts it to Chad.
4. **Which layer the debris goes in** is O-new 1 (below). Add nothing to `tools/town/town.json` for it until it is answered.
5. **The raised streets and rubble walls.** The T7 check (`docs/research/verification/T7.md`, its timeline, under "Can the timeline be used?") says they "may stand in step 2 as part of the town's fabric, under Correction 2's caveat": if T12 ties them to the first earthquake, they belong to the living town of 1628 BCE too, and are not damage at all. That would change the opening year's town, which this order does not do: if it applies, report it, and the integrator says which order builds it (streets are 022's, D87).
6. When Part A is merged, the year control's reach (`tools/town/town.json`, from 018) moves to the eruption's year, and the stretch before it is no longer "to come".
7. The page's sentences: change only those this part makes untrue, write the replacements from the data's fields, and quote each before and after in the Result.

### Part B: the island after

In `tools/terrain/` and `source/src/`:

1. **What surface.** The later island comes from the T12 check, not from today's island as `tools/terrain/build.mjs` holds it. Whatever today's surface holds that formed later (the Kameni islands, D83, and anything else the T12 check names) is taken out or left out as the check says. Where no checked row says whether a feature stood just after the eruption, it is a question for the integrator and a liberty, never something to supply. The record names every such liberty.
2. **Measure first.** Run `node tools/terrain/build.mjs --second`, or its successor for the T12 surface, and report the page's bytes at each way of storing the later island, the GPU memory at each detail level, and the frame time blended, twice, with the runs that disagree. Use 010's `#measure` and its budget. **Then stop:** write the options and their figures in the checkpoint and the Result, and the integrator puts O-new 3 to Chad in words. A new session resumes from the checkpoint with his answer.
3. **Build it** as a second surface the year blends to, stored in the way Chad chose, made only when the year comes near it (`docs/ARCHITECTURE.md` §4.3 and §6). If its data is a new file in `source/src/`, add its name to the `FILES` list at `source/build.mjs:17` and change nothing else there.
4. **The plants.** They carry no years, and nothing checked says what grew on the new surface or when. From the eruption on they are hidden by the year in `source/src/` (the shader that places them, or the pass that draws them), and nothing is drawn growing on the new surface unless the T12 check passes it. Say in the record how they vanish (at the eruption's year, or with the surface's blend) and that their absence is itself a liberty if the check is silent.
5. **The town.** From the eruption on, the town is under the deposits. What Found shows after the eruption's year is O-new 2 (below); change nothing in `source/src/shaders.js` for Found until it is answered.
6. A walker, the nine viewpoints and the sea follow the surface of the year shown (`source/src/main.js`, `source/src/world.js`).
7. `#diag` (in `source/template.html` and `source/src/main.js`) gains a band if a pass is added. Nothing allocated in a frame.
8. **The control.** When Part B is merged, the stretch after the eruption opens on the year control. If 029 (the eruption) is not merged by then, the year passes the eruption's mark with nothing drawn for the eruption itself, and the page says that the eruption is to come; the integrator says whether Part B is merged before 029 or waits for it.

### Questions for Chad, in words (D73)

The lane writes each with the options, what each rests on and, for O-new 3, the measured figures. The integrator puts them to Chad; none needs a chooser page unless he asks to see pictures.

- **O-new 1: which layer the debris goes in.** T7#12 is grade A and names a place, so it could be Found; but its form and extent are not recorded, so any heap drawn is shaped by liberty, which would put it in Inferred. The lane sets out both; no leaning.
- **O-new 2: what Found shows after the eruption's year.** Found shows what was dug up, where it was found. After the eruption the town is buried, and what was found is what the excavation later uncovered. The options include: the excavated buildings as Found shows them now, standing in the later land; the later land only, with the buried town not drawn; or the town drawn as dug, under the land's surface. The lane sets out each with what it would tell a viewer; no leaning.
- **O-new 3: how the later island is stored,** with the bytes, the memory and the frame time measured in Part B, step 2.

### The record

This order's sections of `docs/end/README.md`: what is shown and what it rests on, row by row; every liberty; what was measured, with the commands; Chad's answers in his words; who looked; and that no iPad or phone has seen it.

## Measure

- `checks/build.sh` on its own line.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`. It opens the page at 1628 BCE and has no way to set another year. At a year of the last months (Part A) and at the last year of the span (Part B), read the frame rate with 010's `#measure` and in the scripted run below, against the same floor. If the integrator gives the views check a way to set the year before the lane starts, use it.
- `node tools/town/layers.mjs` for a change of year at each detail level, with a missing reading marked as missing.
- A scripted run that reads the page's state every half second through a change of year across each stretch this order opens (`tools/town/shot.mjs`): in Found, in Inferred, on foot inside the town, on foot where the land of that year is sea or air, with the menu open, and by touch.

## Known gaps

- **Which earthquake each cleared feature belongs to** (T7 Correction 2), until the T12 check says.
- **No drawn island for the years just after the eruption,** until the T12 check says. If it cannot, Part B stops and the stretch after the eruption stays "to come".
- The abandonment evidence holds for about a tenth of the town (T7#32).
- No interior, so the West House bedroom (T7#13) cannot be shown.
- What grew on the island after the eruption, and when, is not in any check.
- Every timing is one Mac's. A second island's memory is the likeliest thing to fail on a phone.

## Done when

- The T12 check exists (`test -s docs/research/verification/T12.md`), and `docs/end/README.md` records, row by row, what each part builds from, or why it stopped.
- `checks/build.sh` PASSes, run on its own line.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` PASSes, and the record gives the frame rate at each other year named under Measure, read as Measure says.
- At 1628 BCE the page is the same picture as before this order, view by view: `node tools/town/shot.mjs` takes each view before and after, and the record gives the count of pixels that differ.
- `node tools/town/years-check.mjs` (from 018) passes with every new entry, and fails on wrong inputs the Result names. `node tools/town/dig-check.mjs` still PASSes.
- `node tools/town/layers.mjs --quick` holds the frame rate through a change of year at High and at Low, with a missing reading marked as missing.
- Every thing with years names its row and grade in `tools/town/town.json`, and `git diff main -- source/template.html` shows every changed sentence, each quoted before and after in the Result.
- `git diff main -- source/build.mjs` shows, at most, one name added to the `FILES` list.
- Chad's answers to the questions are quoted in `docs/end/README.md` (`git log --oneline main..HEAD -- docs/end/README.md` shows the commit), or the part that needs them is stopped with the reason.
- Everything is committed on `task/028-the-damaged-town-and-the-island-after` (`git log --oneline main..HEAD`), and `git status` shows nothing uncommitted. Nothing is pushed or merged.

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

The year control itself (018). The eruption itself (029). People, animals, ships, interiors, the sky (011), the town's finish (013), the plants' look and rules (014, `tools/plants/`), the years before 1628 BCE, and any other place.

## Result

## Review
