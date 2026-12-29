# How it is known: the record

Work order 012 (`docs/tasks/012-how-it-is-known.md`), built by Lane 012 (Claude Opus 5.6, an AI agent) from 2026-12-28 on `task/012-how-it-is-known`. The page links to the project's records, and the world answers "how do we know?" where the viewer asks. The decisions behind it are D25, D42, D45, D77, D103 and D104.

## 1. The words of the link

**Status: approved by Chad, 2026-12-28.** The words were his to approve (D77).

**In the About text**, at the head of the notice, before "Thera (Santorini) is the island's later name":

> How each thing here is known is in the project's records: [its evidence rules and its table of liberties], [a check of this work against the London Charter and the Seville Principles, made by an AI agent, with the gaps it found], and [everything else]. No archaeologist has reviewed this work.

The words in brackets are the links. They are the order's own proposed words; only which of them carry each link was the lane's to settle.

| Link | Address | Answered |
|---|---|---|
| its evidence rules and its table of liberties | <https://github.com/chadjustice25/akrotiri-thera-abyssal-garden/blob/main/docs/HISTORICAL_STANDARD.md> | 200 |
| a check of this work ... | <https://github.com/chadjustice25/akrotiri-thera-abyssal-garden/blob/main/docs/STANDARDS_AUDIT.md> | 200 |
| everything else | <https://github.com/chadjustice25/akrotiri-thera-abyssal-garden> | 200 |

Tried on 2026-12-28 at 09:39 (Pacific time) with a plain request, signed in to nothing.

**On the opening page**, one line under "Everything here is either tied to published evidence and graded, or listed as a guess.":

> The records of how each thing here is known are [open to read].

The link goes to the repository. It stands there because it backs the sentence above it, and it is seen before the button that enters the world.

**What each statement rests on:**

| Statement | The sentence it rests on |
|---|---|
| The evidence rules and the liberties are in the records | `README.md`: "The evidence rules, the grades and the liberties table" (of `docs/HISTORICAL_STANDARD.md`) |
| The work was checked against the two standards, by an AI agent | `README.md`: "That audit was made by an AI research agent on 7 December 2026 from the texts themselves, and told to be strict." |
| The check found gaps | `README.md`: "the check of the project against the London Charter and the Seville Principles, with its gaps, in `docs/STANDARDS_AUDIT.md`" |
| No archaeologist has reviewed the work | `README.md`: "**No archaeologist has reviewed it yet,**"; `docs/STANDARDS_AUDIT.md`: "No archaeologist and no outside reviewer has checked it." |

**How they behave.** They are plain anchors that open in a new tab, the first in the page. The page never follows one by itself and nothing is fetched ahead: no `preconnect` or `prefetch` was added, `checks/build.sh` passes, and `checks/views.mjs`, which fails on any address the page asks for by itself, passes. In the world the mouse is locked to the view, so a link can be followed only with the menu open; both stand in the menu.

## 2. How asking works

**What a viewer does.** The key **Y** asks at the middle of the view; a **tap** on the canvas asks where the finger was. A tap is one finger that stays within 12 pixels and lifts within 350 ms; it turns the view with the finger and moves the viewer nowhere (since the second review a finger held still goes on only after those 350 ms); a drag, a held finger or a second finger is not one. A ring marks for a moment where the press asked. A card then says what is there and how it is known. **Since D113** the card is short, and "How we know" opens the rest in the same card. With the key, a second press on the same thing does that and a third puts the card away; with a finger, the card has buttons ("Close" among them, because the card can lie over the thing that was tapped), and it scrolls under the finger without turning the view. A tap on the same thing, or a press where nothing answers, puts it away; a press on anything else asks about that (since 2026-12-28; before, every press with a card open only closed it). The menu puts it away too, and the thing itself when the picture stops showing it. The card stays when the viewer moves. It is one element made once at load, and it takes no clicks.

**What it asks.** One line from the eye, at the press (of the sky, one more for each body beside it that would answer better than the last, to see that it stands clear):

1. through the town's own table of buildings (`TGRID`, 0.2 m steps, up to 3,000 m), and only a building the layer and the dig's step draw whole; while a building comes or goes nothing answers there, though a card already open stays until none of it is drawn;
2. to the ground (up to 20,000 m), with the curve of the Earth;
3. the sea answers nothing;
4. if it meets none of these, the sky (§8).

The town's records are `TOWNK` in `source/src/town-data.js`, written by `tools/town/build.mjs`; the land's, the plants' and the sky's are in `source/src/known-data.js`, written by `tools/known/build.mjs`. A record holds fields of the data and nothing composed. A field the data lacks is shown as "not given", or its line is left out where the order allows it.

**What it cost.** With no card open, nothing of it runs in a frame but the drawing of Homer's lines where they are on. While a card is open, each frame looks whether its thing is still drawn; with a card of the sky open, a frame in which the sky moves or houses come or go also follows one line to it (up to four for the sun and the moon). The end of a fade goes once through the list if it is open, card or no card. A press makes a few short strings and small objects. One press is some hundredths of a millisecond, and the first of a visit up to about 2 ms (§10).

**In the development page only:** Y also flips work order 003's stand-in island (`source/src/spike-year.js` listens to the same key). The published page has no such listener.

**The list.** The menu row "How it is known" opens a list of the 42 places of the town in the order their excavation was begun, the 12 records of the land and the 22 plants, each with its grade and claims where the data gives them (18 places have no grade for their year, and eight no claim). A claim whose lane has a check file is a link to it. Beside each place is "Go" (§7). The list is built the first time it is opened.

## 3. The labels, whose they are, and the plain words

**Status: approved by Chad, 2026-12-28; "a house we added" is his second verdict's, the same day (§15).** The third column's "approved" is his mark on each plain word (D77). They are in `tools/town/town.json`, `layers.plainWords`. One field more was added to that file, `town.liberty` ("A-L1"), so that the card of a house by rule can name its liberty from the data; the order allowed only `layers.plainWords`, and the integrator added it for D110. Every label is a modern one. No ancient name is known for any building, street or square, or for the town (T2, "Names").

Whose a label is rests on T2b's check, "Which labels are what", on T8's check, corrections 8 and 10 (the plan of 1994 in the *Ergon* already carries the streets' and squares' names, Xeste 5 and Building Η), and on T2#7.

