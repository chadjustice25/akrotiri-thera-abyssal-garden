# 027-the-painted-plants: the four plants known on Thera only from its paintings, as the first content of the Imagined layer
**Status:** open · **Branch:** `task/027-the-painted-plants`

Split on 2026-12-17 from Part C of the draft of work order 014 (written 2026-12-11), by D79, and **read by the integrator on 2026-12-17 and corrected from Chad's answers of that day: D79 governs it, with D60 (which plants), D71 (when it runs), D72 (who reviews), D73 (a chooser only where pictures decide) and D74 (pausing).** It is a draft: no lane has started it.

**What it is.** D60 named four plants (crocus, white lily, sea daffodil, myrtle) that are known on Thera from its wall paintings and pots and not as plant remains, and said that they "would be the first content of the Imagined layer". D71 and D79 make them that, in an order of their own. D60 let them in only "inside the size budget", which D62 lifted; **D79 reads that condition now as: the frame-pace floor holds at all three detail levels in two runs, inside the budget that 010 sets.** If it does not, nothing of this order is released.

**When it runs.** By D71 the builds run one at a time: 010, 011, 012, 013, 014 (Parts A and B), 022, 017, 015, then this order, then 018's year control and 023. **It waits for 010, 013 and 014 to be merged:** 010 sets the budget its condition is read against, 013 gave Found and the ground their finish, and 014 made the forms, the recipes' dials and `tools/plants/forms.mjs` this order builds on. It needs no new research.

It runs as **Lane 027** on Claude Fable 5.2 at effort high (D14, D72): it changes what the world shows and how a layer opens. Its branch is reviewed by another maker's model, Astra 6.3 at effort high (D72; unghost's `ROUTING.md` §4), before the integrator checks it.

**Pausing.** The lane follows "Pausing and resuming" in `docs/tasks/README.md` (D74). Its checkpoint file is `.harness/notes/027-checkpoint.md` in its worktree (git ignores `.harness/notes/`, so the file stays in the worktree).

