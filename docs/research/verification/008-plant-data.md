Check of `tools/plants/plants.json` (work order 008, written by Gemini 4 Neon), by a separate Claude agent on 2026-12-07 (D61). It asks one question: does each cell hold what the check (`docs/research/verification/T3c_Claude.md`) and the report (`docs/research/claude/T3c_Claude.md`) say, under the seven rules of `docs/tasks/008-plant-data.md`? It does not re-check the report against its sources.

## 1. Verdict

**Passes once the corrections below are applied.**

- **Cells compared: 744.** These are the 732 form and month cells of the 41 plants, plus the 12 month cells of `ground`.
  - **736 agree** with the documents under the order's rules: the text, the mark and the numbers.
  - **8 need a fix** (E1–E3, M1–M2).
  - **8 of the 736 raise a question** that the rules do not settle (Q1–Q6). They are not wrong by the rules.
- **Other fields.** All 41 `name`, `gradeOnThera`, `formClass` and `monthsClass` values match the check's §2. All 82 `formClaims` and `monthClaims` lists match the report's Claims columns. All 41 `latin` values are fair readings of the report. `mustNotAppear` has the 11 rows of the check's §6, and `notInTheData` has the 5 rows of §2.
- **The 23 corrections** are all applied, and each is listed under the right plant. Some of the lists of cells each correction "changed" are wrong (M3, M4).
- **Findings by kind:**
  - **E: 3**, touching 6 cells. Vine height; four einkorn months; lentil height.
  - **M: 4**, touching 2 cells and 10 correction entries.
  - **Q: 8.**
- **The worst finding** is E1. The file gives the vine a height of 1 to 35 m. The 35 m is the length of a wild vine's stems climbing through trees. The cultivated vine is 1 to 3 m.
- **No added facts.** I found no fact from outside the two documents in any cell. A few cells name their source or region (for example "Iberia", "Pisa", "Athens sampling"). Each of those words comes from the check or the report.

## 2. Method

**What I read:**
- the order (all of it);
- `NOTES.md` (all of it);
- the check (all of it);
- the report's §3.1 and §3.2 tables, its §3 number table and its §3.4;
- the report's claim rows wherever a cell's wording, mark or number depended on them: #24, #26, #46, #55, #61, #63, #79, #124–#126, #147, #148, #150, #151, #156–#158, #170, #189, #204, #215, #217, #232, #258, #260, #261, #272, #318.

**How I compared:**
- I wrote a small script in my scratch folder. It put each report table cell beside the file's cell, for all 744 cells. It flagged every cell whose text was not identical or whose mark was not `sourced`. That flagged 358 cells; 142 of them were "?" or "could not verify" turned into `none`.
- I read every flagged cell against the report row, then against the check's §2 "Why", §3 and §8. I read the 386 cells that the script found identical and `sourced` in the plant-by-plant dump, against the same sections.
- I checked every `min`, `max` and `unit` by hand against the cell's text and rule 6.
- A second script compared names, grades, classes and claim numbers with the check's §2 and the report's Claims columns.
- I ran `node tools/plants/check.mjs`, which only reads. It prints PASS (732 cells: 479 sourced, 82 inferred, 21 weak, 150 none).

