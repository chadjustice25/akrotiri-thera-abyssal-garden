#!/usr/bin/env node
// ============================================================================
// Measures the plants and the ground (work order 005) against a page built from main, on High, Medium and Low
// ============================================================================
//   cd source && node build.mjs --dev --only none        first: this branch's development page, dev.html (never committed)
//   and a development page built the same way from main  (git archive main source | tar -x -C SCRATCH, then build there)
//   node tools/plants/measure.mjs --base SCRATCH/dev.html [--out DIR] [--levels high,medium,low] [--runs 2] [--only speed|memory]
// It drives both pages with tools/town/shot.mjs, in turn, in the same run, and does the whole of it --runs times:
//   rest      the frame rate and the GPU's time for a frame at each of the nine views (late May, Inferred)
//   counts    how many plants are in each of the five lists (placed and drawn are the same: what is out of sight is
//             never placed), at each view; this branch's page only
//   change    at views 1, 4 and 9: Inferred to Found and back, every frame timed until the change is over
//   sweep     at views 1, 4 and 9: the date sent to a new day 45 days on every 0.6 s for 6 s, every frame timed
//   cover     the three options of the choice "how thick the wild cover is", from one place on foot and from 30 m above it
//   memory    the JavaScript heap after a forced collection, at view 9 on High: before, after each of two minutes with the
//             layer and the date changed every two seconds, and after a minute with nothing changing
// The page's resolution scaler is held at full size, so a slower state shows as more milliseconds and not as fewer pixels.
// It writes what it measured as DIR/<run>-<page>-<level>.json and DIR/summary.md. It is not a check: it exits 0 whatever
// it measures. Every time is this Mac's, good to about a millisecond (docs/plants/README.md says how to read them).
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const OUT = path.resolve(arg('out', path.join(ROOT, '.harness', 'plants'))), BASE = arg('base'), LEVELS = arg('levels', 'high,medium,low').split(','), RUNS = Number(arg('runs', '2')), ONLY = arg('only', '');
if (!BASE) { console.error('give --base, a development page built from main'); process.exit(3); }
const PAGES = { main: path.resolve(BASE), plants: path.join(ROOT, 'dev.html') }, VIEWS = [1, 2, 3, 4, 5, 6, 7, 8, 9], MOVING = [1, 4, 9], REST = 2500;
const PLACE = { walk: [-1990, 1.5, 3004, -1500, 0, 2500, 1], above: [-2000, 30, 3000, -1500, 0, 2500, 0] }, COVER = ['thin', 'open', 'thick'];
mkdirSync(OUT, { recursive: true });
const SWEEP = '(()=>{let d=66;const t=setInterval(()=>{d=(d+45)%365;dev.day(d)},600);return dev.time(6000,0).then((r)=>{clearInterval(t);dev.day(66,1);return r})})()';
const CHURN = '(()=>{let d=66,l=0;const t=setInterval(()=>{d=(d+45)%365;dev.day(d);dev.layer(l=1-l)},2000);return new Promise((ok)=>setTimeout(()=>{clearInterval(t);dev.day(66,1);dev.layer(1,1);ok(1)},60000))})()';
const speed = (page, level) => {
  const s = [{ run: 'dev.quiet=1;dev.hold(1)', wait: 300 }];
  for (const v of VIEWS) {
    s.push({ key: 'Digit' + v, wait: 900 }, { id: `rest v${v}`, run: `dev.time(${REST})`, wait: 0 });
    if (page === 'plants') s.push({ id: `count v${v}`, run: 'dev.counts()', wait: 0 });
  }
  for (const v of MOVING) s.push({ key: 'Digit' + v, wait: 900 }, { id: `change v${v} down`, run: 'dev.change(0)', wait: 300 }, { id: `change v${v} up`, run: 'dev.change(1)', wait: 300 }, { id: `sweep v${v}`, run: SWEEP, wait: 600 });
  if (page === 'plants' && level === 'high') for (const [n, at] of Object.entries(PLACE)) for (let k = 0; k < 3; k++) s.push({ look: at, above: 1, run: `dev.pick(4,${k})`, wait: 900 }, { id: `cover ${COVER[k]} ${n}`, run: `dev.time(${REST})`, wait: 0 }, { id: `cover ${COVER[k]} ${n} count`, run: 'dev.counts()', wait: 0 });
  return s;
};
const memory = (page) => [{ key: 'Digit9', wait: 2000 }, { id: 'before', heap: 1, wait: 0 }, { run: CHURN, wait: 500 }, { id: 'after the first minute of changing', heap: 1, wait: 0 }, { run: CHURN, wait: 500 }, { id: 'after the second', heap: 1, wait: 0 },
  { run: 'new Promise((ok)=>setTimeout(()=>ok(1),60000))', wait: 0 }, { id: 'after a third minute with nothing changing', heap: 1, wait: 0 }];
