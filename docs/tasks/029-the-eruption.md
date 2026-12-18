# 029-the-eruption: the eruption shown phase by phase, as dramatically as the evidence allows
**Status:** open · **Branch:** `task/029-the-eruption`

Written on 2026-12-17 by a Claude agent for the integrator, from D83 and from the old Part D of the draft order 018 (written 2026-12-11), which D83 replaced. Governed by D37, D62, D71, D72, D73, D74 and D83. **It is a draft and it cannot start yet.** It waits for research lane T13, "the eruption phase by phase" (prompt `docs/research/prompts/T13-the-eruption.md`), to be run and checked (`docs/research/verification/T13.md`), and for order 018 (the year control) to be merged. **This order holds no volcanological figure of its own:** every height, duration, distance, colour and look comes from the T7 and T13 checks, and the section "What the research must supply" names what is needed. Its open questions are Chad's, answered in words (D73), and are called "O-new" until the integrator numbers them.

It runs as **Lane 029** on Claude Fable 5.2 at **effort xhigh** (D83; D14 keeps xhigh for the hardest shader and lighting passes). Its branch is reviewed by another maker's model, Astra 6.3 at effort high, before the integrator checks it (D72). It follows "Pausing and resuming" in `docs/tasks/README.md` (D74), with its checkpoint file at `.harness/notes/lane-029-checkpoint.md` in its worktree.

**When it runs (D71).** Builds run one at a time. This order comes after every build of D71's first sequence (010 to 023, with 018's year control), after the air (D76), and after 028 (the damaged town and the island after), which D71 lists before it. If 028 is held for its research, the integrator says whether this order runs first; then the years after the eruption stay "to come" on the control.

