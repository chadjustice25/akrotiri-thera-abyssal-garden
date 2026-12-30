# 025-a-guide-for-contributors: a way in for people and agents who want to help, inside the evidence rules
**Status:** open · **Branch:** `task/025-a-guide-for-contributors`

Written on 2026-12-11 by a session Chad asked for the next work orders, from the records and from a short reading of the repository made that day. Read by the integrator on 2026-12-17 and corrected from Chad's answers of that day: **D90** governs it (the model; the issue forms with issues switched off; three lines of conduct; speaking to the parent; D51's words quoted; the licence of a contribution), with D72 (the reviewer), D73 (no chooser) and D74 (pausing). All five of its questions are decided (D90) and are written below as decided.

It is a documents order: it changes no byte of the page, and it owns no path another draft order owns, so it can run beside any of them. D71 does not place it in its sequence; when it starts is the integrator's to propose and Chad's to say. It runs as **Lane 025** on Claude Opus 5.6 at effort high (Chad, 2026-12-30, amending D90's Opus 5.5; D90: it is writing, and D14 keeps Fable 5.2 for the engine), and its branch is reviewed by another maker's model, **Astra 6.3 at effort high**, before the integrator checks it (D72; unghost's `ROUTING.md` §4: the reviewer comes from another maker than the writer). The lane follows "Pausing and resuming" in `docs/tasks/README.md` (D74); its checkpoint file is `.harness/notes/lane-025-checkpoint.md` in its worktree (that folder is ignored by git, so the file stays on disk and is not committed).

```harness-spec
{
 "spec_version": 1,
 "id": "025-a-guide-for-contributors",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-opus-5-6"},
 "branch": "task/025-a-guide-for-contributors",
 "owns": [
  "CONTRIBUTING.md",
  ".github/ISSUE_TEMPLATE/",
  "docs/contributing/"
 ],
 "forbids": [
  "index.html",
  "source/",
  "tools/",
  "checks/",
  "docs/tasks/",
  "docs/research/",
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
  ".github/screenshots/",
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
  "README.md",
  "LICENSE",
  "CITATION.cff",
  "docs/DECISIONS.md",
  "docs/HISTORICAL_STANDARD.md",
  "docs/STANDARDS_AUDIT.md",
  "docs/research/README.md",
  "docs/tasks/README.md",
  "checks/build.sh"
 ],
 "gate": {"argv": ["checks/build.sh"], "timeout_s": 300},
 "review_tier": "P2",
 "parallel_safe": true,
 "budget": {"max_attempts": 2, "max_tokens": null, "max_budget_usd": null}
}
```

## Goal
A visitor to the public repository who wants to help finds out, in one short file, what help is wanted, what the evidence rules ask of them, how to send a correction, and what will be turned away. Today there is no such file.

Chad decided the welcome on 2026-11-21 (D51): "if a kid, parent, or AI agent wants to have fun helping create an archaeologically and historically accurate simulation of ~1600 BCE within these heritage archaeological parameters, I would be thrilled." D51 adds: "Nothing is written for contributors yet." Since 2026-12-07 the repository is part of Chad's portfolio and its README is its public front page (`HANDOFF.md`, "The repository is now part of Chad's portfolio").

The guide speaks to three readers, each in words they can use:
1. the parent of a young contributor (D90: the guide speaks to the parent, not to the child);
2. a person who knows the archaeology;
3. an AI agent, or the person who runs one.

The order adds nothing to the world and no claim about the past. Its risk is the one the letter to the excavation showed (`LESSONS.md`, "The letter to the excavation"): a text written for the public claims more than the records hold. So the order's main check is a reader with no stake in it.

## Decisions this order rests on
| Decision | What it gives this order |
|---|---|
| D51 | Others are welcome, people and AI agents alike, inside the evidence rules; a contribution needs a verified source and a grade, or a recorded liberty. |
| D27 | The project is free and is not for sale. |
| D46 | The page and the repository claim no approval, support or link with the excavation, the Archaeological Society or the Ministry unless one is given in writing. The guide claims none. |
| D6, D11 | Reference images stay out of git; the world holds no image, model or sound file. |
| D63, D65 | The front page is the project's own; the engine is upstream's, credited by `LICENSE` and the README's credits. |
| D64, D66 | A citation file exists; nothing is archived yet, and the letter goes first. The guide promises no DOI. |
| D67 | Letters in Chad's name stay out of the repository. The guide is the project's file and is not written in the first person as Chad, except for his words from D51, quoted with their date (D90). |
| D72 | Astra 6.3 at high reviews the branch. |
| D73 | A chooser only where pictures decide: this order has none. |
| D74 | Every lane can be paused and resumed without loss. |
| **D90** | **The lane runs on Opus 5.5. GitHub's issues are switched off: the lane writes the issue forms, and Chad switches issues on himself when he is ready to answer them. The guide carries three plain lines of conduct, speaks to the parent of a young contributor, quotes Chad's words of D51, and says a contribution comes under the licence of the file it changes.** |
| `AGENTS.md` §3 | Only Chad merges into `main`, and a push is his own action. |

## Read first
Read these, in this order:
- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md` (in the last, "The letter to the excavation" and "The front page and the standards audit" above all).
- `README.md`: "How it keeps to the evidence", "Make it your own" and "Credits and licences". The guide repeats nothing from them at length and links to them.
- `LICENSE` and `CITATION.cff`: what the code's licence is and how the work is cited.
- `docs/DECISIONS.md`: D6, D11, D22, D27, D46, D51, D63 to D67 and D90, whole.
- `docs/HISTORICAL_STANDARD.md`: §3 (the grades) and §4 to §6.
- `docs/STANDARDS_AUDIT.md`: its summary, for the gaps the guide must not hide.
- `docs/research/README.md`: how a research lane is run and checked.
- `docs/tasks/README.md`: what a work order is, so that the guide can say how larger work is given out, and "Pausing and resuming" for this lane.
- `checks/build.sh`: what the gate checks, so that the guide's sentence about it is true.

### What the repository holds today, as mapped on 2026-12-11
This map was made by an agent with `ls` and `grep`. It is a claim: check each point before relying on it.
- The root has no `CONTRIBUTING.md`, no code of conduct and no security file.
- `.github/` holds only `screenshots/`, with the README's eight pictures. There is no issue form and no pull request template.
- `README.md` has no section on contributing. Its sections nearest to one are "Make it your own", "Where it is going" and "What kind of thing this is".
- `AGENTS.md` is the rulebook for agents; `CLAUDE.md` and `GEMINI.md` only import it. It is written for agents working inside the project, not for a stranger.
- **GitHub's issues and discussions are switched off** on the repository (`gh repo view chadjustice25/akrotiri-thera-abyssal-garden --json hasIssuesEnabled,hasDiscussionsEnabled` gave `false` for both, read by the integrator on 2026-12-17 and again by this order's corrector the same day). On 2026-12-07 the repository had no issues and no pull requests (`HANDOFF.md`, "Before the press"). Switching issues on is Chad's own action, when he is ready to answer them (D90). The lane reads the setting again on the day it runs and records it.
- Two kinds of data in the page are not MIT (`HANDOFF.md`, "Two kinds of data in the page are not MIT"): the terrain is under the Copernicus WorldDEM-30 licence and CC BY 4.0 (EMODnet), and the town's outlines are under CC BY-SA 4.0. The wording of each notice is in the README's "Credits and licences": copy it character for character or link to it (`LESSONS.md`, work order 001).

## You may change
- `CONTRIBUTING.md`: new, at the root.
- `.github/ISSUE_TEMPLATE/`: new, the issue forms and their configuration.
- `docs/contributing/`: new, the record of this order, as a README in that folder.

Nothing else. The README is the integrator's file: Part B is delivered as text in the lane's report.

## What the lane owes
- The Result comes back in the lane's final report. The integrator pastes it into this order; the lane does not edit this file.
- A commit at every clean stopping point, staged by path, and the checkpoint file brought up to date after each finished step (D74). The lane never merges into `main` and never pushes.
- The integrator checks the branch after Astra's review; Chad merges into `main` and pushes (`AGENTS.md` §3). The closing report does not tell Chad to merge, and does not tell him which page to look at.
- A list of every sentence in the guide that states what the project is or does, each with the record it stands in (file and section, or decision number).
- The fresh agent's findings, round by round, and what was changed after each.
- Anything this order made untrue elsewhere, quoted, for the integrator to mend.

## Build
Everything below is built in `CONTRIBUTING.md` and `.github/ISSUE_TEMPLATE/`, and recorded in `docs/contributing/README.md`.

### Part A: the guide and the forms
Write `CONTRIBUTING.md`: short (about two screens), plain, no jargon left unexplained. In this order:

1. **The welcome**, in two or three sentences, with Chad's words of D51 quoted exactly and dated 2026-11-21 (D90). Say what the project is in one sentence taken from `README.md`, not rewritten. Say that no archaeologist has reviewed the work, in the README's own words.
2. **What help is wanted** in `CONTRIBUTING.md`, as four kinds:
   - a correction, with its source;
   - a claim checked against its source (how a check is done is in `docs/research/README.md`: link to it);
   - a look at the page on your own device. If work order 010 is merged into `main` when the lane runs, ask for the `#measure` reading; if it is not, ask for what the page's own **Stats** button shows, and do not mention `#measure`. The lane says in its report which it found.
   - a review of the code, the records or the guide itself.
3. **The evidence rules in at most ten lines** in `CONTRIBUTING.md`: the six historical laws of `AGENTS.md` §4 in their own words, the three grades in one line each from the standard's §3, and a link to `docs/HISTORICAL_STANDARD.md`. Each rule is written as a rule ("the project's rule is"), never as a fact about what the project has achieved (`LESSONS.md`: "A rule is not a fact"). Link to `docs/STANDARDS_AUDIT.md` as the place where the gaps are listed.
4. **How to send it** in `CONTRIBUTING.md`: by a GitHub issue, using one of the forms (D90). Say that a pull request is welcome for a correction to a document and that only Chad merges; say that a change to the page itself is talked over in an issue first, because the page is built from `source/` and must pass `checks/build.sh`. **Issues are switched off today (D90)**, so this item is written twice: (a) the text for when issues are on, as above; (b) one plain sentence for while they are off, which says only that the way to send a correction is not open yet. The guide is committed with (b), so that it is true on the day it is pushed. The lane gives (a) in its report, and the integrator puts it in when Chad has switched issues on. Neither text promises how fast an issue is answered, or by whom.
5. **What is not accepted** in `CONTRIBUTING.md`: anything about the past without a source; an invented ancient word or name (historical law 4); an image, model or sound file (engine law 2); a traced photograph or a copy of a published drawing whose rights are not clear (D6, D22); a private letter or a personal detail of anyone.
6. **Licences** in `CONTRIBUTING.md`: the code's licence from `LICENSE`; the two kinds of data that are not MIT, by link to the README's "Credits and licences"; that the project is free and not for sale (D27); and **that a contribution comes under the licence of the file it changes** (D90).
7. **For an AI agent or its operator** in `CONTRIBUTING.md`: read `AGENTS.md` first; a research report is not evidence until checked (historical law 6); say which model wrote a contribution; an agent's look at a picture is not a person's.
8. **How contributors behave**, in `CONTRIBUTING.md`: **three plain lines of conduct, in the guide itself** (D90), in the lane's words. No published code of conduct is adopted or quoted. The three lines say how people treat one another here, and nothing about what the project has done.

Write the forms in `.github/ISSUE_TEMPLATE/`:
- `correction.yml`, "A correction, with its source": what is wrong (the file, or what the page shows and where); what it should be; the source, with page number and a quotation; how far the source stands from 1628 BCE or from the season of the dig it describes (the standard's §3); who or what wrote the report (a person, or which model).
- `device-report.yml`, "What I saw on my device": an open box first ("What happened?"), so that a tester is not led (`HANDOFF.md`, "Who looked"); then the device, the browser and its version; then the reading (as in item 2). It asks for no name, no place and no personal detail.
- `config.yml`: blank issues allowed, with a link to the guide. (This is the draft's leaning, which D90 does not name; the lane writes it this way and lists it in its report as the one setting not decided by Chad.)

GitHub's form syntax is read from GitHub's own documentation on the day, with the address and date in the record (`LESSONS.md`: "A search's summary is not the maker's page"). **The forms are written although issues are switched off (D90):** they are not live, and cannot be seen working, until the branch is on GitHub and Chad has switched issues on. The record says so.

**The parent of a young contributor (D90).** The lane reads what GitHub's own terms say about a user's age, on GitHub's page, quotes it in the record with the address and the date read, and makes sure the guide's words to the parent do not contradict it.

### Part B: the README's pointer
In the lane's report, not in `README.md`: one short section for the README, a heading and at most three sentences, that points to `CONTRIBUTING.md`, with a proposal for where it sits (the leaning: before "Where it is going"). The integrator places it and may change it.

### Part C (offered): a first list of small tasks
In `docs/contributing/README.md`, and linked from `CONTRIBUTING.md` only if the list has at least three entries that pass. Each entry names the record it is drawn from and is checked to be still open on the day. None is invented. Candidates from the records, each a claim to check:
- rows of a check marked "could not be checked" because a source would not open (`HANDOFF.md` gives counts for T3b, T3d and T8: read each check for the present count);
- a reading on an iPad or a phone (`HANDOFF.md`, "A reading on the iPad and the phone");
- liberties that a reader holding Palyvou 2005 could close (`HANDOFF.md`, "A second pass on the town").
If Part C stops, Parts A and B stand without it and the guide has no task list. (The draft's first candidate, the four Neon second reports, is not offered: work order 024 compares them, and starts first, D89.)

### Chad's choices for this order (all decided, D90)
No chooser page is built (D73): none of these is decided by pictures.
- **The way in:** GitHub issues with the two forms. Issues are off today; Chad switches them on himself when he is ready to answer them (item 4).
- **Conduct:** three plain lines in the guide itself (item 8).
- **Children:** the guide speaks to the parent of a young contributor.
- **D51's words:** quoted, exactly, with their date (item 1).
- **Licence:** a contribution comes under the licence of the file it changes (item 6).

### The record
`docs/contributing/README.md`: what was written and why, each choice with its D-number, the pages read on the day with their addresses, the fresh agent's rounds, and who has read the guide (which agents, and that no person has until Chad does).

## Check
- **The fresh agent.** Before reporting, start one agent that has seen none of this work. Give it only the guide, the forms, the records, and this question: "Does any sentence say more than the records do? Does any sentence let a reader assume a person, an archaeologist or an institution did, checked or approved something?" Run it again after every round of corrections until a round comes back clean (`LESSONS.md`, the letter). Report every round.
- **A script of the lane's own** (kept in the scratchpad, described in the record): every number, name, decision number and file path in `CONTRIBUTING.md` stands in the records or exists in the repository; every relative link resolves.
- **The gate:** `checks/build.sh` still PASSes and `git status` shows `index.html` unchanged.
- **The paths:** `git diff --name-only main...HEAD` lists only paths under `owns`.

## Known gaps
- No person has read the guide until Chad does. No child, parent or archaeologist has tried to follow it.
- The forms are not seen working until the branch is on GitHub, which is Chad's push.
- Issues are switched off (2026-12-17), so the forms are not live and the guide says the way in is not open yet, until Chad switches them on (D90).
- The guide says how to send a correction; it does not yet say how fast one is answered or by whom. Nobody has promised that.
- It gives no way to contribute research through Gemini Deep Research: that runs on Chad's own plan (`AGENTS.md` §7).
- No iPad or phone has shown the forms.

## Done when
1. `CONTRIBUTING.md` exists, holds the eight items (the three lines of conduct among them), quotes D51's words exactly, carries the licence sentence of D90, gives item 4 in the form for issues switched off, and every sentence about the project stands in a named record.
2. The two forms and `config.yml` exist in `.github/ISSUE_TEMPLATE/`.
3. `docs/contributing/README.md` holds the record.
4. The fresh agent's last round is clean, or what is left is listed plainly.
5. No chooser page is built (D73). The report gives item 4's text for issues switched on, for the integrator to put in when Chad switches them on. The checkpoint file is up to date.
6. The gate PASSes, `index.html` is unchanged, and only owned paths changed.
7. The report holds Part B's text and the list the lane owes.

## Out of scope
- Any change to `README.md`, `AGENTS.md` or the page.
- Switching issues, discussions or any setting of the repository on GitHub.
- A contributor licence agreement, a funding link (D23), a release or a DOI (D64, D66).
- Any contact with the excavation (D46, D66, D67).

## Result
Built on 2026-12-30 by Lane 025 (Opus 5.6, high): the guide (`CONTRIBUTING.md`), two issue forms, four small tasks, the register of claims and the record. The record, `docs/contributing/README.md`, has the nine rounds of fresh readers and what each changed. The integrator added the records' licence (`docs/LICENSE.md`, D122), the contact (D123) and the front page's section "Helping". Chad approved the words (D124), and it was pushed at his word the same day. Issues were switched on the same day (D127).

## Review
**Astra 6.3, high, 2026-12-30.** First look: "Fix before acceptance", seven findings, all held and were mended. Second look: "Accept with small mends", three, all mended. **The integrator's check:** the gate passes, `index.html` is unchanged, only the order's paths changed besides those named above, the forms parse, and every relative link resolves (round 9's reader). The forms on GitHub could not be tested before issues were on.
