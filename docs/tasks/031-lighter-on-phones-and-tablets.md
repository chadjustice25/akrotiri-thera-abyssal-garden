# 031-lighter-on-phones-and-tablets: Low kept fast and made to look better on an iPad and an iPhone, the page's choice of size put right, and the pause in a change of layer found
**Status:** open · **Branch:** `task/031-lighter-on-phones-and-tablets`

Written on 2026-12-27 by the integrator at Chad's word (D100), from the first readings of real devices (`docs/measure/README.md` §12) and a reading of the code that day. It is a draft waiting for its turn: it runs after 011 and before 013. The readings of both devices at Low are in (§13), and its target is set from them.

It runs as **Lane 031** on Claude Fable 5.2 at effort high (D14, D72). Another maker's model reviews its branch (D72); the integrator starts that review.

```harness-spec
{
 "spec_version": 1,
 "id": "031-lighter-on-phones-and-tablets",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {
  "person": "Chad",
  "agent": "claude-code",
  "model": "claude-fable-5-2"
 },
 "branch": "task/031-lighter-on-phones-and-tablets",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "tools/measure/",
  "tools/town/shot.mjs",
  "tools/touch/",
  "docs/measure/"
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
  "tools/plants/",
  "tools/town/town.json",
  "tools/town/build.mjs",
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
  "docs/measure/README.md",
  "docs/measure/headroom.md",
  "docs/ARCHITECTURE.md",
  "docs/layers/README.md",
  "docs/plants/README.md",
  "tools/touch/check.mjs",
  "tools/measure/states.mjs",
  "tools/measure/same.mjs",
  "source/src/quality.js",
  "source/src/main.js",
  "source/src/shaders.js",
  "source/src/measure.js",
  "source/src/dev.js",
  "checks/build.sh",
  "checks/views.mjs"
 ],
 "gate": {
  "argv": [
   "checks/build.sh"
  ],
  "timeout_s": 300
 },
 "review_tier": "P0",
 "parallel_safe": false,
 "budget": {
  "max_attempts": 2,
  "max_tokens": null,
  "max_budget_usd": null
 }
}
```

## Goal

A visitor with an iPad or an iPhone gets a world that moves smoothly and is not a blur. High stays the full picture, unchanged.

On 2026-12-27 Chad's iPad on High drew 29 to 60 frames a second and his iPhone on Medium 21 to 53, both at the fewest pixels the page allows a touch device (about 250,000). The scaler had nothing left to give. **At Low, the level a touch device opens at, both run well** (55 to 60, and 60) at a much larger size. So the work is: keep Low fast as the sky and later orders add to it, give Low back what a device has room for, put right how the page chooses its size, and find the pause. (Until D106 it was also to lighten Medium. That level is gone.)

## Decisions this order rests on

- **D100:** this order, its place, and that High is left as the full-quality version.
- **D106:** two levels, Low and High. A touch device opens at Low, so Low is what most visitors with a phone or a tablet see.
- **D62 and engine law 4:** photorealism is the aim in every layer; quality first, then steady frames, then size. A lighter level is a cheaper way to draw the same world. It leaves nothing out that was found, and it does not change what is shown as known.
- **D105:** the page chooses the size it draws at by how steadily its frames arrive, and uses the GPU's figure only as a hint. This lane builds that rule (Part A, item 5). `PIXMIN`, the least it may draw, may be proposed for change and not changed by the lane.
- **O38, open:** what High should mean on a phone. The lane does not settle it.
- **D71:** builds run one at a time.

## Read first