```harness-spec
{
 "spec_version": 1,
 "id": "029-the-eruption",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/029-the-eruption",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "source/build.mjs",
  "tools/town/",
  "tools/eruption/",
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
  "docs/town/",
  "tools/plants/",
  "tools/terrain/",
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
  "docs/research/verification/T7.md",
  "docs/research/prompts/T13-the-eruption.md",
  "docs/tasks/010-the-page-measures-itself.md",
  "docs/tasks/011-the-sky.md",
  "docs/tasks/017-sound-above-the-water.md",
  "docs/tasks/018-the-years-of-the-end.md",
  "docs/tasks/028-the-damaged-town-and-the-island-after.md",
  "tools/town/town.json",
  "tools/town/shot.mjs",
  "tools/town/layers.mjs",
  "source/build.mjs",
  "source/template.html",
  "source/src/main.js",
  "source/src/shaders.js",
  "source/src/world.js",
  "source/src/dev.js",
  "source/src/audio.js",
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

When the viewer moves the year to the eruption (drawn at about 1607 BCE, a recorded liberty, inside the band of 1618–1584 BCE that the control shows; D83), the page shows the eruption **in its phases as the deposits record them**: the warning ash, the eruption column, the surges, and the flows into the sea (D83's list; the T13 check may divide them further). It is shown **as dramatically as the evidence allows**, and **each phase's height, timing and look is graded**, so that a viewer can tell what is measured from what is drawn by analogy. The viewer watches it **from a safe standpoint, such as the sea** (D83).

Chad's words, on a caption over a break in place of the eruption: "That's not dramatic enough for an digital archaeological simulation"; on the eruption phase by phase: "Approved and I'm excited!" (D83). D62 asks for photorealism in every layer, and D37 calls the disaster "a wonderful teaching tool". **The tension is the order's whole difficulty:** the audit's §5 warns that a real-looking picture can carry more certainty than its evidence. The answer here is not a plainer picture (D62) but a graded one: every phase on screen says what it rests on, and every look taken from another volcano says so.

**The evidence sets the limits.** A phase, a height, a colour or a wave that no checked row gives is not drawn. Stopping a phase short, with the reason written down, is a good result.

## Decisions this order rests on

| | |
|---|---|
| D37 | The years run through the end of the town: "the damaged and emptied town, the eruption and the island it left". |
| D83 | The eruption is shown in its phases as the deposits record them, as dramatically as the evidence allows, each phase's height, timing and look graded, seen from a safe standpoint such as the sea. An order of its own on Fable 5.2 at effort xhigh, after a research lane on the eruption's volcanology. The eruption's year is about 1607 BCE, a liberty; the control shows 1618–1584 BCE as a band. |
| D62 | Photorealism in every layer; a finish that is invented is a liberty, written once for each kind of thing. |
| D31, D38 | Three layers. Grades B and C, and liberties with evidence for them, are Inferred; liberties made for the experience are Imagined. |
| D11, D48 | Everything is made in code: no image, model or sound file. |
| D82 | Sound above the water is made in code; 017 builds the wind and birdsong. |
| D84 | No person is shown before the archaeologists of the excavation have commented. No person is shown in this order at all. |
| D46 | The work is shown to the excavation; the page claims nothing of them. |
| D73 | Chad answers in words; a chooser page only where pictures decide. |
| D71, D72, D74 | The run order, the reviewer, and pausing and resuming. |

## Read first

Everything in the header's `read_first`:

- The rules and where things stand: `AGENTS.md`, `HANDOFF.md`, `LESSONS.md`, `docs/DECISIONS.md` (D11, D31, D37, D46, D62, D71 to D74, D82 to D84), `docs/HISTORICAL_STANDARD.md` (§3, §4, §6, §7), `docs/STANDARDS_AUDIT.md` (its summary and §5, whole), `docs/ARCHITECTURE.md` (§4 and §6), `docs/WORLD_CLOCK.md` (§1), `docs/tasks/README.md` ("Pausing and resuming").
- The records: `docs/layers/README.md`, and the record of the year control in `docs/end/` (written by 018; 028 adds to it).
- The research: **the T13 check, whole, when it exists** (`docs/research/verification/T13.md`, from the prompt `docs/research/prompts/T13-the-eruption.md`), and the T7 check, `docs/research/verification/T7.md`: its table (the eruption's rows), its "Corrections to apply before building" (Correction 5 on wind directions above all) and its "Can the timeline be used?" table, steps 5 to 8. Where the T13 check revises a T7 row, the T13 check holds.
- The orders: `docs/tasks/010-the-page-measures-itself.md` (the budget), `docs/tasks/011-the-sky.md` (the sky the column rises into), `docs/tasks/017-sound-above-the-water.md` (the sound above the water), `docs/tasks/018-the-years-of-the-end.md` (the control), `docs/tasks/028-the-damaged-town-and-the-island-after.md` (the island after). Read the records of each as merged.
- The tools: `tools/town/town.json` (the control's years), `tools/town/shot.mjs`, `tools/town/layers.mjs`, and `source/build.mjs` (its `FILES` list).
- The page: `source/template.html`, `source/src/main.js`, `source/src/shaders.js`, `source/src/world.js`, `source/src/dev.js`, `source/src/audio.js`.
- The checks, which the lane reads and may not change: `checks/build.sh`, `checks/views.mjs`.

## What the research must supply

This order puts in no figure. Before building, the lane writes a table in `docs/end/README.md` with one row for each item below and each phase, giving the value, its row in the T7 or T13 check, and its grade, or "none" where neither check passes it. **What has "none" is not drawn**, or is drawn only as a liberty that the integrator accepts before it is built.

1. **The phases and their order** as the deposits record them, with any pause between them (T13 topic A; T7's eruption rows; T7's timeline, steps 5 to 8).
2. **For each phase:** the vent's position; the height of the column or cloud and how it changed; its duration and how that is estimated; the speed, reach and temperature of surges and flows; the size and range of thrown blocks; the deposit it left at Akrotiri (T13 topic A).
3. **The look:** the colour of each column, cloud and deposit; how dark it grew and for how long; lightning; how flows looked on the sea; floating pumice (T13 topic B). Each from Thera's own evidence where it exists, else from a named eruption elsewhere, graded C.
4. **The sound,** if the check passes any, under the same rule (T13 topic B).
5. **Where it can be watched from:** the places from which each phase could be seen, how much of the column showed above the horizon from each, and the nearest place where an observer could have survived (T13 topic C). This fixes the "safe standpoint" of D83.
6. **The winds:** which way the ash was carried in each phase (T7 Correction 5: the deposits give where the ash went, not where the wind came from).
7. **The interval before:** from the warning ash to the main eruption (T13 topic D), which places the warning ash on the control.
8. **The season and the hour,** where any source gives them (T13 topic E). The T7 check's "Gaps" says the time of day is not known from any source; if the T13 check agrees, the hour shown is a liberty.
9. **Waves in the sea,** only at sites the T13 check grades, with their grade (T13 topic F). A wave at a site the check does not pass is not drawn.

## You may change

- The page: `index.html` (only as a fresh build), `source/src/`, `source/template.html`.
- `source/build.mjs`: **one line only, its fixed list of files (line 17)**, to add the name of each new released file this order writes. Nothing else in that file.
- The eruption's data, its tools and its check: `tools/eruption/` (new).
- The control's years: `tools/town/`, for the eruption's entries in the town's data and the reach of the control, and nothing else there.
- The records: `docs/layers/`, and this order's own sections of the record in `docs/end/`.

Nothing else. The standard's liberties table is the integrator's: list each new or reworded liberty in the record and in the final report.

## What the lane owes

- Commit each step on its branch, by path. **Never push and never merge.** The integrator checks the branch; Chad merges it into `main` and pushes (`AGENTS.md` §3).
- Keep the checkpoint file and stop cleanly when asked to pause, or at each stop this order names ("Pausing and resuming", `docs/tasks/README.md`). The session that resumes reads the checkpoint first, then this order.
- The Result comes back in the lane's final report; the integrator pastes it into this order.
- The closing report does not tell Chad to merge, and does not tell him which page to judge: he asks the integrator.
- Say who looked at every picture. Say that no iPad or phone has seen any of it.

## Build

### Part A: the eruption as data, and the questions

1. **Read the T13 check,** `docs/research/verification/T13.md`. If it does not exist, stop: this order cannot start.
2. **The table of what the research supplies** (above), in `docs/end/README.md`.
3. **The data.** Write the phases into `tools/eruption/eruption.json`: each phase with its order, its start and length on the eruption's own clock, its height, its look and its sound as the table has them, and for every value its row, its grade and one mark of `sourced`, `inferred`, `weak` or `none`, as in `tools/plants/plants.json`. Write `tools/eruption/check.mjs`: it compares every sourced value with a table of the checks' figures typed into its own file and fails on a difference, and it refuses a value marked `none`. Feed it wrong inputs, one of them the reviewer's.
4. **The questions for Chad, in words (D73),** written with their options and what each rests on, in the checkpoint and the Result. Then **stop**: the integrator puts them to Chad, and a new session resumes from the checkpoint with his answers.
   - **O-new 1: how the eruption is played.** The phases take far less than a year (the T7 check's timeline, steps 7 and 8), so the year control alone cannot show them. The lane sets out ways to pass through them (for example a play that runs the phases at a chosen speed, with a clock of the eruption's own time beside it, and a pause at each phase with its grade) and how the viewer starts, pauses and leaves it. No leaning.
   - **O-new 2: where the viewer stands.** D83 says a safe standpoint such as the sea; item 5 above gives the places. Whether the viewer is taken there when the year reaches the eruption, or offered it, and what a viewer on foot in the town sees if the year is moved there.
   - **O-new 3: which layer the eruption is shown in.** Its deposits are found (the T7 rows on the deposits at Akrotiri); its heights and timings are mostly B; its look is largely C. The lane sets out what each layer would show; no leaning.

### Part B: the build

After Chad's answers, in `source/src/` and `source/template.html`:

1. **Each phase as `tools/eruption/eruption.json` gives it,** at D62's look, in the order the deposits record, with the land, the sea and the sky (011) responding as the checked rows say: the warning ash falling on the town and the land; the column rising; the surges and flows running to the sea; the light of the day changing with the column. Nothing that the table marks `none`.
2. **The grades on screen.** Each phase, as it plays, names itself and its grade on a line in `source/template.html` built from the data's fields; a look taken from another eruption says so. 012's way of asking how a thing is known reaches the eruption if 012 is merged.
3. **The standpoint** as Chad answered O-new 2, in `source/src/main.js`.
4. **The sound,** if item 4 above passes any, made in code (D11) in `source/src/audio.js` beside 017's.
5. **The control.** The eruption's year opens on the year control (`tools/town/town.json`), and the play runs as Chad answered O-new 1. After the last phase the page goes on to 028's island after if 028 is merged; if not, the years after stay "to come".
6. **No person, no body and no victim** is shown in `source/src/` (D84; the T4 check: no bodies were found). No ship fleeing (021's).
7. New released files: add each name to the `FILES` list at `source/build.mjs:17`, and change nothing else there.
8. `#diag` (in `source/template.html` and `source/src/main.js`) gains a band for each new pass. Nothing allocated in a frame. The frame-pace floor holds through every phase at every detail level; where it cannot, the lane lowers the cost, not the floor, and if it cannot it stops that phase and reports.
9. **The words.** The page's sentences this order makes untrue are changed, each replacement built from the data's fields where it can be, and quoted before and after in the Result. The About text says, in one sentence, that the eruption is drawn from the deposits and named studies, graded phase by phase, and that its look is partly taken from other eruptions.

