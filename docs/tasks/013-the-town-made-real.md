# 013-the-town-made-real: the town's real finish in every layer, with the excavated edge drawn on the ground as the sign of what was found
**Status:** open · **Branch:** `task/013-the-town-made-real`

Written on 2026-12-11 by a session Chad asked for the next work orders. **Read by the integrator on 2026-12-17 and corrected from Chad's answers of that day: D78 governs it, with D71 (when it runs), D72 (who reviews), D73 (a chooser only where pictures decide), D74 (pausing) and O34 (the words of Found's menu line, Chad's).** Of the draft's four choices, three are decided by D78 and built as decided: the sign, the answer to liberty L-L1, and Found's land. **One is still open and visual: the outside of the rubble walls.** Part A puts it to Chad in a small chooser and stops; Part B builds his answer.

**When it runs.** By D71 it comes after 010 (the page measures itself), 011 (the sun, the moon and the stars) and 012 (how it is known), and before 014. **It is merged only after** 012's labels and link are merged, and after either a test with viewers or a decision of Chad's, recorded, that accepts the audit's gap (D78), and once Chad has worded Found's menu line (O34). The lane does none of those three things; it leaves the branch ready for them.

D62 (Chad, 2026-12-07) makes photorealism the aim of every layer. Its text: "Found keeps its plain tones (D56, liberty L-L3) until a work order gives it its real finish, and that order says what each colour and texture shown in Found rests on." The standards audit (`docs/STANDARDS_AUDIT.md` §5) lists five things the page lacks for that, and ends: "The order that builds the photoreal Found should settle these before it is merged, not after." This is that order, for the town. It settles the sign and L-L1 (D78); 012 brings the labels and the link; the test with viewers is the fifth, and D78 lets a recorded decision stand for it. It needs no new research: it builds from the checks of lanes T2, T2b and T6, and says plainly where they are silent.

It runs as **Lane 013** on Claude Fable 5.2 at effort high (D14, D72), and its branch is reviewed by another maker's model, Astra 6.3 at effort high (D72; unghost's `ROUTING.md` §4), before the integrator checks it.

**Pausing.** The lane follows "Pausing and resuming" in `docs/tasks/README.md` (D74). Its checkpoint file is `.harness/notes/013-checkpoint.md` in its worktree (git ignores `.harness/notes/`, so the file stays in the worktree). The stop after Part A is such a pause: the checkpoint says so, and the line that resumes the lane for Part B tells it to read the checkpoint first.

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
  "docs/known/",
  "tools/terrain/",
  "tools/plants/",
  "tools/known/",
  "tools/town/dig-check.mjs",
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
  "docs/layers/README.md",
  "docs/town/README.md",
  "docs/town/build-report.json",
  "docs/research/verification/T2.md",
  "docs/research/verification/T2b.md",
  "docs/research/verification/T6.md",
  "docs/tasks/004-layers-and-time.md",
  "docs/tasks/009-order-of-the-dig.md",
  "docs/tasks/010-the-page-measures-itself.md",
  "docs/tasks/012-how-it-is-known.md",
  "docs/tasks/014-plants-made-real.md",
  "docs/tasks/023-the-southern-cliff-and-the-ridge.md",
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

The town at Akrotiri is drawn today in colours chosen by eye over sourced materials, and in the Found layer the excavated buildings stand whole in one plain plaster tone (liberties A-L2, L-L1, L-L3). This order gives the town the finish D62 asks for, in every layer, and with it:

1. **A finish for each material of the town** (rubble walls and what covers them, dressed stone, timber, roofs, paving, doors and windows), each tied to its checked claims, with every colour and every kind of wear written down as a liberty where no claim carries it.
2. **The sign of what was found, decided (D78): the excavated edge drawn on the ground.** Today the plain tone of Found is the sign, and D62 takes it away. The edge of the excavated walls, which key `L` draws today, is drawn at rest, fine, on the ground in every layer above Found. It shows in a still picture and in a headset, and needs no plainer finish (D62 stands).
3. **Liberty L-L1 stays (D78).** Found shows the excavated buildings whole, and the page says so in words. The letter to the excavation asks how high each wall survives (O8). Found's menu line, "Only what was dug up, where it was found" (D38), gets words such as "drawn whole"; Chad words it (O34).
4. **Found's land takes a real finish for its soil and rock (D78); the grass and herb cover stays in Inferred.** Today the cover is drawn in every layer and hidden in Found only by the plain tone, which this order ends; so the cover must be made to show only from Inferred up, as liberty T-L16 and the standard's §6 say ("still bare of plants in the Found layer").
5. **An evaluation of the finish and the sign against the project's aim** (D42: understanding), which London Charter 2.3 asks for and which nobody has made. It is an AI agent's reading; it is not a test with viewers.

