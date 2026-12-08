# Lessons

Durable lessons for this project, newest first. Only Chad's session edits this file. Lessons carried in from unghost and Beyond the Gates of Uruk on 2026-11-15 say where they came from.

- **2026-11-15: The gate relies on a deterministic build.** Upstream's `index.html` rebuilds byte for byte from `source/` (Node 22.23, esbuild 0.28.2). If a toolchain change ever breaks that, fix the determinism before trusting `checks/build.sh`, rather than loosening the comparison.
- **From unghost (RL1) and Uruk (historian brief): Argon Deep Research stalls on long prompts.** Keep each lane to about 7 KB or less, one lane per new chat, and split before running rather than after a stall.
- **From unghost: Argon reports embed one base64 PNG of 150–215 KB on a single line.** Read reports with `grep -v 'data:image'`, or that image is read as about 50k tokens of text.
- **From unghost: export through Google Docs, then File → Download → Markdown.** This keeps the claims tables intact. Copying from the chat view can flatten them.
- **From Uruk: grade evidence by its distance in time, not only by whether it exists.** State how far each piece of evidence is from the target moment. A text or image made centuries later is grade C, even when it is famous.
- **From Uruk and unghost: reports carry errors that only a check against the sources catches.** Nothing from a report is adopted until its claim is checked (`docs/research/verification/`).

## Work order 005: the plants, and a sky that was black on an iPad (2026-12-07)
- **A number written into a 16-bit float texture must be held under 65,504 by the shader.** The light-shaft pass wrote each pixel's distance into one; where nothing was drawn, which is the sky, the distance was 100,000. The Mac showed the sky all the same, and an iPad and an iPhone showed black. The line was upstream's, so the sky had very likely been black on those devices since work order 001. Why the Mac hides it was not tested.
- **A fault that shows only on a device is found fastest by letting the page draw its own diagnosis there.** The first mend was a reading of the symptom and was wrong: it cost Chad a merge, a push and a look. The second round added `#diag` (six bands across the screen, each a step of the frame, and what the browser says of itself), and one screenshot from each device named the cause. Keep `#diag`, and give it a band when a new pass is added.
- **The views check is one Mac's, and it had passed every time.** A PASS there says nothing about Safari on an iPad or a phone. Until a device can be checked by script, an order that changes what is drawn says in its record that no iPad or phone has seen it, and a first look on one comes before the next visual order builds on it.
- **A worker that Chad talks to is merged and published without the integrator.** Work order 005 went from its first commit to four merges into `main`, each pushed, in one day, by Chad's own hand, as the rules have it. The integrator's branch was 13 commits behind `main` when it heard. Merge `main` into the integrator's branch before writing anything, and read the worker's record and the end of its log for what Chad said there.
- **What made that safe: the worker ended with a list of what was the integrator's** (the decision, the lesson, the liberties, the iPad not yet measured), and Chad pasted it. It also kept inside its lane: told that size was no issue, it answered that only a numbered decision and a change of the gate could lift the budget, and saved a note marked "not yet a decision".
- **A direction Chad gives a worker goes into the records the same day, in his words.** D62 was said in the 005 session in three messages across an hour and a half. The integrator took the words from that session's log, not from the worker's summary, and found there what the summary left out: that it changes how Found is drawn (D31, D56).
- **The chooser that takes its answer worked the first time.** Chad picked all three options in the page, and the session and the integrator each read them back with the artifact server's `db_list` (collection `answers`). He left the note boxes empty, so a note with text in it has not been tried.
- **"Change no other sentence" met a sentence the order made untrue** ("only the sun follows it"). The worker changed it and said so. Write the rule as: change no other sentence unless this order makes it untrue, and then report it.
- **"Offered, not required" kept the order inside its limits.** Part D (the painted plants) and the pea were left out with their reasons.

