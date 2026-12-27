# 017-sound-above-the-water: the sea, the wind and the birds are heard above the water, and the crossing of the surface is smooth
**Status:** open · **Branch:** `task/017-sound-above-the-water`

Written on 2026-12-11 by a fork of the session Chad asked for the next work orders, from the records and from a reading of the code that day. **Read by the integrator on 2026-12-17 and corrected from Chad's answers of that day: D82 governs it, with D71 (when it runs), D72 (who reviews), D73 (no chooser) and D74 (pausing).** Work order 001 left sound above the water to "a later order", and no order has taken it since. The draft's four choices are decided (D82), and no chooser page is made.

**D82, in short.** Above the water the land sounds of wind and birdsong, not quiet. The birds are kinds that research has checked for Thera, and every sound is made in code (D11). Upstream's underwater drone and chimes stay for now, are to be replaced by a later order, and are recorded as liberty L2 in the standard's §6. Opening the menu does not change the sound. The draft's Part C (sounds of creatures that are not drawn) is dropped. The About text says the underwater sound is the original engine's. **Music is not this order's:** it is open question O35.

**What it waits for.** Parts 0, A and B need no new research and can start in their turn. **Part C, the birdsong, can now start too, with one bird:** the barn swallow, whose song was looked up at Chad's word on 2026-12-26 (`docs/research/verification/T11.md`, rows T11-S1 to S6; one reader only). No other bird passes Part C's rule. **Its run place (D71):** builds run one at a time; 017 comes after 022 and before 015.

It runs as **Lane 017** on Claude Fable 5.2 at effort high (D14), and its branch is reviewed by another maker's model, **Astra 6.3 at effort high**, before the integrator checks it (D72; unghost's `ROUTING.md` §4). The first review confirms the model's exact name when it starts (D72).

**Pausing.** The lane follows "Pausing and resuming" in `docs/tasks/README.md` (D74). Its checkpoint file is `.harness/notes/017-checkpoint.md` in its worktree (git ignores `.harness/notes/`, so the file stays in the worktree).

