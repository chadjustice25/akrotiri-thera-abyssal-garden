# The record of the contributors' guide

This page is about how [`CONTRIBUTING.md`](../../CONTRIBUTING.md) was written. **If you came to help, read the guide, then the [small tasks](small-tasks.md).**

Written on 2026-12-30 by Lane 025 (Claude Opus 5.6, effort high), under work order [`025-a-guide-for-contributors.md`](../tasks/025-a-guide-for-contributors.md).

## What was written, and why it is as it is

| Part | Choice | From |
|---|---|---|
| The welcome | Chad's words of 2026-11-21, quoted exactly | D51, D90 |
| The project in one line | The README's opening line, not rewritten (it is two sentences) | the order, Part A 1 |
| Parents | The guide speaks to the parent, not to the child | D90 |
| A reading on a device | `#measure` is in the published page (`main` at `f2dd49f`), so the guide asks for it and not for the **Stats** button | the order, Part A 2 |
| The evidence rules | `AGENTS.md` §4, in its words. Rules 3 to 6 are shortened or have a word explained. The grades are the standard's §3, shortened; "Late Cycladic I" is kept because older finds from Thera are not grade A | the order, Part A 3 |
| How to send it | One sentence: the way in is not open yet. GitHub's issues are off | D90 |
| The small tasks | A page of their own, [`small-tasks.md`](small-tasks.md), not in this file as the order had it: the fresh agent found that a newcomer ran straight on into this record | the order, Part C; round 1 below |
| Licences | A contribution comes under the licence of the file it changes. The guide names three kinds of data under other terms, where the order named two: the star data came with work order 011 | D90, D27, `README.md` |
| Conduct | Three lines in the lane's own words; no published code is adopted or quoted | D90 |
| The forms | A correction and a device report | D90 |
| Blank issues allowed | **Not decided by Chad:** the order's leaning, in `config.yml` | the order, Part A |
| No labels on the forms | GitHub ignores a label the repository does not have, and which labels to have is Chad's | GitHub's page on form syntax, below |

Every sentence of the guide that says what the project is or does is listed with its record in [`claims.md`](claims.md).

## Pages read on the day

All read on 2026-12-30, from GitHub's own documentation.

- [Syntax for issue forms](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms) and [Syntax for GitHub's form schema](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-githubs-form-schema). Both say they are "currently in public preview and subject to change".
- [Configuring issue templates for your repository](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/configuring-issue-templates-for-your-repository): `blank_issues_enabled` and `contact_links`.
- [Setting guidelines for repository contributors](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors): GitHub links to `CONTRIBUTING.md` when someone opens an issue or a pull request.
- [GitHub Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service). On age (B.3): "You must be age 13 or older." "GitHub does not target our Service to children under 13, and we do not permit any Users under 13 on our Service." "If you are a resident of a country outside the United States, your country’s minimum age may be older". On licences (D.6): "Whenever you add Content to a repository containing notice of a license, you license that Content under the same terms".

The repository's settings, read the same day with `gh`: issues off, discussions off, **pull requests on**, wiki on. So a pull request can be opened today, although the guide says the way in is not open.

## What was run

On a Mac, in a fresh clone of the public repository: `npm ci`, `npm run check` (PASS) and `npm run build` (the same `index.html`, byte for byte). The guide itself gives a newcomer no command to run. Its one instruction, the `#measure` reading, was not run by this lane: the steps and the button's words were read in `source/src/measure.js`, `source/template.html` and `docs/measure/README.md`.

The forms parse as YAML and use only keys that GitHub's pages list. **Nobody has seen them working:** they are not live until the branch is on GitHub's `main` and Chad has switched issues on.

## Who has read the guide

Each round is a new Claude agent that had seen none of the work. It got a copy of the repository without the order and without `claims.md`, and two questions: does any sentence say more than the records do, or let a reader assume that a person, an archaeologist or an institution did, checked or approved something? And can a parent, an archaeologist and someone who runs an AI agent follow it? It worked from the files only: it opened neither the page nor GitHub.

**Round 1: six must-fix points and eight smaller ones.** No sentence implied that an archaeologist or an institution had a part. What was changed:

| It found | What was done |
|---|---|
| "The project has not read" Palyvou 2005, although report T10 quotes it from a website | The task now says so |
| "AI agents wrote the code", with no word of the engine's maker | Noniv and Abyssal Garden are named |
| The guide asked for Chrome, an iPad or an iPhone, and the tasks for an Android phone | The guide says what the page is known to open on, and that anything else is worth trying |
| No form fits a claim that proves right, or that a book does not mention | The tasks and the correction form send those to a blank issue |
| Someone who sees a mistake and has no source had no way to say so | The guide says that a question needs no source |
| The link on how to check a claim led to instructions for an AI session | Three plain steps stand at the head of the small tasks |
| "Not open yet" spoke of corrections only | It covers anything else on the page |
| 1628 BCE stood without its chronology; a wrong claim number (`T2#71` for `T2#70`); the street widths were not given; `AGENTS.md` was not explained to an outsider; the account name that shows was not mentioned; a minute and a half was short of the 100 seconds measured; the tasks ran on into this record | Each mended |

**Round 2: four must-fix points and seven smaller ones.** What was changed:

| It found | What was done |
|---|---|
| "Known to open in Chrome or Edge on a computer": the records show Chrome on one Mac, and none show Edge | The guide says what the page was measured on |
| The quotation of Palyvou's page 128 hid that the article prints "o,2o cm", and that both claims speak of floors as well as roofs | Both are in the task |
| "The checker" let a reader think of a person | It says "the AI agent that checked" |
| The copy of the book that T10 used was not called what it appears to be | The task says that it does not appear to have the publisher's leave |
| The record for the 0.2 m roof was the wrong one; three reports were not linked; a blank issue was not explained; the audit was not called the project's own; the form had no place for a grade; the guide did not say whether changes to the page are wanted | Each mended |
| "Round 1 below" was not there | Nothing: the rounds had been taken out of the agent's copy |

**Round 3: one must-fix point and seven smaller ones.** What was changed:

| It found | What was done |
|---|---|
| "Anything about the past without a source" is refused, but D51 also allows a recorded liberty | The guide allows both |
| "Read again" did not say by whom; "Only Chad merges", where an agent sometimes runs the merge at his word; "the one that rests on radiocarbon", where a later radiocarbon reading exists too; "Confirmed" in the check of T2 could look like a finished task; the charcoal comes from one shaft; how to find a claim's row; a plan has no words to quote | Each mended |

**Round 4: no must-fix point; seven smaller ones.** Six were mended in a word or a clause: "earth render" and not "plastered"; the README "names" the other terms; a grade for things known only from another place's art; Chad "is asking" his library; the form's opening names a source that does not say; the agents' rules are "written for agents". One is left for Chad: whether the guide should say that pull requests, too, are not wanted yet. No fresh agent has read the text since these six changes.

**The review by another maker's model** (OpenAI's Astra 6.3, high, 2026-12-30): "Fix before acceptance", seven findings. The integrator checked each against the files, found that all held, and mended them the same day:

