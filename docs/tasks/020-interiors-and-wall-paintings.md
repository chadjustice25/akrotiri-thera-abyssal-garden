# 020-interiors-and-wall-paintings: the inside of one excavated house, and how a painted wall is made in code
**Status:** open · **Branch:** `task/020-interiors-and-wall-paintings`

Written on 2026-12-11 by a Claude Fable 5.2 agent, as a draft that neither the integrator nor Chad has read. It is the first order for the handoff's later item "Interiors and wall paintings (lane T6; image rights, D6)". The research it builds from is in and checked (lanes T2, T2b, T6 and T3d). Five choices are Chad's; the order is written to their leanings, marked **(leaning)**, each called "O-new" until the integrator numbers it, and they are put to him on one chooser page before anything is built into the released page.

It runs as **Lane 020** on Claude Fable 5.2 at effort high, and its branch is reviewed by another maker's model, Astra 6.2 at high, before the integrator checks it (D14, D68).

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
  "docs/town/README.md",
  "docs/layers/README.md",
  "docs/research/verification/T2.md",
  "docs/research/verification/T2b.md",
  "docs/research/verification/T6.md",
  "docs/research/verification/T3d.md",
  "docs/research/claude/T2_Claude.md",
  "docs/research/claude/T6_Claude.md",
  "docs/tasks/011-the-sky.md",
  "docs/tasks/012-how-it-is-known.md",
  "docs/tasks/013-the-town-made-real.md",
  "tools/town/town.json",
  "tools/town/build.mjs",
  "tools/town/trace.mjs",
  "tools/town/shot.mjs",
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

The town is seen only from outside: every door is shut and every window is a dark opening (liberty A-L13). This order opens **one house**, so that a viewer can walk in through its door and stand in its rooms, and it settles **how a wall painting is made in this page**, before any painting is built.

1. **Measure and choose first (Part A),** in the development build only, changing no released byte: what the checked record gives for one house's plan, storeys, rooms and openings; what would have to be invented; and two or three ways to make a painted wall in code. Chad chooses on one page.
2. **Build the inside of the chosen house (Part B),** so that a walker can go in and out.
3. **Build its paintings in the chosen way (Part C).** This part may stop.

**The evidence sets the limits.** A room size, a painting's height or a colour that the checks do not give is not supplied from anywhere else. If the checks give too little to build a room honestly, that room stays shut and the record says so. A short honest inside is a good result; a full invented one is not.

**Who will look at it.** Chad is writing to the excavation (D46, D66). The people who dug these rooms and conserved these paintings may open this page. It claims no approval, support or link with them, and nothing in it may pass for one of their paintings.

## Decisions this order rests on

| | |
|---|---|
| D6 | Reference images stay out of git. Chad confirmed it "for image rights" after the T6 rights research: a faithful image of a state-owned antiquity needs a licence if it is spread for profit; modern photographs carry their own copyright; re-creating a motif in code falls outside the licence rule. **That is research, not legal advice** |
| D11, D48 | One self-contained page, everything procedural: no image file. A painting is made in code or it is not made |
| D26 | Theran art is grade B for Thera as evidence of what it shows ("shown is not present"). The painting itself, as a thing found on a wall, is a find |
| D27 | The project is free and not for sale |
| D31, D38 | Three layers. What was found is Found; what the evidence points to is Inferred; what is there for the experience, and things known only from paintings, is Imagined |
| D62 | Photorealism in every layer, no size budget; the views floor is the limit. A finish that is invented is a liberty, written once for each material |
| D46, D66 | The work is shown to the excavators, and the page claims nothing of them. The letter goes before any archive |
| D25, D42 | A viewer must be able to find out how a thing is known. Order 012 builds the asking; this order gives every room and painting the fields it needs |

## Read first