### The table of states the lane fills (each cell: what the viewer sees)

| | Started by the control | Started by a key, if one is added | Already playing |
|---|---|---|---|
| Found | | | |
| Inferred | | | |
| Imagined | | | |
| On foot in the town | | | |
| At the standpoint | | | |
| Menu open | | | |
| A change of layer running | | | |
| Paused, then the year moved | | | |
| Touch | | | |
| Low detail | | | |

### The record

This order's sections of `docs/end/README.md`: the table of what the research supplied, each phase with its rows and grades, every liberty, Chad's answers in his words, what was measured with the commands, who looked at which pictures, and that no iPad or phone has seen it. The pictures of each phase are published to the **Thera Views** artifact as `AGENTS.md` §6 says, for Chad to see.

## Measure

- `checks/build.sh` on its own line.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`. It opens the page at 1628 BCE and has no way to set a year or a phase. Inside each phase, read the frame rate with 010's `#measure` and in a scripted run of the development page (`tools/town/shot.mjs`) that reads the page's state every half second through the whole eruption, at each detail level, twice, with the runs that disagree. If the integrator gives the views check a way to set the year before the lane starts, use it.
- `node tools/town/layers.mjs` for a change of layer during the eruption, with a missing reading marked as missing.

## Known gaps

- Everything waits for the T13 check. What it does not pass is not drawn.
- The eruption's year is a liberty (D83); the hour is not known from any source opened by T7.
- Much of the look will be grade C, from other eruptions. That is allowed, and graded; it is never shown as Thera's own record.
- A column of ash at photoreal quality is the costliest thing this page has drawn. The frame-pace floor may force a plainer phase; if it does, the record says which and why.
- Every timing is one Mac's. Nobody has seen it on an iPad or a phone.

