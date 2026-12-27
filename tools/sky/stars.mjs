// The stars: Hipparcos, cut to a brightness limit, carried through space to the years shown, packed, and written as
// source/src/stars-data.js (docs/sky/README.md §7). Run from the repository's root:
//
//   node tools/sky/stars.mjs                 write the module at the limit below, and the check's small extract
//   node tools/sky/stars.mjs --limit 6.0     another limit
//   node tools/sky/stars.mjs --table         print the count and the bytes at each limit, and write nothing
//   node tools/sky/stars.mjs --out <file>    write the module somewhere else (to build it twice and compare)
//
// WHAT COMES FROM WHERE (decision D96):
//   Hipparcos (ESA 1997, VizieR I/239, file hip_main.dat): each star's place and own motion (ICRS, epoch J1991.25), its
//     parallax, its V magnitude and its colour index B-V. Licence CC BY-NC 3.0 IGO. Credit: ESA.
//   Radial velocities: tools/sky/stars-extra.json, star by star, each with where it was read (Gaia, credit "ESA, Gaia
//     DPAC", CC BY-NC 3.0 IGO; or a paper). Only the stars a missing velocity would move by more than LOOK arcseconds
//     are given one; the rest are carried with none, and the tool prints what that can cost.
//   Alpha Centauri: one point at the pair's centre of mass, moved by the centre's own motion from a published orbit
//     (stars-extra.json), with the pair's joined light.
//
// The catalogue is downloaded into tools/sky/cache/hip/ (ignored by git) from the CfA's copy of the CDS's archive; the
// request carries nothing but the file's address. The same input gives the same module, byte for byte.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../..');
const CACHE = path.join(HERE, 'cache/hip'), SRC = 'https://vizier.cfa.harvard.edu/ftp/cats/I/239/hip_main.dat';
const SHA = '58ceabb104d647160d9437ce6e513a02a036bb4ad9f8879a5a22fd52943616e0'; // of hip_main.dat as fetched on 2026-12-27
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
const LIMIT = +arg('limit', 6.5), OUT = arg('out', path.join(ROOT, 'source/src/stars-data.js')), TABLE = process.argv.includes('--table');

export const EPOCH = 2448349.0625;            // J1991.25 (TT), the catalogue's epoch (its ReadMe, note on RAdeg)
export const JD0 = 1063900, JD1 = 1174400;    // the span the packed stars are right for: late 1801 BCE to early 1497 BCE
export const KV = 4.740470446;                // km/s for 1 au a year (the Hipparcos Catalogue, vol. 1, table 1.2.2)
const MAS = Math.PI / 648000000, DEG = Math.PI / 180;
const STILL = 4;                              // arcseconds: a star that moves less than this across the span carries no motion

// One star's direction at a time t (Julian years from the epoch its numbers are for): straight through space (the
// Hipparcos Catalogue, vol. 1, §1.5.5). ra, de in degrees; plx in mas; pma (with cos de), pmd in mas a year; rv in km/s.
export function carry(s, t, o) {
  const a = s.ra * DEG, d = s.de * DEG, ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(d), sd = Math.sin(d);
  const z = s.plx > 0 && s.rv ? s.rv * s.plx / KV * MAS : 0, ma = s.pma * MAS, md = s.pmd * MAS, f = 1 + z * t;
  let x = cd * ca * f + (-sa * ma - sd * ca * md) * t, y = cd * sa * f + (ca * ma - sd * sa * md) * t, w = sd * f + cd * md * t;
  const l = Math.hypot(x, y, w); o[0] = x / l; o[1] = y / l; o[2] = w / l; return o;
}
const yearsAt = (jd, s) => (jd - ((s && s.epoch) || EPOCH)) / 365.25;
const sep = (a, b) => 2 * Math.asin(Math.min(1, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / 2));

async function catalogue() {
  const f = path.join(CACHE, 'hip_main.dat');
  if (!fs.existsSync(f)) {
    fs.mkdirSync(CACHE, { recursive: true }); console.log('fetching ' + SRC);
    const r = await fetch(SRC, { headers: { 'User-Agent': 'sky-tools' } }); if (!r.ok) throw new Error('Hipparcos: ' + r.status);
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  }
  const raw = fs.readFileSync(f), sha = crypto.createHash('sha256').update(raw).digest('hex');
  if (sha !== SHA) throw new Error('hip_main.dat is not the file this tool was written against: ' + sha);
  const out = [];
  for (const l of raw.toString('latin1').split('\n')) {
    const c = l.split('|'); if (c.length < 77) continue; const n = (i) => (c[i].trim() === '' ? NaN : +c[i]);
    out.push({ hip: n(1), v: n(5), ra: n(8), de: n(9), plx: n(11), pma: n(12), pmd: n(13), bv: n(37), ccdm: c[55].trim(), rv: 0 });
  }
  return out;
}

