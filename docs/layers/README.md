# The layers and the date

How the world shows what is known and what is added, and how its date moves. Written for work order 004 (`docs/tasks/004-layers-and-time.md`) on 2026-11-21. The decisions behind it are D31, D38 and D41 (the layers and their fade), D33, D34 and D36 (the date and the year), and D42 and D43 (who it is for, and the door kept open for use at the site and in a headset).

**What this is not.** The layers sort what the world already holds; they add no evidence. The Found layer is not a picture of the excavation as it stands today: it draws the excavated buildings whole (liberty L-L1). The wave a change spreads as is a way of showing, not history (L-L2). The years of the excavation (§10, work order 009) are the excavators' own, from research lane T8; how they are shown has liberties of its own (L-L5 to L-L10).

## 1. What each layer shows

Three layers, each adding to the one before (D31). Their names and lines are Chad's (D38).

| | Found | Inferred | Imagined |
|---|---|---|---|
| The menu's line | "Only what was dug up, where it was found" | "Adds what the evidence points to" | "Adds what brings the place to life" |
| The land's form: every terrain edit, and the ground detail | shown | shown | shown |
| The land's colours: rock, soil, sand, the banded cliffs, the sea floor (T-L7, T-L8) | plain | shown | shown |
| The sea, the sky, the sun, the weather | shown | shown | shown |
| The excavated buildings, the two terraces and the pithos | shown whole, plain | coloured | coloured |
| The paving and the street shade beside them | shown, plain | shown | shown |
| The buildings reconstructed inside the plan, and the town built by rule (A-L1, A-L11) | hidden | shown | shown |
| The paving and the street shade beside those | hidden | shown | shown |
| Things made for the experience | hidden | hidden | nothing exists yet |

