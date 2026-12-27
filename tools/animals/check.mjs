#!/usr/bin/env node
// ============================================================================
// Checks the SHAPE of tools/animals/animals.json (work order 016, Part A). It does not check that a number is true:
// that is the Claude agent's comparison with the checks, which comes after this one and before anything is built.
// ============================================================================
//   node tools/animals/check.mjs [FILE]     exit 0 PASS, 1 FAIL, 3 ERROR; the last line is the result
// What it holds the file to is docs/tasks/016-animals.md, "Part A", its tables and its rulings. The order names the
// cells in words and gives no key names, so the names are fixed here:
//
//   { "version": 1, "about": "...", "sources": {"T3": "docs/research/verification/T3.md", ...},
//     "animals": [RECORD, ...], "mustNotAppearAlive": [{"name": "Red deer", "claims": ["T3#39", "T11#4"]}, ...] }
//   RECORD  { id, name, layer: "imagined", presence: CELL, findings: [CELL, ...], bodyLength, height, weight, build, horns,
//             coatAndColour, groupSize, throughTheDay: CELL, months: {jan ... dec: CELL}, mustNotBeShownDoing: CELL, notes }
//   CELL    { value: text or null, figures: [FIGURE, ...], mark, claims: ["T3#37"], grade: "A" "B" "C" or null,
//             verify: true or false, from: null or {borrowedFrom: text or null, place: text, date: text} }
//           an empty cell is { value: null, figures: [], mark: "none", claims: [], grade: null, verify: false, from: null }
//           a finding has exactly one claim; verify is true when a claim's row in its check says [verify] (ruling 7)
//   FIGURE  { what: "ram, at the withers", kind, unit, ... } with, by kind:
//             exact  value            a single figure given as exact
//             circa  value            a figure given with "c."
//             range  min, max         both ends
//             upTo   max              "up to 122 cm", "under 200": the source gives no lower end
//             count  value, sample    a count from a sample: a whole number, its unit, and the sample it was counted in
//   CLAIM   T3#n  T5#n  T6#n  T11#n  T11-Fn  T3_Neon An    a row of that lane's check
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..', '..');
const file = process.argv[2] ? path.resolve(process.argv[2]) : path.join(here, 'animals.json');
const CHECKS = Object.fromEntries(['T3', 'T3_Neon', 'T5', 'T6', 'T11'].map((l) => [l, `docs/research/verification/${l}.md`]));
const stop = (m) => { console.error(m); console.log('ERROR animals: ' + m); process.exit(3); };
if (!existsSync(file)) stop(`${path.relative(root, file)} does not exist`);
for (const p of Object.values(CHECKS)) if (!existsSync(path.join(root, p))) stop(`${p} does not exist`);
let J; try { J = JSON.parse(readFileSync(file, 'utf8')); } catch (e) { stop('not JSON: ' + e.message); }

// ---- The rows of the checks: which claims exist, the grades each may carry, and which rows make a cell weak.
const ROWS = new Map();
const lettersOf = (s) => new Set(s.slice(s.lastIndexOf('→') + 1).match(/\b[ABC]\b/g) || []); // "A → C" is C
for (const [lane, p] of Object.entries(CHECKS)) for (const line of readFileSync(path.join(root, p), 'utf8').split('\n')) {
  const c = line.split('|').map((s) => s.trim()); let id, grade;
  if (lane === 'T3_Neon') { if (/^A\d+$/.test(c[1])) { id = `T3_Neon ${c[1]}`; grade = c[4]; } }
  else if (/^T11-F\d+$/.test(c[1])) { id = c[1]; grade = 'C'; }                     // "All are grade C, of living birds"
  else if (/^\d+$/.test(c[1])) { id = `${lane}#${c[1]}`; grade = c[lane === 'T11' ? 4 : 6]; }
  if (!id || ROWS.has(id)) continue;
  ROWS.set(id, { grades: lettersOf(grade || ''), verify: lane !== 'T3_Neon' && /\[verify\]/.test(line), rough: lane !== 'T3_Neon' && /Partly|use as rough/i.test(line), inference: /INFERENCE|inference flagged/.test(line) });
}
const span = (lane, a, b) => Array.from({ length: b - a + 1 }, (_, i) => `${lane}#${a + i}`);
for (const id of [...span('T11', 1, 12), 'T11#53']) if (ROWS.has(id)) ROWS.get(id).verify = true;   // T11's correction 9 (#1–#11, #53); #12 is the sum of #11
for (const id of ['T3#37', 'T6#51', 'T11#53', 'T11-F6', 'T3_Neon A9']) if (!ROWS.has(id)) stop(`the row ${id} was not found: a check's table has changed its form`);