const all = await catalogue(), extra = JSON.parse(fs.readFileSync(path.join(HERE, 'stars-extra.json'), 'utf8'));
const placed = (s) => !isNaN(s.ra) && !isNaN(s.pma) && !isNaN(s.plx);

// ---- the table: what each limit keeps and costs ----------------------------------------------------------------------
function build(limit) {
  const rv = new Map(extra.rv.map((r) => [r.hip, r.rv])), ac = extra.alphaCen, add = new Map((extra.added || []).map((a) => [a.hip, a]));
  const kept = [], lost = [];
  for (const s of all) {
    if (!(s.v <= limit)) continue;
    if (!placed(s)) { // D101: from another published source if there is one (no parallax, no radial velocity)
      const a = add.get(s.hip);
      if (a) kept.push({ ...s, ra: a.ra, de: a.de, pma: a.pma, pmd: a.pmd, plx: 0, rv: 0, epoch: a.epoch, bv: isNaN(s.bv) ? (a.bv ?? NaN) : s.bv, added: 1 }); else lost.push(s);
      continue;
    }
    if (ac && ac.hip.includes(s.hip)) continue; // drawn as one point, below
    kept.push({ ...s, rv: rv.has(s.hip) ? rv.get(s.hip) : 0 });
  }
  if (ac) { // the pair's joined light and colour, from the two Hipparcos stars
    const two = ac.hip.map((h) => all.find((s) => s.hip === h)), fv = two.reduce((a, s) => a + 10 ** (-0.4 * s.v), 0), fb = two.reduce((a, s) => a + 10 ** (-0.4 * (s.v + s.bv)), 0), v = -2.5 * Math.log10(fv);
    if (v <= limit) kept.push({ hip: ac.hip[0], v: Math.round(v * 100) / 100, ra: ac.ra, de: ac.de, plx: ac.plx, pma: ac.pma, pmd: ac.pmd, bv: Math.round((-2.5 * Math.log10(fb) - v) * 1000) / 1000, rv: ac.rv, epoch: ac.epoch, pair: 1 });
  }
  kept.sort((a, b) => a.v - b.v || a.hip - b.hip);
  // pack: the direction midway between the two ends of the span, and the step from one end to the other
  const a = [0, 0, 0], b = [0, 0, 0], m = [0, 0, 0], q = [0, 0, 0], e = [0, 0, 0];
  const movers = [], still = []; let worst = 0, worstHip = 0;
  for (const s of kept) {
    const t0 = yearsAt(JD0, s), t1 = yearsAt(JD1, s); carry(s, t0, a); carry(s, t1, b);
    const l = Math.hypot(a[0] + b[0], a[1] + b[1], a[2] + b[2]); m[0] = (a[0] + b[0]) / l; m[1] = (a[1] + b[1]) / l; m[2] = (a[2] + b[2]) / l;
    const ra = (Math.atan2(m[1], m[0]) + 2 * Math.PI) % (2 * Math.PI), de = Math.asin(m[2]);
    const qa = Math.round(ra / (2 * Math.PI) * 16777216) % 16777216, qd = Math.min(16777215, Math.round((de / Math.PI + 0.5) * 16777215));
    const rr = qa / 16777216 * 2 * Math.PI, dd = (qd / 16777215 - 0.5) * Math.PI, cr = Math.cos(rr), sr = Math.sin(rr), cd = Math.cos(dd), sd = Math.sin(dd);
    const ea = [-sr, cr, 0], ed = [-sd * cr, -sd * sr, cd], ch = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const pa = Math.round((ch[0] * ea[0] + ch[1] * ea[1]) / (MAS * 100)), pd = Math.round((ch[0] * ed[0] + ch[1] * ed[1] + ch[2] * ed[2]) / (MAS * 100));
    const mv = Math.hypot(pa, pd) * 0.1 >= STILL;
    if (Math.abs(pa) > 32767 || Math.abs(pd) > 32767) throw new Error('motion too large to pack: HIP ' + s.hip);
    const rec = { qa, qd, v: Math.round(s.v * 100) + 200, bv: isNaN(s.bv) ? 255 : Math.max(0, Math.min(254, Math.round((s.bv + 0.5) / 0.02))), pa, pd, s };
    if (rec.v < 0 || rec.v > 65535) throw new Error('magnitude out of range: HIP ' + s.hip);
    (mv ? movers : still).push(rec);
    // what the packing costs: the packed star against the star itself, at five instants across the span
    for (let k = 0; k <= 4; k++) {
      const u = k / 4 - 0.5, t = t0 + (t1 - t0) * (k / 4); carry(s, t, e);
      const kx = mv ? pa * MAS * 100 * u : 0, ky = mv ? pd * MAS * 100 * u : 0;
      q[0] = cd * cr + ea[0] * kx + ed[0] * ky; q[1] = cd * sr + ea[1] * kx + ed[1] * ky; q[2] = sd + ed[2] * ky;
      const ql = Math.hypot(q[0], q[1], q[2]); q[0] /= ql; q[1] /= ql; q[2] /= ql;
      const w = sep(q, e) / MAS / 1000; if (w > worst) { worst = w; worstHip = s.hip; }
    }
  }
  const bytes = Buffer.alloc(movers.length * 13 + still.length * 9); let o = 0;
  const put = (r, mv) => {
    bytes.writeUIntLE(r.qa, o, 3); bytes.writeUIntLE(r.qd, o + 3, 3); bytes.writeUInt16LE(r.v, o + 6); bytes[o + 8] = r.bv; o += 9;
    if (mv) { bytes.writeInt16LE(r.pa, o); bytes.writeInt16LE(r.pd, o + 2); o += 4; }
  };
  for (const r of movers) put(r, 1); for (const r of still) put(r, 0);
  return { kept, lost, movers, still, bytes, worst, worstHip };
}

