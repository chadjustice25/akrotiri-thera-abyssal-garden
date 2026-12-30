# Akrotiri–Thera

**The island of Thera (Santorini) and its Bronze Age town at Akrotiri in 1628 BCE, before the eruption that buried them. A real-time reconstruction that runs in a browser, where you can switch between what was dug up and what the evidence points to.**

**[Open the world](https://chadjustice25.github.io/akrotiri-thera-abyssal-garden/)** in Chrome or Edge on a computer. It is one HTML file of 466 kB with no image, model or sound file in it: the land, the sea, the town and the plants are worked out by code and drawn with WebGPU.

**Status, 29 December 2026: the first milestone, the island, the town from outside and the sky of its date, is built and published.** You can fly over the island, walk the town's streets, move the date and the hour, and ask a building, the ground or the sky how it is known. The buildings have no insides yet, and the town is empty: [what is not built yet](#what-is-in-the-world-today).

![The reconstructed town at Akrotiri from above its flat roofs, with fields, trees and the sea beyond](.github/screenshots/thera-town.jpg)

*Over the roofs from the town's north edge, looking across it to the sea. Every picture on this page is of this world, taken on a Mac on 29 December 2026.*

![The town from the air as the layer changes: everything that was added fades away, the excavated buildings stand alone and come in by the year their digging began, and the town returns](.github/screenshots/thera-layers.webp)

*The idea in twelve seconds, for a browser without WebGPU: from what the evidence points to, to what was dug up, and back. The small caption names what was begun in each year of the excavation.*

This repository is two things, and each has its own part of this page:

1. **A work of virtual archaeology with written evidence rules.** The rule is that a claim about the past is checked against its sources (by AI agents so far) and graded before it is used, and that every departure from the evidence is written down. The viewer can switch between what was excavated and what was added to it. → [How it keeps to the evidence](#how-it-keeps-to-the-evidence)
2. **A worked example of agentic engineering.** One person directs; AI agents research, check, write the code and keep the records, under a written rulebook, work orders and automatic checks. The work orders, the decisions and what went wrong are in the repository. → [How it was built](#how-it-was-built-one-person-and-many-agents)

This digital archaeological simulation is made by Chad Justice ([@chadjustice25](https://github.com/chadjustice25)), a citizen scientist and 20+ year software engineer. To reach Chad about the project or about work, write to <chadjustice@gmail.com>. **No archaeologist has reviewed it yet,** and it is a work in progress: this page describes it as it stood on 29 December 2026, a little over six weeks after its first commit.

It is built on the engine of **[Abyssal Garden](https://github.com/Noniv/abyssal-garden)** by Noniv, a procedural underwater world under the MIT License, and began as a fork of it. → [Credits and licences](#credits-and-licences)

| | |
|---|---|
| ![The whole island from the air, with a bay inside the ring and an island in the bay](.github/screenshots/thera-island.jpg) | ![The bay and the island in it, seen over scrub on the slope above the shore](.github/screenshots/thera-bay.jpg) |
| **The whole island, looking north** (key `3`). Before the eruption it was a ring of land round a shallow bay, with an island in the bay. This is a model, built from present-day elevation data reshaped to undo the eruption. | **The north bay and the island in it, from the ring's rim** (key `2`). The island is called Pre-Kameni, a modern label. |
| ![The coast at Akrotiri from the sea: the town is the low line of buildings behind the fields](.github/screenshots/thera-from-the-sea.jpg) | ![A paved square in the town, between stone and plastered house fronts](.github/screenshots/thera-square.jpg) |
| **The terrace at Akrotiri from the sea to its south** (key `1`), with the town in the distance. | **On foot in Double Horns Square, facing the north front of Xeste 2** (key `8`). Both names are modern excavation labels. Only the outsides of the buildings are built so far. |
| ![The Milky Way standing over the town's flat roofs and the sea, by night](.github/screenshots/thera-night.jpg) | ![A card beside a stone front: Xeste 2, found by excavation, with how sure that is and its sources](.github/screenshots/thera-card-found.jpg) |
| **Late May, 1628 BCE, half an hour before midnight, looking south.** The stars stand where a model puts them for that night. The Milky Way lies on its real line and its clouds are drawn by eye. The night is shown far brighter than it was. | **"How is this known?"** (key `Y`, or a tap). This front was found, and the card says how sure each part is and where it comes from. A house that was added says so: "Nobody has dug here, so what stood here is not known." |

## Where to look first

| If you are | Start with |
|---|---|
| Curious | [Open the world](https://chadjustice25.github.io/akrotiri-thera-abyssal-garden/). Press `K` to change the layer and `L` to see where the excavation stops |
| An archaeologist or a heritage professional | The evidence rules in [`docs/HISTORICAL_STANDARD.md`](docs/HISTORICAL_STANDARD.md); the check of the project against the London Charter and the Seville Principles, with its gaps, in [`docs/STANDARDS_AUDIT.md`](docs/STANDARDS_AUDIT.md); and one check of a research report: [`docs/research/verification/X1.md`](docs/research/verification/X1.md) |
| Hiring for agentic engineering | [How it was built](#how-it-was-built-one-person-and-many-agents) below, then [`LESSONS.md`](LESSONS.md) |
| An engineer who works with agents | The rulebook [`AGENTS.md`](AGENTS.md); one work order with its result and its three reviews by another maker's model, [`docs/tasks/012-how-it-is-known.md`](docs/tasks/012-how-it-is-known.md); the trial of three makers' models on the research, [`docs/research/model-trial.md`](docs/research/model-trial.md); the two checks in [`checks/`](checks/); and [`HANDOFF.md`](HANDOFF.md) |

## Open it

1. Open the **[live page](https://chadjustice25.github.io/akrotiri-thera-abyssal-garden/)**, or download [`index.html`](index.html) and open the file. Nothing is installed and nothing is fetched while it runs.
2. Use a browser with **WebGPU**: Chrome or Edge on a computer. It also opens on an iPad and an iPhone, where touch control is experimental. It opens there at Low detail, which held 52 frames a second or more at the nine viewpoints, by day, on the one iPad and the one iPhone measured; High is slow on them (`docs/measure/README.md`, sections 12 to 15). (With `#measure` added to its address the page times itself on the device it is on and shows the figures on one screen; it sends and stores none of them.)
3. Press **Enter 1628 BCE**.

| Key | What it does |
|---|---|
| `W` `A` `S` `D`, mouse | Fly, swim or walk, and look around |
| `E` or `Space`, `Q` or `X` | Up, down. Come down onto the ground and you are on foot: walls stop you, and `E` takes off again |
| `Shift` | Faster |
| `1` to `9` | Nine viewpoints: six of the island, three of the town |
| `K` | Change the layer: **Found** (only what was dug up) or **Inferred** (what the evidence points to) |
| `L` | Draw the edge of the excavated plan on the ground, so you can see where the digging stops |
| `,` `.`, `R` | Step through the years of the excavation, or play them (in Found) |
| `T` | Time of day: dawn, noon, afternoon, golden hour, dusk, night |
| `[` `]` | Move the date back or forward a week. The sun, the moon, the planets, the stars and the plants follow it |
| `Y` | Ask what the thing in the middle of the view is; press again for how it is known, and once more to put the card away |
| `Esc` | The menu, which holds every option and the data credits |
| `M`, `H` | Sound on or off; frame rate and resolution |

**On a touchscreen:** tap a thing to ask how it is known. Hold one finger down to move forward and slide it to steer. A second finger goes faster. Fly down onto the ground to walk, and look well up to take off. The `≡` button in the corner opens the menu, which has a **Stats** button in place of the `H` key. Touch control is experimental.

### Detail levels

**Low** and **High** in the menu are the same world; Low draws it with less. Changing the level reloads the page.

| Level | What it is | Picked on a first visit for |
|---|---|---|
| **High** | The full world | Computers |
| **Low** | The land's height and shading maps at half the resolution, smaller shadow maps, no anti-aliasing, a coarser mesh for the land and the sea, cheaper filtering and fewer steps in the light shafts | Phones and tablets, and computers with 4 GB of memory or less |

If loading crashes the tab, or the graphics device runs out of memory or gives up, a page on High starts again on Low. Your browser remembers the level and the resolution the page settled on.

## What is in the world today

| Built | Where its record is |
|---|---|
| **The island:** the ring with its southern part restored, the bay, the island in the bay, and Profitis Ilias, from Copernicus and EMODnet elevation data reshaped by recorded edits | [`docs/terrain/README.md`](docs/terrain/README.md) |
| **The town, from outside:** 17 excavated buildings redrawn from a public map of the excavation, 15 more reconstructed inside the excavated area, and 420 houses we added beyond its edge, laid out by a program, to about 10 ha in all. Every name shown for a building or a street is a modern one, because no ancient name is known | [`docs/town/README.md`](docs/town/README.md) |
| **Plants and ground:** 22 plants, each placed by us, on eight kinds of ground (fields, groves, scrub and others), changing through the year | [`docs/plants/README.md`](docs/plants/README.md) |
| **The sky:** the sun, the moon with its phase, the five planets the eye can see and 8,872 stars, computed for the town, the date and the hour. The sun, the moon and the planets are checked against NASA JPL's answers, and a sample of the stars against the catalogue. The Milky Way is drawn by eye along its real line, and the sun and the moon larger than life unless the visitor chooses their true size. The moon lights nothing yet | [`docs/sky/README.md`](docs/sky/README.md) |
| **Layers and time:** two of the three layers, a date that moves, and a sun that follows the date. In the Found layer the excavated town can be stepped through the years of its excavation, 1967 to 1995, with a caption that names what was begun in each | [`docs/layers/README.md`](docs/layers/README.md) |
| **How it is known:** press `Y`, or tap, and a short card says what a building, the ground or something in the sky is, and whether it was found, is our reconstruction or is computed. "How we know" on the card opens its layer, its grade and the claims behind it, where the records give them. The menu lists the places of the excavation, the changes to the land and the plants, with links to the checks. Homer's constellations can be joined by lines, marked as later Greek and not Minoan | [`docs/known/README.md`](docs/known/README.md) |
| **The opening page** | [`docs/opening-page/README.md`](docs/opening-page/README.md) |

**Not built yet:** people, animals, boats, the insides of buildings, the wall paintings, the third layer (Imagined), and the years of the eruption. The Found layer is drawn in plain tones for now. Each of these waits for its own research and its own work order.

## How it works

Nothing in the page is a picture or a model. It holds numbers and rules, and builds the world from them each time it opens.

- **The land** is a grid of 640 by 640 cells of 40 m, a square of 25.6 km, with a height and a kind of rock for each cell. [`tools/terrain/`](tools/terrain/) builds it from two public elevation datasets and a list of recorded edits that undo the eruption, and packs it into 55 kB. When the page opens, the grid is baked into height and shading maps, and the land and the sea are drawn as nested rings of mesh.
- **The town** is 463 building outlines and the numbers its houses are built from. A generator raises every house from its outline when the page loads. No house is stored as a model.
- **The plants** are not stored at all. Every frame, the graphics card looks at each small patch of ground round the viewer, works out what kind of ground it is from the land itself, decides which plant stands there, and draws it. Nothing is kept from one frame to the next, and no JavaScript runs for any one plant.
- **The sky** is a model fitted to NASA JPL's DE441 ephemeris, with the stars of ESA's Hipparcos catalogue carried back by their own motions. It agrees with JPL's answers to about an arcminute. How far the Earth had turned by a given moment is known only to about 40 minutes, so the moon could stand two thirds of its own width from where it is drawn. The same day of the year moves the ground and the plants through their months.
- **A change of layer, date or time never reloads the world.** Things fade in and out, and a change of layer spreads outward from the excavated centre over three seconds. What was found comes in by the year its excavation began. On the iPad and the iPhone measured, a change of layer has held a single frame for up to half a second; the cause is not known yet (work order 031).
- **The drawing** is done with WebGPU directly. No game engine or 3D library is used. The water, the light shafts and the look under the sea are the original engine's.
- **The sound** is made live with the Web Audio API, and so far only under the sea. There is none above the water yet.
- **Speed.** The page aims for 60 frames a second, and once a second it changes how many pixels it draws to hold that. On the Mac that runs the project's checks, all nine viewpoints hold 60 frames a second at full resolution on High. At the same viewpoints, by day, Low held 52 to 60 on the one iPad measured and 60 on the one iPhone, with a softer picture, before the cards were added; High is slow on both ([`docs/measure/README.md`](docs/measure/README.md)).

## How it keeps to the evidence

A reconstruction that looks convincing can mislead, because a viewer cannot see which parts were found and which were guessed. The whole method here exists to keep that difference visible and on record. The full text is [`docs/HISTORICAL_STANDARD.md`](docs/HISTORICAL_STANDARD.md), written so that any later place (Crete, Egypt, Byblos) can be built to the same rules.

### Six laws

1. **Evidence first.** Nothing about the past goes into the world, its data or its text without a checked source and a grade.
2. **Shown is not present.** A thing known only from a wall painting is not proved to have stood on Thera. The monkeys of the Akrotiri paintings are the test case.
3. **One world clock.** Every date names its chronology. The world's choices (the high, radiocarbon chronology; IntCal20) are stated once, in [`docs/WORLD_CLOCK.md`](docs/WORLD_CLOCK.md), with the alternatives beside them.
4. **No invented ancient words.** Linear A is undeciphered, so the world uses modern names and marks them as modern.
5. **Every liberty is written down.** A choice made for the experience, or where the evidence runs out, is a row in the liberties table with its reason. There are 77 rows in force: the sea level (3.6 m below today's), a night far brighter than the eye would see it, the fact that a walker passes through every plant, and 74 more.
6. **A research report is not evidence.** Whoever wrote it, a person or a model, it is used only claim by claim, after each claim is checked against its source.

### Grades

A claim that reaches the world carries one grade. Where the records give none, the card says so. There are matching tables for claims about the land and about the modern excavation.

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

The same view of the town in each state, from the air to its north-east:

| Found | Inferred | Inferred, with the excavated edge shown (key `L`) |
|---|---|---|
| ![The Found layer: a small cluster of excavated buildings on bare, plain land beside the sea](.github/screenshots/thera-layer-found.jpg) | ![The Inferred layer: the whole town, with fields, groves and scrub round it](.github/screenshots/thera-layer-inferred.jpg) | ![The Inferred layer with the excavated edge shown: the rule-built town is pale and the excavated buildings keep their colour](.github/screenshots/thera-layer-edge.jpg) |
| Only the excavated buildings, on land in a plain tone. They stand whole, which is a recorded liberty. | The town we added beyond the excavation, and the fields, groves and scrub. | Every building we added turns pale, so the excavated buildings stand out in colour at the far end. |

### From a question to the world

```mermaid
flowchart LR
  P["Research prompt<br>one lane, one question"] --> R["Report<br>Gemini Deep Research<br>or a Claude agent"]
  R --> V["Check by a different agent<br>each key claim against its source"]
  V --> C["Checked claim<br>with a grade and a reference<br>such as T2#14<br>(report T2, claim 14)"]
  V --> X["Corrected, downgraded<br>or dropped"]
  C --> D["Data files and rules<br>a number names its claim<br>or its liberty"]
  D --> W["The world<br>in the layer its grade gives it"]
  L["A choice the evidence<br>does not settle"] --> T["Liberties table<br>with its reason"]
  T --> W
```

- **Prompts** are in [`docs/research/prompts/`](docs/research/prompts/), one per lane: the land, the town, the plants, the people, the ships, the paintings, the end, the history of the dig, the sky, the animals and the world clock among them.
- **Reports** are in [`docs/research/claude/`](docs/research/claude/) (19), [`docs/research/neon/`](docs/research/neon/) (9), [`docs/research/carbon/`](docs/research/carbon/) (1) and [`docs/research/astra/`](docs/research/astra/) (1), each folder named for the model that wrote them (Claude; Google's Neon and Carbon; OpenAI's Astra). An agent may cite only sources it actually opened.
- **Checks** are in [`docs/research/verification/`](docs/research/verification/) (31). The agent that wrote a report never checks it. The check of the world-clock report, for example, confirmed 85 claims, found 6 only partly supported, and found no invented source. Every check so far has found real corrections: misread numbers, grades set too high, the wrong scholar credited.
- **Records of what was built** name the claim behind each rule, in the `docs/*/README.md` files listed above.

### Against the field's standards

Virtual archaeology has two international standards.

- The **[London Charter](https://www.londoncharter.org/)** for the computer-based visualisation of cultural heritage (version 2.1, 2009) asks, among much else, that it be "made clear to users what a computer-based visualisation seeks to represent", and "the extent and nature of any factual uncertainty". Its word for the record of how interpretive choices were made is **paradata**.
- The **[Seville Principles](https://icomos.es/wp-content/uploads/2020/06/Seville-Principles-IN-ES-FR.pdf)**, the International Principles of Virtual Archaeology, apply the Charter to archaeology. The ICOMOS General Assembly endorsed them in 2017. Their test of authenticity: "it should always be possible to distinguish what is real, genuine or authentic from what is not".

The grades, the layers, the liberties table and the check of every report are this project's answer to them. **How well it answers is checked clause by clause in [`docs/STANDARDS_AUDIT.md`](docs/STANDARDS_AUDIT.md).** That audit was made by an AI research agent on 7 December 2026 from the texts themselves, and told to be strict. The integrator, another AI session, then found 24 of its quotations in the texts, word for word. It is a self-assessment: no archaeologist has read it.

| | Met | Partly | Not met | Not applicable yet |
|---|--:|--:|--:|--:|
| London Charter, 28 clauses | 6 | 17 | 4 | 1 |
| Seville Principles, 29 clauses | 6 | 12 | 9 | 2 |

**Where it does well** is its records. Sources are graded and visual sources are treated with care. Every liberty has its reason. The methods are described so that the data can be made again. Most of the work process is public.

**Where it falls short,** most serious first:

1. **No archaeologist or historian takes part, and nobody outside has reviewed the work.** The Seville Principles make this their first principle.
2. **A viewer could not find out from the page how a thing is known.** Work order 012 has since answered this in part: a card names a thing and gives its layer, its grade and its claims where the records have them, and the page links to these records. The audit has not been done again, and no viewer has tried the card.
3. **The Found layer shows the excavated buildings whole,** so a viewer cannot tell walls that survive from walls restored above them.
4. **The photoreal look now aimed for was chosen without being weighed against the aim** of telling found from added, which the Charter asks for. The audit says what the order that builds it must settle first.
5. **The town is shown in one state:** whole, new and empty.
6. **Nothing is archived yet,** so there is no fixed version to cite, and no viewer has been tested. A citation file is in place and an archive with a DOI is decided (D64), not made.

The audit says what would close each gap. Closing them is part of the work ahead.

### Data and image rights

- Every dataset is recorded with its licence before it is used, and the credits the licences require travel inside the page itself, in its menu ([Credits and licences](#credits-and-licences) below).
- Photographs of the wall paintings and finds stay out of the repository. Motifs are to be re-created in code from checked descriptions and measurements, never traced from a photograph.
- The project is free and not for sale.

### Using the rules for another place

Start a research lane from [`docs/research/prompts/TEMPLATE-site.md`](docs/research/prompts/TEMPLATE-site.md), so that every place is graded and reported the same way. Read the grades with the new place's name in them, take the year from the world clock, and enter every liberty in the table. Nothing in the standard is particular to Thera except its examples.

## How it was built: one person and many agents

One person decided what to build, answered the design questions, looked at the results and decided what was published. AI agents did the research, the checking and the record-keeping, and wrote the code. What makes that workable is the structure around the models. The rules, the orders, the decisions and the records are in the repository; the program that checks the form of an order is a separate project.

Two words used below: the **integrator** is an AI session that writes or corrects the orders, checks the finished work and keeps the records, and a **lane** is one piece of work, given to one agent or more.

| | |
|---|---|
| Time so far | A little over six weeks: 15 November to 29 December 2026 |
| Commits on top of the upstream engine | About 280 |
| Work orders | 33 written, 13 carried out and merged |
| Numbered decisions, each with who decided, when and why | 116 |
| Research reports, and written checks | 30, and 31 |
| Recorded liberties in force | 77 |
| Engine source, upstream's and this fork's together | About 3,500 lines of JavaScript and WGSL (the graphics card's language), without the generated data and the development tools, and with no engine or 3D library |

```mermaid
flowchart TB
  H["The person<br>decides, looks, merges, publishes"]
  I["Integrator, an AI session<br>writes work orders, reviews,<br>keeps the records"]
  W["Worker session<br>one work order,<br>its own git worktree"]
  RA["Research agent<br>one lane"]
  VA["Checking agent<br>never the writer"]
  G["Checks<br>build gate, views check"]
  RV["Reviewer<br>a model from another maker"]
  M["main, and the live page"]
  H <--> I
  I -- "work order" --> W
  W -- "result and record" --> I
  W --> G
  I -- "finished branch" --> RV
  RV -- "findings" --> I
  I -- "prompt" --> RA
  RA -- "report" --> VA
  VA -- "checked claims" --> I
  H -- "approves merge and push" --> M
```

### The parts

- **One rulebook for every model.** [`AGENTS.md`](AGENTS.md) holds the rules; `CLAUDE.md` and `GEMINI.md` only import it. Every session is told to start with the handoff, the lessons and the decisions, and to read the historical standard before it writes anything a viewer will see.
- **Work orders as contracts.** Each task is one file in [`docs/tasks/`](docs/tasks/): the goal, what to read first, which paths the worker may change and which it may not, the check it must pass, and when it is done. An order cannot give its worker the order itself or its gate to change: a program that checks the order's form refuses it. The worker's result and the integrator's review are written into the same file afterwards.
- **A worktree for each worker.** A worker gets its own session and its own copy of the files (a git worktree), so sessions working at the same time cannot sweep each other's files into a commit.
- **Checks a model cannot talk its way past.** The first of these is the gate, run before every commit that touches the page.
  - [`checks/build.sh`](checks/build.sh) rebuilds the page from source in a scratch folder and requires the committed page to match byte for byte, with nothing loaded at run time.
  - [`checks/views.mjs`](checks/views.mjs) opens the page in headless Chrome on a real GPU, visits nine viewpoints, and saves a picture of each. Run with its speed limits, as visual orders require, it fails any view below 55 frames a second or below 60% of full resolution.
  - The sky, the cards, the excavation's years, the plants' data and the page's reading of its own speed each have a check of their own, listed in [`AGENTS.md`](AGENTS.md) §6 and in their records.
- **A reviewer from another maker.** Since work order 009, a finished branch of the page is read by a model from a different company than the one that wrote it. The reviewer changes nothing and is asked what a visitor would see. The integrator rules on each finding against the code, and both are kept in the order. The first such review found eleven real faults in work the integrator had passed. The review of the cards found three claims marked "checked" that nobody had checked. The last changes to the cards, and a few small mends, have not been reviewed.
- **A pass is not a look.** The views check proves the page drew something. It does not prove the picture is right. So the rule is that a record says who looked at the pictures, an agent or the person, and that no one reports a visual result nobody saw.
- **Decisions, lessons and a handoff, kept as files.** [`docs/DECISIONS.md`](docs/DECISIONS.md) changes by new decisions that name the old ones; corrections and additions are sometimes made in place, and git keeps them. [`LESSONS.md`](LESSONS.md) holds what went wrong and the rule that came of it. [`HANDOFF.md`](HANDOFF.md) says where things stand, so a new session, or a recovery after a lost one, starts from the repository and not from a chat. It has been tested: after a power cut the integrator's session could not be recovered, and the work was picked up from these files and one other session's log.
- **The person decides the irreversible steps.** Nothing is merged into `main` or pushed without the person's word. Sometimes they run the command an agent has prepared, and sometimes an agent runs it once they have approved it. Since the repository is public, a push is a publication.
- **Design choices come as a chooser.** When a choice is a matter of taste (how thick the scrub is, how a layer fades in), the agent builds one small page with each option shown and defined, the person picks in the page, and the session reads the answer back.

### Which model does what

| Job | Model | Why |
|---|---|---|
| Engine and visual work orders | Claude Fable 5.2, high effort; Claude Opus for two orders that were mostly data and words (009 and 012) | Long, hard engine work is where the most capable model pays |
| Review of a finished branch | OpenAI Astra 6.2, then 6.3, high effort; three reviewers on Google's Gemini 4 Carbon once, when Astra's allowance was used up | A model from another maker does not share the writer's blind spots |
| Research reports | Gemini Deep Research, or one Claude Opus agent per lane; one lane by OpenAI's Astra and half of one by Google's Carbon, as [a trial](docs/research/model-trial.md) | Long cited reports. Where both ran the same lane, the second found points the first and its check had missed |
| Checks of reports | A separate Claude Opus agent; Astra then checked every fifth row of ten of those checks | The checker must not be the writer |
| Copying checked tables into a data file | Gemini 4 Neon | Careful reading work, which does not need the model kept for the engine. It wrote 744 cells in 23 minutes; an independent check by a second model found 8 to fix and nothing invented |
| Work orders, first check and records (the integrator) | One long-running Claude Code session at a time, on Claude Fable 5.2 at first and Claude Opus since | It holds the thread between the others |

### What went wrong, and what came of it

The lessons file is the most useful thing here for anyone building this way. A few of its entries:

- **A sky that was black on an iPad.** The automatic check had passed every time, on a Mac. On an iPad and an iPhone the sky was black. The first fix was a reading of the symptom and was wrong. The second added a diagnosis the page draws itself (open it with `#diag` after its address), and one screenshot from each device named the cause: a distance of 100,000 written into a 16-bit float, which holds nothing above 65,504. Lesson: when a fault shows only on a device, have the page report on itself there.
- **A shape check is not a check.** A data file written by one model passed its format check with a vine 35 m high. Nothing from it was used until a second model had compared every cell with the sources.
- **A research run can hand back your own prompt.** One Deep Research "report" was the prompt itself under a line of preamble. Reports are now tested for links and numbered rows before they are saved.
- **A test tool that is tidier than the real thing hides the bug.** On some visits a finger held on an iPhone turned the view and moved nobody. The page used -1 to mean "no finger", and Safari starts numbering fingers at a random whole number, below zero in 3 of 10 fresh starts. The headless browser used for the tests numbers them from 0, so every check had passed.
- **Approved in a list is not understood on the screen.** The person approved all 62 texts of the cards one by one. Seeing a finished card, they asked what it was about, and the text on an iPhone was too small to read. The card was made short, and words are now judged where a visitor will meet them.
- **A good-looking effect is read as a claim about the past.** A layer change spreads outward from the centre of the dig. The person took it to show the order of the excavation, which it did not. Each such effect is now recorded as a liberty, and since work order 009 the Found layer does follow that order, from the years AI agents read in the excavators' reports.

## Helping

You do not have to be an expert to help. [`CONTRIBUTING.md`](CONTRIBUTING.md) says what help is wanted, what the evidence rules ask, and what is not accepted. The way to send something in is not open yet; the guide will say when it is.

## Repository map

| Path | What |
|---|---|
| [`index.html`](index.html) | The built page. Never edited by hand |
| [`source/`](source/) | The source of the page, file by file in [Make it your own](#make-it-your-own) below |
| [`tools/terrain/`](tools/terrain/), [`tools/town/`](tools/town/), [`tools/plants/`](tools/plants/), [`tools/sky/`](tools/sky/), [`tools/known/`](tools/known/) | How the island, the town plan, the plants' data, the sky and the cards are built from their sources and checked |
| [`tools/measure/`](tools/measure/), [`tools/touch/`](tools/touch/) | The checks of the page's reading of its own speed, and of a held finger |
| [`checks/`](checks/) | The build gate and the views check |
| [`AGENTS.md`](AGENTS.md) | The rulebook for every agent |
| [`docs/HISTORICAL_STANDARD.md`](docs/HISTORICAL_STANDARD.md) | The evidence rules, the grades and the liberties table |
| [`docs/STANDARDS_AUDIT.md`](docs/STANDARDS_AUDIT.md) | The project checked against the London Charter and the Seville Principles, clause by clause |
| [`docs/WORLD_CLOCK.md`](docs/WORLD_CLOCK.md) | What year it is, under which chronology, and what every region looked like then |
| [`docs/DECISIONS.md`](docs/DECISIONS.md) | Numbered decisions and open questions |
| [`CITATION.cff`](CITATION.cff) | How to cite the work |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | How the engine is built and how it should grow |
| [`docs/research/`](docs/research/) | Prompts, reports and checks |
| [`docs/tasks/`](docs/tasks/) | Work orders, each with its result and review |
| [`HANDOFF.md`](HANDOFF.md), [`LESSONS.md`](LESSONS.md) | Where things stand, and what was learned |

## Make it your own

The readable source is in [`source/`](source/). To change something and rebuild `index.html` you need [Node.js](https://nodejs.org) 22.

```bash
cd source
npm install
npm run build            # writes index.html from source/
npm run build:readable   # the same page, not minified, for the browser's developer tools
npm run build:dev        # writes dev.html, with a scripted flight (F), a benchmark (B) and hooks for scripts
npm run check            # the gate: the committed page must match a fresh build, byte for byte
npm run views            # Mac only: opens the page in headless Chrome and saves a picture of each of the nine views
```

| File | What is inside |
|---|---|
| [`source/src/world.js`](source/src/world.js) | The world: the terrain decoder, the sun, the sea's waves, the town's house generator, the nine viewpoints and where the visitor starts. **A good place to begin** |
| [`source/src/shaders.js`](source/src/shaders.js) | The look, in WGSL: the land, the sea, the sky, the light, the town's walls and the plants |
| [`source/src/main.js`](source/src/main.js) | The renderer, the camera, the controls, the layers and the date |
| [`source/src/quality.js`](source/src/quality.js) | The detail levels: which one a device starts on, and what is remembered between visits |
| [`source/src/audio.js`](source/src/audio.js) | The sound under the sea |
| [`source/src/sky.js`](source/src/sky.js) | Where the sun, the moon, the planets and the stars stand for a date and an hour |
| [`source/src/measure.js`](source/src/measure.js) | The reading the page takes of its own speed (`#measure`) |
| [`source/src/math.js`](source/src/math.js) | Maths helpers |
| `source/src/terrain-data.js`, `town-data.js`, `plants-data.js`, `sky-model.js`, `stars-data.js`, `known-data.js` | Generated: never edited by hand. Change the rules and rebuild them, as below |
| [`source/src/dev.js`](source/src/dev.js), `spike*.js` | Development and measuring tools. They are only in `dev.html`, never in `index.html` |
| [`source/template.html`](source/template.html) | The page round the world: the opening page, the menu, the notice with the credits, and their styles |

Some first changes to try:

- **Where you start:** `START` at the end of `world.js` is six numbers, in metres: where you stand (east, height above the ground, south) and the point you look at.
- **The times of day:** `TIMES` in `world.js` is each button's name and its hour.
- **The sea level:** `seaLevelBelowPresent` in [`tools/terrain/edits.json`](tools/terrain/edits.json) is 3.6 m, a recorded liberty. Change it and run `npm run terrain`. The build stops with an error if an edit takes the island outside what its sources allow.
- **A plant:** each plant is a row of dials in [`tools/plants/rules.json`](tools/plants/rules.json): height, width, shape, three colours and where it grows. Run `node tools/plants/build.mjs` from the repository's root. The build refuses a number that rests on a part of the evidence marked as unusable.

If you change what the world claims about the past, the rules in [How it keeps to the evidence](#how-it-keeps-to-the-evidence) apply to your version as much as to this one: a source and a grade, or a row in the liberties table. And the [data credits](#credits-and-licences) must go with any copy of the page you pass on.

## Where it is going

- **Thera first, as a finished piece,** in this one-page form. The aim for its look is photorealism in every layer (decision D62), reached in code, with the frame rate as the limit. Next in line are better touch controls, a sharper picture on phones and tablets, a real finish for the town and the eclipses of those years. After those come the insides of the buildings and what was found in them, the people, and the years of the eruption.
- **On the site and in a headset.** The world keeps true scale and its true place on the Earth, so that it can be set against the real site. Use on a tablet at the site, in virtual reality and in augmented reality is planned and not built ([`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) §12).
- **Then the rest of that moment.** Thera is the proof of concept. The evidence rules, the world clock and the way of working are meant to carry Crete, Egypt, Byblos and the rest of the Bronze Age world at the same date. That wider world is to be an application of its own, and its architecture has not been designed yet.

## What kind of thing this is

A procedural, real-time reconstruction in virtual archaeology, built in the demoscene's single-file tradition. The wider field is often called virtual heritage.

- **Procedural:** the world is worked out by code, from rules and measured data, not stored as images and models. The field's name for rule-built reconstruction is procedural modelling; it was used in 2006 to rebuild [Maya buildings at Xkipché](https://peterwonka.net/Publications/pdfs/2006.VAST.Mueller.Xkipche.pdf) from a grammar of shapes.
- **Demoscene:** the tradition of fitting whole worlds into tiny programs. Its best-known example is [.kkrieger](https://www.guinnessworldrecords.com/world-records/421923-fewest-bytes-for-a-first-person-shooter-fps-videogame) (2004), a 3D shooter in 96 kB.
- **In time as well as space:** a reconstruction whose date can be moved is often called 4D.

## Credits and licences

**To cite this work,** use **Cite this repository** on its GitHub page, which reads [`CITATION.cff`](CITATION.cff). No version is archived with a DOI yet; that is planned (decision D64).

**The engine** is a fork of **[Abyssal Garden](https://github.com/Noniv/abyssal-garden)** by Noniv: a procedural underwater world in one HTML file, under the MIT License ([`LICENSE`](LICENSE)). Its renderer, water, light and build are the base this world stands on. The original world, with its own README and pictures, is at its own repository; you can open it at <https://noniv.github.io/abyssal-garden/>.

**The code** of this fork is under the same MIT License, except the parts of the sky's code that follow ERFA, which keep [ERFA's licence](docs/sky/ERFA-LICENSE.txt): Copyright (C) 2013-2021, NumFOCUS Foundation; derived, with permission, from the International Astronomical Union's SOFA library. **The written records** are under CC BY 4.0, with exceptions: see [`docs/LICENSE.md`](docs/LICENSE.md). The data inside the page keeps its own terms:

**Data credits.** The terrain inside `index.html` and `source/src/terrain-data.js` is **not under the MIT licence** of the code. It is derived from two datasets and stays under their terms; if you pass the page on, these notices must go with it:

- **Land** (Copernicus DEM GLO-30, under the Licence for the use of the Copernicus WorldDEM-30): "produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved". "The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30". The use made of the data here is not endorsed by the Copernicus programme, and whoever receives the page from you is bound by the same terms.
- **Sea floor** (EMODnet DTM 2024): "This data product was created by EMODnet ( https://emodnet.ec.europa.eu/en/ ), and is owned by the EU and licensed under the Creative Commons Attribution 4.0 International (CC BY 4.0) license." Licence text: <https://creativecommons.org/licenses/by/4.0/>. Citation: EMODnet Bathymetry Consortium (2024), EMODnet Digital Bathymetry (DTM 2024), https://doi.org/10.12770/cf51df64-56f9-4a99-b1aa-36b8d7b743a1. Not for navigation.
- Both were changed: resampled, cropped, joined, and reshaped to undo the eruption.

**The star data** inside `index.html` and `source/src/stars-data.js` is **not under the MIT licence** and is **for non-commercial use**. It is under **CC BY-NC 3.0 IGO** (<https://creativecommons.org/licenses/by-nc/3.0/igo/>); if you pass the page on, these credits must go with it, and any commercial use needs ESA's permission first:

- The places, motions, brightness and colours of the stars: the Hipparcos Catalogue (ESA, 1997, ESA SP-1200), and for three stars the place and motion of the Tycho-2 Catalogue (Høg et al. 2000), both through CDS/VizieR. Credit: ESA.
- The radial velocities of 222 stars: Gaia DR4 and DR3. Credit: ESA, Gaia DPAC.
- All were changed: cut to the stars the eye can see, carried back to 1800–1500 BCE and packed. Seven more velocities and the motion of Alpha Centauri come from published papers, named in [`docs/sky/README.md`](docs/sky/README.md).

**The Milky Way's clouds** are placed by eye after ESO's panorama of the whole Milky Way, [eso0932a](https://www.eso.org/public/images/eso0932a/). Credit: ESO/S. Brunier, under CC BY 4.0 (<https://creativecommons.org/licenses/by/4.0/>). They are redrawn in code: no part of the photograph is in the page or in this repository.

**The sun, the moon and the planets** follow series this project fitted to NASA JPL's DE441 ephemeris: Giorgini, JD and JPL Solar System Dynamics Group, NASA/JPL Horizons On-Line Ephemeris System, <https://ssd.jpl.nasa.gov/horizons/>, data retrieved 2026-12-26 and 27.

**The town's outlines** inside `index.html` and `source/src/town-data.js` are **not under the MIT licence** either. They are under **CC BY-SA 4.0** (<https://creativecommons.org/licenses/by-sa/4.0/>), because the excavated part is redrawn from a map under CC BY-SA 2.5; if you pass the page on, this credit must go with it:

- Excavated walls of Akrotiri digitised, rescaled, georeferenced and reinterpreted from "Akrotiri in the Bronze Age, about 1600 B.C." (File:Map Akrotiri 1600 BC-en.png) by Maximilian Dörrbecker, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Map_Akrotiri_1600_BC-en.png, licensed CC BY-SA 2.5 (https://creativecommons.org/licenses/by-sa/2.5/). Dörrbecker drew it from a Thera Foundation web map (2005) and other sources. This derived data is licensed CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/).
- The plan is placed on the centre of the modern shelter over the site, measured from OpenStreetMap (way 299988161), © OpenStreetMap contributors, Open Database License (https://www.openstreetmap.org/copyright).
- The map is a simplification of a simplification: each wall drawn from it is certain to exist and uncertain in its exact line (about 1 m within a building, about 5 m across the site). The map was traced from a Thera Foundation web map that carries no terms; before any sale, the Akrotiri Excavations are to be asked for permission and for their own plan ([`docs/town/README.md`](docs/town/README.md)).
