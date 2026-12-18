# 022-streets-squares-and-names: the streets and squares as ground of their own, with their own years, and the names the excavators' plan gives
**Status:** open · **Branch:** `task/022-streets-squares-and-names`

Written on 2026-12-11 by a Claude Fable 5.2 agent. Read by the integrator on 2026-12-17 and corrected from Chad's answers of that day: **D87** governs it (it runs; it replaces liberty L-L10 when merged; who copies the names; the places dug in 1984–93; the labels printed only in Greek), with D71 (when it runs), D72 (the reviewer), D73 (no chooser) and D74 (pausing). It needs no new research and does not wait for the book or the excavation's plan: everything it builds from is in the checks of lanes T8, T2 and T2b. Three of its four questions are decided (D87) and are written below as decided. One is not: the caption's words for a street or square (still "O-new 3"), which is a question of words, so it goes to Chad in words and not on a chooser (D73).

**When it runs (D71).** Builds run one at a time, because each rebuilds `index.html`. 022 comes after 014's Parts A and B, and before 017: 010, 011, 012, 013, 014, **022**, 017, 015, and so on. It starts from the integrator's branch with 010 to 014 merged.

It runs as **Lane 022** on Claude Fable 5.2 at effort high (D14), and its branch is reviewed by another maker's model, **Astra 6.3 at effort high**, before the integrator checks it (D72). The lane follows "Pausing and resuming" in `docs/tasks/README.md` (D74); its checkpoint file is `.harness/notes/lane-022-checkpoint.md` in its worktree (that folder is ignored by git, so the file stays on disk and is not committed).

