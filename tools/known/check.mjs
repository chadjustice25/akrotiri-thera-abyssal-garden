#!/usr/bin/env node
// ============================================================================
// Checks everything the page can say about how a thing is known (work order 012)
// ============================================================================
//   node tools/known/check.mjs [--prove] [--brief]
// It reads the GENERATED data the page is built from (source/src/town-data.js, source/src/known-data.js), the page's own
// code (the fixed words, the rule that names the ground, the readers of the grid and the stars) and the built index.html,
// and holds them against the files the words come from: tools/town/town.json, tools/terrain/edits.json and lib.mjs,
// tools/plants/plants.json and rules.json, tools/known/sky.json, and docs/research/verification/. It works everything out
// again on its own; it shares only the reader of the page's stars with tools/known/build.mjs.
// Exit 0 only when all of it agrees; 1 otherwise. The last line is the result.
// --prove spoils one input at a time, in memory, and requires the check to fail on every one. --brief leaves out the claims.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { LAT0, LON0, M_LAT, M_LON } from '../terrain/lib.mjs';
import { matchStars, pageSky } from './stars.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), read = (...p) => readFileSync(path.join(root, ...p), 'utf8');
const VER = (lane) => path.join(root, 'docs', 'research', 'verification', lane + '.md');

// Every fixed word of the card, the list and the lines (docs/known/README.md §4), written here a second time on purpose: a word
// changed in the page and not here is a failure, so that no sentence reaches a viewer unread.
const FIXED = {
  signs: ['Found by excavation', 'Our reconstruction', "Today's land, changed by us", 'Computed for this hour', 'Drawn by eye along its real line'],
  more: 'How we know', less: 'Show less', close: 'Close', key: ' (Y)',
  dugIn: ['Digging began here in ', '.'], noYear: 'We have no exact year for any digging here.',
  hows: ['About half or more of this outline follows the public map of the excavated walls. The rest is our reconstruction.', 'It stands inside the public map of the excavation, but its outline is our reconstruction.', 'Nobody has dug here, so what stood here is not known. We drew this house about the size of the houses found inside the excavated walls.'],
  sure: 'How sure', weigh: { A: 'strong evidence', B: 'partial evidence', C: 'no direct evidence', 'B/C': 'partial or no direct evidence' }, graded: [' (grade ', ')'], theYear: 'The date of the digging: ', itself: 'The building: ', noGrade: 'No grade is given.', noHouse: 'We have no evidence for this house itself.',
  when: 'When digging began', as: ', taken with ', shown: 'Shown in', shownIn: ['Found, the layer of what was dug up, and in Inferred.', 'Inferred only. In Found it is not there.', 'Every layer: the land is the same in all of them.'],
  part: 'Part of', name: 'Name', modern: 'A modern one. Its ancient name is not known.',
  sources: 'Sources', ai: 'What we took from them was checked by AI agents. No archaeologist has checked it yet.', why: ['Where we had to choose for ourselves, ', 'our records give the reason', ' under ', '.'], nothing: 'None.', rules: 'https://github.com/chadjustice25/akrotiri-thera-abyssal-garden/blob/main/docs/HISTORICAL_STANDARD.md#6-liberties',
  ground: 'The ground here', whole: 'The land as a whole', was: "It is today's land, changed back towards how it was before the eruption.", thisEdit: 'This change: ',
  today: "today's name", greek: 'later Greek', greekName: 'Later Greek name', greekIn: 'Named in', bodies: ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'],
  star: 'The star stands where it stood at this date and hour. Its size and brightness are made by eye.', planet: "The planet stands where it stood at this date and hour. Its size and colour are made by eye, and its brightness follows today's formulas.",
  sun: 'The sun stands where it stood at this date and hour.', moon: '. Its place and its phase are computed for this date and hour.',
  wide: ['We draw it ', ' times as wide as in life, because a screen squeezes a wide view into a small space: at its true size it would look several times smaller than in life. You can choose its size in the menu.'], trueSize: 'We draw it at its true size, which looks several times smaller on a screen than in life. You can choose its size in the menu.',
  sureStar: 'Its place: strong evidence (grade A), from the Hipparcos catalogue. Its size, brightness and colour: made by eye (grade C), the colour from the catalogue at half strength.',
  surePlanet: "Its place: strong evidence (grade A), by a model fitted to NASA JPL's DE441. Its size, brightness and colour: made by eye (grade C), the brightness by today's formulas.",
  sureSun: "Its place: strong evidence (grade A), by a model fitted to NASA JPL's DE441. Its size, brightness and colour: made by eye (grade C).",
  sureMoon: "Its phase: strong evidence (grade A). Its place: partial evidence (grade B), by a model fitted to NASA JPL's DE441. Its size, brightness and colour: made by eye (grade C).",
  sureBand: 'It lies along the galactic equator and turns with the stars. Its clouds, brightness and colour: made by eye (grade C).',
  scripts: 'Linear A and Cretan Hieroglyphic are undeciphered, and no star name is known from the Linear B tablets, which are palace accounts.', iau: 'From the IAU Catalog of Star Names. ',
  none: 'not given', unchecked: ' (not checked)', layer: 'Layer', layers: ['Found', 'Inferred', 'Imagined'], begun: 'Begun in ', undated: 'Not dated', gradeYear: 'Grade of that year', gradeEdit: 'Grade of that change', claims: 'Our checks', by: 'Claims checked by', who: 'AI agents, and no archaeologist', codes: ' Each code, such as T2#58, opens our check of the claim with that number.', liberty: 'Our own choice, entry',
  town: 'The town, in the order its excavation was begun', land: "The land, by what we changed from today's", plants: 'The plants that are drawn, each placed by us', gradeThera: 'Grade on Thera', go: 'Go', notYet: 'not drawn at this step of the excavation',
  show: 'Show the list', hide: 'Hide the list', checks: 'https://github.com/chadjustice25/akrotiri-thera-abyssal-garden/blob/main/docs/research/verification/',
};
const NOSTAR = ['Achernar', 'Alcyone', 'Alnair', 'Ankaa', 'Miaplacidus', 'Nunki', 'Peacock', 'Tiaki', 'Toliman', 'Uridim']; // (docs/known/README.md, 8: why each is left out)
// which field stands under which words, in the code that writes the card: a field under another heading would pass every test of the words alone
const UNDER = ["ckPut(SAY.shown, SAY.shownIn[r.l])", "ckSay(SAY.hows[r.h])", "ckPut(SAY.part, r.g)", "r.y ? SAY.theYear + ckGrade(r.y) : ''", "r.q ? SAY.itself + ckGrade(r.q) : ''", "ckPut(SAY.sure, r.h === 2 ? SAY.noHouse : [", "ckSay(y ? SAY.dugIn[0] + y + SAY.dugIn[1] : SAY.noYear)", "const y = r.s < DND ? TOWND.years[r.s - 1] : 0", "line.append(' ' + SAY.why[0]); ckLink(line, SAY.why[1], SAY.rules); line.append(SAY.why[2] + b + SAY.why[3])", "ckPut(SAY.whole, SAY.was)", "ckSay(r.s);", "r.q ? SAY.thisEdit + ckGrade(r.q) : SAY.noGrade", "ckShow(SAY.ground, '', 2)", "ckClaims(r.c, r.b, [...(r.h === 0 ? SRCK.g.map : []), ...(r.s < DND ? SRCK.g.years : [])]); ckShow(r.n, '', r.l);", "!works.size ? SAY.nothing : !c || !c.length || c.some(ckDone) ? SAY.ai : ''", "const ckDone = (c) => !UNCHK.includes(c);", "for (const s of c || []) for (const w of SRCK.c[s]) works.set(w, works.get(w) || !ckDone(s));", "ckLink(line, SRCK.w[w][0], SRCK.w[w][2]); line.append(', ' + SRCK.w[w][1] + (un ? SAY.unchecked : '') + '. ')", "return SAY.weigh[g] + SAY.graded[0] + g + SAY.graded[1]", "ckS.lastChild.textContent = SAY.signs[sign]", "n < 7 ? SAY.bodies[n] : n >= 100 ? SKYK.stars[n - 100][0] : t.n", "group ? SAY.greek : SAY.today, n === 10 ? 4 : 3)", "ckSay(n === 0 ? SAY.sun : t ? t.s : star ? SAY.star : SAY.planet)", "ckSay(ckUp(moonSay(askM)) + SAY.moon)", "n < 2 ? (discs > 1 ? SAY.wide[0] + discs + SAY.wide[1] : SAY.trueSize) : SKYK.aegean.slice(0, AEG)", "n === 0 ? SAY.sureSun : n === 1 ? SAY.sureMoon : n === 10 ? SAY.sureBand : star ? SAY.sureStar : SAY.surePlanet", "(n < 2 ? SKYK.aegean : SAY.scripts)", "ckClaims(t && t.c, '', [...(n === 10 ? SRCK.g.band : star ? SRCK.g.star : SRCK.g.solar), ...(n >= 100 ? SRCK.g.named : []), ...SRCK.g.scripts])", "t = n === 3 ? T.venus : n === 10 ? T.milky : n >= 100 ? SKT[n - 100] : n >= 20 ? SKG[n - 20] : null", "ckBuilding(TOWNK.recs[recOf[askR]])", "const n = landAt(AK[0], AK[2], hAt(AK[0], AK[2])); if (n >= 0) { askK = 2; askN = n; ckLand(LANDK[n]); }", "if (UNCHK.includes(s)) el('span', SAY.unchecked, to)", "pair(t, SAY.gradeYear, p.y || SAY.none)", "pair(t, recs === LANDK ? SAY.gradeEdit : SAY.gradeThera, r.q || SAY.none)", "SAY.by + ' ' + SAY.who"];
// what each sentence of the ground must speak of, so that two of them exchanged in land.json itself are seen
const GROUND = { E3: /ash and pumice.*our estimate/, E4: /sea here today was land/, E6: /strait.*channel/, E7: /island stood in the bay/, E8: /the town.*ridge/, E9: /this old mountain/, E9b: /this old hill/ };
const OWN = ['Our own calculation', 'Revised Minoan eruption volume as benchmark for large volcanic eruptions', 'Osadnictwo na wyspie Thira (Santoryn) od neolitu po późną epokę brązu'], GIVEN = { map: ['Map Akrotiri 1600 BC'], years: ["The excavators' yearly reports"], star: ['The Hipparcos Catalogue'], named: ['IAU Catalog of Star Names'], solar: ['Horizons, with the ephemeris DE441'], band: ['The Hipparcos Catalogue'], scripts: ['SigLA, a database of Linear A', 'Documents in Mycenaean Greek'] };
const UNCHECKED = []; // (T2b#35 and T3c_Claude#203 and #204 stood here until they were checked, 2026-12-28)
const MARKS = ['not drawn in this layer', '', 'paving drawn with the houses beside it'];
const REPO = 'https://github.com/chadjustice25/akrotiri-thera-abyssal-garden', link = (u, t) => `<a href="${REPO}${u}" target=_blank rel=noopener>${t}</a>`;
const PAGE = [`<p id=kn>The records of how each thing here is known are ${link('', 'open to read')}.</p>`, `<p id=x>How each thing here is known is in the project's records: ${link('/blob/main/docs/HISTORICAL_STANDARD.md', 'its evidence rules and its table of liberties')}, ${link('/blob/main/docs/STANDARDS_AUDIT.md', 'a check of this work against the London Charter and the Seville Principles, made by an AI agent, with the gaps it found')}, and ${link('', 'everything else')}. No archaeologist has reviewed this work. Thera`,
  "every name shown for a building, street or square is a modern one: the excavators', the public map's, or a plain description of ours.",
  'The lines join the constellations Homer names, in Greek poems some nine centuries later than this sky. They are not Minoan.', "<span>Homer's lines</span><button>Hidden</button><button>Shown</button>", '<span>How it is known</span><button>Show the list</button>', 'Ask how a thing is known',
  "Homer's lines (the row above, off at first) join the stars after a modern figure: Homer names these constellations and does not say which stars make them."];
