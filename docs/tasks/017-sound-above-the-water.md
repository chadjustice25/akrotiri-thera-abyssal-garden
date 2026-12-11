# 017-sound-above-the-water: the sea and the wind are heard above the water, and the crossing of the surface is smooth
**Status:** open · **Branch:** `task/017-sound-above-the-water`

Written on 2026-12-11 as a draft that neither the integrator nor Chad has read. It was written by a fork of the session Chad asked for the next work orders, from the records and from a reading of the code that day. Work order 001 left sound above the water to "a later order", and no order has taken it since. It needs no new research for Parts A and B. Part C builds only what a checked claim carries, and may stop. Four choices are Chad's (O-new, to be numbered by the integrator): the order is written to their leanings, marked **(leaning)**, and they are put to him on one small chooser.

It runs as **Lane 017** on Claude Fable 5.2 at effort high (D14), and its branch is reviewed by another maker's model, Astra 6.2 at high, before the integrator checks it (D68; unghost's `ROUTING.md` §4).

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
  "docs/tasks/001-terrain-and-sea.md",
  "tools/town/shot.mjs",
  "source/template.html",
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

1. **The sea is heard from above and from the shore,** and **the wind is heard on the land and in the air.** Both follow values the page already has: where the coast is, how high the viewer is, and the one wind that already drives the sea.
2. **Going under and coming up changes the sound without a click, a gap or a flutter,** by any way the viewer can cross: swimming, flying down, walking into the sea, and a jump to a viewpoint.
3. **Living sound is offered and may stop.** A creature is heard only if a checked claim puts it on Thera, in its season by the page's own date.
4. **A visitor on a touch device can turn the sound off.** Today only the key `M` does.

**What this order claims about the past: nothing new.** The sea and the wind are physics of the place. They take their strength from the wind the page already draws, which is today's summer wind carried back (liberty T-L10; T1#50, grade C). The loudness and the tone are chosen by ear and written down as one liberty.

**What may never be heard.** No voice, speech, song, music, bell, tool, footstep on a floor, animal kept by people, or any other sound that suggests a person. The town is empty, and no sound may say otherwise. No ancient word or name is spoken or shown (historical law 4).

**Nobody can check this order with their eyes.** The views check cannot hear. A script can show that the sound is there, how loud it is and that it does not click. Whether it sounds like a shore is for a person's ears, and the lane has none. The Result says so.

## Decisions this order rests on

| | |
|---|---|
| D11, engine law 2 | Everything procedural: no sound file. The sound is made live in code |
| D12 | The viewer swims, flies or walks. Each has to sound right, and so does every change between them |
| D31, D38 | Three cumulative layers. `docs/layers/README.md` §3: "The sea, the sky and the weather are conditions of seeing, not things, and are in every layer." This order reads the sound of the sea and the wind the same way: heard in every layer, Found included |
| D33 | The date and the hour are values the viewer moves. A sound that depends on the season reads the page's own day, and a sound that depends on the wind reads the page's own wind |
| D43 | Keep the door open for a headset: no sound may depend on a flat screen, and where a sound has a direction it is worked out from the viewer's heading |
| D62 | No size budget. The frame-pace floor of the views check is the limit. D62's aim is a world that looks real; this order reads it as a world that also sounds real, and says so as its own reading |
| D14, D68 | Lane 017 on Claude Fable 5.2 at high; Astra 6.2 at high reviews |
| O-new | **(leaning)** four choices: "Choices for Chad" below |

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. The lessons that bear hardest: a choice is tried at every option; a control is checked by a table of states against ways in; a fault that shows only on a device is found by letting the page draw its own diagnosis; a check is fed wrong inputs on purpose; a report that skips a missing value reports a success.
- `docs/DECISIONS.md`: the decisions in the table above.
- `docs/ARCHITECTURE.md`: §2 for where the page's bytes go (sound is its smallest part) and §12 for the headset, which D43 keeps the door open for. It has no design for sound; this order's record is the first.
- `docs/HISTORICAL_STANDARD.md`: the six laws, §3 (the grades) and §6 (the liberties table: T-L10 for the wind, T-L14 for the coast, T-L17 for what is kept of the original engine under water).
- `docs/STANDARDS_AUDIT.md`: the summary and §5. Clause 4.11 of the London Charter names audio among the media of documentation. This order adds sound to the experience and no documentation; do not claim the clause.
- `docs/layers/README.md` §3: what is in which layer, and the sentence quoted above.
- `docs/terrain/README.md`: liberty T-L10 (`WIND` in `world.js`), and "Known weaknesses" for the southern wall (Known gaps below).
- `docs/research/verification/T1.md`, row 50 (the wind), and `docs/research/verification/T3.md`, whole, before Part C.
- `docs/tasks/001-terrain-and-sea.md`, its Result: "Upstream's whale calls are removed (no animals in this order). The sound is silent above the water."
- `source/src/audio.js` (all 67 lines), `source/src/main.js` (the camera in `frame()`, `render`, the key handler, `capture`, the touch handler, the button that enters the world), `source/src/world.js` (`WIND`, `windAt`, `seaAt`, `hAt`), `source/src/dev.js` (`dev.state`), `source/template.html` (the key list, the menu rows, the about text `#x`).
- `tools/town/shot.mjs`: how a script drives the development page in headless Chrome. Read it and run it; this order may not change it.
- `checks/build.sh` and `checks/views.mjs`. You may not change either.

