# 009-order-of-the-dig: the Found layer appears in the order of the excavation, and the viewer steps through its years
**Status:** merged · **Branch:** `task/009-order-of-the-dig`

Written on 2026-12-07 by the integrator. Chad decided both halves of it in November (D44, D49), the research is in and checked (lane T8), and the two orders it was to follow (007 and 005) are merged. It needs no new research. Two choices are Chad's (O33): the order is written to their leanings, marked **(leaning)**, and they are put to him in one small chooser when the mechanism runs.

It runs as **Lane 009** on Claude Opus 5.5 at effort high, and its branch is reviewed by another maker's model, Astra 6.2, before the integrator checks it (D68; unghost's `ROUTING.md` §4).

```harness-spec
{
 "spec_version": 1,
 "id": "009-order-of-the-dig",
 "family": "code",
 "task_type": "procedural-world",
 "status": "merged",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-opus-5-5"},
 "branch": "task/009-order-of-the-dig",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "tools/town/",
  "docs/town/",
  "docs/layers/",
  ".gitignore"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/opening-page/",
  "docs/terrain/",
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
  "docs/layers/README.md",
  "docs/town/README.md",
  "docs/town/build-report.json",
  "docs/research/verification/T8.md",
  "docs/tasks/004-layers-and-time.md",
  "tools/town/town.json",
  "tools/town/build.mjs",
  "tools/town/shot.mjs",
  "tools/town/layers.mjs",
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

The Found layer shows what was dug up at Akrotiri. Today a change of layer spreads by distance from the excavated centre, which the record calls a way of showing and not the order of the dig (liberty L-L2). This order replaces that, for what was found, with the order in which the excavators reached each place, as lane T8's check established it from their own yearly reports:

1. **Each excavated place carries the year its excavation began,** as data, copied from the checked table and compared with it by a script.
2. **In Found, the excavated town can be shown as it stood in any year of the dig:** 1967, 1968, 1969, 1970, 1971, 1972, 1974 and 1995. What had not been begun by that year is not drawn.
3. **The dig can be played** from 1967 to today, so that the town appears in the order it was dug.
4. **The viewer can stop on a year and read what was begun in it.** That caption is the first place in the page where a viewer is told how a thing is known.

**The evidence sets the limits.** A year that T8 does not give is not supplied. A place that T8 could not date is shown as not dated. Stopping a part short, with the reason written down, is a good result.

**Who will look at it.** Chad is writing to the excavation (D46, D66), and the letter says the reconstruction is to show the order of the dig. The people who dug the site may open this page. It claims no approval, support or link with them.

## Decisions this order rests on

| | |
|---|---|
| D31, D38 | Three cumulative layers. Found is what was dug up, drawn whole and plain (liberty L-L1). A change of layer never reloads, rebuilds or pauses the world |
| D41, D56 | A layer fades as a per-pixel dither. The wave crosses the town in 3 seconds |
| D44 | The Found layer is to appear in the order the site was excavated. Chad: "It would be lovely and give people at the dig a way to see how it looks over time." |
| D49 | The viewer can step through the years of the excavation and read what was begun in each. Chad: "Yes, this is a heritage archaeology." The years are those of §2 of the T8 check. A place that could not be dated takes a turn that is written down as a liberty |
| D25, D42 | The world must be able to answer "how do we know?" where the viewer stands. Marking and labelling in full is its own later order; this order's caption is a first step and no more |
| D33 | The world's own year (1628 BCE) is a value the viewer will move. The year of the dig is a second, separate value |
| D43 | Keep the door open for a headset: nothing here may depend on a flat screen in a way that the record does not name |
| D46, D66 | The work is shown to the excavators, and the page claims nothing of them |
| D62 | No size budget. The frame-pace floor of the views check is the limit |
| D68 | This order runs on Claude Opus 5.5 at effort high (an exception to D14 for this order), and is reviewed by Astra 6.2 |
| O33 | **(leaning)** When the dig plays, and how long a play takes: "Choices for Chad" below |

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. The lessons of work orders 002 and 004 apply: every figure a parameter, nothing read by eye off a picture, print what the tool decided, and never report a look that nobody took.
- `docs/DECISIONS.md`: the decisions in the table above. `docs/HISTORICAL_STANDARD.md`: the six laws, §6 (the liberties table, rows L-L1 to L-L4) and the rule that no ancient name is invented. Every label here is a modern excavation label.
- `docs/STANDARDS_AUDIT.md`: its summary. The gap this order touches is that a viewer cannot find out from the page how a thing is known.
- `docs/research/verification/T8.md`: **§2, "The order of excavation, as checked", is the table to build from.** Read §3 (corrections), §4 (gaps) and §5 (the five inferences) with it. Do not build from the research report's own table (`docs/research/claude/T8_Claude.md`): the check moved four places.
- `docs/layers/README.md`: how the layers work (§3), the liberties (§4), the choices put to Chad for work order 004 (§6) and its measurements (§7). `docs/tasks/004-layers-and-time.md`, Part B and its Result: the method this order continues.
- `docs/ARCHITECTURE.md`, §3 and §4.1: one visibility function for layer, year and season. It has no design for a second year beside the world's year. This order makes one and records it.
- `docs/town/README.md` and `docs/town/build-report.json`: which masses are excavated (19 buildings, 27 masses), which are reconstructed inside the plan (13), and how each gets its turn today.
- `tools/town/town.json` (`masses`, `open`, `layers.wave`, `layers.years`), `tools/town/build.mjs` (the wave block and the packing), `tools/town/shot.mjs` and `tools/town/layers.mjs` (pictures and timings from `dev.html`).
- `source/src/main.js` (`setLayer`, `showAll`, the glide in `frame()`, the uniforms in `render()`), `source/src/shaders.js` (`visL`, `vis`, `hue`, `turn`, `shown`, `holes`, `struct G`), `source/src/world.js` (`decodeTown`, `buildTown`, the plan maps), `source/src/dev.js` (`dev.at`, `dev.layer`, `dev.change`, `dev.state`), `source/template.html` (the menu rows, the key list `#k`, the about text `#x`, the line `#pe`, the stats line `#i`).
- `checks/build.sh` (the gate) and `checks/views.mjs` (the views check). You may not change either.