```harness-spec
{
 "spec_version": 1,
 "id": "027-the-painted-plants",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/027-the-painted-plants",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "tools/plants/rules.json",
  "tools/plants/build.mjs",
  "tools/plants/measure.mjs",
  "docs/plants/",
  "docs/layers/"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/opening-page/",
  "docs/terrain/",
  "docs/town/",
  "docs/known/",
  "tools/terrain/",
  "tools/town/",
  "tools/known/",
  "tools/plants/plants.json",
  "tools/plants/check.mjs",
  "tools/plants/forms.mjs",
  "tools/plants/NOTES.md",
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
  "docs/tasks/README.md",
  "docs/DECISIONS.md",
  "docs/HISTORICAL_STANDARD.md",
  "docs/STANDARDS_AUDIT.md",
  "docs/ARCHITECTURE.md",
  "docs/plants/README.md",
  "docs/layers/README.md",
  "docs/tasks/005-plants-and-ground.md",
  "docs/tasks/009-order-of-the-dig.md",
  "docs/tasks/010-the-page-measures-itself.md",
  "docs/tasks/012-how-it-is-known.md",
  "docs/tasks/013-the-town-made-real.md",
  "docs/tasks/014-plants-made-real.md",
  "docs/research/verification/T3c_Claude.md",
  "docs/research/verification/T3d.md",
  "docs/research/verification/008-plant-data.md",
  "tools/plants/plants.json",
  "tools/plants/NOTES.md",
  "tools/plants/rules.json",
  "tools/plants/build.mjs",
  "tools/plants/check.mjs",
  "tools/plants/measure.mjs",
  "tools/town/shot.mjs",
  "source/build.mjs",
  "source/template.html",
  "source/src/main.js",
  "source/src/shaders.js",
  "source/src/plants-data.js",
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

The Imagined layer is empty, and its button reads "to come". D38 says what it adds: "what brings the place to life". This order gives it its first content: **the crocus, the white lily, the sea daffodil and the myrtle,** drawn as living plants in the forms work order 014 made, shown in Imagined and never in Inferred, where they stand said plainly to be the project's choice.

1. **Four recipes,** each resting on cells of the plants' data file that the check passed, and checked by `tools/plants/forms.mjs` as 014 left it.
2. **Shown in Imagined only,** by the one visibility function, with their grade as the check gives it: B as painted on Thera, C as plants.
3. **Where they stand is a liberty and is said to be one,** except where a checked claim gives a habitat (grade C).
4. **The way into Imagined opens:** its button, key `K` and `setLayer`, tested in every state.
5. **The notice says what Imagined now holds,** that these four are known on Thera from paintings and pots and not as plant remains, and that where they grow is this project's choice.

**D79's condition stands over all of it:** the frame-pace floor holds at all three detail levels in two runs, inside the budget that 010 sets. If it does not, stop, and nothing of this order is left in the page.

**The evidence sets the limits.** None of the four is attested as a plant on Thera: the T3d check's row "Crocus, lily, sea daffodil, papyrus, palm, myrtle, ivy, rose, osier, reeds: no remains", verdict "B at most (art)". What a painting shows is at most grade B for Thera until it is found there (historical law 2). A painted colour is not a living plant's colour.

**Who will look at it.** Chad is writing to the excavation (D46, D66). The first thing in the layer that "brings the place to life" will be read as a statement of what the project thinks the place was. It must say what it rests on.

## Decisions this order rests on

| | |
|---|---|
| D79 | The painted plants are an order of their own, the first content of Imagined. **D60's condition now reads: the frame-pace floor holds at all three detail levels in two runs, inside the budget that 010 sets** |
| D60 | Only plants the check of lane T3c passed. "The four painted plants (crocus, white lily, sea daffodil, myrtle): built last ... they would be the first content of the Imagined layer" |
| D71 | The builds run one at a time: 010, 011, 012, 013, 014 (Parts A and B), 022, 017, 015, the painted plants, 018's year control, 023. "The first content of Imagined is the four painted plants of D60, in an order of their own after 013 (D79)" |
| D72, D14 | Fable 5.2 at effort high builds; Astra 6.3 at effort high reviews (amends D68, which named Astra 6.2 for 009 only) |
| D73 | A chooser page is built only where pictures decide. Here: where the four stand and how many |
| D74 | Every lane can be paused and resumed without loss (`docs/tasks/README.md`, "Pausing and resuming") |
| D31, D38 | Three cumulative layers; things known only from paintings belong to the third, Imagined, which "Adds what brings the place to life". A change of layer never reloads, rebuilds or pauses the world |
| D26 | "Art helps decide how an attested plant is drawn and grouped; it never places a plant on the island by itself." **It covers attested plants. These four are not attested as plants on Thera, so D26 is not this order's authority to draw them:** D60, D79 and law 2 are. Whether the paintings may guide how they are grouped is not decided by D26; it is an option of the chooser below, and Chad's |
| D62 | Photorealism in every layer; no size budget; the frame-pace floor is the limit. An invented finish is a liberty, written once for each kind of thing |
| D33, D41, D56 | Everything that grows follows the year. A layer fades as a per-pixel dither in a wave of 3 seconds; the four fade the same way |
| D44, D49, D69 | The dig's years move only in Found (work order 009's mend). That must still hold when Imagined opens |
| D43 | Keep the door open for a headset: true scale, one camera, and nothing that works only on a flat screen without a note in the code |
| O-new (b) | **(leaning)** Where the four stand and how many: "Choices for Chad" below. The integrator numbers it |

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. The lessons that bear hardest: every option of a choice is tried, not only the leaning; a cost from one run does not go on a chooser; write the table of states against ways in before calling a control checked (work order 009); the views check is one Mac's.
- `docs/tasks/README.md`, "Pausing and resuming" (D74).
- `docs/DECISIONS.md`: the decisions in the table above. `docs/HISTORICAL_STANDARD.md`: §3 (the grades), §4 (shown is not present) and §6, the liberties table, rows V-L1 to V-L16 and those work order 014 added.
- `docs/STANDARDS_AUDIT.md`: its summary and §5. `docs/ARCHITECTURE.md`: §4 (one visibility function), §11 (a shader that may discard costs even when it discards nothing) and §12 (true scale, one camera).
- `docs/tasks/010-the-page-measures-itself.md` and its record `docs/measure/README.md`, once it is merged: the budget D79's condition is read against.
- `docs/tasks/014-plants-made-real.md` with its Result, and `docs/plants/README.md` whole as 014 left it: how a plant is drawn now, the recipes and their dials, the forms table, `tools/plants/forms.mjs` (run it unchanged; it is not yours), and §7, the chooser's storage.
- `docs/tasks/013-the-town-made-real.md` (what it wrote in the About text, and Found's ground) and `docs/tasks/012-how-it-is-known.md` (its card answers on planted ground by kind, from `tools/plants/rules.json`).
- `docs/tasks/005-plants-and-ground.md`: its Part D, "offered: the painted plants", and why it was left out.
- `docs/tasks/009-order-of-the-dig.md`: its Review, for the dig's moves and the layer's state.
- `docs/layers/README.md`: how the layers and their fade work, the way in to each, and what work order 013 wrote there.
- `tools/plants/plants.json` (the rows `crocus`, `white-lily`, `sea-daffodil`, `myrtle` and `red-lily`), `tools/plants/NOTES.md` and `docs/research/verification/008-plant-data.md`.
- `docs/research/verification/T3c_Claude.md`: §2, the four rows of the painted plants with their form and month classes; §3; the claims listed below. `docs/research/verification/T3d.md`: its table rows 4, 5, 8, 10, 16, 17 and 20, its rows 52 to 54, and its row "Crocus, lily, sea daffodil, papyrus, palm, myrtle, ivy, rose, osier, reeds".
- `tools/plants/rules.json`, `tools/plants/build.mjs`, `tools/plants/check.mjs` (run it; it is not yours), `tools/plants/measure.mjs` and `tools/town/shot.mjs` (pictures and scripted runs from `dev.html`; run it, do not change it).
- `source/src/main.js` (`setLayer` and the comment above it, "Imagined holds nothing yet, so its button waits and K passes it by"; `plantsAt`; the plants' part of `render()`), `source/src/shaders.js` (`visL`, `W_PLACE`, `hab`), `source/src/plants-data.js` (generated: never edit it by hand), `source/src/dev.js` and `source/template.html` (the Imagined button in `#r`, the key list `#k`, the notice `#x`).
- `source/build.mjs`: its fixed `FILES` list (line 17). **Add no new file to `source/src/`:** it would not be bundled unless named there, and this order may not change it.
- `checks/build.sh` and `checks/views.mjs`: you may not change either.