- **The world opens in Inferred**, which is the world as it was before this order.
- **Imagined holds nothing yet.** Its button is in the menu, greyed and marked "to come", and the `K` key passes it by. The engine carries the value 2 all the same, and the page was run in it: it draws what Inferred draws.
- **Plain** is unpainted: the convention of a plaster model on its base. Since Chad's first look (2026-11-21) there are two plain tones, one for buildings and a deeper one for the land and the sea floor (§6); the order had asked for one. They replace every colour that is a liberty: rock, soil, sand, the sea floor seen through the water, walls, roofs, timber, stone. The patterns that go with those colours go too: joints, courses, render, the sheen of lava and of wet shingle. Light, shadow, haze, the sky's reflection and the ground's fine relief stay, so the form still reads. The light the ground throws back onto walls takes the plain tone as well.
- **Paving in Found.** That the rebuilt streets were paved with flagstones is sourced (T2#11); the look of the flagstones is not (A-L2, A-L14). So in Found the paved ground has the land's plain tone, a fifth darker, with no joints: enough to tell a street from the open ground.
- **The edge of the excavated walls** (key `L`) works in every layer.
- **The sea, the sky and the weather** are conditions of seeing, not things, and are in every layer.

## 2. How a thing gets its layer

A thing's layer follows from what it already carries. Nothing is picked by hand.

| Thing | What it carries | Layer |
|---|---|---|
| A building | Its status in the town's data, `excavated` or `reconstructed` (`docs/town/README.md` §2: from the share of its outline that stands on walls the plan draws, or fixed by the record) | excavated: Found. reconstructed: Inferred |
| The two terraces, the pithos | Drawn on the plan (T2b#47, T2#53) | Found |
| The land's form | The terrain edits, each with its claims (`docs/terrain/README.md`) | every layer (D31) |
| A colour, a material's pattern | Liberties T-L8 and A-L2: no source gives one | Inferred; plain in Found |
| The paving and shade of a street | The buildings beside it | with those buildings |

In the page a building's layer is one bit of its data (`exc`), and the table below is built from it at load.

## 3. How it works

**Three numbers.** Every shader gets the layer (0 Found, 1 Inferred, 2 Imagined, moving smoothly during a change), the year BCE, and the day of the year (`g.ly` in the per-frame block, with how sharply the wave spreads). JavaScript holds the same three in `F[LAY]`, `F[YEAR]` and `F[DAY]`.

**One visibility function**, the same text in every shader stage (`vis()` in `source/src/shaders.js`): a thing's layer with its turn in the wave, the first and last year it stands for, and its first and last day of the year give one number, 0 hidden to 1 shown. JavaScript has the same sum for the buildings (`showAll()` in `main.js`), worked out only when a number has moved, and collision reads it.

**Every corner of the town carries its building's number**, in the 32 bytes it already had: the wall's length went from a 32-bit number to 16 bits (in 2048ths of a metre; the longest wall is 26.5 m, and the greatest error is 0.24 mm) and the number took the other 16. **A table has a row a building**: its layer, its turn in the wave, the first and last year it stands for (a uniform block of 8 kB; nothing is stored in the page for it but the turns). The vertex shader reads the row; a hidden building is dropped there, before any pixel of it is worked out.

**The fade is a per-pixel dither** (D41): a thing shown by the share *v* is drawn in the pixels where a fixed pattern over the screen is below *v*, and leaves holes elsewhere. Nothing is sorted or blended. It is the same on High, Medium and Low. The pattern is fixed to the screen, not to the surface.

**The wave.** Each thing has a turn, 0 first to 1 last. While the layer moves from 0 to 1, a thing with turn *t* is shown by the share `clamp(4 × layer − 3 × t)`: each thing takes a quarter of the change, and the later its turn, the later it starts. Going down a layer is the same movement backwards, and a change can be turned round at any point with no jump, because every thing is shown by where the one number is.
- **A building's turn is data**: one byte a building in the town's data, written by `tools/town/build.mjs` from the rule in `tools/town/town.json` (`layers.wave`). For what is reconstructed (the Inferred layer) the rule is distance from the excavated centre (x −131.9, z 5935, the centre of the excavated buildings' ground), the same for every part of one building; the furthest building, 462 m off, has turn 0.8. Since work order 009 what was found takes its turn from the year its excavation was begun instead (§10): its colours arrive in the order of the dig.
- **The land's turn** is worked out in the shader from the same distance. Beyond the town it runs from 0.8 towards 1, so the colours reach the far end of the island as the change ends.
- **The colours** of the land, the sea floor and the excavated buildings come with the wave, each place by its turn. They are mixed in smoothly, not dithered: nothing appears or disappears there, so there is nothing to draw holes in.
- **The paving and the shade of a street arrive with its houses.** The town's plan is two maps now. The second holds where the found buildings stand, how far their nearest wall is, and for every place the turn of the nearest building; the ground's shader mixes the found-only plan into the whole one by that turn.

**Two pipelines.** The town is drawn by an opaque pipeline whenever nothing is fading, and by one whose shader may discard only for the frames of a fade; its shadow map likewise. A shader that may discard costs the GPU its hidden-surface removal even when it discards nothing (work order 003). At rest in Found only the found things are drawn at all: their triangles come first in the index buffer.

**Shadows follow** through the same pattern: the town's shadow map is drawn again on every frame of a fade, and a fading building's shadow is drawn through the holes, which the shadow filter turns into a paler shadow. Low detail reads the shadow map once a pixel, which showed the holes as blotches on the paving; so for the frames of a fade only, Low reads it nine times as the other levels do.

**Collision follows what is shown.** A hidden building is not there. One that is part shown stands part of its height: a viewer on its roof is let down as it goes, and one standing where it comes is lifted with it (choice 3 below).

**The controls are functions**: `setLayer(n)`, `setDay(d)` and `setYear(y)` in `main.js`. The menu's rows and the keys call the first two; nothing in the released page calls the third. Another kind of input (a link, a headset's controller) can call them the same way.

**The year** has its plumbing and no control (O20). Every building's row stands for the whole span, so nothing changes with the year. In the development build only, four buildings are given years by dice and the `U` and `I` keys move the year, to show that it works: they fade out and in as the year passes their dates.

## 3a. The date

**A day of the year the viewer can move** (D33): the menu's Date row is a slider that a finger can drag, with the date it stands at and four marks to jump to, the two equinoxes and the two solstices; the `[` and `]` keys step a week back and on, and keep going while held.

- **Which calendar.** The day is counted from the spring equinox, 0 to 364, and named as today's calendar names that time of year: day 0 is "20 Mar", and the world opens on "25 May" (day 65.9: T-L9). **These are seasonal dates, not dates in any calendar of the time.** The page shows no Julian date and names no ancient month; the menu's notes say so. Since work order 011 the equinox the days are counted from is the one the sky's model computes for the year shown, and the Date row also says the moon's phase and age. The Julian date of an instant is computed and shown in the development page and the tools only (`docs/sky/README.md` §4).
- **The sun follows the day**: its place is computed for the town, the year, the day and the hour by the sky's model (work order 011; `docs/sky/README.md`), in local solar time, with the sun due south at 12. In 1628 BCE the day, from the sun's centre on a sea horizon to the same again, runs from 9.57 hours at the winter solstice to 14.65 at the summer one.
- **The named moments follow the sun.** Dawn, Golden and Dusk were fixed solar hours, set for late May. Each is the hour at which the sun stands at a fixed height, as drawn: 1.5939° up for Dawn, 8.5863° up for Golden, 3.9401° below the horizon for Dusk. Those are the heights the sun had at those hours in late May before work order 011, kept as numbers in `world.js` so that the computed sun did not move them. So each has the same light all year; on the day the world opens they fall at 5.02, 18.34 and 19.53. Afternoon keeps its share of the time from noon to sunset (15.7 in late May, 14.5 at midwinter). Noon and Night stay at 12 and 23.5. If the hour is at a named moment when the date moves, it stays with that moment.
- **The date glides**, the short way round the year, and the shadow maps are drawn again while it does, as they are when the hour moves.
- **What follows the date.** The sun, the moon, the planets and the stars (work order 011), and the ground and the plants (since work order 005; `docs/plants/README.md`). The wind (T-L10), the haze (T-L11) and the sea do not. No rain and no cloud is invented. The day of the year reaches every shader with the layer and the year, and the visibility function takes a thing's days.
- **The year** is beside it in the same block, with no control (§3). Since work order 011 the sky follows it: the moon, the planets and the stars are computed for the year shown, between 1800 and 1500 BCE.

## 4. Liberties

New with this order. The integrator enters them in `docs/HISTORICAL_STANDARD.md` §6.

| # | Liberty | Why | Where |
|---|---|---|---|
| L-L1 | **The excavated buildings stand whole in the Found layer**: full height, with roofs, parapets and every opening the town's rules give them. | The height each wall survives to is not published (O8), so what was found cannot be told from what was restored above it. Found is "what was dug up, where it was found" in plan, not in elevation. | every excavated building |
| L-L2 | **The wave.** A change of layer spreads outward from the excavated centre by distance, for what is reconstructed (the Inferred layer) and for the land. Reworded by work order 009: what was found no longer takes part in it, and takes its colours in the order of the dig instead (L-L9). | A way of showing, chosen by Chad (D41), and not a claim about how the town was built. | `tools/town/town.json` (`layers.wave`); `turn()` in `shaders.js` |
| L-L4 | **Ended by work order 011** (2026-12-27): the sun's place is computed for the date by the sky's model (`docs/sky/README.md`), and `declAt()` is gone. It read: "The sun goes round its yearly path at an even pace, counted from the spring equinox." | The true pace is uneven (the Earth's orbit is not a circle), so the true sun was ahead of or behind that one. | was `declAt()` in `world.js` |
| L-L5 | **A place appears whole in the year its excavation was begun** (work order 009). | T8 gives the year a place was first touched by a trench, shaft, tunnel or clearing; how much of it was uncovered in each later season is not in the checked record. Showing it whole in its first year is the one rule that needs no year the record does not give. | `windowOf()` in `tools/town/build.mjs`; `visG()` in `shaders.js` |
| L-L6 | **What has no year comes in a last step, after 1995, named "Not dated"**: the seven found masses T8 gives no year (all among its "unnamed masses"); and, named in the caption though Found does not draw them, the places T8 dates to a range (Xeste 5, 1967–1974) or not at all. | A place is never given a neighbour's year or a guessed one. The step is named in the caption and the menu so that it is not read as a year. | `stepOf()` in `build.mjs` |
| L-L7 | **The pithos takes the year of Cenotaph Square** (1967), in which it stands. T8 has no row for it. | The pithos is drawn on the plan (T2#53) and has no excavation date of its own in the checked record; the square's year is the nearest dated thing it belongs to. The two terraces take Double Horns Square's year from T8's own row 18, which names them, and are not a liberty. | `tools/town/town.json` (`open.pithos.dig.takes`) |
| L-L8 | **Each year of the excavation is an equal step**, 1968 as long as 1974 to 1995, and within a year **the places dated to the day come in by their days, each in its share of the step** (in 1967: 25 May, then 27 May), **while the places dated only to the year come in together across the whole step**. | Equal steps keep every year readable; a step in proportion to time would spend most of a play on 1974 to 1995, when one street was begun. No order is made up inside a year: places with only a year are not put before or after those with a day. | `windowOf()` in `build.mjs`; `layers.dig` in `town.json` |
| L-L9 | **What was found takes its colours in the order of the dig**: when the layer goes from Found to Inferred, a found building's colours arrive at its year's place in the wave (1967 first, "Not dated" last, each step a tenth of the town's share), not by its distance. | One turn a building is all the wave can hold (work order 009 asked for no second set of turns), so the turn of what was found is given to the dig. | `digTurn()` in `build.mjs` |
| L-L10 | **In the Found layer the paving and shade of a street come with the nearest found building**, in that building's year, not in the street's own. | `town.json` gives a square as one point and a street as a rough centre line, with no width for most (work order 009, Part D), so a street's own ground cannot be told apart; the page's paving is drawn from the buildings beside it (§1) and so takes their year. The caption marks each street and square "paving drawn with the houses beside it". | `map2.a` in `world.js`; the ground's shader |
| L-L3 | **The plain tones**: one for buildings, a deeper one for the land and the sea floor, and paved ground a fifth darker than the land. | Tones have to be chosen; none is evidence. Two, because one pale tone over land and sea floor washed out the water (Chad, 2026-11-21). The darker paving keeps a sourced thing (flagstones, T2#11) visible without its unsourced look. | `TONE`, `TONEB` in `main.js` |

## 5. Flat-screen effects (D43)

The world is to be used in a headset later (`docs/ARCHITECTURE.md` §12). Everything this order added or touched that is worked out from a pixel's place on the screen:

| Effect | Where | In a headset |
|---|---|---|
| **The dither of a fade** | `holes()` in `shaders.js`: the one place a fade reads the pixel's place | Each eye would get its own pattern, and the holes would not line up between the eyes. It needs a look on a device before it is relied on |
| The same dither in the town's shadow map | `fsS`, through `holes()` | Not a screen effect: it reads the shadow map's own texels, which are the same for both eyes |

Nothing else new reads the screen. The plain tone, the wave and the colours are worked out in the world's own metres. New shader code takes its view and projection from the engine's one camera block (`g.vp`, `g.cam`). True scale and place are untouched: nothing moves the origin or the metres.

## 6. The choices put to Chad

Three choices are Chad's (work order 004, "Choices for Chad"). They are on one page, each defined, with its options side by side, its cost, its drawback and a recommendation: **Thera Layers 004**, <https://claude.ai/artifact/3iJQ1P5ceCnhF53g5kmEJB> (private). **Chad answered on 2026-12-02: 1D, 2A, 3A.** The first and third were the recommendations and were built already; the wave was built at 5 seconds, the recommendation, and is 3 seconds since his answer.

| Choice | Options | Built | Where |
|---|---|---|---|
| 1. The plain tones of Found | Plaster buildings on stone (a warm grey land, a third deeper than Plaster); on card (a darker neutral); or on slate (a blue-grey) | Plaster on stone (1D, Chad's choice) | `TONE` (land and sea floor), `TONEB` (buildings) in `main.js` |
| 2. How long the wave takes to cross the town | 3, 5 or 10 seconds (the whole change, to the far end of the island: 5.0, 8.3 or 16.7 s; timed at 5.3, 8.7 and 17.0 s with its last shadow map) | 3 seconds (2A, Chad's choice; 5 seconds until 2026-12-02) | `CROSS` |
| 3. A viewer standing where a house appears | lifted to its roof; or left inside it, the house not solid for them until they walk out | lifted (3A, Chad's choice) | `LIFT` |

**Choice 1 was put twice.** The first three options were single tones: Plaster (a warm off-white), Clay (a pale earth) and Grey. Chad set all three aside on 2026-11-21: "I like the Plaster but that makes the water and land looked washed out and my husband likes the Clay but it's so much like the regular ground." The three options in the table answer that: the buildings keep Plaster, and the land and sea floor get a deeper tone of their own, so the shallows are not milky and the ground is not a colour the regular ground has. Nine candidates were looked at from the air, from over the coast and from high above the island; a green-grey was dropped because it reads as plants, and terracotta buildings because they read as painted. Chad answered all three on 2026-12-02, from the second set: Plaster on stone.

**Three clips of the wave**, at 3, 5 and 10 seconds, are on the chooser page under choice 2 since 2026-11-21, because Chad was away from the Mac and could not run the page. He chose 3 seconds on 2026-12-02; he did not say what he had looked at. Each is the page itself, recording its own canvas while the layer changed from Found to Inferred at view 9 (the browser's MediaRecorder; 960 × 488 pixels and 30 frames a second, so that the files are 0.7 to 1.5 MB). The page ran at 60 frames a second during each, with no frame over 19 ms. Claude checked that each plays from start to end and looked at single frames from them; it cannot judge the motion. They are not in the repository.

In `dev.html` (`cd source && npm run build:dev`) a panel at the foot of the screen names each choice and the option in force, in words; a click on a line, or the key shown beside it (`Z`, `V`, `C`), goes to the next option.

What each option costs, as far as it could be measured: the tones and the two rules for a viewer make **no measurable difference** (a tone is three numbers in a uniform block; the rule is one comparison in JavaScript). The three durations were timed once, from over the roofs (view 9) on High: the 3-second wave averaged 9.3 ms of GPU time a frame against 7.0 ms for 5 seconds and 6.8 ms for 10, with the page at rest at 6.1 to 7.9 ms. A brisk wave has more houses part shown at once; between 5 and 10 seconds there is no measurable difference. Timed again on 2026-12-02 over 36 changes (§7), the 3-second wave is within the noise of the 5-second one.

## 7. Measurements

**Every time is this Mac's** (Apple M4, Chrome 157 headless on the Metal adapter, a picture of 1600 × 812), which flatters. **No iPad has been measured**, and no fallback for slower devices was built. The Mac was in use by other sessions while these ran, and its GPU changes speed with load, so two runs of the same state differ by a millisecond or more: **a difference under about 1 ms is noise**, and where runs disagree both are given.

How: `tools/town/layers.mjs` drives the development page built without work order 003's prototypes (`node build.mjs --dev --only none --out dev-none.html`), once for each detail level. The page's resolution scaler is held at full size, so a slower state shows as more milliseconds and not as fewer pixels. GPU time is the engine's own timestamp queries, from the water pass to the final composite. It was run three times on 2026-11-21. The first run is set aside for the tables: other commands were running on the Mac beside it. Its stalls are listed below with the rest.

### At rest

The frame rate was 60 in every state of every run (the lowest mean over 2.5 s was 58.1). The first column is the page of `main` before this order, timed the same day in the same way, twice (it has a little less land: Part A).

**High detail** (GPU ms a frame; two runs each)

| view | `main`, before this order | Found | Inferred | Imagined |
|---|--:|--:|--:|--:|
| 1 | 8.38 / 8.71 | 10.32 / 7.22 | 9.66 / 6.86 | 9.59 / 8.13 |
| 2 | 8.14 / 8.25 | 6.35 / 6.99 | 6.77 / 7.30 | 6.69 / 7.08 |
| 3 | 8.39 / 8.91 | 8.48 / 7.90 | 8.76 / 8.32 | 8.65 / 8.45 |
| 4 | 6.69 / 6.97 | 6.28 / 6.27 | 6.61 / 6.56 | 6.59 / 6.84 |
| 5 | 9.10 / 9.00 | 7.90 / 8.10 | 8.68 / 8.31 | 7.15 / 8.14 |
| 6 | 8.20 / 8.28 | 6.63 / 7.60 | 6.76 / 7.91 | 6.71 / 8.30 |
| 7 | 3.92 / 3.92 | 4.71 / 4.27 | 4.41 / 3.96 | 4.19 / 4.01 |
| 8 | 3.75 / 3.79 | 4.15 / 4.17 | 4.17 / 4.15 | 4.08 / 4.03 |
| 9 | 6.23 / 6.43 | 8.06 / 8.80 | 6.02 / 6.76 | 6.44 / 6.88 |

**Medium detail** (GPU ms a frame; two runs each)

| view | `main`, before this order | Found | Inferred | Imagined |
|---|--:|--:|--:|--:|
| 1 | 9.96 / 7.38 | 8.13 / 9.22 | 8.46 / 9.56 | 8.56 / 9.40 |
| 2 | 7.49 / 6.75 | 6.74 / 7.04 | 7.35 / 7.62 | 7.20 / 7.46 |
| 3 | 8.79 / 6.95 | 8.47 / 8.90 | 9.07 / 9.43 | 9.10 / 9.08 |
| 4 | 6.64 / 6.55 | 6.34 / 6.97 | 6.82 / 7.32 | 6.56 / 7.23 |
| 5 | 9.90 / 6.76 | 9.35 / 10.01 | 9.45 / 10.12 | 10.08 / 9.88 |
| 6 | 7.68 / 6.56 | 7.17 / 8.01 | 7.36 / 8.20 | 7.68 / 8.29 |
| 7 | 4.30 / 4.44 | 4.54 / 5.02 | 4.11 / 4.84 | 4.16 / 4.78 |
| 8 | 4.05 / 4.35 | 4.58 / 5.06 | 4.55 / 4.80 | 4.35 / 5.06 |
| 9 | 6.03 / 6.61 | 6.74 / 6.67 | 6.36 / 6.40 | 6.44 / 6.43 |

**Low detail** (GPU ms a frame; two runs each)

| view | `main`, before this order | Found | Inferred | Imagined |
|---|--:|--:|--:|--:|
| 1 | 4.64 / 5.41 | 4.92 / 3.84 | 5.22 / 4.32 | 5.21 / 4.35 |
| 2 | 4.33 / 4.23 | 3.60 / 3.10 | 4.27 / 3.46 | 4.42 / 3.46 |
| 3 | 5.51 / 5.59 | 5.97 / 4.67 | 6.20 / 5.10 | 6.05 / 4.99 |
| 4 | 3.52 / 3.27 | 2.89 / 2.95 | 3.34 / 3.26 | 3.23 / 3.37 |
| 5 | 4.48 / 4.19 | 3.85 / 4.14 | 4.25 / 4.43 | 4.41 / 4.30 |
| 6 | 4.47 / 4.14 | 3.89 / 3.98 | 4.33 / 4.24 | 4.25 / 4.50 |
| 7 | 2.93 / 2.77 | 2.55 / 3.06 | 2.80 / 3.46 | 2.78 / 3.38 |
| 8 | 2.72 / 2.50 | 2.21 / 2.78 | 2.60 / 3.18 | 2.55 / 3.18 |
| 9 | 3.29 / 3.08 | 3.96 / 3.88 | 3.20 / 3.64 | 3.50 / 3.48 |

- **At rest the layers cost nothing measurable.** Inferred and Imagined are within the noise of `main` at every view and level.
- **Found is not cheaper, and from over the roofs it is dearer**: 8.1 to 8.8 ms against 6.0 to 6.8 on High at view 9. Work order 003 found the same: the bare ground costs more to shade than the houses that covered it. Elsewhere Found is the same or a little less.
- **Imagined draws what Inferred draws**, as it should: it holds nothing yet.

### During a change of layer

Every frame from the change to its end, 8.6 to 8.7 s, at the three town views. **This table is the wave at 5 seconds, as it was built until 2026-12-02.** The wave at 3 seconds, as built since, is timed in the next section.

| view, change | detail | GPU ms added to the two layers' mean at rest | highest GPU ms of a frame | frames a second | lowest over any half second | slowest frame, ms |
|---|---|--:|--:|--:|--:|--:|
| 7, Inferred to Found | High | +0.70 / +0.65 | 8.1 / 9.0 | 60.0 / 60.0 | 59.7 / 59.7 | 18.8 / 20.0 |
| 7, Inferred to Found | Medium | +0.42 / +0.59 | 7.6 / 10.6 | 60.0 / 60.0 | 59.8 / 59.7 | 18.5 / 18.9 |
| 7, Inferred to Found | Low | +0.76 / +0.55 | 6.8 / 6.2 | 60.0 / 60.0 | 59.8 / 59.9 | 18.6 / 17.6 |
| 7, Found to Inferred | High | +0.66 / +0.81 | 7.6 / 8.1 | 60.0 / 60.0 | 59.7 / 59.7 | 18.8 / 18.9 |
| 7, Found to Inferred | Medium | +0.38 / +0.71 | 7.4 / 9.8 | 60.0 / 60.0 | 59.9 / 59.8 | 17.7 / 18.8 |
| 7, Found to Inferred | Low | +0.72 / +0.47 | 6.8 / 5.2 | 60.0 / 60.0 | 59.7 / 59.9 | 18.9 / 17.6 |
| 8, Inferred to Found | High | +0.42 / +1.13 | 7.5 / 8.7 | 60.0 / 60.0 | 59.7 / 59.9 | 18.7 / 17.6 |
| 8, Inferred to Found | Medium | +0.27 / +0.69 | 9.4 / 9.2 | 60.0 / 60.0 | 59.7 / 59.7 | 18.8 / 19.0 |
| 8, Inferred to Found | Low | +0.63 / +0.60 | 5.8 / 6.0 | 60.0 / 60.0 | 59.7 / 59.7 | 19.0 / 18.9 |
| 8, Found to Inferred | High | +0.44 / +0.72 | 7.3 / 8.8 | 60.0 / 60.0 | 59.8 / 59.8 | 17.9 / 18.3 |
| 8, Found to Inferred | Medium | +0.27 / +0.65 | 7.3 / 8.5 | 60.0 / 60.0 | 59.7 / 59.7 | 18.8 / 18.9 |
| 8, Found to Inferred | Low | +0.67 / +0.59 | 4.8 / 5.5 | 60.0 / 60.0 | 59.7 / 59.7 | 18.9 / 19.4 |
| 9, Inferred to Found | High | +1.30 / +2.02 | 11.1 / 14.5 | 60.0 / 60.0 | 59.8 / 59.8 | 18.2 / 18.1 |
| 9, Inferred to Found | Medium | +0.17 / +1.22 | 9.4 / 12.0 | 60.0 / 60.0 | 59.7 / 59.8 | 18.7 / 18.3 |
| 9, Inferred to Found | Low | +0.96 / +1.19 | 7.3 / 7.5 | 60.0 / 60.0 | 59.8 / 59.7 | 18.4 / 19.1 |
| 9, Found to Inferred | High | +0.91 / +1.90 | 10.7 / 14.1 | 60.0 / 60.0 | 59.9 / 59.9 | 18.0 / 17.6 |
| 9, Found to Inferred | Medium | +0.21 / +0.79 | 9.0 / 10.2 | 60.0 / 60.0 | 59.8 / 59.7 | 18.8 / 19.1 |
| 9, Found to Inferred | Low | +0.95 / +0.97 | 7.1 / 7.0 | 60.0 / 42.0 | 59.9 / 1.2 | 17.9 / 842.9 |

- **A change adds about 0.2 to 1.3 ms of GPU time a frame in the streets, and up to 2.0 ms from over the roofs**, on this Mac. The highest GPU time of any single frame was 14.5 ms (view 9, High), inside the 16.7 ms a frame has.
- **The frame rate held 60, with no half second below 59, in 50 of the 54 changes of the three runs, and in all 18 of the second run.**
- **But single frames stalled, rarely, and the cause was not found.** In the three full runs, 5 of 54 changes had one frame far over the rest, 4 of them at view 9: 353 ms and 247 ms (High) and 270 ms (Medium) in the first run, while other commands ran beside it; 25 ms (view 8, High) in the first; and **843 ms (view 9, Low, Found to Inferred) in the third, with nothing of this session's running beside it**. That last change is the 42 frames a second in the table. Against that: 38 further changes at view 9, run by themselves on High and Low, had no frame over 30 ms; and at rest one frame of 98 ms turned up in 243 windows (view 6, High, second run). So stalls happen on this Mac with and without a fade, and were seen more often during one from above. Whether the page causes them cannot be told from these runs. **It is the first thing to look for on the iPad**, and when Chad watches a change at view 9.
- **Done-when asks that a change hold 55 frames a second at views 7, 8 and 9 on the three levels.** The second run does, throughout. The third does in 17 of 18 changes, and the first in 15 of 18.

### During a change of layer, with the wave at 3 seconds (as built since 2026-12-02)

Chad chose 3 seconds on 2026-12-02 (§6). The same tool, two runs on that day, on the page as it stands after work order 006; every frame from the change to its end, 5.3 s. Other sessions were at work on the Mac during both runs.

| view, change | detail | GPU ms added to the two layers' mean at rest | highest GPU ms of a frame | frames a second | lowest over any half second | slowest frame, ms |
|---|---|--:|--:|--:|--:|--:|
| 7, Inferred to Found | High | +0.82 / +0.76 | 8.5 / 7.5 | 60.0 / 60.0 | 59.9 / 59.9 | 17.8 / 17.8 |
| 7, Inferred to Found | Medium | +0.47 / +0.64 | 7.6 / 7.6 | 60.0 / 60.0 | 59.9 / 59.9 | 17.6 / 17.4 |
| 7, Inferred to Found | Low | +0.63 / +0.65 | 5.4 / 6.0 | 60.0 / 60.0 | 59.9 / 59.7 | 17.4 / 18.8 |
| 7, Found to Inferred | High | +0.70 / +0.76 | 8.3 / 7.6 | 60.0 / 60.0 | 59.9 / 59.9 | 17.7 / 17.8 |
| 7, Found to Inferred | Medium | +0.47 / +0.65 | 7.9 / 8.5 | 60.0 / 60.0 | 59.9 / 60.0 | 17.7 / 17.0 |
| 7, Found to Inferred | Low | +0.75 / +0.26 | 5.8 / 5.6 | 60.0 / 60.0 | 59.9 / 59.8 | 17.8 / 18.7 |
| 8, Inferred to Found | High | +0.50 / +0.65 | 6.9 / 7.5 | 60.0 / 60.0 | 59.9 / 59.9 | 17.6 / 17.7 |
| 8, Inferred to Found | Medium | +0.38 / +0.42 | 7.0 / 7.1 | 60.0 / 60.0 | 59.9 / 59.8 | 17.3 / 18.7 |
| 8, Inferred to Found | Low | +0.75 / +0.78 | 5.2 / 5.1 | 60.0 / 60.0 | 59.9 / 59.7 | 17.7 / 18.8 |
| 8, Found to Inferred | High | +0.61 / +0.65 | 7.6 / 8.3 | 60.0 / 60.0 | 59.9 / 59.9 | 17.4 / 17.9 |
| 8, Found to Inferred | Medium | +0.46 / +0.43 | 7.1 / 7.2 | 60.0 / 60.0 | 59.9 / 59.8 | 17.2 / 18.9 |
| 8, Found to Inferred | Low | +0.90 / +0.73 | 5.4 / 5.2 | 60.0 / 60.0 | 59.9 / 59.7 | 17.8 / 18.6 |
| 9, Inferred to Found | High | +1.06 / +2.13 | 11.1 / 13.8 | 60.0 / 60.0 | 59.7 / 59.7 | 19.0 / 19.3 |
| 9, Inferred to Found | Medium | +0.08 / +1.11 | 11.3 / 11.5 | 60.0 / 60.0 | 59.9 / 59.7 | 17.9 / 18.8 |
| 9, Inferred to Found | Low | +1.22 / +0.89 | 7.5 / 7.6 | 60.0 / 60.0 | 59.9 / 59.8 | 17.8 / 18.7 |
| 9, Found to Inferred | High | +1.28 / +1.96 | 11.5 / 13.3 | 60.0 / 60.0 | 59.9 / 59.9 | 17.8 / 17.7 |
| 9, Found to Inferred | Medium | +0.78 / +1.25 | 12.4 / 11.3 | 60.0 / 60.0 | 59.8 / 59.7 | 17.6 / 18.7 |
| 9, Found to Inferred | Low | +1.34 / +0.63 | 7.5 / 6.7 | 60.0 / 60.0 | 59.7 / 59.8 | 17.7 / 18.6 |

- **All 36 changes held 60 frames a second, with no half second below 59.7 and no frame over 19.3 ms.** Done-when's 55 frames a second is met in both runs.
- **The 3-second wave costs about what the 5-second one did**: 0.1 to 1.3 ms added in the streets and up to 2.1 ms from over the roofs, with 13.8 ms the highest GPU time of a frame (14.5 at 5 seconds). The single earlier reading that put it about 2 ms dearer (§6) is not borne out; the difference is within the noise.
- **No stalled frame was seen in these two runs.** That does not explain the stalls of 2026-11-21 above, and 36 changes are too few to say they are gone.

### JavaScript's memory

The heap after a forced collection, at view 9 on High, with the layer changed every two seconds (so every change is turned round part way) and the date sent to a new day every two seconds:

| | bytes in use | change over the minute |
|---|--:|--:|
| before | 1,189,452 | |
| after the first minute of changing | 1,358,816 | +169,364 |
| after the second | 1,361,944 | +3,128 |
| after the third | 1,372,060 | +10,116 |
| after a fourth minute with nothing changing | 1,381,380 | +9,320 |

**It does not grow with the changing.** The first minute adds 0.17 MB once, as work order 003 saw with the engine alone; after that the heap moves by 3 to 10 kB a minute, the same whether the layer and date are changing or not. A change of layer or date allocates nothing in the frame: `showAll()` writes into one fixed array.

### The page's size

`cd source && npm run size`, in bytes of `index.html`.

| | whole page | gzipped | what the part added |
|---|--:|--:|---|
| Before this order | 169,665 | 98.0 kB | |
| After Part A, the land | 171,049 | 99.0 kB | +1,384: terrain data (the larger island packs 1,039 bytes larger) |
| After Part B, the layers | 176,908 | 101.5 kB | +5,859: engine code 2,696; shaders 1,674; menu and styles 861; town data 651 (the turns) |
| After Part C, the date | 178,726 | 102.3 kB | +1,818: engine code 976; menu and styles 842 |
| After the second set of tones (a tone for buildings beside the land's) | 178,790 | 102.3 kB | +64 |

**The three parts add 9,061 bytes, and the second tone 64 more** (the order's limit before stopping to report: 20 kB). The page was 174.6 kB of the 256 kB budget. With work order 006's opening page it is 181,122 bytes (176.9 kB); the 3-second wave changed one digit and no size.

### Load

The world builds in 0.42 to 0.48 s before and after (three loads each of `main`, Part A and Part B, timed to 20 ms). The views check reports "1 s" where it reported "0.5 s", because it looks every half second.

### The same picture as before, in the layer the world opens in

Time frozen, resolution held, the engine's own frame, each of the nine views saved without loss and compared pixel by pixel outside the chooser's panel (1,103,800 pixels a view):

- **Views 1 to 6** (land, sea, sky): after Parts B and C against Part A, 0 to 12 pixels differ, by one grey level (two pixels by 12 at view 3).
- **Views 7 to 9** (the town): 160 to 467 pixels differ by more than four grey levels (34 to 37 at most). They lie along the 4 mm strips where a window's stone frame and its wall overlap in the same plane: two surfaces tie in depth there, and the last bit of the arithmetic decides which is drawn. The town's mesh was compared value by value and is the same (`docs/town/README.md` §7a). Some thousands more differ by one level.
- **Part C against Part B**: no pixel differs by more than one level in any view.

## 8. What was tested, and who looked

**Tested by script** (`tools/town/shot.mjs`, reading the camera's state after each step):

| Test | What the state showed |
|---|---|
| A walker on a roof that fades (Inferred to Found) | Stayed on the roof at 39.65 m until its house began to go, came down with it to the ground at 30.73 m in about two seconds, and stayed on foot |
| The same walker, the house coming back (lifted) | Rose with it from 30.73 m to the roof at 39.65 m in about two seconds, on foot |
| With the other rule (left inside) | Stayed on the ground inside the house; walked west out of it; walking back, was stopped by its wall |
| A change turned round part way | The layer went 1, 0.94, 0.86, 0.79, 0.72, then 0.77, 0.84, 0.91, 0.98, 1, half a second apart: no jump |
| The date | Named moments by day: Golden at 18.47 at midsummer and 15.86 at midwinter; Afternoon 14.45 at midwinter; the date glided from day 91 to day 274 the short way; `[` and `]` stepped a week |
| The menu with a finger (emulated, iPad lying and phone upright) | A tap on the slider's middle gave "18 Sep"; a tap on "Winter solstice" gave "19 Dec"; a tap on Found lit it and changed the line |
| The development build | `dev.html` shows the chooser's panel; with `P` the placing and second-island prototypes of work order 003 run, and follow the layer and the year |

**Claude (Fable 5.2) looked at**, on 2026-11-21: the nine views of the views check, as a sheet (they are in Thera Views, version 13); Found at rest from views 8 and 9 and from the air; the fade held part way from above, from the north edge and in Telchines Street, on High, Medium and Low; the island from view 3 part way through a change; the first three tones, and then nine candidates for the second set from the air, the coast and high above; midwinter noon and golden hour in the square; the menu at a desktop's size and at an iPad's and a phone's, lying and upright (the upright iPad's picture was not opened); and the pictures of the chooser, eleven at first and twelve after choice 1 was put again.

Seen and worth knowing:
- **The dither shows, as chosen.** A fading house is drawn through a fine screen. At a low share and from far off, the leading edge of the wave is a sprinkle of dots (view 9 on Medium, a tenth of the way).
- **The shadow of a fading house** is a paler, smooth shadow on High and Medium. On Low it was blotchy until Low was given the nine-reading filter for the frames of a fade; it is softer now and still a little mottled.
- **In Found the shaded side of a building is dark**, and its windows are hard to see there: with one tone, only light tells surfaces apart.
- **The menu is taller.** On a desktop window of 1600 × 813 the key list ends at the foot of the window and the notes are below it, reached by scrolling; on an iPad lying down everything fits; on a phone it scrolls, as it did. Nothing was shrunk. If it is to fit a desktop window again without scrolling, the candidate to leave is the row of four marks under the date slider.

**Nobody has watched a change of layer, or the date gliding, in motion**: every look above is at stills, and the timings say only how long frames took. **Chad has looked at the chooser's first page, in stills** (2026-11-21), and set aside its three tones. He answered the three choices on 2026-12-02 (1D, 2A, 3A) without saying what he had looked at, and has not yet said whether a change is smooth when he runs one himself. Nobody has tried touch on a device: the slider on a phone held upright sits in a page turned on its side, and worked only under emulation.

## 9. Known gaps

- **No iPad.** Every number here is one Mac's.
- **The rare stalled frames** (§7) are unexplained.
- **Found is not the excavation as it stands** (L-L1).
- **Nothing but the sun changes with the date, and nothing changes with the year.**
- **The order of the excavation** is in the Found layer (§10), by the year each place was begun. How much of a place was uncovered in each season is not (L-L5), and a street's own year does not reach its paving (L-L10).
- **Imagined is empty.**

## 10. The dig (work order 009)

Written for work order 009 (`docs/tasks/009-order-of-the-dig.md`) on 2026-12-08, by Lane 009 (Claude Opus 5.5). The decisions behind it are D44 and D49, with D68; the choices are O33.

**What it shows.** In the Found layer the excavated town can be shown as it stood in a year of its excavation: a place is drawn from the year its excavation was begun, where "begun" is T8's word for the first trench, shaft, tunnel or clearing that touched it. The years and their sureness are T8 §2's, carried into `tools/town/town.json` one record a place and checked against T8 by `tools/town/dig-check.mjs` (`docs/town/README.md`). The world's own year (1628 BCE) is a different thing and does not move (D33).

### How it works

**The steps.** The dig is one number, the step shown: 0 is before 1967; 1 to 8 are the years the records give, 1967, 1968, 1969, 1970, 1971, 1972, 1974 and 1995; 9 is "Not dated"; 10 is today, when everything that was dug is shown. At rest the dig is at today, and the page looks as it did before (§10, measurements).

**A window a place.** `tools/town/build.mjs` gives each found thing a window on that axis, written into the town's data as two bytes after its turn (the data's format went from 2 to 3): it is not drawn before the window's start and is drawn whole after its end. A place dated only to a year has the whole of its year's step; a place dated to the day has its day's share of the step (in 1967 the North house of Complex Delta, 25 May, the first half; Sector Alpha, 27 May, the second); "Not dated" is the step after 1995 (L-L5, L-L6, L-L8). What is reconstructed has no window, and the dig never hides it. The pithos and the terraces have their squares' windows (L-L7).

**How the second number reaches the shader.** The per-frame block `G` is full (96 floats). The dig's step goes instead into the town's table, the uniform block every pass already reads for the buildings' rows (`struct TB` in `shaders.js`): after the 512 rows come one vec4 for the dig (`tb.dg`) and the windows, two buildings to a vec4 (`tb.dw`, 256 of them). The block grew from 8,192 to 12,304 bytes. The windows are written once at load; the dig's 16 bytes are written again only on a frame when the step has moved (`Q.writeBuffer(uboTab, 8192, TBU, 2048, 4)`, from the one preallocated array: nothing is allocated). A frame at rest writes nothing for it.

**What it cost.** In the shaders, one more lookup and a division in `shown()`, which runs in the town's vertex shaders (once a corner, not once a pixel), and two lines in the ground's shader for the paving. In JavaScript, one more factor in `showAll()`, which runs only on frames when the layer, the year or the dig has moved, and one more comparison for redrawing the town's shadow map. The measurements below find no difference at rest or in a change beyond the noise of two runs of `main`; a play holds 60 frames a second.

**The fade, the shadow and collision follow** as they do for a change of layer: the same per-pixel dither (D41), the town's shadow map drawn again on every frame the dig moves, and `showAll()` giving collision the same share. A viewer standing where a place is coming in is lifted with it (choice 3 of §6).

**Colours** (L-L9). The turn of a found thing, which says when its colours arrive in a change from Found to Inferred, is now its step: 0 for 1967 to 0.8 for "Not dated", in tenths. The paving's colour follows, because the plan's map gives each place the turn of its nearest building. The Inferred layer and the land keep the turn by distance (L-L2). No second set of turns was needed.

**Paving** (L-L10). The plan's second map had a free channel: it now holds, for every place, the step of the nearest found building. In the Found layer the ground's shader multiplies the found paving by how far the dig has reached that step.

### The control and the caption

**The menu's Excavation row**, under the layers: Play (Stop while playing), a button for each year, "Not dated" and "Today", the one shown lit. **Keys**: comma and full stop step back and on, `R` plays or stops (added to the key list). Choosing a year or a play from another layer changes the layer to Found first, and the dig waits until the layer is there (about 5 s from Inferred); leaving Found returns the dig to today in the time the wave takes to cross the town, and drops whatever waited. The functions are `setDig(k)`, `play()` and `playOrStop()` in `main.js`.

**A play** takes the found town away in 0.6 s, brings the steps in at an even pace until "Not dated" (3 s since 2026-12-08, Chad's choice 2; 8 s as first built), holds there 1.5 s and returns to today. Timed whole at 8 s, from the start to the last shadow map: 10.6 s. Every setting is in `town.json` (`layers.dig`).

**The caption** is one element over the world at the bottom right (`#dc`), shown while a step other than today is chosen and hidden in the menu. Since the review it is also hidden while the layer is not yet Found and while the town goes down to an earlier step, so that it never names a year the picture does not show. It is built once at load from `TOWND`, which `build.mjs` writes from `town.json`: a block a step, with a title ("Before 1967", "Begun in 1967" ... "Not dated") and an entry for each row of T8's table in its order, under T8's label (or the words `layers.dig.shownAs` gives for it: "unnamed masses" is shown as "unnamed buildings"), with its day or range and its sureness where that is not "to the year", "not drawn in this layer" for a place Found does not draw, and "paving drawn with the houses beside it" for a street or square. A row of T8 that names separate buildings of both layers (the unnamed masses) is given once a layer, with how many. Every label, year and mark is from `town.json`; the page adds only the fixed words above. The caption is at most 32 em wide and 46% of the window, at most the window's height less 5 em, and clips rather than covers: it cannot reach the stats line (top left) or the menu button (top right). In the development page it sits a line higher, above that page's own line.

**Page sentences** added or changed by this order, verbatim:
- `#pe`: "Centred on 1628 BCE, on the high (radiocarbon) chronology. The hour and the season can be moved now, and the Found layer can be stepped through the years of the excavation. The years on either side of 1628 BCE, through the eruption, are to come." (The order asked to replace the line saying the years are to come. The world's own years through the eruption are still to come, so that half is kept and named as 1628 BCE's, and the years of the excavation are said to be here.)
- `#x`: "In the Found layer the town can also be stepped through the years of its excavation (the Excavation row above, or the , . and R keys): each place appears whole from the year its excavation was begun, where "begun" means the first trench, shaft, tunnel or clearing that touched the place. The years were read from the excavators' yearly reports by AI agents for this project, and no archaeologist has checked them; for some places the year is an inference from those reports and from later plans. Places with no known year come last, as "Not dated", each year takes an equal step whatever the time between, and a street's paving comes with the houses beside it. A change of layer spreads outward from the excavated centre, for what is inferred and for the land, as a way of showing; what was found takes its colours in the order of the excavation." (The sentence about the years is as changed on 2026-12-08; as first built it read "The years are those of the excavators' yearly reports, as checked by an AI agent for this project; places with no known year come last".) It replaces "A change of layer spreads outward from the excavated centre as a way of showing: it is not the order in which the site was dug."
- The menu row: "Excavation", "Play" (and "Stop"), the eight years, "Not dated", "Today".
- The key list: ", ." "Year of the excavation"; "R" "Play the excavation".
- The caption's fixed words: "Before", "Begun in", "Not dated", "not drawn in this layer", "paving drawn with the houses beside it".

### The choices put to Chad (O33)

On one page, each option defined in a sentence with a pair of stills, pick buttons and a note box; what Chad saves is stored with the page (`answers/o33`) for a session to read: **Thera Dig 009**, <https://claude.ai/artifact/7Kb82ogdGbix33FiKtRKJd> (private). The page was built to the leanings and did not wait for his answer. **He answered on 2026-12-08 (D69): (b), then (a).**

| Choice | Options | Built | Where |
|---|---|---|---|
| 1. When the dig plays by itself | (a) every time Found is chosen; (b) the first time Found is chosen in a visit, then only by the control; (c) only by the control | (b): the leaning, and Chad's choice | `layers.dig.plays` in `town.json`; `PLAYS` in `main.js` |
| 2. How long a play takes | (a) 3 s; (b) about 8 s | (a), 3 s: Chad's choice. First built to the leaning, 8 s | `layers.dig.playSeconds`; `PLAY` |

In `dev.html` the chooser's panel has both (`O` and `;`). Any play asked for behind the menu waits until the menu is closed, so that the viewer sees it (as first built, only the play that Found starts by itself waited). `dev.layer` and `dev.change` never start a play, so the measurements are not upset.

### After the review (2026-12-08)

Astra 6.2, another maker's model, reviewed the branch, and the integrator mended what was real. The order's Review (`docs/tasks/009-order-of-the-dig.md`) has each finding and its check. What changed in the page:

- **The dig moves only in the Found layer.** A year or a play asked for from another layer waits in `digWait` (-1 nothing, -2 a play, 0 to 10 a step) until the layer has reached Found. `frame()` starts it. As first built the two ran together, and years were named over inferred houses that were still fading out.
- **A play asked for behind the menu waits** until the menu is closed, whoever asked. The button reads "Stop" while a play waits; a second press drops it.
- **The caption shows only what the picture shows.** `digShown()` keeps two numbers: `capAt`, the step the menu marks (the step chosen, also while it waits or the town goes down to it), and `capOn`, the block the caption shows (-1 for none while the layer is not Found or the town is going down).
- **A walker is carried up by a house that comes in under them, however fast.** The walk's "up a step" no longer refuses a rise of more than a step: nothing higher than a step can be walked onto, so such a rise is the ground itself coming up. As first built, a step of the dig chosen from far off, or a play at 3 seconds, left the walker inside the house.
- **The Play button keeps its one text node** (`bPlayT`), so the end of a play makes nothing new inside a frame.
- **Chad's choices:** a play takes 3 seconds and runs the first time Found is chosen in a visit (D69); "unnamed masses" is shown as "unnamed buildings" through `layers.dig.shownAs` (D70); the About sentence about the years is his, with a clause on inferences.
- **The tools:** `dig-check.mjs` refuses two streets or squares with one label and checks the pithos's square; `layers.mjs` marks a missing measurement and then claims nothing; `dev.state()` also gives `caption` and `waiting`.

**Measured after the mends** (this Mac; `layers.mjs --quick`, views 7 and 9, High and Low): the two changes of layer and a play held 60 frames a second, lowest half second 59.7, no frame over 33 ms. A play asked for in Inferred takes 10.6 s whole, 5.3 of them the change of layer. The page is 207,074 bytes. **The measurements below are the lane's, taken at 8 seconds before the mends, and the heap was not measured again.**

### Measurements

The same Mac and method as §7, on 2026-12-08, against the baseline taken on `main` (e6f6f87's parent page) the same day.

**The views check**, `--views 9 --min-fps 55 --min-scale 60`: PASS on `main` twice and on this branch twice; every view at 60 fps and 100% resolution in all four runs. A fifth run on the final page (after a two-byte fix to the caption) also PASSed at 60 fps and 100%; its pictures are in **Thera Views**, <https://claude.ai/artifact/EAM2iAgZHr4toJ39qt9C9L>, version 1796719267-da1d.

**The same picture at today.** Each view of the two branch runs compared with the two `main` runs, as JPEGs in grey levels: the mean difference, and the share of pixels differing by more than 15 levels. The noise is `main` against itself.

| view | main a / main b | main a / branch a | main b / branch b | branch a / branch b |
|--:|--:|--:|--:|--:|
| 1 | 1.15, 0.32% | 8.74, 19.88% | 8.80, 20.01% | 1.85, 1.91% |
| 2 | 0.07, 0.00% | 0.20, 0.01% | 0.21, 0.01% | 0.00, 0.00% |
| 3, 4, 7, 8 | 0.00 | 0.00 | 0.00 | 0.00 |
| 5 | 8.17, 19.41% | 8.78, 21.19% | 8.74, 21.26% | 7.15, 17.03% |
| 6 | 7.23, 13.48% | 7.66, 14.93% | 8.74, 18.34% | 5.04, 7.40% |
| 9 | 0.01 | 0.01 | 0.01 | 0.01 |

The town's views (7, 8, 9) and views 3 and 4 are the same. Views 5 and 6 differ between two runs of `main` as much as against the branch. **View 1 differs beyond the noise, and view 2 slightly**: an AI agent looked at the difference images, and every differing pixel of both is on moving water (the open sea in view 1, the caldera in view 2), none on land, plants or buildings. The sea moves with time, and the branch's picture is taken at a slightly different moment of it; the two branch runs agree with each other.

**A change of layer and a play**, High, `tools/town/layers.mjs` (which now times a play too, and gives the mean frame and the frames over 33 ms): every frame from the start to the end.

| view, what | main: seconds, mean frame, slowest frame, over 33 ms, GPU ms | branch: the same |
|---|---|---|
| 7, Inferred to Found | 5.3, 16.67, 20.2, 0, 6.91 | 5.3, 16.66, 17.6, 0, 6.94 |
| 7, Found to Inferred | 5.3, 16.67, 19.3, 0, 7.41 | 5.3, 16.67, 17.7, 0, 7.26 |
| 7, a play | – | 10.6, 16.66, 17.8, 0, 6.54 |
| 8, Inferred to Found | 5.3, 16.67, 17.7, 0, 6.04 | 5.3, 16.66, 17.7, 0, 5.43 |
| 8, Found to Inferred | 5.3, 16.67, 17.8, 0, 5.77 | 5.3, 16.67, 17.6, 0, 5.57 |
| 8, a play | – | 10.6, 16.67, 17.8, 0, 5.77 |
| 9, Inferred to Found | 5.3, 16.67, 17.8, 0, 10.63 | 5.3, 16.67, 17.7, 0, 11.58 |
| 9, Found to Inferred | 5.3, 16.67, 17.8, 0, 11.03 | 5.3, 16.67, 17.7, 0, 10.98 |
| 9, a play | – | 10.6, 16.66, 17.8, 0, 10.82 |

Every change and play held 60 frames a second, the lowest half second 59.9, with no frame over 25 ms. The GPU's time a frame during a change is the same within a millisecond, which is the noise: at rest the same states moved by −1.6 to +1.5 ms between the two runs, in views far from the town as near it. (The script's "added GPU ms" rose at view 7, +0.62 to +1.75, only because that run's rest at view 7 came out 1.1 ms lower.)

**JavaScript's memory**, the heap after a forced collection (the `heap` step of `shot.mjs`), at view 7 on High in the development page:

| | bytes in use | change |
|---|--:|--:|
| Run 1: before | 1,361,840 | |
| Run 1: after twenty plays (3.5 minutes) | 1,540,376 | +178,536 |
| Run 2, the control: before | 1,361,700 | |
| Run 2: after twenty windows of the same 10.6 s, timed, with no play | 1,526,892 | +165,192 |
| Run 2: after twenty plays more | 1,535,284 | +8,392 |

**It does not grow with the plays.** The first minutes add about 0.17 MB once whether the dig plays or not, as §7 found for the layers; twenty plays after that add 8 kB, about what a minute adds at rest. A play allocates nothing in the frame: the dig is one more number in `F`, its 16 bytes go to the GPU from the one preallocated array, and the caption's blocks are built once at load and only shown and hidden.

**The page's size**, `npm run size`: 200,189 bytes before, 206,815 after (+6,626): the town's data +2,424 (the windows, 932 bytes, and the caption's entries), the engine +2,418, the menu and styles +1,492, the shaders +293.

### Who looked

**Claude (Opus 5.5), an AI agent, looked at** stills only, on 2026-12-08: one from each dig step from one place over the town (in `.harness/views/dig-009/`, `00-before-1967.jpg` to `10-today.jpg`, taken from `dev-none.html` with `shot.mjs --nohud`); the dig at view 7 before 1967, in 1969, 1974 and "Not dated", at view 8 in 1970, and at view 9 before 1967, in 1967 and 1971; a street at noon today, in 1967 and before 1967, for the paving; the caption's corner at "Not dated" in the development page; the nine views of both views runs, as sheets; and the difference images of views 1 and 2.

Seen and worth knowing:
- **The steps are right**: nothing found before 1967; the North house and the rest of 1967's places in 1967; Gamma and Xeste 3's east part in 1969; the West House and Delta's west and east houses in 1970; Xeste 4 in 1972; Xeste 3's west part in 1974; the seven unnamed masses at "Not dated". 1968 and 1995 bring no building into Found, and their captions say what they do bring. The shadows go with the houses.
- **The paving's coming and going is faint** in the plain tone: a street between houses is only a little darker than open ground.
- **The caption fits** a desktop window at 1600 × 812 with its longest step (1971: six entries, one wrapping).

**Nobody has watched a play in motion**: the timings say only how long frames took. **Nobody has tried the caption or the menu row on a phone**, upright or lying, or with a finger. Chad has not looked at any of it yet.

### Part D: the paving of each street and square by its own year: stopped

The order allowed it only if `open.streets` and `open.squares` say well enough where each lies. They do not. Every square is one point (`atPx`); only Triangle Square has an extent (8 to 12 m across, from the text), and none an outline. Every street is a rough centre line read from the plan, and only Telchines Street has a width (1.2 to 2.2 m). The page's paving is not drawn from the streets at all: it is the blurred footprint of the buildings (§1). To give a street its own year the page would need each street's and square's outline, from a published plan with its scale, graded and recorded in `town.json` as the buildings' are, and the paving drawn from those outlines. It was not traced from a picture. Until then the paving takes the year of the nearest found building (L-L10).