It is built in two parts, with a stop between them: **Part A measures, builds the candidates in the development build only, and puts the one open choice to Chad without changing the released page; then the lane stops. Part B builds the finish, the sign, Found's land and his answer.** Part C mends what is left of the town's known weaknesses and may stop.

**The evidence sets the limits.** A colour, a texture or a degree of wear that no checked claim gives is a liberty, written once for each kind of material (D62) and never passed off as found. Stopping a part short, with the reason written down, is a good result.

**Who will look at it.** The repository is part of Chad's portfolio, and he is writing to the excavation (D46, D66). The people who dug the site may open this page. A real-looking wall under the word "Found" is the thing they are most likely to judge.

## Decisions this order rests on

| | |
|---|---|
| D78 | **What was found is told from what was added by the excavated edge drawn on the ground.** That sign shows in a still picture and in a headset, and needs no plainer finish (D62 stands). **Liberty L-L1 stays:** Found shows the excavated buildings whole, and the letter asks the excavation how high each wall survives (O8). **Found's land** takes a real finish for its soil and rock, but the grass and herb cover stays in Inferred. **013 merges only after** 012's labels and link, and either a test with viewers or a recorded decision accepting the audit's gap. **Found's menu line** gets words such as "drawn whole"; Chad words it (O34) |
| O34 | The words of Found's menu line, open until Chad words them, before this order is merged |
| D71 | The builds run one at a time: 010, 011, 012, 013, 014 (Parts A and B), 022, 017, 015, the painted plants, 018's year control, 023 |
| D72, D14 | Fable 5.2 at effort high builds; Astra 6.3 at effort high reviews (amends D68, which named Astra 6.2 for 009 only) |
| D73 | A chooser page is built only where pictures decide. Here only the outside of the rubble walls is left |
| D74 | Every lane can be paused and resumed without loss (`docs/tasks/README.md`, "Pausing and resuming") |
| D31, D38 | Three cumulative layers: Found, Inferred, Imagined. A change of layer never reloads, rebuilds or pauses the world. D38 gave Found's menu line |
| D41, D56 | A layer fades as a per-pixel dither; the wave crosses the town in 3 seconds; a viewer standing where a house appears is lifted to its roof. D56 also chose "plaster on stone" as Found's plain tone, which this order ends |
| D62 | Photorealism in every layer and no size budget. "A less certain layer is not given a plainer finish to mark it; what was found is told from what was added by the layers themselves, the notice and the liberties table": the decision's own text says that sentence is the integrator's reading and not Chad's words. "Found keeps its plain tones (D56, liberty L-L3) until a work order gives it its real finish, and that order says what each colour and texture shown in Found rests on." One liberty for each kind of thing or material, none for a single crack or stain. One page, everything in code, no image files |
| D19 | The town is shown whole and thriving: "Nothing of the last weeks is shown: no earthquake damage, rubble or repairs" |
| D44, D49, D69, D70 | The dig's years: Found appears in the order of the excavation, a play takes 3 seconds, and a street's paving comes with the nearest found building (L-L10). All of it stays as built |
| D25, D42, D77 | The world must be able to answer "how do we know?" where the viewer stands. The card that answers when asked is work order 012's (D77); this order supplies the sign in the picture |
| D40 | The London Charter and the Seville Principles are the field's standards. `docs/STANDARDS_AUDIT.md` §5 is the reading of them this order answers |
| D43 | Keep the door open for a headset: no sign may depend on a flat screen in a way the record does not name |
| O-new (one) | **(leaning)** The outside of the rubble walls: "Choices for Chad". The integrator numbers it |

## Where this order stands among the others

