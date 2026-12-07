# The terrain record

How the island of Thera in **1628 BCE** (high chronology, D36; the year was 1628 BCE until 2026-11-19, and nothing in the build depends on the difference) is rebuilt from present-day elevation data: the datasets and their licences, every edit with its claims, every liberty, and how to make the data again. Written for work order 001 (`docs/tasks/001-terrain-and-sea.md`).

Claim references are lane and row (`T1#24`, `T1b#40`, `T1c#7`), used only as corrected in `docs/research/verification/`. The numbers come from `docs/terrain/build-report.json`, which `tools/terrain/build.mjs` writes on every run.

**What this is not.** The heights are a model of the past, not a survey. Where a source gives a number, the model uses it. Where no source does, the choice is a liberty, listed below with its reason. The restored land and the island in the bay are grade C at best (modern reconstruction) in shape, whatever the grade of the claims behind them.

## 1. Datasets and licences

Both licences were read before the data was used (2026-11-18). Research lane T1c checked them independently and reached the same reading (`docs/research/verification/T1c.md`, "Licence verdict"). That is research, not legal advice.

| | Land | Sea floor |
|---|---|---|
| Dataset | Copernicus DEM GLO-30 (instance COP-DEM-GLO-30-F), tile N36 E025, 30 m surface model | EMODnet Digital Bathymetry (DTM 2024), mean depth, about 115 m grid |
| Fetched from | `https://copernicus-dem-30m.s3.amazonaws.com/` (open AWS bucket, no account) | EMODnet's own WCS, `https://ows.emodnet-bathymetry.eu/wcs`, coverage `emodnet__mean`, cut to 36.22–36.60 N, 25.18–25.64 E |
| Licence | Licence for the use of the Copernicus WorldDEM-30 (GLO-30-F, "Full, Free & Open") | CC BY 4.0 |
| Terms read at | <https://dataspace.copernicus.eu/sites/default/files/media/files/2025-06/copernicus_contributing_mission_data_access_v2_cop_dem_licenses.pdf> (the GLO-30-F licence is the last three pages), linked from <https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM> | <https://emodnet.ec.europa.eu/en/terms-use-emodnet-online-services-data-and-data-products> and the record <https://sextant.ifremer.fr/record/cf51df64-56f9-4a99-b1aa-36b8d7b743a1> |
| Allows | Reproduction, distribution, communication to the public, adaptation and combination with other data; worldwide, without time limit, free (articles 3–5) | Copying, adaptation and redistribution, with attribution |
| Requires | The notice for adapted data, the no-liability sentence, no impression of endorsement, and that anyone passed the data is bound to the same (article 6) | Credit to the creator, a link to the licence, a statement that the data was changed; EMODnet's acknowledgement sentence; "not for navigation" |
| Height reference | EGM2008 geoid | Lowest astronomical tide |
| File (sha256) | `Copernicus_DSM_COG_10_N36_00_E025_00_DEM.tif` (`5f6c36e7…22aa2fd`) | `emodnet_dtm2024_mean_santorini.tif` (`b608b5b0…a488ed5`) |

**The embedded terrain data is not under the MIT licence** of the engine around it. `source/src/terrain-data.js`, and the copy of it inside `index.html`, are data derived from these two datasets and stay under their terms. Anyone who redistributes the page must keep the notices.

**Attribution texts.** These are the licences' own words, copied from `docs/research/verification/T1c.md` ("Attribution texts each dataset requires"). The same words are in the generated data file, in the page's menu and in `README.md`.

Land, Copernicus DEM GLO-30 (COP-DEM-GLO-30-F), Licence for the use of the Copernicus WorldDEM-30, article 6:
- (b) the notice for adapted or modified data: "produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved".
- (c) the sentence to add in a licence or legal notice: "The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30".
- (d) and (e), in this record's words: nothing here implies endorsement by the Copernicus programme, and anyone who passes the data on must bind those who receive it to the same terms.

Sea floor, EMODnet DTM 2024, EMODnet terms of use:
- "This data product was created by EMODnet ( https://emodnet.ec.europa.eu/en/ ), and is owned by the EU and licensed under the Creative Commons Attribution 4.0 International (CC BY 4.0) license."
- CC BY 4.0 also asks for a link to the licence, <https://creativecommons.org/licenses/by/4.0/>, and a note of the changes: the data was resampled, cropped, joined to the land and reshaped by the edits below.
- Citation (T1c's wording, not EMODnet's): EMODnet Bathymetry Consortium (2024), EMODnet Digital Bathymetry (DTM 2024), https://doi.org/10.12770/cf51df64-56f9-4a99-b1aa-36b8d7b743a1.
- Not for navigation.

**Open points for Chad** (from the T1c licence verdict): whether a heavily edited reconstruction still counts as "Copernicus WorldDEM-30" (this record assumes it does), and whether accepting the licence needs any step beyond downloading.

## 2. How to make the data again

```sh
node tools/terrain/fetch.mjs        # once: downloads both files into tools/terrain/cache/ (ignored by git) and prints their sha256
node tools/terrain/build.mjs        # writes source/src/terrain-data.js and docs/terrain/build-report.json
node tools/terrain/build.mjs --preview some/folder   # the same, plus shaded-relief PNGs of today, the edits and the result
node tools/terrain/shore.mjs --check   # that E4's shore round Pre-Kameni and its rim crest are what the rule in edits.json draws
cd source && npm run build          # then rebuild index.html (also: npm run terrain)
```

