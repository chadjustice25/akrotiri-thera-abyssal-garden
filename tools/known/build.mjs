#!/usr/bin/env node
// ============================================================================
// Gathers what the page may say about the land, the planted ground and the sky (work order 012)
// ============================================================================
//   node tools/known/build.mjs [--check]     writes source/src/known-data.js; --check writes nothing and compares
// It reads tools/terrain/edits.json, tools/terrain/lib.mjs, tools/plants/rules.json, tools/plants/plants.json and
// tools/known/sky.json, land.json and sources.json and the reports it names, and changes none of them. Every word it writes is a field of one of those files; the fixed words
// of the interface are in source/src/main.js (SAY). The town's records come from tools/town/build.mjs instead.
// What it writes and why is docs/known/README.md. The output is the same for the same inputs, byte for byte.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LON0, LAT0, M_LON, M_LAT } from '../terrain/lib.mjs';
import { matchStars, pageSky } from './stars.mjs';
import { wasChecked } from './verdicts.mjs';

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..', '..'), out = path.join(root, 'source', 'src', 'known-data.js');
const json = (...p) => JSON.parse(readFileSync(path.join(root, ...p), 'utf8'));
const fail = (m) => { console.error('known/build: ' + m); process.exit(1); };
const E = json('tools', 'terrain', 'edits.json'), L = json('tools', 'known', 'land.json');

// ---------------------------------------------------------------- the land: a record for each edit, and the rule that finds it
// i the edit's id, n its name, q its grade, c its claims, b its liberty; a field the file does not have is left out.
// `at` is 1 where the page can tell, from fields of edits.json alone, that the ground at a point is that edit's. Which can and which
// cannot was found by comparing the rule with the grid (docs/known/README.md, "The land").
const said = (k) => L.changed[k] || fail(`land.json has no sentence for ${k}`); // (the card's own sentence: land.json)
const AT = { E3: 1, E4: 1, E6: 1, E7: 1, E8: 1, E9: 1 }, land = [];
for (const k of Object.keys(E)) {
  const e = E[k]; if (!e || typeof e !== 'object' || k === 'grid') continue;
  if (!e.name) fail(`${k} has no name`);
  land.push({ i: k, n: e.name, ...(AT[k] ? { s: said(k) } : {}), ...(e.grade ? { q: e.grade } : {}), ...(e.claims ? { c: e.claims } : {}), ...(e.liberty ? { b: e.liberty } : {}), ...(AT[k] ? { at: 1 } : {}) });
}
// (E9 draws two outlines, each named by its own key: the second is a hill of its own and is not called by the first's name)
const names9 = Object.keys(E.E9.basement); if (names9[0] !== E.E9.name || names9.length !== 2) fail('E9 is not as it was: its outlines are ' + names9.join(', '));
{ const k = land.findIndex((r) => r.i === 'E9'); land.splice(k + 1, 0, { ...land[k], i: 'E9b', n: names9[1], s: said('E9b') }); }
const at = (id) => land.findIndex((r) => r.i === id), d7 = E.E7, d8 = E.E8;
const rule = {
  e8: [...d8.site, d8.radiusMetres + d8.blendMetres, 0.5 /* metres: tools/terrain/build.mjs leaves lower ground as it was */], e7: [...d7.centre, ...d7.semiAxesMetres, d7.longAxisAzimuthDegrees, 1 + d7.outlineWobble],
  // outlines, tried in this order: [the record, the outline]; what is land and in none of them is E3's
  o: [[at('E6'), E.E6.bridge], [at('E4'), E.E4.southLand], ...E.E4.fromTheBay.map((p) => [at('E4'), p]), [at('E9b'), E.E9.basement[names9[1]]], [at('E9'), E.E9.basement[names9[0]]]], // (where the two hills' outlines overlap the terrain lays the second last, so it is the second's)
  k: [at('E3'), at('E7'), at('E8'), at('E9')],
};