**What I did not check:**
- **No source behind the report.** I opened no paper, flora or web page. Where the check could not open a source (#232, #258–#260) or did not attempt it (#147, #150, #272 and others), the file keeps the cell `sourced`, as the order's "Known gaps" allows. I did not judge those cells further.
- **Not the whole report.** I did not read its §1, §3.3, §4–§7, or all 318 claim rows. A cell is judged against its table row and the claims named above.
- **Not every note in full.** I read each plant's `notes` for facts from outside the documents, and found none. I did not check each note word for word against the claim it paraphrases.
- **Not the build gate.** I did not run `checks/build.sh`. Nothing in `source/` or `index.html` is in question here.
- **Who looked.** Everything here was read by this agent. Chad has not looked at it.

## 3. Findings

Most serious first. "Report" is `docs/research/claude/T3c_Claude.md` and "check" is `docs/research/verification/T3c_Claude.md`.

### E1. `vine.form.height`: the 35 m is a wild climbing stem, not the plant's height
- **File:** text "1–3 m when pruned; up to 35 m climbing trees when not", `min` 1, `max` 35, `m`, `sourced`.
- **Documents:**
  - Report #46 (line 162): "vine stems reach 35 m climbing over trees but are usually cut back by annual pruning to 1–3 m in cultivation".
  - Report §3 number table: "Vine pruned height | 1–3 | m | wild stems to 35 m".
  - Check §2: FE "reduced by annual pruning to 1-3 m".
- **Why it matters:** Rule 6 says `height` is "the plant's size". The 35 m is the length of an unpruned stem lying over trees, which is a different thing. The author treated other contrast figures this way: the modern wheat cultivars and the painted 120 cm sea daffodil are both left out of `min` and `max`, but this one went in. Work order 005 builds the vine (part B) from these numbers.
- **Should be:** `min` 1, `max` 3. Keep the text as it is.

### E2. `einkorn.months.mar`, `apr`, `oct`, `nov`: marked `sourced`, but the check calls einkorn's months an analogy
- **File:** these four cells are `sourced`: "ears emerging (Attica)", "ears emerging to flowering", "ploughed", "sown (Hesiod 20 Oct–25 Nov)".
- **Documents:**
  - Check §2, einkorn row: "Months only by analogy with wheat."
  - The report's month row is "Wheat field (free-threshing, einkorn)" (line 749). Its dated months come from bread-wheat sources: #140 and #142, the Attic landraces, and #127 and #129, Hesiod.
- **Why it matters:** Rule 3 marks a cell `inferred` when "the check says it is inference (its §2 …)". An analogy from another crop is an inference. The author copied the note into `einkorn.notes` but left the marks strong. The other einkorn months are already `inferred` or `weak`.
- **Should be:** `mark` "inferred" on all four. June stays `weak`, the weaker of its two faults. The free-threshing wheat row is not affected: for wheat, these months are sourced.

### E3. `lentil.form.height`: `min` 60 where the source says "up to"
- **File:** text "species up to 60–75 cm; Theran plants likely lower (no figure)", `min` 60, `max` 75, `cm`.
- **Documents:**
  - Report #148 (line 264): "a bushy annual up to 60–75 cm".
  - Report §3.1 (line 679): "Species up to 60–75 cm; Theran plants likely lower".
- **Why it matters:** Rule 6: "'up to 2 m' is `min` null, `max` 2." A `min` of 60 says no lentil is shorter than 60 cm, against the cell's own words. The author read "up to 60–75" the other way for prickly juniper ("up to 10–15 m": `min` null) and terebinth ("up to 5–6 m": `min` null). Lentil is not built by work order 005 (`part` null), so this does little harm yet.
- **Should be:** `min` null, `max` 75.

### M1. `crocus.form.flower`: the shortening dropped "pale to deep" and "deep"
- **File:** "real: lilac-purple, dark-veined (cartwrightianus); … styles red or yellow-orange. Painted: …".
- **Report** (line 709): "real: pale to deep lilac-purple, dark-veined (cartwrightianus); … styles deep red or yellow-orange. …"
- `NOTES.md` says the shortening dropped no fact. It dropped the range of shade, which is what a builder needs for colour.
- **Should be (199 characters):** "pale to deep lilac-purple, dark-veined (cartwrightianus); white/lilac, purple-striped, yellow throat (laevigatus); styles deep red/yellow-orange. Painted: purple/red (white, blue), red/orange stigmas".

### M2. `ground.months.apr`: correction 8 removes the yellow, but the check keeps the annuals' share
- **File:** "peak bloom (annuals, late Mar–20 Apr); withering late Apr (Cretan yellow mainly from absent broom)".
- **Check** corr. 8: "For Thera, the yellow is the annuals' share only. How strong it is, is a liberty." The annuals named are "numerous annual legumes and composites, led by *Crepis cretica*".
- The file's wording says where the Cretan yellow came from, but not that some yellow remains on Thera, or that its strength is a liberty.
- **Should be (156 characters):** "peak bloom, late Mar–20 Apr; yellow from annuals only (the Cretan yellow is mainly a broom absent from Thera; its strength is a liberty); withering late Apr".

### M3. Correction entries that say they changed `notes`, when the notes do not mention them
The `what` sentence of each entry carries the fact, so nothing is lost. But `changed` should list only the cells a correction changed (order, "corrections").
- `olive`: corrections 10, 11, 13.
- `almond`: correction 13.
- `vine`: corrections 14, 23.
- `pine`: correction 12.
- `six-row-barley`: correction 17.
- `thorny-burnet`: correction 20.

None of these changed a cell. **Should be:** `changed: []`. The alternative is to put the sentence into `notes`.

### M4. `almond` correction 9: `changed` leaves out two cells it rewrote
- `months.feb` became "pink-white bloom (traditional early cultivar Desmayo Largueta, Spain)".
- `months.sep` became "traditional early type ripe (first week of Sep, Spain)".
- Both follow corr. 9 ("Use the traditional Desmayo Largueta"). **Should be:** add both cells to `changed`.

### Q1. Pick one rule for a main range plus a larger "up to" in the same source
- `chickpea.form.height`: report #151 "20–60 cm, up to 1 m". The file takes `max` 100 cm, from the §3 table's "to 100".
- `white-lily.form.height`: report #261 "stem 90–120 cm, up to 180 cm". The file takes `max` 1.2 m.
- The two are worded the same way and handled in opposite ways. White lily is built (part D). The order's rules do not say which reading is right.
- Cells where the larger figure is marked as rare or in brackets are a different case, and the author's main-range choice is reasonable there: olive leaf, thyme ("rarely to 150 cm"), sharp rush "(15–)", terebinth leaf "(–25)".
- **For the integrator:** use "up to" as `max` in both cases (white lily 0.9–1.8 m), or the main range in both (chickpea 20–60 cm).

### Q2. `pea.form.height`: "up to 2 m" rests on a source the report itself calls the wrong climate
- Report #150 (line 266) is graded "C (modern, wrong climate)", from a UK horticultural record. The check did not attempt it, and says in §2: "Feedipedia gives no height; the 2 m is a UK horticultural record."
- By rule 3 the cell stays `sourced`, because no snippet or weak-source mark applies. Pea is built (part B).
- **For the integrator:** keep it as it stands, mark it `weak`, or treat 2 m as an upper bound in work order 005.

### Q3. `almond.months.mar`: "bloom" after correction 9
- The report's cell is "bloom; leaves ?". Correction 9 says to use the traditional Desmayo Largueta, which flowers "about 1 February" (#55). In #55, the 1 February to 1 April spread runs from the extra-early to the ultra-late modern cultivars.
- After the correction, nothing checked dates a March bloom for an unbred almond. The check does not strike March, so by the rules the cell stays `sourced`.
- **For the integrator:** keep it, or mark it `inferred`.

### Q4. `bitter-vetch.form.flower`: `weak`, or `none`?
- Check §2 gives bitter vetch "**a** (height); flower **c**". The file keeps the flower cell, marked `weak`, with 6–9 mm. Rule 3 supports `weak` (the cell is "[snippet only]"), but class (c) means "not usable yet".
- The plant is not built (`part` null). **For the integrator:** `weak` as it stands, or `none` with text null.

### Q5. `two-row-barley.form.height` and `form.leaf`: six-row numbers under "no separate figure"
- The report says "as six-row (no separate figure)" and "as above" (line 675). The file copies the six-row `min`/`max` (30–120 cm; leaf up to 25 cm).
- This follows the report's own pointer, but the cell's text says there is no figure for two-row barley. The plant is not built (`part` null). **For the integrator:** keep the numbers, or set them null.

### Q6. `pine.form.height`: `min` null or 20?
- The cell is "up to 20 m (P. halepensis), 20–35 m (P. brutia)". The file gives `min` null, `max` 35.
- The order's own olive example turns "up to 15 m; 8–15 m" into `min` 8. Followed here, that gives `min` 20, which would say no pine is under 20 m.
- **I recommend keeping null.** The example in the order is the odd one out (see §6).

### Q7. `olive-wild.monthsClass`: "as cultivated" became "b"
- Check §2 writes "as cultivated" rather than a letter. The file copies `olive`'s class, months and claims. That is a fair reading, and the plant is not built.
- **For the integrator:** confirm it.

### Q8. Citrus is not in `mustNotAppear`
- The order asks for one entry per row of the check's §6, and §6 has no citrus row. So the file is right as written.
- But the check's §5 (T3c-5) and the report's §3.4 both say citrus must not appear, on the strength of `T3c.md` claim 30.
- **For the integrator:** add a twelfth entry if it should be enforced in the same place.

## 4. The author's choices (`NOTES.md`)

| Choice | Verdict |
|---|---|
| `?`-only month cells (almond Jan, fig Oct, terebinth Jan–Feb) set to `none` | Accepted (rule 3) |
| Sharp rush Feb–Mar "stems standing" marked `inferred` | Accepted. The check says "Other months: no source" |
| Lavender Jan–Feb "grey leaves" marked `inferred` | Accepted. Stricter than the rules require, and safe |
| Almond Apr "young fruit" and Aug "husks split" marked `inferred` after corr. 9 | Accepted. Stricter than the rules require, and safe |
| Wheat and einkorn May "ripening" (the "?" dropped), marked `inferred` | Accepted. Stricter than the rules require, and safe |
| Wheat and einkorn June marked `weak` (#170 snippet) | Accepted (check §8) |
| Asphodel Sep "leaves emerge (early autumn)", `weak` | Accepted. "early autumn" is in #204 |
| Pine Mar–May `weak` | Accepted (check §2) |
| Single figures give `min` = `max` (almond petal 20, mastic 4, einkorn 5.5, chickpea leaf 5, giant reed 2) | Accepted |
| Bracketed or "rarely" extremes left out of `min`/`max` | Accepted, except that chickpea and white lily are handled in opposite ways (Q1) |
| Two sources give the lowest and highest (oak 15–25, *L. clymenum* pod 30–80, giant reed 2–8) | Accepted. #61 gives "up to 25 m" separately from 15–20 |
| Chickpea 20–100 cm from the §3 table's "to 100" | Accepted as a reading, not a conversion; but see Q1 |
| Free-threshing wheat 118–159 cm, without the modern cultivars | Accepted |
| Sea daffodil 40–60 cm, without the painted 120 cm | Accepted |
| Olive-wild height numbers null (2.5 cm is a stem diameter) | Accepted |
| Crocus leaf numbers null (1–2.5 mm is a width) | Accepted |
| *Thymelaea* numbers for *T. hirsuta* only | Accepted. Check §2 and the report name *hirsuta* as the Theran plant |
| Barley spike 11.09–12.82 cm, not rounded | Accepted (corr. 6, rule 7) |
| Lentil 60–75 cm | **Not accepted:** "up to" gives `min` null (E3) |
| Faba flower "up to 3–4 cm" as `min` null, `max` 4 | Accepted |
| Olive-wild months copied from olive, class "b" | Accepted; confirm (Q7) |
| Two-row barley copies six-row's cells | Text accepted; numbers are a question (Q5) |
| Einkorn and free-threshing wheat share the wheat-field row | Sharing accepted; einkorn's marks must drop to `inferred` (E2) |
| Fig and vine `leafColour` keep "bristly/felted beneath (colour not stated)", `sourced` | Accepted (rule 4) |
| Crocus flower shortened to fit 200 characters "without dropping any fact" | **Not accepted:** shades dropped (M1) |
| Unchecked claims in class (a)/(b) rows kept `sourced`, with caveats in `notes` | Accepted (order, "Known gaps") |
| Cells of mixed strength take the weakest component's mark | Accepted |
| Bitter vetch `formClass` "a", flower `weak` | Accepted for now; see Q4 |
| Qualified classes ("a (Jan–Sep)" and so on) given as a letter, the qualifier put in `notes` | Accepted |
| Crop columns mapped onto `spread`, `trunk`, `evergreen` | Accepted |
| Holm oak, sedge and saffron crocus left out; citrus not in `mustNotAppear` | Accepted (not in the check's §2 or §6); see Q8 |
| Claim numbers kept when `form` or `months` is null | Accepted |
| `corrections` holds only §3's numbered corrections; the fixes from §2 and §8 are made in the cells and explained in `notes` | Accepted |

## 5. Corrections to apply

Paths for correction entries name the entry by its `n`.

```json
[
  {"path": "plants.vine.form.height.max", "from": 35, "to": 3, "why": "E1: the 35 m is the length of a wild climbing stem (#46); the plant's height in cultivation is 1-3 m (check §2; report §3 table)."},
  {"path": "plants.einkorn.months.mar.mark", "from": "sourced", "to": "inferred", "why": "E2: check §2, 'Months only by analogy with wheat'."},
  {"path": "plants.einkorn.months.apr.mark", "from": "sourced", "to": "inferred", "why": "E2: check §2, 'Months only by analogy with wheat'."},
  {"path": "plants.einkorn.months.oct.mark", "from": "sourced", "to": "inferred", "why": "E2: check §2, 'Months only by analogy with wheat'."},
  {"path": "plants.einkorn.months.nov.mark", "from": "sourced", "to": "inferred", "why": "E2: check §2, 'Months only by analogy with wheat'."},
  {"path": "plants.lentil.form.height.min", "from": 60, "to": null, "why": "E3: #148 'up to 60-75 cm'; rule 6, 'up to' gives min null."},
  {"path": "plants.crocus.form.flower.text", "from": "real: lilac-purple, dark-veined (cartwrightianus); white/lilac, purple-striped, yellow throat (laevigatus); styles red or yellow-orange. Painted: purple/red (white, blue), red/orange stigmas", "to": "pale to deep lilac-purple, dark-veined (cartwrightianus); white/lilac, purple-striped, yellow throat (laevigatus); styles deep red/yellow-orange. Painted: purple/red (white, blue), red/orange stigmas", "why": "M1: restore 'pale to deep' and 'deep' from the report (line 709); 199 characters."},
  {"path": "ground.months.apr.text", "from": "peak bloom (annuals, late Mar–20 Apr); withering late Apr (Cretan yellow mainly from absent broom)", "to": "peak bloom, late Mar–20 Apr; yellow from annuals only (the Cretan yellow is mainly a broom absent from Thera; its strength is a liberty); withering late Apr", "why": "M2: check corr. 8, 'For Thera, the yellow is the annuals' share only. How strong it is, is a liberty.'"},
  {"path": "plants.almond.corrections[n=9].changed", "from": ["months.apr", "months.aug", "notes"], "to": ["months.feb", "months.apr", "months.aug", "months.sep", "notes"], "why": "M4: corr. 9 also rewrote Feb and Sep (Desmayo Largueta). If Q3 is settled by changing March, add months.mar too."},
  {"path": "plants.olive.corrections[n=10].changed", "from": ["notes"], "to": [], "why": "M3: no cell changed; the notes do not mention it."},
  {"path": "plants.olive.corrections[n=11].changed", "from": ["notes"], "to": [], "why": "M3: no cell changed; the notes do not mention it."},
  {"path": "plants.olive.corrections[n=13].changed", "from": ["notes"], "to": [], "why": "M3: no cell changed; the notes do not mention it."},
  {"path": "plants.almond.corrections[n=13].changed", "from": ["notes"], "to": [], "why": "M3: no cell changed; the notes do not mention it."},
  {"path": "plants.vine.corrections[n=14].changed", "from": ["notes"], "to": [], "why": "M3: no cell changed; the notes do not mention it."},
  {"path": "plants.vine.corrections[n=23].changed", "from": ["notes"], "to": [], "why": "M3: no cell changed; the notes do not mention it."},
  {"path": "plants.pine.corrections[n=12].changed", "from": ["notes"], "to": [], "why": "M3: no cell changed; the notes do not mention it."},
  {"path": "plants.six-row-barley.corrections[n=17].changed", "from": ["notes"], "to": [], "why": "M3: no cell changed; the notes do not mention it."},
  {"path": "plants.thorny-burnet.corrections[n=20].changed", "from": ["notes"], "to": [], "why": "M3: no cell changed; the notes do not mention it."}
]
```

## 6. Observations about the two documents themselves

These are not faults of the file.

1. **The order's olive example conflicts with its own rule 6.** "up to 15 m; 8–15 m" gives `min` 8 in the example, but rule 6 says "up to" gives `min` null. Applied to pine, the example would give a 20 m floor (Q6). It would help to amend rule 6 to say that `min` comes only from a stated lower bound.
2. **The report's §3 number table drops "up to" for lentil.** It reads "Lentil height | 60–75 | cm", while #148 and the §3.1 cell say "up to 60–75 cm". This is probably where E3 came from.
3. **White lily: #261 gives "trumpet flowers 8–12 cm long, tepals 55–70 mm".** A trumpet made of tepals cannot be longer than its tepals, so the source contradicts itself. The check quotes only the tepals (§2, "tepals 55–70 mm"). The file takes 8–12 cm, the cell's first length (rule 6). Work order 005 may want the checked 55–70 mm.
4. **The check's §2 sets out einkorn's analogy, but §8 does not list einkorn's months.** That is how E2 slipped through: §8 is the list the author worked from.
5. **Correction 9 says "strike … or mark them 'modern bred cultivar'"** for April and August, but leaves March's "bloom" untouched. March rests on the same spread of modern cultivars (Q3).

## 7. What was done with this check (the integrator, 2026-12-07)

This section is the integrator's, added after the check above was written. The checking agent did not write it.

- **All 18 corrections of §5 are applied** to `tools/plants/plants.json`, each only after its "from" value was found in the file as written.
- **The eight questions and one observation are settled as follows.** Each settlement makes a cell weaker or leaves it out; none adds a fact.
- **Q1, a main range with a larger "up to" beside it:** `min` and `max` hold the main range, and the larger figure stays in the text. Chickpea is 20–60 cm (it was 20–100); white lily already followed this.
- **Q2, the pea's height:** marked `weak`. The 2 m is a UK horticultural record, which the report grades "wrong climate" and the check did not open.
- **Q3, the almond's March bloom:** marked `inferred`. After correction 9 nothing checked dates it.
- **Q4, bitter vetch's flower:** left empty (`none`). The check gives it class (c), and nothing is built from a class (c) cell (D60).
- **Q5, two-row barley's borrowed cells** (height, straw, leaf): the six-row numbers stay, marked `inferred`, because the report itself says there is no separate figure.
- **Q6, the pine's lower bound:** stays empty, as the check recommends. A `min` is a lower bound stated for everything the cell covers; the olive's 8 m is one (the forest atlas gives 8–15 m for the same tree), the pine's 20 m is not (it is the lower bound of one of two species).
- **Q7, the wild olive's months:** class (b) and the cultivated olive's months, as the check's "as cultivated" says.
- **Q8, citrus:** added to what must not appear, from the earlier check (`T3c.md`, claim 30), which the check of the Claude report agreed with.
- **Observation 3, the white lily's flower:** the numbers are the tepals, 55–70 mm, which the check quotes; the report's 8–12 cm for the trumpet cannot hold beside them and is not checked.
- **After that the file holds 732 cells:** 470 sourced, 90 inferred, 21 weak, 151 empty. `node tools/plants/check.mjs` passes.
- **Not done:** nobody has compared the corrected cells a second time, and no source behind the report was opened in this check (its §2).