## Work order 008: the first work by another maker's model (2026-12-07)
- **What made it work:** copying work, two named documents, "add nothing from your own knowledge", a tool that checks the shape (`tools/plants/check.mjs`), a list of the ids wanted, and notes asked for on every choice. Gemini 4 Neon wrote 744 cells in 23 minutes; an independent check found 8 to fix and nothing invented.
- **A shape check is not a check.** The file passed it with a vine 35 m high. Law 6 holds for a model's copying: nothing from the file was used before a second model had compared every cell with the documents.
- **Ask the checker for its corrections as data** (path, from, to, why). They were applied by a script that refused any correction whose "from" did not match the file.
- **Write the rule for every kind of number before the work starts:** "up to", a main range with a larger figure beside it, a single figure, a figure borrowed from another plant, a cell the check grades unusable. Six of these were missing from the order; the worker had to choose, and chose two of them two ways.
- **A worker told that an example is cut short and unchecked still copies its pattern.** Make the example agree with the rules, or give none.
- **Starting one:** `agy models` and `agy usage` first (Chad runs the five-hour Gemini limit to zero); then `agy --model gemini-4-neon-high --mode accept-edits --print-timeout 50m -p "…"` from the worktree. In that mode it writes files and runs nothing, so the integrator runs the checks and commits. A one-word test prompt first shows that the model answers.
- **Keep a rewritten data file in its writer's layout**, or the record of what changed drowns: 34 changed values first showed as 2,200 changed lines.
- **A new worktree has no build tools** until `(cd source && npm ci)`, and `checks/build.sh | tail -1 && …` goes on after an ERROR, because the pipe hides the gate's exit code. Run the gate on its own line.

## Work order 007 (2026-12-06)
- **A worker reports to Chad in its own session, and the integrator is not told.** Work order 007 finished on 2026-12-03; three days later Chad and the integrator both took it to be running. Before saying anything about an order that is under way, look: `git worktree list`, `git log --oneline main..task/NNN-slug`, and the end of that session's log under `~/.claude/projects/`.
- **A present value written into an order must be measured, all the way round.** The order said the narrowest water round the dome was 709 m; it was 186 m, on another side, so the order's own limit was already broken and every candidate had to move the dome. Put the command that measured a figure beside it, or leave the figure out and ask the worker to measure.
- **Measuring first paid.** Part A showed in one commit, before the page changed, that the aim (17.1 km³) could not be reached and what could (about 16.0). Keep the two-part shape for any order whose aim may not fit its limits.
- **A chooser must take the answer.** Chad had to carry his answer back to the terminal, and the worker had to guess what "Yes" meant. Every chooser now has pick buttons and a note box whose answer a session can read (`HANDOFF.md`, "Choosers").
- **Verify a worker's land without writing into its folder:** `node tools/terrain/build.mjs --dump` writes only the grid it is given; the full build is deterministic, so `git status` after it shows at once whether the committed data is what the tool writes.

## After the power cut (2026-12-03)
- **The newest handoff may not be in the folder you are standing in.** After the pushes of 2026-11-21 the current `HANDOFF.md` was on GitHub's `main` only: the Mac's `main` and the 004 worktree both held the one of 20 November, which said work order 004 had not started. A session that resumes runs `git ls-remote origin main` first, and reads `git show origin/main:HANDOFF.md` if its own copy is behind.
- **The records were enough to rebuild from, because what waited on Chad was written in them.** The integrator's session could not be recovered. The order's Result listed the five open points, and the worker's record held the measurements. Only one fact had to come from a session's log: Chad's own words on Pre-Kameni. When Chad answers a question, write his words into a record the same day, with the question.
- **A cost from one run does not go on a chooser.** The page told Chad the 3-second wave cost about 2 ms more a frame. He chose it anyway, and 36 timed changes then showed no difference. The rule was already here ("run the set more than once"); it was not applied to the one number that sat beside an option.
- **Bring a branch up to GitHub's `main` before a late change to it.** The 3-second wave was committed on top of the published page, so its push is a fast-forward. Committed on the order's old tip, it would have met work order 006's rebuilt `index.html` in a conflict.
- **"Follow the rules" can mean doing less.** Asked to push "and create a PR if necessary", the session checked what GitHub and the rulebook require (no pull request), and left the push to Chad, as `AGENTS.md` says. To open a pull request it would have had to push a branch itself.
- **A page that people outside can open is changed only at Chad's word.** The tester page still says "Dive in". The correction was written and held, because invited guests can open that page.

## The opening page, and working with Chad at a distance (2026-11-21)
- **Say back what will be built before building from a short answer.** Chad wrote "All three are great and use them." The integrator took it as its own three recommended picks and built one look. He meant the three looks. One line, "I will build X: say so if you meant Y", sent before the work and not after it, would have saved a round.
- **Ask the worker session, do not guess.** Asked directly, the 004 session said in one message what was built, what waited on Chad, and that the dig's order needs more than new data. The integrator had told Chad the opposite the day before.
- **A second order can be stacked on a first that is not merged yet.** Work order 006 started from 004's branch and took that branch in again when it moved, so neither waited for the other. It worked because 006 changed no file 004 was still changing.
- **When Chad is away from the Mac, his `main` cannot be moved for him.** It is checked out there. A branch that already contains GitHub's `main` can be pushed straight to it, and his copy catches up with `git pull`. Each such push needs his word, and the record says which words.
- **Design the look as variables from the start.** Three looks cost 902 bytes because every colour on the page already came from one small set of names.

