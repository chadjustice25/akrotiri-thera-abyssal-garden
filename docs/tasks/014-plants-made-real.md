# 014-plants-made-real: the plants brought to the look of a real island, near and far, and the first painted plants
**Status:** open · **Branch:** `task/014-plants-made-real`

Written on 2026-12-11 as a draft that neither the integrator nor Chad has read. It was written by a Claude Fable 5.2 agent from the records and from its own map of the code, in one short sitting; the integrator reads it, numbers its open questions and corrects it before any lane starts.

Work order 005 planted the island: 22 plants that follow the year, placed by the graphics card, in the Inferred layer. The handoff says of them: "The plants are the part of the island furthest from D62's look (rounded lobes, blob shadows). They need an order of their own", and "Part D and the pea are not built. Part D gives the Imagined layer its first content." This is that order. It needs no new research for Parts A and B. Its choices that are Chad's are marked **(leaning)** and called O-new: the integrator numbers them.

It runs as **Lane 014** on Claude Fable 5.2 at effort high (D14), and its branch is reviewed by another maker's model, Astra 6.2 at high, before the integrator checks it (D68).

```harness-spec
{
 "spec_version": 1,
 "id": "014-plants-made-real",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/014-plants-made-real",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "tools/plants/rules.json",
  "tools/plants/build.mjs",
  "tools/plants/measure.mjs",
  "tools/plants/forms.mjs",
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
  "tools/terrain/",
  "tools/town/",
  "tools/plants/plants.json",
  "tools/plants/check.mjs",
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
  "docs/DECISIONS.md",
  "docs/HISTORICAL_STANDARD.md",
  "docs/STANDARDS_AUDIT.md",
  "docs/ARCHITECTURE.md",
  "docs/plants/README.md",
  "docs/layers/README.md",
  "docs/tasks/005-plants-and-ground.md",
  "docs/research/verification/T3c_Claude.md",
  "docs/research/verification/T3b.md",
  "docs/research/verification/T3d.md",
  "docs/research/verification/008-plant-data.md",
  "tools/plants/plants.json",
  "tools/plants/NOTES.md",
  "tools/plants/rules.json",
  "tools/plants/build.mjs",
  "tools/plants/check.mjs",
  "tools/plants/measure.mjs",
  "tools/town/shot.mjs",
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

A visitor who flies over the fields, comes down into a grove and walks through the scrub should see plants that look like plants: an olive that reads as an olive and a pine as a pine, barley that stands as a crop, shade that lies under a tree in the tree's own shape, and a hillside that is still a grove from a kilometre off.

1. **Each kind of plant gets the look of the living plant,** in code, with no image file. Every form is tied to a cell of the plants' data file that is marked `sourced` or `inferred`. Nothing is built from an empty cell.
2. **Real shade** under the plants, in place of the soft dark oval.
3. **Distance:** a grove and a field look right from the air and from far off, and nothing pops when the viewer comes down.
4. **Offered, not required:** the four painted plants (crocus, white lily, sea daffodil, myrtle) as the first content of the Imagined layer, and the pea.

**The evidence sets the limits.** Almost nothing here was measured on a Bronze Age plant (`docs/plants/README.md`, its second paragraph). A real-looking olive is still a modern olive of Crete standing in for wood and stones found at Akrotiri. This order makes the stand-in look real; it does not make it better known. D62 itself names the risk: "a real-looking finish can make an inferred thing look as certain as a found one". So the plants stay in Inferred, the notice keeps saying they are modern stand-ins, and every invented finish is a liberty, written once for each kind of thing.

**What stays as work order 005 built it:** which plants there are, where each grows, how thickly, and the calendar of each. This order changes how a plant looks, not where it stands or when it flowers, unless a checked cell says otherwise (then the lane reports it and names the cell).

## Decisions this order rests on

| | |
|---|---|
| D62 | The world is to look real in every layer, and the page has no size budget. The frame-pace floor of the views check is the limit. A finish that is invented is a liberty, written once for each kind of thing or material |
| D26 | Art helps decide how an attested plant is drawn and grouped; it never places a plant on the island by itself. Theran art is grade B for Thera; art from elsewhere is grade C |
| D31, D38 | Three cumulative layers. Things known only from paintings belong to the third, Imagined. A change of layer never reloads, rebuilds or pauses the world |
| D60 | Only the plants the check of lane T3c passed. Vines are low free-standing bushes (liberty V-L10). The four painted plants are built last and are the first content of Imagined |
| D61 | The plants' data file was written by work order 008 and checked cell by cell. This order reads it and does not change it |
| D33 | Everything that grows follows the year. The yearly cycle that work order 005 built must still run, on every plant, after this order |
| D41, D56 | A layer fades as a per-pixel dither in a wave of 3 seconds. The new forms fade the same way |
| D43 | Keep the door open for a headset: true scale, one camera, and nothing that works only on a flat screen without a note in the code |
| D14, D68 | The lane is on Claude Fable 5.2 at effort high; Astra 6.2 at high reviews the finished branch |
| Chad's three picks in Thera Plants 005 (2026-12-07) | Open cover (about 30% under shrubs); the ground two weeks ahead of Crete; a walker passes through every plant. All three stand. This order builds none of them again |
| O-new (a), (b), (c) | **(leaning)** The shade, the painted plants' places, and the pea: "Choices for Chad" below |

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. The lessons that bear hardest: a number written into a 16-bit float texture must be held under 65,504; the views check is one Mac's; every option of a choice is tried, not only the leaning; a cost from one run does not go on a chooser.
- `docs/DECISIONS.md`: the decisions in the table above. `docs/HISTORICAL_STANDARD.md`: §3 (the grades), §4 (shown is not present) and §6, the liberties table, rows V-L1 to V-L16, T-L8 and A-L13.
- `docs/STANDARDS_AUDIT.md`: its summary and §5, "Photorealism (D62) against both texts". Seville 5.2 asks for no "idyllic image of the past": a grove in which every tree is the same perfect tree is that image.
- `docs/layers/README.md`: how the layers and their fade work, and what the Imagined layer is to hold (Part C changes it).
- `docs/plants/README.md`, whole. It is the record of what stands today: §2 how it works, §3 the 22 plants with their claims, §4 the rules, §5 the liberties, §6 where the documents overrode the data file, §8 what it costs, §11 its known limits, §12 the sky that was black on an iPad.
- `docs/tasks/005-plants-and-ground.md` with its Result and Review: the method this order continues, and why Part D and the pea were left out.
- `tools/plants/plants.json` (41 plants; each cell has a `mark`: `sourced`, `inferred`, `weak` or `none`), `tools/plants/NOTES.md` and `docs/research/verification/008-plant-data.md` (the check of that file, with its corrections).
- `docs/research/verification/T3c_Claude.md`: §2, "Usable for building, plant by plant"; §3 (corrections); §8 (cells that are guesses). `docs/research/verification/T3b.md` (what grew where) and `docs/research/verification/T3d.md` (plants in art) for Part C.
- `docs/ARCHITECTURE.md`: §3 and §4 (one visibility function), §11 (what the measuring spike found: a shader that may discard costs even when it discards nothing) and §12 (true scale, one camera).
- `tools/plants/check.mjs` (the shape check of the data file; you run it and may not change it) and `source/src/plants-data.js` (what `tools/plants/build.mjs` writes for the page: never edit it by hand).
- `tools/plants/rules.json` and `tools/plants/build.mjs` (the recipes and the tool that refuses what the evidence does not allow), `tools/plants/measure.mjs` (how the plants were timed against `main`), `tools/town/shot.mjs` (pictures and scripted moves from `dev.html`; you may run it and may not change it).
- `source/src/shaders.js` (`W_PLACE`, `W_PLANT`, `hab`, `struct PL`, `shadow`, `tsh`, `holes`, `visL`, `turn`, `band`), `source/src/main.js` (`plantsAt`, `season`, `plantPipes`, the plants' part of `render()`, `setLayer`, `DG`), `source/src/dev.js`, `source/template.html` (the notice `#x`).
- `checks/build.sh` (the gate) and `checks/views.mjs` (the views check). You may not change either.

