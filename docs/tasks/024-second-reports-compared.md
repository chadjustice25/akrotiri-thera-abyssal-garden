# 024-second-reports-compared: the four unread Neon reports are set against the adopted record
**Status:** merged · **Branch:** `task/024-second-reports-compared`

Written on 2026-12-11 by a Claude Fable 5.2 agent, in a few minutes, from the handoff, the lessons, the model check and a listing of the research folders. Read by the integrator on 2026-12-17 and corrected from Chad's answers of that day: **D89** governs it (it starts now, on Opus 5.5, one report at a time, each committed when done; Astra 6.3 re-checks every fifth row; how far W2 goes), with D74 (pausing) and D81 (016 waits for the T3 comparison). It is a research order: it changes no page, no data file and no decision. Its three questions are decided (D89) and are written below as decided. **It waits for nothing and starts first** (D71, D89).

It runs as **Lane 024** on Claude Opus 5.5 at effort high (D89; D14: research stays on Opus). The lane takes the four reports **one at a time** (D89), and for each starts one named checking agent, on Opus 5.5, which writes that report's comparison file (D13). Each file is committed when it is done, before the next agent starts, so a stop loses at most one (D74 (5)). **Astra 6.3 at effort high re-checks every fifth row** of each file (D89, D72), in a review of its own, reading and changing nothing. The lane follows "Pausing and resuming" in `docs/tasks/README.md` (D74); its checkpoint file is `.harness/notes/lane-024-checkpoint.md` in its worktree (that folder is ignored by git, so the file stays on disk and is not committed). Chad is doing other work while it runs (D74, D89): the lane works carefully, keeps the checkpoint current, and stops cleanly when told to pause or when its usage runs low.

```harness-spec
{
 "spec_version": 1,
 "id": "024-second-reports-compared",
 "family": "code",
 "task_type": "comparison-of-research-reports",
 "status": "merged",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-opus-5-5"},
 "branch": "task/024-second-reports-compared",
 "owns": [
  "docs/research/verification/T1_Neon.md",
  "docs/research/verification/T3_Neon.md",
  "docs/research/verification/T6_Neon.md",
  "docs/research/verification/W2_Neon.md"
 ],
 "forbids": [
  "index.html",
  "source/",
  "tools/",
  "checks/",
  "docs/tasks/",
  "docs/research/claude/",
  "docs/research/neon/",
  "docs/research/argon/",
  "docs/research/prompts/",
  "docs/research/books/",
  "docs/research/README.md",
  "docs/spike/",
  "docs/opening-page/",
  "docs/terrain/",
  "docs/town/",
  "docs/layers/",
  "docs/plants/",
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
  "docs/WORLD_CLOCK.md",
  "docs/research/README.md",
  "docs/research/verification/X1_Neon.md",
  "docs/research/verification/X1.md",
  "docs/research/verification/T1.md",
  "docs/research/verification/T1b.md",
  "docs/research/verification/T1c.md",
  "docs/research/verification/T3.md",
  "docs/research/verification/T6.md",
  "docs/research/neon/T1_Neon.md",
  "docs/research/neon/T3_Neon.md",
  "docs/research/neon/T6_Neon.md",
  "docs/research/neon/W2_Neon.md",
  "docs/research/claude/T1_Claude.md",
  "docs/research/claude/T3_Claude.md",
  "docs/research/claude/T6_Claude.md",
  "docs/research/claude/X1_Claude.md",
  "docs/research/prompts/T1-land-sea-climate.md",
  "docs/research/prompts/T3-plants-animals.md",
  "docs/research/prompts/T6-art-colour.md",
  "docs/research/prompts/W2-who-was-where.md"
 ],
 "gate": {"argv": ["checks/build.sh"], "timeout_s": 300},
 "review_tier": "P0",
 "parallel_safe": true,
 "budget": {"max_attempts": 2, "max_tokens": null, "max_budget_usd": null}
}
```

## Goal