// Rows the order says are not to be used in a record (they may still be named in a refused animal's claims, or in NOTES.md).
const BARRED = {
  'T11#3': 'it turns bone counts into shares; the data stores the counts (ruling 3)', 'T11#24': 'its Akrotiri is in a list of Cretan sites: not evidence for Thera',
  'T11#34': 'the Kea breed is not used',
  ...Object.fromEntries([1, 2, 3, 4, 5].map((n) => [`T3_Neon A${n}`, 'read from a copy of doubtful lawfulness (ruling 6)'])),
};
// Counts of bones, teeth, individuals or marks from a sample: never a herd, and never the size of a group.
const SAMPLES = new Set(['T3#37', 'T3#42', 'T11#1', 'T11#2', 'T11#4', 'T11#5', 'T11#11', 'T11#12']);
// The only percentages a cell may hold, none of them of a herd: the claim, and the numbers its row gives.
const SHARES = { 'T11-F4': [30, 70], 'T11#43': [80], 'T11#17': [16, 21] };

// ---- The animals of the order's first three tables, one record each.
// grade: of its presence. found: the claims of its Presence column, each needing a finding. cites: the other claims of its row
// and of ruling 3. form: the form cells that must be filled; every other form cell must be "none", because no check gives it.
// may: a form cell that may be filled. from: the only claims a form cell may cite. breed: what the form is borrowed from.
const NEON = 'T3_Neon A9', F = [1, 2, 3, 4, 5, 6].map((n) => `T11-F${n}`);
const WANT = {
  'sheep': { table: 'herd', grade: 'A', found: ['T3#37', 'T3#38', 'T11#1', 'T11#2'], cites: ['T11#36', 'T11#11', 'T11#12'], form: ['height', 'weight', 'build', 'horns', 'coatAndColour'], from: ['T11#36'], breed: /Evdilos/i },
  'goat': { table: 'herd', grade: 'A', found: ['T3#37', 'T3#40', 'T11#1', 'T11#2', 'T3#64', 'T6#51'], cites: ['T11#32', 'T11#11', 'T11#12'], form: ['height', 'weight', 'build', 'horns', 'coatAndColour'], from: ['T11#32'], breed: /Native Greek goat/i },
  'pig': { table: 'herd', grade: 'A', found: ['T3#37', 'T3#41', 'T11#1', 'T11#2'], cites: ['T11#35'], form: ['height', 'weight', 'build', 'coatAndColour'], from: ['T11#35'], breed: /Native Greek pig/i },
  'cattle': { table: 'herd', grade: 'A', found: ['T3#37', 'T11#1', 'T11#2'], cites: ['T11#33'], form: ['height', 'build', 'horns', 'coatAndColour'], from: ['T11#33'], breed: /Vrachikeratiki/i },
  'barn-swallow': { table: 'painted', grade: 'B', found: ['T3#27', 'T3#28', 'T11#37', 'T11#4'], cites: [NEON, 'T11#38', 'T11#39', 'T3#70'], form: ['bodyLength', 'coatAndColour'], may: ['build'], from: [NEON] },
  'eleonoras-falcon': { table: 'painted', grade: 'B', found: ['T11#41', 'T3#68'], cites: [...F, 'T11#43', 'T11#44'], form: ['bodyLength', 'build', 'coatAndColour'], may: ['weight'], from: ['T11-F1', 'T11-F2', 'T11-F3', 'T11-F4', 'T11#42'] },
  'common-dolphin': { table: 'painted', grade: 'B', found: ['T3#66', 'T6#24'], cites: [NEON, 'T3#72'], form: ['bodyLength', 'coatAndColour'], may: ['build'], from: [NEON] },
  'little-tunny': { table: 'painted', grade: 'B', found: ['T3#65'], cites: [NEON], form: ['bodyLength', 'coatAndColour'], may: ['build'], from: [NEON] },
  'dog': { grade: 'A', found: ['T11#4'] }, 'small-equid': { grade: 'B', found: ['T11#5'] }, 'hare': { grade: 'A', found: ['T3#37', 'T11#4'] },
  'mouse': { grade: 'A', found: ['T3#42', 'T3#43'] }, 'shrew': { grade: 'A', found: ['T11#53'] },
  'small-sea-breams': { grade: 'A', found: ['T3#45'] }, 'picarel': { grade: 'A', found: ['T3#45', 'T3#47'] }, 'bogue': { grade: 'A', found: ['T3#47'] },
  'stingray': { grade: 'A', found: ['T3#47'] }, 'dentex': { grade: 'A', found: ['T3#47'] }, 'red-porgy': { grade: 'A', found: ['T3#47'] },
  'tuna': { grade: 'A', found: ['T3#46'], form: ['bodyLength', 'weight'], from: ['T3#46'], ownForm: true },
  'dolphinfish': { grade: 'B', found: ['T3#65'], may: ['build'], from: [NEON] },
  'murex': { grade: 'A', found: ['T3#49', 'T3#50'] }, 'limpet': { grade: 'B', found: ['T3#52'] }, 'top-shell': { grade: 'B', found: ['T3#52'] }, 'crab': { grade: 'B', found: ['T3#52'] },
  'bean-weevil': { grade: 'A', found: ['T3#14'] }, 'honeybee': { grade: 'B', found: ['T3#69'], may: ['bodyLength', 'build', 'coatAndColour'], from: [NEON] },
  'horns-and-antlers': { grade: 'A', found: ['T3#44'], notLiving: true },
};
// ---- "Must not appear alive, in any layer". all: every claim is needed; any: at least one, and no other. "goose" and the like: how a refused animal may be spelt.
const REFUSED = {
  'red deer': { all: ['T3#39', 'T11#4'] }, 'fallow deer': { all: ['T11#28'] },
  'monkey': { any: span('T3', 54, 60) }, 'antelope': { any: span('T3', 61, 62) }, 'gazelle': { any: span('T3', 61, 62) },
  'lion': { any: ['T3_Neon A2', 'T3_Neon A5'] }, 'griffin': { any: ['T3_Neon A2', 'T3_Neon A5'] },
  'painted cat': { any: ['T3_Neon A3'] }, 'geese': { any: ['T3_Neon A3'] }, 'ducks': { any: ['T3_Neon A5'] },
  'chicken': { all: ['T11#19', 'T11#45'] }, 'domestic cat': { all: span('T11', 25, 27) }, 'rabbit': { all: ['T11#29'] }, 'peafowl': { all: ['T11#48'] },
  'horse': { all: ['T11#23'] }, 'mule': { all: ['T11#49'] }, 'camel': { all: [] },     // camel: "could not be verified"
};
const REFUSED_WORD = /(?:^|[^a-z])(deer|stags?|monkeys?|vervets?|langurs?|baboons?|antelopes?|gazelles?|oryx|lion(?:ess)?s?|griffins?|cats?|goose|geese|ducks?|mallards?|chickens?|hens?|cockerels?|roosters?|rabbits?|peafowl|peacocks?|peahens?|horses?|pony|ponies|mules?|camels?)(?![a-z])/i;

