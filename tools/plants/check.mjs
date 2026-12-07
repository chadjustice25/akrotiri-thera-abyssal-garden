#!/usr/bin/env node
// ============================================================================
// Checks the SHAPE of tools/plants/plants.json (work order 008). It does not check that a number is true:
// that is the independent check's work (docs/plants/, and docs/research/verification/T3c_Claude.md).
// ============================================================================
//   node tools/plants/check.mjs [FILE]     exit 0 PASS, 1 FAIL, 3 ERROR; the last line is the result
// What it holds the file to is the shape written in docs/tasks/008-plant-data.md, "The file".
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..', '..');
const file = process.argv[2] ? path.resolve(process.argv[2]) : path.join(here, 'plants.json');
const REPORT = path.join(root, 'docs', 'research', 'claude', 'T3c_Claude.md');
const stop = (m) => { console.error(m); console.log('ERROR plants: ' + m); process.exit(3); };
if (!existsSync(file)) stop(`${path.relative(root, file)} does not exist`);
if (!existsSync(REPORT)) stop('docs/research/claude/T3c_Claude.md does not exist');
let J; try { J = JSON.parse(readFileSync(file, 'utf8')); } catch (e) { stop('not JSON: ' + e.message); }
const report = readFileSync(REPORT, 'utf8');

// Every plant the check's §2 gives a class (a) or (b) for its form or its months, with the part of work order 005
// that builds it (A the ground, B fields and trees, C scrub, D painted; null: in the data, not in that order's build).
const WANT = {
  'olive': 'B', 'olive-wild': null, 'fig': 'B', 'vine': 'B', 'almond': 'B', 'deciduous-oak': 'B', 'kermes-oak': 'B', 'pine': 'B',
  'phoenician-juniper': 'B', 'prickly-juniper': null, 'tamarisk': 'B', 'pear': null, 'terebinth': 'B', 'mastic': 'B',
  'six-row-barley': 'B', 'two-row-barley': null, 'einkorn': 'B', 'free-threshing-wheat': 'B', 'emmer': 'B',
  'lathyrus-clymenum': 'B', 'pea': 'B', 'grass-pea': null, 'lentil': null, 'chickpea': null, 'faba-bean': null,
  'bitter-vetch': null, 'lupin': null, 'flax': null, 'thyme': 'C', 'savory': 'C', 'lavender': 'C', 'thorny-burnet': 'C',
  'thymelaea': 'C', 'asphodel': 'C', 'sharp-rush': 'C', 'giant-reed': 'B', 'crocus': 'D', 'white-lily': 'D', 'red-lily': null,
  'sea-daffodil': 'D', 'myrtle': 'D',
};
const FORM = ['height', 'spread', 'habit', 'trunk', 'leaf', 'leafColour', 'flower', 'fruit', 'evergreen'];
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const MARKS = ['sourced', 'inferred', 'weak', 'none'], UNITS = ['m', 'cm', 'mm'], CLASSES = ['a', 'b', 'c'];
const CORRECTIONS = 23; // the check's §3 has 23

