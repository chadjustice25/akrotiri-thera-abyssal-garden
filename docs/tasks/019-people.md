# 019-people: the people of the town, as far as the evidence carries them, and no further
**Status:** open · **Branch:** `task/019-people`

Written on 2026-12-11 by a fork of the session Chad asked for the next work orders, from the check of research lane T4 and from the code map of its sister order, 016 (animals), made the same day. **Read by the integrator on 2026-12-17 and corrected from Chad's answers of that day: D84 governs it, with D71 (when it runs), D72 (who reviews), D73 (choices in words) and D74 (pausing).** **The people's data file, the draft's Part A, is now its own order:** `docs/tasks/030-the-peoples-data.md` (D84).

**D84: no person is shown before the archaeologists of the excavation have commented on the work** (D46). Dress waited for its research lane (D71, D84), which is now done.

**Corrected on 2026-12-26 from the T14 check** (`docs/research/verification/T14.md`, re-checked by Astra 6.3 on 2026-12-19). **What it adds:** a height for men and for women, grade C (T14#5); brown eyes and brown to black hair, grade B (T14#13); some images of men, grade B, in sport, procession or nude (T14#28, #30 to #32). **What it does not give:** a face, a build, a settled skin colour, health, or any everyday, working or child's dress. So a figure that looks like a real person cannot be built from checked rows alone. The section "What the checks passed about people, thing by thing" is the reading to build from.

**It cannot start yet. Lane T14 is run and checked. Two things are left:**
1. **Order 030,** the people's data file, written and checked cell by cell, with the T14 rows added (030's Part B, which can now be written).
2. **Its turn among the builds (D71).** Builds run one at a time; 019 comes among the orders that wait for research or for the excavation's answer, after the air (D76), the damaged town and the island after (028), the eruption (029) and 016 (animals), and before 020 and 021. The order of the painted plants (D79) opens the Imagined layer before it, and 016 adds animals to it.

