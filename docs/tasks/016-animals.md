# 016-animals: the animals of Thera, from what was found, and nothing the evidence does not carry
**Status:** open · **Branch:** `task/016-animals`

Written on 2026-12-11, as a draft that neither the integrator nor Chad has read. It was written by a fork of the session Chad asked for the next work orders, from the check of research lane T3 and a map of the code made that day. Nothing in it is decided: every choice is marked, and the integrator numbers the open questions it calls "O-new".

It runs as **Lane 016** on Claude Fable 5.2 at effort high (D14), and its branch is reviewed by another maker's model, Astra 6.2 at high, before the integrator checks it (D68). By the plan of 2026-12-11 it follows work orders 010, 011 and 014; the integrator writes here why, and the lane reads their records before it starts.

**It cannot start whole.** The check of lane T3 passes which animals were at Akrotiri and passes almost nothing of how any of them looked ("Before this order starts", below). Part A can start today. Parts B and C wait for a research lane that does not exist yet.

```harness-spec
{
 "spec_version": 1,
 "id": "016-animals",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/016-animals",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "tools/animals/",
  "docs/animals/",
  ".gitignore"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/opening-page/",
  "docs/terrain/",
  "docs/town/",
  "docs/layers/",
  "docs/plants/",
  "tools/terrain/",
  "tools/town/",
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
  "docs/research/verification/T3.md",
  "docs/research/claude/T3_Claude.md",
  "docs/research/verification/008-plant-data.md",
  "docs/tasks/005-plants-and-ground.md",
  "docs/tasks/008-plant-data.md",
  "docs/plants/README.md",
  "docs/layers/README.md",
  "tools/plants/plants.json",
  "tools/plants/check.mjs",
  "tools/plants/rules.json",
  "tools/plants/build.mjs",
  "tools/plants/measure.mjs",
  "tools/town/shot.mjs",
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

The island has land, a town, soil and plants, and no living creature. The page says so: "people, animals and interiors are still to come". This order brings the animals, and only as far as the evidence carries them:

1. **Every animal the T3 check names is in one data file,** cell by cell, each cell marked with how well it is known, and compared with the check by a second model.
2. **The animals whose bones were found at Akrotiri stand and move on the island,** drawn in code at the look D62 asks for, placed by rules that are written down as liberties, in the layer the decisions give them.
3. **No animal is drawn whose look has no checked source.** An animal that is known only as a kitchen bone and has no checked size, colour or form is in the data file and not in the world.

**This order is animals only.** People wait for an order of their own: they raise questions of dress, body and behaviour that Chad has not been asked, and lane T4 is theirs. No herder, no fisher and no rider is drawn here, so every animal in this world is shown untended. That is written down as a liberty.

**The evidence sets the limits.** A short honest result beats a full invented one. Stopping a part, with the reason written down, is a good result.

## Decisions this order rests on

| | |
|---|---|
| D26 | Theran art is grade B for Thera, and art from elsewhere is grade C. Art never places a living thing on the island by itself ("shown is not present", historical law 2) |
| D31, D38 | Three cumulative layers: Found, Inferred, Imagined. **D31 puts "people and animals in motion, and things known only from paintings" in the third layer**, as "liberties with no evidence for their place". A change of layer never reloads, rebuilds or pauses the world |
| O21 | "**Imagined:** adds nothing until people and animals exist, so its button is marked "to come"". This order may be the first to give Imagined content |
| D33 | The day and the year are values the viewer moves. An animal follows them only where a checked cell says how |
| D43 | Keep the door open for a headset: every animal at true scale on the true ground, and any effect that belongs to a flat screen named in the code |
| D61 | The plants' data file was written by another maker's model and checked cell by cell by a second. Part A follows that method |
| D62 | Photorealism in every layer, and no size budget. The frame-pace floor of the views check is the limit. A finish that is invented is a liberty, written once for each kind of animal |
| D14, D68 | Lane 016 on Claude Fable 5.2 at effort high; Astra 6.2 at high reviews the branch |
| O-new | **Four questions are Chad's** ("Choices for Chad", below). The integrator numbers them |

## Before this order starts

**1. A research lane on how the animals looked, run and checked.** The T3 check says, in its Gaps: "Adult sizes, shapes, colours, flock and herd sizes and flowering months for the 15–20 key species are mostly missing. A short botanical-zoological lane (grade C modern references) is worth running before the species are modelled." For the plants that lane was run (T3c) and checked, and work order 005 was built from its §2. **For the animals it has not been run.** The integrator writes its prompt from `docs/research/prompts/TEMPLATE-site.md`, and a `Verify:` agent checks it. This order needs from it, for each of sheep, goat, pig, cattle, hare and dog, and for the sea creatures of Part C:

- body size and build, from bones of the Bronze Age Aegean where a source measures them, and from a named living breed or population otherwise (grade C, with its region);
- coat, horn and colour, and what any of that rests on;
- how many keep together, how they move through a day, and what changes through a year (lambing, shearing, where a flock is kept in summer), each with its source's place and date;
- whether a donkey or any equid is attested at Akrotiri (the T3 check's Gaps: none in the sources it opened);
- whether any bird's bones are reported from Akrotiri (the T3 check's Gaps: none in the sources it opened).

**2. The settlement-wide counts.** The T3 check did not open Trantalidou 2000 or Gamble 1979, and says of them: "These are the numbers a herd should be built from." Until they are read, no ratio of sheep to goats to pigs to cattle has a source.

**3. The second T3 report is not evidence.** `docs/research/neon/T3_Neon.md` has not been compared with the adopted record (historical law 6). Build nothing from it. If the integrator has it compared before this order starts, the comparison is added to Read first.

**If the lane starts before 1 and 2 are done, it carries out Part A and stops.** It does not fill a form cell from its own knowledge, from the uncompared report, or from a painting.

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. The lessons of work orders 005, 008 and 009 apply: a shape check is not a check; write the rule for every kind of number before the copying starts; an option put to Chad is tried at every option; a control is checked as a table of states against ways in.
- `docs/DECISIONS.md`: the decisions in the table above. `docs/HISTORICAL_STANDARD.md`: the six laws, §3 (grades) and §6 (the liberties table; the plants' rows V-L1 to V-L16 are the model). `docs/STANDARDS_AUDIT.md`: its summary and §5, on photorealism and on telling found from added.
- `docs/research/verification/T3.md`: **the whole of it. Its table, its thirteen corrections and its Gaps are what this order builds from.** `docs/research/claude/T3_Claude.md` is read only through the check: where they differ, the check holds.
- `docs/tasks/008-plant-data.md`, `tools/plants/plants.json`, `tools/plants/check.mjs` and `docs/research/verification/008-plant-data.md`: the data file this order's file is modelled on, its shape check, and what a second model found in it.
- `docs/tasks/005-plants-and-ground.md` and `docs/plants/README.md` (§2, how the plants are placed and drawn; §8, what they cost; §12, the black sky on an iPad and `#diag`).
- `docs/layers/README.md`: how a layer shows and hides a thing. You may not change it.
- `docs/ARCHITECTURE.md` §4.1 (one visibility function), §4.2 (the graphics card places everything numerous), §6 (speed) and §12 (headsets).
- The code the map below names: `source/src/main.js` (`setLayer`, the plants' passes in the frame, `DG`), `source/src/shaders.js` (`W_PLACE`, `W_PLANT`, `hab`, `visL`, `holes`, `turn`, `band`, `struct G`), `source/src/world.js` (how a mesh is built), `source/src/dev.js` (`dev.state` and the functions a script calls), `source/src/audio.js` (the comment on upstream's whale calls) and `source/template.html` (the layer row `#r` and the about text `#x`).
- `tools/plants/rules.json` and `tools/plants/build.mjs` (rules with their claims, and a build that refuses what the evidence does not allow), `tools/plants/measure.mjs` (the measuring script to model yours on) and `tools/town/shot.mjs` (pictures and scripted moves from `dev.html`; its header says how). You may not change any of the four.
- `checks/build.sh` and `checks/views.mjs`: you may not change either.

