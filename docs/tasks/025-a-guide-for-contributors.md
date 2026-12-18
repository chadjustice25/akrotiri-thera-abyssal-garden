# 025-a-guide-for-contributors: a way in for people and agents who want to help, inside the evidence rules
**Status:** open · **Branch:** `task/025-a-guide-for-contributors`

Written on 2026-12-11 as a draft that neither the integrator nor Chad has read. It was written by a session Chad asked for the next work orders, from the records and from a short reading of the repository made that day. The integrator numbers its open questions (called "O-new" here) and may change anything in it before a lane starts.

It is a documents order: it changes no byte of the page, and it owns no path another draft order owns, so it can run beside any of them. It runs as **Lane 025** on Claude Fable 5.2 at effort high (D14), and its branch is reviewed by another maker's model, Astra 6.2 at high, before the integrator checks it (the practice of D68; unghost's `ROUTING.md` §4).

```harness-spec
{
 "spec_version": 1,
 "id": "025-a-guide-for-contributors",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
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
1. a child with a parent;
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
| D67 | Letters in Chad's name stay out of the repository. The guide is the project's file and is not written in the first person as Chad, except for his words from D51, quoted with their date **(leaning: quoted; O-new 4)**. |
| `AGENTS.md` §3 | Only Chad merges into `main`, and a push is his own action. |

Not decided, and so a leaning in this order: how a contribution is sent (O-new 1), a code of conduct (O-new 2), and whether the guide speaks to children directly (O-new 3).

## Read first
Read these, in this order:
- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md` (in the last, "The letter to the excavation" and "The front page and the standards audit" above all).
- `README.md`: "How it keeps to the evidence", "Make it your own" and "Credits and licences". The guide repeats nothing from them at length and links to them.
- `LICENSE` and `CITATION.cff`: what the code's licence is and how the work is cited.
- `docs/DECISIONS.md`: D6, D11, D22, D27, D46, D51 and D63 to D67, whole.
- `docs/HISTORICAL_STANDARD.md`: §3 (the grades) and §4 to §6.
- `docs/STANDARDS_AUDIT.md`: its summary, for the gaps the guide must not hide.
- `docs/research/README.md`: how a research lane is run and checked.
- `docs/tasks/README.md`: what a work order is, so that the guide can say how larger work is given out.
- `checks/build.sh`: what the gate checks, so that the guide's sentence about it is true.

### What the repository holds today, as mapped on 2026-12-11
This map was made by an agent with `ls` and `grep`. It is a claim: check each point before relying on it.
- The root has no `CONTRIBUTING.md`, no code of conduct and no security file.
- `.github/` holds only `screenshots/`, with the README's eight pictures. There is no issue form and no pull request template.
- `README.md` has no section on contributing. Its sections nearest to one are "Make it your own", "Where it is going" and "What kind of thing this is".
- `AGENTS.md` is the rulebook for agents; `CLAUDE.md` and `GEMINI.md` only import it. It is written for agents working inside the project, not for a stranger.
- Whether GitHub's issues are switched on for the repository was **not read**. On 2026-12-07 the repository had no issues and no pull requests (`HANDOFF.md`, "Before the press"). The integrator can read the setting with `gh repo view chadjustice25/akrotiri-thera-abyssal-garden --json hasIssuesEnabled`. Switching it is Chad's own action.
- Two kinds of data in the page are not MIT (`HANDOFF.md`, "Two kinds of data in the page are not MIT"): the terrain is under the Copernicus WorldDEM-30 licence and CC BY 4.0 (EMODnet), and the town's outlines are under CC BY-SA 4.0. The wording of each notice is in the README's "Credits and licences": copy it character for character or link to it (`LESSONS.md`, work order 001).

## You may change
- `CONTRIBUTING.md`: new, at the root.
- `.github/ISSUE_TEMPLATE/`: new, the issue forms and their configuration.
- `docs/contributing/`: new, the record of this order, as a README in that folder.

Nothing else. The README is the integrator's file: Part B is delivered as text in the lane's report.