// ---------------------------------------------------------------- the plants that are drawn: a record for each, for the list
// n the plant's name, q its grade on Thera (plants.json), c the claims and b the liberties of its recipe (rules.json), l its layer.
// Which of them stands at a point is not worked out here (docs/known/README.md, "The plants").
const P = json('tools', 'plants', 'plants.json'), R = json('tools', 'plants', 'rules.json'), LAYER = { found: 0, inferred: 1, imagined: 2 };
const plants = Object.keys(R.plants).filter((k) => R.plants[k].plant).map((k) => { const r = R.plants[k], p = P.plants.find((q) => q.id === r.plant); if (!p || !(p.layer in LAYER)) fail(`the recipe ${k} has no plant, or no layer`); return { i: k, n: p.name, l: LAYER[p.layer], ...(p.gradeOnThera ? { q: p.gradeOnThera } : {}), c: r.claims || [], b: (r.liberties || []).join(', ') }; });

// ---------------------------------------------------------------- the claims' check files
// A claim is lane#row; its lane's check is docs/research/verification/<lane>.md. Only a lane that has that file gets a link.
const lanes = [...new Set((JSON.stringify([json('tools', 'town', 'town.json'), E, P, R]).match(/\b[A-Z]\d+[a-z]?(?:_[A-Z]\w+)?(?=#\d)/g) || []))].sort().filter((l) => existsSync(path.join(root, 'docs', 'research', 'verification', l + '.md')));

// ---------------------------------------------------------------- the sky: names, passages, and which packed star is which
// stars: [name, the star's number in the page's packed order], for every star of the list that rises at Akrotiri in the
// years shown; planets and the rest by their own keys; line 2 of the card ready made from poet, work and place.
const K = json('tools', 'known', 'sky.json'), sky = pageSky(), found = matchStars(K, sky), num = Object.fromEntries(found.map((s) => [s.hip, s.i]));
for (const s of found) if (s.error) fail(s.error);
const need = (hip) => { if (num[hip] === undefined) fail(`HIP ${hip} is needed by a line or a ring and has no star`); return num[hip]; };
const passages = (a) => a.map((p, i) => `${i && a[i - 1].poet === p.poet ? '' : p.poet + ', '}${p.work} ${p.at}`).join('; '), claims = (a) => [...new Set(a.flatMap((p) => p.claims))];
const things = {}; for (const k in K.things) {
  const t = K.things[k];
  things[k] = { ...(t.today ? { n: t.today } : {}), ...(t.old ? { o: t.old, p: passages(t.in) } : {}), ...(t.oldMorning ? { o2: t.oldMorning, p2: passages(t.inMorning) } : {}), s: t.sentence, c: t.claims || claims([...t.in, ...(t.inMorning || [])]),
    ...(t.star ? { i: need(t.star) } : {}), ...(t.lines ? { l: t.lines.map((l) => l.map(need)) } : {}), ...(t.ring ? { r: t.ring.star ? [need(t.ring.star), t.ring.degrees] : [...t.ring.at, t.ring.degrees] } : {}) };
}
const gz = /const GZ = vec3f\(([^)]+)\)/.exec(readFileSync(path.join(root, 'source', 'src', 'shaders.js'), 'utf8')); if (!gz) fail('shaders.js has no GZ, the pole of the Milky Way');
for (const n of K.unnamed.names) if (!found.some((s) => s.name === n)) fail(`sky.json leaves "${n}" without a name, and it is no star of the list`);
const skyk = { stars: found.filter((s) => s.i !== undefined && !K.unnamed.names.includes(s.name) && s.rises && (s.mag <= K.iau.faintest || (K.things.bear.lines.flat().includes(s.hip)))).map((s) => [s.name, s.i]), things, aegean: K.aegean.text, pole: gz[1].split(',').map(Number) };

// The claims shown whose own check says they were not checked (verdicts.mjs): the page says "(not checked)" beside each.
const TT = json('tools', 'town', 'town.json'), shownClaims = [...Object.values(TT.masses), ...TT.open.squares, ...TT.open.streets, ...TT.open.terraces, TT.open.pithos, ...land.map((r) => ({ claims: r.c })), ...plants.map((r) => ({ claims: r.c })), ...Object.values(things).map((t) => ({ claims: t.c }))].flatMap((o) => (o && o.claims) || []);
let unchecked; try { unchecked = [...new Set(shownClaims)].filter((c) => c.includes('#') && !wasChecked(c)).sort(); } catch (e) { fail(e.message); }

// ---------------------------------------------------------------- the works a card names, by the addresses in the claims' own rows
const S = json('tools', 'known', 'sources.json'), workOf = Object.fromEntries(S.works.flatMap((w, i) => (w.from || []).map((u) => [u, i]))), workId = Object.fromEntries(S.works.map((w, i) => [w.id, i])), idx = (a) => a.map((id) => workId[id] ?? fail(`sources.json has no work "${id}"`));
const rowsIn = {}, reportRows = (lane) => (rowsIn[lane] ||= S.reports[lane] ? readFileSync(path.join(root, 'docs', 'research', S.reports[lane]), 'utf8').split('\n').filter((l) => l.startsWith('|')) : fail(`sources.json names no report for ${lane}`));
const worksOf = (c) => {
  if (S.byHand[c]) return idx(S.byHand[c]);
  const [lane, n] = c.split('#'), row = reportRows(lane).find((l) => l.split('|')[1].trim() === n); if (!row) fail(`${c} has no row in its report`);
  const us = (row.match(/https?:\/\/[^\s|;]+/g) || []); if (!us.length) fail(`${c} names no address in its report`);
  return [...new Set(us.map((u) => workOf[u] ?? fail(`${c} comes from ${u}, which sources.json does not know`)))];
};
const onCards = [...new Set([...Object.values(TT.masses), ...TT.open.terraces, TT.open.pithos, ...land.filter((r) => r.at).map((r) => ({ claims: r.c })), ...Object.values(things).map((t) => ({ claims: t.c }))].flatMap((o) => (o && o.claims) || []))].sort();
const srck = { w: S.works.map((w) => [w.title, w.by, w.url]), c: Object.fromEntries(onCards.map((c) => [c, worksOf(c)])), g: Object.fromEntries(Object.entries(S.given).filter(([k]) => k !== 'about').map(([k, v]) => [k, idx(v)])) };
{ const used = new Set([...Object.values(srck.c), ...Object.values(srck.g)].flat()); S.works.forEach((w, i) => { if (!used.has(i)) fail(`no card names the work "${w.id}"`); }); }

const js = (o) => JSON.stringify(o).replace(/"(\w+)":/g, '$1:');
const text = `// GENERATED by tools/known/build.mjs from tools/terrain/edits.json, tools/terrain/lib.mjs, tools/plants/rules.json,
// tools/plants/plants.json, tools/known/land.json, sources.json and sky.json. Do not edit: change those and rebuild (docs/known/README.md).
// GEO: the world's place on the Earth: the longitude and the latitude of its middle, and the metres in a degree of each.
const GEO = ${js([LON0, LAT0, M_LON, M_LAT])};
// The land: a record for each named edit (i its id, n name, s what the card says was changed, q grade, c claims, b liberty, at 1 where the page can tell the ground is its), and the rule.
const LANDK = ${js(land)};
const LANDR = ${js(rule)};
// The plants that are drawn: a record for each (i its recipe, n name, l layer, q grade on Thera, c claims, b liberties).
const PLANTK = ${js(plants)};
// The lanes whose check is in docs/research/verification/.
const LANEK = ${js(lanes)};
// The claims shown that were not checked, by their own lane's check.
const UNCHK = ${js(unchecked)};
// The works a card names under Sources (tools/known/sources.json): w each title, who and when, and address; c each claim's works; g those a card names beside its claims.
const SRCK = ${JSON.stringify(srck)};
// The sky: today's names of stars with their numbers in the packed order; what Homer and Hesiod name (n today's name, o the old name,
// p the passages, o2 and p2 Venus's by morning, s the sentence, c the claims, l the lines and r the ring); and the Milky Way's pole.
const SKYK = ${js(skyk)};
`;
if (process.argv.includes('--check')) { const same = readFileSync(out, 'utf8') === text; console.log(same ? 'PASS known/build: source/src/known-data.js is what the data gives' : 'FAIL known/build: source/src/known-data.js is not what the data gives'); process.exit(same ? 0 : 1); }
writeFileSync(out, text);
console.log(`source/src/known-data.js: ${text.length} characters; ${land.length} records of the land, ${land.filter((r) => r.at).length} of them found at a point; ${plants.length} plants; ${lanes.length} lanes with a check; ${skyk.stars.length} named stars`);