## Planning for headsets (2026-11-20)
- **A search's summary is not the maker's page.** The first check of headset browsers said none could draw WebGPU in WebXR without flags. Apple had shipped it eleven months earlier, and Meta listed it a week before the check. Both were found the same day by reading WebKit's post and Meta's release list. A fact about what a product can do goes into a plan only from the maker's own page, with the date it was read, and anything seen only in a summary is marked as that.
- **A recommendation to buy something says what was checked, what was not, and that nothing was tried.** The headset table in `docs/ARCHITECTURE.md` §12 marks each price and claim that way.

## Work order 003, the measuring spike (2026-11-19)
- **Measure before the design is fixed.** One short order found that the later island costs twice the estimate, that the town's vertices carry no building number (the review and the order both said they did), and that showing less of the town is not cheaper.
- **A shader that may discard costs even when it discards nothing.** The GPU loses its own hidden-surface removal. Keep an opaque pipeline for when nothing is fading.
- **Timings on a Mac in use are good to about a millisecond.** Take the baseline in the same run, run the set more than once, and report the runs that disagree.
- **A prototype kept in files only the development build includes cannot change the released page**, and the gate proves it. The price is duplicated code, so its size overstates the real feature.
- **A direct `eval()` in any file stops the minifier shortening names in the whole page.** It inflated the first size readings by 5 kB.
- **Ask what a thing looks like from every view.** The cheapest fade, the lidded rise, came from seeing that the clipped rise looked hollow from above.
- **Put a choice to Chad as one small chooser, not a gallery** (Chad, 2026-11-20). Name each option in plain words, define it in a sentence, show options that combine in every combination he could pick, and put the cost and the drawback beside each. The spike published dozens of pictures and still had no number for one of the two pairings he was choosing between, the wave with the pixel dither.
- **When two options cost the same, say so.** The integrator's summary called the coverage dither the costliest. It and the pixel dither differ by less than the noise, and Chad had to ask.
- **Say what an effect shows and what it does not.** The wave spreads by distance from the excavated centre. Chad read it as showing how the site was excavated, which it does not. A viewer will take a good-looking effect as a claim about the past unless the page says otherwise, so each such effect is written down as a liberty.
- **Check what a browser can do before planning on it.** Asked to plan for headsets and augmented reality, a search found that WebXR cannot yet draw with WebGPU without flags, and that iPads have no WebXR at all. The plan starts from what works today. (The first finding was out of date: see "Planning for headsets" above.)

## The architecture review (2026-11-19)
- **Check a statement about the engine against the source before it goes into a record.** A first draft of `docs/ARCHITECTURE.md` said the ground was one fixed mesh and proposed nested grids as an improvement. The ground has been nested grids over baked height maps since work order 001. The session was working from its memory of earlier work, not from the code; one `grep` showed the truth.
- **A project that publishes no source can still teach.** Voidstruck's repository holds only its built page, but its README says how it is made and where each kB goes. Read what the author chose to explain before reaching for the code.

## Research on Gemini Neon (2026-11-19)
- **A Deep Research run can hand back your own prompt.** Lane T3c's first "report" was 7 KB: the prompt, under the line "I have all the information to proceed for meta planning", with no link and no table row. Before saving a report, look for links and numbered rows. The Research Desk counts both.
- **Deep Research runs fail fairly often** (Chad). Plan for a lane to need a second run, and never let a build wait on a single one.
- **Neon finished the long X1 prompt** (9.5 KB, 12 sections) that was written to test Argon's limit. It passed on form (all 12 sections, 93 table rows) but was thinner than the Claude agent's report from the same prompt: 65 distinct claims against 91, and "could not verify" for much of the Levant, Cyprus and the calendars. The plant prompts were kept under 7 KB all the same.
- **A second report from a different researcher is worth having.** No source in Neon's X1 was made up, but it reversed one claim and used one superseded date; and it also turned up two points the first report and its check had passed over (O15).
- **A report belongs in the folder named after the model that wrote it** (`docs/research/neon/`). The first Neon reports were saved in `argon/` because the new folder had not yet been merged into Chad's checkout: merge the instructions before the work they describe is started.