### What the T3 check passed, animal by animal

Every row is a row of `docs/research/verification/T3.md`, read on 2026-12-11; a number after `T5#` or `T6#` is a row of that lane's check. **Check each cell against the check as it stands before copying it, and write any difference in the Result.** "Grade for Thera" is the grade of the animal's presence. The last two columns are this order's reading.

| Animal (modern name) | Claims | Grade for Thera | What the check passed | Form, size, colour, behaviour | In this order |
|---|---|---|---|---|---|
| Sheep | T3#37 (33 fragments assigned to sheep; 996 to sheep or goat), T3#38 | A (bones, one kitchen floor) | presence, as meat | none | data; drawn only if the form lane passes it |
| Goat | T3#37 (32 fragments), T3#40 (horn cores with skinning and saw marks); painted goats T3#64, T6#51 (B) | A (bones) | presence, as meat and as worked horn | none | data; drawn only if the form lane passes it |
| Pig | T3#37 (64 fragments, one individual), T3#41 (a whole pig in Complex Delta, A with the check's [verify]; fattening on ground floors, B) | A (bones) | presence | none | data; drawn only if the form lane passes it |
| Cattle | T3#37 (15 fragments, two individuals), T3#8 (fuel fragments that "could" be equine or bovine dung, B) | A (bones) | presence, few | none | data; drawn only if the form lane passes it |
| Hare | T3#37 (2 fragments, one individual), T3#38 ("insignificant") | A (bones) | presence in a kitchen; the check does not say it lived wild on Thera | none | data only |
| Mouse | T3#42, T3#43 | A (burned bones, gnawed bones, dung) | presence in the kitchen | none | data only |
| Dog | T3#42 (three carnivore-marked bones and the excavator's remark); correction 11 | B; no dog bone is reported | presence, inferred | none | data only, unless the form lane finds a bone |
| Donkey or other equid | T3#8; Gaps ("Equids") | none | nothing: "possibly equine or bovine" dung is all there is | none | **not drawn** |
| Red deer | T3#37 (one antler), T3#39 | antler A as an object; a living deer on Thera is refused by T3#39 | "Deer not hunted on Thera; antlers brought from mainland" (B) | — | **must not appear alive** |
| Small sea breams and picarels | T3#45 (correction 9 on the name) | A as food remains | presence in the kitchen; vertebrae of 1 to 1.5 mm | size of the bones only | data; Part C |
| Tuna, probably bluefin | T3#46 (correction 8: bonito or pelamid not excluded) | A as food remains; the species B | one fish of c. 1.0 m and 15–20 kg | one length and weight | data; Part C |
| Bogue, stingray, dentex, red porgy | T3#47 | A as food remains | presence, as stored and worked fish | none | data only |
| Murex (*Hexaplex trunculus*) | T3#49, T3#50 (correction 4) | A (crushed shells, pigment) | presence, as shell and dye | none | data only |
| Limpets, top shells, crabs | T3#52 | B (Cretan sites) | a catch list of the southern Aegean | none | data only |
| Swallow | T3#27, T3#28, T3#36; T6#28 | B (painted on a Theran wall); no bird bone is reported (Gaps) | the painting; its tail feathers are "unreal" (T3#28). Arrival dates are from north-west Croatia (T3#70, C) | painted form only | data; Part C |
| Dolphin | T3#66; T6#24 | B (painted) | the paintings. Group sizes are of common dolphins south of Samos (T3#72, C, "use as rough") | none | data; Part C |
| Falcon | T3#68 | B (a painted vase, at the early edge of the window) | the painting | none | data only |
| Dolphinfish, little tunny, bullet tuna | T3#65 (correction 7); T5#48 | B (painted) | the painting | none | data only |
| Bees | T3#69 | B (a painted structure read as an apiary) | no bee, no hive found | none | **not drawn** |
| Monkeys | T3#54 to T3#60; corrections 5 and 10 | B as paintings; T3#55: "not in the Aegean; no evidence even as kept imports" | the paintings and the debate over one of them | painted grey-blue only | **must not appear alive.** A monkey belongs inside a painted wall, in the interiors' order |
| Antelopes or gazelles | T3#61, T3#62 | B as a painting; a live animal on Thera is one author's hypothesis (C) | the painting | — | **must not appear alive** |
| Lion, deer, griffin, ducks, wildcat of the Miniature Frieze; the Xeste 3 griffin | Gaps | none: "no checked source" | nothing | — | **not in the data, not drawn** |
| Bean weevil | T3#14 | A (in stored pulses) | presence in jars | none | data only |

