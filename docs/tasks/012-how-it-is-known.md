# 012-how-it-is-known: the page links to its records, and the world answers "how do we know?" where the viewer points
**Status:** open · **Branch:** `task/012-how-it-is-known`

Written on 2026-12-11, as a draft that neither the integrator nor Chad has read. It was written by a session Chad asked for the next work orders, from the records and from its own map of the code. The number 012 and its place among the other drafts of that day are the integrator's to confirm. Chad decided what it is for in November (D25, D42), and the standards audit of 2026-12-07 names it as the project's second most serious gap. It needs no new research: it shows what the data files already hold. Four choices are Chad's ("O-new", to be numbered by the integrator): the order is written to their leanings, marked **(leaning)**, and they are put to him in one small chooser.

It runs as **Lane 012** on Claude Fable 5.2 at effort high (D14), and its branch is reviewed by another maker's model, Astra 6.2 at high, before the integrator checks it (D68; unghost's `ROUTING.md` §4).

```harness-spec
{
 "spec_version": 1,
 "id": "012-how-it-is-known",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/012-how-it-is-known",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "tools/town/",
  "tools/known/",
  "docs/town/",
  "docs/known/"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/opening-page/",
  "docs/layers/",
  "docs/terrain/",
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
  ".gitignore",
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
  "docs/layers/README.md",
  "docs/town/README.md",
  "docs/town/build-report.json",
  "docs/terrain/README.md",
  "docs/plants/README.md",
  "docs/research/verification/T8.md",
  "docs/research/verification/T2.md",
  "docs/research/verification/T2b.md",
  "docs/tasks/009-order-of-the-dig.md",
  "tools/town/town.json",
  "tools/town/build.mjs",
  "tools/town/dig-check.mjs",
  "tools/town/shot.mjs",
  "tools/terrain/edits.json",
  "tools/plants/plants.json",
  "tools/plants/rules.json",
  "source/template.html",
  "source/src/main.js",
  "source/src/world.js",
  "source/src/shaders.js",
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

A viewer who stands in this world cannot find out how anything in it is known. The standards audit says so in these words: "A viewer cannot find out, from the page, how anything is known. Nothing in the world is labelled (D25). The page does not link to the repository, the standard, the liberties table or any source." D42 calls the answer central to the project: "The world must be able to answer 'how do we know?' where the viewer stands".

This order gives the page that answer, from the data it is already built from:

1. **The page links to its records:** the repository, the evidence rules with the liberties table, and the standards audit with its gaps.
2. **Pointing at a building names it and says how it is known:** the excavators' modern label where the data has one, its layer, how its outline was made, the year its excavation began with how sure that is, and the checked claims it rests on.
3. **Pointing at the land or at planted ground does the same for a kind of thing:** the restored ring, the island in the bay, a field of barley.
4. **A list of what was found,** from which the viewer can go to each place (this part may stop).

**The rule of work order 009's caption holds for every word.** Each label, year, grade and claim shown comes from a field of a data file. Outside those fields the page uses only a short list of fixed words of the interface. **Write no sentence about the past.**

**The evidence sets the limits.** A name, a year or a grade that the data does not hold is not supplied: the card says that it is not given. No ancient name exists for any building, street or square, and none is made up (historical law 4).

**Who will look at it.** Chad is writing to the excavation (D46, D66), and the people who dug the site may open this page. It claims no approval, support or link with them. It says who made each check: AI agents, and no archaeologist.

## Decisions this order rests on

| | |
|---|---|
| D25 | Marking and labelling what has been found waits for its own work order. This is that order **for places and kinds of thing.** Objects, wall paintings and statues are not in the world yet and stay out |
| D42 | The world must be able to answer "how do we know?" where the viewer stands |
| D22, D24 | The excavated walls are redrawn from a public map; everything beyond is reconstruction by rule; the two rule-built houses on Telchines Street stay, marked as reconstruction |
| D31, D38 | Three cumulative layers, called Found, Inferred and Imagined. A change never reloads, rebuilds or pauses the world |
| D50 | A claim about the modern excavation is graded by how close its source stands to the season. **This grade is the year's, not the wall's:** the card must say which thing a grade belongs to |
| D69, D70 | The dig plays the first time Found is chosen, in 3 seconds. T8's "unnamed masses" is shown as "unnamed buildings". The About sentence on the dig's years is Chad's approved wording with one clause the integrator added |
| D43 | Keep the door open for a headset: say in the record which parts depend on a flat screen |
| D46, D66 | The work is shown to the excavators, and the page claims nothing of them |
| D62 | No size budget; the frame-pace floor of the views check is the limit. What was found is told from what was added "by the layers themselves, the notice and the liberties table": this order is how the page lets a viewer reach all three |
| D14, D68 | The lane runs on Claude Fable 5.2 at effort high; Astra 6.2 reviews |
| O-new | **(leaning)** Four choices: "Choices for Chad" below |

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. The lessons of work order 009 apply most: a label copied from a research table is not yet a label for a viewer; write the table of states against ways in before calling a control checked; try every option of a choice; a check is fed wrong inputs; a report that skips a missing value reports a success.
- `docs/DECISIONS.md`: the decisions above. `docs/HISTORICAL_STANDARD.md`: the six laws, §3 (both grade tables) and §6 (the liberties table). `docs/STANDARDS_AUDIT.md`: its summary, the rows 4.4 to 4.6 and 7.3, and §5.
- `docs/research/verification/T8.md` §2 (the years) and §4 (the gaps, with the names of the excavators' 1994 plan). `docs/research/verification/T2.md` and `docs/research/verification/T2b.md`: their summaries, and the rows the town's data cites.
- `docs/layers/README.md` §10: how the dig's caption is built and what the review of work order 009 changed. `docs/tasks/009-order-of-the-dig.md`: its Result and Review.
- `docs/town/README.md` and `docs/town/build-report.json`; `docs/terrain/README.md`; `docs/plants/README.md` §2 to §5. You may not change the last two.
- `docs/ARCHITECTURE.md` §4.1, §4.5 and §12.
- The data: `tools/town/town.json` (`masses`, `open`, `layers.dig`), `tools/terrain/edits.json`, `tools/plants/plants.json` and `tools/plants/rules.json`. The tools: `tools/town/build.mjs` (the packing, and how the caption's rows are made), `tools/town/dig-check.mjs` (the model for this order's check) and `tools/town/shot.mjs` (pictures and scripted runs from `dev.html`).
- The page: `source/src/main.js` (the town's table, the walker's collision, the dig's caption, `key()`, `touch`, `capture`), `source/src/world.js` (`buildTown` and its `grid`), `source/src/shaders.js` (how a thing is shown, and where the plants' kind of ground is worked out), `source/src/dev.js` (`dev.state`, `dev.dig`) and `source/template.html` (the menu rows, the key list `#k`, the About text `#x`, the caption `#dc`, the stats line `#i`).
- `checks/build.sh` and `checks/views.mjs`: you may not change either.

