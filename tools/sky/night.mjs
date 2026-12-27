#!/usr/bin/env node
// ============================================================================
// Night and twilight, timed: what the views check does not see (work order 011, "Measure")
// ============================================================================
//   cd source && npm run build:dev            first: writes ../dev.html (never committed)
//   node tools/sky/night.mjs --tag NAME [--levels high,medium,low] [--views 1,3,9] [--case name=day ...] [--page dev.html]
// At each view and each of Dawn, Dusk and Night it lets the hour glide there, waits, and then times every frame for three
// seconds with the page's own stats (dev.time() in source/src/dev.js): the mean frame, the longest frame, the engine's GPU
// figure and the size the scaler drew at. The scaler runs as in a visit. A --case sets the date first (a day counted from
// the spring equinox), so that a night with a full moon and one with none can be timed; with none given it times the day
// the world opens on. One browser a level, one at a time: two browsers share the GPU and spoil each other's figures
// (docs/measure/README.md). Writes docs/sky/data/night-NAME.json. A reading that did not come is written as null and
// nothing is claimed for it.
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const all = (n) => process.argv.flatMap((a, i) => (a === '--' + n ? [process.argv[i + 1]] : []));
const TAG = arg('tag', 'run'), LEVELS = arg('levels', 'high,medium,low').split(','), VIEWS = arg('views', '1,3,9').split(',').map(Number), PAGE = arg('page', 'dev.html');
const CASES = all('case').map((c) => { const [name, day] = c.split('='); return { name, day: Number(day) }; }); if (!CASES.length) CASES.push({ name: 'the day the world opens on', day: null });
const MOMENTS = [['Dawn', 0], ['Dusk', 4], ['Night', 5]];
const tmp = mkdtempSync(path.join(tmpdir(), 'night-')), out = { tag: TAG, page: PAGE, when: new Date().toISOString(), size: '1600x900', floor: { fps: 55, scale: 60 }, rows: [] };
for (const level of LEVELS) {
  const steps = [];
  for (const c of CASES) for (const v of VIEWS) for (const [name, i] of MOMENTS) {
    steps.push({ key: 'Digit' + v, wait: 300 });
    if (c.day !== null) steps.push({ run: `dev.day(${c.day}, 1)`, wait: 200 });
    steps.push({ run: `document.querySelectorAll('#t button')[${i}].click()`, wait: 6000 });
    steps.push({ id: `${c.name}|${v}|${name}`, run: `dev.time(3000, 300).then((r) => ({ meanFrameMs: r.meanFrameMs, slowestFrameMs: r.slowestFrameMs, over33: r.framesOver33Ms, fps: r.fps, gpuMs: r.gpuMs, res: r.res, line: document.getElementById('i').textContent, hour: dev.state().hour, day: dev.state().day, sky: dev.sky ? dev.sky() : null }))`, wait: 100 });
  }
  const sf = path.join(tmp, `steps-${level}.json`), jf = path.join(tmp, `out-${level}.json`); writeFileSync(sf, JSON.stringify(steps));
  const r = spawnSync('node', [path.join(ROOT, 'tools/town/shot.mjs'), '--page', PAGE, '--level', level, '--nohud', '--out', path.join(ROOT, '.harness/views/011/night-' + TAG), '--steps-file', sf, '--json', jf, '--timeout', '900'], { encoding: 'utf8' });
  let res = []; try { res = JSON.parse(readFileSync(jf, 'utf8')).results; } catch { console.error(`${level}: no result (${(r.stderr || r.stdout || '').slice(-300)})`); }
  for (const c of CASES) for (const v of VIEWS) for (const [name] of MOMENTS) {
    const hit = res.find((x) => x.step === `${c.name}|${v}|${name}`), val = hit && hit.value && typeof hit.value === 'object' ? hit.value : null, pct = val && /\((\d+)%\)/.exec(val.line || '');
    out.rows.push({ level, case: c.name, day: c.day, view: v, moment: name, meanFrameMs: val ? val.meanFrameMs : null, slowestFrameMs: val ? val.slowestFrameMs : null, framesOver33Ms: val ? val.over33 : null, fps: val ? val.fps : null, gpuMs: val ? val.gpuMs : null, res: val ? val.res : null, scalePercent: pct ? Number(pct[1]) : null, hour: val ? val.hour : null, moon: val && val.sky ? val.sky.moon : null });
  }
}
mkdirSync(path.join(ROOT, 'docs/sky/data'), { recursive: true });
writeFileSync(path.join(ROOT, 'docs/sky/data', `night-${TAG}.json`), JSON.stringify(out, null, 1) + '\n');
console.log('level   case                          view moment  mean ms  longest  >33ms   fps   GPU ms  size');
for (const r of out.rows) console.log(`${r.level.padEnd(7)} ${r.case.padEnd(29)} ${r.view}    ${r.moment.padEnd(6)} ${r.meanFrameMs === null ? ' missing' : String(r.meanFrameMs).padStart(8)} ${r.slowestFrameMs === null ? ' missing' : String(r.slowestFrameMs).padStart(8)} ${String(r.framesOver33Ms ?? '-').padStart(6)} ${String(r.fps ?? '-').padStart(5)} ${String(r.gpuMs ?? '-').padStart(8)}  ${r.res || 'missing'}${r.scalePercent === null ? '' : ` (${r.scalePercent}%)`}`);
const bad = out.rows.filter((r) => r.fps !== null && (r.fps < 55 || (r.scalePercent !== null && r.scalePercent < 60))), miss = out.rows.filter((r) => r.fps === null);
console.log(`${out.rows.length} readings; ${miss.length} missing; ${bad.length} under the floor of 55 fps or 60% of the width`);
