# 020-interiors-and-wall-paintings: the inside of the West House, and its painted walls as schemes made in code
**Status:** open · **Branch:** `task/020-interiors-and-wall-paintings`

Written on 2026-12-11 by a Claude Fable 5.2 agent. It is the first order for the handoff's later item "Interiors and wall paintings (lane T6; image rights, D6)". **Read by the integrator on 2026-12-17 and corrected from Chad's answers of that day: D85 governs it, with D71 (when it runs), D72 (who reviews), D73 (choices in words) and D74 (pausing).**

**D85: interiors wait for research or for Palyvou 2005, and show the West House.** Room 5 is on the first floor, reached by a stair that no source describes. A wall painting is shown as the wall's scheme in the checked pigments, with no figures drawn; the full composition is never shown before the excavation answers (D6, D46). So the draft's questions of which house, which way to make a painting, and the rights question are decided as far as this order goes, and no chooser page is made. Two questions stay open (the layers, and what a viewer indoors sees when the layer changes); they are Chad's, put to him in words (D73), and called "O-new" until the integrator numbers them.

**It cannot start yet. It waits for two things:**
1. **The house's numbers,** from either source: research lane T15, "one house inside: the West House at Akrotiri" (prompt `docs/research/prompts/T15-one-house.md`, written 2026-12-17, not yet run), run on Gemini Neon and checked in `docs/research/verification/T15.md`; **or** Palyvou 2005, which Chad is borrowing from the Pierce County Library system (O8). Anything taken from the book enters the records only through a check, as law 6 asks; how its pages reach the project, and who checks them, is the integrator's to arrange before the lane starts.
2. **Its turn among the builds (D71).** Builds run one at a time; 020 comes among the orders that wait for research or for the excavation's answer, after 016 and 019 and before 021. It reads the records of 011 (the sky's light), 012 (asking how a thing is known) and 013 (the town's finish), all merged before it.

It runs as **Lane 020** on Claude Fable 5.2 at effort high (D14). Its branch is reviewed by another maker's model, **Astra 6.3 at effort high**, before the integrator checks it (D72); the first review confirms the model's exact name when it starts. It follows "Pausing and resuming" in `docs/tasks/README.md` (D74), with its checkpoint file at `.harness/notes/lane-020-checkpoint.md` in its worktree (ignored by git, so it stays on disk and is not committed). While it waits for Chad's answers after Part A, the checkpoint says so.

```harness-spec
{
 "spec_version": 1,
 "id": "020-interiors-and-wall-paintings",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/020-interiors-and-wall-paintings",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "source/build.mjs",
  "tools/town/",
  "docs/town/",
  "docs/interiors/"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/opening-page/",
  "docs/terrain/",
  "docs/layers/",
  "docs/plants/",
  "tools/terrain/",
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
  "docs/tasks/README.md",
  "docs/town/README.md",
  "docs/layers/README.md",
  "docs/research/verification/T2.md",
  "docs/research/verification/T2b.md",
  "docs/research/verification/T6.md",
  "docs/research/verification/T3d.md",
  "docs/research/verification/T7.md",
  "docs/research/claude/T2_Claude.md",
  "docs/research/claude/T6_Claude.md",
  "docs/research/prompts/T15-one-house.md",
  "docs/tasks/011-the-sky.md",
  "docs/tasks/012-how-it-is-known.md",
  "docs/tasks/013-the-town-made-real.md",
  "tools/town/town.json",
  "tools/town/build.mjs",
  "tools/town/trace.mjs",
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

The town is seen only from outside: every door is shut and every window is a dark opening (liberty A-L13). This order opens **one house, the West House** (D85), so that a viewer can walk in through its door and stand in its rooms, and it makes its painted walls **as schemes in the checked pigments, with no figures** (D85).

1. **Measure first (Part A),** in the development build only, changing no released byte: what the checked record gives for the West House's plan, storeys, rooms, stair and openings; what would have to be invented; and the two ways of finishing a painted wall that this order may build. Then the lane stops for Chad's answers to the two open questions.
2. **Build the inside of the West House (Part B),** so that a walker can go in and out, and up to Room 5 on the first floor.
3. **Build its painted walls as schemes (Part C).** This part may stop.

**The evidence sets the limits.** A room size, a stair, a painting's height or a colour that the checks do not give is not supplied from anywhere else. If the checks give too little to build a room honestly, that room stays shut and the record says so. A short honest inside is a good result; a full invented one is not.

**Who will look at it.** Chad is writing to the excavation (D46, D66). The people who dug these rooms and conserved these paintings may open this page. It claims no approval, support or link with them, and nothing in it may pass for one of their paintings.

## Decisions this order rests on

| | |
|---|---|
| D85 | Interiors wait for research (T15) or Palyvou 2005, and show the West House. Room 5 is on the first floor, reached by a stair no source describes. A painting is shown as the wall's scheme in the checked pigments, with no figures; the full composition is never shown before the excavation answers |
| D6 | Reference images stay out of git. Chad confirmed it "for image rights" after the T6 rights research: a faithful image of a state-owned antiquity needs a licence if it is spread for profit; modern photographs carry their own copyright; re-creating a motif in code falls outside the licence rule. **That is research, not legal advice** |
| D11, D48 | One self-contained page, everything procedural: no image file. A painting is made in code or it is not made |
| D26; standard §4 rule 2 | D26, written for the plants: art "helps decide how an attested plant is drawn and grouped; it never places a plant on the island by itself", and Theran art stays grade B for Thera. The standard's §4 rule 2 says the same of any "plant, animal, object or landscape known only from art". (That a painting, as plaster on its wall, is itself a find, graded as its row in the T6 check is graded, is this order's reading, not D26's) |
| D27 | The project is free and not for sale |
| D31, D38 | Three layers. What was found is Found; what the evidence points to is Inferred; what is there for the experience, and things known only from paintings, is Imagined |
| D62, D78 | Photorealism in every layer, no size budget; the views floor is the limit. A finish that is invented is a liberty, written once for each material. Liberty L-L1 stays: Found shows the excavated buildings whole |
| D46, D66 | The work is shown to the excavators, and the page claims nothing of them. The letter goes before any archive |
| D25, D42, D77 | A viewer must be able to find out how a thing is known. Order 012 builds the asking; this order gives every room and painted wall the fields it needs |
| D73 | Chad answers in words; a chooser page only where pictures decide. This order builds none unless he asks to see pictures |
| D14, D72, D74 | Lane 020 on Claude Fable 5.2 at effort high; Astra 6.3 at effort high reviews the branch; pausing and resuming |

## Read first

Everything in the header's `read_first`:

1. `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`; then D6, D11, D25, D26, D27, D31, D46, D62, D66, D73, D77, D78 and D85 in `docs/DECISIONS.md`; and "Pausing and resuming" in `docs/tasks/README.md`.
2. `docs/HISTORICAL_STANDARD.md`: §3 (grades) and §6 (the liberties, A-L1 to A-L15 and L-L1 onwards). `docs/STANDARDS_AUDIT.md`: the summary and §5.
3. **The house's numbers:** the T15 check, `docs/research/verification/T15.md`, whole, when it exists (from the prompt `docs/research/prompts/T15-one-house.md`), or the checked notes from Palyvou 2005 that the integrator names. Where they revise a row below, they hold.
4. The checks, whole: `docs/research/verification/T2.md` (the West House's rows are T2#30 to T2#43), `docs/research/verification/T2b.md` (the plan, its scale and its rights), `docs/research/verification/T6.md` (pigments, rooms and the rights rows #75 to #90 and #98), `docs/research/verification/T3d.md` (its warning on room and frieze sizes) and `docs/research/verification/T7.md` (row #13, the room being plastered when the town was left). The reports `docs/research/claude/T2_Claude.md` and `docs/research/claude/T6_Claude.md` are read only through their checks.
5. `docs/town/README.md` (what a building is in the data, its rules and liberties), `docs/layers/README.md` (the layers, the wave, the dig's steps) and `docs/ARCHITECTURE.md` (the shader's shared block, the town's table, and §12 on keeping the door open for a headset).
6. The orders this one follows: `docs/tasks/011-the-sky.md`, `docs/tasks/012-how-it-is-known.md` and `docs/tasks/013-the-town-made-real.md`, with their records as merged.
7. The code: `tools/town/town.json`, `tools/town/build.mjs`, `tools/town/trace.mjs`, `tools/town/shot.mjs`, `source/build.mjs` (its fixed `FILES` list at line 17), `source/template.html`, `source/src/main.js`, `source/src/shaders.js`, `source/src/world.js`, `source/src/dev.js`, and the two checks `checks/build.sh` and `checks/views.mjs` (read, never changed).

## The rights question, as D85 settles it for this order

**No agent settles the law.** D6 records what the T6 check found (its rights rows are #75 to #90 and #98). It does not say what a redrawing made from a photograph is in law, whether a composition laid out from published measurements is a "faithful image", or what the excavation and the Ministry would think of either. D85 settles what this order may build:

- **A painted wall is built only as its scheme:** its zones (a dado, the main field, a frieze above the windows: T6#55), each in flat fields of the pigments the T6 check passed, **with no figure or motif drawn**.
- **The full composition is never shown** before the excavation answers Chad's letter (D6, D46). This order does not build it, in any build.
- The worker opens no file in the reference-image folder that git ignores, samples no photograph for a colour or an outline, and traces nothing. The T6 check says the same for its own reason: "Do not sample the local reference photographs".

## The West House, from the checks

The worker checks every row below against the check files before relying on it; this table was made by an agent from a search of the checks, not a full read. The T15 check or the notes from Palyvou 2005 add to it and correct it.

| What | What the checks give | Rows |
|---|---|---|
| The house | Free-standing, at least two storeys, on Triangle Square; entrance refitted, windows made smaller | T2#30, A |
| Ground floor | Storage and food processing; 3a a kitchen; pithoi rooms down a couple of steps | T2#31, B |
| Room 3 | 6.10 × 5.70 m; 33.90 m² (the small difference is unexplained); central column, very large south window, white plaster, loom weights in the south-west corner | T2#32, T2#33, A |
| Room 5 | **On the first floor, in the north-west corner,** about 4 × 4 m (T6#54, A; "Room I.5" in T2#42). Flagstone floor, four windows on each outside wall, cupboards and doors opposite (T2#34, A). Pier-and-window partitions 3.90 m (west) and 4.00 m (north) long, 0.65 m wide, four divisions, clay sill (T2#42, A). The 5 × 5 grid and the 1.50 m eye level are analysis, grade B (T2#35) | T2#34, T2#35, T2#42, T6#54 |
| Room 5's paintings | The Fishermen, a frieze above the windows, a dado (T6#55, A); frieze on three known sides with much Egyptian blue (T6#56, A); pigments of the South Frieze (T6#24: A for Egyptian blue, B for the sea) | T6#24, T6#55, T6#56 |
| Latrine 4b | 1.30 × 1.95 m, to the alley sewer; L-shaped, west and south windows | T2#36, A |
| Rooms 6 and 7 | Room 6 small vessels; Room 7 a corridor with a mud-brick cupboard; **a steep service stair** | T2#37, A |
| The entrance | Door: one leaf, a load-bearing frame, andesite threshold; the window beside it, measured | T2#39, T2#40, T2#41, A, "keep [verify]" |
| The north-east corner | Ashlar quoins, timbers at three levels | T2#43, A |
| **The storey above Room 5** | **Not preserved**; shelter and one north-east room inferred | T2#38, B |

**What is missing from the checks:** the stair's form (where it starts and ends, its flights, steps and width); any ceiling height (the page's 2.8 m is liberty A-L3); a size for any room but 3, 5 and 4b; the inner doors; the heights and lengths of the painted zones (the T3d check says not to use its figures yet, and the T6 check lists them as gaps). T15 is asked for each.

## What the code is today (an agent's map: check each point before relying on it)

- **A building is an outline and a height.** `buildTown` in `source/src/world.js` builds each wall storey by storey round its openings, then the roof, parapet and spout, from `tools/town/town.json` by way of `tools/town/build.mjs` and the packed `source/src/town-data.js`. The search found no room, no inner wall, no floor slab, no stair and no door that opens. An opening is a recess in an outer wall with nothing behind it.
- **Every outline is convex** (liberty A-L12), and a building that is not is several convex parts. A house's inside will not line up with its outline unless the worker checks it part by part.
- **The walker is stopped by a grid.** `main.js` keeps `TGRID` (a building's row number for each cell), `TROW` (four numbers a building, the last two heights) and `SHOWN` (how far each building is shown). One function reads a cell and answers with the height a walker stands on: nothing, the building's top, or a height between while it fades in (D56: a walker is lifted to the roof). **A cell is wholly a building or wholly not.** A walker inside a house, and on a first floor above a ground floor, therefore needs either cells marked as floor at more than one height, or a second, finer map for the opened house. The worker measures the cell size (`TCELL`) and says which.
- **The plan's source may already mark painted rooms.** The T2b check's method says the traced map has walls in one colour and "painted rooms" in another, and that the German version of the map adds room numbers. Whether `tools/town/trace.mjs` keeps either is for the worker to read. Inner walls are in the drawn plan; the tracing took only what closes an outline.
- **The plan's scale is known to about 5%** (T2b, correction 3: about 20.4 px/m east to west and 22.0 north to south), and the drawing has the West House turned about 28° (T2b#31). A room traced from it is good to a few tens of centimetres at best; Room 5's "about 4 × 4 m" is the check on it.
- **The shader's shared block is full** (96 floats; orders 009, 011 and 013 all met it). An inside that needs its own light or its own values goes in the town's table or a buffer of its own.
- **There is no light indoors.** The sun and sky light the world; nothing in the page knows it is under a roof. A room lit only through its windows is the hard part of Part B at D62's look. Order 011's light is the room's light.
- **A layer change and a play of the dig move walls** (`SHOWN`, the wave, the dig's steps). A viewer may be indoors when a house fades. The table below must be filled.
- **The build bundles only the files in the fixed `FILES` list** at `source/build.mjs:17`. A new released file needs its name there.

## You may change

- `index.html`, by rebuilding only.
- `source/src/` and `source/template.html`.
- `source/build.mjs`: **one line only, its fixed list of files (line 17)**, to add the name of a new released file this order writes. Nothing else in it.
- `tools/town/`: the data and tools for the opened house, and a check that compares its numbers with the claims.
- `docs/town/`: the town's record, where this order changes what it says.
- `docs/interiors/`: this order's own record, a new folder.

Nothing else. The Result comes back in the lane's final report and the integrator pastes it into this order; the lane does not edit this file.

## What the lane owes

- Commit each step on its branch, by path. **Never push and never merge.** The integrator checks the branch; Chad merges it into `main` and pushes (`AGENTS.md` §3). The lane does not tell Chad to merge, and does not tell him which page to judge: he asks the integrator.
- Keep the checkpoint file and stop cleanly when asked to pause, or at the stop after Part A ("Pausing and resuming", `docs/tasks/README.md`). The session that resumes reads the checkpoint first, then this order.
- A final report with the Result: what was built part by part, what stopped and why, the liberties, the checks run with their output, the bytes added, who looked at which pictures, and Chad's answers in his words.
- What is the integrator's: the new decisions and O-numbers, the liberties' rows in the standard, the README's figures, the lesson.

## Build

### Part A: measure, in the development build only, then stop

- In `tools/town/`, write the West House as data: each room with its id as the excavators number it, its floor (ground or first), its size, its openings, the stair, and for every value the claim it comes from and one of `sourced`, `inferred`, `weak` or `none`. Copy from the checks cell by cell; add nothing from memory. A check script in `tools/town/` compares every sourced number with a table of the claims typed into the script's own file, and fails on a difference. Feed it two wrong inputs on purpose and record that it failed on both.
- In `docs/interiors/README.md`, a table: what is sourced, what is inferred from the plan, and what would be invented to close each room (ceiling height, the stair to Room 5, inner doors, the lost storey above). Say for each room: built, built with named liberties, or left shut. **Room 5 is reached only by a stair whose form no source describes** unless the T15 check gives one: say what form the stair would take, why, and that it is a liberty.
- In `source/src/dev.js` and files that only the development build includes, prototype the two ways of finishing a painted wall that this order may build, on one wall of Room 5:
  - **(a) Told, not shown.** The wall is finished as plaster where the painting was, with its edge marked, and the painting is named on asking (order 012's mechanism). The fallback for any wall whose scheme the checks do not support.
  - **(b) The scheme in pigments (D85).** The wall's zones as the checks describe them (a dado, the main field, a frieze above the windows: T6#55), each in flat fields of the pigments the T6 check passed, with no figure drawn.
  - The full composition is not prototyped (D85).
- For each: a still from the door and one from the middle of the room, the frame time at view 7, 8 and 9 and indoors against the floor of `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`, the bytes it adds, and the list of liberties it needs.
- **Part A ends with no change to the released page:** `checks/build.sh` passes with `index.html` byte for byte as it was. If the prototypes cannot be kept in development-only files, stop and say why.
- **Then stop.** Write the two questions below, with Part A's figures and stills, in the checkpoint and the Result. The integrator puts them to Chad in words (D73), and a new session resumes from the checkpoint with his answers. The stills go to the **Thera Views** artifact as `AGENTS.md` §6 says, so that he can see them if he wants to.

### Questions for Chad, in words (D73)

- **O-new 1: which layer a room, the stair and a painted wall belong to.** **(leaning)** The rooms as the excavation found them, Room 5 on the first floor among them, are Found, shown whole under liberty L-L1 (D78) with the record saying how much of each the checks say survives; the stair to Room 5, any ceiling, and anything of the lost storey above are Inferred (T2#38 is grade B; the stair's form is a liberty); a painted wall's scheme is Inferred, because its colour values are liberties though its zones and pigments are checked; nothing here is Imagined.
- **O-new 2: what a viewer indoors sees when the layer changes,** or when a play of the dig starts with the house not yet begun. The lane sets out what each course would show, from Part A's runs.

### Part B: the inside of the house

- Build the rooms that Part A marked as built, in `source/src/world.js` and the town's data: floors, the first floor under Room 5, inner walls, the door as an opening a walker passes, the windows as openings that light comes through, the stair, the built-in things the checks place (the column of Room 3, the cupboards of Room 5, the flagstone floor) and nothing movable. **No vessel, loom, bed or person**: finds in a room are their own later order, and A-L13 stands for them; no person is shown before the archaeologists have commented (D84).
- Walking in `source/src/main.js`: in at the door, through inner doors, up the stair to Room 5 and down, never through a wall, never lifted to the roof while standing on a floor. Flying in through a window or the roof: say what happens and build it.
- Every pigment and material indoors names its claim: lime-plaster white (T6#3), flagstone (T2#34), rammed-earth floors and ceilings of trunks and branches (T2#70), timber by kind (T2#76). Every colour value is a liberty (the T6 check gives no measured colour), written once for each material.
- The layers as Chad answered O-new 1.
- A band in `#diag` (in `source/template.html` and `source/src/main.js`) for any new pass. Nothing allocated in a frame.
- A new released file: add its name to the `FILES` list at `source/build.mjs:17`, and change nothing else there.
- If Part C stops, Part B is finished with the painted walls as way (a): plaster, the painting's place marked, named on asking.

### Part C: the painted walls as schemes (may stop)

- Build way (b) (D85) on the walls of the rooms Part B built. It stops, with the reason written down, if the scheme needs a measurement the checks do not hold (the zones' heights above the floor, above all), or if it cannot be told from the original at a glance. A wall it stops on is finished as way (a).
- Pigments as material tokens, each with its claim: haematite-rich red, clay-rich pink, the ochres (T6#5); Egyptian blue and grey-blue riebeckite (T6#12; where riebeckite is named from imaging alone it is an identification by elimination, T6 correction 2); grey of clay and carbon (T6#6); carbon black, manganese black as probable (T6#4); green of yellow ochre with Egyptian blue only where the check places it (T6#18, Xeste 3). The Anafi values (T6#91) may seed the ochres only as a grade-C liberty.
- **No figure and no motif** is drawn on any wall (D85).
- **It must not pass for the original.** No brushwork, no cracks, no ageing painted in to look like the conserved wall; gaps are bare plaster; the page's notice and the room's answer on asking say in one plain sentence, built from data fields, that this is the wall's scheme made in code and not a copy of the painting.
- A painting is at most grade B as evidence of what it shows (standard §4 rule 2; D26). Nothing in the world outside is changed because of a painting indoors.

### The table the lane fills (each cell: what the viewer sees)

| | In at the door on foot | Up the stair to Room 5 | Flying in | Already indoors |
|---|---|---|---|---|
| Found | | | | |
| Inferred | | | | |
| Imagined | | | | |
| A change of layer running | | | | |
| A play of the dig running, the house not yet begun | | | | |
| The menu open | | | | |
| Night | | | | |
| Touch | | | | |
| Low detail | | | | |

## Known gaps

- **The checks hold too little for most rooms** until the T15 check or the notes from Palyvou 2005 exist. Three rooms of the West House have sizes; no stair, no ceiling height and no inner door is measured.
- **The stair to Room 5 has no source** (T2#38, T2#42, T6#54). Unless the T15 check gives one, its form is a liberty.
- **How the records number the storeys differs.** T6#54 puts Room 5 on the "first floor"; T2#38 says the "second storey" is not preserved; T7#13 places a half-plastered room in Rutter's "second-storey bedroom". The integrator's reading of 2026-12-17 is that Room 5 is on the first floor above the ground floor and that the storey above it is lost; the T15 prompt asks the research to settle it, and the lane reads each row whole.
- **The full composition of any painting is not shown** before the excavation answers (D85).
- **The plan is redrawn from a public map with a gap in its chain of rights** (the README and the T2b check say so). Inner walls traced from it carry the same gap.
- **How Palyvou 2005 reaches the project** is not settled: Chad is borrowing the book, and the integrator arranges how its pages are read and checked.
- No finds, no people, no lamps. A room is empty.

## Done when

- `node tools/town/build.mjs` writes the same `source/src/town-data.js` twice (compare the two files with `shasum -a 256`), and the new check script in `tools/town/` exits 0 with every sourced number of the opened house equal to its claim, and exits 1 on each of two wrong inputs fed to it on purpose.
- At the end of Part A `checks/build.sh` prints PASS and `git diff main -- index.html` prints nothing: the released page is unchanged.
- Chad's answers to O-new 1 and 2 are quoted in `docs/interiors/README.md` (`git log --oneline main..HEAD -- docs/interiors/README.md` shows the commit).
- After Part B, and after Part C if it is built, `checks/build.sh` prints PASS and `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS.
- `cd source && npm run build:dev` builds a `dev.html` from which `node tools/town/shot.mjs` has taken stills from the door, from each built room, from the stair and from the square outside, and has run a scripted walk in, up to Room 5 and out that reads the page's own state every half second; the stills are saved under `.harness/views/` and named in the Result.
- The table of states is filled from runs and is in `docs/interiors/README.md` (`git status` shows nothing uncommitted).
- `docs/interiors/README.md` lists every liberty for the integrator to copy into the standard, gives every room, material and painted wall its claims and grade, says who looked at which pictures, and says that no iPad or phone has seen it.
- No figure or motif is drawn on any wall: the Result gives the `grep` over `source/src/` that looked for figure-drawing code, and what it looked for.
- `git diff main -- source/build.mjs` shows, at most, names added to the `FILES` list.
- Everything is committed on `task/020-interiors-and-wall-paintings` (`git log --oneline main..HEAD`). Nothing is pushed or merged.

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

- Finds in the rooms (vessels, looms, furniture), lamps, people and animals: liberty A-L13 stands for them, and each is a later order.
- The full composition of any painting (D85), in any build.
- Any second house, and the insides of the 420 rule-built houses.
- The outside finish of the town (order 013), the sky's light (order 011) and the asking itself (order 012).
- Any image file, any traced or sampled photograph, and anything from the reference-image folder that git ignores (D6, D11).
- The integrator's files, the checks and the research folders.

## Result
(To be filled in by the worker's report and the integrator.)

## Review
(To be filled in after the review by another maker's model, the integrator's check, and Chad's look.)
