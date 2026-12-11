# 013-the-town-made-real: the town's real finish in every layer, and a sign that keeps found apart from added
**Status:** open · **Branch:** `task/013-the-town-made-real`

Written on 2026-12-11, as a draft that neither the integrator nor Chad has read. It was drafted by a session Chad asked for the next work orders; the integrator checks it, numbers its open questions and its place among the orders, and may change any of it before a lane sees it.

D62 (Chad, 2026-12-07) makes photorealism the aim of every layer, and says that Found "is no longer to be drawn plain" once an order gives it its real finish, and that this order "says what each colour and texture shown in Found rests on". The standards audit (`docs/STANDARDS_AUDIT.md` §5) lists what the page lacks for that and ends: "The order that builds the photoreal Found should settle these before it is merged, not after." This is that order, for the town. It needs no new research: it builds from the checks of lanes T2, T2b and T6, and says plainly where they are silent.

It runs as **Lane 013** on Claude Fable 5.2 at effort high (D14), and its branch is reviewed by another maker's model, Astra 6.2 at high, before the integrator checks it (D68; unghost's `ROUTING.md` §4).

```harness-spec
{
 "spec_version": 1,
 "id": "013-the-town-made-real",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/013-the-town-made-real",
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
  "docs/layers/README.md",
  "docs/town/README.md",
  "docs/town/build-report.json",
  "docs/research/verification/T2.md",
  "docs/research/verification/T2b.md",
  "docs/research/verification/T6.md",
  "docs/tasks/004-layers-and-time.md",
  "docs/tasks/009-order-of-the-dig.md",
  "tools/town/town.json",
  "tools/town/build.mjs",
  "tools/town/dig-check.mjs",
  "tools/town/shot.mjs",
  "tools/town/layers.mjs",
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

The town at Akrotiri is drawn today in colours chosen by eye over sourced materials, and in the Found layer the excavated buildings stand whole in one plain plaster tone (liberties A-L2, L-L1, L-L3). This order gives the town the finish D62 asks for, in every layer, and settles with it the three things the standards audit asks for before a photoreal Found is merged:

1. **A finish for each material of the town** (rubble walls and what covers them, dressed stone, timber, roofs, paving, doors and windows), each tied to its checked claims, with every colour and every kind of wear written down as a liberty where no claim carries it.
2. **A sign in the world of what is found, what is inferred and what is imagined, that survives a real finish.** Today the plain tone of Found is that sign. D62 takes it away.
3. **An answer to liberty L-L1:** Found shows the excavated buildings whole, with roofs and upper storeys that were not all found, under a line of the page that says "only what was dug up".
4. **An evaluation of the finishes against the project's aim** (D42: understanding), which London Charter 2.3 asks for and which nobody has made.

It is built in the two-part shape that work orders 003 and 007 proved: **Part A measures and puts the choices to Chad without changing the released page; Part B builds what he chose.** Part C mends what is left of the town's known weaknesses and may stop.

**The evidence sets the limits.** A colour, a texture or a degree of wear that no checked claim gives is a liberty, written once for each kind of material (D62) and never passed off as found. Stopping a part short, with the reason written down, is a good result.

**Who will look at it.** The repository is part of Chad's portfolio, and he is writing to the excavation (D46, D66). The people who dug the site may open this page. A real-looking wall under the word "Found" is the thing they are most likely to judge.

## Decisions this order rests on

| | |
|---|---|
| D31, D38 | Three cumulative layers: Found, Inferred, Imagined. A change of layer never reloads, rebuilds or pauses the world |
| D41, D56 | A layer fades as a per-pixel dither; the wave crosses the town in 3 seconds; a viewer standing where a house appears is lifted to its roof. D56 also chose "plaster on stone" as Found's plain tone, which this order ends for the town |
| D62 | Photorealism in every layer and no size budget. "A less certain layer is not given a plainer finish to mark it; what was found is told from what was added by the layers themselves, the notice and the liberties table." The decision's own text says that sentence is the integrator's reading and not Chad's words. One liberty for each kind of thing or material, none for a single crack or stain. One page, everything in code, no image files |
| D44, D49, D69, D70 | The dig's years: Found appears in the order of the excavation, a play takes 3 seconds, and a street's paving comes with the nearest found building (L-L10). All of it stays as built |
| D25, D42 | The world must be able to answer "how do we know?" where the viewer stands. Telling a thing's state on asking is work order 012's; this order supplies the sign in the picture |
| D40 | The London Charter and the Seville Principles are the field's standards. `docs/STANDARDS_AUDIT.md` §5 is the reading of them this order answers |
| D43 | Keep the door open for a headset: no sign may depend on a flat screen in a way the record does not name |
| D14, D68 | The lane runs on Claude Fable 5.2 at effort high; Astra 6.2 at high reviews the branch |
| O-new (four) | **(leaning)** The four choices under "Choices for Chad". The integrator numbers them |

## Where this order stands among the others

- **It follows work order 011, the sky.** The sky lights every material, so a colour judged under today's sky is judged twice. **If 011 is not merged into `main` when this lane starts:** Part A is carried out all the same, and its record says in its first line which sky the candidates were judged under. Part B is not begun until 011 is merged or the integrator writes into this order that it may go ahead; if it goes ahead, every albedo of the town is kept in one named block of the shader so that a second pass after the sky is one commit, and the Result lists that pass as owed.
- **It does not touch the plants** (work order 014) **or the sky** (011). It does not build labels or the telling on asking (012); if 012 is merged, its telling is one of the sign's parts (Choice 2), and if it is not, the sign is built without it and the Result says so.
- Read `docs/tasks/` for those orders as they stand. Their numbers and scopes were drafts when this was written.

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. Above all: a choice put to Chad is tried at every option and not only at the leaning; a cost from one run does not go on a chooser; a shader that may discard costs even when it discards nothing; every texture sample is taken before a branch on a varying; write no `- -` in WGSL; the views check is one Mac's.
- `docs/STANDARDS_AUDIT.md`: the summary and **§5 whole**. Its list of what the project lacks is this order's brief: "A visible sign, in the world, of which surfaces and forms are found, inferred or invented, that survives a photoreal finish"; "An answer to L-L1: Found shows restored elevations as found"; "Any test with viewers of whether they can still tell found from added once Found looks real (Seville 8.2)". It also quotes Seville 5.2 against an "idyllic image of the past with seemingly newly- constructed buildings", and Charter 2.3, that the choice of realism should rest on "an evaluation of the likely success of each approach in addressing each aim".
- `docs/DECISIONS.md`: the decisions in the table above. `docs/HISTORICAL_STANDARD.md`: the six laws, §3 (grades), §6 (the liberties table: A-L1 to A-L15 and L-L1 to L-L10) and §7.
- `docs/research/verification/T2.md` (§2 the table, §3 corrections, §4 gaps), `docs/research/verification/T2b.md` (§6, "What the build may use") and `docs/research/verification/T6.md` ("The colour palette" and "Gaps"). Build from the checks, never from the research reports beside them.
- `docs/town/README.md` (§3 where the evidence ends, §5 the rules, §6 liberties, §9 what was looked at and the known weaknesses) and `docs/layers/README.md` (§3 how the layers work, §4 liberties, §10 the dig).
- `docs/town/build-report.json` (which masses are excavated and which reconstructed) and `tools/town/town.json` (the town's data and its rules).
- `docs/tasks/004-layers-and-time.md` (Part B and its Result: how the layers and Found's plain tone were built and chosen) and `docs/tasks/009-order-of-the-dig.md` (its Result and Review: the dig's steps, and the eleven faults a reviewer found by asking what a viewer sees).
- `docs/ARCHITECTURE.md` §3, §4.1 and §12.
- The code named in the map below: `source/src/main.js`, `source/src/shaders.js`, `source/src/world.js`, `source/src/dev.js`, `source/template.html` (the about text `#x`, the menu's rows, the key list `#k`), `tools/town/build.mjs`, `tools/town/dig-check.mjs`, `tools/town/shot.mjs` and `tools/town/layers.mjs` (pictures and timings from `dev.html`).
- `checks/build.sh` and `checks/views.mjs`: you may not change either, nor `source/build.mjs`.