if (TABLE) {
  console.log('limit   stars   of them moving   bytes packed   bytes in the page (base64)');
  const end = all.reduce((m, s) => (s.v > m ? s.v : m), -9);
  for (const lim of [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 9, 10, 11, 12, Math.ceil(end * 100) / 100]) {
    const b = build(lim); console.log(`${lim.toFixed(2).padStart(5)} ${String(b.kept.length).padStart(7)} ${String(b.movers.length).padStart(16)} ${String(b.bytes.length).padStart(14)} ${String(Math.ceil(b.bytes.length / 3) * 4).padStart(14)}`);
  }
  console.log(`the catalogue: ${all.length} entries, ${all.filter(placed).length} with a place and a motion; its faintest V is ${end}`);
  process.exit(0);
}

const B = build(LIMIT);
// ---- which stars a missing radial velocity moves, and by how much ---------------------------------------------------
// A star's place at the far end (JD0) shifts by about mu * t^2 * plx * rv / KV for a radial velocity rv: S arcseconds
// for each km/s. LOOK is the shift this tool lets pass unseen for a star with no velocity, if that star moved at 100 km/s.
const tFar = yearsAt(JD0), pairV = B.kept.find((s) => s.pair), S = (s) => Math.hypot(s.pma, s.pmd) * MAS * tFar * tFar * Math.max(s.plx, 0) * MAS / KV / MAS / 1000;
const have = new Set(extra.rv.map((r) => r.hip)), need = B.kept.filter((s) => !s.pair && S(s) >= 0.2).sort((a, b) => S(b) - S(a));
const without = need.filter((s) => !have.has(s.hip));
console.log(`limit V ${LIMIT}: ${B.kept.length} stars kept (${B.movers.length} carry a motion, ${B.still.length} move under ${STILL}" in the span), ${B.bytes.length} bytes`);
console.log(`placed from Tycho-2 (D101): ${B.kept.filter((s) => s.added).map((s) => 'HIP ' + s.hip + ' (V ' + s.v + ')').join(', ') || 'none'}`);
console.log(`left out, with no place or motion in the catalogue: ${B.lost.map((s) => 'HIP ' + s.hip + ' (V ' + s.v + ')').join(', ') || 'none'}`);
console.log(`the packing's worst error across the span: ${B.worst.toFixed(2)}" (HIP ${B.worstHip})`);
if (pairV) console.log(`Alpha Centauri: one point at the pair's centre of mass (Akeson et al. 2021), V ${pairV.v}, B-V ${pairV.bv}`);
console.log(`radial velocities given: ${extra.rv.length}; stars a velocity moves by 0.2" or more for each km/s at the far end: ${need.length}; of them without one: ${without.length}`);
if (without.length) console.log('  the largest without one: ' + without.slice(0, 12).map((s) => `HIP ${s.hip} (${S(s).toFixed(2)}"/(km/s))`).join(', '));