Four reports by Gemini Neon have been in the repository since 2026-11-21 and nobody has read them against the record the world is built from. The handoff says so: "The other four are second reports on lanes that Claude agents had already researched, and nobody has compared them with the adopted record yet. The comparison of X1's second report (`verification/X1_Neon.md`) is the model."

By historical law 6 a report is not evidence until its claims are checked. Until then these four can be neither used nor set aside, and three later orders lean on them:

- **Order 016, the animals,** waits on the T3 comparison (D81). Its text says of the second T3 report: "Build nothing from it."
- **Order 013, the town made real,** and any later order on wall paintings lean on lane T6, art and colour.
- **The world clock** leans on W2.

One comparison paid before. The check of Neon's X1 found that it reversed one claim and used one superseded date, and it also turned up two points that the first report and its check had passed over (`LESSONS.md`, "A second report from a different researcher is worth having"; O15).

**This order writes four comparison files and nothing else.** Each sets one Neon report, row by row, against the adopted check of its lane. **Nothing is adopted by this order:** no claim enters the data, the standard, the clock or a decision. Each file ends with a list of what would change if Chad adopted it, and that list is the integrator's to act on.

## Decisions this order rests on

- **Historical law 6** (`AGENTS.md` §4): a research report is not evidence until its claims are checked against their sources.
- **D13:** a lane runs as its own named Claude agent, and a separate checking agent checks it. The agent that checks never wrote the thing it checks.
- **D14:** research stays on Claude Opus 5.5.
- **D30:** Neon's reports live in `docs/research/neon/`, and Claude checks them as before.
- **D36:** the world opens in 1628 BCE, high chronology. The four reports were asked about c. 1650 or 1615 BCE. They are read at 1628, and each file says which year its report was asked about.
- **D50:** claims about the modern excavation are graded by how close the source stands to the season.
- **D26:** Theran art is grade B for Thera; art from elsewhere is grade C.
- **D72:** Astra 6.3 at effort high is the reviewer from another maker.
- **D74:** every lane can be paused and resumed without loss; a research lane with several reports takes them one at a time and commits each when it is done.
- **D81:** order 016 (animals) waits for lane T11 and for this order's comparison of the T3 reports.
- **D89:** this order starts now, on Opus 5.5, one report at a time, each committed when done; Astra 6.3 re-checks every fifth row; W2 is compared with the world clock, and what the clock does not cover is checked in full.

## Read first

In this order:

1. The rulebook and the records: `AGENTS.md`, `HANDOFF.md`, `LESSONS.md`, "Pausing and resuming" in `docs/tasks/README.md`, `docs/DECISIONS.md`, `docs/HISTORICAL_STANDARD.md` (§3, the grades), `docs/WORLD_CLOCK.md` and `docs/research/README.md`.
2. The model, whole: `docs/research/verification/X1_Neon.md`, with the first check it was set against, `docs/research/verification/X1.md`, and the first report, `docs/research/claude/X1_Claude.md`.
3. For Part A: `docs/research/neon/T1_Neon.md`, the first report `docs/research/claude/T1_Claude.md`, the adopted checks `docs/research/verification/T1.md`, `docs/research/verification/T1b.md` and `docs/research/verification/T1c.md`, and the prompt `docs/research/prompts/T1-land-sea-climate.md`.
4. For Part B: `docs/research/neon/T3_Neon.md`, `docs/research/claude/T3_Claude.md`, `docs/research/verification/T3.md` and `docs/research/prompts/T3-plants-animals.md`.
5. For Part C: `docs/research/neon/T6_Neon.md`, `docs/research/claude/T6_Claude.md`, `docs/research/verification/T6.md` and `docs/research/prompts/T6-art-colour.md`.
6. For Part D: `docs/research/neon/W2_Neon.md` and `docs/research/prompts/W2-who-was-where.md`, with the clock and the two X1 checks of steps 1 and 2.

**Read every Neon report with `grep -v 'data:image'`.** Each may hold one very long line of picture data (`AGENTS.md` §7).

### What is on disk, as listed on 2026-12-11

