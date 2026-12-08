# 005-plants-and-ground: what grew on Thera, through the year
**Status:** merged · **Branch:** `task/005-plants-and-ground`

Written on 2026-11-21 by the integrator, when the last of the three plant lanes had been checked. Three questions about it were open (O27), and the order is written to their leanings, marked **(leaning)** below. **Chad accepted all three as written on 2026-12-07 (D60)**, so each leaning below is a decision.

```harness-spec
{
 "spec_version": 1,
 "id": "005-plants-and-ground",
 "family": "code",
 "task_type": "procedural-world",
 "status": "merged",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/005-plants-and-ground",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "source/build.mjs",
  "source/package.json",
  "source/package-lock.json",
  "tools/plants/",
  "docs/plants/",
  ".gitignore"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/layers/",
  "docs/opening-page/",
  "docs/terrain/",
  "docs/town/",
  "tools/terrain/",
  "tools/town/",
  "docs/ARCHITECTURE.md",
  "docs/DECISIONS.md",
  "docs/HISTORICAL_STANDARD.md",
  "docs/WORLD_CLOCK.md",
  "README.md",
  "AGENTS.md",
  "CLAUDE.md",
  "GEMINI.md",
  "HANDOFF.md",
  "LESSONS.md",
  "LICENSE",
  "akrotiri-frescoes-sources/",
  ".harness/project.json"
 ],
 "read_first": [
  "AGENTS.md",
  "HANDOFF.md",
  "LESSONS.md",
  "docs/ARCHITECTURE.md",
  "docs/spike/003-measurements.md",
  "docs/DECISIONS.md",
  "docs/HISTORICAL_STANDARD.md",
  "docs/layers/README.md",
  "docs/opening-page/README.md",
  "docs/research/verification/T3.md",
  "docs/research/verification/T3b.md",
  "docs/research/verification/T3c_Claude.md",
  "docs/research/verification/T3c.md",
  "docs/research/verification/T3d.md",
  "docs/research/claude/T3c_Claude.md",
  "tools/plants/plants.json",
  "tools/plants/NOTES.md",
  "docs/research/verification/008-plant-data.md",
  "source/build.mjs",
  "source/template.html",
  "source/src/world.js",
  "source/src/shaders.js",
  "source/src/main.js",
  "source/src/spike-place.js",
  "tools/town/shot.mjs",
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

The island stops being bare. Its ground, its fields and its plants are built from what was found on Thera, and they change through the year as the date is moved.

Three parts, built in this order and committed apart, so that one can be kept if another has to wait:

- **Part A, the ground:** soil, bare rock, and the yearly greening and drying of grass and herbs.
- **Part B, the fields and the trees:** tilled ground and crops near the town and near Fira, and the tree crops and wild trees.
- **Part C, the scrub:** the low shrubs and herbs of the slopes.

A fourth part is offered and may be left out: **Part D, the painted plants**, which would give the Imagined layer its first content.

**The hard requirement is honesty about what is known.** Almost nothing here was measured on a Bronze Age plant. Every size, colour and month is a living plant in today's climate, and where things grew is not recorded anywhere. So each plant and each rule carries its claim and its grade, or is written down as a liberty, and the page's notice says so in plain words.

## Decisions this order rests on

| | |
|---|---|
| D11, D17, D48 | One self-contained page, nothing loaded at run time, 256 kB. The page is 180,717 bytes since work order 007 (`wc -c index.html`, 2026-12-07) |
| D14, D39 | Build work runs on Claude Fable 5.2, effort high, in its own session and worktree. This is the plant order D39 names |
| D26 | Art never places a plant on the island by itself: Theran art is grade B for Thera, and art from elsewhere is grade C |
| D31, D38 | The three layers. A thing's layer follows from the grade or liberty it carries (`docs/HISTORICAL_STANDARD.md` §7) |
| D33 | What grows is built with its yearly cycle, and the date the viewer moves drives it |
| D36 | The world opens in late May of 1628 BCE |
| D42, D43, D46 | The work is for people at the real site, in a headset later, and is to be shown to the excavation's archaeologists. Everything a viewer sees must be fit for them to read |
| D60 (was O27) | Which plants are built, the vines as low bushes, and the painted plants last: settled as written (Chad, 2026-12-07). How thick the cover is, how dry late May looks and whether a tree stops a walker: "Choices for Chad" below |

## Read first
- `AGENTS.md`: the rulebook. Engine law 3 (no per-frame JavaScript allocations) is tested here.
- `HANDOFF.md` and `LESSONS.md`: where things stand, and what five orders learned.
- `docs/ARCHITECTURE.md`: the design. Read §4.2, §4.6, §5, §6, §7 and §11 closely.
- `docs/spike/003-measurements.md`: what placing things on the GPU cost when it was measured.
- `docs/DECISIONS.md`: the decisions in the table above.
- `docs/HISTORICAL_STANDARD.md`, §3, §6 and §7: the grades, the liberties, and how a thing gets its layer.
- `docs/layers/README.md`: the layers, the wave and the date, as work order 004 built them.
- `docs/opening-page/README.md`: the opening page and its notice, as work order 006 left them.
- **The five checks, which are the evidence:** `docs/research/verification/T3.md`, `docs/research/verification/T3b.md`, `docs/research/verification/T3c.md`, `docs/research/verification/T3c_Claude.md` and `docs/research/verification/T3d.md`.
- `docs/research/claude/T3c_Claude.md`, Section 3: the tables of each plant's form and months, to be read only through its check.
- **`tools/plants/plants.json`: each plant's form and months, cell by cell, already copied from those tables and checked** (work order 008). With it read `tools/plants/NOTES.md` (the choices its writer made) and `docs/research/verification/008-plant-data.md` (its check, and in §7 what was settled). `node tools/plants/check.mjs` checks its shape.
- `source/build.mjs`, `source/template.html`, `source/src/world.js`, `source/src/shaders.js`, `source/src/main.js`: the engine.
- `source/src/spike-place.js`: the prototype of placing things on the GPU. **Lift its ideas; do not merge its code.**
- `tools/town/shot.mjs`: it drives `dev.html`, takes pictures and presses keys.
- `checks/build.sh` (the gate) and `checks/views.mjs` (the views check). You may not change either.

## You may change
- `index.html` (rebuilt from the source folder, never edited by hand)
- `source/src/` (the engine)
- `source/template.html` (one sentence of the notice, and a control only if a choice needs one)
- `source/build.mjs`, `source/package.json`, `source/package-lock.json` (build scripts; no runtime dependencies)
- `tools/plants/` (new: the one file of rules and numbers, and its build)
- `docs/plants/` (new: the record)
- `.gitignore`

Everything else belongs to the integrator. If this work shows that one of those files is wrong, say so in the Result. The integrator updates the project's front page and the standard's liberties table from your Result.

## Build

### The evidence to build from

Use the checks, not the reports. Where a check corrects a report, the check wins.

- **Which plants, and at what grade:** `docs/research/verification/T3.md`, `T3b.md`, `T3c.md`, `T3d.md`.
- **Each plant's form and months, cell by cell: `tools/plants/plants.json`** (work order 008, D61). It is copied from the two documents named next, with every cell marked `sourced`, `inferred`, `weak` or `none`. **It passed its check on 2026-12-07 (`docs/research/verification/008-plant-data.md`), and the check's corrections are already in it.** Build nothing from a cell marked `none`, and a cell marked `inferred` or `weak` only as a recorded liberty. Do not change that file: if a cell is wrong, say so in the Result. Your own rules and dials go in another file beside it. Where the file and the documents below differ, the documents win, and you say so in the Result.
- **The documents behind that file: `docs/research/verification/T3c_Claude.md` §2, "Usable for building, plant by plant".** Apply its 23 corrections (§3) first. Its classes: (a) usable, (b) usable with the corrections named, (c) not usable yet. **Build nothing from a class (c) cell.** The report's own tables (`docs/research/claude/T3c_Claude.md`, Section 3) hold the numbers; some of their cells are guesses with no mark (the check's §8), and a guess is built only as a recorded liberty.
- **Where cover stood:** `docs/research/verification/T3b.md`, "Where cover stood and how thick" and "Corrections to apply before building".

What that evidence fixes, in short:

| | What is known | Grade |
|---|---|---|
| The soil | Thin, sandy and dark, over dark lava, with red rock exposed beneath it in places. Bare rock or thin soil on steep high slopes | texture A/B; colour a liberty |
| Arable land | The gentle ground round the town was farmland. Near Fira a ploughed layer about 30 cm thick lay under the pumice, with olive trees standing in it | crops A; where the fields lay B; their shapes a liberty |
| The cover | Open scrub with tree crops (olive, almond, pomegranate before the window), and scattered oak, pine and juniper | plants A; "open maquis" B; where each stood C |
| Water | Winter torrents and springs are today's island carried back (B). **The Potamos torrent is modern: do not build it** | B |
| The year | Greenest in December and January, in flower from late March to mid-April, dry by the third week of May, at rest from July to mid-September (lowland Crete) | C |
| Late May | Barley ripe and uncut; vines in flower with no grapes; early figs near ripe; olives past flowering on low ground | C |

**Not known at all:** the spacing of olives, vines or fields; any map of land use; the spread of any tree or shrub; any Bronze Age straw height or fruit size; how vines were trained.

### Part A: the ground
- **The soil the checks describe**, in place of today's bare tone: thin, sandy, dark. Its colour is a liberty (T-L8 already covers the ground's colour; say what changed).
- **Bare rock on steep high slopes** (Davidson, by way of Sarpaki 1987: B).
- **A yearly curve for grass and herbs** on the ground itself, driven by the day of the year: green from November, peak in spring, dry by late May, at rest in high summer. It is the Cretan curve (C), and Thera is drier, so say which way you leaned. The yellow of the Cretan April comes mostly from a broom not known on Thera (the check's correction 8): do not copy it.
- **The Found layer keeps its plain tones.** Plants and living ground belong to Inferred, because none was found growing in its place. If a find spot of the buried olive trees can be placed on the map from an opened source, say so in the Result; do not place them by guess.

### Part B: the fields and the trees
- **Tilled ground and crops** on the gentle ground round the town, and a ploughed field with olive trees standing in it near Fira (B). Crops that are class (a) or (b): six-row barley, the wheats, *Lathyrus clymenum*, pea. Sown in autumn; in late May the barley stands ripe and uncut.
- **Tree crops:** olive, fig, almond.
- **Wild trees, scattered:** kermes oak, a deciduous oak (as a named stand-in), an Aleppo or brutia pine (not an umbrella pine), Phoenician juniper, terebinth, mastic, tamarisk, and giant reed on wet ground.
- **Vines (leaning):** low free-standing bushes, as a recorded liberty, because how they were trained is unknown. No basket-trained vines: that way of training is modern.
- **No terrace walls, no field walls and no check-dams**: none is attested.

### Part C: the scrub
- The low shrubs and herbs of the slopes that are class (a) or (b): thyme, savory, thorny burnet, *Thymelaea*, asphodel, lavender (its species is open), sharp rush on wet ground.
- Each follows its own months: thyme flowers in June and drops its leaves in late summer; asphodel flowers from January to April.

### Part D, offered: the painted plants
Crocus, white lily, sea daffodil and myrtle have checked forms and months, and are known on Thera only from wall paintings (B). By the standard they belong to the **Imagined** layer. Building them would give that layer its first content, so its button would no longer read "to come". **(leaning)** Build Parts A to C first; build D only if they are done inside the budget, and say plainly in the page that these four are shown in paintings and were not found.

### How it is built
- **Rules, not data** (`docs/ARCHITECTURE.md` §4.2 and §7). Where a thing grows is a rule over the land the page already holds: slope, height, the lie of the ground, distance from the shore and from the town. Store no map of plants.
- **`tools/plants/plants.json` holds what is known of each plant, and you do not change it. One more file of yours holds every rule and every dial**, in `tools/plants/`, each with its claim (`T3c_Claude#…`, as corrected) or its liberty number, as `tools/terrain/edits.json` and `tools/town/town.json` do. A later research result changes a number there, not the code.
- **The GPU places everything numerous.** The spike measured it (`docs/spike/003-measurements.md`; `source/src/spike-place.js`, which runs in the development build with key `P`). Lift its ideas, not its code. Placing is nearly free and drawing is the cost: 50,000 drawn things cost 0.1 to 2.2 ms, 200,000 cost 1 to 6 ms.
- **Each plant is a recipe with a few dials** (height, spread, habit, leaf, the colour of each state), not a stored model.
- **The year:** the same day of the year that moves the sun moves every plant and the ground. It glides, as the hour does. Nothing is rebuilt or paused when the date changes.
- **Layers:** plants fade in and out with their layer by the same visibility function, and take their turn in the wave.
- **Take no code from any fork** of the engine unless its licence has been read and recorded in `docs/plants/README.md`. The methods are standard; write them fresh.
- **The texture limit:** the ground's shader is at 14 of 16 (`docs/ARCHITECTURE.md` §11).

