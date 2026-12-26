Comparison of a second T1 report (`docs/research/neon/T1_Neon.md`, written by Gemini Neon Deep Research) with the adopted checks of lane T1 (`verification/T1.md`, and `T1b.md` and `T1c.md` where a row touches the caldera, the island in the bay or the sea level), by a separate checking agent, **Verify: T1 second report**, on 2026-12-18, for work order 024 (D13, D89). The check was made by an AI agent (Claude Opus 5.5). No archaeologist or geologist has read it.

Method: the Neon report was read in full, with the embedded image lines left out (`grep -v 'data:image'`), and compared row by row with the adopted checks, `tools/terrain/edits.json`, the T-L liberties of `docs/HISTORICAL_STANDARD.md` and `docs/WORLD_CLOCK.md`. Rows the report shares with the adopted checks were compared, not re-opened. Every contradiction and every addition was checked against its source, opened in this run. Every address in "Works cited" (85) was fetched once with `curl`, and slow downloads were given a second, longer try. Where a site refused, the work was identified through Crossref, PubMed Central or the publisher's page, and opened there where it is open. PDFs were read with `pdftotext`. Quotations are under 15 words; everything else is paraphrase. The prompt asked about c. 1650 BCE; the world opens in 1628 BCE (D36), and rows that depend on the year are read again at 1628 and marked "(1628)". No visual or engine work was involved, and neither `edits.json` nor any liberty was changed.

## 1. Verdict

**It is a report, and it answers this prompt.** It answers the Argon-era T1 prompt (`prompts/T1-land-sea-climate.md`), with its seven sections and its assumptions T1-1 to T1-7, and it gives a source link on every claim row (section 5).

