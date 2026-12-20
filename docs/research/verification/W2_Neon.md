Comparison of the W2 report (`docs/research/neon/W2_Neon.md`, written by Gemini Neon Deep Research from the prompt `docs/research/prompts/W2-who-was-where.md`) with the adopted world clock (`docs/WORLD_CLOCK.md`) and its two checks (`verification/X1.md` and `verification/X1_Neon.md`), by a separate checking agent, "Verify: W2 report", on 2026-12-18, under work order 024 (D13, D89). **There is no first W2 report and no W2 check.** Lane X1 replaced lanes W1 and W2 (`docs/research/README.md`), and the clock was written from it. So this report is the only one written from the W2 prompt, on ground X1 covered with another prompt. Rows the clock or the X1 checks cover are compared; rows they do not cover get a full check (D89). The check was made by an AI agent (Claude Opus 5.5). No archaeologist or historian read it.

Method: the Neon report was read in full (with `grep -v 'data:image'`) and compared, row by row, with `WORLD_CLOCK.md`, decisions D15, D16 and D36, and the two X1 checks. Where a row meets the clock or an X1 row, it was compared, and its source was opened again only where the two differ. Where a row is not covered, its source was opened and the claim looked for in it. Every address in "Works cited" (102) was fetched once with `curl` (browser User-Agent; the 12 that timed out at 60 s were tried again at 300 s). Where a site refused, the work was identified through Crossref and OpenAlex (which gives the abstract), or through a copy Neon itself cites. One source outside the report was opened to test the year 1628: Herrmann, Manning, Morgan, Soldi and Schloen 2023, *Antiquity* 97:654–673, on Cambridge Core. Fetching archived copies of refused pages was not allowed in this session and was not tried again. PDFs were read with `pdftotext`; two scanned PDFs have no text layer, and one page of one was read by eye. Quotations are under 15 words and are listed at the end of §6; everything else is paraphrase. The prompt asks about c. 1650 BCE; the world opens in 1628 BCE (D36), so every row that depends on the year was read again at 1628 and is marked "(1628)".

## 1. Verdict

**On who ruled where, the W2 report agrees with the clock.** Read at 1628 BCE, its tables give the clock's world:
- **Thera and Crete.** LM IA / LC I under the high chronology. The eruption is 1606–1589 BCE at 68.3% (Manning 2022, IntCal20) or 1613–1602 BCE at 68.3% (Manning 2024 via Bruins & van der Plicht 2025). 1628 is before both.
- **The mainland.** LH I, 1700/1675–1635/1600 (high), the clock's own §2 range.
- **Egypt.** The 15th ("Hyksos") Dynasty at Avaris from c. 1640, and a Theban line at Thebes, which Neon calls the 16th and 17th Dynasties after Ryholt (X1n D4).
- **Hatti.** Hattusili I, 1650–1620 BCE (Middle Chronology), then Mursili I.
- **Babylon.** Ammi-saduqa, 1646–1626 BCE (Middle Chronology), as X1n A1.
- **The Sealand.** c. 1720–c. 1475, against the clock's c. 1720–c. 1480 (X1n A2).
- **Cyprus.** MC III to LC I, Urban Period I 1690/1650–1450.
- **Nubia.** Classic Kerma.
- **Avaris and Byblos.** Avaris about 250 ha; Byblos about 5 ha; no ruler of Byblos known for the window.