### The checked claims this order builds from

Grades as the check gives them (`docs/research/verification/T3c_Claude.md` §2):

| Plant | Grade | Form | Months | What the cells rest on (T3c_Claude §2) |
|---|---|---|---|---|
| Crocus (*C. laevigatus*, *C. cartwrightianus*) | B (art); C as plants | a | a | Cretan Flora and *Englera* |
| White lily | B; C as a plant | a | **b**: use only the months the check passed | Cretan Flora and Nugent |
| Sea daffodil | B; C as a plant | a | a | Nugent and Pouris |
| Myrtle | B; C as a plant | a | a | Cretan Flora; a Sicilian phenology abstract for the berries |

- **As painted:** `T3c_Claude#244` and `#247` (crocus), `#268` (sea daffodils, painted larger than life), `#294` (myrtle on fresco fragments and pots), and rows 4, 5, 8, 10, 16, 17 and 20 of the table in `docs/research/verification/T3d.md`.
- **Not attested as plants on Thera:** the T3d check's row "Crocus, lily, sea daffodil, papyrus, palm, myrtle, ivy, rose, osier, reeds: no remains", verdict "B at most (art)".
- **Habitat, grade C (the T3d check, rows 52 to 54):** `T3d#52` gives *C. laevigatus* on Santorini (among other places); `T3d#54` gives the sea daffodil as native on Cycladic beaches. `T3d#53` is about the lily's status on the islands: read it and say what it gives; it gives no place on Thera. Nothing checked gives the myrtle a habitat on Thera. Build no place from a claim that does not give it.
- **Identity is argued:** read row 5 (which lily is painted) and row 16 (papyrus or sea daffodil) before drawing either. Do not settle it; draw what D60 names and say what the rows say.
- **The red lily** (`red-lily` in the data file, `"part": null`, grade "B; not Cycladic", form b, months b) is not built: D60 names four plants. Say in the Result what row 5 of the T3d table would mean for it.