Four things follow from the table, and the order is built round them:

- **Seven animals are grade A as found, and not one has a checked form.** Without the form lane, Part B draws nothing.
- **The famous number is not a herd.** The check: "92.85% is not a herd. It is % NISP of meat-bone fragments (fish excluded) from one 1.82 m² kitchen floor". By individuals the same sample is 8 sheep or goats, 1 pig, 2 cattle, 1 hare and 1 deer antler. No rule of this order may turn those figures into a share of animals on the island.
- **Every bird and every dolphin is known only from paint.** By D26 none of them is placed on Thera by its painting. They can stand only in Imagined, and only as offered work.
- **No source says where any animal was kept or grazed.** Every place, number and path is a liberty.

### How the page works today, as mapped on 2026-12-11

A fork of the session that wrote this order mapped the code by reading and by search; it ran nothing. **A map made by an agent is a claim: check each point against the code before relying on it.**

- **No creature code survives.** A search of `source/src/` for fish, flock, school, creature, whale and manta finds only a comment in `audio.js`: upstream's whale calls "are left out: no animal is in this world until a work order brings its evidence".
- **Upstream's creatures can still be read:** `git show upstream/main:source/src/world.js` (`meshFish()`, `meshManta()`, `meshFluke()`, and the schools built near its comment "fish schools + mantas") and `git show upstream/main:source/src/main.js` (the pipeline `pFish` with `vsFish` and `fsFish`, drawn as instances from a buffer of 8 numbers a fish). They were fish schools on fixed paths, moved in the vertex shader. Upstream's licence is MIT and its `LICENSE` is kept.
- **The plants are the nearest thing to a herd.** A compute pass (`W_PLACE` in `shaders.js`, pipeline `pPlace` in `main.js`) places every plant every frame into five lists (`PCAP`, `PVERT`), drawn with `drawIndirect` by the pipelines `pPl`, `pPlF` (while a layer fades) and `pPlS` (the dark ovals under crowns). `hab()` says what kind of ground a place is.
- **Nothing is kept from one frame to the next in that pass.** A plant's place is a throw of dice from its cell's number. So an animal placed the same way has no memory: it can move only as a function of the time and its cell, or it needs a small buffer of its own that a compute pass steps.
- **A plant has two forms,** a crown and a tuft. Neither is a body with legs. An animal needs its own mesh or its own form in the shader, and its own pipelines.
- **The year reaches the plants as one table** that JavaScript fills only when the day changes (`plDay`, `COVER`, `LEAN` in `main.js`). The same route can carry an animal's months, if a checked cell gives any.
- **The layers:** `setLayer()` in `main.js` is the one way in. Its comment: "Imagined holds nothing yet, so its button waits and K passes it by." A thing is shown by `visL`, fades through `holes()` and takes its turn by `turn()` in `shaders.js`. Work order 009's map found the shared block `struct G` full (96 floats) and the town's table `TB` nearly full: measure what room is left.
- **`#diag`:** `DG` in `main.js` and `band()` in `shaders.js` cut the screen into six bands, one for each step of the frame.
- **Shadows:** the island's one shadow map is too coarse to hold a tree (`docs/plants/README.md` §2), so it will not hold a goat.
- **A walker passes through plants** (Chad's choice in work order 005). Nothing in the page stops a walker except the town's walls and the ground.

## You may change

- `tools/animals/` (new: the data file, its shape check, the rules file, the build that packs them for the page, a measuring script, and plain notes on every choice)
- `source/src/` (the page's code, and the generated animals' data)
- `source/template.html` (the two sentences named in Part B, the layer row's "to come" mark, and one sentence of the notice; nothing else)
- `index.html` (rebuilt from the source folder, never edited by hand)
- `docs/animals/` (new: the record)
- `.gitignore`

Everything else belongs to the integrator. The picture tool in the town's tools folder is used as it is; if it cannot reach a state this order adds, say so in the Result and reach it through the development page's own functions. If this work shows that a file outside this list is wrong, say so in the Result.

## What the lane owes

unghost's `~/Developer/agent-lab/unghost/docs/harness/CONTRACTS.md` §1.4 holds for this order. In short:

1. The deliverable is commits on the task branch. Uncommitted work is not done.
2. Never weaken a check or its input to make it pass.
3. Never bend the page to fit a check. If the order, a check and a rule cannot all be met, stop on that item and write it in the Result under **Spec conflict**.
4. A blank this order leaves is a question for the Result, not a thing to fill from a neighbouring file or from your own knowledge. That holds above all for a size, a colour, a number of animals, a month and a name.
5. Write what got in the way in the Result under **Harness note**.
6. **The integrator merges and publishes.** The closing report does not tell Chad to merge, and does not tell him which page to open or judge: he asks the integrator.

## Build

Commit each part by itself. Stage by path, never `git add -A`.

### Part A: the animals as data

- Write `tools/animals/check.mjs` first, on the model of the plants' shape check: it refuses a file whose cells are not of the shape below, an animal of the table above that is missing, an animal that the table marks "not in the data", and a cell marked `sourced` with no claim number. **A shape check is not a check:** it cannot tell a true number from a false one.
- Write `tools/animals/animals.json`: one record for each animal of the table that is not marked "not in the data". Each cell (presence on Thera, each claim's finding, body length, height, weight, colour, group size, each month's state, what it must not be shown doing) holds a value, the mark `sourced`, `inferred`, `weak` or `none`, the lane and claim number, the grade, and for grade C the place and date the figure comes from.
- **Copy, do not compose.** A cell holds what the check's row says, with the check's corrections applied, and nothing from your own knowledge. With only the T3 check in hand, almost every form cell is `none` and holds no value: that is the right file.
- **The rule for every kind of number:**
  - a single figure the source gives as exact is stored as it stands;
  - a figure given with "c." is stored with that mark and is never tightened;
  - a range is stored as its two ends;
  - a count from a sample (fragments, individuals) is stored with its unit and its sample ("one kitchen floor of 1.82 m²"), and never as a share of a herd;
  - "hundreds" (T3#44) is stored as the word, with no number;
  - a figure from another species, breed, region or century is `weak`, with what it was borrowed from;
  - a cell whose row the check marks [verify], "Partly" or "use as rough" is `weak`;
  - a cell the check does not give is `none` and has no value.
  If a figure fits none of these, stop on that cell and ask in the Result.
- Write `tools/animals/NOTES.md`: a plain note on every choice made in the copying.
- **A second model compares every cell with the check before anything is built from the file** (historical law 6; work order 008). That comparison is the integrator's to arrange and lands under the research folder, which the lane may not write. Part B does not start until it has been applied.
- **If Part A is split off (O-new 2),** the split order owns only the data file and the notes, the integrator writes the shape check, and this order starts at Part B.

### Part B: the herd animals, on the island

**Measure first, and change nothing in the page while measuring.** In the development page only, find out and write down:

1. what one animal costs as a mesh with moving legs, at 50, 500 and 5,000 on screen, at views 2, 4 and 9 on the three detail levels, against the page of `main` in the same run, run twice (`tools/plants/measure.mjs` is the model);
2. whether an animal can be placed with no memory, as the plants are by `W_PLACE` in `source/src/shaders.js`, and still move believably, or whether it needs a buffer of its own stepped by a compute pass, and what that costs;
3. how much room is left in the shared block and in the tables a new kind of thing needs.

If the floor of the views check cannot be held with any herd, **stop Part B and report the numbers.** The data file, its record and the measurements are then the whole result, and the page does not change.

Then build:

- **Which animals:** only those with grade A or B for Thera whose form the form lane's check passed. By the table above that can be at most sheep, goat, pig and cattle, and a dog only if the form lane finds one attested. An animal with a `none` in body size or colour is not drawn. No stand-in from another animal.
- **Which layer:** D31 puts animals in motion in **Imagined**, and the order is built to D31. The layer is one field of each animal's record, so that a decision amending D31 is a change of data (O-new 1). **Build and check both settings,** Imagined and Inferred: the nine views, a change of layer each way, and the table of states below.
- **Giving Imagined its first content** changes three things, and only these: the Imagined button loses its "to come" mark and works; key `K` no longer passes Imagined by; and two sentences of the page become untrue and are replaced. Quote in the Result what replaces them, for the integrator and Chad to read before the merge:
  - "Inferred adds what the evidence points to, and Imagined, which will add what brings the place to life, holds nothing yet."
  - "The town is shown from outside and empty: people, animals and interiors are still to come, and no harbour is built, because none has been found."
  Change no other sentence unless this order makes it untrue, and then report it. If another order has already opened Imagined, use its switch and say so.
- **One sentence of the notice,** built from the data's fields and fixed words: which animals are shown, that their bones were found in one kitchen at Akrotiri, and that their look, numbers and places are not known. Write no other sentence about the past.
- **Where they stand:** by rules in `tools/animals/rules.json`, each with its claim or its liberty, on the kinds of ground `hab()` already knows. No animal stands in the town, in a field of standing crop, or on the sea. Each of those three is a liberty unless a checked cell says otherwise.
- **How many (O-new 3):** a dial with three settings, as the plants' cover has. No ratio between kinds comes from T3#37.
- **How they move (O-new 4):** built as a parameter with both options. No animal reacts to the viewer, and a walker passes through an animal as through a plant: both are liberties.
- **The day and the year:** an animal's state changes with the hour or the month only where a cell marked `sourced` or `inferred` says how. Where none does, the animal is the same all day and all year, and the record says so.
- **The look (D62):** real bodies at true scale, lit by the page's sun and sky. Every invented finish (a coat's colour, a horn's shape) is one liberty for that kind of animal.
- **Shadows:** a stand-in under each animal, as under the plants' crowns, named as a stand-in.
- **No sound.** Sound above the water is its own later order.
- **No allocation in a frame** (engine law 3). A change of layer, day or year never reloads, rebuilds or pauses the world (D31).
- **`#diag` gains a band** for each new pass.
- Add to `source/src/dev.js` what a script needs: pin the animals' layer, the number's setting and the way of moving, and read their count in `dev.state()`.

**The table of states.** Before calling the layer's control checked, fill this in the record, one sentence a cell on what the viewer sees: each of {Found, Inferred, Imagined shown; a change of layer going up; a change going down; the dig playing; on foot; flying; the menu open} against each way in {the menu's layer buttons, key `K`, the dig's control, a change of the day}.

**If Part B stops, Part C does not start,** the Imagined button keeps its "to come" mark, and no sentence of the page changes.

### Part C (offered, not required): the painted creatures and the sea

Only after Part B is done and holds the floor. Each is separate; leave any out with its reason.

- **Swallows and dolphins, in Imagined only.** They are grade B as paintings (T3#27, T3#28, T3#66). By D26 a painting does not place them on Thera, so they stand with "things known only from paintings" (D31). They are drawn as living animals only if the form lane's check passes a form for each; the painted swallow's tail is "unreal" (T3#28) and is not copied onto a living bird. Swallows follow the year only by a checked cell: T3#70 is from north-west Croatia, grade C, and the check's Gaps say no Greek series was found.
- **Fish near the shore.** The small sea breams, the picarels and the tuna are grade A as food remains (T3#45, T3#46). That they swam off Thera is an inference, so they belong to Inferred or Imagined as O-new 1 is answered. Upstream's schools (the map above) are the nearest code: say whether any of it is reused, and credit it in the record if so.
- **Nothing else.** No monkey, antelope, deer, lion, griffin, duck, wildcat, bee, donkey or horse, in any layer.

### Choices for Chad: one small chooser, not a gallery

O-new 2 is put to him by the integrator before the lane starts. The other three go on one page, **Thera Animals 016**, when Part B runs: each option defined in a sentence, with one short clip or a pair of stills from one place, a pick button on each option and a box for a note, stored with the page so that a session can read his answer. Build every option as a parameter and run the checks at each. Put no cost beside an option unless two runs agree on it.

| | Choice | Options |
|---|---|---|
| O-new 1 | **Which layer the found animals stand in** | (a) Imagined, as D31 has it today: "people and animals in motion". (b) Inferred, as the plants placed by zone are, because their bones were found; this amends D31 and needs a numbered decision. No leaning is given: the record decides (a) until Chad amends it. |
| O-new 2 | **Who writes the data file (Part A)** | (a) **(leaning)** Another maker's model, as work order 008 was (D61), with a Claude agent comparing every cell. (b) Lane 016 itself, with the same comparison by a second model. |
| O-new 3 | **How many animals** | (a) **(leaning)** Few: a handful of small groups in sight from any hill. (b) Some. (c) Many. No source gives a number; each is a liberty. |
| O-new 4 | **How they move** | (a) **(leaning)** They graze and shift where they stand. (b) A group drifts slowly across its ground through the day. No source describes either. |

Do not ask Chad what he saw on his own devices, and do not wait for his answer to finish the order.

### The record

- `docs/animals/README.md`: what was built and left out; the table of animals with claims, grades and liberties; the rules; how it works; the table of states; the measurements; every sentence of the page that was added or changed, word for word; the choices put to Chad; who looked at what. **It says that no iPad and no phone has seen it.**
- **The liberties** are written in the record as rows for the integrator to copy into the standard's §6, numbered from F-L1 (the integrator may change the prefix). At the least: untended animals; every place; every number; every path; the walker passing through; no reaction to the viewer; the shadow stand-in; one row for each kind of animal's finish; and "bones from one kitchen floor stand for the island".

## Measure

Every time is this Mac's. Take the baseline in the same run, before any change, and run each set twice; report runs that disagree.

- The nine views: `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`.
- At rest, a change of layer each way and a sweep of the date, at views 2, 4 and 9 on the three detail levels, with a script on the model of `tools/plants/measure.mjs`: the mean, the slowest frame, and frames over 33 ms. A row with no measurement is marked missing and claims nothing.
- How many animals are drawn at each view and on foot in open ground, at each setting of O-new 3.
- The page's size before and after (`cd source && npm run size`). It has no budget; report the figure.
- The JavaScript heap across twenty changes of layer.

## Known gaps

- **The look of every animal is a living animal's,** if the form lane finds no Bronze Age measurement. Say for each which.
- **One kitchen floor of 1.82 m² stands behind every grade-A land animal.** The settlement-wide counts are unread.
- **No herder, pen, fold or trough.** People and their works are other orders, so the animals look wild where they were kept.
- **No bird has a bone behind it,** and no donkey or other equid is attested in the sources opened.
- **No sound.**
- **Nobody but an AI agent will have looked at the pictures** when the order ends, and nobody will have watched an animal move on an iPad or a phone. Every time is one Mac's.
- **No archaeologist and no zooarchaeologist has seen any of it.**

## Done when

- `node tools/animals/check.mjs` exits 0, and exits 1 on at least three wrong inputs named in the Result (a `sourced` cell with no claim, a refused animal added, a share of a herd).
- The second model's comparison of `tools/animals/animals.json` with the checks is named in the Result, with its corrections applied by a script that refuses a correction whose "from" does not match.
- If Part B ran: the build of the animals' data writes the same file twice (`shasum -a 256`); `checks/build.sh` prints PASS; `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS at each setting of O-new 1, 3 and 4, and its pictures are published to the Thera Views artifact.
- With the layer at Inferred and the animals in Imagined, the nine views are the same pictures as before the change, within the noise of two runs on `main`. Say how they were compared.
- `cd source && npm run build:dev` builds a `dev.html` whose `dev.state()` shows the animals' count, and stills from one place show each kind of animal near, at walking distance and far, saved under `.harness/views/` and named in the Result.
- The table of states is filled in, and a scripted run that reads `dev.state()` every half second has gone through each cell.
- The chooser page **Thera Animals 016** exists with its three choices, and its address is in the record (`git log --oneline main..HEAD` shows the commit that records it in `docs/animals/README.md`).
- `docs/animals/README.md` is complete, and `git status` shows nothing uncommitted.
- Everything is committed on `task/016-animals` (`git log --oneline main..HEAD`). Nothing is pushed or merged.
- The final report gives the Result: what was built part by part and what stopped; the table of animals as the data has it; every sentence of the page added or changed; every liberty; the measurements; any **Spec conflict** and **Harness note**; and who looked at what (`AGENTS.md` §6). The integrator pastes it into this file.

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

- People, in any form: herders, fishers, riders, hands.
- Pens, folds, troughs, dovecotes, hives, nets, boats and any other thing made by people.
- Animals inside the town or inside a house (T3#41's pig on a ground floor waits for interiors).
- Wall paintings and the animals in them; the monkeys, the antelopes and the Miniature Frieze.
- Sound.
- The plants, the land, the town, the dig and the layers' rules, apart from the Imagined button and key `K` as Part B says.
- Research. The lane opens no source and writes nothing under the research folder.
- Marking and labelling what was found (D25).

## Result
(To be filled in by the worker's report and the integrator.)

## Review
(To be filled in after the review by another maker's model, the integrator's check, and Chad's look.)
