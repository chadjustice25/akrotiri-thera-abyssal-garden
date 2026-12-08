# The plants and the ground

The record of work order 005 (`docs/tasks/005-plants-and-ground.md`), written by its worker, a Claude Fable 5.2 session, on 2026-12-07. It says what was built, what each thing rests on, which liberties were taken, what it costs, and who has looked at it.

**Almost nothing here was measured on a Bronze Age plant.** What was found at Akrotiri is seeds, wood, charcoal and leaves. Every size, colour and month below is a living plant's in today's climate, and where things grew is not recorded anywhere. Each plant and each rule therefore carries its checked claim, or is written down as a liberty.

## 1. What was built

| Part | What | Commit | Page size after it |
|---|---|---|--:|
| before | `main` at `1add481` | | 180,717 bytes |
| A | The ground: thin, sandy, dark soil; bare rock on steep high slopes; grass and herbs that follow the year | `a3a1aaa` | 182,090 (+1,373) |
| B | Plough-land in strips with barley, the wheats, *Lathyrus clymenum*, vines and groves of olive, fig and almond; wild trees and tall shrubs; giant reed and tamarisk on wet ground | `535e6d7` | 196,914 (+14,824) |
| C | The low scrub: thyme, savory, thorny burnet, *Thymelaea*, asphodel, a lavender; sharp rush on wet ground | `3f8f586` | 197,778 (+864) |
| words | The notice's sentences, the chooser panel in `dev.html`, the giant reed lowered to its documented bound, this record | the last commit | 198,370 (+592) |

Parts A to C add 17,061 bytes of the 30,000 the order allows; with the notice's words the page is 198,370 bytes of its 256 kB (262,144 bytes) budget.

**Left out, and why:**

- **Part D, the painted plants** (crocus, white lily, sea daffodil, myrtle). It was offered, not required. Building it means giving the Imagined layer its first content, which changes the layers' rules, the Imagined button and a second sentence of the notice ("Imagined … holds nothing yet"); the order puts changes to the layers' rules out of scope and allows one sentence of the notice. It is a small order of its own: four recipes in `tools/plants/rules.json` and the switch that shows them only in Imagined.
- **Pea.** The order lists it among the crops. Its checked data has one usable month (the April harvest), which is not enough to draw a crop through a year, so it is not built. The pulse fields carry *Lathyrus clymenum* only.
- **Einkorn and emmer as plants of their own.** They are drawn with free-threshing wheat as one plant, "the wheats" (liberty V-L9): no source tells them apart in the field, and emmer has no months.
- Everything the order puts out of scope: class (c) plants, terraces and walls, the Potamos torrent, the buried olives' find spots, animals, people.

## 2. How it works

- **Rules, not data.** The page stores no map of plants. `tools/plants/rules.json` holds every rule and dial with its claim or liberty; `tools/plants/build.mjs` checks it against `tools/plants/plants.json` (which this order does not change) and writes `source/src/plants-data.js`, 3,249 bytes in the page. `node tools/plants/build.mjs --check` builds twice, compares, and compares with the file.
- **The build refuses what the evidence does not allow:** a number resting on a cell of `plants.json` marked `none`; a month marked `inferred` or `weak` without liberty V-L6; an empty month without V-L7; a height outside the checked cell unless the recipe names the claim or liberty it uses instead (`heightBy`).
- **Eight kinds of ground**, each a function of the land the page already holds (steepness, height, the lie of the ground, distance from the town and from Fira): barley, wheat, pulse, vineyard, grove, low scrub ("phrygana"), tall scrub ("maquis"), wet. One function, `hab()`, is used by the ground's shader and by the placing, so the ground under a field and the crop on it always agree.
- **The graphics card places every plant, every frame.** A compute pass looks at four sizes of cell round the viewer (0.5, 1.5, 4 and 10 m, out to 48, 144, 384 and 960 m), throws dice for each cell from the cell's own number, asks what kind of ground it is, picks a plant, and writes it to one of five lists by how large it looks: three sizes of crown and two of tuft. What is out of sight is never placed. Nothing is kept from one frame to the next, and no JavaScript runs per plant.
- **Two forms.** A *crown* is a trunk and up to seven lumpy lobes (trees, bushes, cushions). A *tuft* is up to twelve blades from one foot (cereals, reed, rush, asphodel). Each plant is a row of dials: height, width, the shape's four dials, three colours, and where it grows.
- **The year.** The same day of the year that moves the sun moves the ground and every plant: each plant's months are in its row (how grown or leafy, how far its leaves have turned, how much flower or ear), and the day glides between the middles of two months. JavaScript fills one fixed table a frame, only when the day has changed. Nothing is rebuilt or paused.
- **Layers.** Plants are in Inferred. They fade through the same screen of holes as the town (`holes()`), by the same visibility function (`visL`), and take their turn in the wave (`turn()`). At rest they are drawn by pipelines that cannot discard, except the two nearer sizes of crown, whose ragged edge is cut out of the lobes. Found keeps its plain tones and has no plants.
- **Beyond the reach of single plants** the ground carries their colour (liberty V-L14), so a far hillside does not go bare.
- **Shadows.** The island's one shadow map is far too coarse to hold a tree. Each plant takes the sun that reaches its place from that map, and the two nearer sizes of crown lay a soft dark oval on the ground, longer when the sun is low: a stand-in, not a true shadow.
- **No code was taken from any fork of the engine.** `source/src/spike-place.js` gave the idea (compute placement, indirect draws); none of its code is used.

**Keeping the door open (D43).** One camera: the placing, the plants, their shadows and the ground read the same frame block. One effect belongs to a flat screen and is named so in the code: `px()` in the plants' shader, the width of a pixel at the plant, used to fade leaf and flower flecks before they are smaller than a pixel. The three choices are plain variables (`LEAN`, `COVER` in `main.js`), set by plain functions in `dev.js`. Every plant stands at true scale on the true ground.

