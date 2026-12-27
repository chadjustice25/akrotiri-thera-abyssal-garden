#!/usr/bin/env node
// ============================================================================
// The headroom table (work order 010, Part B): what a frame costs on this Mac, view by view, and what each part adds
// ============================================================================
//   cd source && node build.mjs --dev --only none --out dev-none.html      first: the development page without work
//                                                                          order 003's prototypes (never committed)
//   node tools/measure/headroom.mjs --run 1 [--levels high,medium,low] [--ms 1500] [--views 1,9] [--page dev-none.html]
//                                   [--size 1600x900] [--data docs/measure/data]
// For each detail level it opens the page twice (through tools/town/shot.mjs), each time with the render scale held at
// full size and again at 60% (the floor of the views check), at each of the nine views:
//   "paced": the browser draws at the display's pace, as a visitor's does. In Inferred and in Found: the engine's own
//       whole-frame GPU time (dev.time), which is what the stats line shows and what the page's scaler steers by, and
//       then each group of passes by itself (dev.passes).
//   "uncapped": the browser draws as fast as it can (Chrome's switches --disable-frame-rate-limit --disable-gpu-vsync).
//       The length of a frame is then what a frame costs, the GPU running flat out. In Inferred: the frame as it is; with
//       one kind of thing left out of the scene pass (the town, the plants, the sea, the land, the sky), which gives each
//       kind's cost by difference; the frame as it is once more, which gives the noise in the cell; and at full size with
//       both shadow maps drawn in every frame, as while the hour or the date moves. In Found: the frame as it is.
// and at the end of each, on views 1 and 9, the frame at 40%, 60%, 80% and 100%, to see how the cost follows the pixels.
// It writes DATA/headroom-run<N>-<level>.json. Run the whole set three times, not straight after each other (--run 1, 2,
// 3); tools/measure/tables.mjs makes the tables of docs/measure/README.md from the three. Every time is this Mac's, in
// use, good to about a millisecond. It is not a check: it exits 0 whatever it measures, 3 if a run could not be made.
import { writeFileSync, mkdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
import path from 'node:path';
import { ROOT, arg, shot } from './lib.mjs';

const RUN = arg('run'), LEVELS = arg('levels', 'high,medium,low').split(','), MS = Number(arg('ms', '1500')), PAGE = arg('page', 'dev-none.html'), SIZE = arg('size', '1600x900');
const VIEWS = arg('views', '1,2,3,4,5,6,7,8,9').split(',').map(Number), DATA = path.resolve(ROOT, arg('data', path.join('docs', 'measure', 'data')));
if (!RUN) { console.error('say which run this is: --run 1'); process.exit(3); }
const KINDS = ['town', 'plants', 'sea', 'land', 'sky'], LAYERS = ['Found', 'Inferred'], UNCAP = '--disable-frame-rate-limit --disable-gpu-vsync';
const plan = (uncapped) => {
  const steps = [{ run: 'spk.resTo(1)', wait: 300 }];
  for (let v = 1; v <= 9; v++) steps.push({ key: 'Digit' + v, wait: 800 });
  for (const s of [1, 0.6]) {
    steps.push({ run: `spk.resTo(${s})`, wait: 500 });
    for (const v of VIEWS) {
      steps.push({ key: 'Digit' + v, wait: 900 });
      for (const l of [1, 0]) {
        const at = `v${v} s${s} ${LAYERS[l]}`;
        steps.push({ run: `(dev.layer(${l}, 1), dev.leave(''))`, wait: 300 });
        if (!uncapped) steps.push({ id: `${at} engine`, run: `dev.time(${MS})`, wait: 0 });
        steps.push({ id: `${at} passes`, run: `dev.passes(${MS})`, wait: 0 });
        if (!l || !uncapped) continue;
        for (const k of KINDS) steps.push({ id: `${at} without ${k}`, run: `(dev.leave('${k}'), dev.passes(${MS}))`, wait: 0 });
        steps.push({ id: `${at} passes again`, run: `(dev.leave(''), dev.passes(${MS}))`, wait: 0 });
        if (s === 1) steps.push({ id: `${at} shadows`, run: `(dev.shadows(1), dev.passes(${MS}))`, wait: 0 }, { run: 'dev.shadows(0)', wait: 200 });
      }
      steps.push({ run: 'dev.layer(1, 1)', wait: 200 });
    }
  }
  for (const v of [1, 9].filter((x) => VIEWS.includes(x))) { steps.push({ key: 'Digit' + v, wait: 900 }); for (const s of [0.4, 0.6, 0.8, 1]) steps.push({ run: `spk.resTo(${s})`, wait: 500 }, { id: `sweep v${v} s${s}`, run: `dev.passes(${MS})`, wait: 0 }); }
  return steps;
};
mkdirSync(DATA, { recursive: true });
for (const level of LEVELS) {
  const out = { note: 'Written by tools/measure/headroom.mjs (work order 010). Every time is one Mac\'s, in milliseconds. "paced" cells were drawn at the display\'s pace, "uncapped" cells as fast as the browser could.', run: RUN, level, page: PAGE, window: SIZE, measuredMs: MS, when: new Date().toISOString(),
    chrome: execSync(`"${process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'}" --version`, { encoding: 'utf8' }).trim(), uncappedBy: UNCAP, problems: [], cells: {} };
  for (const regime of ['paced', 'uncapped']) {
    const t0 = Date.now(), r = shot(path.join(ROOT, '.harness', 'views', '010', `headroom-run${RUN}-${level}-${regime}`), ['--page', PAGE, '--level', level, '--size', SIZE, '--nohud', ...(regime === 'uncapped' ? ['--chrome', UNCAP] : [])], plan(regime === 'uncapped'), 3000);
    for (const [k, v] of Object.entries(r.by)) out.cells[`${regime} ${k}`] = v;
    out.problems.push(...r.problems);
    const c = r.by[`v${VIEWS[0]} s1 Inferred passes`];
    console.log(`run ${RUN}, ${level}, ${regime}: ${Object.keys(r.by).length} cells in ${((Date.now() - t0) / 1000).toFixed(0)} s, ${r.problems.length} problem(s) logged${c ? `; view ${VIEWS[0]} at ${c.res}: a frame every ${c.frameMs.typical} ms${c.whole ? `, whole-frame GPU ${c.whole.ms} ms, the groups' own times ${c.sumOfGroups} ms` : ' (no GPU timestamps come back when uncapped)'}` : '; NOTHING came back'}`);
  }
  writeFileSync(path.join(DATA, `headroom-run${RUN}-${level}.json`), JSON.stringify(out, null, 1) + '\n');
}