These are a writing agent's claims from one listing. **The integrator's reading of 2026-12-17 found that the counts below and the absence of a first W2 report hold;** this order's corrector measured the four rows again the same day with the commands below and got the same figures. Check each before relying on it.

| Report | Size without the picture line | Lines that begin a table row | The adopted record it is set against |
|---|---|---|---|
| `docs/research/neon/T1_Neon.md` | 453 lines, 152,021 bytes | 211 | `docs/research/verification/T1.md`, and for the caldera and the sea level `T1b.md` and `T1c.md` |
| `docs/research/neon/T3_Neon.md` | 484 lines, 151,371 bytes | 178 | `docs/research/verification/T3.md` |
| `docs/research/neon/T6_Neon.md` | 300 lines, 89,828 bytes | 118 | `docs/research/verification/T6.md` |
| `docs/research/neon/W2_Neon.md` | 365 lines, 131,099 bytes | 110 | `docs/WORLD_CLOCK.md`, `docs/research/verification/X1.md` and `X1_Neon.md` (see below) |

Measured with `grep -v 'data:image' <file> | wc -lc` and `grep -v 'data:image' <file> | grep -c '^|'`. A table line is not a claim: headings and rules are counted too. Each agent counts the numbered claims itself.

**W2 is not a second report in the same sense.** A listing of `docs/research/claude/` and `docs/research/verification/` on 2026-12-11 shows no first W2 report and no W2 check, and `docs/research/argon/` is empty. The research README says of X1: "If it finishes, it replaces W1 and W2". It finished, and the clock was written from it. So `W2_Neon.md` is the only report written from the W2 prompt, on ground that X1 covered with another prompt. Part D therefore does two things: it compares every row the clock or the X1 check already covers, and it gives a full check to every row they do not cover.

**Check first that each file is a report.** A Deep Research run can hand back the prompt, and one answered an old version of its prompt (`LESSONS.md`, "Research on Gemini Neon"). Look for links and numbered rows, and compare the report's sections with the prompt in `docs/research/prompts/`. If a file is not a report, its part stops, and its comparison file says so in three lines.

### The form of the model check

`docs/research/verification/X1_Neon.md`, as read on 2026-12-11 from its headings and the opening of each section. The worker reads it whole and follows it.

- **Opening.** One paragraph: what is compared with what, by which kind of agent, on which date, under which decision. Then "Method:" in one paragraph: the report read in full, row by row; sources opened again only where the two differ or where the report adds something that would change the record; every cited address fetched once; how a work was identified when its site refused; quotations under 15 words.
- **§1 Verdict.** What the two agree on, in bullets. Whether it overturns any decision. How thin or full it is beside the first report, in counted claims. Whether any source was made up. Its errors, by kind. Then one table of the adopted record against the report, topic by topic, with a column "Agree?".
- **§2 Where they disagree.** A table: number (D1, D2…), the point, the adopted record with its source, Neon with its source, what the sources say, the grade, and a proposal for Chad.
- **§3 What it adds.** A table: number, the addition, the source as opened, the grade, the use.
- **§4 Sources check.** How many addresses opened, and a table of outcomes: opened and is the work cited; opened and is not; refused; not found.
- **§5** in the model is X1's length test (D8). Here it becomes **"The report against its prompt"**: which version of the prompt it answers, which sections are present, and the rows and distinct claims counted.
- **§6 Coverage.** A table of results (confirmed, partly, not supported) by claim number, then a list of what could not be checked and why.
- **Last line,** as in the model: "Nothing in this file was adopted."

This order adds two sections to that form:

- **§7 Every row.** One line for each numbered claim of the Neon report: its number; the row or rows of the adopted check it meets (lane and number, such as `T3#12`); one of **agrees**, **adds**, **contradicts** or **cannot be checked**; and a few words. No row is left out. A row that was not attempted is marked "not attempted", never dropped (`LESSONS.md`: "A report that skips a missing value reports a success").
- **§8 What would change if adopted.** A short list for the integrator: the file and the line or field that would change, from what, to what, on which row of §2 or §3, with its grade. If nothing would change, it says so.

### How the lane starts