const FORM = ['bodyLength', 'height', 'weight', 'build', 'horns', 'coatAndColour'], SIZE = ['bodyLength', 'height', 'weight'];
const LIFE = ['groupSize', 'throughTheDay', 'mustNotBeShownDoing'];
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const MARKS = ['sourced', 'inferred', 'weak', 'none'], GRADES = ['A', 'B', 'C'];
const KINDS = { exact: ['value'], circa: ['value'], range: ['min', 'max'], upTo: ['max'], count: ['value', 'sample'] };
const LENGTH = ['m', 'cm', 'mm'], MASS = ['kg', 'g'];
const PERCENT = /%|‰|\bper\s*cent\b/i, IN_HUNDRED = /\d\s+(?:out\s+)?(?:of|in)\s+(?:every\s+|each\s+)?(?:100|(?:a|one)\s+hundred)\b(?!\s*(?:kg|g|km|m|cm|mm)\b)|\bof\s+every\s+(?:100|hundred)\b/i;
const RATIO = /\d\s*:\s*\d/, OF_HERD = /\b(?:share|proportion|fraction)\s+of\s+(?:a|the|each|every)\s+(?:herd|flock)/i;

const bad = [];
const fail = (where, m) => bad.push(`${where}: ${m}`);
const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const isText = (v) => typeof v === 'string' && !!v.trim();
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const list = (v) => (Array.isArray(v) ? v : []);
const keysAre = (where, o, keys) => {
  if (!isObj(o)) { fail(where, 'must be an object'); return false; }
  for (const k of keys) if (!own(o, k)) fail(where, `lacks "${k}"`);
  for (const k of Object.keys(o)) if (!keys.includes(k)) fail(where, `has a key the order does not name: "${k}"`);
  return true;
};