```harness-spec
{
 "spec_version": 1,
 "id": "017-sound-above-the-water",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/017-sound-above-the-water",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "tools/sound/",
  "docs/sound/"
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
  "tools/town/",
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
  ".gitignore",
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
  "docs/terrain/README.md",
  "docs/research/verification/T1.md",
  "docs/research/verification/T3.md",
  "docs/research/verification/T11.md",
  "docs/tasks/001-terrain-and-sea.md",
  "tools/town/shot.mjs",
  "source/template.html",
  "source/build.mjs",
  "source/src/audio.js",
  "source/src/main.js",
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

A visitor who flies over the island, walks the town or stands in a field hears nothing. The page's only sound is upstream's underwater ambience, and it is switched off the moment the viewer's eye is above the sea. The tester runbook asks about it, and the README says "There is none above the water yet."

1. **The sea is heard from above and from the shore,** and **the wind is heard on the land and in the air.** Both follow values the page already has: where the coast is, how high the viewer is, and the one wind that already drives the sea. The land is alive to the ear, not quiet (D82).
2. **Going under and coming up changes the sound without a click, a gap or a flutter,** by any way the viewer can cross: swimming, flying down, walking into the sea, and a jump to a viewpoint.
3. **Birdsong** (D82), of kinds that research has checked for Thera, in their checked months, made in code: the barn swallow's song, the one that passes (Part C).
4. **A visitor on a touch device can turn the sound off.** Today only the key `M` does.

**What this order claims about the past.** The sea and the wind claim nothing new: they are physics of the place, and take their strength from the wind the page already draws, which is today's summer wind carried back (liberty T-L10; T1#50, grade C). Their loudness and tone are chosen by ear and written down as one liberty. **The birdsong does claim something:** that a kind of bird was on Thera, and in which months. Each kind needs a checked row and grade for that, and its call a checked description (Part C).

**What may never be heard.** No voice, speech, human song, bell, tool, footstep on a floor, animal kept by people, or any other sound that suggests a person. The town is empty, and no sound may say otherwise. No ancient word or name is spoken or shown (historical law 4). **No music above the water.** Under the water upstream's drone and chimes stay as they are until an order replaces them (D82; liberty L2); music for the page is open question O35, and this order adds none.

**Nobody can check this order with their eyes.** The views check cannot hear. A script can show that the sound is there, how loud it is and that it does not click. Whether it sounds like a shore is for a person's ears, and the lane has none. The Result says so.

## Decisions this order rests on

| | |
|---|---|
| D82 | **This order's own decision** (Chad 2026-12-17: "28. We will want to change these later. The music/audio is terrible right now. … We can decide later.", "29. OK.", "30. bird songs and winds rather than quiet. We'll be replacing the underwater sounds from the upstream."; "28 and 30. Approved."). Wind and birdsong above the water; birds only of kinds research has checked for Thera; every sound made in code; upstream's drone and chimes kept for now as liberty L2; the menu does not change the sound; the draft's Part C dropped; the About text says the underwater sound is the original engine's; music is O35 |
| D11, engine law 2 | Everything procedural: no sound file. The sound is made live in code |
| D12 | The viewer swims, flies or walks. Each has to sound right, and so does every change between them |
| D31, D38 | Three cumulative layers. `docs/layers/README.md` §1: "The sea, the sky and the weather are conditions of seeing, not things, and are in every layer." This order reads the sound of the sea and the wind the same way: heard in every layer, Found included. That reading is the order's own |
| D33 | The date and the hour are values the viewer moves. A sound that depends on the season reads the page's own day, and a sound that depends on the wind reads the page's own wind |
| D43 | Keep the door open for a headset. **This order's reading of D43** (D43 does not speak of sound): no sound may depend on a flat screen, and where a sound has a direction it is worked out from the viewer's heading |
| D62 | No size budget. The frame-pace floor of the views check is the limit. D62's aim is a world that looks real; this order reads it as a world that also sounds real, and says so as its own reading |
| D71 | The run order: 017 after 022 and before 015. Builds run one at a time |
| D14, D72 | Lane 017 on Claude Fable 5.2 at high; Astra 6.3 at high reviews |
| D73 | No chooser page: the choices are answered (D82) |
| D74 | Pausing and resuming |
| O35 | Music: open, and not this order's |

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. The lessons that bear hardest: a control is checked by a table of states against ways in; a fault that shows only on a device is found by letting the page draw its own diagnosis; a check is fed wrong inputs on purpose; a report that skips a missing value reports a success.
- `docs/DECISIONS.md`: the decisions in the table above.
- `docs/ARCHITECTURE.md`: §2 for where the page's bytes go (sound is its smallest part) and §12 for the headset, which D43 keeps the door open for. It has no design for sound; this order's record is the first.
- `docs/HISTORICAL_STANDARD.md`: the six laws, §3 (the grades), §4 (rule 2, "Shown is not present") and §6 (the liberties table: **L2** for upstream's underwater sound, T-L10 for the wind, T-L14 for the coast, T-L17 for what is kept of the original engine's look under water, and **A-L13**, which says the town is "empty, silent and dark at night": this order makes "silent" untrue).
- `docs/STANDARDS_AUDIT.md`: the summary and §5. Clause 4.11 of the London Charter names audio among the media of documentation. This order adds sound to the experience and no documentation; do not claim the clause.
- `docs/layers/README.md` §1: what is in which layer, and the sentence quoted above.
- `docs/terrain/README.md`: liberty T-L10 (`WIND` in `world.js`).
- `docs/research/verification/T1.md`, row 50 (the wind). `docs/research/verification/T3.md`, whole, and `docs/research/verification/T11.md` (rows 4, 37 to 44, 50 and 51, its Gaps, and the added rows T11-F1 to F6 and T11-S1 to S6) before Part C. T11's report itself is read only through that check (law 6).
- `docs/tasks/001-terrain-and-sea.md`, its Result: "Upstream's whale calls are removed (no animals in this order). The sound is silent above the water."
- `source/src/audio.js` (all of it; 67 lines on 2026-12-11), `source/src/main.js` (the camera in `frame()`, `render`, the key handler, `capture`, the touch handler, the button that enters the world), `source/src/world.js` (`WIND`, `windAt`, `seaAt`, `hAt`), `source/src/dev.js` (`dev.state`), `source/template.html` (the key list, the menu rows, the about text `#x`).
- `source/build.mjs`, line 17: the fixed list `FILES`. A new file in `source/src/` is not bundled unless it is named there, and this order does not own that file. **Keep the sound in `audio.js`** and in files the list already holds. If the work cannot be done that way, stop and write it under Spec conflict.
- `tools/town/shot.mjs`: how a script drives the development page in headless Chrome. Read it and run it; this order may not change it.
- `checks/build.sh` and `checks/views.mjs`. You may not change either.

