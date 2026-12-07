# 008-plant-data: every plant's numbers in one file, from the checked tables
**Status:** open · **Branch:** `task/008-plant-data`

Written on 2026-12-07 by the integrator, when Chad split the plant order in two (D61). This order writes the plants' data file. Work order 005 then builds the plants from it. It is also the first work in this repository by a model that is not Claude, so say plainly in your notes what was unclear.

```harness-spec
{
 "spec_version": 1,
 "id": "008-plant-data",
 "family": "code",
 "task_type": "data-from-checked-research",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "antigravity-cli", "model": "gemini-4-neon-high"},
 "branch": "task/008-plant-data",
 "owns": [
  "tools/plants/"
 ],
 "forbids": [
  "index.html",
  "source/",
  "checks/",
  "docs/",
  "tools/terrain/",
  "tools/town/",
  "README.md",
  "AGENTS.md",
  "CLAUDE.md",
  "GEMINI.md",
  "HANDOFF.md",
  "LESSONS.md",
  "LICENSE",
  "akrotiri-frescoes-sources/",
  ".harness/project.json",
  ".gitignore"
 ],
 "read_first": [
  "AGENTS.md",
  "HANDOFF.md",
  "LESSONS.md",
  "docs/HISTORICAL_STANDARD.md",
  "docs/DECISIONS.md",
  "docs/research/verification/T3c_Claude.md",
  "docs/research/claude/T3c_Claude.md",
  "docs/tasks/005-plants-and-ground.md",
  "tools/plants/check.mjs"
 ],
 "gate": {"argv": ["checks/build.sh"], "timeout_s": 300},
 "review_tier": "P0",
 "parallel_safe": true,
 "budget": {"max_attempts": 2, "max_tokens": null, "max_budget_usd": null}
}
```

## Goal

One file, `tools/plants/plants.json`, that holds for every plant of the Late Bronze Age island **what the checked research says about its form and its year**, cell by cell, each cell marked with how well it is known. The builder of work order 005 reads this file and nothing else for a plant's numbers.

**This is reading and copying, not research and not design.** Every cell comes from two documents in this repository. You add nothing from your own knowledge of plants, however sure you are, and you decide nothing about how a plant will be drawn.

## Decisions this order rests on

| | |
|---|---|
| Law 1, law 6 (`AGENTS.md` §4) | Nothing about the past enters the data without a checked source. A research report is not evidence until it is checked: **where the check and the report differ, the check wins** |
| Law 4 | Modern plant names only. No ancient name of any plant is known |
| D60 | Work order 005 builds only the plants whose form or months the check passed |
| D61 | The plants' data file is written first, by a Gemini agent, and checked by a Claude agent before work order 005 reads it |

## Read first
- `AGENTS.md`: the rules. Of `HANDOFF.md`, `LESSONS.md`, `docs/DECISIONS.md` and `docs/HISTORICAL_STANDARD.md` you need little here: the handoff's first paragraph, D60 and D61 in the decisions, and §3 of the standard (what grades A, B and C mean).
- **`docs/research/verification/T3c_Claude.md`, the check.** Read all of it. §2 says, plant by plant, whether the form and the months are usable: class **(a)** usable, **(b)** usable with the corrections named, **(c)** not usable. §3 is the 23 corrections. §6 is what must not appear. §8 lists table cells that are guesses with no mark.
- **`docs/research/claude/T3c_Claude.md`, the report.** Read Section 3.1 (form, plant by plant) and Section 3.2 (the year, month by month): the tables you copy from. The file has no embedded image, but read it with `grep -v 'data:image'` if your tool chokes on it.
- `docs/tasks/005-plants-and-ground.md`: the order that will read your file. Read "The evidence to build from" and Parts A to D, to see what the file is for. Do nothing that order asks.
- `tools/plants/check.mjs`: the tool that checks the shape of your file. Its list `WANT` is the plants and ids you must write. Do not change it.