- `AGENTS.md`, `HANDOFF.md`, `LESSONS.md`, `docs/tasks/README.md` and `docs/DECISIONS.md`.
- `docs/measure/README.md` (§4 and §5 for the Mac's budget and how to read it, §12 for the devices) and `docs/measure/headroom.md`.
- `docs/ARCHITECTURE.md` §6, `docs/layers/README.md` and `docs/plants/README.md` (§12, the sky that was black on an iPad).
- `source/src/quality.js`, `source/src/main.js`, `source/src/shaders.js`, `source/src/measure.js` and `source/src/dev.js`.
- `tools/touch/check.mjs`, `tools/measure/states.mjs`, `tools/measure/same.mjs`, `checks/build.sh` and `checks/views.mjs`.
- `docs/sky/README.md`, once 011 is merged: the sky is a new cost, and its levels are described there.

## What is known, and what is not

Read from the code on 2026-12-27; check it before you rely on it.

- **What Low leaves out** (`quality.js`; `LV > 1`, `LOW` in `shaders.js`): the four-sample anti-aliasing (`AA`), the 8x filtering of ground textures, the soft shadow filter, 18 of the 30 steps of the light shafts, half the terrain texture and half the shadow maps' width. Medium, taken out in D106, had kept the first four, and was hardly lighter than High for a pixel.
- **A touch device in Safari opens at Low,** because Safari gives no device memory. High is reached only by choosing it or by a level stored earlier.
- **On the Mac the scene pass is 68 to 91% of a frame,** with the land and the sky the dear parts (`docs/measure/README.md` §4). Whether an iPad or an iPhone divides its frame the same way is not known. Do not assume it.
- **A change of layer held one frame for 534 ms on the iPad; on the iPhone 27 frames took over 100 ms, the longest 332.** The Mac showed none in 216 changes. **A candidate, not tested:** the town has drawing programs used only while something fades (`pTownF` and `pTownShF` in `main.js`), and the tour's warm-up never fades anything, so the first change is their first use.
- **The iPhone took 20.4 s from the first script to the first frame, the iPad 1.7 s.** Why is not known. It may have been one slow start.
- **At Low each device drew several times as many pixels as at its higher level, and faster** (§13). So what is dear is among the things Low drops: anti-aliasing, 8x filtering, the soft shadow filter, the longer light shafts.
- **With the sky in the page, Low missed the target below on both devices, narrowly** (`docs/measure/README.md` §14): the iPad under 55 at views 1, 3 and 9, the iPhone at 38% of the width. The sky by day is not the cause on the iPad; the scaler's rule looks to be, on both (D105). The night has not been measured on a device.
- **On Chad's iPhone the night looks better on Low than on High** (his words, 2026-12-27). At High the page has fallen to `PIXMIN`.
- **The slow start belongs to the first visit to a new version** (`docs/measure/README.md` §15): the iPhone took 17.4 s, and 0.9 s when the same page was reloaded. On both devices the shortest start also had the shortest pause in a change of layer, which fits programs compiled at first use and kept afterwards. Seven runs, not a test.
- **On the iPhone, High with the sky and Medium without it cost the same** at the same size, to within 6% at every view (§15).
- **One run each at each level.** View 9 on the iPhone at Medium came after more than a minute of load, so heat may be in its figure.

## You may change

- `source/src/` and `source/template.html`, for the Low level, the start of the page and the self-measurement named in Part A.
- `index.html`, built from them.
- `tools/measure/`, `tools/touch/`, `tools/town/shot.mjs` and `docs/measure/`.

Nothing else. A need outside this list is reported, not met.

## Build

Three parts, each its own commit. **Part A is merged and read on the devices before Part B is finished:** the lane stops after Part A and reports.

### Part A: ask the device where its time goes

1. **A second reading, `#measure-parts`,** beside `#measure`, which stays as it is (`source/src/measure.js`). At views 1, 5 and 9 it times the frame as it is, and then with one thing changed at a time: anti-aliasing off, ground filtering at 1x, the simple shadow filter, no light shafts, no sky, no plants, half the pixels, and **the whole canvas's width** (for D105: does the device still hold its pace?). On Low, where the first four are already off, each is turned on instead. The scaler is held still while these are timed. A thing that can only be changed by loading the page again is left out and named as left out. Keep the whole run under two minutes, and draw the plain frame again at the end, so that heat shows as a difference between the two.
2. **The same last screen** as `#measure` (`source/src/measure.js`): text to copy or photograph, nothing sent, nothing stored.
3. **In both readings, count the first change of layer apart from a second one.** If only the first is slow, that points at first use (`source/src/measure.js`).
4. `tools/measure/read.mjs` checks the new screen as it does the old.
5. **The scaler's new rule (D105), in a commit of its own** (`frame()` in `source/src/main.js`, about line 650). Today a page with GPU timing goes only by the GPU's figure and rests anywhere from 9.8 to 13.6 ms; a page without it already goes by the pace of its frames. What the new rule must do, on both kinds:
   - **Frames late:** when the page does not hold the display's pace, up to 60 a second, it draws fewer pixels, whatever the GPU's figure says.
   - **Frames on time:** below full size it tries a larger size now and then, keeps it if the pace holds, goes back if it does not, and waits longer before each new try. The GPU's figure may make a step smaller or put off a try. It may not stop the tries for good.
   - **It comes to rest.** A viewer at a still view must not see the picture pulse between two sizes. It does not try a larger size during a change of layer, a play of the excavation or a glide of the hour or the date.
   - One long frame (a pause, a hidden tab) changes nothing.
   - It allocates nothing in a frame (engine law 3).
   - `tools/measure/settle.mjs` shows it on the Mac, with and without GPU timing, on Low and High, and with the page held to too much work, so that it is seen to go down as well as up. If it takes longer to settle than the tour's four seconds (`ME_SETTLE` in `measure.js`), say so and propose what the tour should do.
   - `#measure-parts` holds the scaler still, so one visit by a device gives both: where the time goes, and what the new rule chooses.

**Stop here.** Commit, report, and wait. The integrator merges, Chad publishes, and a reading is taken only if Chad offers one.

### Part B: Low made to look better, and kept fast

Take the changes in the order the devices' own readings give, first what makes room (the dearest first), then what the room is spent on (what shows most for what it costs). Candidates for room, from the code: the land's and the sky's shading on Low; redrawing the shadow maps only when the sun, a layer or the dig has moved.

- **What the room is spent on:** the things Low leaves out, one at a time, by how much a viewer sees of each: smoother edges, sharper ground, softer shadows. Or on nothing but a larger size, if that shows more. Each is put beside the picture without it at the same cost.
- One change at a time, each with its gain on the Mac and a still of views 1, 3, 5, 7, 8 and 9 before and after.
- **Low must still look like the same place.** Anything a viewer would notice as missing or flickering is put to Chad with both stills, not decided by the lane.
- Everything found stays, on every level.

### Part C: the pauses and the start

1. Test the candidate above: draw each fade program once behind the loading screen (`source/src/main.js`), and see whether the first change then runs like the second. The Mac may not show it; say so if it does not, and leave the change in only if it does no harm to the start time.
2. Say where the start's time goes on the Mac at each level (`T0` in `source/src/quality.js`), and add the three longest steps to the last screen of `#measure`, so that a slow start on a phone explains itself. The start that matters is the first visit's, which has been 6 to 20 s on the iPhone: say what would shorten it (`createRenderPipelineAsync` for the programs, for one) and what the visitor sees while waiting, and build it if it is small.

## Target

Set by the integrator on 2026-12-27 from the readings at Low (`docs/measure/README.md` §13). On Chad's iPad and iPhone:

| | Frames a second, all nine views | Width drawn |
|---|---|---|
| **Low** | 55 or more, with the sky of 011 in | no less than today: 40% on the iPad, 59% on the iPhone |

And no frame over 100 ms in a change of layer.

**The lane cannot test any of this: it has no device.** It reports what the Mac shows, and the target is judged on the next readings from the devices.

## Checks

- `checks/build.sh`.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`.
- **High is unchanged** in what it draws at a given size (D105 changes only how the size is chosen): `node tools/measure/same.mjs` finds the nine views on High as close to the page before as two runs of that page are to each other.
- `node tools/measure/states.mjs --only s1,s5-hidden,s10,s12`, and new runs for `#measure-parts`.
- `node tools/touch/check.mjs`: a held finger moves the viewer whatever number the browser gives it (the bug Chad found on 2026-12-27).
- `node tools/measure/headroom.mjs` on Low, before and after, by both the figure and the cost.

## Known gaps

- **No phone and no iPad is in any check.** A device's reading exists only when Chad or a tester sends one.
- The Mac's shares of a frame may not hold on a device; Part A exists for that reason.
- Which iPad and iPhone were read is not in the record: the screens do not name them.
- The Mac has never shown the long pause, so a cure for it can only be judged on a device.

## Done when

1. Part A is built, the scaler's new rule with it, checked and reported, and the lane stopped for it.
2. Part B's changes are each recorded with their gain and stills, and High is shown unchanged.
3. Part C says whether the first change is slower than the second, on what evidence, and what was done.
4. `docs/measure/README.md` has a section for this order that keeps the Mac's figures apart from the devices'.
5. The report says who looked at which pictures, and that no phone or iPad was used by the lane.

## Out of scope

- High detail, the touch controls beyond their check, and any new content.
- Making the world smaller or leaving buildings, plants or land out.
- Asking Chad what he saw on his devices.

## Result

(The lane writes here.)

## Review

(The integrator writes here.)
