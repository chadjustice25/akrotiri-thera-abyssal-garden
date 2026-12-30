# 034-moving-by-touch-mended: the touch trial, mended so that Chad can try it
**Status:** open · **Branch:** `task/034-moving-by-touch-mended`

**Chad said yes to a third round on 2026-12-29, to be run by a new Coordinator session with unghost's harness from beginning to end (D119).** It is a new order and not a third attempt at order 033: that order used its two attempts, and the harness's rule is then to rewrite the order. What is new here is the gate. Order 033's own check passed 381 rows on a page with every fault listed below, so what decides now was written by the integrator from the review, before the work, in a folder the lane may not change.

It runs as **Lane 034** on Claude Fable 5.2 at effort high (one step higher for the second attempt). Astra 6.3 at high reviews the branch (D72). The lane's checkpoint file is `.harness/checkpoint.md` in its worktree.

```harness-spec
{
 "spec_version": 1,
 "id": "034-moving-by-touch-mended",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/034-moving-by-touch-mended",
 "owns": [
  "index.html",
  "source/src/main.js",
  "source/src/dev.js",
  "source/template.html",
  "tools/touch/",
  "tools/known/check.mjs",
  "tools/known/states-steps.mjs",
  "docs/touch/"
 ],
 "forbids": [
  "checks/", "docs/tasks/", "docs/research/", "docs/town/", "docs/layers/", "docs/measure/", "docs/known/", "docs/sky/", "docs/terrain/",
  "tools/town/", "tools/measure/", "tools/sky/", "tools/terrain/", "tools/plants/", "source/build.mjs", "source/src/shaders.js",
  "source/src/world.js", "source/src/measure.js", "docs/DECISIONS.md", "docs/HISTORICAL_STANDARD.md", "README.md", "AGENTS.md",
  "HANDOFF.md", "LESSONS.md", "LICENSE", ".harness/project.json"
 ],
 "read_first": [
  "AGENTS.md",
  "HANDOFF.md",
  "LESSONS.md",
  "docs/DECISIONS.md",
  "docs/tasks/033-moving-by-touch.md",
  "docs/known/README.md",
  "source/src/main.js",
  "source/src/dev.js",
  "source/template.html",
  "tools/touch/check.mjs",
  "tools/known/states-steps.mjs",
  "tools/town/shot.mjs",
  "checks/build.sh",
  "checks/touch-cases.sh",
  "checks/touch-cases.mjs"
 ],
 "gate": {"argv": ["checks/touch-cases.sh", "refs/harness/base-034"], "timeout_s": 600},
 "review_tier": "P0",
 "parallel_safe": false,
 "budget": {"max_attempts": 2, "max_tokens": null, "max_budget_usd": null},
 "checkpoint_every_n_tool_calls": 25
}
```

## Goal

Chad can open the trial on his iPad and his iPhone and judge the three ways of moving, without a fault of the page's getting in the way: a double tap never leaves him inside a house, on a roof he did not ask for or standing on nothing, and every finger he puts down does what a finger does.

Whether a way feels right is his to say. This order only makes the trial fit to be tried.

## Read first

Everything in the header's `read_first`. What matters most in each:

- `AGENTS.md`, `HANDOFF.md`, `LESSONS.md`, `docs/DECISIONS.md`: the rules, and D12, D73, D77, D106, D113, D115, D119 and O39.
- `docs/tasks/033-moving-by-touch.md`: what the trial is. Its Build, Part A, still holds in full. The copy on the lane's own branch also has the Result and the Review.
- The trial's record is docs/touch/README.md on the lane's branch, and only there: read it whole before changing anything.
- `source/src/main.js`: `jEnd`, `tLet`, `jClear`, `jStand`, `jFly`, `travel`, `lookT`, `cardT`, `holdT`, and in the frame the block that begins `if (jn > 1)`. Find them by name.
- `source/src/dev.js`, `source/template.html`, `docs/known/README.md`: the development hooks, the card, and what a tap must do.
- `tools/touch/check.mjs`, `tools/known/states-steps.mjs`, `tools/town/shot.mjs`: the lane's checks, and the browser script they drive.
- `checks/touch-cases.sh` and `checks/touch-cases.mjs`: the gate and its cases. Read them; they cannot be changed. `checks/build.sh` is part of it.

## You may change

- `source/src/main.js`, `source/src/dev.js`, `source/template.html`, and `index.html` as their fresh build.
- `tools/touch/`, and `tools/known/states-steps.mjs` and `tools/known/check.mjs` where item 7 asks.
- `docs/touch/`, the record.