## You may change

- `index.html`, by building only.
- `source/src/`: the plants' placing and drawing where the four need it, the visibility of the Imagined layer, the change of layer and the way into Imagined, the development page's helpers. Engine law 3 holds: nothing is allocated in a frame. No new file.
- `source/template.html`: the Imagined button's waiting state, the key list if key K's text changes, and the one sentence of the notice named under "The page's words". Nothing else.
- `tools/plants/rules.json`: four recipes and their place rule, each dial with its claim or liberty.
- `tools/plants/build.mjs`: so that it packs the four and still refuses what the evidence does not allow.
- `tools/plants/measure.mjs`: so that it times the four and each option of the choice, in Imagined.
- `docs/plants/`: the record, and the chooser's source.
- `docs/layers/`: what the Imagined layer now holds, and the table of its ways in.

The plants' data file, its shape check, the forms check of work order 014 and the notes are not yours to change. If a form needs a figure the data file lacks or has wrong, **do not add it**: list the plant, the cell and what you needed in the Result (law 6). If work order 012's check fails once the four are in the recipes, stop and write a **Spec conflict**: its tool is not yours.

## What the lane owes

- **The Result comes back in your final report.** You may not write into this file; the integrator pastes it in.
- **A lane never merges into `main` and never pushes.** The integrator checks the branch; Chad merges and pushes (`AGENTS.md` §3). Your closing report does not tell Chad to merge anything, to open any page of yours, or which page to judge. If Chad asks you where to look, say: ask the integrator.
- **A list of what is the integrator's:** every new liberty with its number, for the standard; every sentence of the page you added or changed, quoted; any decision you think is needed; any lesson; what `README.md` must now say.
- **Who looked at what** (`AGENTS.md` §6): name each picture you looked at. Say that no person, no iPad and no phone has seen any of it, unless one has.
- **Do not ask Chad for a reading from his devices, or what he saw on them** (`HANDOFF.md`).
- **Pausing:** follow "Pausing and resuming" in `docs/tasks/README.md` (D74), with the checkpoint file named at the top of this order.
- Commit each part on the branch, staging by path.

## Build

Work part by part and commit each. **If a part cannot be done inside its limits, stop, say why, and leave nothing of this order in the page:** Imagined then stays empty, its button waits as today, the sentence stands, and the recipes are as 014 left them.

### Part A: the four, in the development build, and the measure

1. **The recipes.** Four recipes in `tools/plants/rules.json`, in the forms 014 made, each dial resting on a cell marked `sourced` or `inferred`, or on a liberty named in the recipe. `node tools/plants/forms.mjs` passes for each of the four, unchanged. The white lily's months are class b: use only the months the check passed, and say which.
2. **Imagined only.** The four are drawn when Imagined shows and never in Inferred or Found, by their recipes' layer and the one visibility function in `source/src/shaders.js` (D31; law 2). They fade with the layer's dither and take their turn in the wave. Their grade in the record is the check's: B as painted on Thera, C as plants.
3. **Where they stand.** A place rule for each, in `tools/plants/rules.json`, with its thickness and its reason. Where `T3d#52` or `T3d#54` gives a habitat (the crocus, the sea daffodil), the rule may follow it, graded C. Everything else about where they stand is a liberty, written once for the kind (D62), and said to be one in the recipe and in `docs/plants/README.md`. **No painting places a plant on the island** (law 2). Build each option of the choice below as one parameter.
4. **Colour.** The plant's colour comes from its own cells in `tools/plants/plants.json`. A painted colour is not given to a living plant; the record says where painting and plant differ (the data file's flower cell for the crocus gives both).
5. **The year.** Each of the four follows its months as 014's plants do (`plantsAt` in `source/src/main.js`). Take stills of each on the opening day and in its months of flower, from the same places, with `tools/town/shot.mjs`.
6. **The measure: D79's condition.** With `tools/plants/measure.mjs`, against a page built from `main` in the same run, the whole set **twice**: at rest at the nine views on High, Medium and Low, with Imagined shown and with Inferred shown; a change of layer from Inferred to Imagined and back at views 1, 4 and 9; on foot where the four stand; the heap over three minutes. Read every figure against the budget in 010's table (`docs/measure/README.md`). **If the frame-pace floor does not hold at all three levels in both runs, inside that budget, at the leaning, stop here** (see "Build"). Options of the choice that fail it are shown as failed on the chooser, not left out.