### How a plant is drawn today, as mapped on 2026-12-11

The agent that wrote this order mapped the code by reading and grep, on `main` at `e8cf0d3`. **A map made by an agent is a claim. Check each point against the code before relying on it, and write any difference in the Result.**

- **Every plant is real geometry, worked out in the vertex shader, with no vertex buffer and no impostor.** Two functions in `W_PLANT` make every plant: `crown()` (a trunk and up to seven lumpy lobes) and `tuft()` (up to twelve blades from one foot). There is no leaf, twig, branch, fruit or ear as a shape: leaves and flowers are flecks of noise in `lit()`, faded by `px()` before they are smaller than a pixel.
- **Five lists, by how large the plant looks** (`PVERT` and `PCAP` in `source/src/shaders.js`): near crowns 2,556 corners each (at most 1,024 plants), middle crowns 456 (16,384), far crowns 90 with one lobe and no trunk (65,536), near tufts 144 (32,768), far tufts 24 (65,536). Entry points `vA` to `vE`.
- **A plant is 32 bytes:** `struct I { p, q }`: its place and height; its row in the table with its own random number as the fraction, how far it is shown, how much sun reaches it, and one flag. It has no direction, no age and no second random number. A new per-plant value means a wider `I` (the buffer `instPl` in `source/src/main.js`, 32 bytes a plant) or one worked out again from the plant's own number.
- **A kind is a row of six `vec4f`** in the uniform table `struct PL` (`PLB` in `source/src/main.js`, filled by `plantsAt()` only when the day or the cover changes). More dials for a kind mean a wider row in three places: `tools/plants/build.mjs`, `plantsAt()` and `struct PL`.
- **One bark colour for every tree:** `const BARK` in `W_PLANT`.
- **Shade is a blended oval,** drawn by `vS` and `fsS` through the pipeline `pPlS`, for the two nearer lists of crowns only (the pass `after()` copies their counts). **Far crowns and every tuft lay no shade at all.** No plant is drawn into the island's shadow map (`shadow()`) or the town's (`tsh()`), so no plant shades a wall, another plant or itself. A plant takes the island's shadow from one reading at 0.6 of its height, in the placing pass.
- **The ragged edge** (`cut()`, pipeline entry `fsK`) is on the two nearer lists of crowns only, and those two pipelines may discard at rest. The others are opaque at rest (`fs`) and discard only during a fade (`fsF`).
- **At the nine views almost every plant drawn is a far crown: one lobe.** `docs/plants/README.md` §8, "How many plants": view 1 has 697 plants, all far crowns; view 9 has 1,410, of which 1,403 are far crowns; view 2 has 3,147, of which 3 are near crowns. View 3 (the whole island) draws no plant: only the ground's colour (liberty V-L14) shows them. **So work on the near forms alone changes nothing the views check photographs.** Part B and the stills of Part A are how this order is seen.
- **The detail level changes nothing about the plants:** the same number is placed on High, Medium and Low (`docs/plants/README.md` §11).
- **Plants are placed only when Inferred shows** (the test on `m[80]` before the compute pass in `render()`), by four dispatches over cells of 0.5, 1.5, 4 and 10 m, out to 48, 144, 384 and 960 m.
- **The Imagined layer is empty and its way in is closed.** The comment above `setLayer` in `source/src/main.js` reads: "Imagined holds nothing yet, so its button waits and K passes it by." The data file already has rows for `crocus`, `white-lily`, `red-lily`, `sea-daffodil` and `myrtle`, marked `"part":"D","layer":"imagined"`. The recipes file has none of them: it has 22 recipes.
- **Present values, with the command that read them on 2026-12-11:** the page is 207,074 bytes (`wc -c index.html`); the plants' data in the source is 4,399 bytes (`wc -c source/src/plants-data.js`). Both are reported, not judged.