### How the page works today, as mapped on 2026-12-11

The session that wrote this order mapped the code by reading and `grep`, and ran nothing. **A map made by an agent is a claim: check each point against the code before relying on it.**

- **A building's number already reaches the page, as a grid.** `buildTown` in `source/src/world.js` fills `grid`, a `Uint16Array` of `TGW` by `TGH` cells of `TCELL` (0.25 m), with a row number for each cell a building stands on. `source/src/main.js` holds it as `TGRID`, with `TROW` (four numbers a row; the walker's code reads `TROW[o + 2]` and `TROW[o + 3]` as the ground and the top) and `SHOWN` (how far each row is drawn now, from the layer and the dig). The walker's collision reads all three (the function under the comment "Collision follows what is shown"). **No pick exists:** `grep` for `ray`, `pick` and `unproject` finds nothing in `main.js`.
- **That number is a row of the page's table, not an id of the data.** No id such as `xeste3_w` reaches the page. The only labels in the page are in `TOWND.rows` of `source/src/town-data.js`, written by `tools/town/build.mjs`: one entry for each line of the dig's caption (step, label, note, drawn, count), not one for each building.
- **The data has more than the page shows.** In `tools/town/town.json` each of the 43 masses has `label`, `storeys`, `claims` (32 of the 43 have at least one), `note` and `dig` (`begun`, `sure`, `grade`, `label`, `t8`); 15 have `status: "reconstructed"` and the rest take their status from the share of outline on drawn walls. `build.mjs` gives each built thing `label`, `group`, `partOf`, `status` and `by` (`'plan'` or `'rule'`); a house by rule has the label `'house by rule'`. Counted on 2026-12-11 with a one-line `node -e` over the file: measure again.
- **`note` holds sentences about the past** that the worker of order 002 wrote for builders (for example the note on Cenotaph Square). Nobody has read them as text for a viewer.
- **The mouse is locked to the canvas in the world** (`capture`, `pointerlockchange` in `main.js`), so on a computer "where the viewer points" is the centre of the view. A link cannot be clicked while the pointer is locked.
- **Touch:** one handler, `touch`, on `touchstart`, `touchmove`, `touchend` and `touchcancel`; a held finger turns the view like a joystick. A tap is not told from a drag today.
- **Keys taken** (`key()` in `main.js`): `W A S D E Q X`, `Space`, `Shift`, `1` to `9`, `T L K M H R`, `[ ] , .` and `Esc`; `F` in `dev.html`.
- **Text over the world:** the stats line `#i`, the dig's caption `#dc` at the bottom right, and the menu's button `#o`.
- **The About text `#x` is one paragraph.** Its addresses (Wikimedia, Creative Commons, OpenStreetMap, EMODnet) read as plain text there: check whether any is an anchor today.
- **The gate refuses** a script or image with a source address, a stylesheet link, `fetch(`, `import(`, `new Worker(` and `XMLHttpRequest` in `index.html`. An anchor a visitor may follow is none of these. `checks/views.mjs` fails on any address the page asks for by itself.
- **The land's edits are not in the page.** `tools/terrain/edits.json` has, for E0 to E9 and `rock`, a `name`, `claims`, a `liberty` and for some a `grade` (E0, E3, E6, E8 and `rock` have no `grade` field). `source/src/terrain-data.js` is the packed ground; nothing in it says which edit shaped a point.
- **The plants are placed by the graphics card,** in cells round the viewer (`docs/plants/README.md` §2). JavaScript may not know which plant stands at a point. `tools/plants/rules.json` has eight kinds of ground under `where`, and a recipe for each of the 23 plants drawn; `tools/plants/plants.json` has each plant's `name`, `latin`, `layer`, `gradeOnThera`, `formClaims` and `monthClaims`.

