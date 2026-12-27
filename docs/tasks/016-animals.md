# 016-animals: the animals of Thera, from what was found, and nothing the evidence does not carry
**Status:** open · **Branch:** `task/016-animals`

Written on 2026-12-11 by a fork of the session Chad asked for the next work orders, from the check of research lane T3 and a map of the code made that day. **Read by the integrator on 2026-12-17 and corrected from Chad's answers of that day: D81 governs it, with D71 (when it runs), D72 (who reviews), D73 (no chooser) and D74 (pausing).** The draft's four questions to Chad are decided (D81), and no chooser page is made.

**Corrected again on 2026-12-26 from the checked research.** Both things this order waited for are done: lane T11 is checked (`docs/research/verification/T11.md`, re-checked by Astra 6.3 on 2026-12-19) and the second T3 report is compared (`docs/research/verification/T3_Neon.md`). **What they change:** four herd animals now have a form that may be built from (sheep, goat, pig, cattle), each borrowed from a living Greek breed, grade C; and the bones of the whole town, not of one kitchen, stand behind them. Dog and one small equid are now attested by bones, and neither has a form. The section "What the checks passed, animal by animal" is the reading to build from.

**What still stands before it:** its turn among the builds. (`tools/animals/check.mjs`, which Part A needs first, was written on 2026-12-26.) **Its run place (D71):** builds run one at a time; 016 comes among the orders that wait for research, after the air (D76), the damaged town, the island after the eruption and the eruption itself (D83), and before 019, 020 and 021. It reads the records of the orders before it that change what it builds on: 010 (the frame budget the number of animals is held to), 013 and 014 (the ground and the plants the animals stand among) and the order for the painted plants (D79), which opens the Imagined layer before this one (D71).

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
  "docs/research/verification/T3_Neon.md",
  "docs/research/verification/T11.md",
  "docs/research/claude/T3_Claude.md",
  "docs/research/claude/T11_Claude.md",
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
| D81 | **This order's own decision** (Chad 2026-12-17: "27. Yes but I want more than just a few so people will actually see them. And I want them to wander and do normal behaviors."; then "27. Approved."). Animals go in Imagined; enough to be seen; they wander and do what their kind does, behaviour one liberty per kind; only kinds and forms passed by T11 and its check; the number limited by the frame-pace floor; the data file by a Gemini 4 model, checked cell by cell by a Claude agent. What it waited for is done (2026-12-26) |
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

