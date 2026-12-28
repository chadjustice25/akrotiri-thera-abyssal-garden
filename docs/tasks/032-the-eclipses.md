# 032-the-eclipses: a visitor can go to an eclipse of the sun or the moon and watch it over the town
**Status:** open · **Branch:** `task/032-the-eclipses`

Written on 2026-12-28 by the integrator, after work order 011 put a computed sky in the page (Chad, 2026-12-26: "Wait for 011."). It is a draft waiting for Chad's answers to the four questions marked **O-new** below and for its turn among the builds. Each part is written to the integrator's leaning, and says so.

It runs as **Lane 032** on Claude Fable 5.2 at effort high (D14: it changes what the world looks like). Astra 6.3 at high reviews its branch (D72); the integrator starts that review. Its checkpoint file is `.harness/notes/032-checkpoint.md` in its worktree (D74).

```harness-spec
{
 "spec_version": 1,
 "id": "032-the-eclipses",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/032-the-eclipses",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "tools/sky/",
  "docs/sky/"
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
  ".harness/project.json"
 ],
 "read_first": [
  "AGENTS.md",
  "HANDOFF.md",
  "LESSONS.md",
  "docs/tasks/README.md",
  "docs/DECISIONS.md",
  "docs/HISTORICAL_STANDARD.md",
  "docs/WORLD_CLOCK.md",
  "docs/sky/README.md",
  "docs/research/verification/T9.md",
  "docs/research/claude/T9b_Claude.md",
  "docs/measure/README.md",
  "docs/tasks/011-the-sky.md",
  "docs/tasks/012-how-it-is-known.md",
  "docs/tasks/018-the-years-of-the-end.md",
  "docs/tasks/026-the-air.md",
  "source/src/sky.js",
  "source/src/main.js",
  "source/src/shaders.js",
  "source/src/dev.js",
  "source/template.html",
  "tools/sky/lib.mjs",
  "tools/sky/check.mjs",
  "tools/sky/states.mjs",
  "tools/town/shot.mjs",
  "checks/build.sh",
  "checks/views.mjs"
 ],
 "gate": {"argv": ["checks/build.sh"], "timeout_s": 300},
 "review_tier": "P0",
 "parallel_safe": false,
 "budget": {"max_attempts": 2, "max_tokens": null, "max_budget_usd": null}
}
```

## Goal

A visitor chooses an eclipse from the menu. The world goes to its year, day and hour, looks toward it, and plays it: the moon crosses the sun and the light over the town thins, or the moon goes into the Earth's shadow and turns dark red. A caption says what is computed and how far it can be trusted. One press brings the visitor back.

It is a computation, not a record. Nothing in it says that anyone on Thera saw it, or what they made of it.

## Decisions this order rests on

| | |
|---|---|
| D33 | Jumps to eclipses of the sun and the moon are part of what the visitor can do with time |
| D75 | A computed sky's grades. Every eclipse as seen from the town is **B**: it turns on the clock error |
| D91 (4) | The hour is local solar time |
| D102 | The sun and the moon are drawn at true size, 2 times or 4 times, by the visitor's choice, and open at 4 times, "so that eclipses can look right" |
| D91 (2), D97 | No year control in the published page until 028's Part B is merged. **O-new 2 asks for one exception** |
| D83, `docs/WORLD_CLOCK.md` §1 | The town is whole from 1628 BCE to about 1623 BCE, the earliest it can have stood damaged |
| D62, engine law 6 | The look aimed for is photorealism |
| D73 | Chad answers in words; a chooser only where pictures decide. O-new 1 has one, made by the integrator |

## The four questions for Chad

1. **O-new 1 (this is O37): how a solar eclipse is drawn with discs larger than life.** Leaning: **the gap between the sun and the moon is drawn to the same scale as the discs** (Part B). The other two ways are to bring both discs to true size for the eclipse, or to leave the gap true.
2. **O-new 2: may the published page go to these few years before there is a year control?** Leaning: yes, for the eclipses only. No eclipse can be seen in 1628 BCE (below), and nothing in the world is dated between 1628 and about 1623 BCE, so the town shown is the right one.
3. **O-new 3: which eclipses.** Leaning: the four of the table below.
4. **O-new 4: when it runs.** Leaning: after 013, before 014. It needs 011 and 012 merged, and 031's page on phones.

## Read first

Everything in the header's `read_first`. What matters most in each:

