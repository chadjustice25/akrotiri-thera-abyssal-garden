# 018-the-years-of-the-end: the year becomes a control, and it reaches the damaged town and the island the eruption left
**Status:** open · **Branch:** `task/018-the-years-of-the-end`

Written on 2026-12-11 by a Claude Fable 5.2 agent, as a draft that neither the integrator nor Chad has read. Chad decided what it builds in November (D34, D37); the research on the end is in and checked (lane T7). **The record is thin in two places, and the order says so where it matters:** the check cannot yet say which earthquake each clearing feature belongs to, and nothing checked draws the island as it stood just after the eruption. The questions that are Chad's are written to their leanings, marked **(leaning)**, and called "O-new" until the integrator numbers them.

It runs as **Lane 018** on Claude Fable 5.2 at effort high (D14), and its branch is reviewed by another maker's model, Astra 6.2 at high, before the integrator checks it (D68).

```harness-spec
{
 "spec_version": 1,
 "id": "018-the-years-of-the-end",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/018-the-years-of-the-end",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "tools/town/",
  "tools/terrain/",
  "docs/town/",
  "docs/terrain/",
  "docs/layers/",
  "docs/end/",
  ".gitignore"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/opening-page/",
  "docs/plants/",
  "tools/plants/",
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
  "docs/DECISIONS.md",
  "docs/HISTORICAL_STANDARD.md",
  "docs/STANDARDS_AUDIT.md",
  "docs/ARCHITECTURE.md",
  "docs/WORLD_CLOCK.md",
  "docs/layers/README.md",
  "docs/town/README.md",
  "docs/terrain/README.md",
  "docs/spike/003-measurements.md",
  "docs/research/verification/T7.md",
  "docs/research/verification/T1.md",
  "docs/research/verification/T1b.md",
  "docs/research/verification/T1c.md",
  "docs/tasks/003-measuring-spike.md",
  "docs/tasks/004-layers-and-time.md",
  "docs/tasks/009-order-of-the-dig.md",
  "docs/tasks/011-the-sky.md",
  "tools/town/town.json",
  "tools/town/build.mjs",
  "tools/town/shot.mjs",
  "tools/town/layers.mjs",
  "tools/terrain/build.mjs",
  "tools/terrain/edits.json",
  "tools/terrain/lib.mjs",
  "source/template.html",
  "source/src/main.js",
  "source/src/shaders.js",
  "source/src/world.js",
  "source/src/dev.js",
  "source/src/spike-year.js",
  "source/src/spike-island.js",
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

The world opens in 1628 BCE with the town whole and lived in (D19, D36). Chad decided that the year can be moved (D34) and that Thera's years run through the end: "the damaged and emptied town, the eruption and the island it left" (D37). The page has carried a year since work order 004, with its plumbing and no control, and nothing in it is dated. This order gives the year its control and its first dated things:

1. **The year is a control the viewer moves,** across the span the world clock gives, and every thing that is dated carries its years as data, each with its claim and its grade.
2. **The town of the last months,** only as far as the T7 check passes it: named features at named places, not ruin made up for effect.
3. **The island after the eruption,** in the Inferred layer, as a difference from the island of 1628 BCE.
4. **The eruption itself** is offered last and may stop (Part D).

**Measure first, then build.** Part A changes what a viewer can do but puts nothing new about the past into the world; it also prices Part C. The lane then stops for Chad's choices. Parts B and C build what he chose. Work orders 003 and 007 proved this shape.

**The evidence sets the limits.** Ruin is easy to invent and the people who dug this town may open the page. A damaged wall, a heap or a fallen stair that no checked row places is not drawn. Stopping a part short, with the reason written down, is a good result.

## Decisions this order rests on

| | |
|---|---|
| D19, D36 | In the opening year the town is whole and thriving. Nothing of the last phase is shown in 1628 BCE. |
| D34 | The year can be moved; every thing carries the years it stands for, with a grade for that dating; a thing with no dated beginning or end stands for the whole span. |
| D37 | The years run through the end. "The slider reaches across the standard's window, about 1800–1500 BCE, unless Chad sets another span." What the end looks like "rests on lane T7 and its check, and on new research where they are thin". |
| D31, D38 | Three layers. What the evidence points to is Inferred. |
| D33 | The date and the hour move; the sky is to be computed (order 011). |
| D62 | The look aimed for is photorealism in every layer; a finish that is invented is a liberty. |
| D69, D70 | The dig's own year is a second year, in Found only. This order does not change it. |

Not decided, and not to be decided by the lane: the year the eruption stands at on the control, how the eruption itself is passed, and how coarsely the later island is stored (`docs/ARCHITECTURE.md` §9, row 6). They are in "Choices for Chad".

## Read first

Everything in the header's `read_first`:

- The rules and where things stand: `AGENTS.md`, `HANDOFF.md`, `LESSONS.md`, `docs/DECISIONS.md`, `docs/HISTORICAL_STANDARD.md`, `docs/STANDARDS_AUDIT.md`, `docs/ARCHITECTURE.md`, `docs/WORLD_CLOCK.md`.
- The records: `docs/layers/README.md`, `docs/town/README.md`, `docs/terrain/README.md`, `docs/spike/003-measurements.md`.
- The checks of the research: `docs/research/verification/T7.md`, `docs/research/verification/T1.md`, `docs/research/verification/T1b.md`, `docs/research/verification/T1c.md`.
- The orders it follows: `docs/tasks/003-measuring-spike.md`, `docs/tasks/004-layers-and-time.md`, `docs/tasks/009-order-of-the-dig.md`, `docs/tasks/011-the-sky.md`.
- The tools: `tools/town/town.json`, `tools/town/build.mjs`, `tools/town/shot.mjs`, `tools/town/layers.mjs`, `tools/terrain/build.mjs`, `tools/terrain/edits.json`, `tools/terrain/lib.mjs`.
- The page: `source/template.html`, `source/src/main.js`, `source/src/shaders.js`, `source/src/world.js`, `source/src/dev.js`, `source/src/spike-year.js`, `source/src/spike-island.js`.
- The checks, which the lane reads and may not change: `checks/build.sh`, `checks/views.mjs`.

Above all the T7 check's "Corrections to apply before building", its "Can the timeline be used?" table and its "Gaps"; `docs/WORLD_CLOCK.md` §2; `docs/layers/README.md` §3 and §10; `docs/ARCHITECTURE.md` §4 and §11; and `docs/STANDARDS_AUDIT.md` §5 before any work on Parts B to D.

### How the page works today, as mapped on 2026-12-11

A read-only map by the agent that wrote this order. **Each line is a claim: check it against the code before relying on it** (`LESSONS.md`, work order 009).

- **The year exists and nothing uses it.** `source/src/main.js` holds `F[YEAR]`, `yearTo` (1628) and `setYear(y)`; the year glides at 12 years a second and reaches every shader beside the layer and the day. `docs/layers/README.md` §3: "nothing in the released page calls the third".
- **The town's table already has a first and a last year a row** (`struct TB`, written from `tools/town/build.mjs`), and `vis()` in `source/src/shaders.js` already multiplies by them. Every row stands for the whole span, so the control would move and nothing would change.
- **A building can be hidden by its years, not changed.** The table gives a row one window of years. A building that is whole until a year and damaged after it needs two things with two windows, or a new field. Nothing carries a state of damage.
- **The development build has a year prototype:** `source/src/spike-year.js` gives four buildings years by dice, and the `U` and `I` keys move the year. It is not in the released page.
- **The plants carry no years** (`tools/plants/rules.json` has days, not years), and neither do the land's edits in `tools/terrain/edits.json`.
- **A second island was measured and not kept.** `node tools/terrain/build.mjs --second` writes today's island on the page's grid as `source/src/spike-island.js`, a difference from the island of 1628 BCE. `docs/spike/003-measurements.md` gives it as 41.3 kB of page, 28.6 kB with heights to 2 m, 133 MB of GPU memory on High and 37 MB on Medium and Low, and blending inside the noise. Those are one Mac's figures of 2026-11-19, on a stand-in: measure again.
- **That stand-in is today's island, not the island the eruption left.** The spike says so itself.
- **The dig's year is a different number** (`F[DIG]`), moves only in Found, and has its own row in the menu. Two "years" will sit in one menu.
- **One sentence of the page becomes untrue.** `source/template.html`, `#pe`: "Centred on 1628 BCE, on the high (radiocarbon) chronology. The hour and the season can be moved now, and the Found layer can be stepped through the years of the excavation. The years on either side of 1628 BCE, through the eruption, are to come."
- **The shared per-frame block is full** (96 floats; work order 009 put its second year in the town's table for that reason).

### The checked claims this order builds from

From `docs/research/verification/T7.md` (rows as corrected there) and `docs/WORLD_CLOCK.md`. The lane copies each row's wording from the check, not from this table.

| What | Rows | Grade | Limit |
|---|---|---|---|
| The eruption's date range: 1613–1602 BC at 68.3%, 1618–1584 BC at 95.4% | WORLD_CLOCK §2 (X1n D2) | B | No source fixes the end to a year. |
| The earliest the town can have stood damaged, about 1623 BCE | WORLD_CLOCK §2 | INFERENCE | The clock's own inference. |
| Earthquake damage before the eruption; pumice froze a partial ruin | T7#1 | A | From an abstract. |
| Two earthquakes, not one; the decades and the tens of days measure different intervals | T7 Corrections 1–3, #6, #16, #46 | B | **Which earthquake each street heap belongs to is open** (Correction 2). |
| Return to clear and rebuild: walled upper doors, new walls, pots, baskets and beds moved outside | T7#9 | A | "A short interval". No row places each in a street. |
| Rubble heaped in main streets behind dry-stone walls | T7#11 | A | Which earthquake: open. |
| Debris left in streets, for example south of Xeste 4 | T7#12 | A | One place named. |
| West House, an upper bedroom half plastered, vessels of plaster and paint | T7#13 | A | An interior; the page has none. |
| Doors shut; valuables taken; no bodies | T7#17, #18, #28 | A / B | Holds for the tenth of the town that is dug (#32). |
| A thin precursory layer, clearest in open spaces | T7#25, #26, #39 | A / B | |
| Four main phases; fall up to 6 m | T7#48, #49 | A | |
| Flows through the town, at least four, two cut deep; the seaward part of Xeste 3 eroded | T7#61 | read the row for its grade | |
| Collapse 33.1 ± 1.2 km³; a caldera of about 83 km² | T7#66 | B | A volume and an area, not a map. |
| The makeshift camp | T7#5 | — | **The Ministry's supposition, not a find. Not built.** |

**What the check does not hold, and the lane does not supply:** a list of which building was damaged how; a plan of the heaps; the height of any fallen wall; a map of the deposits' thickness (liberty T-L1); a drawn shore or surface for the island just after the eruption. The check's own "Gaps" names the excavators' yearly reports as what would assign each clearing feature to its earthquake.

## You may change

- The page: `index.html` (only as a fresh build), `source/src/`, `source/template.html`.
- The tools: `tools/town/`, `tools/terrain/`.
- The records: `docs/town/`, `docs/terrain/`, `docs/layers/`, and a new record for this order in `docs/end/`.
- `.gitignore`, if a tool gains a cache.

Nothing else. The standard's liberties table is the integrator's: list each new or reworded liberty in the record and in the final report.

## What the lane owes

- Commit each part on its branch. Do not push, do not merge, and do not edit the integrator's files.
- The Result comes back in the lane's final report; the integrator pastes it into this order.
- **The closing report does not tell Chad to merge, and does not tell him which page to judge.** The integrator merges and publishes, and Chad asks the integrator which page to look at.
- Say who looked at every picture. Say that no iPad or phone has seen any of it.

## Build

### Part A: the year as a control, the years as data, and the price of the later island

1. **One year control, never two.** Order 011 offers a year control as one of its choices. If 011 is merged and built one, this order extends it (its reach, its marks) and adds no second control in `source/template.html`. If 011 is merged without one, or is not merged, this order builds it on `setYear` in `source/src/main.js`. Say in the record which case held.
2. **Its reach (leaning):** the standard's window, as D37 says, with marks at 1628 BCE and at each dated thing. Build the control so that the reach is one number in `tools/town/town.json`.
3. **The years as data.** In `tools/town/town.json`, a timeline: each entry a thing, its first and last year, its claim and its grade, and a field that says whether the year is a find, a range or a liberty. `tools/town/build.mjs` writes the years into the table's rows. A check script beside `tools/town/dig-check.mjs` compares every entry with the row it cites, and is fed wrong inputs by the reviewer, not only by the lane.
4. **The words.** In `source/template.html`, replace the last sentence of `#pe`, quoted above ("The years on either side of 1628 BCE, through the eruption, are to come."), with one that says what the year control now reaches. Every other label is built from a field of the data. Change no other sentence unless this order makes it untrue, and then report it.
5. **The two years told apart.** The menu in `source/template.html` names the world's year and the excavation's year so that neither is taken for the other.
6. **The price of Part C,** measured in the development build only: run `node tools/terrain/build.mjs --second` again on today's land (the land changed in work orders 004 and 007), and report the page's bytes at each way of storing it, the GPU memory at each detail level, and the frame time blended, twice, with the runs that disagree. If order 010 is merged, use its `#measure` and its budget; if not, say so and use the views floor.
7. **Stop, and put the choices to Chad** (below). Part A may be merged by itself: with nothing dated the control moves the sky (after 011) and nothing else, and the page says so.

| State | By the control | By a key | By itself |
|---|---|---|---|
| Layer Found, dig at a year | the lane fills each cell: what the viewer sees | | |
| Layer Inferred | | | |
| Menu open | | | |
| A change of layer running | | | |
| A play of the dig running | | | |
| On foot inside the town | | | |
| On foot where the land of that year is sea or air | | | |
| Touch | | | |

### Part B: the town of the last months

Only what a row above places. In `tools/town/town.json` and `tools/town/build.mjs`:

1. Debris in the street south of Xeste 4 (T7#12), as a thing with years in `tools/town/town.json`.
2. Nothing else unless the lane finds, in `docs/research/verification/T7.md`, a row that names the place. Heaps "in main streets" (T7#11) name no street in the check's row except through the Ministry's caption for Telchines Street, and which earthquake they belong to is open: **not built**, and listed under Known gaps.
3. The years it stands for are a range from the clock, shown as a range, never as one year.

**Part B is expected to be small.** If it comes to one or two things, say so plainly in the page's own words built from data ("of the town's last months the checked record places only…"). If Part B stops, Parts A and C stand without it, and the town stays whole until the year of the eruption.

### Part C: the island after

In `tools/terrain/` and `source/src/`, in the Inferred layer:

1. The later island as a second surface the year blends to, stored in the way Chad chose, made only when the year comes near it (`docs/ARCHITECTURE.md` §4.3 and §6).
2. **What surface.** Today's island is the only one `tools/terrain/build.mjs` holds. Whether today's islands in the bay, today's shore and today's erosion stood then must come from a checked row of T1, T1b, T1c or T7; where no row says, it is a question for the integrator and a liberty, not something to supply. The record names every such liberty.
3. The town under it: buried, not drawn, from the year of the eruption on (the years in `tools/town/town.json`). The plants: not drawn on the new surface, since nothing checked says what grew when.
4. A walker, the nine viewpoints and the sea follow the surface of the year shown (`source/src/main.js`, `source/src/world.js`).
5. `#diag` gains a band if a pass is added.

If Part C stops, the year control ends at the year of the eruption and the page says that the island after is to come.

### Part D (may stop): the eruption itself

**It stops unless Chad has chosen it** (below). The standard counts a spectacle shown as fact as a claim, and the audit's §5 asks that a real-looking picture not carry more certainty than its evidence. **(leaning)** The year passes the eruption as a break: a caption built from the data's fields names the four phases and their figures with their grades (T7#48 to #66), and no plume, flow or wave is drawn. If chosen, each thing drawn names its row, and the plume heights are those of T7#41 and #51.

### Choices for Chad: one small chooser, not a gallery

One page, **Thera End 018**, with a pick button on each option and a note box, whose answer a session can read. Every option is built and checked, not only the leaning.

- **O-new 1: how far the year reaches.** The whole window (leaning, D37) or a shorter span round the town's life.
- **O-new 2: the year the eruption stands at.** No source fixes it. Options: the middle of the 68.3% range, written as a liberty (leaning); or no single year, the control showing the range as a band.
- **O-new 3: how the later island is stored,** with the measured bytes and memory beside each option.
- **O-new 4: the eruption itself:** a break with a caption (leaning), or Part D.
- **O-new 5: Part B if it is one or two things:** shown as they are (leaning), or held until the excavators' reports are read.

### The record

`docs/end/README.md`: what is shown and what it rests on, row by row; every liberty; what was measured, with the commands; who looked; and that no iPad or phone has seen it.

## Measure

- `checks/build.sh` on its own line.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`, at the opening year and at the last year the control reaches.
- `node tools/town/layers.mjs` for a change of year at each detail level, with a missing reading marked as missing.
- A scripted run that reads the page's state every half second through each cell of the table above (`tools/town/shot.mjs`).

## Known gaps

- **Which earthquake each clearing feature belongs to** (T7 Correction 2). The excavators' yearly reports would settle it; no lane has read them for this.
- **No drawn island for the years just after the eruption.** A research lane may be needed before Part C can be more than today's island with liberties.
- No interior, so the West House bedroom (T7#13) cannot be shown.
- The abandonment evidence holds for about a tenth of the town (T7#32).
- Every timing is one Mac's. A second island's memory is the likeliest thing to fail on a phone.

## Done when

- `checks/build.sh` PASSes, run on its own line.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` PASSes at the opening year and at the last year the control reaches.
- At 1628 BCE the page is the same picture as before this order, view by view: `node tools/town/shot.mjs` takes each view before and after, and the record gives the count of pixels that differ.
- The years' check script passes, and fails on wrong inputs: `node tools/town/years-check.mjs` (the lane writes it beside `tools/town/dig-check.mjs`).
- `node tools/town/dig-check.mjs` still PASSes: the dig's years are untouched.
- `node tools/town/layers.mjs --quick` holds the frame rate through a change of year at High and at Low, with a missing reading marked as missing.
- Every thing with years names its row and grade in `tools/town/town.json`, and `git diff main -- source/template.html` shows no sentence about the past that was written by the lane.
- `docs/end/README.md` is written, with the list of liberties, and the chooser has been put to Chad.

## Out of scope

People, animals, ships, interiors, the sky (order 011), the town's finish (order 013), the plants' look (order 014), the years before the town, and any other place.

## Result

## Review