const bad = [];
const fail = (where, m) => bad.push(`${where}: ${m}`);
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const keysAre = (where, o, keys) => {
  if (!isObj(o)) { fail(where, 'must be an object'); return false; }
  for (const k of keys) if (!(k in o)) fail(where, `lacks "${k}"`);
  for (const k of Object.keys(o)) if (!keys.includes(k)) fail(where, `has a key the order does not name: "${k}"`);
  return true;
};
const cell = (where, c, numbers) => {
  if (!keysAre(where, c, numbers ? ['text', 'min', 'max', 'unit', 'mark'] : ['text', 'mark'])) return;
  if (!MARKS.includes(c.mark)) fail(where, `mark must be one of ${MARKS.join(', ')}`);
  if (c.mark === 'none') { if (c.text !== null) fail(where, 'mark "none" needs text null'); }
  else if (typeof c.text !== 'string' || !c.text.trim()) fail(where, 'needs text, or mark "none" with text null');
  if (typeof c.text === 'string' && /\?|could not verify/i.test(c.text)) fail(where, 'holds "?" or "could not verify": that is mark "none" with text null, or an "inferred" cell without the "?"');
  if (!numbers) return;
  for (const k of ['min', 'max']) if (c[k] !== null && !(typeof c[k] === 'number' && isFinite(c[k]) && c[k] >= 0)) fail(where, `${k} must be a number or null`);
  if (c.min !== null && c.max !== null && c.min > c.max) fail(where, 'min is above max');
  if ((c.min !== null || c.max !== null) && !UNITS.includes(c.unit)) fail(where, `a number needs a unit (${UNITS.join(', ')})`);
  if (c.min === null && c.max === null && c.unit !== null) fail(where, 'a unit with no number');
  if (c.mark === 'none' && (c.min !== null || c.max !== null)) fail(where, 'mark "none" with a number');
};
const claims = (where, a) => {
  if (!Array.isArray(a)) return fail(where, 'must be a list of claim numbers');
  for (const n of a) {
    if (!Number.isInteger(n) || n < 1) fail(where, `${JSON.stringify(n)} is not a claim number`);
    else if (!new RegExp(`#${n}(?![0-9])`).test(report)) fail(where, `#${n} is not in the report`);
  }
};
const corrections = (where, a, paths) => {
  if (!Array.isArray(a)) return fail(where, 'must be a list');
  a.forEach((c, i) => {
    const w = `${where}[${i}]`;
    if (!keysAre(w, c, ['n', 'changed', 'what'])) return;
    if (!Number.isInteger(c.n) || c.n < 1 || c.n > CORRECTIONS) fail(w, `n must be 1 to ${CORRECTIONS}`);
    if (typeof c.what !== 'string' || !c.what.trim()) fail(w, 'needs "what": one sentence');
    if (!Array.isArray(c.changed)) fail(w, '"changed" must be a list of cells');
    else for (const p of c.changed) if (!paths.includes(p)) fail(w, `"${p}" is not a cell of this entry`);
  });
};

keysAre('the file', J, ['version', 'about', 'sources', 'plants', 'ground', 'mustNotAppear', 'notInTheData']);
if (J.version !== 1) fail('version', 'must be 1');
if (typeof J.about !== 'string') fail('about', 'must be a sentence or two');
if (isObj(J.sources)) for (const [k, p] of Object.entries(J.sources)) { if (typeof p !== 'string' || !existsSync(path.join(root, p))) fail(`sources.${k}`, `${p} is not a file in this repository`); }
else fail('sources', 'must be an object of repository paths');