Commit Part A with the four drawn in `dev.html` only if that can be done without changing the released page; otherwise commit the recipes and the measurements, and say why.

### Part B: Imagined opens

1. **The way in is opened and tested.** `setLayer` in `source/src/main.js`, the Imagined button (`#r`, today disabled with "to come") and key `K` change. Later orders (animals, 016; people, 019) will add more to Imagined: open it for the layer, not for these four only. Fill this table from a scripted run that reads the page's own state every half second (`dev.state()` through `tools/town/shot.mjs`), not from reading the code, and say what the viewer sees in every cell:

| State when asked | Menu button Imagined | Key `K` | The Excavation row or its keys | A link or a later caller of `setLayer(2)` |
|---|---|---|---|---|
| Found, at rest | | | | |
| Found, the dig playing | | | | |
| Inferred, at rest | | | | |
| Imagined, at rest | | | | |
| A change of layer under way, up | | | | |
| A change of layer under way, down | | | | |
| The menu open | | | | |
| On foot, where a plant will appear | | | | |
| Work order 012's card open | | | | |

   The dig moves only in Found (work order 009's mend): that must still hold. Work order 012's card must not name a plant the picture does not show.
2. **The page's words** in `source/template.html` (below).
3. **The released page.** Build, run the gate and the views check at all three levels, twice.

### Choices for Chad: one, where pictures decide

One page, **Thera Plants 027**, published as a private artifact, its source in `docs/plants/`. The choice is named in plain words and defined in a sentence; each option has its pictures from the same places (on foot where the four stand, and from 30 m, in a month when each is in flower), its measured cost from two runs (or "no difference within the runs"), its drawback, a pick button and a note box, stored with the page so that a session can read the answer (`docs/plants/README.md` §7 has the way). Build and check the page at **every** option, not only the leaning.

- **O-new (b), where the painted plants stand and how many.** (a) **(leaning)** A few, where a walker comes on them. (b) Drifts and clumps as the checked rows of the T3d table describe the paintings (rows 4, 8, 10, 16, 17, 20). **This option would let the paintings guide how these four are grouped, which D26 does not cover:** picking it is Chad's decision on that, and the page says so. (c) None outside a named handful of places. Each is a liberty; the page says so beside each.

Build to the leaning, with the others kept as one parameter. Chad's answer, when it comes, changes that parameter. A session is not woken by the page: Chad tells the integrator he has answered.

### The page's words

- **The notice.** The sentence this order makes untrue is, in `source/template.html`, the clause "Imagined, which will add what brings the place to life, holds nothing yet" (as work order 013 left it: read the sentence round it as it stands when the lane starts). Replace that clause, and only that, with words that say what Imagined now holds; that these four are known on Thera from wall paintings and pots and not as plant remains; and that where they grow is this project's choice. Change no other sentence unless this order makes it untrue, and then report it, quoted, before and after. The sentence "people, animals and interiors are still to come" stays: it is for the orders of animals and people.
- **The Imagined button** loses "to come". Its menu line, "Adds what brings the place to life" (D38), stays.
- No ancient name of any plant is known: use modern names (law 4).
- Read every sentence the page gained in a picture of the menu, not only in the source.

### The record

- `docs/plants/README.md`: the four recipes and what each dial rests on; their place rules and liberties (numbered on from the last V-L number 014 used); the measurements against 010's budget, both runs; the choice and the leaning built; what row 5 of the T3d table would mean for the red lily; who looked at what.
- `docs/layers/README.md`: what Imagined now holds, the table of its ways in as built, and what a later order adding to Imagined must keep.

## Measure

- The frame rate at the nine views: `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` with `--level high`, `--level medium` and `--level low`, each twice. It is D79's floor.
- With `tools/plants/measure.mjs`: the set of Part A step 6, twice, against `main` in the same run. Report the runs that disagree. Mark a missing measurement as missing and claim nothing from it.
- Each figure against the budget in 010's table. If 010's table does not split a figure this order needs, say so and measure it.
- The page's size before and after (`cd source && npm run size`). It has no budget; report the figure.
- **No iPad or phone will have been read.** The record says so in those words. Do not ask Chad for a reading.

## Known gaps

- **None of the four is attested as a plant on Thera.** They stand in Imagined for that reason, and the notice says so.
- **Where they stand is the project's choice,** apart from two grade-C habitats (`T3d#52`, `T3d#54`).
- **Which lily is painted, and whether row 16's plants are papyrus or sea daffodils, is argued** in the sources; this order does not settle it.
- **Every form is a living plant of today** (grade C as plants), and every colour is by eye (V-L1).
- **Nobody but an AI agent will have looked at the pictures** when the order ends. Say so.
- **No botanist and no archaeologist has seen the four.**

## Done when

- `node tools/plants/forms.mjs` exits 0 for the four recipes, unchanged (`git diff main -- tools/plants/forms.mjs` is empty).
- `node tools/plants/check.mjs` still passes, and `git diff main -- tools/plants/plants.json` is empty.
- `node tools/plants/build.mjs --check` passes: the plants' data builds the same twice.
- Where work order 012 built it, `node tools/known/check.mjs` still exits 0.
- `checks/build.sh` prints PASS. Run it on a line of its own.
- **D79's condition:** `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS with `--level high`, `--level medium` and `--level low`, in two runs each, and the figures sit inside 010's budget as `docs/plants/README.md` shows; the pictures of one High run are published to the Thera Views artifact.
- With the layer at Found and at Inferred, the nine views are the same pictures as before, within the noise of two runs on `main`: the four show in Imagined only. Say how they were compared (`node checks/views.mjs`).
- The table of Imagined's ways in is filled for every cell from scripted runs of `node tools/town/shot.mjs` that read `dev.state()`, and is in `docs/layers/README.md`.
- The chooser page **Thera Plants 027** exists with every option built, and its address is in the Result and in `docs/plants/README.md` (`git log --oneline main..HEAD -- docs/plants/` shows the commit that records it).
- `docs/plants/README.md` and `docs/layers/README.md` are complete, `.harness/notes/027-checkpoint.md` is up to date, and `git status` shows nothing uncommitted.
- Everything is committed on `task/027-the-painted-plants` (`git log --oneline main..HEAD`). Nothing is pushed or merged.
- The final report gives the Result (the integrator pastes it into this file; `git diff main -- docs/tasks/` is empty on the branch): what was built part by part; whether D79's condition held, with both runs; every sentence of the page added or changed, quoted; every liberty with its number; the measurements with the runs that disagree; any **Spec conflict** and **Harness note**; and who looked at what.

If a part cannot be done inside its limits, **stop and report** instead of working round it.

## Out of scope

- Any cell of the plants' data file, and any plant beyond the four. The red lily and the pea are not built.
- The 22 plants of Inferred, their forms and their calendar (work orders 005 and 014).
- Animals and people in Imagined (016, 019), and any other content of the layer.
- The town, Found's finish and the ground's cover (013).
- Labels and "how do we know?" (012).
- Wall paintings and any painted motif in the world (D6).
- The date's control, the dig's control and the opening page, apart from the Imagined button.
- Writing to anyone.

## Result
(To be filled in by the worker's report and the integrator.)

## Review
(To be filled in after the review by another maker's model, the integrator's check, and Chad's look.)