The lane's worktree must hold this corrected order. Before the lane starts, the integrator commits it on the integrator's branch and Chad merges that into `main`, as was done before Lane 009 (`HANDOFF.md`: "Chad pushed the order"). The integrator then gives Chad the start line, in the form used for Lane 009 (`HANDOFF.md`, the commands at its end): a worktree `~/Developer/akrotiri-thera-024` on a new branch `task/024-second-reports-compared` from `main`; `(cd source && npm ci)` in it, so that the gate can build; and a session named `Lane 024: second reports compared (claude-opus-5-5, high)`. The resume line tells the lane to read its checkpoint first, then this order (D74 (4)).

The sources are opened on the web, so the session needs the network. Every download stays in the session's scratchpad.

## You may change

Only the four files this order owns, each created new:

- `docs/research/verification/T1_Neon.md`
- `docs/research/verification/T3_Neon.md`
- `docs/research/verification/T6_Neon.md`
- `docs/research/verification/W2_Neon.md`

Nothing else in the repository. Every download, every text copy of a PDF and every script goes in the session's scratchpad, never in the repository (the lessons, "Research agents": a checking agent once saved 54 MB of downloads into the research folder).

## What the lane owes

- **The Result comes back in the lane's final report**, and the integrator pastes it into this file. The lane does not edit this file.
- **The lane never merges into `main` and never pushes.** Its closing report does not tell Chad to merge or what to adopt. The integrator checks the branch after Astra's re-check; Chad merges into `main` and pushes (`AGENTS.md` §3). Every proposal in the four files is Chad's to accept or refuse.
- **Each commit is staged by path**, one commit for each comparison file, made as soon as that file is done and before the next report is started (D74, D89).
- **The checkpoint file** (`.harness/notes/lane-024-checkpoint.md`) is brought up to date after each finished step: which report is done and committed, which is under way and how far (the last row reached in §7), what is next, the last command run, and any question waiting.
- **Every check names who made it:** an AI agent, and no archaeologist.

## Build

One part for each report, **run one at a time** (D89), in this order: **Part B (T3) first**, because order 016 waits on it (D81); then Part C (T6), which orders 013 and 020 lean on; then Part A (T1); then Part D (W2). The order of the last three is this order's and the integrator may change it before the lane starts. For each part the lane starts one checking agent on Opus 5.5, named as below, gives it this order, the model check and its files, and waits for it. When its file is written, the lane reads it against this order's form, commits it by path, brings the checkpoint up to date, and only then starts the next part. No agent reads another's comparison before it has written its own.

If a part stops, the next one goes on, and the Result says which stopped and why.

### Part A: the land, the sea and the climate
- Agent: **Verify: T1 second report**. It writes `docs/research/verification/T1_Neon.md`.
- It sets `docs/research/neon/T1_Neon.md` against `docs/research/verification/T1.md`, and against `T1b.md` and `T1c.md` where a row is about the caldera, the island in the bay or the sea level.
- §8 names the edit of `tools/terrain/edits.json` or the liberty of the T-L series that a row would touch. It changes neither.

### Part B: the plants and the animals
- Agent: **Verify: T3 second report**. It writes `docs/research/verification/T3_Neon.md`.
- It sets `docs/research/neon/T3_Neon.md` against `docs/research/verification/T3.md`.
- **It runs first** (D89, D81), because order 016 waits on it. Its §3 and §8 say plainly, animal by animal, whether the second report gives a checked form, size or colour that the first check did not pass, or only presence again. A painted animal stays at most grade B for Thera (D26).
- Plant rows that the later plant lanes have already settled are marked "settled by" with the row of `T3b.md`, `T3c_Claude.md` or `T3d.md`, and are not checked again.

### Part C: art and colour
- Agent: **Verify: T6 second report**. It writes `docs/research/verification/T6_Neon.md`.
- It sets `docs/research/neon/T6_Neon.md` against `docs/research/verification/T6.md`.
- Every pigment, plaster or colour row says where the sample was taken and what was measured. A colour named from a photograph is graded as that.