**Part B, which puts people into the page, waits for one thing more:** the integrator's record that the archaeologists of the excavation have commented (D84). **It may rightly end with no person in the page.** The check of lane T4 passes what was found of people's work, food and cloth, and what the wall paintings show of dress and hair in ceremonies. The check of lane T14 adds a height (C), hair and eye colour (B) and a few images of men (B). Neither check passes a face, a build, a settled skin colour or any working dress. How many people lived in the town is known only as estimates, grade C (T2#2, T2b#73). The choices still open are Chad's, put to him in words (D73), and are called "O-new" until the integrator numbers them.

It runs as **Lane 019** on Claude Fable 5.2 at effort high (D14). Its branch is reviewed by another maker's model, **Astra 6.3 at effort high**, before the integrator checks it (D72); the first review confirms the model's exact name when it starts. It follows "Pausing and resuming" in `docs/tasks/README.md` (D74), with its checkpoint file at `.harness/notes/lane-019-checkpoint.md` in its worktree (ignored by git, so it stays on disk and is not committed). While it waits for Chad's answers or for the archaeologists, the checkpoint says so.

```harness-spec
{
 "spec_version": 1,
 "id": "019-people",
 "family": "code",
 "task_type": "procedural-world",
 "status": "open",
 "assignee": {"person": "Chad", "agent": "claude-code", "model": "claude-fable-5-2"},
 "branch": "task/019-people",
 "owns": [
  "index.html",
  "source/src/",
  "source/template.html",
  "source/build.mjs",
  "tools/people/measure.mjs",
  "docs/people/"
 ],
 "forbids": [
  "checks/",
  "docs/tasks/",
  "docs/research/",
  "docs/spike/",
  "docs/opening-page/",
  "docs/terrain/",
  "docs/town/",
  "docs/layers/",
  "docs/plants/",
  "tools/terrain/",
  "tools/town/",
  "tools/plants/",
  "tools/people/people.json",
  "tools/people/check.mjs",
  "tools/people/NOTES.md",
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
  ".gitignore",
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
  "docs/tasks/README.md",
  "docs/research/verification/T4.md",
  "docs/research/claude/T4_Claude.md",
  "docs/research/verification/T6.md",
  "docs/research/verification/T14.md",
  "docs/research/claude/T14_Claude.md",
  "docs/research/verification/T11.md",
  "docs/tasks/016-animals.md",
  "docs/tasks/030-the-peoples-data.md",
  "docs/plants/README.md",
  "docs/layers/README.md",
  "docs/town/README.md",
  "tools/town/shot.mjs",
  "source/build.mjs",
  "source/template.html",
  "source/src/main.js",
  "source/src/shaders.js",
  "source/src/world.js",
  "source/src/dev.js",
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

The town has 452 buildings and nobody in them. The page says so: "people, animals and interiors are still to come" (unless 016 or 020 has changed that sentence by the time this order runs). The standards audit lists it among the gaps: "The town is shown in one phase only: whole, newly built and empty", and it quotes the Seville Principles, which call lifeless cities "historical falsehoods" (5.2, 5.3).

This is the order where invention is most tempting and does the most harm. These were people of a real culture. No body was found in the part of Akrotiri that has been dug (T14#4, A), their script is not read, and almost everything known of how they looked comes from paintings and seal images of ceremony and sport. So the order has two aims, in this order of weight:

1. **What a figure in the town would cost is measured** (Part A), in the development page only, with a plain stand-in that claims nothing.
2. **People are built into the page only as far as the evidence, Chad's answers and the archaeologists' comments allow** (Part B), from the checked data file of order 030 and the T14 check.

**A short honest result beats a full invented one.** If the answer is that the town stays empty and the page says why, with the measurements done, the order is done.

## What the field's standards and this project's own ask first

- **The standard, §4 rule 5:** "Faces, bodies, dress and skin colour follow the evidence and say where they follow an artistic convention (T4-3)."
- **The standard, §4 rule 2:** "Shown is not present." A thing known only from art is grade B at most for the place.
- **The standard, §4 rule 4, and historical law 4:** no invented word, name or reading. The T4 check adds (correction 5): "Never show A-RE-SA-NA or any Keftiu word from Kyriakidis as a name or spoken word".
- **The Seville Principles, as the audit quotes them:** reconstructions "must be explicit or through additional interpretations show the different levels of accuracy" they rest on (4.2), and "They cannot systematically show lifeless cities, lonely buildings or dead landscapes" (5.3). Read the audit's rows for 4.2, 5.2 and 5.3 and its §5 whole before Part B. **The two pull against each other:** the field asks for life, and the evidence does not say what that life looked like.
- **The London Charter:** the audit's summary says no archaeologist takes part and nobody outside has reviewed the work. D46 has the work shown to the excavation for comment, and **D84 holds people back until they have commented**: people are the part of the world an archaeologist is most likely to object to.

## Decisions this order rests on

| | |
|---|---|
| D84 | No person is shown before the archaeologists of the excavation have commented (D46). The people's data file is its own order (030), written as 008 was. Dress waited for its research lane (T14). That lane is done and passes no everyday dress |
| Standard §4 rules 2 and 5; D26 | "Shown is not present": a thing known only from art is grade B at most for the place (rule 2), and people's faces, bodies, dress and skin colour follow the evidence and say where they follow an artistic convention (rule 5). D26 set the same grades for plants: Theran art B for Thera, art from elsewhere C. The T14 check applies D26 to people too: art of Knossos and Kea is C for Thera |
| D31, D38 | Three cumulative layers: Found, Inferred, Imagined. **D31 puts "people and animals in motion, and things known only from paintings" in the third layer**, as "liberties with no evidence for their place". So people go in Imagined. No person is ever in Found. Putting them in Inferred would amend D31 and is not offered |
| D79, D71 | The first content of Imagined is the four painted plants, in an order of their own after 013. By the time this order runs, the Imagined button is open |
| D81 | Animals (016) go in Imagined, enough to be seen and moving as their kind does. It says nothing of people: how many people, and how they move, are open below |
| D33, D34 | The day and the year are values the viewer moves. A figure follows them only where a checked cell says how |
| D43 | Keep the door open for a headset: a figure at true scale on the true ground. True scale needs a stature, and T14#5 now gives one, grade C: 163.1 cm for men and 153.1 cm for women, the means for Bronze Age Greece |
| D46, D66 | The work is shown to the archaeologists of the excavation for comment; the letter goes before the archive. The page claims no approval |
| D62 | Photorealism in every layer. **A plain mark in place of a body (O-new 1, option a) would amend D62 for people and needs a numbered decision** |
| D73 | Chad answers in words; a chooser page only where pictures decide. This order builds none unless Chad asks to see pictures |
| D14, D72, D74 | Lane 019 on Claude Fable 5.2 at effort high; Astra 6.3 at effort high reviews the branch; pausing and resuming |

## Read first

Everything in the header's `read_first`:

- `AGENTS.md`, `HANDOFF.md` and `LESSONS.md`. The lessons of work orders 005, 008 and 009 apply: a shape check is not a check; an option put to Chad is tried at every option; a control is checked as a table of states against ways in.
- `docs/DECISIONS.md`: the decisions in the table above. `docs/HISTORICAL_STANDARD.md`: the six laws, §3 (grades), §4 (rule 5 is about people) and §6 (the liberties table). `docs/STANDARDS_AUDIT.md`: its summary, its rows for Seville 4.2, 5.2 and 5.3, and §5. `docs/ARCHITECTURE.md`: the sections on one visibility function, on what the graphics card places, on speed and on headsets (§12). `docs/tasks/README.md`: "Pausing and resuming".
- **The evidence:** `docs/research/verification/T4.md`, **the whole of it** (its table, its "Corrections to apply before building", its section "Depicting people: what the evidence allows" and its "Gaps"); `docs/research/claude/T4_Claude.md` only through that check (historical law 6); `docs/research/verification/T6.md` for the paintings as paintings (cite its rows for any colour); **`docs/research/verification/T14.md`, the whole of it** (its sixteen corrections, its Gaps and its table); `docs/research/claude/T14_Claude.md` only through that check: its "Game hooks" and Summary are not to be built from; `docs/research/verification/T11.md`, row 4 and rows T11-D1 to D3, for the dog.
- **The data:** `docs/tasks/030-the-peoples-data.md`, and what it produced: `tools/people/people.json`, `tools/people/check.mjs`, `tools/people/NOTES.md` and the cell-by-cell check of the file in `docs/research/verification/` (030 names it). This order reads them and changes none of them.
- `docs/tasks/016-animals.md`, the sister order, and its record in `docs/animals/` if it is merged: its code map and its way of placing creatures in Imagined are the model for this one.
- `docs/plants/README.md` (§2, how the plants are placed and drawn), `docs/layers/README.md` (how a layer shows and hides a thing) and `docs/town/README.md` (the buildings' ids, the streets and squares as the data has them). You may not change them.
- The code the map below names: `source/src/main.js` (`setLayer`, the plants' passes, the walker's grid), `source/src/shaders.js` (`W_PLACE`, `visL`, `holes`, `turn`, `struct G`), `source/src/world.js` (how a mesh is built), `source/src/dev.js` (`dev.state` and the functions a script calls), `source/template.html` (the layer row and the About text) and `source/build.mjs` (its fixed `FILES` list at line 17 and its development-only `SPIKE` map at line 23).
- `tools/town/shot.mjs` (pictures and scripted moves from `dev.html`; its header says how). You may not change it.
- `checks/build.sh` and `checks/views.mjs`: you may not change either.

### What the checks passed about people, thing by thing

The T4 check confirmed 91 of 109 rows and found 18 partly right, none unsupported, and no invented source. The T14 check confirmed 51 of 59 rows as stated, found 3 wrong (#11, #19, #20) and regraded 2 (#17, #25), all five usable only as corrected; the integrator regraded four more by D26 (#21, #22, #26, #27, B to C for Thera, 2026-12-26). It could not check 3 (#6, #8, #9), which are not used. Claim numbers are the checks' rows. "Form" means whether anything checked says what the thing looked like on a living person at Akrotiri. **Order 030 copies every row into `tools/people/people.json`, cell by cell; this table is a summary made by an agent from a shortened reading, and the lane builds from the checked file, not from it.**

| What would be shown | Claims | Grade for Thera | What the check passed | Form | In this order |
|---|---|---|---|---|---|
| That people lived here | T4#24; T14#4; T7#28, #31 | A (no bodies) / B, C (why) | No bodies in the part that is dug, about a tenth of the smallest estimate of the town (T7, correction 7). Two readings stand: the people left the island (Rutter), or the last of them were caught on it (Doumas, T7#31, C). Two human pieces are listed among the town's animal bones, with no phase given (T11#4, A [verify]) | — | the ground for an empty town. The page does not say which reading is right |
| How many people the town held | T2#2, T7#32: about 2,000 for 10 ha; T2b#73: 5,890 to 11,700 for 20 ha, 2,000 to 18,000 across all models | C | estimates from the town's size, not a count | none | the estimate is an upper bound for the town, not a target. How many figures are shown is a liberty (O-new 2) |
| Height | T14#5 | C | men 163.1 cm (s.d. 6.3, n = 77), women 153.1 cm (s.d. 7.2, n = 42): means for Bronze Age Greece, about 3200 to 1100 BCE. The skeletons are mostly from Lerna and Attica, 3 from Crete and none from the Cyclades (T14#7, B). The Therasia man was "de moyenne taille", unmeasured (T14#2, B [verify]) | a number | **may be used,** as C |
| Build, health, faces | none for Thera. T14#10, #11: faces rebuilt from skulls at Mycenae (C, mainland). T14#12: a painted profile is not a real face (C). T4#26 is diet on Crete two periods later (C). T4#25 is one painted boy (C) | none | nothing for Thera. The T4 check: "faces, stature and health cannot come from Akrotiri"; the T14 check: health in the window, no source opened | none | **not built** from evidence. A face or a build would be a liberty (O-new 1) |
| Colour of hair and eyes | T14#13 (B): five people of Lasithi, Crete, 2000 to 1700 BCE. T14#14 (C): three Mycenaeans | B | brown eyes in all five; brown to black hair, two of the five predicted a light shade. A prediction from DNA of low coverage (T14#15) | a colour in words | **may be used,** as B |
| Skin | Painted: T4#20, T4#21, T6#34 (B). Meaning: T14#20, #21, #22 (C, art of Knossos), #23 (C). DNA: T14#17, #18 (C), #19 (B) | B, as a painter's convention; C, from DNA | The convention (white for females, dark red-brown for males) has more than one reading and none is settled: gender, or status as much as gender. At Knossos two white figures and one red all wear male dress. In the Naked Boys a difference of tone is read as age. DNA predicts "dark skin" for one person of northern Greece (1924 to 1831 BCE) and two much older ones, one of them from the Cyclades; all three also carry alleles tied to lighter skin | none that is settled | **No figure's skin is taken from the paint, and none is set by sex.** The check: the DNA gives no support to painting the skin from the frescoes or against it. A skin tone is therefore a liberty (O-new 1) |
| Women's dress | T4#1, T4#3, T4#4, T4#5, T4#6; T14#29 | B, festival or ritual | painted costume from "ceremonial scenes in a few large buildings". The T4 check: "not what a farmer or potter wore at work" | painted only | **not put on townspeople.** T14 adds no everyday dress |
| Men's dress | T4#76 (a white loincloth on an older man in Xeste 3); T14#28 (two nude fishermen, and warriors with shields and helmets, West House); T14#30 (a seal from Xeste 3, "perhaps" a loincloth); T14#31, #32 (sealings from Akrotiri: a bull-grappler in a loincloth; a man in a procession in "either a robe or a 'sacral knot'", with ankle boots). Kea and Knossos: T14#20, #25 (C), #26, #27 | B; C for Kea and Knossos | sport, procession, war and a ritual scene. Kilts on Thera: still not opened | painted or sealed only | **not put on townspeople.** The report's "loincloth (working, sport)" is not carried by the check: no source shows a man of the town at work |
| Working dress, children's dress, footwear | none. T14, Gaps: "still unsourced". Footwear: one pair of ankle boots on one sealing, in a procession (T14#32, B) | none | nothing | none | **not built.** Any everyday dress is a liberty (O-new 1) |
| Cloth, as found | T4#7 to T4#10 (linen and wool fragments, weave counts, hems, fringes), T4#11, T4#12 (loom weights), T4#14; T4#13 is modelled (C); T4#15 is purple as pigment, "not dyed cloth". Correction 3: the fine linen "may be ritual cloth, not everyday dress" | A for the cloth | linen and wool, plain weave, sewn and decorated hems | the cloth, never a garment's cut | the one grade-A thing a figure's dress can rest on |
| Jewellery | T4#2, T4#3; T14#37 to #41 (earrings); T14#58 (beads found, A [verify]) | B; A for the beads | most painted women of Thera wear earrings, and so do one boy boxer and one male figure (T14#40). In Xeste 3 the younger girls with uncovered hair wear them and the older ones do not (T14 §2 item 11). The beads lay in a deposit with double axes and horn cores: not evidence of daily wear (T14 §2 item 10) | painted only | not built, unless a dress is (O-new 1); then earrings go to girls and young women, never to all women |
| Hair, how it was worn | T4#16, T4#17, T4#18, T4#19; T14#36; T14#31 (long braids), #32 (short hair) | B | blue scalps read as shaved, locks read as marks of age, on figures of both sexes. The T4 check: not "shaved heads on every figure" | painted or sealed only | not built as a rule for the town. No check says how a grown man or woman wore their hair every day |
| Children | T4#17, T4#19, T4#76; T4#83 (ages, C) | B / C | the paintings, in ritual scenes | none for everyday | **No child is built in this order** |
| The old | T4#5; the check: conventions "read by Davis, Younger and Gallou", used "only with that label, never as a caricature" | B | a reading of a convention | painted only | not built |
| What people did, and where | cooking T4#39 to T4#45; grinding T4#30; weaving T4#11, T4#14; fish T4#33 to T4#38; reaping T4#52; metal T4#53; weighing T4#54 to T4#56; writing T4#58 to T4#66 | A for the tool and its find spot; B for who used it and how | the things and the rooms | no posture, no gesture | by building id in the data. Almost all of it is indoors, and the world has no interiors (020) |
| "Merchants" in Complex Delta | T4#54, T4#65 | B, hedged | Michailidou's "perhaps"; the check: "keep the hedge" | — | not built |
| Rites | T4#74 to T4#82 | B / C | "competing readings". The check: "never stage a specific rite as fact" | — | **must not be staged** |
| Music and sound of people | T4#95 to T4#102 | B / C | instruments in art; "No texts of Bronze Age music" | — | **no music, no voice** (music is O35, Chad's) |
| Words, names, speech | T4#69, T4#70, T4#104; T4 correction 5; T14#47, #50, #54 | — | Linear A is undeciphered. The tablets count goods, and no source opened reads one as a list of people, though the first editions were not opened (T14-6) | — | **forbidden.** No name, no word, no label that reads as theirs. A sign group is never shown as a word or a name |
| The dead | T4#24 ("No bodies"); T14#1 to #3 (B): one old man found crushed in a house on Therasia before 1869, his bones since lost; T4#92 (C): infant jar burials of a much earlier period, "no LC I cemetery in opened sources" | — | no body from the eruption at Akrotiri | — | **no body, no grave and no victim is shown,** in any year the page can reach. The Therasia man may be told of in words, never drawn |
| Dog (sent here from 016, Chad 2026-12-26) | T11#4: 17 bones and teeth; T4#103 | A [verify] | that dogs were in the town | a look, grade C, from other places: T11-D1 (about as big as a small shepherd dog, mainland, later) and T11-D2 (white, slender, long-legged, narrow muzzle, loose curved tail: painted hunting dogs of Kea). No height in centimetres, no ears | **may be built with the people, as C.** Its height and its ears are liberties, and so is giving the town's dogs the look of a painted hunting dog. It waits for people to be shown (a dog alone would look wrong) |

In one sentence: the checks pass **what people left** (grade A), **how painters and seal-cutters showed some of them** at ceremonies and sport (grade B), and, from other places, **a height, a hair colour and an eye colour** (C, B, B). They pass **no face, no build, no settled skin colour and no ordinary dress**. The T4 check's own judgement: "The report's "empty town" hook fits the evidence best."

**The integrator's rulings, 2026-12-26 (each a liberty to be listed where it says so)**

1. **Height.** Men are drawn round 163.1 cm and women round 153.1 cm, spread by the checked s.d. (6.3 and 7.2). Grade C. That a mostly mainland mean stands for Thera is a liberty. The figures of T14#6 and #8 are not used: they could not be checked.
2. **Hair and eyes.** Brown eyes. Hair from black to brown, some of it lighter. That five Cretans stand for Thera, and in what shares, is a liberty.
3. **Skin** is never set by sex, and never copied from the wall paintings. Any tone is a liberty.
4. **Art of Kea and Knossos dresses nobody here** (D26; T14#20, #25 to #27).
5. **No robe, loincloth, boots or nudity is shown as everyday or working dress** (T14#27, #28, #30 to #32).
6. **A cell marked `weak` is not built from** unless Chad's answer names it, and then the notice says what it rests on.
7. **[verify] is carried, not dropped** (T14#2, #58, #59; T11#4).

### How the page works today, as mapped on 2026-12-11

This map is copied from order 016's, made by a fork that read the code and ran nothing, with two points added from the maps of orders 012 and 013. **A map made by an agent is a claim: check each point against the code before relying on it.** Many orders run before this one (D71) and will have changed it.

- **No creature or figure code existed** in `source/src/` on 2026-12-11. 016 (animals) runs before this order: read what it built. Upstream's fish schools can be read with `git show upstream/main:source/src/world.js`; they were instances moved in the vertex shader on fixed paths.
- **The plants are the nearest thing to a crowd.** A compute pass (`W_PLACE` in `shaders.js`, pipeline `pPlace` in `main.js`) places every plant every frame and keeps nothing between frames. A figure placed that way can move only as a function of the time and its cell, or it needs a small buffer of its own that a compute pass steps.
- **A walker is stopped by walls through a grid the page already holds** (order 012's map: `TGRID`, `TROW`, `SHOWN`). A figure that walks streets needs the same grid, or it walks through houses. Whether that grid can be read on the graphics card is not mapped: find out.
- **The paving is drawn by the ground's shader, not the town's mesh** (order 013's map), so "a street" is not a thing the page can hand a figure. 022 (streets, squares and names) runs before this order and may have changed that: read its record.
- **The layers:** `setLayer()` in `main.js` is the one way in. On 2026-12-11 its comment said "Imagined holds nothing yet, so its button waits and K passes it by"; order 027 (the painted plants, D79) changes that before this one runs. A thing is shown by `visL`, fades through `holes()` and takes its turn by `turn()` in `shaders.js`. The shared block `struct G` was full at 96 floats when order 009 was mapped.
- **Shadows:** the island's one shadow map is too coarse to hold a tree (`docs/plants/README.md` §2), so it will not hold a person.
- **Development-only code:** the development build adds `source/src/dev.js` and the spike files named in the `SPIKE` map at `source/build.mjs:23`; the released build bundles only the `FILES` list at `source/build.mjs:17`. A new file in `source/src/` is bundled only if its name is in one of them.

## You may change

- `source/src/` (the page's code; in Part A only the development file and files that only the development page includes)
- `source/build.mjs`: **two lines only**: the map of development-only files (line 23), to name a development-only file of Part A, and the fixed list of released files (line 17), to name a released file of Part B. Nothing else in it.
- `source/template.html` (Part B only: the sentences named there, and nothing else)
- `index.html` (rebuilt from the source folder, never edited by hand; **it must not change in Part A**)
- `tools/people/measure.mjs` (new: Part A's measuring script). The rest of the people's tools folder is order 030's, and this order reads it only.
- `docs/people/` (new: the record)

Everything else belongs to the integrator. The picture tool in the town's tools folder is used as it is. If this work shows that a file outside this list is wrong, say so in the Result.

## What the lane owes

unghost's `~/Developer/agent-lab/unghost/docs/harness/CONTRACTS.md` §1.4 holds for this order. In short:

1. The deliverable is commits on the task branch, made by path. Uncommitted work is not done.
2. Never weaken a check or its input to make it pass.
3. Never bend the page to fit a check. If the order, a check and a rule cannot all be met, stop on that item and write it in the Result under **Spec conflict**.
4. A blank this order leaves is a question for the Result, not a thing to fill from a neighbouring file or from your own knowledge. That holds above all for a height, a skin, a garment, a number of people, a gesture and a name.
5. Write what got in the way in the Result under **Harness note**.
6. **Never push and never merge.** The integrator checks the branch; Chad merges it into `main` and pushes (`AGENTS.md` §3). The closing report does not tell Chad to merge, and does not tell him which page to open or judge: he asks the integrator.
7. Keep the checkpoint file and stop cleanly when asked to pause ("Pausing and resuming", `docs/tasks/README.md`). The session that resumes reads the checkpoint first, then this order.
8. The Result comes back in the lane's final report; the integrator pastes it into this order.

## Build

Commit each part by itself. Run `checks/build.sh` on its own line before every commit.

### Part A: what a figure would cost, in the development page only

- In `source/src/dev.js`, or in a development-only file named in the `SPIKE` map at `source/build.mjs:23`, draw a **plain stand-in**: an upright form with no face, no skin, no dress and no gesture. Draw it at two heights, 1.63 m and 1.53 m (T14#5, grade C: the means for men and women in Bronze Age Greece), and write that beside the numbers. Part B takes its heights from `tools/people/people.json`, not from here.
- Measure at views 7, 8 and 9, at each detail level, with 0, 50, 200 and 1,000 stand-ins, standing and moving, by both routes of the map (motion from the time alone; a stepped buffer). Take the baseline in the same run, run each set more than once, and report the runs that disagree. Use 010's `#measure` and its budget. Write the script as `tools/people/measure.mjs`. If 016 is merged, measure with its animals in the world.
- Find out whether a moving stand-in can be kept out of walls with the grid the walker uses, and what that costs.
- The released page must be byte for byte what it was: the gate proves it. `#diag` gains no band here, because no pass is added to the released page.
- **Then stop,** write the questions below with Part A's figures in the checkpoint and the Result, and the integrator puts them to Chad in words (D73).

### Questions for Chad, in words (D73)

Each is written with its options defined in a sentence, what each rests on, and what it costs (a cost only from runs that agree). Where options combine, say how. If Chad asks to see pictures, the stand-in is used; no face, dress or skin is drawn to illustrate an option that has no checked source.

| | Choice | Options |
|---|---|---|
| O-new 1 | **How a person is shown** | (a) **(leaning)** A plain mark of presence: an upright form at the checked height (T14#5, C), with no face, skin or dress. It claims least. **It amends D62 for people.** (b) Still figures at D62's look. (c) Moving figures at D62's look. **Options (b) and (c) need four things that neither check gives: a face, a build, a skin tone and an everyday dress.** Height (C), hair and eye colour (B) and the kind of cloth (linen and wool, A) are given. So choosing (b) or (c) means a numbered decision that allows those four as liberties, each written in the standard and named in the notice. |
| O-new 2 | **How many** | (a) **(leaning)** Few. (b) Some. (c) Many. The town's people are estimated at about 2,000 for the 10 ha that is drawn (T2#2, C): that is a ceiling, not a target. Whatever number is shown is a liberty, and the frame-pace floor sets the upper bound (Part A). |
| O-new 3 | **What they may be shown doing** | (a) **(leaning)** Standing and walking in the open, and nothing else. (b) Also tasks tied to grade-A finds at their find spots (grinding, carrying); every posture is a liberty, and most find spots are indoors. No option stages a rite, a procession, music, a burial or a flight from the eruption. |

Decided already, and not asked again: **whether people wait for the archaeologists** (they do, D84); **which layer** (Imagined, D31); **dress from evidence** (D84: it came from the T14 check, which passes none for every day, so an invented one is part of O-new 1); **skin from paint** (never: the T14 check passes no settled reading of the painters' red and white); **who writes the data file** (order 030, D84).

### Part B: the build, only after Chad's answers and the archaeologists' comments

**Part B starts only when** Chad has answered O-new 1 to 3, order 030's Part B is written and checked, and the integrator has recorded that the archaeologists of the excavation have commented (D84). Their comments may change what Part B builds: the integrator writes them into this order or a decision before the lane resumes. Part B is written here as limits, because what it builds depends on answers that do not exist. **If the answers ask for anything the table above marks "not built", or anything the T14 check does not pass, the lane stops and says which research is missing, unless a numbered decision allows that thing as a liberty.**

- Whatever is built goes through `setLayer()` in `source/src/main.js` and the layer's fade like every other thing, shows in Imagined only (D31), never appears in Found, and never during a play of the dig.
- Every figure is built from cells of `tools/people/people.json` marked `sourced` or `inferred`, and nothing from a cell marked `none` or, unless Chad's answer names it, `weak`. What a numbered decision allows as a liberty is written as a liberty, never as a cell.
- Each kind of thing invented (a height, a gait, a number, a place, an hour of the day) is one liberty, listed for the integrator to copy into the standard.
- In `source/template.html`, read the notice and the About text as they are when this order runs (016 and 020 may have changed "people, animals and interiors are still to come"). Change only the words this order makes untrue, change no other sentence, and quote each change before and after. The notice gains one sentence that says what the figures rest on and what they do not, built from the data's fields where it can be.
- A new released file: add its name to the `FILES` list at `source/build.mjs:17`, and change nothing else there.
- A table of states against ways in is owed before the build is called checked:

| | Layer chosen by menu | Layer by key `K` | A play of the dig | The date or hour moved | The year moved (018) | On foot among them | Menu open |
|---|---|---|---|---|---|---|---|
| Found | none shown | none shown | none shown | none shown | none shown | — | — |
| Inferred | none shown | none shown | — | none shown | none shown | — | — |
| Imagined | shown | same | — | say what changes, and from which cell | say what they do in the years of the end, if 028 and 029 are merged | say whether a walker passes through | frozen or moving: say which |
| While a layer fades | say what a viewer sees in every cell | | | | | | |

- The views floor holds: `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60`. `#diag` gains a band for any new pass.

### The record

Write `docs/people/README.md`: what the data holds and what it refuses (from 030), the measurements with their runs, Chad's answers in his words, the archaeologists' comments as the integrator recorded them, every liberty, who looked at what, and that no iPad or phone has seen it.

## Known gaps

- **No face, no build, no health.** Height has a checked figure (T14#5, C), from a mostly mainland sample with nobody from the Cyclades (T14#7). Until a source or a numbered decision gives a face, a build, a skin tone and an everyday dress, no figure at D62's look can be built honestly.
- **No ordinary dress.** The paintings show ceremony. The T4 check says so three times. T14 looked and found none. Rehak 1996 (breechcloths and kilts) and Newman 2017 (what the colours mean) were not opened by anyone (T14 §3).
- **No count of people,** only estimates, grade C (T2#2, T2b#73).
- **The dog's form is borrowed.** Its bones are known (T11#4). Its look comes from Kea and its size from a later grave on the mainland (T11-D1, D2; one reader only). Nobody on the project has read a height for it: Hamilakis 1996 may give one.
- **No interiors**, where almost every grade-A trace of work was found (020 opens one house).
- **No archaeologist has read any of this.** The T4 and T14 reports and their checks are all by AI agents. D84 waits for their comments.
- Nobody has opened the page with a figure in it on any device.

## Done when

- Part A's measurements are in `docs/people/README.md` with every run, made by `node tools/people/measure.mjs`, or Part A is stopped with its reason.
- After Part A, `checks/build.sh` prints PASS and `git diff main -- index.html` prints nothing.
- The questions are in the Result with Part A's figures, and Chad's answers are quoted in `docs/people/README.md` (`git log --oneline main..HEAD -- docs/people/README.md` shows the commit).
- Part B is either not started, with the reason (which of its conditions above is not met), or built inside Chad's answers, the archaeologists' comments and the limits above: its table of states filled in from a scripted run that reads `dev.state()` every half second, and `node checks/views.mjs --views 9 --min-fps 55 --min-scale 60` printing PASS at each option built.
- `git diff main -- source/build.mjs` shows, at most, a name added to the `SPIKE` map and a name added to the `FILES` list.
- No ancient word, name, rite, voice, music, grave or body is in the page: the Result gives the `grep` over `source/template.html` and `source/src/` that looked, and what it looked for.
- Everything is committed on `task/019-people` (`git log --oneline main..HEAD`), and `git status` shows nothing uncommitted. Nothing is pushed or merged.
- The final report gives the Result: what was built part by part and what stopped; every sentence of the page added or changed, quoted before and after; every liberty; the measurements; any **Spec conflict** and **Harness note**; and who looked at what (`AGENTS.md` §6). The integrator pastes it into this file.

If a part cannot be done inside its limits, **stop that part and report** instead of working round it.

## Out of scope

The people's data file (030). Animals (016), except the dog, which is this order's. Interiors and wall paintings (020). Sound and music (017; O35). Ships and the harbour (021). Any text in an ancient language. The damaged town and the eruption (028, 029): no person is shown in them.

## Result

_(The lane's final report, pasted here by the integrator.)_

## Review

_(The reviewer's findings and the integrator's check.)_