### The checked claims this order builds from

- **Parts A and B: the table in `docs/plants/README.md` §3** names, for each of the 22 plants, its grade on Thera, the class the check gave its form and months, and its claims (`T3c_Claude#…`, `T3b#…`, `T3#…`). That table, the corrections in `docs/research/verification/T3c_Claude.md` §3 and the six overrides in `docs/plants/README.md` §6 stand. This order adds no claim about where or when a plant grew.
- **What a form may rest on:** a cell of the plant's `form` in the data file (height, spread, habit, trunk, leaf, leaf colour, flower and the rest: print them, Part A step 1) whose `mark` is `sourced` or `inferred`. A cell marked `weak` is used only under liberty V-L6, named in the recipe. A cell marked `none` is used for nothing. Where no cell gives what a real-looking form needs (no checked source gives the spread of any tree or shrub: liberty V-L5), the dial is set by eye from the checked habit and stands under a liberty.
- **Part C, the four painted plants.** Grades as the check gives them (`docs/research/verification/T3c_Claude.md` §2): crocus "B (art); C as plants", form a, months a; white lily "B; C as a plant", form a, months b; sea daffodil "B; C as a plant", form a, months a; myrtle "B; C as a plant", form a, months a. As painted: `T3c_Claude#244` and `#247` (crocus), `#268` (sea daffodils), `#294` (myrtle on fresco fragments and pots), and rows 4, 5, 8, 10, 16, 17 and 20 of the table in `docs/research/verification/T3d.md`. **None of the four is attested as a plant on Thera:** row "Crocus, lily, sea daffodil, papyrus, palm, myrtle, ivy, rose, osier, reeds: no remains" of the same check, and its rows 52 to 54. Read row 5 (which lily is painted) and row 16 (papyrus or sea daffodil) before drawing either: the check records that the identity is argued. Do not settle it; draw what D60 names and say what the row says.
- **The pea:** `docs/research/verification/T3c_Claude.md` §2 gives it one usable month, the April harvest on Thera from one informant, and "Other months: no source."