// what the code that writes the card and the list may hold besides: joins, element names and ids, none of them a word for a viewer
const LITERALS = new Set(['', ' ', ' · ', ', ', '.', '%', '.md', '_blank', 'noopener', 'a', 'b', 'br', 'button', 'touchstart', 'touchend', 'div', 'dl', 'dt', 'dd', 'i', 's', 's s', 'f', '. ', '.', ' (', ',', 'em', 'h2', 'p', 'small', 'span', 'ck', 'ki', 'kl', 'zm', 'pleiades', 'hyades', 'bootes', 'dog', 'orion', 'bear']);
// the cells of land the rule gives each edit on the page's own grid (docs/known/README.md §6; the comparison there is with a rebuild of the
// terrain before its heights are packed, which rounds them: 451 fewer cells of the 93,393 are land on the page's grid)
const CELLS = { E3: 47878, E4: 29034, E6: 1844, E7: 9534, E8: 600, E9: 3552, E9b: 486 }, NONE = 14;

const inputs = () => ({
  town: read('source', 'src', 'town-data.js'), known: read('source', 'src', 'known-data.js'), main: read('source', 'src', 'main.js'), world: read('source', 'src', 'world.js'), page: read('index.html'),
  T: JSON.parse(read('tools', 'town', 'town.json')), E: JSON.parse(read('tools', 'terrain', 'edits.json')), P: JSON.parse(read('tools', 'plants', 'plants.json')), R: JSON.parse(read('tools', 'plants', 'rules.json')), K: JSON.parse(read('tools', 'known', 'sky.json')), L: JSON.parse(read('tools', 'known', 'land.json')), t16: read('docs', 'research', 'verification', 'T16.md'), S: JSON.parse(read('tools', 'known', 'sources.json')), skyDoc: read('docs', 'sky', 'README.md'), report: (lane) => (REPS[lane] ||= read('docs', 'research', ...REPORT[lane].split('/'))), traced: JSON.parse(read('tools', 'town', 'traced.json')), rep: JSON.parse(read('docs', 'terrain', 'build-report.json')), ver: (lane) => (VERS[lane] ||= readFileSync(VER(lane), 'utf8')),
});
const REPS = {}, REPORT = { T1: 'claude/T1_Claude.md', T1b: 'claude/T1b_Claude.md', T1c: 'claude/T1c_Claude.md', T2: 'claude/T2_Claude.md', T2b: 'claude/T2b_Claude.md', T16: 'neon/T16_Neon.md' };
const VERS = {}, cellRows = (s) => s.replace(/[*`\s]/g, '').split(',').flatMap((v) => { const m = /^([A-Z]?)(\d+)–\1(\d+)$/.exec(v); return m ? Array.from({ length: m[3] - m[2] + 1 }, (_, k) => m[1] + (+m[2] + k)) : [v]; });
// the rows a check file's tables hold, by the first cell: "19–22" and "1, 3, 4" are the rows they name
const ROWS = {}, rowsOf = (lane) => (ROWS[lane] ||= new Set(readFileSync(VER(lane), 'utf8').split('\n').filter((l) => l.startsWith('|')).flatMap((l) => l.split('|')[1].replace(/[*`\s]/g, '').split(',').flatMap((s) => { const m = /^(\d+)–(\d+)$/.exec(s); return m ? Array.from({ length: m[2] - m[1] + 1 }, (_, i) => String(+m[1] + i)) : [s]; }))));
const SKY = pageSky(), TERRAIN = read('source', 'src', 'terrain-data.js'); let CELLH = null;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b), run = (code, ret) => vm.runInNewContext(`${code}\n;(${ret})`, { Math, Uint8Array, Uint16Array, Int32Array, Float32Array, Float64Array, atob });