- The rules and the decisions: `AGENTS.md`, `HANDOFF.md`, `LESSONS.md`, `docs/tasks/README.md`, `docs/DECISIONS.md` (the table above, and O37), `docs/HISTORICAL_STANDARD.md` (§3 on a computed sky, §4, §6), `docs/WORLD_CLOCK.md` (§1 and §6).
- The sky as built: `docs/sky/README.md` whole, `docs/tasks/011-the-sky.md` (its Result and Review), `source/src/sky.js`, `setSun()` in `source/src/main.js`, `moon()` and the sky's `fs` in `source/src/shaders.js`, `source/src/dev.js`, `source/template.html`.
- The evidence: `docs/research/verification/T9.md` (§2 before §3), then Table 3B of `docs/research/claude/T9b_Claude.md`.
- The neighbours: `docs/tasks/012-how-it-is-known.md` as merged, `docs/tasks/018-the-years-of-the-end.md`, `docs/tasks/026-the-air.md`, `docs/measure/README.md`.
- The tools: `tools/sky/lib.mjs`, `tools/sky/check.mjs`, `tools/sky/states.mjs`, `tools/town/shot.mjs`, and the checks, which the lane reads and may not change: `checks/build.sh`, `checks/views.mjs`.

## What is known

### The eclipses, from the page's own model

Worked out by the integrator on 2026-12-28 by running `source/src/sky.js` outside the page (`tools/sky/lib.mjs`). The scripts are in `.harness/notes/eclipses-032/` of `~/Developer/akrotiri-thera-004` (ignored by git). **They are one agent's; the lane writes its own check and does not copy them.**

