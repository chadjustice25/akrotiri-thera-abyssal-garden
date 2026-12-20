Comparison of a second T3 report (`docs/research/neon/T3_Neon.md`, written by Gemini Neon Deep Research) with the adopted check of lane T3 (`docs/research/verification/T3.md`, which checked the first report, `docs/research/claude/T3_Claude.md`), by a separate checking agent on 2026-12-17 and 2026-12-18, for work order 024 (D13, D89). The check was made by an AI agent, Claude Opus 5.5. No archaeologist read it. Plant rows that the later plant lanes already settled are compared with `T3b.md`, `T3c_Claude.md` and `T3d.md` and not checked again. Chronology rows are compared with `docs/WORLD_CLOCK.md` and the X1 checks.

Method: the Neon report was read in full with `grep -v 'data:image'` (the file holds two picture lines), row by row. Rows it shares with the adopted check were compared, not re-opened. Sources were opened again in this run only where the report adds something, where it contradicts the adopted record, or where its number could change what is built. All 125 "Works cited" addresses were fetched once with `curl` and a browser User-Agent; downloads that timed out were fetched again with a longer limit (§4). Where a site refused, the work was looked for through Crossref, OpenAlex and Europe PMC. PDFs were read with `pdftotext`. Quotations are under 15 words and are listed at the end of §6; every source quoted from was saved in the session's scratchpad. Nothing here comes from the checking agent's own knowledge: a row is confirmed by a source opened in this run, or it is not confirmed.

**The year.** The prompt asked about "c. 1650 BCE, give or take 100–150 years (about 1800–1500 BCE)" and the last months before the eruption. The world opens in 1628 BCE (D36). Rows whose meaning depends on the year are marked "1628:" below and in §7.

## 1. Verdict

**It is a report answering this prompt.** It has numbered claims with links, all seven sections the prompt asks for, and all seven assumptions (§5).