### How the sound works today, as mapped on 2026-12-11

Read from the code by the fork that wrote this order. **A map made by an agent is a claim: check each point against the code before relying on it.** Orders 010 to 014 and 022 run before this one (D71) and may have changed the code round it: read it as it stands.

- **One file, one fixed graph.** `source/src/audio.js`: `mkSound(ac)` builds every node once and returns a tick. `sound()` makes the `AudioContext` on the first call and starts the tick with `setInterval(…, 100)`: ten times a second, outside the frame loop. Nothing is read from a file.
- **What plays:** a rumble, a surface wash, a water rush that follows the camera's speed, a drone (five pairs of sines stacked in fifths on D), bubbles, and chimes on a pentatonic scale through a reverb. The drone and the chimes are upstream's and are music (liberty L2).
- **One master gain silences everything above the water and carries the mute:** `out.gain.setTargetAtTime(muted || ly > F[HSEA] ? 0 : VOL, t, 0.25)`. So a sound above the water cannot hang from `out` as it stands, and the mute has to be moved above both.
- **`F[HSEA]` is the sea's surface over the camera with its waves** (`render` in `main.js` calls `seaAt`). A viewer bobbing at the surface crosses it again and again, and the test above flips with each crossing.
- **The sound starts at the first press of any kind.** `sound()` is called from the key handler, from `capture` (a click on the world), from the touch handler and from the button that enters the world. Behind the menu the key handler lets only `H` and `M` through, and it calls `sound()` for them: so `M` pressed on the opening page builds the graph before the world is entered. Today that is silent, because the visitor starts in the air. After this order it would not be.
- **Mute is the key `M` only.** `mute()` flips a flag; the tick reads it. In `source/template.html` the only word about sound is the key list's "Mute". A search found no button, so a phone or an iPad has no way to turn the sound off. The flag is not remembered between visits.
- **The tab.** A `visibilitychange` listener suspends and resumes the context.
- **The wind already exists once:** `windAt(hour)` in `world.js` reads the table `WIND` (ten values through the day, liberty T-L10), and `main.js` puts it in `UB[51]` for the sea and the plants. It follows the hour and not the date.
- **No distance to the coast exists in the page.** `hAt(x, z)` gives the ground's height (below zero under the sea). Nothing answers "how far is the shore, and on which side".
- **Allocation:** the tick, as read, creates no object: it sets values on nodes that already exist and reuses pooled voices. Everything is allocated once in `mkSound`. Check it, and keep it so (engine law 3 is written for the frame; this order holds the tick to it as well).
- **The level in the code's comment** ("about -18.5 LUFS, peaks near -5.5 dBFS") is upstream's figure. Nobody here has measured it. Measure it before changing anything (Measure, below).
- **`mkSound` takes its context as an argument,** so the same graph may be buildable on an offline context that renders to a buffer. The tick reads the camera from `F` and the context's clock; whether it can be driven that way is for the worker to find out.
- **The page's diagnosis `#diag`** says nothing about sound.

## You may change

