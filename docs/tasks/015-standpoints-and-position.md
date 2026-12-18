# 015-standpoints-and-position: standpoints, the visitor's own position, a mark on a view from above, and use without a connection
**Status:** open · **Branch:** `task/015-standpoints-and-position`

Written on 2026-12-11 by a fork of a planning session, from the records and from a reading of the code made that day. **Read by the integrator on 2026-12-17 and corrected from Chad's answers of that day: D80 governs it, with D71 (when it runs), D72 (who reviews), D73 (no chooser) and D74 (pausing).** Chad decided all four of its parts in November (D43, D45, D47, D48) and approved the rules for a visitor's position ("All approved", and then "All agreed, especially the privacy"). The three choices the draft left to him are decided by D80 and built as decided; no chooser page is made (D73).

**This order is not ready to start until the integrator has changed the two checks** ("Before the lane starts", below). Work orders may not change `checks/` (`docs/ARCHITECTURE.md` §12, "Use without a connection"), and Part D cannot pass the checks as they stand. **Its run place (D71):** the builds run one at a time, and 015 comes after 017 and before the order for the painted plants. **It starts from a branch with work order 012 merged.** 012 (Part D) builds D45's one function that puts the viewer at a latitude, a longitude and a direction, brings the four numbers of `tools/terrain/lib.mjs` into the page and checks them, and adds `dev.place`. This order calls that function and those numbers; it does not build them again. If 012 is not merged, or its record (`docs/known/README.md`) does not name the function and what it returns, the lane does not start.

**D80, in short.** The order is built whole, but **the position button stays out of the published page until the letter to the excavation has gone** (D46). Standpoints: **the dig only**, for now. At the dig the view stands **above the roofs** at the position, looking over the town, with the mark and its 10 m ring below. The view from above **fills the whole screen**, with a button back. The views check accepts **exactly one request**, for the keeper file; the draft's option of registering the keeper only on secure addresses is dropped.

It runs as **Lane 015** on Claude Fable 5.2 at effort high (D14), and its branch is reviewed by another maker's model, **Astra 6.3 at effort high**, before the integrator checks it (D72; unghost's `ROUTING.md` §4). The first review confirms the model's exact name when it starts (D72).

**Pausing.** The lane follows "Pausing and resuming" in `docs/tasks/README.md` (D74). Its checkpoint file is `.harness/notes/015-checkpoint.md` in its worktree (git ignores `.harness/notes/`, so the file stays in the worktree).

