# 012-how-it-is-known: the page links to its records, and the world answers "how do we know?" where the viewer asks
**Status:** merged · **Branch:** `task/012-how-it-is-known`

Written on 2026-12-11 by a session Chad asked for the next work orders, from the records and from its own map of the code. **Read by the integrator on 2026-12-17 and corrected from Chad's answers of that day: D77 governs it, with D71 (when it runs), D72 (who builds and who reviews), D73 (no chooser), D74 (pausing) and D78 (013 waits for this order's labels and link).** Chad decided what it is for in November (D25, read with D42), and the standards audit of 2026-12-07 names it as the project's second most serious gap. It needs no new research: it shows what the data files already hold. The draft's four choices are decided by D77 and built as decided; no chooser page is made (D73).

**The sky was added on 2026-12-27 (Part E; D103, D104),** after work order 011 put a computed sky in the page and research lane T16 was run and checked.

**Two things wait on Chad's words.** The lane proposes plain words for every label the town's builders made up, the words of the link and the sentences of Part E; Chad approves or changes them (D77). The branch is not merged until he has, and his words go in as he gives them. **By D71 it runs after 010 and 011 and before 013;** 013 is not merged until this order's labels and link are (D78).

It runs as **Lane 012** on Claude Opus 5.6 at effort high (D107, D77, D72): it is data and interface work, not shader work, as 009 was. Its branch is reviewed by another maker's model, Astra 6.3 at effort high (D72; unghost's `ROUTING.md` §4), before the integrator checks it. The first review confirms Astra's exact model name when it starts (D72).

**Pausing.** The lane follows "Pausing and resuming" in `docs/tasks/README.md` (D74). Its checkpoint file is `.harness/notes/012-checkpoint.md` in its worktree (git ignores `.harness/notes/`, so the file stays in the worktree).

```harness-spec
{
 "spec_version": 1,
 "id": "012-how-it-is-known",
 "family": "code",
 "task_type": "procedural-world",
 "status": "merged",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-opus-5-6"},
 "branch": "task/012-how-it-is-known",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "source/build.mjs",
  "tools/town/",
  "tools/known/",
  "docs/town/",
  "docs/known/",
  "docs/opening-page/"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/layers/",
  "docs/terrain/",
  "docs/plants/",
  "docs/sky/",
  "docs/measure/",
  "tools/terrain/",
  "tools/plants/",
  "tools/sky/",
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
  ".gitignore",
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
  "docs/terrain/README.md",
  "docs/plants/README.md",
  "docs/opening-page/README.md",
  "docs/sky/README.md",
  "docs/research/verification/T16.md",
  "docs/research/verification/T8.md",
  "docs/research/verification/T2.md",
  "docs/research/verification/T2b.md",
  "docs/tasks/009-order-of-the-dig.md",
  "docs/tasks/015-standpoints-and-position.md",
  "tools/town/town.json",
  "tools/town/build.mjs",
  "tools/town/dig-check.mjs",
  "tools/town/shot.mjs",
  "tools/terrain/edits.json",
  "tools/terrain/lib.mjs",
  "tools/terrain/build.mjs",
  "tools/plants/plants.json",
  "tools/plants/rules.json",
  "source/build.mjs",
  "source/template.html",
  "source/src/main.js",
  "source/src/world.js",
  "source/src/shaders.js",
  "source/src/sky.js",
  "source/src/dev.js",
  "source/src/spike-go.js",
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

A viewer who stands in this world cannot find out how anything in it is known. The standards audit says so in these words: "A viewer cannot find out, from the page, how anything is known. Nothing in the world is labelled (D25). The page does not link to the repository, the standard, the liberties table or any source." D42 calls the answer central to the project: "The world must be able to answer 'how do we know?' where the viewer stands".

This order gives the page that answer, from the data it is already built from:

1. **The page links to its records:** the repository, the evidence rules with the liberties table, and the standards audit with its gaps. The link stands in the About text and as one line on the opening page (D77).
2. **Asking about a building names it and says how it is known:** its label in plain words, its layer, how its outline was made, the year its excavation began with how sure that is, and the checked claims it rests on. **The world answers only when asked,** at a key or a tap, never by itself, and the card holds everything at once (D77).
3. **Asking about the land or about planted ground does the same for a kind of thing:** the restored ring, the island in the bay, a field of barley.
4. **A list of what was found,** from which the viewer can go to each place. "Go" is built as D45's one function, which work order 015 then calls (this part's list may stop; the function does not).
5. **Asking about the sky does the same** for the sun, the moon, a planet, a bright star and the Milky Way (D103), and **Homer's few constellations can be turned on as faint lines** (D104).

5. **Asking about the sky does the same (D103, added 2026-12-27):** the moon, the planets, the brighter stars and the Milky Way. The card gives the name, marked as modern or as later Greek, and how its place is known (`docs/sky/README.md`). **Off by default, a visitor can turn on Homer's few constellations as faint lines (D104),** labelled as later Greek and not Minoan. This part needs work order 011 merged and research lane T16 checked; if T16 is not in, the lines wait and the card does not. **The integrator writes this part's build steps, paths and checks before the lane starts.**

**The rule of work order 009's caption holds for every word.** Each label, year, grade and claim shown comes from a field of a data file. Outside those fields the page uses only a short list of fixed words of the interface, and the plain words Chad approves for the builders' labels (D77). **Write no sentence about the past.**

**The evidence sets the limits.** A name, a year or a grade that the data does not hold is not supplied: the card says that it is not given. No ancient name exists for any building, street or square, and none is made up (historical law 4).

**Who will look at it.** Chad is writing to the excavation (D46, D66), and the people who dug the site may open this page. It claims no approval, support or link with them. It says who made each check: AI agents, and no archaeologist.

## Decisions this order rests on

| | |
|---|---|
| D25, D42 | D25 is about finds: marking and labelling objects, wall paintings and statues waits for its own order. D42 makes "how do we know?" where the viewer stands central to the project. **This order reads D25 with D42 and labels places and kinds of thing.** Objects, wall paintings and statues are not in the world yet and stay out |
| D77, D107 | This order runs on Opus 5.6 at high. **The card appears only at a key or a tap, never by itself, and holds everything at once.** Labels the town's builders made up (such as "house by rule", or "unnamed, east side of Dactyls Street") reach a viewer only through plainer words that Chad approves, as "unnamed buildings" did (D70); the lane lists every label the page can show, and the list is also put to the archaeologists in the letter (O8). **The link to the records** stands in the About text and as one line on the opening page, in words Chad approves |
| D71 | The builds run one at a time: 010, 011, 012, 013, 014 (Parts A and B), 022, 017, 015, the painted plants, 018's year control, 023 |
| D72 | Astra 6.3 at effort high reviews the branch of every build order (amends D68, which named Astra 6.2 for 009 only). 012 is one of the exceptions to D14, on Opus 5.6 at high (D107) |
| D73 | A chooser page is built only where pictures decide. This order's choices were answered in words (D77): build to them and ask nothing more |
| D74 | Every lane can be paused and resumed without loss (`docs/tasks/README.md`, "Pausing and resuming") |
| D78 | 013 (the town made real) merges only after this order's labels and link |
| D22, D24 | The excavated walls are redrawn from a public map; everything beyond is reconstruction by rule; the two rule-built houses on Telchines Street stay, marked as reconstruction |
| D31, D38 | Three cumulative layers, called Found, Inferred and Imagined. A change never reloads, rebuilds or pauses the world |
| D103 | The card also covers the moon, the planets, the brighter stars and the Milky Way: a tap or the key names it and says how it is known. Every name is marked as modern or as later Greek; none is called Minoan. The sun is added by the integrator, so that a tap on it does not go unanswered |
| D104 | Homer's few constellations can be shown as faint lines, off until a visitor turns them on, labelled as later Greek and not Minoan. Only what the check of lane T16 confirms is used |
| D102 | The sun and the moon are drawn at true size, 2 or 4 times. The pick of Part E uses the size as drawn |
| D106 | Two detail levels, Low and High |
| D45 | The page is to use a visitor's own position, built with standpoints "as one function that puts the viewer at a latitude, a longitude and a direction". **Part D's "Go" is that function, built here and called again by 015.** Where it puts the viewer inside a house, the page's rule for a walker holds: a viewer standing where a house appears is lifted to its roof (D56) |
| D50 | A claim about the modern excavation is graded by how close its source stands to the season. **This grade is the year's, not the wall's:** the card must say which thing a grade belongs to |
| D69, D70 | The dig plays the first time Found is chosen, in 3 seconds. T8's "unnamed masses" is shown as "unnamed buildings". The About sentence on the dig's years is Chad's approved wording with one clause the integrator added |
| D43 | Keep the door open for a headset: say in the record which parts depend on a flat screen |
| D46, D66 | The work is shown to the excavators, and the page claims nothing of them |
| D62 | No size budget; the frame-pace floor of the views check is the limit. What was found is told from what was added "by the layers themselves, the notice and the liberties table": this order is how the page lets a viewer reach all three |

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. The lessons of work order 009 apply most: a label copied from a research table is not yet a label for a viewer; write the table of states against ways in before calling a control checked; a check is fed wrong inputs; a report that skips a missing value reports a success.
- `docs/tasks/README.md`, "Pausing and resuming" (D74).
- `docs/DECISIONS.md`: the decisions above. `docs/HISTORICAL_STANDARD.md`: the six laws, §3 (both grade tables) and §6 (the liberties table). `docs/STANDARDS_AUDIT.md`: its summary, the rows 4.4 to 4.6 and 7.3, and §5.
- `docs/research/verification/T8.md` §2 (the years) and §4 (the gaps, with the names of the excavators' 1994 plan). `docs/research/verification/T2.md` and `docs/research/verification/T2b.md`: their summaries, and the rows the town's data cites.
- `docs/layers/README.md` §10: how the dig's caption is built, its fixed words, and what the review of work order 009 changed. `docs/tasks/009-order-of-the-dig.md`: its Result and Review.
- `docs/tasks/015-standpoints-and-position.md`, Part A: the one function as 015 describes it. This order builds that function first (D71 puts 012 before 015), and 015 calls it.
- `docs/town/README.md` and `docs/town/build-report.json`; `docs/terrain/README.md`; `docs/plants/README.md` §2 to §5. You may not change the last two.
- `docs/opening-page/README.md`: how the opening page was built, and which ids the script reads. The line of Part A is the first change to the opening page since work order 006.
- `docs/ARCHITECTURE.md` §4.1, §4.5 and §12 ("The visitor's own position": the one function and its numbers).
- `docs/sky/README.md` §4, §5 (how sure each body's place is, and the grades), §7 to §10 (what is drawn, and "Where the values are") and §12. `docs/research/verification/T16.md`, all of it: §3 is the only source for a word or a line of Part E about an old name.
- The data: `tools/town/town.json` (`masses`, `open`, `layers.dig`), `tools/terrain/edits.json`, `tools/terrain/lib.mjs` (the origin and the two lengths of a degree), `tools/plants/plants.json` and `tools/plants/rules.json`. The tools: `tools/town/build.mjs` (the packing, and how the caption's rows are made), `tools/town/dig-check.mjs` (the model for this order's check), `tools/town/shot.mjs` (pictures and scripted runs from `dev.html`) and `tools/terrain/build.mjs` (its `--edits FILE --dump OUT` form).
- The page: `source/src/main.js` (the town's table, the walker's collision, the dig's caption, `key()`, `touch`, `capture`), `source/src/world.js` (`buildTown` and its `grid`), `source/src/shaders.js` (how a thing is shown, and where the plants' kind of ground is worked out), `source/src/dev.js` (`dev.state`, `dev.dig`, `dev.pick`), `source/src/spike-go.js` (the keys the measuring spike takes in `dev.html`) and `source/template.html` (the opening panel `#pl`, the menu rows, the key list `#k`, the About text `#x`, the caption `#dc`, the stats line `#i`).
- `source/build.mjs`: its fixed `FILES` list (line 17). A new file in `source/src/` is not bundled unless its name is added there.
- `checks/build.sh` and `checks/views.mjs`: you may not change either.

