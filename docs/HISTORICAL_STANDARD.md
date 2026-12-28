# Historical standard

The evidence rules for every place in this world: Thera now, and Crete, Egypt, Byblos and the rest later. A place that follows them can sit beside any other and agree with it on what year it is, what is known and how well. Adopted 2026-11-15 (D3, D4); change it only by a new decision.

## 1. The moment
- **Window:** c. 1650 BCE, give or take 100–150 years, so about 1800–1500 BCE. Evidence from outside the window can be used only as grade C, with its distance from the window stated.
- **Each place shows the same moment.** For Thera the opening moment is the living town in its final phase: after its rebuilding from the earthquake of c. 1650 BCE and before the final earthquake and evacuation, under the high chronology (D15). The world opens in **1628 BCE** (D36); `docs/WORLD_CLOCK.md` gives the details. The viewer can move the date and the year (D33, D34), and every place moves with them: at any setting, all places show the same date. Every other place takes its "now" from that file.

## 2. One world clock
- `docs/WORLD_CLOCK.md` (to be written from W1 and W2) lists every region's period, dates, rulers and main centres in the window, plus the objects and texts that link regions.
- **Every absolute date names its chronology:** the Aegean high (radiocarbon) or low (Egyptian-linked) chronology; the Egyptian chronology and its source; the Mesopotamian Middle or Low Chronology; for radiocarbon, the calibration curve and the probability of the range.
- When chronologies disagree, the world clock states the project's choice once. Every place uses that choice, and the alternative stays recorded beside it.

## 3. Grades
Every claim that reaches the world gets one grade. For a new place, read "Thera" as that place and "Late Cycladic I" as its phases in the window.

| Grade | Meaning |
|---|---|
| **A** | Found on Thera in a pre-eruption context (Late Cycladic I), or a scientific analysis of such material (pollen, charcoal, seeds, bone, residue, pigment, radiocarbon). For a place with texts: a text of the time. |
| **B** | Shown in the place's art of the time; found at a contemporary site elsewhere in the region and reasonably carried over; or found at the place but its interpretation is debated. |
| **C** | Later evidence, analogy (later periods, other regions, ethnography), a modern reconstruction, or a hypothesis. |

**For claims about the land** (D28; the table above was written for objects, and a mountain is not found in a dated layer):

| Grade | Meaning for landscape |
|---|---|
| **A** | A physical observation at the place of something from before the moment shown, or a laboratory analysis of such material: on Thera, the eruption's deposits themselves, charcoal from Late Cycladic I floors, the olive tree buried in the tephra, an excavated site. |
| **B** | A present-day measurement of a landform that already existed, carried back unchanged; a physical finding at the place whose interpretation is debated; a record of the time from elsewhere in the region, carried over; or something shown in the place's art. |
| **C** | A modern reconstruction or model (the restored caldera, a modelled sea level), an analogy from another period or place, later evidence, or a hypothesis. |

**For art** (D26): a plant, animal or thing shown only in the art of another place in the region is grade C for this place.

**For claims about the modern excavation** (D50; when a place was dug, by whom and in what order, which is what the Found layer's order is built from):

| Grade | Meaning for the history of a dig |
|---|---|
| **A** | Stated in the excavators' own report of that season or in the excavation's official publications, or shown on a dated plan or photograph they published. |
| **B** | Stated in a later account by a member of the excavation, or in a peer-reviewed study that cites the reports; or the excavators' own accounts disagree. |
| **C** | A guidebook, museum label, news report or other second-hand account; or an inference from an undated plan or photograph. |

Chad confirmed this reading on 2026-11-21, to be looked at again as more is learned.

**For a computed sky** (D75, 2026-12-17; the sun, the moon, the planets and the stars as computed for the date shown, not observed):

| Grade | Meaning for a computed sky |
|---|---|
| **A** | A position computed by a published model whose stated error for the date is below what the eye can tell, and which does not depend on the uncertainty of the Earth's rotation (ΔT). |
| **B** | A position or time that depends on ΔT, where ΔT's uncertainty for the date changes what a viewer would see (for example the moon's place against the horizon at a given hour). |
| **C** | Everything else about the sky: its colours, haze, clouds and brightness as drawn, and any model of the air. |