## You may change

- `index.html`, by building only.
- `source/src/`: the plants' shaders, the placing pass, the plants' table, the ground's far look, the pipelines, the diagnosis band and the development page's helpers. Engine law 3 holds: nothing is allocated in a frame.
- `source/template.html`: only the sentences of the notice named under "The page's words" below, and for Part C the Imagined button's waiting state.
- `tools/plants/rules.json`: the recipes and dials, each with its claim or liberty.
- `tools/plants/build.mjs`: so that it packs the new dials and still refuses what the evidence does not allow.
- `tools/plants/measure.mjs`: so that it times the new passes and each option of each choice.
- `tools/plants/forms.mjs`: a new script, Part A step 1.
- `docs/plants/`: the record, and the chooser's source.
- `docs/layers/`: only if Part C is built, for what the Imagined layer now holds.

The plants' data file, its shape check and its notes are not yours to change. If a form needs a figure the data file lacks or has wrong, **do not add it**: list the plant, the cell and what you needed in the Result. The integrator decides whether a research lane or a correction by the file's checker fills it (law 6).

## What the lane owes

- **The Result comes back in your final report.** You may not write into this file; the integrator pastes it in.
- **The integrator merges and publishes.** Your closing report does not tell Chad to merge anything, to open any page of yours, or which page to judge. If Chad asks you where to look, say: ask the integrator.
- **A list of what is the integrator's:** every new or reworded liberty with its number, for the standard; every sentence of the page you added or changed, quoted; any decision you think is needed; any lesson; what `README.md` must now say.
- **Who looked at what** (`AGENTS.md` §6): name each picture you looked at. Say that no person, no iPad and no phone has seen any of it, unless one has.
- Do not push. Do not merge. Commit each part on the branch, staging by path.

## Build

Work part by part and commit each. Parts A and B are the order. Part C is offered. **If a part cannot be done inside its limits, stop that part, say why, and leave what the part before it built working by itself:** each part's own "if this stops" line says what that means.