const shot = (name, page, level, steps) => {
  const json = path.join(OUT, `${name}.json`);
  const r = spawnSync('node', [path.join(ROOT, 'tools', 'town', 'shot.mjs'), '--page', PAGES[page], '--level', level, '--out', OUT, '--json', json, '--timeout', '1200', '--steps', JSON.stringify(steps)], { encoding: 'utf8' });
  if (r.status !== 0) { console.error(r.stdout, r.stderr); process.exit(3); }
  const d = JSON.parse(readFileSync(json, 'utf8'));
  if (d.problems.length) console.error(`${name}: ${d.problems.length} problem(s) logged: ${d.problems[0]}`);
  return Object.fromEntries(d.results.filter((x) => x.step).map((x) => [x.step, x.heap !== undefined ? x.heap : x.value]));
};
const all = {}, mem = {};
for (let run = 1; run <= RUNS; run++) {
  if (ONLY !== 'memory') for (const level of LEVELS) for (const page of ['main', 'plants']) { all[`${run} ${page} ${level}`] = shot(`${run}-${page}-${level}`, page, level, speed(page, level)); console.error(`run ${run}, ${page}, ${level}: done`); }
  if (ONLY !== 'speed') for (const page of run === 1 ? ['main', 'plants'] : ['plants']) { mem[`${run} ${page}`] = shot(`${run}-${page}-memory`, page, 'high', memory(page)); console.error(`run ${run}, ${page}, memory: done`); }
}
// ---- the tables, in Markdown
const L = [], f = (v, n = 2) => (v === null || v === undefined ? '–' : v.toFixed(n)), runs = Array.from({ length: RUNS }, (_, i) => i + 1), two = (g) => runs.map(g).join(' / ');
const A = (run, page, level, id) => (all[`${run} ${page} ${level}`] || {})[id] || {};
if (ONLY !== 'memory') {
  L.push(`### At rest\n\nGPU milliseconds a frame (mean over ${REST / 1000} s), main and then this branch, ${RUNS} runs each (run 1 / run 2); a frame rate is given where it was under 59.5. ${A(1, 'plants', LEVELS[0], 'rest v1').res}, resolution held full.\n`);
  L.push('| view | ' + LEVELS.flatMap((l) => [`${l}: main`, `${l}: plants`, 'added']).join(' | ') + ' |\n|---|' + LEVELS.map(() => '--:|--:|--:').join('|') + '|');
  const cell = (page, l, v) => two((r) => { const m = A(r, page, l, `rest v${v}`); return f(m.gpuMs) + (m.fps < 59.5 ? ` (${f(m.fps, 0)} fps)` : ''); });
  const mean = (page, l, v) => runs.reduce((s, r) => s + (A(r, page, l, `rest v${v}`).gpuMs || 0), 0) / RUNS;
  for (const v of VIEWS) L.push(`| ${v} | ` + LEVELS.flatMap((l) => [cell('main', l, v), cell('plants', l, v), (mean('plants', l, v) - mean('main', l, v) >= 0 ? '+' : '−') + Math.abs(mean('plants', l, v) - mean('main', l, v)).toFixed(2)]).join(' | ') + ' |');
  L.push('\n### How many plants\n\nPlants in the five lists at each view (near crowns, middle crowns, far crowns, near tufts, far tufts), late May, Inferred, the cover "open"; run 1 / run 2. The detail level does not change them.\n');
  L.push('| view | ' + LEVELS.map((l) => `${l}: lists | all`).join(' | ') + ' |\n|---|' + LEVELS.map(() => '--:|--:').join('|') + '|');
  for (const v of VIEWS) L.push(`| ${v} | ` + LEVELS.map((l) => { const c = A(1, 'plants', l, `count v${v}`); return `${Array.isArray(c) ? c.join(', ') : '–'} | ` + two((r) => { const x = A(r, 'plants', l, `count v${v}`); return Array.isArray(x) ? x.reduce((p, q) => p + q, 0) : '–'; }); }).join(' | ') + ' |');
  for (const [what, title] of [['change', 'A change of layer'], ['sweep', 'A sweep of the date']]) {
    L.push(`\n### ${title}\n\n${what === 'change' ? 'Inferred to Found and back, every frame from the change to its end' : 'The date sent 45 days on every 0.6 s for 6 s'}: mean GPU ms, the frame rate, the lowest frame rate over any half second, the slowest frame in ms. Run 1 / run 2.\n`);
    L.push('| view | level | page | GPU ms | fps | lowest fps | slowest frame |\n|---|---|---|--:|--:|--:|--:|');
    for (const v of MOVING) for (const l of LEVELS) for (const page of ['main', 'plants']) for (const id of what === 'change' ? [`change v${v} down`, `change v${v} up`] : [`sweep v${v}`])
      L.push(`| ${v}${what === 'change' ? (id.endsWith('down') ? ', to Found' : ', to Inferred') : ''} | ${l} | ${page} | ${two((r) => f(A(r, page, l, id).gpuMs))} | ${two((r) => f(A(r, page, l, id).fps, 1))} | ${two((r) => f(A(r, page, l, id).fpsLowestHalfSecond, 1))} | ${two((r) => f(A(r, page, l, id).slowestFrameMs, 1))} |`);
  }
  L.push('\n### The three options of the cover\n\nOn High, from one place in the scrub on foot and from 30 m above it: GPU ms a frame and how many plants are drawn. Run 1 / run 2.\n\n| option | on foot: GPU ms | plants | from above: GPU ms | plants |\n|---|--:|--:|--:|--:|');
  for (const k of COVER) L.push(`| ${k} | ` + ['walk', 'above'].map((n) => `${two((r) => f(A(r, 'plants', 'high', `cover ${k} ${n}`).gpuMs))} | ${two((r) => { const x = A(r, 'plants', 'high', `cover ${k} ${n} count`); return Array.isArray(x) ? x.reduce((p, q) => p + q, 0) : '–'; })}`).join(' | ') + ' |');
}
if (ONLY !== 'speed') {
  L.push('\n### JavaScript\'s memory\n\nThe heap after a forced collection, at view 9 on High, in bytes.\n\n| | ' + Object.keys(mem).map((k) => (k.endsWith('main') ? 'main' : 'plants') + ', run ' + k[0]).join(' | ') + ' |\n|---|' + Object.keys(mem).map(() => '--:').join('|') + '|');
  for (const id of Object.keys(Object.values(mem)[0] || {})) L.push(`| ${id} | ` + Object.values(mem).map((m) => (m[id] || 0).toLocaleString('en-US')).join(' | ') + ' |');
}
writeFileSync(path.join(OUT, ONLY ? `summary-${ONLY}.md` : 'summary.md'), L.join('\n') + '\n');
console.log(L.join('\n'));