**It does not overturn D15, D16 or D36.** Three rows bear on what the world shows in 1628 (§2):
- **Alalakh VII** (D1). Neon, after Bietak 2007, has it destroyed "before c. 1628 BC" on the Middle Chronology. The clock lists Alalakh as a main centre in 1628. On the sources opened here, Alalakh VII may already be destroyed in 1628, or still stand for up to about twenty years (corrected 2026-12-19 after Astra 6.3's re-check).
- **Tel Kabri** (D2). The clock lists Kabri as a main centre of the southern Levant in 1628. Neon's radiocarbon source ends the palace's last phase at about 1700 BC, some 70 years before.
- **Ebla** (D3). Neon gives the destruction to Mursili I or Hattusili I. The clock's note C6 already records that the excavator now gives it to Pizikarra of Nineveh. Neon's own sources would not open.

**It is fuller than the X1 Neon report on the Levant, and adds useful matter for Avaris and Byblos.** It has 66 numbered claims (1–58, with 8 lettered rows) against 65 in the X1 Neon report and 91 in X1. 37 rows meet the clock or an X1 row; 29 are not covered and were given a full check here. The additions that matter (§3): Bietak's statement that ties between Byblos and Avaris were "largely interrupted" in the Hyksos Period (1628); the Avaris harbour basin and temple precinct; the find context of the Khyan lid (gap G1); and the late date of the Qatna paintings (gap G4).

**No made-up source was found.** Every work cited that could be identified exists. Its errors are of five kinds:
- **Two misdescribed results.** #3 gives a *terminus ante quem* range from post-eruption sites as the date of the Therasia olive and the eruption (D4). #20 places three objects in phase D/2 contexts; the site's own page says one came from an 18th Dynasty stratum and two from a modern water channel (D5).
- **Wrong numbers or wording.** #40 has 40 Khyan sealings at Edfu; Yale has 41. #32 gives Knapp's ProBA 1 as ending in 1450; his abstract has 1400. #24 says Alalakh fell in Hattusili's "second Syrian campaign"; Bietak says "in the second year of Hattushili I" (Q54). #48 has the Khyan lid "beneath a burnt stratum"; Höflmayer quotes Evans placing it in that stratum.
- **Wrong attribution.** #12 labels a table "Manning 2010"; it is Borgna and Levi's table, "based on Jones et al. 2014".
- **Citation errors.** Manning's *Radiocarbon* paper of 2024 is cited as 2022. Von Rüden's chapter of 2013 is given as 2014 and in another book. In the Sources list, three real works carry titles the model made up or that belong to another work (§4). Section 2 URLs carry fused footnote numbers.
- **Weak and third-party sources.** Eight Wikipedia pages, a travel site, a creationist journal and World History Encyclopedia are cited, and several copyrighted books are linked on third-party hosts (§4).

**Grades.** Neon gives grade A to second-hand or interpreted rows: #4 (Egyptian material, B at best for a date), #13, #20 (contexts wrong), #24a, #28, #39, #39a, #40 (the Edfu interpretation, which X1n D5 graded B) and #53 (not verified). Under §3 of the standard these are B at best.

### The world in 1628 BCE: the clock against the W2 report

| Region | Clock (D36, `WORLD_CLOCK.md` §4) | W2 report, read at 1628 BCE | Agree? |
|---|---|---|---|
| Thera | LC I, the living town; eruption 1613–1602 BC (68.3%), 1618–1584 (95.4%) | No Cyclades row. Eruption 1606–1589 (68.3%, Manning 2022) or 1612–1602 / 1613–1602 (Manning 2024, via Bruins). #3's 1616–1552 is not an eruption date (D4) | Yes; #3 aside |
| Crete | Neopalatial, LM IA; no rulers known | LM IA 1700/1675–1625/1600 (high); "Unnamed Minoan Neopalatial elites" | Yes |
| Mainland Greece | LH I, the Shaft Grave era; Mycenae, Grave Circle A | LH I 1700/1675–1635/1600 (high); Grave Circles B and A. If LH I ends in 1635, 1628 is early LH IIA; the clock's §2 has the same range | Yes |
| Egypt, north | Dynasty 15 at Avaris, 1640–1532 (UEE); twelve years old in 1628 | 15th Dynasty from c. 1640 (Bietak); Hornung et al.'s 13th Dynasty ends c. 1630; Shaw's Second Intermediate Period from c. 1650. No UEE | Yes on who; no on the scheme (D6) |
| Egypt, south | Dynasty 17 at Thebes, 1690–1548 (UEE); Ryholt's 16th Dynasty noted | "16th and 17th Dynasties & Abydos Dynasty". Ryholt's 16th Dynasty ruled "ca 1649–1582 BCE" (Bruins, Q12) | Same people, different labels (X1n D4) |
| Northern Levant | Yamhad / Alalakh VII, "destroyed in the later 17th century"; centres Aleppo, Alalakh | Alalakh VII destroyed "before c. 1628 BC" (Middle Chronology) or c. 1575/1564 (Low) | Partly: Alalakh VII may already be gone (D1) |
| Ebla | Note C6: the excavator gives the destruction to Pizikarra of Nineveh | Destroyed c. 1600 by Mursili I or Hattusili I | No (D3) |
| Byblos | MBA; ruler not established; about 5 ha | 18th-century rulers named (c. 1750–1710); none for c. 1650; about 5 ha; ties with Avaris largely interrupted from c. 1640 | Yes; Neon adds the break with Avaris (A1) |
| Southern Levant | MB II–III; Hazor, Tel Kabri, Ashkelon, Tell el-Ajjul | MB IIB–IIC; Hazor about 84 ha; Kabri's palace phase III ends c. 1700 (radiocarbon) or just before 1500 (Bietak) | No on Kabri (D2); yes otherwise |
| Cyprus | MC III to LC I, Urban Period I (1690/1650–1450) | The same, from Graziadio 2024; Knapp's ProBA 1 given wrongly | Yes |
| Anatolia | Hattusili I, late in his reign (c. 1650–1620, hMC) | Hattusili I 1650–1620 (Middle Chronology; Neon drops the "c.") | Yes |
| Mesopotamia | Ammisaduqa (1646–1626, hMC) | Ammi-saduqa 1646–1626 (#37) or 1647–1626 (#38) (Middle Chronology) | Yes |
| Sealand | c. 1720–c. 1480; king in 1628 not established | c. 1720–c. 1475; mid-dynasty kings named without years | Yes; end differs by five years |
| Nubia | Classic Kerma, c. 1750–1480 | Classic Kerma, 1750–1550 (Bonnet 1991) or 1750–1500 | Yes; end differs (as X1n D12) |

## 2. Where they disagree

Grades follow `HISTORICAL_STANDARD.md` §3. "Opened" means opened in this run. Quotations are numbered as in the list at the end of §6.

| # | Point | Clock (its source) | Neon (its source) | What the sources say | Grade | Proposal for Chad |
|---|---|---|---|---|---|---|
| D1 | **Alalakh VII in 1628** (1628) | §4, Northern Levant: "Yamhad / Alalakh VII. Destroyed in the later 17th century"; Alalakh a main centre (X1#51, #52). Note C6: the 1632–1610 range is Zincirli's alone | #24: the Yarim-Lim palace destroyed by Hattusili I "before c. 1628 BC" (Middle Chronology) or c. 1575/1564 (Low) (Bietak 2007). #24a: Boğazköy texts name Hattusili I (Oxford Reference: refused) | Bietak 2007 (opened, p. 271): the paintings date before the fall of the town "in the second year of Hattushili I" (Q54), "according to the Middle Chronology before c. 1628 BC" (Q1). Herrmann et al. 2023 (opened): after Zalbar, Hattusili "claimed to have destroyed Alalakh the following year" (Q2); Zincirli's destruction, which they link to Hattusili, "1632–1610 BC" at about 56.2% (Q3). **INFERENCE:** if Alalakh fell the year after Zincirli, its fall lies about 1631–1609 on that range; Herrmann makes the Zalba link conditional. So in 1628 Alalakh may be just destroyed or still standing (corrected 2026-12-19 after Astra 6.3's re-check) | B (historical chronology and radiocarbon; debated) | Say in §4: On Bietak's Middle Chronology Alalakh falls c. 1628 itself. On Herrmann et al.'s Zincirli dates (c. 1632–1610 BC at about 56%; wider c. 1662–1606 at about 73%), and if Zincirli's fall is Zalba's, Alalakh falls the next year, between a few years before 1628 and about twenty after. In 1628 it may be just destroyed or still standing. Keep Aleppo as the region's centre (corrected 2026-12-19 after Astra 6.3's re-check) |
| D2 | **Tel Kabri in 1628** (1628) | §4, Southern Levant: main centres "Hazor, Tel Kabri, Ashkelon, Tell el-Ajjul" (X1#61) | #29: palace phase III ends c. 1700 (Höflmayer et al. 2016). #45: Bietak holds the paintings on the walls until shortly before 1500. #30: X1#61's high date | Höflmayer et al. 2016 (opened, abstract): the end of phase III "can be dated to ~1700 BC" (Q5), "about 50–100 yr earlier than traditional chronological models" (Q52). The abstract names no model or curve, so Neon's "Model A, IntCal13" and its "~1590" for Bietak could not be checked. Bietak 2007 (opened, p. 272): the paintings were still up "in the time of the early 18th Dynasty, which means shortly before 1500 BC" (Q6), "according to the Egyptian historical chronology" (Q55). On the radiocarbon dates, which fit the clock's high choice, the palace's last phase ended about 70 years before 1628. Whether the town lived on after the palace was not checked | B | Keep Tel Kabri off the list of the southern Levant's main centres in 1628, or list it with "palace ended c. 1700 on radiocarbon (Höflmayer et al. 2016); Bietak dates its paintings much later" |
| D3 | **Who destroyed Ebla** | §4 note (C6): "Ebla's excavator now attributes Ebla's destruction to Pizikarra of Nineveh" | #27, #27a: destroyed c. 1600 by Mursili I "(or Hattusili I)" (Archnet: 429; Oxford Reference: login) | Herrmann et al. 2023 (opened): "the excavator more recently has attributed the city's destruction to Pizikarra of Nineveh" (Q4), whom they call "hypothetically, Mursili's ally" (Q56). Neon's own sources could not be opened | B (debated) | No change. The clock's note already states the newer view. Neon's c. 1600 for Ebla could not be checked |
| D4 | **What the 1616–1552 BC range dates** | §1: Manning 2024, 1613–1602 BC (68.3%), 1618–1584 BC (95.4%), IntCal20 (X1n D2) | #3: "Radiocarbon dating of Therasia olive shrub samples and the Thera eruption … yields 1616–1552 BC (68.3% hpd) and 1665–1538 BC (95.4% hpd)", cited as Manning 2022 | Manning 2024 (opened, the section on post-eruption TAQ information): the two ranges are a start boundary from post-eruption contexts, "offering an overall range for a TAQ or date for the Thera eruption" (Q7). They are not the olive's date. The paper was published online on "10 May 2024" (Q8), not in 2022 | B | No change. The clock already uses the paper's own eruption ranges |
| D5 | **The finds of the late Hyksos precinct at 'Ezbet Helmi** | X1n A4 (not adopted): phase D/2 precinct, with a stela of Ianassy | #20: a jamb of Sakir-Har, the Ianassy stela and a pseudo-naos of Apophis and Tany "yielded" by phase D/2 contexts; grade A, "object in context" | auaris.at (opened, "The Palatial Precinct at the Nile Branch (Area H)"): the jamb came "from a secondary position in an 18th Dynasty stratum" (Q9); the stela and the pseudo-naos "were retrieved from a modern water channel" (Q10) | A for the objects (found at Avaris); B for their date, which is not from their findspots | If A4 is ever used, do not date these three objects by phase D/2 |
| D6 | **Which Egyptian scheme** (1628) | §1: UEE/Schneider; Dynasty 15 1640–1532, Dynasty 17 1690–1548; Kamose 1555–1548 (X1#34; X1n D4) | Hornung, Krauss & Warburton 2006 (#14, #15, #40, #54), Bietak's Tell el-Dab'a dates (#19, #20, #56), Shaw 2000 (#18), the Oxford radiocarbon model (#16, #17), Ryholt 1997 (#21). Never UEE. Kamose "?–1540 BCE" (#54) | Simmance 2019 (opened, Hornung et al.'s table): Second Intermediate Period 1759–1539, 13th Dynasty 1759–1630 (Q49). Bietak 2023 (opened, p. 207): the Hyksos Period "c. 1640–1530 BCE" (Q15). Shaw 2000 (opened, the archive.org copy Neon cites): "The Second Intermediate Period (c.1650-1550 bc)" (Q48). Read at 1628, Bietak 2023 (Hyksos Period from c. 1640) puts Dynasty 15 in power in 1628. Hornung et al. leave its start open ('? –1530', after Dynasty 13 ends 1630). Shaw's heading names only the period. Shaw was read from an archive.org text upload, not a lending copy: check Q48 in a library copy (corrected 2026-12-19 after Astra 6.3's re-check) | B | No change to the clock. Neon's Egyptian dates cannot be dropped into it without converting them: they are not UEE |

## 3. What it adds

Only what matters for 1628, for Avaris and Byblos, or for the clock's gaps.

| # | Addition | Source (opened) | Grade | Use |
|---|---|---|---|---|
| A1 | **Byblos and Avaris were barely in touch in 1628** (#56) (1628). Ties between the two towns "seem to have been largely interrupted during the Hyksos Period (c. 1640–1530 BCE)" (Q15); "In the Hyksos Period, Byblos had limited contact with Egypt" (Q17). Also confirmed: Byblos's "virtual monopoly on cedarwood" (Q57, p. 236), and stone anchors as offerings in its temples | Bietak 2023, "Harbour towns of the Bronze Age: the examples of Avaris and Byblos", in *The 'City' across Time*, pp. 207, 237 | B (one excavator's reading) | §5 "Byblos to the southern Levant and Egypt": note that in 1628 direct ties with Avaris were, on Bietak's reading, largely broken |
| A2 | **Avaris's harbour and temple** (#58): an enormous "harbour basin (c. 450 x 400 m) in the heart of the town" (Q18); "the Syrian storm god had a large temple precinct" (Q19) | Bietak 2023, pp. 207, 209 | A for Avaris (found there); B for the dates | §4, Egypt north, main centres: add the harbour basin and the storm god's precinct to Avaris |
| A3 | **The 14th Dynasty at Avaris, c. 1710–1640** (#19), possibly "descended from the royal line of Byblos" (Q16). Bietak offers the descent as a possibility | Bietak 2023, p. 207 | B (dates); C (the descent, a hypothesis) | Background for Avaris before the window opens; not for 1628 |
| A4 | **The Khyan lid's find context** (#47, #48): found "in the area around the so-called North Lustral Basin" (Q22), in "a well-marked stratum containing a large proportion of charcoal" (Q53, Evans quoted); "Evans dated this stratum to the Middle Minoan IIIA period" (Q21), a date since challenged. Manning: the context "is likely Middle Minoan (MM) IIIA (late)" (Q20). Polz: the early date for Khyan has "not resulted in the unanimous acceptance" of an earlier place (Q41) | Höflmayer 2018, in Forstner-Müller & Moeller (eds), *The Hyksos Ruler Khyan*, p. 151; Manning 2024, section "The Date of the Thera Eruption?"; Polz 2018, same volume, p. 217 | B (context debated) | §7, G1: partly answered (where and in what stratum). The link stays out of §5 until the context is settled |
| A5 | **The Levant's Aegean-style paintings** (#26a, #44, #46). Qatna's "are from the Late Bronze Age, possibly as late as the 14th century BC" (Q24); "The paintings come from a small room (N)" (Q50); they were "on the walls when the palace was destroyed c. 1340 BC" (Q25). Alalakh VII has "some notched plume pattern fragments together with parts of the body" of a griffin (Q23) | Bietak 2007, pp. 273, 280, 282 | B | §7, G4: Qatna's paintings are not part of the 1628 world. Alalakh VII's belong to a palace that may be falling in 1628 (D1) |
| A6 | **Hazor's size** (#28): it "encompasses an area of approximately 84 hectares" (Q31). The letter to Ibni-Addu was not checked | Bible Odyssey, "The Archaeology of Hazor" | B | §4, Southern Levant: a size for Hazor |
| A7 | **Bietak's low date for the Kabri paintings** (#45): still on the walls shortly before 1500 BC (Q6) | Bietak 2007, p. 272 | B (debated) | Part of D2 |
| A8 | **Other Egyptian schemes** (#14, #15, #17, #18): Hornung et al. 2006 (13th Dynasty 1759–1630, Q49; its kings, e.g. "Aya c. 1684–1661 BCE Ini c. 1684–1661 BCE", Q11); the Oxford radiocarbon model ("1st year of Ahmose between 1566 and 1552 bc at 68 percent probability", Q13); Shaw 2000 (Q48) | Simmance 2019, pdf p. 18; Bárta (ed.) 2020, p. 20 (after Hornung et al.); *Oxford History of the Ancient Near East* vol. 2, preview, p. 26; Shaw 2000 | B | Optional, for §1 "Recorded beside it". Bietak 2023 puts Dynasty 15 in power in 1628; Hornung et al. leave its start open; Shaw's heading names only the period (D6) (corrected 2026-12-19 after Astra 6.3's re-check) |
| A9 | **The low reading's end of LH I** (#6): "by the end of LH I, c. 1520-1505 BC" (Q36), on Warren's eruption date of 1530–1525 (Q47) | Wiener, "A point in time" (Warren Festschrift), pp. 368, 381 | B | §2, Mainland LH I, low column: Wiener's c. 1520–1505 beside the clock's 1500 |
| A10 | **Grave Circle B at Mycenae** (#13): its Late Phase I "can be considered contemporary with early LM IA" (Q33) | Graziadio 1988, *AJA* 92:343–372, abstract via OpenAlex (ResearchGate refused) | B | §4, Mainland: Grave Circle B beside Grave Circle A |
| A11 | **Ashkelon and Tell el-Dab'a synchronised** (#31): e.g. "Important common features between Tell el-Dabca phase F and E/3 and Ashkelon phase 12" (Q34). Neon's calendar dates for the phases are not in this paper | Bietak, Kopetzky, Stager & Voss 2008, *Ä&L* 18, pp. 53–54 | B | §5: optional, a dated link between Ashkelon and Avaris |
| A12 | **The Dolphin Vase** from el-Lisht (#52): "virtually certain that the Dolphin Vase originated in the Gaza region of southern Palestine" (Q32) | McGovern et al. 1994, *BASOR* 296:31–43, abstract via OpenAlex (ResearchGate refused) | B | §5: optional, a Levant–Egypt link with an Aegean-style motif, c. 1750–1700 |
| A13 | **Tin and a Cretan at Ugarit** (#50): a Mari text records the "dispatch of one third of a mina of tin to Ugarit" (Q28), to "the overseer of the merchants from Crete in Ugarit" (Q51); tablets of ca. 1800–1750 | Wiener 2013, "Contacts: Crete, Egypt, and the Near East circa 2000 B.C.", p. 41 | C for the window (before 1759) | §5 "Mari and Kaptara": could add the tin; outside the window |
| A14 | **Kussara and Kanesh** (#34): "Probably the conquest of Hattusa took place in around 1730 BC" (Q27); no chronology named | Ghazaryan, arar.sci.am, pdf p. 5 | B; a century before 1628 | None for 1628 |

Neon's other additions were checked or compared and are true but not needed for the clock: Bronk Ramsey 2010's 1570–1544 (already beside UEE), the Mari silver vessels and weapons (#51), and the more than 100 new Kabri plaster fragments (#43).

## 4. Sources check

**Fetch results.** Of the 102 "Works cited" addresses, 67 returned HTTP 200 to `curl`, 28 returned 403, 3 returned 302 to a login page (Oxford Reference), 2 returned 202 with an empty page (SciSpace), 1 returned 429 (Archnet) and 1 returned a script wall of 247 bytes (Israel Museum). Ten of the 200s were bot-check or login pages, not the work: Scribd (6, 38, 52, 68, 81, 90), ANE Today (15), the Aegeus Society shield (64), an austriaca.at login dialog (72) and a Dartmouth security check (79). So **57 addresses opened the work and 45 did not.** No address returned "not found".

| Outcome | Sources (Works cited numbers) |
|---|---|
| **Opened, and it is the work cited** | 1 Graziadio 2024 (Ca' Foscari); 2 and 98 Manning et al. 2016 (PMC, PLOS); 3 Manning 2022 (PMC); 4 Bruins & van der Plicht 2025 (PMC); 5 *Elite Minoan Architecture* front matter; 8 Bietak 2023 in *The 'City' across Time* (copy); 9 Bárta (ed.) 2020 (copy); 10, 12 and 100 Cambridge chapter pages (abstracts only); 11 Bryce 2005 (copy); 13, 18, 84, 87, 91, 93, 94 Wikipedia; 67 Turkish Wikipedia; 14 ORACC; 17 Cooper 2018, *Ä&L* 28 (part of its text is in a shifted font); 19 *Oxford History of the Ancient Near East* vol. 2 (publisher's preview); 20 Simmance 2019 (thesis); 22 a student paper on the Tell el-Dab'a paintings; 23 Bietak 2007; 25 auaris.at; 27 Höflmayer et al. 2016 (Cambridge abstract); 30 Ghazaryan (arar.sci.am); 31 Manning 2024; 32 Yale, Tell Edfu; 33 the Khyan volume of 2018; 34 Polz 2018 (copy); 35 an austriaca.at PDF on Aghia Pelagia; 36 *Answers Research Journal*; 39 Wiener 1987 (text layer garbled); 40 Wiener 2013; 41 Pfälzner 2012 (copy); 43 Gotskova (scanned, no text layer); 44 Panagiotaki (scanned; p. 305 read by eye); 45 Wiener, "A point in time"; 47 the ÖAW volume of 2018; 57 Bible Odyssey; 58 Biblical Archaeology Society; 60 egyptianexpedition.org; 62 an austriaca.at table of contents; 63 Bietak, Kopetzky, Stager & Voss 2008; 69 a *BMCR* review; 70 *AJA* field report; 75 "Avaris, the Capital of the Hyksos" (copy); 76 Chronos abstracts; 83 ancientcyprus.com; 86 Shaw 2000 (archive.org copy); 88 Landious Travel; 92 Learning Sites; 95 eScholarship thesis; 101 Hornung et al. 2006 (archive.org copy) |
| **Opened, and it is not the work cited** | None, by the Works cited titles. Three entries in Neon's own Sources list describe a linked file as something else (below) |
| **Refused; the work was identified, and an abstract opened** | 7 Graziadio 1988, *AJA* 92:343–372 (Crossref, OpenAlex abstract); 48 Bronk Ramsey et al. 2010, *Science* 328:1554–1557 (OpenAlex abstract); 64 Knapp 2013, *Levant* 45:19–44 (OpenAlex abstract); 73 McGovern et al. 1994, *BASOR* 296:31–43 (OpenAlex abstract); 74 Ben-Shlomo, Nodarou & Rutter 2011, *AJA* 115:329–353 (OpenAlex abstract); 82 Höflmayer et al. 2016 (the same paper as 27, which opened) |
| **Refused; the work was identified, but its content could not be checked** | 54 Dever 1992, *BASOR* 288:1–25 (Crossref); 71 von Rüden 2013, in *Critical Approaches to Ancient Near Eastern Art*, pp. 55–78 (Crossref); 102 Manning et al. 2006, *Science* 312:565–569 (Crossref); 15 Boivin's Sealand article (ANE Today; her book of 2018 is in Crossref) |
| **Refused, and could not be checked** | ResearchGate: 26 (Akar et al. 2021; not found in Crossref), 28, 37, 42, 46, 50, 65, 78, 80, 97; dokumen.pub, pdfcoffee and the Chicago journals site: 21, 29, 53, 61, 66, 85, 89, 96; Scribd: 6, 38, 52, 68, 81, 90; Oxford Reference: 49, 51, 56; SciSpace: 16, 77; ÖAW: 24; Archnet: 55; Israel Museum: 59; austriaca.at login: 72 (Ahrens 2015; not found in Crossref); Dartmouth: 79; World History Encyclopedia: 99 |

**Problems found:**
- **Wrong year (Works cited 31; Sources 47).** "Problems of Dating Spread on Radiocarbon Calibration Curve Plateaus …" is Manning, *Radiocarbon* 66(2), April 2024, pp. 341–370, DOI 10.1017/RDC.2024.44, published online 10 May 2024 (Q8). Neon dates it 2022, so #3 and #47 cite it under the wrong year.
- **A work described as another (Sources 65).** The PDF at "Trade-and-Rule-1.pdf" is Wiener, "Trade and Rule in Palatial Crete", in Hägg & Marinatos (eds), *The Function of the Minoan Palaces* (Stockholm 1987); the Works cited title says so. Neon's Sources list calls it Wiener 1991, "The Nature and Control of Minoan Foreign Trade", SIMA 90. Whether that 1991 paper says the same was not checked.
- **Made-up titles for real works (Sources 5 and 54).** The ÖAW PDF of 2018 (47) is the volume *The Transmission of Technical Knowledge…*; the table Neon uses is Borgna & Levi's "Correspondence between Italian and Aegean Chronologies (based on Jones et al. 2014)" (Q37), p. 116. Neon titles it "Contributions to the Chronology of the Eastern Mediterranean" and says it follows Manning 2010. The Panagiotaki PDF (44) is "A Study of Vitreous Materials from Minoan Crete"; Neon titles it "Minoan Faience and Chronology" (2023, the upload date).
- **Wrong year and book (71).** Von Rüden's "Beyond the East-West Dichotomy in Syrian and Levantine Wall Paintings" is a 2013 chapter in *Critical Approaches to Ancient Near Eastern Art* (Crossref). Neon gives 2014 and another book title.
- **Broken links in Section 2 and Sources.** The URLs carry the footnote number fused onto their end (e.g. "PMC9488803/3", "Panagiotaki-Marina.pdf44"). Copied literally, many break. The Works cited list is clean.
- **Copies on third-party hosts.** Bryce 2005 (11), Pfälzner 2012 (41) and Bietak 2023 (8) on ancientportsantiques.com; Bárta 2020 (9), Polz 2018 (34) and the Avaris book (75) on fundacionieae.es; Shaw 2000 (86) and Hornung et al. 2006 (101) on archive.org; books on Scribd, dokumen.pub and pdfcoffee. The works are real; the project should cite the published editions.
- **Weak sources.** Eight Wikipedia pages (13, 18, 67, 84, 87, 91, 93, 94), a travel site (88), *Answers Research Journal* (36) and World History Encyclopedia (99) are cited. None of them was needed for a row confirmed or proposed here.

**Fabrication: none found.** Every cited work that could be identified exists. Every number checked matches its source, apart from those listed in §1 and these: #3 (a TAQ range given as an eruption date), #20 (contexts), #31 (calendar dates not in the cited paper) and #29 (model and curve not in the abstract).

**Chronology labels** (law 3). These dates name no chronology, or name one the source does not:
- **No chronology named:** #22, #22a, #23, #25, #26, #26a, #46, #53, #55, #57 (centuries or "ca." dates); #52's "High" and "Low" Dynasty 13 figures name no scheme; #40a's Classic Kerma dates name no scheme.
- **A Mesopotamian label on Levantine archaeological dates:** #27, #27a, #28, #28a give site dates as "Middle Chronology" without saying how the site is tied to it.
- **A label the source does not give:** #14 "Egyptian Low Historical Chronology" (the source names Hornung et al. 2006 only); #19 and #45 "Bietak Low Chronology" (Bietak 2007 says "according to the Egyptian historical chronology", Q55); #16 "IntCal04/09" and #29 "Model A, IntCal13" (not in the abstracts opened); #34 "Middle Chronology" (Ghazaryan names none); #31's "Bietak/Stager Low Chronology" dates are not in the paper.
- **Egyptian dates not in UEE:** every Egyptian row (D6), including Kamose "?–1540" (#54) against UEE's 1555–1548.
- **#4** adds "supports Egyptian Low Chronology" to the straw's date. Neither the clock (C1) nor Bruins's figure text says that.

The radiocarbon ranges in #1, #2, #8 and #9 name their curve and probability and match their sources (#9's IntCal13 was confirmed in X1n D6; #8's in Manning 2016, Q40).

## 5. The report against its prompt

- **The prompt.** `prompts/W2-who-was-where.md` is the Argon prompt of 2026-11-15 (commit 05619ab), unchanged since. It asks about "around 1650 BCE" in a window of 1800–1500, and has no Delivery section (that came later, with D35). The report was added on 2026-11-21 (commit 1f663fc).
- **It is a report answering this prompt.** It has links and numbered rows, and it follows the prompt's format in order: Section 1 Summary (12 bullets, the limit), Section 2 Claims (the nine columns asked for), Section 3 World clock (24 data rows, every region of topic A; one picture placeholder, whose image is the base64 line), Section 4 Links between regions (14 data rows), Topic C Byblos and Avaris, Assumptions checked (W2-1 to W2-6: four confirmed, two partly), Debates (4), Could not verify (4 bullets), Sources (69 entries) and Works cited (102 entries). It ends cleanly. No section is cut off.
- **Size.** 365 lines and 131,099 bytes without the picture line; 110 lines begin a table row (headings and rules included). These are the figures the order gives.
- **Section 2: 66 numbered claims**, on 66 rows: 1–58, plus 22a, 24a, 26a, 27a, 28a, 39a, 40a and 50a. Each lettered row is a separate claim or a second source for one. Every row has a source URL. **§7 below has 66 lines.**
- **What it does not cover.** Ugarit has no row of its own. Byblos's ruler around 1650 is "could not verify". The Cyclades have no row in Section 3.

## 6. Coverage

"Confirmed" here is the report against its own source (or the source named), opened in this run. Whether a row agrees with the clock is §7.

| Result | Claims |
|---|---|
| Confirmed | 2, 4, 5 (Bruins, Q46; Panagiotaki p. 305 by eye), 6, 7, 8, 9, 10, 12 (the numbers; not the attribution), 14, 15, 16 (abstract), 17, 19, 21, 24 ("second year", not "second Syrian campaign"), 30, 35, 37, 41, 45, 47, 48 (in the stratum, not beneath it), 52 (abstract: origin and date), 55, 56, 57 (Manning 2022: Avaris "occupying around 250 ha", Q58), 58 |
| Partly | 11 (LH I only; LH IIA's source refused); 13 (abstract); 18 (Shaw's period dates; Neon's source refused); 26a (the paintings' date; the founding not checked); 28 (84 ha; Ibni-Addu not checked); 29 (c. 1700; model, curve and Bietak's ~1590 not in the abstract); 31 (the synchronisms; not the calendar dates); 32 (Knapp's 1400, not 1450); 34 (the events; no chronology in the source); 39 (the kings and c. 1720 in the *Oxford History* chart, which ends the dynasty c. 1480; Neon's source refused); 39a (Polz); 40 (41 sealings, not 40; "same abandonment horizon" not on the page); 40a (Cooper's reading of "Nedjeh"; Neon's gloss "victorious ruler" not found; Bonnet refused); 43 (100 fragments; the swallow and griffin not on the page); 44 (griffin plumes; rooms 11–13 and the bull's horn not checked); 46 (Room N and the LBA date; the technical analysis not checked); 50 (tin to Ugarit and a Cretan, from Wiener 2013; the "500 kg" is in Wiener 1987, whose garbled text could not be quoted); 51 (silver vessels and weapons; Wiener reads Kaptara as "almost certainly Crete", the clock as debated) |
| Not supported as stated | 3 (the range is a TAQ, D4); 20 (the contexts, D5); 27, 27a (the attribution; the clock's source gives the excavator's other view, D3) |
| Compared only, not re-opened | 1, 24a, 36, 38, 42, 54 |
| Could not be checked | 22, 22a, 23, 25, 26, 28a, 33, 49, 50a, 53 |

**Clock rows checked again here:** Manning 2024's ranges (Q7, Q8); Bruins's figures for the straw and for Manning 2024 (Q43, Q44); Manning 2022 on Avaris; Manning 2016's curve (Q40); Byblos's 5 ha (Pfälzner, Q45); the Tell el-Dab'a paintings at c. 1479–1450 (Bietak 2007).

**Could not be checked, and why:**
- **22, 22a** (the Byblos royal tombs and the Amenemhat III–IV objects): Oxford Reference asked for a login; the ResearchGate figure refused.
- **23** (the obelisk dedicated by Abishemu): ResearchGate refused. Bietak 2023 mentions a hieroglyphic inscription of a *ḥꜣty-ꜥ* of Byblos, but not this name or object.
- **25** (Kamares ware under the Alalakh VII palace, Akar et al. 2021): ResearchGate refused; the paper was not found in Crossref.
- **26** (the Qatna palace's founding and size): Scribd's bot check. Only its destruction date was found, in Bietak 2007 (Q25).
- **28a** (the Hazor tablet to Ibni-Addu): the Israel Museum page needs a script to load.
- **33** (Kültepe's level dates, Giusfredi): dokumen.pub refused.
- **49** (the Neferhotep I–Yantin relief): Scribd's bot check; none of the opened sources mentions it.
- **50a** (Keftiu and Kaptara, Driessen): ResearchGate refused.
- **53** (Canaanite jars and Tell el-Yahudiyeh juglets at Akrotiri): the full paper refused. Its abstract is about "a group of transport stirrup jars from Late Bronze Age sites in Israel" (Q39) and Kommos, and says nothing of Akrotiri. This row matters most for Thera and is unchecked.

**What was not done:** archived copies of refused pages were not fetched (not allowed in this session). The Gotskova PDF (Kamose stela, #54) is a scan with no text layer and was not read; #54 rests on the clock's X1#70. Wiener 1987's text layer is garbled, so nothing from it is quoted.

**Quotations used in this file** (each saved with its source; Q49 is the date column of the source's table, read with line breaks ignored):

Q1 | Bietak 2007 | p. 271 | "according to the Middle Chronology before c. 1628 BC"
Q2 | Herrmann et al. 2023 | "Comparison with Northern Levantine sites" | "claimed to have destroyed Alalakh the following year"
Q3 | Herrmann et al. 2023 | "The end of the Middle Bronze Age in the Northern Levant" | "1632–1610 BC, presents the most precise evidence thus far"
Q4 | Herrmann et al. 2023 | "Comparison with Northern Levantine sites" | "the excavator more recently has attributed the city's destruction to Pizikarra of Nineveh"
Q5 | Höflmayer et al. 2016 | abstract | "can be dated to ~1700 BC"
Q6 | Bietak 2007 | p. 272 | "in the time of the early 18th Dynasty, which means shortly before 1500 BC"
Q7 | Manning 2024 | "Post-Thera-Eruption Terminus ante Quem (TAQ) Information" | "offering an overall range for a TAQ or date for the Thera eruption"
Q8 | Manning 2024 | article header | "10 May 2024"
Q9 | auaris.at | "The Palatial Precinct at the Nile Branch (Area H)" | "from a secondary position in an 18th Dynasty stratum"
Q10 | auaris.at | "The Palatial Precinct at the Nile Branch (Area H)" | "were retrieved from a modern water channel"
Q11 | Bárta (ed.) 2020 | p. 20 | "Aya c. 1684–1661 BCE Ini c. 1684–1661 BCE"
Q12 | Bruins & van der Plicht 2025 | text with Table 1 | "reigned in his assessment for about 67 years from ca 1649–1582 BCE"
Q13 | Oxford History of the Ancient Near East 2 | p. 26 | "1st year of Ahmose between 1566 and 1552 bc at 68 percent probability"
Q14 | Yale, Tell Edfu | "The Governor's Residence (Zone 1)" | "The discovery of 41 seal impressions with the name of the Hyksos ruler Khayan"
Q15 | Bietak 2023 | p. 207 | "seem to have been largely interrupted during the Hyksos Period (c. 1640–1530 BCE)"
Q16 | Bietak 2023 | p. 207 | "14th Dynasty (c. 1710–1640 BCE) descended from the royal line of Byblos"
Q17 | Bietak 2023 | p. 237 | "In the Hyksos Period, Byblos had limited contact with Egypt"
Q18 | Bietak 2023 | p. 209 | "harbour basin (c. 450 x 400 m) in the heart of the town"
Q19 | Bietak 2023 | p. 207 | "the Syrian storm god had a large temple precinct"
Q20 | Manning 2024 | "The Date of the Thera Eruption?" | "is likely Middle Minoan (MM) IIIA (late)"
Q21 | Höflmayer 2018 | p. 151 | "Evans dated this stratum to the Middle Minoan IIIA period"
Q22 | Höflmayer 2018 | p. 151 | "The lid was found in the area around the so-called North Lustral Basin"
Q23 | Bietak 2007 | p. 282 | "some notched plume pattern fragments together with parts of the body"
Q24 | Bietak 2007 | p. 273 | "are from the Late Bronze Age, possibly as late as the 14th century BC"
Q25 | Bietak 2007 | p. 273 | "on the walls when the palace was destroyed c. 1340 BC"
Q26 | Oxford History of the Ancient Near East 2 | p. xi (time chart) | "Pešgaladarameš Ayadaragalama Ekurduana Melamkura"
Q27 | Ghazaryan | pdf p. 5 | "Probably the conquest of Hattusa took place in around 1730 BC"
Q28 | Wiener 2013 | p. 41 | "dispatch of one third of a mina of tin to Ugarit"
Q29 | Wiener 2013 | p. 40 | "silver vessels from Kaptara, almost certainly Crete"
Q30 | Wiener 2013 | p. 41 | "ten mention weapons"
Q31 | Bible Odyssey, Hazor | no pages | "encompasses an area of approximately 84 hectares"
Q32 | McGovern et al. 1994 | abstract (OpenAlex) | "virtually certain that the Dolphin Vase originated in the Gaza region of southern Palestine"
Q33 | Graziadio 1988 | abstract (OpenAlex) | "can be considered contemporary with early LM IA"
Q34 | Bietak, Kopetzky, Stager & Voss 2008 | pp. 53–54 (figure captions) | "Important common features between Tell el-Dabca phase F and E/3 and Ashkelon phase 12"
Q35 | Cooper 2018 | p. 143 (abstract) | "a reference to an individual King at all but rather"
Q36 | Wiener, "A point in time" | p. 381 | "by the end of LH I, c. 1520-1505 BC"
Q37 | Borgna & Levi 2018 | p. 116, Table 1 | "Correspondence between Italian and Aegean Chronologies (based on Jones et al. 2014)"
Q38 | Knapp 2013 | abstract (OpenAlex) | "between c. 1750/1700–1400 BC (ProBA 1)"
Q39 | Ben-Shlomo, Nodarou & Rutter 2011 | abstract (OpenAlex) | "a group of transport stirrup jars from Late Bronze Age sites in Israel"
Q40 | Manning et al. 2016 | Methods, "(iii) Heidelberg (Hd)" | "independently wiggle-matched to the IntCal13"
Q41 | Polz 2018 | p. 217 | "not resulted in the unanimous acceptance of a new and distinctly earlier position"
Q42 | AJA field report, Tel Kabri | no pages | "more than 100 new fragments of wall and floor plaster were uncovered"
Q43 | Bruins & van der Plicht 2025 | section on calibration curves | "(1σ) 1612–1602 or 1613–1602 BCE, (2σ) 1616–1589 or 1618–1584 BCE"
Q44 | Bruins & van der Plicht 2025 | Fig 7 text | "the age range 1542–1427 cal BCE (66.4%) has the highest probability"
Q45 | Pfälzner 2012 | p. 774 | "comparatively large (5 hectares)"
Q46 | Bruins & van der Plicht 2025 | "The Thera eruption during the Late Minoan IA period" | "traditionally dated from about 1600/1580–1480 BCE"
Q47 | Wiener, "A point in time" | p. 368 | "the 1530-1525 BC date proposed by Warren for the Theran eruption"
Q48 | Shaw 2000 (archive.org copy) | contents | "The Second Intermediate Period (c.1650-1550 bc)" (Astra 6.3 re-check 2026-12-19: source opened from a copy of doubtful lawfulness; confirm from a lawful copy before use)
Q49 | Simmance 2019 | "Note on the chronology", pdf p. 18 | "1759-1539 1759-1630 ? -1530 ? -1540"
Q50 | Bietak 2007 | p. 280 | "The paintings come from a small room (N)"
Q51 | Wiener 2013 | p. 41 | "the overseer of the merchants from Crete in Ugarit"
Q52 | Höflmayer et al. 2016 | abstract | "about 50–100 yr earlier than traditional chronological models"
Q53 | Höflmayer 2018 | p. 151 | "a well-marked stratum containing a large proportion of charcoal"
Q54 | Bietak 2007 | p. 271 | "in the second year of Hattushili I"
Q55 | Bietak 2007 | p. 272 | "according to the Egyptian historical chronology"
Q56 | Herrmann et al. 2023 | "Comparison with Northern Levantine sites" | "hypothetically, Mursili's ally"
Q57 | Bietak 2023 | p. 236 | "virtual monopoly on cedarwood"
Q58 | Manning 2022 | text, on Avaris | "occupying around 250 ha"

## 7. Every row

One line for each numbered claim of the report. "Meets" is the clock section, X1 row (X1#n) or X1 Neon row (X1n Dn / An) it meets, or "not covered". The chronology is the one Neon names.

| # | Meets | Reading | Few words |
|---|---|---|---|
| 1 | §1; X1#14 | agrees | Manning 2022, 1606–1589 (68.3%), 1609–1560 (95.4%), IntCal20 |
| 2 | §1; X1n D2 | agrees | Manning 2024 via Bruins (Q43), IntCal20 |
| 3 | §1; X1n D2 | contradicts | A TAQ range given as the eruption's date; 2024, not 2022 (D4) |
| 4 | §3 "Also relevant"; C1 | agrees | Straw 1542–1427 (66.4%), IntCal20 (Q44); Neon's grade A too high |
| 5 | §2 Crete LM IA low; X1#27 | agrees | Warren & Hankey's 1600/1580–1480 (Q46); low chronology named |
| 6 | §2, §3 low; X1n D9 | adds | Wiener's end of LH I c. 1520–1505 on the low reading (A9) |
| 7 | §2 Crete; X1#26 | agrees | MM III 1750/1700–1700/1675 (high, Graziadio 2024); (1628) LM IA |
| 8 | §1 hMC; X1#54 | agrees | Kültepe tree rings, IntCal13 (Q40), Middle Chronology |
| 9 | X1#80; X1n D6 | agrees | Porsuk c. 1681–1673 (68.2%), IntCal13 |
| 10 | §2 Mainland; X1#27, #68 | agrees | MH III 1750/1720–1700/1675 (high) |
| 11 | §2 Mainland; X1#26 | agrees | LH I matches; LH IIA's source refused; (1628) LH I |
| 12 | §2 Mainland; X1#26 | agrees | Figures match; the table is Borgna & Levi after Jones et al. 2014 (Q37), not Manning 2010 |
| 13 | not covered | adds | Grave Circle B Late Phase I with early LM IA (Q33; A10) |
| 14 | not covered | adds | Hornung et al. 2006 table (Q49); "Low" is Neon's label (A8) |
| 15 | not covered | adds | Hornung-based 13th Dynasty kings (Q11; A8); (1628) 13th Dynasty over c. 1630 |
| 16 | §1 "Recorded beside it"; X1#87 | agrees | 1570–1544 (95%); Neon's "IntCal04/09" not in the abstract |
| 17 | not covered | adds | Oxford radiocarbon model: Ahmose year 1 1566–1552 (68%) (Q13; A8) |
| 18 | not covered | adds | Shaw 2000: SIP c. 1650–1550 (Q48; A8); Neon's own source refused |
| 19 | not covered | adds | 14th Dynasty c. 1710–1640 (Q16; A3); (1628) Hyksos Period, as the clock |
| 20 | X1n A4 | contradicts | The three objects are not from phase D/2 contexts (Q9, Q10; D5) |
| 21 | §4 Egypt south; X1n D4 | agrees | Ryholt's 16th Dynasty ca 1649–1582 (Q12); (1628) same people, other label |
| 22 | not covered | cannot be checked | Byblos tombs, Amenemhat III; Oxford Reference login; c. 1800, no chronology |
| 22a | not covered | cannot be checked | Amenemhat IV box; ResearchGate refused |
| 23 | not covered | cannot be checked | Abishemu's obelisk; ResearchGate refused |
| 24 | §4 Northern Levant; X1#51, #52; C6 | contradicts | (1628) Alalakh VII may already be destroyed (Q1–Q3; D1) |
| 24a | §5 Hatti and northern Syria; X1#49, #51 | agrees | Hattusili I as Alalakh's destroyer (Q2); Oxford Reference refused |
| 25 | not covered | cannot be checked | Kamares ware under Alalakh VII; ResearchGate refused; not in Crossref |
| 26 | not covered (G4) | cannot be checked | Qatna palace's founding; Scribd refused |
| 26a | not covered (G4) | adds | Qatna's paintings are Late Bronze Age (Q24; A5); (1628) not yet painted |
| 27 | §4 note C6 | contradicts | (1628) Ebla's destroyer: Mursili I against Pizikarra (Q4; D3) |
| 27a | §4 note C6 | contradicts | As 27; Oxford Reference login |
| 28 | not covered (§4 names Hazor only) | adds | Hazor about 84 ha (Q31; A6); Ibni-Addu not checked; c. 1750–1550 labelled Middle Chronology |
| 28a | not covered | cannot be checked | Hazor tablet; the Israel Museum page would not load |
| 29 | §4 Southern Levant; X1#61 | contradicts | (1628) Kabri's palace ended c. 1700 (Q5, Q52; D2) |
| 30 | X1#61 | agrees | Kabri paintings a century earlier than expected |
| 31 | not covered (§5 has X1#66) | adds | Ashkelon–Dab'a synchronisms (Q34; A11); calendar dates not in the paper |
| 32 | §4 Cyprus; X1#69 | agrees | Urban Period I 1690/1650–1450; Knapp's end is 1400 (Q38), not 1450 |
| 33 | not covered | cannot be checked | Kültepe level dates; dokumen.pub refused |
| 34 | not covered | adds | Anitta; Hattusa c. 1730 (Q27; A14); the source names no chronology |
| 35 | §4 Anatolia; X1#48 | agrees | (1628) Hattusili I, 1650–1620 (Middle Chronology; "c." dropped) |
| 36 | §4 Anatolia; X1n D14 | agrees | (1628) Hattusili I; Babylon 1595 (Middle) or 1531 (Low) |
| 37 | §4 Mesopotamia; X1n A1 | agrees | (1628) Ammi-saduqa 1646–1626, Middle Chronology (ORACC) |
| 38 | §4 Mesopotamia; X1n A1, D14 | agrees | (1628) Ammi-saduqa; one-year offsets in accession years; Scribd refused |
| 39 | §4 Sealand; X1n A2 | agrees | (1628) Sealand; kings in the chart (Q26); 1475 against 1480 |
| 39a | §4 Egypt north; X1n D5 | agrees | Khyan earlier, not unanimous (Q41) |
| 40 | X1n D5 | agrees | Edfu sealings; 41, not 40 (Q14) |
| 40a | §4 Nubia; X1n D12 | agrees | (1628) Classic Kerma; Cooper on "Nedjeh" (Q35); Bonnet refused |
| 41 | §5 "not used"; C5 | agrees | Tell el-Dab'a paintings phase C/3, after the window |
| 42 | §5 "not used"; C5 | agrees | As 41; ÖAW page refused |
| 43 | X1#61; X1n §3 | agrees | More than 100 Kabri fragments (Q42); swallow and griffin not on the page |
| 44 | not covered (G4) | adds | Alalakh VII griffin plumes (Q23; A5); the rooms not checked |
| 45 | not covered | adds | Bietak: Kabri paintings until shortly before 1500 (Q6; A7, D2) |
| 46 | not covered (G4) | adds | Qatna Room N, LBA (Q50, Q24; A5); the technical analysis not checked |
| 47 | not covered (G1) | adds | Khyan lid context MM IIIA (late) (Q20; A4) |
| 48 | not covered (G1) | adds | Evans's stratum, debated (Q21, Q22, Q53; A4); "beneath" is wrong |
| 49 | not covered (§5 has Yantin-Hammu, X1#65) | cannot be checked | Neferhotep I–Yantin relief; Scribd refused (Astra 6.3 re-check 2026-12-19: newly reported in Gertoux, who treats the synchronism as assumed; rests on an unlawful copy (Scribd), awaits a library copy) |
| 50 | not covered (§5 Mari and Kaptara) | adds | Tin to Ugarit; the Cretan merchants' overseer (Q28, Q51; A13); 500 kg not quotable |
| 50a | not covered | cannot be checked | Keftiu and Kaptara; ResearchGate refused |
| 51 | §5 Mari and Kaptara; X1#63 | agrees | Silver vessels and weapons (Q29, Q30); before 1759, C for the window |
| 52 | not covered | adds | Dolphin Vase made in the Gaza region (Q32; A12); High/Low schemes unnamed |
| 53 | not covered | cannot be checked | Canaanite jars at Akrotiri; the abstract is silent (Q39); full text refused (Astra 6.3 re-check 2026-12-19: Canaanite jars at LM IA Akrotiri reported from a ResearchGate copy of the full article; could not be ruled: ajaonline.org failed, awaits a library copy) |
| 54 | §5 Avaris, Kush and Thebes; X1#70; C8 | agrees | Kamose stela; dated by Hornung, not UEE (D6) |
| 55 | §4 Byblos; X1#64 | agrees | About 5 ha (Q45); no chronology named |
| 56 | not covered (§5 has X1#66) | adds | (1628) Byblos–Avaris ties largely interrupted (Q15, Q17; A1) |
| 57 | §4 Egypt north; X1#55 | agrees | Avaris about 250 ha (Manning 2022) |
| 58 | not covered | adds | Avaris harbour basin and storm god precinct (Q18, Q19; A2) |

**Totals: 66 lines for 66 numbered claims.** Agrees 30; adds 20; contradicts 6; cannot be checked 10; not attempted 0.

**Not covered by the clock or the X1 checks, and so given a full check: 29 rows** (13, 14, 15, 17, 18, 19, 22, 22a, 23, 25, 26, 26a, 28, 28a, 31, 33, 34, 44, 45, 46, 47, 48, 49, 50, 50a, 52, 53, 56, 58). Of these, 19 add and 10 cannot be checked. The other 37 rows meet the clock or an X1 row: 30 agree, 1 adds (#6) and 6 contradict.

## 8. What would change if adopted

All in `docs/WORLD_CLOCK.md`. Nothing was edited.

1. **§4, the Northern Levant row** (D1, grade B). From "Yamhad / Alalakh VII. Destroyed in the later 17th century", with Alalakh a main centre, to: On Bietak's Middle Chronology Alalakh falls c. 1628 itself. On Herrmann et al.'s Zincirli dates (c. 1632–1610 BC at about 56%; wider c. 1662–1606 at about 73%), and if Zincirli's fall is Zalba's, Alalakh falls the next year, between a few years before 1628 and about twenty after. In 1628 it may be just destroyed or still standing. Herrmann makes the Zalba link conditional. Aleppo stays the centre. (1628) (corrected 2026-12-19 after Astra 6.3's re-check)
2. **§4, the Southern Levant row, "Main centres"** (D2, grade B). From "Hazor, Tel Kabri, Ashkelon, Tell el-Ajjul" to "Hazor (about 84 ha, A6), Ashkelon, Tell el-Ajjul", with Tel Kabri moved to a note: its palace ended c. 1700 on radiocarbon (Höflmayer et al. 2016); Bietak dates its paintings to shortly before 1500. (1628)
3. **§5, "Byblos to the southern Levant and Egypt"** (A1, grade B). Add: in the Hyksos Period, from c. 1640 (Bietak's dates), direct ties between Byblos and Avaris were largely interrupted. (1628)
4. **§4, Egypt north, "Main centres"** (A2; A for the finds at Avaris, B for their dates). Add the harbour basin of c. 450 × 400 m and the storm god's temple precinct to Avaris.
5. **§7, gap G1** (A4, grade B). From "where at Knossos it was found, its context and phase" to: found around the North Lustral Basin, in a charcoal-rich stratum Evans dated MM IIIA; Manning calls the context likely MM IIIA (late) (Q20); still debated. The link stays out of §5.
6. **§7, gap G4** (A5, grade B). Qatna: its Aegean-style paintings are Late Bronze Age and not part of the 1628 world. Ugarit and the ruler of Byblos stay open.
7. **§4, Mainland, "Main centres"** (A10, grade B). Optional: Grave Circle B beside Grave Circle A.
8. **§2, Mainland LH I, low column** (A9, grade B). Optional: Wiener's end of LH I, c. 1520–1505, beside the clock's 1500.
9. **§1, Egyptian chronology, "Recorded beside it"** (D6, A8, grade B). Optional: Hornung et al. 2006, Shaw 2000 and the Oxford radiocarbon figures, with the note that Bietak 2023 (Hyksos Period from c. 1640) puts Dynasty 15 in power in 1628, Hornung et al. leave its start open ('? –1530', after Dynasty 13 ends 1630), and Shaw's heading names only the period (corrected 2026-12-19 after Astra 6.3's re-check).
10. **§7, a new gap** (row #53). Canaanite jars and Tell el-Yahudiyeh juglets at Akrotiri: claimed by Neon, unchecked. The full Ben-Shlomo, Nodarou & Rutter 2011 paper, or a lane on Akrotiri's imports, would settle it.

D3, D4 and D5 change nothing: the clock already holds the readings the sources support.

## Astra 6.3's re-check (2026-12-19)

Astra 6.3's review (`.harness/notes/review-024-astra.md`) sampled 19 rows of this file (rows 1, 6, 11 and so on of each table in §§2, 3 and 7). It agreed with 15 and disagreed with 4 (§2 D1, D6; §7 #49, #53). The ruling on those 4: 2 right (D1, D6), 1 unlawful copy only (#49, Gertoux on Scribd) and 1 cannot rule (#53). On its other findings for this file: the Alalakh overstatement carried into §8 item 1 (right, applied above); the pottery article's bearing on §8 item 10 (cannot be ruled; the item stands); another pass on uncovered rows (partly; no change beyond reading #49 and #53 in library copies). The ruling also marked one copy of doubtful lawfulness this file relied on: Shaw 2000 as an archive.org text upload (Q48). The corrections above follow `adjudication-024.md`, kept outside git in the integrator's notes. No verdict changed, so the §7 totals stand: agrees 30; adds 20; contradicts 6; cannot be checked 10. The ruling was made by an AI agent; no archaeologist or historian read it.

Nothing in this file was adopted. Every proposal is for the project owner to accept or refuse, and `WORLD_CLOCK.md` was not edited.
