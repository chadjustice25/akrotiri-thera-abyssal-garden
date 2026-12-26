# Work orders

One file per task: `docs/tasks/NNN-slug.md`, numbered from 001. A work order is the whole brief for the agent who does the task. Nothing from a chat is assumed.

**Format:** unghost's task spec (`~/Developer/agent-lab/unghost/docs/harness/CONTRACTS.md` §1). It has a `harness-spec` JSON block (id, `owns`, `forbids`, `read_first`, `gate`, `review_tier`, budget), followed by Goal, Read first, You may change, Build, Done when, and Known gaps. `~/Developer/agent-lab/unghost/docs/tasks/004-normalize-mutation.md` is a worked example.

**Gate:** `checks/build.sh` (D7), named in the header as `"gate": {"argv": ["checks/build.sh"], "timeout_s": 300}`. The harness runs it from this checkout with the task's worktree as the working directory, so a worker cannot edit its own gate. Give a fresh worktree its dependencies first: `(cd source && npm ci)`.

**Visual work:** the gate does not render anything. A work order that changes what the viewer sees also lists the viewpoints to look at in Chrome or Edge. The person reviewing it records what they saw.

**History:** a work order that puts anything about the past into the world names the checked claims it builds from (e.g. `T1#7`) in Read first (`docs/HISTORICAL_STANDARD.md` §4).

**Check before a worker sees it:**
```sh
~/Developer/agent-lab/unghost/harness/bin/harness lint docs/tasks/NNN-slug.md
```

**Pausing and resuming (D74, 2026-12-17).** Every lane can be stopped and picked up again without loss:
1. It keeps a checkpoint file, `.harness/notes/<lane>-checkpoint.md` in its worktree: what is done, what is next, what is not yet committed, the last command run and the questions waiting. It brings the file up to date after each finished step.
2. It commits its work at every clean stopping point, by path.
3. When Chad says "pause", or the lane's usage runs low, it writes its checkpoint, commits what is finished and stops at the next clean point, saying where.
4. The line that resumes a lane tells it to read its checkpoint first, then its order.
5. A research lane with several reports takes them one at a time and commits each when it is done.

**The drafts 010 to 025 were read on 2026-12-17** by the integrator (010, 018 to 025) and by three Opus agents (011 to 017), and Chad answered the questions they raised the same day (D71 to D90). D71 sets the order they run in; each is corrected before its lane starts, and its status below says whether it has been.

Orders 010 to 017 were written on 2026-12-11 in one sitting, each by a Claude Fable 5.2 agent that mapped the code for it, at Chad's word ("create the next work orders"). They were drafts that nobody had read until 2026-12-17 (above); each code map is still an agent's claim for its worker to check. Every one of them rebuilds `index.html`, so they run one after another (`LESSONS.md`, 2026-11-21), in the order D71 sets. Three research prompts were written with them (T9 corrected and T11 given a topic on birds on 2026-12-17; T12 to T15 written that day; all seven run and checked by 2026-12-19, D93): `docs/research/prompts/T9-sky-and-events.md`, `T10-harbour-and-old-shore.md` and `T11-animal-forms.md`.

Orders 018 to 025 were written the same day in a second sitting of a few minutes, by the same means and with less reading behind each. Several cannot start until research is run and checked, and each says so at its top. On 2026-12-17 the splits of D76, D79, D83 and D84 added the drafts 026 to 030.