// ---- the module -------------------------------------------------------------------------------------------------------
const b64 = B.bytes.toString('base64'), lines = b64.match(/.{1,160}/g).map((l) => `'${l}'`).join(' +\n  ');
const head = `// GENERATED by tools/sky/stars.mjs from the Hipparcos Catalogue. Do not edit: run the tool (docs/sky/README.md §7).
//
// THE STARS' DATA IS NOT UNDER THIS REPOSITORY'S MIT LICENCE. It is distributed under the CC BY-NC 3.0 IGO licence
// (https://creativecommons.org/licenses/by-nc/3.0/igo/): non-commercial use, with credit.
//   Credit: ESA                 The Hipparcos Catalogue (ESA 1997, ESA SP-1200; CDS/VizieR I/239): each star's place and
//                               own motion (ICRS, epoch J1991.25), parallax, V magnitude and colour index B-V.
//   Credit: ESA, Gaia DPAC      Gaia: radial velocities only, for the stars listed in tools/sky/stars-extra.json.
// Radial velocities that Gaia does not have are from the papers named in tools/sky/stars-extra.json.
// CHANGED from the sources: cut to V ${LIMIT} (${B.kept.length} stars); each star carried through space in a straight line from
// its own epoch (J1991.25; J2000 for the Tycho-2 stars; J2019.5 for Alpha Centauri) to the two ends of the span below, and stored as the direction midway (ICRS, right ascension and declination
// in 24 bits each) with, for the ${B.movers.length} that move ${STILL}" or more in the span, the step between the ends (0.1" units);
// V in hundredths; B-V in fiftieths; Alpha Centauri's two stars made one point at their centre of mass with their
// joined light. ${B.kept.filter((s) => s.added).length} stars for which the Hipparcos Catalogue gives no place or motion are placed from the Tycho-2 Catalogue
// (Hog et al. 2000, CDS I/259; licence CC BY-NC 3.0 IGO; decision D101), carried without parallax or radial velocity: HIP ${B.kept.filter((s) => s.added).map((s) => s.hip).join(', ')}.
// ${B.lost.length} star${B.lost.length === 1 ? '' : 's'} of V ${LIMIT} or brighter ${B.lost.length === 1 ? 'has' : 'have'} no place or motion in the catalogue and ${B.lost.length === 1 ? 'is' : 'are'} left out (tools/sky/stars-extra.json says why).
// Layout of d (base64): nm records of 13 bytes, then n - nm of 9: right ascension (3 bytes, little-endian, 2^24 to the
// turn), declination (3, 0 at the south pole to 2^24 - 1 at the north), 100 V + 200 (2), 50 (B-V) + 25 (1; 255 none),
// and for the first nm the step across the span along right ascension and declination (2 + 2, signed).
`;
const text = `${head}const STARS = { lim: ${LIMIT}, n: ${B.kept.length}, nm: ${B.movers.length}, jd0: ${JD0}, jd1: ${JD1}, d:\n  ${lines} };\n`;
fs.writeFileSync(OUT, text);
console.log(`wrote ${path.relative(ROOT, OUT)}: ${text.length} bytes (the packed stars ${B.bytes.length}, as base64 ${b64.length})`);

// ---- the check's extract: the few catalogue rows the star checks start from, so that the check needs no download ------
if (OUT === path.join(ROOT, 'source/src/stars-data.js')) {
  const want = [57939, 104214, 104217, 66435, 61281, 68756, 72607, 30438, 71683, 71681, 32349, 69673];
  const fast = B.kept.filter((s) => !s.pair).sort((a, b) => Math.hypot(b.pma, b.pmd) - Math.hypot(a.pma, a.pmd)).slice(0, 3).map((s) => s.hip);
  const rows = all.filter((s) => want.includes(s.hip) || fast.includes(s.hip)).map((s) => ({ hip: s.hip, v: s.v, ra: s.ra, de: s.de, plx: s.plx, pma: s.pma, pmd: s.pmd, rv: (extra.rv.find((r) => r.hip === s.hip) || { rv: 0 }).rv }));
  fs.writeFileSync(path.join(HERE, 'reference/stars.json'), JSON.stringify({
    note: 'Rows of the Hipparcos Catalogue (ESA 1997, I/239; CC BY-NC 3.0 IGO; Credit: ESA) that tools/sky/stars-check.mjs starts from, with the radial velocity tools/sky/stars-extra.json gives each, and what tools/sky/stars.mjs kept. Written by tools/sky/stars.mjs.',
    limit: LIMIT, kept: B.kept.length, movers: B.movers.length, lost: B.lost.map((s) => s.hip), added: B.kept.filter((s) => s.added).map((s) => ({ hip: s.hip, v: s.v, bv: s.bv, ra: s.ra, de: s.de, pma: s.pma, pmd: s.pmd, epoch: s.epoch })), fastest: fast, alphaCen: pairV ? { hip: pairV.hip, v: pairV.v, bv: pairV.bv, ra: pairV.ra, de: pairV.de, plx: pairV.plx, pma: pairV.pma, pmd: pairV.pmd, rv: pairV.rv, epoch: pairV.epoch } : null, rows,
  }, null, 1) + '\n');
}