## You may change
- `tools/plants/` : you write two files there, the data file and your notes (below). You change nothing else in that folder and nothing outside it.

Everything else belongs to the integrator. If this work shows that another file is wrong, say so in your notes.

## Build

### The file

`tools/plants/plants.json`, with exactly these keys:

```json
{
 "version": 1,
 "about": "one or two sentences: what this file is and where its cells come from",
 "sources": {"check": "docs/research/verification/T3c_Claude.md", "report": "docs/research/claude/T3c_Claude.md"},
 "plants": [],
 "ground": {},
 "mustNotAppear": [],
 "notInTheData": []
}
```

**A plant** (one for every id in the checking tool's `WANT`, 41 in all):

```json
{
 "id": "olive",
 "name": "Olive (cultivated)",
 "latin": "Olea europaea var. europaea",
 "part": "B",
 "layer": "inferred",
 "gradeOnThera": "A",
 "formClass": "b",
 "monthsClass": "b",
 "form": {
  "height":     {"text": "up to 15 m; 8-15 m", "min": 8, "max": 15, "unit": "m", "mark": "sourced"},
  "spread":     {"text": null, "min": null, "max": null, "unit": null, "mark": "none"},
  "habit":      {"text": "…", "min": null, "max": null, "unit": null, "mark": "sourced"},
  "trunk":      {"text": "…", "min": null, "max": null, "unit": null, "mark": "sourced"},
  "leaf":       {"text": "20-80 x 5-15 mm, opposite", "min": 20, "max": 80, "unit": "mm", "mark": "sourced"},
  "leafColour": {"text": "…", "min": null, "max": null, "unit": null, "mark": "sourced"},
  "flower":     {"text": "…", "min": null, "max": null, "unit": null, "mark": "sourced"},
  "fruit":      {"text": "drupe 10-35 x 6-20 mm: green, then red, dark purple to black", "min": 10, "max": 35, "unit": "mm", "mark": "sourced"},
  "evergreen":  {"text": "yes (leaves live 2-3 years)", "min": null, "max": null, "unit": null, "mark": "sourced"}
 },
 "formClaims": [8, 10, 14, 15, 19, 20, 21, 23],
 "months": {
  "jan": {"text": "grey-green", "mark": "sourced"},
  "may": {"text": "flowering ends; fruit sets", "mark": "inferred"}
 },
 "monthClaims": [20, 21, 24, 26],
 "corrections": [{"n": 19, "changed": ["months.may", "months.jun"], "what": "May to October are inference with no mark in the report."}],
 "notes": ""
}
```

(The example is cut short and is not checked: `months` has all twelve keys, `jan` to `dec`, and you copy every cell from the documents yourself.)

- **`id`, `part`:** as the checking tool's `WANT` has them. `part` is the part of work order 005 that builds the plant (`"B"` fields and trees, `"C"` scrub, `"D"` the painted plants) or `null`.
- **`layer`:** `"imagined"` for the painted plants (crocus, white lily, red lily, sea daffodil, myrtle), `"inferred"` for every other.
- **`name`, `gradeOnThera`, `formClass`, `monthsClass`:** the row of the check's §2, as written there. A class the check does not give (a dash) is `null`.
- **`latin`:** the report's Section 3.1, "Species most likely on Thera", shortened to the name; `null` if it gives none.
- **`form`:** the nine cells of the plant's row in the report's Section 3.1. `null` when `formClass` is `"c"` or `null`.
- **`months`:** the twelve cells of the plant's row in the report's Section 3.2. `null` when `monthsClass` is `"c"` or `null`.
- **`formClaims`, `monthClaims`:** the numbers in the "Claims" column of those two rows.
- **`corrections`:** every one of the check's 23 corrections that touches this plant: its number, the cells it changed, and what it changed in one sentence.
- **`notes`:** anything the builder must know that fits no cell, from the check's "Why" column. It may be empty.

**`ground`:** the row "Grasses and annual herbs (the ground)": `name`, `months` (twelve cells, as for a plant), `monthClaims`, `corrections`, `notes`. The check's correction 8 applies (the yellow of the Cretan April).

**`mustNotAppear`:** one entry for each row of the check's §6: `name`, `why` (the date and the verdict, in one sentence), `checked` (`true` where the check says "checked", `false` where it says "not attempted").

**`notInTheData`:** every row of the check's §2 that has no plant entry, with `name` and `why`: coriander, garlic, henbane, the group of painted plants that stay inside paintings, and chestnut and alder.

### How a cell is copied

1. **Take the cell from the report's table, then apply the check.** The check's §2 "Why" column, its §3 corrections and its §8 change words, numbers and marks. After a correction the cell holds the corrected value, and the correction is listed under `corrections`.
2. **Add nothing.** If neither document gives it, the cell is empty. Do not fill a gap from what you know, from another plant, or from the months either side.
3. **The mark of each cell:**
   - `"sourced"`: the cell is in the report's table and the check does not fault it.
   - `"inferred"`: the report marks it as inference ("inf.", "inferred", "INFERENCE"), or the check says it is inference (its §2, its §8, its correction 19).
   - `"weak"`: the report or the check marks it "[snippet only]" or "[weak source]", or the check says it rests on a snippet.
   - `"none"`: the cell reads "?" or "could not verify", is blank, or a correction struck it and gave nothing in its place. Then `text` is `null`.
4. **A cell that is partly known** ("grey-green; fruit ?"): keep the known part and drop the part with the question mark. No `text` holds a question mark.
5. **`text`:** the report's words after correction, without the claim numbers. Keep it under 200 characters.
6. **Numbers (`min`, `max`, `unit`) are for the form's cells only.** `height` and `spread`: the plant's size. `leaf`, `flower`, `fruit`: the first length the cell gives. "up to 2 m" is `min` null, `max` 2. Where two sources give a range each, take the lowest and the highest. `unit` is `"m"`, `"cm"` or `"mm"`. `habit`, `trunk`, `leafColour` and `evergreen` have no numbers.
7. **Do not convert, round or tidy a number.** If the documents give two numbers that disagree and the check does not settle it, write the cell as the check leaves it and say so in your notes.

### Your notes

`tools/plants/NOTES.md`, short and plain:
- every cell where you had to choose between two readings, and what you chose;
- every place where the report and the check disagree and the check does not say which stands;
- anything in the shape above that did not fit a plant;
- what you read and what you did not;
- whether you could run commands, and which you ran.

## Known gaps
- The check's classes are per plant, not per cell. A cell of a class (a) row that the check never opened is still `"sourced"` here; the independent check after this order samples them.
- Where cover stood and how thick it was (`docs/research/verification/T3b.md`) is not in this file. Work order 005 reads that check itself.
- The report's Section 3.3 (how each was grown, and the default day) is not in this file.

## Done when
- `node tools/plants/check.mjs` prints PASS. If your tool cannot run commands, write the file, say so in your notes, and stop: the integrator runs the check and sends you what failed.
- `checks/build.sh` prints PASS: the page did not change.
- `test -s tools/plants/NOTES.md` succeeds: your notes are written.
- `git status --short` lists nothing outside `tools/plants/`. Commit on `task/008-plant-data` if you can run commands (`git add tools/plants/plants.json tools/plants/NOTES.md`, never `git add -A`); otherwise leave the two files for the integrator to commit. **Never push.**

If a part cannot be done inside these rules, **stop and say so in your notes** instead of working around it.

## Out of scope
- Any change to the page, the source, the research or the records.
- Any plant, number or month that is not in the two documents.
- How a plant is drawn, placed or coloured in the world: work order 005.
- Checking the report against its sources again: that is done (`docs/research/verification/T3c_Claude.md`).

## Result
(To be filled in by the integrator from the worker's notes.)

## Review
(To be filled in after the independent check.)