### How the page works today, as mapped on 2026-12-11 and corrected on 2026-12-17

The session that wrote this order mapped the code by reading and `grep`, and ran nothing; the integrator's reading of 2026-12-17 corrected four points. **A map made by an agent is a claim: check each point against the code before relying on it.**

- **A building's number already reaches the page, as a grid.** `buildTown` in `source/src/world.js` fills `grid`, a `Uint16Array` of `TGW` by `TGH` cells of `TCELL` (0.25 m), with a row number for each cell a building stands on. `source/src/main.js` holds it as `TGRID`, with `TROW` (four numbers a row; the walker's code reads `TROW[o + 2]` and `TROW[o + 3]` as the ground and the top) and `SHOWN` (how far each row is drawn now, from the layer and the dig). The walker's collision reads all three (the function under the comment "Collision follows what is shown"). **No ray pick exists:** `grep` for `ray` and `unproject` finds nothing in `main.js`. `dev.pick` in `source/src/dev.js` is the chooser's (it picks an option), not a pick in the world: give the new functions other names.
- **That number is a row of the page's table, not an id of the data.** No id such as `xeste3_w` reaches the page. The only labels in the page are in `TOWND.rows` of `source/src/town-data.js`, written by `tools/town/build.mjs`: one entry for each line of the dig's caption (step, label, note, drawn, count), not one for each building.
- **The data has more than the page shows.** Counted on 2026-12-17 with a one-line `node -e` over `tools/town/town.json` (measure again): of the 43 masses, all have `label`, `storeys` and `dig` (`begun`, `sure`, `grade`, `label`, `t8`); 32 have `claims`; 24 have `note`; 18 have `group` and 10 `partOf`. **15 have `status: "reconstructed"`; the other 28 have no `status`,** and `tools/town/build.mjs` works out from the share of outline on drawn walls whether each is excavated. **Four have a `grade` of their own:** `eta`, `xeste5` and `south` "C", and `xeste2` "B for three storeys (official summary)". **Two have a `liberty`:** `tw1` and `tw2`, "A-L11". `build.mjs` gives each built thing `label`, `group`, `partOf`, `status` and `by` (`'plan'` or `'rule'`); a house by rule has the label `'house by rule'`. Whether a thing is excavated, its `by` and its layer are worked out, not fields: the card shows them through fixed words.
- **Two labels for each mass.** The mass's own `label` (for example "unnamed, east side of Dactyls Street", or "\"Porter's Lodge\" (the plan's label; Building Eta on the excavators' plan)") and the dig's `dig.label`, which is T8's and which the caption shows through `layers.dig.shownAs` ("unnamed masses" as "unnamed buildings"). The card's name line is the mass's `label`, through the plain words of Part B; the dig's line already shows `dig.label`, and the card does not repeat it.
- **`note` holds sentences about the past** that the worker of order 002 wrote for builders (for example the note on Cenotaph Square). Nobody has read them as text for a viewer.
- **The mouse is locked to the canvas in the world** (`capture`, `pointerlockchange` in `main.js`), so on a computer "where the viewer points" is the centre of the view. A link cannot be clicked while the pointer is locked.
- **Touch:** one handler, `touch`, on `touchstart`, `touchmove`, `touchend` and `touchcancel`. A dragged finger turns the view, which "follows the finger at once" (the comment in `touch`); it is not a joystick. A held finger moves forward (the menu's hint `#h`). A tap is not told from a drag today.
- **Keys.** The released page (`key()` in `main.js`) takes `W A S D E Q X`, `Space`, `Shift`, `1` to `9`, `T L K M H R`, `[ ] , .` and `Esc`. In `dev.html` the chooser of `dev.js` also takes `B C F G I J N O U V Z` and `;`, and the measuring spike (`spike-go.js`) takes `G J P Y`. **Among the letters only `P` and `Y` are free in the released page, and both are the spike's in `dev.html`.**
- **Text over the world:** the stats line `#i`, the dig's caption `#dc` at the bottom right, and the menu's button `#o`.
- **The About text `#x` is one paragraph.** Its addresses (Wikimedia, Creative Commons, OpenStreetMap, EMODnet) read as plain text there: check whether any is an anchor today.
- **The gate refuses** a script or image with a source address, a stylesheet link, `fetch(`, `import(`, `new Worker(` and `XMLHttpRequest` in `index.html` (the pattern at `checks/build.sh` line 46). It does not match an anchor (`<a href`), which a visitor follows and the page never loads by itself. `checks/views.mjs` fails on any address the page asks for by itself.
- **The page has no latitude or longitude.** `source/src/world.js` names its origin, 36.405° N 25.405° E, only in a comment. The four numbers are in `tools/terrain/lib.mjs`: `LON0 = 25.405`, `LAT0 = 36.405`, `M_LON = 89706`, `M_LAT = 110966` (metres a degree), and `toX` and `toZ` there are plain multiplications, x east and z south, so the world's north is true north.
- **The land's edits are not in the page.** `tools/terrain/edits.json` has, for E0 to E9 and `rock`, a `name`, `claims`, a `liberty` and for some a `grade` (E0, E3, E6, E8 and `rock` have no `grade` field). `source/src/terrain-data.js` is the packed ground; nothing in it says which edit shaped a point. `node tools/terrain/build.mjs --edits FILE --dump OUT` writes only OUT, the grid before and after packing, but it reads the elevation data in `tools/terrain/cache/`, which git ignores and which a fresh worktree does not have; `tools/terrain/fetch.mjs` would write into `tools/terrain/`, which this order may not change.
- **The plants are placed by the graphics card,** in cells round the viewer (`docs/plants/README.md` §2). JavaScript may not know which plant stands at a point. In `tools/plants/rules.json`, "eight kinds of ground" is prose in `where.about`; the records under `where` are `levels`, `fields`, `wild` and `wet`. There is a recipe for each of the 22 plants drawn. `tools/plants/plants.json` has each plant's `name`, `latin`, `layer`, `gradeOnThera`, `formClaims` and `monthClaims`.

- **The sky (added 2026-12-27, read from the code by the integrator).** `skySet(year, day, hour)` in `source/src/sky.js` fills arrays made once, indexed 0 the sun, 1 the moon, 2 to 6 Mercury to Saturn: `SKW` (three numbers each: the direction in the world's frame, x east, y up, z south, already lifted by the air), `SKALT`, `SKMAG`, and `SK.lit`, `SK.age`. `SKI` in `main.js` holds eight numbers for each point of light: the five planets first, then the stars in the packed order of `stars-data.js`, each star's direction in the catalogue's frame carried to the year. `SKS` (nine numbers, rows) turns that frame into the world's; its transpose turns a view direction back. A star's drawn place is then lifted by the air (`skRefr`), up to half a degree at the horizon. `starOn` is how strongly the stars show, 0 by day. `UB[111]` and `UB[124]` are the half-widths of the moon's and the sun's discs as drawn. **The packed stars carry no name and no catalogue number.** The page's frame for the Milky Way is `GX`, `GY`, `GZ` in `shaders.js`.

### The checked claims this order shows

This order adds no claim. It shows the ones the data files cite, by lane and number (`T2b#52`, `T1#14`, T8 §2 by row), each checked in `docs/research/verification/`. The check of Part B prints every claim the page can show beside the file it should stand in, and marks any it could not find there.

## You may change

- `tools/town/` (the build: one record for each row of the page's table; the picture tool only to reach the new state; the dig's check only if a field it reads is renamed). In the town's data file, only one new entry under its layers, beside the dig's, holding the plain words for the builders' labels (Part B), as work order 009 put the dig's plain words there. No label, year, grade or claim in it changes.
- `tools/known/` (new: the tool that gathers what the page may say from the three data files, with the four numbers of Part D, and its check; and the names and passages of Part E, in a file of their own)
- `source/src/` (the page's code, and the generated data)
- `source/build.mjs`: **one line only,** to add the name of the generated file of `tools/known/` to the fixed list of files at line 17, so that it is bundled. Nothing else in it changes.
- `source/template.html` (the links of Part A in the About text, the one line of Part A on the opening panel and its style, the card's element, one menu row for the list and one for Part E's lines, the one line of text shown while they are on, the list of Part D, the key list, and the sentences Part A names; nothing else)
- `index.html` (rebuilt from the source folder, never edited by hand)
- `docs/town/` and `docs/known/` (the records)
- `docs/opening-page/` (the record of the opening page: one paragraph on the line Part A adds)

The terrain's, the plants' and the sky's tools, data and records are read and never changed (inside the page's code, the sky's model and the stars' data are read and never changed too). Everything else belongs to the integrator. If this work shows that one of those files is wrong, say so in the Result.

## What the lane owes

unghost's `~/Developer/agent-lab/unghost/docs/harness/CONTRACTS.md` §1.4 holds for this order. In short:

1. The deliverable is commits on the task branch. Uncommitted work is not done.
2. Never weaken a check or its input to make it pass.
3. Never bend the page to fit a check. If the order, a check and a rule cannot all be met, stop on that item and write it in the Result under **Spec conflict**.
4. A blank this order leaves is a question for the Result, not a thing to fill from a neighbouring file. That holds above all for a name, a year, a grade or a source.
5. Write what got in the way in the Result under **Harness note**.
6. **The closing report goes to the integrator's records.** A lane never merges into `main` and never pushes. The integrator checks the branch; Chad merges and pushes (`AGENTS.md` §3). The report does not tell Chad to merge, to push or which page to open: he asks the integrator.
7. A request to an outside address (to confirm that a link answers) carries no name, account, token or other detail of Chad's: a plain request, signed in to nothing.
8. Do not ask Chad what he saw on his own devices.
9. Follow "Pausing and resuming" in `docs/tasks/README.md` (D74), with the checkpoint file named at the top of this order.

## Build

Commit each part by itself. Stage by path, never `git add -A`. Take the baseline of "Measure" before any change.

### Part A: the link

- **In the About text `#x`:** three links, as anchors that open in a new tab and that the page never follows by itself:
  - the repository, `https://github.com/chadjustice25/akrotiri-thera-abyssal-garden`;
  - the evidence rules and the liberties table, `https://github.com/chadjustice25/akrotiri-thera-abyssal-garden/blob/main/docs/HISTORICAL_STANDARD.md`;
  - the standards audit, `https://github.com/chadjustice25/akrotiri-thera-abyssal-garden/blob/main/docs/STANDARDS_AUDIT.md`.
- **Where.** At the head of `#x`, before its first sentence, which is quoted here so that it is found and left as it is: "Thera (Santorini) is the island's later name and Akrotiri a modern village's: the Bronze Age names of the island and of the town are not known, and every building, street and square is called by a modern excavation label."
- **The words, proposed (Chad has not read them; D77 makes them his to approve):** "How each thing here is known is in the project's records: its evidence rules and its table of liberties [link], a check of this work against the London Charter and the Seville Principles, made by an AI agent, with the gaps it found [link], and everything else [link]. No archaeologist has reviewed this work." Each of its four statements stands in `README.md` or `docs/STANDARDS_AUDIT.md`: find the sentence it rests on and quote it in the record. Change no other sentence of the page unless this order makes it untrue, and then report it.
- **On the opening page:** one line in the opening panel `#pl`, with one link to the repository, in words the lane proposes and Chad approves (D77). It says only that the records of how each thing is known are open to read, and claims nothing of the excavation (D46). Say where in the panel it stands and why, check it in all three looks (Plaster, Dark, Red ochre) and on a window under 800 px wide, where the panel takes the whole window, and change no id the script reads (`docs/opening-page/README.md`). Write one paragraph on it in `docs/opening-page/README.md`.
- **The words are proposals until Chad approves them.** Put both sets of words in `docs/known/README.md` under one heading, marked "proposed, not yet approved". The integrator puts them to Chad with the list of labels of Part B. If he changes them, his words go in as he gives them, before the branch is merged.
- **Who brings the link.** Work order 009 left the link to the integrator, because the gate reads the page for anything loaded at run time. D77 gives it to this order. Confirm against `checks/build.sh` and `checks/views.mjs` that an anchor is not a thing loaded at run time: both must PASS, and the page must ask for no address when it is opened with no connection. Add no `preconnect`, `prefetch` or the like.
- Confirm that each of the three addresses answers, and say when it was tried (rule 7 of "What the lane owes").
- A link cannot be followed while the pointer is locked: it is reached with the menu open. Say so in the record.

### Part B: asking the world about a building

- **One record for each row of the page's table.** `tools/town/build.mjs` writes, with the packed town, a small table: for each row, which record it shows. A record holds only fields of the data, and the card reads these and no others: the mass's `label` (through the plain words below); `group` and `partOf` (whether it is part of a larger building); its layer and how its outline was made (on the excavated plan, reconstructed inside the plan, by rule), which are worked out by `build.mjs` and shown through fixed words; the dig's `begun`, `sure`, `grade` and day; `claims`; the mass's own `grade` where it has one (four masses), shown with the field's whole text, so that it is clear what the grade is of; and `liberty` where it has one (two masses). The houses by rule share one record.
- **Copy, do not compose.** Where a field is empty the record is empty, and the card shows the fixed words for "not given".
- **The builders' labels (D77).** List every label the page can show in a card or in the list of Part D, from every field it comes from, and mark each as the excavators' (a name in the excavators' plans or reports, as the town's record and the T2, T2b and T8 checks give it), the public map's, or **made up by the town's builders** (such as "house by rule", "unnamed, east side of Dactyls Street", and the notes in brackets, such as "(the plan's label)" or "(a label only)"). For each label made up by the builders, propose plainer words. **They are stored in one new entry under `layers` in `tools/town/town.json`,** beside `layers.dig`, in the way `layers.dig.shownAs` holds "unnamed buildings", with a note that says who approved them and when. Until Chad approves them, the note says "proposed, not yet approved"; when he approves or changes them, his words replace the proposals before the branch is merged. The page shows a builder's label only through that entry, never as the data has it. The list goes in `docs/known/README.md` with the proposals beside the labels: the integrator puts it to Chad, and it is also put to the archaeologists in the letter (O8), which is Chad's to send.
- **`note` is not shown** in this order: its sentences were written for builders and nobody has checked them as text for a viewer. List every note in the record, so that the integrator can have them checked for a later order.
- **The pick.** From the eye, along the direction of the view (the centre of the screen on a computer and on foot; the point tapped on a touch screen), step through `TGRID` and the ground's height until the line goes under a roof that is drawn or under the ground, or passes a longest distance (a parameter). What is not drawn now (`SHOWN` at 0) cannot be picked: the line passes through it. It runs once at a press, uses a few preallocated numbers and **allocates nothing**. A second pass on the graphics card is not wanted; if you find the pick cannot be right without one, stop and write a **Spec conflict** (and such a pass would owe `#diag` a band).
- **Only when asked (D77).** The card appears at the key or a tap, never by itself, and answers for what was under the mark at that moment. It does not follow the mark as the viewer moves. A second press, or asking at nothing, puts it away. When the thing it names stops being drawn (a change of layer, a step of the dig), it is put away: the card never names a thing the picture does not show.
- **Everything at once (D77).** The card is one element over the world, built once at load like the dig's caption, and filled only at a press. It shows, each on its own line and each from the record: the label in plain words; the layer by its name (Found, Inferred, Imagined); how the outline was made; the year the excavation began, in the caption's own fixed words ("Begun in", "Not dated"), with how sure where that is not "to the year", and **the year's grade named as the year's**; the mass's own grade, named as what it is of; the claims by lane and number; and the liberty where the data names one.
- **Fixed words.** Keep one list of every fixed word of the interface the card uses, in the source, and print it in the Result. Reuse the caption's fixed words where they say the same thing (`docs/layers/README.md` §10). A word that says something about the past is not a fixed word.
- **The card must not cover** the stats line `#i`, the dig's caption `#dc` or the menu's button `#o`, on a wide screen or on a phone held upright (where the page is turned on its side).
- **Ways in:** one key on a computer, free in the released page (`P` or `Y`: see the map; add it to the key list `#k`), and a tap on a touch screen (a touch that ends soon and near where it began: both limits are parameters, and a drag must still turn the view). Both keys are the measuring spike's in `dev.html`: say in the record how the key behaves there, and take neither from the spike without saying so.
- Add `dev.ask` to `source/src/dev.js` (ask from a given place and direction; return the record's id and the card's text), and show what is asked and answered in `dev.state()`, so that `tools/town/shot.mjs` can test it by script.

**The table of states against ways in.** Fill the last column for every cell as built, by a scripted run that reads `dev.state()`, and put the table in the record. The middle column is this order's ruling; if one cannot be met, stop on it.

| State | What asking does | As built (the lane fills this in) |
|---|---|---|
| Inferred shown, at rest | Names the building under the mark, Found or Inferred | |
| Found shown, the dig at today | Names Found buildings; where an Inferred building stood the line passes to the ground | |
| Found shown, the dig stopped on a year | A place not yet begun is not drawn and cannot be picked | |
| A play of the dig running | Asking waits, or answers for what is drawn at that moment: say which. A card already open is put away when what it names stops being drawn | |
| A change of layer under way | The same rule as a play | |
| The dig's caption shown | Both are readable; neither covers the other | |
| The menu open | No asking; an open card is put away or left: say which | |
| On foot, in a street | Names the wall faced, not the house behind the viewer | |
| On foot, on a roof | Names the building stood on when looking down | |
| Flying high over the town | Names the building under the mark, up to the longest distance; beyond it, nothing | |
| The viewer moves on after asking | The card stays as it was asked and does not follow the mark | |
| Under water | Nothing, or the land's kind (Part C) | |
| Excavated edge shown (key `L`) | The same as without it | |
| Touch: a tap | Asks at the point tapped | |
| Touch: a drag, and a second finger down | No asking; the view turns as today | |
| A phone held upright | The tap lands where the finger is, with the page turned | |
| Night | The same as by day | |
| `#diag` in the address | The same; the bands are untouched | |

### Part C: the land and the plants, by kind

- Write `tools/known/build.mjs`. It reads `tools/terrain/edits.json`, `tools/terrain/lib.mjs`, `tools/plants/plants.json` and `tools/plants/rules.json`, changes none of them, and writes **one small generated file in `source/src/`** with one record for each kind (the name, the layer, the grade **where the file has one**, the claims and the liberty: every word a field of those files) and the four numbers of Part D, imported from `tools/terrain/lib.mjs`, not typed. **Add that file's name to `FILES` in `source/build.mjs`** (line 17), in the place its order needs: it is the one change this order makes there.
- **The land.** Find out whether the page can tell, at a point, which edit made the ground there, by a rule that reads only fields of `edits.json` (for example the centre and axes of E7, the site and radius of E8), checked against the grid `node tools/terrain/build.mjs --edits FILE --dump OUT` writes. That command needs the elevation data, which is only in the main folder's `tools/terrain/cache/` (`~/Developer/akrotiri-thera-abyssal-garden`). Run it there, with OUT in your scratchpad or in `.harness/` of your worktree, after `diff -r` has shown that the main folder's `tools/terrain/` (the cache aside) is the same as the branch's; write the comparison in the record. Do not run `tools/terrain/fetch.mjs`, and do not copy or link the data into your worktree's `tools/terrain/`. Where the rule holds, asking on bare ground shows that kind's record. **Where it cannot, do not draw a boundary by eye:** that kind is shown only in the list of Part D, and the Result says which.
- **The plants.** Find out whether JavaScript can work out the kind of ground at a point as the shader does (the records `levels`, `fields`, `wild` and `wet` under `where`). If it can, asking on open ground shows the kind of ground and the plants its rule may place there, under fixed words that say it is a rule and not the plant under the mark. If a second copy of the shader's rule would be needed, it must be compared with the shader at sample points by a script; if that cannot be done, stop the plants here and list them in Part D.
- **If all of Part C stops,** Parts A, B and D stand without it: asking on ground shows nothing, and the record says why. The four numbers are still written, for Part D.

### Part D: the one function, and the list

**First, the one function (D45). It is built even if the list below stops,** because work order 015 calls it.

- **The function.** One plain function that any input can call without the menu (D43): given a latitude, a longitude and a direction in degrees from true north, it sets the viewer there, on the ground of 1628 BCE at eye height, or above the water where the model has sea, looking that way. It takes **no height** from its caller (`docs/ARCHITECTURE.md` §12: "the page takes from the device only where the visitor is, never how high"). Where the place falls inside a building of the layer shown, it follows the page's rule for a walker where a house comes in (D56). Outside the world's square it changes nothing and returns that it did so. It allocates nothing (engine law 3). It turns a latitude and a longitude into the world's metres with the four numbers of Part C.
- **What it is not.** The view above the roofs at the dig (D80), standpoints, the link `#at=` and the visitor's position are work order 015's. They call this function; they do not change what it does for "Go". Write in the record the function's name and what it returns, for 015.
- Add `dev.place(lat, lon, dir)` to `source/src/dev.js` (the name `dev.at` is taken: it pins a layer), and show the place in `dev.state()`.
- **The check.** `tools/known/check.mjs` (below) also exits 1 unless the page's four numbers equal those of `tools/terrain/lib.mjs`, and unless the centre of the modern shelter, 36.3517° N 25.40345° E (`docs/ARCHITECTURE.md` §12), comes out at x −139, z 5,914 to within a metre.

**Then the list (may stop).**

- One row in the menu opens a list built from the same records: every place of T8's table with its label (through the plain words of Part B), year, sureness and the year's grade, in the dig's order, then the kinds of Part C. Here the claims are links to their check files in the repository (built by rule from the lane's name; a lane with no file gets no link).
- **"Go"** on a row of a place calls the one function, with a latitude, a longitude and a direction worked out by one rule for every place from its centre and size in the town's data (the distance is a parameter), and closes the menu. It changes neither the layer nor the dig's year; a row whose place is not drawn now says so with the caption's fixed words.
- **Stop the list** if it cannot be made readable on a phone held upright, or if "Go" lands where the place cannot be seen for places you cannot mend by a parameter. The card then stays the only way in, the function stands, and the Result says so.

### Part E: the sky

**E1. Asking.** The same key and the same tap as Part B. The land, the sea and the town come first: only a line that meets none of them asks the sky.

- **What can answer,** in this order: the sun or the moon, where the line falls inside the disc as drawn, or within a small margin of it; the nearest planet or named star within a reach that is an angle on the screen (a parameter: a finger needs more than a mouse), the brighter winning where two are close; the Pleiades and the Hyades as groups; then the Milky Way, where the line falls in its band and the band shows. Otherwise nothing answers.
- **Only what the picture shows can answer.** Not a star by day (`starOn`), nor anything below the horizon, under water, or behind the moon's disc as drawn. Test the place as drawn, lifted by the air.
- The pick tests the named stars alone, runs once at a press and allocates nothing.
- When what the card names stops being drawn (the hour moves on to day, the star sets), the card is put away, as in Part B.

**E2. The names, `tools/known/sky.json`.** Written by hand from two sources, and nothing else:

- **Today's names of stars:** the IAU Catalog of Star Names, <https://exopla.net/star-names/modern-iau-star-names/>. Its page says, read on 2026-12-27: "IAU-star names are free to use and not subject to copyright or intellectual property licensing". Take the name, the HIP number, the place and the magnitude. **Do not take its columns "Origin" and "Language":** those texts are under a licence of their own, and they give some names an origin that others dispute (Shaula and Sargas as Sumerian). A card that said so would make a name of today look like one of the Bronze Age.
- **Which stars:** those with a name in that list, magnitude 2.5 or brighter (a parameter), that rise at Akrotiri in the years shown: about 80. Add any star that the lines of E4 join.
- **Which packed star is which:** `tools/known/build.mjs` reads the page's own star list through `tools/sky/lib.mjs`, finds each named star by its place and light, and writes its number in the packed order. It refuses a match that is not the only one. The generated file is the one of Part C.
- **Old names and passages:** only from §3, "Safe to use", of `docs/research/verification/T16.md`, with the claim's number.

**E3. The card** has the same form as a building's, each on its own line:

1. The name in use today, under the fixed words "today's name". For a planet, the Pleiades, the Hyades and the Milky Way likewise.
2. Where Homer or Hesiod names it: that name, the poet, the work, book and line, under the fixed words "later Greek"; and the thing's sentence from T16.md §3, copied word for word, which Chad approves with the rest. Two are cut there: Orion's stops at "these stars Orion" (what follows is about Babylon), and the Pleiades', Sirius's and Venus's stand whole. Homer names neither Sirius nor Arcturus by those names; Hesiod does. **Neither poet mentions the Milky Way,** and its card says so in that sentence.
3. That no name for it is known from Thera or Crete of this time: one sentence, the same for everything in the sky, resting on the check of assumption T16-1. The check's careful form is: "No star name has been read in any Aegean script. Linear A and Cretan Hieroglyphic are undeciphered, and none is known from the Linear B tablets, which are palace accounts." **Its words are Chad's to approve.** It and the sentences of line 2 are the only exceptions to "write no sentence about the past", because each is copied from a checked record.
4. How its place is known: computed, from which source, with its grade, named as the place's (`docs/sky/README.md` §5: the moon's place B, its phase A, the stars and planets A).
5. That its size, brightness and colour are made by eye, grade C, for each as `docs/sky/README.md` §12 has it. For the moon: its phase and age in the Date row's own words, and that its disc is drawn larger than life when it is.