const figure = (where, f, c) => {
  if (!isObj(f)) return fail(where, 'must be an object');
  if (!own(KINDS, f.kind)) return fail(where, `kind must be one of ${Object.keys(KINDS).join(', ')}: a figure that fits none is a question for the Result`);
  keysAre(where, f, ['what', 'kind', 'unit', ...KINDS[f.kind]]);
  if (!isText(f.what)) fail(where, 'needs "what": what was measured or counted');
  if (!isText(f.unit)) fail(where, 'needs a unit');
  for (const k of KINDS[f.kind]) if (k !== 'sample' && !(typeof f[k] === 'number' && isFinite(f[k]) && f[k] > 0)) fail(where, `${k} must be a number above 0`);
  if (f.kind === 'range' && f.min >= f.max) fail(where, 'min must be below max: a range is stored as its two ends');
  if (f.kind === 'count') {
    if (!Number.isInteger(f.value)) fail(where, 'a count is a whole number, never a share');
    if (!isText(f.sample)) fail(where, 'a count needs its sample ("one kitchen floor of 1.82 m²")');
    else if (c.claims.includes('T3#37') && c.claims.filter((x) => SAMPLES.has(x)).length === 1 && !/1\.82/.test(f.sample)) fail(where, 'the sample of T3#37 is one kitchen floor of 1.82 m²: say so');
  }
  if (f.kind !== 'count' && c.claims.some((x) => SAMPLES.has(x))) fail(where, 'comes from a sample of bones: its kind must be "count", with its unit and its sample');
  if (f.kind === 'exact' && typeof c.value === 'string') for (const m of c.value.matchAll(/\bc\.\s*(\d+(?:\.\d+)?)/g)) if (+m[1] === f.value) fail(where, `the value says "c. ${m[1]}": its kind must be "circa", never tightened to exact`);
};

// A share of a herd, wherever it is written. `cell` is given when the text is a cell's value.
const noShares = (where, s, cell, herd) => {
  if (typeof s !== 'string') return;
  if (/92[.,]85/.test(s)) fail(where, 'holds 92.85, which is never used: it is a share of the bones on one kitchen floor, not of a herd (ruling 3)');
  let t = s;
  if (cell && cell.claims.length === 1 && own(SHARES, cell.claims[0])) t = t.replace(/(?:(\d+(?:\.\d+)?)\s*(?:–|-|to)\s*)?(\d+(?:\.\d+)?)\s*(?:%|per\s*cent\b)/gi, (all, a, b) => ([a, b].every((n) => n === undefined || SHARES[cell.claims[0]].includes(+n)) ? '' : all));
  if (PERCENT.test(t) || IN_HUNDRED.test(t)) fail(where, 'holds a percentage or a share: a count is stored with its unit and its sample, never as a share of a herd (the split between kinds belongs in rules.json only)');
  if (OF_HERD.test(t) && cell) fail(where, 'speaks of a share of a herd: no check gives one');
  if (cell && (herd || cell.claims.some((x) => SAMPLES.has(x))) && RATIO.test(t)) fail(where, 'holds a ratio: store each count as a figure with its unit and its sample');
};