### How the sound works today, as mapped on 2026-12-11

Read from the code by the fork that wrote this order. **A map made by an agent is a claim: check each point against the code before relying on it.**

- **One file, one fixed graph.** `source/src/audio.js`: `mkSound(ac)` builds every node once and returns a tick. `sound()` makes the `AudioContext` on the first call and starts the tick with `setInterval(…, 100)`: ten times a second, outside the frame loop. Nothing is read from a file.
- **What plays:** a rumble, a surface wash, a water rush that follows the camera's speed, a drone (five pairs of sines stacked in fifths on D), bubbles, and chimes on a pentatonic scale through a reverb. The drone and the chimes are upstream's and are music.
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

- `source/src/` (the sound's file; the few lines of the page's code that call it; the development helpers)
- `source/template.html` (one control for sound in the menu, the key list's entry, and one sentence of the about text; nothing else)
- `index.html` (rebuilt from the source folder, never edited by hand)
- `tools/sound/` (new: the script that checks the sound)
- `docs/sound/` (new: the record)

Everything else belongs to the integrator. The README's sentence about sound is the integrator's to change at the merge. If this work shows that another file is wrong, say so in the Result.

## What the lane owes

unghost's `~/Developer/agent-lab/unghost/docs/harness/CONTRACTS.md` §1.4 holds for this order. In short:

1. The deliverable is commits on the task branch, one for each part at least. Uncommitted work is not done.
2. Never weaken a check or its input to make it pass.
3. Never bend the page to fit a check. If the order, a check and a rule cannot all be met, stop on that item and write it in the Result under **Spec conflict**.
4. A blank this order leaves is a question for the Result, not a thing to fill from memory. That holds above all for a creature, a season or a source.
5. Write what got in the way in the Result under **Harness note**.
6. **The closing report goes to the integrator's file through Chad and tells him to do nothing.** The integrator merges and publishes. The report does not tell Chad to merge, to push or which page to judge; if he asks which page to listen to, the answer is "ask the integrator".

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

- **Two buses under one master.** The underwater sound keeps its bus. The above-water sound gets its own. The mute and the limiter sit above both.
- **The sea from above and from the shore.** Its loudness follows three values and nothing else: how far the nearest sea is, how high the viewer is above it, and how fresh the page's wind is. Its tone may follow the first two (a far sea is duller). Where the shore lies to one side of the viewer's heading, the sound leans to that side.
  - **Finding the shore** is new. Sample `hAt` round the viewer inside the tick, or bake a coarse map once at load: the worker's choice, measured. Either way the tool prints what it found at each test place, the tick allocates nothing, and its cost is in the Result.
  - **The shore is today's coast moved by the sea level** (T-L14). The surf claims no more than the land does.
  - **Inside the bay** the water is 5 m deep and sheltered (T-L3). Whether surf there is quieter is not sourced. Use one rule for every shore and write that down in the liberty.
- **The wind.** Its strength is `UB[51]`, the wind the sea and the plants already read. **Make no second wind and no second table.** Its loudness may also rise with height above the ground. If a later order makes the wind follow the date, this sound follows with no change.
- **The viewer's own speed.** In the air the pace grows with height to several hundred metres a second. A rush of air tied to that speed would roar, and the flight is a way of looking, not a body in the wind: **(leaning)** no sound from the viewer's own speed above the water. Under water the rush stays as it is.
- **In every layer.** The sea and the wind are heard in Found, Inferred and Imagined alike, on the record's own sentence (above). A change of layer or of the dig's year changes no sound. Write that into the record, so that nobody reads the Found layer's sound as a claim about the dig.
- **At night and through the year** the sea and the wind sound as the page's wind says. Nothing is added for night.
- **The level:** build it as one parameter, and measure both options of the choice below.

### Part B: the crossing, walking and swimming

- **Going under and coming up is a cross-fade by depth, not a switch.** Over a short band of depth either side of the surface the two buses trade places. The band and the time constant are parameters. A viewer floating at the surface in a breezy sea hears a steady mix, not a flutter.
- **A jump to a viewpoint** (keys 1 to 9, and the flight `F` in the development page) cross-fades in a set time. The existing rule that ignores a jump when working out speed stays.
- **On foot** the viewer hears the sea and the wind as placed. No footstep (it would be a person's sound). **Wading and swimming:** the wash at the surface is already in the underwater bus; say what is heard with the eye just above the water and make it continuous with what is heard just below.
- **The sound control for touch.** One control in the menu turns the sound off and on, with the same flag as `M`, and shows which it is. Its words are "Sound on" and "Sound off". Look at the menu in a picture afterwards at a computer's and a phone's width: every order's menu text has overflowed before.
- **The opening page stays silent.** A key pressed before the world is entered must not start anything audible. Say how (the graph may be built; the master stays at zero until the world is entered).
- **`#diag`.** This order adds no pass that draws, so no band. It adds one line of text to the diagnosis: the context's state, the sample rate, the mute flag and the two buses' levels. A phone that is silent can then say why in one screenshot.

**The table of states.** Fill in a second copy from what `tools/sound/check.mjs` read, cell by cell, and put both in the record. A cell the script could not reach is marked "not checked", never left out.

| State | What is heard | Key `M` | The menu's control | By itself |
|---|---|---|---|---|
| The opening page, before any press | nothing | nothing audible; the flag may flip | not shown, or shown and silent: say which | nothing starts |
| The opening page, after a key | nothing | as above | as above | nothing starts |
| In the world, in the air or on foot | sea and wind by place | off and on within the fade time, no click | the same as `M` | follows place, height and hour |
| In the world, under water | the underwater sound as today | off and on | the same | follows depth and speed |
| At the surface, floating | a steady mix | off and on | the same | no flutter |
| The menu open over the world | **(leaning)** as before it opened | works (it does today) | works | goes on |
| Muted | nothing | turns it on | turns it on | stays silent through every crossing and jump |
| The tab hidden, then shown | nothing while hidden; returns without a click | flag only | — | suspended and resumed |
| A jump to a viewpoint, air to water or back | a cross-fade | — | — | no click, no gap |
| A change of layer or of the dig's year | no change | — | — | no change |
| A touch device, silent switch on | **not known**: read the browser maker's own page, or leave it as a question for a device | — | the control works whatever the switch does | — |

### Part C: living sound (may stop, and stops unless a checked claim carries each sound)

- **The rule.** A creature is heard only if a row of `docs/research/verification/T3.md` (or another check in `docs/research/verification/`) puts that creature on Thera, and its season is checked too. The sound then plays only in the months the check gives, by the page's own day, and at the hours the check gives if it gives any. Name the row and its grade for every sound.
- **What a search of the T3 check found on 2026-12-11** (a search, not a reading: read the file whole):
  - **No row for any insect.** The words cicada, cricket and insect do not occur.
  - **Swallows are painted** (rows 27, 28 and 36: grade B, shown and not found), and their arrival is dated only from a modern series in Croatia (row 70, grade C). The check's own gaps say: "No dog or bird bones are reported in the sources opened" and "Swallow arrival in Greece itself. Only the NW Croatia series".
  - **Sheep, goat, pig and cattle are grade A as bones.** They are animals people kept, and none is drawn. Their sound is out of scope here: it waits for the order that brings the animals.
- **So Part C very likely builds nothing, and that is a good result.** If it stops, the Result names what is missing for each creature the lane considered (a find, a season, a call that can be made in code without a recording), as questions for a research lane.
- **If one sound does pass:** it is built as a parameter that is off until Chad chooses (below); it is in the layer its grade puts it in and never in Found; no sound comes from a creature the page does not draw unless Chad chooses that; and its liberty says the call is made in code from a description, with the source of the description.
- **If Part C stops, Parts A and B are complete without it.** Nothing in them waits for it.

### Choices for Chad: one small chooser, not a gallery

Put these on one page, **Thera Sound 017**, when Parts A and B run. Each option is defined in a sentence and has a short clip he can play, rendered by the check from one fixed path. Each has a pick button, and the page has a note box, stored with the page so that a session can read his answer. The clips live in the chooser only: never in the repository and never in the world's page. **Build and measure every option, not only the leaning.**

| Choice | Options |
|---|---|
| **How loud the land is** | (a) **(leaning)** Quiet: the sea and the wind sit clearly under the underwater sound's level. (b) As loud as under water. |
| **The drone and the chimes under water** (upstream's music) | (a) **(leaning)** Keep them: this order changes nothing under water. (b) Take them out, so that the page has no music anywhere. |
| **The menu** | (a) **(leaning)** Opening the menu does not change the sound. (b) The sound drops while the menu is open. |
| **A creature that is not drawn** (only if Part C passes a sound) | (a) **(leaning)** Is not heard until the order that draws it. (b) Is heard in Inferred, in its checked months. |

One text is his as well. The about text `#x` gains one sentence, and it is shown on the chooser for him to approve or change: **(leaning)** "The sound is made in code: the sea and the wind follow the island's shape and the hour, and none of it is a recording of Thera." Until he answers, the sentence stays out of the released page and in the record.

Build to the leanings. Do not ask Chad what he heard on his own devices, and do not wait for his answer to finish the order.

### The record

`docs/sound/README.md` (new): how the sound is built (the graph as a short table, each bus and what drives it); every parameter with its value and why; the two copies of the table of states; the check's tables before and after; the liberties; the choices put to Chad; what was tested and who listened. The liberties table of `docs/HISTORICAL_STANDARD.md` is the integrator's: write the rows in this record and the integrator copies and numbers them. At least:

- **The sea's and the wind's sound** (one row for the kind of thing, as D62 has it): noise shaped in code; strength from the page's wind (T-L10; T1#50, grade C) and from the distance to today's coast moved by the sea level (T-L14); loudness, tone and fall-off chosen by ear; one rule for every shore, the sheltered bay included; no recording and no measurement of any shore of Thera.
- **The underwater drone and chimes,** if they stay: upstream's music, kept. Say whether T-L17 already covers them; this order's reading is that it names the water's look and not its sound.
- One row for each living sound, if any.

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
- **The underwater sound is upstream's,** music included, unless Chad chooses otherwise.
- **Part D is not in this order: the cliff form for the restored southern wall.** Work order 001 noted it with the sound ("the restored southern wall is a gullied slope and not a cliff"), and `docs/terrain/README.md` lists it under "Known weaknesses" and, under what work order 007 did not take, "A steeper inner wall for the ring (E4's `wallWidthMetres`; the order names the shore, not the wall)". The record says that much and no more. It needs its own order, because: it changes the terrain's data and so every picture, the restored volume (15.59 km³) and the ground the town is rebuilt on; no checked claim in hand says how steep the lost southern wall was or what it looked like; and it cannot run beside the visual orders, which this order is meant to do. What is missing for that order: a claim for the wall's form (lanes T1, T1b and T1c, searched for it), a measured answer to what a steeper wall does to the volume, and a look at whether the 40 m data can carry a cliff at all.

## Done when

- `node tools/sound/check.mjs` exits 0 and prints both tables; it has been made to FAIL on purpose at least three ways, each recorded.
- The table of states is filled in from the readings of `node tools/sound/check.mjs`, with no cell left out.
- Every option of every choice has been built and measured by `node tools/sound/check.mjs`, and the table of measurements says so option by option.
- `checks/build.sh` prints PASS.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS. The nine pictures are the same as before within the noise of two runs on `main`: say how they were compared. A still of the open menu at a computer's and a phone's width is named in the Result.
- With the sound muted the page is silent in every row of the table, as `node tools/sound/check.mjs` reads it.
- The chooser **Thera Sound 017** exists with its choices and clips, and its address is in the record (`git log --oneline main..HEAD` shows the commit that records it in `docs/sound/README.md`).
- `docs/sound/README.md` is complete, and `git status` shows nothing uncommitted.
- Everything is committed on `task/017-sound-above-the-water` (`git log --oneline main..HEAD`). Nothing is pushed or merged.
- The final report gives the Result: what was built part by part; whether Part C stopped and on what; every sentence and word the page gained; every liberty; the measurements; any **Spec conflict** and **Harness note**; and who listened and who looked (`AGENTS.md` §6). The integrator pastes it into this file.

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

- Any sound of a person or of anything people made or kept. Any music above the water.
- The animals themselves, and any research lane. Part C asks questions; it starts no research.
- The terrain, the cliff form of the southern wall, the town, the plants, the layers and the dig.
- The sky, the date's control and the weather. This order reads the wind and does not change it.
- Sound in a headset, and sound that follows the turn of a head beyond the viewer's heading.
- Remembering the mute between visits, unless it costs nothing: if it is built, it is stored on the visitor's device only and the record says so.
- The README, the tester runbook and the standard's liberties table: the integrator's.

## Result
(To be filled in by the worker's report and the integrator.)

## Review
(To be filled in after the review by another maker's model, the integrator's check, and a person's listening.)
