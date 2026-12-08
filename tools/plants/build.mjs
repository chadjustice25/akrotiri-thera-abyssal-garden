#!/usr/bin/env node
// ============================================================================
// Builds the ground's and the plants' numbers for the page from the rules (rules.json) and what is known (plants.json)
// ============================================================================
//   node tools/plants/build.mjs           writes source/src/plants-data.js
//   node tools/plants/build.mjs --check   writes nothing: builds twice, and FAILs unless both are the same bytes as the file
// plants.json is read and never written. The output is deterministic: the same two files give the same bytes.
// What it holds the rules to (work order 005, "Build nothing from a cell marked none"):
//   - a number that names a cell of plants.json may not rest on a cell marked 'none';
//   - a number that rests on a cell marked 'inferred' or 'weak' must stand under a liberty (V-L…) named in the rules;
//   - every claim is written lane#row, every liberty is one listed at the top of rules.json.
// The record of every rule, claim and liberty is docs/plants/README.md.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..', '..');
const R = JSON.parse(readFileSync(path.join(here, 'rules.json'), 'utf8')), K = JSON.parse(readFileSync(path.join(here, 'plants.json'), 'utf8'));
const OUT = path.join(root, 'source', 'src', 'plants-data.js');
const bad = [], fail = (m) => bad.push(m);
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'], ML = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
// a month-day as the page counts days: from the spring equinox, 20 March = 0 (source/src/world.js)
const dayOf = (md) => { const [m, d] = md.split('-').map(Number); let n = d - 1; for (let i = 0; i < m - 1; i++) n += ML[i]; return (n - 78 + 365) % 365; };
const r3 = (v) => Math.round(v * 1000) / 1000;
const libs = (o) => [...(o.liberties || []), ...(o.liberty ? [o.liberty] : [])];
const checkRefs = (where, o) => {
  for (const c of o.claims || []) if (!/^T\d\w*(_Claude)?(#\d+\w*| correction \d+)$/.test(c)) fail(`${where}: "${c}" is not a claim (lane#row, or lane correction n)`);
  for (const l of libs(o)) if (!R.liberties[l] && !/^[TAL]-L\d+$/.test(l)) fail(`${where}: liberty ${l} is not listed in rules.json`);
  if (!(o.claims || []).length && !libs(o).length) fail(`${where}: carries neither a claim nor a liberty`);
};
// a cell of plants.json that a number rests on: it may not be empty, and a weak one needs a liberty beside it
const cell = (where, c, o) => {
  if (!c || !c.mark) return fail(`${where}: no such cell in plants.json`);
  if (c.mark === 'none') fail(`${where}: rests on a cell marked none`);
  else if (c.mark !== 'sourced' && !libs(o).length) fail(`${where}: rests on a cell marked ${c.mark}, with no liberty named`);
};

function build() {
  bad.length = 0;
  const G = R.ground, H = G.herbs, O = {};
  for (const k of ['soil', 'bareRock', 'herbs']) checkRefs('ground.' + k, G[k]);
  for (const c of Object.values(R.choices)) if (c.options) { checkRefs('choices: ' + c.name, c); if (!c.options[c.built]) fail(`choices: ${c.name} has no option ${c.built}`); }
  // ---- the ground: the keys of its year, sorted by day, as [day, green, cover, bloom, grey]
  const keys = H.keys.map((k, i) => { cell(`ground.herbs.keys[${i}] (${k.cell})`, K.ground.months[k.cell], H); if (MONTHS[+k.on.slice(0, 2) - 1] !== k.cell) fail(`ground.herbs.keys[${i}]: ${k.on} is not in ${k.cell}`); return [dayOf(k.on), k.green, k.cover, k.bloom, k.grey]; }).sort((a, b) => a[0] - b[0]);
  O.gk = keys.flat();
  // the lean for Thera: [first day, day it is whole, day it starts to end, last day] and, by option, [days ahead, share of the dry cover kept]
  O.gl = ['leanFrom', 'leanFull', 'leanHold', 'leanTo'].map((k) => dayOf(H[k]));
  O.lean = R.choices.lean.options.map((o) => [o.leadDays, o.dryCover]); O.leanAt = R.choices.lean.built;
  O.gc = [H.green, H.straw, H.greyBrown, H.bloom].map((c) => c.map(r3)); O.gb = H.bloomStrength;
  const S = G.soil, B = G.bareRock;
  O.soil = [S.dark, S.pale, S.red, S.cinder].map((c) => c.map(r3)); O.soilMix = [S.redShare, S.cinderShare];
  O.bare = [B.steepLow, B.steepHigh, B.lowMetres, B.highMetres];
  // ---- where things grow
  const W = R.where, F = W.fields, HAB = ['barley', 'wheat', 'pulse', 'vineyard', 'grove', 'phrygana', 'maquis', 'wet'];
  for (const k of ['levels', 'fields', 'wild', 'wet']) checkRefs('where.' + k, W[k]);
  O.lv = W.levels.cellMetres; O.gp = W.levels.cells;
  O.fd = [...F.town, F.townReach, ...F.fira, F.firaReach, F.gentle, F.maxHeight, F.blockMetres, F.balkMetres, ...F.stripMetres];
  // the crops' shares as the dice read them: a plot's own number below sh[0] is barley, below sh[1] the wheats, and so on; the rest lies fallow
  { let c = 0; O.sh = ['barley', 'wheat', 'pulse', 'vineyard', 'grove'].map((k) => r3(c += F.shares[k])); if (Math.abs(c + F.shares.fallow - 1) > 1e-9) fail('where.fields.shares do not add up to 1'); }
  O.fg = F.firaGroveFrom; O.til = F.tilled.map(r3);
  O.wd = [W.wild.patchMetres, W.wild.maquisFrom]; O.wt = [W.wet.hollowMetres, W.wet.maxHeight];
  O.cov = R.choices.cover.options.map((o) => [o.shrubShare, o.density]); O.covAt = R.choices.cover.built; O.trunks = R.choices.trunks.built;
  // ---- the plants: a row each, sorted by level
  const rows = [];
  for (const [name, P] of Object.entries(R.plants)) {
    if (name === 'about') continue;
    const where = 'plants.' + name, k = K.plants.find((q) => q.id === P.plant);
    checkRefs(where, P);
    if (!k) { fail(`${where}: plants.json has no plant ${P.plant}`); continue; }
    for (const id of [P.plant, ...(P.also || [])]) { const q = K.plants.find((x) => x.id === id); if (!q || !q.part) fail(`${where}: ${id} is not a plant of work order 005 in plants.json`); }
    // its height: inside the checked cell, or on what heightBy names
    const hc = k.form.height, m = { m: 1, cm: 0.01, mm: 0.001 }[hc.unit] || 1;
    if (P.heightBy) checkRefs(where + '.heightBy', P.heightBy);
    else { cell(where + '.height', hc, P); if ((hc.min !== null && P.height[0] < hc.min * m - 1e-9) || (hc.max !== null && P.height[1] > hc.max * m + 1e-9)) fail(`${where}.height ${P.height} is outside the checked ${hc.min}-${hc.max} ${hc.unit}`); }
    // its months
    let mo;
    if (P.months === 'evergreen') { const e = k.form.evergreen; if (e.mark !== 'sourced' || !/^yes/.test(e.text)) fail(`${where}: 'evergreen' needs a sourced evergreen cell that says yes`); mo = MONTHS.map(() => [1, 0, 0]); }
    else if (P.months === null) { if (!libs(P).includes('V-L8')) fail(`${where}: no months, and V-L8 is not named`); mo = MONTHS.map(() => [1, 0, 0]); }
    else {
      mo = MONTHS.map((mn, i) => {
        const v = ['grow', 'tone', 'accent'].map((c) => P.months[c][i]), n = v.filter((x) => x === null).length, c = k.months && k.months[mn];
        if (n && n < 3) fail(`${where}: ${mn} is empty in one channel and not in another`);
        if (n) return null;
        if (!c || c.mark === 'none') fail(`${where}: ${mn} rests on an empty cell of plants.json`);
        else if (c.mark !== 'sourced' && !libs(P).includes('V-L6')) fail(`${where}: ${mn} rests on a cell marked ${c.mark}, and V-L6 is not named`);
        return v;
      });
      if (mo.includes(null)) {
        if (!libs(P).includes('V-L7')) fail(`${where}: has empty months, and V-L7 is not named`);
        // an empty month glides from the last known month to the next known one in its leaf; no flower is drawn in it
        mo = mo.map((v, i) => { if (v) return v; let a = 1, b = 1; while (!mo[(i - a + 12) % 12]) a++; while (!mo[(i + b) % 12]) b++; const p = mo[(i - a + 12) % 12], q = mo[(i + b) % 12]; return p.map((x, c) => (c === 2 ? 0 : x + (q[c] - x) * a / (a + b))); });
      }
    }
    const crown = P.form === 'crown', hw = HAB.map((h) => (P.where && P.where[h]) || 0);
    for (const h of Object.keys(P.where || {})) if (!HAB.includes(h)) fail(`${where}: no kind of ground is called ${h}`);
    const dials = crown ? [P.trunkShare, P.lobes, P.cone, P.trunkThick] : [P.lean, P.blades, P.droop, P.head];
    if (dials.some((d) => typeof d !== 'number')) fail(`${where}: a dial of its shape is missing`);
    rows.push({ name, lv: P.level, row: [P.level + (crown ? 0 : 4) + (P.annual ? 8 : 0), ...P.height, P.widthToHeight, ...dials, ...P.leaf, ...P.turned, ...P.accent, ...hw].map(r3)
      .concat(mo.flat().map((x) => '0123456789abcdefghijklmnopqrstuvwxyz'[Math.round(x * 35)]).join('')) });
  }
  rows.sort((a, b) => a.lv - b.lv);   // (the sort is stable: within a level the rules' own order stands)
  O.r = rows.map((r) => r.row); O.ls = [0, 1, 2, 3, 4].map((l) => rows.filter((r) => r.lv < l).length);
  O.names = rows.map((r) => r.name);
  const head = `// GENERATED by tools/plants/build.mjs from tools/plants/rules.json and tools/plants/plants.json. Do not edit: change the rules and rebuild.
// The numbers the ground and the plants of Thera in 1628 BCE are drawn from. Every plant here is a MODERN STAND-IN for what was
// found at Akrotiri as seeds, wood and charcoal: its size, colours and months are a living plant's in today's climate (grade C,
// each with its region), and where it grows is a rule, not a record. docs/plants/README.md has the claim or the liberty behind
// every number.
`;
  const names = O.names; delete O.names;
  return head + '// The rows of PLANT.r, in order: ' + names.join(', ') + '.\n' + 'const PLANT = ' + JSON.stringify(O).replace(/"(\w+)":/g, '$1:') + ';\n';
}

const a = build(), b = build();
if (bad.length) { for (const m of bad) console.error('  ' + m); console.log(`FAIL plants: ${bad.length} rule${bad.length > 1 ? 's' : ''} refused`); process.exit(1); }
if (process.argv.includes('--check')) {
  let on = ''; try { on = readFileSync(OUT, 'utf8'); } catch {}
  const ok = a === b && a === on;
  console.log(ok ? `PASS plants: two builds give the same ${a.length} bytes, and source/src/plants-data.js holds them` : `FAIL plants: ${a === b ? 'source/src/plants-data.js is not what the rules build: run node tools/plants/build.mjs' : 'two builds differ'}`);
  process.exit(ok ? 0 : 1);
}
writeFileSync(OUT, a);
console.log(`source/src/plants-data.js: ${a.length} bytes`);