### Part A: the look of each kind of plant

**Step 1, before the page changes: print what there is to build from, and measure where the time goes.**
- Write `tools/plants/forms.mjs`: for each of the 22 recipes it prints every cell of the plant's `form` in the data file with its mark, and which dial of the recipe rests on which cell, claim or liberty. It exits 1 if a dial rests on a cell marked `none`, or names no cell, claim or liberty at all. Feed it two wrong recipes on purpose and show that it fails on each; the reviewer will think of others.
- With `tools/plants/measure.mjs` and a page built from `main`, measure in one run, twice: the GPU time of the placing pass and of the five lists and the ovals, each by itself, at views 2, 4 and 9, on foot in a grove and in the scrub, on High, Medium and Low. Report which list costs what. Work order 005 measured the whole only (+0.35 ms a frame in the mean, inside the noise).
- Commit the script and the table before any form changes. If the measure shows there is no room on Low for more than today's plants, say so here: the order then builds the forms for High and Medium and keeps today's on Low.

**Step 2: the forms.** For every plant that is built, replace the lobes and blades with the living plant's structure, at the two nearer sizes. What each kind needs, as far as its checked cells give it:
- **Trees and tall shrubs** (olive, fig, almond, deciduous oak, kermes oak, pine, Phoenician juniper, terebinth, mastic, tamarisk): a trunk and branches in the habit the cell describes, a crown made of leaf masses that let the sky through, the leaf's size, shape and two faces from the leaf cells, bark by kind. A tree that sheds keeps its real branch structure when bare.
- **Vines:** a low free-standing bush (V-L10, D60), with a stock and canes, in leaf from the months its row gives.
- **Cereals** (barley, the wheats): a stand of stems with leaves and ears, which bends in the breeze the page already has, thick enough that a field reads as a crop from head height. *Lathyrus clymenum*: a low sprawl.
- **Scrub and herbs** (thyme, savory, thorny burnet, *Thymelaea*, lavender, asphodel): cushions and bushes that read as twigs and leaves at a walker's distance, not as one lump with a ragged edge (`docs/plants/README.md` §11).
- **Wet ground** (giant reed, sharp rush): canes with leaves and plumes; a tussock of stiff stems.
- **Fruit, flower and ear as shapes,** where the plant's cell for it and its months are `sourced` or `inferred`. Liberty V-L16 ("Flowers are flecks of colour, and no fruit is drawn except the ears of cereals and the plumes of the reed") is then narrowed: say exactly which plants gained what.
- **No two alike.** Each plant varies in height (as today), lean, fullness and condition from its own number, so that a grove is not one tree repeated. Age, a dead limb, a wind-bent crown: each is an invented finish, written as one liberty for the kind of thing (D62), not one for each tree.
- **Colour:** still by eye (V-L1), now checked against the leaf-colour cell's words where one is sourced. Print the cell beside the colour in the record.

How it is made is yours to choose and to measure: more geometry, layered cards made in the shader, a small set of textures computed at start-up in code (law 2 allows it: nothing is loaded), or a mix. Whatever the two nearer lists become, the far lists must agree with them in outline and colour (Part B).

**Step 3: the year still runs.** Every month of every plant's row drives the new form as it drove the old: how much leaf, how far turned, how much flower or ear. Take stills of one grove, one field and one piece of scrub on the opening day and in January, April and September at least, from the same places, before and after.

**Step 4: real shade.** Today's oval is the stand-in to replace.
- A plant near the viewer casts shade in its own shape on the ground, on the plants under it and on itself, and a plant in the town's or the land's shadow is dark as today.
- Build and measure **each** of these, on High, Medium and Low, twice: (1) the nearer plants drawn into a shadow map of their own round the viewer; (2) today's oval kept, shaped by the crown's real outline and broken by its leaf masses. Any third way you find is welcome beside them.
- A new pass gets a band in `#diag` (`band()` in `source/src/shaders.js`, `DG` in `source/src/main.js`), named along the top like the others.
- Any depth or distance written into a 16-bit float texture is held under 65,504 in the shader (`LESSONS.md`, work order 005).
- A shadow drawn while a layer fades comes through the same screen of holes as the plant (see how `tsh()` does it for the town).
- Beyond the reach of true shade, shade does not simply stop: say what it becomes, and show the place where it changes in a still.
- Which of the two is released is O-new (a).

