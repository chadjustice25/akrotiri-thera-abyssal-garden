# The research lanes T9 to T15 as a trial of models

Decision D93 (2026-12-18) records this trial. The lanes T9 to T15 were run by models from three makers: Google's Gemini 4 Carbon, OpenAI's Astra 6.3 and Anthropic's Claude Opus 5.5. Chad asked for each model's "efficacy, accuracy, and efficiency" to be measured, so this page keeps every lane's figures in one place. Accuracy comes from the claim-by-claim checks (law 6), in the last column.

## Where the figures come from

The figures come from the Coordinator's checkpoint, which it wrote as each run ended. The Coordinator is the Claude Code session that ran these lanes, on the branch `task/research-t9-t15`; its checkpoint is `.harness/notes/research-checkpoint.md` in that worktree. The integrator measured the size, numbered claims and distinct web addresses of each report from the committed file on 2026-12-18.

The run commands were:
- **Carbon:** `agy --model gemini-4-carbon-high --mode accept-edits --sandbox`, with commands allowed for the run, and a 90-minute timeout.
- **Astra 6.3:** `codex --search exec -m gpt-6.3-astra -c model_reasoning_effort=high -s workspace-write`.
- **Claude Opus 5.5:** a research agent started by the Coordinator through Claude Code's Agent tool.

## The lanes

| Lane | Model | Runs | Wall time | Usage | Report | Numbered claims | Distinct addresses | Whole? | Check (law 6) |
|---|---|---|---|---|---|---|---|---|---|
| T9a (topics A and B) | Gemini 4 Carbon, high | 4 | about 3 h across 4 runs | about 42% of a week's Gemini allowance, several five-hour windows | 33,432 B | 30 (1–30) | 27 | No: topics C to G, the summary and the SAVED line are missing | 30 checked: 6 wrong |
| T9b (topics C to G), first try | Gemini 4 Carbon, high | 1 | 33 min | the rest of the week's allowance | 2.4 KB skeleton, not kept | 0 | 0 | No | none |
| T9b (topics C to G) | Claude Opus 5.5 agent | 1 | 29.9 min | 352,334 tokens, 129 tool uses | 102,452 B | 45 (101–145) | 48 | Yes | 45 checked: 2 wrong, 1 regraded, 1 could not check; one possible total eclipse missed, found by Astra |
| T10 | OpenAI Astra 6.3, high | 3 turns, one thread | 89 min | turns 1 and 2 left no totals; turn 3 alone used 23.4 M input tokens (22.4 M cached), 59.9 k output and 7.7 k reasoning | 71,980 B | 100 | 51 | Yes, after a network drop and an OpenAI limit stop | 59 checked: 0 wrong, 1 regraded; 41 could not be checked (paywalls, sites refusing robots) |
| T11 | Claude Opus 5.5 agent | 1 | 23.1 min | 247,821 tokens, 148 tool uses | 45,760 B | 55 | 27 | Yes | 55 checked: 7 regraded, 11 wording corrections |
| T12 | Claude Opus 5.5 agent | 1 | 19.5 min | 206,506 tokens, 86 tool uses | 45,883 B | 58 | 16 | Yes | 58 checked: 2 wrong in part, 5 regraded |
| T13 | Claude Opus 5.5 agent | 1 | 23.9 min | 265,612 tokens, 112 tool uses | 59,577 B | 89 | 25 | Yes | 88 checked: 1 wrong, 8 regraded, 1 could not check |
| T14 | Claude Opus 5.5 agent | 1 | 31.1 min | 269,700 tokens, 147 tool uses | 47,881 B | 59 | 22 | Yes | 56 checked: 3 wrong, 2 regraded, 3 could not check |
| T15 (public copy) | Claude Opus 5.5 agent | 1 | 24.9 min | 273,518 tokens, 103 tool uses | 49,568 B public copy, about 68 KB whole | 81, of which 23–60, 71 and 78–81 are withheld (D94) | 13 in the public copy, 56 in the whole report | Yes | 38 checked: 0 wrong, 2 regraded; 43 withheld |

