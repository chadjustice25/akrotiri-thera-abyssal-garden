# 016-animals: the animals of Thera, from what was found, and nothing the evidence does not carry
**Status:** open · **Branch:** `task/016-animals`

Written on 2026-12-11 by a fork of the session Chad asked for the next work orders, from the check of research lane T3 and a map of the code made that day. **Read by the integrator on 2026-12-17 and corrected from Chad's answers of that day: D81 governs it, with D71 (when it runs), D72 (who reviews), D73 (no chooser) and D74 (pausing).** The draft's four questions to Chad are decided (D81), and no chooser page is made.

**It cannot start yet. It waits for two things** (D81):
1. **Research lane T11** (`docs/research/prompts/T11-animal-forms.md`, written 2026-12-11, not yet run): run on Gemini Neon and checked in `docs/research/verification/T11.md`.
2. **Work order 024's Part B:** the second T3 report (`docs/research/neon/T3_Neon.md`) compared with the adopted record, in `docs/research/verification/T3_Neon.md`.

Nothing in this order starts before both are done, Part A included: a data file copied from the T3 check alone would be copied again once T11 is checked. **Its run place (D71):** builds run one at a time; 016 comes among the orders that wait for research, after the air (D76), the damaged town, the island after the eruption and the eruption itself (D83), and before 019, 020 and 021. It reads the records of the orders before it that change what it builds on: 010 (the frame budget the number of animals is held to), 013 and 014 (the ground and the plants the animals stand among) and the order for the painted plants (D79), which opens the Imagined layer before this one (D71).

**Who does what.** Part A, the data file, is written by a Gemini 4 model and checked cell by cell by a Claude agent before anything is built from it, as work order 008 was for the plants (D81, which amends D14 for that part only; D61). Parts B and C run as **Lane 016** on Claude Fable 5.2 at effort high (D14), and the branch is reviewed by another maker's model, **Astra 6.3 at effort high**, before the integrator checks it (D72). The first review confirms the model's exact name when it starts (D72).

**Pausing.** Every session of this order follows "Pausing and resuming" in `docs/tasks/README.md` (D74). The checkpoint file is `.harness/notes/016-checkpoint.md` in the worktree for Parts B and C, and `.harness/notes/016A-checkpoint.md` for the session that writes Part A (git ignores `.harness/notes/`, so each file stays in its worktree).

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
  "source/build.mjs",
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
  "docs/research/prompts/T11-animal-forms.md",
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
  "source/build.mjs",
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

1. **Every animal the T3 and T11 checks name is in one data file,** cell by cell, each cell marked with how well it is known, written by a Gemini 4 model and compared with the checks by a Claude agent (D81).
2. **The animals whose kind and form the T11 check passes live on the island, in the Imagined layer** (D81): drawn in code at the look D62 asks for, **enough of them to be seen** ("more than just a few so people will actually see them", Chad, D81), **wandering and doing the things their kind does,** not only grazing in place. How each kind behaves is invented where no checked cell says, and is written down as one liberty for each kind.
3. **How many is limited by the frame-pace floor** of the views check (D81), and by nothing else.
4. **No animal is drawn whose look has no checked source.** An animal that is known only as a kitchen bone and has no checked size, colour or form is in the data file and not in the world.

**This order is animals only.** People wait for an order of their own (019; D84: none is shown before the archaeologists of the excavation have commented). No herder, no fisher and no rider is drawn here, so every animal in this world is shown untended. That is written down as a liberty.

**The evidence sets the limits.** A short honest result beats a full invented one. Stopping a part, with the reason written down, is a good result.

## Decisions this order rests on

