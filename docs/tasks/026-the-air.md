# 026-the-air: the air that lights the island, by day, at twilight and by the moon
**Status:** open · **Branch:** `task/026-the-air`

**A draft.** Split on 2026-12-17 from work order 011 (the sky), whose Part C it was, by D76: "the air (Part C) becomes an order of its own after it". The text of that part was written on 2026-12-11 by a session Chad asked for the next work orders, read on 2026-12-17 for the integrator and corrected from Chad's answers of that day (D71, D72, D73, D74, D75, D76). Chad has not read this order as a whole.

**What it waits for.** It builds on 011's sun, moon and stars, so **it starts only when work order 011 is merged.** By D71 it comes after the builds D71 lists (010, 011, 012, 013, 014's Parts A and B, 022, 017, 015, the painted plants, 018's year control, 023), as the first of the orders that follow them. D71 puts it among the orders that wait "for research or for the excavation's answer" and names no research lane for it: **the integrator's answer (2026-12-26): none is wanted.** The air is physics with published sources, and they are checked before the merge (below). Research lane T9 has run since, and its check (`docs/research/verification/T9.md`) bears on this order in one place only ("What T9 says about the air"). Its code map below was made before 011 and is out of date once 011 is merged.

It runs as **Lane 026** on Claude Fable 5.2 at effort high, raised to xhigh for the hardest lighting passes when the views check shows a gain (D14, D72), and its branch is reviewed by another maker's model, Astra 6.3 at effort high (D72; unghost's `ROUTING.md` §4), before the integrator checks it.

