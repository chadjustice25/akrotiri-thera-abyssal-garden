# 029-the-eruption: the eruption shown phase by phase, as dramatically as the evidence allows
**Status:** open · **Branch:** `task/029-the-eruption`

Written on 2026-12-17 by a Claude agent for the integrator, from D83 and from the old Part D of the draft order 018 (written 2026-12-11), which D83 replaced. Governed by D37, D62, D71, D72, D73, D74 and D83. **Read against T13's check by the integrator on 2026-12-26** (`docs/research/verification/T13.md`): the research is enough to build from, with the rulings under "What the T13 check supplies". It waits now only for its turn, for order 018 (the year control) and for 028's Part B (the island after), which is where the eruption ends. **This order holds no volcanological figure of its own:** every height, duration, distance, colour and look comes from the T7 and T13 checks, and the section "What the research must supply" names what is needed and what was found. Its open questions are Chad's, answered in words (D73), and are called "O-new" until the integrator numbers them.

It runs as **Lane 029** on Claude Fable 5.2 at **effort xhigh** (D83; D14 keeps xhigh for the hardest shader and lighting passes). Its branch is reviewed by another maker's model, Astra 6.3 at effort high, before the integrator checks it (D72). It follows "Pausing and resuming" in `docs/tasks/README.md` (D74), with its checkpoint file at `.harness/notes/lane-029-checkpoint.md` in its worktree.

**When it runs (D71).** Builds run one at a time. This order comes after every build of D71's first sequence (010 to 023, with 018's year control), after the air (D76), and after 028's Part B (the island after). **It does not wait for 028's Part A,** the damaged town, which is held for the excavators' reports (2026-12-26): ruling 7 below says what that means here.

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
  "docs/research/verification/T13.md",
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
- The research: **the T13 check, whole** (`docs/research/verification/T13.md`; its §3 corrects T13's report, which is read only through the check, law 6), and the T7 check, `docs/research/verification/T7.md`: its table (the eruption's rows), its "Corrections to apply before building" (Correction 5 on wind directions above all) and its "Can the timeline be used?" table, steps 5 to 8. Where the T13 check revises a T7 row, the T13 check holds.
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
8. **The season and the hour,** where any source gives them (T13 topic E). The T7 check's "Gaps" says the time of day is not known from any source, and the T13 check agrees: the hour shown is a liberty.
9. **Waves in the sea,** only at sites the T13 check grades, with their grade (T13 topic F). A wave at a site the check does not pass is not drawn.

### What the T13 check supplies (the integrator, 2026-12-26)

Copied from `docs/research/verification/T13.md` as corrected there, with T7's row where it adds something. The lane copies its data from the checks, not from this table.