## What each model's runs showed

- **Carbon.**
  - Run headless, `agy` refused every command until they were allowed for the run.
  - The agent held its whole report until the end, so runs that hit the limit (run 3) or the timeout (run 4) left nothing on disk until it was asked to write section by section.
  - In run 4 it wrote topics A and B in its first 21 minutes and nothing in the 69 minutes after.
  - Half of one lane took most of a week's Gemini allowance.
- **Astra 6.3.**
  - Its first run ended on a network drop after 52 minutes, with a partial file.
  - Its resume hit OpenAI's usage limit.
  - A third turn on the same thread, after the limit reset, finished a whole report: the longest of the trial by claims and addresses.
  - Its token totals are complete only for the last turn.
- **Claude Opus 5.5.**
  - Six agents finished in 20 to 31 minutes each, at 207 k to 352 k tokens, each on its first run.
  - Two ran a read-only `git status` they were told not to run.
  - Pages that Claude Code's auto mode refused were reported, not worked around.
  - The T9b and T13 agents computed some claims themselves, such as eclipses and positions, so the checks must test those computations.

## Why the lanes can't be compared directly

- **The lanes differ.** Each lane is a different topic, and only T9 was attempted by two models, so the trial compares makers across different questions, not on the same one.
- **Usage isn't counted the same way:** Gemini's is a share of an allowance; Astra's and Claude's are tokens, counted differently by each tool. Astra's input count includes cached tokens.
- **Wall time includes waiting:** network drops and limit stops are part of it.
- **Accuracy is unknown so far.** Until the checks are in, nothing here says which model was right more often.
- **Who checks:** Claude agents check every lane, including the five that Claude wrote.

## The second checks by another maker (Astra 6.3, 2026-12-19)

Astra 6.3 (`gpt-6.3-astra`, effort high, `codex --search exec`, run by the integrator, one at a time, after OpenAI reset its allowance) re-checked every fifth row of the Claude checks of the Claude-written reports, and every fifth row of Lane 024's four comparisons. Counts are Astra's own; each disagreement is being ruled on against its source before anything changes.

| What it re-checked | Wall time | Tokens (input, of which cached; output) | Web searches | Rows | Agree | Disagree | Could not open |
|---|---|---|---|---|---|---|---|
| Lane 024's four comparisons | 14.6 min | 7.15 M (7.00 M); 28.5 k | 167 | 73 | 53 | 20 | 0 |
| T9b's check | 8.0 min | 4.32 M (4.22 M); 14.7 k | 83 | 9 | 5 | 4 | 0 |
| T11's check | 3.6 min | 1.57 M (1.49 M); 6.9 k | 28 | 11 | 6 | 5 | 0 |
| T12's check | 3.4 min | 1.12 M (1.06 M); 6.2 k | 25 | 11 | 7 | 2 | 2 |
| T13's check | 4.9 min | 1.73 M (1.65 M); 9.1 k | 61 | 17 | 13 | 4 | 0 |
| T14's check | 4.0 min | 1.43 M (1.36 M); 7.7 k | 36 | 11 | 7 | 3 | 1 |
| T15's check | 4.2 min | 1.18 M (1.13 M); 4.8 k | 17 | 7 | 6 | 1 | 0 |

Astra opened some sources through copies the project does not use: a pirate ebook site and uploads of published works on Scribd. The rulings use lawful copies only, and a finding that rests only on such a copy waits for a lawful one.

## How to read the check column

The counts are the Claude checks' own, as corrected on 2026-12-19 after Astra 6.3's re-check of the Claude-written lanes (T9b, T11 to T15) and the rulings on it. T9a and T10 were written by other makers and checked by Claude, so they had a check from another maker already and no Astra re-check. No check found a made-up source. "Wrong" counts claims the source contradicts; "regraded" counts claims whose source holds but whose grade was too high, most often evidence from Crete, Kea or a later writer taken as Thera's. The lanes ask different questions, so these rates do not rank the models.
