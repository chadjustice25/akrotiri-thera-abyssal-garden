Comparison of a second T6 report (`docs/research/neon/T6_Neon.md`, written by Gemini Neon Deep Research) with the adopted check of lane T6 (`docs/research/verification/T6.md`, which checked the first report, `docs/research/claude/T6_Claude.md`). Made on 2026-12-18 for work order 024, Part C, by a separate checking agent, "Verify: T6 second report", an AI agent (Claude Opus 5.5), under D13 and D89. It did not write either report. No archaeologist read it.

Method: the Neon report was read in full with `grep -v 'data:image'` (it holds no picture line), row by row, and set against the 99 rows of the adopted check. Rows the two share were compared, not re-opened. Sources were opened again only where Neon contradicts the adopted record or adds something that would change it. Every "Works cited" address (66) was fetched once with `curl` and a browser-like User-Agent; slow downloads were given a second, longer try, and the truncated PDFs a third, resumed one. Where a site refused, the work was identified through Crossref, OpenAlex or the publisher's landing page. PDFs were read with `pdftotext`. Grades follow `docs/HISTORICAL_STANDARD.md` §3, with D26 (Theran art is B for Thera, art from elsewhere C) and law 2 (shown is not present). Quotations are under 15 words; everything else is paraphrase. No fact about the past comes from the checker's own knowledge: a row is confirmed by a source opened in this run, or it is not confirmed.

## 1. Verdict

**The file is a report answering this prompt.** It has links, 61 numbered claims, and Sections 1 to 7 as the T6 prompt asks (§5 below). The prompt sets the window at c. 1650 BCE, give or take 100–150 years. The world opens in 1628 BCE (D36); rows that depend on the year are read again at 1628 in §7.

