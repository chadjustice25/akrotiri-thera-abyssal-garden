# 011-the-sky: the sun, the moon and the stars where they stood
**Status:** merged · **Branch:** `task/011-the-sky`

Written on 2026-12-11 by a session Chad asked for the next work orders, from the records and a read-only map of the code. **Read on 2026-12-17 for the integrator (by an Opus agent, spot-checked by the integrator) and corrected from Chad's answers of that day** (D71, D72, D73, D74, D75, D76). D76 split it: this order builds the sun, the moon and the stars; **the air and its light, which were its Part C, are now work order 026 (`docs/tasks/026-the-air.md`).** **Corrected again on 2026-12-26 by the integrator against research lane T9 and its check** (`docs/research/verification/T9.md`), with the catalogues' terms and JPL Horizons' clock read that day at their sources.

**What it waits for.** By D71 it is the second of the builds: it starts when work order 010 (the page measures itself) is merged, and reads 010's record as its budget. Research lane T9 has run and is checked (2026-12-18 and 19): **what its check confirmed may be built from, by claim number, and what it marked wrong or could not check may not** ("What this order builds from" below). **One thing must be settled before the integrator merges it, not before it starts:** a check of the sources it builds from by an agent that did not write them (historical law 6; "Before it is merged" below). Chad chose the star catalogue on 2026-12-26 (D96).

Chad decided a computed sky in November (D33, D34) and said how it is to be reached: the way Beyond the Gates of Uruk's is (2026-11-18).

It runs as **Lane 011** on Claude Fable 5.2 at effort high (D14, D72: the build, and the hardest lighting passes), and its branch is reviewed by another maker's model, Astra 6.3 at effort high (D72; unghost's `ROUTING.md` §4), before the integrator checks it.

