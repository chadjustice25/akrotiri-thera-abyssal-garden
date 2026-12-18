# 019-people: the people of the town, as far as the evidence carries them, and no further
**Status:** open · **Branch:** `task/019-people`

Written on 2026-12-11, as a draft that neither the integrator nor Chad has read. It was written by a fork of the session Chad asked for the next work orders, from the check of research lane T4 and from the code map of its sister order, 016 (animals), made the same day. Nothing in it is decided: every choice is marked, and the integrator numbers the open questions it calls "O-new".

It runs as **Lane 019** on Claude Fable 5.2 at effort high (D14), and its branch is reviewed by another maker's model, Astra 6.2 at high, before the integrator checks it (D68). It follows work orders 010, 011, 013 and 016; the lane reads their records before it starts.

**It cannot start whole, and it may rightly end with no person in the page.** The check of lane T4 passes what was found of people's work, food and cloth, and what the wall paintings show of dress and hair in ceremonies. It passes no body, no stature, no face, no working dress and no number of people ("Before this order starts", below). Part A can start today. Part B runs in the development page only. **Part C does not start until Chad has answered the choices at the end of this order.**

```harness-spec
{
 "spec_version": 1,
 "id": "019-people",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/019-people",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "tools/people/",
  "docs/people/",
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
  "docs/research/verification/T4.md",
  "docs/research/claude/T4_Claude.md",
  "docs/research/verification/T6.md",
  "docs/research/verification/008-plant-data.md",
  "docs/tasks/016-animals.md",
  "docs/tasks/008-plant-data.md",
  "docs/plants/README.md",
  "docs/layers/README.md",
  "docs/town/README.md",
  "tools/plants/plants.json",
  "tools/plants/check.mjs",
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

The town has 452 buildings and nobody in them. The page says so: "people, animals and interiors are still to come". The standards audit lists it among the gaps: "The town is shown in one phase only: whole, newly built and empty", and it quotes the Seville Principles, which call lifeless cities "historical falsehoods" (5.2, 5.3).

This is the order where invention is most tempting and does the most harm. These were people of a real culture. Nothing of their bodies was found at Akrotiri, their script is not read, and almost everything known of how they looked comes from paintings of ceremonies. So the order has three aims, in this order of weight:

1. **Everything the T4 check passed about people is in one data file,** cell by cell, each cell marked with how well it is known and whether it is a find or a painting, and compared with the check by a second model.
2. **What a figure in the town would cost is measured,** in the development page only, with a plain stand-in that claims nothing.
3. **Chad decides, on one chooser page, whether and how people are shown.** Only then is anything about people built into the released page, and only what his answers and the evidence allow.

**A short honest result beats a full invented one.** If the answer is that the town stays empty and the page says why, with the data file and the measurements done, the order is done.

## What the field's standards and this project's own ask first

- **The standard, §4 rule 5:** "Faces, bodies, dress and skin colour follow the evidence and say where they follow an artistic convention (T4-3)."
- **The standard, §4 rule 2:** "Shown is not present." A thing known only from art is grade B at most for the place.
- **The standard, §4 rule 4, and historical law 4:** no invented word, name or reading. The T4 check adds (correction 5): "Never show A-RE-SA-NA or any Keftiu word from Kyriakidis as a name or spoken word".
- **The Seville Principles, as the audit quotes them:** reconstructions "must be explicit or through additional interpretations show the different levels of accuracy" they rest on (4.2), and "They cannot systematically show lifeless cities, lonely buildings or dead landscapes" (5.3). Read the audit's rows for 4.2, 5.2 and 5.3 and its §5 whole before Part C. **The two pull against each other:** the field asks for life, and the evidence does not say what that life looked like. That is why the choice is Chad's and not a worker's.
- **The London Charter:** the audit's summary says no archaeologist takes part and nobody outside has reviewed the work. D46 has the work shown to the excavation for comment. People are the part of the world an archaeologist is most likely to object to. O-new 1 asks whether they wait for that comment.

## Decisions this order rests on

| | |
|---|---|
| D26 | Theran art is grade B for Thera, and art from elsewhere is grade C. Art never places a thing on the island by itself |
| D31, D38 | Three cumulative layers: Found, Inferred, Imagined. **D31 puts "people and animals in motion, and things known only from paintings" in the third layer**, as "liberties with no evidence for their place". No person is ever in Found |
| O21 | "**Imagined:** adds nothing until people and animals exist, so its button is marked "to come"". Work order 016 or this one is the first to give Imagined content |
| D33, D34 | The day and the year are values the viewer moves. A figure follows them only where a checked cell says how |
| D43 | Keep the door open for a headset: a figure at true scale on the true ground. **True scale needs a stature, and no checked source gives one** |
| D46, D66 | The work is shown to the archaeologists of the excavation for comment; the letter goes before the archive. The page claims no approval |
| D61 | The plants' data file was written by another maker's model and checked cell by cell by a second. Part A follows that method |
| D62 | Photorealism in every layer. **A plain mark in place of a body (O-new 2, option a) would amend D62 for people and needs a numbered decision** |
| D14, D68 | Lane 019 on Claude Fable 5.2 at effort high; Astra 6.2 at high reviews the branch |
| O-new | **Seven questions are Chad's** ("Choices for Chad", below). The integrator numbers them |

## Before this order starts

- **Part A** needs nothing but this order on `main` and a worktree.
- **Part B** needs work order 010's record of the Mac's headroom, if 010 is merged. If it is not, Part B measures its own baseline in the same run and says so.
- **Part C** needs three things, and stops without any one of them: Chad's answers to the seven choices; a research lane on bodies and dress, run and checked (the T4 check's own words: "worth one follow-up lane (people's bodies, dress conventions and primary Linear A records)"; no prompt for it exists, and the integrator names the lane); and, if Chad chooses O-new 1 option (a), the time he sets for the excavation to answer.
- **If work order 016 is merged,** the sentences this order names in the page may already be changed, and animals may already stand in a layer. Read the page as it is, and the record in `docs/animals/` if it exists.

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. The lessons of work orders 005, 008 and 009 apply: a shape check is not a check; write the rule for every kind of number before the copying starts; an option put to Chad is tried at every option; a control is checked as a table of states against ways in.
- `docs/DECISIONS.md`: the decisions in the table above. `docs/HISTORICAL_STANDARD.md`: the six laws, §3 (grades), §4 (rule 5 is about people) and §6 (the liberties table). `docs/STANDARDS_AUDIT.md`: its summary, its rows for Seville 4.2, 5.2 and 5.3, and §5.
- `docs/research/verification/T4.md`: **the whole of it. Its table, its "Corrections to apply before building", its section "Depicting people: what the evidence allows" and its "Gaps" are what this order builds from.** `docs/research/claude/T4_Claude.md` is read only through that check (historical law 6): where they differ, the check holds. `docs/research/verification/T6.md` has the paintings as paintings; cite its rows for any colour.
- `docs/tasks/016-animals.md`, the sister order: its table, its code map and its Part A are the model for this one.
- `docs/tasks/008-plant-data.md`, `tools/plants/plants.json`, `tools/plants/check.mjs` and `docs/research/verification/008-plant-data.md`: the data file this order's file is modelled on, its shape check, and what a second model found in it.
- `docs/plants/README.md` (§2, how the plants are placed and drawn), `docs/layers/README.md` (how a layer shows and hides a thing) and `docs/town/README.md` (the buildings' ids, the streets and squares as the data has them). You may not change them.
- `docs/ARCHITECTURE.md`: the sections on one visibility function, on what the graphics card places, on speed and on headsets (§12).
- The code the map below names: `source/src/main.js` (`setLayer`, the plants' passes, the walker's grid), `source/src/shaders.js` (`W_PLACE`, `visL`, `holes`, `turn`, `struct G`), `source/src/world.js` (how a mesh is built), `source/src/dev.js` (`dev.state` and the functions a script calls) and `source/template.html` (the layer row and the about text).
- `tools/town/shot.mjs` (pictures and scripted moves from `dev.html`; its header says how). You may not change it.
- `checks/build.sh` and `checks/views.mjs`: you may not change either.

### What the T4 check passed, thing by thing

The check confirmed 91 of 109 rows and found 18 partly right, none unsupported, and no invented source. Claim numbers are the check's rows. "Form" means whether anything checked says what the thing looked like on a living person at Akrotiri.

| What would be shown | Claims | Grade for Thera | What the check passed | Form | In this order |
|---|---|---|---|---|---|
| That people lived here and left before the end | T4#24 | A / B | "No bodies, few valuables: ample warning, flight" | — | data; the ground for an empty town |
| How many people the town held | none. Gaps: "population estimates" were "not opened" | none | nothing | — | **no number in the data.** Any count of figures is a liberty (O-new 4) |
| Bodies: stature, build, health, faces | Gaps: "no source opened. Akrotiri has no LC I skeletons". T4#26 is diet on Crete two periods later (C). T4#25 is one painted boy (C) | none | nothing. The check: "faces, stature and health cannot come from Akrotiri" | none | **not built** until a research lane passes a figure, and then as B or C from other Aegean sites |
| Skin | T4#20, T4#21 (B). Gaps: what the colour convention means was "not opened", and is "Needed before any male figure's dress or colour is fixed" | B, as a painter's convention | the convention (white for females, dark red-brown for males), not a skin colour | none | data. **No figure's skin is taken from it** |
| Women's dress | T4#1, T4#3, T4#4, T4#5, T4#6 | B, festival or ritual | painted costume from "ceremonial scenes in a few large buildings". The check: "not what a farmer or potter wore at work" | painted only | data. Not put on every figure; where used, the page says it follows the paintings |
| Men's dress | T4#76 (a white loincloth, attribution corrected). Gaps: "kilts on Thera" were "not opened" | B | almost nothing | none | data only |
| Working dress, children's dress, footwear | Gaps: "not covered by any opened source" | none | nothing | none | **not built** |
| Cloth, as found | T4#7 to T4#10 (linen and wool fragments, weave counts, hems, fringes), T4#11, T4#12 (loom weights), T4#14; T4#13 is modelled (C); T4#15 is purple as pigment, "not dyed cloth". Correction 3: the fine linen "may be ritual cloth, not everyday dress" | A for the cloth | linen and wool, plain weave, sewn and decorated hems | the cloth, never a garment's cut | data. The one grade-A thing a figure's dress can rest on |
| Jewellery | T4#2, T4#3 | B | painted | painted only | data only |
| Hair | T4#16, T4#17, T4#18, T4#19 | B | blue scalps read as shaved, locks read as marks of age. The check: not "shaved heads on every figure" | painted only | data only |
| Children | T4#17, T4#19, T4#76; T4#83 (ages, C) | B / C | the paintings, in ritual scenes | none for everyday | data only. **No child is built in this order** |
| The old | T4#5; the check: conventions "read by Davis, Younger and Gallou", used "only with that label, never as a caricature" | B | a reading of a convention | painted only | data only |
| What people did, and where | cooking T4#39 to T4#45; grinding T4#30; weaving T4#11, T4#14; fish T4#33 to T4#38; reaping T4#52; metal T4#53; weighing T4#54 to T4#56; writing T4#58 to T4#66 | A for the tool and its find spot; B for who used it and how | the things and the rooms | no posture, no gesture | data, by building id. Almost all of it is indoors, and the world has no interiors |
| "Merchants" in Complex Delta | T4#54, T4#65 | B, hedged | Michailidou's "perhaps"; the check: "keep the hedge" | — | data only, with the hedge |
| Rites | T4#74 to T4#82 | B / C | "competing readings". The check: "never stage a specific rite as fact" | — | **must not be staged** |
| Music and sound of people | T4#95 to T4#102 | B / C | instruments in art; "No texts of Bronze Age music" | — | **no music, no voice** |
| Words, names, speech | T4#69, T4#70, T4#104; correction 5 | — | Linear A is undeciphered | — | **forbidden.** No name, no word, no label that reads as theirs |
| The dead | T4#24 ("No bodies"); T4#92 (C): infant jar burials of a much earlier period, "no LC I cemetery in opened sources" | — | no human remains of the eruption at Akrotiri | — | **no body, no grave and no victim is shown,** in any year the page can reach |

In one sentence: the check passes **what people left** (grade A) and **how painters showed some of them at ceremonies** (grade B), and passes **nothing of an ordinary person's body or dress**. The check's own judgement: "The report's "empty town" hook fits the evidence best."

Apply the check's eight corrections to anything copied. Lane T6's check has the paintings as paintings; cite its rows for any colour.

### How the page works today, as mapped on 2026-12-11

This map is copied from order 016's, made by a fork that read the code and ran nothing, with two points added from the maps of orders 012 and 013. **A map made by an agent is a claim: check each point against the code before relying on it.**

- **No creature or figure code exists** in `source/src/`. Upstream's fish schools can be read with `git show upstream/main:source/src/world.js`; they were instances moved in the vertex shader on fixed paths.
- **The plants are the nearest thing to a crowd.** A compute pass (`W_PLACE` in `shaders.js`, pipeline `pPlace` in `main.js`) places every plant every frame and keeps nothing between frames. A figure placed that way can move only as a function of the time and its cell, or it needs a small buffer of its own that a compute pass steps.
- **A walker is stopped by walls through a grid the page already holds** (order 012's map: `TGRID`, `TROW`, `SHOWN`). A figure that walks streets needs the same grid, or it walks through houses. Whether that grid can be read on the graphics card is not mapped: find out.
- **The paving is drawn by the ground's shader, not the town's mesh** (order 013's map), so "a street" is not a thing the page can hand a figure. Order 009's Part D stopped for the same reason: the data gives a square as a point and a street as a rough line.
- **The layers:** `setLayer()` in `main.js` is the one way in; its comment says "Imagined holds nothing yet, so its button waits and K passes it by." A thing is shown by `visL`, fades through `holes()` and takes its turn by `turn()` in `shaders.js`. The shared block `struct G` was full at 96 floats when order 009 was mapped.
- **Shadows:** the island's one shadow map is too coarse to hold a tree (`docs/plants/README.md` §2), so it will not hold a person.
- **Development-only files:** work order 003's prototypes run in the development page only and the gate proves the released page is unchanged. Order 013's map says no hook lets a development file swap a shader. Find out what a development file can add before planning Part B.

## You may change

- `tools/people/` (new: the data file, its shape check, plain notes on every choice, and a measuring script)
- `source/src/` (the page's code; in Parts A and B only files that the development page alone includes)
- `source/template.html` (Part C only: the sentences named there, and nothing else)
- `index.html` (rebuilt from the source folder, never edited by hand; **it must not change in Parts A and B**)
- `docs/people/` (new: the record)
- `.gitignore`

Everything else belongs to the integrator. The picture tool in the town's tools folder is used as it is. If this work shows that a file outside this list is wrong, say so in the Result.

## What the lane owes

unghost's `~/Developer/agent-lab/unghost/docs/harness/CONTRACTS.md` §1.4 holds for this order. In short:

1. The deliverable is commits on the task branch. Uncommitted work is not done.
2. Never weaken a check or its input to make it pass.
3. Never bend the page to fit a check. If the order, a check and a rule cannot all be met, stop on that item and write it in the Result under **Spec conflict**.
4. A blank this order leaves is a question for the Result, not a thing to fill from a neighbouring file or from your own knowledge. That holds above all for a height, a skin, a garment, a number of people, a gesture and a name.
5. Write what got in the way in the Result under **Harness note**.
6. **The integrator merges and publishes.** The closing report does not tell Chad to merge, and does not tell him which page to open or judge: he asks the integrator.
7. The Result comes back in the lane's final report; the integrator pastes it into this order.

## Build

Commit each part by itself. Run `checks/build.sh` on its own line before every commit.

### Part A: what is known of the people, as data

- Write `tools/people/people.json`: one record for each row of the table above and for each T4 row behind it, with the claim number, the check's grade, the check's correction if it has one, and a field `kind` that is `find` (a thing dug up), `painting` (shown in Theran art), `reading` (a scholar's reading of a painting) or `elsewhere` (another place or period). Every cell is marked `sourced`, `inferred`, `weak` or `none`, as in `tools/plants/plants.json`.
- Activities carry the project's building id from the town's data, read and never changed, so that a later order can say "querns were found here".
- Write `tools/people/check.mjs`, a shape check in the manner of `tools/plants/check.mjs`. It refuses a `painting` or `reading` cell graded above B, any cell under bodies, stature or population that is not `none`, and any field that holds an ancient word. Feed it wrong inputs you did not think of first: ask what the reviewer would try (LESSONS, work order 009).
- Write `tools/people/NOTES.md`: a plain note on every choice. The rules for every kind of number are written before the copying starts (LESSONS, work order 008). Give no worked example that contradicts them.
- **A shape check is not a check.** A second model compares every cell with `docs/research/verification/T4.md` before anything is built from the file, and its corrections come back as data (path, from, to, why). Who writes the file is O-new 7.
- If Part A stops, nothing else in this order runs.

### Part B: what a figure would cost, in the development page only

- In files under `source/src/` that only the development page includes, draw a **plain stand-in**: an upright form with no face, no skin, no dress and no gesture. Its height is a placeholder with no source; write that beside the number, and do not carry it into Part C.
- Measure at views 7, 8 and 9, at each detail level, with 0, 50, 200 and 1,000 stand-ins, standing and moving, by both routes of the map (motion from the time alone; a stepped buffer). Take the baseline in the same run, run each set more than once, and report the runs that disagree. Write the script as `tools/people/measure.mjs`.
- Find out whether a moving stand-in can be kept out of walls with the grid the walker uses, and what that costs.
- The released page must be byte for byte what it was: the gate proves it. `#diag` gains no band here, because no pass is added to the released page.
- If Part B stops, Part C can still be chosen; the chooser then says that no cost is known.