**If Part A stops** after step 1: nothing in the page has changed, and the report is the result. After step 2 or 3: the new forms stand with today's ovals, and the order goes on to Part B. Step 4 may stop by itself with its measurements.

### Part B: from the air and from far off

Most of the nine views are from the air, and there almost every plant is one lobe (the map above).

- **The far forms.** The far crowns and far tufts take the outline, the colour, the season and the shade of their near forms, so that a grove from 300 m is trees with gaps and shadows and a field is a crop with its strips and balks.
- **No popping.** Flying down from 600 m to the ground over a grove, and over a field, no plant changes form, size or colour in one frame. Map first how a plant passes from one list to the next and what happens at each level's reach (48, 144, 384 and 960 m): the instance's "how far it is shown" value is the place to look. Then make each change a glide or a dither.
- **Beyond single plants** (liberty V-L14: "Beyond the reach of single plants the ground carries their colour"): the ground should carry more than a flat colour. The placing rule is a pure function of a cell's number, so the ground's shader can ask the same dice where a tree would stand and darken its spot and its shade. Measure that against a plain grain of the right size; build the one that holds the floor. From view 3, the whole island, the groves near Akrotiri and Fira should read as groves and the fields as fields.
- **The check for popping is a number and a look.** Script two descents with `tools/town/shot.mjs` (a grove, a field), saving a still every 10 m of height. Report the largest change between two neighbouring stills, as a mean difference of pixels, for this branch and for a page built from `main`, and look at the three pairs with the largest change. Say how the pictures were compared.
- **The detail levels.** Say what High, Medium and Low each draw, and measure all three. Today they draw the same plants.

**If Part B stops:** the near forms of Part A stand, the far lists stay as work order 005 built them, and the record says at what distance the look changes, with a still of it.

### Part C (offered, not required): the four painted plants and the pea

Work order 005 left the painted plants out because building them "means giving the Imagined layer its first content, which changes the layers' rules, the Imagined button and a second sentence of the notice", and its order put those out of scope. This order puts them in scope, on these conditions. **Build Part C only if every one of them is true; if one is not, say which, and stop Part C.**