## Work order 002 (2026-11-18)
- **A coordinate read by eye off a picture is not data.** The first outlines were typed in from crops of the plan and were wrong by 2–5 m in places, some by a whole grid square. Take geometry from the source by rule (here: the hull of the plan's own walls inside a marked region), and have the tool print what it measured.
- **A simplified plan gives wall fragments, not buildings.** Turning fragments into buildings is interpretation. Budget for it, and record which edges stand on a drawn wall and which are inferred.
- **A number can flatter.** A building's share of outline "on drawn walls" was high where it merely ran beside a neighbour's wall, and a cut building had its two parts' names the wrong way round. Both showed only in the printed table. Print what the tool decided, and read it.
- **Build the picture-taker on the first day of a visual order.** `tools/town/shot.mjs` drives `dev.html` in headless Chrome, takes a picture from any place and presses keys. It made each change visible in seconds and let walking be tested by script.
- **Every order adds text to the menu.** It overflowed the window and hid its own title. The menu now scrolls; look at it in a picture after every change to its text.
- **A worktree kept other sessions out of the commits**, as work order 001's lesson said it would. A Claude Code session inside a worktree refuses compound shell commands, so scripts go in the scratchpad and are run with one plain command.
- **Wikimedia Commons answered Node's HTTP/1.1 requests with 429 and HTTP/2 with 200.** `tools/town/fetch.mjs` uses `node:http2`.
- **Check a relayed instruction before acting on it.** A note about the T1c corrections reached the building session a day late; all of it had been done in work order 001. Checking took a minute and changed nothing.
- **Name a long-running session.** The integrator session was closed by mistake and could not be told apart from the others afterwards, so the building session did the integration again.

## Work order 001 (2026-11-18)
- **Stage by path, never `git add -A`.** The integrator session and its research agents wrote into the same checkout while the worker built. One `git add -A` swept two of their files into the worker's commit, and it had to be redone. Give a worker its own worktree, or have it add only the paths its order owns.
- **A work order's Result section sat in a path the order forbade** (`docs/tasks/`), so the worker could only give the Result in its report. The harness means it that way: lint refuses an order that owns its own file (`owns-spec`), so that no worker can change its gate. Say in each order that the Result comes back in the final report and the integrator pastes it in.
- **Keeping every figure as a parameter paid off.** The T1c check landed in the middle of the build, and its corrections went into `tools/terrain/edits.json` without a change to the method.
- **The build strips comments, so a licence notice in a source file never reaches `index.html`.** Notices that must travel with the page go in the menu text. Copy them character for character from the checked source: the first pass wrote "(c)" for "©" and reworded a sentence.
- **Tell the range a source gives from the measure behind it.** E4's volume fits T1#14's range by one measure (against today's surface) and misses it by another (above sea level only), and the abstract does not say which it used.
- **Shader text is squeezed by the build.** Write no `- -` in WGSL, and take every texture sample before a branch on a varying. Chrome reports both only when the page runs, which the gate does not do, so run the views check after any shader change.
- **Headless Chrome will not go narrower than 500 px**, so a phone-width look at the menu needs a real device or device emulation.

## Rendering checks (2026-11-16)
- Headless Chrome 157 on this Mac (`--headless=new`, no GPU flags) gives the real Apple `metal-3` WebGPU adapter with timestamp queries. The Chromium doc says headless needs `--enable-gpu` for hardware rendering; on macOS it did not. `checks/views.mjs` fails if it ever gets a software fallback, so a change in Chrome shows up.
- `navigator.gpu` is missing on `about:blank` (not a secure context). Serve the page from `http://127.0.0.1`.
- `Page.captureScreenshot` captures the WebGPU canvas correctly on macOS. Reports say Linux and Windows headless capture black, so check each picture's pixel spread rather than trusting a screenshot that "succeeded".

## Research agents (2026-11-18)
- Running each lane as its own named Claude agent worked. All nine reports came back complete, and the separate checks found no invented sources. Every check found real corrections: misread numbers, grades set too high, and the wrong scholar credited. Checking with a separate agent is worth what it costs.
- **A verification agent saved 30 downloaded PDFs and text copies (about 54 MB) into `docs/research/claude/`, and a commit picked them up.** They were caught before the push. `.gitignore` now ignores PDFs and `.txt` files under `docs/research/`. Every research or check prompt must say: "Save downloads only in your scratchpad, never in the repo."