1. `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`; then D6, D11, D26, D27, D31, D46, D62 and D66 in `docs/DECISIONS.md`.
2. `docs/HISTORICAL_STANDARD.md`: §3 (grades) and §6 (liberties A-L1 to A-L15 and L-L1 to L-L10). `docs/STANDARDS_AUDIT.md`: the summary and §5.
3. The checks, whole: `docs/research/verification/T2.md` (the house's rows are T2#30 to T2#43 for the West House), `docs/research/verification/T2b.md` (the plan, its scale and its rights), `docs/research/verification/T6.md` (pigments, rooms and the rights rows #75 to #90 and #98) and `docs/research/verification/T3d.md` (its warning on room and frieze sizes). The reports `docs/research/claude/T2_Claude.md` and `docs/research/claude/T6_Claude.md` are read only through their checks.
4. `docs/town/README.md` (what a building is in the data, its rules and liberties), `docs/layers/README.md` (the layers, the wave, the dig's steps) and `docs/ARCHITECTURE.md` (the shader's shared block, the town's table, and §12 on keeping the door open for a headset).
5. The orders this one follows: `docs/tasks/011-the-sky.md`, `docs/tasks/012-how-it-is-known.md` and `docs/tasks/013-the-town-made-real.md`.
6. The code: `tools/town/town.json`, `tools/town/build.mjs`, `tools/town/trace.mjs`, `tools/town/shot.mjs`, `source/template.html`, `source/src/main.js`, `source/src/shaders.js`, `source/src/world.js`, `source/src/dev.js`, and the two checks `checks/build.sh` and `checks/views.mjs` (read, never changed).

## The rights question, put plainly

**No agent settles this.** D6 records what the T6 check found (its rights rows are #75 to #90 and #98). It does not say what a redrawing made from a photograph is in law, whether a composition laid out from published measurements is a "faithful image", or what the excavation and the Ministry would think of either. The order therefore does three things:

- The worker opens no file in the reference-image folder that git ignores, samples no photograph for a colour or an outline, and traces nothing. The T6 check says the same for its own reason: "Do not sample the local reference photographs".
- Part A puts the question to Chad as **O-new (rights)**, with the ways of making a painting ranked from the one furthest from a reproduction to the one nearest.
- **(leaning)** Nothing of Part C is merged into the released page until Chad has answered, and the leaning is that the excavation's answer to his letter is waited for where a painting is shown as a composition. Part B does not wait on it.

## The candidates, from the checks

The worker checks every row below against the check files before relying on it; this table was made by an agent from a search of the checks, not a full read.

| House | What the checks give | Paintings | What is missing |
|---|---|---|---|
| **West House** **(leaning)** | Free-standing, at least two storeys, on Triangle Square; entrance refitted, windows made smaller (T2#30, A). Ground floor storage and food processing, 3a a kitchen (T2#31, B). Room 3: 6.10 × 5.70 m, 33.90 m², central column, very large south window, white plaster (T2#32, T2#33, A). Room 5: about 4 × 4 m, flagstone floor, walls of piers and windows on the two outside walls, cupboards and doors opposite (T2#34, T2#42, A; T6#54, A). Latrine 4b, 1.30 × 1.95 m (T2#36, A). Rooms 6 and 7, a steep service stair (T2#37, A). Entrance door and the window beside it, measured (T2#39, T2#41, A, "keep [verify]"). Second storey not preserved (T2#38, B) | Room 5: the Fishermen, a frieze above the windows, a dado (T6#55, A); frieze on three known sides with much Egyptian blue (T6#56, A); pigments of the South Frieze (T6#24: A for Egyptian blue, B for the sea) | No room size but Rooms 3, 5 and 4b. No stair geometry. No ceiling height (the page's 2.8 m is liberty A-L3). The 5 × 5 grid and the 1.50 m eye level are analysis, grade B (T2#35). Frieze heights and lengths: the T3d check says not to use them yet, and the T6 check lists them as gaps |
| Complex Beta | Two storeys, about 260 m²; B1 and B6 upper storey (T6#48, A). Beta 1 and 2 became semi-basements; flagstone floors above (T2#61, A). Paintings on pisé party walls; the Monkeys fell into Beta 6 from upstairs (T2#62, A) | Beta 6 rocks and colours, observed and not analysed (T6#30, B); no Egyptian blue on the Beta 6 monkeys, rocks or river (T6#53, A); gaps in B6, 110 boxes of fragments (T6#96, A) | Room sizes. The east wing is destroyed (T2b#53) |
| Delta 2 | The Spring Fresco: ground floor, three walls (T6#46, A); seven swallows, lilies in threes (T6#28, B) | The best known single room | The room's size and openings: none found in the checks. The walls' sizes are a listed gap of the T6 check |
| Xeste 3 | Three storeys, 283 m², 15 ground-floor rooms, two stairs (T2#19, A); polythyra, lustral basin (T2#20 to T2#23) | Nearly all rooms painted (T6#60, keep the hedge); room-by-room programme (T6#61) | Far too large for a first inside; the plan of its rooms is not in the checks |
| House of the Ladies | Three storeys, 184 m², light-well, stairs (T2#44 to T2#47, A) | Papyri in Room 1, Ladies in the corridor (T2#46); papyri "all bright blue", not analysed (T6#63, B) | Room sizes; the building for the Ladies needs another source (T6#58) |

**The leaning is the West House, and inside it Room 5 with the way to it**, because it is the one room in the checks with a size, a floor, both window walls measured, a door and a named set of paintings. **Which house is Chad's (O-new: the house).**

## What the code is today (an agent's map: check each point before relying on it)

- **A building is an outline and a height.** `buildTown` in `source/src/world.js` builds each wall storey by storey round its openings, then the roof, parapet and spout, from `tools/town/town.json` by way of `tools/town/build.mjs` and the packed `source/src/town-data.js`. The search found no room, no inner wall, no floor slab, no stair and no door that opens. An opening is a recess in an outer wall with nothing behind it.
- **Every outline is convex** (liberty A-L12), and a building that is not is several convex parts. A house's inside will not line up with its outline unless the worker checks it part by part.
- **The walker is stopped by a grid.** `main.js` keeps `TGRID` (a building's row number for each cell), `TROW` (four numbers a building, the last two heights) and `SHOWN` (how far each building is shown). One function reads a cell and answers with the height a walker stands on: nothing, the building's top, or a height between while it fades in (D56: a walker is lifted to the roof). **A cell is wholly a building or wholly not.** A walker inside a house therefore needs either cells marked as floor at a height, or a second, finer map for the opened house. The worker measures the cell size (`TCELL`) and says which.
- **The plan's source may already mark painted rooms.** The T2b check's method says the traced map has walls in one colour and "painted rooms" in another, and that the German version of the map adds room numbers. Whether `tools/town/trace.mjs` keeps either is for the worker to read. Inner walls are in the drawn plan; the tracing took only what closes an outline.
- **The plan's scale is known to about 5%** (T2b, correction 3: about 20.4 px/m east to west and 22.0 north to south), and the drawing has the West House turned about 28° (T2b#31). A room traced from it is good to a few tens of centimetres at best; Room 5's "about 4 × 4 m" is the check on it.
- **The shader's shared block is full** (96 floats; orders 009, 011 and 013 all met it). An inside that needs its own light or its own values goes in the town's table or a buffer of its own.
- **There is no light indoors.** The sun and sky light the world; nothing in the page knows it is under a roof. A room lit only through its windows is the hard part of Part B at D62's look. If order 011 (the sky) is merged, its light is the room's light; if it is not, the worker says so and uses today's.
- **A layer change and a play of the dig move walls** (`SHOWN`, the wave, the dig's steps). A viewer may be indoors when a house fades. The table below must be filled.

## You may change

- `index.html`, by rebuilding only.
- `source/src/` and `source/template.html`.
- `tools/town/`: the data and tools for the opened house, and a check that compares its numbers with the claims.
- `docs/town/`: the town's record, where this order changes what it says.
- `docs/interiors/`: this order's own record, a new folder.

Nothing else. The Result comes back in the lane's final report and the integrator pastes it into this order; the lane does not edit this file.

## What the lane owes

- A final report with the Result: what was built part by part, what stopped and why, the liberties, the checks run with their output, the bytes added, who looked at which pictures, and Chad's answers in his words.
- The integrator merges and publishes. The lane does not push, does not merge, does not tell Chad to merge, and does not tell him which page to judge: he asks the integrator.
- What is the integrator's: the new decisions and O-numbers, the liberties' rows in the standard, the README's figures, the lesson.

## Build

### Part A: measure and choose, in the development build only

- In `tools/town/`, write the opened house as data: each room with its id as the excavators number it, its floor, its size, its openings, and for every value the claim it comes from and one of `sourced`, `inferred`, `weak` or `none`. Copy from the checks cell by cell; add nothing from memory. A check script in `tools/town/` compares every sourced number with a table of the claims typed into the script's own file, and fails on a difference. Feed it two wrong inputs on purpose and record that it failed on both.
- In `docs/interiors/README.md`, a table for the chosen house: what is sourced, what is inferred from the plan, and what would be invented to close each room (ceiling height, stair, inner doors, the upper storey). Say for each room: built, built with named liberties, or left shut.
- In `source/src/dev.js` and files that only the development build includes, prototype the ways to make a painting, on one wall of one room. At least these three; each must be built and timed, not only the leaning:
  - **(a) Told, not shown.** The wall is finished as plaster where the painting was, with its edge marked, and the painting is named on asking (order 012's mechanism, if merged; a caption built from data fields if not). Furthest from a reproduction.
  - **(b) The scheme in pigments.** The wall's zones as the checks describe them (a dado, the main field, a frieze above the windows: T6#55), each in flat fields of the pigments the T6 check passed, with no figure drawn. **(leaning)**
  - **(c) The composition in flat fields.** Figures and motifs laid out from published descriptions and measurements, drawn by rule in code, in the checked pigments, with every gap in the surviving painting left as bare plaster. Nearest to a reproduction; it carries the rights question and the most liberties, and every measurement it needs is at present a gap in the checks.
- For each way: a still from the door and one from the middle of the room, the frame time at view 7, 8 and 9 and indoors against the floor of `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`, the bytes it adds, and the list of liberties it needs.
- One chooser page with pick buttons and a note box whose answer a session can read: the house; the way of making a painting; the rights question; which layer a room and a painting belong to; what a viewer indoors sees when the layer changes. Every option he could pick is shown built.
- **Part A ends with no change to the released page:** `checks/build.sh` passes with `index.html` byte for byte as it was. If the prototypes cannot be kept in development-only files, stop and say why.

### Part B: the inside of the house

- Build the rooms that Part A marked as built, in `source/src/world.js` and the town's data: floors, inner walls, the door as an opening a walker passes, the windows as openings that light comes through, the built-in things the checks place (the column of Room 3, the cupboards of Room 5, the flagstone floor) and nothing movable. **No vessel, loom, bed or person**: finds in a room are their own later order, and A-L13 stands for them.
- Walking in `source/src/main.js`: in at the door, through inner doors, up a step and down, never through a wall, never lifted to the roof while standing on a floor. Flying in through a window or the roof: say what happens and build it.
- Every pigment and material indoors names its claim: lime-plaster white (T6#3), flagstone (T2#34), rammed-earth floors and ceilings of trunks and branches (T2#70), timber by kind (T2#76). Every colour value is a liberty (the T6 check gives no measured colour), written once for each material.
- The layers: **(leaning)** the excavated ground-floor rooms are Found; an upper storey, a ceiling or a stair that does not survive is Inferred (T2#38 is grade B); nothing here is Imagined. Found shows a room as far as it was found: if the checks do not say how high a wall stands, the worker says so and does not answer it by drawing the room whole in silence (liberty L-L1, the audit's §5).
- A band in `#diag` for any new pass. Nothing allocated in a frame.
- If Part C stops, Part B is finished with the painted walls as option (a): plaster, the painting's place marked, named on asking.

### Part C: the paintings (may stop)

- Build the way Chad chose, for the rooms Part B built. It stops, with the reason written down, if Chad has not answered the rights question, if the way chosen needs a measurement the checks do not hold, or if it cannot be told from the original at a glance.
- Pigments as material tokens, each with its claim: haematite-rich red, clay-rich pink, the ochres (T6#5); Egyptian blue and grey-blue riebeckite (T6#12; where riebeckite is named from imaging alone it is an identification by elimination, T6 correction 2); grey of clay and carbon (T6#6); carbon black, manganese black as probable (T6#4); green of yellow ochre with Egyptian blue only where the check places it (T6#18, Xeste 3). The Anafi values (T6#91) may seed the ochres only as a grade-C liberty.
- **It must not pass for the original.** No brushwork, no cracks, no ageing painted in to look like the conserved wall; gaps are bare plaster; the page's notice and the room's answer on asking say in one plain sentence, built from data fields, that this is a scheme made in code and not a copy of the painting.
- A painting is at most grade B as evidence of what it shows (D26). Nothing in the world outside is changed because of a painting indoors.

### The table the lane fills (each cell: what the viewer sees)

| | In at the door on foot | Flying in | Already indoors |
|---|---|---|---|
| Found | | | |
| Inferred | | | |
| A change of layer running | | | |
| A play of the dig running, the house not yet begun | | | |
| The menu open | | | |
| Night | | | |
| Touch | | | |
| Low detail | | | |

## Known gaps

- **The checks hold too little for most rooms.** Three rooms of the West House have sizes; no stair, no ceiling height and no inner door is measured. Palyvou 2005 and 2019, Doumas 1992 and Televantou 1994 are named by the checks as the places to look, and none is in the project's library. A research lane on one house's rooms and its paintings' sizes may have to run before Part C, and perhaps before more than two rooms of Part B.
- **The rights question is open** and is not an agent's to close.
- **No light indoors exists in the engine.** Part B's look depends on order 011, and on order 013 for the materials outside the door. This order follows both; if either is not merged, the lane says what it used instead.
- **The plan is redrawn from a public map with a gap in its chain of rights** (the README and the T2b check say so). Inner walls traced from it carry the same gap.
- The second storey of the West House does not survive (T2#38). Room 5 is on the first floor (T6#54): the room this order leans to is reached by a stair whose form is not in the checks.
- No finds, no people, no lamps. A room is empty.

## Done when

- `node tools/town/build.mjs` writes the same `source/src/town-data.js` twice (compare the two files with `shasum -a 256`), and the new check script in `tools/town/` exits 0 with every sourced number of the opened house equal to its claim, and exits 1 on each of two wrong inputs fed to it on purpose.
- At the end of Part A `checks/build.sh` prints PASS and `git diff main -- index.html` prints nothing: the released page is unchanged.
- The chooser page exists with all five choices, every built option shown, and its address and Chad's answers, read back from the page's storage and quoted, are in `docs/interiors/README.md` (`git log --oneline main..HEAD` shows the commit).
- After Part B, and after Part C if it is built, `checks/build.sh` prints PASS and `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS.
- `cd source && npm run build:dev` builds a `dev.html` from which `node tools/town/shot.mjs` has taken stills from the door, from each built room and from the square outside, and has run a scripted walk in and out that reads the page's own state every half second; the stills are saved under `.harness/views/` and named in the Result.
- The table of states is filled from runs, at every option Chad was offered that was built, and is in `docs/interiors/README.md` (`git status` shows nothing uncommitted).
- `docs/interiors/README.md` lists every liberty for the integrator to copy into the standard, gives every room, material and painting its claims and grade, says who looked at which pictures, and says that no iPad or phone has seen it.
- Everything is committed on `task/020-interiors-and-wall-paintings` (`git log --oneline main..HEAD`). Nothing is pushed or merged.

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

- Finds in the rooms (vessels, looms, furniture), lamps, people and animals: liberty A-L13 stands for them, and each is a later order.
- Any second house, and the insides of the 420 rule-built houses.
- The outside finish of the town (order 013), the sky's light (order 011) and the asking itself (order 012).
- Any image file, any traced or sampled photograph, and anything from the reference-image folder that git ignores (D6, D11).
- The integrator's files, the checks and the research folders.

## Result
(To be filled in by the worker's report and the integrator.)

## Review
(To be filled in after the review by another maker's model, the integrator's check, and Chad's look.)