```harness-spec
{
 "spec_version": 1,
 "id": "022-streets-squares-and-names",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/022-streets-squares-and-names",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "tools/town/",
  "docs/town/",
  "docs/layers/"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/opening-page/",
  "docs/terrain/",
  "docs/plants/",
  "tools/terrain/",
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
  "docs/layers/README.md",
  "docs/town/README.md",
  "docs/town/build-report.json",
  "docs/research/verification/T8.md",
  "docs/research/verification/T2.md",
  "docs/research/verification/T2b.md",
  "docs/tasks/009-order-of-the-dig.md",
  "docs/tasks/012-how-it-is-known.md",
  "tools/town/town.json",
  "tools/town/traced.json",
  "tools/town/trace.mjs",
  "tools/town/build.mjs",
  "tools/town/dig-check.mjs",
  "tools/town/fetch.mjs",
  "tools/town/shot.mjs",
  "tools/town/layers.mjs",
  "source/template.html",
  "source/src/main.js",
  "source/src/shaders.js",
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

Three pieces of the town's data are sourced and are not in the world. None waits for the book or for the excavation's own plan.

1. **Each excavated street and square becomes ground of its own, with its own year.** Work order 009's Part D stopped because the data gives a square as one point and a street as a rough line. So in the Found layer a street's paving comes with the nearest found building, in that building's year (liberty L-L10). The reviewer of 009 graded that a blocker; Chad accepted it (D70 (3)). **D87 decides that this order runs and that, when it is merged, it replaces L-L10:** each street's paving comes in its own year (amending D70 (3) from then on). It can, if the areas can be had by rule: every street and square already has a year in §2 of the T8 check.
2. **The names the excavators' plans give, which the town's data lacks, are recorded** with the claim each rests on. Work order 012 left them out as data work. They are modern excavation labels. None is an ancient name, and none is made up by the worker. **A label printed only in Greek** is shown as printed, with an English rendering beside it marked as the project's own translation (D87); more languages are out of scope.
3. **The covered drain and the cobbled side street are shown,** only as far as their claims give a place and a form (liberty A-L14).

**The evidence sets the limits.** A coordinate read by eye off a picture is not data (`LESSONS.md`, work order 002). An area is taken from the traced plan by a rule the tool prints, or it is not taken. A name whose place the checks do not give is recorded as named and not placed. Stopping a part short, with the reason written down, is a good result, and this order says below what the rest does when a part stops.

**Who will look at it.** The letter to the excavation (D46, D66) attaches the order of the dig for the excavators to correct. The people who dug these streets may open this page. It claims no approval, support or link with them.

## Decisions this order rests on

| | |
|---|---|
| D22 | The excavated centre is redrawn from Dörrbecker's map on Wikimedia Commons, placed to within about 10 m. |
| D25, D42 | What was found is to be labelled; helping people understand the real site is a top goal. |
| D44, D49 | Found appears in the order of the dig; the viewer steps through eight dated years. |
| D50 | Claims about the modern excavation are graded by how close the source stands to the season. |
| D62 | Photorealism in every layer; a liberty is written once for each kind of thing. |
| D69 | A play of the dig takes 3 seconds and runs the first time Found is chosen in a visit. |
| D70 | Chad accepted L-L10 on 2026-12-08, before the review that graded it a blocker was read. This order is the other course. |
| D71 | The order the drafts run in: 022 after 014's Parts A and B, before 017. |
| D72 | Astra 6.3 at high reviews every build order's branch. |
| D73 | A chooser only where pictures decide; choices answered in words are built to the answer. |
| D74 | Every lane can be paused and resumed without loss. |
| **D87** | **This order runs, and replaces L-L10 when merged (amends D70 (3) from then on). The lane copies the 1994 plan's names, and Astra compares every cell. Places dug in 1984–93 go in the data, and the dig keeps its eight years. A label printed only in Greek is shown as printed, with an English rendering beside it marked as the project's own translation. More languages come later, through one language switch, in an order of their own.** |
| Historical law 4 | No ancient word or name is invented. Every label here is a modern excavation label (T2#7). A rendering into English of a modern label is a translation, not an invention, and is marked as the project's. |

## Read first

In this order:

1. `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`; then "Pausing and resuming" in `docs/tasks/README.md`.
2. `docs/DECISIONS.md` (the decisions in the table above), `docs/HISTORICAL_STANDARD.md` (§3, and liberties A-L14 and L-L10) and the summary of `docs/STANDARDS_AUDIT.md`.
3. `docs/layers/README.md` (§10, the dig) and `docs/town/README.md`, with `docs/town/build-report.json`.
4. `docs/research/verification/T8.md`: §2 whole (with its list "Dated places not in town.json"), §3 and §4. Then the rows this order cites, below, in `docs/research/verification/T2.md` and `docs/research/verification/T2b.md`.
5. `docs/tasks/009-order-of-the-dig.md`, with its Result and Review (Part D, and the reviewer's finding on the paving), and `docs/tasks/012-how-it-is-known.md` with its Result (it runs before this order, D71), which leaves the missing names to this order. Read also the Results of 013 and 014, which change the town's finish and the ground before this order starts.
6. The town's tools: `tools/town/town.json`, `tools/town/traced.json`, `tools/town/trace.mjs`, `tools/town/build.mjs`, `tools/town/dig-check.mjs`, `tools/town/fetch.mjs`, `tools/town/shot.mjs` and `tools/town/layers.mjs`.
7. The page: `source/template.html`, `source/src/main.js` and `source/src/shaders.js`.
8. The checks, which this order may not change: `checks/build.sh` and `checks/views.mjs`.

### How the page works today, as mapped on 2026-12-11

**This map was made by an agent in a few minutes, reading and searching only. Nothing was built or run. Every point is a claim: check each against the code before relying on it, and write in the record which held.**

1. **A square is one point and a street is a hand-typed line.** In `tools/town/town.json`, under `open`, the four squares each have `atPx` (one pixel position on the plan) and the four streets each have `alongPx` (three to five positions). The numbers are round (900, 1640; 1440, 520). `open.about` says "Positions are read from the plan". Nothing says a rule produced them, so treat them as read by eye: good enough to say which open space a label belongs to, and not good enough to be an outline.
2. **The two terraces of Double Horns Square have outlines** (`outlinePx`, two rectangles with round numbers). They are drawn in Found and carry the square's year. How those rectangles were got is not written beside them: find out from `docs/town/README.md` and say.
3. **No paving is modelled.** `source/src/shaders.js`, in the ground's shader (the block that begins `// the town: paved streets between its houses (T2#11)`), draws flagstones wherever a blurred density of houses is high: it reads a coarse level of the town's two textures (`tT`, `tT2`) and mixes in `flags()`. A street has no geometry and no edge of its own. This is liberty A-L14's first sentence, "Paving is drawn wherever houses stand close."
4. **The dig's step for the paving is already a number in each cell of the town's second texture.** The same block reads `t2.a` as a step (`dk = t2.a * 15.9375`, so sixteen values) and holds the paving back until the dig reaches it. `tools/town/build.mjs` writes into each cell the step of the nearest found building. If that is right, giving a street its own year is mostly a change to what the build writes into those cells, and the shader's arithmetic stays. Check this before designing anything larger.
5. **The steps use eleven of the sixteen values:** before 1967, eight years, "Not dated", today.
6. **The streets and squares have years already, and no ids.** Each record under `open` carries a `dig` object (`begun`, `sure`, `grade`, `label`, `t8`). `tools/town/dig-check.mjs` compares them with T8 §2 and lists each as "(paving)". T8 §2 says of them: "streets and squares there have labels but no ids".
7. **The traced plan holds what an area can be cut from.** `tools/town/traced.json` (written by `tools/town/trace.mjs`, never by hand) has `edge`, the outline of the excavated walls (97 points, 4,638 m² by its own field), the outline of each of 43 excavated or reconstructed buildings, 121 walls and 17 low walls, all in metres in the terrain's frame. Open ground inside the edge and outside every building outline is a region a rule can compute.
8. **The plan itself is not in a worktree.** `tools/town/cache/` is ignored by git (`.gitignore`) and exists only in the main folder (`~/Developer/akrotiri-thera-abyssal-garden`); a new worktree has none. Before any part reads the plan, run `node tools/town/fetch.mjs` once in the worktree: it fetches the plan again over the network into the worktree's own `tools/town/cache/`, which stays out of git. Do not copy or link the main folder's cache. Whether the map prints the streets' and squares' labels, or tints open ground, in a way a rule could read was not looked at.
9. **The words a viewer reads.** `source/src/main.js`, where the caption is built: `const marks = ['not drawn in this layer', '', 'paving drawn with the houses beside it'];`. `tools/town/build.mjs` has the comment "2 a street or square (its paving comes with the houses beside it, L-L10)".
10. **Beyond the excavated edge the streets are made by rule** (the cuts in `tools/town/build.mjs`) and paved by the same density. This order does not change them.