### How the town is drawn today, as mapped on 2026-12-11

A fork of the drafting session read the code for this order. **A map made by an agent is a claim: check each point against the code before relying on it, and write every difference in the Result.**

- **One mesh, one shader.** `buildTown` in `source/src/world.js` makes one mesh for the whole town, 32 bytes a corner (`vbTownL` in `source/src/main.js`): place; `uv` (metres along the wall, metres above the street); normal and the wall's height; `m` (four bytes: material, the house's own dice, flags, the free ground before the wall); `li` (the wall's length and the building's number). `W_TOWN` in `source/src/shaders.js` draws it; its function `shade` holds every material.
- **A material is one number a corner** (`m.x`). `shade` branches on ten values: 0, 2 and 6 are wall surfaces (rubble under an earth render, or dressed stone when the building's `stone` bits say so; 6 is plain earth), 1 is tuff ashlar, 3 a dark void, 4 planks, 5 the earth roof, 9 dark timber, 7 a red-brown, 8 a dark stone with a gloss, and any other value takes `flags`, the paving pattern. Which number is which thing is decided in `buildTown`: read it there and print the table in the record.
- **No material has a texture of its own.** Every surface is made from two reads of one shared detail texture (`d1`, `d2` from `tD`), a cell pattern (`vor`), the course pattern (`ashlar`) and hashes of the house's dice. Stones, joints and timbers have no relief beyond a bump on the normal, and that bump fades out with distance (`fine`, `mid`).
- **Every colour is a constant written in `shade`** (`tuff`, `hard`, `earth`, and a `vec3f` in each branch). The comment above `W_TOWN` says so: "EVERY COLOUR HERE IS A LIBERTY (A-L2)".
- **Found's plain tone is one line.** `alb = mix(g.pb.rgb, alb, i.fd.y)`: `g.pb.rgb` is the building tone (`TONEB` in `main.js`, D56's choice 1D) and `i.fd.y` is how far the building's colours have come (`shown`, from `hue` and the building's row of the table `tb`). The same `i.fd.y` switches off the bump and the gloss, and tints the light thrown back between walls (`g.pt.rgb`). So in Found the whole material is already worked out for each pixel and then mixed away: a real finish in Found adds no shader work by itself.
- **The shader already knows found from reconstructed, by two routes.** Bit 2 of `m.z` is "drawn from the excavated plan" (`exc` in `decodeTown`; packed by `tools/town/build.mjs`), and a building's layer is the first number of its row in `tb`. Bits 4 to 7 of `m.z` look unused. Nothing a corner carries says how high the found part of a wall goes, and nothing marks Imagined, which holds no building yet.
- **Key `L`** sets `g.mis.z`. In the town's shader it mixes everything that is not from the excavated plan 85% towards one pale grey and takes its bump away; in the ground's shader it draws the edge of the excavated walls (`mark`). It tells two states, not three.
- **The streets' paving is not in the town's mesh.** It is drawn by the ground's shader from the town's two plan textures (`tTown`, `tTown2`, written from `TB.map` and `TB.map2`), where Found's plain tone is `g.pt.rgb` with paved ground a fifth darker (L-L3). A real finish for paving in Found is therefore a change to the ground's shader, beside the land's own colours.
- **The per-frame block is full.** `struct G` has no free slot (the map read `m[80]` to `m[91]` in `render()` and `g.se` in the ground's shader). A value a candidate needs at run time must find a place, as work order 009's second year did in the town's table (`docs/ARCHITECTURE.md` §4.1).
- **Two pipelines, and they must stay two.** `pTown` (opaque, at rest) and `pTownF` (may discard, for the frames of a fade), with `pTownSh` and `pTownShF` for the shadow. A sign or a finish that discards at rest loses the graphics card's hidden-surface removal for the whole town (work order 003).
- **What the wave and the dig need kept:** `shown` and `visG`; the town's table with each building's layer, turn and window in the dig's steps; the triangles of what was found first in the mesh (`TB.nF`, drawn alone in Found); the collision grid and the lift to the roof; `tools/town/dig-check.mjs` passing unchanged.
- **Nothing in the released code lets a development file swap the town's shader.** `source/build.mjs` leaves `dev.js` and the `spike` files out of the released page; the map found no hook in `main.js` through which they could replace `pTown`. Part A says what to do about that.
- **Shadows and shade.** The town's shadow map is about 0.15 m a texel on High. A wall's share of sky is one value along its length (`m.w`, the free ground before the wall), which is the "flat street shade" of the town's record.

### The checked claims this order builds from

Read from the checks on 2026-12-11. **Read each row again, with its verdict and its correction, before building from it.** The grade is the check's.

| Material | Checked claims | What they give | What they do not give |
|---|---|---|---|
| Rubble walls | T2#65 (A), T2#67 (A), T2#43 (A), T2#69 (A) | Fieldstones and earth as the basic materials; timber frames in the walls, whose voids survive; at the West House's north-east corner, ashlar quoins and timbers at three levels; ignimbrite quoins | Any colour. **Whether the outer rubble walls were plastered, and in what colour** (T2 §4, "Walls") |
| Dressed stone | T2#68 (A), T2#20 (A), T2#24 (A for the masonry), T2#110 (B) | Off-white tuff ashlar frames to openings, string courses, ashlar fronts rarer; Xeste 3's east front in ignimbrite ashlar and its west part rubble; Xeste 4 in whitish tuff ashlar | Course heights, block sizes, tooling, any measured colour |
| Timber | T2#76 (A), T2#75 (A), T2#39 to T2#42 (A) | Which woods the charcoal shows for which use; one ceiling beam's length and thickness; the West House's door frame, threshold and the window beside it, with sizes as recorded | The look of any timber surface; sizes elsewhere (A-L6) |
| Roofs | T2#70 (A), T2#71 (A, with a discrepancy the check names), T2#72 (A), T2#73 (A) | Trunks, branches and rammed earth, pebbles on roofs; one preserved roof sloping 25% to a terracotta spout; U-shaped terracotta drains and parapets | Any colour; how general the slope was (A-L7) |
| Paving | T2#11 (A), T2#60 (A), T2#12 and T2#13 (as liberty A-L14 cites them) | Large flagstones on gradients; one cobbled side street; the covered drain | Slab sizes, stone, colour; the streets' own outlines (L-L10, O8) |
| Doors and windows | T2#39, T2#41, T2#42, T2#56, T2#58 (all A), T2#94 (A) | One door and its neighbours measured; large windows under 1 m above the street on some buildings; doors left shut | A door leaf's look; upper-floor windows (T2 §4, "Openings") |
| Plaster and pigment | T6#3 (A), T6#5 (A), T6#7 (A), T2#32 (A), T2#28 (A) | Lime plaster and earth ochres on painted walls inside; one room's white plaster; dressed-stone steps "plastered, painted red" at Xeste 3 and 4, in the check's words | **Nothing for an outside wall.** No measured colour of any surface: "Every RGB or linear value is a liberty" (the T6 check). The Anafi ochre values (T6#91) are grade C for raw ochre only |
| Condition | T2#11 (A), T2#93 (A), T2#94 (A) | Debris in streets after the earthquake; people returned and were clearing | How worn any surface was in the year shown |

Four things follow, and the order is built round them:

- **The materials are sourced and their look is not.** Every colour stays a liberty after this order. What changes is that each is tied to a named material, a named source of the stand-in (for example a modern stone of the same kind, with its region), and one row for each kind.
- **The outside of the rubble walls is the largest unsourced surface in the town,** and the checks leave it open. It is Choice 1.
- **Nothing gives the height a wall survives to, building by building** (O8). T2#86 (A) gives only the general case: "Most buildings keep ground floor and part of first; some reach second-floor paving". It is the one checked claim an answer to L-L1 can rest on, and it is Choice 3.
- **Wear is invented.** Seville 5.2 warns against a town that looks newly built; no claim says how worn Akrotiri's walls were. One liberty for wear, by kind (D62), with its degree a single parameter.

## You may change

- `source/src/` (the town's shader and the ground's where it draws the town's paving, the page's code, the development tools, and the generated town data)
- `source/template.html` (the two sentences named in Part B, the menu's text for key L if the sign changes what it shows, and nothing else)
- `tools/town/` (the build, only to pack a flag or a height the chosen answer needs; the picture tool and the timing tool, to reach the new states; a new script that prints the materials table)
- `index.html` (rebuilt from the source folder, never edited by hand)
- `docs/town/` and `docs/layers/` (the records)
- `.gitignore`

Everything else belongs to the integrator. If this work shows that one of those files is wrong, say so in the Result.

## What the lane owes

unghost's `~/Developer/agent-lab/unghost/docs/harness/CONTRACTS.md` §1.4 holds for this order. In short:

1. The deliverable is commits on the task branch. Uncommitted work is not done.
2. Never weaken a check or its input to make it pass.
3. Never bend the page to fit a check. If the order, a check and a rule cannot all be met, stop on that item and write it in the Result under **Spec conflict**.
4. A blank this order leaves is a question for the Result, not a thing to fill from memory. That holds above all for a colour, a material, a size or a source.
5. Write what got in the way in the Result under **Harness note**.
6. **The Result comes back in your final report; the integrator pastes it into this file.** The integrator merges and publishes. Your closing report does not tell Chad to merge anything or which page to judge: he asks the integrator.

## Build

Commit each part by itself. Stage by path, never `git add -A`.

### Part A: measure and choose, in the development build only

**Part A changes no byte of the released page.** After every commit of Part A, `cd source && npm run build` followed by `git diff --quiet main -- index.html` must find no difference, and `checks/build.sh` must print PASS.

- **Where the candidates live.** In the files the development build alone includes (`dev.js` and the `spike` files, as `source/build.mjs` lists them). The map found no hook for swapping the town's shader from there. If a candidate cannot be shown without a change to `main.js` or `shaders.js`, make the smallest change that leaves the built `index.html` byte for byte as it was. **If no such change exists, stop that candidate's live form:** show it instead from a second development page built by your own script under `tools/town/` into `.harness/`, and say so under **Spec conflict**. Do not change `source/build.mjs`.
- **The materials table.** Write a script under `tools/town/` that prints, for each material number the mesh uses: what it is, how many triangles carry it in Found and in Inferred, and the checked claims it rests on. Put its output in `docs/town/README.md`.
- **Candidate finishes.** For each material in the table above, a finish that aims at D62's look in code: relief that holds at arm's length and from the air, joints, courses, grain, the meeting of wall and street, and wear by kind. Each names its claims and its stand-in. No image is traced or sampled (D6, D11), the local reference photographs included.
- **Candidate signs and candidate answers to L-L1,** as "Choices for Chad" defines them. **Build every option, not only the leaning.**
- **Time every candidate** at views 7, 8 and 9 on High, Medium and Low, with the baseline taken in the same run, each set run twice; report the runs that disagree, and put no cost from a single run beside an option. The floor is the views check's: 55 frames a second at 60% resolution. A candidate under the floor on this Mac is shown as failed, not left out.
- **The evaluation** (Charter 2.3), one page in `docs/layers/README.md`: for each sign, what a viewer can tell at rest, on asking, in a still picture taken out of the page, and in a headset (D43); which of the audit's §5 points it answers and which it leaves. Say that it is an AI agent's reading and that no viewer has been tested (Seville 8.2).
- **The chooser,** then stop Part B's choices at their leanings and go on (see "Choices for Chad").

### Part B: build what was chosen

Read Chad's answer from the chooser's storage when the integrator says he has answered. **If no answer is there when Part A is done, build to the leanings, with each choice kept as one parameter, and say in the Result that the leanings were built.**

- **The finish, for the town in all layers.** The Found layer loses its plain tone for buildings (`g.pb`) and for paving. The dither, the wave, the dig's steps, the lift to the roof and the two pipelines stay as they are. At rest the town is drawn without discard.
- **What each colour and texture in Found rests on** (D62): a table in `docs/layers/README.md`, one row for each material shown in Found, with its claims, its grade, its stand-in and its liberty. A row with no claim says "no source".
- **The sign,** as chosen, in the town's shader and the ground's. Key `L` and the menu's switch must tell every state the layers have, Imagined included, though no building is in it yet.
- **The answer to L-L1,** as chosen.
- **The land in Found,** as chosen (Choice 4). If it is left plain, reword L-L3 to the land and the sea floor only.
- **Two sentences of the page become untrue and are replaced.** In `source/template.html` the about text says: "The three layers: Found shows only what was dug up, where it was found, with the land and those buildings whole and in one plain tone, because no colour is sourced and the height each wall survives to is not published; Inferred adds what the evidence points to, and Imagined, which will add what brings the place to life, holds nothing yet." It is about what each layer shows. Replace only the part about the plain tone and the whole buildings, with what is now true, including that no colour is sourced. The sentence after it, "Everything beyond the edge of the excavated walls (key L, or the switch above) is reconstruction by rule, to about 10 ha in all, and no colour of any wall, roof or paving is sourced.", stays unless the sign changes what key `L` does. Change no other sentence unless this order makes it untrue, and then report it. List every sentence added or changed in the Result, word for word.
- **`#diag`** gains a band for any new pass. If no pass is added, say so.
- **No allocation in a frame** (engine law 3). A change of layer never reloads, rebuilds or pauses the world (D31).
- **The liberties, rewritten for the integrator** in `docs/layers/README.md` §4 and `docs/town/README.md` §6: L-L1 (as answered), L-L3 (ended for the town, or reworded), L-L9 (the colours of what was found no longer arrive with the dig if Found is never plain: say what the change from Found to Inferred now does), A-L2 (split into one row for each material), A-L7, A-L8 and A-L14 where the finish touches them, and one new row each for wear and for the sign. The standard's table is the integrator's.

### Part C: the weaknesses the finish does not mend (may stop)

From `docs/town/README.md` §9. Take them in this order and stop at the first that will not fit; **if Part C stops, Parts A and B stand by themselves and the record lists what is left.**

1. **Walls repeat:** every window of a kind the same size, every door the same door (`buildTown` in `source/src/world.js`). Vary only inside what a claim or an existing liberty allows (A-L6), and add no object to the streets (A-L13 stands).
2. **Street shade is flat:** a wall's share of sky is one value along its length (`shade` in `source/src/shaders.js`).
3. **The town is small from far off** (views 1 and 3): what the town's shader in `source/src/shaders.js` does with distance, and nothing in the camera or the views.
4. **The excavated part looks sparser than the reconstruction round it,** and **the ridge is gentle at Xeste 4.** Both are the plan's and the land's, not the finish's. Do not change an outline, a height or the ground: write what would be needed and leave them.

### Choices for Chad: one small chooser, not a gallery

Four things are his. Build each as a parameter and put them on one page, **Thera Town 013**: each option named in plain words and defined in a sentence, with its cost only if two runs agree, a pick button on each option and a box for a note, stored with the page so that a session can read the answer (the collection `answers`, as Thera Dig 009 has it). **Choices 1 to 3 combine: show the picked combination live, as one street view and one view from the air, for every one of the 27 combinations, taken by script from the same two places.** Choice 4 is shown once, as a pair of stills at the leanings of the others, and the page says so.

| Choice | Options |
|---|---|
| **1. The outside of the rubble walls** (no source: T2 §4) | (a) **(leaning)** As liberty A-L2 has it today: fieldstone and earth under what is left of an earth render. (b) The render whole, the stone hardly showing. (c) Bare fieldstone and earth. Every one is a liberty; the leaning changes nothing the record says |
| **2. The sign of found, inferred and imagined** | (a) **(leaning)** On asking only: nothing in the picture at rest; key `L` and the menu show each state apart, and work order 012's telling answers where the viewer stands. (b) A line always on the ground: the edge of the excavated walls is drawn at rest, fine, in every layer above Found. (c) A constant fine difference in the surface of what is not found, seen close and gone from far off. **Say on the page:** the audit asks for a sign "in the world", which (a) is only while `L` is on; and (c) is against the sentence of D62 quoted above, which is the integrator's reading, so picking (c) amends D62 |
| **3. The answer to L-L1** | (a) Found stays whole and the page says so in words. (b) **(leaning)** By rule from T2#86: an excavated building's ground floor and the first floor's lower part are shown as found, and everything above carries the sign of what is inferred, in Found as in the layers above. One rule for every building, a liberty until the excavation's heights are in (O8). (c) In Found the excavated buildings are drawn only up to that height, open above. **(c) is shown in Part A and is not built by this order:** it changes the mesh, the shadows and the walker's lift, and needs an order of its own if he picks it |
| **4. The land and the sea floor in Found** | (a) **(leaning)** They take their real colours with the town, as D62's "every layer" reads; what those colours rest on is listed from the terrain's liberties. (b) They keep the plain tone until the land has an order of its own |

Build to the leanings. Do not ask Chad what he saw on his own devices, and do not wait for his answer to finish Part A.

### The record

- `docs/layers/README.md`: the evaluation, the table of what Found's colours rest on, the sign, the answer to L-L1, the liberties, the choices and Chad's answer or its absence, the measurements, and what was tested and who looked.
- `docs/town/README.md` and `docs/town/build-report.json`: the materials table, what changed in the town's data if anything, and §9 brought up to date, weakness by weakness.
- Both say: **no iPad and no phone has seen this finish,** and a first look on one comes before the next visual order builds on it (`LESSONS.md`, work order 005).

## Measure

Every time is this Mac's. Take the baseline in the same run, before any change.

- The frame rate at the nine views on High, Medium and Low: `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`.
- A change of layer and a play of the dig at views 7, 8 and 9, frame by frame, with `tools/town/layers.mjs`: the mean, the longest frame, and how many frames ran over 33 ms, before and after, at 3 seconds (D56, D69). Mark a missing measurement as missing.
- The page's size before and after (`cd source && npm run size`). It has no budget; report the figure.
- The JavaScript heap across twenty changes of layer, with the `heap` step of `tools/town/shot.mjs`.

## Known gaps

- **Every colour is still a liberty.** No measured colour of any outside surface at Akrotiri is in a checked claim. The T6 check names the papers that might give some; they were not opened.
- **The height each wall survives to is not known building by building** (O8). Whatever Choice 3 becomes is a rule and not a record.
- **The sign is judged by AI agents.** No viewer has been tested on whether found can be told from added (Seville 8.2), and no archaeologist has seen it.
- **The streets' own outlines are not sourced** (L-L10), so paving is finished as it is placed today.
- **Interiors, wall paintings, people, objects in the streets and earthquake damage** are not in this order. The town stays whole, shut and empty (A-L13).
- **Nobody but an AI agent will have looked at the pictures** when the order ends. Say so.
- **No phone and no iPad.** Every time is one Mac's, and the black sky of 2026-12-07 showed what that can hide.

## Done when

- After each commit of Part A, `git diff --quiet main -- index.html` finds no difference (or the **Spec conflict** says why a second development page was used).
- The materials script under `tools/town/` prints its table, and the table is in `docs/town/README.md`.
- The chooser page **Thera Town 013** exists with the four choices, every option built, the 27 combinations of the first three each with its two pictures, and its address is in the Result (`git log --oneline main..HEAD` shows the commit that records it in `docs/layers/README.md`).
- `node tools/town/dig-check.mjs` exits 0, and `node tools/town/build.mjs` writes the same `source/src/town-data.js` twice (compare with `shasum -a 256`).
- `checks/build.sh` prints PASS.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS on High, Medium and Low, and the pictures of the High run are published to the Thera Views artifact.
- `cd source && npm run build:dev` builds a `dev.html`, and `node tools/town/shot.mjs --nohud` has taken, from the same places, views 7, 8 and 9 and one view of the excavated part from the air, in Found and in Inferred, with and without key `L`, at midday, at golden hour and at night, saved under `.harness/views/` and named in the Result.
- A table in `docs/layers/README.md` gives, for the sign and key `L`: each state (Found, Inferred, a change of layer under way, a play of the dig under way, `L` on or off, on foot or flying, High or Low) against each way in (the key, the menu, by itself), and what the viewer sees in every cell.
- `docs/layers/README.md`, `docs/town/README.md` and `docs/town/build-report.json` are complete, and `git status` shows nothing uncommitted.
- Everything is committed on `task/013-the-town-made-real` (`git log --oneline main..HEAD`). Nothing is pushed or merged.
- The final report gives the Result: what was built part by part; the materials table; what each colour in Found rests on; every sentence of the page added or changed; every liberty with its number, rewritten or new; the measurements; which choices were built to a leaning and which to Chad's answer; any **Spec conflict** and **Harness note**; and who looked at what (`AGENTS.md` §6).

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

- The plants (work order 014), the sky and its light (011), labels and the telling on asking (012).
- The town's plan, its rules, its outlines and its buildings' heights. No mass is added, moved or given a new layer.
- Cutting the excavated buildings down in the mesh (Choice 3c), earthquake damage, and the town after 1628 BCE (D37).
- Interiors, wall paintings and any painted motif (D6).
- The land's own finish beyond the one switch of Choice 4, and the terrain's data.
- A link from the page to the repository or the standard. It is the integrator's to bring.
- Writing to anyone. The letter to the excavation is Chad's.

## Result
(To be filled in by the worker's report and the integrator.)

## Review
(To be filled in after the review by another maker's model, the integrator's check, and Chad's look.)
