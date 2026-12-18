# The research lanes T9 to T15 as a trial of models

Decision D93 (2026-12-18) records this trial. The lanes T9 to T15 were run by models from three makers: Google's Gemini 4 Carbon, OpenAI's Astra 6.3 and Anthropic's Claude Opus 5.5. Chad asked for each model's "efficacy, accuracy, and efficiency" to be measured, so this page keeps every lane's figures in one place. Accuracy comes from the claim-by-claim checks (law 6), which are still running, so that column is empty until they are in.

## Where the figures come from

The figures come from the Coordinator's checkpoint, which it wrote as each run ended. The Coordinator is the Claude Code session that ran these lanes, on the branch `task/research-t9-t15`; its checkpoint is `.harness/notes/research-checkpoint.md` in that worktree. The integrator measured the size, numbered claims and distinct web addresses of each report from the committed file on 2026-12-18.

The run commands were:
- **Carbon:** `agy --model gemini-4-carbon-high --mode accept-edits --sandbox`, with commands allowed for the run, and a 90-minute timeout.
- **Astra 6.3:** `codex --search exec -m gpt-6.3-astra -c model_reasoning_effort=high -s workspace-write`.
- **Claude Opus 5.5:** a research agent started by the Coordinator through Claude Code's Agent tool.

## The lanes

| Lane | Model | Runs | Wall time | Usage | Report | Numbered claims | Distinct addresses | Whole? | Check (law 6) |
|---|---|---|---|---|---|---|---|---|---|
| T9a (topics A and B) | Gemini 4 Carbon, high | 4 | about 3 h across 4 runs | about 42% of a week's Gemini allowance, several five-hour windows | 33,432 B | 30 (1–30) | 27 | No: topics C to G, the summary and the SAVED line are missing | pending |
| T9b (topics C to G), first try | Gemini 4 Carbon, high | 1 | 33 min | the rest of the week's allowance | 2.4 KB skeleton, not kept | 0 | 0 | No | none |
| T9b (topics C to G) | Claude Opus 5.5 agent | 1 | 29.9 min | 352,334 tokens, 129 tool uses | 102,452 B | 45 (101–145) | 48 | Yes | pending |
| T10 | OpenAI Astra 6.3, high | 3 turns, one thread | 89 min | turns 1 and 2 left no totals; turn 3 alone used 23.4 M input tokens (22.4 M cached), 59.9 k output and 7.7 k reasoning | 71,980 B | 100 | 51 | Yes, after a network drop and an OpenAI limit stop | pending |
| T11 | Claude Opus 5.5 agent | 1 | 23.1 min | 247,821 tokens, 148 tool uses | 45,760 B | 55 | 27 | Yes | pending |
| T12 | Claude Opus 5.5 agent | 1 | 19.5 min | 206,506 tokens, 86 tool uses | 45,883 B | 58 | 16 | Yes | pending |
| T13 | Claude Opus 5.5 agent | 1 | 23.9 min | 265,612 tokens, 112 tool uses | 59,577 B | 89 | 25 | Yes | pending |
| T14 | Claude Opus 5.5 agent | 1 | 31.1 min | 269,700 tokens, 147 tool uses | 47,881 B | 59 | 22 | Yes | pending |
| T15 (public copy) | Claude Opus 5.5 agent | 1 | 24.9 min | 273,518 tokens, 103 tool uses | 49,568 B public copy, about 68 KB whole | 81, of which 23–60, 71 and 78–81 are withheld (D94) | 13 in the public copy, 56 in the whole report | Yes | pending |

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

## To be added

- From each check in `docs/research/verification/`: how many claims agree with their sources, how many are corrected, how many sources could not be opened, and whether any source was made up.