### The checked claims this order builds from

**The years of the streets and squares** are §2 of `docs/research/verification/T8.md`, already copied into `tools/town/town.json` by work order 009 and compared by `tools/town/dig-check.mjs`:

| Place | Begun | How sure | Grade | T8 rows |
|---|---|---|---|---|
| Cenotaph Square | 1967 | to the year | B (1967); A (1969 pyre) | 41, 46, 94, 146 |
| cobbled side street | 1968 | to the year | C (an inference) | 142 |
| Telchines Street | 1969 | to the year | A | 34, 35 |
| Millhouse Square | 1969 | to the year | B | 40, 57, 144, 147 |
| Triangle Square | 1971 | to the year | A | 52 |
| Double Horns Square and its two terraces | 1971 | to the year | A | 60, 61 |
| Dactyls Street | 1971 | to the year | B | 62, 76, 77, 78 |
| Curetes Street | 1995 | to the year | A | 95 |

This table is a copy made for the reader. The check's §2 is the source: if they differ, the check is right and the difference is reported.

**The names the data lacks.** Copy them from the check, never from this order:
- T8 §2, "Dated places not in town.json": three places, each with what is known of when it was first touched (a lane between the Cenotaph Square terrace wall and Xeste 5; the House of the Benches; the Terrace of the Beds). **Their years are 1984 to 1993, and none is one of the eight years of D49.** See O-new 2.
- T8 §4, "Names on the excavators' 1994 plan that appear in neither town.json nor the report": six streets, squares and terraces and eight buildings known by a Greek letter. The check says of them: "These are modern labels. Who gave each, and when, is not stated." For most it gives no place.
- T8 §4 also names two buildings of 1968 and 1969 that it could not match to any mass. They are recorded as named and not placed.