// One cell. Returns true when it is filled. o: { herd, form, finding }
const cell = (where, c, o = {}) => {
  if (!isObj(c)) { fail(where, 'must be an object'); return false; }
  keysAre(where, c, ['value', 'figures', 'mark', 'claims', 'grade', 'verify', 'from']);
  if (!Array.isArray(c.claims)) fail(where, 'claims must be a list');
  if (!Array.isArray(c.figures)) fail(where, 'figures must be a list (it may be empty)');
  if (typeof c.verify !== 'boolean') fail(where, 'verify must be true or false');
  if (!MARKS.includes(c.mark)) fail(where, `mark must be one of ${MARKS.join(', ')}`);
  c = { ...c, claims: list(c.claims), figures: list(c.figures) };
  if (c.mark === 'none') {
    if (c.value !== null || c.figures.length || c.claims.length || c.grade !== null || c.from !== null || c.verify === true) fail(where, 'mark "none" has no value: value, grade and from are null, figures and claims are empty, verify is false');
    return false;
  }
  if (!isText(c.value)) fail(where, 'needs a value, or mark "none"');
  else if (/\?|could not verify/i.test(c.value)) fail(where, 'holds "?" or "could not verify": that is mark "none", with no value');
  if (!c.claims.length) fail(where, `is marked ${JSON.stringify(c.mark ?? null)} with no claim number`);
  if (o.finding && c.claims.length > 1) fail(where, 'a finding has one claim: write one finding for each');
  const rows = [];
  for (const id of c.claims) {
    if (typeof id !== 'string' || !ROWS.has(id)) fail(where, `${JSON.stringify(id)} is not a row of the T3, T5, T6 or T11 check, of T11's falcon lookup or of T3_Neon §3 (write "T3#37", "T11-F1", "T3_Neon A9")`);
    else { rows.push([id, ROWS.get(id)]); if (own(BARRED, id)) fail(where, `${id} may not be used: ${BARRED[id]}`); }
  }
  if (new Set(c.claims).size !== c.claims.length) fail(where, 'names a claim twice');
  // The grade, and where a grade C figure comes from.
  if (!GRADES.includes(c.grade)) fail(where, 'grade must be A, B or C');
  else if (rows.length && !rows.some(([, r]) => r.grades.has(c.grade))) fail(where, `grade ${c.grade} is not the grade the check gives ${rows.map(([id, r]) => `${id} (${[...r.grades].join(' or ') || 'no grade'})`).join(', ')}`);
  if (c.from !== null && c.from !== undefined) {
    if (keysAre(`${where}.from`, c.from, ['borrowedFrom', 'place', 'date'])) {
      for (const k of ['place', 'date']) if (!isText(c.from[k])) fail(`${where}.from`, `needs ${k}`);
      if (c.from.borrowedFrom !== null && !isText(c.from.borrowedFrom)) fail(`${where}.from`, 'borrowedFrom must be text or null');
    }
  } else if (c.grade === 'C') fail(where, 'grade C needs "from": the place and date the figure comes from');
  // The marks the order fixes.
  const v = rows.filter(([, r]) => r.verify).map(([id]) => id), rough = rows.filter(([, r]) => r.rough).map(([id]) => id), inf = rows.filter(([, r]) => r.inference).map(([id]) => id);
  if (typeof c.verify === 'boolean' && c.verify !== v.length > 0) fail(where, v.length ? `verify must be true: the check marks ${v.join(', ')} [verify], and the mark is carried (ruling 7)` : 'verify must be false: no claim here is marked [verify]');
  if (o.pigHeight) { if (c.mark !== 'inferred') fail(where, 'must be marked "inferred" (ruling 2)'); }
  else if (v.length || rough.length) { if (c.mark !== 'weak') fail(where, `must be marked "weak": the check marks ${[...new Set([...v, ...rough])].join(', ')} [verify], "Partly" or "use as rough"`); }
  else if (inf.length) { if (c.mark !== 'inferred') fail(where, `must be marked "inferred": the check marks ${inf.join(', ')} INFERENCE`); }
  else if (c.grade === 'C' && (o.form || c.figures.length)) { if (c.mark !== 'weak') fail(where, 'must be marked "weak": a figure or a form from another species, breed, region or century'); }
  else if (c.grade === 'C' && c.mark === 'sourced') fail(where, 'grade C is evidence from another place or time: it is never "sourced"');
  // The figures.
  c.figures.forEach((f, i) => figure(`${where}.figures[${i}]`, f, c));
  if (typeof c.value === 'string') {
    if (!c.figures.length && /\d/.test(c.value) && c.claims.some((x) => SAMPLES.has(x))) fail(where, 'has a number in its text and none in "figures": a count from a sample is stored with its unit and its sample');
    if (c.claims.includes('T3#44') && (!/hundreds/i.test(c.value) || /\d/.test(c.value) || c.figures.length)) fail(where, 'T3#44 is stored as the word "hundreds", with no number');
  }
  noShares(`${where}.value`, c.value, c, o.herd);
  c.figures.forEach((f, i) => { if (isObj(f)) for (const k of ['what', 'unit', 'sample']) noShares(`${where}.figures[${i}].${k}`, f[k], c, o.herd); });
  if (isObj(c.from)) for (const k of ['borrowedFrom', 'place', 'date']) noShares(`${where}.from.${k}`, c.from[k]);
  return true;
};