### Part D: who was where
- Agent: **Verify: W2 report**. It writes `docs/research/verification/W2_Neon.md`.
- It sets `docs/research/neon/W2_Neon.md` against `docs/WORLD_CLOCK.md`, `docs/research/verification/X1.md` and `docs/research/verification/X1_Neon.md`.
- Rows the clock covers are compared. **Rows it does not cover get a full check (decided, D89):** the source opened, the claim found in it, the grade set. The file's opening says that no first W2 report exists.
- Every date names its chronology (historical law 3). §8 names the section of the clock a row would touch. The clock is not edited.

### In every part
- **Every contradiction and every addition is checked against its source**, opened in this run. Each carries a quotation of under 15 words with its page, or its section where the work has no pages.
- **So that a script can confirm them**, each file ends its §6 with a plain list, one line for each quotation: a number, the source's short name, the page, and the quotation in double quotes. The lane then runs one script of its own, kept in the scratchpad, that looks for each quotation in the text of the saved source with line breaks ignored (`pdftotext` for a PDF). The Result gives, for each file, how many quotations were found and lists every one that was not.
- **A source that would not open** is named with what was tried. Its row is "cannot be checked", and is never passed on the strength of the report's own words.
- **No fact about the past comes from the agent's own knowledge.** A row is confirmed by a source opened in this run or it is not confirmed.

## Chad's choices for this order (all decided, D89)

1. **Another maker's model re-checks a sample: yes.** Astra 6.3 at effort high (D72), reading and changing nothing, takes every fifth row of §2, §3 and §7 in each file and opens its source again. (The review of work order 009 by another maker found eleven faults the integrator's check had missed.) It runs as a Reviewer in its own session, which Chad starts from a line the integrator gives him, as for 009's review (`HANDOFF.md`). It may take each file as soon as that file is committed. Its findings come back to the integrator, file by file and row by row, saying for each row re-checked whether it agrees, and what it could not open. The first review confirms the model's exact name when it starts (D72). It needs the network to open sources, and writes nothing in the repository.
2. **One report at a time,** each committed when done (D89, D74); T3 first (above).
3. **Part D:** a comparison with the world clock, and a full check of every row the clock does not cover.

## Known gaps

- **Nothing is adopted.** A reader who wants to know what changed in the world will find that nothing did.
- **Astra's re-check is a sample,** every fifth row: the other four in five rest on one agent's check.
- **The review line for Astra 6.3 is not yet tested:** the line for 009's review ran read-only, and a re-check needs to open sources on the web. The integrator settles it before the first file is committed.
- **Some sources will not open.** In the model check 20 of 63 addresses refused an automated reader. Those rows stay unchecked until a person with a library opens them.
- **T1b and T1c have no second report**, so the caldera and the sea level are compared only where the T1 report happens to touch them.
- **The reports were asked about c. 1650 or 1615 BCE**, not 1628. A row that depends on the year is read again at 1628 and marked.
- **No archaeologist reads any of it.** The checks are made by AI agents.
- **The counts in "What is on disk" are one listing's.** They were not checked a second time.
- **The model check's form was read from its headings and section openings**, not line by line, when this order was written.

## Done when

- The four files exist in `docs/research/verification/`, each in the form above with its §7 and §8, and each ends with the line that nothing was adopted. A part that stopped has its three lines instead.
- In each file every numbered claim of the Neon report has a line in §7: the lane counts the report's numbered claims (`grep -v 'data:image' docs/research/neon/T3_Neon.md` shows them) and the lines of §7, and the two counts are equal.
- The lane's script has looked for every quotation in the saved sources (`pdftotext` for a PDF, line breaks ignored), and the Result gives the counts and the misses.
- `git diff --stat main...HEAD` lists the four files of `owns` and no other, and `git log --oneline main..HEAD` shows one commit for each file, in the order the parts were run.
- `checks/build.sh` PASSes: the page is unchanged.
- The final report holds the Result, written after `git status --short` shows nothing left uncommitted: for each file the claims counted, how many agree, add, contradict and could not be checked, whether any source was made up, the three most important findings in a sentence each, and what the lane could not do.

