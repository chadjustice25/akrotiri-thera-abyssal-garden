# 010-the-page-measures-itself: the page takes its own reading on any device, and the Mac gets a table of what each pass costs
**Status:** open · **Branch:** `task/010-the-page-measures-itself`

Written on 2026-12-11 by a session Chad asked for the next work orders, from the records and from a reading of the code made that day. **Read by the integrator on 2026-12-17 and corrected from Chad's answers of that day** (D71, D72, D73, D74, and his answer "8. Approved." to the three choices below, recorded in D71). It waits for nothing: by D71 it is the first of the builds, and 011 follows it.

It runs as **Lane 010** on Claude Fable 5.2 at effort high (D14, D72), and its branch is reviewed by another maker's model, Astra 6.3 at effort high (D72; unghost's `ROUTING.md` §4), before the integrator checks it.

```harness-spec
{
 "spec_version": 1,
 "id": "010-the-page-measures-itself",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/010-the-page-measures-itself",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "tools/measure/",
  "tools/town/shot.mjs",
  "tools/town/layers.mjs",
  "source/build.mjs",
  "docs/measure/",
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
  "docs/ARCHITECTURE.md",
  "docs/STANDARDS_AUDIT.md",
  "docs/spike/003-measurements.md",
  "docs/layers/README.md",
  "docs/plants/README.md",
  "tools/town/shot.mjs",
  "tools/town/layers.mjs",
  "source/template.html",
  "source/src/main.js",
  "source/src/quality.js",
  "source/src/shaders.js",
  "source/src/world.js",
  "source/src/dev.js",
  "source/src/spike.js",
  "source/build.mjs",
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

Since D62 the page has no size budget. What limits visual work is what a device can draw in a frame, and every timing on record is one Mac's. The page showed a black sky on an iPad and an iPhone for weeks while the Mac's check passed (`LESSONS.md`, work order 005). Chad deliberately reports nothing of what he sees on his devices, so that his testers are not led. So the page must be able to take its own reading, and hand it over in a form that one screenshot carries.

This order measures. It adds nothing to the world and changes nothing a visitor sees unless they ask for the reading.

1. **`#measure` after the address.** The page flies a fixed tour of its nine viewpoints by itself and ends on one still screen of plain text: for each view the frame rate, the slowest frames and the render scale, and what the browser says of itself. A visitor can screenshot it or copy it. Nothing is sent and nothing is stored.
2. **A headroom table on the Mac.** For each view and detail level, how many milliseconds each pass of a frame takes, run more than once, written to a record. The realism orders that follow it in D71's sequence (011 the sky, 013 the town's finish, 014 the plants) read it as their budget.
3. **Offered: the same reading during a change of layer and a play of the dig,** to look for the rare long frames that work order 004 saw and never explained.

**The order is done without any reading from an iPad or a phone.** It builds the means. Whether a reading ever comes back is Chad's and his testers' choice.

## Decisions this order rests on