**The paving, the drain and the cobbles** are liberty A-L14 in `docs/HISTORICAL_STANDARD.md`, quoted whole: "Paving is drawn wherever houses stand close. The covered drain, the houses' drains and the cobbles of one side street are not shown." Its reason: "Flagstones are sourced for the rebuilt streets (T2#11). The drain (T2#12, T2#13) and the cobbles (T2#60) are sourced and wait for a later order." Read rows 11, 12, 13 and 60 of `docs/research/verification/T2.md` for what each gives of place, form, size and material, and its grade. This order's writer did not read those rows: nothing here says what they contain. `tools/town/town.json` notes "A sewer runs under it" on Dactyls Street (T2#13), and T8 §2 records a built sewer found in 1993 in the lane beside Xeste 5.

**Widths.** `tools/town/town.json` says "no width or gradient is published (T2b#35, grade C)". An area cut from the traced walls gives a width at each point. That width is the map's, at the map's grade, and the record says so.

## You may change

Only the paths the header lists as owned: `index.html` (as a fresh build), `source/src/`, `source/template.html`, `tools/town/`, `docs/town/` and `docs/layers/`.

No new file is added to `source/src/`: the town's data goes in the files that exist, because the build script bundles only the fixed list of files on its line 17, and this order may not change that script (the header forbids it). If the work cannot be done without a new file, stop on that item and report it.

Everything else is closed, and above all the gates, the research and its checks, the standard, the decisions, the audit, the handoff, the lessons and this folder of orders. The Result comes back in the lane's final report, and the integrator pastes it in.

A liberty is written into the record of the layers or the record of the town, and listed in the final report. The integrator copies it into the standard.

Change no sentence of the page that this order does not name, unless this order makes it untrue; then change it and report it.

## What the lane owes

1. One commit for each part, on this branch, staged by path, with the checkpoint file brought up to date after each finished step (D74). The lane never merges into `main` and never pushes.
2. `checks/build.sh` run on its own line before every commit that touches `source/` or `index.html`, and `node tools/town/dig-check.mjs` before every commit that touches `tools/town/town.json`.
3. The Result, in the final report, in the form of the section "Result" below.
4. A list of every liberty added, reworded or ended, for the integrator.
5. **The closing report does not tell Chad to merge, and does not tell him which page to judge.** The integrator checks the branch after Astra's review; Chad merges into `main` and pushes (`AGENTS.md` §3), and asks the integrator which page to look at.
6. The record says who looked at each picture, and that no iPad or phone has seen the change.
7. Every English rendering of a Greek label that the lane wrote itself, listed with the Greek beside it, and the two or three wordings of O-new 3.

## Build

Part A changes no released byte. Part B is built only if Part A ends with areas. Part C may stop by itself.

### Part A: the areas and the names as data (no change to the page)