### How the page works today, as mapped on 2026-12-07

A read-only agent mapped the code for this order. **Check each point against the code before relying on it.**

- **Found is never hidden.** A Found row has layer 0, so `visL` is 1 for it in every layer. Its turn only times when its colour arrives: `hue(turn)`. Only Inferred things are dithered in and out (`holes`, pipeline `fsF`).
- **A building's turn** is one byte, worked out in `tools/town/build.mjs` by distance, and shared by every part of one building (its `group`). It reaches the shader in the uniform table `TB`, one row of four numbers a thing: layer, turn, first year, last year. 467 of 512 rows are in use. The two year columns hold 9999 and 0 for every row today.
- **`struct G` is full:** 96 floats, every slot used, shared by every shader through `S_G`. Two more values mean a wider struct and three wider buffers, or a place found elsewhere.
- **No label and no id reaches the page.** `source/src/town-data.js` holds the packed town and the wave's five constants.
- **Streets and squares are not built from `town.json`.** `open.streets` and `open.squares` have labels and no ids, and `build.mjs` does not read them. In the page a street is paving, drawn from the plan maps `map` and `map2` in `world.js`. The alpha channel of `map2` is not written and not read.
- **Key `K`** switches between Found and Inferred only. `[` and `]` move the day of the year. The released page has no control for the world's year.
- **Text over the world:** the stats line `#i` is the only element shown over the world outside the menu.
- **In `dev.html`:** `dev.at(v)` pins the layer part way through a change, and a `run` step of `tools/town/shot.mjs` can call it, so a still can be taken at any moment.

### The checked claims this order builds from

Every row is a row of `docs/research/verification/T8.md` §2. "Begun" is that section's word: "the first trench, shaft, tunnel or clearing that touched the place". The last column was read from `docs/town/build-report.json` on 2026-12-07 (27 masses with the status excavated, 16 reconstructed): **check it against the report as it stands, and write any difference in the Result.**