**On what matters, the Neon report agrees with the adopted record.** The two agree on these points:
- **The bay.** Before the eruption an older caldera, from the Cape Riva eruption of c. 22 ka, held a shallow lagoon in the northern half of today's caldera. The southern and south-western rim was closed, from Thera through Aspronisi to Therasia. The sea broke in after the eruption and filled the caldera in under about two days (T1#1–#12, T1b#49–#54, T1c#26).
- **The island in the bay.** Pre-Kameni was a low dome of dark glassy andesite of about 2.2–2.5 km³ (1.6–3.0 in the 2020 range), growing from c. 20 ka. No source gives its height or diameter (T1#13–#15; E7).
- **The Kameni islands did not exist** (T1#27, #28; E2).
- **Sea level lay a few metres below today's.** Neon's −3.70 ± 0.20 m and −3.60 ± 0.30 m, and a GIS shoreline at about −3 m, sit with E1's 3.6 m. Neon marks the prompt's assumption T1-4, that sea level was within about 1–2 m of today's, as contradicted, which is the adopted view (T1#51, #52; T-L13).
- **The eruption date and season.** These follow the clock: Manning 2022, the buried olive, a summer eruption, and earthquake damage months to years before (clock §1–§3; T3#14).
- **The climate.** Somewhat moister and cooler than today, with open oak woodland, pine and olive, winter rain and dry summers, and northerly summer winds (T1#46–#50; T-L10).

**It overturns no decision.** Neither D36 nor D57/D58 nor any T-L liberty is contradicted by a source. Two rows disagree with the record (#23, #60; section 2). #18's "plus up to 3 km³ potentially downfaulted" is not added on top of the 9.1–17.1 km³ of destroyed ring island: it splits the 17.1 into about 14.4 km³ ejected and up to 3 km³ sunk, as the full paper does (D1; the T1 addendum) (corrected 2026-12-19 after Astra 6.3's re-check).

**It is about as full as the first report, and more useful on three things.** It has 66 numbered claims on 138 table rows. It adds the following:
- **A new level for the town.** Its own source for the town, Georgaki 2021, gives the Final Middle Cycladic / LC I level of Complex Delta at about +21 m. That is the level E8's terrace already uses, so the terrace now has a source (A5).
- **A third published maximum for the eruption deposits:** 60 m (A3).
- **Monolithos was an islet before the eruption** (Friedrich 2013, one source, grade C).
- **Present-day climate figures for Santorini,** which the first report lacked.

**No made-up work was found.** Every address that opened is a real work, and the refused works that could be named all exist. Its errors are of five kinds:
- **One wrong citation (#18).** Of its two source rows, the one that gives Karátson 2018 is wrong: the figures are in Karátson 2020, which its other row cites. Its sum is right, loosely worded (corrected 2026-12-19 after Astra 6.3's re-check).
- **Wrong numbers or readings against its own sources.** These are #23 (Profitis Ilias 567 m, in no source opened), #30 (150–500 °C where the source has 300–500), #37 (an Early Cycladic wall's heights given as the town's central levels), #46 (sherds from one cave given to another) and #60 (the Copernicus licence read as non-commercial).
- **Works described as what they are not.** #55's "Cretan pollen cores" is a newsletter article on the Knossos Town Mosaic. One citation (26) is a researcher's profile page, and another (47) is a paper on a volcano near Rome.
- **Made-up titles in Section 7.** Real works are given descriptions as titles there, for example "Kamari Beach Erosion Study", "*Geophysical Journal International* Santorini Deformation Study" and a wrong title for Mourtzas & Kolaiti 2024.
- **Grades set too high.** Neon gives A to several claims that the standard puts at B (section 4).

### Thera in 1628 BCE: the adopted record against the Neon report

| Topic | Adopted record (its row) | Neon report, read at 1628 BCE | Agree? |
|---|---|---|---|
| Eruption date | Manning 2022: 1606–1589 BCE (68.3%), 1609–1560 (95.4%), IntCal20; Manning 2024: 1613–1602 / 1618–1584 (clock §1) | The same Manning 2022 ranges (#2); olive 1627–1600 (#4); the olive recalibrated with IntCal20 (#5) | Yes; adds A1, A2. 1628 is before the eruption on all of these |
| Season | Summer (T3#14) | Summer, June or early July (#9) | Yes |
| Earthquake before the eruption | Months to several years before (clock §1, X1n D1) | The same (#7); "Richter magnitude 7" (#8, could not check) | Yes. In 1628 the town stands before that damage (1628) |
| The bay | Northern, shallow, lagoonal; closed SW rim; flooded after (T1#1–#12, T1b#49–#54, T1c#26) | The same (#11, #12, #15–#17, #20) | Yes |
| Pre-Kameni | 2.4 km³ low dome; height not sourced (E7; D57, D58) | 2.2–2.5 km³; no height or diameter (#13, #14) | Yes |
| The destroyed ring island | 9.1–17.1 km³; the sunken ~2.7 km³ lies inside 17.1 (E4; T1 addendum) | 9.1–17.1 "plus up to 3 km³" (#18) | Yes; the "plus" splits the 17.1, wording loose (D1) (corrected 2026-12-19 after Astra 6.3's re-check) |
| Today's caldera | 10 × 7 km; basins to ~390 m (T1#17, #18; T1b#53) | 10–11 × 7–8 km; ~390 m (#21) | Yes |
| Profitis Ilias | 565 m (E9; T1c#53) | 567 m (#23) | **No (D3)** |
| Eruption deposits | At most 55 m, 50 m as the alternative (E3; T1c#1) | 55–60 m, "locally 60–70 m" (#27) | Partly: 60 m is in Friedrich 2013 (A3); 60–70 m was not found |
| The Kameni islands | Absent (E2) | Absent (#32) | Yes |
| Sea level | 3.6 m below today, alternative under 0.5 m (E1; T-L13) | −3.70 / −3.60 m regional; −3 m GIS contour (#34, #35) | Yes |
| Coastline | Today's, moved only by sea level (T-L14) | Monolithos an islet (#26); Phase 4 fans later eroded (#30, #31) | Neon adds (A4, A6); T-L14 stays a liberty |
| The ground at Akrotiri | Hill about 21 m above today's sea (E8 `hillTopMetres` 24.6 with E1's 3.6 m); Xeste 3 at 19.5 m (T2#19) | Ridge of a north–south headland; "+18.53 to +19.86 m"; Xeste 3's plot at 19.50 m (#37) | Partly (D5); Neon's source confirms E8 (A5) |
| Harbour | Not found; embayment south of the site or Mavrorachidi; no bay at Potamos (T1#36, #37; T1c#15–#17) | The same, with borehole details (#38–#41) | Yes; #41 overstates (D6) |
| Fresh water | No rivers, only winter torrents (T1b#17) | No cisterns, brackish wells, one spring today (#42, #45, #46) | Yes; Neon adds (A7); D4 |
| Other sites | T1#38–#45 | The same, plus Raos and Chalarovounia (#47–#49) | Yes; adds A8 |
| Vegetation and climate | Moister, cooler; oak, pine, olive; Hermes Cave drying (T1#46–#49) | The same (#50); adds Mavri Trypa, NS-14, Rohling (#52–#54) | Yes; adds A10 |
| Winds | Etesians (T1#50; T-L10) | Etesians, north to north-north-east (#57) | Yes |
| Present-day normals | None in T1 | Station 16744: 18.7 °C, 308.9 mm; humidity, wind, cloud (#58, #59) | Neon adds (A11) |
| Elevation data and licences | GLO-30 free licence, with notices (T1c#40–#42); EMODnet CC BY 4.0 (T1c#47) | GLO-30 "non-commercial", "no redistribution" (#60); EMODnet as adopted (#61) | **No on Copernicus (D2)**; yes on EMODnet |

## 2. Where they disagree

Grades follow `HISTORICAL_STANDARD.md` §3 (landscape reading, D28). "Opened" means opened in this run.

| # | Point | Adopted record (its source) | Neon (its source) | What the sources say | Grade | Proposal for Chad |
|---|---|---|---|---|---|---|
| D1 | **The downfaulted part of the destroyed ring island** | 9.1–17.1 km³ destroyed. The ~2.7 km³ that sank is the gap between 17.1 and the 14.4 km³ from rock fragments, so it lies inside 17.1 (T1#14 and its addendum; E4) | #18: 9.1–17.1 km³ destroyed, from "14.3–14.5 km³ ejected ring-island lithics" out of 16.66–16.85 total, "plus up to 3 km³ potentially downfaulted". It cites Karátson et al. 2018 (source 3) and Karátson et al. 2020 (source 6), on two rows | Karátson 2020 (opened, ELTE copy), p. 11: 17.1 km³ "is only ~2.7 km3 larger than the value" from the fragments (Q1). The abstract, p. 1, says "up to 3 km3 of Strongyli might have been downfaulted" (Q2), and Neon follows that wording. Karátson 2018 (opened, PMC5935677) does not contain 9.1–17.1 or the downfaulting. Its Table 1 gives total lithics of 16.85 ± 3.82 and 16.66 ± 4.2 km³ and Pre-Kameni 2.53 and 2.19 km³. All of Neon's figures are in Karátson 2020 (abstract; Table 1; p. 11), and 14.3–14.5 is that paper's own figure, not Neon's subtraction. Neon's parenthesis splits the 17.1 into about 14.4 ejected and up to 3 sunk, as the paper does: the row agrees, wording loose; only the 2018 citation row is wrong. | C | None. Keep E4 as it is. Do not read #18's "plus" as an addition to 17.1. (corrected 2026-12-19 after Astra 6.3's re-check) |
| D2 | **The Copernicus DEM licence** | GLO-30 and GLO-90 under a free licence: reproduce, distribute, adapt, worldwide, with the source notice (T1c#40–#42) | #60: a "non-commercial restriction and no redistribution of Primary/Altered products for general public" (source 41, the Copernicus Data Space page) | The cited page (opened) says "The GLO-30 and GLO-90 datasets are available worldwide with a free license." (Q4) It gives a notice to use "When communicating to the General Public or distributing the Copernicus WorldDEM-30" (Q5). So distribution is allowed with the notice. Neon seems to have read the restricted licence of other products (GLO-30-R, EEA-10), which T1c#42 recorded. Neon's accuracy figures are on the page as given. | licence | None. Keep T1c#40–#42 and the dataset notices. |
| D3 | **The height of Profitis Ilias** | 565 m (T1c#53, SwissEduc; E9). Popular sources give 564–567 m with no survey named (T1c verdict) | #23: 567 m. Sources: Druitt 2015 guide (9), Kazan field-trip report (15), Pasqualon et al. 2017 (52), Mavridis & Trimmis 2020 (30) | The Druitt guide (opened) gives no height for the summit. It confirms the "6 x 6 km cruciform island" (Q6) and "A ~250 m-thick complex of low-grade phyllites and schists" (Q7). Mavridis & Trimmis (opened) gives no 567. The Kazan PDF broke off twice and could not be read. Pasqualon et al. returned 403 (identified through Crossref: *Bull. Geol. Soc. Greece* 50:1980). **567 m is not found in any source opened.** | B | None. Keep 565 m in E9. |
| D4 | **The spring and the cave sherds** | No adopted row on springs; no rivers, only torrents (T1b#17) | #46: the West House scene of women at a spring matches Zoodochos Pigi, "Santorini's only perennial spring". Sherds from the cave ZP1 date its later use (sources 35, 30) | Højen Sørensen et al. 2013 (opened), p. 159: "Today one natural spring still is active on Thera" (Q10). It lies on the path from Kamari to Ancient Thera on Mesa Vouno. Mavridis & Trimmis 2020 (opened) names freshwater in two places, "freshwater (Caves of ZP 1 and Katifiani)" (Q9), but Højen Sørensen, on the same p. 159, says the Katifiani cave spring has almost dried out, so Neon's "only perennial spring today" is supported. The "Twenty-four pottery sherds dating from the post-Classical to post-medieval periods" (Q8) belong to the cave Foinikia 2, not ZP1; ZP1 has its own Late Classical and Hellenistic sherds (Mavridis & Trimmis, PDF p. 8). **Agrees in substance; the sherd date range is misattributed.** (corrected 2026-12-19 after Astra 6.3's re-check) | C (a present-day spring used for 1628 by analogy; the painting is art, at most B, law 2) | None now. If T2 or a later order places a spring, cite Højen Sørensen p. 159 and keep it grade C. |
| D5 | **The levels of the town's ground** | E8: hill top about 21 m above today's sea (`hillTopMetres` 24.6 in the model, after E1's 3.6 m); Xeste 3 at 19.5 m (T2#19); the east edge 18.1–18.2 m (T2#80) | #37: "central bedrock/building levels at +18.53 to +19.86 m a.s.l." (sources 25, 24, 27) | Georgaki 2021 (opened), p. 121: "from +18.53 to +19.86 m" (Q29) is the surviving height of an Early Cycladic wall in New Pillar Shaft 9. That shaft lies in the east part of Complex Delta. The same page says the east part is "about 3 m lower than the rock surface in the central area" (Q54). So the figures are not the central level. Doumas 2017 (opened), p. 34, confirms Xeste 3's "a plot of 283 sq. m. at an elevation of approximately 19.50 m" (Q31). | A (excavated levels) | None to E8's numbers. See A5 for the level Neon's source gives. |
| D6 | **Potamos** | Seismics found no bay at Potamos; Vlachopoulos still places a harbour there (T1c#16, T1c correction 4) | #41: seismic data "rule out" a bay or harbour at Potamos | Its sources (26, 7, 34) were refused or are not the work (section 4). Compared with T1c#16 only: the seismics found no bay, but the debate is not closed. | B | None. Keep T1c's wording. |
| D7 | **Phase 4 temperature** | T1c#8, #9: Phase 4 fans, 40 m cliff at Vlychada | #30: "high-temperature (150–500 °C)" ignimbrites (source 17) | Nomikou, Vouvalidis & Pavlidis 2019 guide (opened), p. 23: "high-temperature (300–500 °C) pyroclastic flows" (Q23). **150 °C is not supported.** The 40 m cliff and the fans agree. | A (deposit) | None. |

## 3. What it adds

Only what matters for Thera in 1628 BCE, the terrain or the record of the land.

| # | Addition | Source (opened) | Grade | Use |
|---|---|---|---|---|
| A1 | **The Akrotiri seeds in raw radiocarbon years** (#3): 13 dates, 3400 ± 31 to 3315 ± 31 BP. "The weighted average is 3344 ± 8 BP" (Q11). The olive is 3331 ± 10 BP and the Palaikastro bones 3351 ± 17 BP, all older than the Ahmose mudbrick straw at 3230 ± 60 BP | Bruins & van der Plicht 2025 (PLOS ONE), text at Table 7 | B | Optional for clock §3: raw ages, no calibration. They do not move the date. |
| A2 | **The buried olive recalibrated with IntCal20** (#5): at 95.4%, "that the sample died either between 1621 and 1598 BCE (23.2%)" (Q12) or between 1593 and 1540 (72.3%). The Therasia olive shrub dates slightly younger | Pearson et al. 2023, *Sci. Rep.* 13 (nature.com; Neon's address was ResearchGate, 403) | B | For clock §3 beside the 1627–1600 IntCal04 range. Both ranges are after 1628 (1628). |
| A3 | **A third published maximum for the Minoan deposits** (#27): "The Minoan ash layer, which was up to 6o m thick" (Q18; the font prints zero as "o"). Neon's "locally 60–70 m" was not found | Friedrich 2013, p. 42 | B | For E3: 60 m as a second alternative beside 50 m (section 8). |
| A4 | **Monolithos was an islet before the eruption** (#26): "The former island of Monolithos was joined to Thera" (Q17), by debris washed from the rim onto the eastern plain | Friedrich 2013, p. 42 | C (one source, no map or depth) | A lead for T-L14 and E3's "Eastern fan" (section 8). Not enough to cut a channel. |
| A5 | **The town's LC I level, from Neon's own source** (#37, not stated by Neon). After the earthquake at the end of the Middle Cycladic, debris was used in "widening the central flat hill top at approximately +21 m asl" (Q30). The Square of the Double Horns was laid "at the same level (+20.79 m) as the interior of Building Complex Delta" (Q55). The settlement was "founded on the ridge of an elongated headland" (Q28) | Georgaki 2021, pp. 118, 128, 134 | A (excavated levels; heights above today's sea) | Add to E8's `sourcedLevels`. It matches `hillTopMetres` 24.6 (21.0 + 3.6). |
| A6 | **The coast just after the eruption** (#31, #35). A GIS reconstruction drew a new zero contour "about 3 m below present sea-level to incorporate eustatic change" (Q21). Wave erosion since has removed 18.44 km² and up to "1181 m on the south of the island" (Q22). Vlychada is named (Fig. 5a, p. 4) as an eroding cliffed coast, but the 1,181 m maximum is given only for 'the south of the island' (p. 9) (corrected 2026-12-19 after Astra 6.3's re-check) | Oikonomidis et al. 2016, *J. Earth Syst. Sci.* 125, pp. 7, 9 | C (model) | Context for T-L13 and T-L14. It describes the coast with the Phase 4 fans, which were not there in 1628 (1628). No edit. |
| A7 | **Water at Akrotiri** (#45): "no Bronze Age cisterns have been located" (Q33), and no rivers exist on Thera (p. 157). Water came from "wells near the sea with salty or brackish water" (Q34; p. 158, citing Doumas 2007). The "3 m deep, 20 m from the beach" well was not found | Højen Sørensen et al. 2013 | B | For the town (T2) and any water layer. No terrain edit. |
| A8 | **Raos, an LC I site on the south side of the caldera** (#47): "The excavations at Raos brought to light a significant Late Cycladic I" (Q35) complex, with a building in a walled courtyard and purple pigment in its wall paintings. Chalarovounia is cited as "Raos and Chalarovounia: Preliminary evidence" (Q36). The lime-plaster tripod offering tables that Neon gives to Raos belong to Trianda on Rhodes in this paper | Sotiropoulou et al. 2021, *Heritage* 4 (MDPI; Neon's address was ResearchGate, 403), §3.3; Mavridis & Trimmis 2020, references | B | Add Raos to the site list beside T1#38. |
| A9 | **The skeleton at the Therasia quarry** (#49): "the human skeleton discovered in one of the rooms in the building" (Q37). "Elderly man" and "only victim" were not found | Tzachili 2005, *JMA* 18, p. 246 | B (19th-century report) | None for the land. |
| A10 | **Palaeoclimate around 1628** (#52–#54). At Mavri Trypa, "The first drier phase develops rapidly at 3550 yrs BP" (Q38), about 1600 BCE, so 1628 lies in the wetter phase just before it (1628). In core NS-14, "the most recent Z2 Santorini ash layer is positioned at 17 cm depth" (Q39), and sea temperature falls from 22 °C (5.4–4.3 ka) to 18.5 °C (c. 3 ka). The Aegean synthesis has dry periods "at 7250–6650 BP, 3350–2750 BP, and 1200–700 BP" (Q40), after 1628 (1628). Rohling 2019 dates Aegean cold spells to 4.2–3.8 and 3.1–2.9 ka and notes "The very brief 4.2-3.8 ka BP and 1.2-1.0 ka BP events" (Q41) as exceptions; 1628 falls between them (1628) | Finné et al. 2017 (PMC5744937); Triantaphyllou et al. 2014, pdf p. 3; Jacobson et al. 2024, p. 1; Rohling et al. 2019, p. 39 | C (regional records) | Supports T1#46–#49. No edit. |
| A11 | **Present-day climate of Santorini** (#58, #59). Station 16744: "16,744 Santorini 36.39 25.48 19 18.7 308.9" (Q45: 19 m, 18.7 °C, 308.9 mm). "The mean annual relative humidity is 67.4%" (Q47); wind 5.3–7.4 m/s; cloud 0.3–4.6 oktas. The dry season brings "a type of floating sea fog that appears at night until early morning" (Q46) | Myronidis et al. 2021 (PMC8029609), Table 1; Katavoutas et al. 2021, *Sustainability* 13:9107, §2.1 (MDPI; Neon's address was ResearchGate); Xyrafis et al., OENO One | C (today's climate, by analogy) | For a sky or weather order. The 18.4 °C and 316 mm were not found. |
| A12 | **Bathymetry licences** (#62, #63). "The GEBCO Grid is placed in the public domain" (Q49), at 15 arc-seconds. The MGDS synthesis grid comes "with a horizontal resolution of 115m" (Q50) under "License CC BY-NC-SA 3.0" (Q51) | GEBCO data page; MGDS file 31252 | licence | Record beside T1c#47. GEBCO's attribution wording was not checked. |
| A13 | **The town's laser scan** (#65): "A total of 817 scan positions were recorded" (Q52), with 5 mm accuracy, and about 1500 × 800 m of land around it. No licence for the points is given | Trinks et al. 2017, ISPRS Archives XLII-2/W3, p. 632 (Neon's address was ResearchGate) | data | A lead for T2; the data are not open. |

Neon's other additions were checked and are true, but are not needed for the terrain:
- the Karstens 2023 volumes: "a total dense-rock equivalent eruption volume of 34.5 ± 6.8 km³" (Q15) and an "independent caldera collapse reconstruction (33.1 ± 1.2 km³)" (Q16) (#19);
- the Akrotiri peninsula's ages and the Peristeria centre (#24, #25; Druitt 2015 guide);
- Phase 1 thinning: "At Cape Akrotiri, it is only 8o cm thick" (Q19) (#28);
- the Hiera island of 197 BCE: "An island with an estimated circumference of ~2 km emerged" (Q25) (#32);
- the tephra winds: "tropospheric winds transported LBAES tephra at lower elevations to the east and eastsoutheast" (Q44); and Phase 0's plume: "The plume was blown to the SSE" (Q24) (#56);
- the later Greek name: "According to Herodotus, the island at that time was named Strongyli" (Q3) (#10). Law 4 keeps it out of the world: it is a later tradition, not a name known from 1628.

## 4. Sources check

**Fetch results.** All 85 "Works cited" addresses were fetched once with `curl`. On the first pass 42 returned HTTP 200, 36 returned 403, six timed out with a partial file, and one (PMC5105177) failed with an SSL error. On the second, longer try, five of the six partial downloads came in whole and PMC5105177 opened. The Kazan PDF on J-Stage broke off again.

| Outcome | Sources (Works cited numbers) |
|---|---|
| **Opened, and it is the work cited** (43) | 1 Karstens et al. 2023 (PMC); 2 Manning 2022 (PMC); 3 Karátson et al. 2018 (PMC); 4 Bruins & van der Plicht 2025; 9 Druitt 2015 field guide; 12 Nomikou et al. 2016 (Edinburgh PDF); 13 Papadopoulos 2026 catalogue (MDPI); 14 Friedrich 2013; 17 Nomikou, Vouvalidis & Pavlidis 2019 guide; 18 Oikonomidis et al. 2016; 23 Mourtzas & Kolaiti 2024 (a real work, with a wrong title in Section 7); 24 Doumas 2017 (Latsis Foundation); 25 Georgaki 2021; 29 Koimisis (BSA, abstract page); 30 Mavridis & Trimmis 2020 (post-print); 31 Therasia pottery (BSA, abstract page); 35 Højen Sørensen et al. 2013; 38 Asouti 2003 (abstract page); 40 Xyrafis et al. (OENO One); 41 Copernicus DEM page; 42 GEBCO; 43 EMODnet DTM 2024 record; 44 EMODnet bathymetry page; 49 Nomikou et al. 2016 (PMC, second try); 51 Preine, Karstens et al. (Plymouth record page; it does not hold #22's IODP figures); 54 Sarpaki 1992 (BSA, abstract page); 61 Tzachili 2005; 62 Finné et al. 2017; 63 Kluge et al. 2020 (preprint); 64 Triantaphyllou et al. (course-server copy); 65 Jacobson et al. 2024; 66 Rohling et al. 2019; 68 *Kentro* 29 (INSTAP newsletter); 69 Aydar et al. 2021; 70 a chapter page of *The Local Horizon of Ancient Greek Religion* (no Etesian text on the page); 71 Myronidis et al. 2021 (PMC); 72 GEBCO grid documentation; 73 MGDS data page; 75 Manning 2024 (*Radiocarbon*); 77 decadevolcano.net, pre-Minoan models; 80 *Archaeological Reports* chapter page; 81 Athanassas et al., EGU2016-18480; 83 Druitt 2017, comment (SCIRP) |
| **Opened, but a scan with no text layer** (2) | 19 Marinatos, Excavations at Thera (BAE 178; 18 MB); 57 Doumas 2007 guide (10.6 MB). Both downloaded whole on the second try; neither could be searched |
| **A bot wall, not the work** (3) | 5 Driessen 2019 PDF (aegeussociety, "Security Check"; identified through Crossref: *Quat. Int.* 499:195–204); 22 OpenEdition (Anubis page; Mourtzas & Kolaiti 2016 on Kea, identified through Crossref, 10.4000/books.editionscnrs.28551); 45 GEOMAR repository (a challenge page; the same paper as 1) |
| **Download broken** (1) | 15 Kazan field-trip report (J-Stage; the connection was reset twice, and the server refuses byte ranges) |
| **Refused (403), 36 in all: identified and opened elsewhere** | 6 Karátson et al. 2020 (ELTE copy); 28 Sotiropoulou et al. 2021 (MDPI); 33 Pearson et al. 2023 (nature.com); 37 Katavoutas et al. 2021 (MDPI); 55 and 56 (the Cambridge pages 54 and 31); 59 Trinks et al. 2017 (ISPRS); 84 Nomikou et al. 2016 (12, 49) |
| **Refused (403); identified through Crossref only, content not checked** | 10 Panagiotakopulu et al. 2013 (bean weevils; the T3 check confirmed it); 11 Athanassas et al. 2016, *Bull. Volc.* 78; 16 *Thera in the Bronze Age* (a copy on dokumen.pub); 20 Poyraz et al. 2025, *Ann. Geophys.* 68; 21 Karavias et al. 2026, *GJI* 247; 27 and 58 Sarpaki 2019, in *Country in the City*; 32 Driessen & Letesson 2025, Brepols; 34 Shaw 2007, *AJA* 111:578–579 (a review of Palyvou's book); 36 Riley 2012, *Akroterion* 49; 39 Loy 2024, *Mariner's Mirror* 110; 46 Friedrich et al. 1988, *Naturwissenschaften* 75; 48 Druitt 2014, *Bull. Volc.* 76 (via OUCI); 50 and 82 IODP Expedition 398 proceedings; 52 Pasqualon et al. 2017; 53 Pavlopoulos 2010, *Geodinamica Acta* 23; 60 Friedrich et al. 2017, *IJG* 8; 76 Höflmayer 2012, *Radiocarbon* 54; 78 Johnston et al. 2014, *JGS* 171; 85 Theodorakopoulou et al. 2017 |
| **Refused; not identified, or not a work** | 7 "Beneath the lapilli…" (ResearchGate); 8 "Monitoring erosion risk in Kamari beach" (ResearchGate); 26 a researcher's profile page (Ingmar Holzhauer), not a work; 47 a paper on Alban Hills volcano near Rome, cited for Santorini's lagoon (#12); 67 Rohling 2019, Southampton copy (the same work as 66); 74 Kameni islands (ResearchGate); 79 "Resurrection of Atlantis Minoica" (ResearchGate) |

**Problems found:**
- **A wrong source on one of #18's two rows (D1).** The 9.1–17.1 km³ and the downfaulted part are in Karátson 2020 (source 6, which #18 also cites), not in Karátson 2018 (source 3) (corrected 2026-12-19 after Astra 6.3's re-check).
- **Works described as what they are not.** For #55, *Kentro* 29 (source 68) is a newsletter. Its sentence comes from an article on the Knossos Town Mosaic: "The riverbed was already dry during part of the year" (Q42). It concerns one river at Knossos, the Kairatos, and cites Bottema; it is not "Cretan pollen cores". Source 26 is a profile page, cited for three claims (#39–#41). Source 47 concerns a volcano in Italy. Source 34 is a two-page book review.
- **Made-up titles in Section 7 for real works.** For example, "Brepols LEMA Volume Chapter (2024)" for Driessen & Letesson 2025, "*Geophysical Journal International* Santorini Deformation Study (2026)" for Karavias et al. and "Kamari Beach Erosion Study (2017)". Mourtzas & Kolaiti 2024 is given as a study of "Late Holocene relative sea-level changes… in the Cyclades". Its title is about the "Seafront of Ancient Delos (Cyclades, Greece) and Flooding Scenarios by 2150" (Q27). Its figure of −3.70 m is right (Q26).
- **Broken links in Sections 2 and 7.** The footnote number is fused onto the end of the URL (for example "…download=true32"). The "Works cited" list is clean.
- **Copies on third-party hosts.** These include a copy of a copyrighted book (16, dokumen.pub) and a course-server copy (64). The project should cite the published editions.
- **Grades.** Neon gives A to some claims the standard puts at B, for example #13's Pre-Kameni blocks (adopted B, T1b#43) and #3's seed dates (radiocarbon measurements, B for the date they give). Neon is right to give B or C to its sea-level and coastline inferences.

**Fabrication: none found.** Every work that opened is real, and every refused work that could be named exists. The faults are wrong attributions, wrong titles and misreadings, listed above.

**Chronology labels.** The report names IntCal20 or IntCal04 for its calibrated dates (#2, #4, #5). It gives Egyptian-linked low dates (#6) without naming an Egyptian scheme. Its sea-level windows (#34) are the source's own calibrated ages. It labels BP dates as such.

## 5. The report against its prompt

- **Which prompt.** The report answers `docs/research/prompts/T1-land-sea-climate.md`, the Argon-era prompt for lane T1. That prompt asks about the island in the last months before the eruption, and sets its sea-level assumption (T1-4) at c. 1650 BCE. The report takes c. 1650 BCE as its year and does not name 1628. The prompt has no Delivery section, and the report has no Drive line.
- **The file.** The file is 713,301 bytes, of which three lines are embedded images. Without them it is 452 lines (152,021 bytes), and it ends with a complete "Works cited" list of 85 entries.
- **Sections.** All seven sections the prompt asks for are present, in order, and none is cut off: Summary (12 bullets), Claims, Numbers for the builder (69 rows), Assumptions checked (T1-1 to T1-7, all answered), Debates (5), Game hooks (6, kept apart from the evidence), and Sources (67 entries).
- **Claims.** The Claims table has 138 rows holding **66 numbered claims** (1–66, none missing). Claims repeat on extra rows for a second or third source, and every row has a link. #66 is marked INFERENCE.
- **Counts here.** Numbered claims: 66. Lines in section 7: 66.
- **Thin parts.** Neon itself marks several numbers as not verified: the pre-eruption bay depth, the ring's width, Pre-Kameni's height, soil depth and pH, and sea temperature at the Z2 horizon. These are the same gaps the adopted checks record.

## 6. Coverage

**Checked against a source opened in this run** (Neon claim numbers):

| Result | Claims |
|---|---|
| Confirmed | 3, 5, 10, 19, 20 (the 14 km³ of tuff), 24, 26, 32 (Hiera), 34 (the Delos figure), 35 (the −3 m contour), 47 (Raos), 52, 54, 56 (the tropospheric and Phase 0 parts), 59, 62, 63, 64 (the licences of Karstens 2023, Karátson 2018 and Nomikou 2016), 65 |
| Partly | 13 (the rate and K–Ar range are confirmed; Neon's grade A is too high); 18 (all figures in Karátson 2020; the "plus" splits the 17.1; the 2018 citation row is wrong) (corrected 2026-12-19 after Astra 6.3's re-check); 21 (10 × 7 km and 390 m confirmed in the Druitt guide; IODP depths confirmed in the re-check; 85 km² and 27 km³ not found) (corrected 2026-12-19 after Astra 6.3's re-check); 25 (Peristeria and Skaros confirmed; the Therasia ages not checked); 27 (60 m confirmed; 60–70 m not found); 28 (80, 50 and 30 cm confirmed); 30 (fans and 40 m confirmed; 150 °C not supported); 31 (the figures confirmed; Vlychada named in Fig. 5a, the maximum placed only on the south coast) (corrected 2026-12-19 after Astra 6.3's re-check); 37 (ridge, 580 m², Xeste 3 at 19.50 m and the seven-metre shafts confirmed; "+18.53 to +19.86 m" is not the central level; ~20 ha not found); 45 (no cisterns and brackish wells confirmed; the 3 m well not found); 46 (one spring active today, the other almost dry; the sherd date range belongs to Foinikia 2) (corrected 2026-12-19 after Astra 6.3's re-check); 49 (the skeleton confirmed; "elderly man" and "only victim" not found); 53 (NS-14 and the 3350–2750 BP dry period confirmed; "consecutive" not found); 55 (the winter-rain part confirmed in Kluge 2020; the dry riverbed is one river at Knossos, from a newsletter); 57 (Etesians from the north-north-east confirmed in Katavoutas 2021; the Aristotle comparison not checked); 58 (station, 19 m, 18.7 °C, 308.9 mm, the 3.8 °C rise and the sea fog confirmed; 18.4 °C and 316 mm not found) |
| Not supported | 23 (567 m); 30 (150 °C not supported; the same words as in Partly); 60 (non-commercial, no redistribution) (corrected 2026-12-19 after Astra 6.3's re-check) |

**Adopted rows checked again here,** because Neon seemed to contradict them: T1#14 and its addendum (Karátson 2020, pp. 1 and 11; on the re-check Neon agrees with them, D1) and T1c#40 (the Copernicus page) (corrected 2026-12-19 after Astra 6.3's re-check).

**Compared only, not re-opened:** 1, 2, 4, 6, 7, 9, 11, 12, 14, 15, 16, 17, 29, 32 (the eruption list), 36, 39, 41, 42, 48, 50, 61, 66.

**Could not check:**
- #8: Driessen 2019 sits behind a security page;
- #12: the stromatolite size of 1.50 m and the isotope values (Anadón et al. 2013 and Friedrich et al. 1988, both 403);
- #22: the IODP 398 hole depths and the 726 CE volume (IODP and ResearchGate, 403);
- #33: the Kamari beachrock (ResearchGate, 403; the work could not be identified);
- #34: the Kea figure (OpenEdition bot wall);
- #36: the +60–70 mm/yr unrest (ResearchGate and OUP, 403);
- #38, #43 and #44: Marinatos's BAE volume (a scan with no text layer) and two ResearchGate items;
- #40: the Mavrorachidi borehole figures (ResearchGate, 403; Theodorakopoulou et al. 2017 identified through Crossref). Its ~25 m to bedrock agrees with T1#37;
- #51: Sarpaki 1992 (Cambridge shows the abstract only);
- #54: the °C of the cold spells, which Neon too could not find;
- the primary sources behind #45 and #46: Doumas 2007 (a scan) and Palyvou.

**Not done:** nothing was left out. Every one of the 66 claims has a verdict in section 7.

**Quotations used in this file:**

Q1 | Karátson 2020 | p. 11 | "is only ~2.7 km3 larger than the value"
Q2 | Karátson 2020 | p. 1 (abstract) | "up to 3 km3 of Strongyli might have been downfaulted"
Q3 | Karátson 2020 | p. 2 | "According to Herodotus, the island at that time was named Strongyli"
Q4 | Copernicus DEM page | Licensing and citation guidelines | "The GLO-30 and GLO-90 datasets are available worldwide with a free license."
Q5 | Copernicus DEM page | User Obligations | "When communicating to the General Public or distributing the Copernicus WorldDEM-30"
Q6 | Druitt 2015 guide | p. 8 | "6 x 6 km cruciform island"
Q7 | Druitt 2015 guide | p. 8 | "A ~250 m-thick complex of low-grade phyllites and schists"
Q8 | Mavridis & Trimmis 2020 | post-print, pdf p. 9 | "Twenty-four pottery sherds dating from the post-Classical to post-medieval periods"
Q9 | Mavridis & Trimmis 2020 | post-print, pdf p. 14 | "freshwater (Caves of ZP 1 and Katifiani)"
Q10 | Højen Sørensen et al. 2013 | p. 159 | "Today one natural spring still is active on Thera"
Q11 | Bruins & van der Plicht 2025 | text at Table 7 | "The weighted average is 3344 ± 8 BP"
Q12 | Pearson et al. 2023 | Results, the Thera olive | "that the sample died either between 1621 and 1598 BCE (23.2%)"
Q13 | Karátson et al. 2018 | text, K–Ar dating | "Five independent argon analyses"
Q14 | Karátson et al. 2018 | text, extrusion rate | "minimum long-term mean lava extrusion rate for the period from 20.2 to 3.6 ka"
Q15 | Karstens et al. 2023 | abstract | "a total dense-rock equivalent eruption volume of 34.5 ± 6.8 km³"
Q16 | Karstens et al. 2023 | abstract | "independent caldera collapse reconstruction (33.1 ± 1.2 km³)"
Q17 | Friedrich 2013 | p. 42 | "The former island of Monolithos was joined to Thera"
Q18 | Friedrich 2013 | p. 42 | "The Minoan ash layer, which was up to 6o m thick"
Q19 | Friedrich 2013 | p. 40 | "At Cape Akrotiri, it is only 8o cm thick"
Q20 | Friedrich 2013 | p. 43 | "in the Akrotiri excavation (c) 1 m"
Q21 | Oikonomidis et al. 2016 | p. 7 | "about 3 m below present sea-level to incorporate eustatic change"
Q22 | Oikonomidis et al. 2016 | p. 9 | "1181 m on the south of the island"
Q23 | Nomikou, Vouvalidis & Pavlidis 2019 | p. 23 | "high-temperature (300–500 °C) pyroclastic flows"
Q24 | Nomikou, Vouvalidis & Pavlidis 2019 | p. 18 | "The plume was blown to the SSE"
Q25 | Papadopoulos 2026 | the 197/196 BCE entry | "An island with an estimated circumference of ~2 km emerged"
Q26 | Mourtzas & Kolaiti 2024 | summary of the Delos sea levels | "−3.70 ± 0.20 m between 1972 BC and 130 BC"
Q27 | Mourtzas & Kolaiti 2024 | title | "Seafront of Ancient Delos (Cyclades, Greece) and Flooding Scenarios by 2150"
Q28 | Georgaki 2021 | p. 118 | "founded on the ridge of an elongated headland"
Q29 | Georgaki 2021 | p. 121, note 18 | "from +18.53 to +19.86 m"
Q30 | Georgaki 2021 | p. 128 | "widening the central flat hill top at approximately +21 m asl"
Q31 | Doumas 2017 | p. 34 | "a plot of 283 sq. m. at an elevation of approximately 19.50 m"
Q32 | Doumas 2017 | p. 25 | "at a depth of at least seven metres within the pyroclastic bedrock"
Q33 | Højen Sørensen et al. 2013 | p. 157 | "no Bronze Age cisterns have been located"
Q34 | Højen Sørensen et al. 2013 | p. 158, note 14 | "wells near the sea with salty or brackish water"
Q35 | Sotiropoulou et al. 2021 | §3.3 | "The excavations at Raos brought to light a significant Late Cycladic I"
Q36 | Mavridis & Trimmis 2020 | references, pdf p. 17 | "Raos and Chalarovounia: Preliminary evidence"
Q37 | Tzachili 2005 | p. 246 | "the human skeleton discovered in one of the rooms in the building"
Q38 | Finné et al. 2017 | Discussion | "The first drier phase develops rapidly at 3550 yrs BP"
Q39 | Triantaphyllou et al. 2014 | pdf p. 3 | "the most recent Z2 Santorini ash layer is positioned at 17 cm depth"
Q40 | Jacobson et al. 2024 | p. 1 (abstract) | "at 7250–6650 BP, 3350–2750 BP, and 1200–700 BP"
Q41 | Rohling et al. 2019 | p. 39 | "The very brief 4.2-3.8 ka BP and 1.2-1.0 ka BP events"
Q42 | Betancourt et al., *Kentro* 29 | p. 3 | "The riverbed was already dry during part of the year"
Q43 | Kluge et al. 2020 | p. 3 | "most precipitation during winter time (October – March)"
Q44 | Aydar et al. 2021 | p. 3 | "tropospheric winds transported LBAES tephra at lower elevations to the east and eastsoutheast"
Q45 | Myronidis et al. 2021 | Table 1 | "16,744 Santorini 36.39 25.48 19 18.7 308.9"
Q46 | Xyrafis et al. (OENO One) | text, climate of Santorini | "a type of floating sea fog that appears at night until early morning"
Q47 | Katavoutas et al. 2021 | §2.1 | "The mean annual relative humidity is 67.4%"
Q48 | Katavoutas et al. 2021 | §2.1 | "dry winds of north-northeast direction known as"
Q49 | GEBCO data page | Terms of use | "The GEBCO Grid is placed in the public domain"
Q50 | MGDS file 31252 | description | "with a horizontal resolution of 115m"
Q51 | MGDS file 31252 | licence line | "License CC BY-NC-SA 3.0"
Q52 | Trinks et al. 2017 | p. 632 | "A total of 817 scan positions were recorded"
Q53 | Karstens et al. 2023 | licence statement | "licensed under a Creative Commons Attribution 4.0 International License"
Q54 | Georgaki 2021 | p. 121 | "about 3 m lower than the rock surface in the central area"
Q55 | Georgaki 2021 | p. 134 | "at the same level (+20.79 m) as the interior of Building Complex Delta"

## 7. Every row

One line for every numbered claim of the Neon report.

| # | Adopted row(s) it meets | Verdict | Note |
|---|---|---|---|
| 1 | clock §2 | agrees | Eruption late in LM IA / LC I |
| 2 | clock §1 | agrees | Manning 2022 ranges, exact |
| 3 | clock §3 | adds | A1; Bruins 2025 (Q11) |
| 4 | T1#25 | agrees | Olive 1627–1600 |
| 5 | clock §3 | adds | A2; IntCal20 recalibration (Q12); after 1628 (1628) |
| 6 | clock §1 (low reading) | agrees | c. 1530–1500 against the clock's c. 1525–1490; no Egyptian scheme named |
| 7 | clock §1, X1n D1, T1#33 | agrees | Months to years; T1#33's "few score days" is already superseded (1628: before the damage) |
| 8 | clock §1 | cannot be checked | Driessen 2019 behind a security page; "magnitude 7" unchecked |
| 9 | T3#14 | agrees | Summer eruption; the day shown stays late May (T-L9) |
| 10 | — | adds | Strongyli in Herodotus, via Karátson 2020 (Q3); later tradition, not usable (law 4) |
| 11 | T1#1, T1#4, T1c#26 | agrees | Cape Riva caldera, northern half |
| 12 | T1#7, T1#12, T1b#47, T1b#54 | agrees | Lagoon; 1.50 m and isotopes not checked (403); source 47 is not about Santorini |
| 13 | T1#13, T1b#43 | agrees | Rate and K–Ar range confirmed (Q13, Q14); Neon's grade A too high |
| 14 | T1#13–#15, E7 | agrees | 2.2–2.5 km³; no height |
| 15 | T1#11, T1b#49, T1b#52 | agrees | Closed SW rim |
| 16 | T1b#52 | agrees | Friedrich 1988's SW opening, recorded as a debate |
| 17 | T1#9, T1#10, T1b#49 | agrees | NW strait and flooding in under two days |
| 18 | T1#14 and addendum, E4 | agrees (wording loose) | D1; the "plus up to 3 km³" splits the 17.1, as Karátson 2020 does (Q1, Q2); one of its two source rows gives Karátson 2018, which lacks the figures (corrected 2026-12-19 after Astra 6.3's re-check) |
| 19 | T1b#50 | adds | Karstens 2023 volumes (Q15, Q16) |
| 20 | T1b#50 | agrees | Basin shallower than today; 14 km³ of tuff confirmed in Karstens |
| 21 | T1#17, T1#18, T1b#53, T1c#32 | agrees | 10 × 7 km, 390 m; IODP depths confirmed (U1594A 291.0, U1595A 291.6, U1597A 382.3 mbsl), today's seafloor after the eruption, not depths of 1628; 85 km² and 27 km³ not found (corrected 2026-12-19 after Astra 6.3's re-check) |
| 22 | T1#31, T1c#32 | cannot be checked | IODP 398 pages refused; the Plymouth record does not hold them |
| 23 | T1#21, T1c#53, E9 | contradicts | D3; 567 m in no source opened (Q6, Q7 confirm the rest) |
| 24 | T1#23, T1c#39 | adds | Akrotiri peninsula ages, marine sediments to ~100 m (Druitt guide) |
| 25 | T1#22 | adds | Peristeria, ~50 dykes, Skaros 300 m (Druitt guide); Therasia ages not checked |
| 26 | T-L14, E3 | adds | A4; Monolithos an islet (Q17) |
| 27 | T1c#1, E3 | adds | A3; 60 m (Q18); 60–70 m not found |
| 28 | T1c#2–#4 | adds | Phase 1 thinning (Q19); the town figure Q20 is in the same source |
| 29 | T1c#6 | agrees | Phase 2 up to 10 m |
| 30 | T1c#8, T1c#9, T1c#20 | agrees | Fans and 40 m cliff; 150 °C not supported (Q23); D7 |
| 31 | T-L14 | adds | A6; 18.44 km², 1181 m (Q22); Vlychada named in Fig. 5a; the maximum is placed only on the south coast (corrected 2026-12-19 after Astra 6.3's re-check) |
| 32 | T1#27, T1#28, E2 | agrees | Hiera ~2 km (Q25); the eruption list matches |
| 33 | T1c sea-level note | cannot be checked | Kamari beachrock source refused and not identified |
| 34 | T1#51, T1#52, E1 | agrees | −3.70 m (Q26) covers 1628 (1628); the Kea figure not checked; title invented (Q27) |
| 35 | T1c#37, E1, T-L13 | adds | A6; the −3 m contour (Q21); Lambeck rates not checked |
| 36 | T1c#38 | agrees | 6 mm/yr subsidence; the +60–70 mm/yr unrest not checked |
| 37 | T1#35, T2#19, E8 | adds | A5 and D5; Q28–Q32, Q54, Q55 |
| 38 | — | cannot be checked | Marinatos BAE is a scan with no text layer |
| 39 | T1c#15 | agrees | 30 m ignimbrite surface; the cited source (26) is a profile page |
| 40 | T1#37, T1c#13, T1c#14, T1c#17 | cannot be checked | Borehole figures refused; ~25 m agrees with T1#37 |
| 41 | T1c#16, T1c correction 4 | agrees | D6; "rule out" overstates (Astra 6.3 re-check 2026-12-19: the label is kept, as for #30; the second harbour study's account of Potamos could not be ruled: ResearchGate only) |
| 42 | T1b#17 | agrees | No perennial river on Thera (Højen Sørensen p. 157) |
| 43 | — | cannot be checked | Marinatos scan and ResearchGate |
| 44 | — | cannot be checked | Marinatos scan; the Cambridge pages show abstracts only |
| 45 | — | adds | A7; Q33, Q34; the 3 m well not found |
| 46 | — | agrees in substance; sherd date range misattributed | D4; the post-Classical to post-medieval sherds belong to Foinikia 2 (Q8), and ZP1 has its own Late Classical and Hellenistic sherds; one spring still active (Q10), the other almost dry; grade C (corrected 2026-12-19 after Astra 6.3's re-check) |
| 47 | T1#38 | adds | A8; Raos (Q35), Chalarovounia (Q36); Ftellos agrees |
| 48 | T1#38–#43 | agrees | Balos, Potamos (500 m against 600 m), quarries |
| 49 | T1#45 | adds | A9; skeleton (Q37); Koimisis agrees |
| 50 | T1#46, T1#47 | agrees | Charcoal climate and taxa |
| 51 | T3 | cannot be checked | Sarpaki 1992: abstract only; ResearchGate refused (Astra 6.3 re-check 2026-12-19: November sowing and May harvest reported from the 2013 insect paper; could not be ruled: paywalled, awaits a library copy) |
| 52 | T1#49 | adds | A10; Mavri Trypa (Q38) (1628: wetter phase, just before the dry onset) |
| 53 | T1#49 | adds | A10; NS-14 (Q39), dry 3350–2750 BP (Q40) (1628: before it) |
| 54 | — | adds | A10; RCC timing (Q41) (1628: between events) |
| 55 | T1#48, T1#49 | adds | Winter rain (Q43); the dry riverbed is one river, in a newsletter (Q42) |
| 56 | T1c#2 | adds | Tephra winds (Q44); Phase 0 to the SSE (Q24); eruption only |
| 57 | T1#50, T-L10 | agrees | Etesians, north-north-east (Q48); the Aristotle comparison not checked |
| 58 | — | adds | A11 (Q45, Q46); 18.4 °C and 316 mm not found |
| 59 | — | adds | A11; Katavoutas 2021 (Q47), all figures confirmed |
| 60 | T1c#40–#42 | contradicts | D2; free licence (Q4, Q5) |
| 61 | T1c#47 | agrees | EMODnet CC BY 4.0, LAT, 1/16′ |
| 62 | — | adds | A12; GEBCO public domain (Q49) |
| 63 | T1#56 | adds | A12; MGDS 115 m, CC BY-NC-SA 3.0 (Q50, Q51) |
| 64 | T1#55, T1#56, T1c#31 | agrees | Licences confirmed (Q53); T1c#31 already has Karátson 2020 as CC BY-NC-ND |
| 65 | — | adds | A13; Trinks 2017 (Q52) |
| 66 | E1–E7 | agrees | INFERENCE; matches E1 (3.6 m), E3 (55 m), E4 (9.1–17.1 km³, with #18's "plus" read as a split of the 17.1) (corrected 2026-12-19 after Astra 6.3's re-check) and E7 |

**Totals:** agrees 31, adds 25, contradicts 2, cannot be checked 8, not attempted 0. That makes 66 lines for 66 claims. (corrected 2026-12-19 after Astra 6.3's re-check)

## 8. What would change if adopted

Nothing here was changed. Each line names the edit or liberty a row would touch, from what to what.

| Row | Grade | Edit or liberty | From | To |
|---|---|---|---|---|
| D1 (#18) | C | E4 `volumeRangeKm3`, `sourceRockFragmentEstimateKm3` | [9.1, 17.1]; [13.6, 15.2] | No change. #18's "plus up to 3 km³" splits the 17.1 (D1); read as an addition it would wrongly raise the upper bound to about 20 km³, which the source rules out (Q1) (corrected 2026-12-19 after Astra 6.3's re-check) |
| D3 (#23) | B | E9 `summits`, Profitis Ilias `metres` | 565 | No change (567 m has no source) |
| D2 (#60) | licence | the dataset notices for the elevation data (T1c#40–#42) | free licence, with notices | No change |
| D5, A5 (#37) | A | E8 `sourcedLevels` | two levels: Xeste 3 at 19.5 m (T2#19); east edge 18.1–18.2 m (T2#80) | Add a third: the LC I level of Complex Delta and the Square of the Double Horns, about +21 m and +20.79 m above today's sea (Georgaki 2021, pp. 128, 134). `hillTopMetres` 24.6 already equals 21.0 + 3.6, so no number moves; the terrace gains a source. Keep +18.53–19.86 m out: it is an Early Cycladic wall in a lower, eastern shaft |
| A3 (#27) | B | E3 `maxMetres`, `alternativeMaxMetres` | 55; 50 | Optional: record 60 m (Friedrich 2013, p. 42) as a second alternative. No change to the model |
| A4 (#26) | C | T-L14; E3 zone "Eastern fan" (30 m) | the coastline is today's; Monolithos joined | Optional: note in T-L14 that one source has Monolithos as an islet before the eruption. No channel is cut on one source without a map or depth |
| #28 (Q20) | B | E3 `atTown` | first pumice fall 1–2 cm, then ash 1–2 m (T1c#22; recorded, not used) | Optional: record Friedrich 2013's 1 m for the first layer "in the Akrotiri excavation" beside it. This supports T1c correction 2. `setsStripDepth` stays false |
| A6 (#31, #35) | C | T-L13, T-L14, E1 | 3.6 m below today; today's coastline | No change. The −3 m contour describes the coast just after the eruption, with the Phase 4 fans, and does not give the 1628 coast |
| #34 | C | E1 `seaLevelBelowPresent` | 3.6 | No change; −3.70 ± 0.20 m (1972–130 BC) agrees |
| #14, #66 | C | E7 `volumeTargetKm3` | 2.4 | No change; 2.2–2.5 agrees |
| A8 (#47) | B | the site list (T1#38), not `edits.json` | no Raos | Add Raos to the list of LC I sites |

## Astra 6.3's re-check (2026-12-19)

Astra 6.3's review (`.harness/notes/review-024-astra.md`) sampled 19 rows of this file (rows 1, 6, 11 and so on of each table in §§2, 3 and 7). It agreed with 12 and disagreed with 7 (§2 D1; §3 A6; §7 #21, #31, #41, #46, #51). The ruling on those 7: 5 right (D1, A6, #21, #31, #46), 1 partly (#41: the label is kept; the second harbour study cannot be ruled) and 1 cannot rule (#51). On D1 the ruling went further than Astra: Neon's "plus" splits the 17.1 km³, so #18 now agrees (wording loose). Astra's other finding on this file, that the citation error recurs in §1, §4 and §7 (right), is applied above; E4 stands unchanged. The corrections above follow `adjudication-024.md`, kept outside git in the integrator's notes. The §7 totals are now: agrees 31, adds 25, contradicts 2, cannot be checked 8. The ruling was made by an AI agent; no archaeologist or geologist read it.

Nothing in this file was adopted. Every proposal above is for the project owner to accept or refuse; neither `tools/terrain/edits.json` nor any liberty or decision was edited.