- `source/src/` (the sound's file; the few lines of the page's code that call it; the development helpers). No new file: see Read first on the build's list of files.
- `source/template.html` (one control for sound in the menu, the key list's entry, and one sentence of the about text; nothing else)
- `index.html` (rebuilt from the source folder, never edited by hand)
- `tools/sound/` (new: the script that checks the sound)
- `docs/sound/` (new: the record)

Everything else belongs to the integrator. The README's sentence about sound, and the standard's liberties L2 and A-L13, are the integrator's to change at the merge. If this work shows that another file is wrong, say so in the Result.

## What the lane owes

unghost's `~/Developer/agent-lab/unghost/docs/harness/CONTRACTS.md` §1.4 holds for this order. In short:

1. The deliverable is commits on the task branch, one for each part at least. Uncommitted work is not done.
2. Never weaken a check or its input to make it pass.
3. Never bend the page to fit a check. If the order, a check and a rule cannot all be met, stop on that item and write it in the Result under **Spec conflict**.
4. A blank this order leaves is a question for the Result, not a thing to fill from memory. That holds above all for a bird, a call, a season or a source.
5. Write what got in the way in the Result under **Harness note**.
6. **The Result comes back in the lane's final report; the integrator pastes it into this file.** The lane never merges into `main` and never pushes. Astra 6.3 reviews the branch, the integrator checks it, and Chad merges into `main` and pushes (`AGENTS.md` §3). The closing report does not tell Chad to merge, to push or which page to judge; if he asks which page to listen to, the answer is "ask the integrator".
7. Follow "Pausing and resuming" in `docs/tasks/README.md` (D74), with the checkpoint file named at the top of this order.

## Build

### Part 0: measure and build the check first (no change to what is heard)

- **`tools/sound/check.mjs`** drives the development page in headless Chrome, as `tools/town/shot.mjs` does. It does two things and prints a table for each.
  - **The graph's state, read by script.** Add a development helper that returns the context's state, the sample rate, the mute flag and the present value of every gain that a rule sets. The check walks the table of states below and prints what it read in every cell.
  - **A rendered buffer, measured.** For each scripted path below it renders the sound to a buffer and prints: the level (RMS in dBFS over the whole path and over each second), the peak, the largest step between two neighbouring samples, the longest stretch below −70 dBFS where sound is due, and the mean (a drift away from zero). If the graph cannot be rendered offline, say why under **Spec conflict**, measure the live graph through an analyser instead, and say what that cannot catch.
- **The paths:** still at the shore at eye height; a climb from the shore straight up to 2,000 m; a line from the shore 3 km inland at walking height; a dive through the surface and back; a float at the surface in a breezy sea for 20 seconds; a walk into the sea until it becomes swimming; and a jump through viewpoints 1 to 9 (view 6 is under water).
- **Limits the check enforces** (each a named parameter, with the reason beside it): no step between samples larger than the largest step measured in steady sound on the same path by more than a set factor (a click); no silence where sound is due (a gap); at the surface float, the level may not swing between the two sounds more than once in a set time (a flutter); the peak stays under the limiter's ceiling.
- **Feed it wrong inputs.** Make it FAIL on purpose at least three ways (a gain switched in one step, a bus cut for half a second, the above-water sound left on under water) and record each. Ask in the Result for wrong inputs the lane did not think of.
- **The baseline:** run it on `main` as it stands and record the underwater level and the silence above. That table is the "before".
- It exits 0 on PASS and 1 on FAIL, prints the result as its last line, allocates and downloads nothing into the repository, and writes its buffers only under `.harness/`.

### Part A: the sea and the wind above the water

- **Two buses under one master.** The underwater sound keeps its bus, unchanged (D82: it stays until an order replaces it). The above-water sound gets its own. The mute and the limiter sit above both.
- **The sea from above and from the shore.** Its loudness follows three values and nothing else: how far the nearest sea is, how high the viewer is above it, and how fresh the page's wind is. Its tone may follow the first two (a far sea is duller). Where the shore lies to one side of the viewer's heading, the sound leans to that side.
  - **Finding the shore** is new. Sample `hAt` round the viewer inside the tick, or bake a coarse map once at load: the worker's choice, measured. Either way the tool prints what it found at each test place, the tick allocates nothing, and its cost is in the Result.
  - **The shore is today's coast moved by the sea level** (T-L14). The surf claims no more than the land does.
  - **Inside the bay** the water is 5 m deep and sheltered (T-L3). Whether surf there is quieter is not sourced. Use one rule for every shore and write that down in the liberty.
- **The wind.** Its strength is `UB[51]`, the wind the sea and the plants already read. **Make no second wind and no second table.** Its loudness may also rise with height above the ground. If a later order makes the wind follow the date, this sound follows with no change.
- **The viewer's own speed.** In the air the pace grows with height to several hundred metres a second. A rush of air tied to that speed would roar, and the flight is a way of looking, not a body in the wind: **decided (D91 (5)):** no sound from the viewer's own speed above the water. Under water the rush stays as it is.
- **How loud: not quiet** (D82: "bird songs and winds rather than quiet"). The land is heard about as loud as the sound under water, the draft's option (b) and not its leaning. The level is one parameter, set by the measurement against the underwater level in the same run, and written down with the liberty.
- **In every layer.** The sea and the wind are heard in Found, Inferred and Imagined alike, on the reading of `docs/layers/README.md` §1 above. A change of layer or of the dig's year changes no sound of the sea or the wind. Write that into the record, so that nobody reads the Found layer's sound as a claim about the dig.
- **At night and through the year** the sea and the wind sound as the page's wind says. Nothing is added for night.

### Part B: the crossing, walking and swimming

- **Going under and coming up is a cross-fade by depth, not a switch.** Over a short band of depth either side of the surface the two buses trade places. The band and the time constant are parameters. A viewer floating at the surface in a breezy sea hears a steady mix, not a flutter.
- **A jump to a viewpoint** (keys 1 to 9, and the flight `F` in the development page) cross-fades in a set time. The existing rule that ignores a jump when working out speed stays.
- **On foot** the viewer hears the sea and the wind as placed. No footstep (it would be a person's sound). **Wading and swimming:** the wash at the surface is already in the underwater bus; say what is heard with the eye just above the water and make it continuous with what is heard just below.
- **The sound control for touch.** One control in the menu turns the sound off and on, with the same flag as `M`, and shows which it is. Its words are "Sound on" and "Sound off". Look at the menu in a picture afterwards at a computer's and a phone's width: every order's menu text has overflowed before.
- **The menu** (D82): opening the menu does not change the sound.
- **The opening page stays silent.** A key pressed before the world is entered must not start anything audible. Say how (the graph may be built; the master stays at zero until the world is entered).
- **`#diag`.** This order adds no pass that draws, so no band. It adds one line of text to the diagnosis: the context's state, the sample rate, the mute flag and the two buses' levels. A phone that is silent can then say why in one screenshot.

**The table of states.** Fill in a second copy from what `tools/sound/check.mjs` read, cell by cell, and put both in the record. A cell the script could not reach is marked "not checked", never left out.

| State | What is heard | Key `M` | The menu's control | By itself |
|---|---|---|---|---|
| The opening page, before any press | nothing | nothing audible; the flag may flip | not shown, or shown and silent: say which | nothing starts |
| The opening page, after a key | nothing | as above | as above | nothing starts |
| In the world, in the air or on foot | sea and wind by place (and birdsong, if Part C is built) | off and on within the fade time, no click | the same as `M` | follows place, height and hour |
| In the world, under water | the underwater sound as today | off and on | the same | follows depth and speed |
| At the surface, floating | a steady mix | off and on | the same | no flutter |
| The menu open over the world | as before it opened (D82) | works (it does today) | works | goes on |
| Muted | nothing | turns it on | turns it on | stays silent through every crossing and jump |
| The tab hidden, then shown | nothing while hidden; returns without a click | flag only | — | suspended and resumed |
| A jump to a viewpoint, air to water or back | a cross-fade | — | — | no click, no gap |
| A change of layer or of the dig's year | no change to the sea and the wind (birdsong: as Part C's layer is answered) | — | — | no change |
| A touch device, silent switch on | **not known**: read the browser maker's own page, or leave it as a question for a device | — | the control works whatever the switch does | — |

### Part C: birdsong (D82): the barn swallow's song

**The draft's Part C, sounds of creatures that are not drawn, is dropped** (D82: no research supports them). This part is the birdsong D82 asks for instead.

- **The rule.** A bird is heard only if a checked row (in `docs/research/verification/`) places its kind on Thera in the window, with its grade, **and** a checked source gives the months it is there **and** a checked source describes its call well enough to make it in code. The sound then plays only in the months the check gives, by the page's own day, and at the hours the check gives if it gives any. Name every row and its grade. Its liberty says the call is made in code from a description, with the description's source, place and date (a living bird's call is grade C for 1628 BCE).
- **What the records hold on 2026-12-26** (T3 and T11, both checked). One bird passes the rule:

  | Bird | On Thera in the window | Months | Its call | Passes |
  |---|---|---|---|---|
  | Birds, kind not named | 24 remains at Akrotiri (T11#4, A [verify]). This corrects the T3 check's Gaps, which say no bird bones are reported in the sources opened | none | none | no: the kind is not known |
  | Barn swallow | painted at Akrotiri, nesting on rocks (T11#37 to #39, B) | April to August, the integrator's ruling in order 016; no source gives the months for Greece | its song: order, pitch, lengths and rate (T11-S1 to S5, C) | **yes, by the integrator's ruling below** |
  | Eleonora's falcon | painted on a Theran ship; that it is this kind is one scholar's reading, and others saw a dove or a swallow (T11#41, B) | May to October (T11#43, #44, C) | nothing checked | no: the call is missing |
  | Scops owl | **not attested**: T11#50 says its presence then is assumed | summer nights (T11#50, C) | one hoot every 2 to 3 seconds, for up to an hour (T11#50, C); its pitch was not found | no: neither its presence nor its pitch is checked |

- **So Part C is built with the barn swallow alone.** The integrator's rulings (2026-12-26), each written into its liberty:
  1. **The months are April to August,** as in order 016 (its ruling 5). No source gives them for Greece; the birds measured were singing in late April and in June (T11-S6).
  2. **The song is built from T11-S1 to S5:** the warble, the buzzy note, the rattle, in that order. Pitches, lengths and rates vary from song to song inside the ranges given there, so that no two songs are the same. The order of the warble's notes is invented, and the liberty says so.
  3. **By day only,** from sunrise to sunset by the page's own hour. No source read here gives the hours, or how often a song comes. Both are choices, kept as parameters.
  4. **Over the land, not at sea, and from no named place.** The paintings show nests on rocks (T11#38), and nothing says where on the island. Its loudness falls with distance as any other sound's does.
  5. **Only the song.** The contact and alarm calls have no checked description and are not made.
  6. **No recording and no table from the dataset enters the repository or the page:** it states no licence. The rows are cited, and the sound is made in code (D11).
  7. **The review also opens T11-S1 to S6,** which one reader found and read, as order 016 asks for the falcon's rows.
  If the song cannot be made to follow the rows, Part C stops and the Result says why. Parts 0, A and B are complete without it.
- **The Scops owl is not built on its timing alone.** It is the one bird whose call is partly described, and the only one no source places on Thera.
- **Both questions this part had are answered** (D73: in words, no chooser):
  - **Which layer birdsong is heard in: every layer, Found included** (D91 (3)). The kinds and months still come only from T11's checked rows; the song as made in code is a liberty.
  - **Birds heard but not drawn: birdsong is the one exception** to dropping the sounds of creatures that are not drawn. That was the integrator's reading of D82, and Chad approved it on 2026-12-17.
- **If one bird does pass:** it is built as one voice of the above-water bus, allocates nothing in the tick, and follows the rule above. Nothing else is heard of it.

### Chad's choices, decided (D82)

The draft put four choices to him on a chooser page. He answered them in words on 2026-12-17, so **no chooser page is made** (D73):

| Choice | Decided |
|---|---|
| How loud the land is | **Not quiet:** wind and birdsong, about as loud as the sound under water (D82) |
| The drone and the chimes under water (upstream's music) | **Kept for now** and recorded as liberty L2; a later order replaces them; music is O35 (D82) |
| The menu | **Opening the menu does not change the sound** (D82) |
| A creature that is not drawn | **Not heard:** the draft's Part C is dropped (D82). Birdsong is Part C now, with its questions above |

**The about sentence.** The about text `#x` gains one sentence that says the sound is made in code, what follows what above the water, and that **the underwater sound is the original engine's, kept for now** (D82). A draft: "The sound is made in code and none of it is a recording of Thera: above the water the sea and the wind follow the island's shape and the hour; under the water the drone and chimes are the original engine's, kept for now." Add the birds to it only if Part C is built. Quote the sentence in the Result for the integrator and Chad to read before the merge.

Do not ask Chad what he heard on his own devices.

### The record

`docs/sound/README.md` (new): how the sound is built (the graph as a short table, each bus and what drives it); every parameter with its value and why; the two copies of the table of states; the check's tables before and after; the liberties; Chad's choices as D82 decided them; what was tested and who listened. The liberties table of `docs/HISTORICAL_STANDARD.md` is the integrator's: write the rows in this record and the integrator copies and numbers them. At least:

- **The sea's and the wind's sound** (one row for the kind of thing, as D62 has it): noise shaped in code; strength from the page's wind (T-L10; T1#50, grade C) and from the distance to today's coast moved by the sea level (T-L14); loudness, tone and fall-off chosen by ear; one rule for every shore, the sheltered bay included; no recording and no measurement of any shore of Thera.
- **The underwater drone and chimes** are liberty L2 already (D82). Add no row for them; say in the record that this order left them unchanged.
- **A-L13** says the town is "empty, silent and dark at night". After this order the land is not silent. Give the integrator the words for amending it (for example, that no sound of people, of animals kept by people or of vessels is heard), for the integrator to change at the merge.
- One row for each bird's call, if Part C is built.

## Measure

Every figure is this Mac's. Take the baseline in the same run, before any change.

- `node tools/sound/check.mjs` on `main` and on the finished branch: both tables.
- The tick's cost: its mean and longest time over 60 seconds at view 9, before and after, and how it was timed.
- The frame rate: `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`.
- The page's size in bytes, before and after, as the gate prints it.

## Known gaps

- **Nobody will have listened.** The lane is an AI agent and reads numbers. The judges are a person's ears: Chad's first, on the Mac's speakers and on headphones, then the testers of the public link. Chad reports nothing of what he finds by choice; do not ask him. The Result says "no person has listened" unless one has said so.
- **No phone and no iPad.** Every measurement is one Mac's headless Chrome. Whether Safari on an iPhone starts the sound at the first touch, and what its silent switch does, are not known here. The diagnosis line is there so that one screenshot can tell.
- **The surf is one rule for the whole coast.** A cliff, a beach and the sheltered bay sound the same at the same distance and wind. No source in hand says how any of them sounded.
- **The wind follows the hour only,** as the drawn wind does. It is today's summer wind carried back (T-L10) on every day of the year.
- **The underwater sound is upstream's,** music included (L2), until an order replaces it (D82). What replaces it, and whether the page has music, is O35.
- **The birdsong is one bird's.** The swallow's song rests on living birds in Turkey and Romania and on one reader. When in the day it sang, and how often, no source read here says (Part C).
- **The cliff form of the restored southern wall** was noted with the sound by work order 001. It is work order 023's, not this one's.

## Done when

- `node tools/sound/check.mjs` exits 0 and prints both tables; it has been made to FAIL on purpose at least three ways, each recorded.
- The table of states is filled in from the readings of `node tools/sound/check.mjs`, with no cell left out.
- The level above the water is measured against the level under water in the same run of `node tools/sound/check.mjs`, and the figures are in the record.
- `checks/build.sh` prints PASS.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS. The nine pictures are the same as before within the noise of two runs on `main`: say how they were compared. A still of the open menu at a computer's and a phone's width is named in the Result.
- With the sound muted the page is silent in every row of the table, as `node tools/sound/check.mjs` reads it.
- The underwater sound is unchanged from `main` under water, as the check's tables show.
- Part C is built and checked by `node tools/sound/check.mjs`, or stopped with what is missing named for each kind considered.
- `docs/sound/README.md` is complete, and `git status` shows nothing uncommitted.
- Everything is committed on `task/017-sound-above-the-water` (`git log --oneline main..HEAD`). Nothing is pushed or merged.
- The final report gives the Result: what was built part by part; whether Part C stopped and on what; every sentence and word the page gained; every liberty, and the words proposed for A-L13; the measurements; any **Spec conflict** and **Harness note**; and who listened and who looked (`AGENTS.md` §6). The integrator pastes it into this file.

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

- Any sound of a person or of anything people made or kept. Any music anywhere (O35).
- Replacing upstream's underwater sound (D82: a later order).
- The animals themselves, and any research lane. Part C names what is missing; it starts no research.
- The terrain, the cliff form of the southern wall (023), the town, the plants, the layers and the dig.
- The sky, the date's control and the weather. This order reads the wind and does not change it.
- Sound in a headset, and sound that follows the turn of a head beyond the viewer's heading.
- Remembering the mute between visits, unless it costs nothing: if it is built, it is stored on the visitor's device only and the record says so.
- The README, the tester runbook and the standard's liberties table: the integrator's.

## Result
(To be filled in by the worker's report and the integrator.)

## Review
(To be filled in after the review by Astra 6.3 at effort high (D72), the integrator's check, and a person's listening.)