| | |
|---|---|
| D62 | No size budget; photorealism in every layer. The floor of the views check (55 frames a second at 60% render resolution) is what limits visual work |
| O31 (open; the integrator's advice of 2026-12-07) | "a reading on a device first, then a short measuring order before the realism work". With bytes no longer the limit, the limits are how long the page takes to start on a device, its memory there, and its frame time, "and none of the three has been measured on an iPad or a phone". O31 is not decided; this order builds only the measuring it names |
| D45 | The rules Chad approved for the visitor's position: only after the visitor asks, never sent or stored, the page works in full without it, and it says how sure it is. This order takes the same rules for a reading of the visitor's device |
| D33, D34, D49 | The layer, the day, the year and the dig are values the page moves. The tour fixes each of them and says what it fixed |
| D43 | Nothing here may depend on a flat screen in a way the record does not name |
| D71 | The builds run one at a time, and this one first: 010, then 011, 012, 013, 014 and the rest. "The page measures itself before the realism orders" |
| D14, D72 | The build on Fable 5.2 at high; the finished branch reviewed by Astra 6.3 at high, from another maker, before the integrator checks it |
| D73 | Choices Chad has answered in words are built to his answer, with no chooser page |
| D74 | The lane can be paused and resumed without loss (`docs/tasks/README.md`, "Pausing and resuming") |
| Chad, 2026-12-17, answer 8 | "Approved." to the integrator's three leanings for this order: a run measures the detail level the page is on; it is reached only by adding `#measure` to the address; it starts after one press of "Enter 1628 BCE". No numbered decision records this yet |
| Chad, 2026-11-21 | "I will not report anything so we get unfiltered feedback from our testers." Nobody asks him what he saw, and nobody presses him for a reading |

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`; `docs/tasks/README.md`, "Pausing and resuming". The lessons that bear hardest: work order 005 ("The views check is one Mac's"; `#diag`), work order 003 ("Timings on a Mac in use are good to about a millisecond"; "A shader that may discard costs even when it discards nothing"; a direct `eval()` stops the minifier), after the power cut ("A cost from one run does not go on a chooser"), and work order 009 as reviewed (the table of states against ways in; "A report that skips a missing value reports a success").
- `docs/DECISIONS.md`: the rows above. `docs/ARCHITECTURE.md` §2 (where the engine stands), §5 (size, as amended by D62), §6 (performance: "The floor is set on a real iPad, not on this Mac") and §11.
- `docs/STANDARDS_AUDIT.md`: its summary and §5. This order shows nothing about the past, so it adds no claim and no liberty; if the lane finds that it does, that is a **Spec conflict**.
- `docs/spike/003-measurements.md` §3 (how it was measured) and §7, K2 (the stats line on a touch device). `docs/layers/README.md` §7 and §10, "Measurements". `docs/plants/README.md` §12 (the black sky and `#diag`).
- `tools/town/shot.mjs` and `tools/town/layers.mjs` (how a script drives the development page and reads its timings), and `source/src/dev.js` (`dev.time`, `dev.change`, `dev.hold`, `dev.play`, `dev.state`).
- `source/src/main.js`, `source/src/quality.js`, `source/src/world.js` (`POSES`, `START`), `source/src/shaders.js` (`band()`, which draws the bands of `#diag`), `source/src/spike.js` (`SPK.resTo`, which holds the render scale), `source/template.html` (`#i`, `#y`, the menu), and `source/build.mjs` (the fixed `FILES` list at line 17: a file in `source/src/` whose name is not in it is not bundled).
- `checks/build.sh` and `checks/views.mjs`. You may not change either.

### How the page works today, as mapped on 2026-12-11

This map was made by an AI agent reading the code, in a hurry. **Each point is a claim: check it against the code before relying on it,** and say in the Result which did not hold.

1. **The GPU's time is one number for the whole frame.** `main.js` makes one query set of two timestamps (`qs`, under "timing (GPU timestamp queries)"). `render()` writes the first at the start of the water pass (`waterPass[0].timestampWrites = tsBegin`) and the second at the end of the composite (`passPost.timestampWrites = tsEnd`), and six read-back buffers (`qRead`) put the difference into `F[GPU]`. **No pass is timed by itself.** Part B needs a wider query set.
2. **The passes of a frame, in order** (`render()`): the water texture and its four mips; the sky table (`passSky`); the sun's shadow map, only in a frame where the sun has moved (`moved`); the town's shadow map (`passTownSh`, when `townSh`); the placing of the plants (a compute pass, skipped in Found at rest); the scene (`passScene`); the light shafts and their blur (`passRays`, `passBlur`); the bloom, eleven passes (`bloomPass`); the composite (`passPost`).
3. **Sky, land, town, plants, sea and specks are all drawn inside the one scene pass.** Timestamps cannot part them. Only leaving a kind out and taking the difference can.
4. **Timestamps are optional.** `hasTS` is `adapter.features.has('timestamp-query')`. Where the feature is missing, `F[GPU]` is never written, and the stats line still prints "GPU 0.00 ms", which reads as a measurement. Whether Safari on an iPad or an iPhone offers the feature is not in any record this map read; the two `#diag` screenshots of 2026-12-07 listed the adapter's features and may answer it (`docs/plants/README.md` §12).
5. **The detail level is fixed when the page loads** (`quality.js`: `LV` from `localStorage.abyssal`, or from the pointer and `navigator.deviceMemory`). The menu's detail buttons store the level and reload. So one load can measure one level, and a tour of all three needs reloads and something that survives them.
6. **The page already stores two things.** The resolution scaler stores its pixel count (`keep('abyssal', …)` in `frame()`), and `abyssalLoad` is set while the world is built: found still set at the next visit, it starts that visit a level lower. A measuring run that forces High on a weak phone could crash the tab and leave the visitor on a lower level afterwards.
7. **The resolution scaler** (`frame()`, "Dynamic resolution for 60 fps") looks once a second, lowers the pixel count when the mean frame is over 17.6 ms twice running, and raises it slowly (`dynWait` doubles, up to 60). After a jump to a new view it needs seconds to settle. Behind the menu it looks every 0.4 seconds.
8. **The world is drawn behind the menu, blurred by CSS,** and only the stats and mute keys work there. On a touch device `go()` asks for fullscreen and landscape, which a browser grants only after a tap. So a reading taken behind the menu is not a reading of a visit.
9. **A viewpoint is reached at once:** `lookAt(...POSES[n])`, with no glide. The world opens in the Inferred layer, at `setTime(2)`, with the dig at today.
10. **`#diag` is read once, at load,** as `location.hash === '#diag'` exactly. Nothing listens for a change of the address.
11. **The stats line** (`#i`) is written every half second in `frame()` when `hud` is on. **`checks/views.mjs` reads it** with two patterns, `^(\d+) fps` and `\((\d+)%\)`. Its form must not change, or the views check fails and the lane may not mend the check.
12. **Every finer timer is in the development page only:** `dev.time`, `dev.change` and `dev.hold` in `dev.js`, and `SPK.resTo` in `spike.js`, which holds the render scale. The released page has none of them.

## You may change

- `source/src/` (the page's code)
- `source/template.html` (the last screen's element and its fixed words; nothing else: no button is added to the menu, by Chad's answer below)
- `index.html` (rebuilt from the source folder, never edited by hand)
- `source/build.mjs`, **for one line only:** if the lane puts the measuring in a new file of its own in the source folder, it adds that file's name to the fixed list of files at line 17 of the build script, or the file is not bundled. Nothing else in the build script changes, and if no new file is made, it is not touched
- `tools/measure/` (new: the scripts of Parts B and C)
- `tools/town/shot.mjs` and `tools/town/layers.mjs` (only to reach the new state or to return a new reading; what they print for the orders before this one stays as it is)
- `docs/measure/` (new: the record and its data)
- `.gitignore`

Everything else belongs to the integrator. If this work shows that one of those files is wrong, say so in the Result.

## What the lane owes

unghost's `~/Developer/agent-lab/unghost/docs/harness/CONTRACTS.md` §1.4 holds for this order. In short:

1. The deliverable is commits on the task branch. Uncommitted work is not done.
2. Never weaken a check or its input to make it pass.
3. Never bend the page to fit a check. If the order, a check and a rule cannot all be met, stop on that item and write it in the Result under **Spec conflict**.
4. A blank this order leaves is a question for the Result, not a thing to fill from a neighbouring file.
5. Write what got in the way (a refused command, a flaky step) in the Result under **Harness note**.
6. **The Result comes back in the lane's final report, and the integrator pastes it into this file.** The lane does not edit this file.
7. **The lane never merges into `main` and never pushes** (`AGENTS.md` §3). The integrator checks the branch after the review; Chad merges and pushes. The closing report does not tell Chad to merge anything, and does not tell him which page to open or judge: he asks the integrator which page to look at. The report ends with a list of what is the integrator's to do.
8. **Pausing.** The lane follows "Pausing and resuming" in `docs/tasks/README.md` (D74). It keeps `.harness/notes/010-checkpoint.md` up to date after each finished step, commits at every clean stopping point, and when Chad says "pause" or its usage runs low, writes the checkpoint, commits what is finished and stops at the next clean point, saying where.

## Build

Commit each part by itself. Stage by path, never `git add -A`. Take the baseline before any change: `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`, twice, on the branch's first commit, and keep both sets of pictures and stats lines.

### Part A: `#measure`

**What the visitor does.** They open the page's address with `#measure` after it. The page loads as always. **(Decided by Chad, 2026-12-17, answer 8: one press starts the run.)** It shows one fixed line that says the page will measure itself and for about how long, and the visitor presses the button that enters the world once. From there the page flies the tour by itself and ends on the last screen. The one press is there because a touch device goes fullscreen only after a tap (map, point 8), and a reading should be of the page as a visitor has it.

**The tour.**
- The nine viewpoints of `POSES`, in order, in the layer, hour, day and dig the world opens with. The last screen names each of those values as fixed.
- At each view: a settling time that is not measured, then a measured time. Both are parameters. Choose them from what the scaler needs to settle (map, point 7), measured on the Mac at an iPad's window size, and say what was chosen and why.
- A warm-up before the first view, as the views check has, because the first seconds compile pipelines.
- The resolution scaler runs as it does in a visit. The reading is the frame rate **and** the scale the scaler settled at, together: either alone flatters.
- For each view: the mean frame rate; the slowest frame; the 99th-centile frame; how many frames took over 33 ms and over 100 ms; the shortest frame, which shows the display's own pace; the render size and its percentage; and the GPU's time, **only where the adapter offers timestamps. Where it does not, the screen says "not offered", never 0.**
- Every buffer the tour fills is made once, before the first measured frame. The tour allocates nothing in a frame, or its own garbage is in its reading.

**The last screen.** One still screen of plain text in a fixed-width face, short enough that a phone held sideways shows all of it in one screenshot, and a tablet certainly. Measure that at the phone and tablet sizes `tools/town/shot.mjs` emulates, and say what did not fit. It holds:
- the table, one row a view;
- the detail level, the canvas's size, the pixel ratio, the adapter's own words (`adapter.info`), whether timestamps were offered, and the browser's user-agent line: what `#diag` already prints;
- how long the page took to start, from the first script to the first frame shown, and the device memory and the JavaScript heap where the browser offers them, "not offered" where it does not (O31 names start time and memory beside frame time);
- the page's own version: something that ties a screenshot to a build, read from what the build already knows. If nothing in the page can say it without a change to `source/build.mjs`, which this order may change only to add a file's name to `FILES`, say so in the Result and leave it out;
- a Copy button that puts the same text on the clipboard, and one fixed sentence that says the reading has stayed on this device and is the visitor's to send or not.
- Every word of it is interface text. The Result quotes every sentence the page gained.

**The rules** (D45's, applied here):
1. Nothing is sent. The gate (`checks/build.sh`) already refuses anything loaded at run time; this order adds no request of any kind.
2. Nothing is stored by the measuring. If the scaler's own stored pixel count (`frame()` in `source/src/main.js`; map, point 6) would be changed by a tour, say what a tour leaves behind and whether a visitor's next ordinary visit is affected; mend it if it is.
3. The ordinary page is the same page. Without `#measure` the built `index.html` makes the same GPU calls in a frame as before, allocates nothing new in a frame, and shows no new control. Show this by reading the code path, by the views check, and by the nine pictures compared with the baseline.
4. It says how sure it is: a run in which the tab was hidden, the window resized or turned, or the device lost is marked "interrupted" on the last screen and shows no table.

**States against ways in.** Before calling Part A checked, fill this table in the record: what the visitor sees in every cell, each tried by script.

| | `#measure` in the address at load | `#measure` added to the address after load |
|---|---|---|
| a computer, mouse and keys | | |
| a touch device, upright and on its side (emulated) | | |
| the adapter has no timestamps | | |
| a key, a touch or the menu during the tour | | |
| the tab hidden, or the window resized, during the tour | | |
| the last screen is up: Esc, the corner button, a reload | | |
| `#diag` and `#measure` both asked for | | |
| the page fails to start (no WebGPU) | | |
| the detail level was changed in the menu before the run | | |

**`#diag`.** This order adds no pass, so `#diag` needs no new band. If the lane adds one after all, it gives `#diag` a band for it.

**If Part A cannot be built without changing the ordinary page's frame,** stop it, say why, and go on with Part B. The record then says that no device can be read and what would be needed.

### Part B: the headroom table, on the Mac

A script in `tools/measure/` drives the development page through `tools/town/shot.mjs`, as `tools/town/layers.mjs` does, and writes its data as JSON under `docs/measure/data/` and its tables into the record.

- **By pass.** Widen the timestamps so that each group of passes in the map's point 2 is timed by itself: water, sky table, sun shadow, town shadow, plant placing, scene, light shafts, bloom, composite. This lives in the development page, or behind a switch that the ordinary page never takes; rule 3 of Part A holds. Check that the groups add up to the whole-frame figure the page already has, and report the difference.
- **Inside the scene pass,** by difference: a development-only switch leaves out one kind at a time (the town, the plants, the sea, the land), and the table gives what each costs with the noise beside it. A kind whose cost is inside the noise is written "inside the noise", not as a number.
- **For each of the nine views, each detail level, and the Found and Inferred layers,** with the render scale held: once at full size, and once at 60%, the views check's floor. The second column is the true room a realism order has before the check fails.
- **Headroom** is 16.7 ms less the whole frame's GPU time. Give it for both columns.
- **Run the whole set three times,** not straight after each other. Report the spread, and name every cell where the runs disagree by more than 1 ms. The window's size and the pixel count go with every table.
- **What the timestamps can resolve.** Find out from Chrome's own documentation whether it rounds timestamp queries, and to what. Put the page's address and the date read in the record. If a group's time is at or under that step, say so in its cell.
- The JavaScript's own time for a frame, if it can be taken without allocating: the nine views, each level.

**If per-pass timestamps cannot be had** (the feature refuses more queries, or the reading is too coarse), stop that half and write the table from the whole-frame figure and the differences only. That is still a budget.

### Part C (offered, not required): long frames during a change

Work order 004 timed rare single frames of 250 to 840 ms during a change of layer at view 9 and did not find their cause; 36 later changes showed none (`HANDOFF.md`, "Whether a change of layer ever freezes").

- On the Mac: many changes of layer and many plays of the dig at views 7, 8 and 9, on each level, with every frame timed. A hundred of each is the aim; say how many were run. For every frame over 100 ms: when it came in the change, the layer's value then, and the JavaScript heap before and after.
- Run the plays at **3 seconds, which is what the page does (D69), and at 8,** the other option the page still carries in its development build.
- If a long frame is caught, say what was happening. If none is, say how many changes were watched and claim no more than that.
- In `#measure`: one change of layer down and up and one play at view 9, after the nine views, as two more rows.

If Part C is left out or stopped, Parts A and B stand by themselves and the record says that the question of 004 is still open.

### Chad's choices, decided

Chad answered the three choices of this order in words on 2026-12-17 ("8. Approved." to the integrator's leanings), so no chooser page is built (D73). Build to these answers and to nothing else:

| Choice | Decided |
|---|---|
| **Which detail levels one `#measure` run covers** | **The level the page is on.** One load, nothing stored, and no risk of crashing a weak device down a level (map, point 6). A visitor who wants another level picks it in the menu and runs again. |
| **How a visitor reaches it** | **Only by the address.** A tester is sent the link with `#measure` on it, or is not. No button is added to the menu. |
| **How a run starts** | **One press of the button that enters the world** ("Enter 1628 BCE"), so that a touch device is fullscreen as in a visit. |

Do not ask Chad what he saw on his own devices.

### The record

`docs/measure/README.md`, written for the lanes of 011, 013 and 014, who will read it as their budget:
- how to take a reading, on a device and on the Mac, with the commands;
- the headroom table, its spread, and how to read it;
- the table of states against ways in, filled;
- what Part C found or did not find;
- Chad's three answers, as built;
- what was tested and who looked. **It says in plain words that no iPad and no phone has run `#measure`,** unless one has, and that an emulated touch device in headless Chrome is this Mac's GPU;
- known gaps.

## Measure

Every time is this Mac's.

- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`, before and after.
- The page's size before and after (`cd source && npm run size`). It has no budget; report the figure and what `#measure` added.
- The JavaScript heap across a whole tour, with the `heap` step of `tools/town/shot.mjs`: the tour must not grow it.
- A `#measure` run on the released page in headless Chrome at a computer's size, an iPad's and a phone's, with a picture of each last screen.

## Known gaps

- **A reading from an iPad or a phone exists only if Chad or a tester chooses to send the screenshot.** The order is done without it. Nobody presses him, and nobody asks what he saw.
- **An emulated phone is the Mac.** Headless Chrome with a phone's window and pixel ratio draws on the Mac's GPU. It shows whether the last screen fits. It says nothing about a phone's speed.
- **Safari is not checked by script.** Whether `#measure` runs at all in Safari on an iPad or an iPhone is unknown until someone opens it there. The black sky of work order 005 is the precedent.
- **A frame rate has a ceiling.** The browser draws no faster than the display, and a phone in a power-saving mode may draw slower. The shortest frame on the last screen is there so that a reader can tell.
- **The GPU's time may be missing on the devices that matter most** (map, point 4).
- **The headroom table is one Mac's,** in use, good to about a millisecond. A later order's cost on an iPad cannot be read from it.
- **Nobody but an AI agent will have looked at the pictures** when the order ends. Say so.

## Done when

- `checks/build.sh` prints PASS.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS, and the nine pictures are the same as the baseline's, within the noise of the baseline's two runs. Say how they were compared.
- The released page opened with `#measure` ends on its last screen by itself after the one press, in headless Chrome, at each detail level (one run for each, with the level chosen in the menu first), and a script has read the screen's text and found a row for each of the nine views with no empty cell: a number, or the words "not offered".
- A run in which the tab is hidden or the window resized ends marked "interrupted": a scripted run with `tools/town/shot.mjs` shows it, and its picture is named in the Result.
- The table of states against ways in is filled in `docs/measure/README.md`, every cell from a scripted run.
- The headroom table is in `docs/measure/README.md` with three runs' spread, and its data is under `docs/measure/data/`.
- `git status` shows nothing uncommitted, and everything is committed on `task/010-the-page-measures-itself` (`git log --oneline main..HEAD`). Nothing is pushed or merged.
- The final report gives the Result: what was built part by part; which points of the map did not hold; every sentence the page gained, quoted; the headroom table in short; what Part C found, or that it was left out and why; the size before and after; any **Spec conflict** and **Harness note**; who looked at what (`AGENTS.md` §6); and the list of what is the integrator's.

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

- Any change to what the world shows: the sky, the town's finish, the plants. They are orders 011, 013 and 014, which follow this one in D71's sequence and read this table as their budget.
- A chooser page. Chad's answers are above (D73).
- Making the page faster. A slow pass is reported, not mended.
- The resolution scaler's rules and the detail levels' settings.
- `checks/views.mjs` and `checks/build.sh`. If the reading shows the views check should also drive `#measure`, say so in the Result; the integrator changes checks.
- Sending, storing or collecting a reading anywhere, and any page that gathers testers' readings.
- The Thera Test Flight page and any word to testers. They are Chad's.
- A headset, standpoints, the visitor's position, use without a connection.

## Result
(To be filled in by the worker's report and the integrator.)

## Review
(To be filled in after the review by another maker's model, the integrator's check, and Chad's look.)
