#!/usr/bin/env node
// ============================================================================
// Long frames during a change (work order 010, Part C): many changes of layer and many plays of the dig, every frame timed
// ============================================================================
//   cd source && node build.mjs --dev --only none --out dev-none.html      first (never committed)
//   node tools/measure/changes.mjs --run 1 [--levels high,medium,low] [--changes 20] [--plays3 12] [--plays8 8]
//                                  [--views 7,8,9] [--page dev-none.html] [--data docs/measure/data]
// For each detail level it opens the page once, holds the render scale at full size (as tools/town/layers.mjs does, and
// as work order 004 was measured), and at each view: --changes times Inferred to Found and back (dev.change), then, from
// the Found layer, --plays3 plays of the dig at 3 seconds, which is what the page does (D69), and --plays8 at 8, the other
// option the development page carries (dev.play). Every frame is timed. For every frame over 100 ms the page reports
// when it came in the change, the layer and the dig's step then; and the JavaScript heap before and after each change, read
// without collecting (a collection forced between changes would hide the pause it may be).
// It writes DATA/changes-run<N>.json and prints a summary. It is not a check, and every time is this Mac's.
import { writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { ROOT, arg, shot } from './lib.mjs';

const RUN = arg('run'), LEVELS = arg('levels', 'high,medium,low').split(','), NC = Number(arg('changes', '20')), N3 = Number(arg('plays3', '12')), N8 = Number(arg('plays8', '8'));
const VIEWS = arg('views', '7,8,9').split(',').map(Number), PAGE = arg('page', 'dev-none.html'), DATA = path.resolve(ROOT, arg('data', path.join('docs', 'measure', 'data')));
if (!RUN) { console.error('say which run this is: --run 1'); process.exit(3); }
const steps = [{ run: 'dev.hold(1)', wait: 300 }];
for (let v = 1; v <= 9; v++) steps.push({ key: 'Digit' + v, wait: 800 });
for (const v of VIEWS) {
  steps.push({ key: 'Digit' + v, wait: 900 }, { run: 'dev.layer(1, 1)', wait: 600 });
  for (let i = 0; i < NC; i++) steps.push({ id: `v${v} down ${i}`, run: 'dev.change(0)', wait: 150 }, { id: `v${v} up ${i}`, run: 'dev.change(1)', wait: 150 });
  steps.push({ run: 'dev.layer(0, 1)', wait: 600 }, { run: 'dev.pick(6, 0)', wait: 100 });
  for (let i = 0; i < N3; i++) steps.push({ id: `v${v} play3 ${i}`, run: 'dev.play()', wait: 150 });
  steps.push({ run: 'dev.pick(6, 1)', wait: 100 });
  for (let i = 0; i < N8; i++) steps.push({ id: `v${v} play8 ${i}`, run: 'dev.play()', wait: 150 });
  steps.push({ run: 'dev.pick(6, 0)', wait: 100 }, { run: 'dev.layer(1, 1)', wait: 300 });
}
mkdirSync(DATA, { recursive: true });
const out = { note: 'Written by tools/measure/changes.mjs (work order 010, Part C). Every time is one Mac\'s. A change is Inferred to Found ("down") or back ("up"); a play is a play of the dig from the Found layer, at 3 or 8 seconds.', run: RUN, page: PAGE, when: new Date().toISOString(), asked: { changesEachWay: NC, plays3: N3, plays8: N8, views: VIEWS }, levels: {} };
const keep = (m) => m && { seconds: m.seconds, frames: m.frames, fps: m.fps, fpsLowestHalfSecond: m.fpsLowestHalfSecond, slowestFrameMs: m.slowestFrameMs, slowestFrameAtSeconds: m.slowestFrameAtSeconds, layerThen: m.layerThen, framesOver33Ms: m.framesOver33Ms, framesOver100Ms: m.framesOver100Ms, long: m.long, heapBefore: m.heapBefore, heapAfter: m.heapAfter, gpuMaxMs: m.gpuMaxMs, res: m.res };
for (const level of LEVELS) {
  const t0 = Date.now(), r = shot(path.join(ROOT, '.harness', 'views', '010', `changes-run${RUN}-${level}`), ['--page', PAGE, '--level', level, '--nohud'], steps, 5400);
  out.levels[level] = { problems: r.problems, cells: Object.fromEntries(Object.entries(r.by).map(([k, v]) => [k, keep(v)])) };
  writeFileSync(path.join(DATA, `changes-run${RUN}.json`), JSON.stringify(out, null, 1) + '\n');
  for (const kind of ['down', 'up', 'play3', 'play8']) {
    const c = Object.entries(r.by).filter(([k, v]) => k.includes(` ${kind} `) && v).map(([, v]) => v), missing = Object.entries(r.by).filter(([k, v]) => k.includes(` ${kind} `) && !v).length;
    const worst = Math.max(...c.map((m) => m.slowestFrameMs)), long = c.reduce((s, m) => s + m.framesOver100Ms, 0), o33 = c.reduce((s, m) => s + m.framesOver33Ms, 0);
    console.log(`run ${RUN}, ${level}, ${kind}: ${c.length} timed${missing ? `, ${missing} MISSING` : ''}; slowest frame ${worst} ms; frames over 33 ms: ${o33}; over 100 ms: ${long}`);
  }
  console.log(`  (${((Date.now() - t0) / 1000).toFixed(0)} s, ${r.problems.length} problem(s) logged)`);
}