| # | Order | Status |
|---|---|---|
| 030 | `030-the-peoples-data.md`: the people's data file, copied from the T4 check and later T14, written by Gemini 4 Neon and checked cell by cell by a Claude agent (D84, as 008) | draft, written 2026-12-17 from 019's Part A; not started. Before it starts the integrator writes `tools/people/check.mjs` (its rules are in the order) |
| 029 | `029-the-eruption.md`: the eruption shown phase by phase, every phase graded (Fable 5.2, effort xhigh; D83) | draft, written 2026-12-17; not started. **Waits for research lane T13 and its check, and for 018** |
| 028 | `028-the-damaged-town-and-the-island-after.md`: the damaged town and the island after the eruption (D83) | draft, written 2026-12-17 from 018's Parts B and C; not started. **Waits for research lane T12 and its check; the damaged town also for a reading of the excavators' reports** |
| 027 | `027-the-painted-plants.md`: the four painted plants, the first content of Imagined (Fable 5.2, effort high; D60, D79) | draft, written 2026-12-17 from 014's Part C; not started. Runs after 015 (D71) |
| 026 | `026-the-air.md`: the air, the light and the readable night, after the sky (Fable 5.2, effort high; D76) | draft, written 2026-12-17 from 011's Part C; read against T9's check 2026-12-26 (no research lane of its own is wanted); not started. Waits for 011 |
| 025 | `025-a-guide-for-contributors.md`: a short guide for people and AI agents who want to help (Opus 5.5; D51, D90) | written 2026-12-11; read by the integrator and corrected from Chad's answers 2026-12-17; not started. GitHub issues are off: Chad switches them on when ready |
| 024 | `024-second-reports-compared.md`: the four Neon second reports (T1, T3, T6, W2) set against the adopted record (Opus 5.5, one report at a time; D89) | carried out 2026-12-17 to 18 by Lane 024: four comparison files, nothing adopted. Every fifth row re-checked by Astra 6.3 and its findings ruled on source by source, 2026-12-19. Merged and published by Chad 2026-12-26 |
| 023 | `023-the-southern-cliff-and-the-ridge.md`: a cliff form for the restored southern wall, and the fall at Xeste 4 (D88) | written 2026-12-11; read by the integrator and corrected from Chad's answers 2026-12-17; not started. Runs last of D71's builds; its chooser decides |
| 022 | `022-streets-squares-and-names.md`: streets and squares with their own years, the names of the 1994 plan with English renderings (ends L-L10; D87) | written 2026-12-11; read by the integrator and corrected from Chad's answers 2026-12-17; not started. Runs after 014 (D71) |
| 021 | `021-the-shore-and-the-ships.md`: the shore below the town, and ships (D86) | written 2026-12-11; read by the integrator and corrected from Chad's answers 2026-12-17; not started. **Waits for research lane T10** |
| 020 | `020-interiors-and-wall-paintings.md`: the West House from inside, its paintings as schemes without figures (D85) | written 2026-12-11; read by the integrator and corrected from Chad's answers 2026-12-17; not started. **Waits for research lane T15 or Palyvou 2005** |
| 019 | `019-people.md`: people, in Imagined (D84) | written 2026-12-11; read by the integrator and corrected from Chad's answers 2026-12-17; not started. **Waits for 030, lane T14, and the archaeologists' comment** |
| 018 | `018-the-years-of-the-end.md`: the year as a control, from 1628 BCE (D83) | written 2026-12-11; read by the integrator and corrected from Chad's answers 2026-12-17; not started. Its other parts moved to 028 and 029; the span's last year is Chad's to set |
| 017 | `017-sound-above-the-water.md`: wind and birdsong above the water (Fable 5.2, effort high; D82) | written 2026-12-11; read by the integrator and corrected from Chad's answers 2026-12-17; not started. Its birdsong waits for T11's topic G and its check |
| 016 | `016-animals.md`: animals in Imagined, enough to be seen, moving as their kind does (Fable 5.2, effort high; D81) | written 2026-12-11; read by the integrator and corrected from Chad's answers 2026-12-17; not started. **Waits for lane T11 and 024's T3 comparison** |
| 015 | `015-standpoints-and-position.md`: standpoints, the visitor's position (held from the published page until the letter has gone), the view from above, use without a connection (Fable 5.2, effort high; D80) | written 2026-12-11; read by the integrator and corrected from Chad's answers 2026-12-17; not started. Starts from 012; the integrator's gate steps come first |
| 014 | `014-plants-made-real.md`: the plants brought to D62's look, Parts A and B (Fable 5.2, effort high; D79) | written 2026-12-11; read by the integrator and corrected from Chad's answers 2026-12-17; not started. Its painted plants moved to 027 |
| 013 | `013-the-town-made-real.md`: the town's real finish, with the excavated edge as the sign of what was found (Fable 5.2, effort high; D78) | written 2026-12-11; read by the integrator and corrected from Chad's answers 2026-12-17; not started. Part A stops for Chad's one visual choice; merge waits for 012 and O34 |
| 012 | `012-how-it-is-known.md`: the page links to its records, and a card says how a thing is known (Opus 5.5, effort high; D77) | written 2026-12-11; read by the integrator and corrected from Chad's answers 2026-12-17; not started. Runs after 011 |
| 011 | `011-the-sky.md`: the sun, the moon and the stars computed for Akrotiri, checked against JPL Horizons (Fable 5.2, effort high; D75, D76) | written 2026-12-11; read by the integrator and corrected from Chad's answers 2026-12-17, and against T9's check 2026-12-26; not started. Runs after 010; the air moved to 026. **Chad's choice of the star catalogue is asked** |
| 010 | `010-the-page-measures-itself.md`: `#measure` takes a reading on any device, and the Mac's headroom becomes the budget of the realism orders (Fable 5.2, effort high; D71) | written 2026-12-11; read by the integrator and corrected from Chad's answers 2026-12-17; **ready to start**, first of the builds |
| 009 | `009-order-of-the-dig.md`: the Found layer appears in the order of the excavation, and the viewer steps through its years (Lane 009 on Opus 5.5, effort high; reviewed by Astra 6.2; D44, D49, D68) | carried out 2026-12-08: the dig's years as data with a check against T8, Found by the dig's year, a control and a caption; Part D (the streets by their own years) stopped. Checked by the integrator and merged into the integrator's branch the same day. Astra's review found eleven things; ten were mended by the integrator and the eleventh, the paving (L-L10), stands by Chad's ruling. Chad chose a play of 3 seconds, the first time Found is chosen in a visit (D69), and settled four things (D70). Published by Chad's push, after his own look |
| 008 | `008-plant-data.md`: every plant's form and months in one file, copied from the checked tables (Gemini 4 Neon, high, by `agy`; D61) | carried out and checked 2026-12-07: 744 cells, 8 corrected (`docs/research/verification/008-plant-data.md`). **Merged**, on `main` and on GitHub since Chad's push of 2026-12-07 |
| 007 | `007-pre-kameni-and-the-ring.md`: redraw the island in the bay with the ring's shore, so that the restored land comes nearer 17.1 km³ (Fable 5.2, effort high, D14, D57) | carried out 2026-12-03: 15.59 km³, rounded dome (D58, D59). Checked by the integrator on 2026-12-06; **merged**, on `main` and on GitHub since Chad's push (reported 2026-12-07) |
| 006 | `006-opening-page.md`: the opening page as the entrance to a heritage site, in three looks (built by the integrator's session, an exception to D14; D53, D55) | merged and published 2026-11-21 |
| 005 | `005-plants-and-ground.md`: what grew on Thera, through the year (Fable 5.2, effort high, D14, D39) | carried out 2026-12-07: the ground, fields, trees and scrub, 22 plants that follow the year; Part D and the pea left out. A sky black on an iPad and an iPhone was mended the same day, and the visitor's start moved. **Merged** and pushed by Chad that day (GitHub's `main` at `1341a18`); checked by the integrator afterwards. Record: `docs/plants/README.md`; liberties V-L1 to V-L16 |
| 004 | `004-layers-and-time.md`: the three layers with their fade, a date the viewer can move, and more land in the ring (Fable 5.2, effort high, D14, D39, D41) | merged and published 2026-11-21, with 006; its choices decided 2026-12-02 (D56) |
| 003 | `003-measuring-spike.md`: measure the design for layers and time before it is built (Fable 5.2, effort high, D14, D39) | merged into `main` 2026-11-20 (`ea8cb18`) |
| 002 | `002-town-of-akrotiri.md`: the town at Akrotiri from outside, and walking (Fable 5.2, D14) | merged into `main` 2026-11-18 (`54755e1`) |
| 001 | `001-terrain-and-sea.md`: Thera's land, sea and sky in 1615 BCE (Fable 5.2, D14) | merged into `main` 2026-11-18 (`7651a39`) |