## 4. Rules
1. **Evidence first.** A thing a viewer will see or read needs a source, a grade and a claim reference (lane and number, e.g. `T2#14`), once data files exist to hold them.
2. **Shown is not present.** A plant, animal, object or landscape known only from art is grade B at most for the place, and the world says so where it matters (the monkeys of the Akrotiri paintings are the test case, T3-1).
3. **Numbers keep their source.** A measurement keeps its unit, its range and its claim reference. A number chosen for the experience, not taken from evidence, is a liberty (§6).
4. **Names and words.** Modern names (Akrotiri, Thera, Santorini) are used and are marked as modern where a viewer could mistake them. An ancient name or word is used only if attested, with its grade. Linear A is undeciphered: no invented Minoan words, names or readings.
5. **People.** Faces, bodies, dress and skin colour follow the evidence and say where they follow an artistic convention (T4-3).
6. **Reports are not evidence.** A research report, whoever wrote it (Gemini or a Claude agent), becomes usable only claim by claim, after `docs/research/verification/<lane>.md` checks it against the sources.

## 5. Images and rights
- Photographs of the wall paintings and objects stay out of the repository (D6). The world re-creates motifs in code from checked descriptions and measurements, never by tracing a photograph.
- Lane T6, topic F, is checked (`docs/research/verification/T6.md`, "Rights finding"): on the reading found there, a motif re-created in code from descriptions falls outside the licence rule, but no source says how close it may come before it counts as a faithful image. This is research, not legal advice. Wall paintings are shown as flat schemes without figures until the excavation answers (D85). The project is not for sale (D27).
- Every dataset the world is built from (elevation models, bathymetry, plans) is recorded with its licence before use.

## 6. Liberties
Departures from the evidence, made for the experience. One row each; nothing is a liberty until it is written here.

**How fine a row is (D62, 2026-12-07).** The world is to look real in every layer, and a real finish is made of invented detail. A row is written for each kind of thing or material whose finish is invented (for example, that plaster is weathered by eye), and not for each detail: no row for a single crack, stain or leaf.

| # | Liberty | Why | Where | Decision |
|---|---|---|---|---|
| L1 | *Ended 2026-11-18.* The scene was underwater swimming until the Thera terrain replaced it. | It was still upstream's world; nothing was Theran yet. | whole scene | D1; ended by work order 001 |
| L2 | Under the water, upstream's drone and chimes are heard: music and sound that have nothing to do with Thera. | Kept until an order replaces them, with wind and birdsong above the water and a decision on music (O35). | under the water | D82 |

**The terrain's liberties** (work order 001, recorded 2026-11-18). The numbers are the terrain record's (`docs/terrain/README.md` §4), which gives each one in full, and `tools/terrain/edits.json` holds the parameters.

