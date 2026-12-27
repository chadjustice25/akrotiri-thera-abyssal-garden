#!/usr/bin/env node
// ============================================================================
// The stills of the sky's record (work order 011, "Done when")
// ============================================================================
//   cd source && npm run build:dev            first: writes ../dev.html (never committed)
//   node tools/sky/stills.mjs [--plan]        --plan prints the dates and hours and takes no picture
// From view 9 and view 3: noon, Golden, Dusk, the middle of twilight, Night with a full moon, Night with no moon and
// Dawn, at the summer and the winter solstice of 1628 BCE, at the summer solstice of 1800 BCE and at the winter solstice
// of 1500 BCE. The dates come from the page's own model: the solstice is the day the sun stands highest or lowest at
// noon; the full moon and the new moon are the nights nearest it on which the moon is most and least lit at 23.5 h
// (the full moon must be up); the middle of twilight is the evening hour at which the sun is 9 degrees under the
// horizon. The pictures go to .harness/views/011/stills/ (ignored by git); what the page said of each instant goes to
// docs/sky/data/stills.json. One browser at a time (docs/measure/README.md).
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { page, ROOT } from './lib.mjs';

const P = page(), DEG = Math.PI / 180, PLAN = process.argv.includes('--plan');
const at = (y, d, h) => { P.skySet(y, d, h); return { sun: P.SKGEO[0] / DEG, moon: P.SKGEO[1] / DEG, lit: P.SK.lit }; };
const SETS = [[1628, 'summer'], [1628, 'winter'], [1800, 'summer'], [1500, 'winter']], plan = [];
for (const [y, season] of SETS) {
  let sol = 0, best = season === 'summer' ? -99 : 99;
  for (let d = 0; d < 365; d++) { const a = at(y, d, 12).sun; if (season === 'summer' ? a > best : a < best) { best = a; sol = d; } }
  let full = sol, fl = -1, none = sol, nl = 9;
  for (let k = -15; k <= 15; k++) { const d = (sol + k + 365) % 365, a = at(y, d, 23.5); if (a.moon > 5 && a.lit > fl) { fl = a.lit; full = d; } if (a.lit < nl) { nl = a.lit; none = d; } }
  let tw = 15; while (tw < 23.5 && at(y, sol, tw).sun > -9) tw += 0.005;
  plan.push({ year: y, season, solstice: sol, noonSun: +best.toFixed(2), fullMoon: full, fullLit: +fl.toFixed(3), fullMoonUp: +at(y, full, 23.5).moon.toFixed(1), noMoon: none, noLit: +nl.toFixed(3), noMoonUp: +at(y, none, 23.5).moon.toFixed(1), twilight: +tw.toFixed(3) });
}
console.log(plan.map((p) => JSON.stringify(p)).join('\n'));
if (PLAN) process.exit(0);

const HIDE = "document.querySelectorAll('body div').forEach(d=>{if(/^Choices for Chad|^work order 003/.test(d.textContent))d.style.visibility='hidden'})";
const SAY = "(()=>{const k=dev.sky();return {julian:k.julian,seasonal:k.seasonal,sun:k.sun,moon:k.moon,year:k.year}})()";
const out = path.join(ROOT, '.harness/views/011/stills'), tmp = mkdtempSync(path.join(tmpdir(), 'stills-')), all = [];
mkdirSync(out, { recursive: true });
for (const p of plan) {
  const tag = `${p.year}-${p.season}`, steps = [{ run: HIDE + `;dev.year(${p.year});1`, wait: 1000 + Math.abs(p.year - 1628) / 12 * 1000 + 1500 }];
  const click = (i) => `document.querySelectorAll('#t button')[${i}].click();1`;
  for (const v of [9, 3]) {
    const n = (m) => `${tag}-view${v}-${m}`;
    steps.push({ key: 'Digit' + v, wait: 600 }, { run: `dev.day(${p.solstice},1);1`, wait: 300 });
    for (const [m, i] of [['noon', 1], ['golden', 3], ['dusk', 4]]) steps.push({ run: click(i), wait: 6000 }, { run: SAY, name: n(m) });
    steps.push({ run: `dev.hour(${p.twilight});1`, wait: 2500 }, { run: SAY, name: n('twilight') });
    steps.push({ run: `dev.day(${p.fullMoon},1);dev.hour(23.5);1`, wait: 2500 }, { run: SAY, name: n('night-full-moon') });
    steps.push({ run: `dev.day(${p.noMoon},1);dev.hour(23.5);1`, wait: 2500 }, { run: SAY, name: n('night-no-moon') });
    steps.push({ run: `dev.day(${p.solstice},1);1`, wait: 300 }, { run: click(0), wait: 6000 }, { run: SAY, name: n('dawn') });
  }
  const sf = path.join(tmp, tag + '.json'), jf = path.join(tmp, tag + '-out.json'); writeFileSync(sf, JSON.stringify(steps));
  const r = spawnSync('node', [path.join(ROOT, 'tools/town/shot.mjs'), '--page', 'dev.html', '--nohud', '--out', out, '--steps-file', sf, '--json', jf], { encoding: 'utf8', maxBuffer: 1 << 28 });
  const last = (r.stdout || '').trim().split('\n').pop(); console.log(`${tag}: ${last}`);
  let res = []; try { res = JSON.parse(readFileSync(jf, 'utf8')).results; } catch { console.error(`${tag}: no result`); }
  // each picture's step follows the run step that asked the page what it shows
  for (let i = 0; i < res.length; i++) if (res[i].value && res[i].value.julian) all.push({ picture: res[i].step + '.jpg', ...res[i].value, run: last });
}
writeFileSync(path.join(ROOT, 'docs/sky/data/stills.json'), JSON.stringify({ when: new Date().toISOString(), plan, stills: all }, null, 1) + '\n');
console.log(`${all.length} stills' instants written to docs/sky/data/stills.json; pictures in .harness/views/011/stills/`);