const animal = (w, a) => {
  keysAre(w, a, ['id', 'name', 'layer', 'presence', 'findings', ...FORM, ...LIFE, 'months', 'notes']);
  const W = own(WANT, a.id) ? WANT[a.id] : null, herd = !!W && W.table === 'herd', dot = (k) => `${w}.${k}`;
  const word = [a.id, a.name].map((s) => (typeof s === 'string' ? s.match(REFUSED_WORD) : null)).find(Boolean);
  if (word) fail(w, `"${word[1]}" is in the order's table "Must not appear alive": it may have no record`);
  else if (!W) fail(w, 'id is not an animal of the order\'s first three tables');
  if (!isText(a.name)) fail(w, 'needs a name (modern names only)');
  if (a.layer !== 'imagined') fail(w, 'layer must be "imagined" (D81)');
  if (typeof a.notes !== 'string') fail(w, 'notes must be text (it may be empty)');
  noShares(dot('notes'), a.notes);

  // Presence, and a finding for each claim of the order's Presence column.
  if (!cell(dot('presence'), a.presence, { herd })) fail(dot('presence'), 'may not be "none": every animal of the three tables has its presence checked');
  else if (W) {
    if (a.presence.grade !== W.grade) fail(dot('presence'), `grade must be ${W.grade}, as the order's table has it`);
    if (!list(a.presence.claims).some((x) => W.found.includes(x))) fail(dot('presence'), `must cite at least one of ${W.found.join(', ')}`);
  }
  if (!Array.isArray(a.findings)) fail(dot('findings'), 'must be a list');
  list(a.findings).forEach((c, i) => { if (!cell(dot(`findings[${i}]`), c, { herd, finding: true })) fail(dot(`findings[${i}]`), 'an empty finding: leave it out'); });
  const found = list(a.findings).filter(isObj);
  if (W) for (const id of W.found) if (!found.some((c) => list(c.claims).includes(id))) fail(dot('findings'), `lacks a finding for ${id}`);
  if (a.id === 'tuna' && !found.some((c) => c.grade === 'B' && list(c.claims).includes('T3#46'))) fail(dot('findings'), 'the kind of tuna is grade B (T3#46, "probably bluefin"): it needs a finding of its own at that grade');

  // Form: only what the checks give, only from this animal's own row.
  for (const k of FORM) {
    const pigHeight = a.id === 'pig' && k === 'height', where = dot(k), c = a[k];
    const full = cell(where, c, { herd, form: !(W && W.ownForm), pigHeight });
    if (!W) continue;
    const must = list(W.form).includes(k);
    if (!full) { if (must && isObj(c) && c.mark === 'none') fail(where, `may not be "none": the order gives it${pigHeight ? ' (ruling 2: sized from its weight, marked "inferred")' : ` (${W.from.join(', ')})`}`); continue; }
    if (!must && !list(W.may).includes(k)) { fail(where, `must be "none": no check gives it${W.notLiving ? ', and this is a find, not a living animal' : ''}`); continue; }
    const claims = list(c.claims), figures = list(c.figures).filter(isObj);
    for (const x of claims) if (!W.from.includes(x)) fail(where, `${x} is not a source of this animal's form (${W.from.join(', ')}): no stand-in from another kind, and none from a painting`);
    if (!W.ownForm) {
      if (c.grade !== 'C') fail(where, 'every form is grade C, from living animals');
      if (!isObj(c.from) || !isText(c.from.borrowedFrom)) fail(where, 'needs from.borrowedFrom: the breed or species the form is borrowed from');
      else if (W.breed && !W.breed.test(c.from.borrowedFrom)) fail(where, `from.borrowedFrom must name the breed of ${W.from.join(', ')} (${W.breed.source})`);
    }
    if (SIZE.includes(k)) {
      if (c.mark === 'inferred' && !pigHeight) fail(where, 'may not be "inferred": only the pig\'s height is worked out from another figure (ruling 2)');
      if (!figures.length && !pigHeight) fail(where, 'is a size with no figure in "figures"');
      const units = k === 'weight' ? MASS : LENGTH;
      figures.forEach((f, i) => { if (!units.includes(f.unit)) fail(`${where}.figures[${i}]`, `unit must be one of ${units.join(', ')}`); if (f.kind === 'count') fail(`${where}.figures[${i}]`, 'a size is not a count'); });
    }
    if (pigHeight && typeof c.value === 'string') {
      if (!/\b50\b/.test(c.value) || !/\b100\s*kg\b/.test(c.value)) fail(where, 'must say what it is worked out from: 50–100 kg at about the density of water (ruling 2)');
      if (figures.length && !c.value.includes('=')) fail(where, 'has a figure and does not show its sum (ruling 2)');
    }
  }

  // Its life: the day, the group, the months.
  const lived = {};
  for (const k of LIFE) lived[k] = cell(dot(k), a[k], { herd });
  if (keysAre(dot('months'), a.months, MONTHS)) for (const k of MONTHS) lived[`months.${k}`] = cell(dot(`months.${k}`), a.months[k], { herd });
  if (W && W.notLiving) for (const [k, full] of Object.entries(lived)) if (full) fail(dot(k), 'must be "none": this is a find, not a living animal');
  if (lived.groupSize) {
    const claims = list(a.groupSize.claims), figures = list(a.groupSize.figures).filter(isObj);
    for (const x of claims) if (SAMPLES.has(x)) fail(dot('groupSize'), `${x} counts bones, not living animals: it is no herd and no group`);
    if (/\d/.test(a.groupSize.value || '') && !figures.length) fail(dot('groupSize'), 'has a number in its text and none in "figures"');
    if (herd && figures.length && !(claims.length === 1 && claims[0] === 'T11#18' && figures.every((f) => f.kind === 'upTo'))) fail(dot('groupSize'), 'the only checked number for a flock is T11#18, "under 200": one claim, kind "upTo"');
  }

  // Every other claim of its row, somewhere in the record.
  const cells = [a.presence, ...found, ...FORM.map((k) => a[k]), ...LIFE.map((k) => a[k]), ...(isObj(a.months) ? Object.values(a.months) : [])].filter(isObj);
  if (W) for (const id of list(W.cites)) if (!cells.some((c) => list(c.claims).includes(id))) fail(w, `no cell cites ${id}, which the order gives for this animal`);
  if (a.id === 'eleonoras-falcon') for (const [r, by] of [['dove', 'Morgan'], ['swallow', 'Wachsmann']]) if (!cells.some((c) => list(c.claims).includes('T11#41') && typeof c.value === 'string' && c.value.toLowerCase().includes(r))) fail(w, `no cell of T11#41 records the other reading of the painted bird: a ${r} (${by})`);
  return cells;
};