## 3. The plants

Grade is the plant's grade on Thera from `plants.json` (`gradeOnThera`). "Form, months" is the class the check gave each (a: checked; b: partly checked). Claims are `T3c_Claude#…` unless marked (`docs/research/verification/T3c_Claude.md`); "corr." is one of that check's corrections. The data is from living plants of the regions the claims name: mostly Crete and mainland Greece.

| Plant (modern name) | Latin | Grade on Thera | Form, months | Drawn as | Where | Claims | Liberties |
|---|---|---|---|---|---|---|---|
| Olive | *Olea europaea* | A | b, b | crown, 3–6 m | groves | 8, 10, 20, 21; T3b#32a, T3b#32c | V-L1, 2, 5, 6, 16 |
| Fig | *Ficus carica* | A (wood, seeds) | a, a | crown, 3–5 m | groves | 34, 38–42 | V-L1, 2, 5, 7 |
| Almond | *Prunus dulcis* | A | a, b | crown, 4–8 m | groves | 52, 54; corr. 9 | V-L1, 2, 5, 6, 7 |
| Grape vine | *Vitis vinifera* | A (pips); growing B | a, a | low bush, 1–1.25 m | vineyards | 44, 48–50; T3b#35a; corr. 23 | V-L1, 2, 5, 6, 7, 10 |
| Six-row barley | *Hordeum vulgare* | A | b, b | tuft with ears, 0.4–0.8 m | barley fields | 92, 111, 116, 134, 135, 138; T3#4 | V-L1, 2, 5, 6 |
| The wheats (free-threshing wheat; einkorn and emmer drawn as it) | *Triticum* cf. *aestivo-compactum*, *T. monococcum*, *T. dicoccum* | A (one grain); A; A (traces) | b, b | tuft with ears, 0.85–1.35 m | wheat fields | 94, 95, 96, 127, 129, 144; corr. 5 | V-L1, 2, 5, 6, 9 |
| *Lathyrus clymenum* | *Lathyrus clymenum* | A | a, b | low sprawl, 0.3–0.6 m | pulse fields | 97, 112, 156, 157; corr. 1 | V-L1, 2, 5, 6, 16 |
| Deciduous oak (a named stand-in: *Q. pubescens*) | *Quercus pubescens* | A as wood; species unknown | b, b | crown, 15–20 m | tall scrub, rare in low scrub | 56, 62, 63 | V-L1, 2, 5, 6, 7 |
| Kermes oak | *Quercus coccifera* | A as evergreen-oak wood | a, a | bush, 1–2 m | tall scrub, some in low scrub | 58 | V-L1, 5 |
| Pine (Aleppo or brutia) | *Pinus brutia* / *P. halepensis* | A as wood; growing B | b, b | conical crown, 8–16 m | tall scrub, rare in low scrub | 64, 65, 66; corr. 3; T3b corr. 6 | V-L1, 5 |
| Phoenician juniper | *Juniperus phoenicea* | A as charcoal; growing B | a, b | conical crown, 5–8 m | tall scrub, rare in low scrub | 69, 70, 71; corr. 15 | V-L1, 5 |
| Terebinth | *Pistacia terebinthus* | A as *Pistacia* charcoal | a, a | crown, 2.5–5.5 m | tall scrub | 82, 83 | V-L1, 2, 5, 6, 7, 16 |
| Mastic | *Pistacia lentiscus* | A as *Pistacia* charcoal | a, b | bush, 1.5–4 m | tall scrub | 82, 85 | V-L1, 5, 16 |
| Tamarisk | *Tamarix* sp. | A | a, c | crown, 4–7 m | wet ground | 75, 76 | V-L1, 5, 8 |
| Giant reed | *Arundo donax* | A as material; growing B | a, b | tuft with plumes, 2–3 m | wet ground | 212, 213, 215, 216, 217; corr. 4 | V-L1, 2, 5, 6 |
| Thyme | *Thymbra capitata* | taxon A; species C | a, a | cushion, 0.2–0.5 m | low scrub | 171, 172, 173, 175, 176 | V-L1, 2, 5, 6, 7, 16 |
| Savory | *Satureja thymbra* | taxon A; species C | a, a | cushion, 0.2–0.35 m | low scrub | 178, 179 | V-L1, 2, 5, 7, 16 |
| Thorny burnet | *Sarcopoterium spinosum* | taxon A; species C | a, b | cushion, 0.3–0.6 m | low scrub | 182–187 | V-L1, 2, 5, 6, 7, 16 |
| Thymelaea | *Thymelaea hirsuta* | A (leaves) | a, b | bush, 0.4–1 m | low scrub | 192–195 | V-L1, 2, 5, 6, 16 |
| Lavender (species open; drawn from *L. stoechas*) | *Lavandula stoechas* / *L. spica* | taxon A; species open | b, b | bush, 0.3–0.7 m | low scrub | 180, 181 | V-L1, 2, 5, 6, 7, 16 |
| Asphodel | *Asphodelus aestivus* | taxon A; species C | a, b | leaf clump and one flowering stem, 1–2 m | low scrub | 199, 200, 202, 203, 204 | V-L1, 2, 5, 6, 16 |
| Sharp rush | *Juncus acutus* | A (cf.) | a, a | tussock, 0.5–1.5 m | wet ground | 205, 206, 207 | V-L1, 2, 5, 6, 7, 16 |

The tamarisk's months are class c, so none of them is used: it is drawn in leaf all year (V-L8). Modern names only are used in the page and here; no ancient name of any plant is known.

## 4. The rules

Every number is in `tools/plants/rules.json` beside its claim or liberty.