| Phase | What happened, in order | Height or size | How long | Look | Where the ash or flow went |
|---|---|---|---|---|---|
| **0, the warning ash** | Four layers with no real pause between them; vent on the island in the bay (T13#1 A, #3 B) | Column 8.5 ± 1.54 km (T13#5, B); up to 20 cm of ash in the south of Thera (T13#1, A), about 3 cm at Akrotiri (T7#42, B) | First layer about 40 minutes (T13#2, B). Then a pause before phase 1: "some days to weeks" (T13#42, B), or a few months and no more than a year (T13#38, B) | none | South (T13#4, #5, B) |
| **1, the great column** | A strong earthquake just before (T13#13, B). Pumice falls; one lull, of unknown length (T13#9, B); one thin surge near the end (T13#8, A). Vent between today's Nea Kameni and Fira (T13#11, B) | 11.6, 14.3, 18.0, 28.4, then 21.7 km (T13#6, B); an older estimate of the peak is 36 ± 5 km (T13#11, B). Pumice up to 6 m thick (T13#10, A) | "Several hours" (T13#15, B); by the computed figure at least about 3 (T13#32, C) | Pumice grey, then white (T13#7, A); not hot enough to burn (T13#14, B); rafts of it on the sea (T13#14, B; size from Krakatau, #77, C) | South-south-east, then south-east, east and north-east (T13#6, B) |
| **2, the surges** | Water reaches the vent. Hundreds of surges in all directions, while the column still stands (T13#17 B, #16 A) | Blocks up to 5 m thrown out (T13#18, B). **Height of the clouds: none** | **none** | Wet, fine ash at first (T13#16, A). 100–250 °C (T13#16, B) | All directions (T13#17, B). **Speed: none** |
| **3, the cool, wet flows** | One or two massive flows, with no break after phase 2 (T13#22, B) | Up to 55 m thick at the caldera wall (T13#21, A) | **none** | White (T13#70, A). 0–300 °C (T13#21, B) | **Speed: none** |
| **4, the hot flows** | Hot, fluid flows build three fans, north-west, east and south (T13#24, A). Rain and at least four mudflows (T13#26, B). Most of the collapse, probably now (T13#28, B; #27 leaves it open) | Up to 80 m thick offshore (T13#24, A) | **none** | Tan (T13#24, A). 200–400 °C (T13#24, B) | "Several kilometres" beyond the shore (T13#85, B). **Speed: none** |
| **After** | The caldera is still closed to the sea. The sea breaks in at the north-west and fills it (T13#29, B) | Waves up to about 200 m inside the caldera, under about 10 m outside (T13#66, B) | Under 2 days once the inlet is 20 m deep (T13#29, B); the time to cut the inlet: none | none | — |

- **The whole, from phase 1 to the end:** "perhaps a day to no more than a few days", one author's account (T13 §5, T13-1, C).
- **Lightning:** the deposits fit phases 1 and 2 best and phases 3 and 4 least (T13#68, B). How it looked is Krakatau's in 1883 (T13#75, C; keep its three observers apart).
- **Darkness:** more than a day, perhaps a few, near the island (T13#72, C).
- **Sound:** none of Thera's own; "like the distant roars of heavy guns" is Krakatau's (T13#74, C).
- **Season:** see ruling 4. **Hour:** no source gives one (T13 §8).
- **Waves at Thera:** the east coast, run-up about 6 m, between phases 3 and 4 (T13#50, #51, B, known only at second hand); none likely in phases 0 and 1 (T13#52, B). The sites in Crete and Turkey are outside this page's world.

**The integrator's rulings (2026-12-26).** Each is a liberty for the lane to list, unless it says otherwise.

1. **Three things have no figure and may still be drawn:** how fast the surges and flows ran, how high their clouds rose, and how long phases 2, 3 and 4 lasted. Without them the phases cannot be shown at all. The lane chooses values, says what they were chosen from, and the page says "not known" for each on screen. They are marked `none` in the data with the drawn value in a field of its own, so that `tools/eruption/check.mjs` can never pass one as sourced. **The clock** shows hours in phase 1 only; from phase 2 on it shows the order of events and no hours.
2. **The column follows T13#6** (28.4 km at its peak). The older 36 km is recorded beside it.
3. **The vent** starts on the island in the bay and moves into the bay's water. Druitt has it move north and McCoy south-west (T13#20, #17, both B): the page follows Druitt, whose phase scheme it uses, and records the other.
4. **The month is June** (B): it is the one month inside all three readings, spring and summer (T13#47), May or June (T13#48) and June or early July (T13#46). The lane records that a paper arguing for May has not been read (T13#49). **The hour is a liberty.**
5. **The pause before phase 1 is not drawn to length.** The control moves by years, and both readings of the pause fit inside one, so the warning ash opens the play and a line says that the wait was days to months.
6. **First flows at the town:** buildings turned them aside in four places (T13#19, B). McCoy gives two reasons, slow flows or flows that separated. Neither is shown as settled.
7. **The town is not shown from close by during the eruption while 028's Part A is held.** By then it was damaged and empty (`docs/WORLD_CLOCK.md` §1), and no such town exists to draw. From the standpoint at sea it is far off. A viewer on foot is taken to the standpoint, or offered it (O-new 2).
8. **The end of the play is 028's island after** (its Part B): bare ash, the caldera open to the sea.
9. **No safe distance is known** (T13#88, C). (Rulings 7 and 9 were put to Chad, who agreed to both on 2026-12-26: "I agree with both of the two rulings.") Thera's own deposits show flows running several kilometres past the shore (T13#85, B); elsewhere they have crossed 30 to 80 km of water (T13#86, C); and people in boats may have been killed at sea in phase 2 (T13#87, C). The nearest islands, Anafi and Ios, are 33 and 37 km off (T13#81, C), and the page's land data is a square of 25.6 km with Thera in it. So the page never calls its standpoint safe: it says that nobody could have been sure of living there.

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

1. **Read the T13 check,** `docs/research/verification/T13.md`, whole, and the nine rulings above.
2. **The table of what the research supplies** (above), in `docs/end/README.md`.
3. **The data.** Write the phases into `tools/eruption/eruption.json`: each phase with its order, its start and length on the eruption's own clock, its height, its look and its sound as the table has them, and for every value its row, its grade and one mark of `sourced`, `inferred`, `weak` or `none`, as in `tools/plants/plants.json`. Write `tools/eruption/check.mjs`: it compares every sourced value with a table of the checks' figures typed into its own file and fails on a difference, and it refuses a value marked `none`. Feed it wrong inputs, one of them the reviewer's.
4. **The questions for Chad, in words (D73),** written with their options and what each rests on, in the checkpoint and the Result. Then **stop**: the integrator puts them to Chad, and a new session resumes from the checkpoint with his answers.
   - **O-new 1: how the eruption is played.** The phases take far less than a year (the T7 check's timeline, steps 7 and 8), so the year control alone cannot show them. The lane sets out ways to pass through them (for example a play that runs the phases at a chosen speed, with a clock of the eruption's own time beside it, and a pause at each phase with its grade) and how the viewer starts, pauses and leaves it. No leaning.
   - **O-new 2: where the viewer stands.** D83 says a safe standpoint such as the sea; item 5 above gives the places. Whether the viewer is taken there when the year reaches the eruption, or offered it, and which of the two happens to a viewer on foot in the town (ruling 7: they do not stay there). Say for each place what the viewer sees: from 12 km off, the top of a 28 km column stands about 67° up, and from 33 km about 41°; both are plain geometry.
   - **O-new 3: which layer the eruption is shown in.** Its deposits are found (the T7 rows on the deposits at Akrotiri); its heights and timings are mostly B; its look is largely C. The lane sets out what each layer would show; no leaning.

### Part B: the build

After Chad's answers, in `source/src/` and `source/template.html`:

1. **Each phase as `tools/eruption/eruption.json` gives it,** at D62's look, in the order the deposits record, with the land, the sea and the sky (011) responding as the checked rows say: the warning ash falling on the land, seen from the standpoint (ruling 7); the column rising; the surges and flows running to the sea; the light of the day changing with the column. Nothing that the table marks `none`.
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

- What the T13 check does not pass is not drawn, except for the three things of ruling 1.
- **No source gives** a speed for any surge or flow, a height for their clouds, a length for phases 2 to 4, or an hour of the day (T13 §8). The primary paper for the phase scheme, Druitt 2014, was not opened by the lane or by its check.
- The eruption's year is a liberty (D83), and so is the hour.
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