| | |
|---|---|
| D81 | **This order's own decision** (Chad 2026-12-17: "27. Yes but I want more than just a few so people will actually see them. And I want them to wander and do normal behaviors."; then "27. Approved."). Animals go in Imagined; enough to be seen; they wander and do what their kind does, behaviour one liberty per kind; only kinds and forms passed by T11 and its check; the number limited by the frame-pace floor; the data file by a Gemini 4 model, checked cell by cell by a Claude agent; waits for T11 and for 024's comparison of the T3 reports |
| Standard §4 rule 2 | **Shown is not present:** "A plant, animal, object or landscape known only from art is grade B at most for the place". A painting never places a living thing on the island by itself (historical law 2). (D26 says the same for plants only, and is not this order's authority) |
| D31, D38 | Three cumulative layers: Found, Inferred, Imagined. D31 puts "people and animals in motion, and things known only from paintings" in the third layer. A change of layer never reloads, rebuilds or pauses the world |
| D71, D79 | The first content of Imagined is the four painted plants, in an order of their own after 013. That order opens Imagined; this one adds to it |
| D33 | The day and the year are values the viewer moves. An animal follows them only where a checked cell says how |
| D43 | Keep the door open for a headset: every animal at true scale on the true ground, and any effect that belongs to a flat screen named in the code |
| D61 | The plants' data file was written by another maker's model and checked cell by cell by a Claude agent. D81 applies the same method to this order's Part A |
| D62 | Photorealism in every layer, and no size budget. The frame-pace floor of the views check is the limit. A finish that is invented is a liberty, written once for each kind of animal |
| D82 | Sound above the water is order 017's. This order adds no animal sound |
| D14, D72 | Parts B and C on Claude Fable 5.2 at effort high; Astra 6.3 at effort high reviews the branch |
| D73 | No chooser page: the choices are answered (D81) |
| D74 | Pausing and resuming |

## Before this order starts

**1. Research lane T11, run and checked.** The T3 check says, in its Gaps: "Adult sizes, shapes, colours, flock and herd sizes and flowering months for the 15–20 key species are mostly missing. A short botanical-zoological lane (grade C modern references) is worth running before the species are modelled." For the plants that lane was run (T3c) and checked, and work order 005 was built from its §2. For the animals the prompt is written, `docs/research/prompts/T11-animal-forms.md` (2026-12-11), and **has not been run.** D71 runs it now, on Gemini Neon, beside the other research; it is checked in `docs/research/verification/T11.md` (historical law 6). It asks, for the animals found as bones, their Bronze Age form (Topic A); the settlement-wide counts of Trantalidou 2000 and Gamble 1979, which the T3 check did not open (Topic B); whether dog, equid, cat or any bird is attested by remains (Topic C); how they were kept through the day and the year (Topic D); the wild animals and the painted ones (Topic E); and what must not appear (Topic F).

**2. The second T3 report, compared.** `docs/research/neon/T3_Neon.md` has not been compared with the adopted record. Work order 024's Part B compares it and writes `docs/research/verification/T3_Neon.md`. Build nothing from the report itself; build from that comparison only where it says a claim agrees with or adds to the check, and name the row.

**Neither is done on 2026-12-17.** When both are, the integrator adds `docs/research/verification/T11.md` and `docs/research/verification/T3_Neon.md` to Read first, and this order starts with Part A. Nothing in Part A, B or C fills a form cell from a model's own knowledge, from an uncompared report, or from a painting.

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. The lessons of work orders 005, 008 and 009 apply: a shape check is not a check; write the rule for every kind of number before the copying starts; a control is checked as a table of states against ways in.
- `docs/DECISIONS.md`: the decisions in the table above. `docs/HISTORICAL_STANDARD.md`: the six laws, §3 (grades), §4 (rules) and §6 (the liberties table; the plants' rows V-L1 to V-L16 are the model). `docs/STANDARDS_AUDIT.md`: its summary and §5, on photorealism and on telling found from added.
- `docs/research/verification/T3.md`: **the whole of it. Its table, its thirteen corrections and its Gaps are what this order builds from,** with the T11 check and 024's comparison once they exist. `docs/research/claude/T3_Claude.md` is read only through the check: where they differ, the check holds.
- `docs/research/prompts/T11-animal-forms.md`, to know what the T11 check can hold, and then `docs/research/verification/T11.md` and `docs/research/verification/T3_Neon.md` when they exist.
- `docs/tasks/008-plant-data.md`, `tools/plants/plants.json`, `tools/plants/check.mjs` and `docs/research/verification/008-plant-data.md`: the data file this order's file is modelled on, its shape check, and what a second model found in it.
- `docs/tasks/005-plants-and-ground.md` and `docs/plants/README.md` (§2, how the plants are placed and drawn; §8, what they cost; §12, the black sky on an iPad and `#diag`).
- The records of the orders that run before this one and change what it stands on: 010 (the frame budget), 013 and 014 (the ground and the plants), order 027 (the painted plants; D79: how Imagined was opened, and its switch), and 011 (the light).
- `docs/layers/README.md`: how a layer shows and hides a thing. You may not change it.
- `docs/ARCHITECTURE.md` §4.1 (one visibility function), §4.2 (the graphics card places everything numerous), §6 (speed) and §12 (headsets).
- The code the map below names: `source/src/main.js` (`setLayer`, the plants' passes in the frame, `DG`), `source/src/shaders.js` (`W_PLACE`, `W_PLANT`, `hab`, `visL`, `holes`, `turn`, `band`, `struct G`), `source/src/world.js` (how a mesh is built), `source/src/dev.js` (`dev.state` and the functions a script calls), `source/src/audio.js` (the comment on upstream's whale calls), `source/template.html` (the layer row `#r` and the about text `#x`) and `source/build.mjs` (the `FILES` list at line 17).
- `tools/plants/rules.json` and `tools/plants/build.mjs` (rules with their claims, and a build that refuses what the evidence does not allow), `tools/plants/measure.mjs` (the measuring script to model yours on) and `tools/town/shot.mjs` (pictures and scripted moves from `dev.html`; its header says how). You may not change any of the four.
- `checks/build.sh` and `checks/views.mjs`: you may not change either.

### What the T3 check passed, animal by animal

Every row is a row of `docs/research/verification/T3.md`, read on 2026-12-11; a number after `T5#` or `T6#` is a row of that lane's check. **Check each cell against the check as it stands before copying it, and write any difference in the Result.** "Grade for Thera" is the grade of the animal's presence. The last two columns are this order's reading. The T11 check and 024's comparison will add to this table; where they do, they are copied by the same rules.

| Animal (modern name) | Claims | Grade for Thera | What the check passed | Form, size, colour, behaviour | In this order |
|---|---|---|---|---|---|
| Sheep | T3#37 (33 fragments assigned to sheep; 996 to sheep or goat), T3#38 | A (bones, one kitchen floor) | presence, as meat | none | data; drawn only if the T11 check passes its form |
| Goat | T3#37 (32 fragments), T3#40 (horn cores with skinning and saw marks); painted goats T3#64, T6#51 (B) | A (bones) | presence, as meat and as worked horn | none | data; drawn only if the T11 check passes its form |
| Pig | T3#37 (64 fragments, one individual), T3#41 (a whole pig in Complex Delta, A with the check's [verify]; fattening on ground floors, B) | A (bones) | presence | none | data; drawn only if the T11 check passes its form |
| Cattle | T3#37 (15 fragments, two individuals), T3#8 (fuel fragments that "could" be equine or bovine dung, B) | A (bones) | presence, few | none | data; drawn only if the T11 check passes its form |
| Horns and antlers, kind not given | T3#44 ("hundreds of pairs of horns and antlers" under pumice near the gold-figurine larnax; Devetzi pers. comm., via Masseti p. 554) | A with the check's [verify] | presence of horns and antlers in number; the check: "Do not build a quantity from 'hundreds'" | none | data only, as the word "hundreds" |
| Hare | T3#37 (2 fragments, one individual), T3#38 ("insignificant") | A (bones) | presence in a kitchen; the check does not say it lived wild on Thera | none | data only, unless the T11 check says more |
| Mouse | T3#42, T3#43 | A (burned bones, gnawed bones, dung) | presence in the kitchen | none | data only |
| Dog | T3#42 (three carnivore-marked bones and the excavator's remark); correction 11 | B; no dog bone is reported | presence, inferred | none | data only, unless the T11 check finds a bone |
| Donkey or other equid | T3#8; Gaps ("Equids") | none | nothing: "possibly equine or bovine" dung is all there is | none | **not drawn**, unless the T11 check finds remains |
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

- **Grade A as remains, from the T3 check:** six land animals (sheep, goat, pig, cattle, hare, mouse), the fish of T3#45 to T3#47, murex, the bean weevil, and horns and antlers of a kind not given (T3#44); the red deer's antler is grade A as an object, not as a living deer. **None has a checked form,** beyond one tuna's length and weight (T3#46). Without the T11 check, Part B draws nothing.
- **The famous number is not a herd.** The check: "92.85% is not a herd. It is % NISP of meat-bone fragments (fish excluded) from one 1.82 m² kitchen floor". By individuals (MNI) the same sample is c. 8 caprines (sheep or goats; the check marks that figure INFERENCE: "caprines c. 8 of 13 individuals"), 1 pig, 2 cattle, 1 hare and 1 deer antler. No rule of this order may turn those figures into a share of animals on the island.
- **Every bird and every dolphin is known only from paint** in the T3 check. By the standard's §4 rule 2 none of them is placed on Thera by its painting. They can stand only as offered work (Part C), and only if the T11 check passes a form.
- **No source in the T3 check says where any animal was kept or grazed.** T11 asks (Topic D). Every place, number and path the T11 check does not carry is a liberty.

### How the page works today, as mapped on 2026-12-11

A fork of the session that wrote this order mapped the code by reading and by search; it ran nothing. **A map made by an agent is a claim: check each point against the code before relying on it.** Several orders run before this one (D71) and will have changed the code: read it as it stands.

- **No creature code survives.** A search of `source/src/` for fish, flock, school, creature, whale and manta finds only a comment in `audio.js`: upstream's whale calls "are left out: no animal is in this world until a work order brings its evidence".
- **Upstream's creatures can still be read:** `git show upstream/main:source/src/world.js` (`meshFish()`, `meshManta()`, `meshFluke()`, and the schools built near its comment "fish schools + mantas") and `git show upstream/main:source/src/main.js` (the pipeline `pFish` with `vsFish` and `fsFish`, drawn as instances from a buffer of 8 numbers a fish). They were fish schools on fixed paths, moved in the vertex shader. Upstream's licence is MIT and its `LICENSE` is kept.
- **The plants are the nearest thing to a herd.** A compute pass (`W_PLACE` in `shaders.js`, pipeline `pPlace` in `main.js`) places every plant every frame into five lists (`PCAP`, `PVERT`), drawn with `drawIndirect` by the pipelines `pPl`, `pPlF` (while a layer fades) and `pPlS` (the dark ovals under crowns). `hab()` says what kind of ground a place is.
- **Nothing is kept from one frame to the next in that pass.** A plant's place is a throw of dice from its cell's number. Animals that wander (D81) need a memory: very likely a small buffer of their own that a compute pass steps. Measure it (Part B).
- **A plant has two forms,** a crown and a tuft. Neither is a body with legs. An animal needs its own mesh or its own form in the shader, and its own pipelines.
- **The year reaches the plants as one table** that JavaScript fills only when the day changes (`plDay`, `COVER`, `LEAN` in `main.js`). The same route can carry an animal's months, if a checked cell gives any.
- **The layers:** `setLayer()` in `main.js` is the one way in. On 2026-12-11 its comment said "Imagined holds nothing yet, so its button waits and K passes it by". By the time this order runs, order 027 (the painted plants) will have opened Imagined (D71, D79): use its switch, and say so. A thing is shown by `visL`, fades through `holes()` and takes its turn by `turn()` in `shaders.js`. Work order 009's map found the shared block `struct G` full (96 floats) and the town's table `TB` nearly full: measure what room is left.
- **`#diag`:** `DG` in `main.js` and `band()` in `shaders.js` cut the screen into bands, one for each step of the frame.
- **Shadows:** the island's one shadow map is too coarse to hold a tree (`docs/plants/README.md` §2), so it will not hold a goat.
- **A walker passes through plants** (Chad's choice in work order 005). Nothing in the page stops a walker except the town's walls and the ground.
- **A new file in `source/src/` is not bundled by itself** (checked by the integrator on 2026-12-17): `source/build.mjs` line 17 has a fixed list, `FILES`, in concatenation order. This order owns `source/build.mjs` **for one change only: adding the name of the animals' generated data file to that list**, beside the other data files and before `world.js`. Change nothing else in it. One thing in it the lane must not mend but must report if it bites (the one-digit marker of `npm run size`, line 44, was mended by the integrator on 2026-12-17, so the size report holds past ten files): a file not named in its `PARTS` map is counted as "engine code".

## You may change

- `tools/animals/` (new: the data file, its shape check, the rules file, the build that packs them for the page, a measuring script, and plain notes on every choice)
- `source/src/` (the page's code, and the generated animals' data)
- `source/build.mjs` (**one change only:** the animals' data file's name added to the list of files at line 17)
- `source/template.html` (the sentence named in Part B, one sentence of the notice; nothing else)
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
6. **The lane never merges into `main` and never pushes.** Astra 6.3 reviews the branch, the integrator checks it, and Chad merges into `main` and pushes (`AGENTS.md` §3). The closing report does not tell Chad to merge, and does not tell him which page to open or judge: he asks the integrator.
7. Follow "Pausing and resuming" in `docs/tasks/README.md` (D74), with the checkpoint file named at the top of this order.

## Build

Commit each part by itself. Stage by path, never `git add -A`.

### Part A: the animals as data (a Gemini 4 model, then a Claude agent's check)

**Who.** D81: the data file is written by a Gemini 4 model and checked cell by cell by a Claude agent before anything is built from it, as D61 did for the plants. D81 names no model; work order 008 ran on Gemini 4 Neon at high, started with `agy` on Chad's Mac (D61). The integrator names the model when the session is started, and may give Part A an order number of its own, as D84 did for the people's data file. Until then it is this order's Part A, run in a session of its own on the order's branch, before the Fable lane starts.

- **The shape check comes first, and not from the Gemini session.** `tools/animals/check.mjs` is written before the data file, on the model of the plants' shape check, by the integrator or a Claude session the integrator names (as `tools/plants/check.mjs` stood before work order 008 began). It refuses a file whose cells are not of the shape below, an animal of the checks that is missing, an animal that the table marks "not in the data", and a cell marked `sourced` with no claim number. **A shape check is not a check:** it cannot tell a true number from a false one.
- **`tools/animals/animals.json`:** one record for each animal of the table above that is not marked "not in the data", and for each animal the T11 check adds. Each cell (presence on Thera, each claim's finding, body length, height, weight, build, horns, coat and colour, group size, what it does through the day, each month's state, what it must not be shown doing) holds a value, the mark `sourced`, `inferred`, `weak` or `none`, the lane and claim number, the grade, and for grade C the place and date the figure comes from. Each record has a field for its layer, set to Imagined (D81).
- **Copy, do not compose.** A cell holds what the check's row says, with the check's corrections applied, and nothing from the model's own knowledge.
- **The rule for every kind of number:**
  - a single figure the source gives as exact is stored as it stands;
  - a figure given with "c." is stored with that mark and is never tightened;
  - a range is stored as its two ends;
  - a count from a sample (fragments, individuals) is stored with its unit and its sample ("one kitchen floor of 1.82 m²"), and never as a share of a herd;
  - a figure the check marks INFERENCE keeps that mark;
  - "hundreds" (T3#44) is stored as the word, with no number;
  - a figure from another species, breed, region or century is `weak`, with what it was borrowed from;
  - a cell whose row the check marks [verify], "Partly" or "use as rough" is `weak`;
  - a cell the check does not give is `none` and has no value.
  If a figure fits none of these, stop on that cell and ask in the Result.
- `tools/animals/NOTES.md`: a plain note on every choice made in the copying.
- **A Claude agent compares every cell with the checks before anything is built from the file** (historical law 6; D81; work order 008). The integrator arranges it, and it lands under the research folder (as `docs/research/verification/008-plant-data.md` did for the plants), which neither session may write. Its corrections are applied by a script that refuses a correction whose "from" does not match. Part B does not start until they are applied.

### Part B: the herd animals, on the island

**Measure first, and change nothing in the page while measuring.** In the development page only, find out and write down:

1. what one animal costs as a mesh with moving legs, at 50, 500 and 5,000 on screen, at views 2, 4 and 9 on the three detail levels, against the page of `main` in the same run, run twice (`tools/plants/measure.mjs` is the model);
2. what it costs to give each animal a memory (a small buffer stepped by a compute pass), so that it can wander and change what it is doing, against placing it with no memory as the plants are placed by `W_PLACE` in `source/src/shaders.js`;
3. how much room is left in the shared block and in the tables a new kind of thing needs.

If the floor of the views check cannot be held with a number of animals that can be seen, **stop Part B and report the numbers.** The data file, its record and the measurements are then the whole result, and the page does not change.

Then build:

- **Which animals:** only those whose kind and form the T11 check passes (D81), with grade A or B for Thera. An animal with a `none` in body size or colour is not drawn. No stand-in from another animal.
- **Which layer: Imagined** (D81), the layer of "people and animals in motion" (D31). The layer is the field in each record; the order builds no other setting.
- **Imagined already open.** Order 027 (the painted plants) opens Imagined first (D71, D79): use its switch, its button and key `K` as they stand. If, when this lane starts, Imagined is not yet open, stop and ask the integrator rather than opening it.
- **The page's sentence.** "The town is shown from outside and empty: people, animals and interiors are still to come, and no harbour is built, because none has been found." becomes untrue for animals. Replace it as narrowly as the truth allows (the animals stand outside the town, so the town stays empty), and quote the new sentence in the Result for the integrator and Chad to read before the merge. Order 019 will change the same sentence for people. If the sentence of `#x` about Imagined ("Imagined, which will add what brings the place to life, holds nothing yet") still stands as written, it is out of date already; report it and change it only if this order makes it untrue. Change no other sentence unless this order makes it untrue, and then report it.
- **One sentence of the notice,** built from the data's fields and fixed words: which animals are shown; that their remains were found at Akrotiri, naming the finds from the data (bones on one kitchen floor, T3#37; a whole pig in Complex Delta, T3#41; horns and antlers under the pumice, T3#44; and what the T11 check adds); and, from the cells' marks, how far their look, numbers, places and behaviour are known. Write no other sentence about the past.
- **How many:** "enough of them to be seen" (D81), held to the frame-pace floor. The number shipped is the largest at which `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` passes at all three detail levels in two runs, and no larger. The record gives how many are in sight at views 2, 4 and 9 and on foot in open ground. If the floor allows so few that none is in sight from those places, stop Part B and report: D81 asks for animals people will see. **No ratio between kinds comes from T3#37;** a ratio comes only from a count the T11 check passes (Topic B), and otherwise the split between kinds is a liberty.
- **Where they stand:** by rules in `tools/animals/rules.json`, each with its claim or its liberty, on the kinds of ground `hab()` already knows. No animal stands in the town or in a field of standing crop: each of those two is a liberty unless a checked cell says otherwise. (That a land animal is not on the sea is not a liberty.)
- **How they move** (D81): they wander, and do the things their kind does, not only graze in place. Where a cell the T11 check passes says what a kind does through the day or the year (Topic D), it is built from that cell. Everything else in a kind's behaviour is invented and is **one liberty for that kind**, naming what was invented. No animal reacts to the viewer, and a walker passes through an animal as through a plant: both are liberties.
- **The day and the year:** an animal's state changes with the hour or the month only where a cell marked `sourced` or `inferred` says how. Where none does, the record says so.
- **The look (D62):** real bodies at true scale, lit by the page's sun and sky. Every invented finish (a coat's colour, a horn's shape) is part of that kind's one liberty.
- **Shadows:** a stand-in under each animal, as under the plants' crowns, named as a stand-in.
- **No sound.** Sound above the water is order 017's (D82), and this order adds none.
- **No allocation in a frame** (engine law 3). A change of layer, day or year never reloads, rebuilds or pauses the world (D31).
- **`#diag` gains a band** for each new pass.
- Add to `source/src/dev.js` what a script needs: pin the animals' layer and their number, and read their count and what each kind is doing in `dev.state()`.

**The table of states.** Before calling the layer's control checked, fill this in the record, one sentence a cell on what the viewer sees: each of {Found, Inferred, Imagined shown; a change of layer going up; a change going down; the dig playing; on foot; flying; the menu open} against each way in {the menu's layer buttons, key `K`, the dig's control, a change of the day}.

**If Part B stops, Part C does not start,** and no sentence of the page changes.

### Part C (offered, not required): the painted creatures and the sea

Only after Part B is done and holds the floor. Each is separate; leave any out with its reason. All are in Imagined (D81).

- **Swallows and dolphins.** They are grade B as paintings (T3#27, T3#28, T3#66). By the standard's §4 rule 2 a painting does not place them on Thera, so they stand with "things known only from paintings" (D31). They are drawn as living animals only if the T11 check passes a form for each (Topic E); the painted swallow's tail is "unreal" (T3#28) and is not copied onto a living bird. Swallows follow the year only by a checked cell: T3#70 is from north-west Croatia, grade C, and the T3 check's Gaps say no Greek series was found (T11 tests "Swallows are on Thera only from spring to autumn", T11-4).
- **Fish near the shore.** The small sea breams, the picarels and the tuna are grade A as food remains (T3#45, T3#46). That they swam off Thera is an inference. Upstream's schools (the map above) are the nearest code: say whether any of it is reused, and credit it in the record if so.
- **Nothing else.** No monkey, antelope, deer, lion, griffin, duck, wildcat, bee, donkey or horse, in any layer, unless the T11 check finds remains on Thera and the integrator amends this order.

### Chad's choices, decided (D81)

The draft put four questions to him. He answered them in words on 2026-12-17, so **no chooser page is made** (D73):

| Question | Decided |
|---|---|
| Which layer the found animals stand in | **Imagined** (D81, D31) |
| Who writes the data file | **A Gemini 4 model, checked cell by cell by a Claude agent** (D81, as D61) |
| How many animals | **Enough to be seen, more than a few,** limited by the frame-pace floor (D81) |
| How they move | **They wander and do the things their kind does,** each kind's behaviour one liberty (D81) |

Do not ask Chad what he saw on his own devices.

### The record

- `docs/animals/README.md`: what was built and left out; the table of animals with claims, grades and liberties; the rules; how it works; the table of states; the measurements; every sentence of the page that was added or changed, word for word; Chad's choices as D81 decided them; who looked at what. **It says that no iPad and no phone has seen it.**
- **The liberties** are written in the record as rows for the integrator to copy into the standard's §6, numbered from F-L1 (the integrator may change the prefix). At the least: untended animals; every place; the number and the split between kinds; the walker passing through; no reaction to the viewer; the shadow stand-in; **one row for each kind of animal, for its behaviour and its finish**; and "bones from one kitchen floor stand for the island".

## Measure

Every time is this Mac's. Take the baseline in the same run, before any change, and run each set twice; report runs that disagree.

- The nine views: `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`.
- At rest, a change of layer each way and a sweep of the date, at views 2, 4 and 9 on the three detail levels, with a script on the model of `tools/plants/measure.mjs`: the mean, the slowest frame, and frames over 33 ms. A row with no measurement is marked missing and claims nothing.
- How many animals are drawn and in sight at each view and on foot in open ground, at the number shipped and at the numbers measured on the way to it.
- The page's size before and after (`cd source && npm run size`). It has no budget; report the figure.
- The JavaScript heap across twenty changes of layer.

## Known gaps

- **The look of every animal is a living animal's,** if the T11 check finds no Bronze Age measurement. Say for each which.
- **One kitchen floor of 1.82 m² stands behind most grade-A land animals,** unless the T11 check passes the settlement-wide counts.
- **No herder, pen, fold or trough.** People and their works are other orders, so the animals look wild where they were kept.
- **Every behaviour is invented** where the T11 check says nothing; one liberty a kind.
- **No bird has a bone behind it** in the T3 check, and no donkey or other equid is attested in the sources it opened.
- **No animal sound.**
- **Nobody but an AI agent will have looked at the pictures** when the order ends, and nobody will have watched an animal move on an iPad or a phone. Every time is one Mac's.
- **No archaeologist and no zooarchaeologist has seen any of it.**

## Done when

- `node tools/animals/check.mjs` exits 0, and exits 1 on at least three wrong inputs named in the Result (a `sourced` cell with no claim, a refused animal added, a share of a herd).
- The Claude agent's comparison of `tools/animals/animals.json` with the checks is named in the Result, with its corrections applied by a script that refuses a correction whose "from" does not match.
- If Part B ran: the build of the animals' data writes the same file twice (`shasum -a 256`); `checks/build.sh` prints PASS; `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS with the number shipped, at all three detail levels, in two runs, and its pictures are published to the Thera Views artifact.
- `source/build.mjs` differs from `main` by one name in `FILES` and nothing else (`git diff main -- source/build.mjs`).
- With the layer at Inferred, the nine views are the same pictures as before the change, within the noise of two runs on `main`. Say how they were compared.
- `cd source && npm run build:dev` builds a `dev.html` whose `dev.state()` shows the animals' count and what each kind is doing, and stills from one place show each kind of animal near, at walking distance and far, saved under `.harness/views/` and named in the Result.
- The table of states is filled in, and a scripted run that reads `dev.state()` every half second has gone through each cell.
- `docs/animals/README.md` is complete, and `git status` shows nothing uncommitted.
- Everything is committed on `task/016-animals` (`git log --oneline main..HEAD`). Nothing is pushed or merged.
- The final report gives the Result: what was built part by part and what stopped; the table of animals as the data has it; every sentence of the page added or changed; every liberty; the measurements; any **Spec conflict** and **Harness note**; and who looked at what (`AGENTS.md` §6). The integrator pastes it into this file.

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

- People, in any form: herders, fishers, riders, hands.
- Pens, folds, troughs, dovecotes, hives, nets, boats and any other thing made by people.
- Animals inside the town or inside a house (T3#41's pig on a ground floor waits for interiors).
- Wall paintings and the animals in them; the monkeys, the antelopes and the Miniature Frieze.
- Sound (D82: order 017's).
- Opening the Imagined layer (order 027, the painted plants, does it; D79).
- The plants, the land, the town, the dig and the layers' rules.
- Research. The lane opens no source and writes nothing under the research folder.
- Marking and labelling what was found (D25).

## Result
(To be filled in by the worker's report and the integrator.)

## Review
(To be filled in after the review by Astra 6.3 at effort high (D72), the integrator's check, and Chad's look.)