- The tools need Node 22 and nothing else. `tiff.mjs` reads the two GeoTIFFs, `lib.mjs` holds the grid and filter helpers, `codec.mjs` writes the compact form.
- **The output is deterministic:** the same two input files and the same `edits.json` give the same bytes (checked twice on Node 22.23.1; the data's sha256 is in the build report).
- The build stops with an error if E4's added volume leaves 9.1–17.1 km³, if any restored land stands above the 260 m rim, if Pre-Kameni's summit reaches 260 m or its outline touches land, if its volume leaves 2.2–3.0 km³, if less than 400 m of water is left between it and any shore, if no point 1 to 2 km west of Fira is on it, if the bay is less than half of today's caldera, if the bay leaks to the open sea, or if the page's decoder (`source/src/world.js`) does not give back exactly the grid that was written.
- Every parameter is in `tools/terrain/edits.json`. A new research result changes a number there, not the code.

**The grid.** 640 × 640 cells of 40 m, centred on 36.405 N, 25.405 E: a square of 25.6 km. x is east, z is south, y is up, in metres, and y = 0 is the sea level of 1628 BCE. Each cell has a height and a rock class.

**The compact form** (55 kB, 72 kB as text in the page). Heights are stored in steps of 0.25 m, predicted from the cells already stored and written with an adaptive binary range coder. A coarse 160 m grid covers the whole square. The full 40 m cells are stored only where that grid is land or water shallower than 15 m. The step between storable heights grows with the local slope and with depth. On land the stored grid is within 0.35 m (rms) of the model, 3.9 m at worst on the steepest cliffs. Deep water is the coarse grid interpolated. The page decodes it in its own code at start; nothing is fetched.

**Packing rounds each height from the cells packed before it.** So a change to the model in one place re-rounds the stored heights after it, everywhere, within that same accuracy, though the model there has not moved. To see what an edit moved, compare the model and not the packed data: `tools/terrain/compare.mjs` does both (its header has the three commands).

## 3. The edits

In the order the build applies them. "Changed" is from the build report.

| # | Edit | Claims | Grade / liberty | Parameters | Changed |
|---|---|---|---|---|---|
| E0 | **Surface-model clean-up.** GLO-30 includes buildings. Inside the outlines of Fira–Firostefani–Imerovigli and Oia, a 3 × 3 opening at the source resolution removes narrow highs. | T1#53, T1 correction 11 | dataset handling | two town outlines | 1,271 source cells lowered, by 2.0 m on average |
| E9a | **Summits at their published heights.** The 30 m data reads both basement summits low. They are raised to Profitis Ilias 565 m (the data's highest cell reads 560.4 m) and Mesa Vouno 369 m (359.9 m in the data), both above today's sea. | T1c#53, T1c#54, T1c correction 3 | B (no survey is named) | radius 260 m and 220 m | +10.2 m and +10.3 m at the summits |
| E1 | **Sea level 3.6 m below today's.** | T1#51, T1#52; alternative T1c#37 | C, and T-L13 | `seaLevelBelowPresent: 3.6` | 5.6 km² of today's shallows become land |
| E3 | **Strip the Minoan eruption deposits.** Thickest along the caldera rim and in the coastal fans; close to nothing on the high basement and on west Akrotiri; elsewhere thin on ridges and steep slopes, thicker in hollows. | T1#24, T1c#1, #7, #8, #9, #11, #12, #19; recorded and not used: T1c#22 | the figures are A/B; the surface is **T-L1** | rim 36 m fading over 900 m; fans 30 m; ridges 4 m, hollows 30 m; never over 55 m (T1c#1); five named zones | mean 15.5 m over 96.5 km²; most 36 m; 1.50 km³ |
| E2 | **Remove the Kameni islands** and everything under their outline. | T1#26–T1#29, T1 correction 8 | B | one outline | 4.1 km² of land, 0.17 km³ above today's sea, highest point 121 m |
| E4 | **Restore the ring island on the caldera side.** The south of today's caldera and the gaps between Thera, Aspronisi and Therasia are land again, with a rim crest at about 260 m and an inner wall falling to the bay. Enlarged by work order 004 (2026-11-21, D29) and by work order 007 (2026-12-03, D57). | T1#11, T1#14, T1#19, T1#20, T1b#51, T1c#24, T1c#26 | C, shape **T-L2** | outline, three pieces won from the bay (the third drawn by rule round Pre-Kameni: `shoreRule`), rim crest (260 m along the restored arc), south-west crest, outer coast, wall 430 m wide, erosion model | **15.59 km³ added** (range 9.1–17.1; 13.16 before work order 004, 14.98 before work order 007), 49.6 km² of land, highest point 260 m |
| E5 | **The northern bay.** Today's caldera water north of the restored land, as a shallow lagoon. Its north, north-east and east walls are today's cliffs. | T1#2–#4, T1#7, T1#19, T1b#46, T1c#24–#26 | B; depth and south shore **T-L3** | depth 5 m, shelving over 260 m; at least half of today's caldera | 35.9 km² of bay, Pre-Kameni included (41.0 before work order 004, 38.4 before work order 007): 53% of today's caldera. 20.6 km² of it is open water |
| E6 | **The opening to the sea.** Today's strait between Thera and Therasia is low land again, with one narrow channel through it to the north-west. | T1#9–#11, T1b#49, T1b#52 | **T-L4** | channel 280 m wide, 3 m deep; low ground 45–80 m | counted in E4's volume |
| E7 | **Pre-Kameni** (a modern label), the island in the bay: a low dome of black glassy andesite. | T1#13, T1#15, T1b#19, #39, #40, #42, #43, T1b correction 1 | B/C; shape and height **T-L5** | ellipse 5.8 × 3.38 km, long axis to the south-east; h = H(1 − r³); volume fixed at 2.4 km³ (the build fails outside 2.2–3.0); at least 400 m of open water round it. Moved and reshaped by work order 007 | 2.40 km³, summit 245 m, 15.3 km²; 407 m of water at the narrowest, off Skaros |
| E8 | **The Akrotiri terrace, with the ridge the town grew along.** Reshaped by work order 002 (2026-11-18). A crest runs north to south through the excavated walls; the ground is level for 22 m on each side of it and then falls away to east and west, by 9 m at most, and the fall dies out north of the excavated town. Along the crest the ground falls 3.5% towards the sea, so that streets drain that way (T2#11, T2#12). No harbour is cut: both candidates stay open, the embayment south of the site (T1c#17, #34) and Potamos to the east, where seismics found no bay (T1c#16, T1c correction 4). | T1#32, T1#35–#37, T1b#59, T1c#15–#17, #34; the ridge and the fall to the east: T2b#37, T2b#38 (A that they exist); the two levels: T2#19, T2#80, T2b#36 (A) | the form and every number: **T-L6** | radius 330 m; crest at x −140; 3.5% along it; 6% down each side | 0.38 km²; the ground at the site goes from 13.6 m to 24.5 m. At Xeste 3 the model gives 23.0 m (sourced: about 19.5 m above today's sea, so 23.1 m). At the east edge by Xeste 2 it gives 23.8 m (sourced there: a part-basement's floor at 21.7–21.8 m, and its room stood about 1 m above the road). |
| E9b | **Profitis Ilias, checked.** The old basement keeps its shape; E3 strips 0.13 m at the summit. | T1#21, T1b#56, T1c#55 | B | — | summit 568.2 m above the 1628 sea (565 m above today's) |
| rock | **Rock classes** per cell. | T1#23, T1b#43, T1#21, T1b#56, T1#12 | outlines **T-L7** | two outlines, two marble heights | land by class, km²: undivided volcanic 106.1; light-grey andesite 7.8; dark-grey andesite 11.3; black glassy andesite 16.3; phyllite and schist 3.0; marble 3.5 |

The island in 1628 BCE: 148.0 km² of land (91.0 km² today; 145.4 before work order 004), highest point 568.2 m.

### Notes on single edits

**E3.** No thickness map could be opened (T1c, Gaps). The figures are present-day thicknesses at named places, so the surface between them is a liberty.
- The cap is 55 m, the most reported for the whole pile (T1c#1, T1c correction 1). Another source gives 50 m, recorded in `edits.json` as the alternative. No source gives more.
- The rim value (36 m) sits below the 40 m reported for the rim and the 55 m for the caldera wall (T1c#7), because those are maxima.
- The mean (15.5 m) and the volume (1.50 km³) come out close to what the digitised maps imply: 1.43 km³ on land, about 17 m (T1c#18, #19, the latter an inference).
- The strip never takes more than 80% of a cell's height above the sea, so **the coast does not move** (T-L14). The coastal fans are not part of the 1628 BCE ground (T1c correction 6), but where the shore lay under them is not known.
- **At the town:** a 1978 conference report gives a fall of fine pumice of about 1–2 cm, then an ash fall of about 1–2 m over the town, then the main pumice as a base surge (T1c#22, B, to verify; no author is named for the figures). It is recorded in `edits.json` (`E3.atTown`) and does not set the strip depth, because it conflicts with today's description of metres of first-phase pumice (T1c correction 2). The model strips 20.1 m at the town site, which is its own liberty (T-L1); today's ground there is at 26–40 m (T1c#54).
- Not used: Mavrorachidi's ~25 m, which is depth to bedrock at one core (T1 correction 1); the ~32 m average, an inference (T1 correction 2).
- Archangelos hill (T1#43) has no zone: its position was not checked.

**E4.** How the volume is measured: the volume between the restored surface and today's surface (land and sea floor, in the 1628 datum) over the restored area, including the low ground of E6 and the submarine slope outside the new coast. Of the 14.98 km³, 6.05 km³ stands above the 1628 sea. **This is the source's own measure.** The full paper behind T1#14 was read on 2026-11-18 (`docs/research/verification/T1.md`, addendum): Karátson et al. take the volume between their restored surface and the present-day one, and their present-day model includes the sea floor, so the two figures are comparable. The "up to 3 km³" that may have sunk is inside their 17.1 km³, not on top of it. The raising of today's caldera floor to the bay floor (9.28 km³) is not counted: that ground was bay, not ring island.

**E4, enlarged by work order 004 (2026-11-21).** D29 asked for at least 14.4 km³ (the source's estimate from rock fragments, 14.4 ± 0.8), and towards 17.1 km³ (the value its authors prefer) as far as two sourced limits allow: the rim at about 260 m and no higher (T1b#51), and a bay that still reaches south of Fira harbour and stops north of Athinios (T1#19, T1#20). The build went from 13.16 to **14.98 km³**. Three changes did it, each a parameter in `edits.json` (`E4.fromTheBay`, `E4.rimCrest`, `E4.erosion`):

| Change | Volume after it, km³ |
|---|--:|
| As it was | 13.16 |
| **A smaller bay.** Two pieces of today's caldera are land again: its south-east corner under Thera's wall, and its south-west corner under Therasia's southern cape (3.1 km² together, with the cliffs they cover). The rim crest is drawn again about 500 m inland of the new shore, at 260 m along the whole restored arc; before, it reached 260 m at one point and stood at 205–255 m elsewhere | 14.29 |
| **The rim crest keeps its height.** The gullies now begin 240 m from the crest. Before, they cut the crest down to 251 m at most, 9 m under its sourced height | 14.35 |
| **The gullies keep the volume.** They are cut into the smooth restored surface, which is the kind of surface the source measures. What they remove (about 1.0 km³ before) is given back as a broad swell under them, so ridges stand a little above the smooth surface and gullies below it | 14.98 |

- **Why the bay had to shrink.** With the old bay, a rim at 260 m and no gullies at all, the volume is 14.28 km³: the height limit alone cannot reach 14.4. Most of the volume lies under the sea, between today's caldera floor and the old land, so it follows the land's area far more than its height. The source's preferred figure is itself "the smallest caldera", with only the cliffs known to predate the eruption left untouched.
- **What limits the bay.** On the Thera side the bay now ends 1.0 km south of the latitude of Fira (1.7 km before), whose harbour wall predates the eruption (T1#19), and 2.4 km north of Athinios (1.7 km before; T1#20). The new shore is nowhere nearer to Pre-Kameni than the old shore was at its nearest: 709 m, at the same place as before, the middle of the south shore, which did not move. Where the new land meets Thera's wall and Therasia's cape, the cliff that no longer faces the bay is covered to its top, as the outline already did further south: the cliffs of the south and south-east are fresh, cut by the eruption (T1c#24).
- **Why it stops at 14.98 and not 17.1.** Pre-Kameni fills the middle of the bay, and this order may not move it (E7 is unchanged). A bay small enough for 17.1 km³ would leave the dome almost no water round it. Reaching the source's preferred figure means redrawing E7 with E4, which is a decision for Chad. 14.98 km³ is inside the range of the rock-fragment estimate (13.6–15.2).
- **The rim.** The crest is at 260 m along the restored arc and comes down only to meet the surviving land at each end: Thera's rim, about 195 m there once E3 has stripped it, and Therasia's southern ridge, about 150 m. No restored cell stands above 260 m: 495 cells (0.8 km²) near the crest are held at exactly that height, and the build fails if any passes it.
- **Nothing else moved.** `tools/terrain/compare.mjs` compares the model before and after, cell by cell. Outside E4's land the only change is the bay floor within 340 m of the new shore, which E5 shelves from the shore (1,032 cells, 4.5 m at most). All other land (63,034 cells), all other sea, E6's low ground and the Akrotiri terrace are the same to the last digit. E3 goes on measuring its rim from the caldera's old outline, since the deposits it strips lie along today's rim.
- **The packed data did change elsewhere, by rounding only** (§2): on other land 19,478 cells differ, by 0.35 m rms over all of it and 6.25 m at worst on a cliff; at the Akrotiri terrace 338 of 679 cells differ, by 0.23 m rms and 1.25 m at most. The town is built on the packed ground when the page loads, so its houses stand up to that much higher or lower than before. `source/src/town-data.js` came out byte for byte the same.
- The new data is deterministic: `node tools/terrain/build.mjs` wrote the same `terrain-data.js` twice (data sha256 `e5334f34…`). With the old parameters the changed build script still writes the old file byte for byte.

**E4, E5 and E7: the room measured by work order 007, Part A (2026-12-03).** D57 asked how much nearer 17.1 km³ the restored land can come if Pre-Kameni, the bay and the ring's shore on the bay are redrawn together. This part changed no file the page is built from. Each candidate is a full copy of `edits.json` kept outside the repository and run with the committed build (`node tools/terrain/build.mjs --edits <file> --dump <grid>`). The measures the build does not yet print (open water, the water round the dome, the vent, today's caldera) were taken by a copy of the build outside the repository, which writes the same grid byte for byte for all five rows; Part B puts them into the build.

*Three things found before any candidate was drawn.*
- **Today's build is outside the open-water limit.** The narrowest water round the dome is **186 m, off the Skaros headland on the east**, and 302 m to the north-east. The 709 m in the note above is the nearest point of E4's shore only (669 m by the measure used here, which counts from cell edge to cell edge). The order asks for at least 400 m all the way round, so every candidate has to move the dome.
- **How "the northern half" is read (T1c#26).** Today's caldera is measured by rule: today's water and the Kameni islands, reached from the bay's seed and shut by E4's south-west crest line and E6's saddle line, each carried on to the nearest land. That is 67.69 km², from z −6,180 to z 4,780. Its middle is at **z −700** (36.4113° N, 600 m south of the latitude of Fira). The claim is read two ways, and a candidate must pass both: **no new land north of that middle**, and **the bay, island included, stays at least half of today's caldera by area** (33.85 km²). Today the bay is 38.37 km² (56.7%) and holds 96.0% of the half north of the middle; the rest is E6's low ground at the strait and the corner under Therasia's cape that work order 004 made land (1.3 km² together). The second reading leaves at most 4.5 km² of bay to win.
- **The dome cannot simply slide north.** The eruption's first vent was on it, 1 to 2 km west of Fira (T1b#39), which pins its south-east end; Skaros pins its east side; and the deepest point of today's northern caldera (found by rule at x −1,980, z −4,580, 395 m below today's sea: the crater of T1b#19) is kept on it. With the ring's shore drawn straight along the middle, the largest ellipse that holds a vent point and keeps 400 m of water is 8.6 km²; 2.4 km³ under a 260 m summit needs 13 to 16. So the shore has to bend round the dome's south end.

*The rule the shore is drawn by.* From work order 004's abutment on Thera's wall (x 2,000, z −300; unchanged, so both margins on the Thera side stay as they are) the shore runs straight to touch the dome's ellipse grown by a set width, follows that curve round the dome's south, turns west along the middle line where the curve passes north of it, and joins work order 004's shore under Therasia's cape. The rim crest is 500 m inland of it, at 260 m, as before. No new land meets a cliff anywhere but at the two abutments work order 004 already made. The island's outline wanders round its ellipse by up to about 200 m, so the water measured is narrower than the width set.

| | 0. Today | 1. Today's dome moved, shore by rule | **2. Same profile, 245 m (recommended)** | 3. Flatter top | 4. Table |
|---|--:|--:|--:|--:|--:|
| **E4 adds, km³** | 14.98 | 15.36 | **15.59** | 15.78 | 15.98 |
| Restored land, km² | 47.12 | 48.71 | 49.63 | 50.45 | 51.48 |
| Highest restored point, m | 260 | 260 | 260 | 260 | 260 |
| The bay, island included, km² | 38.37 | 36.78 | 35.86 | 35.03 | 34.00 |
| Its share of today's caldera | 56.7% | 54.3% | 53.0% | 51.8% | 50.2% |
| Open water in it, km² | 22.06 | 20.60 | 20.60 | 21.26 | 21.27 |
| The bay ends south of the latitude of Fira, km | 0.96 | 0.96 | 0.96 | 0.96 | 0.96 |
| … and north of Athinios, km | 2.44 | 2.44 | 2.44 | 2.44 | 2.44 |
| **Narrowest water round the dome, m** | **186** (Skaros) | 400 (Therasia's east cape) | 407 (Skaros) | 416 (Skaros) | 426 (Skaros) |
| Narrowest water to E4's shore, m | 669 | 440 | 520 | 504 | 517 |
| Dome: volume, km³ | 2.40 | 2.40 | 2.40 | 2.40 | 2.40 |
| Dome: summit, m | 230.9 | 231.4 | 245.0 | 246.8 | 250.1 |
| Dome: area, km² | 16.31 | 16.17 | 15.26 | 13.77 | 12.73 |
| The point 2 km west of Fira, as a share of the dome's radius | 0.79 | 0.93 | 0.91 | 0.91 | 0.89 |
| The point 1 km west of Fira | 1.24 (lagoon) | 1.38 (lagoon) | 1.38 (lagoon) | 1.41 (lagoon) | 1.33 (lagoon) |
| Stretch of the 1–2 km line that is on the island, km west of Fira | 1.45–2.0 | 1.85–2.0 | 1.85–2.0 | 1.85–2.0 | 1.65–2.0 |
| … at most this far inside the island's shore, m | 520 | 160 | 200 | 200 | 360 |
| Today's crater point, as a share of the dome's radius | 0.86 | 0.76 | 0.67 | 0.70 | 0.68 |
| Steepest slope at the shore (short axis) | 20° | 21° | 24° | 32° | 42° |
| Share of the island within a tenth of its summit height | 22% | 22% | 22% | 32% | 40% |
| *Parameters.* Centre x, z | −1,200, −2,400 | −1,500, −2,600 | −1,400, −2,800 | −1,300, −2,800 | −1,400, −3,000 |
| Half-axes, m; long axis | 2,730 × 1,900; 150° | 2,800 × 1,853; 150° | 2,900 × 1,690; 150° | 2,800 × 1,569; 150° | 2,900 × 1,394; 140° |
| Exponent p in h = H(1 − rᵖ) | 3 | 3 | 3 | 4 | 5 |
| Shore: the ellipse grown by, m | (work order 004's shore) | 650 | 650 | 570 | 650 |

The Thera-side margins are 1.0 km and 2.4 km in the notes above; the build's rule (the southernmost cell of the bay that touches Thera's surviving land) gives 0.96 and 2.44. Athinios is taken at x 2,296, z 2,097 (the harbour, 36.3861° N, 25.4306° E: a map position on today's shore, not a claim from a research lane; it reproduces work order 004's 2.4 km).

- **Moving the dome alone gains nothing**: with row 1's dome and work order 004's shore the volume is 14.98 km³ still, with 400 m of water at the narrowest.
- **Row 1** keeps today's dome (its profile and its 231 m) and only moves it 360 m to the west-north-west, then draws the shore round it. It stops at 15.36 km³, under the 15.5 km³ at which the land is to be rebuilt (O29).
- **Row 2, recommended**, keeps today's profile and makes the dome as high as its own parameter has said since work order 001 (245 m; the build had been scaling it down to 231 m because its outline was larger than 2.4 km³ needs). It is 1.05 km² smaller, and its centre moves 450 m to the north-north-west. **15.59 km³.**
- **Rows 3 and 4** buy more room with a flatter top and steeper sides. Looked at in the page (pictures from the rim, from the sea and from above, taken from a copy outside the repository): row 3 still reads as a low dome, with a shoulder; **row 4 reads as a table** with steep sides, and its outline is long and narrow (5.8 by 2.8 km). That is where "low dome" (T1#15) stops: between exponent 4 and exponent 5. Row 3 adds a liberty for 0.19 km³.
- **Why it stops near 16 km³ and not 17.1.** The bay may not fall under half of today's caldera, which row 4 has reached (50.2%). And a square kilometre won here is worth only 0.23 to 0.24 km³, less than in work order 004's corners (0.29), because the middle of the south shore faces the Kameni islands and their shallows, where today's surface is already high. The 1.1 km³ still missing would take a bay smaller than half of today's caldera, a dome under the 2.2 km³ of its better-graded source, or water narrower than 400 m.
- **The first vent is the price.** In every row that keeps 400 m of water, the island reaches only from 1.85 km (1.65 km in row 4) to 2.0 km west of Fira, 160 to 360 m inside its own shore. Today it reaches from 1.45 km, 520 m inside, and pays for that with the 186 m at Skaros. The claim (T1b#39, grade B) is met in every row, narrowly. Moving the shore does not cause this: row 1 has it without any gain in volume to speak of.
- **Not taken, though it would add land.** Moving the bay's end on the Thera side north to the middle line (about 0.1 km³; the margin south of Fira would fall from 1.0 to 0.6 km, and 400 m more of Thera's wall would be covered). New land along the foot of Therasia's east cliffs, which T1c#24 calls fresh (it lies north of the middle). A steeper inner wall for the ring (E4's `wallWidthMetres`; the order names the shore, not the wall). A dome of 2.2 km³ (O29).
- **The source's maps.** Karátson et al. 2020, Fig. 10B, shows the bay and the island of the 17.1 km³ reconstruction. Tracing it by rule would replace two liberties (T-L3 and T-L5) with a grade-C outline, and would show whether that reconstruction keeps half of today's caldera as bay. It is a research task with its own check and a licence to read first; nothing here was taken from it.

**Decided by the order's threshold:** row 2 holds 15.59 km³, more than 15.5, so Part B builds row 2.

**E4, E5 and E7 as built by work order 007, Part B (2026-12-03).** Row 2 of the table above is now the build: **15.59 km³** (14.98 before). Every number is a parameter in `edits.json`.

- **Pre-Kameni (E7).** Its centre moved 450 m to the north-north-west (x −1,400, z −2,800; from −1,200, −2,400) and its half-axes are 2,900 × 1,690 m (2,730 × 1,900 before). Its profile (exponent 3), the direction of its long axis and its volume (2.40 km³) are as they were. It now stands **245 m** high, which is what `heightMetres` has said since work order 001: before, its outline was larger than 2.4 km³ needs, and the build scaled the height down to 231 m to keep the volume. It covers 15.3 km² (16.3 before).
- **The shore (E4).** A third outline in `E4.fromTheBay`: the bay between work order 004's shore and a new one, from Thera's wall to under Therasia's cape, 2.5 km² (5.6 km² won from the bay in all since work order 004). The new shore and the rim crest 500 m inland of it are drawn by the rule in `E4.shoreRule`. `tools/terrain/shore.mjs` prints them from the dome's place and axes, and `--check` fails if `edits.json` does not hold exactly what the rule draws. The build does not run that tool: it reads the outline and the crest from `edits.json`, as it reads every other outline. The crest's first point and its last four are work order 004's.
- **The bay (E5)** is what is left: 35.9 km², island included (38.4 before), which is 53.0% of today's caldera; 20.6 km² of it is open water (22.1 before). It is still 5 m deep. Its end on the Thera side did not move: 0.96 km south of the latitude of Fira and 2.44 km north of Athinios.
- **Water round the island.** 407 m at the narrowest, between the island's east shore and the Skaros headland (186 m there before); 520 m to the new shore at its nearest. By direction from the island's centre: north 498 m, north-east 808, east 407, south-east 606, south 520, south-west 668, west 707, north-west 469.
- **The first vent and today's crater.** Of the line 1 to 2 km west of Fira (T1b#39), the stretch from 1.85 to 2.0 km is on the island, at most 200 m inside its shore (from 1.45 km and 520 m before). The claim is met, narrowly; the 400 m of water at Skaros is what it was traded for. The deepest point of today's northern caldera (395 m below today's sea; T1b#19) is under the island, at 0.67 of its radius.
- **What the build now measures and guards.** It prints, in `build-report.json`: the open water, the bay's end on the Thera side, today's caldera and the bay's share of it, the narrowest water (where, and by direction), the stretch of the vent line on the island, and where today's crater falls. It fails if the dome's volume is outside 2.2–3.0 km³ (T1#13, T1b#40, T1b#42); if less than 400 m of water is left anywhere between the island and a shore; if no point 1 to 2 km west of Fira is on the island; if the bay is under half of today's caldera; or if the shore rule's north limit is north of the middle of today's caldera. The guards it had are kept. An edits file from before this order sets none of the new limits and still builds: with work order 004's parameters the changed build writes the old data byte for byte.
- **Nothing else moved.** `tools/terrain/compare.mjs` now sorts the bay and the island apart. In the model, the changes are: E4's land (31,507 of its 32,902 cells, because the membrane and the gullies are worked out over the whole of it again); the island, before or after, with the black rock under the water round its shore (11,448 of 12,537 cells); and the bay floor within 340 m of E4's land, which E5 shelves from the shore (644 cells, 4.5 m at most). The rest of the bay floor (8,749 cells), E6's low ground, all other land (52,838 cells), all other sea and the Akrotiri terrace are the same to the last digit, and no rock class changed outside the first two.
- **The packed data changed elsewhere by rounding only** (§2): on other land 24,419 cells differ, by 0.45 m rms over all of it and 6.25 m at most; at the Akrotiri terrace 340 of 679 cells differ, by 0.23 m rms and 1.25 m at most. `source/src/town-data.js` came out byte for byte the same; the heights the town's report gives for the ground moved by 0.2 m at most (`docs/town/README.md`, §7b).
- **Deterministic.** `node tools/terrain/build.mjs` wrote the same `terrain-data.js` twice (data sha256 `e1929754…`, 55,010 bytes; 55,313 before). The page is 180,718 bytes, 404 fewer than before.
- **Work order 003's stand-in island** (`source/src/spike-island.js`) was made again against the new terrain with `node tools/terrain/build.mjs --second`, as work order 004 did, and its prototypes run in the development build. That command also rewrites `docs/spike/island-report.json`, which this order may not change, so the report there still describes work order 003's run.
- **Viewpoint 2** (the north bay and Pre-Kameni from the ring rim) stood on work order 004's rim, which is now 480 m behind the new one, so it looked at bare ground. It was moved onto the new rim (x −250, z 860; from −250, 1,345) and looks at the island's new centre. Its subject and name are the same. Viewpoints 3, 4 and 5 are unchanged.

**E5.** The bay is found, not drawn: all of today's caldera water (and the Kameni islands) that can be reached from a seed point without crossing E4's land or E6's low ground. The work order's "north part of today's caldera only" is met by where E4's north edge is drawn: on the Thera side the bay ends 1.0 km south of the latitude of Fira and 2.4 km north of Athinios (T1#19, T1#20); until work order 004 enlarged E4 it was 1.7 km and 1.7 km. Work order 007 did not move that end (0.96 km and 2.44 km by the build's own measure). Since that order the build also measures today's caldera, and fails if the bay is less than half of it (T1c#26, as read in the note on work order 007 above).

**E8.** Work order 001 made the terrace a plain tilted plane (a rise at 24 m, 5.5% towards the sea). Work order 002 reshaped it for the town, as its order allowed, and changed nothing else in the terrain.
- What is sourced: the town grew along the crest of a ridge running north to south, with Complex Delta's west house on the crest and a steep fall to the east at Xeste 4 (T2b#37, T2b#38); two levels, both above today's sea, to which E1's 3.6 m is added: about 19.5 m at Xeste 3 (T2#19) and a basement floor at 18.1–18.2 m at the east edge (T2#80, T2b#36).
- What is not: the crest's line, the width of its level top, every slope, and how far the fall runs. No street gradient is measured. All of these are liberty T-L6, and each is a parameter in `edits.json` (`E8.ridge`, `E8.sourcedLevels`).
- The two levels are not forced. The model is set so that it comes close to them, and the build report prints both beside what the model gives.
- **The 40 m grid cannot hold a sheer slope.** The fall to the east at Xeste 4 is far gentler here than the excavator describes; from the sea the ridge shows as a low swell.
- The pre-eruption surface rises towards the south-east coast, up to 30 m above today's sea (T1c#15, grade B). The terrace does not reach that far: the surroundings are left as E3 gives them.
- The published sketch of the old shoreline puts the sea a few tens of metres from the walls (T2b#61, grade C). The model keeps today's coast, about 350 m south of the walls (T-L14). The disagreement is recorded in `docs/town/README.md` for the harbour order.
- The terrain data was rebuilt and is deterministic as before: `node tools/terrain/build.mjs` gave the old `terrain-data.js` byte for byte before the change, and the same new file twice after it (data sha256 in the build report).

**E7.** The first-phase vent is "1–2 km west of modern Fira" on Pre-Kameni (T1b#39). In this model the point 2 km west of Fira is on the dome (at 0.91 of its radius since work order 007; 0.79 before); the point 1 km west is in the lagoon beside it, and the island begins 1.85 km west of Fira. A dome reaching further east would leave less than 400 m of water off Skaros (until work order 007 it left 186 m). The work order's paraboloid (5 km across, 245 m) fills the bay almost from wall to wall, so the dome here is an ellipse with a flatter top (exponent 3), which keeps open water on every side at the same volume.

**Rock classes: one departure from the work order.** The order lists phyllite and schist at Athinios. T1#21 has that basement cropping out *in the caldera wall* at Athinios, and T1#20 says the eruption's collapse exhumed that wall. In 1628 BCE it lay under the restored land, so no phyllite is drawn there. It is drawn on Profitis Ilias and Mesa Vouno, below the marble.

## 4. Liberties

Departures from the evidence, or choices where there is none. They were recorded in `docs/HISTORICAL_STANDARD.md` §6 on 2026-11-18 under the same numbers.

| # | Liberty | Why | Where |
|---|---|---|---|
| T-L1 | The thickness of the eruption deposits between the places where it is measured. | No thickness map could be opened; without stripping, the land of 1628 BCE would wear the eruption's ash. | E3 |
| T-L2 | The shape of the restored ring land: a membrane between the surviving land, a rim crest and an outer coast, then a stream-erosion model for gullies. Since work order 004 also: where its shore on the bay runs, that the gullies begin 240 m from the rim crest, and that what they remove is given back as a broad swell. Since work order 007 also: the rule that draws the middle of that shore round Pre-Kameni (650 m from the island's ellipse, and no further north than the middle of today's caldera), with the rim crest 500 m inland of it. | Its volume range and rim height are sourced (T1#14, T1b#51); its surface is gone. | E4 |
| T-L3 | The bay's depth (5 m), its south shore (moved north at both ends by work order 004, inside the limits T1#19 and T1#20 give; moved north in its middle by work order 007, round Pre-Kameni), Therasia's east cliffs as its west wall, and how "at least the northern half" of today's caldera (T1c#26) is read: no new land north of the middle of today's caldera, and a bay of at least half its area. | "No more than a few metres" (T1b#46) is contested and no outline is published. T1c#26 is known from an abstract only and gives no line. | E5 |
| T-L4 | The channel's width (280 m), depth (3 m) and course, and the height of the low ground beside it. | Only "low, narrow, if any" and the upper bound of 1 km are sourced. | E6 |
| T-L5 | Pre-Kameni's outline, its place in the bay, its profile, its height (245 m; 231 m until work order 007) and lava-flow relief; and that at least 400 m of open water is kept all round it. | Only its volume, rock and rough position are published. Its summit is kept below the rim (T1b correction 1). The 400 m is a choice (O29), not a sourced figure. | E7 |
| T-L6 | The form of the terrace at Akrotiri: the crest's line, the width of its top, the 3.5% fall along it, the 6% fall to each side and where that fall ends. | The town needs ground to stand on; the buried surface there is not published. Only the ridge, the fall to the east and two levels are sourced (T2b#37, T2b#38, T2#19, T2#80). | E8 |
| T-L7 | Every rock-class boundary, and marble above 240 m (Profitis Ilias) and 150 m (Mesa Vouno). | The claims name places, not boundaries. | rock map |
| T-L8 | **Every colour:** rock, soil, sand, the pale floor of the bay, the water. The banding of the volcanic cliffs uses the red, blue-black and ochre of the rocks in the Akrotiri miniature frieze. | No source gives a colour. The frieze is grade B (shown, not found), and its banded rocks are also an Aegean painting convention (T1b §3b). | `source/src/shaders.js` |
| T-L9 | The day the world opens on: late May (the sun at ecliptic longitude 65°), with the Earth's tilt of the time, 23.89°. Time is local solar time. Since work order 004 the viewer can move the day (`docs/layers/README.md` §3a); the opening day is as it was. | The season is open between spring and early summer (T3). The tilt is computed from Laskar's 1986 series and is not from a research lane. | `source/src/world.js` |
| T-L10 | Calm mornings and a north breeze that builds through the afternoon. | Today's summer Etesians carried back (T1#50, grade C). | `WIND` in `world.js` |
| T-L11 | The amount of haze. | A clear Aegean summer day was chosen; nothing dates the air. | `BM` in `world.js` |
| T-L12 | The stars are a random field, and there is no moon. | The real sky of 1628 BCE needs a star catalogue and precession: a later order. | `W_SKY` |
| T-L13 | Sea level 3.6 m below today's, and the land and sea-floor data joined with no offset between their height references. | Two estimates disagree (3.6 m and under 0.5 m) and neither is measured on Santorini (T1c sea-level note, correction 12). It stays a parameter. | E1 |
| T-L14 | The coastline is today's, moved only by the sea-level change. The sea floor is today's too. | The pre-eruption coast is not known, and the harbour has not been found. | E3, E8 |
| T-L15 | Detail finer than the 40 m data: gullies and spurs on slopes, ledges on cliffs, blocky lava on Pre-Kameni, sand waves under water. | It has zero mean, stays within a few metres, and fades out at the shore, so it does not contradict the data. | `W_BAKEH` |
| T-L16 | The ground is bare. | Plants come in a later order. The island was not bare: Akrotiri's charcoal shows oak, pine and olive (T1#46, T1#47). | — |
| T-L17 | The night is far brighter than starlight, and the water's clarity, colour and light shafts are the original engine's. | So that the island can be seen at night; the water was tuned for beauty upstream. | `setSun` in `main.js`; `S_G` |

## 5. What was looked at

Claude (Fable 5.2) looked at these pictures on 2026-11-18, from `checks/views.mjs` and from extra screenshots taken the same way. The table below is Claude's look. **Chad ran the page itself on the Mac the same day** and said it "looks great and the controls are pretty intuitive"; he did not report on the views one by one (see the Review section of the work order). The views are at <https://claude.ai/artifact/EAM2iAgZHr4toJ39qt9C9L>.

| View | What it shows | What was seen |
|---|---|---|
| 1 | The Akrotiri terrace from the sea to its south | Open sea with a light chop and sky reflections; low tan slopes rising from a dark shore, a higher hill to the left. The terrace reads as a gentle slope. Nothing marks the town site yet. (As seen in work order 001. With the town on it, see `docs/town/README.md`.) |
| 2 | The north bay and Pre-Kameni from the ring rim | Pale turquoise lagoon; the black dome filling its middle, darker water around its shore; the surviving northern walls beyond; the restored wall and a narrow beach below the camera. The dome's surface is plain from here. |
| 3 | High above the whole island, looking north | The whole ring with its bay, the dome and the channel to the north-west; gullied restored land in the south-west; Profitis Ilias pale to the east; deep blue sea, haze at the horizon. The patches of red and dark soil look spotty from this height. |
| 4 | Profitis Ilias summit, looking across the island | Pale marble ground in front, the island falling away to the bay and Pre-Kameni 8 km off, sea glitter to the west. |
| 5 | Sea level inside the bay | Clear green-white water over the pale floor with moving ripples; the black dome low and wide ahead; a tan slope with faint banding to the right. |
| 6 | Under water off the south shore | Dark sand floor with soft relief, light shafts, the rippling surface overhead with the sun broken into bright patches, drifting specks. |

Also looked at: dawn, noon, golden hour, dusk and night from views 1, 2, 4 and 5; the camera just above, at and just below the surface in the bay; the ground from 3 m up; the menu; one set of views each on Low and Medium detail; and nine frames from the 2-minute fly-through in `dev.html`, which ran at 60 fps with no late frame and showed no seam between the terrain's rings.

**After work order 004 enlarged E4 (2026-11-21):** Claude (Fable 5.2) looked at the shaded-relief pictures of the build (`--preview`) before and after, and at views 2, 3 and 5 from `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`, which PASSed. Seen: the lagoon now follows the dome's southern side at an even distance, with clear water all round it; the new land meets Thera's wall and Therasia's cape without a trench; the gullies are as before; behind the rim crest there is a smooth strip a few hundred metres wide where the gullies have not begun. Chad has not looked yet.

**After work order 007 redrew Pre-Kameni and the shore (2026-12-03):** Claude (Fable 5.2) looked at views 2, 3, 4 and 5 from `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` beside the same views taken before the change (the check PASSed both times), at view 3 in the Found layer, and at the development build with work order 003's prototypes switched on. Seen: from the rim (view 2, moved onto the new rim) the lagoon lies below the camera with the island in its middle and water all round it, the new shore curving round the island's south end, Thera's wall to the right; from high above (view 3) the ring is a little wider on the south and the island a little smaller, with open water now between it and the east wall; from Profitis Ilias (view 4) the island is a thin dark band in the same place as before; from the water (view 5) the island is shorter from side to side and a little higher, and more land shows beyond its left end. In Found the bay and the island have the same outlines in plain tones. During Part A Claude also looked at pictures of five candidates from a copy of the page outside the repository (from the rim, from the sea, from above), which is where the judgement about "low dome" in the note on Part A comes from. **Chad has not looked yet.**

**Not checked by anyone:** touch controls on a real device. **Flown by Chad with no problem reported, but not reported on specifically:** popping as the terrain's levels of detail change (reasoned out, and seen by Claude only in stills), and the sound.

**Known weaknesses:**
- The land is bare and reads as desert.
- The restored southern wall is a slope with gullies, not a cliff like the surviving walls.
- The low ground of E6 still has some straight edges.
- Shadows come from one map of the whole island (9 m texels), so they are soft up close and shorten by tens of metres at golden hour.
- Terrain above the water is not drawn through the surface when the camera is under it.
