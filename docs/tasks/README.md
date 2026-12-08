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

| # | Order | Status |
|---|---|---|
| 009 | `009-order-of-the-dig.md`: the Found layer appears in the order of the excavation, and the viewer steps through its years (Lane 009 on Opus 5.5, effort high; reviewed by Astra 6.2; D44, D49, D68) | carried out 2026-12-08: the dig's years as data with a check against T8, Found by the dig's year, a control and a caption; Part D (the streets by their own years) stopped. Checked by the integrator and merged into the integrator's branch the same day. Astra's review found eleven things; ten were mended by the integrator and the eleventh, the paving (L-L10), stands by Chad's ruling. Chad chose a play of 3 seconds, the first time Found is chosen in a visit (D69), and settled four things (D70). Published by Chad's push, after his own look |
| 008 | `008-plant-data.md`: every plant's form and months in one file, copied from the checked tables (Gemini 4 Neon, high, by `agy`; D61) | carried out and checked 2026-12-07: 744 cells, 8 corrected (`docs/research/verification/008-plant-data.md`). **Merged**, on `main` and on GitHub since Chad's push of 2026-12-07 |
| 007 | `007-pre-kameni-and-the-ring.md`: redraw the island in the bay with the ring's shore, so that the restored land comes nearer 17.1 km³ (Fable 5.2, effort high, D14, D57) | carried out 2026-12-03: 15.59 km³, rounded dome (D58, D59). Checked by the integrator on 2026-12-06; **merged**, on `main` and on GitHub since Chad's push (reported 2026-12-07) |
| 006 | `006-opening-page.md`: the opening page as the entrance to a heritage site, in three looks (built by the integrator's session, an exception to D14; D53, D55) | merged and published 2026-11-21 |
| 005 | `005-plants-and-ground.md`: what grew on Thera, through the year (Fable 5.2, effort high, D14, D39) | carried out 2026-12-07: the ground, fields, trees and scrub, 22 plants that follow the year; Part D and the pea left out. A sky black on an iPad and an iPhone was mended the same day, and the visitor's start moved. **Merged** and pushed by Chad that day (GitHub's `main` at `1341a18`); checked by the integrator afterwards. Record: `docs/plants/README.md`; liberties V-L1 to V-L16 |
| 004 | `004-layers-and-time.md`: the three layers with their fade, a date the viewer can move, and more land in the ring (Fable 5.2, effort high, D14, D39, D41) | merged and published 2026-11-21, with 006; its choices decided 2026-12-02 (D56) |
| 003 | `003-measuring-spike.md`: measure the design for layers and time before it is built (Fable 5.2, effort high, D14, D39) | merged into `main` 2026-11-20 (`ea8cb18`) |
| 002 | `002-town-of-akrotiri.md`: the town at Akrotiri from outside, and walking (Fable 5.2, D14) | merged into `main` 2026-11-18 (`54755e1`) |
| 001 | `001-terrain-and-sea.md`: Thera's land, sea and sky in 1615 BCE (Fable 5.2, D14) | merged into `main` 2026-11-18 (`7651a39`) |