## What the lane owes
- The Result comes back in the lane's final report. The integrator pastes it into this order; the lane does not edit this file.
- The integrator merges and Chad publishes. The closing report does not tell Chad to merge, and does not tell him which page to look at.
- A list of every sentence in the guide that states what the project is or does, each with the record it stands in (file and section, or decision number).
- The fresh agent's findings, round by round, and what was changed after each.
- Anything this order made untrue elsewhere, quoted, for the integrator to mend.

## Build
Everything below is built in `CONTRIBUTING.md` and `.github/ISSUE_TEMPLATE/`, and recorded in `docs/contributing/README.md`.

### Part A: the guide and the forms
Write `CONTRIBUTING.md`: short (about two screens), plain, no jargon left unexplained. In this order:

1. **The welcome**, in two or three sentences, with D51's words quoted and dated (O-new 4). Say what the project is in one sentence taken from `README.md`, not rewritten. Say that no archaeologist has reviewed the work, in the README's own words.
2. **What help is wanted** in `CONTRIBUTING.md`, as four kinds:
   - a correction, with its source;
   - a claim checked against its source (how a check is done is in `docs/research/README.md`: link to it);
   - a look at the page on your own device. If work order 010 is merged into `main` when the lane runs, ask for the `#measure` reading; if it is not, ask for what the page's own **Stats** button shows, and do not mention `#measure`. The lane says in its report which it found.
   - a review of the code, the records or the guide itself.
3. **The evidence rules in at most ten lines** in `CONTRIBUTING.md`: the six historical laws of `AGENTS.md` §4 in their own words, the three grades in one line each from the standard's §3, and a link to `docs/HISTORICAL_STANDARD.md`. Each rule is written as a rule ("the project's rule is"), never as a fact about what the project has achieved (`LESSONS.md`: "A rule is not a fact"). Link to `docs/STANDARDS_AUDIT.md` as the place where the gaps are listed.
4. **How to send it** in `CONTRIBUTING.md`: by a GitHub issue, using one of the forms **(leaning; O-new 1)**. Say that a pull request is welcome for a correction to a document and that only Chad merges; say that a change to the page itself is talked over in an issue first, because the page is built from `source/` and must pass `checks/build.sh`.
5. **What is not accepted** in `CONTRIBUTING.md`: anything about the past without a source; an invented ancient word or name (historical law 4); an image, model or sound file (engine law 2); a traced photograph or a copy of a published drawing whose rights are not clear (D6, D22); a private letter or a personal detail of anyone.
6. **Licences** in `CONTRIBUTING.md`: the code's licence from `LICENSE`; the two kinds of data that are not MIT, by link to the README's "Credits and licences"; that the project is free and not for sale (D27). What licence a contributor's own text or code comes under is **not decided**: write the leaning ("what you send is offered under the licence of the file it changes") as a question for Chad on the chooser, and leave the sentence out of the guide until he answers.
7. **For an AI agent or its operator** in `CONTRIBUTING.md`: read `AGENTS.md` first; a research report is not evidence until checked (historical law 6); say which model wrote a contribution; an agent's look at a picture is not a person's.