**1. Research lane T11 is run and checked** (a Claude Opus agent, D93; `docs/research/verification/T11.md`). It found no Bronze Age body height, horn form or coat colour for the Aegean in any source it could open. It gives living Greek breeds in their place (T11#32 to #36).

**2. The second T3 report is compared** (`docs/research/verification/T3_Neon.md`). Its table "Animal by animal" was made for this order. It overturns no row of T3, and its livestock heights are not to be used (D2: medieval Cyprus and Iron Age Romania given as "Greek").

**3. `tools/animals/check.mjs`, the shape check, is written** (2026-12-26, by a Claude agent; the integrator reran its 38 tests and added five wrong inputs of its own). **Its opening comment fixes the names of the data file's fields: whoever writes the file reads it first.** Where this order left a choice, the check takes the stricter reading, and the integrator confirms these:
   - one record for each animal, 28 in all, also where a table row names several;
   - a figure with only an upper end ("up to 122 cm") is stored as the kind `upTo`;
   - in Part A the pig's height is `inferred` and names the 50–100 kg it comes from; its figure may wait for Part B, and must then show its sum;
   - a month known from living animals today is `inferred`, never `sourced`;
   - T3_Neon A2, A3 and A5 may be cited in the list of refused animals and nowhere else (ruling 6);
   - the camel's list of claims is empty.

Nothing in Part A, B or C fills a form cell from a model's own knowledge, from a report its check does not pass, or from a painting.

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. The lessons of work orders 005, 008 and 009 apply: a shape check is not a check; write the rule for every kind of number before the copying starts; a control is checked as a table of states against ways in.
- `docs/DECISIONS.md`: the decisions in the table above. `docs/HISTORICAL_STANDARD.md`: the six laws, §3 (grades), §4 (rules) and §6 (the liberties table; the plants' rows V-L1 to V-L16 are the model). `docs/STANDARDS_AUDIT.md`: its summary and §5, on photorealism and on telling found from added.
- `docs/research/verification/T3.md`: **the whole of it,** with its thirteen corrections and its Gaps. This order builds from it, from the T11 check and from 024's comparison; where T11 is later and fuller (the dog, the town's bone counts), T11 holds. `docs/research/claude/T3_Claude.md` is read only through the check: where they differ, the check holds.
- `docs/research/verification/T11.md`, whole, with its corrections and the integrator's note at its end; `docs/research/claude/T11_Claude.md` only through it. `docs/research/verification/T3_Neon.md`, §1 ("Animal by animal"), §2 (D2, D3) and §3 (A9).
- `docs/tasks/008-plant-data.md`, `tools/plants/plants.json`, `tools/plants/check.mjs` and `docs/research/verification/008-plant-data.md`: the data file this order's file is modelled on, its shape check, and what a second model found in it.
- `docs/tasks/005-plants-and-ground.md` and `docs/plants/README.md` (§2, how the plants are placed and drawn; §8, what they cost; §12, the black sky on an iPad and `#diag`).
- The records of the orders that run before this one and change what it stands on: 010 (the frame budget), 013 and 014 (the ground and the plants), order 027 (the painted plants; D79: how Imagined was opened, and its switch), and 011 (the light).
- `docs/layers/README.md`: how a layer shows and hides a thing. You may not change it.
- `docs/ARCHITECTURE.md` §4.1 (one visibility function), §4.2 (the graphics card places everything numerous), §6 (speed) and §12 (headsets).
- The code the map below names: `source/src/main.js` (`setLayer`, the plants' passes in the frame, `DG`), `source/src/shaders.js` (`W_PLACE`, `W_PLANT`, `hab`, `visL`, `holes`, `turn`, `band`, `struct G`), `source/src/world.js` (how a mesh is built), `source/src/dev.js` (`dev.state` and the functions a script calls), `source/src/audio.js` (the comment on upstream's whale calls), `source/template.html` (the layer row `#r` and the about text `#x`) and `source/build.mjs` (the `FILES` list at line 17).
- `tools/plants/rules.json` and `tools/plants/build.mjs` (rules with their claims, and a build that refuses what the evidence does not allow), `tools/plants/measure.mjs` (the measuring script to model yours on) and `tools/town/shot.mjs` (pictures and scripted moves from `dev.html`; its header says how). You may not change any of the four.
- `checks/build.sh` and `checks/views.mjs`: you may not change either.

### What the checks passed, animal by animal

Read by the integrator on 2026-12-26 from `docs/research/verification/T3.md`, `T3_Neon.md` and `T11.md`. A number after `T3#`, `T5#`, `T6#` or `T11#` is a row of that lane's check. The T11 check's notes are short: the full wording of a claim is in `docs/research/claude/T11_Claude.md`, **read only through the check, whose corrections win.** Check each cell against the checks before copying it, and write any difference in the Result. "Grade for Thera" is the grade of the animal's presence. Every form below is grade C, from living animals.

**Drawn in Part B: the four herd animals**

| Animal | Presence on Thera | Form that may be built from (C) | What it is borrowed from, and what is missing |
|---|---|---|---|
| Sheep | A: T3#37, #38; T11#1, #2 [verify] | T11#36: withers 74 cm (ram), 66 cm (ewe; 62–74); 60 kg and 47 kg (44–50); rams with spiral horns or none, ewes mostly none; long cone-shaped, semi-fat tail; solid white, often with small black marks | The Evdilos breed of Ikaria, first recorded in the 1960s. **No source gives a Bronze Age fleece colour:** white is the breed's, not the period's |
| Goat | A: T3#37, #40; T11#1, #2 [verify]; painted goats T3#64, T6#51 (B) | T11#32: withers 73 cm (male), 65 cm (female); 40–65 kg and 30–60 kg; most of both sexes horned; black, chestnut, white, reddish and mixed; straight hair, longer behind | The Native Greek goat, mainland and islands |
| Pig | A: T3#37, #41; T11#1, #2 [verify] | T11#35: 50–100 kg on open range; dense harsh coat with a mane along back and withers; black, white, black-and-white, brown-grey, chestnut-grey, yellow-grey; triangular ears held forward; narrow wedge-shaped snout | The Native Greek pig. **No height is checked.** See ruling 2 |
| Cattle | A, few: T3#37; T11#1, #2 [verify] | T11#33: cows 95–105 cm at the withers; short thin horns, usually turned forward; one solid colour from light grey to blackened orange | The Vrachikeratiki of the mainland and Kefalonia. No figure for a bull or an ox. The Kea breed (T11#34) is crossed with Swiss Brown and is **not** used |

**Offered in Part C: known on Thera from paint**

| Animal | Presence on Thera | Form that may be built from (C) | When, and doing what |
|---|---|---|---|
| Barn swallow | B, painted: T3#27, #28; T11#37. 24 bird bones were found, none named to a kind (T11#4) | T3_Neon A9: 14.6–19.9 cm long; metallic blue-black above, pale beige below. The painted tail is "unreal" (T3#28; T11#37) and is not copied | Nests on rocky outcrops and brings red dragonflies to its chicks (T11#38, B as painted). Months: see ruling 5 |
| Eleonora's falcon | A falcon is painted on a ship, B: T11#41 (Harte reads this kind). Other readings: a dove (Morgan), a swallow (Wachsmann); record them. T3#68 is an earlier vase | T11-F1 to F3: 36–45.5 cm long, wingspan 84–105 cm; long narrow wings, long tail; a dark form and a pale one. Their share, 30 to 70, is from the Canary Islands (T11-F4) | May to October (T11#43, #44). Slow flight and long glides over sea and cliffs (T11-F5); until July it takes flying insects, from August small migrant birds (T11-F6) |
| Common dolphin | B, painted: T3#66; T6#24 | T3_Neon A9: 1.5–2.4 m; an hourglass pattern on the flank. The painted colours are a convention and are not copied | Groups of 1–20 off Samos (T3#72, "use as rough") |
| Little tunny | B, painted, one of the readings of the Fisherman's fish: T3#65 | T3_Neon A9: up to 122 cm; dark blue back with a complex striped pattern; silvery below | Nothing checked |

**In the data, not drawn: no checked size, or no checked colour**

| Animal | Presence on Thera | Why it is not drawn |
|---|---|---|
| Dog | **A [verify]: 17 bones and teeth (T11#4).** This replaces T3's grade B and its correction 11, which knew of no dog bone | No form in any check. It waits for the people's order (019): a dog alone on the hills would look wrong (Chad, 2026-12-26) |
| Small equid | One bone, "possibly a donkey" (T11#5, B [verify]) | The kind is not settled and no form is checked. T11#24 (a Cretan list that names an "Akrotiri") is **not** evidence for Thera |
| Hare | A: T3#37; 23 more, T11#4 [verify] | No form. No check says it lived wild on Thera |
| Mouse, shrew | A: T3#42, #43; the Cretan shrew T11#53 [verify] | No form; indoors |
| Small sea breams, picarels, bogue, stingray, dentex, red porgy | A as food remains: T3#45, #47 | No form of the living fish |
| Tuna, probably bluefin | A as food remains, the kind B: T3#46 | One length and weight, no colour. The little tunny's look is not lent to it |
| Dolphinfish | B, painted: T3#65 | Its size is not supported (T3_Neon D3) |
| Murex, limpets, top shells, crabs | T3#49, #50 (A); T3#52 (B, Crete) | No form |
| Bean weevil | A: T3#14 | In jars |
| Honeybee | An apiary painted, B: T3#69 | No bee or hive was found |
| Horns and antlers in number | A [verify]: T3#44 | A find, not a living animal. Kept as the word "hundreds". Neon's count of 301 animals is unchecked |

**Must not appear alive, in any layer**

| Animal | Why |
|---|---|
| Red deer | Not hunted on Thera, antlers brought in (T3#39, B). Three more pieces were counted (T11#4), which does not change that reading |
| Fallow deer | In the Aegean, none reported from Thera (T11#28) |
| Monkey, antelope, gazelle, lion, griffin, painted cat, geese, ducks | Known on Thera only inside paintings (T3#54 to #62; T3_Neon A2, A3, A5). They wait for the interiors, order 020 |
| Chicken | Reaches the Mediterranean by about 800 BCE (T11#19). Older bones in the Aegean are debated (T11#45). None is reported from Thera |
| Domestic cat, rabbit, peafowl | T11#25 to #27; T11#29; T11#48: no source opened places any of them on Thera in the period |
| Horse, mule, camel | Horse: first on Crete in Late Minoan times (T11#23). Mule: no Aegean one found (T11#49). Camel: could not be verified |

**The integrator's rulings, 2026-12-26**

1. **A living Greek breed counts as a "checked form" (D81).** The plants were built the same way, from grade C modern references (D60). Each borrowed form is marked `weak` in the data with the breed named, and the record says plainly that no Bronze Age animal of the Aegean has a checked height, horn or coat.
2. **The pig is drawn, sized from its weight.** Its body is shaped as T11#35 and the note in T11's check describe, and scaled until its volume matches 50–100 kg at about the density of water. The height that results is marked `inferred`, with the sum shown, and is part of the pig's liberty. No other animal may be sized this way.
3. **The split between kinds follows the town's bones, as a liberty.** Gamble's count is sheep or goat 2,052, pig 540, cattle 253 (T11#2), which is 72%, 19% and 9% (T11#3). Sheep to goat is 71 to 49 over five bones of the body (T11#11, #12 as corrected: sheep lead in three of the five, goats in one, one is level). So of every 100 animals about 43 are sheep, 29 goats, 19 pigs and 9 cattle. **These are counts of bones, not of living animals,** and they come through a 1987 thesis, not from Gamble's own pages. The data stores the counts; only `rules.json` holds the split, marked as a liberty. The kitchen floor's 92.85% (T3#37) is never used.
4. **Where and how they graze.** What is checked is grade C: hills near the town "would have provided adequate grazing", with a few animals close by and larger flocks further off (T11#14, a hypothesis); fallow and barley stubble were grazed on Thera and in Greece in the 20th century (T11#15, #17). Flocks at Pylos, 400 years later, were under 200 head (T11#18): an upper bound for one flock, not a target. **No source speaks of penning at night** (T11-3), so what they do at night is part of each kind's liberty.
5. **Swallows are shown from April to August only.** Arrival is the end of March in north-west Croatia (T3#70, C) and spring in the painting (T11#39); breeding is May to August (T3_Neon A9, C, not an Aegean figure). No source gives the month they leave, so from September to March none is drawn, and that is written down as a liberty. The world opens in late May (D33), when they are nesting.
6. **Sources read from copies of doubtful lawfulness are not built from.** T3_Neon marks rows A1 to A5 (Morgan 1988; Vlachopoulos 2008) "confirm from a lawful copy before use". What this order needs of them stands on T11#37 to #39 (Binnberg's thesis) instead.
7. **[verify] is carried, not dropped.** Gamble's counts keep the mark in the data, and the notice says "bones found in the town" without a number.

Four things follow, and the order is built round them:

- **Presence is sound and looks are borrowed.** The four herd animals are grade A on Thera. How each looks is grade C at best.
- **The famous number is still not a herd.** "92.85% is not a herd. It is % NISP of meat-bone fragments (fish excluded) from one 1.82 m² kitchen floor" (the T3 check). Nor is 72% one: it is a better sample, not a census.
- **No bird bone from Akrotiri is named to a kind,** and every dolphin is known only from paint. By the standard's §4 rule 2 a painting does not place an animal on the island, so these stand in Part C, in Imagined.
- **No source says where any animal was kept at Akrotiri.** Every place, number and path is a liberty.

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

- **The shape check comes first, and not from the Gemini session.** `tools/animals/check.mjs` is written before the data file, on the model of the plants' shape check, by the integrator or a Claude session the integrator names (as `tools/plants/check.mjs` stood before work order 008 began). It refuses a file whose cells are not of the shape below, an animal of the checks that is missing, an animal of the "Must not appear alive" table given a record, and a cell marked `sourced` with no claim number. **A shape check is not a check:** it cannot tell a true number from a false one.
- **`tools/animals/animals.json`:** one record for each animal in the first three tables above. The animals of "Must not appear alive" are held in one list of names with their claims, so that the shape check can refuse them. Each cell (presence on Thera, each claim's finding, body length, height, weight, build, horns, coat and colour, group size, what it does through the day, each month's state, what it must not be shown doing) holds a value, the mark `sourced`, `inferred`, `weak` or `none`, the lane and claim number, the grade, and for grade C the place and date the figure comes from. Each record has a field for its layer, set to Imagined (D81).
- **Copy, do not compose.** A cell holds what the check's row says, with the check's corrections applied, and nothing from the model's own knowledge.
- **The rule for every kind of number:**
  - a single figure the source gives as exact is stored as it stands;
  - a figure given with "c." is stored with that mark and is never tightened;
  - a range is stored as its two ends;
  - a count from a sample (fragments, individuals) is stored with its unit and its sample ("one kitchen floor of 1.82 m²"), and never as a share of a herd;
  - a figure the check marks INFERENCE keeps that mark;
  - "hundreds" (T3#44) is stored as the word, with no number;
  - a figure from another species, breed, region or century is `weak`, with what it was borrowed from (every breed figure of T11#32 to #36 is one);
  - the pig's height is `inferred`, by ruling 2 and no other way;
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

- **Which animals:** sheep, goats, pigs and cattle, from the forms in the first table above and the rulings under it (D81). An animal with a `none` in body size or colour is not drawn. No stand-in from another kind.
- **Which layer: Imagined** (D81), the layer of "people and animals in motion" (D31). The layer is the field in each record; the order builds no other setting.
- **Imagined already open.** Order 027 (the painted plants) opens Imagined first (D71, D79): use its switch, its button and key `K` as they stand. If, when this lane starts, Imagined is not yet open, stop and ask the integrator rather than opening it.
- **The page's sentence.** "The town is shown from outside and empty: people, animals and interiors are still to come, and no harbour is built, because none has been found." becomes untrue for animals. Replace it as narrowly as the truth allows (the animals stand outside the town, so the town stays empty), and quote the new sentence in the Result for the integrator and Chad to read before the merge. Order 019 will change the same sentence for people. If the sentence of `#x` about Imagined ("Imagined, which will add what brings the place to life, holds nothing yet") still stands as written, it is out of date already; report it and change it only if this order makes it untrue. Change no other sentence unless this order makes it untrue, and then report it.
- **One sentence of the notice,** built from the data's fields and fixed words: which animals are shown; that their remains were found at Akrotiri, naming the finds from the data (bones found in the town, T11#1, #2; bones on one kitchen floor, T3#37; a whole pig in Complex Delta, T3#41; horns and antlers under the pumice, T3#44); that their look is taken from Greek breeds of today; and, from the cells' marks, how far their look, numbers, places and behaviour are known. Write no other sentence about the past.
- **How many:** "enough of them to be seen" (D81), held to the frame-pace floor. The number shipped is the largest at which `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` passes at all three detail levels in two runs, and no larger. The record gives how many are in sight at views 2, 4 and 9 and on foot in open ground. If the floor allows so few that none is in sight from those places, stop Part B and report: D81 asks for animals people will see. **The split between kinds is ruling 3's, a liberty;** none comes from T3#37.
- **Where they stand:** by rules in `tools/animals/rules.json`, each with its claim or its liberty, on the kinds of ground `hab()` already knows. No animal stands in the town or in a field of standing crop: each of those two is a liberty unless a checked cell says otherwise. (That a land animal is not on the sea is not a liberty.)
- **How they move** (D81): they wander, and do the things their kind does, not only graze in place. What is checked is ruling 4's: grazing hill, fallow and stubble (T11#14, #15, #17, all C). Everything else in a kind's behaviour is invented and is **one liberty for that kind**, naming what was invented. No animal reacts to the viewer, and a walker passes through an animal as through a plant: both are liberties.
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

- **Swallows and dolphins.** They are grade B as paintings (T3#27, T3#28, T3#66). By the standard's §4 rule 2 a painting does not place them on Thera, so they stand with "things known only from paintings" (D31). Each has a checked form (the second table above). Swallows keep to ruling 5's months and nest on rocks, not on houses (T11#38). The painted tail and the painted dolphin colours are not copied onto living animals.
- **Eleonora's falcon** (added 2026-12-26, at Chad's word). A few birds gliding along the sea cliffs, May to October. In late May, when the world opens, they take insects in the air: show no hunting of birds before August. No nest is drawn, because no source places a colony on Thera in the period. How many there are, and the share of dark birds, are part of this kind's liberty. The lookup has had one reader only (T11's check says so), so Astra 6.3's review of this branch also opens T11-F1 to F6.
- **The little tunny.** The only fish with a checked size and colour, and known on Thera from paint. The fish found as food (T3#45 to #47) have no checked look and are not drawn. Upstream's schools (the map above) are the nearest code: say whether any of it is reused, and credit it in the record if so.
- **Nothing else.** No animal of the third or fourth table is drawn, in any layer, unless the integrator amends this order.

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
- **The liberties** are written in the record as rows for the integrator to copy into the standard's §6, numbered from F-L1 (the integrator may change the prefix). At the least: untended animals; every place; the number and the split between kinds; the walker passing through; no reaction to the viewer; the shadow stand-in; **one row for each kind of animal, for its behaviour and its finish**; "bones thrown away in one town stand for the living animals of the island"; the pig's height from its weight; the split between kinds; and the swallow's months.

## Measure

Every time is this Mac's. Take the baseline in the same run, before any change, and run each set twice; report runs that disagree.

- The nine views: `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`.
- At rest, a change of layer each way and a sweep of the date, at views 2, 4 and 9 on the three detail levels, with a script on the model of `tools/plants/measure.mjs`: the mean, the slowest frame, and frames over 33 ms. A row with no measurement is marked missing and claims nothing.
- How many animals are drawn and in sight at each view and on foot in open ground, at the number shipped and at the numbers measured on the way to it.
- The page's size before and after (`cd source && npm run size`). It has no budget; report the figure.
- The JavaScript heap across twenty changes of layer.

## Known gaps

- **The look of every animal is a living animal's.** No Bronze Age height, horn or coat for the Aegean was found in an open source (T11, Section 4).
- **The town's bone counts come second hand** (Gamble through Sarpaki 1987), from digging without wet sieving, so birds, fish and small animals are under-counted (T11#13). Their phase is not stated.
- **Two studies nobody on the project has read** would change most: Trantalidou 2000 on the town's animals, and Trantalidou 2021 on sheep-rearing and the horn deposit.
- **No herder, pen, fold or trough.** People and their works are other orders, so the animals look wild where they were kept.
- **Nearly every behaviour is invented;** one liberty a kind.
- **The 24 bird bones are not named to a kind,** and the one equid bone is only "possibly a donkey". The dog is attested and not shown: it waits for the people, order 019 (Chad, 2026-12-26).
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