| Rule | What it does | Rests on | Grade | Liberty |
|---|---|---|---|---|
| Soil | Thin, sandy and dark over dark lava; a paler sand and the red Cape Riva tuff mixed in by soft noise | T3b#14a, T3b#44c, T3b corr. 2 (texture and thinness) | B | V-L1 (every colour; also T-L8) |
| Bare rock | The soil ends on steep ground, at a steepness that falls with height (180 to 520 m) | T3b#14a, T3b corr. 2 ("steep high slopes were bare rock or thin soils") | B | the numbers are dials |
| Grass and herbs | The ground's own colour through the year: green from the autumn rains, in flower in spring, straw from May, grey-brown by August. Sixteen keys, each resting on a month of `plants.json`'s `ground` | T3c_Claude#222–228, corr. 8; lowland south-west Crete | C | V-L1, V-L2, V-L3, V-L4 |
| The lean | Thera is drier than Crete, so the curve is **leaned drier**: the dry season comes two weeks sooner and its dry cover is a fifth thinner. Choice 2 | none | – | V-L3 |
| No April broom | Crete's April yellow is mainly a broom that is not attested on Thera; only the annuals' share is drawn, faint | T3c_Claude corr. 8 | C | V-L4 |
| Fields | Gentle ground (under 260 m) within 1.7 km of the town and 0.9 km of Fira is plough-land, in blocks of one direction cut into strips 26 by 78 m with an unsown balk round each. A strip is tilled whole or not, by the ground at its own middle | T3b#10a and T3b corr. 1 (a ploughed layer with olive trees in it near Fira); T3#1, T3#4 (the crops); Doumas on the flat land round Akrotiri | B | V-L11 (where, how large, which crop, each crop's share) |
| Near Fira | Most strips there are groves | T3b corr. 1 | B | V-L11; "fira" is the middle of today's town as a place to be near: the buried trees' find spots are not placed |
| No walls | No terrace wall, field wall or check-dam is drawn | T3b#10a: none is attested | – | – |
| Groves | About 90 trees a hectare, mostly olives, with a few figs and almonds | T3b#32a (40–250 trees a hectare in rain-fed groves) | C (modern groves) | V-L11 |
| Vineyards | About 2,700 vines a hectare, standing free | T3b#35a (2,500–3,333, modern rows) | C | V-L10 |
| Crops' year | Autumn-sown; in late May the barley stands ripe and uncut | the crops' month claims; T3#4 | B/C | V-L2, V-L6 |
| Wild ground | Low scrub wherever there is soil outside the fields; tall scrub with trees in patches about 420 m across | T3#7 (the scrub's plants, found in the kitchen); T3b corr. 3 (open maquis with scattered oak, pine and juniper) | A taxa, B place | V-L13 |
| Cover | How much of the open ground stands under shrubs: 12, 30 or 60%. Choice 1 | T3b#38c, T3b#39a (modern Greek scrub) | C | V-L12 |
| Wet ground | A hollow at least 5 m below the ground about it and under 45 m above the sea carries giant reed, tamarisk and sharp rush. The Potamos torrent is not built | T3b#24a, T3b corr. 5 (today's torrents and springs carried back) | B | V-L13 |
| Far colour | Beyond a plant's reach the ground carries its kind's colour | – | – | V-L14 |

## 5. New liberties

`P-L` is taken by the opening page, so the plants' liberties are numbered **V-L** ("vegetation"). They are stated in `tools/plants/rules.json`; **the integrator is asked to enter them in the liberties table of `docs/HISTORICAL_STANDARD.md`**, which this order may not change.