Write the forms in `.github/ISSUE_TEMPLATE/`:
- `correction.yml`, "A correction, with its source": what is wrong (the file, or what the page shows and where); what it should be; the source, with page number and a quotation; how far the source stands from 1628 BCE or from the season of the dig it describes (the standard's §3); who or what wrote the report (a person, or which model).
- `device-report.yml`, "What I saw on my device": an open box first ("What happened?"), so that a tester is not led (`HANDOFF.md`, "Who looked"); then the device, the browser and its version; then the reading (as in item 2). It asks for no name, no place and no personal detail.
- `config.yml`: blank issues allowed or not is Chad's (the leaning is allowed), with a link to the guide.

GitHub's form syntax is read from GitHub's own documentation on the day, with the address and date in the record (`LESSONS.md`: "A search's summary is not the maker's page"). The forms cannot be seen working until the branch is on GitHub: say so.

**If issues turn out to be switched off and Chad does not switch them on:** the forms are still written, the guide's item 4 names the way in that he chose, and the record says the forms are not live.

### Part B: the README's pointer
In the lane's report, not in `README.md`: one short section for the README, a heading and at most three sentences, that points to `CONTRIBUTING.md`, with a proposal for where it sits (the leaning: before "Where it is going"). The integrator places it and may change it.

### Part C (offered): a first list of small tasks
In `docs/contributing/README.md`, and linked from `CONTRIBUTING.md` only if the list has at least three entries that pass. Each entry names the record it is drawn from and is checked to be still open on the day. None is invented. Candidates from the records, each a claim to check:
- the four second reports from Gemini Neon that nobody has compared with the adopted record (`HANDOFF.md`, "Six Neon reports were found"), on the model of `docs/research/verification/X1_Neon.md`;
- rows of a check marked "could not be checked" because a source would not open (`HANDOFF.md` gives counts for T3b, T3d and T8: read each check for the present count);
- a reading on an iPad or a phone (`HANDOFF.md`, "A reading on the iPad and the phone");
- liberties that a reader holding Palyvou 2005 could close (`HANDOFF.md`, "A second pass on the town").
If Part C stops, Parts A and B stand without it and the guide has no task list.

### Choices for Chad: one small chooser, not a gallery
One page, with a pick button on each option and a note box, whose answer a session can read. Build the guide to the leanings, and write each other option's sentences too, so that whichever he picks is ready and has been through the fresh agent's check.
- **O-new 1, the way in:** (a) GitHub issues with the two forms **(leaning)**; (b) GitHub Discussions; (c) no public way in yet, the guide says how to fork and that corrections are welcome later.
- **O-new 2, a code of conduct:** (a) three plain lines in the guide itself **(leaning)**; (b) a published code adopted whole (the lane names one, reads its licence on its maker's page and quotes it); (c) none.
- **O-new 3, children:** (a) the guide speaks to the parent, "a child with a parent" **(leaning)**; (b) a short part speaks to the child directly. The lane reads what GitHub's own terms say about a user's age, quotes it with the date read, and puts it beside both options.
- **O-new 4:** whether Chad's words from D51 are quoted in the guide.
- **O-new 5:** the licence sentence of item 6.

### The record
`docs/contributing/README.md`: what was written and why, each choice and its options, the pages read on the day with their addresses, the fresh agent's rounds, and who has read the guide (which agents, and that no person has until Chad does).

## Check
- **The fresh agent.** Before reporting, start one agent that has seen none of this work. Give it only the guide, the forms, the records, and this question: "Does any sentence say more than the records do? Does any sentence let a reader assume a person, an archaeologist or an institution did, checked or approved something?" Run it again after every round of corrections until a round comes back clean (`LESSONS.md`, the letter). Report every round.
- **A script of the lane's own** (kept in the scratchpad, described in the record): every number, name, decision number and file path in `CONTRIBUTING.md` stands in the records or exists in the repository; every relative link resolves.
- **The gate:** `checks/build.sh` still PASSes and `git status` shows `index.html` unchanged.
- **The paths:** `git diff --name-only main...HEAD` lists only paths under `owns`.

## Known gaps
- No person has read the guide until Chad does. No child, parent or archaeologist has tried to follow it.
- The forms are not seen working until the branch is on GitHub, which is Chad's push.
- Whether issues are switched on was not read when this order was written.
- The guide says how to send a correction; it does not yet say how fast one is answered or by whom. Nobody has promised that.
- It gives no way to contribute research through Gemini Deep Research: that runs on Chad's own plan (`AGENTS.md` §7).
- No iPad or phone has shown the forms.

## Done when
1. `CONTRIBUTING.md` exists, holds the seven items, and every sentence about the project stands in a named record.
2. The two forms and `config.yml` exist in `.github/ISSUE_TEMPLATE/`.
3. `docs/contributing/README.md` holds the record.
4. The fresh agent's last round is clean, or what is left is listed plainly.
5. The chooser is published, private, with every option written out.
6. The gate PASSes, `index.html` is unchanged, and only owned paths changed.
7. The report holds Part B's text and the list the lane owes.

## Out of scope
- Any change to `README.md`, `AGENTS.md` or the page.
- Switching issues, discussions or any setting of the repository on GitHub.
- A contributor licence agreement, a funding link (D23), a release or a DOI (D64, D66).
- Any contact with the excavation (D46, D66, D67).

## Result
_(The lane's final report is pasted here by the integrator.)_

## Review
_(The reviewer's findings and the integrator's check go here.)_