// ---- The file.
let cells = [];
const top = keysAre('the file', J, ['version', 'about', 'sources', 'animals', 'mustNotAppearAlive']) ? J : {};
if (top.version !== 1) fail('version', 'must be 1');
if (!isText(top.about)) fail('about', 'must be a sentence or two');
noShares('about', top.about);
if (isObj(top.sources)) {
  for (const [k, p] of Object.entries(top.sources)) if (!isText(p) || !existsSync(path.join(root, p))) fail(`sources.${k}`, `${JSON.stringify(p)} is not a file in this repository`);
  for (const l of ['T3', 'T3_Neon', 'T11']) if (!Object.values(top.sources).includes(CHECKS[l])) fail('sources', `lacks ${CHECKS[l]}`);
} else fail('sources', 'must be an object of repository paths');

const seen = new Set(), animals = list(top.animals);
if (!Array.isArray(top.animals)) fail('animals', 'must be a list');
animals.forEach((a, i) => {
  const w = `animals[${i}]${isObj(a) && isText(a.id) ? ' ' + a.id : ''}`;
  if (!isObj(a)) return fail(w, 'must be an object');
  if (seen.has(a.id)) fail(w, 'id is there twice');
  seen.add(a.id);
  cells = cells.concat(animal(w, a));
});
for (const id of Object.keys(WANT)) if (!seen.has(id)) fail('animals', `lacks "${id}"`);