1. In `tools/town/trace.mjs` or a new tool beside it in `tools/town/`, compute the open ground of the excavated part **by rule**: the region inside `edge` of `tools/town/traced.json` and outside every building outline, with the low walls treated as the rule says. The tool prints what it measured: the region's area, its pieces, and the width along each street.
2. In the same tool, give each piece of that open ground to one street or square. Try the rules in this order and stop at the first that holds: (a) the plan itself marks the open space, by a printed label or a tint a rule can read (map point 8); (b) the open ground is cut where it narrows, and each piece takes the label whose point or line in `tools/town/town.json` lies inside it. Under (b) the hand-typed positions decide only which label a piece gets, never where its edge runs. Write the rule, and every threshold in it, into `tools/town/town.json` as parameters.
3. Print a table and read it (`LESSONS.md`: "A number can flatter"): each street and square with its area, its least and greatest width, the buildings that bound it, and any piece of open ground that got no label or two. Put the table in `docs/town/README.md`.
4. **If no rule gives areas** (the open ground does not part where the streets meet, or a label falls in no piece), Part A stops here for the areas, Part B is not built, and L-L10 stands. Say in `docs/town/README.md` which rule failed and show the table. Items 5 to 7 are still done.
5. In `tools/town/town.json`, give every street, square and terrace an id, and add the places and names of T8 §2 and §4 that the data lacks, each with the T8 row or section it rests on, its grade under D50, its label as the check prints it, and one of three states: placed by rule, placed by the check's words (name the two masses or walls it lies between), or named and not placed. Add no `note` that says anything about the past in the worker's own words. **The labels in Greek (D87):** every label keeps the Greek exactly as the check prints it, in its own field. Beside it goes an English rendering in a second field, with a third field that marks it as the project's own translation and not the excavators'. Where the check gives an English rendering in brackets (such as "Street of the Daimons"), that is already the project's translation (the check was written by an AI agent for this project): copy it and mark it so. Where the check gives none, the lane writes a plain, literal rendering of the modern Greek words and marks it the same way. A rendering translates the label's words and adds nothing to them. Every rendering the lane wrote itself is listed in the final report.

   **The places dug in 1984–93 (D87).** T8 §2's "Dated places not in town.json" (the lane between the Cenotaph Square terrace wall and Xeste 5, the House of the Benches, the Terrace of the Beds) go into `tools/town/town.json` with their years as the check gives them. **The dig keeps its eight years (D49):** no step is added for them, the menu's row of years does not change, and nothing new is drawn for them at any step of the dig. What the page shows of them beyond that is only what their state (placed or not) allows.
6. In `tools/town/dig-check.mjs`, compare every new record with T8 §2 and §4, cell by cell, and refuse a duplicated id, a label that is in neither section, a Greek label that differs from the check's by one character, an English rendering not marked as the project's translation, and a year that the check does not give. Feed it at least four wrong inputs it must fail on (a year moved, a label altered, a place marked placed with no rule, a row dropped) and report each run. Astra's review feeds it others.
7. In `docs/town/README.md`, record the rule, the table, what stopped, and the open questions. Rebuild nothing in the page: `git status` after `node tools/town/build.mjs` must show the page's data unchanged at the end of Part A, or the difference is explained.

**Who does Part A (decided, D87).** Lane 022 does all of Part A, the copying of item 5 included, and Astra 6.3's review compares every copied cell with T8 §2 and §4. (Work order 008 gave copying to another maker's model; here the larger half is a geometric rule in code and the copying is about twenty rows.) Commit Part A by path.

### Part B: the paving by its own year (only if Part A gave areas)

1. In `tools/town/build.mjs`, write into the town's second texture the step of the street's or square's own year for every cell inside its area, in place of the step of the nearest found building. First measure the size of a cell on the ground against the narrowest street's width from Part A's table. If a cell is wider than the narrowest street, say so and choose between a finer table and a street that takes its year from the cells it shares; time the choice against the views floor.
2. In `source/src/shaders.js`, change the paving block only as far as the new data needs, and rewrite its comment, which today reads: "(a street's paving and shade belong to its houses: where only what was found is shown, only its streets are, and the rest arrive with their houses, by the turn the plan gives each place. In the Found layer the paving also waits for the step of the dig of the nearest found building, t2.a x 255 / 16: L-L10)". If a new pass is added, `#diag` in `source/src/main.js` gains a band for it.
3. In `source/src/main.js`, the caption's mark for a street or square changes. Today: `'paving drawn with the houses beside it'`. It becomes words built from the record's fields that say the paving is drawn in its own year. **O-new 3 (not decided):** the lane writes two or three wordings, builds the first, and puts all of them in its final report, each with the fields it is built from; the integrator puts them to Chad in words before the branch is merged (D73: no chooser). Write no sentence about the past.
4. In `tools/town/build.mjs`, the comment "2 a street or square (its paving comes with the houses beside it, L-L10)" and the printed step-by-step table are brought into line.
5. **1968 and 1995 now change the picture.** Those two steps had no Found building, only a caption. Take a still of each step with `tools/town/shot.mjs` and check that the cobbled side street arrives in 1968 and Curetes Street in 1995, and that no paving shows before its year.
6. **Tried at every option, at 3 seconds (D69).** Run `tools/town/layers.mjs` through a play at 3 seconds on High and Low, and a scripted run that reads the page's state every half second, for every row of the table below. A missing measurement is reported as missing.
7. In `docs/layers/README.md`, end L-L10 (D87: this order replaces it when merged), or, if some street or square could not be given an area, reword it for those only and name them. Write the new liberty: where two open spaces meet, the line between them is the rule's and not a source's. The final report gives both for the integrator to copy into the standard. Commit Part B by path.