```harness-spec
{
 "spec_version": 1,
 "id": "015-standpoints-and-position",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/015-standpoints-and-position",
 "owns": [
  "index.html",
  "keep.js",
  "source/src/",
  "source/template.html",
  "source/build.mjs",
  "tools/standpoints/",
  "tools/town/shot.mjs",
  "docs/standpoints/",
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
  "tools/known/",
  "docs/known/",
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
  "docs/terrain/README.md",
  "docs/town/README.md",
  "docs/layers/README.md",
  "docs/research/verification/T2b.md",
  "docs/tasks/009-order-of-the-dig.md",
  "docs/tasks/012-how-it-is-known.md",
  "tools/terrain/lib.mjs",
  "tools/terrain/edits.json",
  "tools/town/town.json",
  "tools/town/shot.mjs",
  "source/template.html",
  "source/src/main.js",
  "source/src/world.js",
  "source/src/dev.js",
  "source/src/quality.js",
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

One of the project's top goals is to help people understand what is at the real site (D42). This order serves it on the devices people already carry, a phone or a tablet, with no new browser feature:

1. **One function puts the viewer at a latitude, a longitude and a direction** (the plan's words, `docs/ARCHITECTURE.md` §12). Everything else in this order calls it.
2. **Standpoints:** named places, each with a link that opens the page there, so that a visitor standing at the place sees the same place in 1628 BCE. **For now there is one: the dig** (D80). No other place on the island has coordinates in a record with a source a reader can open.
3. **The visitor's own position:** after a tap, and only with the visitor's leave, the view goes to where they stand, follows them and turns with the device, under the four rules Chad approved. **It is built whole and tested in the development page, and its button stays out of the published page until the letter to the excavation has gone** (D80, D46).
4. **A mark on a view from above:** "you are here", with a ring as wide as the doubt. The view from above fills the whole screen, with a button back (D80).
5. **Use without a connection:** a device that has opened the page once keeps it, by a keeper file beside the page and by a plain download, with instructions for the Home Screen.

**The honest limits are part of the work.** The town is placed on the Earth only to within about 10 m (`docs/town/README.md` §1; T2b correction 1), so at the dig the page cannot say which street a visitor is in, and it must not seem to: that is why the view at the dig stands above the roofs (D80). Under the shelter's roof a phone's position is probably poor (general knowledge, not checked at this site). Today's ground is not the ground of 1628: the page takes from the device where the visitor is, never how high.

**Who will look at it.** Visitors on the island, and perhaps the excavators (D46). The page claims no approval, support or link with the excavation, the Ephorate or the site. Stopping a part short, with the reason written down, is a good result.

## Decisions this order rests on

| | |
|---|---|
| D42 | One of the project's top goals is to help citizen scientists and scientists understand what is at the real sites |
| D43 | Augmented and virtual use is in the plan, standpoints first. Every order keeps the door open: true scale and true place, one camera, controls that can be called without the menu, nothing that works only on a flat screen without a note |
| D45 | The page can use a visitor's own position. Built together with standpoints "as one function that puts the viewer at a latitude, a longitude and a direction". **That function is work order 012's (its Part D), merged before this order starts;** this order calls it. Its four rules are in `docs/ARCHITECTURE.md` §12, "Its rules", and are copied under Part B |
| D47 | The page works without a connection, and the position is also "a mark on a view from above" (the second half is the integrator's reading of Chad's "to note on the maps") |
| D48 | Kept on a device in both ways: a keeper file beside the page that holds no part of the world, and a plain download. On an iPhone or iPad the page tells the visitor how to add it to the Home Screen. `index.html` must still run by itself (engine law 2 as amended, `AGENTS.md` §5) |
| D80 | **This order's own decision** (Chad 2026-12-17: "25. Yes."; "26. yes"). Built whole; the position button stays out of the published page until the letter has gone; standpoints the dig only; at the dig, the view above the roofs with the mark and its 10 m ring below; the view from above fills the screen, with a button back; the views check accepts exactly one request, for the keeper file; no registering on secure addresses only |
| D22 | The town's plan (Dörrbecker's map) and its extent. **D22 gives no coordinate.** The position, 36.35170 N, 25.40345 E within about 10 m, the area centroid of the shelter's roof in OpenStreetMap, is in `docs/town/README.md` §1 and in `docs/research/verification/T2b.md`, correction 1 |
| D20 | Views are added, never replaced, and the views check counts the viewpoints the menu lists. **That standpoints are not viewpoints, and the nine stay nine, is this order's reading:** D20 does not speak of standpoints |
| D12, D56 | The viewer swims, walks and flies; a walker standing where a house comes in is carried to its roof |
| D46, D66, O8 | The work is shown to the excavators, and the page claims nothing of them. The letter has not been sent |
| D62 | No size budget. The frame-pace floor of the views check is the limit |
| D71 | The run order: 012 long before this order, which starts with it merged; 015 after 017, and before the painted plants. Builds run one at a time |
| D14, D72 | The lane runs on Claude Fable 5.2 at effort high; Astra 6.3 at effort high reviews the branch |
| D73 | No chooser page: the choices are answered in words (D80) |
| D74 | Pausing and resuming |
| O23 | Which headset, and which use first: standpoints first. No headset work is in this order |

## Before the lane starts: the gate (the integrator's step)

D48 says this order "must also change the gate", and work orders may not change `checks/` (`docs/ARCHITECTURE.md` §12, "Use without a connection": "Work orders may not change `checks/`, so the order says who changes the gate"). **So the integrator changes the two checks; the lane does not own them.** The integrator commits the change on the integrator's branch, Chad merges it into `main` (`AGENTS.md` §3), and only then is the order ready and its worktree made from `main`. **As of 2026-12-17 none of the steps below is done.** **What the checks do today, as read on 2026-12-11** (check it against the files):

- `checks/build.sh` looks only inside `index.html`, for these patterns: a script with a source, a stylesheet link, `fetch(`, `import(`, `new Worker(`, `XMLHttpRequest`, and an image from a web address. **None of them matches `navigator.serviceWorker.register(`, and the gate looks at no file beside `index.html`.** So the gate as it stands would pass a page that registers a keeper file, and would pass any keeper file whatever it held. `AGENTS.md` §5 and D48 say the gate refuses one; it does not.
- `checks/views.mjs` is what would refuse it: it serves `index.html` and nothing else, puts every other request in `missing`, and FAILs with "the page requested … (nothing may load at run time)".
- Neither check looks for a page that **sends** something (`sendBeacon`, `WebSocket`, `EventSource`, a form, an image whose address is built in code). Rule 2 of the position ("The page sends nothing") rests today on the patterns above only.

**What must change, exactly:**

1. **`checks/build.sh` names the keeper file once** (this order writes it as `keep.js`, at the repository's root beside `index.html`; if the integrator picks another name, change `owns` and every mention here).
2. **In `index.html`:** `serviceWorker.register(` may appear at most once, and its argument must be the literal name of the keeper file and nothing else. Any other count, name or computed argument is a FAIL. Add to the refused patterns: `sendBeacon`, `WebSocket`, `EventSource`, `importScripts(` and a manifest link.
3. **The keeper file:** if the page registers it, it must exist and be tracked by git. It FAILs if it is larger than a small fixed size (the integrator sets it; 2,048 bytes is this draft's guess, not a measurement), if it holds a web address of another origin (`http:` or `https:`), `importScripts(` or a `data:` address, or if any file other than the page itself (`./` and `index.html`) is named in it. That is the check for "holds no part of the world". If the page does not register it, the file must not exist.
4. **No other helper at the root:** the tracked files at the root that a browser could load (`.js`, `.mjs`, `.json`, `.webmanifest`, `.wasm`, `.css`) are the keeper file and no other. (On 2026-12-11 there is none: `git ls-files | grep -v /` shows it.)
5. **`checks/views.mjs` goes on serving `index.html` alone,** because that run is the proof that the page runs by itself with no keeper present. **It accepts exactly one request, for the keeper file** (D80): it answers it "not found", does not count it as a load at run time, and still FAILs on any other request, and on a second request for the keeper file. Today the check puts every request but the page in `missing` and FAILs on each (`checks/views.mjs`, the server near line 53 and the line "the page requested … (nothing may load at run time)" near line 180). Whether Chrome's own console line for that failed request counts as a logged error in the check was **not tried**: the integrator tries it, and if it does, the check is taught to pass over that one line, for that one address, and no other. **The draft's other way, registering the keeper only on a secure address (`https:`), is dropped** (D80): it would also hide the keeper from the order's own offline test at `http://127.0.0.1`.
6. **The PASS line** of the gate says what is now true: nothing loaded at run time but the keeper file (D48).
7. The integrator runs both checks before and after (the page has no keeper yet, so both must still PASS), feeds the gate three wrong inputs it must refuse (a second `register`, a keeper with a web address in it, a stray `.js` at the root), feeds the views check a page that asks for a second file, and corrects `AGENTS.md` §5 and §6.

**If the integrator has not done this, the lane builds Parts A to C and stops Part D** (see "If a part stops").

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. The lessons that bear hardest here: a coordinate read by eye off a picture is not data; a fact about what a product can do comes from the maker's own page, with the date; a control is checked as a table of states against ways in; every option of a choice is built and run, not only the leaning; the views check is one Mac's.
- `docs/DECISIONS.md`: the decisions in the table above, and O8, O23.
- `docs/ARCHITECTURE.md` §12, whole. **Its browser facts were read on 2026-11-20 and it says: "check them again, at the makers' pages, before any order is written."** Neither the draft nor its correction of 2026-12-17 read them again. **The lane reads them again before it builds anything** ("Step 0", below).
- `docs/HISTORICAL_STANDARD.md`: the six laws, §3 (the grades, and the table for claims about the modern excavation, D50) and §6 (the liberties table). `docs/STANDARDS_AUDIT.md`: its summary and §5. The gap this order touches: a viewer cannot find out from the page how a thing is known. A standpoint shows a reconstruction where a real visitor stands, which makes that gap matter more.
- `docs/terrain/README.md` §2 ("The grid") and the liberties T-L1, T-L6 and T-L14: what the ground under a standpoint rests on.
- `docs/town/README.md` §1 ("The plan and its licence": "The plan's position", and the table below it) and `docs/research/verification/T2b.md` (rows 25, 26, 54, 84; correction 1 and correction 4; the last section's "Position").
- `docs/tasks/012-how-it-is-known.md` (Part D) and its record `docs/known/README.md`: the one function, its name, what it returns, where the four numbers sit in the page, `dev.place`, and how `tools/known/check.mjs` checks the numbers. Read the code as 012 left it.
- `docs/tasks/009-order-of-the-dig.md`, its Review: the eleven findings are the kind of fault a control has. `docs/layers/README.md`: how a control waits for the menu and for a layer.
- The code named in the map below: `source/src/main.js` (`lookAt`, `lift`, `hAt`, `solid`, `walk`, the line that reads `location.hash`, the two calls of `location.reload()`, `rot` and the touch handlers), `source/src/quality.js` (what the page stores), `source/src/world.js` (`POSES`, `START`), `source/src/dev.js` (`dev.state`), `source/template.html` (the menu rows, the key list, the about text), `source/build.mjs` (the `FILES` list at line 17) and `tools/town/shot.mjs`.
- `checks/build.sh` and `checks/views.mjs`, as the integrator changed them. You may not change either check.

### How the page works today, as mapped on 2026-12-11

A fork of a planning session read the code for this order and ran nothing. **A map made by an agent is a claim: check each point against the code before relying on it.**

- **The world's frame.** x is east, z is south, y is up, in metres; the origin is 36.405 N, 25.405 E; y = 0 is the sea level of 1628 BCE (`source/src/world.js`, the comment at its head; `docs/terrain/README.md` §2). The grid is 640 × 640 cells of 40 m, a square of 25.6 km, so the world runs from −12,800 to 12,800 in x and in z.
- **Latitude and longitude become metres by two multiplications,** with four numbers from the tools: `LON0 = 25.405`, `LAT0 = 36.405`, `M_LON = 89706`, `M_LAT = 110966` in `tools/terrain/lib.mjs`, whose comment says "good to a few metres over 30 km". On 2026-12-11 none of the four reached the page. **Work order 012 brings them in** (copied by its tool into its generated file, and checked by `tools/known/check.mjs`). Use 012's copy; make no second one.
- **The town's centre** is 36.35170 N, 25.40345 E "within 10 m", which is x −139, z 5,914 (`docs/town/README.md` §1, the table under "The plan's position"; `tools/town/town.json`). It is the area centroid of the shelter's roof in OpenStreetMap (way 299988161), credited in the menu.
- **The nine viewpoints** are the array `POSES` in `source/src/world.js`: for each, a position and a point looked at, in the world's metres, with y given as a height above the ground or the sea, and a seventh number 1 for "on foot". `main.js` turns each height into a level once the ground is built (`lift`, which calls `hAt`), and the keys `1` to `9` call `lookAt(...POSES[n])`. `START` is the visitor's first place. **No viewpoint has a name or a latitude in the page.**
- **012's one function** stands on these (as mapped before 012; read 012's record for what it built). **`lookAt(x, y, z, tx, ty, tz, onFoot)`** in `main.js` sets the camera at once, with no glide, clears the speed and sets `walk`. `hAt(x, z)` gives the ground's height. On foot the eye is `TOWNR.eye` above the feet (1.5 m), and `solid` stops the walker at walls.
- **The views check counts the viewpoints from the menu's key list** (`source/template.html`, the line "1–9 Viewpoints"), and D20 allows nine at most. A standpoint added to `POSES` or to that line breaks the check. Standpoints are a separate list.
- **The address's fragment is read in one place:** `const DG = location.hash === '#diag'` in `main.js`. It is compared whole, so `#diag` joined with anything else stops working. Nothing else reads the address. **But the page reloads itself:** `main.js` calls `location.reload()` when the detail level falls on a slow device (near line 49) and when the visitor picks a detail level (near line 855). A reload keeps the address, `#at=` included: say in the record what a link does after a reload.
- **The page stores three things, all in `localStorage`:** `theraLook`, the opening page's look (work order 006, `main.js`); `abyssal`, "level,pixels,detail"; and `abyssalLoad`, set while the world is built (both in `quality.js`, through its `keep` function). None of them may ever hold a position.
- **On a phone the page turns itself.** `main.js` has `rot`, a media query for an upright touch device, and turns the page on its side; the touch axes turn with it; and on entering, a touch device is asked for full screen and a lock to landscape. A compass reading has to allow for which way the screen is turned.
- **Keys do nothing before "Enter 1628 BCE" is pressed,** and the menu (`Esc`) pauses input. The stats line `#i` and the dig's caption are the only text over the world outside the menu.
- **`tools/town/shot.mjs`** drives `dev.html` in headless Chrome through the DevTools protocol, has `run` steps and a device size (`Emulation.setDeviceMetricsOverride`), and has **no step that sets a position or grants a permission.** Whether headless Chrome on this Mac answers `navigator.geolocation` at `http://127.0.0.1` once a position is set through the protocol was not tried. **Its server answers only `/` and `/index.html` and gives "not found" for every other address** (near line 43), so as it stands it cannot serve the keeper file, and Part D's offline test cannot run through it (see Part D).
- **A new file in `source/src/` is not bundled by itself** (checked by the integrator on 2026-12-17): `source/build.mjs` line 17 has a fixed list, `FILES`, in concatenation order, and a file not in it is left out of the page. 012 adds its own generated file to that list. This order still adds a file of its own, the standpoints' data (the four numbers are not in it: they are 012's), so it owns `source/build.mjs` **for one change only: adding the name of the standpoints' data file to that list**, beside the other data files and before `world.js`. Change nothing else in it. One thing in it the lane must not mend but must report if it bites (the one-digit marker of `npm run size`, line 44, was mended by the integrator on 2026-12-17, so the size report holds past ten files): a file not named in its `PARTS` map is counted as "engine code".

### What the records hold for standpoints

A standpoint is a modern place. Its coordinates are a claim about today's world and need a source like anything else. **This is all the records hold on 2026-12-11.** Read each source again before using its row.

| Place | Coordinates in the record | Where it stands | Source and grade, as the record gives them |
|---|---|---|---|
| The dig: the centre of the shelter | 36.35170 N, 25.40345 E, ±10 m | `docs/town/README.md`; `docs/research/verification/T2b.md`, correction 1 | OpenStreetMap, way 299988161 (ODbL; the credit is in the menu). The plan is centred on it (D22) |
| The dig: the Ephorate's point | 36.3517952 N, 25.403447 E | T2b#25 | Grade B. The check says it and the centroid lie close together; read correction 1 for how close |
| Athinios, the harbour | 36.3861 N, 25.4306 E | `tools/terrain/edits.json` (`athiniosNote`); `docs/terrain/README.md` | The record's own words: "A map position on today's shore, not a claim from a research lane". **No named source.** |
| Fira | world x 2,440, z −1,298 | `tools/terrain/edits.json` (`fira`) | Used to measure the vent's distance (T1b#39). Find what the figure was taken from; if the record does not say, it has no source |
| Profitis Ilias and Mesa Vouno, the summits | in `tools/terrain/edits.json` | E9a, `docs/terrain/README.md` | Heights from T1c#53. Whether their places have a source is for the lane to read |

Two things follow:

- **At the dig the records hold one point.** The visitor route under the shelter of 2012 is "modern data the project does not hold" (`docs/ARCHITECTURE.md` §12). T2b#54 calls the green path on the public map the route of the old shelter, as an inference (grade C), and T2b#84 has "walkways around the perimeter" without coordinates. Chad's letter to the excavation asks for two or three fixed points; it has not been sent. **So no standpoint on the route can be built today, and none is to be guessed, measured off a map by eye, or traced from a photograph.**
- **On the island, most of what the records hold has no named source.** A standpoint goes in only with a source a reader can open and a licence that allows it. A place without one is listed in the record as "wanted, no source" and is not built.

**So the order builds one standpoint, the dig, at the shelter's centre** (D80). The Ephorate's point, Athinios, Fira and the summits go into the record's list "wanted, no source" (or, for the Ephorate's point, "not built: the dig has one standpoint"), each with what its row lacks.

## You may change

- `source/src/` (the page's code, and a generated data file for the standpoints)
- `source/build.mjs` (**one change only:** the standpoints' data file's name added to the list of files at line 17; 012's line is already there)
- `source/template.html` (one menu row, one line of status, the mark's element if it is one, the button back from the view from above, the position button, the key list, and the sentences named in Parts B and D; nothing else)
- `index.html` (rebuilt from the source folder, never edited by hand)
- `keep.js` (the keeper file of Part D; only after the gate knows it)
- `tools/standpoints/` (new: the standpoints' data file, the script that writes the page's copy, the checking script, and a small server for Part D's test if `tools/town/shot.mjs` is not widened)
- `tools/town/shot.mjs` (only to add steps that set a position, grant or refuse the permission and cut the connection, and an option to serve the keeper file beside the page and to change the served page between loads; with no option given it behaves exactly as today)
- `docs/standpoints/` (new: the record)
- `.gitignore`

Everything else belongs to the integrator. If this work shows that one of those files is wrong, say so in the Result.

## What the lane owes

unghost's `~/Developer/agent-lab/unghost/docs/harness/CONTRACTS.md` §1.4 holds for this order. In short:

1. The deliverable is commits on the task branch. Uncommitted work is not done.
2. Never weaken a check or its input to make it pass.
3. Never bend the page to fit a check. If the order, a check and a rule cannot all be met, stop on that item and write it in the Result under **Spec conflict**.
4. A blank this order leaves is a question for the Result, not a thing to fill from a neighbouring file or from memory. That holds above all for a coordinate, a source, a name and a statement of what a browser does.
5. Write what got in the way (a refused command, a flaky step) in the Result under **Harness note**.
6. **The Result comes back in the lane's final report; the integrator pastes it into this file.** The lane never merges into `main` and never pushes. Astra 6.3 reviews the branch, the integrator checks it, and Chad merges into `main` and pushes (`AGENTS.md` §3). The closing report does not tell Chad to merge anything or which page to judge: he asks the integrator which page to look at.
7. Do not ask Chad what he saw on his own devices.
8. Follow "Pausing and resuming" in `docs/tasks/README.md` (D74), with the checkpoint file named at the top of this order.

## Build

Commit each part by itself. Stage by path, never `git add -A`. Every figure is a parameter with a name, in one place.

### Step 0: the makers' pages, read again before anything is built

`docs/ARCHITECTURE.md` §12 asks for its browser facts to be read again at the makers' pages before an order is written. Nobody has done it since 2026-11-20. **Before writing any code, read them and write them in the record, with the date and the words quoted:** W3C Geolocation (permission, secure pages, what `accuracy` and `heading` mean), W3C Device Orientation (`requestPermission`, absolute readings, the compass heading), W3C Service Workers (registration, secure pages, what a worker may fetch), WebKit's pages for Safari on iPhone and iPad on all three and on how long a kept page is kept, and Chrome's pages for Android on the same. `docs/ARCHITECTURE.md` §12 has what was read on 2026-11-20 and marks which lines were a tool's summary. Anything you cannot read at the maker's page is marked "not checked" in the record and is not relied on. **If a fact read now contradicts a part of this order, stop that part and write it under Spec conflict** before building it.

### Part A: the standpoints and the link, on 012's function

- **The function and the four numbers are 012's.** Work order 012 (Part D) built the one function (given a latitude, a longitude and a direction from true north, it sets the viewer on the ground of 1628 BCE at eye height, or above the water, with the walker's roof rule of D56, taking no height from its caller), brought the four numbers into the page, and checks them in `tools/known/check.mjs`. **Call them; do not build a second function, a second copy of the numbers or a second check of them,** and do not change what the function does: 012's "Go" calls it too. If it lacks something this order needs (for example a return value saying the place was outside the world's square), add it without changing its behaviour for an existing caller, and say so in the Result; if that cannot be done, stop and write it under Spec conflict.
- **The standpoints' data.** Write `tools/standpoints/standpoints.json` and a small script that writes the page's copy into `source/src/`, and add that file's name to `FILES` in `source/build.mjs` (the one change this order makes there). Write `tools/standpoints/check.mjs`: it exits 0 only when every standpoint in the data has a source, a licence, a grade and a date read, and when each standpoint's coordinates, turned into the world's metres by 012's numbers, fall inside the world's square (the dig's within a metre of the town's centre in `tools/town/town.json`). It prints the table it compared.
- **At the dig** (D80): where the place falls within the town, the viewer is not stood in a street. **This is done by this order's callers (the standpoint, the link and the position), not inside 012's function:** they work out the place, and set the view above the roofs themselves, so that "Go" behaves as 012 built it. The view stands **above the roofs** at the position, looking over the town, with the mark and its 10 m ring below (Part C). "Within the town" is one parameter (the drawn town's outline, or a distance from its centre: say which and why). The height above the roofs and the downward tilt are parameters, and together one liberty. A standpoint at the dig, a link at the dig and a fix at the dig all take this view. Outside the town the callers pass the place to 012's function, which stands the viewer on the ground (with the walker's roof rule, D56).
- **The link.** The page reads `#at=` from its address: a latitude, a longitude and a direction, as in the plan's example `#at=36.3517,25.4035,180`, or a standpoint's id. It acts after "Enter 1628 BCE" is pressed. Split the fragment so that **`#diag` still works exactly as today,** alone and beside `#at`. Offered, not required: a layer and a day in the same link (the plan's table has "a link that opens the page at a place, a layer and a date").
- **The standpoints.** Build **one, the dig** (D80), the first row of "What the records hold", and only if it passes `check.mjs`. The data file's shape allows more, so that a place with a source can be added later as data. Each has an id, a modern name as its source gives it, its coordinates, a direction, its source, licence and grade, and the doubt in metres. **A name is a modern label; no ancient name is used or made** (law 4). The direction a standpoint faces is the lane's choice: a liberty, written once for the kind.
- **In the menu:** one row that lists the standpoints by name (today one name). **Do not add them to `POSES`, to the keys `1` to `9`, or to the line "1–9 Viewpoints".**
- **What the viewer is told at a standpoint:** the place's modern name, that the view is the reconstruction for 1628 BCE at that place, and how far the placing can be trusted, built from the data's fields and fixed words of the interface. **Write no sentence about the past.** Where the ground under a standpoint is a liberty of the terrain (T-L1, T-L6, T-L14), the page must not present it as measured: say how you met that, and if it cannot be met in a line of text, say so and leave it to the labelling order (D25).
- `dev.place(lat, lon, dir)` is 012's, in `source/src/dev.js`. Add to `dev.state()` whether the page is following and the last fix's doubt, and a way for a script to call a standpoint, a link and the view above the roofs at the dig.

### Part B: the visitor's own position

**Built whole, kept out of the published page** (D80). The position button and everything behind it are built and tested in full, but the button is shown only when one named switch in `source/src/` is on. **The switch is off in `index.html`;** the development page turns it on (through `dev.js`) for every test of this part. So the published page offers no position, asks for none and shows no status line for it, while the code is there. Turning the switch on is one line, made in a later change after Chad says the letter to the excavation has gone (D46, O8); it is not this lane's. Say in the record where the switch is and what it hides.

The facts read again in Step 0 come before this part.

**Chad's four rules, word for word from `docs/ARCHITECTURE.md` §12** (approved 2026-11-20):

1. "The page asks for the position only after a tap, never when it loads. It works in full without it. If the visitor says no, or the device is not on the island, it says so in a line and changes nothing."
2. "The position stays in the page. The page sends nothing and loads nothing at run time, which the gate checks, and it stores nothing. (A phone may itself use a network service to work out where it is. That is the phone's doing, not the page's.)"
3. "The page shows how sure the device says it is, and says that the town itself is placed only to within about 10 m."
4. "The page makes no claim from position alone that the placing cannot bear: not "you are standing in the West House"."

**Rule 2 was written before D48.** Since D48 the page may load one thing at run time, its keeper file (Part D). The rule is quoted as Chad approved it, but no sentence of the page may say that the page loads nothing at run time once Part D is built: check the about text and every sentence this order adds, and report any that says so.

What they mean in the code:

- **One button, its own.** The position is asked for by a button that says what it does, never by "Enter 1628 BCE", never on load, never by a link. A second tap may be needed for the compass on an iPhone: ask for it at the same button, and if it is refused the position still works and the view is turned by hand.
- **Never stored, never sent.** No fix, and nothing worked out from one, goes into `localStorage` (`theraLook`, `abyssal`, `abyssalLoad` or a new key), a cookie, the address or its fragment, the page's history, the title, the keeper file's cache, or a log line. The page builds no address from it. `tools/standpoints/check.mjs` reads the built `index.html` and prints every place where `geolocation`, `localStorage`, `location` and `history` are used, so that the reviewer can read each one.
- **Only where, never how high.** The device's altitude is not read.
- **It follows and it turns** (D45): the view moves as the fixes arrive and turns with the compass, allowing for which way the screen is turned. A new fix moves the view only when it differs from the last by more than the device's own doubt, so that a visitor standing still is not walked about. That threshold is a parameter.
- **How sure.** One line of status, outside the menu, shown only while the position is in use: the device's doubt in metres as the device gives it, and, when the place is within the town, that the town itself is placed only to within about 10 m. It names no building, street or square from the position.
- **At the dig** the view stands above the roofs with the mark and ring below (Part A, D80), whatever the device's doubt.
- **Too unsure to stand.** When the device's doubt is larger than a parameter, the page does not stand the viewer on the ground: it shows the view from above, filling the screen, with the mark and its ring (Part C), and says why. Try three values of the parameter and record what each does; do not pick one by feel.
- **Nothing in a frame is allocated** by this (engine law 3): a fix is copied into numbers the page already holds.

**The table of states against ways in.** Fill in every cell in `docs/standpoints/README.md` with what the viewer sees and what `dev.state()` reads, from a scripted run of the development page, with the switch on, that reads the page's own state every half second (`tools/town/shot.mjs`). The cells below are what this order asks for; where the page cannot do it, say so. Add one row: **the published page** (`index.html`, switch off): the position button is not shown, and `navigator.geolocation` and the compass are never called, by any way in.

| State | The position button | A link `#at=` | A standpoint from the menu | A fix that arrives by itself, while following |
|---|---|---|---|---|
| Before "Enter 1628 BCE" | not offered | waits, then acts once | not offered | none can arrive |
| Permission refused | one line says so; nothing moves; the button can be tried again | not concerned | not concerned | none |
| The browser has no position at all, or the page is not on a secure address (a saved file) | one line says so; nothing moves | works | works | none |
| No fix within a set time | one line says so; nothing moves; following ends | not concerned | not concerned | none |
| A fix outside the world's square | one line says the device is not on the island's map; nothing moves | the same line; nothing moves | cannot happen (the check refuses the data) | following ends with the same line |
| A fix in today's sea or caldera where the model has land | stands on the model's ground there | the same | the same | the same |
| A fix where the model has sea | at eye height above the water | the same | the same | the same |
| A fix too unsure to stand | the view from above with the mark and ring, and why | not concerned (a link has no doubt) | not concerned | changes to the view from above |
| A fix that drifts while the visitor stands still | — | — | — | the view does not move until the fix moves by more than its doubt |
| A place within the town (D80) | above the roofs, looking over the town, with the mark and its 10 m ring below | the same | the same (the dig's standpoint) | stays above the roofs and glides there |
| On foot, outside the town | placed on foot | placed on foot | cannot happen today (the one standpoint is at the dig) | glides on foot; walls do not stop a placing |
| Flying, outside the town | placed on foot, speed cleared | the same | cannot happen today | the same |
| The view from above shown | the button back returns to the view before it | the same | the same | the mark moves with each fix |
| The menu open | the status line in the menu changes; the view moves when the menu closes | — | the view moves when the menu closes | the newest fix is kept and used when the menu closes |
| The visitor moves by hand while following (a key, a drag to walk) | — | — | — | turning is allowed; moving ends the following, and one line says so |
| A change of layer or a play of the dig under way (work order 009) | the placing does not break either: say what happens | the same | the same | the same |
| A phone held upright, so that the page is turned | the compass still points true | — | — | the same |

### Part C: the mark on a view from above

- **A view from above** that shows where the visitor, or the chosen standpoint, is: a mark, and round it a ring as wide as the doubt. The ring's width is the device's doubt, and within the town it is never drawn narrower than the town's own 10 m.
- **It fills the whole screen, with a button back** (D80) to the view the visitor had before. No small view in a corner is built. One camera serves it (D43). How the mark is drawn is the lane's to find. If the mark needs a new drawing pass, **`#diag` gains a band for it.** If it is an element over the picture, it is placed without allocating in a frame.
- **At the dig** the mark and its ring are also drawn below the view above the roofs (Part A).
- The mark works for a standpoint and for a link, with no position asked, so that Part C does not need Part B.
- The mark is a modern thing in a picture of the past. It must be plain that it is not part of 1628 BCE: say in the record how.

### Part D: use without a connection

**Only if the gate knows the keeper file** ("Before the lane starts"). Otherwise stop this part.

- **The keeper file,** `keep.js`: a service worker, written by hand, as small as it can be. It keeps the page and nothing else, holds no part of the world, names no other file and no other origin, and **asks the network for the newer page first whenever there is a connection,** falling back to its kept copy when there is none, so that a visitor never keeps an old world while online. It caches no position and nothing derived from one.
- **`index.html` runs by itself.** With the keeper absent, refused or failed, the page starts, logs no error and draws as before. The views check proves it. Opened as a saved file it does not try to register anything.
- **The page says when it is kept:** "Saved for use offline" (the plan's words), and only when that is true (the keeper is active and holds the page).
- **The plain download:** a way in the menu to save the page as one file. **This order does not say how, and the method has a question in it:** a link that asks the browser for the page again makes a request at the visitor's press, and nobody has ruled whether a request the visitor asks for counts as "loading at run time" (D48: "`index.html` must still run by itself"). So before building it, write in the record each method you considered, whether it makes any request and for what, and what the two checks say of it. **Build only a method that makes no request.** If none does, do not build one: write it under Spec conflict for the integrator, and the menu may instead tell the visitor in one line how to save the page with the browser's own command, if Step 0 found the makers' words for it. Say plainly beside it what the plan records: a saved file has no secure address, so a browser will probably refuse it the position (the integrator's knowledge, marked not checked on 2026-11-20). **Try it and report** what Chrome on this Mac does; do not state what a phone does.
- **The Home Screen:** on an iPhone or iPad, how to add the page to the Home Screen, and why (WebKit's post of 24 March 2020 says a kept page may be cleared "after seven days of Safari use without user interaction on the site", and that a page on the Home Screen is apart; the post is old: quote WebKit's current page from Step 0 with the date, or mark the line "not checked since 2020").
- **Test** with the connection cut by script: open once, cut the network, load again, enter the world, take the nine views' first frame. Then restore the network, change the served page, and show that the next load brings the newer one. **`tools/town/shot.mjs` cannot do this as it stands:** its server answers only the page. Either widen it with an option that also serves `keep.js` and can change the served page between loads (its behaviour with no option given stays exactly as today), or write a small server of your own in `tools/standpoints/`. Say which, and give the commands.
- List every sentence of the page that this order added or changed in the Result, word for word. Change no other sentence unless this order makes it untrue, and then report it.

### If a part stops

- **Part D stops** (the gate is not changed, or the keeper cannot meet it): Parts A to C are built and released as they are. They need a connection only to open the page, as today. The page says nothing about being kept, shows no "Saved for use offline" and no Home Screen instruction, and registers nothing; the plain download may still be built, since it loads nothing. `keep.js` is not committed. The Result says D47 and D48 are still open.
- **Part B stops** (a browser will not give a position in the way the rules need): Parts A and C stand with standpoints and links; the button is not built behind the switch, and the record says why.
- **Part B is held from the published page in any case** (D80): this is not a stop. The branch carries the position code with its switch off; nothing else waits for the letter.
- **Part C stops:** the "too unsure to stand" state of Part B has nowhere to go. Then a fix too unsure changes nothing and one line says why.
- **Part A cannot stop:** without it there is no order. If 012's function and numbers are not in the page as its record says, stop the order and report.

### Chad's choices, decided (D80)

The draft put three choices to him on a chooser page. He answered them in words on 2026-12-17 ("26. yes" to the three, explained), so **no chooser page is made** (D73), and the order builds to the answers:

| Choice | Decided |
|---|---|
| Which standpoints the page carries first | **The dig only:** one standpoint, the shelter's centre. A place on the island is added later as data, once its coordinates stand in a record with a source a reader can open |
| At the dig, where the placing cannot say which street | **Above the roofs** at the position, looking over the town, with the mark and its 10 m ring below |
| The view from above | **The whole screen** becomes the view from above, and a button goes back. No small view in a corner |

The parameters that remain (the height above the roofs, the tilt, "within the town", the doubt too great to stand) are the lane's, tried at more than one value as Part B says, and written down as liberties.

### The record

`docs/standpoints/README.md`: how a latitude becomes a place, naming 012's function and numbers (not copying them again), and how this order's callers use them, the view above the roofs at the dig included; the table of standpoints with each source, licence, grade and date read, and the list "wanted, no source"; the makers' pages as read again in Step 0, quoted and dated; the table of states as filled in; the rules and how each is kept; the switch that keeps the position button out of the published page, and where it is; the keeper file and how it was tested; the plain download's methods and what each asks of the network; the liberties, numbered S-L1 on (the direction a standpoint faces; the eye height; the height and tilt above the roofs at the dig; the ring's least width; whatever else was chosen without a source), for the integrator to copy into `docs/HISTORICAL_STANDARD.md` §6; Chad's choices as D80 decided them; the measurements; what was tested and who looked. **It says in plain words that no iPad and no phone has seen any of it, and that nobody has tried it on the island.**

## Measure

Every time is this Mac's. Take the baseline in the same run, before any change, and run each set more than once.

- The frame rate at the nine views: `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`.
- Frame times while following a scripted walk of fixes for a minute, and while the mark is shown: the mean, the longest frame, and how many frames ran over 33 ms, before and after. Report single long frames; do not hide them in a mean.
- The JavaScript heap across a thousand scripted fixes, with the `heap` step of `tools/town/shot.mjs`.
- The page's size before and after (`cd source && npm run size`), and the keeper file's size. No budget; report the figures.

## Known gaps

- **Nobody has opened this on a phone on the island, and nobody can before the order ends.** Everything is tested with links and with positions set by script. Chad opened the published page on an iPad and an iPhone on 2026-12-07; no frame rate has been read on either.
- **A secure address is needed** for the position, the compass and the keeper. GitHub Pages has one (<https://chadjustice25.github.io/akrotiri-thera-abyssal-garden/>). A saved file has none.
- **Under the shelter a position is probably poor,** and no route standpoint can be built until the excavation's fixed points or a sourced visitor route is in hand (O8). At the dig the order ships one standpoint, and it is the only one on the island (D80).
- **The town's placing is ±10 m** (`docs/town/README.md` §1; T2b correction 1), and how far the public map's plan lies from the true walls is not known.
- **The ground of 1628 under a visitor is a model.** Its liberties (T-L1, T-L6, T-L14 and the restored ring) are not marked in the world; a line of text is all this order adds. Marking how each thing is known is the labelling order's work (D25).
- **Signal at the site, heat, battery and a screen in sunlight** are all unmeasured.
- **A tool for use at the site should be shown to the excavation first** (`docs/ARCHITECTURE.md` §12; D46). The letter has not been sent. So the position button stays out of the published page until it has (D80); turning it on is a later one-line change, not this lane's.
- **No headset work is in this order.** The function can be called by a headset later; nothing here starts a session.
- **The browser facts are dated.** What a browser allows changes; the record gives the date each was read.
- **Nobody but an AI agent will have looked at the pictures** when the order ends. Say so.

## Done when

- `node tools/standpoints/check.mjs` exits 0 and prints its table: every standpoint has its source, licence, grade and date, and the dig's lands on the town's centre within a metre by 012's numbers. `node tools/known/check.mjs` (012's) still exits 0. It FAILs when fed each of three wrong inputs named in the Result.
- `checks/build.sh` prints PASS (with the gate as the integrator changed it, if Part D was built).
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS, the menu still lists nine viewpoints, and the pictures are published to the Thera Views artifact.
- With no position asked and no `#at` in the address, the nine views are the same pictures as before the change, within the noise of two runs on `main`. Say how they were compared. `#diag` alone draws as before.
- `cd source && npm run build:dev` builds a `dev.html` in which 012's `dev.place` still works and the position switch is on, a scripted run shows that 012's "Go" lands where it did before this order (same place for the same row), and a scripted run has filled in every cell of the table of states, with the stills saved under `.harness/views/` and named in the Result.
- A scripted run with `node tools/town/shot.mjs` shows that nothing is asked of the browser's position before the button is tapped, and that after a thousand fixes the page's storage (`theraLook`, `abyssal`, `abyssalLoad` and any other key), address and history hold nothing they did not hold before.
- In the built `index.html` the position switch is off: a scripted run shows no position button and no call of `navigator.geolocation` or of the compass, by any way in (D80).
- `source/build.mjs` differs from `main` by one name in `FILES` and nothing else (`git diff main -- source/build.mjs`).
- If Part D was built: `git ls-files keep.js` lists the keeper file, and the scripted run without a connection and the run that brings the newer page are both recorded, with the commands that made them.
- `docs/standpoints/README.md` is complete, and `git status` shows nothing uncommitted.
- Everything is committed on `task/015-standpoints-and-position` (`git log --oneline main..HEAD`). Nothing is pushed or merged.
- The final report gives the Result: what was built part by part, the tables the checks printed, every sentence of the page that was added or changed, every liberty with its number, the measurements, what the makers' pages said and when, any **Spec conflict** and **Harness note**, and who looked at what (`AGENTS.md` §6).

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

- A headset, WebXR, augmented reality, and any second camera for a second eye.
- Standpoints on the visitor route under the shelter, until a source for the route is in hand.
- Labels on buildings and finds (D25), and any claim that the visitor is in a named building or street.
- The nine viewpoints, their keys and the views check.
- The terrain, the town's plan and placing, the plants, the layers, the dig's years and the opening page's three looks.
- The checks themselves, `source/build.mjs` beyond its one line, and every file of the integrator's.
- Standpoints other than the dig (D80), and a small view from above in a corner.
- Turning the position button on in the published page (D80).
- A map drawn from any outside source: the view from above is this world, seen from above.
- Asking anyone for anything: the letter to the excavation is Chad's.

## Result
(To be filled in by the worker's report and the integrator.)

## Review
(To be filled in after the review by Astra 6.3 at effort high (D72), the integrator's check, and Chad's look.)