const refused = new Set();
if (!Array.isArray(top.mustNotAppearAlive)) fail('mustNotAppearAlive', 'must be a list of names with their claims');
list(top.mustNotAppearAlive).forEach((m, i) => {
  const name = isObj(m) && isText(m.name) ? m.name.trim().toLowerCase() : '', w = `mustNotAppearAlive[${i}]${name ? ' ' + name : ''}`;
  if (!keysAre(w, m, ['name', 'claims'])) return;
  if (!own(REFUSED, name)) return fail(w, `name must be one of: ${Object.keys(REFUSED).join(', ')}`);
  if (refused.has(name)) fail(w, 'is there twice');
  refused.add(name);
  if (!Array.isArray(m.claims)) return fail(w, 'claims must be a list');
  const R = REFUSED[name], row = R.all || R.any;
  for (const x of m.claims) if (!row.includes(x)) fail(w, `${JSON.stringify(x)} is not a claim the order gives for it (${row.join(', ') || 'none: it could not be verified'})`);
  if (R.all) { for (const x of R.all) if (!m.claims.includes(x)) fail(w, `lacks the claim ${x}`); }
  else if (!m.claims.some((x) => row.includes(x))) fail(w, `needs at least one of ${row.join(', ')}`);
});
for (const n of Object.keys(REFUSED)) if (!refused.has(n)) fail('mustNotAppearAlive', `lacks "${n}"`);

for (const m of bad) console.log('  ' + m);
console.log(`${animals.length} records, ${Object.keys(WANT).filter((id) => seen.has(id)).length} of the ${Object.keys(WANT).length} animals; ${refused.size} of ${Object.keys(REFUSED).length} refused names; ${cells.length} cells: ${MARKS.map((m) => `${cells.filter((c) => c.mark === m).length} ${m}`).join(', ')}`);
if (bad.length) { console.log(`FAIL animals: ${bad.length} thing(s) wrong with the shape of ${path.relative(root, file)}`); process.exit(1); }
console.log(`PASS animals: ${path.relative(root, file)} has the shape the order asks for (its numbers are not checked here)`);