function check(I, print = () => {}) {
  const bad = [], say = (m) => { if (!bad.includes(m)) bad.push(m); }, eq = (a, b, m) => { if (!same(a, b)) say(`${m}: the page has ${JSON.stringify(a)}, the data ${JSON.stringify(b)}`); };
  const { TOWND, TOWNK } = run(I.town, '{ TOWND, TOWNK }'), D = run(I.known, '{ GEO, LANDK, LANDR, PLANTK, LANEK, UNCHK, SKYK, SRCK }'), { T, E, P, R, K } = I;
  const shown = []; // every string that can be shown, with where

  // ---- the town: each record against its mass, field by field; labels only as plain words or as kept
  const W = T.layers.plainWords, other = T.layers.dig.shownAs || {}, plain = (l) => (l in other ? other[l] : l in W.words ? W.words[l] : W.kept.includes(l) ? l : (say(`the label "${l}" has no plain words and is not among those kept`), l)), yes = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== ''));
  const step = (d) => (typeof d.begun === 'number' ? TOWND.years.indexOf(d.begun) + 1 : TOWND.years.length + 1), when = (d) => (d.sure === 'to the year' || d.sure === 'unknown' ? '' : `${d.day || (Array.isArray(d.begun) ? d.begun.join('–') : d.begun)} (${d.sure})`);
  const dig = (d) => ({ s: step(d), w: when(d), y: d.grade === '—' ? undefined : d.grade.replace(/ \(1967\); A \(1969 pyre\)$/, '') }), masses = Object.keys(T.masses).filter((k) => k !== 'about'), rec = Object.fromEntries(TOWNK.recs.map((r) => [r.i, r]));
  const FIELDS = 'i n g p l h s w y a c q b'.split(' ');
  for (const r of TOWNK.recs) { for (const f of Object.keys(r)) if (!FIELDS.includes(f)) say(`the record ${r.i} has a field "${f}" that nothing checks`); for (const f of ['n', 'g', 'w', 'y', 'a', 'q', 'b']) if (r[f]) shown.push([`town ${r.i}.${f}`, r[f]]); }
  if (TOWNK.recs.length !== masses.length + 1 + T.open.terraces.length + 1) say(`${TOWNK.recs.length} records of the town, and the data has ${masses.length} masses, ${T.open.terraces.length} terraces, a jar and the rule's houses`);
  for (const id of masses) {
    const m = T.masses[id], r = rec[id]; if (!r) { say(`no record for ${id}`); continue; }
    eq(yes({ n: r.n, s: r.s, w: r.w, y: r.y, c: r.c, q: r.q, b: r.b, p: r.p }), yes({ n: plain(m.label), ...dig(m.dig), c: m.claims, q: m.grade, b: m.liberty, p: m.partOf }), id);
    if (r.g !== undefined) eq(r.g, plain(m.group), `${id}, part of`); else if (m.group && !r.n.includes(m.group)) say(`${id} does not say it is part of ${m.group}`);
    if (m.status && r.l !== (m.status === 'excavated' ? 0 : 1)) say(`${id} is ${m.status} and the page gives layer ${r.l}`);
    if (r.h !== r.l) say(`${id}: its outline and its layer disagree`);
  }
  T.open.terraces.forEach((t, k) => { const r = rec['terrace' + (k + 1)] || {}; eq(yes({ n: r.n, l: r.l, h: r.h, s: r.s, w: r.w, y: r.y, c: r.c, q: r.q, b: r.b }), yes({ n: plain(t.label), l: 0, h: 1, ...dig(t.dig), c: t.claims, q: t.grade, b: 'A-L10' }), `terrace ${k + 1}`); });
  { const j = T.open.pithos, sq = [...T.open.squares, ...T.open.streets].find((o) => o.label === j.dig.takes); eq(yes({ ...rec.pithos, i: undefined }), yes({ n: plain('pithos'), l: 0, ...dig(sq.dig), a: plain(j.dig.takes), c: j.claims, b: j.dig.liberty }), 'the jar'); }
  eq(rec.rule, { i: 'rule', n: plain('house by rule'), l: 1, h: 2, c: [], b: 'A-L1' }, "the rule's houses");
  // whose record is whose: the packed town's own rows, in their order, against the records the runs give them
  const G = run(I.town + /function decodeTown[\s\S]*?\nconst TOWNG = [^\n]*/.exec(I.world)[0], 'TOWNG'), NM = G.M.length, nm = masses.length, ALL = NM + G.ter.length + 1;
  eq(TOWNK.runs, [[1, nm, 1, 1], [nm + 1, NM, 0, 0], [NM + 1, ALL, nm + 1, 1]], 'which rows show which records');
  eq(TOWNK.recs.map((r) => r.i).sort(), ['rule', ...masses, ...T.open.terraces.map((_, k) => `terrace${k + 1}`), 'pithos'].sort(), 'the records');
  TOWNK.recs.slice(1, nm + 1).forEach((r, k) => { const m = G.M[k], id = r.i; if (!T.masses[id]) return; if (T.masses[id].storeys && T.masses[id].storeys !== m.st) say(`${id}: the town draws ${m.st} storeys in its row and the data has ${T.masses[id].storeys}`); if ((m.exc ? 0 : 1) !== r.l) say(`${id}: the town draws it ${m.exc ? 'as Found' : 'as Inferred'} and its record says layer ${r.l}`); if (m.exc && Math.ceil(m.dw[0]) + 1 !== r.s && Math.ceil(m.dw[1]) !== r.s) say(`${id} appears at the dig's steps ${m.dw} and its record says step ${r.s}`); });
  // and by place: the outline packed in each row is the traced outline of the mass its record names, a terrace's is its own, and the jar comes last
  const mid = (o) => { let x = 0, z = 0, k = 0; for (const [a, b] of o) { x += a; z += b; k++; } return [x / k, z / k]; }, pts = (o) => Object.values(o).reduce((r, v, k, l) => (k % 2 ? r : [...r, [v, l[k + 1]]]), []), off = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), TR = Object.fromEntries(I.traced.buildings.map((q) => [q.id, q.outline]));
  // (the plan's pixels to the world's metres, found again from the traced outlines, which hold both)
  const all = I.traced.buildings.flatMap((q) => q.outline.map((w, k) => [q.outlinePx[k], w])), fit = (k) => { const n = all.length, mx = all.reduce((s, q) => s + q[0][k], 0) / n, my = all.reduce((s, q) => s + q[1][k], 0) / n, m = all.reduce((s, q) => s + (q[0][k] - mx) * (q[1][k] - my), 0) / all.reduce((s, q) => s + (q[0][k] - mx) ** 2, 0); return (v) => my + m * (v - mx); }, fx = fit(0), fz = fit(1), world = (p) => [fx(p[0]), fz(p[1])];
  TOWNK.recs.slice(1, nm + 1).forEach((r, k) => { if (TR[r.i] && off(mid(pts(G.M[k].o)), mid(TR[r.i])) > 0.6) say(`the record ${r.i} is given to row ${k + 1}, which stands ${off(mid(pts(G.M[k].o)), mid(TR[r.i])).toFixed(1)} m from its outline`); });
  T.open.terraces.forEach((t, k) => { const r = TOWNK.recs[nm + 1 + k] || {}; if (r.n !== plain(t.label)) say(`row ${NM + 1 + k} is the ${t.label} and its record is "${r.n}"`); if (off(mid(pts(G.ter[k])), mid(t.outlinePx.map(world))) > 0.6) say(`the terrace in row ${NM + 1 + k} is not where ${t.label} is`); });
  if ((TOWNK.recs[TOWNK.recs.length - 1] || {}).i !== 'pithos') say('the last row is the jar and its record is another');
  for (const r of TOWNK.recs) if (r.a !== undefined && r.i !== 'pithos') say(`${r.i} says it is "taken with" ${r.a}: only the jar is`);
  for (const k in W.words) if (W.words[k] === k) say(`the plain words for "${k}" are the builders' own label`);
  // the list and the caption (a place whose own label is not shown is only looked up here)
  const soft = (l) => other[l] || W.words[l] || (W.kept.includes(l) ? l : null);
  const digs = [...masses.map((id) => [T.masses[id].label, T.masses[id].dig, T.masses[id].claims]), ...T.open.squares.concat(T.open.streets, T.open.terraces).map((o) => [o.label, o.dig, o.claims])];
  const words = new Set([...Object.values(W.words), ...W.kept]), shownAs = Object.values(T.layers.dig.shownAs || {});
  for (const p of TOWNK.list) {
    shown.push(['list', p.n], ...[p.w, p.y].filter(Boolean).map((v) => [`list ${p.n}`, v]));
    if (!digs.some(([l, d]) => (soft(l) === p.n || soft(d.label) === p.n) && same(yes(dig(d)), yes({ s: p.s, w: p.w, y: p.y })))) say(`the list's "${p.n}" is no place of the data with that year and grade`);
    for (const c of p.c) if (!digs.some(([, , cs]) => (cs || []).includes(c))) say(`the list's "${p.n}" shows ${c}, which no place of the data cites`);
    // its name is the name of what stands on its rows, and it is marked drawn, not drawn or paving as they are
    for (const k of p.r) { const r = TOWNK.recs[k > NM ? k - NM + nm : k] || {}, m = T.masses[r.i], up = m && T.masses[m.partOf], t = /^terrace(\d)/.exec(r.i), o = t && T.open.terraces[t[1] - 1]; if (![m, up, o].filter(Boolean).some((q) => [soft(q.label), soft(q.dig.label)].includes(p.n))) say(`the list's "${p.n}" stands on row ${k}, which is "${r.n}"`); }
    { const rs = p.r.map((k) => TOWNK.recs[k > NM ? k - NM + nm : k] || {}); eq(p.m, !rs.length ? 2 : rs.some((r) => r.l === 0) ? 1 : 0, `whether the list's "${p.n}" is drawn in Found`); }
    // its rows, and every claim of what stands on them (and of the street, square or terrace itself), no more and no fewer
    const on = p.r.map((k) => TOWNK.recs[k > NM ? k - NM + nm : k] || {}), open = p.m === 2 || on.some((r) => /^terrace/.test(r.i)) ? T.open.squares.concat(T.open.streets, T.open.terraces).filter((o) => [soft(o.label), soft(o.dig.label)].includes(p.n)) : [];
    eq([...p.c].sort(), [...new Set([...on.flatMap((r) => (T.masses[r.i] || {}).claims || []), ...open.flatMap((o) => o.claims || [])])].sort(), `the claims of the list's "${p.n}"`);
  }
  // where "Go" goes: a place's middle is the middle of its own rows, a street's or a square's is on it
  for (const p of TOWNK.list) {
    const own = p.r.filter((k) => k <= nm).map((k) => TOWNK.recs[k].i).filter((id) => TR[id]), xs = own.flatMap((id) => TR[id]);
    const spots = [...T.open.squares, ...T.open.streets].filter((o) => [soft(o.label), soft(o.dig.label)].includes(p.n)).map((o) => world(o.atPx || o.alongPx[o.alongPx.length >> 1]));
    if (own.length) { const lo = [0, 1].map((a) => Math.min(...xs.map((q) => q[a]))), hi = [0, 1].map((a) => Math.max(...xs.map((q) => q[a]))); if (p.x < lo[0] || p.x > hi[0] || p.z < lo[1] || p.z > hi[1] || Math.abs(p.d - Math.max(...xs.map((q) => off(q, [p.x, p.z])))) > 0.3) say(`the list's "${p.n}" goes to ${p.x}, ${p.z} (reach ${p.d}), which is not where it stands`); }
    else if (!spots.some((q) => off(q, [p.x, p.z]) < 0.6)) say(`the list's "${p.n}" goes to ${p.x}, ${p.z}, which is not on it`);
  }
  { const have = new Set(TOWNK.list.flatMap((p) => p.r)); for (let k = 1; k <= ALL - 1; k++) if ((k <= nm || k > NM) && !have.has(k)) say(`row ${k} of the town, "${(TOWNK.recs[k > NM ? k - NM + nm : k] || {}).n}", is in no place of the list`); for (const o of T.open.squares.concat(T.open.streets)) if (!TOWNK.list.some((p) => [soft(o.label), soft(o.dig.label)].includes(p.n))) say(`"${o.label}" is not in the list`); }
  for (const [st, l] of TOWND.rows) { shown.push(['caption', l]); if (!digs.some(([a, d]) => (soft(a) === l || soft(d.label) === l || (shownAs.includes(l) && other[d.label] === l)) && (step(d) === st || d.sure === 'range'))) say(`the caption shows "${l}" at step ${st}, where the data has no such place`); if (!words.has(l) && !shownAs.includes(l)) say(`the caption's "${l}" is neither a plain word nor a label that was kept`); }
  { const rowsBy = new Map(); for (const [, d] of digs) if (!rowsBy.has(d.t8)) rowsBy.set(d.t8, d); // every row of T8 is in the caption, at its step, with its day or range
    for (const d of rowsBy.values()) if (!TOWND.rows.some((c) => c[0] === step(d) && c[1] === (other[d.label] || soft(d.label)) && c[2] === when(d))) say(`the caption lacks "${d.label}" at step ${step(d)}${when(d) ? ', ' + when(d) : ''}`);
    for (const c of TOWND.rows) if (![...rowsBy.values()].some((d) => c[0] === step(d) && c[1] === (other[d.label] || soft(d.label)) && c[2] === when(d))) say(`the caption's "${c[1]}", ${c[2] || 'with no day'}, at step ${c[0]}, is no row of the data`); }
  { // each entry of the caption once, and marked drawn, not drawn or paving (and how many) as the layers of the town have it
    const by = {}, tell = (l) => JSON.stringify(l.sort()); for (const c of TOWND.rows) { const d = digs.find(([, d]) => (other[d.label] || soft(d.label)) === c[1] && step(d) === c[0]); if (d) (by[d[1].t8] ||= []).push(c.slice(3)); }
    for (const t8 in by) { const ms = masses.filter((id) => String(T.masses[id].dig.t8) === t8), own = ms.filter((id) => !T.masses[id].partOf), up = (id) => (rec[id] || {}).l === 0, a = own.filter(up).length, any = ms.some(up) || T.open.terraces.some((t) => String(t.dig.t8) === t8);
      const want = own.length > 1 ? [[1, a], [0, own.length - a]].filter((v) => v[1]) : [[any ? 1 : ms.length ? 0 : 2, 0]]; if (tell(by[t8]) !== tell(want)) say(`the caption marks row ${t8} of T8 ${tell(by[t8])}, and the town has ${tell(want)}`); } }
  // a label the builders made up reaches the page only through its plain words
  const made = Object.keys(W.words).filter((k) => W.words[k] !== k);

  // ---- the land and the plants
  const edits = Object.keys(E).filter((k) => k !== 'grid' && E[k] && typeof E[k] === 'object'), hill = Object.keys(E.E9.basement);
  eq(D.LANDK.map((r) => r.i), edits.flatMap((k) => (k === 'E9' ? ['E9', 'E9b'] : [k])), 'the edits');
  for (const r of D.LANDK) { const e = E[r.i === 'E9b' ? 'E9' : r.i] || {}; eq(yes({ n: r.n, s: r.s, q: r.q, c: r.c, b: r.b }), yes({ n: r.i === 'E9b' ? hill[1] : e.name, s: r.at ? I.L.changed[r.i] || 'no sentence' : undefined, q: e.grade, c: e.claims, b: e.liberty }), `edit ${r.i}`); shown.push(...['n', 's', 'q', 'b'].filter((f) => r[f]).map((f) => [`land ${r.i}.${f}`, r[f]])); }
  for (const k in GROUND) if (!GROUND[k].test(I.L.changed[k] || '')) say(`the sentence of ${k} does not speak of what ${k} is`);
  E.E9.summits.forEach((s, i) => { const up = I.rep.edits.E9.summits[s.name].raisedByMetres, k = i ? 'E9b' : 'E9'; if (s.name !== hill[i] || !I.L.changed[k].includes(`by about ${Math.round(up)} metres`)) say(`the sentence of ${k} does not say how far the terrain raised ${s.name}: ${up} m`); });
  for (const r of D.PLANTK) { const u = R.plants[r.i] || {}, p = P.plants.find((q) => q.id === u.plant) || {}; eq(yes({ n: r.n, l: FIXED.layers[r.l].toLowerCase(), q: r.q, c: r.c, b: r.b }), yes({ n: p.name, l: p.layer, q: p.gradeOnThera || undefined, c: u.claims || [], b: (u.liberties || []).join(', ') }), `plant ${r.i}`); shown.push(...['n', 'q', 'b'].filter((f) => r[f]).map((f) => [`plant ${r.i}.${f}`, r[f]])); }
  eq(D.PLANTK.map((r) => r.i), Object.keys(R.plants).filter((k) => R.plants[k].plant), 'the plants, each once');

  // ---- the four numbers and the shelter's centre, by the page's own functions
  eq(D.GEO, [LON0, LAT0, M_LON, M_LAT], 'the four numbers');
  const rule = /\/\/ <known-rule>[\s\S]*?\/\/ <\/known-rule>/.exec(I.world)[0], g = run(I.known + rule, '{ x: geoX(25.40345), z: geoZ(36.3517), landAt }');
  if (Math.abs(g.x + 139) > 1 || Math.abs(g.z - 5914) > 1) say(`the shelter's centre comes to x ${g.x.toFixed(1)}, z ${g.z.toFixed(1)}, not to -139 and 5,914`);
  // the rule that names the ground, over every cell of the page's own grid
  if (!CELLH) { const dec = /\/\/ <terrain-decoder>[\s\S]*?\/\/ <\/terrain-decoder>/.exec(I.world)[0]; CELLH = run(TERRAIN + dec, "decodeTerrain(Uint8Array.from(atob(TERRAIN), (c) => c.charCodeAt(0)))"); }
  const { N, q } = CELLH, C = E.grid.cellMetres, n = {}; for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k++) { if (q[k] <= 0) continue; const a = g.landAt((i + 0.5 - N / 2) * C, (j + 0.5 - N / 2) * C, q[k] / 4), id = a < 0 ? 'none' : D.LANDK[a].i; n[id] = (n[id] || 0) + 1; }
  for (const k in CELLS) if (n[k] !== CELLS[k]) say(`the rule gives ${k} ${n[k]} cells of land, not the ${CELLS[k]} of the record`);
  if ((n.none || 0) !== NONE) say(`the rule names nothing on ${n.none || 0} cells of land, not on the ${NONE} low ones by the town's shore`);

  // ---- the works under Sources: each claim's row in its report is read again here, and its addresses must be those of the works the card names
  {
    const flat = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(), W = D.SRCK.w, title = (i) => (W[i] || ['no work'])[0];
    const card = new Set([...TOWNK.recs, ...D.LANDK.filter((r) => r.at), ...Object.values(D.SKYK.things)].flatMap((r) => r.c || [])), cited = new Map();
    eq(Object.keys(D.SRCK.c).sort(), [...card].sort(), 'the claims that have works');
    eq(W, I.S.works.map((w) => [w.title, w.by, w.url]), 'the works and their addresses');
    for (const w of W) { shown.push([`work ${w[0]}`, w[0]], [`work ${w[0]}, by`, w[1]]); if (w[2] && !/^https?:\/\/[^\s"<>]+$/.test(w[2])) say(`"${w[0]}" leads to ${w[2]}, which is no address`); }
    for (const c of card) {
      const [lane, n] = c.split('#'), row = REPORT[lane] && I.report(lane).split('\n').map((l) => l.split('|').map((q) => q.trim())).find((q) => q[0] === '' && q[1] === n); if (!row) { say(`${c} has no row in ${REPORT[lane]}`); continue; }
      const at = [...row.join(' ').matchAll(/https?:\/\/\S+/g)].map((m) => m[0].replace(/[;,]$/, '')), has = (D.SRCK.c[c] || []).map(title);
      if (!at.length) { if (c !== 'T1c#19') say(`${c} names no address and the card names ${has.join(', ')}`); else eq(has, OWN, `the works of ${c}, our own calculation`); continue; }
      eq([...has].sort(), [...new Set(at.map((u) => { const w = I.S.works.find((q) => (q.from || []).includes(u)); if (w) cited.set(w, [...(cited.get(w) || []), [lane, u, row]]); return w ? w.title : `(${u})`; }))].sort(), `the works of ${c}`);
    }
    // each title, its first author and its year stand together in the report's own source list, on the line of the address the claim gives; a poem's in the claim's own row
    for (const [w, uses] of cited) for (const [lane, u, row] of uses) {
      const poem = /^(Iliad|Odyssey), book (\d+)$/.exec(w.title), year = /\b(1[89]|20)\d\d\b/.exec(w.by), who = flat(w.by.split(',')[0].replace(/ and .*/, '')).split(' ').pop();
      if (poem) { if (!new RegExp(`\\*${poem[1]}\\* ${poem[2]}\\.`).test(row[2])) say(`"${w.title}" is not in the row it is named for`); continue; }
      const lines = I.report(lane).split('\n').filter((l) => !l.startsWith('|') && l.includes(u)).map(flat);
      if (!lines.some((l) => l.includes(flat(w.title)) && (w.id === 'copernicus' || w.id === 'nature1978' || l.includes(who)) && (!year || l.includes(year[0])))) say(`"${w.title}", ${w.by}: ${REPORT[lane]} has no such line for ${u}`);
    }
    // what stands beside the claims, written here by hand
    eq(Object.fromEntries(Object.entries(D.SRCK.g).map(([k, a]) => [k, a.map(title)])), GIVEN, 'the works given beside the claims');
    for (const s of ['Hipparcos Catalogue (ESA 1997', 'JPL DE441 ephemeris, through JPL Horizons']) if (!I.skyDoc.includes(s)) say(`docs/sky/README.md no longer names "${s}"`);
    if (!I.t16.includes('Ventris & Chadwick 1956') || !I.t16.includes('SigLA (the Linear A database)')) say('T16.md no longer names the two works on the scripts');
  }
  // ---- the fixed words, and that nothing else is written
  const sayText = /const SAY = (\{[\s\S]*?\n\});/.exec(I.main), dword = /DWORD = (\[[^\]]*\])/.exec(I.main), marks = /const KNOFF = (\[[^\]]*\])/.exec(I.main), S = run(`const DWORD = ${dword[1]}, KNOFF = ${marks[1]}, SAY = ${sayText[1]};`, '{ SAY, KNOFF }');
  for (const k of new Set([...Object.keys(S.SAY), ...Object.keys(FIXED)])) eq(S.SAY[k], FIXED[k], `the fixed words "${k}"`);
  eq(S.KNOFF, MARKS, "the caption's marks");
  const code = I.main.slice(I.main.indexOf("const card = $('ck')"), I.main.indexOf('const key = (e, v)')).split('\n').map((l) => l.replace(/\/\/ .*$/, '')).join('\n');
  for (const m of code.matchAll(/'([^'\n]*)'|"([^"\n]*)"|`([^`]*)`/g)) { const s = m[1] ?? m[2] ?? m[3]; if (!LITERALS.has(s)) say(`the code of the card and the list holds "${s}", which is no fixed word`); }
  for (const s of UNDER) if (code.split(s).length !== (2)) say(`the card's code does not hold "${s}" once`);
  for (const k of ['gradeYear', 'gradeEdit', 'gradeThera', 'theYear', 'itself', 'thisEdit', 'ai', 'who']) if ((code.match(new RegExp(`SAY\\.${k}\\b`, 'g')) || []).length !== 1) say(`"${FIXED[k]}" stands in another place than it did`);
  // every grade the card puts into words begins with a letter that has words, and the sentence on the scripts is the source's, but for "none"
  for (const [w, q] of [...TOWNK.recs.flatMap((r) => [[r.i, r.y], [r.i, r.q]]), ...D.LANDK.filter((r) => r.at).map((r) => [r.i, r.q])]) if (q && !FIXED.weigh[q.split(' ')[0]]) say(`the grade "${q}" of ${w} has no words`);
  if (FIXED.scripts !== K.aegean.text.slice(K.aegean.text.indexOf('.') + 2).replace('and none is known', 'and no star name is known')) say('the sentence on the scripts is not the one of sky.json');
  for (const s of PAGE) if (!I.page.includes(s)) say(`the page does not hold "${s}"`);

  // ---- no builder's label, and no note, in the page
  for (const [w, s] of shown) for (const k of made) if (s === k || (k.length > 12 && s.includes(k))) say(`${w} shows the builders' label "${k}"`);
  let notes = 0; const walk = (o) => { if (o && typeof o === 'object') for (const k in o) { if (/note$/i.test(k) && typeof o[k] === 'string') { notes++; if (o[k].length > 12 && I.page.includes(o[k].slice(0, 40))) say(`a note is in the page: "${o[k].slice(0, 60)}"`); } else walk(o[k]); } };
  for (const f of [T, E, P, R, K]) walk(f); if (/\bnote:/.test(I.town + I.known)) say('the generated data has a field "note"');

  // ---- the sky
  const T3 = I.t16.slice(I.t16.indexOf('\n## 3.'), I.t16.indexOf('\n## 4.')), rows = T3.split('\n').filter((l) => l.startsWith('| ')).map((l) => l.split('|').slice(1, -1).map((c) => c.trim())), names = rows.filter((c) => c.length === 7), says = rows.filter((c) => c.length === 2);
  const ABB = { 'Homer Iliad': 'Il.', 'Homer Odyssey': 'Od.', 'Hesiod Works and Days': 'WD', 'Hesiod Theogony': 'Theog.' }, table = [];
  for (const k of new Set([...Object.keys(K.things), ...Object.keys(D.SKYK.things)])) {
    const a = K.things[k], b = D.SKYK.things[k]; if (!a || !b) { say(`"${k}" is in ${a ? 'sky.json' : 'the page'} only`); continue; }
    const pass = (l) => l && l.map((p, i) => `${i && l[i - 1].poet === p.poet ? '' : p.poet + ', '}${p.work} ${p.at}`).join('; '), all = [...(a.in || []), ...(a.inMorning || [])];
    eq(yes({ n: b.n, o: b.o, p: b.p, o2: b.o2, p2: b.p2, s: b.s }), yes({ n: a.today, o: a.old, p: pass(a.in), o2: a.oldMorning, p2: pass(a.inMorning), s: a.sentence }), `the sky's ${k}`);
    eq([...b.c].sort(), [...new Set([...(a.claims || []), ...[...(a.in || []), ...(a.inMorning || [])].flatMap((p) => p.claims || [])])].sort(), `every claim of the sky's ${k}`);
    if (a.old) {
      const row = names.find((c) => c[2] === 'later Greek' && (c[1] === a.old || (a.oldMorning && c[1] === `${a.old}, evening; ${a.oldMorning}, morning`)));
      if (!row) say(`T16 §3 has no later Greek row for "${a.old}"`); else {
        let src = row[3]; for (const p of all) { const s = `*${ABB[`${p.poet} ${p.work}`]}* `, first = src.includes(s) ? src.indexOf(s) : -1, rest = first < 0 ? '' : src.slice(first + s.length); if (first < 0 || !rest.startsWith(p.at) || /^[\d–.]/.test(rest.slice(p.at.length))) { say(`${k}: ${p.poet}, ${p.work} ${p.at} is not in T16's row "${row[3]}"`); continue; } src = src.slice(0, first) + rest.slice(p.at.length); }
        if (/\d/.test(src)) say(`${k}: T16's row has a passage the page leaves out: "${src}"`);
        const cl = [...new Set(row[6].replace(/C(\d+)–C(\d+)/g, (_, x, y) => Array.from({ length: y - x + 1 }, (_, i) => 'C' + (+x + i)).join(', ')).match(/C\d+/g))].map((c) => 'T16#' + c).sort(), have = [...new Set(all.flatMap((p) => p.claims))].sort();
        eq(have, cl, `the claims of the sky's ${k}`); for (const c of cl) if (!b.c.includes(c)) say(`the page leaves ${c} out of ${k}`);
        table.push(`  ${k}: ${a.oldMorning ? a.old + ' / ' + a.oldMorning : a.old} · ${pass(all)}\n      T16 §3 row: found · ${row[1]} · ${row[3]} · ${row[6]}`);
      }
    }
    const line = says.find((c) => c[0] === a.card), text = line && /^"(.*)" \(/.exec(line[1])?.[1]; if (!text) say(`T16 §3 has no sentence for ${a.card}`); else if (a.cut ? !(a.sentence.endsWith('.') && text.startsWith(a.sentence.slice(0, -1)) && text.slice(a.sentence.length - 1).startsWith('; Babylonian')) : text !== a.sentence) say(`the sentence for ${k} is not T16's, word for word`);
    shown.push(...[b.n, b.o, b.o2, b.p, b.p2, b.s].filter(Boolean).map((v) => [`sky ${k}`, v]));
  }
  eq(D.SKYK.aegean, K.aegean.text, 'the Aegean sentence'); if (!T3.includes(`"${K.aegean.text}"`)) say("the Aegean sentence is not T16's, word for word"); shown.push(['sky', D.SKYK.aegean]);
  // the stars: each named star's packed number against the list's place and magnitude, worked out here from the page's own stars
  const byHip = Object.fromEntries(matchStars(K, SKY).map((s) => [s.hip, s])), RAD = Math.PI / 180, list = Object.fromEntries(K.stars.map((s) => [s[0], s])); let far = 0, dim = 0;
  const seen = new Set(); for (const [name, i] of D.SKYK.stars) {
    const row = list[name]; if (!row) { say(`the star's name "${name}" is not in the list of sky.json`); continue; } if (seen.has(name)) say(`${name} is there twice`); seen.add(name); shown.push(['star', name]);
    const [, hip, mag, ra0, de0] = row, c = K.corrections[hip] || {}, o = i * 8, m = -2.5 * Math.log10(SKY.now[o + 3]); let off;
    if (c.rv !== undefined) off = byHip[hip].i === i ? byHip[hip].off : 999; // (carried through space: tools/known/stars.mjs)
    else { const ra = (c.ra ?? ra0) * RAD, de = (c.de ?? de0) * RAD, a = Math.atan2(SKY.now[o + 1], SKY.now[o]), d = Math.asin(SKY.now[o + 2]), h = Math.sin((d - de) / 2) ** 2 + Math.cos(d) * Math.cos(de) * Math.sin((a - ra) / 2) ** 2; off = 2 * Math.asin(Math.sqrt(h)) / RAD * 60; }
    far = Math.max(far, off); dim = Math.max(dim, Math.abs(m - (c.mag ?? mag))); if (!(off <= 1) || !(Math.abs(m - (c.mag ?? mag)) <= 0.3)) say(`${name}: packed star ${i} is ${off.toFixed(1)} arcminutes and ${(m - (c.mag ?? mag)).toFixed(2)} magnitudes off`);
  }
  const left = K.stars.filter((s) => !seen.has(s[0])); eq(left.map((s) => s[0]).sort(), NOSTAR, 'the stars of the list that are not shown');
  for (const k in K.things) { const a = K.things[k], b = D.SKYK.things[k]; if (!b) continue; const ix = (h) => byHip[h]?.i; if (a.lines) eq(b.l, a.lines.map((l) => l.map(ix)), `the lines of ${k}`); if (a.ring) eq(b.r, a.ring.star ? [ix(a.ring.star), a.ring.degrees] : [...a.ring.at, a.ring.degrees], `the ring of ${k}`); if (a.star) eq(b.i, ix(a.star), `the star of ${k}`); }
  // no name from Mesopotamia or Egypt: none of the words T16's rows give for them, in anything the sky shows
  const old = names.filter((c) => /Mesopotamian|Egyptian/.test(c[2])).flatMap((c) => [...c[1].matchAll(/\*([^*]+)\*/g)].map((m) => m[1])), low = (s) => s.toLowerCase();
  for (const [w, s] of shown) if (/^(sky|star)/.test(w)) { if (/babylon|sumer|egypt|mesopotam|akkad/i.test(s)) say(`${w} speaks of Mesopotamia or Egypt: "${s}"`); for (const o of old) if (new RegExp(`(^|[^\\p{L}])${o.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^\\p{L}]|$)`, 'iu').test(low(s))) say(`${w} shows "${o}", a Mesopotamian or Egyptian name`); }

  // ---- every claim shown, beside its lane's check
  const claims = new Map(), add = (c, w) => { if (!claims.has(c)) claims.set(c, new Set()); claims.get(c).add(w); };
  for (const r of TOWNK.recs) for (const c of r.c || []) add(c, 'the town'); for (const p of TOWNK.list) for (const c of p.c) add(c, 'the town'); for (const r of D.LANDK) for (const c of r.c || []) add(c, 'the land'); for (const r of D.PLANTK) for (const c of r.c) add(c, 'the plants'); for (const k in D.SKYK.things) for (const c of D.SKYK.things[k].c) add(c, 'the sky');
  const lanes = new Map(); let lost = 0; for (const c of [...claims.keys()].sort()) { const [lane, row] = c.split('#'), key = lane.split(' ')[0]; if (!lanes.has(key)) lanes.set(key, []); const f = VER(key), t = existsSync(f) && rowsOf(key), hit = t && row && t.has(row); if (!hit) lost++; lanes.get(key).push(`${c.slice(key.length)}${hit ? '' : t ? row ? ' (row NOT FOUND)' : ' (names no row)' : ''}`); }
  // which of them were not checked: written here by hand, and looked for again in every row that names the claim, in any words and any marks
  const NEG = /could not (be )?(check|open|verif)|not (yet )?(attempted|checked|verified|opened|re-measured)|unable to|(confirmed|checked|partly)\s*(\?|:\s*(no|pending)\b)/i, not = [...claims.keys()].filter((c) => {
    const [lane, row] = c.split('#'); if (!row) { const m = /^(\S+) correction (\d+)$/.exec(c); if (!m || !new RegExp(`^${m[2]}\\. \\S`, 'm').test(I.ver(m[1]))) say(`"${c}" names no correction of ${lane.split(' ')[0]}'s check`); return false; }
    const r = I.ver(lane).split('\n').filter((l) => l.startsWith('|') && cellRows(l.split('|')[1]).includes(row)); if (!r.length) { if (!UNCHECKED.includes(c)) say(`${c} has no row in its check`); return true; }
    return r.some((l) => NEG.test(l.replace(/[*_`]/g, '')));
  }).sort();
  eq(not, UNCHECKED, 'the claims whose checks say they were not checked, against those known by name');
  eq(D.UNCHK, not, 'the claims marked "(not checked)"');
  for (const n of K.unnamed.names) if (D.SKYK.stars.some((s) => s[0] === n)) say(`${n} is a Mesopotamian word and the page gives it as a star's name`);
  for (const k of lanes.keys()) if (D.LANEK.includes(k) !== existsSync(VER(k)) && !/^T16$/.test(k)) say(`the page ${D.LANEK.includes(k) ? 'links' : 'does not link'} ${k}, whose check is ${existsSync(VER(k)) ? 'there' : 'not there'}`);

  print(`the town: ${TOWNK.recs.length} records, ${TOWNK.list.length} places in the list, ${TOWND.rows.length} entries of the caption; ${made.length} labels of the builders, each shown only in its plain words (${W.approved})`);
  print(`the land: ${D.LANDK.length} records; the rule over ${N} x ${N} cells gives ${Object.entries(n).sort().map(([k, v]) => `${k} ${v}`).join(', ')}`);
  print(`the plants: ${D.PLANTK.length} records`);
  print(`the four numbers: ${D.GEO.join(', ')}; the shelter's centre comes to x ${g.x.toFixed(1)}, z ${g.z.toFixed(1)}`);
  print(`the fixed words: ${Object.values(FIXED).flat().length} in the card and the list, ${MARKS.length - 1} of the caption, ${PAGE.length} in the page's text; ${notes} notes in the data, none in the page`);
  print(`the sky: ${D.SKYK.stars.length} named stars, the furthest ${far.toFixed(2)} arcminutes and ${dim.toFixed(2)} magnitudes from the list's; not shown: ${left.map((s) => s[0]).join(', ')}`);
  for (const h in K.corrections) if (h !== 'about') print(`  corrected against the list, ${K.corrections[h].name}: ${K.corrections[h].why}`);
  print(`marked "(not checked)": ${not.join(', ') || 'none'}; stars left without a name: ${K.unnamed.names.join(', ')}`);
  print('the old names, each beside its row of T16.md §3:\n' + table.join('\n'));
  print(`the claims: ${claims.size} shown, ${claims.size - lost} with their row found`, 'claims'); for (const [k, v] of lanes) print(`  docs/research/verification/${k}.md ${existsSync(VER(k)) ? 'found' : 'NOT FOUND'}: ${v.join(' ')}`, 'claims');
  return bad;
}

const brief = process.argv.includes('--brief'), bad = check(inputs(), (s, k) => { if (!(brief && k)) console.log(s); });
for (const m of bad) console.log('BAD  ' + m);
let missed = 0;
if (process.argv.includes('--prove')) {
  const sub = (f, a, b) => (I) => { if (!I[f].includes(a)) throw new Error(`the proof's text is not in ${f}: ${a}`); I[f] = I[f].replace(a, b); };
  // the fifth cell, "Supports", of a row of T2b's table given other words
  const spoilRow = (t, n, w) => { const l = t.split('\n'), i = l.findIndex((x) => x.startsWith(`| ${n} |`)), c = l[i].split('|'); c[4] = ` ${w} `; l[i] = c.join('|'); return l.join('\n'); };
  const proofs = [
    ["a building's label changed in the generated data", sub('town', 'n:"West House"', 'n:"The Admiral\'s House"')],
    ["a builders' label shown as it is", sub('town', 'n:"a house we added"', 'n:"house by rule"')],
    ['a year\'s grade raised', (I) => { const m = /w:"Thu 25 May \(to the day\)",y:"B"/; if (!m.test(I.town)) throw new Error('no such record'); I.town = I.town.replace(m, 'w:"Thu 25 May (to the day)",y:"A"'); }],
    ['a claim added to an edit of the land', sub('known', '"T1#53"', '"T1#53","T1#54"')],
    ['a grade given to an edit that has none', sub('known', 'n:"Surface-model clean-up",', 'n:"Surface-model clean-up",q:"A",')],
    ['a fixed word changed in the page', sub('main', "who: 'AI agents, and no archaeologist'", "who: 'archaeologists'")],
    ['a sentence written into the card\'s code', sub('main', "const askOff = () => {", "const more = 'The finest house in the town';\nconst askOff = () => {")],
    ['a note carried into the page', (I) => { I.page += I.T.masses.alpha.note; }],
    ['one of the four numbers changed', sub('known', '[25.405,36.405,89706,110966]', '[25.405,36.405,89706,110996]')],
    ["the rule of the land's radius changed", sub('known', 'e8:[-135,5937,590,', 'e8:[-135,5937,690,')],
    ['a wrong star', (I) => { const m = /\["Vega",(\d+)\]/.exec(I.known); I.known = I.known.replace(m[0], `["Vega",${+m[1] + 1}]`); }],
    ['a wrong line number, in the page', sub('known', 'Works and Days 566, 610', 'Works and Days 566, 611')],
    ['a wrong line number, in sky.json and the page both', (I) => { I.known = I.known.replace('Works and Days 566, 610', 'Works and Days 566, 611'); I.K.things.arcturus.in[0].at = '566, 611'; }],
    ['an added name, of a star', sub('known', 'stars:[[', 'stars:[["Sothis",3],[')],
    ['an added name, of a thing', (I) => { I.K.things.arrow = { old: 'the Arrow', in: [], card: 'Sirius', sentence: 'x' }; }],
    ['a Babylonian name', (I) => { I.K.things.sirius.sentence = I.K.things.sirius.sentence + ' Its name was mul-mul.'; I.known = I.known.replace(/but it is in Hesiod\./, 'but it is in Hesiod. Its name was mul-mul.'); }],
    ["a line of Homer's figures moved", (I) => { const m = /orion:\{[^}]*?l:\[\[(\d+),(\d+)\]/.exec(I.known); I.known = I.known.replace(m[0], m[0].replace(/\[\[(\d+)/, (_, a) => `[[${+a + 1}`)); }],
    // (the eleven below are the reviewer's, Astra 6.3, 2026-12-28: the check passed every one of them before)
    ['two records exchanged', (I) => { const m = /(\{i:"alpha".*?\}),(\{i:"eta".*?\}),/.exec(I.town); I.town = I.town.replace(m[0], `${m[2]},${m[1]},`); }],
    ['a Found building called Inferred', sub('town', '{i:"west",n:"West House",l:0,h:0', '{i:"west",n:"West House",l:1,h:1')],
    ['the last place taken off the list', (I) => { const i = I.town.lastIndexOf(',{n:'); I.town = I.town.slice(0, i) + I.town.slice(I.town.indexOf(']}', I.town.indexOf('d:', i))); }],
    ["a place's claims exchanged for another's, in the list", (I) => { const i = I.town.indexOf('list:['); I.town = I.town.slice(0, i) + I.town.slice(i).replace('c:["T2b#41","T2b#42","T2b#43","T2#110"]', 'c:["T2#61","T2#62","T2b#53"]'); }],
    ["the year's grade under the building's heading", sub('main', 'SAY.itself + ckGrade(r.q)', 'SAY.itself + ckGrade(r.y)')],
    ['an invented "taken with"', sub('town', '{i:"west",n:"West House",', '{i:"west",n:"West House",a:"Cenotaph Square",')],
    ['the words of the opening link changed', sub('page', 'The records of how each thing here is known are', 'The excavation approves of these records, which are')],
    ['a star left out', (I) => { const m = /\["Vega",\d+\],/.exec(I.known); I.known = I.known.replace(m[0], ''); }],
    ['a claim added to Orion, in the page', (I) => { I.known = I.known.replace(/(orion:\{.*?c:\[)/, '$1"T16#C999",'); }],
    ['two steps of the caption exchanged', (I) => { I.town = I.town.replace('[4,"West House"', '[5,"West House"').replace('[5,"House of the Ladies"', '[4,"House of the Ladies"'); }],
    ["a builders' label given as its own plain words", (I) => { I.T.layers.plainWords.words['house by rule'] = 'house by rule'; I.town = I.town.replace('n:"a house we added"', 'n:"house by rule"'); }],
    // (and these for what Chad settled on 2026-12-28)
    ['a claim that was not checked, left unmarked', (I) => { const v = I.ver; I.ver = (l) => (l === 'T2b' ? spoilRow(v(l), 35, '**Could not check** (not re-measured)') : v(l)); }],
    ['a claim that was checked, marked as if it was not', sub('known', 'const UNCHK = [', 'const UNCHK = ["T2b#35"')],
    ['the mark taken out of the card', sub('main', "(un ? SAY.unchecked : '')", "''")],
    ['a claim given another work', sub('known', '"T2#58":[0]', '"T2#58":[1]')],
    ['a work with another title, in both', (I) => { I.S.works[0].title = 'Prehistoric Crete'; I.known = I.known.replace('"Prehistoric Thera"', '"Prehistoric Crete"'); }],
    ['a work of another year, in both', (I) => { I.S.works[0].by = 'C. Doumas, 2015'; I.known = I.known.replace('"C. Doumas, 2016"', '"C. Doumas, 2015"'); }],
    ['a work by another author, in both', (I) => { I.S.works[4].by = 'J. Evans, 2004'; I.known = I.known.replace('"J. W. Shaw, 2004"', '"J. Evans, 2004"'); }],
    ['a work that leads elsewhere', sub('known', 'https://doi.org/10.1017/S0068245400017068', 'https://doi.org/10.1017/S0')],
    ['a book of the Iliad exchanged, in both', (I) => { for (const w of I.S.works) if (w.id === 'iliad18') w.title = 'Iliad, book 19'; I.known = I.known.replace('"Iliad, book 18"', '"Iliad, book 19"'); }],
    ['the reports left off a building with a year', sub('main', '...(r.s < DND ? SRCK.g.years : [])', '')],
    ['a star given its Mesopotamian name', (I) => { const s = matchStars(I.K, SKY).find((q) => q.name === 'Nunki'); I.known = I.known.replace('stars:[', `stars:[["Nunki",${s.i}],`); }],
    ["the rule's houses without their liberty", sub('town', 'h:2,c:[],b:"A-L1"', 'h:2,c:[]')],
    ["a grade of something the page does not show", (I) => { if (!/n:"Cenotaph Square",s:1,y:"B"/.test(I.town)) throw new Error('no such place'); I.town = I.town.replace('n:"Cenotaph Square",s:1,y:"B"', 'n:"Cenotaph Square",s:1,y:"B (1967); A (1969 pyre)"'); }],
    // (and the reviewer's of the second look, the same day: these passed too)
    ['the two terraces exchanged', (I) => { const m = /(\{i:"terrace1".*?\}),(\{i:"terrace2".*?\}),/.exec(I.town); I.town = I.town.replace(m[0], `${m[2]},${m[1]},`); }],
    ['the jar and a terrace exchanged', (I) => { const m = /(\{i:"terrace1".*?\}),(\{i:"terrace2".*?\}),(\{i:"pithos".*?\})/.exec(I.town); I.town = I.town.replace(m[0], `${m[3]},${m[2]},${m[1]}`); }],
    ["Gamma's two parts exchanged", (I) => { const m = /(\{i:"gamma_n".*?\}),(\{i:"gamma_s".*?\})/.exec(I.town); I.town = I.town.replace(m[0], `${m[2]},${m[1]}`); }],
    ['the fig given as a second olive', (I) => { const o = /\{i:"olive".*?\}/.exec(I.known)[0]; I.known = I.known.replace(/\{i:"fig".*?\}/, o); }],
    ["the West House's \"Go\" sent elsewhere", (I) => { const m = /(n:"West House",s:[^{}]*?x:)[-\d.]+(,z:)[-\d.]+/.exec(I.town); I.town = I.town.replace(m[0], `${m[1]}6000${m[2]}6000`); }],
    ['the first entry of the caption left out', (I) => { const m = /rows:\[(\[[^\]]*\]),/.exec(I.town); I.town = I.town.replace(m[0], 'rows:['); }],
    ["a day of the caption changed", (I) => { const m = /rows:\[\[1,"[^"]*","(Thu 25 May)/.exec(I.town); I.town = I.town.replace(m[0], m[0].replace('Thu 25 May', 'Wed 24 May')); }],
    ['a claim of the Milky Way that T16 does not have, in both', (I) => { const c = I.K.things.milky; c.claims = ['T16#C999']; I.known = I.known.replace(/(milky:\{.*?c:\[)[^\]]*/, '$1"T16#C999"'); }],
    ['a correction that is not there, in both', (I) => { const j = JSON.stringify(I.R).replaceAll('T3b correction 6', 'T3b correction 99'); I.R = JSON.parse(j); I.known = I.known.replaceAll('T3b correction 6', 'T3b correction 99'); }],
    ["every body of the sky called the Moon", sub('main', 'n < 7 ? SAY.bodies[n] : n >= 100', 'n < 7 ? SAY.bodies[1] : n >= 100')],
    ['a verdict of T16 turned to "could not check"', (I) => { const v = I.ver; I.ver = (l) => (l === 'T16' ? v(l).replace('| C50 | Confirmed |', '| C50 | Could not check |') : v(l)); }],
    // (and these for his verdict of the same day)
    ['the sentences of two changes to the land exchanged', (I) => { const s = I.L.changed; I.known = I.known.replace(s.E4, '@').replace(s.E6, s.E4).replace('@', s.E6); }],
    ['a sentence of the land left out', (I) => { I.known = I.known.replace(`s:${JSON.stringify(I.L.changed.E8)},`, ''); }],
    ['a sentence of the land reworded in the page only', sub('known', 'is our estimate', 'was measured')],
    // (and the reviewer's of the third look, the same day: these passed too)
    ['a terrace given a grade', sub('town', '{i:"terrace1",', '{i:"terrace1",q:"A",')],
    ["a terrace given the added houses' liberty", (I) => { I.town = I.town.replace(/(\{i:"terrace2".*?b:")A-L10/, '$1A-L1'); }],
    ['the first entry of the caption marked as not drawn', (I) => { const m = /rows:\[\[(.*?),1,0\]/.exec(I.town); I.town = I.town.replace(m[0], `rows:[[${m[1]},0,0]`); }],
    ['the first entry of the caption twice', (I) => { const m = /rows:\[(\[.*?\]),/.exec(I.town); I.town = I.town.replace(m[0], `rows:[${m[1]},${m[1]},`); }],
    ['the West House marked as paving', (I) => { I.town = I.town.replace(/(n:"West House",s:\d,.*?m:)1/, '$12'); }],
    ["two houses' rows, claims and places exchanged in the list", (I) => { const i = I.town.indexOf('list:['), l = I.town.slice(i), f = (n) => new RegExp(`\\{n:"${n}"[^{}]*\\}`).exec(l)[0], a = f('West House'), b = f('House of the Ladies'), tail = (s) => s.slice(s.indexOf('m:')); I.town = I.town.slice(0, i) + l.replace(a, '@').replace(b, b.replace(tail(b), tail(a))).replace('@', a.replace(tail(a), tail(b))); }],
    ['every ground answered as one', sub('main', 'ckLand(LANDK[n])', 'ckLand(LANDK[3])')],
    ['every building answered as one', sub('main', 'TOWNK.recs[recOf[askR]]', 'TOWNK.recs[10]')],
    ["every body of the sky given Orion's claims", sub('main', 'ckClaims(t && t.c, ', 'ckClaims(t && T.orion.c, ')],
    ['two sentences of the ground exchanged in both', (I) => { const c = I.L.changed, a = c.E3, b = c.E7; I.known = I.known.replace(a, '@').replace(b, a).replace('@', b); I.L.changed = { ...c, E3: b, E7: a }; }],
    ['a summit raised by another height than the sentence says', (I) => { I.rep.edits.E9.summits['Mesa Vouno'].raisedByMetres = 3; }],
    ['a verdict that opens like a yes: "Checked? No"', (I) => { const v = I.ver; I.ver = (l) => (l === 'T16' ? v(l).replace('| C50 | Confirmed |', '| C50 | Checked? No |') : v(l)); }],
    ['a verdict reworded, and the page no longer marking it', (I) => { const v = I.ver; I.ver = (l) => (l === 'T2b' ? spoilRow(v(l), 35, 'Unable to verify') : v(l)); }],
    // (and these for the short card, D113)
    ['every building said to be found', sub('main', "ckShow(r.n, '', r.l)", "ckShow(r.n, '', 0)")],
    ['a grade C called strong', sub('main', "C: 'no direct evidence'", "C: 'strong evidence'")],
    ['a grade with no words for it', (I) => { I.town = I.town.replace('s:5,y:"C"', 's:5,y:"D"'); I.T.masses.porch.dig.grade = 'D'; }],
    ['the layers a thing is shown in exchanged', sub('main', 'SAY.shownIn[r.l]', 'SAY.shownIn[1 - r.l]')],
    ["the Milky Way said to be computed", sub('main', 'n === 10 ? 4 : 3', '3')],
    ['the reason for the larger discs left out', sub('main', 'because a screen squeezes a wide view into a small space: ', '')],
    ['the liberty left off the card', sub('main', 'line.append(SAY.why[2] + b + SAY.why[3])', 'line.append(SAY.why[3])')],
  ];
  console.log('\nmade to fail, one wrong input at a time:');
  for (const [what, spoil] of proofs) { const I = inputs(); let r; try { spoil(I); r = check(I).filter((m) => !bad.includes(m)); } catch (e) { r = null; console.log(`  ERROR ${what}: ${e.message}`); missed++; continue; } if (!r.length) missed++; console.log(`  ${r.length ? 'failed, as it must' : 'NOT CAUGHT'}: ${what}${r.length ? ` -> ${r[0].slice(0, 170)}` : ''}`); }
}
const ok = !bad.length && !missed;
console.log(`${ok ? 'PASS' : 'FAIL'} known/check: ${bad.length ? `${bad.length} disagreements` : 'every word shown is a field of the data or a fixed word'}${process.argv.includes('--prove') ? `; ${missed} wrong inputs not caught` : ''}`);
process.exit(ok ? 0 : 1);