```harness-spec
{
 "spec_version": 1,
 "id": "026-the-air",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/026-the-air",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "source/build.mjs",
  "tools/sky/",
  "docs/sky/"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/opening-page/",
  "docs/terrain/",
  "docs/town/",
  "docs/plants/",
  "docs/layers/",
  "docs/measure/",
  "tools/terrain/",
  "tools/town/",
  "tools/plants/",
  "tools/measure/",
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
  "docs/tasks/010-the-page-measures-itself.md",
  "docs/tasks/011-the-sky.md",
  "docs/DECISIONS.md",
  "docs/HISTORICAL_STANDARD.md",
  "docs/STANDARDS_AUDIT.md",
  "docs/ARCHITECTURE.md",
  "docs/layers/README.md",
  "docs/plants/README.md",
  "tools/town/shot.mjs",
  "source/build.mjs",
  "source/template.html",
  "source/src/main.js",
  "source/src/shaders.js",
  "source/src/world.js",
  "source/src/dev.js",
  "source/src/quality.js",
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

Work order 011 puts the sun, the moon and the stars where a model says they stood, under the air the page has today: a sky table of single scattering with a flat share for the rest, and a night lit by three fixed colours. This order models the air, so that day, twilight and night light the land, the sea, the town and the plants from the sun, the moon and the sky itself:

1. **A physically based sky** that carries light scattered more than once and holds through twilight, when the sun is under the horizon and the high air is still lit.
2. **Two lights.** The sun by day; by night the moon, at a brightness that follows its phase and its height; and the sky's own light in between and under both, in place of the three constants.
3. **The moon's shadows and its glint on the sea.**

**Everything this order draws is grade C** by D75 (the standard's §3, "For a computed sky": "its colours, haze, clouds and brightness as drawn, and any model of the air"). It adds no claim about the past and no claim about the town.

**The night stays readable to the eye** (D76): a night without a moon still shows the land's shapes, as today, and a full moon is clearly brighter. Liberty T-L17 is reworded, not ended.

## Decisions this order rests on

| | |
|---|---|
| D33 | The sky is computed for the date and the place, not drawn |
| D62, engine law 6 | Photorealism in every layer; no size budget; the frame-pace floor of the views check is the limit. A finish that is invented is a liberty, written once for each kind of thing |
| D75 | A model of the air, and the sky's colours and brightness as drawn, are grade C |
| D76 | The split: 011 builds the sun, the moon and the stars, and the air becomes this order, after it. A night readable to the eye, with liberty T-L17 reworded rather than ended |
| D71 | The builds run one at a time; this one after those D71 lists |
| D14, D72 | Fable 5.2 builds, at high and at xhigh for the hardest lighting passes; Astra 6.3 at high reviews the branch before the integrator checks it |
| D73 | A chooser page is built only where pictures decide. This order's one open question is put in words |
| D74 | The lane can be paused and resumed without loss |
| D11, D48, engine law 2 | One self-contained page, everything in code, no image, model or sound file |
| D43 | Keep the door open for a headset: one camera that every pass reads, nothing that works only on a flat screen without a note |
| Historical law 6 | A source is not evidence until it is checked. The sources this order builds from are checked before it is merged |
| Liberties T-L10, T-L11, T-L17, and 011's | The wind; the haze chosen by eye; the night far brighter than starlight. 011's record lists what it left for this order (the moon lights nothing, and the sea reflects no moon and no star) |

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. Of the lessons, these bear hardest: a number written into a 16-bit float target stays under 65,504; the views check is one Mac's; `#diag` gains a band for a new pass; shader text is squeezed by the build (no `- -`, every texture sample before a branch on a varying); a checking script is fed wrong inputs.
- `docs/tasks/README.md`, "Pausing and resuming" (D74).
- `docs/tasks/011-the-sky.md`, its Result and Review, and its record `docs/sky/README.md`: what the sun, the moon and the stars now are, where the moon's place, phase and brightness are read, the liberties 011 left for this order, and its proposed rewording of T-L17. `docs/tasks/010-the-page-measures-itself.md` and its record `docs/measure/README.md`: the budget.
- `docs/DECISIONS.md`: the decisions above. `docs/HISTORICAL_STANDARD.md`: §3 (the grades for a computed sky) and §6 (T-L10, T-L11, T-L17). `docs/STANDARDS_AUDIT.md`: its summary and §5. `docs/ARCHITECTURE.md` §6 (performance).
- `docs/layers/README.md` §3a, `docs/plants/README.md` §12 (the black sky and `#diag`).
- `source/src/world.js` (the air's constants under "the air": `RE`, `RA`, `HR`, `HM`, `BR`, `BM`, `BO`, `SUNE`, `sunLight`), `source/src/main.js` (`setSun`, the exposure, `passSky`, the shadow maps, `DG` and the names of the diagnosis bands), `source/src/shaders.js` (`struct G`, `W_SKYLUT`, `skyUV`, `skyL`, `airT`, `W_SKY`, `wlit`, the light-shaft pass and its note on 65,504, and every use of `g.sunc`), `source/src/dev.js`, `source/src/quality.js`, `source/template.html` (the about text).
- `source/build.mjs`: the fixed `FILES` list at line 17.
- `tools/town/shot.mjs`: pictures and timings from `dev.html`. Use it; do not change it.
- `checks/build.sh` and `checks/views.mjs`. You may not change either.

### What T9 says about the air

- **No one measured Thera's air.** The nearest figure is Babylon's: de Jong and Foertmeyer (2010) find that Venus lost about 0.25 to 0.28 magnitudes for each thickness of air (T9#115, from the paper's abstract). It may stand beside this order's own figure as a comparison. It is not evidence for Thera.
- **Draw no volcanic haze for 1628 BCE.** The sulphur in that year's ice is Alaska's Aniakchak II, not Thera's (T9#112), and Pearson et al. (2022) call the haze only "hypothetically described" (T9 check, C15). Any such haze would be grade C, and Chad has not asked for one.

### How the page works today, as mapped on 2026-12-11, before 011

**A map made by an agent is a claim, and this one predates 011.** Map the code again once 011 is merged, and write any difference in the Result.

- **The sky's colours** are a table of 192 × 108 (`tSky`, drawn by `W_SKYLUT` every frame): single scattering by air, haze and ozone on a round Earth, "plus a flat share for light scattered more than once". The comment in `world.js` reads "Rayleigh and ozone as in Hillaire 2020; the haze (Mie) is set for a clear Aegean summer day and is a liberty (T-L11)". **The table is turned to the sun:** `skyUV` measures the compass angle from the sun's, so a second light cannot be read from it as it is.
- **The night's light is three constants.** `skyL` adds `vec3f(.0005, .0008, .0016)` at night, and the land's, the town's and the plants' shaders each add `vec3f(.0016, .0022, .004)` at night (search for `g.sunc.w`). No moon, no star and no table stands behind them.
- **The exposure** is a curve fitted by hand to the sun's height in `setSun()`: "steady by day, opening up through dusk to a night lit only by stars (far brighter than the eye would see it)".
- **The shadow maps** look along the sun's rays with the sun's height held at 0.03 or more: "a sun under the horizon lights nothing". Nothing casts a shadow at night.
- **The sea** reflects `skyL` and adds the sun's glint from `g.sun` and `g.sunc`.
- **`struct G` was full** at 96 floats before 011; 011 widens it or adds a buffer. Read what 011 did.
- **The scene's targets are 16-bit floats** (`HDR = 'rgba16float'`).
- **There are no clouds in the page,** and `docs/layers/README.md` §3a says: "No winter is invented: no rain, no cloud, no green."

## You may change

- `source/src/` (the page's code)
- `source/build.mjs`, **for one line only:** if the lane adds a new file in the source folder, its name goes into the fixed list of files at line 17, or it is not bundled. Nothing else in it changes, and if no file is added it is not touched
- `source/template.html` (the about text, only for the sentences this order makes untrue and the one it adds)
- `index.html` (rebuilt from the source folder, never edited by hand)
- `tools/sky/` (the air's scripts beside 011's: measurements, and a check of the air's constants against the record)
- `docs/sky/` (a section on the air in the sky's record)

Everything else belongs to the integrator. If this work shows that one of those files is wrong, say so in the Result.

## What the lane owes

unghost's `~/Developer/agent-lab/unghost/docs/harness/CONTRACTS.md` §1.4 holds for this order. In short:

1. The deliverable is commits on the task branch. Uncommitted work is not done.
2. Never weaken a check or its input to make it pass.
3. Never bend the page to fit a check. If the order, a check and a rule cannot all be met, stop on that item and write it in the Result under **Spec conflict**.
4. A blank this order leaves is a question for the Result, not a thing to fill from memory. That holds above all for a source, a constant and a law of brightness.
5. Write what got in the way (a refused command, a flaky step) in the Result under **Harness note**.
6. **The lane never merges into `main` and never pushes** (`AGENTS.md` §3). The integrator checks the branch after the review; Chad merges and pushes. The closing report does not tell Chad to merge, to push or which page to judge: he asks the integrator. Do not ask Chad what he saw on his own devices.
7. A request to an outside service carries no name, address or other detail of Chad's. Downloads go into the tools' cache or the scratchpad, never into a tracked folder.
8. **Pausing.** The lane follows "Pausing and resuming" in `docs/tasks/README.md` (D74). Its checkpoint file is `.harness/notes/026-checkpoint.md` in its worktree.

## Build

Commit each part by itself. Stage by path, never `git add -A`. Take the baseline first (below, "Measure"), and hold the sky to the headroom in 010's record on each detail level.

### Part A: the air

- **A physically based sky.** Replace today's table, or build on it, with a published model that carries light scattered more than once and holds through twilight. Name the model, its paper and where each constant comes from in the record. Read the paper, not a summary of it.
- **The table must take a second light.** Today it is turned to the sun (the map). Say how the moon's light is read from it, or from a second table, and what that costs.
- **What stays as it is, and is still a liberty:** the amount of haze (T-L11), a cloudless sky all year, the wind (T-L10). Add none. The sky's own faint glow at night, if you give it one, is a liberty with its reason.

**If the new air cannot hold the floor at one of the nine views,** keep today's table for the day, light the night from the moon and the stars through it (Part B), and report the measurements.

### Part B: two lights

- **The moon's light** at a brightness that follows its phase and its height, by a published law named in the record, from the moon's place and phase that 011 computes. The sky's own light lies in between and under both.
- **The land, the sea, the town and the plants take their sky light from the model,** not from the three constants at `g.sunc.w`. Remove each constant or say why one stays.
- **The sea** takes the moon's glint as it takes the sun's. Whether it reflects the stars is a liberty, written once.
- **The exposure** stays a choice of how to show a scene (a camera's, not the eye's): it is a liberty and stays one.
- **A night readable to the eye** (D76). A night without a moon still shows the land's shapes, as today, and a full moon is clearly brighter. Write in the record the reworded first half of T-L17 as the night now is, starting from 011's proposal, for the integrator to copy into the standard.

### Part C: the moon's shadows (may stop)

- **O-new 1 (leaning; not decided).** When the sun is too low to light anything and the moon is up, the two shadow maps follow the moon. The change from one light to the other must not show as a jump: say how it is hidden and take stills on both sides of it.
- **If that cannot be made clean, stop it:** moonlight then casts no shadow, written as a liberty. The question goes to Chad in words with the Result; no chooser page is built (D73).

### What holds in every part

- **16-bit floats.** Every value written to a float target stays under 65,504 in the shader: the sky's radiance, the moon's light, any depth or distance. Say in the record where each is held.
- **`#diag`.** Every new pass, and every pass that now writes something new to a float target, gets a band of its own or a colour in the fault band, and the list of names in `main.js` says what each shows. Keep the bands that are there working. Take one still of `#diag` at noon and one at night for the record.
- **Detail levels.** The air holds on High, Medium and Low (`quality.js`). Say what each level gives up.
- **No allocation in a frame** (engine law 3).
- **The page's words.** Change no sentence of the about text unless this order makes it untrue, and then report it; add one sentence that says the air is a model, grade C. List every sentence added or changed in the Result, word for word.

### The record

Add a section on the air to `docs/sky/README.md`: the model, its paper and its constants, with where and when each was read, **in the record's table of sources** for the check before merging; the moon's law of brightness and its source; how the two lights meet; what each detail level gives up; the liberties (numbered on from 011's S-L rows, and the proposed rewording of T-L17); the measurements; what was tested and who looked. **Say in it that no iPad and no phone has seen this air.**

## Before it is merged

1. **The sources are checked** (historical law 6). An agent that did not write the record (a `Verify:` agent on Opus 5.5, as D13 and D14 have it) checks each of the air's rows in the record's table of sources against the source itself, and writes `docs/research/verification/026-air-sources.md`. The rows are at least: the scattering model and its paper; every constant of the air the page uses (the Rayleigh, Mie and ozone coefficients and heights, now credited to Hillaire 2020 in `world.js`); and the moon's law of brightness by phase and height. The integrator arranges it; a row that fails is mended on the branch before the merge.
2. **Chad's answer on the moon's shadows** (O-new 1) is recorded, or the integrator records that the branch is merged with the leaning and the question stays open.

## Measure

Every time is this Mac's. Take the baseline in the same run, before any change, and run each set more than once.

- The frame rate at the nine views: `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`, before and after.
- **Night and twilight, which the views check does not see:** at views 1, 3 and 9, at Dawn, Dusk and Night, with a full moon and with none, on High, Medium and Low: the mean frame time, the longest frame and the render scale, by 011's script in `tools/sky/` or one beside it. Report them against the same floor and against 010's headroom. A missing reading is marked missing.
- The cost of each new pass by itself, with the per-pass timing 010 built, if it gives it.
- A glide of the hour through sunset and through moonrise, timed frame by frame: the longest frame, and how many ran over 33 ms.
- The page's size before and after (`cd source && npm run size`). It has no budget; report the figure.
- The JavaScript heap across a full day's glide and twenty changes of date, with the `heap` step of `tools/town/shot.mjs`.

## Known gaps

- **No research lane was run for this order** (the integrator's ruling, 2026-12-26). Its sources are checked before the merge instead.
- **The air's model is physics, read by an AI agent** and checked before the merge by another. No physicist of the atmosphere has looked at it.
- **Haze, cloud and wind are not modelled.** The sky is clear all year (T-L11).
- **The views check sees only the afternoon.** Night and twilight are timed by the lane's own script, on one Mac.
- **No phone and no iPad.** A sky was black on both once and passed every check on the Mac. `#diag` is the only instrument for it.
- **Nobody but an AI agent will have looked at the pictures** when the order ends. Say so.

## Done when

- `checks/build.sh` prints PASS.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS, and its pictures are published to the Thera Views artifact, with the nine views of before beside them.
- `cd source && npm run build:dev` builds a `dev.html`, and `node tools/town/shot.mjs --nohud` has taken, from view 9 and from view 3: noon, Golden, Dusk, the middle of twilight, Night with a full moon, Night with no moon, and Dawn, at the summer and the winter solstice of 1628 BCE; and, if Part C was built, stills on both sides of the change from the sun's shadows to the moon's. The stills are saved under `.harness/views/` and named in the Result, beside the same moments from 011's record.
- One still each of `#diag` at noon and at night shows every band drawn (`node tools/town/shot.mjs` with `#diag`).
- `docs/sky/README.md` has its section on the air, with its rows in the table of sources ready for the check before merging, and `git status` shows nothing uncommitted.
- Everything is committed on `task/026-the-air` (`git log --oneline main..HEAD`). Nothing is pushed or merged.
- The final report gives the Result: what was built part by part and what stopped; each point of the code map that proved wrong; the model, its paper and constants; the law of the moon's brightness; every sentence of the page that was added or changed, word for word; every liberty with its number, and the proposed wording of T-L17; the measurements; the question for Chad; any **Spec conflict** and **Harness note**; and who looked at what (`AGENTS.md` §6). The integrator pastes it into this file.

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

- The sun's, the moon's, the stars' and the planets' places, and the date's text: work order 011.
- Eclipses and every other event (T9's checked tables wait for an order of their own).
- Clouds, rain, weather through the year, and any change to the wind or the haze.
- A control for the year (work order 018).
- A chooser page (D73).
- The town, the plants' look, the terrain and the opening page; sound.
- `checks/`, the standard, the decisions, the README and the check of the sources: the integrator's.
- A headset. Keep one camera; build nothing for it.

## Result
(To be filled in by the worker's report and the integrator.)

## Review
(To be filled in after the review by Astra 6.3, the integrator's check, and Chad's look.)
