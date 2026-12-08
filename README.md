# Akrotiri–Thera

**The island of Thera (Santorini) and its Bronze Age town at Akrotiri in 1628 BCE, before the eruption that buried them. A real-time reconstruction that runs in a browser, where you can switch between what was dug up and what the evidence points to.**

**[Open the world](https://chadjustice25.github.io/akrotiri-thera-abyssal-garden/)** in Chrome or Edge on a computer. It is one HTML file of about 200 kB with no image, model or sound file in it: the land, the sea, the town and the plants are worked out by code and drawn with WebGPU.

![The reconstructed town at Akrotiri from above its flat roofs, with fields, trees and the sea beyond](.github/screenshots/thera-town.jpg)

This repository is two things, and each has its own part of this page:

1. **A work of virtual archaeology with written evidence rules.** Claims about the past are checked against their sources and graded before they are used, every departure from the evidence is written down, and the viewer can switch between what was excavated and what was added to it. → [How it keeps to the evidence](#how-it-keeps-to-the-evidence)
2. **A worked example of agentic engineering.** One person directs; AI agents research, check, build and keep the records, under a written rulebook, work orders and automatic checks. What the agents were told, what was decided and what went wrong are all in the repository. → [How it was built](#how-it-was-built-one-person-and-many-agents)

It is made by Chad Justice ([@chadjustice25](https://github.com/chadjustice25)), a citizen scientist. **No archaeologist has reviewed it yet,** and it is a work in progress: this page describes it as it stood on 7 December 2026, a little over three weeks after its first commit.

| | |
|---|---|
| ![The whole island from the air, with a bay inside the ring and an island in the bay](.github/screenshots/thera-island.jpg) | ![The bay and the island in it, seen over scrub on the slope above the shore](.github/screenshots/thera-bay.jpg) |
| The island before the eruption: a ring of land round a shallow bay, with an island in the bay. It is a model, built from present-day elevation data reshaped to undo the eruption. | The bay and the island in it, from the slope above the shore. |
| ![The town on its shore, seen from the sea, with fields and a hill beside it](.github/screenshots/thera-from-the-sea.jpg) | ![A paved square in the town, between stone and plastered house fronts](.github/screenshots/thera-square.jpg) |
| The town from the sea. | A square in the town. Only the outsides of the buildings are built so far. |

*The pictures come from the project's own views check: a Mac, 7 December 2026, the Inferred layer.*

## Where to look first

| If you are | Start with |
|---|---|
| Curious | [Open the world](https://chadjustice25.github.io/akrotiri-thera-abyssal-garden/). Press `K` to change the layer and `L` to see where the excavation stops |
| An archaeologist or a heritage professional | The evidence rules in [`docs/HISTORICAL_STANDARD.md`](docs/HISTORICAL_STANDARD.md); the check of the project against the London Charter and the Seville Principles, with its gaps, in [`docs/STANDARDS_AUDIT.md`](docs/STANDARDS_AUDIT.md); and one check of a research report: [`docs/research/verification/X1.md`](docs/research/verification/X1.md) |
| Hiring for agentic engineering | [How it was built](#how-it-was-built-one-person-and-many-agents) below, then [`LESSONS.md`](LESSONS.md) |
| An engineer who works with agents | The rulebook [`AGENTS.md`](AGENTS.md); one work order with its result and review, [`docs/tasks/005-plants-and-ground.md`](docs/tasks/005-plants-and-ground.md); the two checks in [`checks/`](checks/); and [`HANDOFF.md`](HANDOFF.md) |

## Open it

1. Open the **[live page](https://chadjustice25.github.io/akrotiri-thera-abyssal-garden/)**, or download [`index.html`](index.html) and open the file. Nothing is installed and nothing is fetched while it runs.
2. Use a browser with **WebGPU**: Chrome or Edge on a computer. It also opens on an iPad and an iPhone, where touch control is experimental and its speed has not been measured.
3. Press **Enter 1628 BCE**.

| Key | What it does |
|---|---|
| `W` `A` `S` `D`, mouse | Fly, swim or walk, and look around |
| `E` or `Space`, `Q` or `X` | Up, down. Come down onto the ground and you are on foot: walls stop you, and `E` takes off again |
| `Shift` | Faster |
| `1` to `9` | Nine viewpoints: six of the island, three of the town |
| `K` | Change the layer: **Found** (only what was dug up) or **Inferred** (what the evidence points to) |
| `L` | Draw the edge of the excavated plan on the ground, so you can see where the digging stops |
| `T` | Time of day: dawn, noon, afternoon, golden hour, dusk, night |
| `[` `]` | Move the date back or forward a week. The sun and the plants follow the season |
| `Esc` | The menu, which holds every option and the data credits |
| `M`, `H` | Sound on or off; frame rate and resolution |

## What is in the world today

| Built | Where its record is |
|---|---|
| **The island:** the ring with its southern part restored, the bay, the island in the bay, and Profitis Ilias, from Copernicus and EMODnet elevation data reshaped by recorded edits | [`docs/terrain/README.md`](docs/terrain/README.md) |
| **The town, from outside:** 19 excavated buildings on their published plan, 13 more reconstructed inside the excavated area, and 420 houses built by rule beyond its edge, to about 10 ha in all. Every building and street has a modern excavation label, because no ancient name is known | [`docs/town/README.md`](docs/town/README.md) |
| **Plants and ground:** 22 plants placed by rule on eight kinds of ground (fields, groves, scrub and others), changing through the year | [`docs/plants/README.md`](docs/plants/README.md) |
| **Layers and time:** two of the three layers, a date that moves, and a sun that follows the date | [`docs/layers/README.md`](docs/layers/README.md) |
| **The opening page** | [`docs/opening-page/README.md`](docs/opening-page/README.md) |

**Not built yet:** people, animals, boats, the insides of buildings, the wall paintings, labels on what was found, the third layer (Imagined), and the years of the eruption. The Found layer is drawn in plain tones for now. Each of these waits for its own research and its own work order.

## How it keeps to the evidence

A reconstruction that looks convincing can mislead, because a viewer cannot see which parts were found and which were guessed. The whole method here exists to keep that difference visible and on record. The full text is [`docs/HISTORICAL_STANDARD.md`](docs/HISTORICAL_STANDARD.md), written so that any later place (Crete, Egypt, Byblos) can be built to the same rules.

### Six laws

1. **Evidence first.** Nothing about the past goes into the world, its data or its text without a checked source and a grade.
2. **Shown is not present.** A thing known only from a wall painting is not proved to have stood on Thera. The monkeys of the Akrotiri paintings are the test case.
3. **One world clock.** Every date names its chronology. The world's choices (the high, radiocarbon chronology; IntCal20) are stated once, in [`docs/WORLD_CLOCK.md`](docs/WORLD_CLOCK.md), with the alternatives beside them.
4. **No invented ancient words.** Linear A is undeciphered, so the world uses modern names and marks them as modern.
5. **Every liberty is written down.** A choice made for the experience, or where the evidence runs out, is a row in the liberties table with its reason. There are 53 rows so far: the sea level (3.6 m below today's), the stars (a random field, for now), the fact that a walker passes through every plant, and fifty more.
6. **A research report is not evidence.** Whoever wrote it, a person or a model, it is used only claim by claim, after each claim is checked against its source.

### Grades

Every claim that reaches the world carries one grade. There are matching tables for claims about the land and about the modern excavation.

| Grade | Meaning |
|---|---|
| **A** | Found on Thera in a pre-eruption context, or a scientific analysis of such material (pollen, charcoal, seeds, pigment, radiocarbon) |
| **B** | Shown in the place's own art of the time; found at a contemporary site nearby and reasonably carried over; or found here but debated |
| **C** | Later evidence, analogy, a modern reconstruction, or a hypothesis |

### Layers: the grades, made visible

The layers are how a viewer sees the grades without reading a table.

| Layer | Shows | State |
|---|---|---|
| **Found** | Only what was dug up, where it was found | Built, in plain tones. The excavated buildings stand whole in it, with roofs, which is itself a recorded liberty (L-L1) |
| **Inferred** | Adds what the evidence points to | Built; the world opens here |
| **Imagined** | Adds what brings the place to life, and things known only from paintings | Defined, nothing built in it yet |

### From a question to the world

```mermaid
flowchart LR
  P["Research prompt<br>one lane, one question"] --> R["Report<br>Gemini Deep Research<br>or a Claude agent"]
  R --> V["Check by a different agent<br>each key claim against its source"]
  V --> C["Checked claim<br>with a grade and a reference<br>such as T2#14"]
  V --> X["Corrected, downgraded<br>or dropped"]
  C --> D["Data files and rules<br>every number keeps its claim"]
  D --> W["The world<br>in the layer its grade gives it"]
  L["A choice the evidence<br>does not settle"] --> T["Liberties table<br>with its reason"]
  T --> W
```

- **Prompts** are in [`docs/research/prompts/`](docs/research/prompts/), one per lane: the land, the town, the plants, the people, the ships, the paintings, the end, the history of the dig, and the world clock.
- **Reports** are in [`docs/research/claude/`](docs/research/claude/) (13) and [`docs/research/neon/`](docs/research/neon/) (8). An agent may cite only sources it actually opened.
- **Checks** are in [`docs/research/verification/`](docs/research/verification/) (18). The agent that wrote a report never checks it. The check of the world-clock report, for example, confirmed 85 claims, found 6 only partly supported, and found no invented source. Every check so far has found real corrections: misread numbers, grades set too high, the wrong scholar credited.
- **Records of what was built** name the claim behind each rule, in the `docs/*/README.md` files listed above.

### Against the field's standards

Virtual archaeology has two international standards.

- The **[London Charter](https://www.londoncharter.org/)** for the computer-based visualisation of cultural heritage (version 2.1, 2009) asks, among much else, that it be "made clear to users what a computer-based visualisation seeks to represent", and "the extent and nature of any factual uncertainty". Its word for the record of how interpretive choices were made is **paradata**.
- The **[Seville Principles](https://icomos.es/wp-content/uploads/2020/06/Seville-Principles-IN-ES-FR.pdf)**, the International Principles of Virtual Archaeology, apply the Charter to archaeology. The ICOMOS General Assembly endorsed them in 2017. Their test of authenticity: "it should always be possible to distinguish what is real, genuine or authentic from what is not".

The grades, the layers, the liberties table and the check of every report are this project's answer to them. **How well it answers is checked clause by clause in [`docs/STANDARDS_AUDIT.md`](docs/STANDARDS_AUDIT.md).** That audit was made by an AI research agent on 7 December 2026 from the texts themselves, and told to be strict. A second pass then found 24 of its quotations in the texts, word for word. It is a self-assessment: no archaeologist has read it.

| | Met | Partly | Not met | Not applicable yet |
|---|--:|--:|--:|--:|
| London Charter, 28 clauses | 6 | 17 | 4 | 1 |
| Seville Principles, 29 clauses | 6 | 12 | 9 | 2 |

**Where it does well** is its records. Sources are graded and visual sources are treated with care. Every liberty has its reason. The methods are described so that the data can be made again. The whole work process is public.

**Where it falls short,** most serious first:

1. **No archaeologist or historian takes part, and nobody outside has reviewed the work.** The Seville Principles make this their first principle.
2. **A viewer cannot find out from the page how a thing is known.** Nothing in the world is labelled yet, and the page does not link to these records. Most of what the standards ask to be shown to users exists only in this repository.
3. **The Found layer shows the excavated buildings whole,** so a viewer cannot tell walls that survive from walls restored above them.
4. **The photoreal look now aimed for was chosen without being weighed against the aim** of telling found from added, which the Charter asks for. The audit says what the order that builds it must settle first.
5. **The town is shown in one state:** whole, new and empty.
6. **Nothing is archived or citable yet,** and no viewer has been tested.

The audit says what would close each gap. Closing them is part of the work ahead.

### Data and image rights

- Every dataset is recorded with its licence before it is used, and the credits the licences require travel inside the page itself, in its menu ([Credits and licences](#credits-and-licences) below).
- Photographs of the wall paintings and finds stay out of the repository. Motifs are to be re-created in code from checked descriptions and measurements, never traced from a photograph.
- The project is free and not for sale.

### Using the rules for another place

Start a research lane from [`docs/research/prompts/TEMPLATE-site.md`](docs/research/prompts/TEMPLATE-site.md), so that every place is graded and reported the same way. Read the grades with the new place's name in them, take the year from the world clock, and enter every liberty in the table. Nothing in the standard is particular to Thera except its examples.

## How it was built: one person and many agents

One person decided what to build, answered the design questions, looked at the results and published them. AI agents did the research, the checking, the engine work and the record-keeping. What makes that workable is the structure around the models, and all of it is in the repository.

| | |
|---|---|
| Time so far | A little over three weeks: 15 November to 7 December 2026 |
| Commits on top of the upstream engine | About 120 |
| Work orders carried out and merged | 8 |
| Numbered decisions, each with who decided, when and why | 62 |
| Research reports, and written checks | 21, and 18 |
| Recorded liberties | 53 |
| Engine source, upstream's and this fork's together | About 3,200 lines of JavaScript and WGSL, with no engine or 3D library |

```mermaid
flowchart TB
  H["The person<br>decides, looks, merges, publishes"]
  I["Integrator session<br>writes work orders, reviews,<br>keeps the records"]
  W["Worker session<br>one work order,<br>its own git worktree"]
  RA["Research agent<br>one lane"]
  VA["Checking agent<br>never the writer"]
  G["Checks<br>build gate, views check"]
  M["main, and the live page"]
  H <--> I
  I -- "work order" --> W
  W -- "result and record" --> I
  W --> G
  I -- "prompt" --> RA
  RA -- "report" --> VA
  VA -- "checked claims" --> I
  H -- "merge and push" --> M
```

### The parts

- **One rulebook for every model.** [`AGENTS.md`](AGENTS.md) holds the rules; `CLAUDE.md` and `GEMINI.md` only import it. Every session starts by reading the handoff, the lessons, the historical standard and the decisions, in that order.
- **Work orders as contracts.** Each task is one file in [`docs/tasks/`](docs/tasks/): the goal, what to read first, which paths the worker may change and which it may not, the check it must pass, and when it is done. An order cannot give its worker the order itself or its gate to change: a lint refuses it. The worker's result and the integrator's review are written into the same file afterwards.
- **A worktree for each worker.** A worker gets its own session and its own git worktree, so sessions working at the same time cannot sweep each other's files into a commit.
- **Checks a model cannot talk its way past.**
  - [`checks/build.sh`](checks/build.sh) rebuilds the page from source in a scratch folder and requires the committed page to match byte for byte, with nothing loaded at run time.
  - [`checks/views.mjs`](checks/views.mjs) opens the page in headless Chrome on a real GPU, visits nine viewpoints, saves a picture of each, and fails any view that runs below 55 frames a second or has to drop below 60% of full resolution.
- **A pass is not a look.** The views check proves the page drew something. It does not prove the picture is right. So every record says who looked at the pictures, an agent or the person, and no one reports a visual result that nobody saw.
- **Decisions, lessons and a handoff, kept as files.** [`docs/DECISIONS.md`](docs/DECISIONS.md) is never rewritten: a new decision amends an old one. [`LESSONS.md`](LESSONS.md) holds what went wrong and the rule that came of it. [`HANDOFF.md`](HANDOFF.md) says where things stand, so a new session, or a recovery after a lost one, starts from the repository and not from a chat. It has been tested: after a power cut the integrator's session could not be recovered, and the work was picked up from these files.
- **The person keeps the irreversible steps.** Only the person merges into `main` and pushes. An agent prepares the exact command and stops. Since the repository is public, a push is a publication.
- **Design choices come as a chooser.** When a choice is a matter of taste (how thick the scrub is, how a layer fades in), the agent builds one small page with each option shown and defined, the person picks in the page, and the session reads the answer back.

### Which model does what

| Job | Model | Why |
|---|---|---|
| Engine and visual work orders | Claude Fable 5.2, high effort | Long, hard engine work is where the most capable model pays |
| Research reports | Gemini Deep Research, or one Claude Opus agent per lane | Long cited reports. Where both ran the same lane, the second found points the first and its check had missed |
| Checks of reports | A separate Claude Opus agent | The checker must not be the writer |
| Copying checked tables into a data file | Gemini 4 Neon | Careful reading work, which does not need the model kept for the engine. It wrote 744 cells in 23 minutes; an independent check by a second model found 8 to fix and nothing invented |
| Work orders, review and records | One long-running Claude Code session | It holds the thread between the others |

### What went wrong, and what came of it

The lessons file is the most useful thing here for anyone building this way. A few of its entries:

- **A sky that was black on an iPad.** The automatic check had passed every time, on a Mac. On an iPad and an iPhone the sky was black. The first fix was a reading of the symptom and was wrong. The second added a diagnosis the page draws itself (open it with `#diag` after its address), and one screenshot from each device named the cause: a distance of 100,000 written into a 16-bit float, which holds nothing above 65,504. Lesson: when a fault shows only on a device, have the page report on itself there.
- **A shape check is not a check.** A data file written by one model passed its format check with a vine 35 m high. Nothing from it was used until a second model had compared every cell with the sources.
- **A research run can hand back your own prompt.** One Deep Research "report" was the prompt itself under a line of preamble. Reports are now tested for links and numbered rows before they are saved.
- **A worker finished and nobody told the integrator.** For three days the person and the integrator both took a finished order to be running. Now the integrator looks at the worktrees and the branch before it says anything about an order under way.
- **A good-looking effect is read as a claim about the past.** A layer change spreads outward from the centre of the dig. The person took it to show the order of the excavation, which it does not. Each such effect is now recorded as a liberty.
- **A summary of a search is not the maker's page.** A plan for headsets was first built on a search summary that was eleven months out of date. Facts about what a product can do now come only from the maker's own page, with the date it was read.

## Repository map

| Path | What |
|---|---|
| [`index.html`](index.html) | The built page. Never edited by hand |
| [`source/`](source/) | The engine source. `world.js` holds the terrain decoder, the sun, the waves, the town's house generator and the viewpoints; `shaders.js` the WGSL; `main.js` the renderer, camera and controls. The three `*-data.js` files are generated by the tools below |
| [`tools/terrain/`](tools/terrain/), [`tools/town/`](tools/town/), [`tools/plants/`](tools/plants/) | How the island, the town plan and the plants' data are built from their sources, each with a record of every edit |
| [`checks/`](checks/) | The build gate and the views check |
| [`AGENTS.md`](AGENTS.md) | The rulebook for every agent |
| [`docs/HISTORICAL_STANDARD.md`](docs/HISTORICAL_STANDARD.md) | The evidence rules, the grades and the liberties table |
| [`docs/STANDARDS_AUDIT.md`](docs/STANDARDS_AUDIT.md) | The project checked against the London Charter and the Seville Principles, clause by clause |
| [`docs/WORLD_CLOCK.md`](docs/WORLD_CLOCK.md) | What year it is, under which chronology, and what every region looked like then |
| [`docs/DECISIONS.md`](docs/DECISIONS.md) | Numbered decisions and open questions |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | How the engine is built and how it should grow |
| [`docs/research/`](docs/research/) | Prompts, reports and checks |
| [`docs/tasks/`](docs/tasks/) | Work orders, each with its result and review |
| [`HANDOFF.md`](HANDOFF.md), [`LESSONS.md`](LESSONS.md) | Where things stand, and what was learned |
| [`README.upstream.md`](README.upstream.md) | The original Abyssal Garden README, which is also the guide to the engine's source |

## Build and check

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
cd source
npm install
npm run build    # writes index.html from source/
npm run check    # the gate: the committed page must match a fresh build, byte for byte
npm run views    # Mac only: opens the page in headless Chrome and saves a picture of each of the nine views
```

## Where it is going

- **Thera first, as a finished piece,** in this one-page form. The aim for its look is photorealism in every layer (decision D62), reached in code, with the frame rate as the limit. Still to come are the insides of the buildings and what was found in them, the people, and the years of the eruption.
- **On the site and in a headset.** The world keeps true scale and its true place on the Earth, so that it can be set against the real site. Use on a tablet at the site, in virtual reality and in augmented reality is planned and not built ([`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) §12).
- **Then the rest of that moment.** Thera is the proof of concept. The evidence rules, the world clock and the way of working are meant to carry Crete, Egypt, Byblos and the rest of the Bronze Age world at the same date. That wider world is to be an application of its own, and its architecture has not been designed yet.

## What kind of thing this is

A procedural, real-time reconstruction in virtual archaeology, built in the demoscene's single-file tradition. The wider field is often called virtual heritage.

- **Procedural:** the world is worked out by code, from rules and measured data, not stored as images and models. The field's name for rule-built reconstruction is procedural modelling; it was used in 2006 to rebuild [Maya buildings at Xkipché](https://peterwonka.net/Publications/pdfs/2006.VAST.Mueller.Xkipche.pdf) from a grammar of shapes.
- **Demoscene:** the tradition of fitting whole worlds into tiny programs. Its best-known example is [.kkrieger](https://www.guinnessworldrecords.com/world-records/421923-fewest-bytes-for-a-first-person-shooter-fps-videogame) (2004), a 3D shooter in 96 kB.
- **In time as well as space:** a reconstruction whose date can be moved is often called 4D.

## Credits and licences

**The engine** is a fork of **[Abyssal Garden](https://github.com/Noniv/abyssal-garden)** by Noniv: a procedural underwater world in one HTML file, under the MIT License ([`LICENSE`](LICENSE)). Its renderer, water, light and build are the base this world stands on. Its own README is kept whole in [`README.upstream.md`](README.upstream.md).

**The code** of this fork is under the same MIT License. The data inside the page is not:

**Data credits.** The terrain inside `index.html` and `source/src/terrain-data.js` is **not under the MIT licence** of the code. It is derived from two datasets and stays under their terms; if you pass the page on, these notices must go with it:

- **Land** (Copernicus DEM GLO-30, under the Licence for the use of the Copernicus WorldDEM-30): "produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved". "The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30". The use made of the data here is not endorsed by the Copernicus programme, and whoever receives the page from you is bound by the same terms.
- **Sea floor** (EMODnet DTM 2024): "This data product was created by EMODnet ( https://emodnet.ec.europa.eu/en/ ), and is owned by the EU and licensed under the Creative Commons Attribution 4.0 International (CC BY 4.0) license." Licence text: <https://creativecommons.org/licenses/by/4.0/>. Citation: EMODnet Bathymetry Consortium (2024), EMODnet Digital Bathymetry (DTM 2024), https://doi.org/10.12770/cf51df64-56f9-4a99-b1aa-36b8d7b743a1. Not for navigation.
- Both were changed: resampled, cropped, joined, and reshaped to undo the eruption.

**The town's outlines** inside `index.html` and `source/src/town-data.js` are **not under the MIT licence** either. They are under **CC BY-SA 4.0** (<https://creativecommons.org/licenses/by-sa/4.0/>), because the excavated part is redrawn from a map under CC BY-SA 2.5; if you pass the page on, this credit must go with it:

- Excavated walls of Akrotiri digitised, rescaled, georeferenced and reinterpreted from "Akrotiri in the Bronze Age, about 1600 B.C." (File:Map Akrotiri 1600 BC-en.png) by Maximilian Dörrbecker, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Map_Akrotiri_1600_BC-en.png, licensed CC BY-SA 2.5 (https://creativecommons.org/licenses/by-sa/2.5/). Dörrbecker drew it from a Thera Foundation web map (2005) and other sources. This derived data is licensed CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/).
- The plan is placed on the centre of the modern shelter over the site, measured from OpenStreetMap (way 299988161), © OpenStreetMap contributors, Open Database License (https://www.openstreetmap.org/copyright).
- The map is a simplification of a simplification: each wall drawn from it is certain to exist and uncertain in its exact line (about 1 m within a building, about 5 m across the site). The map was traced from a Thera Foundation web map that carries no terms; before any sale, the Akrotiri Excavations are to be asked for permission and for their own plan ([`docs/town/README.md`](docs/town/README.md)).