- **The page's year 1628 BCE has no eclipse that can be seen from the town.** The page's year runs from spring to spring. In it there is one eclipse of the moon's bright part by the Earth's shadow (23 June, magnitude 0.63), with the moon below the horizon even at two standard errors of the clock either way. So without a change of year this order would show nothing.
- **The rule for the list:** an eclipse of the sun that covers at least half its width, or a total eclipse of the moon whose totality is above the horizon at all three settings of the clock (two standard errors less, the page's own, two more), in the years the town can be shown whole. Four pass:

| Julian date (T9's) | The page's year and day | What | Hours, local solar time: begins, deepest, ends | At the deepest |
|---|---|---|---|---|
| 29 May 1627 BCE | 1627, day 55 ("14 May") | Sun, partial | 15:44, 16:57, 18:03 | 0.887 of its width and 86% of its area covered; the sun 23° up in the west |
| 27 Oct 1626 BCE | 1626, day 205 ("11 Oct") | Moon, total for 83 minutes | 21:13, 23:05, 00:58 | magnitude 1.316; the moon 59° up |
| 15 Oct 1625 BCE | 1625, day 194 ("30 Sep") | Moon, total for 39 minutes | 21:35, 23:19, 01:04 | magnitude 1.063; the moon 56° up |
| 19 Feb 1622 BCE | 1623, day 321 ("4 Feb") | Moon, total for 93 minutes | 17:26, 19:21, 21:15 | magnitude 1.436; the moon rises in the east at dusk as the shadow reaches it, and stands 25° up |

- **What the clock does to the eclipse of the sun.** One standard error is 38.5 minutes at this date:

| Clock error against the page's | Begins, deepest, ends | Area covered |
|---|---|---|
| two standard errors less | 17:18, 18:20, sunset | 68% |
| one less | 16:33, 17:40, 18:41 | 77% |
| the page's | 15:44, 16:57, 18:03 | 86% |
| one more | 14:51, 16:11, 17:22 | 91% |
| two more | 13:55, 15:21, 16:38 | 94% |

  For the moon's three, the magnitude does not change at all and only the hour does.
- **The model agrees with T9's checked table** (`docs/research/claude/T9b_Claude.md` §3, Table 3B), which rests on NASA's canon:
  - With the canon's own clock error put into the model, 43 of the 44 eclipses of the sun that are deepest with the sun up agree within 0.017 of the sun's width; half within 0.008. The 44th, 31 July 1584 BCE, stands on the edge of totality in both (0.995 there, just total here), where the canon's figure changes its meaning from a width covered to a ratio of widths. The eight at sunrise or sunset differ by up to 0.093, because the horizon is drawn differently.
  - All 142 total eclipses of the moon are found, their magnitudes within 0.010 and their times within 11 minutes. Whether totality can be seen differs in 4 of the 142, all near the horizon.
  - **With the page's own clock** (about 300 s from the canon's) the figures of the sun's eclipses move by some hundredths. The page shows its own.
- **One for later:** on the page's clock the eclipse of 31 July 1584 BCE is total over Akrotiri for about three minutes, at 06:52, with the sun 23° up. NASA's canon has it just short of total, and one standard error either way leaves it partial. It falls after the eruption, so it waits for 028's island and 018's control. **No total eclipse of the sun is in this order's list, so the look of totality (the corona, the dark sky, the glow all round the horizon) is not built here.**

### What the page does today

Read from the code on 2026-12-28. **Each line is a claim: check it before relying on it.** Orders 012, 031 and 013 will have changed some of it.

- **The moon never covers the sun.** The sky's `fs` in `source/src/shaders.js` adds the sun's disc and the moon's light together; the moon hides the Milky Way and the stars but not the sun. A new moon beside the sun is dark, so nothing of it shows by day. That is why nobody has seen the false touch below.
- **At 4 times the two discs overlap when no eclipse is near.** In the page's year 1628 they do on days 95 and 242, where the true gap is 1.5° and 1.1°. As soon as the moon covers the sun, those would show as eclipses. In 1627, with the gap left true, the discs at 4 times would touch from 11:15 until sunset, where the eclipse lasts from 15:44 to 18:03, and would cover 96% where the true figure is 86%.
- **The hour runs from 24 to 0 without the date going on** (liberty S-L3). Two of the four eclipses cross midnight. As the page is, the moon would jump back a day in the middle of totality.
- **The sun's light** is `UB[60]` to `UB[62]` (`g.sunc`), written in `setSun()` in `main.js`. **The sky's light does not follow it:** `skyL()` multiplies the sky's table by the constant `SKYI`. Both must fall together.
- **The exposure** is a function of the sun's height alone (`expo` in `setSun()`).
- **The moon's light by night is held down** so that its face shows (`MOONL`, liberty S-L5). An eclipsed moon is some thousands of times darker than a full one, and needs its own exposure.
- **The moon lights nothing** (S-L4), so the land will not darken when the moon does. That comes with 026.
- `struct G` has two numbers that a search did not find in use: `g.ms.w` and `g.ep.w` (`UB[119]`, `UB[123]`). An eclipse needs more than two; `struct G` may grow, as it did in 011.
- `skyBodies(jd, upTo)` with `skyHorizon` gives the bodies at any instant. `setYear(y)` moves the year, and no control in the published page calls it. `dev.gaze` and `dev.lookAt` turn the camera in the development page only.

## You may change

`source/src/`, `source/template.html`, `index.html` as a fresh build, `tools/sky/` and `docs/sky/`. Nothing else. **No new file in `source/src/`:** the build bundles a fixed list, and the build script is not this order's. The standard's liberties table is the integrator's: propose rows in the record.

## Build

Four parts, each its own commit.

### Part A: what the eclipse is at an instant, and its check

1. **In `sky.js`,** a function that fills numbers made once for the instant last set:
   - **For the sun:** the true gap between the two centres as seen from the town, both true radii, the share of the sun's area still uncovered, and the share of its light (the sun is darker toward its edge; name the law used and its source).
   - **For the moon:** where the centre of the Earth's shadow stands against the moon's centre **as seen from the town**, and the radii of the full shadow and the half shadow at the moon's distance.
2. **Three things that go wrong easily** (all in `source/src/sky.js`):
   - **The shadow's place needs the observer.** The point opposite the sun, as seen from the Earth's centre, is at the moon's distance, and from the town it shifts by up to about a degree, as the moon does. Take the moon and the shadow from the same place.
   - **The Earth's shadow is larger than its bare geometry,** because of the air. NASA's canon enlarges it by a fiftieth (Chauvenet's rule). The integrator used 1.02 × (0.99834 × the moon's parallax + the sun's parallax ∓ the sun's radius) from its own knowledge, and it met the canon's magnitudes within 0.010. **Read the rule at its source** and record it.
   - **The air's lift** changes the gap's shape near the horizon. The gap is worked out without the air and the discs are drawn with it; say what that is worth for the moonrise of 1622 BCE.
3. **`tools/sky/eclipse-check.mjs`,** which runs the page's own functions and exits 0 only when every line holds:
   - against **JPL Horizons** (as `tools/sky/fetch.mjs` asks it): the gap between the sun and the moon as seen from the town, at ten instants through each of the four eclipses. The moon's place from the town is good to 24″ (`docs/sky/README.md` §6), so allow 40″;
   - against **T9's table with each row's own ΔT put in:** the sun's eclipses with the sun up within 0.02 of a width (1584 BCE named apart), the moon's 142 magnitudes within 0.015;
   - **the list itself:** it finds the four eclipses by the rule above, by its own search from 1628 to 1623, and no fifth;
   - it fails on wrong inputs: the clock error left out, the observer left at the Earth's centre, the year off by one. The reviewer adds two of its own.

### Part B: the eclipse of the sun

1. **The moon covers the sun** (the sky's `fs` in `source/src/shaders.js`). Where the moon's disc lies over the sun's, the sun's disc is gone. Nothing of the dark moon shows outside the sun's disc, because the bright sky is in front of it.
2. **The gap to scale (O-new 1; leaning, not decided),** in `setSun()` in `source/src/main.js`. With the discs drawn N times as wide (N is 1, 2 or 4), the moon is drawn N times its true gap from the sun, along the same line. So at every size the picture is a true enlargement: contact, depth and end come at the computed moments.
   - Let T be the gap at which the true discs touch, and s the true gap. Up to 1.2 T draw N × s. From there bring the drawn gap back to the true one smoothly, reaching it at s = 2.5 N T, without ever going backwards. The drawn discs then touch only when the true ones do: N × s reaches N × T exactly at s = T.
   - The most the moon is moved is some two degrees, beside the sun and by day, where a new moon cannot be seen. At true size nothing is moved.
   - Everything that uses the moon's drawn direction (`UB[108]` to `UB[110]`: the disc, and the stars it hides) uses the one moved direction. The Date row's phase and age, and 012's card, use the true one.
   - **In the check:** at every new moon of the page's years 1628 to 1623, at each size and every six minutes by day, the drawn discs overlap only when the true ones do.
3. **The light falls with the sun** (`source/src/main.js`, and `skyL()` in `source/src/shaders.js`). Multiply the sunlight **and** the sky's light by the share of the sun's light left. Shadows stay where they are.
4. **What the eye makes of it** (`expo` in `source/src/main.js`). At the deepest about a seventh of the light is left. The eye opens up and the scene looks strangely thin rather than dark. Let the exposure make up part of the loss, never all, and take stills at three strengths. How much is a liberty.
5. **The bite must be seen** (`source/src/shaders.js`). The sun's disc is drawn at 45 times the sunlight and its glow fills the sky round it, so a crescent may wash out to a round blaze. Say what the page shows at the deepest, at each size, and what was done so that the crescent reads as one. No filter, no darkened glass: the visitor stands on a hill.
6. **The sea's glint** follows `g.sunc` already; check it.

### Part C: the eclipse of the moon

1. **The shadow falls on the moon's face, point by point,** in `moon()` in `source/src/shaders.js`, by each point's place against the shadow's centre, counted in the moon's own radii. So it is right at every size, and O-new 1 does not touch it. The shadow's edge is curved and soft, and some 2.6 times the moon's own radius.
2. **Its colours** (`source/src/shaders.js`): the half shadow dims gently; the full shadow is dark, red to copper, brighter toward its edge. How dark and how red an eclipsed moon is depends on the air of that year, which nobody knows. It is a liberty, grade C, chosen by eye from a source on how eclipsed moons look, named in the record.
3. **The exposure of the moon's face** (`MOONL` in `source/src/main.js`) must take both a lit edge and a dark red one in the same disc. Stills at first contact, half, the start of totality, the deepest, and the end, at each size.
4. **The stars near it** (`vsS` in `source/src/shaders.js`) are hidden by the disc as they are today. The land does not darken and the stars do not brighten (S-L4). Say so in the record and in the page's sentence.
5. **The moonrise of 1622 BCE** is the one to look at longest, with stills by `tools/town/shot.mjs`: the moon comes up in the east at dusk with the shadow already reaching it.

### Part D: going there, watching, and coming back

1. **A row in the menu, "Eclipses",** in `source/template.html`, with the four by name and date, a Play button and a way back. Follow the shape of the Excavation row.
2. **Going there** (`source/src/main.js`): the year, the day and the hour glide to a little before the eclipse begins, and the view turns to it from where the visitor stands. It does not move the visitor. If a hill or a wall hides it, say so in the record, and put to the integrator whether the row should offer a place to stand.
3. **Playing it** (`source/src/main.js`): from a little before the first contact to a little after the last, in about a minute (try 30, 60 and 120 seconds, and run the checks at each). It can be stopped at any moment and moved by hand. **The date goes on at midnight** while an eclipse is shown: hour 24 of a day is hour 0 of the next, set in the same frame, so the sky does not step. S-L3 is reworded for this.
4. **Coming back** (`source/src/main.js`): one press returns the visitor to 1628 BCE and to the date and hour they left. **Moving the date or the time by any other control also ends the eclipse and returns to 1628 BCE,** so that the published page never stays in another year by accident.
5. **The caption** (`source/template.html`), on the screen while an eclipse is shown, built from numbers and fixed words. The lane proposes the words and Chad approves them. It must say:
   - which year and time of year, in the page's own seasonal form (`docs/WORLD_CLOCK.md` §6), with the year BCE;
   - that it is computed and not recorded;
   - how far it can be trusted: for the sun, the range of the table above ("between about two thirds and nearly all of the sun"); for the moon, that the eclipse is certain and its hour is not, by about forty minutes either way.
6. **No name and no meaning,** in `source/template.html` or anywhere else. No ancient word, no omen, no reaction of the people of Thera. No claim that no record of it exists either: T9 did not settle that (claim 134).
7. **The page's sentences that become untrue** (`source/template.html`): "an eclipse the model computes is not shown", in the about text, and any sentence of 012's card that says the same. Quote each before and after.
8. **Credit** (`source/template.html`): if any figure or sentence rests on NASA's canon, the page carries its line, "Eclipse Predictions by Fred Espenak (NASA's GSFC)", with Jean Meeus for the moon's (T9b#111). The explorer's code is under the GPL: none of it is copied.
9. **Phones and tablets:** the row works by touch, and the caption covers neither the sun nor the moon at 390 × 844.

### The table of states

Filled from runs, with a script beside `tools/sky/states.mjs`; each cell says what the visitor sees.

| State | Choose an eclipse | Play, stop, move by hand | Come back | Move the date or the time |
|---|---|---|---|---|
| Found | | | | |
| Inferred | | | | |
| Menu open, menu closed | | | | |
| A change of layer running | | | | |
| A play of the excavation running | | | | |
| On foot, flying, under water | | | | |
| Another eclipse already shown | | | | |
| Across midnight | | | | |
| Each size of the discs, and a change of size while it is shown | | | | |
| 012's card open on the sun or the moon | | | | |

### The record

A section in `docs/sky/README.md`: the method, each source with where and when it was read, the check, the pictures and who looked at them, the costs, and the liberties. **Liberties to propose:** S-L6 ended for the years shown; S-L3 reworded (the date goes on at midnight while an eclipse is shown); S-L13 reworded; new rows for the gap drawn to scale, for the light and the exposure in an eclipse of the sun, and for the colours of the eclipsed moon.

## Measure

- `checks/build.sh`, on its own line.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`: the nine views as before. With no eclipse shown, the page draws the same picture as before this order; compare them.
- `node tools/sky/check.mjs`, `node tools/sky/states.mjs` and the new `node tools/sky/eclipse-check.mjs`.
- The frame rate through a play of each eclipse on High and Low. The shadow maps are drawn anew in every frame while the hour moves, which is the likeliest cost.
- `node tools/touch/check.mjs`.

## Known gaps

- **The clock error cannot be removed.** The page shows one of the possible eclipses, the likeliest by its own clock.
- Nobody knows the weather or the air on these days.
- The land does not darken with the moon until 026.
- No phone and no iPad is in any check.
- The last of the four falls in the page's year 1623, the very edge of the years the town can be shown whole. That edge is an inference (`docs/WORLD_CLOCK.md` §1).

## Done when

1. `checks/build.sh`, the views check, the sky's check and the eclipse check all pass, and the eclipse check fails on each wrong input.
2. All four eclipses play from beginning to end at each size without a step in the sky, two of them across midnight, by a script that reads the page's own state in every frame.
3. At every new moon of the page's years 1628 to 1623 the discs overlap only in a true eclipse.
4. With no eclipse shown, the nine views are the same pictures as before.
5. The table of states is filled from runs.
6. The stills are ready for Chad's verdict on a page the integrator builds: the sun at its deepest at each size and exposure, and the moon at five moments.
7. The caption and every changed sentence are quoted for Chad's approval.
8. The record says who looked at which pictures, and that no phone or iPad was used.
9. Everything is committed on the branch by path. Nothing is pushed or merged.

## Out of scope

- A total eclipse of the sun and its look; the eclipse of 1584 BCE; any year outside 1628 to 1623; the year control (018).
- Moonlight and its dimming (026). Partial and half-shadow eclipses of the moon.
- Risings, conjunctions and every other event. Any calendar, name or belief of the time.

## Result

(The lane writes here.)

## Review

(The integrator writes here.)