### Choices for Chad: one small chooser, not a gallery

Publish one page, **Thera People 019**, with pick buttons on each option and a note box, stored with the page so that a session can read the answer. Each option is defined in a sentence, with what it rests on and what it costs beside it (a cost only from runs that agree). Where options combine, show every combination he could pick. Use the stand-in for pictures; draw no face, dress or skin to illustrate an option that has no checked source.

| | Choice | Options |
|---|---|---|
| O-new 1 | **Whether people are shown before an archaeologist has commented** (D46) | (a) **(leaning)** The data and the measurements are done now; nothing about people enters the released page until the letter has gone and the excavation has had the time Chad sets. (b) Build without waiting. (c) Not at all: the town stays empty and the page says why, in the T4 check's terms. |
| O-new 2 | **How a person is shown** | (a) A plain mark of presence: an upright form with no face, skin or dress. It claims least. **It amends D62 for people.** (b) Still figures at D62's look. (c) Moving figures at D62's look. Options (b) and (c) need a body, a skin and a dress, and no checked source gives an ordinary person any of them. No leaning: this is the question the order exists to put. |
| O-new 3 | **Which layer** | (a) **(leaning)** Imagined, as D31 has it. (b) Inferred, at the places where grade-A finds show work was done; this amends D31. Never Found. |
| O-new 4 | **How many** | (a) **(leaning)** Few. (b) Some. (c) Many. No population figure is checked; each is a liberty. |
| O-new 5 | **What they may be shown doing** | (a) **(leaning)** Standing and walking in the open, and nothing else. (b) Also tasks tied to grade-A finds at their find spots (grinding, carrying); every posture is a liberty, and most find spots are indoors. No option stages a rite, a procession, music, a burial or a flight from the eruption. |
| O-new 6 | **Dress, if there are figures** | (a) **(leaning)** Plain cloth resting on the found linen and wool (T4#7 to T4#10), its cut a liberty. (b) The painted ceremonial dress, with the page saying it follows the paintings. (c) Wait for the research lane. Skin is never taken from the painters' convention in any option. |
| O-new 7 | **Who writes the data file (Part A)** | (a) **(leaning)** Another maker's model, as work order 008 was (D61), with a Claude agent comparing every cell. (b) Lane 019 itself, with the same comparison by a second model. |

Build and check every option that can be built with the stand-in, not only the leanings (LESSONS, work order 009).

### Part C: the build, only after Chad's answers

Part C is written here as limits, because what it builds depends on answers that do not exist. **If Chad's answers ask for anything the table above marks "not built", the lane stops and says which research is missing.**

- Whatever is built goes through `setLayer()` and the layer's fade like every other thing, never appears in Found, and never during a play of the dig.
- Every figure is built from cells of `tools/people/people.json` marked `sourced` or `inferred`, and nothing from a cell marked `none`.
- Each kind of thing invented (a height, a gait, a number, a place, an hour of the day) is one liberty, listed for the integrator to copy into the standard.
- In `source/template.html`, the notice says "people, animals and interiors are still to come"; the layer row has `<button disabled>Imagined<small>to come</small></button>`. Change them only as far as this order makes them untrue, change no other sentence, and report each change. The notice gains one sentence that says what the figures rest on and what they do not, built from the data's fields where it can be.
- A table of states against ways in is owed before the build is called checked:

| | Layer chosen by menu | Layer by key `K` | A play of the dig | The date or hour moved | On foot among them | Menu open |
|---|---|---|---|---|---|---|
| Found | none shown | none shown | none shown | none shown | — | — |
| Inferred | per O-new 3 | same | — | say what changes, and from which cell | say whether a walker passes through | frozen or moving: say which |
| Imagined | shown | same | — | same | same | same |
| While a layer fades | say what a viewer sees in every cell | | | | | |

- The views floor holds: `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`. `#diag` gains a band for any new pass.

### The record

Write `docs/people/README.md`: what the data holds and what it refuses, the measurements with their runs, Chad's answers in his words, every liberty, who looked at what, and that no iPad or phone has seen it.

## Known gaps

- **No body.** Stature, build, health and faces have no checked source for Akrotiri. Until a lane passes them, no figure at D62's look can be built honestly.
- **No ordinary dress.** The paintings show ceremony. The check says so three times.
- **No number of people.**
- **No interiors**, where almost every grade-A trace of work was found.
- **No archaeologist has read any of this.** The T4 report and its check are both by AI agents.
- **The follow-up research lane has no prompt.** The check lists what it should open: stature from contemporary Aegean cemeteries, the skin-colour convention, kilts on Thera, working dress, the primary Linear A publications.
- The T4 check's row numbers were read in a shortened form when this order was written; the lane reads each row whole.
- Nobody has opened the page with a figure in it on any device.

## Done when

- `node tools/people/check.mjs` exits 0 on `tools/people/people.json`, and exits 1 on at least three wrong inputs named in the Result (a `painting` cell graded A, a stature with a value, a field that holds an ancient word), one of them thought of by someone other than the writer of the check.
- The second model's comparison of `tools/people/people.json` with `docs/research/verification/T4.md` is named in the Result, with its corrections applied by a script that refuses a correction whose "from" does not match.
- No cell under bodies, stature or population holds a value: `node tools/people/check.mjs` refuses one, and the Result shows the run that proves it.
- Part B's measurements are in `docs/people/README.md` with every run, made by `node tools/people/measure.mjs`, or Part B is stopped with its reason.
- After Parts A and B, `checks/build.sh` prints PASS and `git diff main -- index.html` prints nothing.
- The chooser page **Thera People 019** exists with its seven choices and takes answers, and its address and storage are in the record (`git log --oneline main..HEAD` shows the commit that records them in `docs/people/README.md`).
- Part C is either not started, with the reason, or built inside Chad's answers and the limits above: its table of states filled in from a scripted run that reads `dev.state()` every half second, and `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` printing PASS at each option built.
- No ancient word, name, rite, voice, music, grave or body is in the page: the Result gives the `grep` over `source/template.html` and `source/src/` that looked, and what it looked for.
- Everything is committed on `task/019-people` (`git log --oneline main..HEAD`), and `git status` shows nothing uncommitted. Nothing is pushed or merged.
- The final report gives the Result: what was built part by part and what stopped; the table of people as the data has it; every sentence of the page added or changed, quoted before and after; every liberty; the measurements; any **Spec conflict** and **Harness note**; and who looked at what (`AGENTS.md` §6). The integrator pastes it into this file.

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

Animals (016). Interiors and wall paintings. Sound. Ships and the harbour. Any text in an ancient language. The damaged town and the eruption (D37): no person is shown in them by this order.

## Result

_(The lane's final report, pasted here by the integrator.)_

## Review

_(The reviewer's findings and the integrator's check.)_
