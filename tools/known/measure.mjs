#!/usr/bin/env node
// ============================================================================
// What asking and Homer's lines cost (work order 012, "Measure")
// ============================================================================
//   cd source && npm run build:dev                                      first: writes ../dev.html (never committed)
//   node tools/known/measure.mjs --part night|pick|heap [--level high|low] [--page dev.html] [--round 1]
// night: views 1, 3 and 9 and a look at Orion, at 23.5 h on a night when Orion is up, with Homer's lines off and on, each timed
//   for three seconds by the page's own stats after a rest (after tools/sky/night.mjs). On a page without the lines only "off".
// pick: at views 7, 8 and 9 and at the night sky: how long one press takes (the first, and the mean of 200), and the frames
//   of the second after a press, beside a second with no press, five of each. heap: the JavaScript heap round 200 presses.
// Each part takes about a minute. Run them one at a time: two browsers share the GPU and spoil each other's figures
// (docs/measure/README.md). It adds its rows to docs/known/data/measure.json. A reading that did not come is null: nothing is claimed for it.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const part = arg('part', 'pick'), level = arg('level', 'high'), page = arg('page', 'dev.html'), round = +arg('round', 1), old = page.includes('base'), steps = [], rows = [];
const timed = (id, ms, warm = 300, before = '') => ({ id, run: `(async()=>{${before};const r=await dev.time(${ms},${warm});return{mean:r.meanFrameMs,longest:r.slowestFrameMs,over33:r.framesOver33Ms,fps:r.fps,gpu:r.gpuMs,res:r.res}})()`, wait: 50 });
const orion = "(()=>{const s=dev.state();dev.look(-135,60,6300,-135-74.4,60+40.7,6300+52.9);return 1})()"; // where Alnilam stands at that hour from there
if (part === 'night') for (const v of [1, 3, 9, 'Orion']) for (const on of old ? [0] : [0, 1]) steps.push({ run: `dev.day(300,1);dev.hour(23.5);${old ? '' : `dev.homer(${on});`}1`, wait: 100 }, v === 'Orion' ? { run: orion, wait: 2500 } : { key: 'Digit' + v, wait: 2500 }, timed(`view ${v}, lines ${on ? 'on' : 'off'}`, 3000));
if (part === 'pick') for (const v of [7, 8, 9, 'the night sky']) {
  steps.push(...(typeof v === 'number' ? [{ key: 'Digit' + v, wait: 2500 }] : [{ run: 'dev.day(300,1);dev.hour(23.5);1', wait: 100 }, { run: orion, wait: 2500 }]));
  steps.push({ id: `${typeof v === 'number' ? 'view ' : ''}${v}, one press`, run: "(()=>{const t=performance.now();dev.ask();const a=performance.now();const k=dev.state().asked;for(let i=0;i<200;i++)dev.ask();const b=performance.now();dev.askOff();return{first:+(a-t).toFixed(3),mean200:+((b-a)/200).toFixed(4),answer:k.id}})()", wait: 300 });
  for (let i = 1; i <= 5; i++) steps.push(timed(`${v}, no press ${i}`, 1000, 0), timed(`${v}, after a press ${i}`, 1000, 0, 'dev.askOff();dev.askAt(0,0)'), { run: 'dev.askOff()', wait: 50 });
}
if (part === 'heap') { steps.push({ key: 'Digit7', wait: 1500 }, { run: 'dev.askAt(0,0);dev.askAt(0,0);1', wait: 1500 }, { id: 'before', heap: 1, wait: 50 }); for (let i = 1; i <= 3; i++) steps.push({ run: "(()=>{for(let i=0;i<200;i++){dev.askAt((i%20)/10-1,(i%7)/4-.8);dev.askOff()}return 1})()", wait: 1500 }, { id: `after ${i * 200} presses`, heap: 1, wait: 50 }); for (let i = 1; i <= 2; i++) steps.push({ run: '1', wait: 1500 }, { id: `the same time with no press, ${i}`, heap: 1, wait: 50 }); steps.push({ run: 'dev.day(300,1);dev.hour(23.5);1', wait: 100 }, { run: orion, wait: 1500 }, { id: 'the night sky, before', heap: 1, wait: 50 }, { run: "(()=>{for(let i=0;i<200;i++){dev.askAt((i%20)/10-1,(i%7)/4-.8);dev.askOff()}return 1})()", wait: 1500 }, { id: 'the night sky, after 200 presses', heap: 1, wait: 50 }); }
const tmp = mkdtempSync(path.join(tmpdir(), 'known-')), sf = path.join(tmp, 's.json'), jf = path.join(tmp, 'o.json'); writeFileSync(sf, JSON.stringify(steps));
const r = spawnSync('node', [path.join(root, 'tools/town/shot.mjs'), '--page', page, '--level', level, '--size', '1600x900', '--nohud', '--out', path.join(tmp, 'pics'), '--steps-file', sf, '--json', jf, '--timeout', '150'], { encoding: 'utf8' });
let res = []; try { res = JSON.parse(readFileSync(jf, 'utf8')).results; } catch { console.error('no result: ' + (r.stderr || r.stdout || '').slice(-400)); }
for (const s of steps) if (s.id) { const hit = res.find((x) => x.step === s.id); rows.push({ part, page: old ? 'main' : 'this branch', level, round, what: s.id, ...(hit ? (hit.heap !== undefined ? { bytes: hit.heap } : hit.value || { missing: true }) : { missing: true }) }); }
const out = path.join(root, 'docs', 'known', 'data', 'measure.json'), was = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : { about: 'Written by tools/known/measure.mjs on one Mac, headless Chrome, 1600x900 (work order 012). mean, longest: the frame in ms; gpu: the engine\'s own figure, ms; first, mean200: one press, ms.', rows: [] };
const id = (q) => [q.part, q.page, q.level, q.round, q.what].join('|'), mine = new Set(rows.map(id)); was.rows = was.rows.filter((q) => !mine.has(id(q))).concat(rows); was.when = new Date().toISOString().slice(0, 10);
mkdirSync(path.dirname(out), { recursive: true }); writeFileSync(out, '{\n "about": ' + JSON.stringify(was.about) + ',\n "when": ' + JSON.stringify(was.when) + ',\n "rows": [\n' + was.rows.map((q) => '  ' + JSON.stringify(q)).join(',\n') + '\n ]\n}\n');
for (const q of rows) console.log(JSON.stringify({ ...q, part: undefined, page: undefined, level: undefined, round: undefined }));
console.log(`${part}, ${old ? 'main' : 'this branch'}, ${level}, round ${round}: ${rows.length} readings, ${rows.filter((q) => q.missing).length} missing`);
