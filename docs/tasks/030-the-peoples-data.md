# 030-the-peoples-data: everything the checked research says about the people of Akrotiri, in one file
**Status:** open · **Branch:** `task/030-the-peoples-data`

Written on 2026-12-17 by a Claude agent for the integrator, from the Part A of the draft order 019 (written 2026-12-11), when Chad made the people's data file an order of its own (D84). Governed by D84, which has it "written as 008 was (D81's arrangement)", and by D61, D72 and D74. This order writes the people's data file. Order 019 (people) later reads it and nothing else for what is known of the people. Like 008, it is reading and copying work given to a model from another maker, so say plainly in your notes what was unclear.

**Who writes the file, settled here (D84, D81, D61).** A Gemini 4 model writes it: **Gemini 4 Neon at high effort**, started by the integrator with Google's `agy` tool on Chad's Mac, as for work order 008. Neon is the Gemini model whose copying this project has checked before (008); the integrator checks `agy usage` first, and if Neon cannot run, names the Gemini 4 model used in the Result. **A Claude agent then checks the file cell by cell** against the T4 check and report (law 6 holds for a model's copying as for a report), writing `docs/research/verification/030-people-data.md`, and the integrator applies its corrections before 019 reads the file. It is not a build order: its review is that check, not Astra's (D72 covers build orders).

**When it runs.** It changes no part of the page, so it does not wait its turn among the builds (D71), and D84 has it start "now". **Part A** (the T4 rows) can start as soon as the integrator has written the shape check, `tools/people/check.mjs` (see "Before it starts"). **Part B** (the T14 rows) no longer waits for research: lane T14 is run and checked (`docs/research/verification/T14.md`, re-checked by Astra 6.3 on 2026-12-19). It starts when Part A is committed. The shape check is written for both parts at once. Each part is followed by its own cell-by-cell check.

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
  "docs/research/verification/T14.md",
  "docs/research/claude/T14_Claude.md",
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
| D84 | No person is shown before the archaeologists have commented; the people's data file is its own order, written as 008 was; dress waited for lane T14, which is done and gives no everyday dress |
| D81, D61 | A Gemini 4 model writes the data file, and a Claude agent checks it cell by cell before anything is built from it |
| D74 | Pausing and resuming; each part committed when it is done |

## Before it starts (the integrator)

- **The shape check.** The integrator writes `tools/people/check.mjs` and commits it on this branch before the lane starts, as `tools/plants/check.mjs` was written with order 008. It reads the two checks' own tables and holds the file to them: every T4 row, 1 to 109; and, once `sources` names T14, every T14 row, 1 to 59. It refuses: a row missing or repeated; a `kind`, `topic`, `grade`, `verdict` or `mark` outside the lists below; a grade or a verdict that differs from the check's table; a row of kind `painting` or `reading` graded `A`; any row under the topic `population`; a T4 row under the topic `bodies` graded above C, or a T14 row under it graded above B; a T14 row whose fixed fields differ from the table in Part B; a `gaps` entry whose `value` is not `null`; and any field, outside `mustNotAppear`, that holds a reading of Linear A in sounds (the one in row #69, and any run of syllables written in its style). The lane does not change it.
- **Its control cases.** Before it is relied on, the integrator runs it on a good file made by hand and on wrong ones: a row left out, a grade raised, a sound reading in a claim, a population claim, a filled gap, T14#6 marked `sourced`. Each wrong one must fail for its own reason.

## Read first

Everything in the header's `read_first`:

- `AGENTS.md`: the rules. Of `HANDOFF.md`, `LESSONS.md`, `docs/DECISIONS.md` and `docs/HISTORICAL_STANDARD.md` you need little here: the handoff's first paragraph, the lessons of work order 008, D61, D81 and D84 in the decisions, and §3 (what grades A, B and C mean) and §4 (rules 2, 4 and 5) of the standard. `docs/tasks/README.md`: "Pausing and resuming".
- **`docs/research/verification/T4.md`, the check.** Read all of it. Its table gives each row's verdict, grade and fix. Its "Corrections to apply before building" are eight corrections. Its "Depicting people: what the evidence allows" is what must not appear. Its "Gaps" is what no source gives.
- **`docs/research/claude/T4_Claude.md`, the report.** Read it only to find a row's full wording where the check's short claim is cut; where they differ, the check holds. Read it with `grep -v 'data:image'` if your tool chokes on it.
- `docs/tasks/008-plant-data.md` and `docs/research/verification/008-plant-data.md`: the order this one is modelled on, and what the check of its file found (its Review lists the rules settled for any later data order).
- `docs/tasks/019-people.md`: the order that will read your file. Read its table "What the checks passed about people, thing by thing" to see what the file is for. Do nothing that order asks.
- `tools/town/town.json`: the buildings' ids and labels, for the `buildings` field. Read it; never change it.
- `tools/people/check.mjs`: the tool that checks the shape of your file, written by the integrator. Do not change it.
- **For Part B only:** the T14 check, `docs/research/verification/T14.md`, whole: its sixteen corrections (§2), its Gaps (§3) and its table (§5). And `docs/research/claude/T14_Claude.md`, the report, **for the wording of a claim only, because the T14 check's table gives none.** Never read a value from the report's Summary, "Numbers for the builder" or "Game hooks".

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
- **`claim`:** the check's "Claim (short)" for the row, with the row's "Fix" and every numbered correction that touches it applied. Under 450 characters, with no claim numbers. **Row #69** holds a sign reading that correction 5 forbids: leave it out and write `[left out: T4 correction 5]` in its place. Row #104 holds no such word, so copy it as it stands. Sign numbers ("AB 08-27-31-06") are the editors' labels, not a reading, and stay.
- **`topic`:** exactly one of `presence`, `population`, `bodies`, `skin`, `dress`, `cloth`, `jewellery`, `hair`, `children`, `old-age`, `food`, `crafts`, `weighing`, `writing`, `buildings`, `rites`, `music`, `words`, `the-dead`, `elsewhere`. Where a row could take two, choose one and list it in your notes.
- **`kind`:** exactly one of:
  - `find`: a thing dug up on Thera or Therasia, as found (cloth, tools, bones, seeds, tablets, rooms), or its absence;
  - `painting`: what a Theran wall painting shows, or a picture on a pot, seal or sealing found on Thera;
  - `record`: a statement about a script, a publication, a database or the state of research, not about the past;
  - `reading`: a scholar's interpretation of a painting or a find ("marks youth", "a rite of passage", "merchants");
  - `elsewhere`: evidence from another place or period (Crete, Egypt, Mari, the mainland).
  A row with two parts graded apart (for example "A (tablet) / B (textile reading)") takes the kind of its first part; list each such row in your notes.
- **`grade`:** the check's "Grade" column, after any "→", without "ok", brackets or words: one of `"A"`, `"B"`, `"C"`, `"A / B"`, `"B / C"`. (T14's "(C)" is `"C"`, and its "C (Thera)" is `"C"`.) Where the column gives parts in words, keep the letters and list the row in your notes.
- **`verdict`:** for T4, `"Confirmed"` or `"Partly"`, as the check's "Supports" column has it. For T14, `"Confirmed"`, `"Wrong"` or `"Could not check"`: the first words of its "Verdict" column. "Page", "wording" and "regraded" are not verdicts: they show in `corrections`.
- **`verify`:** `true` where the row or the check keeps "[verify]".
- **`where`:** the find spot, room or building as the row names it (for example "Well 52", "Delta 1a", "Xeste 3 upper storey"); `null` if the row names none.
- **`buildings`:** the ids from `tools/town/town.json` whose `label` names the place in `where`. Match by the label only; never from a map, a plan or your own knowledge. Where several ids carry the same building's name (Xeste 3, Xeste 4, Complex Beta), list them all. Where a row names Complex Delta or one of its rooms and no label names that room, leave `[]` and say so in your notes: the complex has eight ids, and the town's labels name only room Delta 16. `[]` where nothing matches, and list each such row in your notes.
- **`corrections`:** every one of the check's numbered corrections that touches the row (eight in T4; sixteen in T14, its §2): its number, and what it changed in one sentence.
- **`mark`:** `"sourced"` where the check confirms the row; `"inferred"` where the row or the check marks it INFERENCE; `"weak"` where the check says the row rests on an abstract, a catalogue record or a news relay, or keeps "[verify]"; `"none"` only for a row the check could not confirm (none in T4; T14#6, #8 and #9). Nothing is ever built from it. If a row is both INFERENCE and [verify], it is `"weak"`.
- **`notes`:** anything the builder must know that fits no field, from the check's "Fix" column. It may be empty.

**`mustNotAppear`:** one entry for each bullet of the check's "Depicting people: what the evidence allows" (five) and for correction 5: `lane`, `what` (what must not appear), `why` (one sentence, in the check's terms), `rows` (the row numbers it touches). Six entries in Part A. Here, and only here, a forbidden reading may be named so that the builder can search for it.

**`gaps`:** one entry for each bullet of the check's "Gaps, and whether a follow-up is worth running" (seven): `lane`, `what`, `why` (one sentence), `value`, which is always `null`, and `seeAlso`, a list of rows that bear on the gap. In Part A `seeAlso` is `[]`, but for the bullet that names population estimates, where it is `["T2#2", "T2b#73", "T7#32", "T11#4"]`: other lanes hold estimates of the population, grade C, and a count of dog bones. Copy the row numbers only, not the figures. In Part A, stature, health, population, working dress, children's dress and footwear go here, never in `claims`.

### Part B: the T14 rows

Add `"T14": {"check": "docs/research/verification/T14.md", "report": "docs/research/claude/T14_Claude.md"}` to `sources`. Then add one claim for each row of the T14 check's table (§5), 59 in all, with `"lane": "T14"` and the fields of Part A.

**Eight fields are fixed for you.** Copy them from this table (written 2026-12-26 from the check's §5 and §2). `[]` is an empty list; `null` under `where` means the row names no place. If a cell looks wrong, copy it all the same and say so in your notes.

| # | `verdict` | `grade` | `kind` | `topic` | `mark` | `verify` | `where` | `buildings` | corrections (§2 items) |
|--:|---|---|---|---|---|---|---|---|---|
| 1 | Confirmed | B | find | the-dead | inferred | false | Therasia | [] | 6 |
| 2 | Confirmed | B | find | bodies | weak | true | Therasia | [] | 6 |
| 3 | Confirmed | B | find | the-dead | inferred | false | Therasia | [] | — |
| 4 | Confirmed | A | find | presence | sourced | false | Akrotiri, the excavated part | [] | — |
| 5 | Confirmed | C | elsewhere | bodies | sourced | false | Greece | [] | 12 |
| 6 | Could not check | C | elsewhere | bodies | none | false | Greece | [] | — |
| 7 | Confirmed | B | record | bodies | sourced | false | Greece | [] | — |
| 8 | Could not check | C | elsewhere | bodies | none | false | Greece | [] | — |
| 9 | Could not check | B | record | bodies | none | false | null | [] | — |
| 10 | Confirmed | C | elsewhere | bodies | weak | false | Mycenae, Grave Circle B | [] | — |
| 11 | Wrong | C | elsewhere | bodies | weak | false | Mycenae, Grave Circle A | [] | 4 |
| 12 | Confirmed | C | reading | bodies | sourced | false | null | [] | — |
| 13 | Confirmed | B | elsewhere | hair | sourced | false | Hagios Charalambos cave, Lasithi, Crete | [] | 1 |
| 14 | Confirmed | C | elsewhere | hair | sourced | false | Peristeria, Galatas and Salamis | [] | — |
| 15 | Confirmed | B | record | hair | sourced | false | null | [] | — |
| 16 | Confirmed | B | reading | hair | sourced | false | null | [] | — |
| 17 | Confirmed | C | elsewhere | skin | sourced | false | Elati-Logkas, northern Greece | [] | 3 |
| 18 | Confirmed | C | elsewhere | skin | sourced | false | Kephala Petras, Crete; Ano Koufonisi, Cyclades | [] | — |
| 19 | Wrong | B | elsewhere | skin | sourced | false | null | [] | 2 |
| 20 | Wrong | C | elsewhere | skin | sourced | false | Knossos | [] | 13 |
| 21 | Confirmed | C | elsewhere | skin | sourced | false | Knossos | [] | 16 |
| 22 | Confirmed | C | elsewhere | skin | sourced | false | Knossos | [] | 16 |
| 23 | Confirmed | C | elsewhere | skin | weak | false | null | [] | — |
| 24 | Confirmed | B | reading | skin | sourced | false | Akrotiri | [] | — |
| 25 | Confirmed | C | elsewhere | dress | sourced | false | Ayia Irini, Kea | [] | 14 |
| 26 | Confirmed | C | elsewhere | dress | sourced | false | Ayia Irini, Kea | [] | 9, 16 |
| 27 | Confirmed | C | elsewhere | dress | sourced | false | Ayia Irini, Kea | [] | 16 |
| 28 | Confirmed | B | painting | dress | sourced | false | West House, Room 5 | west | — |
| 29 | Confirmed | B | painting | dress | sourced | false | null | [] | — |
| 30 | Confirmed | A / B | find | dress | sourced | false | Xeste 3 | xeste3_w, xeste3_e | — |
| 31 | Confirmed | B | painting | dress | sourced | false | Akrotiri | [] | — |
| 32 | Confirmed | B | painting | dress | sourced | false | Akrotiri | [] | — |
| 33 | Confirmed | A | find | writing | sourced | false | Akrotiri | [] | — |
| 34 | Confirmed | A | find | writing | sourced | false | Room D18b, Complex Delta | [] | 5 |
| 35 | Confirmed | A / B | find | crafts | sourced | false | Akrotiri | [] | 7 |
| 36 | Confirmed | B | painting | hair | sourced | false | null | [] | — |
| 37 | Confirmed | B | painting | jewellery | sourced | false | null | [] | — |
| 38 | Confirmed | B | painting | jewellery | sourced | false | West House; House of the Ladies; Xeste 3 | west, ladies, xeste3_w, xeste3_e | 11 |
| 39 | Confirmed | B | painting | jewellery | sourced | false | Xeste 3 | xeste3_w, xeste3_e | — |
| 40 | Confirmed | B | painting | jewellery | sourced | false | Xeste 3 | xeste3_w, xeste3_e | — |
| 41 | Confirmed | B | elsewhere | jewellery | sourced | false | null | [] | — |
| 42 | Confirmed | B | painting | jewellery | sourced | false | null | [] | — |
| 43 | Confirmed | C | reading | skin | sourced | false | null | [] | — |
| 44 | Confirmed | A | find | writing | sourced | false | Thera | [] | 7 |
| 45 | Confirmed | A | find | writing | sourced | false | Akrotiri; Potamos valley | [] | — |
| 46 | Confirmed | B | find | writing | sourced | false | null | [] | — |
| 47 | Confirmed | A / B | find | writing | sourced | false | null | [] | 7 |
| 48 | Confirmed | B | reading | writing | sourced | false | null | [] | 7 |
| 49 | Confirmed | A / B | find | writing | sourced | false | null | [] | — |
| 50 | Confirmed | A | find | writing | sourced | false | null | [] | 7 |
| 51 | Confirmed | A / B | find | writing | sourced | false | Akrotiri | [] | 8 |
| 52 | Confirmed | B | reading | writing | sourced | false | null | [] | 8 |
| 53 | Confirmed | A / B | find | writing | sourced | false | House of the Benches | [] | 7 |
| 54 | Confirmed | B | find | writing | inferred | false | Pillar Pit 66P | [] | 7 |
| 55 | Confirmed | C | elsewhere | cloth | sourced | false | Hagia Triada, Khania and Knossos, Crete | [] | 7, 15 |
| 56 | Confirmed | A | record | writing | sourced | false | null | [] | — |
| 57 | Confirmed | A | record | writing | weak | false | null | [] | — |
| 58 | Confirmed | A | find | jewellery | weak | true | House of the Benches | [] | 10 |
| 59 | Confirmed | A / B | find | writing | weak | true | House of the Benches | [] | — |

**You write three fields: `claim`, `corrections` and `notes`.**

- **`claim`:** the report's "Claim" cell for the row, with the check's §2 items and its note applied. Under 450 characters. Page numbers stay, corrected. Claim numbers, licences and builder's hints ("Builder: …") go. A sentence marked INFERENCE keeps the word.
  - **The three wrong rows (#11, #19, #20)** hold the check's wording (§2 items 4, 2 and 13), never the report's.
  - **#5** has the check's period: about 1,200 to 1,400 years before the window and 400 after it (§2 item 12).
  - **#6, #8 and #9** could not be checked. Copy what the report claims, begin it with "Not checked: ", and leave the mark `none`.
  - **Signs** are given by number only (#50, #52, #54). No sound values, in any row.
- **`corrections`:** the §2 items the table names for the row, each with what it changed.
- **`notes`:** what the builder must know from the check's "Note" column, and the T4 row this one bears on, where this list names one. Do not change the T4 row.
  - #4: T4#24. #29: T4#1. #36: T4#16 and T4#17. #37: T4#2. #58: T4#85. They say the same thing.
  - #20, #21 and #22: T4#20. They dispute what the painted skin colours mean.
  - #34: T4#64. That row counts 15 motifs and this one 16 seals. Both stand.
  - #44: T4#61 and T4#62. The tablets are six fragments, THE 7 to 12. The ostrakon that T4#62 calls THE Zb 5 is THE Zg 5 here.
  - #49: T4#60. Both speak of a tablet that records cloth. The check does not say it is the same tablet.
  - #53 and #59: T4#68. T4 has the triton's material as not stated; the T14 check quotes Notti, who calls it faience (§2 item 7).

**`mustNotAppear`: add these eight,** with `"lane": "T14"`:

| `what` | `why` | `rows` |
|---|---|---|
| The painted red and white used as real skin, or a skin colour set by sex | Its meaning is debated, and the DNA supports painting skin from the frescoes neither way (§2 item 2) | 17, 18, 19, 20, 21, 22, 23 |
| A face shown as a Theran's, from a painted profile or a skull at Mycenae | A painted profile is not a real face; the rebuilt faces are from the mainland | 10, 11, 12 |
| "Africans" or "Libyans" at Akrotiri, read from paint | Blakolmer calls it a methodological dead end | 24 |
| Dress of Kea or Knossos shown as Theran | Art of another place is grade C for Thera (D26; §2 items 13, 14, 16) | 20, 25, 26, 27 |
| Robe, loincloth, boots or nudity shown as everyday or working dress | The scenes are sport, procession and ritual; no source gives working dress (§3; T14-5) | 27, 28, 30, 31, 32 |
| Earrings on every woman | In Xeste 3 the younger girls wear them and the older ones do not (§2 item 11) | 38 |
| The House of the Benches beads as everyday jewellery | They lay in a deposit with double axes and horn cores (§2 item 10) | 58 |
| A tablet as a list of people, or a sign group as a word or a name | The tablets count goods; the script is not read (T14-6) | 47, 50, 54 |

**`gaps`:**

- Add three, with `"lane": "T14"`, from the check's §3: health in the window; men's, working and children's dress, kilts, and footwear beyond one sealing; the primary Linear A editions, with the tablets' sizes, sign counts and numerals. The other three bullets of §3 are not gaps in the evidence: the two on stature are filled, and the last is about rows of T4.
- Take nothing out. In the T4 entry on stature, health and life expectancy, add `"T14#5"` to `seeAlso` and say in `why` that stature alone is filled (C). In the T4 entry on what the skin colours mean and on kilts, add `"T14#20"`, `"T14#21"`, `"T14#22"` and `"T14#23"`, and say that they give readings and settle nothing.

Commit Part B by itself.

### How a value is copied

1. **Take the row from the table of `docs/research/verification/T4.md`, then apply the check.** (For T14, Part B says where the wording comes from.) The row's "Fix" and the numbered corrections change words and grades. After a correction the field holds the corrected value, and the correction is listed under `corrections`.
2. **Add nothing.** If neither document gives it, the field of `tools/people/people.json` is empty. Do not fill a gap from what you know, from another row or from another lane.
3. **Do not convert, round or tidy a number.** If the documents give two numbers that disagree and the check does not settle it, write the row as the check leaves it and say so in `tools/people/NOTES.md`.
4. **No word is given as the language of the people of Akrotiri, in any field outside `mustNotAppear`.** No invented name for a person, a place or a thing. Modern excavation labels only. The names that Egyptian, Mari, Ugaritic and biblical texts used for Crete and its neighbours (rows #104 to #109) are attested in those texts: copy them as the check has them, under the topic `elsewhere`, and never as what the people called themselves.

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
- The T4 check holds no body, no stature, no working dress and no number of people. The T14 check fills one of these, stature (T14#5, C). Working dress, children's dress, health and faces have no row in either.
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
- Checking the report against its sources again: that is done, for both lanes (`docs/research/verification/T4.md` and `T14.md`).

## Result

## Review