## Build

The branch already holds the trial as order 033 left it, joined to the page as it is today. Each item names its case in the gate.

1. **The arrival** (`source/src/main.js`, the end of `if (jn > 1)`). A house can come to the place while the journey is under way: by the dig, or by a change of layer. The viewer is then lifted onto what stands there, or set down on the nearest clear place, and is on foot. They never end inside a house, never on foot with nothing under them, and are never left hanging at the height of a street. Cases `journeys-9`, `journeys-35`, `journeys-245`.
2. **A tap on a wall near by** (`source/src/main.js`, `travel`). When the walk back from the wall finds no clear ground, clear ground near the wall is looked for first. A roof is the end of a journey only if the line came down on that roof, and only where the roof is under the feet. Cases `walls` and `support`.
3. **The card's finger** (`source/src/main.js`, `cardT`). What is passed on from the card is one finger, not a part of the card. That finger counts with the picture's fingers: two fingers are no double tap, whichever is lifted first, and the one that stays goes on looking. A second finger on the same part of the card is the card's own. Cases `fingers-wide` and `fingers-tall`.
4. **A fresh finger beside one that was let go of** (`source/src/main.js`, `lookT`). The count of fingers that may take hold is not a place in the browser's list. Go through the whole list. Same cases.
5. **A drag whose way comes with the lifting** (`source/src/main.js`, `lookT`). A touch lifted further than `TAPPX` from where it went down ends the tap before it, with or without a movement event. Same cases.
6. **No new cost** (`source/src/main.js`). No allocation in a frame (engine law 3), and the page without `#touch` behaves as before.
7. **The lane's own checks** (`tools/touch/check.mjs`, `tools/known/states-steps.mjs`). A row for each of items 1 to 5, and these holes closed:
   - the sweeps look for something under the feet, not only for walls round the viewer;
   - journeys on foot in the 225 places are followed to their end, or the record says how many were not;
   - the browser's own double tap says whether its second tap landed on the card, and one that did is required;
   - the card rows demand every card of the set, the ground cards too, and do not skip one that is missing.
   Each new row is shown to fail on a page with its fault put back.
8. **The record** (`docs/touch/README.md`). What was mended and how, and the lines the second review found wrong: the rule for the card's fingers and the 350 ms guard between presses; a wall tap and the roof; "however far off" against the ray's own 50 km; the arrival, and that "nearest" is the first of sixteen directions in a ring; the fresh finger; the card's greatest heights, 224.2 and 239.2 px; that `TT` asks for a coarse pointer, so a device with a touch screen can say no; `TLOOK` in the list of arrays; what the sweeps follow to the end and what they only plan, with the mesh test's 30 cm; identifier zero in `TF`; under water, pushing forward against Down; and the claim that every weakness was closed.

## Known gaps

- **The lane has no device.** Everything here is this Mac's Chrome. A PASS says nothing about Safari or about fingers.
- **The gate holds what was found, not all there is.** It has seven groups of cases from one review. The second review found faults that 381 rows had missed; a third may too.
- **Beside a parapet** the page's grid of 25 cm cells holds a viewer at the parapet's height over the roof within it, up to about a metre too high. It is older than the trial and is left alone; the gate allows it (1.3 m), and nothing more.
- Kept on purpose, as order 033 left them: a late frame that carries the free camera through a wall, keys and the thumb control used together, and the small menu button.
- `docs/known/README.md` and the public page's old gesture are not touched: Part B of order 033 comes after Chad's choice.

## Done when

- The gate passes on the lane's commit, run by the Coordinator from outside the worktree: `harness gate docs/tasks/034-moving-by-touch-mended.md --worktree ../akrotiri-thera-034 --json`.
- The lane's own checks pass, in parts side by side: `node tools/touch/check.mjs`, `node tools/known/states.mjs`, `node tools/known/check.mjs`.
- The nine views pass, alone, at both levels: `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` and the same with `--level low`.
- The measuring page reads as before: `node tools/measure/states.mjs --only s1,s5-hidden,s10,s12`, its data file put back.
- `docs/touch/README.md` is corrected, and the Result says what was tested, on what, and who looked.
- Chad has tried the trial on his iPad and his iPhone; a person's hands are the last check at `P0`.

## Out of scope

- Part B of order 033: the way Chad chooses. New ways, sizes, paces or words.
- The walker's own collisions, the grid of cells, the keyboard and the mouse, the picture-size rule (D105).
- Any push. The trial goes onto the public page behind `#touch` only when Chad says so for that push (D115).

## Result

## Review