**On what matters, it agrees with the adopted record.** Both say:
- **Crops and fuel.** Barley (six-row and two-row), einkorn, *Lathyrus clymenum*, lentil, pea and the "possible crops" of the West House; olive as the main fuel; fig and grape as fruit (T3#1, #2, #5).
- **The buried olives.** The olive buried standing at Phira and the charred shrub on Therasia at about 196 m (T3#12, #13).
- **Weevils and season.** Bean weevils from the West House, dated 1744–1538 BC, and a summer eruption (T3#14).
- **Livestock.** Sheep and goats are the main livestock, with pigs and a few cattle, all found at Akrotiri (T3#37, #38). Neon gives no kitchen counts; T3's are the better numbers.
- **Fish and shells.** Small inshore fish, three kinds of stored fish, a net; murex purple in two lumps, in Delta 12 and west of Xeste 3 (T3#45–#50, with T3's correction 4).
- **Painted plants stay painted.** Lilies, crocus, papyrus or sea daffodil, palms and myrtle are not found as remains on Thera (T3#16, #27–#35).
- **Monkeys and antelopes.** Both are painted only, imported in image or in life. The species debates are the same (T3#54–#62).
- **The gold figurine and the horn pile** under the pumice (T3#44, #63).

**It overturns no decision and no row of T3.** No contradiction of a T3 row could be confirmed. The one attribution that differs (who first called the Building Beta antelopes *Oryx beisa*) is Neon's error: Georma 2019, opened in the re-check, credits Marinatos, so T3#61 stands (D1) (corrected 2026-12-19 after Astra 6.3's re-check).

**It is about as full as the first report in claims, and fuller on form, size and colour.** It has 65 numbered claims on 132 rows; the first report has 73 claims. It is thinner on Akrotiri's own counts (no kitchen NISP, no fish sizes). It is fuller on topic E, the details for building: Section 3 has 41 rows of numbers, many of them the size or colour of a living species (grade C, modern references). Many of those were checked here, and some are wrong (below).

**What it adds that matters for order 016, in one line each** (the full list is §3):
- **Painted dolphins:** Morgan's reading of their colours (blue, yellow, white, sometimes red; dark flippers, light belly), opened here. Grade B, inside the paintings only. Morgan warns that the painted colours are a convention: what matters is the change of colour, not the colour itself (Q58).
- **Painted lion and deer:** the West House lion stalks **fallow deer**, not red deer, and the griffin hunts fallow deer too (Morgan). The lions are painted in two shades of yellow. T3's gap on the Miniature Frieze animals is partly closed.
- **Painted cat and geese:** the cat is blue, flecked with spots in rows, with a ringed tail, and looks most like a serval; the geese are probably greylag. Grade B, painted only.
- **Swallows:** in Xeste 3 they catch red dragonflies and feed their young in nests (painted, B). Modern size, colour, breeding months and colony size were checked in ADW and COSEWIC (C).
- **Sheep and goat horns:** the House of the Benches deposit is identified as the subject of a chapter by Trantalidou (2021). Neon's figures for it (at least 301 animals, 77.84% male, ochre on the horns) could not be checked.
- **Livestock sizes:** **not usable as given.** Two of its four sources are from other places and periods than Neon says: medieval Cyprus and Iron Age Romania, not "Greek" (D2).
- **Dolphinfish size:** **not supported.** The "100 cm, 12 kg" comes from a tuna catalogue; the 100 cm is the blackfin tuna's (D3).

**No made-up source was found.** Every cited work that could be found exists. Its errors are of these kinds:
- **Sources described as something they are not.** Sections 2 and 7 describe several works by what Neon wanted from them, not by what they are: a medieval Cypriot nunnery's bones as "Greek osteometric" heights (#57); a Romanian Iron Age site as "Greek zooarchaeology" (#57); FAO's catalogue of tunas as a source for dolphinfish (#60); a paper on millet in northern Greece as "Intra-settlement crop storage in Bronze Age Greece" (Section 7, no. 61).
- **Numbers that do not match their source.** The Therasia shrub's stems are given as 0.8–2.5 cm with 3–81 growth bands; Pearson et al. 2023, Table 2, gives stems of about 1 to 2.5 cm with about 40 to 81 bands (Q5). Neon's Summary gives Pearson's 1593–1540 BCE range to the Therasia shrub; it belongs to the Phira olive branch (Q3).
- **Too-high grades.** It grades the Early Bronze Age olive charcoal (#7), the 37,000-year-old fossil palms (#17), the seismic interval (#1) and the 566 m summit (#6) as A. By the standard these are C, C, B and B.
- **A selective date.** In #2 it gives 1611–1592 and 1616–1571 BCE as "the" result of Manning 2024. These are one model variant from his tables. The clock uses his combined result (1613–1602 and 1618–1584 BC; X1n D2).

### The adopted record against the Neon report, topic by topic

| Topic | Adopted record (T3 row) | Neon report | Agree? |
|---|---|---|---|
| A. Crops and fuel | Barley, einkorn, *Lathyrus clymenum*, lentil, pea, "possible crops"; olive the main fuel; fig and grape as fruit (T3#1, #2, #4, #5) | The same crops and fuel (#9, #10, #15, #16); adds vine charcoal (#10) | Yes. Vine charcoal is not checked and is settled by T3d (D8) |
| A. The buried olives | Phira olive buried standing; Therasia shrub at about 196 m, stems about 2.5 cm or less (T3#12, #13) | The same (#2, #3, #7), with stems 0.8–2.5 cm and 3–81 bands | Yes. Neon's stem and band figures differ from Pearson 2023 (D4); its Summary gives Phira's split to Therasia (D5) |
| A. Weevils and season | Bean weevils, 1744–1538 BC; summer eruption after harvest (T3#14) | The same (#5, #14, #36); adds counts | Yes. Counts not checked; the season is the eruption's, not 1628's (D9) |
| B. Wild plants and woodland | Oak, pine, juniper and other wood; imports (T3#9, #10, #11) | The same (#6, #11, #12, #13); EBA olive graded A (#7) | Yes. Settled by T3b and T3d; EBA olive stays C (T3#11; D6) |
| B. Painted plants | Lilies, crocus, papyrus or sea daffodil, palms, myrtle: painted, not found as remains (T3#16–#35) | The same (#19–#26, #53–#56); adds Rackham and Ferrence to the crocus debate (#22) | Yes. Rackham confirmed, Ferrence not (D7); plant sizes settled by T3c_Claude |
| C. Livestock | Sheep and goats the main livestock, with pigs and a few cattle; kitchen counts (T3#37, #38, #41) | The same kinds, no counts (#27, #29, #30); withers heights (#57) | Yes for presence. The heights are not usable (D2) |
| C. Fish and shells | Small inshore fish, three kinds stored, a net; crushed shells chiefly murex (T3#45–#49) | The same (#31, #32); adds limpets leading the edible shells (#33) | Yes. Limpets not checked |
| C. Murex purple | Two lumps, Delta 12 and west of Xeste 3, mainly *H. trunculus* (T3#50, correction 4) | The same (#34, #35); adds the HPLC ratios | Yes. HPLC confirmed (A7) |
| C. Insects | Bean weevil found; apiary painted (T3#14, #69) | Adds three stored-product pests, a wild-silk cocoon (#36, #37); hive counts (#38) | Not compared: the additions could not be checked (A12, A11) |
| D. Monkeys | Painted only; species debated (T3#54–#60) | The same (#41, #42) | Yes |
| D. Antelopes | Painted only; *Oryx beisa* reading attributed to Marinatos via Georma (T3#61, #62) | The same (#43), but credits Georma herself | Yes, except the attribution, which is Neon's error: Georma credits Marinatos (D1) (corrected 2026-12-19 after Astra 6.3's re-check) |
| D. Birds | Swallows painted, arrival C (T3#27, #28, #70); ducks and mallard (T3d#12) | The same, adding swallows feeding young, duck beads, geese (#44, #49) | Yes. The additions are confirmed (A3, A5) |
| D. Dolphins | Painted; modern groups C (T3#66, #72) | The same, adding painted colours and modern size (#45, #59) | Yes. The additions are confirmed (A1, A9) |
| D. Lion, deer, cat, griffin | No checked source for the Miniature Frieze animals (T3 Gaps); griffin imaginary (T3#67) | Lion, fallow deer, serval-like cat, griffins (#47, #48, #50, #51) | Neon adds where T3 had a gap. Confirmed in Morgan and Vlachopoulos (A2, A3) |
| C/D. The horn deposit and gold figurine | Horns and antlers under the pumice by the gold figurine; no quantity to build (T3#44, #63) | The same (#28, #52), with ≥301 animals, 77.84% male, ochre | Yes for the find. Numbers not checked (A6) |
| E. Numbers for the builder | Topic E thin (T3 Gaps) | 41 rows of sizes and colours (Section 3, #57–#64) | Neon is fuller. Swallow, dolphin, little tunny, bee and vervet confirmed (C); livestock and dolphinfish sizes not supported (D2, D3) |

### Animal by animal: what the second report gives beyond the T3 check

This is the table order 016 needs (D81). "Presence" is the grade of the animal on Thera from the adopted record. "New form, size or colour" is what Neon adds that was checked in this run. A painted animal stays at most B for Thera (D26; standard §4.2). Modern descriptions of a living species are C.

| Animal | Presence on Thera (adopted) | What Neon adds | Checked here? | Form, size or colour new and checked? |
|---|---|---|---|---|
| Sheep and goat | A (T3#37) | Horn deposit: ≥301 animals, 77.84% male, ochre; withers heights | Deposit: work identified, figures not checked. Heights: sources mislabelled (D2) | **No.** Presence again; the sizes are not usable |
| Cattle | A, few (T3#37) | Kastanas withers 116.3 and 110.0 cm | Source refused (bot wall) | **No** |
| Pig | A (T3#37, #41) | Withers 73.3–83.2 cm | Opened: medieval Cyprus (Q44, Q45) | **No.** Wrong place and period |
| Red deer | A as antlers only; not hunted on Thera (T3#39, #44) | Antlers with ochre | Not checked (ResearchGate) | No. Presence again |
| Dog, equid, hare | Dog B, hare A (T3#37, #42) | "Could not verify" | — | No |
| Inshore fish (picarel, bogue, dentex, red porgy, stingray) | A (T3#45, #47) | "Could not verify" sizes | — | No |
| Little tunny | Painted B; a tuna found once, probably bluefin (T3#46, #65) | Max 122 cm FL; dark blue back with wavy stripes; silvery below | Yes, ICCAT (Q42, Q43) | **Yes, C** (modern Mediterranean) |
| Dolphinfish | Painted B (T3#65) | Med max 100 cm, 12 kg; growth 38/68/90 cm; 58–66 dorsal rays; painted blue and yellow | 100 cm/12 kg **not supported** (Q39); growth is a Pacific figure (Q40); fin rays confirmed (Q41); "blue and yellow" confirmed for the frieze fish in general (Q19) | **Partly.** Fin rays and colour usable; size not |
| Common dolphin | Painted B; modern Samos groups C (T3#66, #72) | Painted colours; modern size and pattern | Yes: Morgan (Q7–Q9, Q58), ADW (Q33, Q34) | **Yes.** Painted colours B (inside paintings); size and hourglass pattern C |
| Barn swallow | Painted B; arrival C (T3#27, #28, #70) | Feeding young in nests (painted); size, colour, breeding May–August, colonies ≤10 pairs | Yes: Vlachopoulos (Q20), ADW (Q28–Q30), COSEWIC (Q31) | **Yes.** Behaviour painted B; size and colour C |
| Mallard and other ducks | Painted B (T3d#12) | Male mallard leads five ducks; duck beads; red bills, swans | Vlachopoulos (Q22; mallard compared with T3d#12). Binnberg refused | Partly: the five ducks and mallard are T3d's already; colours not checked |
| Geese | Not in T3 | Painted on the West House east wall, chased by the cat | Yes, Morgan (Q16, Q17) | **Yes, B (painted).** Blue with white in the wing; probably greylag |
| Murex (*Hexaplex trunculus*) | A (T3#49, #50) | HPLC: mainly *H. trunculus*, maybe some *Bolinus*; shell size and depth | HPLC yes (Q6); shell size refused | Species yes (A, pigment); **size no** |
| Limpets, top shells, dog cockles | Not in T3 for Akrotiri | Limpets lead Akrotiri's edible shells | Source refused | No |
| Honeybee | Apiary painted B (T3#69) | Worker 10–15 mm; red-brown with black and orange-yellow bands | Yes, ADW (Q37, Q38). Hive counts not checked | **Yes, C.** No bee found on Thera |
| Stored-product insects | Bean weevil A (T3#14) | Three more pests | Work identified, list not checked | No |
| Wild silk moth (*Pachypasa otus*) | Not in T3 | Cocoon 44 × 18 mm | Work identified (Q52); species and size not checked | No |
| Dragonflies | Painted B (T3d#6) | Red dragonflies in Room 2 (Q20) and Room 3b (Q23); dragonflies on the Room 3a beads, colour not stated (Q22) | Yes (Q20, Q22, Q23) | **Yes, B (painted).** Red in Rooms 2 and 3b; colour not stated on the beads (corrected 2026-12-19 after Astra 6.3's re-check) |
| Monkeys | Painted B (T3#54–#60) | Vervet size, face (ADW) | Yes (Q35, Q36) | Yes, C, but a monkey is never placed outside a painting |
| Antelopes | Painted B (T3#61, #62) | — | — | No |
| Lion | Painted B; no T3 source | Stalks fallow deer; on ship hulls; two yellows; bones at Tiryns | Yes: Morgan (Q10–Q12), Vlachopoulos (Q24), Palmer (Q26) | **Yes, B (painted).** Lion bones on the mainland, not on Thera |
| Deer in the paintings | Not identified in T3 | Fallow deer (Morgan) | Yes (Q11, Q13) | **Yes, B (painted).** Fallow, not red deer |
| Cat | Painted B; no T3 source | Blue, spotted; like a serval | Yes (Q14, Q15) | **Yes, B (painted)** |
| Griffin | Imaginary (T3#67) | In the West House and Xeste 3 | Yes (Q13, Q25) | B, imaginary |

**In short, for 016:** of the animals that lived on or around Thera, the second report gives checked new form, size or colour only for the swallow, the common dolphin, the little tunny, the dolphinfish (fin rays and painted colour only) and the honeybee, all grade C from modern references. For sheep, goats, cattle and pigs it gives presence again and sizes that cannot be used. For the painted animals it gives checked colours and species readings (dolphins, lion, fallow deer, cat, geese, dragonflies), all B and for the paintings only.

## 2. Where they disagree

Grades follow `HISTORICAL_STANDARD.md` §3. "Opened" means opened in this run.

| # | Point | Adopted record (its source) | Neon (its source) | What the sources say | Grade | Proposal for Chad |
|---|---|---|---|---|---|---|
| D1 | **Who called the Building Beta antelopes *Oryx beisa*** | T3#61: Marinatos, as reported by Georma | #43: Georma 2019 herself | Georma's PDF timed out three times (§4). Georma 2019 (Ioannina repository, PDF p. 6, n. 23), opened in the re-check, credits Marinatos with the first identification. Neon's attribution to Georma is wrong; T3#61 stands. | B | Keep T3#61. (corrected 2026-12-19 after Astra 6.3's re-check) |
| D2 | **Livestock sizes** | None in T3 (T3 Gaps: Topic E missing) | #57: cattle 116.3/110.0 cm (Kastanas); sheep 53.8 cm (Sardinia); sheep 56.5–59.0 and pig 73.3–83.2 cm "Greek"; goat 61.7 cm "Greek" | The "Greek" sheep and pig heights are from Cyprus. The pigs are from a Cistercian nunnery used c. 1230–1550 CE (Q44, Q45); the sheep from 6th–7th-century wells at Amathus (Q46). The goat is from Babadag, Romania, early first millennium BC (Q47, Q48), and it is one of two values (61.7 and 67.9 cm). Kastanas and Sardinia: sources would not open. | — (not supported as labelled) | Use none of #57. Keep livestock sizes for lane T11 or a later lane, from Aegean Bronze Age bones. |
| D3 | **Dolphinfish size** | None in T3 | #60: Mediterranean maximum about 100 cm FL and 12 kg (FAO catalogue on VLIZ) | The cited PDF is FAO's catalogue of tunas and mackerels. Its "Maximum fork length is 100 cm" is the blackfin tuna's (Q39); the dolphinfish appears only as a predator. | — (not supported) | Do not use. The FAO dolphinfish synopsis (opened) has a growth series from the Pacific (Q40); a Mediterranean figure is still needed. |
| D4 | **The Therasia shrub's stems** | T3#13: stems about 2.5 cm or less | #7: stems 0.8–2.5 cm, 3–81 growth bands, up to 90 cm of pumice | Pearson et al. 2023 (opened): stems about 1 to 2.5 cm (Q5), about 40 to 81 bands; eruption layers "to a maximum depth of around 90 cm" (Q4) | A | Settled by T3#13. Add, if wanted, "under up to 90 cm of eruption deposits" (Pearson 2023). |
| D5 | **Whose date is 1593–1540 BCE** | Clock §3: Pearson 2023 "places most of the probability in the later 16th century" | Summary: "Therasia olive modeling … (1593–1540 BCE)"; #3 itself is right | Pearson 2023 (opened) gives the 23.2% / 72.3% split for the Phira olive branch run as an ordered sequence (Q3), not for the Therasia shrub | A | None. If the clock ever quotes the split, give it to the Phira branch. |
| D6 | **Grades** | T3#11: EBA olive charcoal is C; T3d#2: the seismic interval is B | #7 grades the EBA olive A; #1 grades the interval A; #17 grades the 37,000-year-old palms A; #6 grades the 566 m summit A | Standard §1 and §3: outside the window is C; a landform measured today is B | — | None; T3 and T3d stand. |
| D7 | **Who favoured wild *C. cartwrightianus*** | T3#21 (corrected): Amigues, Porter, Sarpaki; Douskos both | #22: adds Ferrence and Bendersky; adds Rackham for cultivation | Day 2011 (opened): Rackham preferred cultivated crocuses, on grounds of dress (Q50). Day cites Ferrence and Bendersky for medicinal use, not for the species. | B | Add Rackham to T3#21's cultivation side. Do not add Ferrence and Bendersky. |
| D8 | **Vine wood** | T3d plants table, Grape: no vine wood found at Akrotiri (Bottema) | #10: *Vitis* charcoal in Santorini's charcoal (Walsh, citing Asouti) | Walsh on dokumen.pub refused (403); Scribd copy behind a challenge. Not checked. | — | Settled by T3d. Keep "vine on Thera B". |
| D9 | **The season shown** | Not decided by T3 | Summary 1 and Game hooks: make summer, after the pulse harvest, the "baseline season" | The weevils date the season of the eruption (Q57), years after 1628 on every reading of the clock. | — | 1628: none. The weevils say nothing about the season of 1628. |

## 3. What it adds

Only additions checked in this run, or that would matter if checked. Grades follow the standard; painted things are at most B for Thera.

| # | Addition | Source (opened) | Grade | Use |
|---|---|---|---|---|
| A1 | **Painted dolphins' colours.** Common dolphins in the Ship Procession, striped in blue, yellow, white and sometimes red (Q7); dark flippers against a light belly (Q8). Morgan says they were copied from artistic tradition, not from life (Q9), and that the actual colours of the stripes may not matter (Q58): the painter marks the dark back and light belly, not a real colour. | Morgan 1988, ch. 3, Dolphin (archive.org text) | B (painted) | For dolphins shown inside a painting. A living dolphin follows the modern pattern (A9), not the painting. (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use) |
| A2 | **The West House lion and its prey.** The lion stalks fallow deer above the Departure Town (Q11); lions are painted on the flagship's hull (Q10); two shades of yellow (Q12). The griffin's prey is fallow deer too (Q13). Lion bones are known at Tiryns in LH I–IIIC (Q26). | Morgan 1988, ch. 3, Lion and Griffin; Palmer 2014 (thesis), PDF p. 51 | B (painted); lions on the mainland B, not on Thera | Partly closes T3's gap on the Miniature Frieze animals. Paintings only. The Kea lion bones in #47 could not be checked. (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use) |
| A3 | **The painted cat and geese.** A blue cat flecked with spots in rows, its tail ringed (Q15), closest to the serval (Q14), chases geese. Morgan says its blue colour is a warning against certainty. The flying goose is blue with white (Q16), probably a greylag (Q17). | Morgan 1988, ch. 3, Cat and Birds | B (painted) | Paintings only. (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use) |
| A4 | **The Fisherman's second fish.** Greenwood identified one fish as *Coryphaena hippurus* and "the other perhaps Sarda sarda" (Q18), a bonito, beside T3#65's little tunny or bullet tuna. Morgan says the frieze's fish are painted blue and yellow (Q19). | Morgan 1988, notes to pp. 162–72, n. 41; Introduction | B (painted) | Add bonito to T3#65 as a third reading. (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use) |
| A5 | **Xeste 3's painted animals.** Swallows catch red dragonflies and feed their young in nests (Q20); a woman's belt has flying fish (Q21); the goddess's beads are ducks and dragonflies (Q22); red dragonflies in the reed bed (Q23); a lion attacks a goat or antelope (Q24); a tame, colourful griffin (Q25). | Vlachopoulos 2008, ch. 41 (draft on a saffron grower's site, as T3d noted), PDF pp. 1, 3 | B (painted) | Paintings, and for 016 the behaviour of swallows (nesting, feeding young). (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use) |
| A6 | **The House of the Benches deposit has its own study:** Trantalidou, "Sheep-rearing at Late Cycladic I Akrotiri and the deposit of horns", in Doumas and Devetzi (eds) 2021, from p. 515. The editors' preface: a gold ibex figurine and a pile of horns (Q53), "a special deposition, strongly symbolic in character" (Q54). Neon's numbers for it (≥301 animals, >500 by eye, 77.84% male, red ochre) could not be checked. | The volume's table of contents and preface, in a bookseller's PDF excerpt (Works cited 123) | A for the find (T3#44); the numbers unchecked | For 016 the most useful unread source on Theran sheep and goats: horn forms and the sex ratio. A later lane should open it. |
| A7 | **Murex species by HPLC.** The chromophore ratios of the two Akrotiri lumps and the Raos paint (Neon #35) match the table; the authors read them as mainly *Hexaplex trunculus*, perhaps with some *Bolinus brandaris* (Q6). | Sotiropoulou et al. 2021, *Heritage* 4: 171–187, §4.1 | A (analysed pigment) | Confirms T3#50's species reading. For the pigment, not the living animal. |
| A8 | **The Palaikastro and Ahmose radiocarbon dates.** Five Palaikastro tsunami bone dates average 3351 ± 17 BP (Q1); the Ahmose mudbrick straw is 3230 ± 60 BP (Q2). The authors conclude the eruption predates Ahmose. Neon's "Akrotiri 3350 ± 10 BP" was not found in the text read. | Bruins and van der Plicht 2025, *PLOS ONE*, sections on the Palaikastro dates and the Ahmose mudbrick | B | For the clock's §3 notes beside the Ahmose straw. It does not move 1628. |
| A9 | **Modern sizes and colours, grade C:** barn swallow 14.6–19.9 cm, blue-black above, pale beige below, breeds May–August (Q28–Q30); colonies usually ≤10 pairs (Q31, Canada); mid-April is a general peak of spring migration in the Aegean, not a swallow figure (Q32). Common dolphin 5–8 ft (1.5–2.4 m converted) with an hourglass flank pattern (Q33, Q34). Little tunny ≤122 cm FL in the Mediterranean, dark blue back with stripes (Q42, Q43). Dolphinfish 58–66 dorsal rays (Q41). Honeybee worker 10–15 mm, red-brown with black and orange-yellow bands (Q37, Q38). Vervet 400–600 mm head and body, sooty black face (Q35, Q36). | ADW (University of Michigan), COSEWIC 2011, Terra Lemnia 2018, ICCAT manual, FAO synopsis 1982 | C | For 016's living animals, with the region named. ADW and COSEWIC are not Aegean; prefer Aegean figures where a later lane finds them. |
| A10 | **Early Bronze Age Cycladic flocks:** 60–90% sheep and goat at Emporio (Chios), Phylakopi (Melos) and Zas (Naxos) (Q49). | Hadjikoumis 2016, p. 227 | C (other islands, about 1,000 years earlier) | Background for T3-5 only. |
| A11 | **The apiary in the Miniature Frieze, south wall, West House (Room 5):** two vertical and four horizontal blue bands; five rows of black triangles (Q51), read as woven hives. Neon's hive counts (43 whole, 7 partial) are not in the abstract. | Papageorgiou 2016, *BSA* 111: 95–120, abstract | B (painted) | Agrees with T3#69. Hive counts unchecked. (corrected 2026-12-19 after Astra 6.3's re-check) |
| A12 | **Two works identified but not read:** the wild-silk cocoon (Panagiotakopulu et al. 1997, *Antiquity* 71: 420–429; extract only, Q52) and the stored-product pests (Panagiotakopulu and Buckland 1991, *Journal of Stored Products Research* 27: 179–184; Crossref record). Also "Crocus cartwrightianus on Thira" (Larsen, Andersen and Ørgaard 2013; University of Copenhagen record, title only). | Cambridge Core; Crossref; OpenAlex | — | For a later lane. The crocus paper bears on T3#25, which found no source placing *C. cartwrightianus* on Santorini. |

## 4. Sources check

**Fetch results.** All 125 "Works cited" addresses were fetched once. 23 downloads timed out or broke on the first try and were fetched again with a longer limit; 18 of those then completed. First-try HTTP codes: 60 returned 200, one 202, one 203, 59 returned 403 and four gave no response. Several 200s were challenge pages, not the work.

| Outcome | Works cited numbers |
|---|---|
| **Opened, and it is the work cited** (full text, or the publisher's page with abstract or extract) (42) | 1, 2, 3, 5, 6, 7, 8, 12, 15, 17, 18, 19, 20, 21, 22, 30, 38, 39, 40, 42, 55, 56, 57, 69, 74, 77, 80, 83, 84, 88, 93, 95, 96, 98, 100, 103, 105, 109, 112, 117, 120, 122 |
| **Opened, but the work is not what Neon says** (5) | 34 (FAO's catalogue of tunas, cited for dolphinfish); 90 and 91 (bones from a medieval Cypriot nunnery, cited as "Greek"); 92 (Babadag, Romania, cited as "Greek"); 123 (a bookseller's description of the *Forty Years* volume with one chapter, not Trantalidou's chapter) |
| **Opened, but only a challenge, cookie, frame or profile page** (12) | 28 (edition.fi), 33 (research.thea.ie), 37, 106, 125 (Scribd), 60 (Aegeus Society), 81 (Masaryk University), 85 (Cretan Flora frame), 89 (Elsevier redirect), 108 (Semantic Scholar), 119 (PubMed), 121 (a Google Scholar profile, not a work) |
| **Opened, but the download did not complete** (5) | 53 (IANSA), 61 (Heidelberg, 17 of 44 MB), 64 (Latsis, 8.7 of 28 MB), 82 (Penn Museum), 115 (asau.ru, 4.7 of 24 MB) |
| **Refused, 403** (59) | 4, 9, 10, 11, 13, 14, 23, 24, 25, 26, 29, 31, 32, 35, 36, 41, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 54, 58, 59, 62, 63, 65, 66, 67, 68, 70, 71, 72, 73, 75, 76, 78, 79, 86, 87, 94, 97, 99, 101, 102, 104, 107, 110, 111, 113, 114, 116, 118, 124 (44 of them ResearchGate) |
| **No response** (2) | 16 (Georma, olympias.lib.uoi.gr: timed out three times, the last with HTTP/1.1 and 200 s), 27 (ResearchGate, HTTP/2 error) |

**Works identified elsewhere when the cited page refused:**
- Panagiotakopulu et al. 2013, *Naturwissenschaften* 100: 683–689 (Crossref; abstract via Europe PMC, PMID 23793358). The abstract gives the date and the summer season, not the 298 weevils, the 2.73 mg sample or the 8.5% infestation.
- Panagiotakopulu and Buckland 1991 (Crossref). No abstract.
- Pareja, McKinney and Setchell 2020, *Primates* 61: 767–774 (Crossref). The Durham repository copy refused (403).
- Trantalidou 2021, in Doumas and Devetzi (eds), *Akrotiri, Thera: Forty Years of Research (1967–2007)*, from p. 515 (the volume's contents, in Works cited 123). Neon's Section 7 gives "523+".
- "Crocus cartwrightianus on Thira": Larsen, Andersen and Ørgaard 2013 (OpenAlex).
- Risch and Meller 2015, *Proceedings of the Prehistoric Society* 81: 239–264 (Cambridge abstract). The 566 m in #6 is not in the abstract.
- The Thesprotia volume (Finnish Institute at Athens 2009) exists (Crossref lists its chapters); the chapter with the Kastanas figures was not found, and the cited PDF is behind a bot check.

**Fabrication: none found.** Every work that could be found exists. But several are described by what Neon took from them, not by what they are, and the descriptions change the place or period:
- Section 7, no. 10: "Comparative Greek sheep and pig osteometric withers heights" is a study of a Cistercian nunnery in Nicosia, Cyprus, c. 1230–1550 (Q45).
- Section 7, no. 42: "Comparative Greek domestic goat withers height" is a study of Babadag, Romania, early first millennium BC (Q47).
- Section 7, no. 90: "Mediterranean Marine Species Guide … *Coryphaena hippurus* … maximum sizes" is FAO's *Species Catalogue* vol. 2, *Scombrids of the World*.
- Section 7, no. 61: "Intra-settlement crop storage in Bronze Age Greece" is a paper titled "Earliest millet cultivation reflects steppe connections…" (it does carry the *Lathyrus* caches; T3d#46).

**Other problems:**
- **Two source lists that do not match.** Section 7 has 92 entries; "Works cited" has 125. Row markers point to "Works cited". Some rows cite a URL that is not the work their marker names (for example #28's marker 19 is Masseti, but its URL is a ResearchGate figure, Works cited 27).
- **Copies on third-party hosts.** Morgan 1988 on archive.org, books on dokumen.pub and Scribd, Vlachopoulos 2008 on a saffron grower's site. The works are real; cite the published editions.
- **Weak sources for numbers.** A horticultural database (PFAF), an Australian weed review and a rock-garden seed list are used for plant sizes; T3c_Claude's floras are better and stand.

**Chronology labels.** The radiocarbon ranges in #2 and #3 name the curve and the probability. Many rows give "c. 1616–1560 BCE (high) / c. 1554–1500 BCE (low)" as a phase date without a source for the pairing. These are Neon's own brackets; the clock's are used instead.

## 5. The report against its prompt

- **Which prompt.** It answers `docs/research/prompts/T3-plants-animals.md` as it stands (written for Gemini 4 Argon; Neon ran it). Topics A–E, assumptions T3-1 to T3-7 and the report format all match. The prompt has no Delivery section, and the report says nothing about saving to Drive.
- **The year asked:** "c. 1650 BCE, give or take 100–150 years (about 1800–1500 BCE)". The report itself works with the eruption at 1616–1560 BCE (high) or 1554–1500 BCE (low) and says nothing of 1628 or 1650 as a moment.
- **Sections present, in order:** an opening paragraph; Section 1, Summary (12 bullets, the limit); Section 2, Claims (the prompt's nine columns); Section 3, Numbers for the builder (41 data rows, with a paragraph and a chart image); Section 4, all seven assumptions; Section 5, Debates (seven topics); Section 6, Game hooks (six, marked as suggestions); Section 7, Sources (92) and Works cited (125). It ends cleanly on Works cited 125. Two lines hold base64 pictures.
- **Rows and claims.** Section 2 has 132 table rows holding **65 numbered claims** (1–65, none missing or out of order). Claims are repeated on extra rows for a second source, as the prompt asks: 2 rows for 34 claims, 3 rows for 12 claims, 4 rows for 3 claims; 16 claims have one row. The first report has 73 claims.
- **Counts for this file.** Numbered claims in the Neon report: **65**. Lines in §7: **65**.

## 6. Coverage

**Results by Neon claim number** (a claim with several rows is listed by its main result; §7 gives the detail):

| Result | Claims |
|---|---|
| Agrees with the adopted record (compared) | 1, 2, 5, 15, 16, 18, 19, 20, 21, 22, 27, 30, 31, 32, 34, 38, 39, 40, 41, 42, 52 |
| Adds, and the addition was confirmed in full or in part in a source opened here | 3, 4, 29 (second row), 35, 44, 45, 46, 47, 48, 49, 50, 51, 58, 59, 60 (fin rays; Pacific growth), 61 (first row), 63, 64 |
| Adds, not supported by its own source | 57 (third and fourth rows: other places and periods); 60 (first row: the tuna's size) |
| Contradicts the adopted record's attribution (the adopted row stands) | 43 (corrected 2026-12-19 after Astra 6.3's re-check) |
| Settled by a later plant lane, not checked again | 6, 7, 8, 10, 11, 12, 13, 14, 17, 23, 24, 25, 26, 53, 54, 55, 56 |
| Cannot be checked | 9 (Linear A row), 28, 33, 36, 37, 62, 65; 21's pollen part, not in the source opened (corrected 2026-12-19 after Astra 6.3's re-check); and the refused rows inside other claims (5's counts, 14's 8.5%, 29's first row, 42's "3 of 5 tails", 44's bird net, 45's Vella, 47's Kea lion, 49's Binnberg, 57's Kastanas and Sardinia, 60's FAO record, 61's second and third rows) |

**1628 (D36).** Rows read again at 1628:
- #1–#4 (chronology): the eruption falls after 1628 on every reading in the clock. No change.
- #5 and Summary 1 (summer): the season of the eruption, not of 1628 (D9).
- #8 (repairs about 50 years before the eruption): in 1628 these repairs are under twenty years old (T3b's note). Settled by T3b.
- #39, #40 and the Game hooks on the last days (empty pens, no carcasses): they describe the abandoned town. In 1628 the town is lived in and its animals are alive.

**Could not be checked, and why:**
- The House of the Benches numbers (#28): ResearchGate refused; the chapter itself is not online in any copy found.
- The weevil counts (#5, #14, #36) and the other insect pests: ResearchGate refused; the abstracts do not give them.
- Akrotiri's shell list (#33a, Karali 1999): dokumen.pub refused.
- The Linear A olive-oil tablet (#9b): dokumen.pub refused.
- The Kastanas cattle and Sardinian sheep heights (#57a, #57b): a bot wall and an Elsevier redirect.
- Georma 2019 (#43; D1): timed out three times. Opened in the re-check, it credits Marinatos (corrected 2026-12-19 after Astra 6.3's re-check).
- Murex shell size and pigment yield (#62), little tunny biology (#61b, #61c), the dolphinfish record from the Sea of Marmara (#60b), Binnberg's bird paper (#44a, #49a), Papageorgiou's bird net (#44c), the pig papers (#27b, #29a), cooking-vessel residues (#65): ResearchGate or Taylor & Francis refused.
- Vella et al. 2021 on Mediterranean common dolphins (#45b, #59a): bot check.
- The 566 m summit (#6): the cited paper's abstract does not give it; T1c confirms 565 m from another source.

**Quotations used in this file** (each saved with its source in the scratchpad; manifest at `/private/tmp/claude-502/s/562617844599/scratchpad/024/T3/quotes-manifest.tsv`):

Q1 | Bruins and van der Plicht 2025 | The Minoan Thera eruption vis-à-vis Egypt’s 17th to early 18th Dynasty | "The weighted average of the five Palaikastro dates, 3351 ± 17 BP"
Q2 | Bruins and van der Plicht 2025 | The Ahmose mudbrick: 14C and δ13C measurements | "Its radiocarbon date of 3230 ± 60 BP"
Q3 | Pearson et al. 2023 | Introduction | "that the sample died either between 1621 and 1598 BCE (23.2%)"
Q4 | Pearson et al. 2023 | Introduction | "partially preserved to a maximum depth of around 90 cm"
Q5 | Pearson et al. 2023 | Methods, Table 2 | "c.1 cm, round wood shoot with clear outer edge and pith"
Q6 | Sotiropoulou et al. 2021 | §4.1 | "the foremost exploitation of M. trunculus in purple dyeing"
Q7 | Morgan 1988 | ch. 3, Dolphin | "using the colours blue, yellow, white and (less frequently) red" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q8 | Morgan 1988 | ch. 3, Dolphin | "the flippers are blue (= dark), usually contrasting with a yellow (= light) belly" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q9 | Morgan 1988 | ch. 3, Dolphin | "an animal copied within artistic traditions rather than from life" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q10 | Morgan 1988 | ch. 3, Lion | "the hull of the flagship is decorated with painted lions" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q11 | Morgan 1988 | ch. 3, Lion | "stalking its prey the fallow deer" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q12 | Morgan 1988 | ch. 3, Lion | "Two shades of yellow are depicted." (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q13 | Morgan 1988 | ch. 3, Griffin | "the prey of griffin and lion is in both cases fallow deer" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q14 | Morgan 1988 | ch. 3, Cat | "the closest animal to that in the painting is the serval" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q15 | Morgan 1988 | ch. 3, Cat | "the blue cat is flecked" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q16 | Morgan 1988 | ch. 3, Birds (geese) | "painted blue with white in the wing and along the centre of the body" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q17 | Morgan 1988 | ch. 3, Birds (geese) | "this represents the large greylag goose, Anser anser" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q18 | Morgan 1988 | notes to pp. 162–72, n. 41 | "the other perhaps Sarda sarda" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q19 | Morgan 1988 | Introduction, Method and aims (on colour) | "the fish are painted in blue and yellow" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q20 | Vlachopoulos 2008 | PDF p. 3, first floor, Room 2 | "swallows catching red dragonflies and feeding their young in the nests" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q21 | Vlachopoulos 2008 | PDF p. 3, Room 3 | "a wide belt decorated with sea rocks and flying fish" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q22 | Vlachopoulos 2008 | PDF p. 3, Room 3a | "the beads of the Potnia’s necklaces depict ducks and dragonflies" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q23 | Vlachopoulos 2008 | PDF p. 3, Room 3b | "Red dragonflies are shown on some tufts or leaves" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q24 | Vlachopoulos 2008 | PDF p. 1, ground floor, Room 2 | "a lion is depicted attacking a small goat or antelope" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q25 | Vlachopoulos 2008 | PDF p. 3, Room 3a | "flanked by a tame, colourful griffin" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q26 | Palmer 2014 | PDF p. 51 | "the discovery of lion bones at Tiryns in LH I-IIIC contexts"
Q27 | CUP 2022, Human–Animal Relations in Bronze Age Crete, ch. "Collecting" | Summary | "Exotic animals arrived on Crete during the Bronze Age as depictions"
Q28 | ADW, Hirundo rustica | Physical Description | "They range in size from 14.6 to 19.9 cm long"
Q29 | ADW, Hirundo rustica | Physical Description | "Barn swallows are metallic blue-black above and pale beige below"
Q30 | ADW, Hirundo rustica | Reproduction | "Barn Swallows breed from May to August."
Q31 | COSEWIC 2011 | PDF p. 4 | "nests in small, loose colonies that usually contain no more than about 10 pairs"
Q32 | Terra Lemnia 2018 | PDF p. 5 | "Mid-April is a period at the peak of spring migration"
Q33 | ADW, Delphinus delphis | Physical Description | "Overall length can vary from 5 feet to a maximum of 8 feet."
Q34 | ADW, Delphinus delphis | Physical Description | "It resembles an hourglass and divides the top and bottom colors."
Q35 | ADW, Chlorocebus aethiops | Physical Description | "usually around 400 to 600 mm in length (head and body)"
Q36 | ADW, Chlorocebus aethiops | Physical Description | "The faces of vervet monkeys are usually sooty black."
Q37 | ADW, Apis mellifera | Physical Description | "sterile workers are smaller (adults 10-15 mm long)"
Q38 | ADW, Apis mellifera | Physical Description | "Apis mellifera are red/brown with black bands and orange yellow rings on abdomen"
Q39 | FAO Species Catalogue vol. 2, Scombrids (1983) | p. 86 (PDF p. 92), Thunnus atlanticus | "Maximum fork length is 100 cm; common to 72 cm"
Q40 | FAO dolphin-fish synopsis (1982) | PDF p. 21 | "in the Pacific, common dolphin reached about 38 cm FL"
Q41 | FAO dolphin-fish synopsis (1982) | PDF p. 8 | "This species has 58-66 dorsal fin rays (mean of 61.3)"
Q42 | ICCAT manual, little tuna | p. 3 | "reported a maximum size of 122 cm FL for the species"
Q43 | ICCAT manual, little tuna | p. 3 | "Dark blue on dorsal parts with a complex striped pattern"
Q44 | St Theodore fauna, Frankokratia 4(2) 2023 | §3.8 Biometry | "Pigs ranged at 73.3-83.2cm and sheep at 67.4-69.2cm."
Q45 | St Theodore fauna, Frankokratia 4(2) 2023 | Abstract | "functioning from ca. 1230 to ca. 1550"
Q46 | St Theodore fauna, Frankokratia 4(2) 2023 | §3.8 Biometry | "yields withers heights of 56.5cm and 59.0cm respectively"
Q47 | Babadag, Quaternary 9(6): 72 (2026) | title, PDF p. 1 | "Subsistence Strategies in the Lower Danube During the Early First Millennium BC"
Q48 | Babadag, Quaternary 9(6): 72 (2026) | PDF p. 17 | "produced withers height values of 61.7 cm and 67.9 cm"
Q49 | Hadjikoumis 2016 | p. 227 | "exhibit an overwhelming majority (60–90%) of sheep and goat"
Q50 | Day 2011 | p. 342 | "Rackham preferred to see cultivated crocuses"
Q51 | Papageorgiou 2016 | Abstract | "Five rows of black triangles alternate with the horizontal bands."
Q52 | Panagiotakopulu et al. 1997 | Extract | "A cocoon from Santorini offers new evidence."
Q53 | Doumas and Devetzi (eds) 2021 | Preface, PDF p. 10 | "a gold ibex figurine and a pile of animal horns were brought to light"
Q54 | Doumas and Devetzi (eds) 2021 | Preface, PDF p. 10 | "This seems to be a special deposition, strongly symbolic in character."
Q55 | Masseti 2008 | PDF p. 4 | "marked similarities with Caucasian artistic productions"
Q56 | Risch and Meller 2015 | Abstract | "the months and years just before, during, and immediately after the Thera eruption"
Q57 | Panagiotakopulu et al. 2013 | Abstract (Europe PMC) | "we argue for a summer eruption, which took place after harvest"
Q58 | Morgan 1988 | Introduction, Method and aims (on colour) | "The actual colours of the dolphin stripes may not be relevant" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)

## 7. Every row

One line for each numbered claim of the Neon report (65). "Adds" means the claim is not in the adopted record; the note says whether its source, opened here, supports it. "Settled by" names the later plant lane's row, which stands. T3d's and T3b's tables of plants are cited by the plant's name where the row is in the table, not numbered.

| # | Adopted row(s) | Verdict | Note |
|---|---|---|---|
| 1 | Clock §1 (X1n D1); T3d#2 | agrees | Months to a few years between the quake and the eruption. Neon's grade A is too high (T3d: B). Vougioukalakis row refused. 1628: the eruption is later. |
| 2 | Clock §1, §3 (X1#14, X1n D2); T3#12 | agrees | Manning 2022 figures as the clock. 1611–1592 / 1616–1571 is one model variant (A_20r1) in Manning 2024's tables, not his combined result. Friedrich 2006 (refused) matches T3#12. |
| 3 | Clock §3 | adds | Pearson's split confirmed (Q3); it is the Phira branch's, not the Therasia shrub's (D5). Low dates as the clock. |
| 4 | Clock §3 (Ahmose straw) | adds | Bruins and van der Plicht 2025 confirmed (Q1, Q2); "3350 ± 10" for Akrotiri not found. Second row refused. |
| 5 | T3#14 | agrees | Date and summer season as T3 (Q57). 298 weevils and 2.73 mg not in the abstract: cannot be checked. 1628: eruption season only (D9). (Astra 6.3 re-check 2026-12-19: the 298 weevils are reported from a ResearchGate copy of the 2013 paper; could not be ruled, awaits a library copy) |
| 6 | T3#9; T3b#21b; T3d plants table (Oak, Pine, Juniper) | settled by T3d (plants table) and T3b#21b | 566 m (fourth row) not in its source's abstract; T1c confirms 565 m. Neon's A for a landform is B. |
| 7 | T3#11, #12, #13 | settled by T3c_Claude#10 | 172 m and 9 m as T3c_Claude. EBA olive is C (T3#11), not A. Stems c. 1–2.5 cm, not 0.8 (Q5); 90 cm confirmed (Q4) (D4). |
| 8 | T3d plants table (Olive) | settled by T3b#21b | Mavromati repairs about 50 years before the eruption. 1628: under twenty years old. |
| 9 | T3#5 | cannot be checked | Olive-pressing fuel agrees with T3#5. The Linear A olive-oil tablet (second row): dokumen.pub refused. |
| 10 | T3#1, #4 | settled by T3d (plants table: Grape, Fig) and T3b (Vines: the press) | Vine charcoal (second row) contradicts T3d's "no vine wood"; its source refused (D8). |
| 11 | T3#10 | settled by T3d (plants table: Almond, Pear, *Pistacia*, Juniper, Pine, Sweet chestnut) | — |
| 12 | — | settled by T3d (plants table: Alder, Tamarisk) | Stream B, as T3d. |
| 13 | T3#9 | settled by T3b#22 | Imports from Lebanon, Cyprus and Anatolia, as T3b read in Asouti's abstract. |
| 14 | T3#1 | settled by T3d#46 | 8.5% infested (third row): cannot be checked. (Astra 6.3 re-check 2026-12-19: the weevil paper was read only in a ResearchGate copy; could not be ruled, awaits a library copy) |
| 15 | T3#1, #2 | agrees | — |
| 16 | T3#1 (correction 13) | agrees | Neon keeps "possible crops", as T3 asked. |
| 17 | — | settled by T3d#56 | Fossil palms, grade C, not A. Neon names *Chamaerops*, T3d *Phoenix theophrasti*; source refused. |
| 18 | T3 Gaps (no pollen) | agrees | Vineyard pollen and preservation rows: security page and incomplete download. |
| 19 | T3#27; T3d#4, #7, #13, #17 | agrees | — |
| 20 | T3#29, #30; T3d#5 | agrees | — |
| 21 | T3#16, #19, #26 | agrees (flowers and bulbs); pollen not in the source | The pollen part cannot be checked: Day 2011, p. 339, names only flowers and bulbs (corrected 2026-12-19 after Astra 6.3's re-check). |
| 22 | T3#21, #24 | agrees | Rackham for cultivation confirmed (Q50); Ferrence and Bendersky not supported as *cartwrightianus* supporters (D7). |
| 23 | T3#31, #34 | settled by T3d#16, #18 | — |
| 24 | T3#33 | settled by T3d#6, #18, #56 | — |
| 25 | — | settled by T3d#12, #18 | — |
| 26 | T3#35 | settled by T3d#7, #8, #13, #14, #15, #19, #20 | — |
| 27 | T3#37, #41 | agrees | All four livestock kinds at Akrotiri; Neon has no counts (T3 has). Gamble attribution: Taylor & Francis refused. |
| 28 | T3#44 | cannot be checked | Deposit's chapter identified (Trantalidou 2021; Q53, Q54); ≥301, 77.84%, ochre not checked. Antlers agree with T3#44 (A6). |
| 29 | T3#37 | adds | 60–90% caprines on EBA islands confirmed (Q49), grade C. Pig row: ResearchGate refused. |
| 30 | T3 Gaps; T3#37, #42 | agrees | — |
| 31 | T3#45, #47, #48 | agrees | "Double" net row: ResearchGate refused. |
| 32 | T3#47 | agrees | — |
| 33 | T3#49, #50 | cannot be checked | Limpets leading Akrotiri's edible shells: Karali 1999 refused. The triton beside the lump agrees with T3 correction 4. |
| 34 | T3#50 (correction 4) | agrees | Both lumps, 20 cm³, 8 kg ochre, as T3. |
| 35 | T3#26, #50 | adds | HPLC ratios match the paper's table; *H. trunculus* mainly (Q6) (A7). |
| 36 | T3#14 | cannot be checked | Pest list: work identified (1991), no abstract. Second row as #5. (Astra 6.3 re-check 2026-12-19: the four pests and 298 weevils are reported from ResearchGate copies; could not be ruled: the publisher withholds the abstract and the 2013 text is paywalled; awaits a library copy) |
| 37 | — | cannot be checked | Cocoon paper identified (Q52); species and 44 × 18 mm not checked. Thesis row refused. |
| 38 | T3#69; T3d#31 | agrees | Frame confirmed (Q51); hive counts not checked (A11). |
| 39 | Clock §1 | agrees | Compared. First row refused; Risch and Meller abstract only (Q56). 1628: describes the end, not the living town. |
| 40 | T3#53 | agrees | Inference flagged in both. 1628: in 1628 the animals are alive. |
| 41 | T3#54, #55 | agrees | Xeste 3 monkeys as Vlachopoulos (compared). Vlachopoulos 2008, p. 453, writes 'dried stamens' (Day 2011 n. 16 calls this a confusion; the offering is styles, Day p. 344); T3#36/#54 record Room 2 (Vlachopoulos) against Room 4 (Doumas, Day) (corrected 2026-12-19 after Astra 6.3's re-check). |
| 42 | T3#57–#60 | agrees | "3 of 5 tails": ResearchGate and Durham refused. |
| 43 | T3#61, #62 | contradicts (attribution) | Neon's attribution to Georma is wrong; T3#61 stands: Georma 2019, PDF p. 6, n. 23, credits Marinatos (D1). Masseti row agrees with T3#62. (corrected 2026-12-19 after Astra 6.3's re-check) |
| 44 | T3#27, #28; T3d#10, #13 | adds | Swallows feed young in nests (Q20). Bird-net row: refused. |
| 45 | T3#66, #72 | adds | Painted dolphin colours confirmed (Q7–Q9) (A1). Vella row: bot check. |
| 46 | T3#65 | adds | Flying fish on a belt (Q21); frieze fish blue and yellow (Q19); bonito reading (Q18) (A4). |
| 47 | T3 Gaps (Miniature Frieze animals) | adds | Lion confirmed (Q10–Q12, Q24); Tiryns bones (Q26). Kea bones: bot check. |
| 48 | T3#44 | adds | Painted deer are fallow deer (Q11, Q13). Antlers agree with T3#44. |
| 49 | T3d#6, #12 | adds | Duck beads (Q22); geese confirmed in Morgan (Q16, Q17). Binnberg's colours: refused. |
| 50 | — | adds | Serval reading and blue spotted cat (Q14, Q15). Crete row (Q27): grade C for Thera. |
| 51 | T3#67; T3d#6 | adds | Red dragonflies in Room 2 (Q20) and Room 3b (Q23); dragonflies on the Room 3a beads, colour not stated (Q22); griffins in both buildings (Q13, Q25). Penn PDF incomplete. Q20–Q25 come from a copy of doubtful lawfulness: check the row again in a library copy of *Horizon* (McDonald Institute 2008), ch. 41 (corrected 2026-12-19 after Astra 6.3's re-check). |
| 52 | T3#63 | agrees | Caucasian likeness confirmed (Q55). |
| 53 | — | settled by T3c_Claude (Olive rows) | Neon's leaves 3–7 cm and drupes 15–25 × 6 mm differ from T3c_Claude's floras; T3c_Claude stands. |
| 54 | T3#22, #25 | settled by T3c_Claude (Crocus row) | The "Crocus cartwrightianus on Thira" title bears on T3#25 (A12). |
| 55 | T3#30 | settled by T3c_Claude (White lily, Red lily) | — |
| 56 | T3#32 | settled by T3c_Claude (Sea daffodil) | Same Nugent figures. |
| 57 | — | adds | **Not supported as labelled:** "Greek" heights are medieval Cyprus and Iron Age Romania (Q44–Q48) (D2). Kastanas and Sardinia: refused. |
| 58 | T3#70, #71 | adds | Size, colour, breeding (Q28–Q30), colonies (Q31) confirmed, C. Mid-April is a general migration peak (Q32). |
| 59 | T3#72 | adds | ADW size and pattern (Q33, Q34), C. Vella row: bot check. |
| 60 | — | adds | 100 cm and 12 kg **not supported** (Q39) (D3). Growth is Pacific (Q40); fin rays confirmed (Q41). Marmara row refused. |
| 61 | — | adds | ICCAT size and colour confirmed (Q42, Q43), C. Two ResearchGate rows refused. |
| 62 | T3#49 | cannot be checked | Murex size, depth and yield: ResearchGate refused. |
| 63 | T3#69 | adds | ADW sizes and colours (Q37, Q38), C; CABI refused. No bee found on Thera. |
| 64 | T3#56 | adds | ADW size and face (Q35, Q36), C. "Greenish-grey fur" is ADW's greenish upper face. Paintings only. |
| 65 | — | cannot be checked | Cooking-vessel residues: ResearchGate refused. |

Counts: agrees 21; adds 19; contradicts 1; cannot be checked 7; settled by 17; not attempted 0. Total 65. (corrected 2026-12-19 after Astra 6.3's re-check)

## 8. What would change if adopted

Nothing in the world, its data or the clock changes by itself. If Chad adopts them, these are the edits for the integrator:

1. **`docs/research/verification/T3.md` is not edited** (this order does not touch another check). The notes below would go into the order that builds animals (016) or into lane T11's brief.
2. **Order 016, painted animals (B, inside paintings only):**
   - Dolphins in the Ship Procession are striped in blue, yellow, white and sometimes red, with dark flippers and a light belly (A1; Morgan 1988, grade B).
   - The West House lion is two shades of yellow and stalks fallow deer; the griffin's prey is fallow deer too (A2; grade B). Any deer in a painting is a fallow deer, not a red deer.
   - The cat is blue, flecked with spots, its tail ringed (serval-like); the goose is blue with white, probably a greylag (A3; grade B).
   - Swallows in Xeste 3 nest and feed their young; dragonflies are red in Rooms 2 and 3b; colour not stated on the beads (A5; grade B) (corrected 2026-12-19 after Astra 6.3's re-check).
3. **Order 016, living animals (C, modern references with their region named):**
   - Barn swallow: 14.6–19.9 cm; blue-black above, pale beige below; breeds May–August; colonies usually ≤10 pairs (ADW, COSEWIC; A9). Arrival stays with T3#70.
   - Common dolphin: 1.5–2.4 m (converted), hourglass flank pattern (ADW; A9). Group sizes stay with T3#72.
   - Little tunny: up to 122 cm FL in the Mediterranean; dark blue striped back, silvery below (ICCAT; A9).
   - Dolphinfish: 58–66 dorsal rays (FAO 1982). **No size yet:** Neon's 100 cm and 12 kg is the blackfin tuna's (D3).
   - Honeybee worker 10–15 mm, red-brown with bands (ADW; A9). Bees are not found on Thera: the apiary is painted (B).
4. **Order 016, livestock:** no sizes from this report. Neon's #57 is not to be used (D2). Lane T11 (or a later lane) should open Trantalidou 2021 on the House of the Benches horns (A6) for horn form and sex ratio, and Aegean Bronze Age withers heights.
5. **T3#61, the antelopes:** no change: Georma, opened in the re-check, credits Marinatos, so Neon's attribution is wrong (D1) (corrected 2026-12-19 after Astra 6.3's re-check).
6. **T3#21, crocus readings:** add Rackham (cultivated, on dress) (D7; grade B).
7. **T3#65, the Fisherman:** add Greenwood's reading, dolphinfish and perhaps bonito (*Sarda sarda*) (A4; grade B).
8. **T3#13 and `docs/WORLD_CLOCK.md` §3:** optional notes only. The Therasia shrub lay under up to 90 cm of eruption deposits (D4; A). Bruins and van der Plicht 2025 could sit beside the Ahmose straw in §3 (A8; B). If the clock ever gives Pearson's 23.2% / 72.3% split, it belongs to the Phira branch (D5). 1628 is not moved by any of these.
9. **No change for plants.** Every plant row is settled by T3b, T3c_Claude or T3d. The paper "Crocus cartwrightianus on Thira" (A12) is a question for a later plant lane, on T3#25.
10. **Questions for a later lane:** the House of the Benches chapter (A6); the stored-product pests (1991) and the cocoon (1997) in full (A12); the Kastanas withers heights; a Mediterranean dolphinfish size; Karali 1999 on Akrotiri's shells.

## Astra 6.3's re-check (2026-12-19)

Astra 6.3's review (`.harness/notes/review-024-astra.md`) sampled 18 rows of this file (rows 1, 6, 11 and so on of each table in §§2, 3 and 7). It agreed with 13 and disagreed with 5 (§3 A11; §7 #21, #36, #41, #51). The ruling on those 5: 4 right (A11, #21, #41, #51) and 1 cannot rule (#36). On its other findings for this file: the dragonfly colour in the animal table and §8 (right); newly opened papers outside the sample (partly: Georma settles D1 and #43; the weevil counts in #5 and #14 cannot be ruled); the fifth verdict "settled by" (partly; no change, since the order prescribes it). The ruling also marked the copies of doubtful lawfulness this file relied on: Morgan 1988 as an archive.org text upload (A1–A4, Q7–Q19, Q58) and Vlachopoulos 2008 on a saffron grower's site (A5, Q20–Q25). The corrections above follow `adjudication-024.md`, kept outside git in the integrator's notes. The §7 counts are now: agrees 21; adds 19; contradicts 1; cannot be checked 7; settled by 17. The ruling was made by an AI agent; no archaeologist read it.

Nothing in this file was adopted. Every proposal above is for the project owner to accept or refuse; no check, data file, clock or decision was edited.
