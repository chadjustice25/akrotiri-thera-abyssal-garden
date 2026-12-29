# 033-moving-by-touch: on a phone or a tablet, looking and moving are two different things
**Status:** open · **Branch:** `task/033-moving-by-touch`

**Agreed by Chad on 2026-12-29 (D115); ready to start.** Written on 2026-12-28 by the integrator from Chad's test on his iPad: "finger gestures for moving and simply trying to look around are super clumsy and we will need to improve greatly." He said yes to all three questions at the end: the design with its trial, its place before 031, and the trial on the public page behind `#touch`. It runs before 031, because every visitor on a touch screen meets the controls first.

It would run as **Lane 033** on Claude Fable 5.2 at effort high (D14: it changes how the page runs). Astra 6.3 at high reviews its branch (D72); the integrator starts that review. Its checkpoint file is `.harness/notes/033-checkpoint.md` in its worktree (D74).

```harness-spec
{
 "spec_version": 1,
 "id": "033-moving-by-touch",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {
  "person": "Chad",
  "agent": "claude-code",
  "model": "claude-fable-5-2"
 },
 "branch": "task/033-moving-by-touch",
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
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/opening-page/",
  "docs/terrain/",
  "docs/town/",
  "docs/layers/",
  "docs/plants/",
  "docs/measure/",
  "tools/terrain/",
  "tools/plants/",
  "tools/town/",
  "tools/measure/",
  "source/build.mjs",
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
  ".harness/project.json",
  "tools/sky/",
  "docs/sky/",
  "docs/known/",
  "source/src/shaders.js",
  "source/src/world.js",
  "source/src/measure.js"
 ],
 "read_first": [
  "AGENTS.md",
  "HANDOFF.md",
  "LESSONS.md",
  "docs/tasks/README.md",
  "docs/DECISIONS.md",
  "docs/known/README.md",
  "docs/measure/README.md",
  "docs/tasks/015-standpoints-and-position.md",
  "docs/tasks/031-lighter-on-phones-and-tablets.md",
  "source/src/main.js",
  "source/src/dev.js",
  "source/template.html",
  "tools/touch/check.mjs",
  "tools/known/states.mjs",
  "tools/known/states-steps.mjs",
  "tools/town/shot.mjs",
  "checks/build.sh",
  "checks/views.mjs"
 ],
 "gate": {
  "argv": [
   "checks/build.sh"
  ],
  "timeout_s": 300
 },
 "review_tier": "P0",
 "parallel_safe": false,
 "budget": {
  "max_attempts": 2,
  "max_tokens": null,
  "max_budget_usd": null
 }
}
```

## Goal

A visitor with a phone or a tablet can stand still and look round, walk down a street and turn a corner, step back from a wall, and go up and come down, without reading how and without setting off by accident. A tap still asks what a thing is.

Only Chad's fingers can say whether that is reached. So the order builds a trial first, stops, and builds the way he chooses.

## Decisions this order rests on

| | |
|---|---|
| D12 | Three ways to move: on foot, flying, swimming; coming down onto land puts the viewer on foot |
| D77, D113 | The card appears only when asked for, by a tap; its form and words are settled |
| D73 | Chad answers in words. The trial is the one thing here he has to try |
| D106 | A touch device opens at Low |
| D115 | The design below, its place before 031, and the trial on the public page behind `#touch`. The push of the trial is asked for by itself |
| O39 | Which of the ways becomes the page's: open, and settled by the trial |

## Read first

Everything in the header's `read_first`. What matters most in each:

- The rules: `AGENTS.md`, `HANDOFF.md`, `LESSONS.md`, `docs/tasks/README.md`, `docs/DECISIONS.md` (the table above).
- `source/src/main.js`: the frame's block "touch: holding the finger away from where it went down keeps turning", the walking and flying below it, `touch()`, `askAt()`, `ckPress()`, `ui()`, `release()`, `rot`, `mob`. Find them by name; line numbers move.
- `source/template.html`: the card (`#ck`), the caption of the dig (`#dc`), the line over Homer's figures (`#hl`), the menu button (`#o`), the hint (`#h`).
- `docs/known/README.md` §5, §7 and §15: what a tap must do, and every touch fault found so far.
- `docs/tasks/015-standpoints-and-position.md`: it will add standpoints and turning with the device. Nothing here may stand in its way.
- `docs/tasks/031-lighter-on-phones-and-tablets.md` and `docs/measure/README.md`: what a phone and a tablet can draw, and what `#measure` flies through.
- The tools: `source/src/dev.js`, `tools/touch/check.mjs`, `tools/known/states.mjs`, `tools/known/states-steps.mjs`, `tools/town/shot.mjs`, and the checks, which the lane reads and may not change: `checks/build.sh`, `checks/views.mjs`.

## What is known

**Today one finger does everything.** It turns the view as it slides, keeps turning while it is held away from where it went down, and after 350 ms walks or flies forward at 0.7 of the pace. A second finger goes faster. Looking up more than 0.6 of a radian while moving takes off from the ground. So nobody can look round without setting off, and there is no way back, sideways, or down but by diving.

**Learned the hard way, and still true:**

- Safari numbers fingers with any whole number, below zero too. Whether a finger is down is never read from its number.
- A browser makes no click of a touch while another finger is down. A button that must work then answers the finger itself (`touchend`).
- In Chrome's test interface a `touchEnd` names the fingers that are lifted, not those that stay.
- A phone held upright shows the page turned on its side (`rot`). The finger's axes turn with it.
- The menu, a lost window or a hidden tab lets go of every finger. It takes hold again only when put down anew.
- A finger that slips a few pixels is still a tap (`TAPPX`), and a tap asks along the line it went down on.