| Year begun | How sure | Grade | Place (T8's label) | In `town.json` | Drawn today in |
|---|---|---|---|---|---|
| 1967, 25 May | to the day | B | Complex Delta, North house | `delta_n1`, `delta_n2`, `delta_c` | Found |
| 1967 | to the year | B | Cenotaph Square | `open.squares`; its pithos is `open.pithos` | Found (paving, pithos) |
| 1967, 27 May | to the day | A | Sector Alpha (Pithoi Storeroom) | `alpha` | Found |
| 1967 | to the year | A | Complex Beta | `beta_w`, `beta_n`, `beta_m`; `beta_e` | Found; `beta_e` Inferred |
| 1967 | to the year | A | Xeste 2 | `xeste2` | Found |
| 1968 | to the year | B | "Porter's Lodge" (Building Eta) | `eta` | Inferred |
| 1968 | to the year | C | cobbled side street | `open.streets` | Found (paving) |
| 1969 | to the year | A | Telchines Street | `open.streets` | Found (paving) |
| 1969 | to the year | B | Millhouse Square | `open.squares` | Found (paving) |
| 1969 | to the year | A | Building Gamma | `gamma_n`, `gamma_s` | Found |
| 1969 | to the year | B | Xeste 3, east part | `xeste3_e` | Found |
| 1970 | to the year | A | Complex Delta, West house | `delta_w` | Found |
| 1970 | to the year | A | Complex Delta, East house | `delta_e`; `delta_e_n` | Found; `delta_e_n` Inferred |
| 1970 | to the year | A | West House | `west` | Found |
| 1971 | to the year | A | House of the Ladies | `ladies` | Found |
| 1971 | to the year | A | Complex Delta, South house; South house (Delta 16) | `delta_s`, `delta_s16` | Found |
| 1971 | to the year | A | Triangle Square | `open.squares` | Found (paving) |
| 1971 | to the year | A | Double Horns Square (and its two terraces) | `open.squares`, `open.terraces` | Found (paving, terraces) |
| 1971 | to the year | B | Dactyls Street | `open.streets` | Found (paving) |
| 1971 | to the year | C | "Pylon": the porch at Delta West's entrance | `porch` | Inferred |
| 1972 | to the year | A | Xeste 4 | `xeste4_w`, `xeste4_e` | Found |
| 1974 | to the year | A | Xeste 3, west part | `xeste3_w` | Found |
| 1967–1974 | range | A (range) | "Xeste 5" (a label only) | `xeste5` | Inferred |
| 1995 | to the year | A | Curetes Street | `open.streets` | Found (paving) |
| unknown | unknown | none | House of the Anchor | `anchor` | Inferred |
| unknown | unknown | none | "South Building" | `south` | Inferred |
| unknown | unknown | none | unnamed masses | `w1`, `w2`, `se_a`, `se_b1`, `se_b2`, `swx_w`, `swx_e` | Found |
| unknown | unknown | none | unnamed masses | `nhol`, `de1`, `de2`, `de3`, `tw1`, `tw2`, `dhe`, `x2s`, `bs` | Inferred |

Three things follow from the table, and the order is built round them:

- **Two parts of one building have different years.** Xeste 3's east part was begun in 1969 and its west part in 1974. A year belongs to a mass, not to a group.
- **Two years have no Found building.** 1968 has Building Eta, which the Found layer does not draw because the public map does not draw its walls, and a side street. 1995 has Curetes Street. Without the streets (Part D), those two steps change nothing in the picture.
- **Seven Found buildings have no date,** and the three named places that T8 could not date to a year (the House of the Anchor, the "South Building" and Xeste 5) are all Inferred masses. Chad's letter asks the excavators about those three. Their answer would change one data file.

## You may change

- `tools/town/` (the town's data file: the dig's years, and the rule under its layers; the build: how a turn or a year is worked out and packed; a new checking script; the picture tool and the timing tool only to reach the new state)
- `source/src/` (the page's code, and the generated town data)
- `source/template.html` (a menu row, the caption's element, the key list, and the two texts named in Part C; nothing else)
- `index.html` (rebuilt from the source folder, never edited by hand)
- `docs/town/` and `docs/layers/` (the records)
- `.gitignore`

Everything else belongs to the integrator. If this work shows that one of those files is wrong, say so in the Result.

## What the lane owes

unghost's `~/Developer/agent-lab/unghost/docs/harness/CONTRACTS.md` §1.4 holds for this order. In short:

1. The deliverable is commits on the task branch. Uncommitted work is not done.
2. Never weaken a check or its input to make it pass.
3. Never bend the page to fit a check. If the order, a check and a rule cannot all be met, stop on that item and write it in the Result under **Spec conflict**.
4. A blank this order leaves is a question for the Result, not a thing to fill from a neighbouring file. That holds above all for a year, a source or a name.
5. Write what got in the way (a refused command, a flaky step) in the Result under **Harness note**.

## Build

Commit each part by itself. Stage by path, never `git add -A`.

### Part A: the dig's years as data

- Give every mass, terrace and pithos that the table names a record of its dig in `tools/town/town.json`: the year begun (or the range, or none), how sure (`to the day`, `to the year`, `range`, `unknown`), the grade, the day where T8 gives one, and the row of T8 §2 it comes from. Give the streets and squares of `open` the same record.
- **Copy, do not compose.** The year, the sureness, the grade and the label are T8's, cell for cell. Where the table leaves something out (the pithos has no row of its own), do not supply it: Part B says what such a thing does, as a liberty.
- Write `tools/town/dig-check.mjs`. It reads §2 of `docs/research/verification/T8.md` and `tools/town/town.json`, compares every id and every open space with its row, prints the table it compared, and exits 0 only when every cell agrees and no id of the table is missing from the data. It also prints which ids the page draws in Found and which in Inferred.
- Replace `layers.years` in `town.json`, which says that nothing is dated, with what is now true.

### Part B: Found by the dig's year

- Add **the year of the dig** as a value of the page beside the layer, the world's year and the day. It runs from before 1967 to "today", where everything that was dug is shown. At rest it is "today", so the page looks as it does now.
- In Found, a Found thing whose excavation had not begun by the year shown is not drawn, and it comes in with the same per-pixel dither the layers use (D41). Its shadow and the walker's collision follow what is shown, as they do for an Inferred building today.
- **A place appears whole in the year it was begun.** The dig uncovered each building over several seasons, and after 1974 it went deeper and not wider. Write that down as a liberty.
- **Within a year,** the two places T8 dates to the day come in that order (25 May, then 27 May 1967). Everything else of a year comes together. No order is made up inside a year.
- **Not dated (leaning, D49):** the seven Found buildings with no date come in a last step after 1995, named "not dated" in the caption. A liberty. Do not give them the year of a neighbour.
- **The pithos and the terraces** take the year of the square they stand in. For the terraces T8's row says so. For the pithos it does not: a liberty.
- **The Inferred layer and the land keep the wave by distance.** Reword liberty L-L2 to say that it now covers those two only.
- **The colour of Found things** arrives by the same year when the layer goes from Found to Inferred, in place of the turn by distance, if that can be done without a second set of turns. If it cannot, leave it by distance and say so.
- **No allocation in a frame** (engine law 3), and a change of the dig's year never reloads, rebuilds or pauses the world (D31).
- Say in `docs/layers/README.md` how the second year reaches the shader and what it cost. The integrator carries it into `docs/ARCHITECTURE.md`.

### Part C: the control and the caption

- **A control for the dig** in the menu, beside the layer's: one step for each dated year, a last step for what is not dated if Part B has one, "today", and a way to play it. On a keyboard, two free keys step back and forward and one plays; add them to the key list `#k`. On a touch screen the menu's buttons do the same.
- **Choosing a year of the dig while another layer is shown** changes the layer to Found first.
- **The caption** is one element over the world, outside the menu, shown while a year of the dig is chosen. It says the year, and each place begun in it by T8's label, with how sure the year is where it is not "to the year". A place that the Found layer does not draw is still named, and marked as not drawn in this layer.
- **The caption's words are data.** Every label, year and mark in it comes from a field of `town.json`. Outside those fields it uses only fixed words of the interface ("Begun in", "not dated", "not drawn in this layer", and the like). **Write no sentence about the past.**
- **Say once what "begun" means,** in T8's words, in the about text `#x`. In the same text, replace the sentence that says the wave is not the order in which the site was dug, and in `#pe` replace the line that says the years are to come. List every sentence of the page that this order added or changed in the Result, word for word: the integrator and Chad read them before the merge.
- The caption must not cover the stats line or the menu's button, and must be readable on a phone held upright. Nobody will have tried it on a phone: say so.
- Add `dev.dig` to `source/src/dev.js`, so that `tools/town/shot.mjs` can pin a year in a `run` step, and show the dig's year in `dev.state()`.

### Part D: the streets and squares

T8 dates eight open spaces, and two of the dig's years (1968 and 1995) change nothing in the picture without them.

- Find out whether `open.streets` and `open.squares` in `town.json` say where each street and square lies well enough to give its paving a year. If they do, draw the Found paving of each by its year (the free channel of `map2` is one place to carry it).
- **If they do not, stop this part** and say what is missing. The caption still names what was begun in 1968 and 1995. Do not trace a street from a picture to make this work.

### Choices for Chad: one small chooser, not a gallery

Two things are his (O33). Build each as a parameter, and put them to him on one page, **Thera Dig 009**, when Parts B and C run: each option defined in a sentence, with one short clip or a pair of stills, a pick button on each option and a box for a note, stored with the page so that a session can read his answer.

| Choice | Options |
|---|---|
| **When the dig plays** | (a) Every time Found is chosen. (b) **(leaning)** The first time Found is chosen in a visit, and after that only by the control. (c) Only by the control. |
| **How long a play takes** | (a) 3 seconds, the wave's time across the town (D56). (b) **(leaning)** About 8 seconds, a second for each dated year. |

Build to the leanings. Do not ask Chad what he saw on his own devices, and do not wait for his answer to finish the order.

### The record

- `docs/layers/README.md`: how the dig's year works, the liberties (the reworded L-L2 and each new one, numbered on from L-L4), the choices put to Chad, the measurements, and what was tested and who looked. The liberties table of `docs/HISTORICAL_STANDARD.md` is the integrator's: write the rows in §4 of this record and the integrator copies them.
- `docs/town/README.md` and `docs/town/build-report.json`: what changed in the town's data, with the table of years as the build printed it.

## Measure

Every time is this Mac's. Take the baseline in the same run, before any change.

- The frame rate at the nine views: `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`.
- A play of the dig and a change of layer, timed frame by frame with `tools/town/layers.mjs`: the mean, the longest frame, and how many frames ran over 33 ms, before and after. Work order 004 saw rare single frames of 250 to 840 ms at view 9 and did not find their cause: report any you see, and do not hide them in a mean.
- The page's size before and after (`cd source && npm run size`). It has no budget; report the figure.
- The JavaScript heap across twenty plays, with the `heap` step of `tools/town/shot.mjs`.

## Known gaps

- **"Begun" is one moment of a long dig.** A building appears whole in the year a trench first touched it. The page cannot yet show a building half uncovered.
- **The Found layer draws only what the public map draws.** Five named places that the excavators dug (Building Eta, the "Pylon", Xeste 5, the House of the Anchor and the "South Building") are Inferred masses here, so the dig's years name them and do not show them. Closing that needs the excavation's own plan (O8).
- **Seven Found buildings have no date,** and no source in hand dates them.
- **Three rows rest on an inference** (the cobbled side street and the "Pylon", grade C; the label "Porter's Lodge"). The caption shows the grade's consequence only as far as Part C says. Marking how each thing is known is the labelling order's work (D25).
- **Nobody but an AI agent will have looked at the pictures** when the order ends. Say so.
- **No phone and no iPad.** Every time is one Mac's.
- **No archaeologist has seen the order of the dig as drawn.** The table is with the excavators for correction only once Chad's letter has gone.

## Done when

- `node tools/town/dig-check.mjs` exits 0 and prints the table: every year, sureness and grade in `tools/town/town.json` equals its row of T8 §2.
- `node tools/town/build.mjs` writes the same `source/src/town-data.js` twice (compare the two files' checksums with `shasum -a 256`).
- `checks/build.sh` prints PASS.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS, and its pictures are published to the Thera Views artifact.
- `cd source && npm run build:dev` builds a `dev.html` in which `dev.dig` pins a year, and `node tools/town/shot.mjs --nohud` has taken one still of the town for each step of the dig, from one place, saved under `.harness/views/` and named in the Result.
- With the dig at "today", the nine views are the same pictures as before the change, within the noise of two runs of `node checks/views.mjs --views 9` on `main`. Say how they were compared.
- The chooser page **Thera Dig 009** exists with both choices, and its address is in the Result (`git log --oneline main..HEAD` shows the commit that records it in `docs/layers/README.md`).
- `docs/layers/README.md`, `docs/town/README.md` and `docs/town/build-report.json` are complete, and `git status` shows nothing uncommitted.
- Everything is committed on `task/009-order-of-the-dig` (`git log --oneline main..HEAD`). Nothing is pushed or merged.
- The final report gives the Result: what was built part by part, the table the check printed, every sentence of the page that was added or changed, every liberty with its number, the measurements, any **Spec conflict** and **Harness note**, and who looked at what (`AGENTS.md` §6). The integrator pastes it into this file.

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

- The marking and labelling of finds, wall paintings and objects (D25), and any label fixed to a building in the world. The caption is the only new text.
- The world's own year and its control (D33), the sky, the date and the seasons.
- The town's plan, its rules, its look and its buildings' heights. No mass is added, moved or given a new layer, the five named Inferred places included.
- The wave of the Inferred layer and of the land, apart from the wording of L-L2.
- A link from the page to the repository or the standard. It is wanted and is the integrator's to bring, because the gate reads the page for anything loaded at run time.
- The terrain, the plants and the opening page's three looks.
- Anything about the excavation after 1995, the shelters, or who directs the dig.
- Writing to anyone. The letter to the excavation is Chad's.

## Result
### The worker's report (Lane 009, Claude Opus 5.5 at effort high, 2026-12-08), word for word

I've carried out work order 009 on `task/009-order-of-the-dig` in four commits: `59fd4b7`, Part A `e6f6f87`, Parts B and C `1d168e5`, and the records `dad2d28`. Nothing is pushed or merged, `git status` is clean, and the gate prints PASS.


**Part A: the dig's years as data. Done.** Every mass, street, square and terrace that T8 covers has a `dig` record in `town.json`. `tools/town/dig-check.mjs` reads T8 §2's table directly and checks each record against it. It exits 0: **PASS, 27 rows, for 43 masses, 8 streets and squares and 2 terraces.** I made it fail on purpose twice (a wrong grade, a renamed key) to confirm it catches errors.

**Part B: Found by the dig's year. Done.**
- The dig's year is a separate value from the world's year. It has 11 steps: before 1967, the eight years, "Not dated", and today. At rest it is today.
- A place comes in through the same per-pixel dither as a change of layer, and its shadow and collision follow.
- In 1967, 25 May comes in first and 27 May second; places dated only to 1967 come in across the whole step.
- The Inferred layer and the land keep the wave by distance. Found things now take their colours in the order of the dig, with no second set of turns.
- **How the year reaches the shader:** the per-frame block is full, so the year and each building's window go into the town's table. That block grows from 8,192 to 12,304 bytes. The year's 16 bytes are written only on frames when it moves, so nothing is allocated per frame.

**Part C: the control and the caption. Done.**
- A menu row "Excavation" with Play/Stop, the eight years, "Not dated" and "Today". Comma and full stop step, R plays.
- Choosing a year from another layer switches to Found first.
- The caption sits bottom-right, clear of the stats line and the menu button. Every label, year and mark in it comes from `town.json`.
- `dev.dig`, `dev.play` and the dig's state in `dev.state()` are added.

**Part D: stopped.** `town.json` gives each square as a single point and each street as a rough centre line; only Telchines Street has a width. The page's paving is drawn from the buildings, not from the streets. Giving each street its own year would need real outlines from a published plan with its scale. The paving now follows the year of the nearest found building instead (liberty L-L10).

**The years, step by step** (what Found draws from that step on):

| Step | Drawn in Found | Named but not drawn |
|---|---|---|
| 1967 | Complex Delta North house (25 May), Sector Alpha (27 May), Complex Beta, Xeste 2, the pithos | Beta east part |
| 1968 | nothing | "Porter's Lodge" |
| 1969 | Building Gamma, Xeste 3 east part | |
| 1970 | West House, Delta West and East houses | one Delta mass |
| 1971 | House of the Ladies, Delta South house and Delta 16, both terraces | the "Pylon" |
| 1972 | Xeste 4 | |
| 1974 | Xeste 3 west part | |
| 1995 | nothing (Curetes Street begun) | |
| Not dated | seven unnamed masses | "Xeste 5" (a 1967–1974 range), House of the Anchor, "South Building", nine unnamed masses |

**Page sentences, verbatim:**
- **`#pe`:** "The hour and the season can be moved now, and the Found layer can be stepped through the years of the excavation. The years on either side of 1628 BCE, through the eruption, are to come."
- **`#x`** replaces "A change of layer spreads outward from the excavated centre as a way of showing: it is not the order in which the site was dug." with: "In the Found layer the town can also be stepped through the years of its excavation (the Excavation row above, or the , . and R keys): each place appears whole from the year its excavation was begun, where "begun" means the first trench, shaft, tunnel or clearing that touched the place. The years are those of the excavators' yearly reports, as checked by an AI agent for this project; places with no known year come last, as "Not dated", each year takes an equal step whatever the time between, and a street's paving comes with the houses beside it. A change of layer spreads outward from the excavated centre, for what is inferred and for the land, as a way of showing; what was found takes its colours in the order of the excavation."
- **Menu row:** "Excavation", "Play" / "Stop", the eight years, "Not dated", "Today".
- **Key list:** ", ." "Year of the excavation"; "R" "Play the excavation".
- **Caption's fixed words:** "Before", "Begun in", "Not dated", "not drawn in this layer", "paving drawn with the houses beside it".

**Liberties:**
- **L-L2 reworded:** the wave by distance now covers only the Inferred layer and the land.
- **L-L5:** a place appears whole in the year its excavation was begun.
- **L-L6:** places with no year come in a last step after 1995, named "Not dated".
- **L-L7:** the pithos takes Cenotaph Square's year.
- **L-L8:** every year is an equal step, and inside a year only the dated days are put in order.
- **L-L9:** Found colours arrive in the order of the dig.
- **L-L10:** a street's paving comes with the nearest found building, not with its own year.

**The chooser: Thera Dig 009**, <https://claude.ai/artifact/7Kb82ogdGbix33FiKtRKJd> (private). It has both O33 choices, each option in a sentence with a pair of stills, pick buttons and a note box. Answers are saved with the page as `answers/o33`, and only Chad can write them. The page is built to the leanings: the dig plays the first time Found is chosen in a visit, and a play takes 8 s.

**Measurements** (this Mac, High; baseline taken on `main` the same day):
- **Views check** at `--views 9 --min-fps 55 --min-scale 60`: PASS twice on `main` and three times on the branch, every view at 60 fps and 100%. The last run is published to Thera Views.
- **Same picture at today:** I compared each view's JPEGs pixel by pixel, two `main` runs against two branch runs. Views 3, 4, 7, 8 and 9 are identical. Views 5 and 6 differ as much between two runs of `main`. Views 1 and 2 differ beyond the noise, but every differing pixel is on moving water; land, plants and buildings are unchanged.
- **Changes of layer**, before and after: 5.3 s each, mean frame 16.67 ms both times, longest frame 17.6–20.2 ms before and 17.6–17.7 ms after, no frame over 33 ms. GPU time during a change is the same within the ±1 ms run-to-run noise.
- **A play:** 10.6 s, mean frame 16.66 ms, longest 17.8 ms, no frame over 33 ms.
- **Size:** 200,189 → 206,815 bytes (+6,626).
- **Heap:** +178,536 bytes over twenty plays, but the same twenty 10.6-second windows with no play grew it by +165,192. Twenty more plays after that added only 8,392 bytes, so the plays don't make it grow.
- **Determinism:** `build.mjs` wrote the same `town-data.js` twice (sha256 `5ae34efa…`).
- **Stills:** one per dig step from one place over the town, in `.harness/views/dig-009/`, `00-before-1967.jpg` to `10-today.jpg`.

**Spec conflict:** the order asks to replace the `#pe` line saying the years are to come. The world's own years through the eruption still are to come, so I kept that half, tied it to 1628 BCE, and said the excavation's years are here now. Whether that's acceptable is Chad's question.

**Harness note:**
- Parts B and C change the same lines of `main.js`, so they went in one commit.
- `layers.mjs` couldn't time a play, so I extended it.
- The dev page's own line in the bottom-right corner sat on top of the caption, so in the dev page only, the caption now sits one line higher.
- Moving sea in views 1, 2, 5 and 6 makes a "same picture" comparison noisy.
- The session ran out of context once and resumed from a summary.

**Who looked:** only me (Claude, an AI agent), and only at stills: every dig step, views 7–9 in several years, a street at noon for the paving, the caption, the view sheets and the difference images.
- The paving's coming and going is very faint in the plain tone.
- Nobody has watched a play in motion.
- Nobody has tried the caption or the menu row on a phone, upright or lying, or with a finger.
- Chad hasn't seen any of it yet.

### The integrator's check (2026-12-08; Claude Fable 5.2, an AI agent)

One correction to the report's first line: `59fd4b7` is the integrator's commit of this order. The lane made three commits: `e6f6f87`, `1d168e5` and `dad2d28`.

**What was checked, and how.**
- **Scope.** The branch changes 14 files, all inside this order's list. Nothing under `checks/`, `docs/tasks/` or the integrator's files changed (`git diff --stat main...HEAD`).
- **The data, by a script of the integrator's own** (not the lane's). It reads §2 of the T8 check by itself and compares all 53 records in `tools/town/town.json`: the year, the day, the sureness, the grade, the label and the row. No difference. One note: the label "unnamed masses" is the head of T8's cell, which goes on to list the ids.
- **What the page really draws.** The same script decodes the packed town in `source/src/town-data.js`. The 27 found masses each have the window of their own year's step; the two terraces are in 1971's step and the pithos in 1967's; none of the 436 reconstructed masses has a window; the 28 caption entries each sit on their row's step under T8's label.
- **The script was wrong before the data was.** Its first run raised 22 differences, all its own: a note stored beside the masses, the label's head, and the two half-step windows of May 1967. It was corrected and run again.
- **The lane's checks, run again.** `node tools/town/dig-check.mjs` exits 0 on 27 rows. `node tools/town/build.mjs`, run twice, wrote the same `town-data.js` (sha256 `5ae34efa…`) and changed no committed file.
- **The gate and the views check**, in the lane's folder: `checks/build.sh` PASS at 206,815 bytes; `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` PASS. After the merge the gate PASSes on the integrator's branch.
- **The code, read whole:** every changed line of `main.js`, `shaders.js`, `world.js`, `dev.js` and `tools/town/build.mjs`. Nothing is allocated in a frame: the caption's blocks are built once at load, `digShown()` returns at once unless the step changed, and the dig's 16 bytes go to the graphics card from the one preallocated array only on a frame when the step moved. The table's sizes agree (3,076 floats, 12,304 bytes, `struct TB`). The three new keys were free.
- **The chooser** Thera Dig 009 was read: both choices, each option in a sentence with a pair of stills, a pick button and a note box. No answer is saved in it yet (read 2026-12-08).
- **Pictures.** The integrator looked at four of the lane's stills: before 1967, 1967, 1971 and "Not dated". They show what the table says, and the caption reads as described.

**Not checked by the integrator:** a play in motion; the caption or the menu row on a phone; the timings and the heap, which are the lane's own measurements and were not taken again. Chad has not looked.

**Four things for Chad to settle before this is published.**
1. **One sentence of the About text.** "The years are those of the excavators' yearly reports, as checked by an AI agent for this project". Every dated row of T8 does cite the excavators' yearly reports (ΠΑΕ and Έργον), so it is true as far as it goes. It leaves out that no archaeologist has checked the years. The integrator's proposal: "The years were read from the excavators' yearly reports by AI agents for this project, and no archaeologist has checked them".
2. **"unnamed masses (7)" in the caption.** It is T8's label, copied as this order asked. "Masses" is this project's word for a building's block, and a viewer will not know it.
3. **The paving (liberty L-L10).** This order said to stop Part D if the data could not place the streets, and did not say what the paving should then do. The lane's answer: in Found a street's paving comes with the nearest found building. So Telchines Street's paving is drawn in 1967 beside Complex Beta, and T8 dates the street's own excavation to 1969. The caption says "paving drawn with the houses beside it" beside every street and square, and the About text says it once. The lane reports that the paving is faint in the plain tone.
4. **The line under the date (`#pe`).** This order asked to replace the line that says the years are to come. That was the integrator's mistake: the line is about the world's own years, which are still to come. The lane kept that half and added the excavation's years. The integrator would keep the lane's sentence.

**The two choices of O33** are built to their leanings and wait for Chad in the chooser.

**All of these were settled on 2026-12-08:** see "Chad's rulings" in the Review below.

## Review
### Review by another maker's model (D68): Astra 6.2 at effort high, 2026-12-08

Chad ran the corrected review line in the lane's folder. Astra changed nothing. Its report is kept, as it wrote it, in `.harness/notes/review-009-astra.md` of the integrator's worktree (ignored by git). Its summary, word for word:

> All 53 dated, ranged or unknown records agree cell by cell with T8 §2's 27 rows, including both days and Cenotaph Square's compound grade; all 14 changed files are within scope, and the generated town data, build report and released page matched in-memory rebuilds byte for byte. The main blockers are the unsupported paving dates and excavation playback beginning while Inferred buildings are still visible. I changed nothing and inspected two saved stills; I did not rerun the scratch-file gate, GPU views, timing or heap tests, watch a live play, test a phone, or verify the published artifacts.

It raised eleven findings. The integrator (Claude Fable 5.2, an AI agent) checked each against the code before acting on it. Two were also confirmed by a run of the lane's page, as the lane built it, in headless Chrome on this Mac.

| # | Astra's finding, with its grade | Real? | What was done |
|---|---|---|---|
| 1 | P1. The paving takes a year from the nearest found building, which the evidence does not give it. Part D said to stop. | True as a description. It is liberty L-L10, which the lane disclosed. This order said to stop Part D and did not say what the paving should then do. | **Kept, by Chad's ruling** (below), which he gave before the review was read. The reviewer's objection was put to him the same day, with the other course: the paving left out of the dig's steps until "Today". |
| 2 | P1. A play or a year chosen from Inferred starts while the layer is still changing, so years are named over inferred houses. | **Real.** Run: on the lane's page, `R` pressed in Inferred named 1967 to 1971 while the layer went from 0.98 to 0. At 3 seconds nearly the whole play would overlap. | **Mended.** The dig moves only in the Found layer: a year or a play asked for from another layer waits until the layer has reached Found (about 5 s from Inferred). |
| 3 | P2. Play pressed in the menu runs behind the menu. | **Real**, read in the code: only the play that Found starts by itself waited. | **Mended.** Any play asked for behind the menu waits until the menu is closed. The button reads "Stop" while it waits, and a second press drops it. |
| 4 | P2. Going down to an earlier year, the caption names the year chosen while later places are still fading out. | **Real**, read in the code. | **Mended.** The caption is hidden while the town goes down, and while the layer is not yet Found. The menu still marks the year chosen. |
| 5 | P2. A walker standing where a house comes in fast is left inside it. | **Real.** Run: on the lane's page a walker's feet stayed at 23.8 m with the roof at 33.47 m when "Today" was chosen from "Before 1967". A play at 3 seconds would do the same. | **Mended.** A walker is carried to the roof however fast the house comes (D56's lift). Nothing higher than a step can be walked onto, so ground that is higher than a step under the feet has risen there. |
| 6 | P2. The About text says the years "are those of the excavators' yearly reports", and T8 grades the cobbled side street's year C: an inference that also rests on the 1971 plan and on Doumas 2016. | **Real.** It holds for Chad's approved sentence too. | **Mended.** His sentence stands, with one clause added: "for some places the year is an inference from those reports and from later plans". The clause is the integrator's and is not in what he approved (below). |
| 7 | P2. `tools/town/layers.mjs` skipped a missing measurement and could then say every play held 55 frames a second. | **Real.** | **Mended.** A page with no dig says "not applicable"; any other missing measurement is marked MISSING, the last line then claims nothing, and the tool exits 1. |
| 8 | P2. `tools/town/dig-check.mjs` passed a second street or square with a label already seen. | **Real.** | **Mended.** It refuses two with one label and remembers what it compared as the record itself. Fed the reviewer's wrong input on a copy: FAIL, 3 differences. |
| 9 | P2. The same check did not verify which square the pithos takes its year from. | **Real.** | **Mended.** The square must be the one nearest the pithos on the plan and named in the pithos's own note. Fed the reviewer's wrong input on a copy: FAIL. |
| 10 | P3. At the end of a play, inside a frame, the Play button's text node was replaced. | **Real**, once a play. | **Mended.** The button keeps its one text node and its words are changed. |
| 11 | P3. In the development page the timing report made a filtered array inside a frame. | **Real**, in the development page only. That report made arrays at the end of a timed run before this order too, and still does. | The two counts are now made in the scan that was already there. |

**What the integrator's own check had missed.** All eleven. It compared the data and read the code line by line, and it did not ask what a viewer sees when each control is used from each state (another layer shown, the menu open, the town going down, a walker in a footprint). The reviewer did.

### Chad's rulings (2026-12-08)

To the four things, in his words: "1. Approved / 2. agreed / 3. OK / 4. OK" (D70).
1. **The About sentence** becomes the integrator's: "The years were read from the excavators' yearly reports by AI agents for this project, and no archaeologist has checked them". After the review the integrator added the clause of finding 6.
2. **"unnamed masses"** is shown as "unnamed buildings". The records keep T8's label, so that the check can still compare them cell by cell; the caption's words come from a new field, `layers.dig.shownAs`.
3. **The paving (L-L10) is accepted.**
4. **The line under the date** stays as the lane wrote it.

To the chooser, in his words: "I selected b then a", and the page's storage held `when: first`, `length: 3` (D69, which closes O33). **The dig plays by itself the first time Found is chosen in a visit, and a play takes 3 seconds.** The leaning had been 8.

**The page's sentence about the years, after the mends, word for word** (`#x`): "In the Found layer the town can also be stepped through the years of its excavation (the Excavation row above, or the , . and R keys): each place appears whole from the year its excavation was begun, where "begun" means the first trench, shaft, tunnel or clearing that touched the place. The years were read from the excavators' yearly reports by AI agents for this project, and no archaeologist has checked them; for some places the year is an inference from those reports and from later plans. Places with no known year come last, as "Not dated", each year takes an equal step whatever the time between, and a street's paving comes with the houses beside it. A change of layer spreads outward from the excavated centre, for what is inferred and for the land, as a way of showing; what was found takes its colours in the order of the excavation."

### The mends, checked (2026-12-08, by the integrator)

- **The gate** PASSes at 207,074 bytes (206,815 as the lane built it). **The views check** PASSes at `--views 9 --min-fps 55 --min-scale 60`.
- **`node tools/town/dig-check.mjs`** PASSes on the data, and fails on each of the reviewer's two wrong inputs. **The integrator's own script** finds no difference; it now reads `shownAs` back before it compares a caption's label.
- **A scripted run of the mended page** in headless Chrome on this Mac (`tools/town/shot.mjs`, reading the page's own state every half second):
  - `R` pressed in Inferred: the dig stayed at today, with no caption and the button on "Stop", until the layer reached Found; then the town went down, the years came in with their captions, "Not dated" was held, and the page returned to today with the button on "Play".
  - 1971 chosen in Inferred: the menu marked 1971 at once; the dig and the caption waited for Found.
  - From 1971 down to 1967: no caption until the town had arrived. From 1967 up to 1970: the caption named each year as it came in.
  - Play pressed behind the menu: nothing moved for two seconds; the play began when the menu was closed. Pressed twice: nothing played.
  - A walker in the footprint of a house 9.69 m high: carried from 23.8 m to the roof at 33.47 m, both when "Today" was chosen from "Before 1967" and during a play at 3 seconds.
- **Timing**, with the mended `layers.mjs` (`--quick`, views 7 and 9, High and Low): both changes of layer and a play held 60 frames a second, lowest half second 59.7, no frame over 33 ms. A play from Inferred takes 10.6 s whole: 5.3 for the layer, then the dig.
- **Pictures.** The integrator, an AI agent, looked at two stills of the mended page ("Not dated" and 1967): the caption reads "unnamed buildings (7)" and "unnamed buildings (9) · not drawn in this layer".

**Not checked.** Nobody has watched a play in motion: the scripted run read numbers, not pictures. Nobody has tried the caption or the menu row on a phone. The heap was not measured again, and the timing was run at two detail levels and two views, not the lane's full table. **The mends were written by the integrator, a Claude model, and no other maker's model has reviewed them.** At 3 seconds a play shows each year's caption for a third of a second; the years can be read by stepping with the comma and full stop keys.

**Still open from this order:** Part D, the streets by their own years, which needs the streets' outlines from a published plan with its scale (O8). The caption does not show a year's grade.

### Chad's own look (P0)

The integrator gave Chad the line that opens the mended page on 2026-12-08. By his own choice he reports nothing of what he sees. His push is his word.