1. Parts A and B are committed and the views floor holds with room to spare on High, Medium and Low (`tools/plants/measure.mjs`).
2. `tools/plants/forms.mjs` passes for each of the four: form and months from cells marked `sourced` or `inferred` only. The white lily's months are class b: use only the months the check passed.
3. **They are shown in Imagined and never in Inferred,** by their recipes in `tools/plants/rules.json` and the one visibility function in `source/src/shaders.js` (D31: "things known only from paintings" are the third layer; D26; law 2, shown is not present). Their grade in the record is the check's: B as painted on Thera, C as plants.
4. **Where they stand is a liberty and is said to be one,** in `tools/plants/rules.json` and in `docs/plants/README.md`. No painting places a plant on the island (D26). The place rule, its thickness and its reason go on the chooser as O-new (b), every option built.
5. **The painting guides how they are grouped, by the checked rows only,** each named in the recipe in `tools/plants/rules.json` (for instance the clumps and the plants on rocks of rows 8 and 10 of the T3d check's table). A painted colour is not given to a living plant: the plant's colour comes from its own cells, and the record says where painting and plant differ (the data file's flower cell for the crocus gives both).
6. **The way in is opened and tested.** `setLayer` in `source/src/main.js`, the Imagined button and key `K` change, so write the table before calling it done, and say what the viewer sees in every cell:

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

   Fill it from a scripted run that reads the page's own state every half second (`dev.state()` through `tools/town/shot.mjs`), not from reading the code. The dig moves only in Found (work order 009's mend): that must still hold.
7. **The notice.** The sentence that Part C makes untrue is, in `source/template.html`: "Imagined, which will add what brings the place to life, holds nothing yet." Replace that sentence, and only that one, with one that says what Imagined now holds, that these four are known on Thera from wall paintings and pots and not as plant remains, and that where they grow is this project's choice. Change no other sentence unless this order makes it untrue, and then report it, quoted, before and after. No ancient name of any plant is known; use modern names.

**The red lily's row** in the data file is not built: D60 names four plants. Say in the Result what row 5 of the T3d check would mean for it.

**The pea.** Its checked data is one month. By the rule of work order 005 it is not built from that. **(leaning)** It stays out, and the Result names the cells a research lane would have to fill (O-new (c)). Do not borrow another pulse's months unless Chad picks that option; if he does, it is a new liberty.

**If Part C stops:** Imagined stays empty, its button waits as today, the sentence stands, and nothing of Part C is left in the page or the recipes.

### Choices for Chad: one small chooser, not a gallery

One page, **Thera Plants 014**, published as a private artifact, its source in `docs/plants/`. Each choice is named in plain words and defined in a sentence; each option has its picture from the same place, its measured cost from two runs (or "no difference within the runs"), its drawback, a pick button and a note box, stored with the page so that a session can read the answer (`docs/plants/README.md` §7 has the way). Build and check the page at **every** option, not only the leaning.

- **O-new (a), the shade. (leaning: true shade from a shadow map near the viewer, if it holds the floor on all three levels; otherwise the shaped oval.)** If only one option holds the floor, there is no choice: say so and leave it off the page.
- **O-new (b), where the painted plants stand and how many** (only if Part C is built). Options to build: a few, where a walker comes on them; drifts and clumps as the checked rows describe the paintings; none outside a named handful of places. **(leaning: a few.)** Each is a liberty; the page says so beside each.
- **O-new (c), the pea. (leaning: left out until its months are sourced.)** The other option: drawn with the months of *Lathyrus clymenum* as a recorded liberty.

A session is not woken by the page. Chad says he has answered, and the session reads it.

### The page's words

- The notice's three sentences on the plants (that they are modern stand-ins for what was found as seeds, wood and charcoal; that where they grow is a rule and not a record; which liberties were taken) stay true and stay. If a new liberty of this order makes one of them untrue or incomplete, quote it, change it, and report both versions.
- Read every sentence the page gained in a picture of the menu, not only in the source.

### The record

Bring `docs/plants/README.md` up to date so that it is again the whole record: §2 how a plant is drawn now, §3 the table with each plant's form and what cell each part rests on, §5 the liberties (new ones numbered on from V-L17, and V-L5, V-L14, V-L15 and V-L16 reworded where this order changes them), §8 the new measurements in the same tables, §10 who looked at what, §11 the limits. Keep its plain statement that almost nothing was measured on a Bronze Age plant.

## Measure

- The frame rate at the nine views: `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`. It is the floor.
- With `tools/plants/measure.mjs`, against a page built from `main` in the same run, the whole set twice: at rest at the nine views on High, Medium and Low; a change of layer and a sweep of the date at views 1, 4 and 9; on foot in a grove, a vineyard, a barley field and the scrub, and from 30 m and 300 m above each; the heap over three minutes. Report the runs that disagree. Mark a missing measurement as missing and claim nothing from it.
- Each option of O-new (a) and each of the three covers of work order 005 (thin, open, thick: the thick cover drew 9,150 plants on foot).
- The page's size before and after (`cd source && npm run size`). It has no budget; report the figure.
- **No iPad or phone will have been read.** The record says so in those words. If Chad offers a reading, ask for the stats line at views 1, 3 and 9 and a screenshot of `#diag`; do not press.

## Known gaps

- **A real look is not better evidence.** Every form is a living plant of today's Crete or mainland Greece (grade C for form and months, with the regions named in the claims). The record and the notice must go on saying so.
- **Spread, bark, branch habit beyond a sentence, and every colour** have no checked number (V-L1, V-L5). The forms will rest on words in a cell and on the lane's eye.
- **Vines:** how they were trained is not known (D60).
- **The oak** is a named stand-in for a species that is not known, and **the wheats** are one plant (V-L9).
- **Found has no plants,** and this order does not touch how Found is drawn. The audit's §5 questions about a photoreal Found belong to the order that gives Found its finish.
- **A viewer still cannot ask of a tree how it is known.** That is the labelling order's work (D25, D42).
- **A walker still passes through every plant** (V-L15, Chad's pick).
- **Nobody but an AI agent will have looked at the pictures** when the order ends. Say so.
- **No botanist and no archaeologist has seen the forms.**

## Done when

- `node tools/plants/forms.mjs` exits 0 and prints the table; it exits 1 on each of the two wrong recipes shown in the Result.
- `node tools/plants/check.mjs` still passes, and `git diff main -- tools/plants/plants.json` is empty.
- `node tools/plants/build.mjs --check` passes: the plants' data builds the same twice.
- `checks/build.sh` prints PASS. Run it on a line of its own.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS, and its pictures are published to the Thera Views artifact.
- The stills of Part A step 3 and the two descents of Part B exist under `.harness/views/` and are named in the Result, with the before pictures from `main` beside them.
- With the layer at Found, the nine views are the same pictures as before, within the noise of two runs on `main`. Say how they were compared.
- The page opened with `#diag` shows a named band for each pass this order added, and the bands were looked at on the Mac.
- The chooser page **Thera Plants 014** exists with every choice that is still a choice, each option built, and its address is in the Result and in `docs/plants/README.md` (`git log --oneline main..HEAD -- docs/plants/` shows the commit that records it).
- `docs/plants/README.md` is complete (and `docs/layers/README.md` if Part C was built), and `git status` shows nothing uncommitted.
- Everything is committed on `task/014-plants-made-real` (`git log --oneline main..HEAD`). Nothing is pushed or merged.
- The final report gives the Result (the integrator pastes it into this file; `git diff main -- docs/tasks/` is empty on the branch): what was built part by part; what stopped and why; the forms table; every sentence of the page added or changed; every liberty with its number; the measurements with the runs that disagree; any **Spec conflict** and **Harness note**; every point where the map above was wrong; and who looked at what.

## What comes before this order

- **Work order 010 (the budget) and work order 011 (the sky) are meant to be merged first.** Read both in `docs/tasks/` as they stand, and `git log --oneline main` for whether they are merged.
- **If 010 is not merged:** there is no agreed share of the frame for the plants and no reading from a device. The limit is then the views floor on this Mac, measured by Part A step 1 on all three levels, and the record says that no share was set.
- **If 011 is not merged:** the plants are lit by the sky the page has. Take every light a plant uses through the functions the page already has (`skyL`, `g.sun`, `g.sunc`, `shadow`, `medium`, `fin`) and add no sky code of your own, so that a new sky lights the new plants without a second change. Build the shade against today's shadow maps, and say in the Result that every picture is under the old sky and must be taken again after 011.
- **If either merges while you work:** merge `main` into the branch before your next part, rebuild, and run the gate and the views check again.

## Out of scope

- Any cell of the plants' data file, and any new plant beyond the 22, the four painted plants and the pea.
- Where plants grow, how thickly, and their calendar, except Part C's four.
- The town: nothing is planted inside it, no pot, garden or courtyard tree (A-L13 stands).
- Terraces, field walls, the Potamos torrent, the buried olives' find spots (as in work order 005).
- Animals, people, sound, the sky, the sea, the land's shape, and how Found is drawn.
- A walker stopped by a trunk (Chad's pick stands).
- Labels and "how do we know?" (D25).
- The date's control, the dig's control and the opening page, apart from the Imagined button in Part C.
- Writing to anyone.

## Result
(To be filled in by the worker's report and the integrator.)

## Review
(To be filled in after the review by another maker's model, the integrator's check, and Chad's look.)