## Done when

- The T13 check exists (`test -s docs/research/verification/T13.md`), and `docs/end/README.md` holds the table of what the research supplied, every row with its source and grade or "none".
- `node tools/eruption/check.mjs` exits 0 on `tools/eruption/eruption.json`, and exits 1 on each wrong input the Result names, one of them the reviewer's.
- Chad's answers to O-new 1 to 3 are quoted in `docs/end/README.md` (`git log --oneline main..HEAD -- docs/end/README.md` shows the commit), or Part B is not started, with the reason.
- `checks/build.sh` PASSes, run on its own line.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` PASSes, and the record gives the frame rate inside each phase, read as Measure says, at or above the same floor.
- At 1628 BCE the page is the same picture as before this order, view by view: `node tools/town/shot.mjs` takes each view before and after, and the record gives the count of pixels that differ.
- `node tools/town/years-check.mjs` (from 018) passes with the eruption's entries, and `node tools/town/dig-check.mjs` still PASSes.
- `git diff main -- source/build.mjs` shows, at most, names added to the `FILES` list.
- The table of states is filled from runs, and no person, body or victim is in the page: the Result gives the `grep` over `source/src/` and `source/template.html` that looked, and what it looked for.
- Everything is committed on `task/029-the-eruption` (`git log --oneline main..HEAD`), and `git status` shows nothing uncommitted. Nothing is pushed or merged.

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

The year control (018). The damaged town and the island after (028). People, animals, ships, interiors; the sky's own work (011); the sound of the land (017); the eruption's effects on any other place; and any figure that the T7 and T13 checks do not pass.

## Result

## Review
