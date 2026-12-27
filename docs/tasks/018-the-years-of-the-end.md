# 018-the-years-of-the-end: the year becomes a control the viewer moves
**Status:** open · **Branch:** `task/018-the-years-of-the-end`

Written on 2026-12-11 by a Claude Fable 5.2 agent. Read by the integrator on 2026-12-17 and corrected from Chad's answers of that day (D71, D72, D73, D74, D83). **D83 split the draft:** this order is now the year control only. Its old Part B (the town of the last months) and Part C (the island after the eruption) are in `docs/tasks/028-the-damaged-town-and-the-island-after.md`, and its old Part D (the eruption itself) is in `docs/tasks/029-the-eruption.md`. Nothing in this order waits for research. It waits only for its turn among the builds (D71). **Read against T12's and T13's checks by the integrator on 2026-12-26:** they change none of its years; they change how the control is opened (Build, step 3). Chad settled its two open points the same day (D91): the span ends in 1500 BCE, and the control is not shown in the published page until 028 gives it something to show, which since D97 can be the island after the eruption alone.

It runs as **Lane 018** on Claude Fable 5.2 at effort high (D14). Its branch is reviewed by another maker's model, Astra 6.3 at effort high, before the integrator checks it (D72). It follows "Pausing and resuming" in `docs/tasks/README.md` (D74), with its checkpoint file at `.harness/notes/lane-018-checkpoint.md` in its worktree.

**When it runs (D71).** Builds run one at a time, because each rebuilds `index.html`. This order comes after 010, 011, 012, 013, 014 (Parts A and B), 022, 017, 015 and order 027 (the painted plants, D79), and before 023. Every one of those before it is merged first. 011 matters most: the sky is computed for the year shown, so moving the year moves the sky. 011 builds no year control, because this order owns it (D76).