const seen = new Set();
for (const [i, p] of (Array.isArray(J.plants) ? J.plants : []).entries()) {
  const w = `plants[${i}]${p && p.id ? ' ' + p.id : ''}`;
  if (!keysAre(w, p, ['id', 'name', 'latin', 'part', 'layer', 'gradeOnThera', 'formClass', 'monthsClass', 'form', 'formClaims', 'months', 'monthClaims', 'corrections', 'notes'])) continue;
  if (!(p.id in WANT)) fail(w, 'id is not one the order names'); else if (seen.has(p.id)) fail(w, 'id is there twice');
  seen.add(p.id);
  if (typeof p.name !== 'string' || !p.name.trim()) fail(w, 'needs a name (modern names only)');
  if (p.latin !== null && typeof p.latin !== 'string') fail(w, 'latin must be text or null');
  if (p.id in WANT && p.part !== WANT[p.id]) fail(w, `part must be ${JSON.stringify(WANT[p.id])}`);
  if (p.layer !== (p.part === 'D' || p.id === 'red-lily' ? 'imagined' : 'inferred')) fail(w, 'layer must be "imagined" for the painted plants and "inferred" for the others');
  if (typeof p.gradeOnThera !== 'string' || !p.gradeOnThera.trim()) fail(w, 'needs gradeOnThera, as the check\'s §2 has it');
  for (const k of ['formClass', 'monthsClass']) if (p[k] !== null && !CLASSES.includes(p[k])) fail(w, `${k} must be a, b, c or null`);
  if (p.formClass !== 'a' && p.formClass !== 'b' && p.monthsClass !== 'a' && p.monthsClass !== 'b') fail(w, 'neither its form nor its months is class a or b: it belongs in notInTheData');
  const usable = (c) => c === 'a' || c === 'b';
  if (usable(p.formClass)) { if (keysAre(`${w}.form`, p.form, FORM)) for (const k of FORM) cell(`${w}.form.${k}`, p.form[k], true); }
  else if (p.form !== null) fail(`${w}.form`, 'must be null: its form is not class a or b');
  if (usable(p.monthsClass)) { if (keysAre(`${w}.months`, p.months, MONTHS)) for (const k of MONTHS) cell(`${w}.months.${k}`, p.months[k], false); }
  else if (p.months !== null) fail(`${w}.months`, 'must be null: its months are not class a or b');
  claims(`${w}.formClaims`, p.formClaims); claims(`${w}.monthClaims`, p.monthClaims);
  corrections(`${w}.corrections`, p.corrections, [...FORM.map((k) => 'form.' + k), ...MONTHS.map((k) => 'months.' + k), 'name', 'latin', 'gradeOnThera', 'notes']);
  if (typeof p.notes !== 'string') fail(w, 'notes must be text (it may be empty)');
}
if (!Array.isArray(J.plants)) fail('plants', 'must be a list');
for (const id of Object.keys(WANT)) if (!seen.has(id)) fail('plants', `lacks "${id}"`);

if (keysAre('ground', J.ground, ['name', 'months', 'monthClaims', 'corrections', 'notes'])) {
  if (keysAre('ground.months', J.ground.months, MONTHS)) for (const k of MONTHS) cell(`ground.months.${k}`, J.ground.months[k], false);
  claims('ground.monthClaims', J.ground.monthClaims);
  corrections('ground.corrections', J.ground.corrections, [...MONTHS.map((k) => 'months.' + k), 'notes']);
}
if (!Array.isArray(J.mustNotAppear) || J.mustNotAppear.length < 11) fail('mustNotAppear', 'must list every row of the check\'s §6 (11 rows)');
else J.mustNotAppear.forEach((m, i) => { if (keysAre(`mustNotAppear[${i}]`, m, ['name', 'why', 'checked'])) { if (typeof m.name !== 'string' || typeof m.why !== 'string' || typeof m.checked !== 'boolean') fail(`mustNotAppear[${i}]`, 'name and why are text, checked is true or false'); } });
if (!Array.isArray(J.notInTheData) || J.notInTheData.length < 5) fail('notInTheData', 'must list the §2 rows left out, with why (at least coriander, garlic, henbane, the painted group, chestnut and alder)');
else J.notInTheData.forEach((m, i) => { if (keysAre(`notInTheData[${i}]`, m, ['name', 'why'])) { if (typeof m.name !== 'string' || typeof m.why !== 'string') fail(`notInTheData[${i}]`, 'name and why are text'); } });

const all = (Array.isArray(J.plants) ? J.plants : []).filter(isObj);
const cells = all.flatMap((p) => [...(isObj(p.form) ? Object.values(p.form) : []), ...(isObj(p.months) ? Object.values(p.months) : [])]).filter(isObj);
const count = (m) => cells.filter((c) => c.mark === m).length;
for (const m of bad.slice(0, 60)) console.log('  ' + m);
if (bad.length > 60) console.log(`  … and ${bad.length - 60} more`);
console.log(`${all.length} plants of ${Object.keys(WANT).length}; ${cells.length} cells: ${MARKS.map((m) => `${count(m)} ${m}`).join(', ')}`);
if (bad.length) { console.log(`FAIL plants: ${bad.length} thing(s) wrong with the shape of ${path.relative(root, file)}`); process.exit(1); }
console.log(`PASS plants: ${path.relative(root, file)} has the shape the order asks for (its numbers are not checked here)`);
