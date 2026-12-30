# For contributors: small tasks, and the record of the guide

The guide is [`CONTRIBUTING.md`](../../CONTRIBUTING.md). This page has two parts: a short list of things that need doing, and the record of how the guide was written.

## Small tasks

Read again in the project's records on 2026-12-30; each was still open that day. A code such as `T2#71` means report T2, claim 71: the report and its check are in [`docs/research/`](../research/README.md). Use only a copy of a book that you have bought, borrowed or been given access to: the project does not use pirate copies. "The book does not say" and "the claim is wrong" are both good answers. Whoever wrote a claim does not check it.

### 1. If you can borrow a book: Palyvou 2005

Clairy Palyvou, *Akrotiri Thera: An Architecture of Affluence 3,500 Years Old* (INSTAP Academic Press, 2005). The project has not read it; Chad has asked his library for it. It would answer:

- **Page 128:** how thick was the packed earth of a roof? One article quotes the book as about 0.20 m. The excavator gives 10–15 cm (`T2#71`, [the check](../research/verification/T2.md)). The houses here are drawn with 0.2 m.
- **Pages 26–29:** does a typical house cover 96–187 square metres? (`T2#6`, [the check](../research/verification/T2.md))
- **Page 38, pages 31–33 and pages 98–100:** the Square of the Benches, the widths of two streets, and the stair of the South House (`T10#66`, `#67` and `#68`, [the check](../research/verification/T10.md)).
- **Anywhere in it:** were the outsides of the rubble walls plastered? No source the project has opened says (liberty A-L2 in [the standard](../HISTORICAL_STANDARD.md), and decision D118 in [the decisions](../DECISIONS.md)).

### 2. If you can read a journal behind a paywall: Asouti 2003

E. Asouti, "Wood charcoal from Santorini (Thera): new evidence for climate, vegetation and timber imports in the Aegean Bronze Age", *Antiquity* 77 (297), pages 471–484. Only its summary could be read here. Which trees and shrubs does it find at Akrotiri just before the eruption, and in what shares? The report's figures for olive, pine, cypress or juniper, oak and shrubs are `T3b#19`, `#20` and `#23`, all marked "could not check" in [the check](../research/verification/T3b.md).

### 3. If you read Greek: the excavation's yearly reports

Nine claims about the dig in 1976 to 1990 rest on the yearly reports in *Το Έργον* for 1976, 1978, 1980–1983, 1986, 1987 and 1990. The checker did not open those nine years. The claims are `T8#75`, `#79` to `#83`, `#86`, `#87` and `#89`. Each stands with a link to its report in [the research report](../research/claude/T8_Claude.md), and [the check](../research/verification/T8.md) (§7) lists them as not checked.

### 4. If you have a computer, a tablet or a phone

The page's own readings of its speed on record come from one Mac, one iPad and one iPhone ([`docs/measure/README.md`](../measure/README.md), §1 and §12 to §15). A Windows computer, an Android phone, or another tablet would tell us something new. [The guide](../../CONTRIBUTING.md#what-help-is-wanted) says how to take a reading.

---

## The record of the guide

Written on 2026-12-30 by Lane 025 (Claude Opus 5.6, effort high), under work order [`025-a-guide-for-contributors.md`](../tasks/025-a-guide-for-contributors.md).

### What was written, and why it is as it is

| Part | Choice | From |
|---|---|---|
| The welcome | Chad's words of 2026-11-21, quoted exactly | D51, D90 |
| The project in one line | The README's opening line, not rewritten (it is two sentences) | the order, Part A 1 |
| Parents | The guide speaks to the parent, not to the child | D90 |
| A reading on a device | `#measure` is in the published page (`main` at `f2dd49f`), so the guide asks for it and not for the **Stats** button | the order, Part A 2 |
| The evidence rules | `AGENTS.md` §4, in its words. Rules 3 to 6 are shortened or have a word explained. The grades are the standard's §3, shortened; "Late Cycladic I" is kept because older finds from Thera are not grade A | the order, Part A 3 |
| How to send it | One sentence: the way in is not open yet. GitHub's issues are off | D90 |
| Licences | A contribution comes under the licence of the file it changes. The guide names three kinds of data under other terms, where the order named two: the star data came with work order 011 | D90, D27, `README.md` |
| Conduct | Three lines in the lane's own words; no published code is adopted or quoted | D90 |
| The forms | A correction and a device report | D90 |
| Blank issues allowed | **Not decided by Chad:** the order's leaning, in `config.yml` | the order, Part A |
| No labels on the forms | GitHub ignores a label the repository does not have, and which labels to have is Chad's | GitHub's page on form syntax, below |

Every sentence of the guide that says what the project is or does is listed with its record in [`claims.md`](claims.md).

### Pages read on the day

All read on 2026-12-30, from GitHub's own documentation.

- [Syntax for issue forms](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms) and [Syntax for GitHub's form schema](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-githubs-form-schema). Both say they are "currently in public preview and subject to change".
- [Configuring issue templates for your repository](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/configuring-issue-templates-for-your-repository): `blank_issues_enabled` and `contact_links`.
- [Setting guidelines for repository contributors](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors): GitHub links to `CONTRIBUTING.md` when someone opens an issue or a pull request.
- [GitHub Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service). On age (B.3): "You must be age 13 or older." "GitHub does not target our Service to children under 13, and we do not permit any Users under 13 on our Service." "If you are a resident of a country outside the United States, your country’s minimum age may be older". On licences (D.6): "Whenever you add Content to a repository containing notice of a license, you license that Content under the same terms".

The repository's settings, read the same day with `gh`: issues off, discussions off, **pull requests on**, wiki on. So a pull request can be opened today, although the guide says the way in is not open.

### What was run

On a Mac, in a fresh clone of the public repository: `npm ci`, `npm run check` (PASS) and `npm run build` (the same `index.html`, byte for byte). The guide itself gives a newcomer no command to run. Its one instruction, the `#measure` reading, was not run by this lane: the steps and the button's words were read in `source/src/measure.js`, `source/template.html` and `docs/measure/README.md`.

The forms parse as YAML and use only keys that GitHub's pages list. **Nobody has seen them working:** they are not live until the branch is on GitHub's `main` and Chad has switched issues on.

### Who has read the guide

_The rounds of the fresh agent are still to be written here._

**No person has read it until Chad does.** No child, parent or archaeologist has tried to follow it.