| # | Liberty | Why | Where | Decision |
|---|---|---|---|---|
| T-L1 | The thickness of the eruption deposits between the places where it is measured. | No thickness map could be opened. Without stripping, the land of 1628 BCE would wear the eruption's ash. | terrain edit E3 | work order 001 |
| T-L2 | The shape of the restored ring land on the caldera side, and where its shore on the bay runs: since work order 007 its middle is drawn by a rule round the island in the bay (650 m from the island's outline, and no further north than the middle of today's caldera). | Its volume range and rim height are sourced (T1#14, T1b#51); its surface is gone. | E4 | work order 001 |
| T-L3 | The bay's depth (5 m), its south shore, Therasia's east cliffs as its west wall, and how "at least the northern half" of today's caldera (T1c#26) is read: no new land north of the middle of today's caldera, and a bay of at least half its area. | "No more than a few metres" (T1b#46) is contested, and no outline is published. T1c#26 is known from an abstract only and gives no line. | E5 | work order 001 |
| T-L4 | The channel's width (280 m), depth (3 m) and course, and the height of the low ground beside it. | Only "low, narrow, if any" and an upper bound of 1 km are sourced. | E6 | work order 001 |
| T-L5 | The outline, place, profile, height (245 m; 231 m until work order 007) and lava-flow relief of the island in the bay (Pre-Kameni, a modern label), and that at least 400 m of open water is kept all round it. | Only its volume, rock and rough position are published. The 400 m is a choice (D58), not a sourced figure. | E7 | work order 001 |
| T-L6 | The form of the terrace at Akrotiri: the line of its crest, the width of its top, the 3.5% fall along it, the 6% fall to each side and where that fall ends. | The town needs ground to stand on; the buried surface there is not published. Only the ridge, the fall to the east and two levels are sourced (T2b#37, T2b#38, T2#19, T2#80). | E8 | work order 001; reshaped by work order 002 |
| T-L7 | Every rock-class boundary, and the heights above which marble is drawn. | The claims name places, not boundaries. | rock map | work order 001 |
| T-L8 | Every colour of rock, soil, sand and water. The banding of the volcanic cliffs uses the red, blue-black and ochre of the rocks in the miniature frieze. | No source gives a colour. The frieze is grade B (shown, not found), and its banded rocks are also a painting convention. | terrain shading | work order 001 |
| T-L9 | The world opens in late May (day 66 from the spring equinox), in local solar time, with the sun due south at 12. | The season is open between spring and early summer (T3). The sun's place, and the Earth's tilt with it, come from the sky's model (`docs/sky/README.md`). | sun | work order 001; reworded by work order 011 |
| T-L10 | Calm mornings and a north breeze that builds through the afternoon. | Today's summer Etesians carried back (T1#50, grade C). | sea state | work order 001 |
| T-L11 | The amount of haze. | A clear Aegean summer day was chosen; nothing dates the air. | sky | work order 001 |
| T-L12 | *Ended 2026-12-27.* The stars were a random field, and there was no moon. | The stars are now a catalogue's, and the moon and planets are computed (S-L1 to S-L12). | night sky | work order 001; ended by work order 011 |
| T-L13 | Sea level 3.6 m below today's, and the land and sea-floor data joined with no offset between their height references. | Two estimates disagree (3.6 m and under 0.5 m), and neither is measured on Santorini. It stays a parameter. | E1 | work order 001 |
| T-L14 | The coastline is today's, moved only by the sea-level change. The sea floor is today's too. | The pre-eruption coast is not known, and the harbour has not been found. | E3, E8 | work order 001 |
| T-L15 | Ground detail finer than the 40 m data. | It has zero mean, stays within a few metres and fades out at the shore, so it does not contradict the data. | terrain detail | work order 001 |
| T-L16 | *Ended 2026-12-07.* The ground was bare until work order 005 gave it soil, grass and herbs, fields, trees and scrub. It is still bare of plants in the Found layer, which shows only what was dug up. | Plants came in a later order. The island was not bare: Akrotiri's charcoal shows oak, pine and olive (T1#46, T1#47). | whole island | work order 001; ended by work order 005 (the plants' liberties are V-L1 to V-L16 below) |
| T-L17 | The night is shown far brighter than the eye would see it: the land, the sea and the town are lit by three fixed colours whatever the moon does. The stars, the planets, the moon and the Milky Way are drawn to read against that night, not at their true brightness beside it (S-L5, S-L8). The water's clarity, colour and light shafts are the original engine's. | So that the island can be read at night (D76); the water was tuned for beauty upstream. | light, water | work order 001; first half reworded by work order 011 |

**The town's liberties** (work order 002, recorded 2026-11-18). The numbers are the town record's (`docs/town/README.md` §6), which gives each one in full, and `tools/town/town.json` holds the parameters. The ground under the town is T-L6 above.

| # | Liberty | Why | Where | Decision |
|---|---|---|---|---|
| A-L1 | The town beyond the edge of the excavated walls: that it is about 10 ha and runs north and north-east, its streets, alleys and lots, its 420 houses, and how it thins. | Nothing is measured beyond the edge. Both published sizes (about 10 ha and about 20 ha) are grade C. | the reconstruction | D18, D22; work order 002 |
| A-L2 | Every colour of wall, roof, paving, timber and stone, and the outside of the rubble walls, shown as fieldstone bound with earth under what is left of an earth render. | No colour is sourced, and whether the rubble was plastered outside is not known. | every house | work order 002 |
| A-L3 | The storey height, 2.8 m. | None is published; 2.5–3 m is a research report's own inference (grade C). | every house | work order 002 |
| A-L4 | Which house has two storeys and which three. | Only "two or three" is sourced (T2#86). | every house without a recorded height | work order 002 |
| A-L5 | Ground floors 0.3–0.7 m below the street. | "A few steps"; only Delta 16's 1 m is measured (T2#56). | every house | work order 002 |
| A-L6 | Openings: how many and where, beyond those the record places, and every size and sill the sources do not give. | Not published. | every house | work order 002 |
| A-L7 | Roofs: the parapet's height and thickness, the earth taken as 0.2 m, one spout a house, every roof level. | Not published. One preserved roof slopes 25% (T2#72); it is not applied to all. | every roof | work order 002 |
| A-L8 | Tuff frames, hard-stone corner blocks and wall timbers on every house; string courses on Xeste 2 only. | The sources describe the practice, not how general each was or at what heights the timbers ran (T2#67, T2#68, T2#69). | every house | work order 002 |
| A-L9 | Walking: eye height 1.5 m, pace, the height of a step, and that touching down on land puts the viewer on foot. | For the experience. The eye height is the one figure a source gives (T2#35, grade B). | movement | D12; work order 002 |
| A-L10 | Readings of the plan made by hand: which walls make one building, how an outline closes where no wall is drawn, the division of Complex Delta, Xeste 2's depth, the places of Millhouse Square, the pithos, the terraces and the porch. | The plan is fragmentary and marks none of these. | the excavated part | work order 002 |
| A-L11 | Two houses by rule on the west side of Telchines Street, between the House of the Anchor and Building Gamma. | That side of the street is unexcavated (T2b#35). Without them the main street would have one side. | the excavated part | D24 |
| A-L12 | Every building outline is convex. A stepped front, such as Xeste 2's (T2b#41), is not shown. | It lets each outline be taken from the plan's own walls by rule. | the excavated part | work order 002 |
| A-L13 | The town is empty, silent and dark at night: no people, animals, vessels or lamps, and nothing planted inside it; every door shut. | Outsides only in this order (D19). Lamps exist (T2#88) but belong to interiors and people. Since work order 005 fields, groves and scrub stand round the town; no rule plants anything within it. | whole town | D19, until people are in; amended 2026-12-07 after work order 005 |
| A-L14 | Paving is drawn wherever houses stand close. The covered drain, the houses' drains and the cobbles of one side street are not shown. | Flagstones are sourced for the rebuilt streets (T2#11). The drain (T2#12, T2#13) and the cobbles (T2#60) are sourced and wait for a later order. | streets and squares | work order 002 |
| A-L15 | The forms of the few things added: the pithos's profile, the benches, the horns, the light-well, the West House's upper room, the porch. | Their existence is sourced; their sizes and shapes are not. | named buildings | work order 002 |

**The layers' and the date's liberties** (work order 004, recorded 2026-11-21; L-L5 to L-L10 and the new wording of L-L2 by work order 009, recorded 2026-12-08). The record is `docs/layers/README.md` §4, which gives each in full.

| # | Liberty | Why | Where | Decision |
|---|---|---|---|---|
| L-L1 | The excavated buildings stand whole in the Found layer: full height, with roofs, parapets and every opening the town's rules give them. | The height each wall survives to is not published (O8), so what was found cannot be told from what was restored above it. Found is what was dug up in plan, not in elevation. | every excavated building | D31, D38; work order 004 |
| L-L2 | A change of layer spreads outward from the excavated centre by distance, for what is reconstructed (the Inferred layer) and for the land. | A way of showing, and not a claim about how the town was built. Since work order 009 what was found takes no part in it: its colours arrive in the order of the dig (L-L9). | the wave | D41; reworded by work order 009 (D44, D49) |
| L-L3 | The plain tones of Found: one for buildings, a deeper one for the land and the sea floor, and paved ground a fifth darker than the land. | Tones have to be chosen, and none is evidence. Two, because one pale tone washed out the water. The darker paving keeps a sourced thing (flagstones, T2#11) visible without its unsourced look. | the Found layer | D31, D56 (Chad chose plaster on stone); work order 004; ends when a work order gives Found its real finish (D62) |
| L-L4 | *Ended 2026-12-27.* The sun went round its yearly path at an even pace, counted from the spring equinox. | The sun's place is now computed for the date. | the date | D33; ended by work order 011 |
| L-L5 | A place appears whole in the year its excavation was begun. | The checked record (T8) gives the year a place was first touched by a trench, shaft, tunnel or clearing. How much of it was uncovered in each later season is not in that record. | the dig's years | D44, D49; work order 009 |
| L-L6 | What has no year comes in a last step after 1995, named "Not dated": seven found buildings, and, named in the caption though the Found layer does not draw them, the places T8 dates to a range or not at all. | A place is never given a neighbour's year or a guessed one. The step is named so that it is not read as a year. | the dig's years | D49; work order 009 |
| L-L7 | The stone pithos takes the year of Cenotaph Square (1967), in which it stands. | T8 has no row for it. The two terraces take Double Horns Square's year from T8's own row, which names them, and are not a liberty. | the dig's years | work order 009 |
| L-L8 | Each year of the excavation is an equal step, 1968 as long as 1974 to 1995. Inside a year only the places dated to the day are put in order (25 May 1967, then 27 May). | Equal steps keep every year readable. No order is made up inside a year. | the dig's years | D49, O33; work order 009 |
| L-L9 | What was found takes its colours in the order of the dig when the layer goes from Found to Inferred, and not by its distance. | A building has one turn in the wave, and for what was found the dig has it. | the wave | D44; work order 009 |
| L-L10 | In the Found layer the paving and shade of a street or square come with the nearest found building, in that building's year and not in the street's own. | The town's data gives a square as one point and a street as a rough centre line, so a street's own ground cannot be told apart (work order 009, Part D). The caption says so beside each street and square. | the dig's years | Work order 009, by the lane. **Chad accepted it on 2026-12-08 (D70).** The reviewer, Astra 6.2, held that the paving should be left out of the dig's steps instead; that was read after his ruling and put to him the same day. It ends when the streets' outlines are sourced (O8) |

**The sky's liberties** (work order 011, recorded 2026-12-27). The record is `docs/sky/README.md`; all are grade C.

| # | Liberty | Why | Where | Decision |
|---|---|---|---|---|
| S-L1 | **One observer for the whole island.** The sky is computed for the centre of the excavated plan, 20 m up, wherever the camera stands or flies. | The sky differs by a few arcminutes across the island; the moon by less than its own error. The sea's horizon does drop as the camera rises. | `SK_LAT`, `SK_LON`, `SK_H` in `sky.js` | work order 011 |
| S-L2 | **The air lifts every body by one formula for standard air**, the same on every day and at every hour, and by a fixed amount below 1° under the horizon. | The real lift at the horizon changes with the weather by several arcminutes, and no weather of 1628 BCE is known. | `skRefr()` in `sky.js`; `vsS` in `shaders.js` | work order 011 |
| S-L3 | **The year has 365 days, and at its seam the sky steps back a year**: the moon and the planets jump between day 364 and day 0. In the same way the hour runs from 24 to 0 without the date going on, so a glide from Night to Dawn steps back to the same date's morning. | The page's date is a day of one year (D33), so that the ground and the plants need no calendar. A year that ran on would need the year control that work order 018 builds. | `skyYear()`, `skyInstant()` in `sky.js` | D33; work order 011 |
| S-L4 | **The moon lights nothing, and the sea reflects no moon and no star.** The land, the sea, the town and the plants keep the night light they had, and the moon does not brighten the sky either: the stars and the Milky Way show as strongly beside a full moon as with none. | The air and its light are work order 026. | `shaders.js` | work order 011 |
| S-L5 | **The moon's face is made by eye**: eleven soft dark patches placed where its large plains lie, from no map; its brightness and colour are chosen so that it reads against the page's night, and by night it is held down so that the screen can show its markings, less so when the disc is drawn smaller. | No image file may be carried (engine law 2). | `MARE`, `moon()` in `shaders.js` | work order 011 |
| S-L6 | **The model's eclipses are not shown.** When the model puts the new moon across the sun or the full moon in the Earth's shadow, the day does not darken, the moon is not reddened and the sun's disc is not covered. | Which of them could be seen from Thera depends on the clock error, and events are an order of their own. | `shaders.js` | work order 011 |
| S-L7 | **The colours of the stars and the planets.** A star's colour comes from its catalogue colour index, drawn at half strength, with a star of the sun's own index (0.65) white; the planets' five colours are chosen by eye. | The eye sees little colour in faint points; a screen shows more than the eye would if the full colour were used. | `skyStars()` in `sky.js`; `PLANETS` in `main.js` | work order 011 |
| S-L8 | **The stars' and planets' size, brightness scale and fading.** Each is a point a few pixels wide; one too bright for the screen grows and glows a little instead of getting brighter, and in a window 800 pixels high stays narrower than the moon at its true size (the brightest planet is some 4 to 5 pixels across there and the true moon 6; in a window much lower than that it can look as wide); the scale from magnitude to light is set so that the faintest stars just show against the page's bright night; they fade in by hand between the sun 1° up and 9° down. | A screen cannot show the range between Sirius and a sixth-magnitude star, and the night is drawn far brighter than it is (T-L17). | `vsS`, `fsS` in `shaders.js`; `STAR_M`, `STAR_D` in `main.js` | work order 011 |
| S-L9 | **The stars twinkle**, more the lower they stand. | By eye. | `fsS` in `shaders.js` | work order 011 |
| S-L10 | **The Milky Way** lies along the real galactic equator. Its bright clouds and its clouds of dust are placed by eye after ESO's panorama of the whole Milky Way (eso0932a, ESO/S. Brunier, CC BY 4.0), not measured from it; their edges, their threads and all the fine detail are noise; its brightness and colour are chosen by eye. | No image file may be carried; D76 chose a band by real coordinates and D102 this one, in its softer strength. | `W_MILKY`, `milky()` in `shaders.js`; `MILKY` in `main.js` | D76, D102; work order 011 |
| S-L11 | **The planets' light is today's formulas**, Mars without its turning, its seasons and its dust; all five are points with no disc and no phase. | The formulas are fitted to modern observations; nothing says the planets were different. | `skMag()` in `sky.js` | work order 011 |
| S-L12 | **The air dims and reddens the stars by the page's own air**, taken as three even layers along the line of sight. | The page's haze is itself chosen by eye (T-L11); 026 builds the air. | `airS()` in `shaders.js` | work order 011 |
| S-L13 | **The sun and the moon are drawn larger than life**: 4 times as wide when the page first opens; the visitor can choose true size, 2 times or 4 times. Where they stand and how much of the moon is lit stay as computed, and the light on the land and the sea does not change; the moon's own brightness by night does (S-L5). At 4 times the sun's upper edge goes under some four to five minutes later than it should, the moon hides stars up to about a degree from its middle, and the two can seem to touch while they are about two degrees apart (D108; work order 032 mends it for eclipses). | A screen squeezes a view of about 100 degrees into a small space: at true size the moon is some 6 pixels wide in a window 800 high, several times smaller than it looks in life, and its face could not be seen. | `SIZES`, `discs`, `setDiscs()` in `main.js`; `moon()` and the sky's `fs` in `shaders.js` | D102; built 2026-12-27 |

**The opening page's liberty** (work order 006, recorded 2026-11-21). The record is `docs/opening-page/README.md`.

| # | Liberty | Why | Where | Decision |
|---|---|---|---|---|
| P-L1 | The opening page's colours are named for the wall-painters' materials found at Akrotiri (the white of lime plaster, carbon black, red and yellow ochre, Egyptian blue: T6 check #3, #4, #5, #12, #14), and their tones on screen are chosen by eye, in each of its three looks. | No painted surface at Akrotiri has a measured colour. The page is not part of the world, and it copies no motif from a wall painting. | the opening page | D53, D54, D55; work order 006 |

**The plants' and the ground's liberties** (work order 005, recorded 2026-12-07). The record is `docs/plants/README.md` §4 and §5, which gives each in full, and `tools/plants/rules.json` holds every rule and dial beside its claim or liberty. `P-L` was taken, so these are numbered V-L, for vegetation. Every plant is in the Inferred layer. **Almost nothing here was measured on a Bronze Age plant:** what was found at Akrotiri is seeds, wood, charcoal and leaves, and every size, colour and month is a living plant's in today's climate, mostly from Crete and mainland Greece.

| # | Liberty | Why | Where | Decision |
|---|---|---|---|---|
| V-L1 | The colours of the soil, of dry and green herbs and of every plant are chosen by eye. | No source gives a colour as a number. The ground's colours also stand under T-L8. | the ground and every plant | work order 005 |
| V-L2 | A described phase of the year ("in leaf", "peak bloom", "ripe") becomes a number and a day. | The sources give words and months, not amounts. | the ground's year and every plant's | work order 005 |
| V-L3 | The year of the ground is lowland Crete's, leaned drier for Thera: the dry season comes two weeks sooner and its dry cover is a fifth thinner. | Thera is drier than Crete, and no source gives Thera's own year (the Cretan curve is T3c_Claude#222–228, grade C). | the ground | work order 005; Chad's pick in its chooser, 2026-12-07 |
| V-L4 | The spring yellow is faint. | Crete's April yellow is mainly a broom that is not attested on Thera (T3c_Claude correction 8); only the annuals' share is drawn. | the ground in spring | work order 005 |
| V-L5 | The width of every crown and clump, every trunk's thickness and the dials of every shape are set by eye from the plant's checked habit; so is the fig's height. | No checked source gives a spread, or a fig's height. | every plant | work order 005 |
| V-L6 | A month that the check marks as inferred or weak is drawn as it is written. | Left out, most plants would have gaps in their year. The order allowed it only as a recorded liberty. | the plants whose rows name it in `tools/plants/rules.json` | work order 005 |
| V-L7 | In a month the data leaves empty, a plant's leaf glides between its known months, and no flower is drawn. | A plant cannot be left out of the world for a month. | the plants whose rows name it | work order 005 |
| V-L8 | The tamarisk is drawn the same all year, in leaf. | Its months did not pass the check (class c) and are not used. | wet ground | work order 005 |
| V-L9 | Einkorn, emmer and free-threshing wheat are drawn as one plant, "the wheats", with the free-threshing wheat's months and a height from einkorn's mean to emmer's tallest (0.85–1.35 m). | No source tells them apart in the field, and emmer has no months. | wheat fields | work order 005 |
| V-L10 | Vines are low free-standing bushes, about 2,700 to the hectare. | How vines were trained is not known. The density is that of modern rows (T3b#35a, grade C). | vineyards | D60; work order 005 |
| V-L11 | Where the fields lie (gentle ground near the town and near Fira), how large a strip is (26 by 78 m), which crop it carries, each crop's share, and about 90 trees to the hectare in a grove. | No source maps a field. A ploughed layer with olive trees in it is sourced near Fira (T3b#10a, T3b correction 1), and the crops are found (T3#1, T3#4). The grove's density is that of modern rain-fed groves (T3b#32a, grade C). No terrace or field wall is drawn, because none is attested (T3b#10a). | the fields and groves | work order 005 |
| V-L12 | How thick the wild cover is: about 30% of open ground stands under shrubs. | No cover is measured for Bronze Age Thera. The three options offered were those of modern Greek scrub (T3b#38c, T3b#39a, grade C). | wild ground | work order 005; Chad's pick in its chooser, 2026-12-07 |
| V-L13 | Where wild plants grow: by soft noise over ground that has soil, tall scrub with trees in patches, and reed, tamarisk and rush in hollows near the sea. | No source places a wild plant. The scrub's plants were found in the town (T3#7); open tall scrub with scattered oak, pine and juniper is T3b correction 3; the wet hollows are today's torrents and springs carried back (T3b#24a, T3b correction 5, grade B). | wild and wet ground | work order 005 |
| V-L14 | Beyond the reach of single plants the ground carries their colour. | So that a far hillside does not go bare. | far ground | work order 005 |
| V-L15 | A walker passes through every plant. | The plants exist only on the graphics card, so the page cannot ask where a trunk stands without work the engine laws forbid in the released page. | movement | work order 005; Chad's pick in its chooser, 2026-12-07 |
| V-L16 | Flowers are flecks of colour, and no fruit is drawn except the ears of cereals and the plumes of the reed. | A plant's recipe has no flower or fruit shapes. | every plant | work order 005 |

**The liberties of "how it is known"** (work order 012, recorded 2026-12-28). The record is `docs/known/README.md` §12. All are grade C.

| # | Liberty | Why | Where | Decision |
|---|---|---|---|---|
| K-L1 | **A house we added answers as one kind, not as a house of its own.** All 420 give the same card. | Nothing is known of any one of them (A-L1). | `tools/town/build.mjs` | work order 012 |
| K-L2 | **Homer's lines follow a modern figure.** Which stars are joined, the size of the rings and that there are lines at all are ours. | Homer gives names and no shape. Bootes may be a figure or Arcturus alone. | `tools/known/sky.json` | work order 012 |
| K-L3 | **A building's parts are named as the data splits them:** the four houses of Complex Delta with their middle rooms, the parts of Beta, Gamma, Xeste 3 and Xeste 4. | The split was made to build them; not every division is published. | `tools/town/town.json` | work order 012 |
| K-L4 | **The words for places without a published name are ours:** "unnamed building east of Double Horns Square", "a house we added", "a large stone jar (pithos)", "unnamed side street with cobbles". | The excavators' name for them, if there is one, is not known to us. | `layers.plainWords` | work order 012 |
| K-L5 | **Where one edit of the land ends and the next begins** is a sharp line on the card; in the ground they blend. | The rule reads the edits' outlines and no more (`docs/known/README.md` §6). | `landAt()` | work order 012 |
| K-L6 | **Where "Go" stands and which way it looks** is one rule for all places, not a view anyone chose. | The data gives no viewpoint. | `goTo()` in `main.js` | work order 012 |
| K-L7 | **How near a press must be to a star,** and how far a star must have come out to answer, are set by hand. | A star is a point; a finger is not. | `REACHK`, `REACHF`, `SKSEE` in `main.js` | work order 012 |

## 7. Layers, dates and years
How the world shows what is known and what is added (D31, D38), and how it moves in time (D33, D34, D36, D37).
- **Three layers, each adding to the one before.**
  - **Found:** only what was dug up, where it was found (grade A, in its place).
  - **Inferred:** adds what the evidence points to (grades B and C, and every liberty whose reason is evidence).
  - **Imagined:** adds what brings the place to life (liberties made for the experience, and things known only from paintings).
- A thing's layer follows from the grade or liberty it already carries. The land is drawn in every layer, and in Found a colour or form with no source is drawn plain. **D62 (2026-12-07) changes this:** every layer is to look real, Found included. Found stays plain as built (L-L3) until a work order gives it its real finish; that order says what each colour and texture shown in Found rests on, and writes the liberties it takes.
- **The date and the year can be moved.** The world opens in late May of 1628 BCE. Everything that grows carries its yearly cycle. Every thing carries the years it stands for, with a grade for that dating; a thing with no dated beginning or end stands for the whole span.
- **Thera's years run through the end:** the damaged town, the eruption and the island it left are shown when the year reaches them.
- **Changing layer, date or year never reloads or pauses the world.** Things fade in and fade out.

## 8. Where this standard sits in the field
A note, not a rule (D40). It names the standards that virtual archaeology already has, so that this one can be read against them. The facts below were first checked by web search on 2026-11-19. On 2026-12-07 they were checked against the texts themselves (`docs/STANDARDS_AUDIT.md` §6 and §8), and three were corrected: the Seville Principles' date and ICOMOS's word for what it did, what the Charter's phrase "intellectual transparency" means, and where the word "paradata" comes from.

**Who the work is for (D42):** citizen scientists and scientists. One of the project's top goals is to help them understand what is at the real archaeological sites. So the test of this standard is practical: a viewer, on a screen or standing at the site, must be able to tell what was found from what was added, and to find out how each thing is known.

- **The London Charter** for the computer-based visualisation of cultural heritage (version 2.1, February 2009; <https://www.londoncharter.org/>) asks that users can understand what a reconstruction claims and how it was made. Its clause 4.4: "It should be made clear to users what a computer-based visualisation seeks to represent", and "the extent and nature of any factual uncertainty". Its Glossary calls the information that lets users "understand the nature and scope" of such a claim "intellectual transparency"; the phrase is in no clause.
- **The Seville Principles** (the International Principles of Virtual Archaeology; <https://icomos.es/wp-content/uploads/2020/06/Seville-Principles-IN-ES-FR.pdf>) build on the Charter. The International Forum of Virtual Archaeology began drafting them in 2010, and the ICOMOS General Assembly endorsed a revised version in December 2017 (Resolution 19GA 2017/22; "endorses" is ICOMOS's word). There are eight principles: interdisciplinarity, purpose, complementarity, authenticity, historical rigour, efficiency, scientific transparency, and training and evaluation.
- **Paradata** is the Charter's word for the record of how interpretive choices were made. Its Glossary: "Information about human processes of understanding and interpretation of data objects." The word is older than the Charter and is attributed to Couper (1998), in survey research; the Charter's Glossary credits no one. This note said until 2026-12-07 that Drew Baker proposed the term, which no source opened for the audit supports.

How this project answers them:

| The field asks for | Here |
|---|---|
| Evidence told apart from conjecture | The grades A, B and C (§3), and the three layers a viewer can switch between (§7) |
| A record of every interpretive choice (paradata) | The liberties table (§6), `docs/DECISIONS.md`, the claim reference kept with every number, and the check of every research report |
| Historical rigour | Claims are used only after they are checked against their sources (§4.6) |

**Audited on 2026-12-07:** `docs/STANDARDS_AUDIT.md` checks the project against both texts clause by clause. It is a self-assessment by a research agent, with a sample of its quotations and of its statements about the repository checked by the integrator. No archaeologist has read it.

| | Met | Partly | Not met | Not applicable yet |
|---|--:|--:|--:|--:|
| London Charter, 28 clauses | 6 | 17 | 4 | 1 |
| Seville Principles, 29 clauses | 6 | 12 | 9 | 2 |

- **By that audit, none of the three rows above is met in full.** The record of choices exists and is public (Seville 7.1 is met), but it is in the repository and not where a viewer can reach it (Charter 4.4 to 4.6, Seville 7.3). The layers show two levels of certainty and not the three grades (Seville 4.2). The checks were made by AI agents, and no specialist has reviewed them (Charter 3.2, Seville 5.1).
- **This standard fails its own practical test on one point:** a viewer cannot yet find out, from the page, how a thing is known. Nothing is labelled (D25), and the page does not link to the records.
- **The integrator's advice, which is not a rule:** do not call the project an example of either text while the audit's first gaps stand (no archaeologist takes part, and nobody outside has reviewed the work). Say that it is checked against both, and show the result, as `README.md` does.
- **Before the order that gives Found a real finish (D62) is written, read the audit's §5.** It names what that order must settle: a sign in the world of what is found, inferred or invented that survives a photoreal finish; an answer to liberty L-L1 (Found shows restored walls as found); and an evaluation of finishes against the aim of telling found from added, which the Charter's clause 2.3 asks for.
