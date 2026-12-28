#!/usr/bin/env node
// ============================================================================
// Asks the page how a thing is known, in every state it can be in, and compares (work order 012; Mac only)
// ============================================================================
//   cd source && npm run build:dev; then node tools/known/states.mjs [--only found,desk,...] [--json FILE] [--shots DIR]
// Every group is one run of tools/town/shot.mjs, which opens dev.html in headless Chrome and reads dev.state(); up to
// three run at the same time, for nothing here is timed. A row is a state and a way in: what was expected, what came back.
// Exit 0 when every row agrees, 1 when one differs, 3 when a run gave nothing.
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, rmSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { groups } from './states-steps.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), arg = (n) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : null; };
const only = arg('only') ? arg('only').split(',') : Object.keys(groups), tmp = mkdtempSync(path.join(tmpdir(), 'known-states-')), shots = path.resolve(arg('shots') || path.join(root, '.harness', 'views', 'known'));
process.on('exit', () => rmSync(tmp, { recursive: true, force: true }));
const one = (name) => new Promise((done) => {
  const g = groups[name], sf = path.join(tmp, name + '-steps.json'), jf = path.join(tmp, name + '.json'); mkdirSync(path.join(shots, name), { recursive: true });
  writeFileSync(sf, JSON.stringify(g.steps.map(({ expect, state, way, ...s }) => s)));
  const p = spawn('node', [path.join(root, 'tools', 'town', 'shot.mjs'), '--steps-file', sf, '--json', jf, '--out', path.join(shots, name), '--timeout', '240', ...(g.args || [])], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = ''; p.stdout.on('data', (d) => { log += d; }); p.stderr.on('data', (d) => { log += d; });
  p.on('exit', () => {
    let r; try { r = JSON.parse(readFileSync(jf, 'utf8')); } catch { console.log(`${name}: no result\n${log.slice(-1500)}`); done({ name, rows: [], dead: 1 }); return; }
    const vals = new Map(r.results.filter((x) => x.run).map((x) => [x.step, x.value])), rows = [];
    for (const s of g.steps) if (s.expect !== undefined) { const v = vals.get(s.name || s.id), e = typeof s.expect === 'function' ? s.expect(v, vals) : { ok: JSON.stringify(v) === JSON.stringify(s.expect), want: s.expect, got: v }; rows.push({ group: name, state: s.state || s.id, way: s.way || '', ...e }); }
    done({ name, rows, problems: r.problems });
  });
});
const queue = [...only], all = []; let bad = 0, dead = 0;
await Promise.all([0, 1, 2].map(async () => { while (queue.length) { const n = queue.shift(); if (!groups[n]) { console.error('no group ' + n); process.exit(3); } all.push(await one(n)); } }));
all.sort((a, b) => only.indexOf(a.name) - only.indexOf(b.name));
const show = (v) => (typeof v === 'string' ? v : JSON.stringify(v));
for (const g of all) { if (g.dead) dead = 1; console.log(`\n== ${g.name}`); for (const r of g.rows) { if (!r.ok) bad++; console.log(`${r.ok ? 'ok  ' : 'DIFF'} ${r.state}${r.way ? ' · ' + r.way : ''}\n       expected ${show(r.want)}\n       came back ${show(r.got)}`); } for (const p of g.problems || []) { bad++; console.log('PROBLEM ' + p.slice(0, 400)); } }
if (arg('json')) writeFileSync(path.resolve(arg('json')), JSON.stringify(all, null, 1) + '\n');
const n = all.reduce((a, g) => a + g.rows.length, 0); console.log(`\n${dead ? 'ERROR' : bad ? 'FAIL' : 'PASS'} known/states: ${n - bad} of ${n} rows as expected`); process.exit(dead ? 3 : bad ? 1 : 0);