- **It follows work order 010, the page measures itself** (D71; the integrator's advice on O31, "a reading on a device first, then a short measuring order before the realism work"). 010's table of what each pass of a frame costs on this Mac, `docs/measure/README.md`, is this order's budget: read it before Part A. **If 010 is not merged when this lane starts,** there is no agreed share of the frame for the town: the limit is then the views floor on this Mac, measured by Part A on all three levels, and the record says that no share was set.
- **It follows work order 011, the sun, the moon and the stars** (D71, D76). The sky lights every material, so a colour judged under today's sky is judged twice. The air is an order of its own after 011, work order 026 (D76), and comes later than this one: say in the record which sky and which air every picture was taken under. **If 011 is not merged into `main` when this lane starts:** Part A is carried out all the same, and its record says in its first line which sky the candidates were judged under. Part B is not begun until 011 is merged or the integrator writes into this order that it may go ahead; if it goes ahead, every albedo of the town is kept in one named block of the shader so that a second pass after the sky is one commit, and the Result lists that pass as owed.
- **It follows work order 012, how it is known** (D71), and is not merged until 012's labels and link are (D78). It does not change 012's card, its records or its tool.
- **Work order 014 (plants made real) follows it** and builds on what this order does to the ground's shader, the About text and `docs/layers/`. Leave the grass and herb cover's look as it is; change only which layers it shows in.
- **Work order 023 (the southern cliff and the ridge) owns the ridge at Xeste 4.** Part C does not touch it.
- **The sentence about Imagined** in the About text ("Imagined, which will add what brings the place to life, holds nothing yet") is order 027's to replace (the painted plants) (D71, D79). Leave it.
- Read `docs/tasks/` for those orders as they stand.

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. Above all: a choice put to Chad is tried at every option and not only at the leaning; a cost from one run does not go on a chooser; a shader that may discard costs even when it discards nothing; every texture sample is taken before a branch on a varying; write no `- -` in WGSL; the views check is one Mac's.
- `docs/tasks/README.md`, "Pausing and resuming" (D74).
- `docs/STANDARDS_AUDIT.md`: the summary and **§5 whole**. Its list of what the project lacks: "A visible sign, in the world, of which surfaces and forms are found, inferred or invented, that survives a photoreal finish"; "Labels and 'how do we know?' (D25)"; "A link from the page to the records"; "Any test with viewers of whether they can still tell found from added once Found looks real (Seville 8.2)"; "An answer to L-L1: Found shows restored elevations as found". It also quotes Seville 5.2 against an "idyllic image of the past with seemingly newly- constructed buildings", and Charter 2.3, that the choice of realism should rest on "an evaluation of the likely success of each approach in addressing each aim".
- `docs/DECISIONS.md`: the decisions in the table above. `docs/HISTORICAL_STANDARD.md`: the six laws, §3 (grades), §6 (the liberties table: A-L1 to A-L15, L-L1 to L-L10 and T-L16) and §7.
- `docs/research/verification/T2.md` (§2 the table, §3 corrections, §4 gaps), `docs/research/verification/T2b.md` (§6, "What the build may use") and `docs/research/verification/T6.md` ("The colour palette" and "Gaps"). Build from the checks, never from the research reports beside them.
- `docs/town/README.md` (§3 where the evidence ends, §5 the rules, among them "The moment", §6 liberties, §9 what was looked at and the known weaknesses) and `docs/layers/README.md` (§3 how the layers work, §4 liberties, §10 the dig).
- `docs/town/build-report.json` (which masses are excavated and which reconstructed) and `tools/town/town.json` (the town's data and its rules).
- `docs/tasks/004-layers-and-time.md` (Part B and its Result: how the layers and Found's plain tone were built and chosen) and `docs/tasks/009-order-of-the-dig.md` (its Result and Review: the dig's steps, and the eleven faults a reviewer found by asking what a viewer sees).
- `docs/tasks/010-the-page-measures-itself.md` (what its table holds), `docs/tasks/012-how-it-is-known.md` (the card and the link this order waits for), `docs/tasks/014-plants-made-real.md` (what it takes from this order's ground) and `docs/tasks/023-the-southern-cliff-and-the-ridge.md` (the ridge at Xeste 4).
- `docs/ARCHITECTURE.md` §3, §4.1 and §12.
- The code named in the map below: `source/src/main.js`, `source/src/shaders.js`, `source/src/world.js`, `source/src/dev.js`, `source/template.html` (the About text `#x`, the menu's rows `#r` and `#v`, the key list `#k`), `tools/town/build.mjs`, `tools/town/dig-check.mjs`, `tools/town/shot.mjs` and `tools/town/layers.mjs` (pictures and timings from `dev.html`).
- `source/build.mjs`: what the development build alone includes, and its fixed `FILES` list (line 17). **Add no new file to `source/src/`:** it would not be bundled unless named in that list, and this order may not change it. `checks/build.sh` and `checks/views.mjs`: you may not change either.

### How the town is drawn today, as mapped on 2026-12-11

A fork of the drafting session read the code for this order; the integrator added one point on 2026-12-17. **A map made by an agent is a claim: check each point against the code before relying on it, and write every difference in the Result.**

- **One mesh, one shader.** `buildTown` in `source/src/world.js` makes one mesh for the whole town, 32 bytes a corner (`vbTownL` in `source/src/main.js`): place; `uv` (metres along the wall, metres above the street); normal and the wall's height; `m` (four bytes: material, the house's own dice, flags, the free ground before the wall); `li` (the wall's length and the building's number). `W_TOWN` in `source/src/shaders.js` draws it; its function `shade` holds every material.
- **A material is one number a corner** (`m.x`). `shade` branches on ten values: 0, 2 and 6 are wall surfaces (rubble under an earth render, or dressed stone when the building's `stone` bits say so; 6 is plain earth), 1 is tuff ashlar, 3 a dark void, 4 planks, 5 the earth roof, 9 dark timber, 7 a red-brown, 8 a dark stone with a gloss, and any other value takes `flags`, the paving pattern. Which number is which thing is decided in `buildTown`: read it there and print the table in the record.
- **No material has a texture of its own.** Every surface is made from two reads of one shared detail texture (`d1`, `d2` from `tD`), a cell pattern (`vor`), the course pattern (`ashlar`) and hashes of the house's dice. Stones, joints and timbers have no relief beyond a bump on the normal, and that bump fades out with distance (`fine`, `mid`).
- **Every colour is a constant written in `shade`** (`tuff`, `hard`, `earth`, and a `vec3f` in each branch). The comment above `W_TOWN` says so: "EVERY COLOUR HERE IS A LIBERTY (A-L2)".
- **Found's plain tone is one line.** `alb = mix(g.pb.rgb, alb, i.fd.y)`: `g.pb.rgb` is the building tone (`TONEB` in `main.js`, D56's choice 1D) and `i.fd.y` is how far the building's colours have come (`shown`, from `hue` and the building's row of the table `tb`). The same `i.fd.y` switches off the bump and the gloss, and tints the light thrown back between walls (`g.pt.rgb`). So in Found the whole material is already worked out for each pixel and then mixed away: a real finish in Found adds no shader work by itself.
- **The shader already knows found from reconstructed, by two routes.** Bit 2 of `m.z` is "drawn from the excavated plan" (`exc` in `decodeTown`; packed by `tools/town/build.mjs`), and a building's layer is the first number of its row in `tb`. Bits 4 to 7 of `m.z` look unused. Nothing a corner carries says how high the found part of a wall goes, and nothing marks Imagined, which holds no building yet.
- **Key `L`** sets `g.mis.z`. In the town's shader it mixes everything that is not from the excavated plan 85% towards one pale grey and takes its bump away; in the ground's shader it draws the edge of the excavated walls (`mark`). It tells two states, not three. **The sign D78 chose is that edge, drawn at rest.**
- **The streets' paving is not in the town's mesh.** It is drawn by the ground's shader from the town's two plan textures (`tTown`, `tTown2`, written from `TB.map` and `TB.map2`), where Found's plain tone is `g.pt.rgb` with paved ground a fifth darker (L-L3). A real finish for paving in Found is therefore a change to the ground's shader, beside the land's own colours.
- **The grass and herb cover is drawn in every layer** (the integrator's reading of 2026-12-17). In the ground's shader, the block under the comment "Grasses and annual herbs, the ground's own year" (near line 579 of `source/src/shaders.js`) mixes `herb` into `earth` by `hm`, which does not depend on the layer; the fields after it do (`hu`, "All of it belongs to the Inferred layer"). In Found the cover is hidden only by the plain tone. When the plain tone goes, the cover must be tied to the Inferred layer by the same visibility the fields use, and take its turn in the wave.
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
| Doors and windows | T2#39, T2#41, T2#42, T2#56, T2#58 (all A) | One door and its neighbours measured; large windows under 1 m above the street on some buildings | A door leaf's look; upper-floor windows (T2 §4, "Openings"); whether doors stood open or shut in 1628 BCE |
| Plaster and pigment | T6#3 (A), T6#5 (A), T6#7 (A), T2#32 (A), T2#28 (A) | Lime plaster and earth ochres on painted walls inside; one room's white plaster; dressed-stone steps "plastered, painted red" at Xeste 3 and 4, in the check's words | **Nothing for an outside wall.** No measured colour of any surface: "Every RGB or linear value is a liberty" (the T6 check). The Anafi ochre values (T6#91) are grade C for raw ochre only |
| Condition | none this order may use | T2#93 to T2#96 (debris in the streets after the earthquake, clearing, doors left shut) belong to the last weeks and are left out by D19 (`docs/town/README.md` §5, "The moment") | How worn any surface was in 1628 BCE |

Four things follow, and the order is built round them:

- **The materials are sourced and their look is not.** Every colour stays a liberty after this order. What changes is that each is tied to a named material and its checked claims, and to the kind of modern material it stands in for, named only as the checks name the material (fieldstone, tuff, ignimbrite, timber, earth). **This order does no research:** a stand-in that a checked claim does not name is a liberty that says so, and the Result lists it.
- **The outside of the rubble walls is the largest unsourced surface in the town,** and the checks leave it open. It is the one choice left for Chad.
- **Nothing gives the height a wall survives to, building by building** (O8). L-L1 stays (D78): Found shows the excavated buildings whole, and says so.
- **Wear is invented.** Seville 5.2 warns against a town that looks newly built; no claim says how worn Akrotiri's walls were in 1628 BCE, and the last weeks' damage is left out (D19). One liberty for wear, by kind (D62), with its degree a single parameter.

## You may change

- `source/src/` (the town's shader, and the ground's where it draws the town's paving, Found's land and the excavated edge; the page's code; the development tools; the generated town data). No new file.
- `source/template.html` (the sentences named in Part B, the menu's text for key L if the sign changes what the switch does, and nothing else. Found's menu line is changed only to Chad's words of O34)
- `tools/town/` (the build, only to pack a flag the sign needs; the picture tool and the timing tool, to reach the new states; a new script that prints the materials table). The dig's check in it is not yours: it must pass unchanged.
- `index.html` (rebuilt from the source folder, never edited by hand)
- `docs/town/` and `docs/layers/` (the records, and the chooser's source)
- `.gitignore`

Everything else belongs to the integrator. If this work shows that one of those files is wrong, say so in the Result.

## What the lane owes

unghost's `~/Developer/agent-lab/unghost/docs/harness/CONTRACTS.md` §1.4 holds for this order. In short:

1. The deliverable is commits on the task branch. Uncommitted work is not done.
2. Never weaken a check or its input to make it pass.
3. Never bend the page to fit a check. If the order, a check and a rule cannot all be met, stop on that item and write it in the Result under **Spec conflict**.
4. A blank this order leaves is a question for the Result, not a thing to fill from memory. That holds above all for a colour, a material, a size or a source.
5. Write what got in the way in the Result under **Harness note**.
6. **The Result comes back in your final report; the integrator pastes it into this file.** A lane never merges into `main` and never pushes. The integrator checks the branch; Chad merges and pushes (`AGENTS.md` §3). Your closing report does not tell Chad to merge anything or which page to judge: he asks the integrator.
7. Do not ask Chad what he saw on his own devices.
8. Follow "Pausing and resuming" in `docs/tasks/README.md` (D74), with the checkpoint file named at the top of this order.

## Build

Commit each part by itself. Stage by path, never `git add -A`.

### Part A: measure, build the candidates, and put the one open choice to Chad, in the development build only

**Part A changes no byte of the released page.** After every commit of Part A, `cd source && npm run build` followed by `git diff --quiet main -- index.html` must find no difference, and `checks/build.sh` must print PASS.

- **Where the candidates live.** In the files the development build alone includes (`dev.js` and the `spike` files, as `source/build.mjs` lists them). The map found no hook for swapping the town's shader from there. If a candidate cannot be shown without a change to `main.js` or `shaders.js`, make the smallest change that leaves the built `index.html` byte for byte as it was. **If no such change exists, stop that candidate's live form:** show it instead from a second development page built by your own script under `tools/town/` into `.harness/`, and say so under **Spec conflict**. Do not change `source/build.mjs`.
- **The materials table.** Write a script under `tools/town/` that prints, for each material number the mesh uses: what it is, how many triangles carry it in Found and in Inferred, and the checked claims it rests on. Put its output in `docs/town/README.md`.
- **Candidate finishes.** For each material in the table above, a finish that aims at D62's look in code: relief that holds at arm's length and from the air, joints, courses, grain, the meeting of wall and street, and wear by kind. Each names its claims and its stand-in. No image is traced or sampled (D6, D11), the local reference photographs included.
- **The sign, as decided (D78):** the edge of the excavated walls drawn on the ground at rest, fine, in every layer above Found, beside the candidate finishes. Its width, its tone and how it meets a wall are parameters and together one liberty; set them so that the line reads from the street and from the air and is not taken for a feature of the ground. Show it in the chooser's pictures, not as a choice.
- **Found's land, as decided (D78):** a real finish for soil and rock in Found, with the grass and herb cover tied to Inferred (see the map). D78 does not name the sea floor: say what Found shows there, and why.
- **The three options of the open choice** (below). Build every option, not only the leaning.
- **Time every candidate** at views 7, 8 and 9 on High, Medium and Low, with the baseline taken in the same run, each set run twice; report the runs that disagree, and put no cost from a single run beside an option. The floor is the views check's: 55 frames a second at 60% resolution, inside the budget 010 set where it is merged. A candidate under the floor on this Mac is shown as failed, not left out.
- **The evaluation** (Charter 2.3), one page in `docs/layers/README.md`: for the decided sign, with the finish, what a viewer can tell at rest, on asking (work order 012's card), in a still picture taken out of the page, and in a headset (D43); which of the audit's five §5 points it answers and which it leaves. Say that it is an AI agent's reading and that no viewer has been tested (Seville 8.2). End it with the question a test with viewers would put, in a sentence, so that the integrator can either arrange one or put a decision accepting the gap to Chad (D78).
- **The chooser** (below). **Then stop.** Write the checkpoint (D74): Part A done, the chooser's address, and that Part B waits for Chad's answer. The integrator tells the lane when he has answered.

### Part B: build the finish, the sign, Found's land and his answer

Begin only when the integrator has said Chad has answered the open choice, and read the answer from the chooser's storage. If 011 is not merged, see "Where this order stands".

- **The finish, for the town in all layers.** The Found layer loses its plain tone for buildings (`g.pb`) and for paving. The outside of the rubble walls is built to Chad's answer. The dither, the wave, the dig's steps, the lift to the roof and the two pipelines stay as they are. At rest the town is drawn without discard.
- **What each colour and texture in Found rests on** (D62): a table in `docs/layers/README.md`, one row for each material shown in Found, with its claims, its grade, its stand-in and its liberty. A row with no claim says "no source".
- **The sign (D78),** in the ground's shader: the excavated edge at rest in every layer above Found. Key `L` and the menu's switch still tell what they tell today (the rule-built town shown apart); say in the record what each now adds to the sign at rest, and make them tell every state the layers have, Imagined included, though no building is in it yet.
- **L-L1 stays (D78):** Found shows the excavated buildings whole, and the page says so in the About text (below).
- **Found's land (D78):** a real finish for its soil and rock; the grass and herb cover only from Inferred up, in the wave as the fields are. Change nothing of the cover's own look: that is work order 014's.
- **Found's menu line** (`#r`, "Only what was dug up, where it was found", D38): **do not word it.** Chad words it (O34). If the integrator has written his words into this order, or gives them to the lane, put them in exactly; otherwise leave the line, and say in the Result that it is owed before merge.
- **The About text.** Three passages of `#x` become untrue and are replaced; quote each in the Result, before and after.
  1. "The three layers: Found shows only what was dug up, where it was found, with the land and those buildings whole and in one plain tone, because no colour is sourced and the height each wall survives to is not published; Inferred adds what the evidence points to, and Imagined, which will add what brings the place to life, holds nothing yet." Replace only the part about the plain tone and the whole buildings, with what is now true: that the excavated buildings are drawn whole (L-L1), that the height each wall survives to is not published, that no colour is sourced, and that the edge of the excavated walls is drawn on the ground. Where it repeats Found's menu line, use Chad's words of O34 when they are given, and mark the sentence as waiting for them until then. **Leave "Imagined, which will add what brings the place to life, holds nothing yet"** as it is: order 027 (the painted plants) replaces it.
  2. "A change of layer spreads outward from the excavated centre, for what is inferred and for the land, as a way of showing; what was found takes its colours in the order of the excavation." Its last clause is untrue once Found is never plain: say what the change from Found to Inferred now does to what was found (L-L9 below).
  3. "Everything beyond the edge of the excavated walls (key L, or the switch above) is reconstruction by rule, to about 10 ha in all, and no colour of any wall, roof or paving is sourced." Change it only as far as the edge drawn at rest, and what key `L` now adds, make it untrue.
  Change no other sentence unless this order makes it untrue, and then report it. List every sentence added or changed in the Result, word for word.
- **`#diag`** gains a band for any new pass. If no pass is added, say so.
- **No allocation in a frame** (engine law 3). A change of layer never reloads, rebuilds or pauses the world (D31).
- **The liberties, rewritten for the integrator** in `docs/layers/README.md` §4 and `docs/town/README.md` §6: L-L1 (stays, with its reason brought up to date), L-L3 (ended, or reworded for whatever stays plain), L-L9 (the colours of what was found no longer arrive with the dig if Found is never plain: say what the change from Found to Inferred now does), A-L2 (split into one row for each material), A-L7, A-L8 and A-L14 where the finish touches them, and one new row each for wear and for the sign's look. The standard's table is the integrator's.

### Part C: the weaknesses the finish does not mend (may stop)

From `docs/town/README.md` §9. Take them in this order and stop at the first that will not fit; **if Part C stops, Parts A and B stand by themselves and the record lists what is left.**

1. **Walls repeat:** every window of a kind the same size, every door the same door (`buildTown` in `source/src/world.js`). Vary only inside what a claim or an existing liberty allows (A-L6), and add no object to the streets (A-L13 stands).
2. **Street shade is flat:** a wall's share of sky is one value along its length (`shade` in `source/src/shaders.js`).
3. **The town is small from far off** (views 1 and 3): what the town's shader in `source/src/shaders.js` does with distance, and nothing in the camera or the views.
4. **The excavated part looks sparser than the reconstruction round it.** It is the plan's, not the finish's: do not change an outline, a height or the ground; write what would be needed and leave it. **The gentle ridge at Xeste 4 is work order 023's:** leave it.

### Choices for Chad: one choice, in a small chooser

D78 decided the sign, the answer to L-L1 and Found's land, and Chad answered them in words; under D73 they are not put to him again. **One choice is left, and it is visual.** Build it as a parameter and put it on one page, **Thera Town 013**, its source in `docs/layers/`: the choice named in plain words and defined in a sentence; each option with a street view and a view from the air, taken by script from the same two places, at the decided sign and Found's decided land, on High; its cost only if two runs agree; a pick button on each option and a box for a note, stored with the page so that a session can read the answer (the collection `answers`, as Thera Dig 009 has it). Six pictures in all. The page says that the sign is decided and is shown, not offered; his note may say anything of it.

| Choice | Options |
|---|---|
| **O-new: The outside of the rubble walls** (no source: T2 §4) | (a) **(leaning)** As liberty A-L2 has it today: fieldstone and earth under what is left of an earth render. (b) The render whole, the stone hardly showing. (c) Bare fieldstone and earth. Every one is a liberty; the leaning changes nothing the record says |

Do not ask Chad what he saw on his own devices. A session is not woken by the page: Chad tells the integrator he has answered.

### The record

- `docs/layers/README.md`: the evaluation, the table of what Found's colours rest on, the sign, L-L1, Found's land, the liberties, the choice and Chad's answer, the measurements, and what was tested and who looked.
- `docs/town/README.md` and `docs/town/build-report.json`: the materials table, what changed in the town's data if anything, and §9 brought up to date, weakness by weakness.
- Both say: **no iPad and no phone has seen this finish,** and a first look on one comes before the next visual order builds on it (`LESSONS.md`, work order 005).

## Measure

Every time is this Mac's. Take the baseline in the same run, before any change.

- The frame rate at the nine views on High, Medium and Low: `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60 --level high`, then the same with `--level medium` and `--level low`.
- A change of layer and a play of the dig at views 7, 8 and 9, frame by frame, with `tools/town/layers.mjs`: the mean, the longest frame, and how many frames ran over 33 ms, before and after, at 3 seconds (D56, D69). Mark a missing measurement as missing.
- Where 010 is merged, each figure against the share of its table that is the town's and the ground's.
- The page's size before and after (`cd source && npm run size`). It has no budget; report the figure.
- The JavaScript heap across twenty changes of layer, with the `heap` step of `tools/town/shot.mjs`.

## Known gaps

- **Every colour is still a liberty.** No measured colour of any outside surface at Akrotiri is in a checked claim. The T6 check names the papers that might give some; they were not opened.
- **The height each wall survives to is not known building by building** (O8). L-L1 stays until the excavation answers.
- **The sign is judged by AI agents.** No viewer has been tested on whether found can be told from added (Seville 8.2), and no archaeologist has seen it. D78 makes a test with viewers, or a recorded decision accepting the gap, a condition of merge.
- **The streets' own outlines are not sourced** (L-L10), so paving is finished as it is placed today.
- **Interiors, wall paintings, people, objects in the streets and earthquake damage** are not in this order. The town stays whole, shut and empty (A-L13, D19).
- **Nobody but an AI agent will have looked at the pictures** when the order ends. Say so.
- **No phone and no iPad.** Every time is one Mac's, and the black sky of 2026-12-07 showed what that can hide.

## Done when

Part A:

- After each commit of Part A, `git diff --quiet main -- index.html` finds no difference (or the **Spec conflict** says why a second development page was used).
- The materials script under `tools/town/` prints its table, and the table is in `docs/town/README.md` (`git log --oneline main..HEAD -- docs/town/`).
- The chooser page **Thera Town 013** exists with the one choice, its three options built, and its six pictures, and its address is recorded in `docs/layers/README.md` (`git log --oneline main..HEAD -- docs/layers/` shows the commit).
- `.harness/notes/013-checkpoint.md` says Part A is done and Part B waits for Chad's answer, and `git status` shows nothing uncommitted.

Part B and the whole order:

- `node tools/town/dig-check.mjs` exits 0 unchanged (`git diff main -- tools/town/dig-check.mjs` is empty), and `node tools/town/build.mjs` writes the same `source/src/town-data.js` twice (compare with `shasum -a 256`).
- `checks/build.sh` prints PASS.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS with `--level high`, `--level medium` and `--level low`, and the pictures of the High run are published to the Thera Views artifact.
- `cd source && npm run build:dev` builds a `dev.html`, and `node tools/town/shot.mjs --nohud` has taken, from the same places, views 7, 8 and 9 and one view of the excavated part from the air, in Found and in Inferred, with and without key `L`, at midday, at golden hour and at night, saved under `.harness/views/` and named in the Result.
- In those pictures, Found shows no grass or herb cover and Inferred does; say which pictures show it (`node tools/town/shot.mjs`).
- A table in `docs/layers/README.md` gives, for the sign and key `L`: each state (Found, Inferred, a change of layer under way, a play of the dig under way, `L` on or off, on foot or flying, High or Low) against each way in (the key, the menu, at rest), and what the viewer sees in every cell, filled from scripted runs of `node tools/town/shot.mjs`.
- `docs/layers/README.md`, `docs/town/README.md` and `docs/town/build-report.json` are complete, and `git status` shows nothing uncommitted.
- Everything is committed on `task/013-the-town-made-real` (`git log --oneline main..HEAD`). Nothing is pushed or merged.
- The final report gives the Result: what was built part by part; the materials table; what each colour in Found rests on; every sentence of the page added or changed, and Found's menu line as owed or as put in from Chad's words; every liberty with its number, rewritten or new; the measurements; Chad's answer to the open choice; the evaluation's closing question; any **Spec conflict** and **Harness note**; and who looked at what (`AGENTS.md` §6). The integrator pastes it into this file (`git diff main -- docs/tasks/` is empty on the branch).

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

- The plants and the grass and herb cover's own look (work order 014), the sky and its light (011, and the air, 026), labels, the link and the card (012).
- The town's plan, its rules, its outlines and its buildings' heights. No mass is added, moved or given a new layer.
- Cutting the excavated buildings down in the mesh, earthquake damage, and the town after 1628 BCE (D19, D37, D83).
- Interiors, wall paintings and any painted motif (D6).
- The land's shape and the terrain's data; the ridge at Xeste 4 (023).
- The sentence about Imagined in the About text (order 027, the painted plants).
- The words of Found's menu line (O34, Chad's).
- A test with viewers, and the decision that may stand for it (D78): the integrator's and Chad's.
- Writing to anyone. The letter to the excavation is Chad's.

## Result
(To be filled in by the worker's report and the integrator.)

## Review
(To be filled in after the review by another maker's model, the integrator's check, and Chad's look.)