**The room on the screen,** at 844x390 (Chad's iPhone on its side): the short card is 368 wide and up to about 245 high, at the bottom left, exactly where a thumb control would go. The menu button is at the top right.

## You may change

- `source/src/main.js`, `source/src/dev.js`, `source/template.html`, and `index.html` as their fresh build.
- `tools/touch/`, `tools/known/states-steps.mjs`, and `tools/known/check.mjs` only where a fixed word or a line of the card's code moves.
- `docs/touch/`, new: this order's record.

## Build

### Part A: the trial

Built into the page, and seen only when `#touch` is added to its address, as `#measure` is. **Without it the page does what it does today.** The trial can therefore be published for Chad to try on his own devices without changing the page for anyone else.

A small strip at the top of the trial switches between the ways at once, without a reload, and shows which is on:

1. **Thumb control.**
   - One finger on the picture looks, and only looks. The view follows it and stops when it stops.
   - A round control at the bottom left moves: forward, back, sideways and between, faster the further it is pushed, and at the hurrying pace at its rim. Let go, and the viewer stops as on the computer when a key is let go.
   - Both work at once, each with its own finger, and either may go down first.
   - Two buttons at the bottom right, up and down, held. On foot, up takes off. In the air, down comes down and lands. In the water they rise and sink. Looking up no longer takes off.
   - In the air the control moves level, wherever the viewer looks. In the water it follows the view, as swimming does now.
2. **Double tap to travel.** Looking is as in 1, with no control and no buttons. A double tap on a place goes there. A place near by with nothing in the way is walked to; any other is flown to in a low arc that ends on foot, on the ground or on the roof that was tapped, looking the way the viewer looked. A finger put down stops the journey where it is. A double tap on the sky or the sea takes off and hovers.
3. **Both together.**

In all three:

- **A tap asks, as now.** In 2 and 3 the first tap opens the card at once and a second within 300 ms closes it and travels, so that asking never waits.
- **Which way the picture turns** is a second switch in the strip: "Turn" (as today, the view goes the way the finger goes) or "Drag" (the picture is pulled along under the finger, as on a map).
- **The card stands clear of the controls.** On a touch screen it begins to the right of the thumb control and ends before the two buttons, at 667x375 too. The dig's caption, Homer's line and the menu button stay clear as well.
- The controls are quiet: they are seen without being looked for, over a bright noon and at night, and they do not hide the town. They are at least 44 px where they are touched, clear of the screen's rounded corners and the home bar (`env(safe-area-inset-*)`).
- They are not there on a computer, in the menu, or while `#measure` flies its tour.
- No per-frame allocation (engine law 3).

The sizes, the dead middle of the control, the pace and the turn are starting values. Write each in one place with its reason; Chad's test changes them.

**Stop here.** Report, and wait. The integrator checks the trial and asks Chad to publish it. He tries it on the iPad and the iPhone.

### Part B: the way he chose

1. The chosen way becomes the page's way on a touch screen. The other ways, the strip and `#touch` go, and so does today's gesture. Nothing of them stays in the code.
2. The hint in the menu says the new way (words below, proposed until Chad approves them).
3. `docs/touch/README.md` says what was built, each value with its reason, and what Chad said of the trial in his own words.

### Words, all proposed

| Where | Words |
|---|---|
| The hint, for the thumb control | "Slide a finger to look round · push the round control to move · ▲ and ▼ go up and down · tap a thing to ask about it" |
| The hint, for double tap | "Slide a finger to look round · tap twice on a place to go there · tap a thing to ask about it" |
| For a screen reader | "Move", "Go up", "Come down" |
| The trial's strip | "Thumb control", "Double tap", "Both"; "Turn", "Drag" |

## Checks

- `checks/build.sh`, and `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`.
- **`node tools/touch/check.mjs`, rewritten.** It must keep what it checks now for the published page until Part B, and then hold the new rules, with fingers numbered below zero, at zero and above:
  - a finger on the picture held for two seconds moves nobody, and one that slides and stops leaves the view still;
  - the control moves the viewer forward, back and to both sides, and faster at its rim;
  - looking and moving at once do not disturb each other, whichever finger went down first or is lifted first;
  - up takes off, down lands, and looking up does neither;
  - the menu, a lost window and a called-off touch stop everything;
  - all of it again with the page turned on its side;
  - for double tap: near, far, a roof, the sea, the sky, and a finger that stops the journey; the viewer never ends inside a house.
- `node tools/known/states.mjs`, every group. A row that tested the old gesture is changed only where this order changes the rule, and the report lists each one.
- A row that opens every kind of card at 844x390 and 667x375 and finds none over a control.
- `node tools/measure/states.mjs --only s1,s5-hidden,s10,s12`, without changing it.
- Slow checks run in parts side by side where they do not disturb each other. The views check runs alone.
- **Each new check is shown to fail** on a page with its fault put in.

## Known gaps

- **The lane has no device.** Everything it tests is the Mac's Chrome. Whether the controls feel right is Chad's to say, in Safari.
- A left-handed visitor gets the control on the same side. Note what a switch would take; do not build it.
- Someone who cannot use two fingers at once can look and move in turn, no better.

## Done when

1. Part A is built, checked and reported, the page without `#touch` is shown to behave as before, and the lane has stopped.
2. Chad has tried it and chosen.
3. Part B is built as he chose, and the old gesture is gone.
4. `docs/touch/README.md` is written, and the report says what was tested, on what, and who looked.

## Out of scope

- The keyboard and the mouse, the card's words and form, the text sizes of the menu, the detail levels (031), standpoints and turning with the device (015).
- A setting for the controls in the menu.

## Questions for Chad, all answered yes (2026-12-29, D115)

1. **Is this the way to go:** looking and moving apart, the thumb control as the main way, and double tap beside it in the trial?
2. **May it run before 031?**
3. **May the trial go on the public page behind `#touch`,** where only someone who adds it to the address meets it?

## Result

(The lane writes here.)

## Review

(The integrator writes here.)
