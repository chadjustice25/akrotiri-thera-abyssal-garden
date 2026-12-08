#!/usr/bin/env node
// ============================================================================
// Checks the dig's years in tools/town/town.json against the table they were copied from (work order 009)
// ============================================================================
//   node tools/town/dig-check.mjs
// It reads section 2 of docs/research/verification/T8.md ("The order of excavation, as checked") and tools/town/town.json,
// and compares every id and every street and square that the table names with its row, cell by cell: the year (and the
// day where the table gives one), how sure, the grade, the label and the row's number. It prints the table it compared,
// then which ids the page draws in the Found layer and which in Inferred.
// Exit 0 only when every cell agrees, no id or open space of the table is missing from the data, no record in the
// data points at a row that does not name it, no two streets, squares or terraces share a label, and the pithos takes the
// year of the square it stands in. Exit 1 otherwise; the last line is the result.
// It parses the table on its own and shares no code with whatever wrote the records.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..', '..');
const T = JSON.parse(readFileSync(path.join(here, 'town.json'), 'utf8')), TRC = JSON.parse(readFileSync(path.join(here, 'traced.json'), 'utf8'));
const md = readFileSync(path.join(root, 'docs', 'research', 'verification', 'T8.md'), 'utf8').split('\n');
const bad = [], say = (m) => bad.push(m);

// ---- the table: the lines that start with "| " between the heading of section 2 and the next heading
const h2 = md.findIndex((l) => /^## 2\. The order of excavation, as checked/.test(l));
if (h2 < 0) { console.log('FAIL dig-check: section 2 of T8.md not found'); process.exit(1); }
const lines = []; for (let i = h2 + 1; i < md.length && !md[i].startsWith('## '); i++) if (md[i].startsWith('| ')) lines.push(md[i]);
const cells = lines.map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));
const head = cells.shift();
if (head.join('|') !== 'Year begun|Label (town.json)|id|How sure|Grade|Report #|What touched it first, and the source') say(`the table's heading has changed: ${head.join(' | ')}`);
const ticks = (s) => [...s.matchAll(/`([a-z0-9_]+)`(?:–`([a-z0-9_]+)`)?/g)].flatMap((m) => {
  if (!m[2]) return [m[1]];
  // a range of ids such as `de1`–`de3`
  const a = m[1].match(/^(.*?)(\d+)$/), b = m[2].match(/^(.*?)(\d+)$/);
  if (!a || !b || a[1] !== b[1]) { say(`cannot read the range ${m[0]}`); return [m[1], m[2]]; }
  return Array.from({ length: Number(b[2]) - Number(a[2]) + 1 }, (_, k) => a[1] + (Number(a[2]) + k));
});
const rows = cells.map((c, i) => {
  const [year, labelCell, idCell, sure, grade] = c, n = i + 1;
  if (c.length !== 7) say(`row ${n} has ${c.length} cells, not 7`);
  // the label cell of the last row lists its ids after a colon; every other row names its ids in the id cell
  const listed = idCell === '—' && labelCell.includes('`');
  const label = listed ? labelCell.slice(0, labelCell.indexOf(':')) : labelCell;
  const ids = listed ? ticks(labelCell.slice(labelCell.indexOf(':'))) : ticks(idCell);
  let begun, day;
  const m = year.match(/^(\d{4})(?:, (.+))?$/), r = year.match(/^(\d{4})–(\d{4})$/);
  if (m) { begun = Number(m[1]); day = m[2]; } else if (r) begun = [Number(r[1]), Number(r[2])]; else if (year === 'unknown') begun = null; else say(`row ${n}: cannot read the year "${year}"`);
  const want = { begun, ...(day ? { day } : {}), sure, grade, label, t8: n };
  return { n, year, label, ids, sure, grade, want };
});