### The checked claims this order shows

This order adds no claim. It shows the ones the data files cite, by lane and number (`T2b#52`, `T1#14`, T8 §2 by row), each checked in `docs/research/verification/`. The check of Part B prints every claim the page can show beside the file it should stand in, and marks any it could not find there.

## You may change

- `tools/town/` (the build: one record for each row of the page's table; the picture tool only to reach the new state; the dig's check only if a field it reads is renamed)
- `tools/known/` (new: the tool that gathers what the page may say from the three data files, and its check)
- `source/src/` (the page's code, and the generated data)
- `source/template.html` (the links of Part A, the card's element, one menu row, the list of Part D, the key list, and the sentences Part A names; nothing else)
- `index.html` (rebuilt from the source folder, never edited by hand)
- `docs/town/` and `docs/known/` (the records)

The terrain's and the plants' tools, data and records are read and never changed. Everything else belongs to the integrator. If this work shows that one of those files is wrong, say so in the Result.

## What the lane owes

unghost's `~/Developer/agent-lab/unghost/docs/harness/CONTRACTS.md` §1.4 holds for this order. In short:

1. The deliverable is commits on the task branch. Uncommitted work is not done.
2. Never weaken a check or its input to make it pass.
3. Never bend the page to fit a check. If the order, a check and a rule cannot all be met, stop on that item and write it in the Result under **Spec conflict**.
4. A blank this order leaves is a question for the Result, not a thing to fill from a neighbouring file. That holds above all for a name, a year, a grade or a source.
5. Write what got in the way in the Result under **Harness note**.
6. **The closing report goes to the integrator's records.** It does not tell Chad to merge, to push or which page to open: the integrator merges and publishes, and Chad asks the integrator which page to look at.

## Build

Commit each part by itself. Stage by path, never `git add -A`. Take the baseline of "Measure" before any change.

### Part A: the link

- Put three links in the About text `#x`, as anchors that open in a new tab and that the page never follows by itself:
  - the repository, `https://github.com/chadjustice25/akrotiri-thera-abyssal-garden`;
  - the evidence rules and the liberties table, `https://github.com/chadjustice25/akrotiri-thera-abyssal-garden/blob/main/docs/HISTORICAL_STANDARD.md`;
  - the standards audit, `https://github.com/chadjustice25/akrotiri-thera-abyssal-garden/blob/main/docs/STANDARDS_AUDIT.md`.
- **Where.** At the head of `#x`, before its first sentence, which is quoted here so that it is found and left as it is: "Thera (Santorini) is the island's later name and Akrotiri a modern village's: the Bronze Age names of the island and of the town are not known, and every building, street and square is called by a modern excavation label."
- **The words (leaning, O-new 4; Chad has not read them):** "How each thing here is known is in the project's records: its evidence rules and its table of liberties [link], a check of this work against the London Charter and the Seville Principles, made by an AI agent, with the gaps it found [link], and everything else [link]. No archaeologist has reviewed this work." Each of its four statements stands in `README.md` or `docs/STANDARDS_AUDIT.md`: find the sentence it rests on and quote it in the record. Change no other sentence of the page unless this order makes it untrue, and then report it.
- Confirm against `checks/build.sh` and `checks/views.mjs` that an anchor is not a thing loaded at run time: both must PASS, and the page must ask for no address when it is opened with no connection. Add no `preconnect`, `prefetch` or the like.
- Confirm that each of the three addresses answers, and say when it was tried.
- A link cannot be followed while the pointer is locked: it is reached with the menu open. Say so in the record.

### Part B: asking the world about a building

- **One record for each row of the page's table.** `tools/town/build.mjs` writes, with the packed town, a small table: for each row, which record it shows. A record holds only fields of the data: the label; whether it is part of a larger building (`group`, `partOf`); its layer; how its outline was made (on the excavated plan, reconstructed inside the plan, by rule); the dig's `begun`, `sure`, `grade` and day; and `claims`. The houses by rule share one record.
- **Copy, do not compose.** Where a field is empty the record is empty, and the card shows the fixed words for "not given". T8's label "unnamed masses" goes through the same `layers.dig.shownAs` that work order 009 added (D70).
- **`note` is not shown** in this order: its sentences were written for builders and nobody has checked them as text for a viewer. List every note in the record, so that the integrator can have them checked for a later order.
- **The pick.** From the eye, along the direction of the view (the centre of the screen on a computer and on foot; the point tapped on a touch screen), step through `TGRID` and the ground's height until the line goes under a roof that is drawn or under the ground, or passes a longest distance (a parameter). What is not drawn now (`SHOWN` at 0) cannot be picked: the line passes through it. It uses a few preallocated numbers and **allocates nothing**, whether it runs once at a press or in every frame. A second pass on the graphics card is not wanted; if you find the pick cannot be right without one, stop and write a **Spec conflict** (and such a pass would owe `#diag` a band).
- **The card** is one element over the world, built once at load like the dig's caption, and filled only when the thing picked changes. It shows, each on its own line and each from the record: the label; the layer by its name (Found, Inferred, Imagined); how the outline was made; "Excavation begun" with the year, with how sure where that is not "to the year", and **the year's grade named as the year's**; the claims by lane and number; and the liberty where the data names one.
- **Fixed words.** Keep one list of every fixed word of the interface the card uses, in the source, and print it in the Result. A word that says something about the past is not a fixed word.
- **The card must not cover** the stats line `#i`, the dig's caption `#dc` or the menu's button `#o`, on a wide screen or on a phone held upright (where the page is turned on its side).
- **Ways in:** one free key on a computer (add it to the key list `#k`), a tap on a touch screen (a touch that ends soon and near where it began: both limits are parameters, and a drag must still turn the view), and the options of O-new 1. A second press, or pointing at nothing, puts the card away.
- Add `dev.ask` to `source/src/dev.js` (ask from a given place and direction; return the record's id and the card's text), and show what is picked in `dev.state()`, so that `tools/town/shot.mjs` can test it by script.

**The table of states against ways in.** Fill the last column for every cell as built, by a scripted run that reads `dev.state()`, and put the table in the record. The middle column is this order's ruling; if one cannot be met, stop on it.

| State | What a pick does | As built (the lane fills this in) |
|---|---|---|
| Inferred shown, at rest | Names the building under the mark, Found or Inferred | |
| Found shown, the dig at today | Names Found buildings; where an Inferred building stood the line passes to the ground | |
| Found shown, the dig stopped on a year | A place not yet begun is not drawn and cannot be picked | |
| A play of the dig running | A pick waits or answers for what is drawn at that moment: say which, and that the card never names a thing the picture does not show | |
| A change of layer under way | The same rule as a play | |
| The dig's caption shown | Both are readable; neither covers the other | |
| The menu open | No pick; an open card is put away or left: say which | |
| On foot, in a street | Names the wall faced, not the house behind the viewer | |
| On foot, on a roof | Names the building stood on when looking down | |
| Flying high over the town | Names the building under the mark, up to the longest distance; beyond it, nothing | |
| Under water | Nothing, or the land's kind (Part C) | |
| Excavated edge shown (key `L`) | The same as without it | |
| Touch: a tap | A pick at the point tapped | |
| Touch: a drag, and a second finger down | No pick; the view turns as today | |
| A phone held upright | The tap lands where the finger is, with the page turned | |
| Night | The same as by day | |
| `#diag` in the address | The same; the bands are untouched | |

### Part C: the land and the plants, by kind

- Write `tools/known/build.mjs`. It reads `tools/terrain/edits.json`, `tools/plants/plants.json` and `tools/plants/rules.json`, changes none of them, and writes a small generated file in the source folder with one record for each kind: the name, the layer, the grade **where the file has one**, the claims and the liberty. Every word in it is a field of those files.
- **The land.** Find out whether the page can tell, at a point, which edit made the ground there, by a rule that reads only fields of `edits.json` (for example the centre and axes of E7, the site and radius of E8) and is checked against `node tools/terrain/build.mjs --dump`, which writes only the grid it is given. Where it can, a pick on bare ground shows that kind's record. **Where it cannot, do not draw a boundary by eye:** that kind is shown only in the list of Part D, and the Result says which.
- **The plants.** Find out whether JavaScript can work out the kind of ground at a point as the shader does. If it can, a pick on open ground shows the kind of ground and the plants its rule may place there, under fixed words that say it is a rule and not the plant under the mark. If a second copy of the shader's rule would be needed, it must be compared with the shader at sample points by a script; if that cannot be done, stop the plants here and list them in Part D.
- **If all of Part C stops,** Parts A, B and D stand without it: a pick on ground shows nothing, and the record says why.

### Part D: the list (may stop)

- One row in the menu opens a list built from the same records: every place of T8's table with its label, year, sureness and the year's grade, in the dig's order, then the kinds of Part C. Here the claims are links to their check files in the repository (built by rule from the lane's name; a lane with no file gets no link).
- **"Go"** on a row of a place puts the viewer at a standpoint that looks at it, by one rule for every place (distance and height from its size: parameters), and closes the menu. It changes neither the layer nor the dig's year; a row whose place is not drawn now says so with the caption's fixed words.
- **Stop this part** if the list cannot be made readable on a phone held upright, or if a standpoint by rule lands inside a building for places you cannot mend by a parameter. The card then stays the only way in, and the Result says so.

### Choices for Chad: one small chooser, not a gallery

Four things are his (O-new 1 to 4). Build each as a parameter, **try and check every option, not only the leaning,** and put them on one page, **Thera Known 012**: each option defined in a sentence with one still or short clip, a pick button on each and a box for a note, stored with the page so that a session can read his answer (collection `answers`).

| Choice | Options |
|---|---|
| **1. When the world answers** | (a) **(leaning)** Only when asked: the key, or a tap. (b) By itself, when the mark has rested on a thing for half a second. (c) Both: the label by itself, the whole card when asked. |
| **2. How much the card says at once** | (a) **(leaning)** Everything, in one small card. (b) The label and the layer; the rest at a second press. |
| **3. Builders' labels** (for example "house by rule", "unnamed, east side of Dactyls Street") | (a) **(leaning)** Shown as the data has them. (b) Shown through a list of replacements that Chad approves, as "unnamed buildings" was (D70). Either way the Result lists every label the page can show. |
| **4. The words of Part A, and where the links stand** | (a) **(leaning)** In the About text only, in the words above. (b) Also as one line on the opening page. He may change the words. |

Build to the leanings. Do not ask Chad what he saw on his own devices, and do not wait for his answer to finish the order.

### The record

`docs/known/README.md`: how the pick works and what it cost; the table of states as built; every label and every fixed word the page can show; the notes that were left out; what Part C could and could not place; the choices put to Chad; the measurements; what depends on a flat screen (D43); who looked; and the liberties, numbered K-L1 on. The liberties table of the standard is the integrator's: write the rows here and the integrator copies them. Expect at least these: a rule-built house answers as one kind, not as a house; a building's parts are named as the data splits them; a pick on planted ground names what the rule may place, not the plant seen. `docs/town/README.md` and `docs/town/build-report.json`: what changed in the town's build.

## Measure

Every time is this Mac's. Take the baseline in the same run, before any change, and run each set more than once.

- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`, before and after.
- Frame times at views 7, 8 and 9 with option 1(b) on, where the pick runs in every frame: the mean, the longest frame and how many ran over 33 ms. A row with no measurement is marked missing and nothing is claimed for it.
- The JavaScript heap across 200 picks, with the `heap` step of `tools/town/shot.mjs`.
- The page's size before and after (`cd source && npm run size`). It has no budget; report the figure.

## Known gaps

- **Only what the data names can be named.** The names of the excavators' 1994 plan that `tools/town/town.json` lacks (T8 check §4: six streets, squares and terraces and eight buildings) are **out of this order.** The check says "Who gave each, and when, is not stated", none is placed on the public map the town is redrawn from, and the rights in the excavators' plans are not checked. They belong to a second pass on the town, when the book or the excavation's plan is in hand (O8).
- **No find, wall painting or object is labelled:** none is in the world (D25, D6).
- **The Found layer draws only what the public map draws.** Five named places the excavators dug are Inferred here, and the card says Inferred of them.
- **Seven Found buildings have no label of their own and no year.**
- **A grade is not given for every edit of the land,** and no single grade is recorded for a building's walls as a field. The card shows what the data holds and no more; the gap is the integrator's to close in the data.
- **The claims are numbers, not sentences.** A viewer who wants the source follows the link to the check. A short guide to the records (audit, row 7.3) is not written.
- **Nobody but an AI agent will have looked at the pictures** when the order ends, and no viewer has been tested. Say so.
- **No phone and no iPad will have seen it.** Every time is one Mac's, and headless Chrome will not go narrower than 500 px. The first look on a device comes before the next visual order builds on this.
- **No archaeologist has read a label or a card.**

## Done when

- `node tools/town/dig-check.mjs` still exits 0.
- `node tools/known/check.mjs` exits 0 and prints its table: every string the page can show in a card or in the list equals a field of `tools/town/town.json`, `tools/terrain/edits.json`, `tools/plants/plants.json` or `tools/plants/rules.json`, or is in the list of fixed words; every claim shown is printed beside its check file, found or marked not found; no `note` is in the page. It reads the generated data the page is built from, not only the files that data was made from. The Result names at least four wrong inputs it was made to fail on.
- `node tools/town/build.mjs` writes the same `source/src/town-data.js` twice (compare with `shasum -a 256`), and so does `node tools/known/build.mjs` for its file.
- `checks/build.sh` prints PASS. `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS, and its pictures are published to the Thera Views artifact.
- `cd source && npm run build:dev` builds a `dev.html` in which `dev.ask` answers, and a scripted run of `node tools/town/shot.mjs` has asked from a standpoint in front of every Found building and printed which record came back beside which was expected. Every difference is read and explained.
- The table of states is filled in for every cell, at every option of choices 1 and 2, from scripted runs of `node tools/town/shot.mjs` that read `dev.state()`.
- With no card shown, the nine views are the same pictures as before the change, within the noise of two runs on `main`. Say how they were compared.
- The chooser **Thera Known 012** exists with the four choices, and its address is in the record (`git log --oneline main..HEAD` shows the commit that records it in `docs/known/README.md`).
- `docs/known/README.md`, `docs/town/README.md` and `docs/town/build-report.json` are complete, and `git status` shows nothing uncommitted.
- Everything is committed on `task/012-how-it-is-known` (`git log --oneline main..HEAD`). Nothing is pushed or merged.
- The final report gives the Result: what was built part by part; which parts stopped and why; the tables the checks printed; **every sentence, label and fixed word the page gained or changed, word for word;** every liberty with its number; the measurements; any **Spec conflict** and **Harness note**; and who looked at what (`AGENTS.md` §6). The integrator pastes it into this file.

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

- Any new claim about the past, any new name, and any change to a year, a grade or a label in the data.
- Labels fixed in the world (a sign on a wall, a floating name), and any mark that changes how a layer is drawn. The audit's §5 asks for a sign that survives a real finish; that belongs to the order that gives Found its finish.
- The town's plan and its buildings, the terrain, the plants and their rules.
- The world's own year, the sky, the opening page's three looks.
- Standpoints on the real site, the visitor's position and the keeper file (D45, D48).
- The Thera Test Flight page, `README.md` and the standard: the integrator brings them up to date.
- Writing to anyone. The letter to the excavation is Chad's.

## Result
(To be filled in by the worker's report and the integrator.)

## Review
(To be filled in after the review by another maker's model, the integrator's check, and Chad's look.)