```harness-spec
{
 "spec_version": 1,
 "id": "018-the-years-of-the-end",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/018-the-years-of-the-end",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "tools/town/",
  "docs/town/",
  "docs/layers/",
  "docs/end/"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/opening-page/",
  "docs/plants/",
  "docs/terrain/",
  "tools/plants/",
  "tools/terrain/",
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
  ".gitignore",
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
  "docs/spike/003-measurements.md",
  "docs/research/verification/X1_Neon.md",
  "docs/tasks/003-measuring-spike.md",
  "docs/tasks/004-layers-and-time.md",
  "docs/tasks/009-order-of-the-dig.md",
  "docs/tasks/010-the-page-measures-itself.md",
  "docs/tasks/011-the-sky.md",
  "docs/tasks/028-the-damaged-town-and-the-island-after.md",
  "docs/tasks/029-the-eruption.md",
  "tools/town/town.json",
  "tools/town/build.mjs",
  "tools/town/shot.mjs",
  "tools/town/layers.mjs",
  "tools/town/dig-check.mjs",
  "source/template.html",
  "source/src/main.js",
  "source/src/shaders.js",
  "source/src/dev.js",
  "source/src/spike-year.js",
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

The world opens in 1628 BCE with the town whole and lived in (D19, D36). Chad decided that the year can be moved (D34), that Thera's years run through the end of the town (D37), and how far they run (D83). The page has carried a year since work order 004, with its plumbing and no control, and nothing in it is dated. This order gives the year its control, and nothing more:

1. **A year control the viewer moves,** across D83's span: from 1628 BCE to some decades after the eruption.
2. **The control's own years as data,** each with its source and grade: the opening year, the earliest year the town can have stood damaged, the eruption's range and the year the eruption is drawn at.
3. **The years the page cannot yet show are marked "to come"** on the control, so that moving the year never shows the living town where the record says it was damaged, buried or gone.

It puts nothing new about the past into the world. The damaged town, the island after the eruption and the eruption itself come in orders 028 and 029, and each of them opens more of the control's span when it is merged.

## Decisions this order rests on

| | |
|---|---|
| D19, D36 | In the opening year, 1628 BCE, the town is whole and thriving. |
| D34 | The year can be moved; every thing carries the years it stands for, with a grade for that dating; a thing with no dated beginning or end stands for the whole span. |
| D37 | The years run through the end of the town. |
| D83 | **The span:** from 1628 BCE to some decades after the eruption. Earlier years are marked "to come", since nothing in the world is dated before 1628 and the town was rebuilt after c. 1650 (`docs/WORLD_CLOCK.md` §1). **The eruption's year:** about 1607 BCE, the middle of Manning 2024's 68.3% range, as a recorded liberty; the control shows the 95.4% range, 1618–1584 BCE, as a band. **The split:** the year control first; the damaged town and the island after wait (order 028); the eruption is an order of its own (029). |
| D76 | 011 builds no year control; this order owns it. |
| D31, D38 | Three layers. |
| D69, D70 | The dig's own year is a second year, in Found only. This order does not change it. D70 (4) kept the sentence under the date that says the years on either side of 1628 BCE are still to come; this order rewrites it, and Chad words the new one. |
| D73 | Chad answers in words; a chooser page only where pictures decide. Nothing in this order needs one. |
| D72, D74 | The reviewer, and pausing and resuming. |

## Read first

Everything in the header's `read_first`:

- The rules and where things stand: `AGENTS.md`, `HANDOFF.md`, `LESSONS.md`, `docs/DECISIONS.md` (D19, D31, D34, D36, D37, D69, D70, D71 to D76, D83), `docs/HISTORICAL_STANDARD.md` (§2, §3, §6, §7), `docs/STANDARDS_AUDIT.md` (its summary), `docs/ARCHITECTURE.md` (§4 and §9), `docs/WORLD_CLOCK.md` (§1 whole), `docs/tasks/README.md` ("Pausing and resuming").
- The records: `docs/layers/README.md` (§3 and §3a), `docs/town/README.md`, `docs/spike/003-measurements.md` (the year's part).
- The source of the eruption's range: `docs/research/verification/X1_Neon.md`, row D2.
- The orders it follows and the two that follow it: `docs/tasks/003-measuring-spike.md`, `docs/tasks/004-layers-and-time.md`, `docs/tasks/009-order-of-the-dig.md`, `docs/tasks/010-the-page-measures-itself.md`, `docs/tasks/011-the-sky.md`, `docs/tasks/028-the-damaged-town-and-the-island-after.md`, `docs/tasks/029-the-eruption.md`. Read the records of 010 and 011 as merged, not only their orders.
- The tools: `tools/town/town.json`, `tools/town/build.mjs`, `tools/town/shot.mjs`, `tools/town/layers.mjs`, `tools/town/dig-check.mjs`.
- The page: `source/template.html`, `source/src/main.js`, `source/src/shaders.js`, `source/src/dev.js`, `source/src/spike-year.js`.
- The checks, which the lane reads and may not change: `checks/build.sh`, `checks/views.mjs`.

### How the page works today, as mapped on 2026-12-11

A read-only map by the agent that wrote the draft. **Each line is a claim: check it against the code before relying on it** (`LESSONS.md`, work order 009). Orders 010 to 015 and the painted plants run before this one and will have changed some of it.

- **The year exists and nothing uses it.** `source/src/main.js` holds `F[YEAR]`, `yearTo` (1628) and `setYear(y)`; the year glides at 12 years a second and reaches every shader beside the layer and the day. `docs/layers/README.md` §3: "nothing in the released page calls the third". After 011, the sky reads it.
- **The town's table already has a first and a last year a row** (`struct TB`, written from `tools/town/build.mjs`), and `vis()` in `source/src/shaders.js` already multiplies by them. Every row stands for the whole span.
- **The development build has a year prototype:** `source/src/spike-year.js` gives four buildings years by dice, and the `U` and `I` keys move the year. It is not in the released page.
- **The plants carry no years** (`tools/plants/rules.json` has days, not years), and neither do the land's edits.
- **The dig's year is a different number** (`F[DIG]`), moves only in Found, and has its own row in the menu. Two "years" will sit in one menu.
- **One sentence of the page becomes untrue.** `source/template.html`, `#pe`: "Centred on 1628 BCE, on the high (radiocarbon) chronology. The hour and the season can be moved now, and the Found layer can be stepped through the years of the excavation. The years on either side of 1628 BCE, through the eruption, are to come."
- **The shared per-frame block is full** (96 floats; work order 009 put its second year in the town's table for that reason).

### The years this order uses

From `docs/WORLD_CLOCK.md` §1 and D83. The lane copies each from the file it names, not from this table.

| Year | What | Source | Grade |
|---|---|---|---|
| 1628 BCE | The world opens; the town whole and lived in | D36; WORLD_CLOCK §1 | the project's choice |
| about 1623 BCE | The earliest the town can have stood damaged | WORLD_CLOCK §1 | INFERENCE (the clock's own) |
| 1613–1602 BCE | The eruption, 68.3% range | Manning 2024, IntCal20; WORLD_CLOCK §1 (X1n D2) | B |
| 1618–1584 BCE | The eruption, 95.4% range: shown as a band | as above | B |
| about 1607 BCE | The year the eruption is drawn at: the middle of the 68.3% range | D83 | a liberty, listed for the standard |
| 1500 BCE | The last year of the span: the end of D37's window. It is 107 years after the eruption's drawn year, and the summaries T12 found keep the island empty for a century or two, or longer (T12#24 to #27, C) | D91 (1) | decided by Chad, 2026-12-17 |

## You may change

- The page: `index.html` (only as a fresh build), `source/src/`, `source/template.html`.
- The town's tools and data: `tools/town/` (the control's years go in the town's data file; a new check script sits beside the dig's).
- The records: `docs/town/`, `docs/layers/`, and a new record in `docs/end/`, which orders 028 and 029 extend.

Nothing else. **No new file in the page's source folder:** the build bundles only the files named in its fixed list of files (Build, step 1), and this order does not own the build script. The standard's liberties table is the integrator's: list each new or reworded liberty in the record and in the final report.

## What the lane owes

- Commit each step on its branch, by path. **Never push and never merge.** The integrator checks the branch; Chad merges it into `main` and pushes (`AGENTS.md` §3).
- Keep the checkpoint file and stop cleanly when asked to pause ("Pausing and resuming", `docs/tasks/README.md`).
- The Result comes back in the lane's final report; the integrator pastes it into this order.
- The closing report does not tell Chad to merge, and does not tell him which page to judge: he asks the integrator.
- Say who looked at every picture. Say that no iPad or phone has seen any of it.

## Build

1. **One year control.** Build it in `source/template.html` and `source/src/main.js`, on `setYear`. 011 built none (D76); if it did, stop and report. Add no file to `source/src/`: the build bundles only the files in the fixed `FILES` list at `source/build.mjs:17`, which this order may not change. If the control cannot be built without a new file, stop and say so in the checkpoint and the Result.
2. **Its track.** It runs from 1628 BCE to the last year of the span (the table above). The years before 1628 BCE are marked "to come" at the track's start (D83). The eruption's band, 1618–1584 BCE, and its mark at about 1607 BCE are drawn on the track, each named on asking or on a label built from the data's fields. The span's ends and every mark are numbers in `tools/town/town.json`, so that 028 and 029 change data, not code.
3. **Not shown until a part of 028 is merged (decided, D91 (2), amended by D97).** The control is built whole and tested, but it sits behind one switch in `source/src/`: off in `index.html`, on in `dev.html`. A done-when line checks that the published page shows no year control. In the development page the year can be set only from 1628 BCE to about 1623 BCE, the earliest the town can have stood damaged, and the rest of the track is marked "to come": nothing is dated yet (D34), so a later year would show the living town where the record says it may have stood damaged, then buried. **What is open is a list of stretches in `tools/town/town.json`, each with its first and last year, and not one bound:** the island after the eruption can be built before the town's last months (order 028, 2026-12-26), so the control has to be able to show an open stretch, a stretch "to come" and an open stretch after it. The lane tests that case with made-up stretches in the development page. A handle pushed into a closed stretch stops at its edge, and a step on from there goes to the next open year. 028 and 029 open stretches by changing the data, and the first part of 028 to be merged turns the switch on (D97).
4. **The years as data.** In `tools/town/town.json`, a timeline: each entry a year or a range, what it marks, its source (file and row), its grade, and a field that says whether it is a find, a range, an inference or a liberty. `tools/town/build.mjs` writes what the page needs into the town's data. Write `tools/town/years-check.mjs` beside `tools/town/dig-check.mjs`: it compares every entry with a table of the sources' figures typed into its own file, and fails on a difference. It is fed wrong inputs by the reviewer, not only by the lane.
5. **The two years told apart.** The menu in `source/template.html` names the world's year and the excavation's year so that neither is taken for the other.
6. **The words.** While the switch is off (step 3) the published `#pe` stays as it is, because its sentence is still true there; the replacement is written now and shown with the control. The last sentence of `#pe` in `source/template.html` ("The years on either side of 1628 BCE, through the eruption, are to come.") becomes untrue. The lane writes a replacement whose years come from the data's fields, quotes it before and after in the Result, and changes no other sentence unless this order makes it untrue (then reports it). Chad kept the old sentence (D70 (4)), so the integrator puts the new one to him before the branch is merged.
7. **What moves when the year moves.** With nothing dated, the control moves the sky (011) and nothing else. The record, `docs/end/README.md`, says so, and so does the page's own sentence.
8. **The table of states,** filled from runs, each cell what the viewer sees:

| State | By the control | By a key, if one is added | By itself |
|---|---|---|---|
| Layer Found, dig at a year | | | |
| Layer Inferred | | | |
| Layer Imagined | | | |
| Menu open | | | |
| A change of layer running | | | |
| A play of the dig running | | | |
| On foot inside the town | | | |
| The handle pushed into a stretch marked "to come" | | | |
| Touch | | | |

### The record

`docs/end/README.md`: the control, its years row by row with their sources and grades, the liberty of the eruption's year, the stretches marked "to come" and why, what was measured with the commands, who looked, and that no iPad or phone has seen it. Orders 028 and 029 add their own sections to it.

## Measure

- `checks/build.sh` on its own line.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`. It opens the page at 1628 BCE and has no way to set another year. At the last year the control can reach, read the frame rate with 010's `#measure` and compare it with 010's budget, and in the scripted run below. If the integrator gives the views check a way to set the year before the lane starts, use it.
- `node tools/town/layers.mjs` for a change of year at each detail level, with a missing reading marked as missing.
- A scripted run that reads the page's state every half second through each cell of the table above (`tools/town/shot.mjs`).

## Known gaps

- The eruption's year is a liberty: no source fixes the eruption to a year.
- Every timing is one Mac's.

## Done when

- `checks/build.sh` PASSes, run on its own line.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` PASSes, and the record gives the frame rate at the last year the control can reach, read as Measure says.
- At 1628 BCE the page is the same picture as before this order, view by view: `node tools/town/shot.mjs` takes each view before and after, and the record gives the count of pixels that differ.
- `node tools/town/years-check.mjs` passes, and fails on each wrong input the Result names, one of them the reviewer's.
- `node tools/town/dig-check.mjs` still PASSes: the dig's years are untouched.
- `node tools/town/layers.mjs --quick` holds the frame rate through a change of year at High and at Low, with a missing reading marked as missing.
- The table of states is filled from runs, and `docs/end/README.md` is written with the list of liberties.
- The replacement sentence for `#pe` is quoted before and after in the Result for Chad's wording.
- The published page shows no year control and its `#pe` sentence is unchanged (D91 (2)): a scripted run of `index.html` finds neither the control nor a changed sentence, and the same run of `dev.html` finds the control.
- Everything is committed on `task/018-the-years-of-the-end` (`git log --oneline main..HEAD`), and `git status` shows nothing uncommitted. Nothing is pushed or merged.

## Out of scope

The damaged town and the island after the eruption (028). The eruption itself (029). People, animals, ships, interiors, the sky's own work (011), the town's finish (013), the plants' look (014), the years before 1628 BCE, and any other place.

## Result

## Review
