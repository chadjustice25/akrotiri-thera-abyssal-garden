# How the page measures itself, and what a frame costs on the Mac

The record of work order 010 (`docs/tasks/010-the-page-measures-itself.md`), written for the lanes of orders 011, 013 and 014, who read it as their budget. Everything here was measured on 2026-12-26 on one Mac, in use by other sessions at the time. **One iPad and one iPhone have since run `#measure`; their readings are in §12, and they are far slower than this Mac.** A touch device in the runs of §2 to §9 is headless Chrome with a tablet's or a phone's window on this Mac's GPU: it shows whether a screen fits, and says nothing about a tablet's or a phone's speed.

Contents: 1 in short · 2 a reading on a device (`#measure`) · 3 a reading on the Mac · 4 the headroom table and how to read it · 5 what the timestamps can and cannot say · 6 every state against both ways in · 7 long frames during a change (Part C) · 8 Chad's three answers, as built · 9 what was tested and who looked · 10 known gaps · 11 what the review changed · 12 the first readings from real devices · 13 the same devices at Low.

## 1. In short

- **`#measure` is built.** A page opened with `#measure` after its address says so in one line, and after one press of "Enter 1628 BCE" flies its nine viewpoints, one change of layer and one play of the excavation by itself, and ends 100 seconds later on one still screen of plain text that a visitor can screenshot or copy. Nothing is sent and nothing is stored. A run that was disturbed says "INTERRUPTED" and shows no figures. Without `#measure` the page makes the same WebGPU calls as before (§2, §6, §9).
- **It has been run only on this Mac,** by script, 39 times across every state the order listed and three the review added. Chad's iPad and iPhone have read it since (§12).
- **A row is three things together:** the frame rate, the size the page's scaler drew at, and (where the browser offers it) the GPU's time. The frame rate alone has a ceiling at the display's pace and says little.
- **The headroom, as the order defines it** (16.7 ms less the engine's GPU figure, at the display's pace, High detail, the Inferred layer, 1600 by 812): **3.7 to 12.0 ms at full size and 10.0 to 12.6 ms at 60%**, view by view in §4. The dear views are 1, 3 and 5 (the terrace from the sea, the whole island from high above, sea level inside the bay); the cheap ones are 7 and 8 (on foot in the town).
- **That figure overstates what a frame costs.** With the browser's frame rate uncapped the same frames take 3.1 to 7.0 ms at full size and 2.2 to 4.0 ms at 60%: a little under six tenths of the figure (0.58 in the middle cell). The figure is good for comparing before with after; it is not a cost in milliseconds (§5).
- **The page's scaler steers by that figure,** and at High views 1 and 5 read 12.9 and 12.4 ms at full size, 0.7 and 1.2 ms under the 13.6 ms at which it starts to lower the size. An order that adds to the picture will see the views check's scale fall from 100% at those views first; the check itself fails only under 60%, and there are 6.9 to 9.5 ms of figure before that (§4).
- **A pass's own timestamps cannot be added up on this GPU:** the nine groups' own times sum to two or three times the whole frame. Counted by when each group finishes, the scene pass is 68% to 91% of the frame at High; the light shafts, the bloom and the composite are a few tenths of a millisecond each, and the water, the sky table and the placing of the plants half a millisecond together (§4, §5).
- **Inside the scene pass the land and the sky are the dearest things today.** The town and the plants do not add to the frame where they fill the picture: at views 7 to 9 the frame is shorter with them than without (§4, §5). That is said of today's plain walls and leaves, which hide a dearer land: work added to their own shading is paid for in full (§4).
- **Part C found no long frame:** 216 changes of layer and 117 plays of the excavation, every frame timed, none over 33 ms. The question of work order 004 stays open, with a larger count against it (§7).
- **The page grew by 6,869 bytes,** from 207,063 to 213,932 (3.3%).

## 2. A reading on a device: `#measure`

**What the visitor does.** They open the page's address with `#measure` after it. The page loads as always, and above the button that enters the world it shows one line:

> This address ends in #measure, so the page will measure itself on this device. Press “Enter 1628 BCE” once and leave it alone for about a minute and a half: it flies to its nine viewpoints by itself and ends on one screen of figures. Nothing is sent and nothing is stored.

They press "Enter 1628 BCE" once (a click, a tap, or the Enter key). The page then flies the tour by itself and ends on one still screen of plain text. From the press to the last screen took 100 seconds in every whole run on the Mac.

**The tour.**

