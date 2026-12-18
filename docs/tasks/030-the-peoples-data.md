# 030-the-peoples-data: everything the checked research says about the people of Akrotiri, in one file
**Status:** open · **Branch:** `task/030-the-peoples-data`

Written on 2026-12-17 by a Claude agent for the integrator, from the Part A of the draft order 019 (written 2026-12-11), when Chad made the people's data file an order of its own (D84). Governed by D84, which has it "written as 008 was (D81's arrangement)", and by D61, D72 and D74. This order writes the people's data file. Order 019 (people) later reads it and nothing else for what is known of the people. Like 008, it is reading and copying work given to a model from another maker, so say plainly in your notes what was unclear.

**Who writes the file, settled here (D84, D81, D61).** A Gemini 4 model writes it: **Gemini 4 Neon at high effort**, started by the integrator with Google's `agy` tool on Chad's Mac, as for work order 008. Neon is the Gemini model whose copying this project has checked before (008); the integrator checks `agy usage` first, and if Neon cannot run, names the Gemini 4 model used in the Result. **A Claude agent then checks the file cell by cell** against the T4 check and report (law 6 holds for a model's copying as for a report), writing `docs/research/verification/030-people-data.md`, and the integrator applies its corrections before 019 reads the file. It is not a build order: its review is that check, not Astra's (D72 covers build orders).

**When it runs.** It changes no part of the page, so it does not wait its turn among the builds (D71), and D84 has it start "now". **Part A** (the T4 rows) can start as soon as the integrator has written the shape check, `tools/people/check.mjs` (see "Before it starts"). **Part B** (the T14 rows) waits for research lane T14 (prompt `docs/research/prompts/T14-bodies-and-dress.md`) to be run and checked in `docs/research/verification/T14.md`. Each part is followed by its own cell-by-cell check.

It follows "Pausing and resuming" in `docs/tasks/README.md` (D74), with its checkpoint file at `.harness/notes/lane-030-checkpoint.md` in its worktree. That is the one file it writes outside `tools/people/`; git ignores it, so it is never committed. Part A and Part B are committed one at a time, each when it is done.

```harness-spec
{
 "spec_version": 1,
 "id": "030-the-peoples-data",
 "family": "code",
 "task_type": "data-from-checked-research",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "antigravity-cli", "model": "gemini-4-neon-high"},
 "branch": "task/030-the-peoples-data",
 "owns": [
  "tools/people/people.json",
  "tools/people/NOTES.md"
 ],
 "forbids": [
  "tools/people/check.mjs",
  "tools/people/measure.mjs",
  "index.html",
  "source/",
  "checks/",
  "docs/",
  "tools/terrain/",
  "tools/town/",
  "tools/plants/",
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
  ".harness/project.json",
  ".gitignore"
 ],
 "read_first": [
  "AGENTS.md",
  "HANDOFF.md",
  "LESSONS.md",
  "docs/HISTORICAL_STANDARD.md",
  "docs/DECISIONS.md",
  "docs/tasks/README.md",
  "docs/research/verification/T4.md",
  "docs/research/claude/T4_Claude.md",
  "docs/tasks/008-plant-data.md",
  "docs/research/verification/008-plant-data.md",
  "docs/tasks/019-people.md",
  "tools/town/town.json"
 ],
 "gate": {"argv": ["checks/build.sh"], "timeout_s": 300},
 "review_tier": "P0",
 "parallel_safe": true,
 "budget": {"max_attempts": 2, "max_tokens": null, "max_budget_usd": null}
}
```

## Goal

One file, `tools/people/people.json`, that holds **every row the checked research passes about the people of Akrotiri**, row by row, each row marked with its grade, how well it is known, and whether it is a find, a painting, a scholar's reading or evidence from elsewhere. It also holds what the check says must not appear, and what no source gives. The builder of order 019 reads this file and nothing else for what is known of the people.

**This is reading and copying, not research and not design.** Every value comes from the documents named below. You add nothing from your own knowledge of the Bronze Age, however sure you are, and you decide nothing about how a person will be drawn.

## Decisions this order rests on

| | |
|---|---|
| Law 1, law 6 (`AGENTS.md` §4) | Nothing about the past enters the data without a checked source. A research report is not evidence until it is checked: **where the check and the report differ, the check wins** |
| Law 2 | Shown is not present: what a Theran painting shows is grade B at most for Thera |
| Law 4 | **Never an ancient word or name.** Linear A is undeciphered. No reading of a sign and no word in another people's rendering is written as a name or a word of the people of Akrotiri (the T4 check, correction 5) |
| D84 | No person is shown before the archaeologists have commented; the people's data file is its own order, written as 008 was; dress waits for lane T14 |
| D81, D61 | A Gemini 4 model writes the data file, and a Claude agent checks it cell by cell before anything is built from it |
| D74 | Pausing and resuming; each part committed when it is done |

## Before it starts (the integrator)

- **The shape check.** The integrator writes `tools/people/check.mjs` and commits it on this branch before the lane starts, as `tools/plants/check.mjs` was written with order 008. It holds the list of rows the file must have (the T4 check's rows 1 to 109), and refuses: a row missing or repeated; a `kind`, `topic`, `grade` or `mark` outside the lists below; a row of kind `painting` or `reading` graded `A`; any row under the topic `population`; a row under the topic `bodies` graded above C; a `gaps` entry whose `value` is not `null`; and any field, outside `mustNotAppear`, that holds a sign reading or a word that correction 5 of the T4 check forbids (the integrator lists the strings, from rows #69 and #104 of the report). The lane does not change it.
- **Before Part B,** the integrator brings the shape check up to date for the T14 rows (which may give figures for bodies from other places, graded B or C).

## Read first

Everything in the header's `read_first`:

- `AGENTS.md`: the rules. Of `HANDOFF.md`, `LESSONS.md`, `docs/DECISIONS.md` and `docs/HISTORICAL_STANDARD.md` you need little here: the handoff's first paragraph, the lessons of work order 008, D61, D81 and D84 in the decisions, and §3 (what grades A, B and C mean) and §4 (rules 2, 4 and 5) of the standard. `docs/tasks/README.md`: "Pausing and resuming".
- **`docs/research/verification/T4.md`, the check.** Read all of it. Its table gives each row's verdict, grade and fix. Its "Corrections to apply before building" are eight corrections. Its "Depicting people: what the evidence allows" is what must not appear. Its "Gaps" is what no source gives.
- **`docs/research/claude/T4_Claude.md`, the report.** Read it only to find a row's full wording where the check's short claim is cut; where they differ, the check holds. Read it with `grep -v 'data:image'` if your tool chokes on it.
- `docs/tasks/008-plant-data.md` and `docs/research/verification/008-plant-data.md`: the order this one is modelled on, and what the check of its file found (its Review lists the rules settled for any later data order).
- `docs/tasks/019-people.md`: the order that will read your file. Read its table "What the T4 check passed, thing by thing" to see what the file is for. Do nothing that order asks.
- `tools/town/town.json`: the buildings' ids and labels, for the `buildings` field. Read it; never change it.
- `tools/people/check.mjs`: the tool that checks the shape of your file, written by the integrator. Do not change it.
- **For Part B only:** the T14 check, `docs/research/verification/T14.md`, whole, and the report it checks.

## You may change

- `tools/people/people.json` and `tools/people/NOTES.md`: the two files you write. You change nothing else in that folder and nothing outside it, apart from your checkpoint file, which git ignores.

Everything else belongs to the integrator. If this work shows that another file is wrong, say so in your notes.

## Build

### Part A: the T4 rows

Write `tools/people/people.json`, with exactly these keys:

```json
{
 "version": 1,
 "about": "one or two sentences: what this file is and where its rows come from",
 "sources": {"T4": {"check": "docs/research/verification/T4.md", "report": "docs/research/claude/T4_Claude.md"}},
 "claims": [],
 "mustNotAppear": [],
 "gaps": []
}
```

**A claim** (one for every row of the T4 check's table, 109 in all):

```json
{
 "lane": "T4",
 "n": 7,
 "claim": "Well 52: 25 charred linen fragments 0.5–3 cm; balanced plain weave 20–22 threads/cm, S, 0.25–0.40 mm; found in a ceremonial context, beside goat horns and a gold goat statuette",
 "topic": "cloth",
 "kind": "find",
 "grade": "A",
 "verdict": "Confirmed",
 "verify": false,
 "where": "Well 52",
 "buildings": [],
 "corrections": [{"n": 3, "what": "The fine embroidered linen may be ritual cloth, not everyday dress."}],
 "mark": "sourced",
 "notes": ""
}
```

(The example shows the shape. Copy every row yourself from the check; do not copy the example.)

- **`lane`, `n`:** the lane (`"T4"`) and the row's number in the check's table.
- **`claim`:** the check's "Claim (short)" for the row, with the row's "Fix" and every numbered correction that touches it applied. Under 250 characters, with no claim numbers. **Rows #69 and #104 and any other row that holds a sign reading or a word that correction 5 forbids:** leave the reading or the word out and write `[left out: T4 correction 5]` in its place.
- **`topic`:** exactly one of `presence`, `population`, `bodies`, `skin`, `dress`, `cloth`, `jewellery`, `hair`, `children`, `old-age`, `food`, `crafts`, `weighing`, `writing`, `buildings`, `rites`, `music`, `words`, `the-dead`, `elsewhere`. Where a row could take two, choose one and list it in your notes.
- **`kind`:** exactly one of:
  - `find`: a thing dug up on Thera, as found (cloth, tools, bones, seeds, tablets, rooms);
  - `painting`: what a Theran wall painting shows;
  - `reading`: a scholar's interpretation of a painting or a find ("marks youth", "a rite of passage", "merchants");
  - `elsewhere`: evidence from another place or period (Crete, Egypt, Mari, the mainland).
  A row with two parts graded apart (for example "A (tablet) / B (textile reading)") takes the kind of its first part; list each such row in your notes.
- **`grade`:** the check's "Grade" column, after any "→", without "ok": one of `"A"`, `"B"`, `"C"`, `"A / B"`, `"B / C"`. Where the column gives parts in words, keep the letters and list the row in your notes.
- **`verdict`:** `"Confirmed"` or `"Partly"`, as the check's "Supports" column has it.
- **`verify`:** `true` where the row or the check keeps "[verify]".
- **`where`:** the find spot, room or building as the row names it (for example "Well 52", "Delta 1a", "Xeste 3 upper storey"); `null` if the row names none.
- **`buildings`:** the ids from `tools/town/town.json` whose `label` names the place in `where`. Match by the label only; never from a map, a plan or your own knowledge. `[]` where nothing matches, and list each such row in your notes.
- **`corrections`:** every one of the check's eight corrections that touches the row: its number, and what it changed in one sentence.
- **`mark`:** `"sourced"` where the check confirms the row; `"inferred"` where the row or the check marks it INFERENCE; `"weak"` where the check says the row rests on an abstract, a catalogue record or a news relay, or keeps "[verify]"; `"none"` only for a row the check could not confirm (it found none, so expect none).
- **`notes`:** anything the builder must know that fits no field, from the check's "Fix" column. It may be empty.

**`mustNotAppear`:** one entry for each bullet of the check's "Depicting people: what the evidence allows" and for correction 5: `what` (what must not appear), `why` (one sentence, in the check's terms), `rows` (the row numbers it touches). Here, and only here, a forbidden reading may be named so that the builder can search for it.

**`gaps`:** one entry for each bullet of the check's "Gaps, and whether a follow-up is worth running": `what`, `why` (one sentence), and `value`, which is always `null`. Stature, health, population, working dress, children's dress and footwear go here, never in `claims`.

### Part B: the T14 rows (only after the T14 check exists)

- Add `"T14"` to `sources`, with its check and report.
- Add one claim for each row of the T14 check's table, with `"lane": "T14"` and the same fields and rules as Part A. Where the T14 check revises a T4 row, add the T14 row and name the T4 row it revises in `notes`; do not change the T4 row.
- Add to `mustNotAppear` and `gaps` what the T14 check adds, and take out of `gaps` only what the T14 check fills, saying which row fills it.
- Commit Part B by itself.

### How a value is copied

1. **Take the row from the table of `docs/research/verification/T4.md`, then apply the check.** The row's "Fix" and the numbered corrections change words and grades. After a correction the field holds the corrected value, and the correction is listed under `corrections`.
2. **Add nothing.** If neither document gives it, the field of `tools/people/people.json` is empty. Do not fill a gap from what you know, from another row or from another lane.
3. **Do not convert, round or tidy a number.** If the documents give two numbers that disagree and the check does not settle it, write the row as the check leaves it and say so in `tools/people/NOTES.md`.
4. **No ancient word in any field outside `mustNotAppear`.** No invented name for a person, a place or a thing. Modern excavation labels only.

### Your notes

`tools/people/NOTES.md`, short and plain:
- every row where you had to choose between two readings, two topics or two kinds, and what you chose;
- every row with two grades;
- every row whose place matched no building id;
- every place where the report and the check disagree and the check does not say which stands;
- anything in the shape above that did not fit a row;
- what you read and what you did not;
- whether you could run commands, and which you ran.

## Known gaps

- The check's grades are per row, not per word. A row the check confirmed as a whole is `"sourced"` here, even where only part of it was opened; the cell-by-cell check samples them.
- The T4 check holds no body, no stature, no working dress and no number of people. Until the T14 check exists, those stay in `gaps`.
- Matching a place to a building id by its label will miss places the town's data names otherwise. The cell-by-cell check looks at every empty `buildings`.

## Done when

- `node tools/people/check.mjs` prints PASS. If your tool cannot run commands, write the files, say so in your notes, and stop: the integrator runs the check and sends you what failed.
- `checks/build.sh` prints PASS: the page did not change.
- `test -s tools/people/NOTES.md` succeeds: your notes are written.
- `git status --short` lists nothing outside `tools/people/people.json` and `tools/people/NOTES.md`. Commit on `task/030-the-peoples-data` if you can run commands (`git add tools/people/people.json tools/people/NOTES.md`, never `git add -A`); otherwise leave the two files for the integrator to commit. **Never push and never merge.** The integrator checks the branch and merges it into its own branch; Chad merges into `main` and pushes (`AGENTS.md` §3).
- **After each part, not by the lane:** a Claude agent compares every row with the check and the report and writes `docs/research/verification/030-people-data.md` (a section for each part); the integrator applies its corrections on this branch and settles its questions. `test -s docs/research/verification/030-people-data.md` succeeds before 019 reads the file.

If a part cannot be done inside these rules, **stop and say so in your notes** instead of working around it.

## Out of scope

- Any change to the page, the source, the research or the records.
- Any row, number or word that is not in the checked documents.
- How a person is drawn, dressed, placed or moved in the world: order 019.
- Checking the report against its sources again: that is done (`docs/research/verification/T4.md`), and T14's is its own check.

## Result

## Review