**On what matters, the Neon report agrees with the adopted check.** Both rest on the same core laboratory work, and they agree on the following:
- **The pigments.** Lime white is bare polished plaster; black is carbon or manganese oxide; reds, yellows and browns are earth ochres; the blues are Egyptian blue, magnesio-riebeckite, or both; grey is clay with carbon (Profi et al. 1977; T6#1–#6, #8).
- **How the blues were used.** Egyptian blue was laid thin over a riebeckite underlayer on the Xeste 3 spirals (T6#14).
- **Greens and purple.** Green is a mixture of yellow and blue, and it is rare; true mollusc purple was used in Xeste 3 and at Raos (T6#18, #20, #21).
- **The rooms.** Building Beta has two storeys; the Boxing Boys and the Antelopes come from the upper room B1 and the Monkeys from B6; there are earlier painted layers under both (T6#48, #50, #66). West House Room 5 is about 4 × 4 m, with an eye level of about 1.50 m (T6#54, #55). The Spring Fresco is in Athens (T6#46).
- **Technique.** The large paintings used strings and incised lines; the Miniature Frieze shows none of them (T6#38, #39).
- **Monkeys.** No monkey bones have been found on Thera or in the Aegean (T6#52).
- **No measured colour.** Neither report found a measured colour value (CIELAB, Munsell, reflectance) for any Akrotiri painting.
- **The law.** A commercial use of images of State-owned antiquities needs a licence and a fee to ODAP (T6#75–#80).

**It overturns no decision.** D6 (photographs stay out of git) still stands: Neon's rights rows read the law as the adopted check does, and add only a fee figure that could not be checked (#60).

**It is thinner than the first report, but it adds sizes and room data.** It has 61 claims against 99. It has almost nothing on fading, restoration or the 1970s sample attributions. Its strength is dimensions, which the adopted check listed as a gap. Opened in this run:
- the size of the Boxing Boys and Antelopes walls (Vakirtzi et al.);
- the Potnia panel and its fragment count (Shin et al.);
- the plots of Xeste 3 and Xeste 4 and the West House rooms (Doumas);
- the House of the Ladies, Room 1 (Doumas; the Debbo thesis);
- the 6–9 cm figures of the miniature friezes (Morgan);
- the seven curve shapes fitted to the Xeste 3 paintings (Fragoulis et al.);
- the composition of the two Akrotiri purple lumps and where they were found (Sotiropoulou et al. 2021).

**For orders 013 and 020** (§3, §8): it gives room sizes and wall heights at grade A, from Doumas 2016 and Vakirtzi et al. It gives one technique row at grade B (the curve shapes). It gives **no colour value** for any painted surface. Its only Munsell values (#54) are for mud plasters at Malia on Crete. That source would not open, and the values would be grade C for Thera even if checked. Every colour the world shows stays a liberty.

**No source was made up.** Every cited work exists, but several are described as something they are not (§4):
- **The Egyptian-blue source is a study of Iklaina, near Pylos.** It is cited (#47) for Akrotiri.
- **The House of the Ladies thesis has the wrong author, title and university.** It is cited as "Young, Concordia", but it is a Queen's University thesis by N. J. Debbo.
- **The geometry paper is named as a different paper.** It is cited as Papaodysseus et al., *IEEE TPAMI*, but it is Fragoulis et al., *Centaurus* 47.
- **Four further works carry wrong years, venues or authors.**
- **Two rows cite works that do not cover their claim.** The Flotilla's size (#15) is cited to a paper on a silk cocoon. A bed in Delta 2 (#32) is cited to a report on a Late Minoan IIIC site on Crete.

**Its errors, by kind:**
- **One contradiction of the adopted record that sources support.** The Boxing Boys measure 2.75 × 0.94 m in Vakirtzi et al. (after Doumas 1992), against 1.95 × 0.94 m in the museum record (D1). The two numbers most likely measure different things. That is unresolved.
- **One claim its own source contradicts.** The Beta 1 "antelopes" are called *Oryx beisa* (#42). The cited source, Masseti 2008, identifies them as East African gazelles.
- **One species claim overturned by the newer paper it cites.** Neon names *Bolinus brandaris* as the purple's source (#49, #50). Sotiropoulou 2005 offered this only as "could indicate". Sotiropoulou et al. 2021 point principally to *Hexaplex trunculus*.
- **Grades too high.** Grade A is given to a convention shown in paintings (#58, against law 2). It is also given to plastering figures from Tell el-Dab'a in Egypt (#44, grade C for Thera; the adopted check's correction 6).
- **One claim not in its source.** The Fisherman's fish species (#11) are not on the cited page.

### The adopted record against the Neon report, topic by topic

| Topic | Adopted record (`T6.md`) | Neon report | Agree? |
|---|---|---|---|
| Pigment set | Profi 1977: white = plaster; black probably carbon or Mn oxide; ochres; three blue types (T6#1–#6) | Same, with sample numbers; blacks given without "probably" (#45) | Yes; keep "probably" |
| Riebeckite | Magnesio-riebeckite, not glaucophane (T6#8) | Same (#46) | Yes |
| Egyptian blue over riebeckite | Xeste 3 spirals, 25–50 µm over a thicker underlayer (T6#14) | "Across most of the programme" (#47), cited to a study of Iklaina | Yes on the spirals; Neon's source is the wrong work |
| Greens | Yellow ochre + Egyptian blue, Xeste 3, rare (T6#18) | Same; no green earth (Section 4) | Yes |
| Purple | Murex purple at Akrotiri and Raos (T6#20, #21) | Adds the composition, the findspot (Complex Delta, room 12) and the uses; names *Bolinus brandaris* (#49, #50) | Yes; Neon adds (A2); species: no (D5) |
| Measured colour | None for Akrotiri; Anafi raw ochres are C (T6#91) | None for Akrotiri; Munsell of Cretan mud plasters (#54) | Yes |
| Technique | Mixed technique; strings, incisions, washes; none in the miniatures (T6#37–#40) | Same; adds the strings in Beta 1 (#51) and the fitted curves (#52, #53) | Yes; Neon adds (A1, A6) |
| Plaster | Aegean: thick core and thin top layer; Kea B, Tell el-Dab'a C (T6#41) | Thera ~1 cm lime over mud and straw (#43); a 1–2 cm backing graded A (#44) | Thera row adds (A5); #44's grade: no (D3) |
| Building Beta | 260 m²; B1 Boxers 1.95 × 0.94 m; antelopes on E and W walls (T6#47–#50) | Boxers 2.75 × 0.94 m; antelopes on E, W and N walls (#34, #35) | No (D1, D2) |
| West House | Room 5 4 × 4 m, eye level 1.50 m; frieze on three known sides (T6#54–#56) | Same; adds Room 3, Room 4b, eight ikria, figure size, frieze sizes (#6–#23) | Yes; adds (A6, A8, A9); frieze sizes not checked |
| Xeste 3 | Three storeys; programme room by room (T6#60, #61) | Same; adds the plot and height above sea, the Potnia's size and fragments (#24, #28) | Yes; adds (A4, A10) |
| House of the Ladies | Building of the "Women" not named in its source (T6#58) | Room 1, papyri in the west half, women in the east (#37) | Neon fills it (A7) |
| Xeste 4 | Staircase men, dark grey helmet (T6#64) | Plot 367 m², procession of almost life-size men (#38) | Yes; adds (A10) |
| Pottery | Imports 10–15%, LM IA largest group (T6#67–#73) | Same in substance; adds kymbai, lily pithoi, stone vessels (#55–#57) | Yes; adds (A11) |
| Rocks and figures | Kea order B; Tell el-Dab'a veining C; blue heads = shaven heads (T6#31, #32, #41) | Conventions graded A; Tell el-Dab'a order given as Theran; no white highlights (#58) | Partly (D4) |
| Animals in paintings | No monkeys in the Aegean (T6#52) | Same; adds species and *Oryx beisa* (#41, #42) | Yes on absence; *Oryx*: no (A12) |
| Dates | Museum: LC I from mid-17th c.; destruction "probably" end 17th c. (T6#97) | LC I c. 1650–1615 or 1650–1600 high (#1); low c. 1600–1560 (#2) | Yes |
| Rights | Art. 46 §4–§5; MD 436630/2023; fee schedule not opened (T6#75–#90) | Same; adds 20% of retail price for digital apps (#60) | Yes; the fee could not be checked |

## 2. Where they disagree

Grades follow `HISTORICAL_STANDARD.md` §3. "Opened" means opened in this run.

| # | Point | Adopted record (its source) | Neon (its source) | What the sources say | Grade | Proposal for Chad |
|---|---|---|---|---|---|---|
| D1 | **The size of the Boxing Boys** | T6#47: NAM BE 1974.26, 1.95 m high × 0.94 m wide (NAM, checked 2026-11-18) | #35: 2.75 m high × 0.94 m wide, on the south wall of B1 (Vakirtzi et al.) | Vakirtzi, Georma and Karnava, *Światowit* 56 (opened, Fig. 1): "Room 1, South Wall (height: 2.75 m, width: 0.94 m.; after Doumas 1992" (Q1). The same paper gives the Antelopes, west wall, as 2.75 × 2 m (Q2), and describes the B1 paintings as a tripartite wall, with bands above and below the figures. INFERENCE: 2.75 m is the height of the whole painted wall with its bands, as restored after Doumas 1992; 1.95 m is the panel as displayed. Neither source says so. Neon's room plan of 2.35 × 5.20 m was not found in this source. | A (both; one is a measurement of the find) | Keep 1.95 × 0.94 m as the size of the displayed panel. Record 2.75 m as the height of the painted wall in B1 (Vakirtzi et al., after Doumas 1992), with the inference marked. Ask a later lane to read Doumas 1992, figs. 79 and 83. |
| D2 | **Which walls carried the Antelopes** | T6#49: six antelopes on the east and west walls, moving from the large north window towards the boxers (Georma) | #34: east, west and **north** walls (Georma) | Georma's paper (the cited source) would not open: two timeouts and a 503 on its repository. Vakirtzi et al. (opened) place one Antelopes panel on the west wall (Q2), which settles nothing about the north wall. | A (layout) | No change. T6#49 was checked against Georma on 2026-11-18; Neon's "north" is **cannot be checked**. |
| D3 | **The plaster build-up, and its grade** | T6#41: lime over mud and straw; top 0.5–0.7 cm at Kea (B), 0.4–0.5 cm at Tell el-Dab'a (C) | #44: a 1–2 cm clay-and-straw backing, 1–2.5 cm of lime, top 0.5–0.7 cm, graded **A** (cited to Brysbaert 2008, on the Greek mainland) | Brysbaert 2008 would not open (ResearchGate 403; not found in Crossref under that title). The 1–2 cm backing is in Cole 2010 (opened), and it describes **Tell el-Dab'a**: "layer was about 1-2 cm" (Q3). The Theran figure in Shin et al. (opened) is lime "roughly 1 cm thick" over mud and straw (Q4; see A5). | C for Thera (Egypt, mainland) | Do not use #44 for Thera. Use the Theran figure in A5. |
| D4 | **Drawing conventions graded A** | T6#31: Kea's rock order is B; the full veining sequence is Tell el-Dab'a's (C, correction 6). T6#32, #34: shaven heads and skin tones are B | #58: skin colours, blue scalps, stacked terrain, rocks in red, yellow and blue-grey with black veining and **no white highlights**, all graded **A**, cited to Morgan 2018 | Morgan 2018 (opened) is about Kea and Tell el-Dab'a. It supports one point for Thera: impasto white, "used for highlights on the rock" at Kea (Q5), is "seen in Cretan painting, but not in Theran" (Q6). The veining order is given for Tell el-Dab'a (Q7). Skin and scalp colours are not in this paper. Anything shown in a painting is B at most (law 2). | B (Theran conventions); C (Tell el-Dab'a order) | Adopt only "no impasto white highlights on Theran rocks" (B, Morgan 2018, Q6). Keep correction 6. |
| D5 | **Which mollusc gave the purple** | T6#20: murex purple; species not stated | #49, #50: *Bolinus brandaris*, applied a secco as tempera | Sotiropoulou et al. 2021 (opened, *Heritage* 4) say the Bronze Age Aegean purple came "principally from the M. trunculus" (Q8). Sotiropoulou 2005 (opened) said the composition "pourrait indiquer" (could indicate) *B. brandaris* (Q9, Q10). Neon cites both papers but keeps the older, tentative reading. On the technique, 2005 says the purple details were "probably" applied in tempera (Q20, in §3), and that the binder was not found. | A (analysis); species B | Record the species as "principally *Hexaplex trunculus* (Sotiropoulou et al. 2021); *Bolinus brandaris* possible (2005)". Record the technique as "probably tempera; binder not identified". |

## 3. What it adds

Only what an order could build from, or what corrects the record. Grades as §3 of the standard.

| # | Addition | Source (opened) | Grade | Use |
|---|---|---|---|---|
| A1 | **Seven curve shapes fit the outlines of the Xeste 3 paintings** (#52): one Archimedes' spiral, k = 0.1693 cm; four hyperbolae, (14.24, 20.12), (7.86, 17.63), (4.11, 6.29), (2.09, 2.52) cm; two ellipses, (4.64, 6.03) and (3.08, 4.93) cm. Spiral friezes fit k = 1.393, 0.6263 and 0.2256 cm. There are radial divisions of 48, 32 and 24. The mean error is 0.3 mm. | Fragoulis, Skembris, Papaodysseus et al., *Centaurus* 47 (2005) 316–340 (the PDF at Neon's address): "there are seven geometric archetypes" (Q11); "A linear spiral with primary parameter k = 0.1693 cm" (Q12); "(4.64 cm, 6.03 cm)" (Q13); "exceptionally low average error of 3" ×10⁻⁴ m (Q14). The paintings are the third-floor and second-floor paintings of Xeste 3. | A for the measured shapes of Theran lines; **B** for "stencils were used" (the authors' inference; Morgan 2018 n. 8 has templates only as "perhaps") | Order 020: the curves can draw spirals and outlines of Xeste 3 motifs, each tagged A1. Neon's Section 7 names this as a different paper (§4). |
| A2 | **The two purple lumps from Akrotiri** (#49). AKR-10891, about 20 cm³, was found in Complex Delta, room 12, beside a triton shell and a pithos of about 8 kg of yellow ochre. AKR-10882 came from pillar shaft 53a, west of Xeste 3. HPLC: DBI 71.5% and 65.5%, MBI 20.0% and 26.9%, DBIR 7.0% and 3.8%. Purple was used for crocus petals, a necklace and garments in Xeste 3, and for a rosette petal at Raos. | Sotiropoulou et al. 2021, *Heritage* 4: "with a volume of about 20 cm" (Q15); "Akrotiri, Thera, in Complex D, room 12" (Q16); "the petals of the crocus flowers, a necklace" (Q17); the Raos sample is "a rosette purple detail" (Q18); the ochre "weighed about 8 kg and was probably stored" in a pithos (Q19). Table 1 gives the percentages. | A (analysis of LC I material) | Order 020: purple only on crocus petals, a necklace, garment details and rosettes (A2). Order 013: a store of pigments in Delta 12. Neon's "crocus petals at Raos" is wrong: it was a rosette. |
| A3 | **How the purple was applied** (#50): a purple powder from Bronos 2 matches the paint; the details were probably tempera | Sotiropoulou 2005, *Preistoria Alpina* 40: "seraient vraisemblablement appliqués avec la technique de détrempe" (Q20). The binder was not found. Neon's "5,300 ppm Br" was not found in this paper. | A (find); B (technique) | A rendering note only. |
| A4 | **The Potnia panel, Xeste 3, Room 3a** (#28): 3.22 × 2.30 m; outlined as 4,147 regions, including 156 gaps | Shin et al. 2012, *ACM JOCCH* 5(3): "The painting (3.22 × 2.30 meters)" (Q21); "with 4,147 fragments, including" 156 gaps (Q22). It places the panel "on the second floor of the building" (Q23); Neon says "first floor", by the other way of counting storeys. Neon's 3,991 original fragments is its own subtraction. | A | Order 020: the size of the Potnia wall. Say "the upper storey" to avoid the floor-count clash. |
| A5 | **Theran wall plaster** (#43): mud and straw, then lime about 1 cm thick, then a final thin layer of fine plaster | Shin et al. 2012, after Doumas 1992: "then by a layer of lime plaster roughly 1 cm thick" (Q4) | A (second-hand: Shin citing Doumas) | Order 020: the depth of a wall's finish. |
| A6 | **Figure scale and layout aids** (#17, #51). Miniature figures are 6–9 cm. Strings divided the B1 walls into three zones; in B6, strings were used only for the upper bands. None of these aids is evident in the Miniature Frieze. | Morgan 2018: "figures range from 6–9cm" (Q24); "none of which is evident in the miniature paintings of the West House" (Q25). Vakirtzi et al.: in Room 6 "the painter applied string imprints only on the upper" part (Q26). | A (sizes measured on finds); B (method) | Order 020: the scale of the frieze figures; a three-zone layout for B1. |
| A7 | **House of the Ladies, Room 1** (#37). The paintings are in Room 1 of an upper storey. The papyri are on the north, west and south walls of the west part, and the women in the east part. | Debbo 2000 (thesis; mis-cited by Neon): "frescoes that gave this building its name are located in Room 1 of the" second storey (Q27). Doumas 2016 counts it as "of the third storey, dimly lit" (Q28). Neon's room size (2.50/2.36 × 2.20 m, preserved to 1.90 m) was not found in either. | A | Fills the gap under T6#58. Order 020: which walls carry which subject. |
| A8 | **West House Room 4** (#21, #22). There were eight painted ikria. Pairs survive from the north and south walls, the north pair with large losses. The window jambs carried painted windows with a veined-marble vase of lilies. | Wachsmann 1998, the caption of Fig. 6.15, as its OCR text reads: "Otre of the eight pnirrted ikria iir" (= "One of the eight painted ikria in", Room 4) (Q29). Doumas 2016: "Wall-painting with a pair of ‘ikria’, from the north wall" (Q30); "marble flower vase with lilies" (Q31). Neon's "5 lilies" (#23) and "1.55–1.67 m above the floor" (#20) rest on Cambridge chapters that would not open. | A (layout); B (what the ikria were) | Order 020: Room 4's programme. |
| A9 | **West House rooms** (#6). Room 3 is 33.90 m², with a central column; Room 4b is a 1.30 × 1.95 m sanitary installation. | Doumas 2016: "The main room 3 has a central column because of its size (33.90" m² (Q32); "sanitary installation (1.30 × 1.95 m.)" (Q33) | A | Order 013 (with lane T2). |
| A10 | **Xeste 3 and Xeste 4** (#24, #38). Xeste 3 stands on a plot of 283 m² at about 19.50 m. Xeste 4 stands on about 367 m², over 30 m long. Its staircase was painted with a procession of almost life-size men. | Doumas 2016: "on a plot of 283 sq. m. at an elevation of approximately 19.50 m" (Q34) (corrected 2026-12-19 after Astra 6.3's re-check); "It stands on a plot of some 367 square" metres (Q35); "a procession of almost life-size male figures, ascending the" steps (Q36). He says Xeste 4 "probably exceeded three storeys" (Q37); Neon says three. | A | Order 013. |
| A11 | **Stone and imported vessels** (#57): a monolithic andesite pithos 1.30 m high, an imported veined-marble chalice, a brownish-red stone conical rhyton, an Egyptian alabaster amphoriskos, ostrich-egg rhyta | Doumas 2016: "huge monolithic pithos (h. 1.30 m.) carved in andesitic lava" (Q38); "Imported ‘communion chalice’ of veined marble." (Q39); "Conical rhyton with curved walls, of brownish-red stone, possibly from Crete." (Q40). Neon's "Syrian stone tripod mortar" and gypsum vases were not found: Doumas names a Canaanite jar from Syria. | A | Order 013 and later object work. It partly fills the adopted check's "stone vessels" gap. |
| A12 | **Horns and antlers under the pumice** (#42): sheep or goat, and red deer | Masseti 2008: "A huge pile of hundreds of pairs of horns and antlers was also found" (Q41), identified by A. Devetzi (personal communication). Masseti calls the B1 "antelopes" (Q42) East African gazelles, *"Nanger granti (Brook 1872)"* (Q43), not *Oryx beisa* as Neon says. Cattle, lions and griffins are not in this paper. | A [verify] (horns, second-hand); B (painted gazelle) | For lane T3 / order 016. Do not use *Oryx beisa*. |
| A13 | **The final paintings took about fifty years** (#3) | Cole 2010, an undergraduate journal: "Gates estimates that the Akrotiri wall paintings were done over a span" of about fifty years (Q44) | C (second-hand estimate) | None now. At 1628 BCE the final-phase paintings are standing on the high chronology (§7, #1–#3). |
| A14 | **Commons files of the B1 paintings** (#61). The Boxer photograph by Gleb Simonov is under a Public Domain Mark, not CC0; the Antelopes photograph is CC0. Neither page fetched shows the Greek antiquities disclaimer. On Commons, the disclaimer's reach abroad is one editor's view. | Commons file pages: "Creative Commons Public Domain Mark 1.0" (Q46); "Creative Commons CC0 1.0 Universal Public Domain Dedication" (Q47). Village pump, Oct. 2023: "it may not be enforceable outside of Greece" (Q48). | n/a (rights) | None: D6 keeps photographs out of the repository whatever their licence. |

Neon's dating row #1 is also confirmed in Doumas 2016, which heads the heyday "(Late Cycladic I period: c. 1650-1615 BC)" (Q45). The Spring Fresco's place in Athens (#33) is confirmed there too (Q49).

## 4. Sources check

**Fetch results.** All 66 "Works cited" addresses were fetched once. First pass: 36 returned HTTP 200, 29 returned 403, and one timed out. Of the 200s, 10 were bot-check or challenge pages, not the work: 10 and 54 (Aegeus Society), 17, 36 and 51 (OpenEdition), 32 (Scribd), 34 (FU Berlin), 35 (Masaryk University), 64 and 65 (Heidelberg). Two were Cambridge landing pages behind a paywall. Eight PDFs came back truncated after 60 s; seven were complete at the second or third try. 61 (Sidestone) was still truncated at the third, resumed try. The Building Beta PDF (15) timed out twice, then returned 503 on a third and a fourth try. The dokumen.pub copies (16, 20, 39, 43, 44, 53) returned 403, then timed out.

| Outcome | Sources (Works cited numbers) |
|---|---|
| **Opened, and it is the work cited** | 1 Doumas, *Prehistoric Thera* (Latsis Foundation; © 2016, not 2017); 5 Cole 2010, *Pursuit* 1 (an undergraduate journal; Section 7 does not list it); 7 Shin et al. 2012; 9 Sotiropoulou 2005; 13 Commons village pump; 18 Højen Sørensen et al. (not cited by any claim); 23 Sotiropoulou et al. 2021, *Heritage* 4; 25 Commons, "Young boxers"; 28 Morgan 2018; 37 Mylona, archaeology.wiki; 41 Wachsmann 1998 (scanned, poor OCR); 46 Masseti 2008; 55 and 56 Commons file pages; 59 Wiener, White Slip; 62 Bietak et al., Tell el-Dab'a report; 63 Nugent 2014; 6 Popular Archaeology (a popular page) |
| **Opened, but not what Neon says it is** | 4 is Fragoulis, Skembris, Papaodysseus et al., "Origins and application of geometry in the Thera prehistoric civilization ca. 1650 BC", *Centaurus* 47 (2005) 316–340; Section 7 #27 calls it Papaodysseus et al., "Determination of the Method of Construction of 1650 B.C. Wall Paintings", *IEEE TPAMI*. 27 is N. J. Debbo, "The role of the women in the frescoes from Akrotiri", MA thesis, Queen's University, Kingston, 2000; Section 7 #50 calls it M. Young, "The Wall Paintings of Xeste 3 and the House of the Ladies", Concordia University. |
| **Opened; not a source under the prompt's rules** | 24 and 57 Wikipedia; 52 pointurier.org (a travel site); 6 Popular Archaeology. No claim cites them. |
| **Landing page only (paywalled); the work identified, content not checked** | 2 Poursat, "Aegean Wall Painting", ch. 21 of *The Art and Archaeology of the Aegean Bronze Age* (CUP 2022), pp. 169–194, DOI 10.1017/9781108630672.022; 40 "Moving toward life", in *Minoan Zoomorphic Culture* (CUP), pp. 310–371, DOI 10.1017/9781009452045.007 |
| **Refused; the work identified through Crossref or OpenAlex, content not checked** | 8 is **Tsairis, Palamara, Zacharias & Cosmopoulos 2017, "A non-destructive technological study of three fresco fragments from Iklaina, Pylos, Greece"**, *STAR* 3:418–427: a Mycenaean mainland site, cited by Neon (#47) for Akrotiri; 3 Sotiropoulou et al. 2012, *Archaeol. Anthropol. Sci.* 4:263–275 (Springer bot page, ResearchGate 403); 19 Vakirtzi, Georma & Karnava, *Światowit* 56 (2017):75–88, DOI 10.5604/01.3001.0012.8471 (CEJSH 403; **opened instead from the journal's own file server**); 21 Papaodysseus et al., "Geometric templates…", *Antiquity* **82 (2008) 401–408**, not 80 (2006) 402–415; 31 Mylona 2014, *J. Biol. Res.-Thessaloniki* 21, DOI 10.1186/2241-5793-21-2 (Springer bot page); 33 Höflmayer, *Radiocarbon* **54 (2012)** 435–448, not 2014; 35 Strasser, *JMA* **23 (2010)** 3–26, not 2001; 38 Panagiotakopulu et al. 1997, *Antiquity* 71:420–429 (a silk cocoon, cited for the Flotilla's size); 30 Urbani & Youlatos 2022, "Minoan Monkeys", in *World Archaeoprimatology* (CUP), pp. 225–280; 51 Devolder, "Minoan Master Builders? A Diachronic Study of Mudbrick Architecture in the Bronze Age Palace at Malia (Crete)", *BCH* (2019; Neon: 2018, "Earthen architecture in Neopalatial Crete") |
| **Could not check** | 10 and 54 Profi 1977 (Aegeus Society security check; the adopted check read it); 11 Perdikatsis slides; 12 Vrettos et al.; 14 Markellou; 15 Georma, Building Beta (timeouts, 503); 16 Palyvou 2005; 17, 36 Palyvou 2012 (OpenEdition challenge); 20 Morgan 2020; 22 Papaodysseus 2024; 26 Papageorgiou; 29 Sarpaki 2019; 32 Warren 1979 (Scribd); 34 Dawson & Nikolakopoulou; 39 Forsyth, *Atlantis*; 42 Younger 2016 (KU 403; opened in the re-check through the author's repository (corrected 2026-12-19 after Astra 6.3's re-check)); 43 Vlachopoulos 2016; 44 *Kavousi IIC*; 45 Portsmouth tourism volume; 47 Brysbaert 2008 (not found in Crossref under that title); 48, 49, 50, 58, 60, 66 ResearchGate; 53 Forsyth 1997; 61 Sidestone (truncated); 64, 65 Heidelberg |

**Problems found:**
- **Works described as what they are not:** 4, 8 and 27 above.
- **A source cited for a claim it cannot hold:**
  - #15 cites a paper on a silk cocoon for the Flotilla's size.
  - #32 cites *Kavousi IIC*, a Late Minoan IIIC site report from Crete, for a bed in Delta 2.
  - #19 cites a book on the Atlantis myth for a painting's size.
  - #39 cites a tourism-marketing volume for the Xeste 4 paintings.

  None of these opened.
- **Wrong bibliographic details:**
  - #19 Vakirtzi is cited as *Fasciculi Archaeologiae Historicae* 31 (2018), with one author. It is *Światowit* 56, with three authors.
  - Antiquity 2006 (in fact 2008); Höflmayer 2014 (2012); Strasser 2001 (2010); Devolder 2018 (2019).
- **Footnote numbers that do not match the row's address.** #5 ends "15" with Georma's address; #58 ends "2" (Poursat) but gives Morgan's address; #54 ends "811" but gives Devolder's address.
- **Copies on third-party hosts:** dokumen.pub (16, 20, 39, 43, 44, 53), Scribd (32), ancientportsantiques.com (41), the Aegeus Society (10, 54). The project should cite the published editions.
- **Not a source under the prompt's rules:** an undergraduate journal (5), a popular page (6), a travel site (52), Wikipedia (24, 57), a tourism-marketing book (45).

**Fabrication: none found.** Every cited work exists. Every number checked in an opened source matches it, except:
- #42 *Oryx beisa*: Masseti says gazelles.
- #49 and #50: the species (D5).
- #49: "crocus petals" at Raos; it was a rosette.
- #11: the fish species are not on the cited page.
- #57: the "Syrian stone tripod mortar" was not found.
- #50: "5,300 ppm Br" was not found.

**Grades.** Neon gives A to rows that are paintings or come from elsewhere:
- #58 (conventions shown in paintings): B at most (law 2).
- #44 (Tell el-Dab'a and mainland plaster): C (D26).
- #16 and #11 are graded B, correctly as depicted.
- #9, #10, #13, #18 and #23 describe paintings and are graded A. That is right for the find and its place, but not for what the painting shows.

**Chronology labels.** Every row gives LC I / LM IA and both high and low ranges, but the ranges vary between rows. The low range is c. 1600–1560 (#2, #9), c. 1550–1490 (#10, #14, #16) or c. 1600–1500 (others). Neither range names a calibration curve or source except #1 (Doumas, high).

## 5. The report against its prompt

- **Which prompt.** It answers `prompts/T6-art-colour.md` as it stands: topics A–F, assumptions T6-1 to T6-6, and the seven-section format. It covers every topic and every assumption. It has no "Delivery" line; the T6 prompt was written before D35 and asks for none. The opening paragraph and Section 1 name the moment as LC I, c. 1650–1600 BCE (high) or 1600–1500 (low). The prompt asked for c. 1650 BCE ± 100–150 years.
- **Sections present.** Section 1 has 12 bullets, the limit. Section 2 is one table. Section 3 is the numbers table. Section 4 answers all six assumptions: four confirmed, two partly. Section 5 has five debates and Section 6 four marked suggestions. Section 7 lists 51 sources, followed by "Works cited" with 66 addresses. It is complete and is not cut off.
- **Counted.** Section 2 has **61 numbered claims (1–61), one row each, none missing or repeated.** No claim is repeated on a second row for a second source, though the prompt allows it. Section 3 has 53 rows of numbers. The work order's count of 118 lines beginning with "|" is reproduced: 63 in Section 2 (61 rows, header, rule), 55 in Section 3 (53 rows, header, rule). The first report had 99 claims.
- **§7 of this file has 61 lines**, one for each numbered claim. Counts: 61 claims, 61 lines.
- **Thin parts:**
  - Topic C gives no measured colour.
  - Fading and restoration are left out.
  - Topic D gives few shapes and no colours of pottery.
  - Topic F leans on two ResearchGate studies that would not open.

## 6. Coverage

**Checked against a source opened in this run** (Neon claim numbers):

| Result | Claims |
|---|---|
| Confirmed | 1, 6, 17, 21, 24, 26 (the room's size and its four male figures, Younger 2016, p. 436, in the re-check (corrected 2026-12-19 after Astra 6.3's re-check)), 28 (size and counts; Neon's floor count differs in name), 38 (plot, length, procession; "three-storeyed" is Doumas's "probably exceeded three"), 43, 52 |
| Partly | 3 (the estimate is there; the earthquake framing is not); 22 (pairs N and S; the vase is on the window jambs); 35 (2.75 × 0.94 and 2.75 × 2 m confirmed; the room plan not found); 37 (layout confirmed; the room size not found); 42 (horns and antlers confirmed second-hand; the species contradicted); 44 (1–2 cm is Tell el-Dab'a's); 49 (numbers, volume and findspot confirmed; Raos was a rosette; species contradicted); 50 (Bronos 2 and tempera "probably" confirmed; 5,300 ppm not found; species tentative); 51 (strings in B1 and freehand miniatures confirmed); 55 (kymbe with swallows, lily pithos, imported ovoid rhyta confirmed; the rest not searched); 57; 58 (only the absence of white highlights); 61 |
| Not supported by the cited source | 11 |

**Compared with the adopted check, not re-opened:** 4, 5, 8, 25, 29, 30, 33, 34 (except the north wall), 41 (absence), 45, 46 (riebeckite), 47 (the spirals), 54, 56, 59.

**Could not check:**
- 2, 9, 13, 18, 23, 27 (Poursat, CUP, paywalled);
- 7 (Strasser; proof-of-work page; the 4 × 4 m room agrees with T6#54);
- 10, 14, 16 (Warren 1979, Scribd);
- 12 (Mylona 2014; Springer bot page, ResearchGate 403);
- 15 (a silk-cocoon paper, ResearchGate);
- 19 (Forsyth, dokumen.pub);
- 20 (CUP, paywalled);
- 31, 36 (Palyvou 2005, dokumen.pub);
- 32 (*Kavousi IIC*, dokumen.pub);
- 34's north wall and 4, 5, 29 as Georma states them (Building Beta PDF: timeouts and 503);
- 39 (Portsmouth volume; Doumas confirms only that the staircase paintings are being conserved);
- 40 (Sarpaki 2019, ResearchGate; a T3 matter);
- 41's species (Urbani & Youlatos, ResearchGate);
- 46's layer thickness, 10–100 µm (Perdikatsis slides, ResearchGate);
- 48 (Sotiropoulou et al. 2012, Springer and ResearchGate; only the 8 kg ochre in Delta 12 is confirmed, through the 2021 paper);
- 53 (*Antiquity*, ResearchGate);
- 54's Munsell values (Devolder, OpenEdition challenge);
- 56's White Slip bowl (Höflmayer, ResearchGate);
- 60 (Vrettos et al., ResearchGate; the text of JMD 126463/2011 was searched for once and not found).

**Not done:** the Building Beta PDF did not open in four tries, so D2 is unresolved. Doumas 1992 and Televantou 1994, where the painting sizes are first published, were not sought.

**Quotations:**

Q1 | Vakirtzi, Georma & Karnava 2017 | p. 80, Fig. 1 caption | "Room 1, South Wall (height: 2.75 m, width: 0.94 m.; after Doumas 1992"
Q2 | Vakirtzi, Georma & Karnava 2017 | p. 81, Fig. 2 caption | "Room 1, West Wall (height: 2.75 m, width: 2 m"
Q3 | Cole 2010 | PDF p. 10 | "layer was about 1-2 cm"
Q4 | Shin et al. 2012 | p. 10:3 | "then by a layer of lime plaster roughly 1 cm thick"
Q5 | Morgan 2018 | PDF p. 7 | "used for highlights on the rock"
Q6 | Morgan 2018 | PDF p. 7 | "seen in Cretan painting, but not in Theran"
Q7 | Morgan 2018 | PDF p. 6 | "order: blue, pink, red and ochre, white, red or black veining and black delineation"
Q8 | Sotiropoulou et al. 2021 | §4.1 | "The extraction of the Bronze Age Aegean purple principally from the M. trunculus"
Q9 | Sotiropoulou 2005 | p. 172 | "pourrait indiquer l’espèce"
Q10 | Sotiropoulou 2005 | p. 172 | "Bolinus brandaris comme source de la pourpre"
Q11 | Fragoulis et al. 2005 | p. 333 | "there are seven geometric archetypes"
Q12 | Fragoulis et al. 2005 | p. 333 | "A linear spiral with primary parameter k = 0.1693 cm"
Q13 | Fragoulis et al. 2005 | p. 335 | "(4.64 cm, 6.03 cm)"
Q14 | Fragoulis et al. 2005 | p. 336 | "exceptionally low average error of 3"
Q15 | Sotiropoulou et al. 2021 | §3.1 | "with a volume of about 20 cm"
Q16 | Sotiropoulou et al. 2021 | §2.1.1 | "Akrotiri, Thera, in Complex D, room 12"
Q17 | Sotiropoulou et al. 2021 | §4.3 | "the petals of the crocus flowers, a necklace"
Q18 | Sotiropoulou et al. 2021 | §2.1.2 | "A microsample taken from a rosette purple detail on a wall-painting fragment"
Q19 | Sotiropoulou et al. 2021 | §3.1 | "which weighed about 8 kg and was probably stored"
Q20 | Sotiropoulou 2005 | p. 174, n. 7 | "seraient vraisemblablement appliqués avec la technique de détrempe"
Q21 | Shin et al. 2012 | p. 10:4, Fig. 1 caption | "The painting (3.22 × 2.30 meters)"
Q22 | Shin et al. 2012 | p. 10:4, Fig. 1 caption | "with 4,147 fragments, including"
Q23 | Shin et al. 2012 | p. 10:4 | "on the second floor of the building"
Q24 | Morgan 2018 | PDF p. 2, n. 7 | "figures range from 6–9cm"
Q25 | Morgan 2018 | PDF p. 2, n. 8 | "none of which is evident in the miniature paintings of the West House"
Q26 | Vakirtzi, Georma & Karnava 2017 | p. 79 | "the painter applied string imprints only on the upper"
Q27 | Debbo 2000 | PDF p. 42 | "frescoes that gave this building its name are located in Room 1 of the"
Q28 | Doumas 2016 | PDF p. 152 | "of the third storey, dimly lit"
Q29 | Wachsmann 1998 | Fig. 6.15 caption (OCR layer) | "Otre of the eight pnirrted ikria iir" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q30 | Doumas 2016 | PDF p. 259, caption | "Wall-painting with a pair of ‘ikria’, from the north wall"
Q31 | Doumas 2016 | PDF p. 259 | "marble flower vase with lilies"
Q32 | Doumas 2016 | PDF p. 45 | "The main room 3 has a central column because of its size (33.90"
Q33 | Doumas 2016 | PDF p. 49 | "sanitary installation (1.30 × 1.95 m.)"
Q34 | Doumas 2016 | PDF p. 35 | "on a plot of 283 sq. m. at an elevation of approximately 19.50 m" (corrected 2026-12-19 after Astra 6.3's re-check)
Q35 | Doumas 2016 | PDF p. 43 | "It stands on a plot of some 367 square"
Q36 | Doumas 2016 | PDF p. 43 | "a procession of almost life-size male figures, ascending the"
Q37 | Doumas 2016 | PDF p. 43 | "probably exceeded three storeys"
Q38 | Doumas 2016 | PDF p. 64, caption | "huge monolithic pithos (h. 1.30 m.) carved in andesitic lava"
Q39 | Doumas 2016 | PDF p. 256, caption | "Imported ‘communion chalice’ of veined marble."
Q40 | Doumas 2016 | PDF p. 202, caption | "Conical rhyton with curved walls, of brownish-red stone, possibly from Crete."
Q41 | Masseti 2008 | PDF p. 5 | "A huge pile of hundreds of pairs of horns and antlers was also found"
Q42 | Masseti 2008 | PDF p. 6 | "paintings of building Beta (room Beta 1) at Akrotiri (Thera)"
Q43 | Masseti 2008 | PDF p. 6 | "Nanger granti (Brook 1872)"
Q44 | Cole 2010 | PDF p. 7 | "Gates estimates that the Akrotiri wall paintings were done over a span"
Q45 | Doumas 2016 | PDF p. 31 | "(Late Cycladic I period: c. 1650-1615 BC)"
Q46 | Commons, File:Akrotiri Boxer Fresco.jpg | Licensing | "Creative Commons Public Domain Mark 1.0"
Q47 | Commons, File:Akrotiri Antelopes fresco.jpg | Licensing | "Creative Commons CC0 1.0 Universal Public Domain Dedication"
Q48 | Commons, Village pump/Copyright/Archive/2023/10 | Greek antiquities disclaimer thread | "it may not be enforceable outside of Greece"
Q49 | Doumas 2016 | PDF p. 257 | "exhibited the famous ‘Fresco of the Lilies’ or ‘Spring Fresco’"

## 7. Every row

One line for each of Neon's 61 numbered claims. "1628" marks a row read again at the world's year (D36).

| # | Adopted row(s) | Verdict | Note |
|---|---|---|---|
| 1 | T6#97 | agrees | LC I c. 1650–1615 / 1650–1600, high (Doumas, Q45). 1628: inside LC I on both. |
| 2 | T6#97 | cannot be checked | Low range c. 1600–1560 (Poursat, paywalled). 1628: on the low chronology the final phase had not begun; the world uses the high (D36). |
| 3 | — | adds | About fifty years of painting (Cole 2010 citing Gates; C). 1628: the final-phase paintings stand on the high chronology. |
| 4 | T6#50 | agrees | Earlier red band, 2 cm, under B1. |
| 5 | T6#66 | agrees | B6 Monkeys over an earlier layer, final phase. |
| 6 | — | adds | West House Room 3, 33.90 m²; Room 4b, 1.30 × 1.95 m (A9). |
| 7 | T6#54 | cannot be checked | 4 × 4 m agrees; the ceiling under 3 m and the Flotilla at ~4 m × 44 cm not checked (Strasser would not open). |
| 8 | T6#54, #55 | agrees | Eye level about 1.50 m. |
| 9 | T6#55 | cannot be checked | Fisherman 1.22 m (Poursat, paywalled). |
| 10 | T6#55 | cannot be checked | Corner positions (Warren, Scribd). |
| 11 | T6#55 | cannot be checked | The cited page was opened and does not name the fish. Not supported. |
| 12 | — | cannot be checked | Fish bones in West House jars (Mylona 2014 would not open). A T3 matter. |
| 13 | T6#56 | cannot be checked | Frieze ~16 m, 21–43 cm high (Poursat, paywalled). |
| 14 | T6#56 | cannot be checked | 7.50 of 11.86 m preserved (Warren, Scribd). |
| 15 | T6#56 | cannot be checked | 0.43 × 3.90 m, cited to a silk-cocoon paper. |
| 16 | — | cannot be checked | 14 ships and crew counts (Warren, Scribd). Depicted: B. (Astra 6.3 re-check 2026-12-19: newly reported in Warren 1979; rests on an unlawful copy (Scribd), awaits a library copy) |
| 17 | gap under T6 "Sizes" | adds | Miniature figures 6–9 cm (Morgan, Q24; A6). |
| 18 | T6#32, #57 | cannot be checked | The "Priestess" on the 4/5 door jamb (Poursat, paywalled). |
| 19 | — | cannot be checked | 150 × 35 cm, from a book on Atlantis that would not open. |
| 20 | — | cannot be checked | Ikria 1.55–1.67 m above the floor (CUP, paywalled). |
| 21 | — | adds | Eight ikria in Room 4 (Wachsmann, Q29; A8). |
| 22 | — | adds | Pairs on the N and S walls; a veined-marble vase of lilies (Doumas, Q30, Q31; A8). |
| 23 | — | cannot be checked | Five lilies per vase (CUP, paywalled). Doumas gives no count. |
| 24 | T6#60 | adds | Xeste 3 plot 283 m², ~19.50 m (Doumas, Q34; A10). |
| 25 | T6#61 | agrees | Ground-floor programme as in T6#61. The antechamber goat and bull were not checked (Papageorgiou would not open). |
| 26 | T6#61 | adds | Room 3b about 2 × 4.25 m and its four males (two boys with gold vessels, a man with a hydria, a youth with blue cloth) confirmed in Younger 2016, p. 436 (KU ScholarWorks, the author's repository). The size is the room's, not the painting's: Neon's A fits the room; the figures are B (corrected 2026-12-19 after Astra 6.3's re-check). |
| 27 | T6#61 | cannot be checked | Saffron Gatherers 2.44 m high (Poursat, paywalled). |
| 28 | T6#61 | adds | Potnia panel 3.22 × 2.30 m; 4,147 regions with 156 gaps (Shin, Q21–Q23; A4). |
| 29 | T6#61 | agrees | Room 2 monkeys (Georma, as in T6#61); a monkey offers to the Potnia (Shin). |
| 30 | T6#21, #62, #95 | agrees | Second-floor spirals; Room 9 relief lozenges with rosettes (source would not open; compared only). |
| 31 | T6#46 | cannot be checked | Delta 2 2.10 × 2.50 m, painting 2.50 m high (Palyvou 2005 would not open). (Astra 6.3 re-check 2026-12-19: newly reported in Palyvou 2005, Table 1; rests on an unlawful copy (dokumen.pub), awaits a library copy) |
| 32 | — | cannot be checked | A bed cast 1.60 × 0.68 m, cited to *Kavousi IIC* (a Cretan LM IIIC report). |
| 33 | T6#46 | agrees | Spring Fresco in Athens (also Doumas, Q49). |
| 34 | T6#48, #49 | contradicts | Agrees on Beta; "north wall" for the Antelopes against T6#49 (D2; Georma would not open). |
| 35 | T6#47 | contradicts | Boxing Boys 2.75 m high against 1.95 m (D1; Vakirtzi, Q1, Q2). Room plan not found. |
| 36 | T6#58 | cannot be checked | Monkeys restored 2.70 m; Ladies 2.10 m (Palyvou 2005 would not open). (Astra 6.3 re-check 2026-12-19: newly reported in Palyvou 2005, Table 1; rests on an unlawful copy (dokumen.pub), awaits a library copy) |
| 37 | T6#58 | adds | House of the Ladies Room 1, upper storey, papyri W half, women E half (Q27, Q28; A7). Size not found. |
| 38 | T6#64 | adds | Xeste 4 367 m², >30 m, staircase procession (Q35–Q37; A10). |
| 39 | T6#64 | cannot be checked | Red basket, ducks (Portsmouth volume would not open). Doumas: staircase paintings under conservation. |
| 40 | — | cannot be checked | Plants attested and not (Sarpaki 2019, ResearchGate). For lane T3. |
| 41 | T6#52 | agrees | No monkey bones in the Aegean. Vervet / baboon split not checked. |
| 42 | T6#49 | adds | Horns and antlers of sheep/goat and red deer (Q41; A12). *Oryx beisa* contradicted by its own source (gazelles, Q42, Q43). |
| 43 | T6#41 | adds | Theran plaster: lime ~1 cm over mud and straw (Shin, Q4; A5). |
| 44 | T6#41 | contradicts | Tell el-Dab'a backing figures graded A for Thera (D3; Q3). |
| 45 | T6#1–#6 | agrees | Profi 1977. Keep "probably" for the blacks (T6 correction 1). |
| 46 | T6#8 | agrees | Magnesio-riebeckite. The 10–100 µm layer and fresco reading not checked (slides on ResearchGate). |
| 47 | T6#10, #14 | agrees | Egyptian blue over riebeckite. The cited source is a study of Iklaina (§4). |
| 48 | T6#15, #43 | cannot be checked | Sotiropoulou et al. 2012 would not open. The 8 kg ochre in Delta 12 is confirmed through the 2021 paper (Q19). The Sifnos origin of the slate is not checked: keep T6#15's caution. |
| 49 | T6#20, #21 | adds | Purple composition, volume, findspot, uses (Q15–Q19; A2). Species contradicted (D5). |
| 50 | T6#20 | adds | Bronos 2 powder; tempera "probably" (Q20; A3). Species tentative (D5). 5,300 ppm not found. |
| 51 | T6#38, #39 | agrees | Strings in B1; none of the aids in the miniatures (Q25, Q26). |
| 52 | T6#39 | adds | Seven fitted curves, mean error 0.3 mm (Fragoulis et al., Q11–Q14; A1). |
| 53 | T6#39 | cannot be checked | Stroke lengths and errors (*Antiquity* 82, ResearchGate). |
| 54 | T6#91, Verdict | agrees | No measured colour for Akrotiri. The Malia Munsell values were not checked; grade C for Thera. |
| 55 | T6#67–#73 | adds | Kymbai, lily pithoi, imported rhyta (Doumas). The rest not searched. |
| 56 | T6#67 | agrees | Imports about 10–15%. The White Slip I bowl not checked (Höflmayer 2012, ResearchGate). 1628: no effect. |
| 57 | gap "stone vessels" | adds | Andesite pithos, marble chalice, stone rhyton (Q38–Q40; A11). "Syrian tripod mortar" not found. |
| 58 | T6#31, #32, #34 | contradicts | Paintings graded A; Tell el-Dab'a order as Theran (D4; Q5–Q7). |
| 59 | T6#75–#80, #85 | agrees | Permit and fee for commercial use; exemptions set by decision. |
| 60 | T6 gap "fee schedule" | cannot be checked | 20% of retail price for digital applications (Vrettos, ResearchGate; the JMD text not found). |
| 61 | T6#86–#88 | adds | Commons licences of two B1 photographs; partly wrong (Q46–Q48; A14). |

**Totals (61 lines):** agrees 16; adds 18; contradicts 4; cannot be checked 23; not attempted 0. (corrected 2026-12-19 after Astra 6.3's re-check)

## 8. What would change if adopted

Nothing is changed by this file. If Chad adopts it, the integrator would make these edits.

1. **`docs/research/verification/T6.md`, row #47 and the colour/size record that orders 013 and 020 build from.** Add the 2.75 m height of the B1 painted walls (Boxing Boys, south; Antelopes, west, 2.75 × 2 m), after Vakirtzi et al. 2017. Keep 1.95 × 0.94 m as the displayed panel. Mark the reason for the difference as an inference. (D1; A.)
2. **The same record, under "The colour palette", for purple.** Use it only on crocus petals, a necklace, garment details and rosettes (Xeste 3, Raos). Name the source "principally *Hexaplex trunculus*; *Bolinus brandaris* possible". Give the technique as "probably tempera, binder not identified". (D5, A2, A3; A/B.)
3. **Order 020's room data** (when it is written): add these, each with its §3 row:
   - Potnia wall 3.22 × 2.30 m (A4);
   - Theran plaster: lime about 1 cm over mud and straw, with a fine top layer (A5);
   - miniature figures 6–9 cm (A6);
   - eight ikria in West House Room 4 (A8);
   - House of the Ladies, Room 1: papyri in the west half, women in the east (A7);
   - the seven fitted curves as the drawing shapes for Xeste 3 spirals and outlines (A1; A for the measured lines, B for stencils).
4. **Order 013's building data** (when it is written): add these, each with its §3 row:
   - Xeste 3 plot 283 m² at about 19.50 m;
   - Xeste 4 plot about 367 m², over 30 m long, probably more than three storeys;
   - West House Room 3, 33.90 m², and Room 4b, 1.30 × 1.95 m;
   - the store of pigments in Complex Delta, room 12;
   - the 1.30 m andesite pithos in Cenotaph Square (A9–A11; A).
5. **`docs/HISTORICAL_STANDARD.md` §6, liberties A-L2, P-L1 and any colour liberty order 020 writes:** no change. The second report gives no measured colour for an Akrotiri painted surface, so every colour stays a liberty. Its only Munsell values are for mud plaster at Malia (unchecked; C).
6. **Rocks in paintings (order 020):** a rule, "no impasto white highlights on Theran rocks" (D4; B, Morgan 2018). The Tell el-Dab'a veining order stays C (correction 6 of the adopted check).
7. **For lane T3 / order 016:**
   - The Beta 1 animals are gazelles in Masseti 2008, not *Oryx beisa*.
   - Horns of sheep or goat and red deer antlers were found under the pumice (A12; second-hand).
   - Do not use Neon #11 (the Fisherman's fish species).
8. **Questions for a later lane:**
   - Doumas 1992, figs. 79 and 83: the size of the B1 walls.
   - Georma's Building Beta paper: whether the Antelopes reached the north wall (D2).
   - Sotiropoulou et al. 2012: the findspot and provenance of the riebeckite slate, and the ochre compositions.
   - The text of JMD 126463/2011: the 20% fee for digital applications.
   - Palyvou 2005: the sizes of Delta 2 and the restored heights.

## Astra 6.3's re-check (2026-12-19)

Astra 6.3's review (`.harness/notes/review-024-astra.md`) sampled 17 rows of this file (rows 1, 6, 11 and so on of each table in §§2, 3 and 7). It agreed with 13 and disagreed with 4 (§7 #16, #26, #31, #36). The ruling on those 4: 1 right (#26, now "adds") and 3 unlawful copy only (#16 rests on Warren 1979 on Scribd; #31 and #36 on Palyvou 2005 on dokumen.pub; no change until library copies are read). On its other findings for this file: Q34 had 15 words (right; trimmed to 14). The ruling also marked one copy of doubtful lawfulness this file relied on: Wachsmann 1998 on ancientportsantiques.com (Q29). The corrections above follow `adjudication-024.md`, kept outside git in the integrator's notes. The §7 totals are now: agrees 16; adds 18; contradicts 4; cannot be checked 23. The ruling was made by an AI agent; no archaeologist read it.

Nothing in this file was adopted. Every proposal above is for the project owner to accept or refuse; neither `T6.md`, the standard nor any decision was edited.