**No Mesopotamian or Egyptian name is on the card.** D103 allows two kinds of name, modern and later Greek. T16's check found about a dozen Babylonian names on tablets of the right age, and they are another people's: a visitor reading one beside a star over Thera could take it for a local one. They can be a later order's, if Chad wants them.

**E4. Homer's lines** (D104).

- **A row in the menu, off at every visit;** the choice is not kept.
- **What is drawn** is the table below, and no more. Each line joins two stars of the packed list and turns with them, is hidden by the land and by the discs of the sun and the moon, fades with the stars, is not drawn under water, and is thin and faint enough that the stars stay the brighter thing. No figure of a bear or a hunter is drawn.
- **While they are on, one line of text stands on the screen,** so that a still picture carries it too: that these are the constellations Homer names, in Greek poems some nine centuries later than this sky, and that they are not Minoan. The words are the lane's to propose and Chad's to approve. It covers neither the card nor anything the card may not cover.
- **The lines themselves are modern (liberty).** Homer gives names; he does not say which stars are joined. Say so in the record and in the About text.
- Buffers are made once; the lines are drawn in the scene's pass after the stars, and are part of `#diag`'s seventh band.

| What Homer names | Where | What is drawn | Why no more |
|---|---|---|---|
| Orion | *Iliad* 18.486 and 488, 22.29; *Odyssey* 5.274 | Lines: Betelgeuse to Bellatrix; Betelgeuse to Alnitak, Bellatrix to Mintaka; Alnitak to Alnilam to Mintaka; Alnitak to Saiph, Mintaka to Rigel; Saiph to Rigel | The constellation is certain; its limits are not given |
| The Bear, also called the Wagon | *Iliad* 18.487 to 489; *Odyssey* 5.273 to 277 | Lines: Dubhe, Merak, Phecda, Megrez and back to Dubhe; Megrez, Alioth, Mizar, Alkaid | Seven stars is the usual reading; Homer gives no number |
| The Pleiades | *Iliad* 18.486; *Odyssey* 5.272 | A thin ring round the cluster | A cluster, not a figure |
| The Hyades | *Iliad* 18.486 | A thin ring round the stars of the Bull's head, with Aldebaran inside it | The same. Aldebaran stands among them to the eye; that it is much nearer to us is modern knowledge |
| Bootes | *Odyssey* 5.272 | A thin ring round Arcturus, and no figure | The name may mean a figure or that star alone (T16#C51, disputed) |
| The Dog of Orion | *Iliad* 22.26 to 31 | A thin ring round Sirius, and no figure | One star (T16#C52) |

The stars are found by their HIP numbers in the IAU list: Betelgeuse 27989, Bellatrix 25336, Rigel 24436, Saiph 27366, Alnitak 26727, Alnilam 26311, Mintaka 25930; Dubhe 54061, Merak 53910, Phecda 58001, Megrez 59774, Alioth 62956, Mizar 65378, Alkaid 67301; Sirius 32349, Arcturus 69673, Alcyone 17702. The packed star nearest a HIP place is the star, by E2's rule. **Do not copy a line file from anywhere:** Stellarium's is under CC BY-SA 4.0 (T16#C63).

**While the lines are on, asking inside a ring or at a star a line joins** gives the group's card: the name Homer uses, the passage, and the sentence of T16.md §3. Hesperos and Heosphoros, Homer's evening and morning star, are Venus: they stand on Venus's card, the evening name when Venus is east of the sun and the morning name when it is west, and are not drawn.

**E5. The table of states** gains these rows, filled in the same way:

| State | What asking does | As built (the lane fills this in) |
|---|---|---|
| Night, the mark on the moon at each of its three sizes | The moon, over the whole disc as drawn | |
| Night, on a planet, a named star, the Pleiades, the Hyades | That one | |
| Night, between stars, off the Milky Way | Nothing | |
| Night, on the Milky Way | The Milky Way, unless a named star is within reach | |
| Day, where a bright star stands unseen | Nothing | |
| Day, on the sun, and on the moon by day | The sun; the moon | |
| A roof or a hill in front of the moon | The building or the land, never the moon | |
| The card open on a star while the hour glides to day | The card is put away | |
| Homer's lines on, by night, by day, under water, with the menu open | Drawn by night in the air only; the line of text shows whenever the lines are on: say what it does by day | |
| Homer's lines on, and a change of hour, date, layer or the discs' size | The lines stay on their stars | |

### The record

`docs/known/README.md`: how asking works and what it cost; the table of states as built; every label the page can show, marked by whose it is, with the plain words proposed for the builders' labels and whether Chad has approved them; the words of the link, proposed and approved; every fixed word the page can show; the notes that were left out; what Part C could and could not place; the one function, its name and what it returns, for 015; the measurements; what depends on a flat screen (D43); who looked; and the liberties, numbered K-L1 on. The liberties table of the standard is the integrator's: write the rows here and the integrator copies them. Expect at least these: a rule-built house answers as one kind, not as a house; Homer's lines are drawn after a modern figure and not from Homer; a building's parts are named as the data splits them; asking on planted ground names what the rule may place, not the plant seen; the direction and distance of "Go" are the lane's rule. `docs/town/README.md` and `docs/town/build-report.json`: what changed in the town's build and data. `docs/opening-page/README.md`: the line of Part A.

## Measure

Every time is this Mac's. Take the baseline in the same run, before any change, and run each set more than once.

- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`, before and after.
- The time of one pick at views 7, 8 and 9 (it runs once, at a press), and the frame times in the second after a press there: the mean, the longest frame and how many ran over 33 ms. A row with no measurement is marked missing and nothing is claimed for it.
- At night, at views 1, 3 and 9 on High and Low, with Homer's lines off and on: the frame times and the render scale (`tools/sky/night.mjs` shows how a night is timed; copy what you need into `tools/known/`).
- The JavaScript heap across 200 picks, with the `heap` step of `tools/town/shot.mjs`.
- The page's size before and after (`cd source && npm run size`). It has no budget; report the figure.

## Known gaps

- **Only what the data names can be named.** The names of the excavators' 1994 plan that `tools/town/town.json` lacks (T8 check §4: six streets, squares and terraces and eight buildings) are **out of this order:** work order 022 (streets, squares and names, D87) copies them.
- **No find, wall painting or object is labelled:** none is in the world (D25, D6).
- **The Found layer draws only what the public map draws.** Five named places the excavators dug are Inferred here, and the card says Inferred of them.
- **Seven Found buildings have no label of their own and no year.**
- **A grade is not given for every edit of the land,** and only four masses carry a grade of their own. The card shows what the data holds and no more; the gap is the integrator's to close in the data.
- **The claims are numbers, not sentences.** A viewer who wants the source follows the link to the check. A short guide to the records (audit, row 7.3) is not written.
- **The plain words for the builders' labels are not the archaeologists'.** Chad approves them; the excavation is asked in the letter (O8), which is not sent.
- **Nobody but an AI agent will have looked at the pictures** when the order ends, and no viewer has been tested. Say so.
- **No phone and no iPad will have seen it.** Every time is one Mac's, and headless Chrome will not go narrower than 500 px. The first look on a device comes before the next visual order builds on this.
- **No archaeologist has read a label or a card,** and no historian of astronomy or of Greek has read Part E.

## Done when

- `node tools/town/dig-check.mjs` still exits 0.
- `node tools/known/check.mjs` exits 0 and prints its table: every string the page can show in a card or in the list equals a field of `tools/town/town.json` (the plain words under its `layers` included), `tools/terrain/edits.json`, `tools/plants/plants.json` or `tools/plants/rules.json`, or is in the list of fixed words; no builder's label reaches the page except through the plain words; every claim shown is printed beside its check file, found or marked not found; no `note` is in the page; and the four numbers and the shelter's centre agree (Part D). It reads the generated data the page is built from, not only the files that data was made from. The Result names at least four wrong inputs it was made to fail on.
- `node tools/known/check.mjs` also covers Part E: every old name, poet, work and line equals `tools/known/sky.json`, and each is printed beside its row in `docs/research/verification/T16.md` §3, found or marked not found; every named star's packed number points at a star within an arcminute and 0.3 of a magnitude of the list's; no name is Mesopotamian or Egyptian. Make it fail on a wrong star, a wrong line number and an added name.
- `node tools/sky/check.mjs` and `node tools/sky/states.mjs` still pass, and a scripted run has turned to each named thing at an hour when it is up and asked: what came back is printed beside what was expected.
- `node tools/town/build.mjs` writes the same `source/src/town-data.js` twice (compare with `shasum -a 256`), and so does `node tools/known/build.mjs` for its file.
- `git diff main -- source/build.mjs` shows one changed line: the new file's name in `FILES`.
- `checks/build.sh` prints PASS. `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS, and its pictures are published to the Thera Views artifact.
- `cd source && npm run build:dev` builds a `dev.html` in which `dev.ask` answers, and a scripted run of `node tools/town/shot.mjs` has asked from a standpoint in front of every Found building and printed which record came back beside which was expected. Every difference is read and explained.
- A scripted run of `node tools/town/shot.mjs` has called `dev.place` at the shelter's centre and at three other places, one at sea and one outside the world's square, and printed what came back.
- The table of states is filled in for every cell, from scripted runs of `node tools/town/shot.mjs` that read `dev.state()`.
- With no card shown, the nine views are the same pictures as before the change, within the noise of two runs on `main`, apart from the opening panel's new line. Say how they were compared (`node checks/views.mjs`).
- `docs/known/README.md` holds the list of labels with the proposed plain words and the proposed words of the link, each marked approved or not, and `git log --oneline main..HEAD -- docs/known/` shows the commit that records them.
- `docs/known/README.md`, `docs/town/README.md`, `docs/town/build-report.json` and `docs/opening-page/README.md` are complete, `.harness/notes/012-checkpoint.md` is up to date, and `git status` shows nothing uncommitted.
- Everything is committed on `task/012-how-it-is-known` (`git log --oneline main..HEAD`). Nothing is pushed or merged.
- The final report gives the Result: what was built part by part; which parts stopped and why; the tables the checks printed; **every sentence, label, plain word and fixed word the page gained or changed, word for word,** marked approved by Chad or proposed; every liberty with its number; the measurements; any **Spec conflict** and **Harness note**; and who looked at what (`AGENTS.md` §6). The integrator pastes it into this file (`git diff main -- docs/tasks/` is empty on the branch).

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

- Any new claim about the past, any new name, and any change to a year, a grade or a label in the data. The plain words of Part B are added beside the labels and change none of them.
- Labels fixed in the world (a sign on a wall, a floating name), and any mark that changes how a layer is drawn. The sign in the world that survives a real finish is work order 013's (D78).
- The town's plan and its buildings, the terrain, the plants and their rules.
- The world's own year, the sky's model and how the sky is drawn (beyond Part E's lines), the opening page's three looks (beyond checking the one line in each).
- Standpoints, the link `#at=`, the view above the roofs at the dig, the visitor's position and the keeper file (D45, D48, D80): work order 015, which calls this order's function.
- The Thera Test Flight page, `README.md` and the standard: the integrator brings them up to date.
- Writing to anyone. The letter to the excavation is Chad's; the list of labels reaches it through the integrator.

## Result

**The closing report of Lane 012 (Claude Opus 5.6, effort high), 2026-12-28, as given.** Its words were proposals then; the Review says what changed.

All five parts are built and committed on `task/012-how-it-is-known` (`23474d6` to `1a36f10`). One piece was stopped: naming the plant at a spot. Every new word on the page is **proposed; none is approved yet**. Nothing is pushed or merged.

### What was built
- **A, the links.** The About text and the opening page link to the public records.
- **B, asking about a building.** Press **Y**, or tap, and a card says what is there and how it is known. The next press puts it away.
- **C, the land.** The ground answers with the edit that shaped it. E0, E1, E2, E5 and the rock classes are in the list only.
- **D, the list and `placeAt(lat, lon, dir)`.** The menu lists 42 places, 12 land records and 22 plants. Claims link to their check files where one exists, and each of the 42 places has "Go".
- **E, the sky.** The sun, moon, five planets, 83 named stars, Pleiades, Hyades and Milky Way answer when the picture shows them. Homer's lines are a menu row, off at every visit.

**Stopped: plants at the point asked.** The shader places plants with a `sin` hash that can differ between graphics chips, so a copy in the page could name the wrong plant on another device. Pressing planted ground names the ground.

### Checks

| Check | Result |
|---|---|
| `checks/build.sh` | PASS |
| `checks/views.mjs`, 9 views, floor 55 fps and 60% | PASS |
| `tools/known/check.mjs --prove` | PASS; it failed on all 17 wrong inputs, as it must |
| `tools/known/states.mjs` | 66 of 66 rows |
| `tools/town/dig-check.mjs` | PASS, 27 rows |
| Sky check and sky states | PASS; 48 of 48 cells |
| `#measure` states (4 cases, on load and after) | as its table says |
| Both generated files, built twice | the same each time |

- **The nine views** match `main` within the noise of two runs. Views 1, 5 and 6 vary by themselves, because water and fish move.
- **191 of the 201 claims shown have their row in a check file.** Eight name a correction and not a row. T3c_Claude#203 and #204 (plants) have no row.

### Measurements (one Mac, headless Chrome)
- **One press:** 0.2 to 0.9 ms the first time at views 7, 8 and 9, and up to 2.1 ms at the night sky. Repeated presses average under 0.1 ms.
- **Frames:** every reading ran at 60 fps and full size. The longest frame was 20.7 ms, and none went over 33 ms. That covers the second after a press, and night with Homer's lines on and off, on High and Low.
- **Memory:** presses add nothing that can be told from the page's own drift, after about 100 kB once.
- **Page size:** 448,937 bytes, up from 412,712.

### Every new word (all proposed)

**The links**
- About: "How each thing here is known is in the project's records: its evidence rules and its table of liberties, a check of this work against the London Charter and the Seville Principles, made by an AI agent, with the gaps it found, and everything else. No archaeologist has reviewed this work."
- Opening page: "The records of how each thing here is known are open to read."

**Menu and screen**
- "How it is known"; "Show the list"; "Hide the list"; "Ask how a thing is known"; "Homer's lines"; "Hidden"; "Shown".
- On screen with the lines: "The lines join the constellations Homer names, in Greek poems some nine centuries later than this sky. They are not Minoan."
- About: "Homer's lines (the row above, off at first) join the stars after a modern figure: Homer names these constellations and does not say which stars make them."

**Plain words for the builders' labels**
- a house reconstructed by rule
- unnamed building: north of the House of the Ladies; on the east side of Dactyls Street; between the House of the Ladies and the West House; south of the House of the Ladies; on the west side of Telchines Street; east of Double Horns Square; south of Xeste 2; south of Complex Beta; north of Xeste 4; north-west of Xeste 4; south of Curetes Street
- Building Eta ("Porter's Lodge" on the public map) †
- the porch at the entrance of Complex Delta, West house ("Pylon" on the public map) †
- Xeste 5 †
- "South Building" (its name on the public map) †
- Complex Delta, East house, north part
- Complex Delta, South house (with Delta 16) †
- Double Horns Square, upper terrace ("Terrace 2" on the public map)
- Double Horns Square, lower terrace ("Terrace 1" on the public map)
- unnamed side street with cobbles †
- a large stone jar (pithos)

† These six also change the dig's caption.

**Fixed words, card and list**
- "not given"; "Layer"; "Found"; "Inferred"; "Imagined"; "the land is the same in every layer"
- "Outline": "from the public map of the excavated walls"; "reconstructed, inside the public map of the excavation"; "reconstructed by rule, beyond the excavated walls"
- "Part of"; "Excavation"; "Begun in"; "Not dated"; "taken with"; "Grade of that year"; "Grade of the thing itself"
- "Claims"; "Claims checked by"; "AI agents, and no archaeologist"; "Liberty"
- "The ground here"; "Edit that shaped it"; "Grade of the edit"
- "The town, in the order its excavation was begun"; "The land, by the edit that shaped it"; "The plants that are drawn, each placed by rule"; "Grade on Thera"; "Go"; "not drawn at this step of the excavation"
- Already in the caption, now in the list too: "not drawn in this layer"; "paving drawn with the houses beside it"

**Fixed words, sky**
- "today's name"; "later Greek"; "Place"; "Size, brightness and colour"; "Moon"; "Disc"; "drawn 2 (or 4) times as wide as in life"; "Name from"; "the IAU Catalog of Star Names"; "T16, section 3"
- "Sun"; "Moon"; "Mercury"; "Venus"; "Mars"; "Jupiter"; "Saturn"
- "computed for this hour from the Hipparcos catalogue · grade A"
- "computed for this hour by a model fitted to NASA JPL's DE441 · grade A"; for the moon it ends "· grade B; its phase, grade A"
- "along the galactic equator, turned with the stars; its clouds are placed by eye · grade C"
- "made by eye · grade C"; "made by eye, the colour from the catalogue at half strength · grade C"; "made by eye, the brightness by today's formulas · grade C"

**Sentences from T16 §3, word for word**
- Everything in the sky: "No star name has been read in any Aegean script. Linear A and Cretan Hieroglyphic are undeciphered, and none is known from the Linear B tablets, which are palace accounts."
- Pleiades: "Homer and Hesiod, some 900 years after 1628 BCE, call this cluster the Pleiades; for Hesiod its rising begins the harvest and its setting the ploughing."
- Hyades: "Homer sets the Hyades beside the Pleiades and Orion on the shield of Achilles."
- Orion: "Homer and Hesiod call these stars Orion" (cut there, as the order says)
- The Bear: "Homer says that the Bear, which people also call the Wagon, turns in one place, watches Orion, and alone never bathes in the Ocean."
- Bootes: "Odysseus steers by 'late-setting Bootes'; Homer may mean a whole figure or only its bright star, Arcturus."
- Sirius and the Dog: "Homer calls this star the Dog of Orion, brightest of all and a sign of fever; the name Sirius is not in Homer, but it is in Hesiod."
- Venus: "Homer names an evening star, Hesperos, and a morning star, Heosphoros; both are the planet Venus."
- Arcturus: "Hesiod names Arcturus: its rising at dusk, sixty days after the winter solstice, comes just before spring. Homer does not use the name."
- Milky Way: "Neither Homer nor Hesiod mentions the Milky Way; the Greek name is found only in later writers."

The old names with their poems and lines, and today's star names, are in `tools/known/sky.json`. The labels kept as they were are in `docs/known/README.md` §3.

### Liberties (grade C, for the standard's table)
- **K-L1:** all 420 houses by rule give one card.
- **K-L2:** Homer's lines and rings follow a modern figure.
- **K-L3:** a building's parts are named as the data splits them.
- **K-L4:** the words for places without a published name are ours.
- **K-L5:** the border between two land edits is sharp on the card and blended in the ground.
- **K-L6:** where "Go" stands, and which way it looks, is one rule for all places.
- **K-L7:** how near a press must be to a star, and how far the star must have come out, are set by hand.

The expected liberty about planted ground does not arise.

### Spec conflict
- **The shelter's centre is on a roof.** It lies inside Complex Delta, West house, so `placeAt` returns 2 (roof) there. Work order 015 needs to know.
- **T16 gives the Milky Way sentence no claim number,** so its card says "T16, section 3".
- **The IAU list has wrong positions for Mizar and Alsephina.** I used the Hipparcos catalogue's.
- **Seven listed stars are left out:** six never rise at Akrotiri in these years, and Toliman is drawn as one point with Rigil Kentaurus.

### Harness note
- `tools/sky/states.mjs` and `tools/measure/states.mjs` rewrite data files in folders this order may not change. I put both files back.
- In `dev.html` only, Y also flips work order 003's stand-in island.

### Who looked
Only I, Claude Opus 5.6, have looked at the pictures: the cards, list, caption, opening page, a phone-sized screen, and Homer's lines by night and day. The nine views I compared by numbers. Chad has not looked, no phone or iPad has run it, and no archaeologist or historian of astronomy or Greek has read it.

The nine views before and after, with four stills of what is new, are in the private [Thera Views](https://claude.ai/artifact/EAM2iAgZHr4toJ39qt9C9L) page. The full record is `docs/known/README.md`.

## Review

**The branch was reviewed twice by Astra 6.3 (effort high, D72), mended by the integrator (Claude Opus 5.6, an AI agent) on `review/012-mended`, worded with Chad, and merged on 2026-12-28 at his word ("Merge it").** Every finding and its ruling is in `docs/known/README.md` §15; this is the account in short.

### Review by another maker's model, 2026-12-28

- **First look** (at `1a36f10`): "fix before acceptance", fourteen findings. The heaviest: the card said "checked by AI agents" over three claims that nobody had checked; the pick looked through the room on the West House's roof; a star behind a hill could answer; the lane's check of the words passed eleven of Astra's fifteen wrong inputs.
- **Second look** (at `132a1aa`): "fix before acceptance". Six of the fourteen cured, eight partly, and thirteen points in all, some new: a constellation answered though its middle stood behind a wall, and a tap moved the viewer. All were taken up but two, kept with their reasons: `placeAt()` may return 2 beside a building, and `town.liberty` was added outside the order's allowance.
- **Third look** (at the merged and published `31df1d1`): "fix before acceptance". Five of the thirteen cured, seven partly, one kept. The heaviest: the ground's card was untrue at some places, and two buildings the records call unexcavated stood in Found. All were mended the same day, with three sentences and one line of the About text approved by Chad and the two buildings moved to Inferred at his word (D112).
- **Not reviewed by Astra:** the mends after its third look.

The reports are `.harness/notes/review-012-astra.md`, `review-012b-astra.md` and `review-012c-astra.md` of the integrator's worktree (ignored by git).

### Chad's own look, 2026-12-28

All pages are private to Chad.

1. **The words** (<https://claude.ai/artifact/KCNA6uu4yRo65meVbrNxjG>): all 62 entries, ten of them reworded, two stars left without a name, and the sentence on Aegean star names made a footnote (D110).
2. **The cards, before and after** (<https://claude.ai/artifact/QCm9nxA4DFfDKg8Q2huaoK>): six of eight sets right, "Fix first". The ground's card did not say what it was about, and "by rule" means little to a reader.
3. **The same page with those two mended:** all five sets right, "Merge it" (D111).

These are looks at pictures from the Mac at High. No phone or iPad has run this version, and no archaeologist, historian of astronomy or reader of Greek has read a card.

### What differs from the Result above

- **The words.** The list in the Result is the lane's proposal. The approved words are in `docs/known/README.md` §1, §3 and §4.
- **Named stars:** 81, not 83.
- **Touch:** a tap asks and moves nobody; a finger held still moves the viewer on after about a third of a second.
- **The checks:** `tools/known/check.mjs --prove` spoils 48 inputs, and `tools/known/states.mjs` has 84 rows. All pass on the merged page, as do the nine views at 55 fps and 60%, the sky's and the dig's checks and the gate. The page's own reading (`#measure`) was checked on the same page before the merge.
- **Page size:** 451,782 bytes.