// ---- the data
const masses = Object.fromEntries(Object.entries(T.masses).filter(([k]) => k !== 'about'));
const share = Object.fromEntries(TRC.buildings.map((b) => [b.id, b.shareOnDrawnWalls]));
// the layer the page draws a mass in follows from its status, as tools/town/build.mjs decides it
const layerOf = (id) => ((masses[id].status || (share[id] >= T.trace.excavatedIfShareAtLeast ? 'excavated' : 'reconstructed')) === 'excavated' ? 'Found' : 'Inferred');
const open = [...T.open.squares.map((o) => ({ kind: 'square', o })), ...T.open.streets.map((o) => ({ kind: 'street', o }))];
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b, Object.keys(a));
const keys = (o) => Object.keys(o).sort().join(',');
const agree = (rec, want) => rec && keys(rec) === keys(want) && same(want, rec);
// (what was compared is remembered as the record itself, not by its label: a second street or square with a label already
// seen would otherwise pass unread. Found by the review of work order 009.)
const out = [], seen = new Set();
for (const [what, list] of [['street or square', open.map((q) => q.o)], ['terrace', T.open.terraces]]) for (const o of list) if (list.filter((p) => p.label === o.label).length > 1 && list.find((p) => p.label === o.label) === o) say(`more than one ${what} in town.json is labelled "${o.label}"`);
for (const r of rows) {
  const things = [];
  for (const id of r.ids) {
    seen.add('mass:' + id);
    if (!masses[id]) { say(`row ${r.n}: the id ${id} is not in town.json`); things.push(`${id} (missing)`); continue; }
    const ok = agree(masses[id].dig, r.want); if (!ok) say(`row ${r.n}: ${id} has ${JSON.stringify(masses[id].dig)}, the table gives ${JSON.stringify(r.want)}`);
    things.push(`${id} ${layerOf(id)}${ok ? '' : ' DIFFERS'}`);
  }
  if (!r.ids.length) {
    // an open space: the street or square whose label is the row's, or with which the row's label begins ("... (and its two terraces)")
    const os = open.filter((q) => r.label === q.o.label || r.label.startsWith(q.o.label + ' (')), o = os[0];
    if (os.length > 1) say(`row ${r.n}: ${os.length} streets or squares in town.json match "${r.label}"`);
    if (!o) { say(`row ${r.n}: no street or square in town.json is "${r.label}"`); things.push('(missing)'); }
    else {
      seen.add(o.o);
      const ok = agree(o.o.dig, r.want); if (!ok) say(`row ${r.n}: ${o.o.label} has ${JSON.stringify(o.o.dig)}, the table gives ${JSON.stringify(r.want)}`);
      things.push(`${o.kind} "${o.o.label}" (paving)${ok ? '' : ' DIFFERS'}`);
      // the terraces the row names stand in that square
      if (/\(and its two terraces\)$/.test(r.label)) {
        const ts = T.open.terraces.filter((t) => t.label.startsWith(o.o.label + ', '));
        if (ts.length !== 2) say(`row ${r.n}: names two terraces; town.json has ${ts.length} in ${o.o.label}`);
        for (const t of ts) { seen.add(t); const k = agree(t.dig, r.want); if (!k) say(`row ${r.n}: the terrace "${t.label}" has ${JSON.stringify(t.dig)}`); things.push(`terrace ${T.open.terraces.indexOf(t) + 1} Found${k ? '' : ' DIFFERS'}`); }
      }
    }
  }
  out.push({ r, things });
}
// ---- the reverse: every record in the data is accounted for
for (const [id, m] of Object.entries(masses)) if (!seen.has('mass:' + id)) say(`${id} has ${m.dig ? 'a record' : 'no record'} but no row of the table names it`);
for (const q of open) if (!seen.has(q.o)) say(`the ${q.kind} "${q.o.label}" is named by no row of the table`);
for (const t of T.open.terraces) if (!seen.has(t)) say(`the terrace "${t.label}" is named by no row of the table`);
// the pithos has no row: it must say so, and take the year of a square that has one. That square must be the one it stands
// in: the square nearest to it on the plan, which its own note names (liberty L-L7)
const pd = T.open.pithos.dig, sq = pd && T.open.squares.find((s) => s.label === pd.takes);
if (!pd || pd.t8 !== null || !sq || !sq.dig || !/^L-L\d+$/.test(pd.liberty || '') || keys(pd) !== 'liberty,t8,takes') say(`the pithos's record should be { t8: null, takes: <a square with a record>, liberty: L-Ln }: ${JSON.stringify(pd)}`);
const far = (s) => Math.hypot(s.atPx[0] - T.open.pithos.atPx[0], s.atPx[1] - T.open.pithos.atPx[1]), near = T.open.squares.slice().sort((a, b) => far(a) - far(b))[0];
if (sq && (sq !== near || !T.open.pithos.note.includes(sq.label))) say(`the pithos takes the year of "${pd.takes}", but the square it stands in is "${near.label}" (the nearest on the plan, and the one its note names)`);

// ---- print
const pad = (s, n) => String(s).padEnd(n);
console.log(`The order of excavation: ${rows.length} rows of docs/research/verification/T8.md section 2, compared with tools/town/town.json\n`);
console.log(`${pad('row', 4)}${pad('year begun', 18)}${pad('how sure', 13)}${pad('grade', 25)}${pad('label', 52)}in town.json, and the layer the page draws it in`);
for (const { r, things } of out) console.log(`${pad(r.n, 4)}${pad(r.year, 18)}${pad(r.sure, 13)}${pad(r.grade, 25)}${pad(r.label, 52)}${things.join(', ')}`);
console.log(`\nNot in the table: the pithos in ${pd?.takes} takes that square's year (${pd?.liberty}).`);
const ids = rows.flatMap((r) => r.ids).filter((id) => masses[id]);
console.log(`\nFound (${ids.filter((i) => layerOf(i) === 'Found').length}): ${ids.filter((i) => layerOf(i) === 'Found').join(', ')}`);
console.log(`Inferred (${ids.filter((i) => layerOf(i) === 'Inferred').length}): ${ids.filter((i) => layerOf(i) === 'Inferred').join(', ')}`);
console.log(`Open spaces (${open.length}, drawn as paving in both layers): ${open.map((q) => q.o.label).join(', ')}; terraces (${T.open.terraces.length}) and the pithos: Found`);
for (const m of bad) console.log('DIFFERS: ' + m);
console.log(bad.length ? `FAIL dig-check: ${bad.length} difference(s)` : `PASS dig-check: every year, day, sureness, grade and label of ${rows.length} rows agrees, for ${ids.length} masses, ${open.length} streets and squares and ${T.open.terraces.length} terraces`);
process.exit(bad.length ? 1 : 0);