### Keep the door open (D43)
As in work order 004: one camera, read by every pass; flat-screen effects named in the record; controls as plain functions; true scale and place.

### The page's words
- The notice says today that plants "are still to come". Change that sentence, and add what a viewer must know: that the plants are modern stand-ins for what was found as seeds, wood and charcoal; that where they grow is a rule, not a record; and which liberties were taken. Change no other sentence of the notice, and no licence text.
- Use modern plant names only. No ancient name of any plant is known.

### Choices for Chad: one small chooser, not a gallery
In `dev.html`, a small panel names each choice and the option in force. Publish one page to a new private artifact named **Thera Plants 005**: each choice defined in one sentence, its options side by side, the cost and the drawback beside each, and your recommendation. Twelve pictures at most. Build your recommendation into the released page.

**The page takes Chad's answer** (his words of 2026-12-03, after work order 007's chooser: "it needs to be able to interact with you for my answers"). Give each option a pick button and each choice a box for a note, keep what he picks with the page so that a session can read it back (the artifact server's stored data: read its `describe_capabilities` for `db` before writing the page), and show on the page what he picked and when. A session on the Mac is not woken by the page: say in your report that he tells the session "I answered", and then read his answer from the page, not from the terminal.

1. **How thick the cover is.** No source gives a density. The analogues range from under 15% shrub cover (Marathon) to 60–100% total cover (Antikythera). Offer three.
2. **How the ground looks in late May**, the opening day: how dry and how gold.
3. **A viewer and a tree:** walk through it, or be stopped by its trunk.

## Measure
Every time is this Mac's. Take the baseline in the same run, run each set twice, and report runs that disagree.
- The nine views on High, Medium and Low, at rest: frame rate and GPU time, against `main`.
- A change of layer and a sweep of the date through the year, at views 1, 4 and 9: the slowest frame and the lowest frame rate.
- How many things are placed and how many drawn, at each view and detail level.
- JavaScript's memory over a minute of changing date and layer: it must not grow.
- The page's size by part, before and after each of Parts A, B and C.

## Known gaps
- **No iPad and no phone.** Say so beside every number.
- **Every form and month is a modern stand-in** (C). Say so in the record, plant by plant, with the region each figure is from.
- **Where things grow is a liberty**, as is every density.
- **No spread is sourced** for any tree or shrub: each is a liberty.

## Done when
- `checks/build.sh` prints PASS after each part, and each part is its own commit.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS on the released page, and its pictures are published to Thera Views.
- `cd source && npm run size` shows the page under 256 kB, with what each part added. **If Parts A to C together add more than 30 kB, stop and report before going on.**
- `tools/plants/` holds your one file of rules and dials beside `plants.json` (unchanged: `git diff --stat main -- tools/plants/plants.json` prints nothing), and a build that writes the same output twice.
- `docs/plants/README.md` is complete: every plant built, with its grade on Thera, the claim behind each number, and the region it comes from; every rule of where things grow, with its claim or liberty; every new liberty, with its reason; the measurements; and who looked at what.
- The chooser page is published to a private artifact named **Thera Plants 005**, and its link is in `docs/plants/README.md`.
- Everything is committed on `task/005-plants-and-ground`. Nothing is pushed or merged.
- The final report gives the Result. Never report a visual pass nobody saw: say who looked at what (`AGENTS.md` §6).

If a part cannot be done inside its limits, **stop and report** instead of working around it. A finished Part A with the others reported as blocked is a good result.

## Out of scope
- Animals, people, interiors, the harbour, labels.
- Any plant whose cell in the check is class (c): flax, coriander, garlic, henbane, papyrus, palms, ivy, common reed; and the months of most pulses, pear and tamarisk.
- Chestnut and alder as growing trees: their wood may have been brought in.
- The plants that arrived later and must not appear: prickly pear, agave, citrus, tomato, eucalyptus, maize.
- Terraces, field walls, threshing floors, presses, and anything else built by people in the fields.
- Wind in the leaves, beyond what the engine already does; weather; a sea or a sky that changes with the season.
- The Found layer appearing in the order of the dig (D44, D49), the visitor's position (D45), use without a connection (D47).
- Any change to the land, the town, the layers' rules or the opening page.

## Result
**Carried out on 2026-12-07** by a Claude Fable 5.2 session at effort high, in the worktree `~/Developer/akrotiri-thera-005`. The worker's record, with every plant, rule, liberty and measurement, is `docs/plants/README.md`. This is its outline, and what the integrator checked.

**Built** (the record's §1 to §4):
- **Part A, the ground:** thin, sandy, dark soil; bare rock on steep high slopes; grass and herbs that follow the year (commit `a3a1aaa`).
- **Part B, the fields and the trees:** plough-land in strips with barley, the wheats, *Lathyrus clymenum* and vines, and groves of olive, fig and almond; wild trees and tall shrubs; giant reed and tamarisk on wet ground (`535e6d7`).
- **Part C, the low scrub:** thyme, savory, thorny burnet, *Thymelaea*, asphodel and a lavender; sharp rush on wet ground (`3f8f586`).
- **22 plants in all.** Each is a row of dials in `tools/plants/rules.json`, beside its claim or liberty. The graphics card places them every frame from eight kinds of ground, so the page stores no map of plants. They stand in the Inferred layer; Found has none.
- **The year:** the day that moves the sun moves the ground and every plant.

**Left out, with reasons** (§1):
- **Part D, the four painted plants.** It was offered, not required, and it would give the Imagined layer its first content, which changes the layers' rules.
- **The pea.** Its checked data has one usable month.
- **Einkorn and emmer as plants of their own.** They are drawn with free-threshing wheat as "the wheats" (liberty V-L9).

**The three choices** (§7). Chad picked each in the chooser page, **Thera Plants 005** (<https://claude.ai/artifact/2hvBcg1KaX7AXigdCRenvc>), on 2026-12-07 and left no note:

| Choice | Chad picked |
|---|---|
| How thick the wild cover is | **open**, about 30% under shrubs |
| How the ground looks in late May | **two weeks ahead of Crete** |
| A walker and a tree | **walks through it** |

Each was the option already built in, so the page did not change. The integrator read the three answers back from the page's store the same day.

**Size:** 180,717 bytes before the order and 198,370 after it. Parts A to C added 17,061 of the 30,000 bytes the order allowed. The page is 200,189 bytes after the three later changes below.

**After the merge, the same day** (§12, §13):
- **The sky was black on Chad's iPad Pro of 2018 and on an iPhone.** The cause was a distance of 100,000 written into a 16-bit float texture by the light-shaft pass, at the sky's pixels only. It is now held to 60,000. A first mend, drawing the sky first, was a wrong guess; it is kept. Chad's two screenshots of the page's own diagnosis showed the cause and the cure on both devices.
- **`#diag` after the page's address draws that diagnosis:** six bands, each a step of the frame, and what the device says of itself. Nothing of it runs in ordinary use.
- **The visitor now starts in the air north-east of the town,** 120 m above the ground, looking south-west over the fields to the town and the sea. Chad asked for it as "a more dramatic opening". The nine viewpoints are unchanged.

**Where it left the order:**
- **One clause of the notice more than the order allowed was changed.** "Only the sun follows it" had become untrue, and now reads "the sun, the ground and the plants follow it".
- **The order said "Nothing is pushed or merged".** Chad merged the branch into `main` four times that day and pushed each time, which are his own actions. GitHub's `main` is at `1341a18`.
- **The order's limit of 256 kB no longer exists** (D62).

**Checked by the integrator on 2026-12-07,** on its own branch with `main` (`1341a18`) merged in:

| Done when | Found |
|---|---|
| `checks/build.sh` | `PASS build: index.html matches a fresh build of source/, 196 kB (200189 bytes; no size budget, D62), nothing loaded at run time` |
| `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` | PASS: nine views at 60 fps and full resolution on this Mac, 2.7 to 14.9 ms of GPU time a frame, no late frame |
| Each part is its own commit | Yes: `a3a1aaa`, `535e6d7`, `3f8f586` |
| The size, part by part | In the record's §8 |
| `git diff --stat 1add481 HEAD -- tools/plants/plants.json` | Prints nothing: the data file is unchanged |
| `node tools/plants/build.mjs --check` | `PASS plants: two builds give the same 4399 bytes, and source/src/plants-data.js holds them` |
| `node tools/plants/check.mjs` | PASS: 41 plants and 732 cells, as work order 008 left them |
| `docs/plants/README.md` is complete | Yes. The integrator read all of it |
| The chooser is published, with its link in the record | Yes, and its three answers were read back |
| The pictures are in Thera Views | That page was last changed at 20:50 UTC on 2026-12-07, which fits the worker's last check of the order. The integrator did not open it. It is from before the sky's mend and the new start, neither of which changes the nine views on the Mac, by the worker's account |
| Seven claims of the rules against their checks | They agree: T3b#10a with its correction 1, #24a, #32a, #32c, #35a, #38c and #39a in `docs/research/verification/T3b.md`, and corrections 4 and 8 in `docs/research/verification/T3c_Claude.md` |

**Not checked by the integrator:** the worker's timings (§8) were not run again, and the other claims in `tools/plants/rules.json` were not compared with their checks. The tool refuses a number that rests on an empty cell of the data, but it cannot tell whether a claim says what a rule takes from it.

## Review
**Merged into `main` by Chad on 2026-12-07** (merges `b28d081`, `bab04a8`, `3c8fa94` and `1341a18`) **and published by his pushes the same day.** The integrator's review came after the merge, that evening, when Chad brought it the worker's list of what was left for the integrator.

**Who looked at what:**
- **The worker** (a Claude agent): the pictures its record lists in §10, the six bands of the diagnosis on the Mac, and the new start.
- **Chad:** the ten pictures of the chooser, and the published page on an iPad Pro of 2018 and on an iPhone. He found the black sky there ("everything works except the sky is entirely black and remains black regardless of the time of day or the season. It performed decently even on high detail.") and sent the two screenshots of the diagnosis. Nothing records that he has looked at the nine views or at the new start.
- **The integrator** (a Claude agent): views 2 and 4 of its own check of 2026-12-07. Cushions of low scrub, a few of them lavender-coloured, some bushes and one conical tree stand on the ground, and the sky is drawn. The plants read as rounded lobes, as the record's §11 says.
- **Nobody:** the notice's new words as the menu shows them, and the trunk stop in `dev.html` while walking.

**What the integrator did with it** (2026-12-07):
- **D62** records what Chad decided in the worker's session: the world is to look real in every layer, and the page has no size budget.
- **The standard's §6** has liberties V-L1 to V-L16. T-L16 (the bare ground) is ended, and A-L13 (the empty town) is amended.
- **`LESSONS.md`** has the 16-bit float, the diagnosis drawn by the page, and what the day taught about a worker that is merged without the integrator.
- **The notice's changed clause is accepted** as the worker wrote it.

**Open after it:**
- **No frame rate or resolution has been read on an iPad or a phone.** The worker found both of Chad's screenshots coarse, which is how the page looks when it has lowered its resolution to hold its pace. The stats line at views 1, 3 and 9 would settle it.
- **The plants are the part of the island furthest from the look D62 asks for:** rounded lobes and blades, and blob shadows (the record's §11). They need an order of their own.
- **Part D and the pea are not built.**
- **`#diag` stays in the page.**