## Out of scope

- Adopting any claim, editing the clock, the standard, a data file, a decision or another check.
- Checking the first reports again. A row of an adopted check is opened again only where the Neon report contradicts it.
- New research. A question the comparison raises is listed in §8 for a later lane.

## Result

Lane 024 (Claude Opus 5.5, high), 2026-12-17 to 2026-12-18, from its checkpoint and closing report. Four files, one commit each, in the order run: T3 (`ff09f36`), T6 (`76333e7`), T1 (`05d4acf`), W2 (`eb9e8e9`). Nothing adopted.

| File | Claims | Lines in §7 | Quotations found | Agrees | Adds | Contradicts | Cannot be checked | Settled by |
|---|---|---|---|---|---|---|---|---|
| T3_Neon.md | 65 | 65 | 58/58 | 21 | 19 | 0 | 8 | 17 |
| T6_Neon.md | 61 | 61 | 49/49 | 16 | 17 | 4 | 24 | — |
| T1_Neon.md | 66 | 66 | 55/55 | 29 | 25 | 4 | 8 | — |
| W2_Neon.md | 66 | 66 | 58/58 | 30 | 20 | 6 | 10 | — |

No source was made up. W2's 29 rows that the clock does not cover had a full check. The gate PASSed (207,074 bytes; the page is unchanged). The lane's saved sources (986 MB) were copied by the integrator from its scratchpad to `.harness/notes/024-sources/` (ignored by git).

## Review

**Astra 6.3's re-check** (`gpt-6.3-astra`, effort high, `codex --search exec`, read-only; run by the integrator on 2026-12-19, 14.6 minutes, 167 web searches). It took the 1st, 6th, 11th … row of every table in §2, §3 and §7: **73 rows, 53 agreed, 20 disagreed**, and it found all 220 quotations in the saved sources. It listed eight further findings. Its review is kept outside git, at `.harness/notes/review-024-astra.md` in this worktree.

**The integrator's check.** A Claude Opus 5.5 agent ruled on each of Astra's 28 points against the sources, using lawful copies only (the ruling is kept outside git, in the integrator's notes as `adjudication-024.md`):

| Ruling | Points |
|---|---|
| Astra right | 17 |
| Astra partly right | 4 |
| Astra wrong | 0 |
| Cannot be ruled (paywalled, or on ResearchGate only) | 3 |
| Rests only on an unlawful copy | 4 (Palyvou 2005 twice, Warren 1979, Gertoux) |

Astra had read some sources through a pirate ebook site and through uploads of published works on Scribd. The project does not use such copies: findings that rest on them wait for a lawful copy (Chad will have Palyvou 2005 from a public library). The ruling also marked rows that the lane itself confirmed from copies of doubtful lawfulness, to be confirmed from a lawful copy before use.

**The corrections** were applied on 2026-12-19 by a Claude Opus agent that could change only the four files; the integrator read the diff. Each changed line says "corrected 2026-12-19 after Astra 6.3's re-check". New totals:

| File | Agrees | Adds | Contradicts | Cannot be checked | Settled by |
|---|---|---|---|---|---|
| T3_Neon.md | 21 | 19 | 1 | 7 | 17 |
| T6_Neon.md | 16 | 18 | 4 | 23 | — |
| T1_Neon.md | 31 | 25 | 2 | 8 | — |
| W2_Neon.md | 30 | 20 | 6 | 10 | — |

The three that matter most for the world:
- **The painted apiary** is in the West House's Miniature Frieze, on the south wall, not in Building Beta (T3 A11).
- **Red dragonflies** are checked only for Xeste 3, Rooms 2 and 3b, and the necklace's beads have no stated colour (T3 #51): order 016 reads a lawful copy before it paints them.
- **Alalakh VII in 1628** may have just fallen or may stand for about twenty years more, so the clock must not say "within a few years" (W2 D1).

Beyond Astra, the ruling found that #18's "plus up to 3 km³" splits the 17.1 km³ rather than adding to it, so T1's D1 now agrees.