| No. | Liberty | Reason |
|---|---|---|
| V-L1 | The colours of the soil, of dry and green herbs and of every plant are chosen by eye | No source gives a colour as a number (the ground's colours also stand under T-L8) |
| V-L2 | A described phase of the year ("in leaf", "peak bloom", "ripe") becomes a number and a day | The sources give words and months, not amounts |
| V-L3 | The Cretan curve of the ground is leaned drier for Thera, by two weeks and a fifth of the dry cover | Thera is drier than Crete; no source gives Thera's own year. Chad's choice 2 |
| V-L4 | The spring yellow is faint | Crete's is mainly a broom not attested on Thera; only the annuals' share is drawn |
| V-L5 | The width of every crown and clump, every trunk's thickness and every shape's dials are set by eye from the checked habit; so is the fig's height | No checked source gives a spread, or a fig's height |
| V-L6 | A month the check marks as inferred or weak is drawn as it is written | The work order allows it only as a recorded liberty |
| V-L7 | In a month the data leaves empty, a plant's leaf glides between its known months, and no flower is drawn | A plant cannot be left out of the world for a month |
| V-L8 | The tamarisk is drawn the same all year, in leaf | Its months are class c and are not used |
| V-L9 | Einkorn, emmer and free-threshing wheat are drawn as one plant, with the free-threshing wheat's months and a height from einkorn's mean to emmer's tallest | No source tells them apart in the field; emmer has no months |
| V-L10 | Vines are low free-standing bushes | D60: how vines were trained is not known |
| V-L11 | Where the fields lie, how large a strip is, which crop it carries and each crop's share | No source maps a field |
| V-L12 | How thick the wild cover is | No cover is measured for Bronze Age Thera. Chad's choice 1 |
| V-L13 | Where wild plants grow: by soft noise over ground that has soil, tall scrub in patches, reed, tamarisk and rush in hollows near the sea | No source places a wild plant |
| V-L14 | Beyond the reach of single plants the ground carries their colour | So that a far hillside does not go bare |
| V-L15 | A walker passes through every plant | The plants exist only on the graphics card. Chad's choice 3 |
| V-L16 | Flowers are flecks of colour, and no fruit is drawn except the ears of cereals and the plumes of the reed | A recipe has no flower or fruit shapes |

Two liberties already in the standard change with this order, and are the integrator's to amend: **T-L16** ("The ground is bare … until plants are in") no longer holds, and **A-L13** ("The town is empty … no people, animals, plants, vessels or lamps") still holds inside the town, where nothing is planted, but plants now stand round it. The soil's colours stay under T-L8; its texture and thinness now rest on T3b#14a.

## 6. Where the documents overrode `plants.json`

The order says the documents win where they differ. They did here:

- **Olive height.** The cell gives the forest tree (8–15 m). The grove tree is drawn 3–6 m, from T3b#32c (unirrigated olives in western Crete) with T3c_Claude#10 (the buried Theran tree branched 1–3 m above its base).
- **The wheats' height.** The free-threshing wheat's cell (118–159 cm) is Attic landraces of bread, durum, emmer and Polish wheat, not the compact wheat of Akrotiri. Drawn 0.85–1.35 m: einkorn's mean at Prague (correction 5) to emmer's tallest.
- **Almond blossom.** The April bloom in the report is a modern bred cultivar (correction 9). Blossom is drawn from January to March, about the traditional cultivar's 1 February.
- **Pine.** Both samples fit *P. brutia* better (correction 3), and outdoors an Aleppo or brutia pine is drawn, not an umbrella pine (T3b correction 6): a conical crown.
- **Giant reed.** The cell allows canes of 2–8 m. The one measured stand (Pisa: 286 cm at the season's end, in its seventh year, with three times Thera's rain) is an upper bound for Thera (correction 4), so the canes are drawn 2–3 m.
- ***Lathyrus clymenum***'s months on Thera follow correction 1.
- **Vine.** Growing on Thera stays B (correction 23).
- **Water.** Today's torrents and springs are B, not A (T3b#24a, T3b correction 5).

## 7. The three choices

A small panel in `dev.html` names each choice and the option in force (keys G, N and J). The chooser page, **Thera Plants 005**, has each choice defined, its options side by side with pictures, cost and drawback, a pick button and a note box: <https://claude.ai/artifact/2hvBcg1KaX7AXigdCRenvc> (private to Chad; artifact slug `0dcfaa27-1d54-4f69-aa17-34b9170c2e21`). Its source is `docs/plants/chooser.html`. Chad's picks and notes are stored with the page (collection `answers`, documents `cover`, `lean` and `trunks`); a session reads them with the artifact server's `db_list`.

| Choice | Options | Built into the released page | Chad picked (2026-12-07, UTC) |
|---|---|---|---|
| 1. How thick the wild cover is | thin (about 12% under shrubs), open (30%), thick (60%) | open | **open**, at 21:49 |
| 2. How the ground looks in late May | as lowland Crete; two weeks ahead of Crete; four weeks ahead | two weeks ahead | **two weeks ahead of Crete**, at 21:49 |
| 3. A walker and a tree | walks through it; is stopped by its trunk | walks through it | **walks through it**, at 21:50 |

**Chad answered all three in the chooser on 2026-12-07 and left no note on any.** Each pick is the option already built into the released page, so the answers change nothing in the page: `index.html` is as it was at commit `6cd8342`. The session read the answers with `db_list` on the collection `answers`.

"Is stopped by its trunk" works in `dev.html` only: the nearest trees are read back from the graphics card eight times a second, which allocates memory and so may not go into the released page (engine law 3). To release it the placing rule would have to be written a second time in JavaScript.

## 8. What it costs

Measured on Chad's Mac (Apple GPU, Metal) on 2026-12-07 by `tools/plants/measure.mjs`, in headless Chrome at 1600 × 812 with the resolution held full, late May, the Inferred layer. The page built from `main` (`1add481`) was measured in the same run, turn about with this branch's page, and the whole set was run twice. The data is not committed (`.harness/` holds none of it); the script reproduces it.

**How to read it.** A time is good to about a millisecond: the two runs of one page differ from each other by up to 1.9 ms (view 4 on High: 8.92 and 7.02). A frame has 16.7 ms at 60 frames a second.

- **At rest, every view on every level held 60 frames a second, on both pages.** The plants add between −0.6 and +0.8 ms a frame, which is inside what two runs of the same page differ by. The mean over the 27 cells is +0.35 ms: a small cost that these runs cannot tell from none at any one view.
- **A change of layer and a sweep of the date held 60 frames a second** at views 1, 4 and 9 on every level; the lowest rate over any half second was 59.5 on this branch (58.4 on `main`, once), and the slowest single frame 20.8 ms on this branch (30.5 on `main`, once). Moving the date costs nothing that shows: it writes one table of numbers.
- **The runs disagree here:** on Medium and Low, run 2 of this branch's page has slowest frames of 18.6 to 20.8 ms where run 1 has 17.0 to 17.9; `main` shows the same in places (18.6 to 19.8 on Low). It is one frame a little late, not a lower frame rate.
- **Plants drawn** at the nine views run from none (view 3, the whole island from far off: no plant is within reach) to about 3,100 (view 2); in open scrub on foot about 4,800, and 9,150 with the thick cover. The work order's own measure was that 50,000 drawn things cost 0.1 to 2.2 ms.
- **The three options of the cover differ by less than the runs do**, so no cost in time is put beside them.
- **JavaScript's memory does not grow with the changing.** The first minute adds 0.19 MB once (0.17 MB on `main`, as work orders 003 and 004 saw); after that the heap moves by 3 to 13 kB a minute on this branch and 1 to 12 kB on `main`, whether the layer and date are changing or not. The plants add about 60 kB to the heap at the start (the table and the pipelines).
- The giant reed was lowered from 2.5–5 m to 2–3 m after these runs; it stands on a few hollows near the sea and changes no figure here.

### At rest

GPU milliseconds a frame (mean over 2.5 s), main and then this branch, 2 runs each (run 1 / run 2); a frame rate is given where it was under 59.5. 1600x812, resolution held full.

| view | high: main | high: plants | added | medium: main | medium: plants | added | low: main | low: plants | added |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 1 | 10.97 / 11.31 | 11.46 / 11.74 | +0.46 | 10.21 / 10.78 | 10.48 / 12.09 | +0.79 | 5.18 / 5.35 | 5.70 / 5.01 | +0.09 |
| 2 | 8.65 / 8.42 | 8.98 / 8.85 | +0.38 | 8.79 / 8.43 | 9.02 / 9.04 | +0.42 | 4.39 / 4.37 | 5.27 / 4.18 | +0.34 |
| 3 | 10.82 / 10.59 | 10.79 / 11.33 | +0.35 | 10.57 / 10.51 | 11.11 / 11.28 | +0.66 | 5.41 / 6.46 | 6.84 / 6.27 | +0.62 |
| 4 | 8.73 / 8.39 | 8.92 / 7.02 | −0.59 | 8.80 / 8.52 | 8.92 / 8.92 | +0.26 | 4.28 / 4.08 | 5.16 / 4.65 | +0.73 |
| 5 | 11.52 / 10.78 | 11.11 / 10.31 | −0.44 | 11.08 / 11.06 | 11.57 / 11.59 | +0.51 | 5.15 / 5.34 | 5.51 / 4.46 | −0.26 |
| 6 | 10.03 / 9.75 | 10.09 / 10.05 | +0.18 | 10.18 / 9.71 | 10.57 / 10.05 | +0.37 | 5.34 / 5.38 | 5.83 / 4.63 | −0.13 |
| 7 | 5.32 / 4.66 | 5.31 / 5.87 | +0.60 | 5.41 / 4.51 | 5.78 / 5.73 | +0.80 | 3.71 / 3.38 | 4.00 / 4.03 | +0.47 |
| 8 | 5.01 / 3.91 | 5.04 / 5.51 | +0.82 | 5.23 / 4.81 | 5.42 / 5.41 | +0.40 | 3.50 / 3.10 | 3.49 / 3.63 | +0.26 |
| 9 | 8.10 / 7.62 | 8.46 / 7.07 | −0.09 | 8.24 / 7.83 | 9.24 / 8.50 | +0.84 | 4.45 / 4.14 | 4.75 / 4.81 | +0.48 |

### How many plants

Plants in the five lists at each view (near crowns, middle crowns, far crowns, near tufts, far tufts), late May, Inferred, the cover "open"; run 1 / run 2. The detail level does not change them.

| view | high: lists | all | medium: lists | all | low: lists | all |
|---|--:|--:|--:|--:|--:|--:|
| 1 | 0, 0, 697, 0, 0 | 697 / 697 | 0, 0, 696, 0, 0 | 696 / 696 | 0, 0, 696, 0, 0 | 696 / 696 |
| 2 | 3, 73, 2622, 3, 446 | 3147 / 3147 | 3, 75, 2601, 3, 442 | 3124 / 3124 | 3, 75, 2601, 3, 443 | 3125 / 3125 |
| 3 | 0, 0, 0, 0, 0 | 0 / 0 | 0, 0, 0, 0, 0 | 0 / 0 | 0, 0, 0, 0, 0 | 0 / 0 |
| 4 | 17, 105, 1285, 4, 118 | 1529 / 1529 | 13, 103, 1288, 5, 114 | 1523 / 1523 | 13, 103, 1288, 5, 114 | 1523 / 1523 |
| 5 | 0, 0, 5, 0, 0 | 5 / 5 | 0, 0, 5, 0, 0 | 5 / 5 | 0, 0, 5, 0, 0 | 5 / 5 |
| 6 | 0, 2, 860, 0, 47 | 909 / 909 | 0, 2, 861, 0, 47 | 910 / 910 | 0, 2, 861, 0, 47 | 910 / 910 |
| 7 | 0, 34, 422, 0, 28 | 484 / 484 | 0, 34, 421, 0, 28 | 483 / 483 | 0, 34, 421, 0, 28 | 483 / 483 |
| 8 | 0, 62, 574, 0, 78 | 714 / 714 | 0, 62, 576, 0, 78 | 716 / 716 | 0, 62, 576, 0, 78 | 716 / 716 |
| 9 | 0, 5, 1403, 0, 2 | 1410 / 1410 | 0, 5, 1404, 0, 2 | 1411 / 1411 | 0, 5, 1404, 0, 2 | 1411 / 1411 |

### A change of layer

Inferred to Found and back, every frame from the change to its end: mean GPU ms, the frame rate, the lowest frame rate over any half second, the slowest frame in ms. Run 1 / run 2.

| view | level | page | GPU ms | fps | lowest fps | slowest frame |
|---|---|---|--:|--:|--:|--:|
| 1, to Found | high | main | 11.08 / 11.15 | 60.0 / 60.0 | 59.9 / 59.9 | 17.8 / 17.9 |
| 1, to Inferred | high | main | 12.12 / 10.79 | 60.0 / 60.0 | 59.9 / 59.9 | 17.9 / 17.8 |
| 1, to Found | high | plants | 11.89 / 11.02 | 60.0 / 60.0 | 59.9 / 59.9 | 17.7 / 17.9 |
| 1, to Inferred | high | plants | 11.19 / 10.83 | 60.0 / 60.0 | 59.9 / 59.9 | 17.9 / 18.0 |
| 1, to Found | medium | main | 10.96 / 11.13 | 60.0 / 60.0 | 59.9 / 59.9 | 17.8 / 17.8 |
| 1, to Inferred | medium | main | 10.95 / 11.12 | 60.0 / 60.0 | 59.9 / 59.9 | 17.9 / 17.9 |
| 1, to Found | medium | plants | 11.80 / 11.60 | 60.0 / 60.0 | 59.9 / 59.7 | 17.8 / 18.7 |
| 1, to Inferred | medium | plants | 11.60 / 11.51 | 60.0 / 60.0 | 59.9 / 59.7 | 17.9 / 18.7 |
| 1, to Found | low | main | 5.98 / 5.76 | 60.0 / 60.0 | 59.9 / 59.7 | 17.9 / 18.6 |
| 1, to Inferred | low | main | 6.10 / 5.86 | 60.0 / 60.0 | 59.8 / 59.7 | 17.8 / 18.7 |
| 1, to Found | low | plants | 5.97 / 5.41 | 60.0 / 60.0 | 59.9 / 59.7 | 17.7 / 18.8 |
| 1, to Inferred | low | plants | 6.06 / 5.35 | 60.0 / 60.0 | 59.9 / 59.7 | 17.5 / 19.0 |
| 4, to Found | high | main | 9.40 / 8.87 | 60.0 / 60.0 | 59.9 / 59.9 | 17.9 / 17.9 |
| 4, to Inferred | high | main | 9.38 / 8.94 | 60.0 / 60.0 | 59.8 / 59.9 | 17.7 / 17.7 |
| 4, to Found | high | plants | 8.73 / 7.92 | 60.0 / 60.0 | 59.9 / 59.9 | 17.8 / 17.9 |
| 4, to Inferred | high | plants | 9.19 / 7.74 | 60.0 / 60.0 | 59.9 / 59.9 | 18.2 / 17.8 |
| 4, to Found | medium | main | 9.27 / 8.93 | 60.0 / 60.0 | 59.9 / 59.9 | 17.7 / 17.8 |
| 4, to Inferred | medium | main | 9.31 / 8.43 | 60.0 / 60.0 | 59.8 / 59.9 | 18.4 / 18.0 |
| 4, to Found | medium | plants | 9.31 / 9.22 | 60.0 / 60.0 | 59.9 / 59.7 | 17.8 / 18.7 |
| 4, to Inferred | medium | plants | 9.38 / 9.17 | 60.0 / 60.0 | 59.9 / 59.7 | 17.8 / 18.8 |
| 4, to Found | low | main | 4.88 / 3.77 | 60.0 / 60.0 | 59.9 / 59.7 | 17.9 / 18.7 |
| 4, to Inferred | low | main | 4.92 / 3.81 | 60.0 / 60.0 | 59.9 / 59.9 | 17.9 / 17.6 |
| 4, to Found | low | plants | 4.20 / 4.97 | 60.0 / 60.0 | 59.9 / 59.7 | 17.0 / 19.0 |
| 4, to Inferred | low | plants | 4.45 / 5.05 | 60.0 / 60.0 | 60.0 / 59.7 | 17.0 / 18.8 |
| 9, to Found | high | main | 10.93 / 10.97 | 60.0 / 60.0 | 59.9 / 59.9 | 18.8 / 17.8 |
| 9, to Inferred | high | main | 11.23 / 10.58 | 60.0 / 60.0 | 59.9 / 59.9 | 17.9 / 17.8 |
| 9, to Found | high | plants | 10.57 / 11.48 | 60.0 / 60.0 | 59.9 / 59.9 | 17.7 / 17.7 |
| 9, to Inferred | high | plants | 11.02 / 10.40 | 60.0 / 60.0 | 59.9 / 59.9 | 17.7 / 17.9 |
| 9, to Found | medium | main | 11.15 / 10.32 | 60.0 / 60.0 | 59.9 / 59.9 | 17.9 / 18.0 |
| 9, to Inferred | medium | main | 10.88 / 10.52 | 60.0 / 60.0 | 59.9 / 58.4 | 17.8 / 30.5 |
| 9, to Found | medium | plants | 11.45 / 11.66 | 60.0 / 60.0 | 59.9 / 59.7 | 17.8 / 20.0 |
| 9, to Inferred | medium | plants | 11.19 / 11.39 | 60.0 / 60.0 | 59.9 / 59.5 | 17.7 / 20.8 |
| 9, to Found | low | main | 6.23 / 5.71 | 60.0 / 60.0 | 59.9 / 59.9 | 17.8 / 17.3 |
| 9, to Inferred | low | main | 6.48 / 5.33 | 60.0 / 60.0 | 59.9 / 59.9 | 17.6 / 17.6 |
| 9, to Found | low | plants | 6.02 / 6.24 | 60.0 / 60.0 | 59.9 / 59.7 | 17.8 / 18.6 |
| 9, to Inferred | low | plants | 6.42 / 6.36 | 60.0 / 60.0 | 59.9 / 59.8 | 17.8 / 18.6 |

### A sweep of the date

The date sent 45 days on every 0.6 s for 6 s: mean GPU ms, the frame rate, the lowest frame rate over any half second, the slowest frame in ms. Run 1 / run 2.

| view | level | page | GPU ms | fps | lowest fps | slowest frame |
|---|---|---|--:|--:|--:|--:|
| 1 | high | main | 11.92 / 11.82 | 60.0 / 60.0 | 59.9 / 59.9 | 17.8 / 18.0 |
| 1 | high | plants | 12.22 / 12.15 | 60.0 / 60.0 | 59.9 / 59.9 | 17.8 / 17.9 |
| 1 | medium | main | 11.69 / 11.02 | 60.0 / 60.0 | 59.9 / 59.8 | 17.8 / 17.9 |
| 1 | medium | plants | 12.14 / 12.88 | 60.0 / 60.0 | 59.9 / 59.8 | 17.8 / 18.7 |
| 1 | low | main | 6.21 / 6.05 | 60.0 / 60.0 | 59.6 / 59.8 | 19.8 / 18.9 |
| 1 | low | plants | 6.58 / 5.34 | 60.0 / 60.0 | 59.9 / 59.7 | 17.4 / 18.9 |
| 4 | high | main | 9.72 / 9.68 | 60.0 / 60.0 | 59.9 / 59.9 | 17.8 / 17.8 |
| 4 | high | plants | 10.48 / 8.62 | 60.0 / 60.0 | 59.9 / 59.8 | 17.8 / 17.9 |
| 4 | medium | main | 9.55 / 9.11 | 60.0 / 60.0 | 59.9 / 59.9 | 17.8 / 17.8 |
| 4 | medium | plants | 9.48 / 9.78 | 60.0 / 60.0 | 59.9 / 59.8 | 17.9 / 18.7 |
| 4 | low | main | 5.01 / 4.27 | 60.0 / 60.0 | 59.9 / 59.9 | 17.9 / 17.5 |
| 4 | low | plants | 5.71 / 6.03 | 60.0 / 60.0 | 59.9 / 59.7 | 17.8 / 18.8 |
| 9 | high | main | 9.23 / 9.08 | 60.0 / 60.0 | 59.9 / 59.8 | 17.9 / 17.7 |
| 9 | high | plants | 9.12 / 8.17 | 60.0 / 60.0 | 59.9 / 59.9 | 17.7 / 17.9 |
| 9 | medium | main | 8.51 / 6.99 | 60.0 / 60.0 | 59.9 / 59.9 | 17.8 / 17.8 |
| 9 | medium | plants | 8.84 / 8.93 | 60.0 / 60.0 | 59.9 / 59.7 | 17.7 / 18.7 |
| 9 | low | main | 5.19 / 3.61 | 60.0 / 60.0 | 59.9 / 59.9 | 17.8 / 17.2 |
| 9 | low | plants | 4.70 / 5.44 | 60.0 / 60.0 | 59.9 / 59.7 | 17.8 / 18.8 |

### The three options of the cover

On High, from one place in the scrub on foot and from 30 m above it: GPU ms a frame and how many plants are drawn. Run 1 / run 2.

| option | on foot: GPU ms | plants | from above: GPU ms | plants |
|---|--:|--:|--:|--:|
| thin | 7.08 / 8.07 | 2181 / 2181 | 9.17 / 8.30 | 2002 / 2002 |
| open | 7.33 / 8.56 | 4816 / 4816 | 8.62 / 10.14 | 4435 / 4435 |
| thick | 7.34 / 8.80 | 9150 / 9150 | 10.97 / 9.06 | 8330 / 8330 |

### JavaScript's memory

The heap after a forced collection, at view 9 on High, in bytes.

| | main, run 1 | plants, run 1 | plants, run 2 |
|---|--:|--:|--:|
| before | 1,194,256 | 1,255,300 | 1,258,456 |
| after the first minute of changing | 1,363,148 | 1,445,560 | 1,448,104 |
| after the second | 1,364,444 | 1,458,636 | 1,457,200 |
| after a third minute with nothing changing | 1,376,700 | 1,461,544 | 1,462,332 |

### Size, part by part (bytes)

| part of the page | main | after A | after B | after C | with the notice's words |
|---|--:|--:|--:|--:|--:|
| terrain data | 73,360 | 73,360 | 73,360 | 73,360 | 73,360 |
| town data | 15,230 | 15,230 | 15,230 | 15,230 | 15,230 |
| plant data | – | 481 | 2,440 | 3,251 | 3,249 |
| shaders | 33,124 | 33,664 | 43,666 | 43,719 | 43,719 |
| engine code | 44,041 | 44,399 | 47,255 | 47,255 | 47,267 |
| sound | 2,860 | 2,860 | 2,867 | 2,867 | 2,867 |
| menu and styles | 12,137 | 12,137 | 12,137 | 12,137 | 12,719 |
| **the whole page** | **180,717** | **182,090** | **196,914** | **197,778** | **198,370** |

## 9. The page's words

- The notice's sentence that said plants "are still to come" now says only people, animals and interiors are, and three sentences follow it: that the plants are modern stand-ins for what was found as seeds, wood and charcoal; that where they grow, and where the fields lie, is a rule and not a record; and which liberties were taken.
- **One more clause was changed, against the order's "change no other sentence".** The notice said of the date "only the sun follows it". With this order that is untrue, so it now reads "the sun, the ground and the plants follow it". The integrator may prefer other words; the old ones could not stand.
- The sentence "Imagined … holds nothing yet" stands, because Part D was not built.

## 10. Who looked at what

- **The worker session (a Claude agent) looked at these pictures, and nobody else has looked at any:**
  - the development page's pictures taken while building: late May, January, February, April, August and September; on foot in a grove, a vineyard and the scrub; from the air over the fields, the scrub and Fira; a layer part-way through its fade; Found;
  - of the final views check (the released page as committed, 2026-12-07 20:48 UTC), views 1, 2, 4, 6 and 9. Views 5, 7 and 8 (the sea and the town's streets, where nothing is planted) it looked at in the check after Part B, and view 3 (the whole island) in the development page;
  - the ten pictures of the chooser, and one screenshot of the chooser page opened from a file.
- **Chad answered the three choices in the chooser page**, which shows its ten pictures beside the options. Nothing records that he has looked at the released page or at the nine views. A views PASS proves the page rendered; it does not prove the picture is right.
- **Not looked at by anyone:** the notice's new words as the menu shows them (the menu's first screen was looked at in a picture; the notice is below it, and its text was read in the source only); an iPad or a phone; the trunk stop in `dev.html` while walking (it was switched on and logged no error, and nobody walked into a tree).
- **The chooser's saving works:** Chad's three picks were stored from his browser and read back by the session. The note box was left empty each time, so a note with text in it has not been saved by anyone.
- The nine views of the released page are in the **Thera Views** artifact (<https://claude.ai/artifact/EAM2iAgZHr4toJ39qt9C9L>), and the choices in **Thera Plants 005**.

## 11. Known limits

- A walker passes through trunks (choice 3).
- A plant casts no true shadow, and takes none from another plant: only the land's and the town's shadows fall on it.
- The cushions of the low scrub are single lumps with a ragged edge; close up they read as shapes, not as leaves.
- The scrub grows on the pale rock of the summits wherever the ground rule leaves soil; the bare-rock rule and the scrub rule agree only through the soil's steepness.
- The far colour of a kind of ground is the mean of its plants' colours weighted by how often each is placed, not by the ground each covers.
- The detail level (High, Medium, Low) does not change how many plants are placed.
- Every time in section 8 is one Mac's. No iPad or phone has been read.

## 12. After the merge: the first reading on an iPad, and its black sky

On 2026-12-07 Chad opened the merged page from the public link on an iPad Pro of 2018 (third generation, model MTFL2LL/A). In his words: "everything works except the sky is entirely black and remains black regardless of the time of day or the season. It performed decently even on high detail." He gave no figures from the stats line.

- **Not reproduced on the Mac.** Chrome and Safari 27.0.1 on the Mac both draw the sky (Safari was made to send back its own picture of the page, and Chad saw the sky in its tabs).
- **What was changed.** The sky was drawn last, at the far edge of depth (a depth of 1e-7 against a cleared 0), so that it filled only what nothing else covered. It is now drawn first and takes no part in the depth test (`pSky` in `source/src/main.js`; the sky's vertex shader in `source/src/shaders.js`). This rests on a reading of the symptom, not on a test on the iPad: everything that only reads the sky's colours (haze, the sea's reflection) worked there, so the sky's own draw was the part that did not land.
- **Whether it cures the iPad is not known until Chad looks again.** It is also not known whether the sky was black on that iPad before work order 005: the line that set the sky's depth is older than this order.
- **On the Mac the picture is unchanged.** The gate passes, and the nine-view check passed twice at 60 fps and full resolution. The GPU times of those two runs disagreed with each other by a factor of two on the same views (5 and 13 ms), so they say nothing about what the change costs.

**Second round (the same evening).** Chad merged and pushed the change above and reported that the sky was still black, now on an iPhone as well as the iPad. So the sky's place in the depth test was not the cause, or not the only one. Two things were added:

- **A second candidate, mended.** The light-shaft pass writes each pixel's distance into a 16-bit float texture, which holds nothing above 65,504. Where nothing was drawn, which is the sky and only the sky, the distance came to 100,000. A device that stores that as infinity gets "not a number" in the blur that follows and black in the final picture, at exactly those pixels. The distance is now held to 60,000 (`ZFAR` in `source/src/shaders.js`). The Mac shows the sky either way, so this too is unproven until it is seen on the iPad.
- **A diagnosis built into the page.** Opened with `#diag` after its address, the page cuts the screen into six upright bands and names them along the top: 1 as it was (the distance left unheld); 2 as it is now; 3 the scene alone, with no light shafts and no glow; 4 the sky painted pink (does the sky's draw land at all); 5 the sky's colours alone, with no sun and no stars; 6 a map of faults (red where the scene holds an infinite or broken number, green the light shafts, blue the glow). Along the bottom it writes what the browser and the graphics device say of themselves, and any error the device raises. One screenshot from a device answers which step fails there. Nothing of it runs in ordinary use; it and the mend added 1,785 bytes (the page is 200,155).
- On the Mac the six bands were looked at by the worker, above and below the water: bands 1 and 2 are alike, band 4 is pink, band 6 shows no fault. The gate passes and the nine-view check passes at 60 fps.

**The answer (2026-12-07, from Chad's two screenshots of the diagnosis).** On the iPad Pro of 2018 (Safari 26.6.3) and on an iPhone (iOS 18.7), band 1 "as it was" has a black sky and band 2 "as it is now" has the sky; bands 3 and 5 have it too, band 4 is pink, and band 6 shows no fault. So:

- **The cause was the distance too large for its 16-bit float** in the light-shaft pass, at the sky's pixels only. Holding it to 60,000 cured it on both devices. The Mac never showed the fault; the likeliest reason is that it stores the over-large number as the largest the format holds, where the iPad and iPhone store infinity. That reason was not tested.
- **The first change was a wrong guess.** Band 1 already draws the sky first and is black, so the sky's place in the depth test was not the cause. Drawing the sky first is kept, because it is the order now seen to work on both devices; whether the old order would also work with the distance held was not tried.
- **Nobody had seen this sky on an iPad or iPhone before.** The line that overflowed is upstream's, older than work order 005, so the sky was very likely black on these devices from the first time this world had a sky. That is an inference: no earlier reading on an iPad is on record.
- **Neither device offers `float32-filterable` or `texture-compression-bc`,** which the Mac does. The page uses neither. Both report `timestamp-query`.
- **Both pictures are coarse** (stepped edges along the hills), which is what the page looks like when it has lowered its resolution to hold its frame rate. No stats line was read, so the resolution and frame rate on the iPad are still not on record.
- **A lesson for the integrator's `LESSONS.md`:** a number written into a 16-bit float texture must be kept under 65,504 by the shader; a Mac hides the overflow and an iPhone does not. And a fault that shows only on a device is found fastest by letting the page draw its own diagnosis there.

## 13. Where the visitor starts

On 2026-12-07 Chad asked that the visitor "start above Akrotiri looking out towards the sea and the town and groves/agriculture spread out", as "a more dramatic opening". The page used to open on viewpoint 1, low over the sea to the south.

- **The start is now a place of its own** (`START` in `source/src/world.js`): in the air to the town's north-east, 120 m above the ground, looking south-west across the fields and groves to the town, the shore and the open sea. It is also what lies behind the opening page.
- **The nine viewpoints are unchanged.** Key 1 is still the view from the sea; the start is not one of the nine and no key returns to it.
- **Chosen by eye** from eight tries (five, then three round the best), by the worker; Chad has not yet seen it. The worker looked at it behind the opening page at a desktop's size and at an iPad's, and after entering. The gate and the nine-view check pass.
