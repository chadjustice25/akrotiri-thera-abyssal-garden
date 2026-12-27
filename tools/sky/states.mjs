#!/usr/bin/env node
// ============================================================================
// The table of states of the sky (docs/sky/README.md §11): every cell driven in the page and judged
// ============================================================================
//   cd source && npm run build:dev && cd .. && node tools/sky/states.mjs     about a minute; exit 0 only if every cell holds
//
// Eight states of the page (rows) by the six ways the sky can be asked to change (columns): forty-eight cells. Each cell is
// set up in dev.html, the change is made by its key (by its button or slider when the menu is open), and the page's
// answers are read before, while it moves and at rest. What each must hold is in judge(). No picture is taken or judged:
// this reads numbers. Four browsers share the rows. Writes docs/sky/data/states.json.
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { ROOT } from './lib.mjs';

const ROWS = ['by day, in the air', 'at night, in the air', 'on foot in the town', 'under water', 'the menu open', 'while a glide of the hour is running', 'at the seam of the year', 'the sun or the moon on the horizon'];
const COLS = ['the hour', 'the date', 'the year', 'the layer', 'the dig', 'the size of the discs'];
// runs in the page: one cell
const cell = async (r, c) => {
  const $ = (s) => document.querySelector(s), W = (ms) => new Promise((f) => setTimeout(f, ms)), btn = (row, i) => $('#' + row).querySelectorAll('button')[i].click();
  const key = (code) => { for (const t of ['keydown', 'keyup']) dispatchEvent(new KeyboardEvent(t, { code, bubbles: true })); };
  const read = () => { const s = dev.state(), k = s.sky; return { hour: s.hour, day: s.day, year: s.year, layer: s.layer, dig: s.dig, y: +s.y.toFixed(1), walk: !!s.walk, menu: document.body.className === 'm', jd: k.jd, sun: [k.sun.alt, k.sun.az], moon: [k.moon.alt, k.moon.az], lit: k.moon.lit, age: k.moon.age, row: $('#zm').textContent, discs: k.discs, wide: k.moon.halfWidth }; };
  const rest = async (max = 20) => { let a = '', n = 0; for (let i = 0; i < max * 10 && n < 3; i++) { await W(80); const s = read(), b = [s.hour, s.day, s.year, s.layer].join(); n = b === a ? n + 1 : 0; a = b; } return read(); };
  const air = () => dev.look(-30, 60, 5900, -30, 30, 5400), open = r === 4;
  // the moon's light must be the new hour's after one jump of the hour, not the last one's (a fault of D102's first trial)
  let light = null;
  if (c === 5) { dev.day(80, 1); dev.hour(12); await W(80); dev.hour(23); await W(80); light = [dev.sky().discs.moonLight]; dev.skyParts(1, 1); light.push(dev.sky().discs.moonLight);
    dev.day(22, 1); dev.hour(19.92665); await W(80); const k = dev.sky(); light.push(k.moon.alt, k.discs.moonLight); }
  btn('sm', 2);
  // the same start for every cell
  for (let i = 0; i < 20 && document.body.className === 'm'; i++) { $('#d').click(); await W(150); }
  dev.dig('today', 1); dev.layer(1, 1); dev.year(1628); dev.day(80, 1); dev.hour(12); btn('t', 1); air(); await W(100);
  if (r === 1) { dev.hour(23.5); btn('t', 5); }
  if (r === 2) dev.look(-30, 1.7, 5700, -30, 30, 5400, 1);
  if (r === 3) { dev.hour(23.5); btn('t', 5); dev.look(-2500, -4, 9500, -2500, 30, 9000); }
  if (r === 6) dev.day(364, 1);
  if (r === 7) { const b = c % 2 ? 'moon' : 'sun'; let lo = 17, hi = 21; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; dev.hour(m); if ((dev.sky()[b].alt > 0) === (b === 'sun')) lo = m; else hi = m; } }
  if (c === 4) dev.layer(0, 1);
  if (open) { key('Escape'); await W(500); }
  let from = await rest();
  if (r === 5) { btn('t', 3); await W(120); from = read(); }
  // the change, by its own way in
  let want = {};
  if (c === 0) { if (open) btn('t', 3); else key('KeyT'); }
  if (c === 1) { if (open) { const f = $('#f'); f.value = 200; f.oninput(); want.day = 200; } else { key('BracketRight'); want.day = ((r === 6 ? 364 : 80) + 7) % 365; } }
  if (c === 2) { dev.year(1640); want.year = 1640; }
  if (c === 3) { if (open) btn('r', 0); else key('KeyK'); want.layer = 0; }
  if (c === 4) { if (open) $('#dg').querySelector('button').click(); else key('KeyR'); }
  // (the size has no key, only its buttons; it is read in the same breath, before any frame is drawn)
  let sizes = null; if (c === 5) sizes = [1, 0, 2, 0].map((i) => { btn('sm', i); return [[1, 2, 4][i], read().discs, +localStorage.theraDiscs]; });
  // (a play asked for behind the menu waits until the viewer is back in the world)
  if (open && c === 4) { await W(300); want.waits = dev.state().waiting === -2 && read().dig === from.dig; $('#d').click(); }
  await W(c === 4 ? 900 : 60); const mid = read(), to = c === 4 && r !== 5 ? mid : await rest(); let marks = null, back = null;
  if (open && c === 1) { marks = []; for (let i = 0; i < 4; i++) { btn('n', i); marks.push((await rest()).day); } }
  if (c === 2) { dev.year(1628); back = await rest(); }
  if (c === 4) { dev.layer(1, 1); await W(200); }
  const T = [...$('#t').querySelectorAll('button')].findIndex((b) => b.className === 'on');
  btn('sm', 2);
  return { r, c, from, mid, to, want, marks, back, light, sizes, named: r === 7 && c ? -1 : T };
};
const HEIGHT = { 0: 1.594, 3: 8.586, 4: -3.94 }, HOUR = { 1: 12, 5: 23.5 };
function judge({ r, c, from, mid, to, want, marks, back, light, sizes, named }) {
  const bad = [], need = (ok, what) => { if (!ok) bad.push(what); }, same = (a, b) => JSON.stringify([a.jd, a.sun, a.moon, a.lit]) === JSON.stringify([b.jd, b.sun, b.moon, b.lit]);
  for (const s of [from, mid, to]) need([s.jd, ...s.sun, ...s.moon, s.lit, s.age].every(Number.isFinite), 'a number that is none');
  if (r === 2) need(to.walk, 'not on foot'); if (r === 3) need(to.y < 0, 'not under water'); need(to.menu === (r === 4 && c !== 4), 'the menu is not as the row says');
  if (r === 5) need(from.hour > 12 && from.hour < 18, 'no glide was running');
  if (r === 7) need(Math.abs((c % 2 ? from.moon : from.sun)[0]) < 0.05, 'nothing on the horizon');
  for (const s of back ? [to, back] : [to]) if (named >= 0) need(named in HEIGHT ? Math.abs(s.sun[0] - HEIGHT[named]) < 0.01 : named in HOUR ? s.hour === HOUR[named] : true, 'the hour left its named moment');
  if (c === 0) { need(to.hour !== from.hour && to.jd !== from.jd, 'the hour did not move'); need(mid.hour !== to.hour, 'no glide was seen'); }
  if (c === 1) { need(to.day === want.day, 'not on the day asked for'); need(to.row !== from.row, 'the moon\'s words did not follow'); if (r !== 6) need(Math.abs(to.jd - from.jd - (want.day - from.day)) < 1, 'not that many days on'); }
  if (c === 2) { need(to.year === want.year && Math.abs(from.jd - to.jd - 12 * 365.2422) < 2, 'not that many years back'); need(r === 5 || same(from, back), 'not the same sky on the way back'); }
  need(from.layer === (c === 4 ? 0 : 1) && from.year === 1628, 'a wrong start'); if (c === 3) need(to.layer === 0, 'the layer did not change'); if (c === 4) { need(mid.dig !== from.dig, 'the dig did not play'); if (r === 4) need(want.waits, 'the dig did not wait for the menu'); }
  if (c > 2 && r !== 5) need(same(from, mid) && same(from, to), 'the sky moved');
  need(from.discs.times === 4, 'the discs did not start at 4 times');
  if (c === 5) {
    for (const [n, d, kept] of sizes) need(d.times === n && Math.abs(d.moon - n * from.wide) < 0.002 && Math.abs(d.sun / n - 0.264) < 0.006 && kept === n, `the discs are not ${n} times as wide at once, or the choice is not kept`);
    need(to.discs.times === 1, 'the discs did not stay as chosen'); need(light[0] > 0 && light[0] === light[1], `the moon's light is one change behind: ${light}`);
    need(light[2] < -0.1 && light[2] > -0.4 && light[3] > 0, `the moon has no light although its upper half stands over the horizon: ${light}`);
  }
  if (marks) need(marks.join() === '0,94,186,274', 'the four marks: days ' + marks);
  const age = Math.round(to.age); if (c !== 4) need(to.row.endsWith(`, ${age} ${age === 1 ? 'day' : 'days'} old`), `the moon's words say "${to.row}", the model ${to.age} days`);
  return bad;
}
const dir = mkdtempSync(path.join(tmpdir(), 'sky-states-'));
const run = (rows, i) => new Promise((done) => {
  const steps = path.join(dir, `s${i}.json`), out = path.join(dir, `o${i}.json`);
  writeFileSync(steps, JSON.stringify(rows.flatMap((r) => COLS.map((_, c) => ({ run: `(${cell})(${r},${c}).then(JSON.stringify)`, wait: 0 })))));
  const p = spawn('node', [path.join(ROOT, 'tools/town/shot.mjs'), '--level', 'low', '--size', '800x450', '--out', dir, '--steps-file', steps, '--json', out], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] });
  p.on('exit', (code) => { try { done(JSON.parse(readFileSync(out, 'utf8')).results.map((x) => { try { return JSON.parse(x.value); } catch { return { error: String(x.value) }; } })); } catch (e) { done([{ error: `the browser run ended with ${code}: ${e.message}` }]); } });
});
const got = (await Promise.all([0, 2, 4, 6].map((r) => run([r, r + 1], r)))).flat(); let bad = 0;
for (const g of got) { g.faults = g.error ? [g.error] : judge(g); if (g.faults.length) bad++; console.log(g.faults.length ? 'FAIL' : 'ok  ', g.error ? '' : `${ROWS[g.r]} | ${COLS[g.c]} changes`, g.faults.join('; ')); }
writeFileSync(path.join(ROOT, 'docs/sky/data/states.json'), JSON.stringify({ note: 'Written by tools/sky/states.mjs: each cell before the change, while it moved and at rest.', rows: ROWS, columns: COLS, cells: got }, null, 1) + '\n');
const ok = got.length === ROWS.length * COLS.length && !bad; console.log(ok ? 'PASS states: all 48 cells hold' : `FAIL states: ${bad} of ${got.length} cells (48 wanted)`); process.exit(ok ? 0 : 1);