| Label in the data | Shown as | Whose it is | Approved |
|---|---|---|---|
| house by rule | **a house we added** | the builders' | approved |
| unnamed, north of the House of the Ladies | **unnamed building north of the House of the Ladies** | the builders' | approved |
| unnamed, east side of Dactyls Street | **unnamed building on the east side of Dactyls Street** | the builders' | approved |
| unnamed, between the House of the Ladies and the West House | **unnamed building between the House of the Ladies and the West House** | the builders' | approved |
| unnamed, south of the House of the Ladies | **unnamed building south of the House of the Ladies** | the builders' | approved |
| unnamed, west side of Telchines Street | **unnamed building on the west side of Telchines Street** | the builders' | approved |
| unnamed, east of Double Horns Square | **unnamed building east of Double Horns Square** | the builders' | approved |
| unnamed, south of Xeste 2 | **unnamed building south of Xeste 2** | the builders' | approved |
| unnamed, south of Complex Beta | **unnamed building south of Complex Beta** | the builders' | approved |
| unnamed, north of Xeste 4 | **unnamed building north of Xeste 4** | the builders' | approved |
| unnamed, north-west of Xeste 4 | **unnamed building north-west of Xeste 4** | the builders' | approved |
| unnamed, south of Curetes Street | **unnamed building south of Curetes Street** | the builders' | approved |
| "Porter's Lodge" (the plan's label; Building Eta on the excavators' plan) | **Building Eta ("Porter's Lodge" on the public map)** | the excavators' (Building Η, 1994 plan); "Porter's Lodge" is the public map's | approved |
| "Porter's Lodge" (Building Eta) | **Building Eta ("Porter's Lodge" on the public map)** | the excavators' (Building Η, 1994 plan); "Porter's Lodge" is the public map's | approved |
| "Pylon" (the plan's label): the porch at Delta West's entrance | **the porch at the entrance of Complex Delta, West house ("Pylon" on the public map)** | the public map's, with the builders' words round it | approved |
| "Pylon": the porch at Delta West's entrance | **the porch at the entrance of Complex Delta, West house ("Pylon" on the public map)** | the public map's, with the builders' words round it | approved |
| "Xeste 5" (a label only) | **Xeste 5** | the excavators' (1994 plan) | approved |
| "South Building" (the plan's label) | **"South Building" (its name on the public map)** | the public map's, with the builders' words round it | approved |
| Complex Delta, East house (north part) | **Complex Delta, East house, north part** | the excavators', the part named by the builders | approved |
| Complex Delta, South house; South house (Delta 16) | **Complex Delta, South house (with Delta 16)** | the excavators', the part named by the builders | approved |
| Double Horns Square, upper terrace (the plan's "Terrace 2") | **Double Horns Square, upper terrace ("Terrace 2" on the public map)** | the square's name is the excavators', the terrace's the public map's | approved |
| Double Horns Square, lower terrace (the plan's "Terrace 1") | **Double Horns Square, lower terrace ("Terrace 1" on the public map)** | the square's name is the excavators', the terrace's the public map's | approved |
| cobbled side street | **unnamed side street with cobbles** | the builders' | approved |
| pithos | **a large stone jar (pithos)** | the builders' | approved |
| Complex Beta, east wing | **Complex Beta, east part** | the excavators', the part named by the builders | approved |
| unnamed masses | **unnamed buildings** (the caption only) | the builders' | approved 2026-12-08 (D70) |
| Sector Alpha (Pithoi Storeroom) | the same | the excavators' | kept as it is |
| House of the Ladies | the same | the excavators' | kept as it is |
| West House | the same | the excavators' | kept as it is |
| House of the Anchor | the same | the excavators' | kept as it is |
| Complex Delta, West house | the same | the excavators' | kept as it is |
| Complex Delta, North house | the same | the excavators' | kept as it is |
| Complex Delta, East house | the same | the excavators' | kept as it is |
| Complex Delta, South house | the same | the excavators' | kept as it is |
| Complex Delta, South house (Delta 16) | the same | the excavators' | kept as it is |
| Xeste 2 | the same | the excavators' | kept as it is |
| Building Gamma (Sector Gamma) | the same | the excavators' | kept as it is |
| Complex Beta (Sector Beta) | the same | the excavators' | kept as it is |
| Xeste 3, west part | the same | the excavators', the part named by the builders | kept as it is |
| Xeste 3, east part | the same | the excavators', the part named by the builders | kept as it is |
| Xeste 4 | the same | the excavators' | kept as it is |
| Triangle Square | the same | the excavators' | kept as it is |
| Cenotaph Square | the same | the excavators' | kept as it is |
| Double Horns Square (and its two terraces) | the same | the excavators', with the builders' words in brackets | kept as it is |
| Millhouse Square | the same | the excavators' | kept as it is |
| Telchines Street | the same | the excavators' | kept as it is |
| Dactyls Street | the same | the excavators' | kept as it is |
| Curetes Street | the same | the excavators' | kept as it is |
| Complex Delta | the same | the excavators' | kept as it is |
| Sector Gamma | the same | the excavators' | kept as it is |
| Sector Beta | the same | the excavators' | kept as it is |
| Xeste 3 | the same | the excavators' | kept as it is |

**The caption of the dig changed with them,** because the caption, the card and the list call one place by one name. Six of its entries read differently now:

| Before | Now |
|---|---|
| "Porter's Lodge" (Building Eta) | Building Eta ("Porter's Lodge" on the public map) |
| cobbled side street | unnamed side street with cobbles |
| Complex Delta, South house; South house (Delta 16) | Complex Delta, South house (with Delta 16) |
| "Pylon": the porch at Delta West's entrance | the porch at the entrance of Complex Delta, West house ("Pylon" on the public map) |
| "Xeste 5" (a label only) | Xeste 5 |
| "South Building" (the plan's label) | "South Building" (its name on the public map) |

## 4. Every fixed word

**Status (2026-12-28, the short card, D113).** `tools/known/check.mjs` holds the same list a second time and fails when the page and the list differ. The list in the menu keeps the words approved on 2026-12-28 (D110, D111). Of the card, Chad marked an added house, the ground and a star "good" on the chooser and asked for the moon's reason; **he approved the rest on the finished card the same day** (a before-and-after page: eight of nine parts "right", "Merge it", and one change, below). The words of the long card that this one replaces are in git (`90a0b55`).

| Where on the card | Words | Status |
|---|---|---|
| The mark | "Found by excavation" (green) | approved |
| | "Our reconstruction"; "Today's land, changed by us" (ochre) | approved |
| | "Computed for this hour" (blue) | approved |
| | "Drawn by eye along its real line" (ochre; the Milky Way) | approved |
| The buttons | "How we know"; "Show less" | approved |
| | "Close" (touch screens only); " (Y)" after the first two where there is a keyboard | approved |
| A dug building | "Digging began here in "; "About half or more of this outline follows the public map of the excavated walls. The rest is our reconstruction." | approved (the second is D110's, made a sentence) |
| A building or terrace whose outline is ours, inside the map | "It stands inside the public map of the excavation, but its outline is our reconstruction."; "We have no exact year for any digging here." | approved |
| A house we added | "Nobody has dug here, so what stood here is not known. We drew this house about the size of the houses found inside the excavated walls."; "We have no evidence for this house itself." | approved |
| How sure | "The date of the digging: "; "The building: "; "strong evidence", "partial evidence", "no direct evidence", "partial or no direct evidence", each followed by " (grade A)" and so on; "No grade is given." | approved |
| When digging began | the date where the data has one, and ", taken with " its square (the jar) | approved |
| Shown in | "Found, the layer of what was dug up, and in Inferred."; "Inferred only. In Found it is not there."; "Every layer: the land is the same in all of them." | approved |
| Name | "A modern one. Its ancient name is not known." | approved |
| Sources | the works behind the claims, each "title, who and when" and a link (`tools/known/sources.json`); then "What we took from them was checked by AI agents. No archaeologist has checked it yet."; "None."; "Where we had to choose for ourselves, our records give the reason under ..."; " (not checked)" after a work from which a claim was taken that was not checked (none now) | approved (2026-12-28, D114; before: the claims' numbers, "Checked by AI agents. No archaeologist has checked them yet." and "Written down as liberty ... in our records.") |
| The list in the menu | "Our checks" before the claims' numbers; "Each code, such as T2#58, opens our check of the claim with that number."; "Our own choice, entry" before a liberty's | approved (D114; before: "Claims", no sentence, "Liberty") |
| The ground | "The ground here"; the place's sentence; "It is today's land, changed back towards how it was before the eruption."; "This change: " | approved |
| A star with nothing else to say | "The star stands where it stood at this date and hour. Its size and brightness are made by eye." | approved |
| A planet | "The planet stands where it stood at this date and hour. Its size and colour are made by eye, and its brightness follows today's formulas." | approved |
| The sun, the moon | "The sun stands where it stood at this date and hour."; the phase and age, then "Its place and its phase are computed for this date and hour." | approved |
| Why they are wide | "We draw it 4 times as wide as in life, because a screen squeezes a wide view into a small space: at its true size it would look several times smaller than in life. You can choose its size in the menu."; at its true size: "We draw it at its true size, which looks several times smaller on a screen than in life. You can choose its size in the menu." | approved, in smaller letters than the rest: "It's almost a footnote with a pointer to the user controls." The reason is the About text's (D102) |
| What Homer or Hesiod says | the sentence of `sky.json`, as before | approved (D110) |
| Every card of the sky | "No star name has been read in any Aegean script." on the face, and the rest of the footnote he asked for (D110) under "Name"; the sun and the moon give all of it there | approved |
| How sure, of the sky | the grades of `docs/sky/README.md` §5, in sentences | approved |

**One change to a source's sentence.** Under "Name" the footnote's second sentence stands alone, so "none is known" reads "no star name is known"; the check compares the two.

## 5. The states, as built

`node tools/known/states.mjs` runs every row below in headless Chrome and prints what came back beside what was expected; it takes about a minute. The last run is this table. "The key" is Y at the middle of the view. Where the order's table asks for each input, the key was run at a desk size and the finger on a touch screen, wide and upright.

| State | What was asked | Expected | Came back |
|---|---|---|---|
| every building of the excavated town, in the layer that draws it |  | 46 records, each its own | 46 of 46, each its own |
| Inferred shown, at rest | the key, at a Found building | building beta_w | building beta_w · Complex Beta (Sector Beta) |
| A second press | the key | the same card, with how we know | building beta_w · Complex Beta (Sector Beta) · open |
| A third press | the key | nothing | nothing |
| Inferred shown, at rest | the key, at a house by rule | building rule | building rule · a house we added |
| Found shown, the dig at today | where a house by rule stood | building in Inferred, then ground in Found | building in Inferred, then ground E8 in Found |
| Found shown, the dig at today | at a Found building | building beta_w | building beta_w · Complex Beta (Sector Beta) |
| Found shown, the dig stopped on a year | at a place not yet begun, in 1968 | anything but delta_s16 (begun in 1971) | ground E8 |
| Found shown, the dig stopped on a year | the same place in 1971 | building delta_s16 | building delta_s16 · Complex Delta, South house (Delta 16) |
| The dig's caption shown |  | card and caption both shown, the card over nothing | {"open":true,"caption":5,"over":""} |
| A step of the dig back, the card open |  | nothing | nothing |
| A play of the dig running | a card already open | open while any of it is drawn, then nothing, while it still plays | {"was":"delta_s16","playing":1,"gone":true,"now":"nothing","disagreed":0} |
| A play of the dig running | asking | delta_s16 only where it is drawn whole; nothing while part of it is | {"playing":1,"id":null,"shown":0,"itself":0} |
| A change of layer under way |  | the open card stays while any of it is drawn; a new press answers only what is drawn whole | {"was":"rule","layer":0.857,"shown":1,"card":"building","asked":"rule","row":200} |
| A change of layer, ended |  | the card is put away | {"card":"nothing","shown":0} |
| The menu open | an open card is put away | nothing | nothing |
| The menu open | the key | nothing | nothing |
| On foot, in a street |  | building delta_s16, the wall faced, on foot | building delta_s16, walk 1 |
| On foot, on a roof | looking down | building beta_w, on foot | building beta_w, walk 1 |
| Flying high over the town | 900 m up | building beta_w | building beta_w · Complex Beta (Sector Beta) |
| Flying high over the town | 4,000 m up, beyond the longest distance | nothing | nothing |
| The viewer moves on after asking | the card stays | building beta_w | building beta_w · Complex Beta (Sector Beta) |
| Under water |  | nothing (no edit is named for the sea floor here) | nothing, at -3.0 m |
| Excavated edge shown | the key | building beta_w | building beta_w, edge 1 |
| Night | the key | building beta_w | building beta_w, at 1.0 h |
| #diag in the address | the key | building beta_w | building beta_w · Complex Beta (Sector Beta) |
| Touch | a tap at the left | row 28, touched at 380,213 | building gamma_s, row 28 |
| Touch | a tap at the middle | row 22, touched at 425,172 | building delta_s, row 22 |
| Touch | a tap at the right | row 25, touched at 473,172 | building xeste2, row 25 |
| Touch | a finger held 0.7 s | nothing | nothing |
| Touch | a drag | nothing, and the view turns | nothing, turned 25.1 degrees |
| Touch | a second finger down | nothing | nothing |
| A phone held upright | a tap at the left | row 28, touched at 380,213 | building gamma_s, row 28, the page turned |
| A phone held upright | a tap at the middle | row 22, touched at 425,172 | building delta_s, row 22, the page turned |
| A phone held upright | a tap at the right | row 25, touched at 473,172 | building xeste2, row 25, the page turned |
| A phone held upright | a finger held 0.7 s | nothing | nothing |
| A phone held upright | a drag | nothing, and the view turns | nothing, turned 24.6 degrees |
| A phone held upright | a second finger down | nothing | nothing |
| dev.place | the shelter's centre, in Found | x -139, z 5,914, facing 90; on a roof (2), for the point is in Complex Delta, West house (row 15) | {"returned":2,"place":{"lat":36.3517,"lon":25.40345,"dir":90},"x":-139,"y":32.66,"z":5914.5,"above":7.24,"walk":1,"off":0,"building":15,"ground":25.4} |
| dev.place | on land, north of the town | on the ground (1) at eye height, facing 90 | {"returned":1,"place":{"lat":36.36,"lon":25.40345,"dir":90},"x":-139,"y":54.82,"z":4993.5,"above":1.52,"walk":1,"off":0,"building":0,"ground":53.3} |
| dev.place | inside Complex Beta, in Inferred | on the roof (2) of row 30, facing 200 | {"returned":2,"place":{"lat":36.351399,"lon":25.403385,"dir":200},"x":-144.9,"y":31.74,"z":5947.9,"above":7.29,"walk":1,"off":0,"building":30,"ground":24.4} |
| dev.place | at sea, south of the town | over the water (3), north | {"returned":3,"place":{"lat":36.33,"lon":25.40345,"dir":0},"x":-139,"y":3,"z":8322.5,"above":136.63,"walk":0,"off":0,"building":0,"ground":-133.6} |
| dev.place | outside the square (Heraklion), and what is no number | nothing changed (0), three times | {"returned":[0,0,0],"moved":0} |
| Go, to every place of the list | in Inferred | 42 places: a drawn building is met by the level line of view; a street or square is stood in with 3 m or more to look down | 42 of 42 |
| Go, to every place of the list | in Found | 42 places: a drawn building is met by the level line of view; a street or square is stood in with 3 m or more to look down | 42 of 42 |
| Night, on every named star and planet |  | 81 stars and 5 planets, each its own name | 86 of 86; never up in the hours tried: none |
| Night, on the moon | drawn 4 times as wide | the moon at nine places over the disc, and not outside it | Moon; 2.4 degrees off: milky; Moon · today's name \| Place: computed for this hour by a model fitted to NASA JPL's DE441 · grade B; its phase, grade A \| Moon: full moon, 17 days old \| Disc: drawn 4 times as wide as in life \| Size, … |
| Night, on the moon | drawn 2 times as wide | the moon at nine places over the disc, and not outside it | Moon; 1.8 degrees off: milky; Moon · today's name \| Place: computed for this hour by a model fitted to NASA JPL's DE441 · grade B; its phase, grade A \| Moon: full moon, 17 days old \| Disc: drawn 2 times as wide as in life \| Size, … |
| Night, on the moon | drawn 1 times as wide | the moon at nine places over the disc, and not outside it | Moon; 1.5 degrees off: milky; Moon · today's name \| Place: computed for this hour by a model fitted to NASA JPL's DE441 · grade B; its phase, grade A \| Moon: full moon, 17 days old \| Size, brightness and colour: made by eye · gra … |
| Night, on a group | pleiades | sky pleiades | sky pleiades · Pleiades · today's name |
| Night, on a group | hyades | sky hyades | sky hyades · Hyades · today's name |
| Night, on a planet | Venus | Venus, with one of its two old names | Venus · today's name \| later Greek: Hesperos · Homer, Iliad 22.318 \| Homer names an evening star, Hesperos, and a morning star, Heosphoros; both are the planet Venus. \| Place: computed for this hour by a model fitted to NASA JPL' … |
| Venus's two old names |  | Hesperos after sunset, Heosphoros before sunrise | [[66,20.4,"west of the sky","Hesperos"],[300,6,"east of the sky","Heosphoros"],[130,20.6,"west of the sky","Hesperos"],[250,5.5,"east of the sky","Heosphoros"]] |
| Night, between stars, off the Milky Way |  | nothing for most of the sky, the band for part of it | of 4,000 places over the sky: nothing 3162, the Milky Way 805, 6 named things the rest |
| Night, on the Milky Way |  | sky milky | sky milky · Milky Way · today's name |
| Day, where a bright star stands unseen |  | nothing | 46 named stars above the horizon at noon; something answered at 0: [] |
| Day, on the sun |  | sky Sun | sky Sun · Sun · today's name |
| Day, on the moon by day |  | the moon, with the sun up | sky Moon, at 15 h, the sun 47.265 degrees up |
| A roof in front of the moon |  | a building, never the moon | building beta_w |
| A hill in front of the moon |  | the land (Profitis Ilias), never the moon | ground E9, the moon 13.4 degrees up behind it |
| The card open on a star while the hour glides to day |  | the card is put away before the sun is up | Vega; put away at 4.8 h, the sun -0.5 degrees up |
| Under water, at night |  | nothing | nothing |
| Homer's lines on, at a star a line joins and inside a ring |  | each group's card | Betelgeuse: orion; Mintaka: orion; Dubhe: bear; Alkaid: bear; Arcturus: bootes; Sirius: dog; Aldebaran: hyades; pleiades: pleiades |
| Homer's lines on: the text on the screen |  | by night, by day and under water; not over the menu | {"night":true,"day":true,"under water":true,"menu":false} |
| The text covers neither the card nor what the card may not cover | a wide screen | card, caption, stats, menu button and text apart, and no line of the card cut off | {"open":true,"caption":9,"over":[],"cut":false} |
| Homer's lines switched off |  | the star's own card, and no text | sky Betelgeuse |
| The text covers neither the card nor what the card may not cover | a phone held upright | card, caption, stats, menu button and text apart, and no line of the card cut off | {"open":true,"caption":9,"over":[],"cut":false} |
| The room on the West House's roof | a level line under its top | west from eight sides; placeAt stands on the room, not in it | {"asked":["west","west","west","west","west","west","west","west"],"placed":2,"above":1.5} |
| A star behind a hill, the finger beside it on clear sky |  | the hill at the star, and never Caph beside it | {"at":"ground","clear":"sky","id":"milky"} |
| The moon while the date glides |  | the age on the card moves with the date | [[14.42,8],[17.75,11],[20.67,14]] |
| Homer's lines on: Bellatrix up, Betelgeuse not yet |  | Orion, and the card stays until the lines are switched off | {"betelgeuse":false,"asked":"orion","after":"orion","off":"nothing"} |
| A tap | a finger put down and lifted | building | building |
| A tap | sent by the browser's own input, not by a script in the page | building | building beta_w |
| A finger lifted 100 pixels away, with no move told |  | nothing | nothing |
| The menu opened under a finger |  | nothing, then or on coming back | ["nothing","nothing"] |
| dev.place | the edges of the square | 0 on all four edges and for no direction; a steep slope is no roof | [0,0,0,0,0,1] |
| Homer's lines on, Sirius behind the room on the West House's roof |  | a building at Sirius, and never the Dog beside it | {"behind":"building","asked":"milky"} |
| The date glides until a star asked at is behind the land |  | the card put away between day 29 and day 27 | {"asked":"Caph","closed":28.58,"up":true} |
| The moon's card left open while the date glides |  | put away in the frame its words change, never one frame late | {"frames":10,"closed":6,"late":0} |
| dev.place on the West House's room, the house part drawn |  | the same height above the top as it is drawn | [[1,2,1.5],[0.999,2,1.5],[0.8,2,1.5]] |
| A tap, looking well up from a roof |  | still on foot, in the same place | {"foot":[1,1],"pitch":0.8,"moved":0} |
| A tap in the air |  | the viewer does not move | 0 |
| A finger held in the air |  | the viewer goes on, and nothing is asked | {"moved":57,"asked":"nothing"} |
| A touch called off, then an end that is not its own |  | nothing, twice | ["nothing","nothing"] |
| **The short card** (six rows) |  | §15, the end | as expected |
| **The third look** (seven rows) |  | §15, the third look | as expected; each failed on the page before |
| A claim that was not checked, on the card and in the list |  | no mark now, and the card says who checked; with two claims put in as not checked, both marked, and the card with no checked claim does not say who checked it | {"before":[0,false,true],"card":true,"who":false,"list":[4,1],"all":5} |

Read with them:

- **Of the buildings each was asked in the layer that draws it.** Five named places and eleven unnamed buildings of the excavation's plan are drawn only in Inferred, because less than half of their outline follows walls on the public map, or because `town.json` says so of them; from Found, the line passes where they would be and meets the ground.
- **By day and under water the text of Homer's lines still stands** while they are switched on, though the lines themselves are not to be seen: the text says what is switched on. The menu hides it.
- **In the Hyades a finger near Aldebaran gets Aldebaran.** A star that has a name answers before the group, unless Homer's lines are on; the rest of the ring gives the group.
- **An open card is put away when its star fades out of the picture:** for Vega when the sun is about 1.5° to 2° below the horizon, where a picture of it shows the star just gone; a fainter star goes sooner. (The scripted row moves the hour in steps of six minutes and sees the card gone a step later.)

## 6. The land and the plants

**The land, by a rule of the edits' own fields.** The elevation tool keeps no record of which edit made which cell. The page tells it from `tools/terrain/edits.json` (`landAt()` in `source/src/world.js`) and one number of `tools/terrain/build.mjs`, the half metre below which E8 leaves the ground as it was: E8 within its radius and blend round the site, above that half metre; E7 within its ellipse; then the outlines of E6, E4 and E9; other land above the sea is what E3 left. The rule, before the half metre was added, was compared, cell by cell, with rebuilds of the terrain in which one edit at a time was changed slightly (in a scratch folder, with the tool as it stands):

| Edit | Cells of land the rule gives it | Of these, changed by that edit |
|---|---|---|
| E8, Akrotiri and the south coast | 623 | 591 |
| E7, Pre-Kameni | 9,538 | 9,538 |
| E4, the ring island on the caldera side | 29,143 | 27,990; 953 by E5; 961 by none |
| E6, the opening to the sea | 1,874 | 1,748 |
| E9, Profitis Ilias and Mesa Vouno | 4,039 | — (the marble that stood out of the deposits: named by its outline) |
| E3, the deposits stripped | 48,176 | stripped by less than 5 cm: 354; under 0.5 m: 1,115; under 2 m: 3,245; under 10 m: 10,611; more: 32,851 |

The heights in the page are packed, which rounds them, so 451 fewer of the 93,393 cells are land there; `check.mjs` holds the page's own counts.

- **E0, E1, E2, E5 and the rock classes are in the list only.** They touch the whole surface, or the sea's floor, or have no field that says where; the card never names them.
- **E9 has two outlines, and they overlap.** The second is named by its own key in the data, "Mesa Vouno", and not by the first hill's name. The terrain's builder lays it last, so where both cover a place it is Mesa Vouno's: `landAt()` asks for it first (since the third look; before that 70 cells, its summit among them, were called Profitis Ilias).
- **E3 is what is left over, and at 162 cells of land its stripping took nothing off.** The card's sentence says so of the land as a whole; it does not know which spots they are.
- **The floor of the sea answers nothing,** but where E4's or E6's outline covers it under water.

**The plants: this part was stopped at the point asked, and they are in the list only.** What stands at a spot is decided in the shader, by strips whose hash is `fract(sin(x * 127.1) * 43758.5)`. WGSL promises `sin` only to 2⁻¹¹, so that number differs between graphics chips. A copy of the rule in JavaScript could agree on this Mac and name the wrong plant on another device, and no comparison here would show it. The rule also reads slopes and the town's cover from textures the processor does not hold. Reaching them needs work in the engine outside this order. So a press on planted ground names the ground, and the 22 plants stand in the list with their grade on Thera, claims and liberties. The liberty the order expected ("asking on planted ground names what the rule may place") does not arise.

## 7. The one function that puts the viewer at a place (for work order 015)

`placeAt(lat, lon, dir)` in `source/src/main.js`; `dev.place` in the development page.

- **Takes** degrees north, degrees east and a bearing in degrees from true north through east. It takes no height, no layer and no date.
- **Returns** 1: on the ground of 1628 BCE at eye height, on foot. 2: on top of a building the layer shown draws, or of the jar, at that place or within the 20 cm a body needs beside it; the viewer then stands up there, so 2 does not say that the building covers the very point. A top less than 30 cm above the ground, as at places on the two terraces, counts as the ground: 1. 3: over the water, 3 m up, flying. 0: outside the world's square, within a centimetre of its edge, not a number, or a direction beyond a million degrees or so; then nothing has changed.
- The degrees become metres by plain multiplications with the four numbers of `tools/terrain/lib.mjs` (25.405 E, 36.405 N, 89,706 m and 110,966 m a degree), as the map was made.
- **At the shelter's centre (36.3517 N, 25.40345 E) it returns 2, not 1:** that point is inside Complex Delta, West house, so the viewer stands on its roof. It comes to x −139.0, z 5,914.5.
- It can be called from any input and is no part of a frame. It does not leave the menu; the list's "Go" does that after it.

**"Go"** uses it. By one rule for all: the viewer stands in the open at 9 m from the place's edge, or, where there is no room, at 7, 5, 4, 3, 1.5 or 0.5 m, on the first of 32 bearings, counted from the south through the west, from which a level look meets the place. In a street or square the viewer stands in it and looks the longest way. A place that is not drawn is faced from the same distance. "Go" changes neither the layer nor the dig's step. All 42 were tried in Found and in Inferred, and each was faced.

## 8. The sky

**Asked only when the line meets no land, no sea and no building.** What answers, in this order: the sun or the moon, inside the disc as it is drawn and a little round it; the nearest planet or named star within 1° for the key and 2.9° for a finger, a brighter one winning over a slightly nearer faint one; the Pleiades or the Hyades inside their ring, if its middle stands clear; the Milky Way within 9° of its middle line; else nothing. A thing answers only while the picture shows it: above the horizon, not under water, not behind the moon, and while the stars have come out far enough for that star. Its place is where it is drawn, lifted by the air.

**The names.** `tools/known/sky.json` holds today's names from the IAU Catalog of Star Names (the names of the stars to magnitude 2.5, and those the lines need; read 2026-12-28), and the names in Homer and Hesiod from `docs/research/verification/T16.md` §3. No Mesopotamian or Egyptian name reaches the page: two of today's names, Nunki and Uridim, are Mesopotamian words. Those two stars are drawn and do not answer: a press there gets what else is there (a named star near by, the Milky Way, or nothing) (Chad, 2026-12-28; `unnamed` in `sky.json`). `tools/known/stars.mjs` matches each to the page's own star, within one arcminute and 0.3 of a magnitude, and refuses a doubtful match.

- **81 stars have a name on their card.** Six of the list never rise at Akrotiri in these years (Achernar, Miaplacidus, Alnair, Peacock, Tiaki, Ankaa). Toliman is drawn as one point with Rigil Kentaurus and is left out. Alcyone is fainter than the limit and only marks the middle of the Pleiades' ring.
- **The list's own page has two wrong places** (Mizar's and Alsephina's right ascensions). The Hipparcos catalogue's were used; `corrections` in `sky.json` says so, star by star.
- **Canopus only just rises:** 0.2° at its highest, lifted by the air.
- **The sentences are T16 §3's, word for word.** Orion's stops at "these stars Orion", as the order says, for the rest is about Babylon; the full stop is ours.
- **T16 gives the Milky Way's sentence no claim number,** so its card says "T16, section 3". So do the cards of the sun, the moon, four planets and most stars, for the sentence that no star name is read in any Aegean script.

**The grades.** The place of a star, a planet and the sun is grade A, the moon's B and its phase A (`docs/sky/README.md`). Size, brightness and colour are made by eye, grade C (S-L5, S-L7, S-L8, S-L10, S-L11, S-L13).

**Homer's lines (D104).** A menu row, off at every visit and not remembered. Orion has 8 lines, the Bear 7; the Pleiades, the Hyades, Bootes (round Arcturus) and the Dog (round Sirius) have a ring. They are drawn after the stars, turn and lift with them, stop short of each star, fade when the stars do, and are hidden by the land, the sea, the sun and the moon. Asking at a joined star or inside a ring then gives the group's card, titled by its old name. In `#diag` they are part of the seventh band, with the stars.

## 9. The notes that were left out

The data's `note` fields are the builders' working remarks, unread by Chad, and no note is in the page. Those of the town that say something a viewer might want, for a later order to choose from:

| Where | The note |
|---|---|
| `masses.alpha` | Long from north to south, entered from a cobbled side street to its south; a large window under 1 m above the street; an upper floor (loom weights fell from it). |
| `masses.eta` | Probably of the last town, not excavated: built as an ordinary house (work order). |
| `masses.nhol` | The House of the Ladies is the only excavated building of a complex of at least two. Only this building's east wall on Dactyls Street is drawn. |
| `masses.ladies` | Three storeys, west side of Dactyls Street. The town's one known light-well, drawn as an opening in its roof. |
| `masses.de1` | Unexcavated buildings face the House of the Ladies; the torrent damaged both sides of the street. Filled in by rule from the wall stubs the plan draws. |
| `masses.de3` | No wall is drawn here: a gap left by the torrent, filled in by rule. |
| `masses.west` | Free-standing on the north side of Triangle Square. Two storeys are certain; a partial third (a room at the north-east corner and a shelter at the stair head) is inferred, grade B. A very large first-floor window to the square; pier-and-window walls on the west and north of its corner room. |
| `masses.anchor` | Only its front on Triangle Square is excavated, with tuff frames of a door and windows; the body behind it is reconstruction. |
| `masses.tw1` | The plan draws no wall here: the street's west side is unexcavated, though it lies inside the plan's limits of the excavation site, between the House of the Anchor and Building Gamma. Two houses are put there by rule so that the street has its two sides. They stand no further west than the buildings to their north and south. |
| `masses.delta_c` | Which of the four houses these middle rooms belong to is read from the plan, not published. |
| `masses.delta_e_n` | Delta East was cut in two by the torrent; only its east wall is drawn here. |
| `masses.delta_e` | A small two-storey building; its entrance on the first terrace of Double Horns Square. Carved tuff horns found outside "seem to have crowned" the entrance: grade B, shown. |
| `masses.delta_s` | Delta 15 has the usual door-and-window front on Millhouse Square. |
| `masses.delta_s16` | One low storey on Telchines Street, its floor about 1 m below the street and its large window's sill 10 cm above the paving. |
| `masses.xeste5` | Nothing describes it: built as an ordinary house (work order). |
| `masses.xeste2` | No plan or size is published. Its north front and a west block are drawn; its depth is inferred (liberty A-L10). The north front has rows of dressed tuff at each floor. |
| `masses.gamma_s` | Oblong, entered from Telchines Street. |
| `masses.beta_w` | Ground-floor rooms became semi-basements when Telchines Street was raised; their small windows were blocked. |
| `masses.beta_e` | The torrent destroyed the whole east wing; filled in by rule. |
| `masses.xeste3_w` | Ordinary rubble walls and auxiliary rooms. |
| `masses.xeste3_e` | A front of large dressed ignimbrite blocks with large windows; the entrance in the east wing, with stone benches outside it. Where the dressed front ends and the rubble begins is read from the plan (liberty A-L10). |
| `masses.xeste4_w` | Over 30 m long from north-west to south-east, in courses of whitish dressed tuff, entered from Curetes Street. Three storeys are built; "probably more" in the east wing is grade B and is not shown. |
| `masses.south` | Probably of the last town, not excavated: built as an ordinary house (work order). |
| `masses.swx_e` | Two unexcavated buildings on the street's south side form terraces in front of Xeste 4. |
| `open.squares.1` | The cairn the square is named after holds objects a thousand years older; the open space is kept and no monument is built. The strip the plan calls "Terrace 3" is unexplained and is left open ground. |
| `open.squares.2` | Terraced; the plan's "Terrace 1" and "Terrace 2". The large public square before Xeste 2's stepped north front. |
| `open.squares.3` | In front of Delta 15. Its place is read from the plan's open ground south of Complex Delta (liberty A-L10). |
| `open.streets.1` | A sewer runs under it. |
| `open.streets.2` | Steep, and a cul-de-sac before Xeste 4. |
| `open.streets.3` | The Pithoi Storeroom is entered from it. |
| `open.pithos` | A monolithic andesite pithos stood in Cenotaph Square before the Delta North front; where exactly is not published (liberty A-L10). |

None of the others is in the page either. They are, by their place:

- `tools/town/town.json` (16): `plan.note`, `trace.note`, `rules.year.note`, `rules.footprint.note`, `rules.colours.note`, `town.streetMetres.note`, `layers.wave.ruleNote`, `layers.wave.townShareNote`, `layers.wave.landScaleNote`, `layers.dig.playSecondsNote`, `layers.dig.playsNote`, `layers.dig.shownAsNote`, `layers.dig.holdNote`, `layers.dig.downNote`, `layers.plainWords.gradesNote`, `layers.plainWords.keptNote`.
- `tools/terrain/edits.json` (21): `E0.note`, `E1.note`, `E2.note`, `E3.note`, `E3.atTown.note`, `E3.zonesNote`, `E4.note`, `E4.fromTheBayNote`, `E4.rimCrestNote`, `E4.shoreRule.note`, `E4.erosion.note`, `E5.note`, `E5.athiniosNote`, `E5.leastShareNote`, `E6.note`, `E7.note`, `E8.note`, `E8.ridge.note`, `E8.sourcedLevels.note`, `E9.note`, `rock.note`.
- `tools/plants/rules.json` (27): `choices.cover.options.0.note`, `choices.cover.options.1.note`, `choices.cover.options.2.note`, `ground.soil.note`, `ground.bareRock.note`, `ground.herbs.note`, `where.levels.note`, `where.fields.note`, `where.wild.note`, `where.wet.note`, `plants.olive.heightBy.note`, `plants.olive.whereNote`, `plants.fig.heightBy.note`, `plants.vine.whereNote`, `plants.deciduous-oak.note`, `plants.pine.note`, `plants.giant-reed.note`, `plants.six-row-barley.note`, `plants.wheats.heightBy.note`, `plants.lathyrus-clymenum.note`, `plants.thyme.note`, `plants.savory.note`, `plants.thorny-burnet.note`, `plants.thymelaea.note`, `plants.lavender.note`, `plants.asphodel.note`, `plants.sharp-rush.note`.
- `tools/known/sky.json` (4): `iau.faintestNote`, `things.venus.oldNote`, `things.venus.oldMorningNote`, `things.milky.claimsNote`.

## 10. Measurements

One Mac, headless Chrome on its own graphics chip, `node tools/known/measure.mjs` (`docs/known/data/measure.json`). **No phone and no iPad was measured.**

**Homer's lines, at 23.5 h, 300 days after the equinox** (1600 × 900; each reading 3 seconds; two rounds, both given). `main` is the page before this order.

| View | Level | Page | Mean frame, ms | Longest, ms | Over 33 ms | GPU, ms | Drawn at |
|---|---|---|---|---|---|---|---|
| 1 | high | main | 16.67 / 16.67 | 18.2 / 18.6 | 0 / 0 | 10.38 / 12.07 | 1600x812 / 1600x812 |
| 1 | high | lines off | 16.66 / 16.66 | 17.9 / 17.8 | 0 / 0 | 12.11 / 11.53 | 1600x812 / 1600x812 |
| 1 | high | lines on | 16.67 / 16.67 | 18 / 19.3 | 0 / 0 | 12.02 / 11.71 | 1600x812 / 1600x812 |
| 1 | low | main | 16.67 / 16.67 | 17.9 / 18.1 | 0 / 0 | 5.85 / 5.78 | 1600x812 / 1600x812 |
| 1 | low | lines off | 16.67 / 16.66 | 17.8 / 17.7 | 0 / 0 | 5.41 / 5.55 | 1600x812 / 1600x812 |
| 1 | low | lines on | 16.66 / 16.67 | 17.9 / 17.4 | 0 / 0 | 4.95 / 5.79 | 1600x812 / 1600x812 |
| 3 | high | main | 16.66 / 16.67 | 17.8 / 17.8 | 0 / 0 | 9.44 / 10.8 | 1600x812 / 1600x812 |
| 3 | high | lines off | 16.67 / 16.67 | 17.8 / 17.8 | 0 / 0 | 11 / 11.07 | 1600x812 / 1600x812 |
| 3 | high | lines on | 16.67 / 16.67 | 17.8 / 18 | 0 / 0 | 10.83 / 11.42 | 1600x812 / 1600x812 |
| 3 | low | main | 16.67 / 16.66 | 17.9 / 18 | 0 / 0 | 6.87 / 6.88 | 1600x812 / 1600x812 |
| 3 | low | lines off | 16.67 / 16.67 | 17.6 / 17.1 | 0 / 0 | 6.32 / 6.71 | 1600x812 / 1600x812 |
| 3 | low | lines on | 16.67 / 16.67 | 17.9 / 17.1 | 0 / 0 | 6.39 / 6.74 | 1600x812 / 1600x812 |
| 9 | high | main | 16.66 / 16.67 | 19.5 / 17.7 | 0 / 0 | 8.36 / 7.78 | 1600x812 / 1600x812 |
| 9 | high | lines off | 16.67 / 16.67 | 17.9 / 20.7 | 0 / 0 | 8.32 / 8.18 | 1600x812 / 1600x812 |
| 9 | high | lines on | 16.67 / 16.67 | 17.7 / 17.8 | 0 / 0 | 8.35 / 8.33 | 1600x812 / 1600x812 |
| 9 | low | main | 16.67 / 16.66 | 17.7 / 17.8 | 0 / 0 | 4.84 / 4.65 | 1600x812 / 1600x812 |
| 9 | low | lines off | 16.66 / 16.67 | 17.5 / 17.1 | 0 / 0 | 4.81 / 4.61 | 1600x812 / 1600x812 |
| 9 | low | lines on | 16.67 / 16.67 | 17.8 / 17.7 | 0 / 0 | 4.78 / 4.38 | 1600x812 / 1600x812 |
| towards Orion | high | main | 16.67 / 16.67 | 17.7 / 17.8 | 0 / 0 | 5.37 / 5.53 | 1600x812 / 1600x812 |
| towards Orion | high | lines off | 16.67 / 16.67 | 17.6 / 17.6 | 0 / 0 | 5.95 / 6.27 | 1600x812 / 1600x812 |
| towards Orion | high | lines on | 16.65 / 16.66 | 18 / 18 | 0 / 0 | 6.12 / 6.33 | 1600x812 / 1600x812 |
| towards Orion | low | main | 16.67 / 16.67 | 17.8 / 17.7 | 0 / 0 | 3.5 / 3.58 | 1600x812 / 1600x812 |
| towards Orion | low | lines off | 16.67 / 16.67 | 17.6 / 17.7 | 0 / 0 | 3.55 / 3.11 | 1600x812 / 1600x812 |
| towards Orion | low | lines on | 16.67 / 16.67 | 17.8 / 17.8 | 0 / 0 | 3.6 / 3.52 | 1600x812 / 1600x812 |

**One press** (High; two rounds). "The second after" is five seconds each of its own, beside five with no press.

| Where | The first press, ms | Mean of 200, ms | What answered | The second after: mean / longest frame, ms; over 33 ms | With no press |
|---|---|---|---|---|---|
| view 7 | 0.8 / 0.9 | 0.0295 / 0.036 | beta_w | 16.66 / 17.8; 0 (10 of 10 read) | 16.67 / 19.2; 0 (10 of 10 read) |
| view 8 | 0.2 / 0.3 | 0.036 / 0.021 | xeste2 | 16.66 / 18.9; 0 (10 of 10 read) | 16.67 / 18.2; 0 (10 of 10 read) |
| view 9 | 0.4 / 0.5 | 0.048 / 0.0365 | rule | 16.67 / 17.9; 0 (10 of 10 read) | 16.67 / 18.6; 0 (10 of 10 read) |
| the night sky | 1.4 / 2.1 | 0.0605 / 0.061 | milky | 16.67 / 18.3; 0 (10 of 10 read) | 16.66 / 18.2; 0 (10 of 10 read) |

**The JavaScript heap**, after collecting garbage each time:

| When | Bytes |
|---|---|
| before | 1,653,812 |
| after 200 presses | 1,761,176 |
| after 400 presses | 1,781,404 |
| after 600 presses | 1,805,804 |
| the same time with no press, 1 | 1,837,292 |
| the same time with no press, 2 | 1,879,880 |
| the night sky, before | 1,800,888 |
| the night sky, after 200 presses | 1,821,080 |

**One press again, after the mends** (round 3, High): the first press 0.2 to 0.9 ms at the four places, the mean of 200 0.016 to 0.0575 ms; no frame over 33 ms, the longest 19 ms. These places have no named star beside the line; Astra's own count for Sirius low over the sea was some 0.5 ms, twice what it was without the second line.

**The page:** 452,723 bytes, 442.1 kB (452,511 before Chad's try on the iPad; 451,782 at the merge; 448,937 bytes when the lane closed; 412,712 bytes, 403.0 kB, before this order); 256.1 kB gzipped (242.8 before). It has no size budget (D62).

**The heap** grows by some 20 to 40 kB each time it is read, whether or not anything was pressed in between, so 200 presses add nothing that can be told from the page's own drift. The first 200 also load what a press needs (about 100 kB, once).

**What these figures say.** Nothing slows: every reading runs at 60 frames a second and full size, with no frame over 33 ms, and Homer's lines on differ from off by no more than repeated readings of one page differ from each other.

## 11. What depends on a flat screen (D43)

- `askAt(nx, ny)` turns a place on the screen into a direction. A headset would call `askFrom()` with the hand's own line; everything after it is the same.
- The tap, the ring that marks a press, the card, the list and the text of Homer's lines are parts of the page laid over the picture.
- `placeAt()` depends on no screen.

## 12. Liberties

For the integrator to copy into `docs/HISTORICAL_STANDARD.md` §6. All are grade C.

| # | Liberty | Why | Where |
|---|---|---|---|
| K-L1 | **A house we added answers as one kind, not as a house of its own.** All 420 give the same card. | Nothing is known of any one of them (A-L1). | `tools/town/build.mjs` |
| K-L2 | **Homer's lines follow a modern figure.** Which stars are joined, the size of the rings and that there are lines at all are ours. | Homer gives names and no shape. Bootes may be a figure or Arcturus alone. | `tools/known/sky.json` |
| K-L3 | **A building's parts are named as the data splits them:** the four houses of Complex Delta with their middle rooms, the parts of Beta, Gamma, Xeste 3 and Xeste 4. | The split was made to build them; not every division is published. | `tools/town/town.json` |
| K-L4 | **The words for places without a published name are ours:** "unnamed building east of Double Horns Square", "a house we added", "a large stone jar (pithos)", "unnamed side street with cobbles". | The excavators' name for them, if there is one, is not known to us. | `layers.plainWords` |
| K-L5 | **Where one edit of the land ends and the next begins** is a sharp line on the card; in the ground they blend. | The rule reads the edits' outlines, whether the place is above the sea, and E8's half metre (§6). | `landAt()` |
| K-L6 | **Where "Go" stands and which way it looks** is one rule for all places, not a view anyone chose. | The data gives no viewpoint. | `goTo()` in `main.js` |
| K-L7 | **How near a press must be to a star,** and how far a star must have come out to answer, are set by hand. | A star is a point; a finger is not. | `REACHK`, `REACHF`, `SKSEE` in `main.js` |

## 13. The checks

- `node tools/known/build.mjs --check`: the generated file is what the data gives.
- `node tools/known/check.mjs`: the strings of the card and the list against the data or the fixed words (what only a running page can show is for `states.mjs`), every claim beside its check file, the four numbers, the rule for the land over the whole grid, the old names, passages and sentences against T16 §3, and every named star against the page's own. With `--prove` it spoils 61 inputs, one at a time, and must fail on each. The lane's 17: a label, a builders' label, a year's grade, a claim, a grade, a fixed word, a sentence in the card's code, a note, one of the four numbers, the land's rule, a wrong star, a wrong line number (in the page; in the page and `sky.json` both), an added name (a star's; a thing's), a Babylonian name, a moved line. The rest are the reviewer's, from all three looks, and those for what Chad settled (§15).
- **Every claim shown is now checked.** Three were not when the order was merged, and the page marked them "(not checked)": `T2b#35`, `T3c_Claude#203` and `#204`. The integrator's session checked them on 2026-12-28 (`T2b.md` row 35, `T3c_Claude.md` §7): #204 holds, at second hand; `T2b#35` and #203 hold in part, and nothing the page draws or says rests on the parts that do not. The list of marks is worked out from the checks at each build (`tools/known/verdicts.mjs`), which stops at a verdict it does not know; `check.mjs` looks for others in its own way, and both it and `states.mjs` put an unchecked claim in to see it marked. Eight claims name a correction and not a row.
- `node tools/known/states.mjs`: §5.

## 14. Who looked, and what nobody has

Pictures of the card (desk, night, upright phone size), the list, the caption beside the card, Homer's lines (two hours, two dates, both layers, by day) and the opening page were looked at by **Claude Opus 5.6, an AI agent**. The nine views were compared by the numbers with two runs of `main`: views 3, 4, 7 and 8 are the same picture, view 2 and 9 the same within a quarter of a grey level, and views 1, 5 and 6, where water and fish move, differ from `main` by as much as two runs of `main` differ from each other. The opening page's new line is in none of them.

The nine views before and after, and four stills of what is new, are in the private **Thera Views** page.

- **Chad approved the words on 2026-12-28,** from a private page that listed every one beside pictures of the cards. He has not yet seen them in the world itself.
- **No phone, no iPad and no viewer has tried it.** Headless Chrome stood in for them.
- **No archaeologist has read a label or a card, and no historian of astronomy or of Greek has read §8.**

## 15. What the review changed (2026-12-28)

Astra 6.3 read the branch at `1a36f10` and gave fourteen findings; the integrator checked and mended them on `review/012-mended`. Where this section and one above differ, this one is right. The findings about words went to Chad, who settled them the same day.

| # | Finding | What was done |
|---|---|---|
| 1 | "Claims checked by AI agents" stood over three claims whose check says they were not: `T2b#35` (could not check), `T3c_Claude#203` and `#204` (not attempted) | **Settled:** "(not checked)" stands beside each: `T2b#35` on two cards and in the list, the two of the plants in the list, for a plant has no card. A card with no checked claim no longer says who checked its claims. The three were checked later the same day (§13), and the marks are gone |
| 2 | The pick and `placeAt()` did not know the room on the West House's roof | **Mended.** `topAt()` gives the room's top, so the pick meets it, `placeAt()` stands on it, and a walker on that roof is now stopped by its walls. The jar still answers within its cells of the grid, up to 44 cm beyond its drawn side |
| 3 | A finger beside a hill could name a star behind it | **Mended:** a body beside the line asked along answers only if the line to it is clear |
| 4 | Four labels hold builders' words and were listed as kept | **Settled:** "Complex Beta, east part"; the other three stay as they are, seen by Chad |
| 5 | "Edit that shaped it" said more than the rule knows | E8 no longer answers for the 14 cells of its circle at half a metre or lower, 13 of which the terrain's builder leaves alone (one, at 0.51 m, it raises by 2 cm, and the packing rounds it to 0.50; E8: 600 cells of the page's grid). **Settled:** "Change made to today's land in this area", "Grade of that change" |
| 6 | The moon's card gave the phase and age of before a glide | **Mended:** worked out at the press; the card is put away when they change |
| 7 | A half-drawn building answered through its holes | **Mended:** while a building comes or goes it gives no answer |
| 8 | A tap outlived the menu, and a finger lifted elsewhere still asked | **Mended.** The view still follows a finger at once, by an earlier choice, and may turn a few degrees during a tap; since the third look a tap asks along the line that was under the finger as it went down |
| 9 | "Outline" and "Grade of the thing itself" claim more than the data | **Settled:** "about half or more of it from the public map of the excavated walls" (first "mostly", which the second look found too strong); "Grade" |
| 10 | Orion's card went when its first star was not up | **Mended:** the card holds by the star asked at. In `#diag` a body may be named in a band that does not draw it: kept, for that page is a tool |
| 11 | `placeAt()` took two of the four edges and called a steep slope a roof | **Mended:** 0 on every edge and for anything that is no number; 2 where a building or the jar stands, or within the 20 cm a body needs (§7) |
| 12 | Four stars match the list only with the corrections of `sky.json` | Kept: Alsephina's and Mizar's places and Acrux's magnitude are the list's faults or a double's, Rigil Kentaurus moves; each has its reason there |
| 13 | "Go" could start `#measure`'s tour, and Homer's lines stayed on in it | **Mended:** the list is not offered there, and the tour puts the lines off |
| 14 | "Allocates nothing" and "one comparison" were too broad | The ring is one animation now. A press on the sky and the filling of a card still make a few short strings and objects. While a card is open, each frame looks whether its thing is still drawn |

`tools/known/check.mjs` passed eleven of the reviewer's fifteen wrong inputs. It now fails on each of the eleven, and `--prove` spoils 33 inputs with the five for Chad's answers. `tools/known/states.mjs` has nine more rows, the group `mended`. Run on the page as it was before, six of them failed for the fault they name. The row of the West House's room could not be tried there, for that page does not tell where the room is; Astra's own geometry showed the fault. Two rows are plain taps, which worked before too. The scripted finger of the older rows lifted without saying which finger it was, which no browser does; that is put right.

**Chad's answers (2026-12-28).** He marked all 62 entries of the page of words "good", took the integrator's ten rewordings, left Nunki and Uridim without a name, and wrote one note: "The \"No star name has been read...\" lines should be footnotes since they are repeated so much. I don't think they need to be the first thing people read. The other information is more important." Besides what the table says, his answers changed these: a house by rule says it was never dug and names its liberty, A-L1; Cenotaph Square shows the grade of its year alone (`plainWords.grades`); Orion's sentence has its full stop.

**The second look (2026-12-28, at `132a1aa`).** Astra found six of its fourteen findings cured and eight partly, and thirteen points, some of them new. What was done:

| # | Point | What was done |
|---|---|---|
| 1 | The Dog of Orion answered though Sirius and its ring stood behind the West House's upper room | **Mended:** a ring answers only if its middle stands clear |
| 2 | A tap could take a walker off a roof, and moved a flying viewer some 16 m | **Mended:** a finger that may still be a tap moves nobody. Turning with the finger at once is kept |
| 3 | A check file worded a little differently would have lost a "(not checked)" without a word; and two cards said who checked their claims where none was checked | **Mended:** `verdicts.mjs`; the line is left out there |
| 4 | The West House's room lost its height while the house came or went | **Mended** in `tAt()`. A walker is still carried up over some tenths of a second (D56) |
| 5 | A star's card stayed when the date had put it behind land | **Mended:** looked at again whenever the sky moves. When it is the viewer who walks on, the card stays, as the order has it |
| 6 | `check.mjs` passed eleven more wrong inputs | **Mended,** but for one that only a running page can show: that is a row of `states.mjs` now ("A claim that was not checked, on the card and in the list") |
| 7 | "Mostly" says too much for Xeste 2 (0.50 of its outline, 49.9% before rounding); and the About text says every building is called by a modern excavation label, which the houses by rule are not | **Settled by Chad the same day:** "about half or more of it"; and in the About text "every name shown for a building, street or square is a modern one: the excavators', the public map's, or a plain description of ours" |
| 8 | `placeAt()` may return 2 beside a building or the jar | **Kept,** and said rightly in §7: the viewer does stand up there. What is no number, a symbol too, gives 0 |
| 9 | The moon's card went one frame late | **Mended:** looked at after the sky has moved |
| 10 | A touch called off, another finger, or a finger on another part of the page | **Mended:** only the fingers on the picture count, and only the one that went down can ask |
| 11 | Two rows of `states.mjs` still expected a half-drawn building to answer | **Mended** |
| 12 | `town.liberty` is outside the order's allowance | **Kept** by the integrator, and recorded (§3) |
| 13 | What a press and a frame cost was said too broadly | Said again in §2 and §10. A press on a building also makes the short list of its claims |

The nine rows of the group `second` were run on the page Astra read: eight failed there for the fault they name, and the ninth (a finger held in the air goes on) passed on both.

**Chad's verdict on the before-and-after page (2026-12-28): "Fix first".** Of eight sets he marked six right and two wrong:

- the ground: "I do not understand what is being described about the ground here. Is there a reason for \"the ground\" to have this, or is it an intrinsic part of the identification system we've created?" It is part of the system: whatever is asked answers. The card named the edit and never said what was done, so it now opens with a sentence on the land as a whole and says in plain words what was changed there (§4);
- a house by rule: "\"by rule\" does not mean much to a regular reader. Let's be clearer about it." No visitor reads "by rule" now: not on that card, nor in the heading of the plants in the list, nor in the About text, where the town beyond the excavated walls "is our own reconstruction, laid out by a program".

**His second verdict, the same day:** all five sets of the new page right, and "Merge it", which approves these words. `check.mjs --prove` spoils 48 inputs with three for the ground's sentences.

**The third look (2026-12-28, at the merged commit `31df1d1`).** Astra found five of its thirteen points cured, seven partly, and one kept on purpose, and said "fix before acceptance". The faults below were in the page that was published that day at 17:32; each has a row in the group `third` of `states.mjs`. All seven rows failed on that page and pass now.

| # | Point | What was done |
|---|---|---|
| 1 | The ground's card was untrue at some places: Mesa Vouno's summit was called Profitis Ilias; E3's sentence said ash was taken off where none was; "a few metres" stood for 10.2 and 10.3, and "only its summit" left out the ash taken off the slopes | **Mended:** the order of the two outlines; **three new sentences, approved by Chad** (§4) |
| 2 | Two buildings south of Curetes Street stood in Found, though the checks of T2b (row 38) and T8 (row 139) call them unexcavated | **Settled by Chad: Inferred** (D112). `status` in `town.json`, as the "South Building" beside them has it |
| 3 | A walker's eye was inside the West House's upper room for some frames as the house came in round them | **Mended:** the eye is never lower than 30 cm above what is drawn under it |
| 4 | A star's card stayed when a change of layer put a house before the star | **Mended:** looked at again while houses come or go |
| 5 | The sun's card closed while much of its disc still stood above the sea | **Mended:** it stays while the disc's top or a side is clear, as a press on it is answered |
| 6 | A finger that was down when the menu opened took hold again when it moved | **Mended:** behind the menu the picture takes no finger, and a finger let go of must be put down anew |
| 7 | A finger that slipped six pixels during a tap turned the view enough to name the next star | **Mended:** a tap asks along the line that was under the finger as it went down |
| 8 | About said everything beyond the excavated edge was laid out by a program; Xeste 2's back, and others at the edge, were not | **New words, approved by Chad** (§4) |
| 9 | A verdict such as "Checked? No" passed for a yes, and the sky's cards could not show the mark | **Mended:** such a verdict stops the build; the sky's claims are marked like the rest |
| 10 | `check.mjs` passed ten new wrong inputs | **Mended:** each of the ten is now one that `--prove` spoils. The mark's branch made unreachable still passes there, and is caught by `states.mjs` |
| 11 | `placeAt()`'s returns were not all told | Told in §7 |
| 12 | The two terraces' cards gave them the measured outline of a dug building; their rectangles are read off the plan by hand | **Mended** with words already approved: "reconstructed, inside the public map of the excavation", and liberty A-L10 |

Kept: E4's and E6's sentences also answer under water inside their outlines, where they speak of the region and not of the spot. Astra has not seen these mends.

**Chad's try on his iPad (2026-12-28, the page of `f3424e5`).** Buildings and stars gave a card, the text was big enough and the card covered nothing he needed. Three things were not right:

| What he said | Why | What was done |
|---|---|---|
| "The ground does not show any card when tapping but buildings and stars do" | With a card open, a tap only closed it, wherever it fell. After a building's card the ground therefore gave none. Made again on this Mac at an iPad's size, where the ground did answer with no card open; that this is what he met is an inference | **Mended:** a press on something else asks about it |
| "The menue would not open", with a finger held on the picture | Browsers make no click of a touch while another finger is down, and the menu's button waited for a click | **Mended:** the button answers the finger itself |
| "finger gestures for moving and simply trying to look around are super clumsy and we will need to improve greatly" | One finger looks, keeps turning while it is held away from where it went down, and goes forward after a third of a second. Nobody can look round without setting off; there is no way back or sideways | **Open:** it needs an order of its own |

The group `ipad` of `states.mjs` has four rows, three of them with touches sent through the browser and not made in the page. On the page as it was, the rows of the first two faults failed; all four pass now. This is the Mac's Chrome and not Safari: only his iPad can say that both are cured there.

**The short card (D113, 2026-12-28).** Chad on his iPhone: "the text is too small and the cards feel cluttered rather than informative." Measured at 844x390, the text was 9.4 px high, the labels 8.4 and the footnote 8. He chose among three cards on a private page. What the change found on its way:

- The new card takes fingers where the old one let them through, so it needed its own way to be put away; hence "Close".
- With another finger on the picture the browser makes no click and calls the touch one that cannot be stopped. The buttons answer the lifting of the finger, unless the card scrolled under it.
- **Two rows of the tests lifted the wrong finger:** in Chrome's test interface a `touchEnd` names the fingers that are lifted, not those that stay. The menu button's row of the group `ipad` was one of them; corrected, it still passes.
- The line of text over Homer's figures is now 14 px or more on every screen; it was 9.4 on the phone.

The group `card` of `states.mjs` has six rows, five with the browser's own touches; the sixth opens the card of every kind of thing in the town and the sky at a phone's size (64 cards) and finds none under 16 px, off the screen, under the menu button or in need of scrolling before it is opened. **Not done:** the text of the menu, its list and the About page on the phone is 8 to 12 px high.

**His verdict (2026-12-28):** "Merge it", after one small fix: the line on the size of the moon and the sun "can be smaller than the other text. It's almost a footnote with a pointer to the user controls." It is now .82 of the card's text and never under 13 px (13.1 px on his iPhone). It is the one line of the card under 16 px, and the sixth row of the group `card` holds it to that.

**The sources in words, and the menu's size (D114, 2026-12-28; his verdict on a before-and-after page: seven of seven parts "right", "Merge it").** Chad, after trying the short card on his devices: it "reads and looks much better now", and "The Sources section is confusing", because a second reader could not tell "what the codes like, 'T16#C54' mean". They are our own numbers of claims. The card now names the works themselves:

- `tools/known/sources.json` holds 40 works: 33 that the claims of the cards come from, and seven that stand beside them (the excavators' yearly reports, the star catalogue, the list of star names, JPL's ephemeris, two works on the scripts, and our own calculation).
- `tools/known/build.mjs` finds each claim's works by the addresses in the claim's own row of its report, and stops at an address it does not know. The cards rest on 89 claims; only `T1c#19` names no address, because it is our own arithmetic, and it is given by hand with the two works its figures come from.
- `tools/known/check.mjs` reads the rows again on its own, and looks for each title, first author and year on the line of the report's source list that holds the address. Seven more wrong inputs are proved to fail.
- **New on the card:** a building whose outline follows the public map names that map; one with a year names the excavators' yearly reports, by way of our check of them (`T8.md`); the sky names its catalogue or ephemeris. Before, those cards did not say where these came from.
- The claims' numbers stay in the list of the menu, each a link to its check, with a sentence that says what they are.
- **Not done:** with the mouse held by the picture a link cannot be clicked, so on a computer the works can be read but not opened from the card. Nor was every link opened: some publishers refuse a program. `sources.json` gives the address each claim was read at.

**The text of the menu, its list, the About page and the dig's caption** was 8 to 12 px on the phone and 9.6 to 15 on an iPad, because it shrank with the window. On a screen for fingers it now has sizes of its own: 13 px for labels and the caption, 15 for buttons and the list, 16 for the rest, and buttons at least 44 px high. A computer's menu is unchanged.