```harness-spec
{
 "spec_version": 1,
 "id": "011-the-sky",
 "family": "code",
 "task_type": "procedural-world",
 "status": "merged",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/011-the-sky",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "source/build.mjs",
  "tools/sky/",
  "docs/sky/",
  "docs/layers/",
  ".gitignore"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/opening-page/",
  "docs/terrain/",
  "docs/town/",
  "docs/plants/",
  "docs/measure/",
  "tools/terrain/",
  "tools/town/",
  "tools/plants/",
  "tools/measure/",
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
  "docs/tasks/010-the-page-measures-itself.md",
  "docs/tasks/026-the-air.md",
  "docs/DECISIONS.md",
  "docs/HISTORICAL_STANDARD.md",
  "docs/STANDARDS_AUDIT.md",
  "docs/ARCHITECTURE.md",
  "docs/WORLD_CLOCK.md",
  "docs/layers/README.md",
  "docs/plants/README.md",
  "docs/terrain/README.md",
  "docs/town/README.md",
  "docs/research/verification/T2b.md",
  "docs/research/verification/T9.md",
  "docs/research/carbon/T9a_Carbon.md",
  "docs/research/claude/T9b_Claude.md",
  "docs/tasks/005-plants-and-ground.md",
  "tools/terrain/lib.mjs",
  "tools/town/shot.mjs",
  "tools/town/layers.mjs",
  "source/build.mjs",
  "source/template.html",
  "source/src/main.js",
  "source/src/shaders.js",
  "source/src/world.js",
  "source/src/dev.js",
  "source/src/quality.js",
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

Today the sun goes round its year at an even pace, the stars are a random field that does not turn, and there is no moon (liberties L-L4 and T-L12). This order replaces that with a sky computed for the place, the date, the hour and the year shown:

1. **The sun and the moon stand where a published model puts them** for Akrotiri at the instant shown, the moon with its phase. The model's error is measured against NASA's JPL Horizons ephemeris by a script, written into the record, and told to the viewer in one plain sentence.
2. **The stars are the real bright stars,** from ESA's Hipparcos catalogue (D96) carried inside the page as code, moved to the year shown and turning with the hour.
3. **The Milky Way is placed by its real coordinates** (D76): a band made in code, its detail a liberty.
4. **The planets,** if the first three leave room (Part D may stop).

**The air is not in this order.** The physically based sky, the moon's light and shadows on the land, the moon's glint on the sea and the exposure at night are work order 026, which follows this one (D76). Here the air, the haze and the night's light on the land stay as they are.

**A computed sky is a model with an error, and the page says so.** It is not an observation from 1628 BCE. Its grades are those D75 added to the standard's §3: **A** for a position computed by a published model whose stated error for the date is below what the eye can tell and which does not depend on the uncertainty of the Earth's rotation (ΔT); **B** for a position or time that depends on ΔT where ΔT's uncertainty changes what a viewer would see (for example the moon's place against the horizon at a given hour); **C** for everything else about the sky: its colours and brightness as drawn, the Milky Way's detail and the moon's markings. The record gives each body its grade, with the figures that decide it.

**No event is shown as a fact.** This order builds no eclipse, no jump to an event and no label that says a thing was seen on a day. Research lane T9 has listed and graded them (every eclipse it lists is grade B, because each turns on ΔT); showing them waits for an order of its own. Part A says what the model does when the sun and the moon line up.

**The sky adds no claim about the town.** It changes where the sun stands and what is in the sky. The nine views may change a little, since the sun moves; the order asks for them before and after, side by side.

## Decisions this order rests on

| | |
|---|---|
| D33 | The viewer moves the time of day and the date. "The sky is then computed for the date and the place, not drawn, by the method Beyond the Gates of Uruk uses; liberty T-L12 ends with it." Jumps to eclipses are part of D33 and **not part of this order** |
| D34, D37 | The year can be moved, and the sky is seen to change with it: "the planets on their courses". D37 closed the question of its reach (O18): about 1800–1500 BCE, the standard's window. The released page has no control for the year today, and this order adds none (D76) |
| D36 | The world opens in 1628 BCE |
| D71 | The builds run one at a time: 010, then this order, then 012 and the rest. The air (026) comes after the builds D71 lists |
| D72 | Fable 5.2 builds; Astra 6.3 at high reviews the branch before the integrator checks it |
| D73 | A chooser page is built only where pictures decide. This order's choices are answered in words, so it builds none |
| D74 | The lane can be paused and resumed without loss |
| D75 | How a computed sky is graded (the standard's §3, "For a computed sky") |
| D76 | Years about 1800–1500 BCE; the star catalogue chosen only after its terms are quoted from its maker's page, Uruk's approval not carried over; the split, with a check against JPL Horizons; a night readable to the eye, with T-L17 reworded rather than ended; the Milky Way by real coordinates; the date's season with the moon's phase; no year control here, because 018 owns it |
| D96 | The stars come from Hipparcos; Gaia gives only the radial velocities Hipparcos lacks; published measurements give the rest; α Centauri is worked out as a pair |
| D11, D48, engine law 2 | One self-contained page, everything in code, no image, model or sound file. A star catalogue is carried as a generated module, as the terrain and the town are |
| D62, engine law 6 | Photorealism in every layer; no size budget; the frame-pace floor of the views check is the limit. A finish that is invented is a liberty, written once for each kind of thing |
| D43 | Keep the door open for a headset: true directions on the Earth, one camera that every pass reads, nothing that works only on a flat screen without a note |
| D64, D66 | The repository is public and is to be archived with a DOI: whatever data it carries is published |
| Historical law 4; `docs/WORLD_CLOCK.md` §6 | The Aegean has no attested way of counting time: "Show only the season and the moon's phase, never an invented month or year name." No ancient name is given to a star, a planet or a month |
| Historical law 6 | A source is not evidence until it is checked. The sources this order builds from are checked before it is merged ("Before it is merged") |
| Liberties T-L9, T-L11, T-L12, T-L17, L-L4 | What the sky is today: a tilt of 23.89° in local solar time; haze chosen by eye; random stars and no moon; a night far brighter than starlight; a sun at an even pace. This order ends T-L12 and L-L4, rewords T-L9, and proposes the rewording of T-L17 that D76 asks for. T-L11 is 026's |

## Read first

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. Of the lessons, these bear hardest on this order: a number written into a 16-bit float target stays under 65,504; the views check is one Mac's; `#diag` gains a band for a new pass; shader text is squeezed by the build (no `- -`, every texture sample before a branch on a varying); a fact about what a service or a product does comes from the maker's own page; a checking script is fed wrong inputs.
- `docs/tasks/README.md`, "Pausing and resuming" (D74). `docs/tasks/010-the-page-measures-itself.md` and, once 010 is merged, its record `docs/measure/README.md`: the budget this order is held to. `docs/tasks/026-the-air.md`: what was split off, so that nothing here closes a door it needs.
- `docs/DECISIONS.md`: the decisions in the table above. `docs/HISTORICAL_STANDARD.md`: the six laws, §3 (the grades, and the lines D28, D50 and D75 added to them), §6 (rows T-L9 to T-L12, T-L17 and L-L4). `docs/STANDARDS_AUDIT.md`: its summary and its §5 on photorealism.
- `docs/WORLD_CLOCK.md`: §1 and §6. The page's date is a seasonal one, and the page names no calendar of the time.
- `docs/layers/README.md` §3a: how the date, the hour and the year move today, and what follows them. `docs/plants/README.md` §12: the sky that was black on an iPad, and `#diag`. `docs/tasks/005-plants-and-ground.md`, its Result and Review: the same mend as the order recorded it.
- `docs/terrain/README.md` and `tools/terrain/lib.mjs`, lines 4 to 8: the world's frame (x east, z south, in metres from 36.405 N, 25.405 E). `docs/town/README.md` §1 and `docs/research/verification/T2b.md`, correction 1: where the town stands.
- `docs/research/verification/T9.md`: the check of the research lane on the sky. **Read it before the two reports it checks** (`docs/research/carbon/T9a_Carbon.md`, topics A and B: the ephemerides, ΔT, precession, the stars, the licences; `docs/research/claude/T9b_Claude.md`, topics C to G: the events and the sun's year). Its §2 lists what is wrong in them and its §3 the numbers as checked. Where a report and the check differ, the check holds.
- `docs/ARCHITECTURE.md` §4 (one visibility function for layer, year and season), §6 (performance) and §12 (headsets).
- **Uruk's method note, outside this repository (read only): `~/Developer/beyond-gates-uruk/docs/research/2026-10-19-sky-ephemeris.md`.** It is the method D33 names. Read all of it, and that project's `HANDOFF.md` for what of the sky was finished after the note was written. Its code is GDScript and Python in another engine: carry the method over, not the files. **Its fitted terms are valid only for 3500 to 2500 BCE** (the note's §3), so Thera needs its own fit or a model good across 1800–1500 BCE.
- `source/src/world.js` (`LAT`, `TILT`, `DAY0`, `declAt`, `sunAt`, `hoursTo`, `TIMES`, `hourOf`, `SUNE`, `sunLight`), `source/src/main.js` (`setSun`, `setDay`, `setTime`, the glide of the hour and the day in `frame()`, the uniforms in `render()`, `passSky`, `DG` and the six names of the diagnosis bands), `source/src/shaders.js` (`struct G`, `W_SKYLUT`, `skyUV`, `skyL`, `band`, `W_SKY`, the light-shaft pass and its note on 65,504, and every use of `g.sunc`), `source/src/dev.js` (`dev.hour`, `dev.day`, `dev.year`, `dev.look`, `dev.state`, `dev.quiet`), `source/src/quality.js` (the three detail levels), `source/template.html` (the Date row, the about text `#x`, the key list `#k`).
- `source/build.mjs`: the fixed `FILES` list at line 17. A file in `source/src/` whose name is not in it is not bundled.
- `tools/town/shot.mjs` and `tools/town/layers.mjs`: pictures and frame timings from `dev.html`. You may not change them; use them, or write the sky's own beside them in the sky's tools folder.
- `checks/build.sh` (the gate) and `checks/views.mjs` (the views check). You may not change either.

### How the page works today, as mapped on 2026-12-11

The session that drafted this order mapped the code by reading it, and the reading of 2026-12-17 added three points (marked). **A map made by an agent is a claim: check each point against the code before relying on it,** and write any difference in the Result.

- **The sun** is `sunAt(hour, dc, out)` in `world.js`: latitude 36.4° (`LAT`), tilt 23.89° (`TILT`, "from Laskar's 1986 series" by its comment), declination from `declAt(day)` at an even pace, the hour in local solar time ("the sun is due south at 12"). There is no longitude anywhere in the page, and no instant: only a day counted from the spring equinox, an hour and a year.
- **The world's frame is on true north** (2026-12-17). `tools/terrain/lib.mjs` (lines 4 to 8) turns a longitude into x and a latitude into z each by one multiplication from 36.405 N, 25.405 E, so z runs due south along every meridian and the grid's north is true north. The sky needs no turn for it. Confirm it from the code and state it in the record.
- **`setSun()` in `main.js`** writes the sun's direction and the wind into `UB[48..51]`, the sunlight at sea level and a night value into `UB[60..63]`, and both shadow maps. The shadow map looks along the sun's rays with the sun's height held at 0.03 or more: by its comment, "a sun under the horizon lights nothing". **Nothing casts a shadow at night.**
- **The named moments** (`TIMES`, `hourOf`, `hoursTo` in `world.js`). By the comment above `TIMES`, Dawn, Golden and Dusk are the hours at which the sun stands as high as it did at those hours in late May (1.6° up, 8.6° up, 4.0° down); Afternoon keeps its share of the time from noon to sunset; Noon and Night are 12 and 23.5. **The heights are not stored:** they are computed when the page loads, from the late-May hours (5.02, 18.35, 19.5) under today's sun (`declAt(DAY0)`). So a new sun would move them unless they are held.
- **The exposure** is a curve fitted by hand to the sun's height in `setSun()`: "steady by day, opening up through dusk to a night lit only by stars (far brighter than the eye would see it)". It is 026's.
- **The sky's colours** are a table of 192 × 108 (`tSky`, drawn by `W_SKYLUT` every frame). **The table is turned to the sun:** `skyUV` measures the compass angle from the sun's. It is 026's.
- **The night's light is three constants.** `skyL` adds `vec3f(.0005, .0008, .0016)` at night, and the land's, the town's and the plants' shaders each add `vec3f(.0016, .0022, .004)` at night (search for `g.sunc.w`). This order leaves them as they are; 026 replaces them.
- **The stars and the sun's disc** are drawn in the fragment shader of `W_SKY`. The stars are a hash of the view direction (`rd * 190.`), fixed to the world's axes: **they do not turn with the hour or the date.** The same shader holds bands 4 and 5 of the diagnosis and the branch that draws only water when the camera is under the sea.
- **`struct G` is full:** 96 floats (`vp`, `sm`, `cam`, `right`, `up`, `fwd`, `sun`, `res`, `mis`, `sunc`, `tm`, `ly`, `pt`, `pb`, `se`), shared by every shader through `S_G`. A moon and a rotation for the stars need a wider block or a buffer of their own. Work order 009 put its second year into the town's table for the same reason (`docs/layers/README.md` §10). Leave room for 026's second light.
- **The sea** reflects `skyL` and adds the sun's glint from `g.sun` and `g.sunc`. It reflects no star, and would reflect no moon.
- **The scene's targets are 16-bit floats** (`HDR = 'rgba16float'`). The sun's disc is drawn at 45 times `g.sunc`. Anything brighter, or any distance, depth or radiance in real units, must be held under 65,504 in the shader (work order 005's lesson; the sky was black on an iPad for this reason).
- **The date's text** is made in `setDay()` from a table of month lengths that starts at "20 Mar". The year has 365 days. The ground and the plants read the same day (`UB[92..95]`, `docs/plants/README.md`), so **"the day" must stay a count of days from the spring equinox,** or the plants move.
- **The page's own text says nothing about the stars or the moon.** A search of the template on 2026-12-11 for "star", "moon" and "sky" found only the date's sentence in the about text `#x`. The random stars are recorded in the standard (T-L12) and not told to the viewer.
- **The about text `#x` carries four data notices** (2026-12-17): the town's plan after Dörrbecker on Wikimedia Commons, OpenStreetMap, Copernicus WorldDEM-30 and EMODnet, then the engine's credit.
- **Stale text** (2026-12-17). The comment above `setSun()` in `main.js` (near line 364) and `docs/layers/README.md` §3a both say the ground is bare all year. Since work order 005 the ground and the plants follow the date. Both are mended by this order, since it rewrites what follows the date.
- **The views check photographs one moment,** the afternoon of late May that the page opens on. It sees no night and no twilight.
- **There are no clouds in the page** (no "cloud" in `shaders.js`), and `docs/layers/README.md` §3a says: "No winter is invented: no rain, no cloud, no green."

### What this order builds from

Research lane T9 has now checked part of this (rows marked T9 below; claims 1 to 30 are T9a's, 101 to 145 T9b's). **This order still states nothing about what was seen from Thera.** It builds from published astronomy and from data, each named in the record with where and when it was read:

| What | Named in Uruk's note as | Status here |
|---|---|---|
| The planets' and the Earth's paths | Standish and Williams (1992), with corrections fitted to JPL's DE441 | **A fit is needed for Jupiter and Saturn.** JPL's own table of these elements states errors of 600″ and 1000″ in longitude for them, 100″ for Mars, 40″ for Venus, 20″ for Mercury and 40″ for the Earth (T9#7, confirmed). VSOP87 is the other way: about 1″ for the Sun and the inner planets as far back as 2000 BCE, but Jupiter and Saturn fall outside its stated span (T9 check, C2; T9a #6 has this wrong), and its README states no licence (T9#145). The lane chooses, says why, and tests against Horizons |
| The moon | Meeus (1998), chapter 47, with corrections fitted to DE441 | not checked by T9: the lane reads the source. T9a's other candidate, ELP/MPP02 (T9#8), could not be checked either. **The reference has an error of its own:** the stated uncertainty of the moon's tidal slowing is 28 m per century squared along its path (Folkner et al. 2014), about 20″ in 1628 BCE (T9 check, C1; not the 7″ of T9a #3) |
| Precession | Vondrák, Capitaine and Wallace (2011) | checked through ERFA's code of it (BSD 3-clause, with an acknowledgment that it derives from SOFA; T9#16); the paper itself could not be opened. The checked poles and obliquities are test answers (Part A) |
| The clock error ΔT | Stephenson, Morrison and Hohenkerk (2016, with the 2020 addendum), "the parabola Horizons itself uses before 721 BCE" | **Three values are in play; see "The clock error, as read" below this table.** The 2020 addendum has not been opened by anyone on this project |
| Refraction | Saemundsson's formula | not checked by T9: the lane reads the source |
| The reference to test against | JPL Horizons (DE441) | used to fit and to test; nothing of it ships but fitted terms and test answers. DE441 covers the years −13,200 to +17,191 (T9#1, confirmed). **No source states its error for the Sun or the planets at 1800–1500 BCE** (T9 check, C9), so the record says that and claims no figure for it |
| The stars | the Yale Bright Star Catalogue, 5th revised edition (1991); Uruk's note also names Hipparcos and HYG | **Hipparcos, with radial velocities from Gaia** (D96). The terms are quoted in Part B |
| The Milky Way's place | not in this table in Uruk's note; its note describes a band placed by galactic coordinates | ERFA's `icrs2g.c` (read 2026-12-26) takes its rotation from the Hipparcos Catalogue (Perryman & ESA 1997, ESA SP-1200): three angles to five decimals that "for canonical purposes are regarded as exact". The lane reads them there and quotes them |

**The clock error, as read.** ΔT in seconds:

| | 1800 BCE | 1628 BCE | 1500 BCE | Where |
|---|---|---|---|---|
| What JPL Horizons uses | 41,384 | 37,555 | 34,826 | its own answers (quantity 30, TDB−UT, at noon UT on 4 April, Julian), asked by the integrator on 2026-12-26. They lie on 65.8 + 31.4576 × ((year − 1825.44) / 100)², the curve Uruk's `sky_parameters.json` holds |
| Stephenson, Morrison and Hohenkerk 2016, eq. 4.1 | 42,364 | 38,408 | 35,589 | T9#11, #12, confirmed for the 2016 paper only |
| NASA's eclipse canon, polynomial | 41,891 | 38,002 | 35,230 | T9#13; the canon's own tables are 170 to 190 s lower (T9 check, C12) |
| One standard error, Huber's model | ± 2,931 | ± 2,314 | ± 1,897 | T9#14, confirmed on NASA's page |

- **The three values differ by up to about 1,000 s, and all lie within one standard error of each other.** None is wrong; the page picks one. **Use Horizons' curve,** so that the page and its reference keep one clock, and say in the record that it was read from Horizons' answers and not from a paper, unless the lane can open the 2020 addendum and finds it there.
- **Do not take the 2016 formula and then compare with Horizons at a UT hour:** the clocks differ by 847 s in 1628 BCE, which puts the moon about 8′ off against the stars and looks like an error of the moon's theory. Compare the theories at the same instant of dynamical time (TT or TDB), and test the clock by itself.
- **Use Huber's figure as the uncertainty.** The ± 0.6 in the 2016 formula (± 715 s in 1628 BCE) is the error of its one coefficient, not of the clock (T9 check, assumption T9-2).

Every other row taken from Uruk's note is that note's statement, copied here, and unchecked unless the row says otherwise. Open each source, or the maker's page for it, before relying on it, and record where and when it was read (`LESSONS.md`: "A search's summary is not the maker's page"). The record's table of sources is what the check before merging reads.

## You may change

- `source/src/` (the page's code; a new generated module for the sky's data, and the sky's code)
- `source/build.mjs`, **for one line only:** the names of the new files in the source folder are added to the fixed list of files at line 17, where the order of the list puts them before the code that reads them. Nothing else in it changes. Without that line the new files are not bundled
- `source/template.html` (the Date row, the about text, the key list; only as Parts A to D say)
- `index.html` (rebuilt from the source folder, never edited by hand)
- `tools/sky/` (new: the tools that fetch, fit, pack and check the sky; their cache is ignored by git)
- `docs/sky/` (new: the sky's record)
- `docs/layers/` (only §3a of its record, the date, and the row L-L4 of its liberties, so that neither is left untrue)
- `.gitignore` (the cache of the sky's tools)

Everything else belongs to the integrator. If this work shows that one of those files is wrong, say so in the Result. That holds for the views check too: it has no run at night, and changing it is not yours.

## What the lane owes

unghost's `~/Developer/agent-lab/unghost/docs/harness/CONTRACTS.md` §1.4 holds for this order. In short:

1. The deliverable is commits on the task branch. Uncommitted work is not done.
2. Never weaken a check or its input to make it pass.
3. Never bend the page to fit a check. If the order, a check and a rule cannot all be met, stop on that item and write it in the Result under **Spec conflict**.
4. A blank this order leaves is a question for the Result, not a thing to fill from memory. That holds above all for a date, a source, a licence, an error figure and a name.
5. Write what got in the way (a refused command, a flaky step) in the Result under **Harness note**.
6. **The lane never merges into `main` and never pushes** (`AGENTS.md` §3). The integrator checks the branch after the review; Chad merges and pushes. The closing report does not tell Chad to merge, to push or which page to judge: he asks the integrator. Do not ask Chad what he saw on his own devices.
7. A request to an outside service (Horizons, a catalogue's server) carries no name, address or other detail of Chad's. Downloads go into the tools' cache or the scratchpad, never into a tracked folder.
8. **Pausing.** The lane follows "Pausing and resuming" in `docs/tasks/README.md` (D74). Its checkpoint file is `.harness/notes/011-checkpoint.md` in its worktree, brought up to date after each finished step; the questions for Chad below are written into it as soon as they arise.

## Build

Commit each part by itself. Stage by path, never `git add -A`.

**The budget.** Work order 010 is merged before this order starts (D71). Read its record, `docs/measure/README.md`, and hold the sky to the headroom it gives on each detail level. Take your own baseline as well (below, "Measure"). If 010's record gives no figure for a case this order meets (night, for one), say so and hold the floor of the views check.

### Part A: the instant, the sun and the moon

- **The place.** The town's plan is centred on 36.35170 N, 25.40345 E, within 10 m: the centre of the drawn walls, in the world's metres x −139, z 5914 (`docs/town/README.md` §1, from `docs/research/verification/T2b.md`, correction 1). Check it against `TNX`, `TNZ` in `world.js` converted by the four numbers of `tools/terrain/lib.mjs`, print both, and use the town's centre as the observer. T9 computed from the Ephorate's point, 36.3517 N, 25.4035 E (T2b#25); print the difference. **The grid's north is true north** (the map above): confirm it and say so in the record, and turn nothing.
- **The instant.** Make one function that turns the three numbers the page has (the year BCE, the day counted from the spring equinox, the hour) into an instant the model can use, and print both forms of a date for it in the development page and the tools: the proleptic Julian calendar date with astronomical year numbering, and the seasonal date, as Uruk's note does. **The day stays a count from the spring equinox of the year shown,** now the equinox the model computes, so the ground and the plants do not move. The year has 365 days in the page and the true year does not: say what happens at the seam. **The page's year runs from spring to spring and the Julian year from January:** the winter solstice the page shows in "1628 BCE" falls in early January of 1627 BCE by the Julian count, and T9's December solstice "of 1628 BCE" (3 January 1628) is the one before the page's year begins. Print both forms and say which is meant wherever a solstice is named.
- **The hour (decided, D91 (4)).** The hour stays local solar time: the sun due south at 12, so that the page's sentence and the named moments stay true. Say in the record how the true sun's uneven pace is taken up. If that cannot be done cleanly, use local mean time and report the sentence as changed. (T9 gives the size of it in 1628 BCE: the true sun runs from 18.5 minutes behind the mean, about 16 February, to 11.9 ahead, about 4 June, Julian; T9#139, as checked.)
- **The sun** at that instant from the model: its direction for Akrotiri, with refraction at the horizon. `declAt` and the even pace go; liberty L-L4 ends.
- **The named moments keep their heights.** Before changing the sun, print the three heights today's code computes for Dawn, Golden and Dusk (by its comment 1.6° up, 8.6° up and 4.0° down) and write them into `world.js` as fixed numbers, so that the new sun does not move them. The late-May hours are then only where the heights came from, and say so in the comment. Afternoon keeps its share of the time from noon to sunset; Noon and Night stay 12 and 23.5. Each moment is solved from the new sun on each day.
- **The moon**: its direction as seen from Akrotiri (not from the Earth's centre), its phase, and which way its lit edge faces. Its disc is drawn at its true size. Its markings are made in code and are a liberty, grade C (no image file: engine law 2). **It lights nothing in this order:** the land, the sea, the town and the plants keep today's night light until 026. Write that as a liberty.
- **The clock error and the grades.** How far the Earth has turned by a given instant is known less well the further back one goes. Take ΔT and its uncertainty at 1800, 1628 and 1500 BCE from "The clock error, as read" above. Then work out, for the sun, the moon, each planet built and the stars, whether its place at a shown hour depends on ΔT, given how the hour is tied (with local solar time, the hour is fixed by the sun itself), and by how much across that uncertainty, in degrees and, for the moon, in widths of its own disc. **Grade each body by D75 from those figures** (A if its place does not depend on ΔT and the model's stated error is below what the eye can tell; B if ΔT's uncertainty changes what a viewer would see), and write the figures and grades into the record. The integrator's own estimate, for the lane to beat or correct: at a fixed hour of local solar time in 1628 BCE, one standard error of ΔT moves the moon about 20′ against the horizon (0.6 of its disc) and two about 39′; it moves the stars about 1.6′ and 3.2′, because the sun they are timed by has moved among them. (T9#15's 21.2′ is the moon's shift against the stars.) That makes the moon's place at a given hour **B**. For the stars and the planets, say how far ΔT moves them and whether a viewer would see it. **Put one plain sentence about it in the page** (the about text `#x`), built from those figures. Write no figure you have not computed or read at the source.
- **When the sun and the moon line up.** The model will sometimes put the new moon across the sun, or the full moon in the Earth's shadow. This order draws neither: the day does not darken, the moon is not reddened, and a new moon does not cover the sun's disc. Write that as a liberty ("the model's eclipses are not shown: which of them could be seen from Thera depends on the clock error, and is not shown yet"). T9 found 52 eclipses of the sun of half or more at Akrotiri in 1800–1500 BCE at the canon's ΔT, and 1 of them central there (T9 check, §3): this will happen in the page, so the liberty is not an idle one. Leave one function that an events order can call for the sun's and the moon's places at an instant, and say in the record where it is.
- **The check against JPL Horizons.** Write a check in the sky's tools folder, run as `node tools/sky/check.mjs`. It imports the very functions the page uses, compares them with reference answers fetched from JPL Horizons and saved in the tools folder (at instants spread across 1800–1500 BCE and at hours the fit never sampled), prints the table of worst errors by body, and exits 0 only inside tolerances that the record states and justifies. It also checks the model's spring equinox against the reference, and the two forms of the date against each other. **It checks a second set of answers that do not come from Horizons,** T9's numbers as its check confirmed them (§3 of `docs/research/verification/T9.md`; take them from there, not from the reports):
  - 1628 BCE, Julian, UT at the canon's ΔT: spring equinox 4 April 13:18, June solstice 7 July 20:23, September equinox 6 October 22:21, December solstice 3 January **01:41** (T9b #136 has 07:26, which is wrong);
  - sunrise over a sea horizon at 89.39° (equinox), 59.10° (June solstice) and 119.48° (December solstice) from north;
  - the mean obliquity 23.90253°, 23.88417° and 23.87027° at 1800, 1628 and 1500 BCE (T9a #17's are about 2.3″ high);
  - a total eclipse of the moon at 08:05:14 dynamical time on 9 January 1629 BCE (T9 check, §3), when the sun and the moon must stand opposite each other. It needs no ΔT, so it tests the moon alone. NASA's canon, not JPL, is its source.

  Convert a UT made with the canon's ΔT back to dynamical time before comparing. **Feed it wrong inputs on purpose** (a latitude a degree off; the clock error left out; a year off by one between the BCE and astronomical numbering) and show that it fails each: put the three runs in the Result.
- **The years: about 1800 to 1500 BCE** (D37, D76). The fit and the check cover them. Say what the model does outside them: it must not be silently wrong, so hold the year inside the span or mark the sky as outside its tested years.
- **No allocation in a frame** (engine law 3). The ephemeris runs on preallocated numbers, and only when the instant has moved.

**If the moon cannot be brought inside a tolerance the record can defend,** stop the moon, keep the sun, leave T-L12's "no moon" standing, and say what is missing. Parts B and D go on without it.

**If the sun or the instant cannot be brought inside a tolerance the record can defend** (the check fails for the sun anywhere in 1800–1500 BCE, or the computed equinox cannot be the day's zero without moving the ground and the plants), **stop the order at Part A.** Parts B and D need the instant, so they do not start. The page keeps today's sun and stars: change nothing in `source/` that the released page runs, and L-L4 and T-L12 stand. Commit the tools, the check, its failing table and a record of what was tried and what is missing, and report. Do not narrow the years below D76's span to make the check pass: if only the ends of the span fail, say which years pass and stop there for the integrator.

### Part B: the stars

- **The catalogue is Hipparcos (D96), and these are the terms it was chosen on.** This repository is public, is MIT with data under other licences, and is to be archived with a DOI (D64, D66), and Chad's approval of a catalogue for Uruk, another project, does not carry over (D76). The integrator read each candidate's terms on 2026-12-26:

  | Catalogue | Its terms, word for word | Where | What it has, and lacks |
  |---|---|---|---|
  | Hipparcos (ESA 1997, I/239) | "Data hosted in the ESA Space Science Archives are distributed under the CC BY-NC 3.0 IGO licence." "Prior to any commercial use … a detailed request for authorisation/licence shall be made". Credit line: "Credit: ESA". Its ReadMe: "License: CC-BY-NC-3.0 IGO" | cosmos.esa.int/web/esdc/terms-and-conditions; the ReadMe at vizier.cfa.harvard.edu/ftp/cats/I/239/ReadMe | Place, own motion, parallax, magnitude, colour index. **No radial velocity** |
  | Yale Bright Star Catalogue, 5th revised edition (Hoffleit & Warren 1991, V/50) | **None stated.** Its ReadMe has no word on copyright, licence, permission or restriction | vizier.cfa.harvard.edu/ftp/cats/V/50/ReadMe | All of these and radial velocity, each where it was known in 1991 |
  | HYG 4.4 (D. Nash) | "This work is licensed under a Creative Commons Attribution-ShareAlike 4.0 International License" | codeberg.org/astronexus/hyg, README | All of these. It is compiled from Hipparcos, Yale and Gliese, and does not say how ESA's non-commercial terms fit its own |
  | XHIP (Anderson & Francis 2012, V/137D) | None stated in its ReadMe | vizier.cfa.harvard.edu/ftp/cats/V/137D/ReadMe | Hipparcos with 46,392 radial velocities (T9#23) |

  **What each source gives (D96):**
  1. **Hipparcos (ESA 1997, I/239)** gives every star's place, own motion, parallax, magnitude and colour index.
  2. **Gaia** gives radial velocities and nothing else. "Gaia data are distributed under the CC BY-NC 3.0 IGO license" (cosmos.esa.int/web/gaia-users/license, read 2026-12-26); its credit line is "Credit: ESA, Gaia DPAC". It cannot give the stars themselves: its third release has a motion for none of the 23 stars of magnitude 1.5 or brighter, and for 43 of the 177 of magnitude 3 or brighter.
  3. **Published measurements** give the radial velocities Gaia lacks, each with its own paper in the record. Not from XHIP as a collection, which states no terms: it may be used to find the papers.
  4. **α Centauri is worked out as a pair** (below).

  **The 27 stars that need a radial velocity,** by Hipparcos number: those of magnitude 6.5 or brighter that the lack of it moves by more than 1′ by 1628 BCE. In Gaia's third release (13): 104214, 104217, 57939, 108870, 99461, 73184, 96100, 99825, 75181, 14632, 114622, 84862, 24813. Not in it (14): 71683 and 71681 (α Centauri), 15510, 5336, 19849, 37853, 10138, 8102, 12114, 2021, 95447, 99240, 16537, 102422. Gaia's fourth release is dated 2 December 2026 and has not been looked at: the lane looks there for the 14 first. The list is the integrator's own computation; the lane works it out again, with 1800 BCE as the far end.

  **Do not mix in Gaia's places or motions.** Joined to Hipparcos they change the typical error in 1628 BCE from 0.07′ to 0.06′, which no eye can see, at the price of two star lists of different dates. Against FK6, a catalogue made for long prediction (Heidelberg; its page says "Copyright Universität Heidelberg", so it is for testing and is not published), Hipparcos with radial velocities is off by 0.07′ in the middle and 1.6′ at worst over 2,010 stars. FK6 leaves out known double stars and is partly made from Hipparcos, so that is a kind test. The scripts are in the integrator's notes, outside git (`.harness/notes/star-catalogues/` in the 004 worktree).

  **The star data is non-commercial, and the rest of the repository is not.** The generated module carries at its head the licence (CC BY-NC 3.0 IGO), both credit lines, what was taken from which source and that it was changed. It stays a file of its own, apart from the town's outlines (CC BY-SA 4.0). The lane opens both of ESA's pages itself, quotes their terms in the record with the date read, and reports any difference from what is written here.
- **α Centauri, the pair.** Its two stars circle each other, and each catalogue's motion for either star has some of that circling in it: carried back to 1628 BCE, the catalogues disagree by up to 27′ on the fainter one. It matters here, because the pair then reached about 11° above the southern horizon at Akrotiri (T9#143) and does not rise there today. Take the motion of the pair's **centre of mass** from a published orbit, named in the record; carry that through space, and draw the pair as one point of their joined light, since the eye cannot part them. Then say which other known pairs brighter than magnitude 3 could be off by more than 1′ for the same reason, and by how much. Leave them as the catalogue has them unless one is off by more than 5′: report that one.
- **The catalogue** is fetched by a tool into the tools' cache, cut to a brightness limit, packed, and written as a generated module in the source folder, as `tools/terrain/` and `tools/town/` write theirs. The module's name goes into the `FILES` list of `source/build.mjs` (above). The tool prints what it kept: how many stars at each limit from magnitude 4 to the catalogue's end, the bytes each costs, and the build is the same twice (`shasum -a 256`). **The limit is a parameter; the lane measures and proposes it.**
- **The credits.** Hipparcos's and Gaia's credit lines ("Credit: ESA" and "Credit: ESA, Gaia DPAC") and the words "CC BY-NC 3.0 IGO" go into the about text `#x`, beside the four data notices there (the town's plan, OpenStreetMap, Copernicus WorldDEM-30, EMODnet), in the words its maker asks for, character for character, and into the record. The integrator carries it to the README.
- **Moved to the year shown.** Each star is carried from the catalogue's epoch to the year shown by its own motion (**through space in a straight line, with its distance and radial velocity where they are known,** not by adding up its yearly motion: over this span the short way is wrong by 13.5′ for α Centauri, 22.5′ for 61 Cygni and 17.5′ for Groombridge 1830; T9#24, as checked), then by precession into the sky of the date, then by the Earth's turning into Akrotiri's sky at the instant. The stars turn with the hour and with the date. Say in the record what each step is worth across 1800–1500 BCE (the largest shift from a star's own motion, the shift from precession), and which is done per star and which as one rotation. The record lists each radial velocity used and where it was read.
- **Drawn as points of light, not as a picture of the sky.** Brightness follows the catalogue's magnitude through today's exposure. Near the horizon the air dims and reddens a star as it does the sun. The land hides them. They are not drawn under water.
- **A night readable to the eye** (D76). The night stays as light as it is shown today, so that the land can be read; the stars and the moon are drawn so that they read against it. Liberty T-L17 ("The night is far brighter than starlight") is **reworded, not ended:** write in the record the reworded first half of the row, saying what the night now shows and why it is shown brighter than the eye would see it, for the integrator to copy into the standard. Its second half (the water) is not this order's.
- **Liberties, each written once:** the stars' colours (from the catalogue's colour index if it has one; say how it becomes a colour), their size on the screen, any twinkle, and that the sea reflects no star and no moon until 026.
- **The Milky Way** (decided, D76): a band made in code, placed by real galactic coordinates and brightest toward the galactic centre, as Uruk's note describes its own. Its detail is a liberty, grade C, and the record says that it is not a photograph of the sky. Name the definition of the galactic frame used and where it was read.
- **Checks.** `node tools/sky/check.mjs` gains the stars: the count packed against the count kept; the three stars with the largest own motion in the catalogue, compared with a position worked out a second way; the height of the sky's pole above the horizon against the latitude; the pole's place among the stars against T9's checked figures (§3: 1.100° from HR 5139, 5.077° from κ Draconis, 6.576° from α Draconis and 7.085° from β Ursae Minoris in 1628 BCE); the total own motion of three stars since 1800 BCE, to the year 2027 (3.70° for α Centauri, 5.22° for 61 Cygni, 7.17° for Groombridge 1830; T9 check, #29 and #30); one star at the edge of sight, HIP 30438, which reaches 0.45° **below** the geometric horizon at its highest in 1628 BCE (T9#142); and the Milky Way's centre and pole against the frame's definition. Name no star by an ancient name. A modern name in the tools' output is fine; the page shows no star's name in this order.

**If either of ESA's pages no longer allows this use when the lane reads it,** stop Part B with the quoted terms, leave the stars as they are (T-L12 stands, and the page now says so in one sentence), and go on to Part D.

### Part D: the planets (may stop)

- Mercury, Venus, Mars, Jupiter and Saturn at the instant, as seen from Akrotiri, each a point of light at a brightness the model gives, by the same method and the same check as the sun and the moon, and graded by D75 in the same way.
- **Stop this part** if the planets cannot be brought inside a stated tolerance across 1800–1500 BCE without more work than Parts A and B took, or if the frame pace is at the floor. The sky then has no planets, and the record and the page's sentence say so. Do not draw a planet by eye.
- No planet is named in the page by an ancient name, and no sentence says what a planet's rising meant to anyone.

(Part C, the air and its light, is now work order 026: `docs/tasks/026-the-air.md`.)

### What holds in every part

- **16-bit floats.** Every value written to a float target stays under 65,504 in the shader: the sun's disc, the moon, a star's peak, the Milky Way. Say in the record where each is held.
- **`#diag`.** Every new pass, and every pass that now writes something new to a float target, gets a band of its own or a colour in the fault band, and the list of names in `main.js` says what each shows. Keep the six that are there working. Take one still of `#diag` at noon and one at night for the record.
- **Detail levels.** The sky holds on High, Medium and Low (`quality.js`). Say what each level gives up.

### The date's text and the controls

- **The Date row keeps its seasonal date, and adds the moon** (decided, D76): its phase and its age in days, in fixed words of the interface, built from the model's numbers. `docs/WORLD_CLOCK.md` §6 allows the season and the moon's phase and nothing more for the Aegean. The Julian date is shown in the development page and the tools only.
- **The sentence to replace** is in the about text `#x` in `source/template.html`. It reads: "The date is a seasonal one: a day counted from the spring equinox and named as today's calendar names that time of year, not a date in any calendar of the time; the sun, the ground and the plants follow it." Keep its first half true and say after it what now follows the date (the sun, the moon, the stars, the ground and the plants). **Change no other sentence unless this order makes it untrue, and then report it.**
- **A new sentence for the about text `#x`:** what the sky is (computed for this place and instant by a model, not observed), its error in plain words, and what in it is made by eye. List every sentence of the page that this order added or changed in the Result, word for word.
- **The stale comment** above `setSun()` in `main.js` ("the ground is bare all year") is brought up to date with what now follows the date.
- **The year.** The sky follows the year through the value the page already has (`F[YEAR]`, `dev.year`). **The released page gets no control for the year in this order** (D76): work order 018 builds it (D71, "018's year control"). Leave the sky's year one value that a control can set, and say in the record where it is.
- **In the development page:** `dev.sky()` (or the like) returns the instant in both forms of the date, and the height and compass direction of the sun, the moon and each planet; `dev.state()` shows them. `tools/town/shot.mjs` can then pin any instant with `dev.year`, `dev.day` and `dev.hour` in a `run` step.

**Before calling the controls checked, write this table into the record and fill every cell with what the viewer sees:**

| | the hour changes (T, the menu) | the date changes (slider, marks, `[` `]`) | the year changes (`dev.year` only) | the layer changes | the dig plays |
|---|---|---|---|---|---|
| by day, in the air | | | | | |
| at night, in the air | | | | | |
| on foot in the town | | | | | |
| under water | | | | | |
| the menu open | | | | | |
| while a glide of the hour or the date is still running | | | | | |
| at the seam of the year (day 364 to day 0) | | | | | |
| at an hour when the sun or the moon is on the horizon | | | | | |

### Questions for Chad, in words

No chooser page is built (D73): Chad's answers in D76 settle the night, the Milky Way, the Date row and the year control, and D75 settles the grades. D91 (4) settles the hour and D96 the star catalogue. **No question of the draft's is still open.** One that arises on the way goes into the checkpoint and the final report. (The draft numbered six choices O-new 1 to 6; all are decided.)

| | Question | What the lane does meanwhile |
|---|---|---|
| O-new 5 | **Which star catalogue** (D76). Answered: D96, "Yes with your recommendation" (Chad, 2026-12-26) | Builds from Hipparcos, with radial velocities as Part B says |
| D91 (4) | **The hour is local solar time:** the sun due south at 12, and the named moments where they are | Decided by Chad, 2026-12-17 |

### The record

Write `docs/sky/README.md`: what is computed and by which published method; **a table of sources,** one row for each source the build rests on, with what was used from it (the figure or the statement), where it was read (address, page or section) and when, for the check before merging; the place and how it was worked out; the instant and the two forms of the date; the table of worst errors that the check printed; the clock error, what it does to each body, and each body's grade by D75; Hipparcos's and Gaia's terms as the lane read them, the brightness limit and the count; the table of radial velocities, star by star, with the source of each; how α Centauri was worked out; the Milky Way's frame; the liberties (each new one numbered S-L1 onward, the rewording of T-L9, the proposed rewording of T-L17, and T-L12 and L-L4 marked as ended or, where a part stopped, as standing); the table of states above, filled in; Chad's answers as built; the measurements; what was tested and who looked. **Say in it that no iPad and no phone has seen this sky.**

In `docs/layers/README.md`, bring §3a and the row L-L4 up to date (including its sentence that the ground is bare all year, untrue since work order 005), and change nothing else there. The liberties table of `docs/HISTORICAL_STANDARD.md` is the integrator's: the integrator copies your rows.

## Before it is merged

The first is the integrator's to arrange, and the lane's part is to make it possible. The second is settled.

1. **The sources are checked** (historical law 6). An agent that did not write the record (a `Verify:` agent on Opus 5.5, as D13 and D14 have it) checks each row of the record's table of sources against the source itself, and writes `docs/research/verification/011-sky-sources.md`, as `008-plant-data.md` was written for order 008. The rows to check are at least: the ephemeris or fitted model for the sun and the planets and its stated error for 1800–1500 BCE; the moon's theory and its error; the precession model; ΔT's value and stated uncertainty at 1800, 1628 and 1500 BCE; the refraction formula; JPL Horizons and DE441, their span and stated accuracy; Hipparcos's fields, epoch and terms; Gaia's terms; each radial velocity taken from a paper; the orbit used for α Centauri; and the galactic frame used for the Milky Way. Research lane T9 is checked (`docs/research/verification/T9.md`), and a row it **confirmed** may cite that check instead, row by row. **Not covered by it, and so to be checked here:** the moon's theory, the refraction formula, the 2020 addendum on ΔT, Standish and Williams's paper, any planetary theory other than VSOP87 and JPL's table, the terms of JPL's and the CDS's data, and the galactic frame. Nothing this order uses is adopted unchecked. A row that fails is mended on the branch before the merge.
2. **Chad has chosen the star catalogue** (D96). The integrator checks that the module on the branch is built as D96 says and carries its licence and both credits.

## Measure

Every time is this Mac's. Take the baseline in the same run, before any change, and run each set more than once.

- The frame rate at the nine views: `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`, before and after.
- **Night and twilight, which the views check does not see:** at views 1, 3 and 9, at Dawn, Dusk and Night, with a full moon and with none, on High, Medium and Low: the mean frame time, the longest frame and the render scale, read from the page's own stats in `dev.html` by a script in the sky's tools folder. Report them against the same floor and against 010's headroom. A missing reading is marked missing and nothing is claimed for it.
- The cost of each new pass by itself, with the timestamp queries the page already uses for its stats or the per-pass timing 010 built, if they give it.
- A glide of the hour through sunset and through moonrise, timed frame by frame: the longest frame, and how many ran over 33 ms.
- The page's size before and after (`cd source && npm run size`), and what the catalogue alone weighs. It has no budget; report the figures.
- The JavaScript heap across a full day's glide and twenty changes of date, with the `heap` step of `tools/town/shot.mjs`.

## Known gaps

- **Research lane T9 checked only part of what this order rests on** (above). The rest is published astronomy, read by an AI agent, and checked before the merge by another. No astronomer and no archaeologist has checked this sky.
- **No eclipse, no event and no jump.** T9's checked tables are ready for them; they wait for an order of their own.
- **The clock error is not removable.** The record and the page say what it does. Which eclipses were visible from Thera turns on it.
- **The air is today's** until 026: the moon lights nothing on the land, casts no shadow and is not seen in the sea, and the night's light is three fixed colours.
- **The views check sees only the afternoon.** Night and twilight are timed by the lane's own script, on one Mac. A run at night in the views check is the integrator's to add.
- **No phone and no iPad.** A sky was black on both once and passed every check on the Mac. `#diag` is the only instrument for it; the integrator arranges a look on a device before a later visual order builds on this one.
- **The stars carry no names and no labels,** and nothing says how anyone of the time read the sky.
- **Nobody but an AI agent will have looked at the pictures** when the order ends. Say so.
- **The seam of the year, the horizon as the camera's height changes, and the moon's markings** are approximations; the record says how each is done.

## Done when

- `node tools/sky/check.mjs` exits 0 and prints the table of worst errors by body against JPL Horizons, inside the tolerances the record states, across 1800–1500 BCE; it fails on each of the three wrong inputs, and those runs are in the Result.
- The sky's data tool writes the same generated module twice (compare the two files' checksums with `shasum -a 256`).
- `checks/build.sh` prints PASS.
- `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` prints PASS, and its pictures are published to the Thera Views artifact, with the nine views of before beside them.
- `cd source && npm run build:dev` builds a `dev.html` in which an instant can be pinned, and `node tools/town/shot.mjs --nohud` has taken, from view 9 and from view 3: noon, Golden, Dusk, the middle of twilight, Night with a full moon, Night with no moon, and Dawn, at the summer and the winter solstice of 1628 BCE, and at one solstice each of 1800 and 1500 BCE. The stills are saved under `.harness/views/` and named in the Result.
- One still each of `#diag` at noon and at night shows every band drawn (`node tools/town/shot.mjs` with `#diag`).
- The table of states against ways in is filled in `docs/sky/README.md`, and each cell was looked at or scripted; the record says which (`git log --oneline main..HEAD` shows the commit).
- `docs/sky/README.md` is complete, with its table of sources ready for the check before merging, `docs/layers/README.md` §3a is true again, and `git status` shows nothing uncommitted.
- Everything is committed on `task/011-the-sky` (`git log --oneline main..HEAD`). Nothing is pushed or merged.
- The final report gives the Result: what was built part by part and what stopped; each point of the code map that proved wrong; the place, as worked out; the table the check printed; the clock error, its effect and each body's grade; Hipparcos's and Gaia's terms as the lane read them; the radial velocities that could not be found, if any; any question that arose for Chad; every sentence of the page that was added or changed, word for word; every liberty with its number, and the proposed wording of T-L9 and T-L17; the measurements; any **Spec conflict** and **Harness note**; and who looked at what (`AGENTS.md` §6). The integrator pastes it into this file.

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

- The air and its light: a physically based sky, the moon's light and shadows on the land, the moon's glint on the sea, the exposure, the night's three constants. They are work order 026.
- Eclipses, conjunctions, risings and any other event: showing one, jumping to one, listing or naming one.
- Any ancient name for a star, a planet, a constellation or a month, and any drawing of constellations. (Since 2026-12-27 a few of Homer's may be drawn, by work order 012: D104.)
- A calendar of the time. The page keeps its seasonal date.
- Clouds, rain, weather through the year, and any change to the wind or the haze.
- A control for the year, and anything else that follows the year: the town, the land, the plants. D37 set the year's reach; work order 018 builds the control.
- A chooser page (D73).
- The town, the plants' look, the terrain and the opening page.
- Sound.
- `checks/`, the standard, the decisions, the README and the check of the sources: the integrator's.
- A headset. Keep true directions and one camera; build nothing for it.

## Result
### The worker's report (Lane 011, Claude Fable 5.2 at effort high, 2026-12-27), word for word

**Read it with the Review below:** the opening day, Sirius's velocity, the grades, several sentences and liberties, and the Milky Way itself were changed after it. The record as it stands is `docs/sky/README.md`.

#### Result: work order 011, the sky

All three parts (A, B, D) are built and committed on `task/011-the-sky`; nothing stopped. Nothing is pushed or merged, and the tree is clean. Only the building agent has looked at any picture: Chad has not, and no phone or iPad has.

Commits (`git log --oneline main..HEAD`): `026c926` and `f13159d` (Part A), `243125e` (Parts B and D), `6d1b33b` (D101 and mends), `cd84940` and `4777d54` (the record and its measurements).

##### What was built
- **Part A.** A model of the sun, moon and five planets, fitted by the lane to DE441 (through JPL Horizons) for 1850–1450 BCE and checked for 1800–1500 BCE. The hour is local solar time; a year outside the span is held.
- **Part B.** 8,872 stars to V 6.5 from Hipparcos, carried back by their own motion, and a Milky Way band on the real galactic equator.
- **Part D.** The planets' brightness from Mallama and Hilton 2018; their colours are by eye.
- **D101.** Three of the four stars came from Tycho-2 (HIP 55203, 78727, 31067). HIP 115125 stays out: Tycho-2 shows it is fainter than the limit (V 6.89), and its bright partner HIP 115126 is already drawn.

##### Code-map points that proved wrong
- `TNX, TNZ` (−12, 5744) is not the observer's place; it lies 212 m away.
- `dev.sky().held` stayed false outside the span; fixed.
- The date had no month name on days 346–364, a fault from before this order; fixed.
- `#diag` now has seven bands, not six. The seventh shows the moon, stars, planets and Milky Way alone.

##### The place
36.35170 N, 25.40345 E, 20 m up: the centre of the excavated plan (x −139, z 5914). T9's point is 4.5 m east of it. Grid north is true north.

##### The check
`node tools/sky/check.mjs` exits 0: "PASS sky: every line inside its tolerance". Worst errors against Horizons:

| Body | Direction from Earth's centre | Allowed | Height and compass direction, no air | Allowed |
|---|---|---|---|---|
| Sun | 2.4″ | 10″ | 1.012′ | 1.5′ |
| Moon | 5.0″ | 30″ | 1.026′ | 2′ |
| Mercury | 3.7″ | 30″ | 1.016′ | 1.5′ |
| Venus | 13.6″ | 30″ | 1.183′ | 1.5′ |
| Mars | 13.5″ | 30″ | 1.032′ | 1.5′ |
| Jupiter | 3.0″ | 30″ | 0.995′ | 1.5′ |
| Saturn | 3.7″ | 30″ | 0.983′ | 1.5′ |

- The moon among the stars as seen from the town: 23.9″ (allowed 40″).
- The three wrong-input runs each exit 1: wrong latitude fails 12 lines, wrong clock 9, wrong year 10.
- The star tool writes the same module twice: sha256 `68f1366b…6d96`.
- About 1′ of every height figure is a steady difference from Horizons' own frame, not scatter.

##### The clock error and the grades
ΔT in 1628 BCE is 37,555 s with a standard error of 2,314 s (about 39 minutes). One standard error moves:

| Body | Mean shift | Worst shift |
|---|---|---|
| Sun | 0.42′ | 0.66′ |
| Moon | 19.8′ (0.64 of its width) | 23.6′ |
| Planets | 0.8–1.5′ | Mercury 3.7′ |
| Stars against the horizon | 1.6′ | 1.8′ |

Grades, as the lane reads D75, for the integrator to confirm:
- **A:** the sun's place; the moon's phase and age; the stars' pattern; the planets among the stars; stars and planets against the horizon (with the figure stated).
- **B:** the moon's place at an hour.
- **C:** every colour, brightness and size, the Milky Way, the moon's markings, the air.

##### Terms as read (2026-12-27)
- ESA: "Data hosted in the ESA Space Science Archives are distributed under the CC BY-NC 3.0 IGO licence." Credit lines: "Hipparcos Credit: ESA", Gaia "Credit: ESA, Gaia DPAC".
- The ReadMe files of Hipparcos (I/239) and Tycho-2 (I/259) both say "License: CC-BY-NC-3.0 IGO".
- JPL asks for a citation; no licence statement for ephemeris data was found.

##### Radial velocities
- 272 stars need one; 229 have one (222 from Gaia, 5 from Soubiran et al. 2018, Sirius and Procyon from Bond et al.).
- 43 have none. Gontcharov 2006 has 42 of them; it was not used because its terms were not read. HIP 2762 has none anywhere.
- α Centauri is one point at its centre of mass (Akeson et al. 2021).

##### Sentences added or changed, word for word
1. "The date is a seasonal one: a day counted from the spring equinox and named as today's calendar names that time of year, not a date in any calendar of the time; the sun, the moon, the planets, the stars, the ground and the plants follow it."
2. "The sky is computed, not observed: a model puts the sun, the moon, the five planets the eye can see and 8,872 stars where they stood for this place, year, day and hour."
3. "For the sun, the moon and the planets its answers lie within about an arcminute of NASA JPL's (the DE441 ephemeris), about as fine as the eye can tell, and the stars are carried back from the Hipparcos catalogue by their own measured motions (three it gives no motion for, from the Tycho-2 catalogue)."
4. "How far the Earth had turned by a given moment that long ago is known only to about forty minutes of time: the sun keeps its hour here whatever that is, but the moon could stand two thirds of its own width from where it is drawn, and the stars and planets a few arcminutes."
5. "The moon's markings, the Milky Way's clouds, the colours, size and twinkle of the stars and planets, and a night far brighter than the eye would see it are made by eye; the moon lights nothing yet, and an eclipse the model computes is not shown."
6. "Stars: the Hipparcos Catalogue (ESA, 1997), and three stars from the Tycho-2 Catalogue (Høg et al. 2000). Credit: ESA. Radial velocities of 222 of the stars: Gaia. Credit: ESA, Gaia DPAC. All three are licensed CC BY-NC 3.0 IGO (https://creativecommons.org/licenses/by-nc/3.0/igo/), for non-commercial use, and are changed here. The star data is not under the engine's MIT licence."
7. The Date row gains "Moon: <phase>, n day(s) old".

##### Liberties (full rows in `docs/sky/README.md` §12)
- **S-L1** one observer for the whole island.
- **S-L2** one formula for standard air.
- **S-L3** a 365-day year; the moon and planets jump at its seam.
- **S-L4** the moon lights nothing, the sky included; the sea reflects no moon or star.
- **S-L5** the moon's face by eye.
- **S-L6** the model's eclipses are not shown.
- **S-L7** star and planet colours.
- **S-L8** their size, brightness scale and fading.
- **S-L9** twinkle.
- **S-L10** the Milky Way's clouds.
- **S-L11** the planets' light from today's formulas.
- **S-L12** the stars dimmed by the page's own air.

Standing rows, for the integrator to copy:
- **T-L9, reworded:** "The world opens in late May (day 65.9 from the spring equinox), in local solar time, with the sun due south at 12. The season is open between spring and early summer (T3). The sun's place, and the Earth's tilt with it, come from the sky's model (`docs/sky/README.md`)."
- **T-L17, proposed first half:** "The night is shown far brighter than the eye would see it: the land, the sea and the town are lit by three fixed colours whatever the moon does, so that the island can be read at night. The stars, the planets, the moon and the Milky Way are drawn to read against that night, not at their true brightness beside it (S-L5, S-L8)."
- **T-L12 and L-L4:** ended.

##### Measurements (one Mac; tables in the record's §14)
- **Gate:** PASS at 405,318 bytes (213,932 before). The catalogue is 108,356 bytes packed, 144,476 in the page.
- **Views check:** PASS twice before and after each part, 60 fps at full size at all nine views.
- **Night and twilight:** 108 readings after, none missing, all above the floor at full size. One reading (Low, full moon, view 1, Dusk) had one frame of 33.2 ms; it did not recur and is not explained.
- **Cost of the stars and Milky Way:** under about 0.1 ms a frame, less than one run differs from the next. A night frame drawn uncapped takes 4.6 ms (view 9) and 6.8 ms (view 1).
- **Cost to the processor:** 0.08 ms to set the sky for a new hour; 0.85 ms when the stars' motion is redone.
- **010's headroom tool:** the afternoon costs the same before and after (for example view 1 at full size 6.53 ms and 6.53 ms).
- **Glides through sunset and moonrise:** no frame over 25 ms, before or after.
- **Heap:** about 160 kB higher at the start. Over four rounds of glides and date changes it moves +42 kB after and +25 kB before, with no growth that follows the count.
- **`#measure` states check:** "every run showed what the table says".

##### Questions
1. Grade A asks for "a published model whose stated error for the date is below what the eye can tell". The model is the lane's own fit, and JPL states no error for DE441 in these years. Does A stand?
2. HM Nautical Almanac Office's 2021 list gives ±720 s at −1600 where Huber gives 2,314 s, without saying what its ± means. The page uses Huber's.
3. Should the 42 velocities in Gontcharov 2006 be used once its terms are read?
4. The limit of V 6.5 is as proposed; the record has the counts at other limits.
5. "Credit: ESA" for the Tycho-2 stars is the lane's reading of ESA's table, which names Hipparcos.

##### Spec conflict
One small one. The order asks for `tools/measure/states.mjs`, which rewrites `docs/measure/data/states.json`, a path the lane may not change. I ran it with its data written outside the repository.

##### Harness note
- CDS's own servers and the VizieR query service did not answer; a mirror's file paths did.
- Gaia's archive returned 503s at times.
- Another project's headless Chrome was open on this Mac during every timing run. One views run after Parts B and D read higher at every view and may be that.
- Not read at the source: Sæmundsson's and Bennett's refraction papers, and the main text of the 2020 ΔT addendum.

##### Who looked
Only the building agent (Claude Fable 5.2). It looked for faults, not for whether the picture is right. It saw:
- the nine views of the last run;
- eleven of the 56 stills in `.harness/views/011/stills/` (the other 45 were taken and not looked at);
- both `#diag` stills in `.harness/views/011/diag/`, with all seven bands drawn;
- four pictures from the states and cost runs.

No star field was compared by eye with a chart; the stars' places are checked by number. No astronomer or archaeologist has checked this sky. The Thera Views artifact is updated with the nine views before and after and six night and twilight stills.

## Review
**Merged into the integrator's branch on 2026-12-27**, from `review/011-mended` (the lane's branch with the mends and D102 on top).

### Review by another maker's model: Astra 6.3 at effort high, 2026-12-27

Astra 6.3 read the lane's branch at `4777d54` and changed nothing. **Its verdict: "Changes required before merge."** It found the astronomy sound (109,865 dates and hours tried, all 8,872 stars matched to the catalogue by its own calculation) and the faults in how the page's controls become an instant, in the moon's drawing and in the check. The report is kept as written in `.harness/notes/review-011-astra.md` of the integrator's worktree (ignored by git). The integrator (Claude Opus 5.6, an AI agent) checked each finding before acting on it.

| # | Finding (Astra's grade) | What was done |
|---|---|---|
| 1 | The opening day was 65.9, not 66: the sun stood at its hour, the moon and planets at another instant (high) | **Mended:** the world opens on day 66. In a glide of the date the day is a fraction, and that stays (the record, §4) |
| 2 | A second moon was drawn at the opposite point of the sky (high) | **Mended** |
| 3 | The check against Horizons could pass with noon drawn as midnight (high) | **Mended:** the check now sets the page's own year, day and hour whole |
| 4 | Two of the Date row's four marks stood on the old, even-paced sun's days (high) | **Mended:** days 0, 94, 186 and 274 |
| 5 | A change of year could part a named moment from the sun (high) | **Mended** |
| 6 | The record said every cell of the table of states was scripted; it was not (high) | **Mended:** `tools/sky/states.mjs` drives every cell and fails if one does not hold |
| 7 | The moon steps back a day when a glide of the hour passes midnight (medium) | **Kept, and written down** (the record, §11; liberty S-L3) |
| 8 | The lit share used the Earth's centre, not the town (medium) | **Mended** |
| 9 | The clock error can move the day the count begins on; the grades did not say so (medium) | **Mended** in the record, §5: 1628 BCE is not such a year |
| 10 | Two development timings no longer matched what is drawn (medium) | **Mended** |
| 11 | The wrong-year run made another mistake than the one it names (medium) | **Mended** |
| 12 | Wording broader than the evidence (medium) | **Mended** |
| 13 | Seven smaller slips (lower) | **Mended**, but for two parts committed together, which cannot be undone |

It also asked whether ERFA's notice must travel with the code. It must, and now does (`docs/sky/ERFA-LICENSE.txt` and the head of the page).

### The check of the sources, 2026-12-27

A separate Claude agent (Opus 5.6) read every source in the record: 22 of the 26 rows confirmed, 3 corrected, 1 not verifiable at its source. One number in the sky changed: Sirius's velocity, −8.47 km/s and not −7.70. The report is `docs/research/verification/011-sky-sources.md`.

### Chad's own look, 2026-12-27

Three pages of pictures, all private to Chad.

1. **The lane's sky:** "Fix first" (<https://claude.ai/artifact/T9A1JQQm7G7qWGjsYQufVn>).
2. **A chooser** for the moon's size and the Milky Way (<https://claude.ai/artifact/SXc5D8NtUs4hvsHwdksT1g>). His choices are D102.
3. **D102 as built, before and after** (<https://claude.ai/artifact/TdaU9qLDAMi22RowaMB55W>): the moon "Good", the sun "Good", the Milky Way "Good", the menu "Good", and "Merge it". No mark and no note.

These are looks at pictures from the Mac at High. The sky has not been seen on a phone or an iPad.

### D102 as built, by the integrator, 2026-12-27

- **The size.** The menu's row "Sun and moon" sets both discs to true size, 2 times or 4 times. It opens at 4 and is kept between visits.
- **The trial's two faults are gone,** and the table of states guards both: the moon's light was one change behind, and the size changed only with the date or the hour.
- **The Milky Way is drawn once,** when the page opens. Drawn anew for every pixel it cost 1.72 ms a full picture on this Mac; from its strip it costs 0.33, where the lane's first band cost 0.61.
- **Added by the integrator, not in D102:** at the two smaller sizes the moon is drawn brighter than in the chooser's pictures, because at true size it was lost among the stars. The verdict page said so.

### Review of D102 as built: Astra 6.3 at effort high, 2026-12-27

Astra read the one commit `0305f25` and changed nothing. **Its verdict: "fix before merging."** It confirmed that both of the trial's faults are gone, by putting each back in memory and seeing the table of states fail. The report is `.harness/notes/review-011-d102-astra.md`.

| # | Finding | What was done |
|---|---|---|
| 1 | At 4 times the moon went dark when its middle reached the horizon, with half of it still to be seen | **Mended,** and guarded by the table of states |
| 2 | The Milky Way's clouds broke along the line opposite the galactic centre | **Mended.** A faint crease could be seen in a picture before and not after |
| 3 | `#measure` took over the visitor's disc size without saying so | **Mended:** it always runs at 4 times, and its last screen says so |
| 4 | The sun's radius had no source | **Mended:** IAU 2015 Resolution B3, read by the integrator |
| 5 | Five sentences said more than the code or the evidence does | **Mended** |

**These mends came after Chad's verdict.** The integrator took the twenty pictures he judged again with the mended page: the skies are the same (a mean difference under a tenth of a level). Nobody but the integrator has looked at what did change: the moon as it crosses the horizon, and the Milky Way opposite its centre.
