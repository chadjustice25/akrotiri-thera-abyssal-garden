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

Orders 010 to 017 were written on 2026-12-11 in one sitting, each by a Claude Fable 5.2 agent that mapped the code for it, at Chad's word ("create the next work orders"). **They are drafts: neither the integrator nor Chad has read them, and none is started.** Their choices are leanings, their questions are called "O-new" until the integrator numbers them, and each code map is an agent's claim for its worker to check. The order they are meant to run in is 010, 011, then 013 and 014; 012, 015 and 017 change less of the picture, but every one of them rebuilds `index.html`, so two that run at once are stacked or merged one after the other (`LESSONS.md`, 2026-11-21); 016 follows 014 and waits for research. Three research prompts were written with them, none yet run: `docs/research/prompts/T9-sky-and-events.md`, `T10-harbour-and-old-shore.md` and `T11-animal-forms.md`.

Orders 018 to 025 were written the same day in a second sitting of a few minutes, by the same means and with less reading behind each. **They are drafts of the same standing, and rougher.** Several cannot start until research is run and checked, and each says so at its top.

| # | Order | Status |
|---|---|---|
| 025 | `025-a-guide-for-contributors.md`: a short guide for people and AI agents who want to help, inside the evidence rules (D51) | draft, written 2026-12-11; not read by the integrator or Chad; not started |
| 024 | `024-second-reports-compared.md`: the four Neon second reports (T1, T3, T6, W2) set against the adopted record (research, on Opus 5.5) | draft, written 2026-12-11; not read by the integrator or Chad; not started |
| 023 | `023-the-southern-cliff-and-the-ridge.md`: a cliff form for the restored southern wall, and the fall at Xeste 4 (noted by work order 001; the town's record, §9) | draft, written 2026-12-11; not read by the integrator or Chad; not started |
| 022 | `022-streets-squares-and-names.md`: streets and squares as areas with their own years, the names of the 1994 plan, the drain and the cobbles (closes L-L10 if it succeeds) | draft, written 2026-12-11; not read by the integrator or Chad; not started |
| 021 | `021-the-shore-and-the-ships.md`: the shore below the town, and ships | draft, written 2026-12-11; not read by the integrator or Chad; not started. **Waits for research lane T10** |
| 020 | `020-interiors-and-wall-paintings.md`: one house from inside, and how a wall painting is made in code (D6, D11) | draft, written 2026-12-11; not read by the integrator or Chad; not started. The checks hold no usable size for a painting and sizes for three rooms of one house, so a research lane on rooms and paintings probably comes first; no prompt for it is written |
| 019 | `019-people.md`: people, from what the T4 check passes; the build waits for Chad's answers (D31, D46) | draft, written 2026-12-11; not read by the integrator or Chad; not started. **It cannot start yet:** the T4 check passes what people left and painted ceremonial dress, and nothing of bodies, working dress or numbers; its own judgement is that the empty town fits the evidence best. A research lane on bodies and dress comes first; no prompt for it is written |
| 018 | `018-the-years-of-the-end.md`: the year as a control, the damaged town, and the island after the eruption (D34, D37) | draft, written 2026-12-11; not read by the integrator or Chad; not started |
| 017 | `017-sound-above-the-water.md`: the sea and the wind heard above the water, and the crossing of the surface (Fable 5.2, effort high; noted by work order 001) | draft, written 2026-12-11; not read by the integrator or Chad; not started |
| 016 | `016-animals.md`: the animals the T3 check places on Thera, as data and then in the world; people wait for their own order (Fable 5.2, effort high; D26, D31, D62) | draft, written 2026-12-11; not read by the integrator or Chad; not started. **It cannot start yet:** the T3 check passes presence for seven animals and a checked form for none, so research lane T11 (`docs/research/prompts/T11-animal-forms.md`) is run and checked first. D31 puts animals in the Imagined layer; whether that stands is Chad's |
| 015 | `015-standpoints-and-position.md`: standpoints, the visitor's own position, the mark on a view from above, and use without a connection (Fable 5.2, effort high; D43, D45, D47, D48) | draft, written 2026-12-11; not read by the integrator or Chad; not started. **The integrator changes the two checks first** (seven steps, written in the order). Lint passes with three warnings, on Chad's quoted rules |
| 014 | `014-plants-made-real.md`: the plants brought to D62's look, near and from the air; the painted plants and the pea offered (Fable 5.2, effort high; D60, D62) | draft, written 2026-12-11; not read by the integrator or Chad; not started |
| 013 | `013-the-town-made-real.md`: the town's real finish, with a sign of found, inferred and imagined that survives it, chosen first and built second (Fable 5.2, effort high; D62, the audit's §5) | draft, written 2026-12-11; not read by the integrator or Chad; not started |
| 012 | `012-how-it-is-known.md`: the page links to its records, and a viewer can ask of a building, the land or a plant how it is known (Fable 5.2, effort high; D25, D42) | draft, written 2026-12-11; not read by the integrator or Chad; not started |
| 011 | `011-the-sky.md`: the sun, the moon, the stars and the air computed for Akrotiri at the date shown; events wait for research lane T9 (Fable 5.2, effort high; D33, D34, D62) | draft, written 2026-12-11; not read by the integrator or Chad; not started |
| 010 | `010-the-page-measures-itself.md`: `#measure` takes a reading on any device, and the Mac's headroom becomes the budget of the realism orders (Fable 5.2, effort high; D62, O31) | draft, written 2026-12-11; not read by the integrator or Chad; not started |
| 009 | `009-order-of-the-dig.md`: the Found layer appears in the order of the excavation, and the viewer steps through its years (Lane 009 on Opus 5.5, effort high; reviewed by Astra 6.2; D44, D49, D68) | carried out 2026-12-08: the dig's years as data with a check against T8, Found by the dig's year, a control and a caption; Part D (the streets by their own years) stopped. Checked by the integrator and merged into the integrator's branch the same day. Astra's review found eleven things; ten were mended by the integrator and the eleventh, the paving (L-L10), stands by Chad's ruling. Chad chose a play of 3 seconds, the first time Found is chosen in a visit (D69), and settled four things (D70). Published by Chad's push, after his own look |
| 008 | `008-plant-data.md`: every plant's form and months in one file, copied from the checked tables (Gemini 4 Neon, high, by `agy`; D61) | carried out and checked 2026-12-07: 744 cells, 8 corrected (`docs/research/verification/008-plant-data.md`). **Merged**, on `main` and on GitHub since Chad's push of 2026-12-07 |
| 007 | `007-pre-kameni-and-the-ring.md`: redraw the island in the bay with the ring's shore, so that the restored land comes nearer 17.1 km³ (Fable 5.2, effort high, D14, D57) | carried out 2026-12-03: 15.59 km³, rounded dome (D58, D59). Checked by the integrator on 2026-12-06; **merged**, on `main` and on GitHub since Chad's push (reported 2026-12-07) |
| 006 | `006-opening-page.md`: the opening page as the entrance to a heritage site, in three looks (built by the integrator's session, an exception to D14; D53, D55) | merged and published 2026-11-21 |
| 005 | `005-plants-and-ground.md`: what grew on Thera, through the year (Fable 5.2, effort high, D14, D39) | carried out 2026-12-07: the ground, fields, trees and scrub, 22 plants that follow the year; Part D and the pea left out. A sky black on an iPad and an iPhone was mended the same day, and the visitor's start moved. **Merged** and pushed by Chad that day (GitHub's `main` at `1341a18`); checked by the integrator afterwards. Record: `docs/plants/README.md`; liberties V-L1 to V-L16 |
| 004 | `004-layers-and-time.md`: the three layers with their fade, a date the viewer can move, and more land in the ring (Fable 5.2, effort high, D14, D39, D41) | merged and published 2026-11-21, with 006; its choices decided 2026-12-02 (D56) |
| 003 | `003-measuring-spike.md`: measure the design for layers and time before it is built (Fable 5.2, effort high, D14, D39) | merged into `main` 2026-11-20 (`ea8cb18`) |
| 002 | `002-town-of-akrotiri.md`: the town at Akrotiri from outside, and walking (Fable 5.2, D14) | merged into `main` 2026-11-18 (`54755e1`) |
| 001 | `001-terrain-and-sea.md`: Thera's land, sea and sky in 1615 BCE (Fable 5.2, D14) | merged into `main` 2026-11-18 (`7651a39`) |