| It found | What was done |
|---|---|
| The device form asked for a picture before it warned that everything is public; a picture is public as soon as it is added; the page's reading describes the device | The warning stands first, says so, asks for a cropped picture and speaks to children; the lines about the device may be left out. The correction form asks where in the reconstruction, not "where you were" |
| `claims.md` left out several permissions and refusals | They are there with their records, and the two that are only proposals say so |
| "Nobody can read it yet" said more than "undeciphered"; "nothing is merged" said more than "into `main`" | Both cut back |
| "Not open yet" did not fit pull requests, which are switched on | The guide says that the project takes nothing in yet by either way. Chad agreed (D122) |
| The tasks led to reports that link to copies that look unlicensed | The tasks warn of them and give the book's ISBN and the article's DOI. (The publisher's address that the review gave does not open) |
| The licence line said nothing of mixed files, or of the right to give what is sent | One sentence each, and the star data's non-commercial terms |
| Nobody had read the text after round 4's changes | Round 5, below |

**Round 5 (a fresh Claude Opus 5.6 agent, after those mends): four must-fix points and nine smaller ones.** No sentence implied that an archaeologist or an institution had a part. What was changed:

| It found | What was done |
|---|---|
| A blank issue carries no privacy warning | The guide warns everyone under "How to send it", and the tasks point there |
| "Not for sale" beside the MIT License could mislead a parent | The guide says that the licence lets anyone sell the code |
| No licence is stated for the written records or for words in an issue | Chad chose CC BY 4.0 for the records the same day (D122) |
| "Some of the older reports" left out T10, which task 1 links | T10 is named |
| The closed door stood after every invitation; the example gave no figure to check; a child was never spoken to; an agent was not told to ask its person first; the forms were strict on names, short on ages and silent on the date in the reading | Each mended |
| There is no private way to report bad conduct, or to have a child's details removed | The guide names Chad's own address (D123) |

**Round 6 (another fresh agent): one must-fix point and four smaller ones, all mended.** A pull request publishes the name and email address set in the sender's git program, and nothing said so. The correction form's warning was shorter than the guide's; the line beside blank issues had none; the reading gives the size the page is drawn at and not the screen's; the star data may be used commercially with ESA's permission. The next round waited for Chad's decisions, because they change the text.

**Round 7 (another fresh agent, after D122): two must-fix points and five smaller ones, all mended.** The licence lines called all the code MIT, and parts of the sky's code are ERFA's; the tasks said that the links to doubtful copies were gone, and some were still there (four more books were unlinked, and the sentence now says that a few may remain). The guide says that pushing to a public copy already publishes a name and an address, and that a picture is public at once; an agent leaves out its person's address and its session links; the README's pictures have no stated licence, and `docs/LICENSE.md` says so. No fresh agent has read the text since.

**Round 8 (another fresh agent, after Chad's approval): one must-fix point and two smaller ones, all mended.** Task 1 said that no source opened says whether walls were plastered outside; the project's own claim `T4#72` has plastered façades at Xeste 3 (the integrator read the article again: p. 17). The correction form did not say that words sent may be reused. The licence page left out `tools/plants/NOTES.md`. Chad approved the two new sentences the same day: "Yes, to both new wording."

**Astra's second, short look (2026-12-30): "Accept with small mends".** It found its seven points substantially addressed, and three left, all mended: the reuse sentence covered words that a sender only quotes, which are not the sender's to give; `claims.md` lacked two statements about what GitHub makes public; and the text had not been read afresh after round 8's changes.

**Round 9 (another fresh agent, after those mends): no must-fix point; three smaller ones, all mended.** The licence page's line on quotations left no room for a contributor's own words; the device form did not say that words may be reused, and did not name age, school and address. It opened the publisher's copy of the Fournier article and found the quotation true, and all 132 relative links led somewhere. No fresh agent has read the text since these three. Chad approved the five changed sentences of these two rounds the same day: "yes", to a list of all five.

**Chad read all of it on 2026-12-30 and approved the words (D124),** with three passages in Chad's own wording: the rule for an agent that describes or evaluates a picture, why "I was wrong" is welcome, and the front page's line on who makes this. No child, parent or archaeologist has tried to follow it.

**Issues were switched on at Chad's word on 2026-12-30 (D127).** The guide's "Not open yet" became "Open for issues", in words he approved, and the two smaller lines that said so came out of the guide and the tasks.