| State | By the menu's year buttons | By comma and full stop | By `R` or Play | By itself (first time Found is chosen) |
|---|---|---|---|---|
| Found shown, flying | the paving of each street comes in at its own step | the same | the same, in 3 seconds | the same |
| Found shown, on foot in a street that has not yet come | say what the walker stands on and sees | the same | the same | the same |
| Inferred or Imagined shown | the paving is as today; the step waits for the layer (009's mend) | the same | the same | does not apply |
| Menu open | as 009's mend: a play waits until the menu is closed | the same | the same | the same |
| A change of layer under way | no paving flickers in or out | the same | the same | the same |
| Key `L` on | the excavated edge is drawn as today | the same | the same | the same |
| Touch | as the menu | does not apply | Play | the same |

Fill every cell with what the viewer sees, from a run, before calling Part B checked.

### Part C: the drain and the cobbles (may stop)

1. In `tools/town/town.json`, record the covered drain and the cobbled side street only with what rows 12, 13 and 60 of the T2 check give: which street, where along it, what form, what size, what material, each cell marked `sourced`, `inferred`, `weak` or `none`.
2. In `source/src/shaders.js`, give the cobbled side street a cobbled surface inside its area from Part A, if row 60 gives a form. Its colour is a liberty under A-L2, as every colour of the town is.
3. In `source/src/shaders.js` or `tools/town/build.mjs`, show the drain only if a row gives something a viewer could see from the street (a line of cover slabs, an opening). A drain that is known only to run under a street is recorded and not drawn. Draw no house drain unless a row places one on a named building.
4. In `docs/town/README.md`, reword A-L14 for what is now shown and what still is not.
5. **If Part A gave no areas, Part C stops:** the cobbles have no ground to lie on. **If a row gives a place and no form,** that thing is recorded and not drawn. Parts A and B stand without Part C. Commit Part C by path.

### Chad's choices for this order

No chooser page is built: none of these is decided by pictures (D73).

- **Who copies the names: decided (D87).** The lane, with every cell compared by Astra 6.3 (Part A).
- **The places first touched in 1984 to 1993: decided (D87).** The lane beside Xeste 5, the House of the Benches and the Terrace of the Beds go in the data, and the dig keeps its eight years (D49): nothing new is drawn for them (Part A, item 5).
- **The labels printed only in Greek: decided (D87).** Shown as printed, with an English rendering beside it marked as the project's own translation (Part A, item 5). More languages would come later through one language switch, in an order of their own: not this one.
- **O-new 3: the caption's words for a street or square, not decided.** The lane builds the first of its wordings and reports all of them; the integrator puts them to Chad in words (Part B, item 3).

### The record

`docs/town/README.md` gains the rule, the table, the names and what stopped. `docs/layers/README.md` gains what the dig's steps now draw and the liberties. Each says which points of the map above held.

## Measure

- `checks/build.sh`: PASS, with the page's size before and after.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`: PASS. Run it after any change to a shader.
- `node tools/town/dig-check.mjs`: PASS, and FAIL on each wrong input.
- `tools/town/layers.mjs` through a play at 3 seconds, High and Low, run twice, with the runs that disagree reported.
- Stills of every step of the dig in Found, from above the excavated part, before and after.
- No measurement of the present page is given in this order: the worker measures the size of a texture cell, the narrowest street and the page's size, and writes the command beside each figure.

## Known gaps

- **The areas come from a map of a map.** Dörrbecker's map was traced from a web map that carries no terms (D22; the T2b check). The streets' edges are no better than its walls, and the town is placed to within about 10 m.
- **The split between two open spaces is a rule's.** No source draws where Telchines Street ends and Triangle Square begins.
- **No width is published** (T2b#35). The widths shown are the map's.
- **Most of the 1994 plan's names have no place in the records.** The plan is the Society's, its terms were not checked (T8 §4), and it is not in this repository. The letter to the excavation asks about it (O8).
- **Who gave each modern name, and when, is not stated** (T8 §4).
- **Rows 11, 12, 13 and 60 of the T2 check were not read by this order's writer.** Part C may find they give too little.
- **This order's map of the code was made in minutes and nothing was run.**
- **No iPad or phone has seen any of it,** and nobody has watched a play of the dig in motion (`HANDOFF.md`).
- **Orders 012, 013 and 014 change the town and the ground before this order** (D71), and their code maps were written before them. Where they changed what this order's map describes, the map is out of date: the lane checks each point against the code it starts from.
- **The English renderings of Greek labels are the project's,** written by AI agents, and no Greek speaker or archaeologist has read them. Chad approves them (D91 (6)): the lane lists them, and the integrator puts them to him before the branch is merged.
- **One language switch for more languages** (D87) is not in this order.

## Done when

- [ ] Every point of the map is marked held or not held in `docs/town/README.md`.
- [ ] Part A's table is in `docs/town/README.md`, and either every street and square has an area by a written rule, or the record says which rule failed and Part B is not built.
- [ ] Every street, square and terrace has an id; every name of T8 §2 and §4 that the data lacked is in `tools/town/town.json` with its source and one of the three states; no place is given a coordinate that no rule produced.
- [ ] `node tools/town/dig-check.mjs` passes, compares every new record, and fails on each wrong input tried.
- [ ] If Part B is built: in Found, each street's and square's paving arrives at its own step; 1968 and 1995 change the picture; every cell of the table of states is filled from a run at 3 seconds; L-L10 is ended or reworded in `docs/layers/README.md`.
- [ ] If Part C is built: nothing is drawn that a row of `docs/research/verification/T2.md` does not give; A-L14 is reworded in `docs/town/README.md`.
- [ ] The page gained no sentence about the past that is not built from a field of the data: `git diff main -- source/template.html source/src/main.js` shows every new word a viewer reads, and each is listed in the final report.
- [ ] `checks/build.sh` and the views check pass, and nothing is allocated in a frame.
- [ ] `node tools/town/dig-check.mjs` shows the three places of 1984–93 in the data with their years, and `git diff main -- source/src/main.js` shows the dig's eight years unchanged (D87, D49).
- [ ] Every label printed only in Greek has its Greek as printed and an English rendering marked as the project's own translation, in `tools/town/town.json`, and `node tools/town/dig-check.mjs` refuses a label whose Greek differs from T8 or whose rendering is not marked. No chooser page is built (D73).
- [ ] The checkpoint file is up to date, and `git diff main -- source/build.mjs` shows nothing.
- [ ] The final report carries the Result, the liberties, who looked, and no instruction to merge; `git status` is clean and `git log --oneline main..HEAD` shows one commit for each part built.

## Out of scope

- Any street, wall or building beyond the excavated edge, and the rules that build them.
- The town's finish (work order 013) and its labels on asking (work order 012).
- A trace of the excavators' own plans: they are the Society's, and their terms are not checked.
- The sizes, storeys or outlines of any building.
- New research. If a row needed is missing from a check, it is listed as a question for the integrator.

## Result

(The lane's final report, pasted in by the integrator.)

## Review

(The reviewer's findings and the integrator's check.)