1. Whatever the visitor moved in the menu before the press goes back to what the world opens with: the Inferred layer, the afternoon, 25 May, the excavation at today, the excavated edge hidden, and since 2026-12-27 the sun and the moon at 4 times their size (a size chosen in the menu is still there at the next visit). The last screen names these as fixed. The detail level is the one the page is on (Chad's answer, §8).
2. A warm-up: 0.8 seconds at each of the nine viewpoints, not measured, because the first frames at a view compile its pipelines (the views check warms up the same way).
3. At each of the nine viewpoints of `POSES` in order: 4 seconds to settle, not measured, then 4 seconds measured.
4. At the ninth viewpoint, where the camera already stands: one change of layer, to Found and back, measured from its start to its end; then the layer goes to Found, which is not measured, and one play of the excavation is measured there from its start to its end. These are the two rows of Part C.

The menu takes no press once the tour has begun, and the page asks the browser to keep the screen on until the end (a phone left alone puts it out after half a minute, which would end the run as "the tab was hidden"; where the browser refuses, as some do when saving power, set the device's auto-lock to more than two minutes first).

The resolution scaler runs as it does in a visit. A row therefore gives the frame rate **and** the size the scaler drew at, together: either alone flatters. While the tour runs, the stats line's place shows what it is doing ("Measuring this device · view 3 of 9 · leave the page alone · Esc stops"), the corner button is not shown, the mouse is not taken, and every key but Esc, every touch and every click is ignored.

**Why 4 seconds and 4 seconds.** The order asked for the settling time to be chosen from what the scaler needs, measured at an iPad's window size. `tools/measure/settle.mjs` traced the scaler for 12 seconds after a jump to each view, at 1180 by 820 and pixel ratio 2, High detail. With GPU timing it changed the size at 0.5 and 8.6 s (view 1), at 2.5, 5.6 and 8.1 s (view 3), at 2.6 and 3.7 s (view 4), at 2.3, 3.3 and 4.8 s (view 5), at 3.4 s (view 6) and at 0.6 and 2.1 s (view 7), and not at views 2, 8 and 9. Without GPU timing it raised the size by a sixth about every 4 seconds until it reached 97%. So no settling time ends the scaler's corrections: it looks once a second and keeps stepping while the load sits near the edge of its band. Four seconds lets the first one or two corrections pass, keeps a whole tour to a minute and a half, and the row shows a range ("1180x612 (73-80%)") where the size changed while it was measured. A reader who sees a range knows the device sits at the scaler's edge at that view.

**The last screen.** Plain text in a fixed-width face, at most 87 characters a line, set in the largest lettering at which all of it is in the window. It holds:

- the title line with the date and time (UTC);
- the table: a row for each of the nine views and one each for "9 layer" and "9 dig". The columns are the mean frame rate; the 99th-centile and the slowest frame; how many frames took over 33 ms and over 100 ms; the shortest frame, which shows the display's own pace (16.7 ms on a 60 Hz display, 8.3 ms at 120 Hz, more where a device is saving power); the size drawn at and its share of the canvas's width; and the GPU's time for a frame. Where the browser's adapter offers no timestamps the GPU cell reads "not offered", never 0. Where it offers them but none came back while the row was measured it reads "no reading" (each reading is counted once, in the row in which it came back). A change or a play that is not over within a minute shows no figures and says so;
- three lines that say what the rows are and what was fixed;
- the detail level, the canvas's size, the pixel ratio and the canvas's format; the adapter's own words and whether GPU timing was offered; how long the page took to start, from the first script to the first frame; the device memory and the JavaScript heap before and after the run, "not offered" where the browser does not give them; the browser's user-agent line;
- the page's own number: "Page 037e6b56 (198850 characters of script)". It is a hash the page takes of its own script (FNV-1a, 32 bits), so it ties a screenshot to a build with no change to the build script. `node tools/measure/version.mjs` prints the same number for the `index.html` in a checkout;
- a Copy button, and one sentence: "This reading has stayed on this device: nothing was sent and nothing was stored. It is yours to send, or not. To see the world, open this address without #measure."

After the last screen nothing more is drawn and nothing is heard; a reload takes the reading again.

**How to read a row.** The frame rate has a ceiling: the browser draws no faster than the display, so "60.0" with a shortest frame of 16.5 says the device kept the display's pace, not how much room it had. The room shows in the size drawn at (100% is the canvas's own size; the scaler lowers it when the device is slow) and, where it is offered, in the GPU's time. §5 says why the GPU's time is an upper figure and not the cost of a frame.

**An interrupted reading.** A run in which the tab was hidden, the window was resized or the device turned, the graphics device was lost, or Esc was pressed ends at once on the last screen with one line in place of the table, and shows no figures:

> INTERRUPTED: the tab was hidden. This reading shows no figures. Load the page again to take it.

The reasons it can give are "the tab was hidden", "the window was resized or turned", "the graphics device was lost" and "Esc was pressed". The window's size counts from the end of the warm-up, 7.2 seconds after the press, because a touch device goes fullscreen and turns just after the press.

**The rules, as built** (D45's, applied here).

1. *Nothing is sent.* The page makes no request of any kind; the gate refuses anything loaded at run time, and passes.
2. *Nothing is stored by the measuring.* A page opened with `#measure` does not write the scaler's pixel count (`abyssal`), so a tour leaves a visitor's next ordinary visit as it was. Nor does it write the mark `abyssalLoad`, which every ordinary load sets while the world is built and which lowers the detail level at the next visit if the load crashed; and if the graphics device is lost before the press, it says so and stores no lower level (`s12`). What is still written is what choosing a look writes on every load (`theraLook`), and an empty `abyssalLoad` 15 seconds after the load, which clears a mark an earlier visit may have left. One thing is stored on the way, by the menu and not by the measuring: a visitor who changes the detail level in the menu before the run stores that level, as the menu always does, and it stays for their next visit.
3. *The ordinary page is the same page.* Without `#measure` the hooks in `main.js` are one comparison of a number that stays 0 in `frame()`, one each in the key, mouse and touch handlers, one in the scaler's line that stores its size, and one listener that loads the page again when `#measure` is put on its address; `measure.js` makes no buffer and adds no listener of its own. `tools/measure/calls.mjs` counted every WebGPU call of 300 frames at views 1 and 9 in the page before the order and after it: the same 25 kinds of call at each view, each the same number of times. (The script lets a count differ by one frame's worth, because a read-back can land on either side of the count's edge: in an earlier run two did, 299 against 300.) It counts calls at rest at two views and does not compare their arguments; that the frame is unchanged elsewhere rests on reading the difference in the source, which the review did. The views check passes, and its nine pictures differ from the baseline's as any two runs of one page differ from each other (§9).
4. *It says how sure it is.* See "An interrupted reading" above.

**What a tester needs to know.** The link with `#measure` on it; one press; leave the device alone; screenshot the last screen or press Copy. If the page cannot start (no WebGPU), the failure screen says so and adds "Nothing was measured. This browser: " and the browser's user-agent line, so that a screenshot of the failure is a reading of a kind too.

## 3. A reading on the Mac

Every script drives headless Chrome on the Mac's real GPU through `tools/town/shot.mjs`. Run one at a time: two browsers share the GPU, and each spoils the other's figures.

| What | Command | Writes |
|---|---|---|
| Every state of `#measure` against both ways in (39 runs, about 40 minutes; they do not read speed, so they may be split over several browsers with `--only` and a `--data` file each) | `node tools/measure/states.mjs` (one cell: `--only s5-hidden`) | `docs/measure/data/states.json`; pictures in `.harness/views/010/states/` |
| Is a last screen whole? | `node tools/measure/read.mjs FILE` (the screen's text, as Copy gives it) | PASS or FAIL |
| The page's number for a build | `node tools/measure/version.mjs [index.html]` | the "Page" line |
| The ordinary page's WebGPU calls, before the order and after | `node tools/measure/calls.mjs` | `docs/measure/data/calls.json` |
| Two runs of the views check, picture against picture | `node tools/measure/same.mjs DIR_A DIR_B ...` | a table of differences |
| The scaler after a jump to each view | `node tools/measure/settle.mjs` | a trace |
| The headroom runs (about 30 minutes a run) | `cd source && node build.mjs --dev --only none --out dev-none.html`, then `node tools/measure/headroom.mjs --run 1` | `docs/measure/data/headroom-run1-{high,medium,low}.json` |
| The headroom tables | `node tools/measure/tables.mjs` | `docs/measure/headroom.md` |
| Long frames during a change | `node tools/measure/changes.mjs --run 1` | `docs/measure/data/changes-run1.json` |

`dev-none.html` is the development page without work order 003's prototypes. It is never committed. The development page gained four things for this order, all in `source/src/dev.js` and none in the released page:

- `dev.passes(ms)`: each group of passes timed by itself with a second, wider set of timestamps (18 where the engine has 2), each group's finish counted from the frame's beginning, the whole frame from the same timestamps, the length of every frame, and the JavaScript's own time for a frame;
- `dev.leave(kind)`: one kind of thing is left out of the scene pass (`'town'`, `'plants'`, `'sea'`, `'land'`, `'sky'`; `''` puts it back);
- `dev.shadows(1)`: both shadow maps are drawn in every frame, as while the hour or the date moves;
- `dev.change(to)` and `dev.play()` now also list every frame over 100 ms, with the layer and the excavation's step at that frame, and give the JavaScript heap before and after.

`tools/town/shot.mjs` gained, for this order: `--hash NAME`, `--init 'JS'` (script run before the page's own), `--nodive` (it does not press the button), `--nolevel` (it stores nothing before the page loads), `--chrome 'FLAGS'` (more switches for the browser), and the steps `click` (a real mouse click on an element) and `cdp` (any command of the browser's debugging protocol). What it does for the orders before this one is unchanged.

## 4. The headroom table

The full tables, made by `node tools/measure/tables.mjs` from the runs' JSON, are in [`headroom.md`](headroom.md): for each detail level, both layers, all nine views, at full size and at 60%. This section gives the table in short and says how to read it.

**How it was measured.** The development page (`dev-none.html`) in headless Chrome 159.0.8154.113 on the Mac's GPU ("apple", "metal-3"), window 1600 by 900: the canvas is 1600 by 812, drawn at full size (**1,299,200 pixels**) and with the render scale held at 60% of the width (960 by 488, **468,480 pixels**, the floor of the views check). The world as it opens: the afternoon, 25 May, the excavation at today. Each cell was measured for 1.5 seconds after a settling time. The whole set was run three times on 2026-12-26, not straight after each other (15:31, 16:38 and 17:14 PST, with the Part C watch and a pause between them); Medium was run five times (two more, at 17:47 and 17:58), because its first two runs were disturbed (§5). Every figure is the median of a cell's runs, and "±" is half the distance between its highest and lowest run.

**Three readings, and what each one is.**

1. **The engine's figure** ("figure"): the GPU's time for a whole frame by the engine's own two timestamps, with the browser drawing at the display's 60 frames a second. It is what the stats line shows as "GPU", what a `#measure` screen shows as "GPU ms", and what the page's scaler steers by: above 13.6 ms it lowers the size, below 9.8 ms it raises it. **Headroom as the order defines it is 16.7 ms less this figure** ("left").
2. **The cost of a frame** ("cost"): the length of a frame when the browser is told to draw as fast as it can, so that the GPU never waits. It is the mean frame of the cell, and is 0.53 to 0.65 of the figure in 66 of the 72 cells of the High and Low tables (0.58 in the middle one) and up to 0.75 in the other six. §5 says why the two differ and which to trust for what.
3. **Pass by pass, and inside the scene pass by difference**: where the frame goes.

**The table in short: High detail, the Inferred layer.** (Copied from `headroom.md`, "In short", which has the Found layer and the other levels.)

| view | figure, full size | left | cost, full size | figure, 60% | left | cost, 60% | 13.6 less the figure at 60% |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 12.9 ±0.6 | 3.7 | 7.0 ±0.1 | 6.5 ±0.5 | 10.1 | 4.0 ±0.1 | 7.1 |
| 2 | 9.3 ±0.7 | 7.4 | 5.3 ±0.5 | 5.2 ±0.3 | 11.4 | 2.9 ±0.0 | 8.4 |
| 3 | 11.1 ±0.3 | 5.5 | 6.2 ±0.4 | 5.7 ±0.3 | 11.0 | 3.4 ±0.1 | 7.9 |
| 4 | 8.9 ±0.2 | 7.7 | 5.3 ±0.1 | 5.3 ±0.4 | 11.4 | 2.9 ±0.1 | 8.3 |
| 5 | 12.4 ±0.4 | 4.3 | 6.8 ±0.3 | 6.7 ±0.4 | 10.0 | 3.7 ±0.1 | 6.9 |
| 6 | 10.5 ±0.3 | 6.2 | 6.5 ±0.7 | 5.7 ±0.1 | 11.0 | 3.2 ±0.1 | 7.9 |
| 7 | 5.1 ±0.2 | 11.6 | 3.4 ±0.3 | 4.1 ±0.1 | 12.5 | 2.3 ±0.0 | 9.5 |
| 8 | 4.7 ±0.1 | 12.0 | 3.1 ±0.1 | 4.1 ±0.2 | 12.6 | 2.2 ±0.0 | 9.5 |
| 9 | 7.7 ±0.5 | 8.9 | 4.7 ±0.2 | 5.8 ±0.2 | 10.8 | 3.1 ±0.1 | 7.8 |

**The other layers and levels, in ranges over the nine views** (milliseconds; each range is lowest to highest view):

| level, layer | figure, full size | 16.7 less it | cost, full size | figure, 60% | 16.7 less it | cost, 60% |
|---|---:|---:|---:|---:|---:|---:|
| High, Inferred | 4.7 to 12.9 | 3.7 to 12.0 | 3.1 to 7.0 | 4.1 to 6.7 | 10.0 to 12.6 | 2.2 to 4.0 |
| High, Found | 5.0 to 12.0 | 4.7 to 11.7 | 3.1 to 7.6 | 3.6 to 6.6 | 10.1 to 13.1 | 2.0 to 3.8 |
| Medium, Inferred | 5.3 to 11.3 | 5.3 to 11.4 | 3.2 to 6.8 | 4.1 to 7.3 | 9.4 to 12.5 | 2.3 to 4.8 |
| Medium, Found | 4.9 to 11.4 | 5.2 to 11.8 | 3.1 to 7.9 | 3.5 to 6.4 | 10.3 to 13.2 | 2.0 to 5.4 |
| Low, Inferred | 3.2 to 6.7 | 10.0 to 13.5 | 1.9 to 3.7 | 2.5 to 3.4 | 13.2 to 14.2 | 1.4 to 2.0 |
| Low, Found | 2.7 to 5.9 | 10.7 to 13.9 | 1.7 to 3.5 | 1.8 to 3.0 | 13.7 to 14.9 | 1.2 to 1.8 |

**Where the frame goes** (High, Inferred, full size; `headroom.md` has the rest).

- **The scene pass is nearly all of it.** Counted by when each group of passes finishes, the scene pass adds 3.5 to 11.7 ms: between 68% and 91% of the frame at every view. The water texture, the sky table and the placing of the plants together finish 0.5 ms into the frame at every view and level. The light shafts add 0.2 to 0.3 ms, except at view 6, where they add 1.4 ms (0.75 ms at 60%); the bloom 0.2 to 0.4 ms; the composite 0.3 to 0.5 ms. At 60% the light shafts are at or under the 0.1 ms step of the timer at views 1 to 4.
- **The two shadow maps**, drawn in every frame as while the hour or the date moves, add 0.46 ms at view 8 on High and 0.2 to 0.3 ms at six views on Low (uncapped, by difference); elsewhere the difference is inside the noise.
- **Inside the scene pass, by difference** (the frame as it is, less the frame with one kind left out, uncapped, by the mean frame). On High at full size **the land** adds 0.6 to 2.3 ms at every view but 6. **The sky** adds 2.15 ms at view 1, 1.6 at view 3, 2.3 at view 5, 1.0 at view 4 and 0.3 to 0.5 at views 7 and 9; at views 2, 6 and 8 it is inside the noise. At 60% the land adds 0.5 to 1.8 ms and the sky 0.3 ms at view 1 and less than the noise at most others. **The sea** is inside the noise at full size on High at most views and adds 0.2 to 0.7 ms at 60%, and 0.2 to 0.6 ms on Low. **The town and the plants do not add to the frame where they fill the picture: at views 7 to 9 the frame is *shorter* with them than without them**, by 0.5 to 1.0 ms for the town and by 1.35 to 2.1 ms for the plants (High, full size). §5 gives the likely reason. At the far views they are inside the noise at full size on High, but for a few tenths at views 3 and 5.
- **The JavaScript's own time for a frame** is 0.14 to 0.25 ms at every view on High (median over all cells 0.18 ms), 0.16 to 0.34 ms on Medium and 0.12 to 0.31 ms on Low. It allocates nothing new for the measurement: two clock readings a frame.

**The spread.** On High and Low the three runs of a cell agree to within about ±0.5 ms for the figure and ±0.3 ms for the cost; the figure at full size on High is the least steady (±0.6 to ±0.9 ms at views 1 and 2). `headroom.md` ends with the list of every whole-frame cell whose runs are more than 1 ms apart: 89 cells. Of those, 73 are Medium's, 14 High's and 2 Low's; High's are all at full size. (The shares of single passes are not in that list: the scene pass's own runs differ by up to 2 ms at High view 1.)

**How to read it, for an order that adds to the picture.**

- **The check that binds is the views check: 55 frames a second at no less than 60% of the canvas's width.** A view falls under 60% when the scaler, which steers by the figure, still reads over 13.6 ms at 60%. On this Mac at High the figure at 60% is 4.1 to 6.7 ms, so there are **6.9 to 9.5 ms of the figure** between today's page and that edge (last column of the table above), least at views 5 and 1.
- **The first thing a dearer picture will show is the scale, not the frame rate.** At full size on High, views 1 and 5 read 12.9 and 12.4 ms: 0.7 and 1.2 ms under the 13.6 ms at which the scaler begins to lower the size. The baseline's two runs of the views check drew all nine views at 100%. An order that adds a millisecond of figure at view 1 will see the views check report less than 100% there, and should say so and by how much; that is not a failure of the check.
- **A millisecond of cost is not a millisecond of figure.** The figure is about 1.7 times the cost at these loads (§5). An order that measures its own addition should measure both, the same way, before and after: `node tools/measure/headroom.mjs --run 1 --levels high --views 1,5,9 --data <a folder of its own>` on the page before and on the page after, then the views check. (`--data` keeps its runs out of this order's table.)
- **Budget against the figure, not against the cost.** 16.7 less the figure understates what this GPU could still do (by cost the page has 9.7 to 13.6 ms of a 16.7 ms frame to spare at full size on High, where the figure says 3.7 to 12.0), but the scaler and the views check both go by the figure. So what an order can spend before the page changes is the figure's margin: at view 1 about 0.7 ms of figure before the size begins to fall, and at view 5 about 6.9 ms before the check fails. Neither says what an iPad has.
- **What is cheap today may not stay so.** The town and the plants come out near free because their plain shading hides a dearer land. A heavier finish on a wall (order 013) or a leaf (014) is paid for on every pixel it covers, and a shader that discards may lose the saving as well.
- **Budget by view, not by an average.** Views 1, 3 and 5 (the terrace from the sea, the whole island from high above, sea level inside the bay) are the dear ones; views 7 and 8 (on foot in the town) cost less than half as much. A change to the sky or the sea is paid at views 1, 3 and 5; a change to the town's finish at views 7 to 9, where there is the most room.
- **A cost inside the noise is not zero.** It is under the size of the "twice" column of its row: 0.15 to 1.4 ms on High at full size, 0.35 ms or less on High at 60%, 0.4 ms or less on Low.

## 5. What the timestamps can and cannot say

Four things were found that the order's map did not know. A later order's measurements rest on them.

**1. Chrome rounds every timestamp to 0.1 ms.** From Chrome's own pages, read on 2026-12-26: "timestamp queries are quantized with a resolution of 100 microseconds" (`https://developer.chrome.com/blog/new-in-webgpu-121`, "Timestamp queries in compute and render passes"), and the same step in `https://developer.chrome.com/blog/new-in-webgpu-120`, "Timestamp queries quantization", which also names the switch that turns the rounding off for development: the flag "WebGPU Developer Features" at `chrome://flags/#enable-webgpu-developer-features`. (Neither page's publication date was in the text as fetched.) These runs did not turn it off: they measure the browser a visitor has. So a single frame's figure is a difference of two readings each rounded to 0.1 ms. The tables give means over about 90 frames, which can show finer steps, but a pass's share of 0.10 ms or less is at or under the step and is marked "≤ step" in `headroom.md`. The 121 page also warns that a GPU may reset its counter now and then; the development page drops a frame whose figures are below 0 or over a second, and none was dropped.

**2. On this GPU a pass's own time is not the time the GPU spent on it.** The order asked for each group of passes to be timed by itself and for a check that the groups add up to the whole frame. They do not: the sum of the nine groups' own times, each from its beginning to its end, is 2.3 to 3.5 times the whole frame (44.4 ms against 12.9 ms at view 1 on High). The light shafts, a single full-screen pass, "took" 10.4 ms by their own timestamps at view 1. The passes' times overlap: a pass's beginning is stamped long before the GPU reaches its pixels, while the passes before it are still being drawn. What does add up is **when each group finishes**, counted from the frame's first timestamp: from the scene pass on, the finishes come in the order of the passes (the water, the sky table and the placing of the plants finish within half a millisecond of one another, in no fixed order, and are given as one figure), and what a group adds to the frame is its finish less the finish of the group before it. `dev.passes()` returns both, and the pass-by-pass tables use the finishes. By construction those shares sum to the whole in each run, though the medians over the runs that the tables show can miss it by a few tenths; the check that is left is the whole by the wider timestamps against the engine's own figure for the same cell, measured just before it: they differ by −0.75 to +0.44 ms on High at full size, inside the spread of the runs.

**3. The engine's GPU figure overstates what a frame costs, by a factor of about 1.7 at these loads.** With the frame rate at the display's pace the figure at view 1 on High is 12.9 ms. Told to draw as fast as it can (`--disable-frame-rate-limit --disable-gpu-vsync`), the same browser draws the same view every 7.0 ms: about 143 frames a second. Across every view, both layers and both sizes on High and Low the cost is between 0.53 and 0.65 of the figure in 66 cells of 72, and at most 0.75. There are two likely reasons, which this order did not tell apart or check against the maker's documents. One: the GPU runs slower when it has time to spare within a frame, and the timestamps measure the time it took, not the work. Two: the time between a frame's first and last timestamp includes time in which the GPU is not working on that frame. (An earlier form of this record gave the few timestamps that came back uncapped as evidence for the second. The review withdrew that: in 83 uncapped cells some of them belong to the cell before, as passes that were not drawn show. `dev.passes()` now lets such readings go. No table used them.) Two things from Part A fit either. At an emulated tablet's size (2360 by 1640 pixels) the page given no timestamps, which then steers by the frame rate, raised its size step by step to 97% of full size, where with timestamps the scaler kept the size lower and went on changing it (§2, "Why 4 seconds and 4 seconds"; `tools/measure/settle.mjs`). And during the changes of Part C single frames read up to 17.2 ms while every frame kept the display's pace.

What follows from it:
- The figure is good for comparing one frame with another on the same device at the same pace: before and after a change, one view against another. It is not the cost in milliseconds, and "16.7 less the figure" is less room than there is.
- **The page's scaler steers by the figure.** On this Mac it would lower the size at a load the GPU can carry at twice the pace. Whether it does the same on an iPad or a phone is not known, and is the first thing a `#measure` screen from one would show: a row at 60 frames a second, a size well under 100%, and a GPU figure near 12 ms would be the same pattern. **This is a finding about the scaler for the integrator; the scaler's rules are outside this order, and nothing was changed.**
- The cost has limits of its own. It is the length of a whole frame in a browser that is never run this way by a visitor, with everything the browser does for a frame in it, not the GPU's time alone. Uncapped, the GPU's timestamps come back to the page for only a few frames of a cell, and in some cells for none (a reading in 136 to 151 of 161 cells on High, 115 to 151 on Medium, 159 to 161 on Low), so there is no pass-by-pass table uncapped, and about once a second Chrome holds the page's frames back for 0.2 s and hands them over in a burst a fraction of a millisecond apart; the tables therefore use the mean frame of each cell, in which the held time and the burst cancel. (They first used the median, which the many short frames of a burst pull down: it read the sky at view 1 as 3.45 ms where the mean reads 2.15.)

**4. A kind's cost by difference can be negative, and that is real.** `dev.leave(kind)` drops the draws of one kind from the scene pass. What that kind hid is then drawn in its place, so the difference is the frame with the kind against the frame without it, not the kind's own pixels alone. In the town (views 7 to 9) the frame is 1.35 to 2.1 ms *longer* without the plants on High at full size, and 0.5 to 1.0 ms longer without the town on High and on Low. The likely reason, again not checked against the maker's documents: this GPU shades only the front-most opaque surface of a pixel, the land's shading costs more per pixel than a wall's or a leaf's, and a wall or a leaf in front of the land spares the land's. For orders 013 and 014 this says two things. On this Mac, opaque things added in front of the land are close to free while the land stays as dear as it is. On a GPU that draws every surface in the order given, which is most desktop graphics cards, the same things would be paid in full on top of the land; this table cannot say what they cost there.

**Not understood, and said so.**

- **The sky at 60%.** By difference the sky adds 1.6 to 2.3 ms at views 1, 3 and 5 at full size on High. At 60% of the width it covers 36% of the pixels, and a cost that followed them would be 0.6 to 0.8 ms; the runs read 0.15 to 0.45 ms, most of it inside the noise. The reason was not found, so do not scale the sky's cost by the pixels.
- **View 1 at full size reads lower at the end of a run.** The same frame measured at the end of each run, after the render scale had been lowered and set back (the last table of each level in `headroom.md`), reads 10.65 ms by the figure and 5.6 ms by cost on High, against 12.9 and 7.0 in the run's main pass. View 9 and the 60% cells show no such difference, and Low does not either. The views check's own readings of view 1 on the same day ran from 8.5 to 12.9 ms across six undisturbed runs of a page that draws the same frame, so the figure at this view is the least steady in the table whatever is done; why is not known. In the same last table view 9 uncapped reads 4.2 ms at 40% of the width, more than at 60% (3.1 ms), in every run on High and Medium and not on Low; the 40% cell is the first after the browser starts.
- **Medium was disturbed.** In Medium's first two runs (15:41 and 16:48) 23 and 29 of the 161 uncapped cells had a median frame of over 9 ms, where the same cells in its other three runs and in every run of High and Low have none or one; run 1 also read 9.7 to 12.8 ms at the display's pace at 60% in five cells that read 3.4 to 6.2 in the other runs. Both runs came straight after a High run and before a Low run that were steady, so the disturbance was not the Mac as a whole for those minutes; what it was is not known. Two more runs were added (17:47, 17:58), and both were steady. Medium's figures are therefore the median of five runs, which the two disturbed runs do not move, and its "±" is wide. **Medium's table by difference is not usable:** a kind counts as a finding only where every run agrees, so nearly every cell reads "inside the noise". At the display's pace Medium reads within a millisecond of High at every view except views 1 and 5 on the Inferred layer at full size, where it is 2.1 and 1.5 ms lower. That is as expected: Medium differs from High in the size of the shadow maps and two other sizes set in `quality.js`, not in the anti-aliasing or the pixel count.

## 6. Every state against both ways in

Each cell was tried by `tools/measure/states.mjs` on the released page; what the page showed is in `docs/measure/data/states.json` under the run's name, and its pictures are in `.harness/views/010/states/<run>/` (ignored by git). "At load" is `#measure` in the address when the page is opened. "After load" is `#measure` put into the address of a page that is already open: the page then loads itself again, and from there it is the same as at load. (It also loads itself again when `#measure` is taken off the address of a page that was opened with it.)

| | `#measure` in the address at load | `#measure` added to the address after load |
|---|---|---|
| **a computer, mouse and keys** (`s1`) | The opening page with the line above the button. One click: the tour, 100 s, the progress line where the stats line is, no corner button, the mouse not taken. The last screen with all eleven rows; `read.mjs` PASS. Copy puts the same text on the clipboard and the button reads "Copied". | Before: the ordinary opening page, no line. With `#measure` added the page loads again and shows the line. The Enter key starts the tour; the rest as at load. |
| **a touch device, upright and on its side** (`s2`: 1180 by 820 and 820 by 1180 at pixel ratio 2; at load also 844 by 390, 390 by 844 and 667 by 375) | One tap starts the tour; the last screen has all eleven rows and all of it is in the window: 18 px lettering at the tablet's sizes, 8 px at 844 by 390 and at 667 by 375. Upright, the whole page is turned on its side, as the ordinary page is on an upright touch device, and the last screen with it. The page picked Medium detail here because headless Chrome reports this Mac's memory; Safari reports none, and there a touch device opens at Low. The page asks for fullscreen at the tap as in a visit; headless Chrome did not give it. | The same, at the tablet's two sizes. |
| **the adapter has no timestamps** (`s3`) | The tour runs whole. Every GPU cell reads "not offered" and the adapter's line reads "GPU timing not offered". No cell reads 0. | The same. |
| **a key, a touch or the menu during the tour** (`s4`) | The keys 5, W (held 1.5 s), H, K, T, L and M and a click on the scene change nothing: the progress line still reads "view 2 of 9", the layer and the hour stand, the mouse is not taken, the menu does not open. On the development page the camera's place and direction, the layer, the hour, the date, the dig and the edge read the same before and after (`s4-camera`). A tap and a dragged finger change nothing (`s4-touch`, and by the camera `s4-touch-camera`). Esc ends the run: "INTERRUPTED: Esc was pressed." | The same. |
| **the tab hidden, or the window resized, during the tour** (`s5`) | Another tab opened in front: "INTERRUPTED: the tab was hidden." The window made 1300 by 700: "INTERRUPTED: the window was resized or turned." A touch device turned upright: the same words. A resize during the warm-up does not end the tour. The graphics device lost (the browser's GPU process killed): "INTERRUPTED: the graphics device was lost."; the page does not load itself again and stores no lower detail level. No interrupted screen shows a row of the table; the lines on the device stay, with the start time and the heap. | The same, all five. |
| **the last screen is up: Esc, the corner button, a reload** (`s1`) | Esc, the keys 3 and H, and a click where the corner button would be change nothing: the same text stays up and there is no corner button. A reload brings back the opening page with its line, ready for another reading. | The same. |
| **`#diag` and `#measure` both asked for** (`s7`: `#diag#measure` and `#measure#diag`) | Neither. Each is read as the whole of what follows the address, so the page is the ordinary page: no line, no bands, and the world is entered as always. | Put on an ordinary page: the same, and the page does not load itself again. (Not run by script, read from the code: a page opened with `#diag` and then given `#diag#measure` keeps its bands until it is loaded again, and a page opened with `#measure` loads itself again whatever its address is changed to.) |
| **the page fails to start (no WebGPU)** (`s8`) | The failure screen: "This scene needs WebGPU. Try a current Chrome or Edge. Nothing was measured. This browser: " and the user-agent line. No line above a button, no tour. | Before: the ordinary failure sentence. With `#measure` added the page loads again and shows the longer one. |
| **the detail level was changed in the menu before the run** (`s9`) | A click on Medium in the menu loads the page again with `#measure` still on its address, and the line is there. One click: the tour at that level; the last screen reads "Detail Medium". From a stored Low, a click on High does the same: "Detail High" (`s9-high`). | The same with Low: "Detail Low". |
| **other things were changed in the menu before the run, or it is pressed again as it fades** (`s10`) | Found, Night, an autumn date and the excavated edge chosen first, and Night clicked a tenth of a second after the press: the tour runs in Inferred, in the afternoon, on 25 May, with the edge hidden. The screen lock is asked for once and let go once. | Not run: from the load on it is the same page. |
| **the timestamps stop coming back during the tour** (`s11`) | The rows after that read "no reading" in the GPU column, not the last figure that came. | Not run, as above. |
| **the graphics device is lost before the press** (`s12`) | "The graphics device was lost. Reload the page to try again." The page does not load itself again and stores no lower level. | Not run, as above. |

## 7. Long frames during a change (Part C)

**What was asked.** Work order 004 timed rare single frames of 250 to 840 ms during a change of layer at view 9 and did not find their cause; 36 later changes showed none. This order offered a larger watch.

**What was run** (`node tools/measure/changes.mjs --run 1 --changes 12 --plays3 8 --plays8 5`, 2026-12-26, the development page, the render scale held at full size, 1600 by 812): at each of views 7, 8 and 9, on each of the three detail levels, 12 changes from Inferred to Found and 12 back, then from the Found layer 8 plays of the excavation at 3 seconds, which is what the page does (D69), and 5 at 8 seconds. That is **216 changes of layer and 117 plays, 333 in all, and 121,515 frames, every one timed.** The aim was a hundred of each: there were 216 changes, 72 plays at 3 seconds and 45 at 8.

**What was found: no long frame.** Not one frame took over 33 ms, on any level, at any of the three views. The slowest single frame of the whole watch took 21.2 ms (one play at 8 seconds, view 9, Low); the lowest frame rate over any half second was 59.5. So the list of frames over 100 ms, which the script would have filled with the moment in the change, the layer's value and the excavation's step, is empty, and there is nothing to say about what was happening in one.

| level | 72 changes of layer: slowest frame | 24 plays at 3 s | 15 plays at 8 s | frames over 33 ms |
|---|---:|---:|---:|---:|
| High | 18.9 ms | 18.3 ms | 18.9 ms | 0 |
| Medium | 20.9 ms | 17.9 ms | 17.9 ms | 0 |
| Low | 18.5 ms | 17.8 ms | 21.2 ms | 0 |

**The heap.** The JavaScript heap was read before and after every change without collecting, since a collection forced between changes would hide the pause it may be. During a change it moved by between −20.5 MB and +2.1 MB: the browser collected garbage in the middle of several changes (the heap fell by 5.4, 5.9 and 20.5 MB in the three largest), and none of those changes has a frame over 18 ms. A collection of that size did not make a long frame here.

**The GPU's figure during a change.** The engine's whole-frame figure rose as high as 17.2 ms in single frames at view 9 on High (16.1 on Medium, 12.4 on Low) while the frames kept the display's pace. §5 says why that figure can pass 16.7 ms without a late frame.

**In `#measure`.** The two rows "9 layer" and "9 dig" time one change to Found and back and one play at view 9 on the released page, with the scaler running. In the lane's 14 whole tours (the page of `bf6304c`, whose `states.json` is in git's history; its "9 dig" row also held the change to Found, §11) neither row has a frame over 100 ms. In nine tours neither has one over 33 ms. In four tours run between 18:28 and 18:36 PST, while the Mac was busy with other work, 3 to 29 frames of the "9 layer" row and up to 11 of the "9 dig" row took two of the display's intervals (33 ms), and one took three (50 ms); the rows at rest in the same tours show the same (up to 24 such frames at views 1 and 5, and sizes down to 46% of the width at the emulated tablet's pixel count), so that is the Mac in those minutes and not the change. One more tour (the small phone's size, 18:21) has a single 33 ms frame in "9 dig" and none at rest. Those four tours are also what a `#measure` screen looks like on a device that is short of room: frames at 33 ms and a range of sizes, row by row.

**What this does and does not say.** With the 36 changes watched after work order 004, 252 changes of layer and 117 plays have now been timed on this Mac without one long frame. That does not show the frames of 004 cannot happen: they were rare, their cause was never found, and this watch was one Mac, one browser, one afternoon, with the render scale held. **The question of 004 stays open, with a larger count against it.** On a device, a long frame during a change will now show in the ">100ms" column of the "9 layer" and "9 dig" rows of a `#measure` screen.

## 8. Chad's three answers, as built

| Choice | Decided (2026-12-17) | As built |
|---|---|---|
| Which detail levels one run covers | The level the page is on. | One load, one level. The run reads `LV` as the page set it at load and prints it ("Detail High"). A visitor who wants another level picks it in the menu, which loads the page again with `#measure` kept, and presses again (§6, `s9`). |
| How a visitor reaches it | Only by the address. | `location.hash === '#measure'`, read once at load. No button, no menu row, no key. The page listens for a change of the address only to load itself again when `#measure` is put on or taken off. |
| How a run starts | One press of the button that enters the world. | The press calls the same `go()` as a visit: the sound starts and a touch device is asked for fullscreen and landscape. Then the tour takes the camera. |

## 9. What was tested, and who looked

**Checks.**

- `bash checks/build.sh`: PASS, 213,932 bytes, nothing loaded at run time. Before the order: PASS, 207,063 bytes. (213,479 as the lane built it.)
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`: PASS twice before any change (`.harness/views/010-baseline-1`, `-2`: all nine views 60 fps at 100%), PASS three times after Part A as first committed, and PASS twice on the final page (`010-after-b`, `-b2`: every view 60 fps at 100%). Of the three after Part A: the first (`010-after-a`) drew views 1, 3 and 5 at 89%, 90% and 92%: a browser of this lane's own, left behind by a run it had stopped, was still drawing a tour on the same GPU. With that browser stopped, the next two (`010-after-a2`, `-a3`) drew every view at 60 fps and 100%.
- **The nine pictures against the baseline's.** `tools/measure/same.mjs` decodes the JPEGs and gives, for each view and each pair of runs, the mean difference of a pixel (0 to 255) and the share of pixels more than 16 apart. The baseline's two runs differ from each other by a mean of 1.92 at view 1, 8.09 at view 5, 7.05 at view 6 (the sea moves) and at most 0.09 elsewhere. The final page's two runs differ from the baseline's runs by 0.21 to 2.61 at view 1, 5.47 to 8.77 at view 5, 3.18 to 8.83 at view 6, and at most 0.12 elsewhere; they differ from each other by 2.61, 7.97 and 6.47 at those three views and at most 0.10 elsewhere. So any two runs, of the same page or not, differ by the same amounts: views 1, 5 and 6 show the sea, which is at another moment of its motion in each run, and the other six views are the same to a tenth of a level. The baseline's noise is known from one pair only, and at views 5 and 6 the largest difference from it (8.77, 8.83) is a little over that pair's own (8.09, 7.05). The pictures of views 1, 5 and 6 from the baseline and from the final page were also looked at side by side by this lane: the same picture but for the water's glints and ripples.
- `node tools/measure/calls.mjs`: PASS (§2, rule 3). The JavaScript heap of the ordinary page, collected, after 20 seconds at rest: 1,365,188 then 1,362,548 bytes before the order; 1,372,728 then 1,370,076 after it.
- **The heap across a whole tour** (the `heap` step of `shot.mjs`, which collects first): 1,136,552 bytes on the opening page before the press and 1,294,148 with the last screen up (`s1`, at load); 1,174,712 and 1,303,868 in the second run. The ordinary page, once entered, holds 1,365,188. The page's own figure, not collected, read 56.7 MB before the run and 57.2 MB after. The tour makes its arrays once, before the first measured frame, and a measured frame allocates nothing in the measuring's own code.
- **Size** (`cd source && npm run size`): the whole page 207,063 bytes before and 213,932 after: 6,869 bytes more (3.3%). Engine code 50,878 to 56,980; menu and styles 14,320 to 15,082; the data and the shaders unchanged.
- `node tools/measure/states.mjs`: 39 runs, every one showed what §6 says. `tools/measure/read.mjs` read each whole last screen and found a row for each of the nine views and the two changes with no empty cell.
- **A `#measure` run at each detail level**, the level chosen in the menu first: High (`s9-high-load`, from a stored Low; `s1` is High too), Medium (`s9-load`) and Low (`s9-after`). Each ended on its last screen by itself 100 seconds after the press, and `read.mjs` found all eleven rows with no empty cell.

**Pictures of the last screen** (in `.harness/views/010/states/`, ignored by git): a computer `s1-load/last.jpg`; a tablet on its side and upright `s2-ipad-side-load/last.jpg`, `s2-ipad-upright-load/last.jpg`; a phone on its side and upright `s2-phone-side-load/last.jpg`, `s2-phone-upright-load/last.jpg`; a small phone on its side `s2-small-phone-side-load/last.jpg`; High chosen in the menu `s9-high-load/last.jpg`; interrupted: `s5-hidden-load/last.jpg`, `s5-resized-load/last.jpg`, `s5-turned-load/last.jpg`, `s5-lost-load/last.jpg`; the failure screen `s8-load/failed.jpg`.

**Who looked.** An AI agent (this lane, Claude Fable 5.2) looked at the opening page with its line, the progress line during a tour, the last screen at a computer's, a tablet's, a phone's and a small phone's size, whole and interrupted, and the views check's pictures of views 1, 5 and 6 before the order and on the final page, side by side. **Nobody else has looked at any picture of this order. Chad has not.** No picture of the world changed, so nothing was published to the Thera Views page.

## 10. Known gaps

- **One iPad and one iPhone have run `#measure`, once each** (§12), and neither at Low. Another reading exists only if Chad or a tester chooses to send one. Nobody presses him, and nobody asks what he saw.
- **An emulated touch device is this Mac.** It showed that the screens fit. Its figures are the Mac's.
- **Safari is not checked by script.** `#measure` ran whole in Safari on an iPad and an iPhone on 2026-12-27 (§12). `performance.memory` and `navigator.deviceMemory` are Chrome's; the last screen is built to say "not offered" for each where a browser lacks it, and that path was run by script only for the GPU's timing.
- **Fullscreen and the turn on a real touch device are untested.** Headless Chrome did not go fullscreen. The tour counts the window's size from the end of the warm-up so that the turn after the press does not end it; if a device turns later than 7.2 seconds after the press, the reading will say it was interrupted.
- **Copy on a real device is untested.** It was read back from the clipboard in headless Chrome with the permission granted. Where the browser refuses, the button reads "Not copied: the text is selected" and leaves the text selected; that path was not run.
- **A frame rate has a ceiling,** and the GPU's time may be missing on the devices that matter most, though the two `#diag` screenshots of 2026-12-07 list `timestamp-query` among the features of both the iPad's and the iPhone's adapter (`docs/plants/README.md` §12).
- **The headroom table is one Mac's,** in use, good to about a millisecond at best. A later order's cost on an iPad cannot be read from it.
- **The cost of a frame, uncapped, is headless Chrome's on this Mac.** No visitor's browser runs that way, and whether the figure overstates the load on other GPUs as it does here is not known.
- **The screen lock is untested on a real phone.** The script saw the page ask for it and let it go; whether a phone grants it, above all when saving power, is not known.
- **The scaler steers by a figure that overstates the load here** (§5). Its rules are outside this order; nothing was changed.
- **Medium's cost by difference is not usable:** two of its five runs were disturbed (§5). Its figures at the display's pace and its median cost stand.
- **Two things in the table are not understood:** the sky's cost at 60% on High, and view 1 reading lower at the end of a run (§5).
- **Three runs on one afternoon** (five of Medium). The Mac was in use throughout by other sessions, an antivirus scan and the system's own indexing; one of this lane's own browsers, left behind by a stopped run, spoiled one views check before it was found (§9).
- **The views check does not drive `#measure`.** `node tools/measure/states.mjs --only s1,s5-hidden` is a five-minute check that the tour still ends on a whole screen and that a hidden tab still interrupts it; it is not part of any gate.

## 11. What the review changed (2026-12-26)

Three Gemini 4 Carbon reviewers read the branch at `bf6304c`; the integrator (Claude Opus 5.6, an AI agent) checked each finding and made the mends. The order's Review section has every finding with its ruling. What a reader of this record needs:

- **The GPU column repeated an old figure** when no new one came. Each reading is now counted once, and a row in which none came reads "no reading" (`s11`).
- **"9 dig" also held a change of layer to Found.** It is now the play alone. A "9 dig" row from a page numbered `38b777e2` is not comparable with one from a later page.
- **The cost of a frame is now the mean frame of a cell, not the median,** and every figure in §4 and §5 that rests on it was worked out again from the same runs. No run was repeated. The largest change is the sky at view 1 on High: 2.15 ms, where this record first said 3.45.
- **The page opened to measure stores less** (§2, rule 2), asks for the screen to stay on, and takes no press on the menu once the tour has begun.
- **After the mends:** the gate PASS; the views check PASS, all nine views at 60 fps and 100%; its pictures are the baseline's to a tenth of a level at the six views without moving sea, and at views 1, 5 and 6 differ from the baseline's two runs by means of 0.00 to 8.37, where those two differ from each other by 1.92 to 8.09. The 39 state runs were made four browsers at a time, so the frame rates in today's `states.json` are of a crowded GPU (one "9 dig" row there holds a frame of 150 ms) and are not a reading.
- **`tools/town/shot.mjs` now closes its browser when it is stopped from outside.** Tried: 12 browser processes while it ran, none three seconds after SIGTERM.
- **Left as it is:** `same.mjs` compares whole pictures by their mean, so it would not show a small local fault; the pictures of the final page were compared by it and not looked at one by one.

## 12. The first readings from real devices (2026-12-27 UTC, the night of the 26th in Chad's time)

Chad ran `#measure` on his iPad and his iPhone on the published page and sent both screens. They are kept as he sent them in `data/devices/`; `read.mjs` passes both. **One run on each device, on one evening: a first look, not a survey.**

| view | iPad, High: fps | GPU ms | iPhone, Medium: fps | GPU ms |
|---|---:|---:|---:|---:|
| 1 | 30.5 | 26.3 | 36.1 | 27.7 |
| 2 | 49.6 | 14.5 | 52.8 | 18.9 |
| 3 | 30.6 | 26.0 | 35.4 | 28.2 |
| 4 | 50.3 | 14.0 | 52.8 | 18.9 |
| 5 | 29.1 | 27.9 | 39.5 | 25.3 |
| 6 | 30.9 | 25.8 | 44.9 | 22.2 |
| 7 | 59.9 | 10.6 | 45.3 | 22.1 |
| 8 | 59.7 | 10.4 | 45.8 | 21.8 |
| 9 | 40.2 | 18.8 | 21.4 | 46.6 |
| 9 layer | 32.8 | 22.3 | 17.3 | 56.8 |
| 9 dig | 44.2 | 16.5 | 32.9 | 30.4 |

**What they show**
- **Neither device holds 60 frames a second at these levels.** The iPad does at views 7 and 8 only, the iPhone nowhere.
- **The page has already lowered the size as far as it may.** Both drew about 250,000 pixels, the least the page allows a touch device (`PIXMIN` in `main.js`): 21% of the canvas's width on the iPad, 32% on the iPhone. So the picture is soft and still slow, and the scaler has nothing left to give.
- **Neither was at the level a touch device starts at.** Safari gives no device memory, so a touch device with nothing stored opens at Low. These were at High and Medium, which means a level had been stored on each by an earlier visit. What Low does is in §13.
- **The GPU's figure does not overstate the load here, as it does on the Mac** (§5). On the iPhone it equals the length of the frame at every view (0.98 to 1.00 of it); on the iPad it is 0.62 to 0.81 of it. The pattern that would have shown the page softening the picture for nothing (60 frames a second, a small size, a figure near 12 ms) is seen only at the iPad's views 7 and 8. (This was first taken to answer O36. §13 opens it again.)
- **Long frames during a change of layer are real on these devices.** One change to Found and back held a frame of 534 ms on the iPad, and on the iPhone 27 frames over 100 ms, the longest 332. Work order 004 timed single frames of 250 to 840 ms at this view on the Mac, and 252 later changes there showed none (§7). A candidate, not tested: the tour's warm-up draws only the Inferred layer, so the first change to Found may be compiling what Found draws with.

**What they do not show**
- Which part of the frame is dear on these devices. The Mac's shares (§4) need not hold there.
- Why view 9 costs the iPhone twice what view 8 does. The tour comes to view 9 after more than a minute of full load, so heat is as likely as the picture.
- Why the iPhone took 20.4 s from the first script to the first frame, and the iPad 1.7 s.
- The models. The screens do not name them.

**For the orders that add to the picture.** §4's headroom is the Mac's. On these two devices, at these levels, there is none.

## 13. The same devices at Low, the level a touch device opens at (2026-12-27 UTC)

Chad ran `#measure` again about an hour and a half later, on page `bee8ed86` (the page of §12 with the held finger mended). The screens are in `data/devices/`; `read.mjs` passes both. **One run on each device again.**

| view | iPad: fps | width drawn | GPU ms | iPhone: fps | width drawn | GPU ms |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 55.4 | 49% | 13.1 | 60.0 | 59% | 12.4 |
| 2 | 58.2 | 49% | 12.0 | 60.0 | 59% | 12.3 |
| 3 | 57.0 | 40% | 12.2 | 60.0 | 59% | 12.2 |
| 4 | 60.0 | 44% | 10.9 | 60.0 | 59% | 12.1 |
| 5 | 59.9 | 44% | 11.1 | 60.0 | 59% | 12.3 |
| 6 | 60.0 | 44% | 11.3 | 60.0 | 59% | 12.2 |
| 7 | 60.0 | 44% | 10.2 | 60.0 | 59% | 11.9 |
| 8 | 60.0 | 63% | 11.0 | 60.0 | 59% | 12.1 |
| 9 | 55.1 | 58% | 12.5 | 60.0 | 59% | 12.3 |
| 9 layer | 49.4 | 29-58% | 13.3 | 59.2 | 52-59% | 13.0 |
| 9 dig | 60.0 | 30-42% | 9.8 | 60.0 | 47% | 12.0 |

**What they show**
- **A new visitor's page runs well on both.** At the nine views the iPad holds 55 to 60 frames a second and the iPhone 60, with no frame over 33 ms.
- **They draw far more pixels than before and are faster.** At the nine views the iPad draws 3.5 to 7.1 times as many as on High, the iPhone 3.4 times as many as on Medium.
- **So the cost is in what Medium and High have and Low has not:** four-sample anti-aliasing, 8x ground filtering, the soft shadow filter and 30 light-shaft steps instead of 12, with smaller differences in the water texture and the meshes. Which of them it is, these screens do not say. Heat may be part of the gap: the first runs came first and worked the devices harder.
- **One long frame is left in a change of layer:** 246 ms on the iPad, 158 ms on the iPhone. The iPhone had 27 over 100 ms on Medium.
- **O36 is open again.** The iPhone's GPU figure is about 12 ms at all nine views at one size, although on Medium the same views differed by more than two to one. That fits a chip that slows itself to fill the time it has, so the figure would not show the room that is left. The scaler rests anywhere between 9.8 and 13.6 ms, so it stopped at 59% of the width and looked no further. This is the pattern §5 named. It is an inference: whether the iPhone could hold 60 at a larger size has not been tried.

**What they do not show:** how long either device keeps this up (each run is under two minutes), and any other model. The start took 6.0 s on the iPhone (20.4 before) and 2.1 s on the iPad.

## 14. The same devices at Low with the sky in the page (2026-12-28 UTC, the evening of the 27th in Chad's time)

Chad ran `#measure` on both devices on the published page with the sky of work order 011 (`e75f6c2c`, which is `index.html` at `5e3e6de`). The screens are in `data/devices/`; `read.mjs` passes both. **One run on each device. The tour runs in the afternoon, so nothing here says what the night costs.**

| view | iPad: fps | slowest ms | width drawn | GPU ms | iPhone: fps | slowest ms | width drawn | GPU ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 54.9 | 21 | 47% | 12.6 | 60.0 | 17 | 38% | 11.8 |
| 2 | 58.0 | 31 | 47% | 11.5 | 60.0 | 18 | 38% | 11.7 |
| 3 | 52.7 | 46 | 42% | 13.3 | 60.0 | 18 | 38% | 11.8 |
| 4 | 60.0 | 19 | 42% | 10.3 | 60.0 | 17 | 38% | 11.8 |
| 5 | 60.0 | 19 | 42% | 10.3 | 60.0 | 17 | 38% | 11.6 |
| 6 | 60.0 | 19 | 42% | 10.7 | 60.0 | 18 | 38% | 11.8 |
| 7 | 60.0 | 18 | 42% | 10.0 | 60.0 | 18 | 38% | 11.5 |
| 8 | 60.0 | 23 | 61% | 10.4 | 60.0 | 17 | 38% | 11.7 |
| 9 | 52.2 | 21 | 61% | 13.4 | 60.0 | 17 | 38% | 11.7 |
| 9 layer | 49.4 | 44 | 30-61% | 13.8 | 58.8 | 232 | 38% | 11.8 |
| 9 dig | 59.0 | 98 | 29-41% | 9.7 | 60.0 | 17 | 38% | 11.7 |

**What they show**
- **By day the sky costs the iPad next to nothing.** For each millisecond of the GPU's figure it draws as many pixels as before the sky, view by view: 0.94 to 1.04 of §13's number at the nine views.
- **The iPhone draws a softer picture than the evening before, and the figure does not say why.** It drew 351,000 pixels where it had drawn 840,000, at the same 60 frames a second, and its GPU figure is the same to within a millisecond (11.5 to 11.8, against 11.9 to 12.4). So on this phone the figure does not follow the number of pixels. The iPad's readings rule out a sky that could cost that much by day, unless the two chips differ in it.
- **A single step of the scaler would explain it.** With nothing stored, Low starts at 410,000 pixels. One reading of 13.7 ms there, just over the 13.6 at which the scaler acts, gives exactly 958x366; the figure then sat in the middle of the band and nothing moved again. This is worked out from the code, not seen.
- **On the iPad the same rule errs the other way.** At views 1, 3 and 9 the figure is 12.6 to 13.4 ms, inside the band, so the scaler rests while the page runs at 52 to 55 frames a second.
- **Order 031's target for Low is missed on both,** narrowly: three views of the iPad are under 55 frames a second (54.9, 52.7, 52.2), and the iPhone draws 38% of the width and not 59%.
- **The long frame in a change of layer** is still there on the iPhone (232 ms). The iPad had none over 44 ms this time, and 16 over 33; its one play of the excavation held a frame of 98 ms.
- **The start:** 17.4 s on the iPhone (6.0 and 20.4 before) and 0.9 s on the iPad (2.1 and 1.7). A candidate, not tested: Safari compiles the page's drawing programs at the first visit to a new version and keeps them for later ones.

**What they do not show:** the night, how much a second run on the same page would differ, and how long either device keeps this up.

**What came of it:** Chad decided the same evening that the page is to choose its size by the pace of its frames (D105, order 031). He also looked at the night on the iPhone: "Looks great and better on Low than High Detail on the iPhone". That fits §12: at High the phone draws the fewest pixels the page allows.

## 15. The iPhone at High, on the page it had already opened (2026-12-28 02:44 UTC)

Chad reloaded the page of §14 on the iPhone. The run was meant to be a second one at Low; the page stood at High, so it is the first reading of High on this phone. The screen is `data/devices/2026-12-28-iphone-high.txt`; `read.mjs` passes it. **One run.** Beside it, §12's run at Medium on the page before the sky, drawn at the same 808x308 (`PIXMIN`):

| view | High, with the sky: fps | GPU ms | Medium, before the sky: fps | GPU ms |
|---|---:|---:|---:|---:|
| 1 | 35.6 | 28.0 | 36.1 | 27.7 |
| 2 | 52.4 | 19.0 | 52.8 | 18.9 |
| 3 | 34.9 | 28.6 | 35.4 | 28.2 |
| 4 | 54.5 | 18.3 | 52.8 | 18.9 |
| 5 | 38.8 | 25.7 | 39.5 | 25.3 |
| 6 | 44.0 | 22.7 | 44.9 | 22.2 |
| 7 | 44.8 | 22.3 | 45.3 | 22.1 |
| 8 | 46.3 | 21.6 | 45.8 | 21.8 |
| 9 | 22.6 | 44.2 | 21.4 | 46.6 |
| 9 layer | 18.5 | 53.7 | 17.3 | 56.8 |
| 9 dig | 36.2 | 27.6 | 32.9 | 30.4 |

**What it shows**
- **On this phone Medium is no lighter than High.** The two agree to within 6% at every view. Order 031 read the same from the code.
- **By day the sky costs the iPhone next to nothing either.** High with the sky is no dearer than Medium without it. So the smaller size of §14 was the scaler's doing and not the sky's.
- **The slow start belongs to the first visit.** The same page that took 17.4 s took 0.9 s when it was reloaded. (The level differed, and High had been opened on this phone before.) A phone that opens a new version for the first time waited 6 to 20 s in the three readings that fit that case; whether each was a first visit is not in the record.
- **The long pause in a change of layer goes with a slow start.** The seven readings of §12 to §15, start and longest frame of that row: iPhone 20.4 s and 332 ms, 17.4 and 232, 6.0 and 158, 0.9 and 110 (at High, where an ordinary frame there is 54 ms); iPad 1.7 and 534, 2.1 and 246, 0.9 and 44. The shortest start has the shortest pause on both. That fits programs compiled at their first use and kept afterwards, the candidate of §12. It is a pattern in seven runs, not a test.

**What it does not show:** whether Low would settle at 38% or at 59% of the width on a second run. D105 changes that rule, so the question is left.

## 16. What Chad saw on the two devices, by level (the evening of 2026-12-27 in his time)

His words: "On the iPad moving night is smooth on Low but a bit jittery on High. Low Detail looks better on both iPad and iPhone. I did notice a weird line in the sky on Medium Detail and Medium looked the worst of all".

**The line has not been found.** The integrator took the sky with the development page in headless Chrome on the Mac, as a touch screen of 1366x959: 24 directions on a summer night at full size, and 25 pictures at about 250,000 pixels (596x418, what a device draws at Medium) over a summer and a winter night, a full moon, dusk and day. In each, Medium's sky is High's to a tenth of a level in the mean, away from the land, and no line shows. Medium and High share all of the sky's own code, so nothing in it could be Medium's alone. The iOS 26.5 simulator offers no WebGPU adapter, so Safari could not be tried here. What is left is the device itself or the picture in motion; a screenshot from it would say where to look.

## 17. Medium is gone (D106, 2026-12-27)

The page has two levels now, Low and High. Every section above was written while there were three, and its readings of Medium stand as the record. The runs `s9` of the table of states go from High to Low and from Low to High, and `s9-medium` opens a page on which Medium is stored from an earlier visit: it comes up at Low, and Medium's pixel count is not taken over.

**Checked on the Mac, 2026-12-27:** the runs `s1`, `s5-hidden`, `s9`, `s9-high`, `s9-medium`, `s10` and `s12` all showed what the table says; the nine views held 55 frames a second or more at 60% or more of the width on High and on Low; the fingers and the sky's two checks pass. No phone or tablet has opened this version.
