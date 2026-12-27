// The stars' part of the check (node tools/sky/check.mjs, section 5). It starts from a few rows of the Hipparcos
// Catalogue kept in tools/sky/reference/stars.json (written by tools/sky/stars.mjs), carries them through space a second
// way (as a place and a velocity in three dimensions, not as the catalogue's formula), and compares with what the page
// itself reads out of its packed stars (sky.js, skyStars). T9's figures are from docs/research/verification/T9.md.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url)), SRC = path.resolve(HERE, '../../source/src');
const { PI, sin, cos, asin, acos, atan2, hypot, abs, min, max } = Math, DEG = PI / 180, ASEC = DEG / 3600;
const EPOCH = 2448349.0625, AUPC = 648000 / PI, KV = 4.740470446; // J1991.25; au in a parsec; km/s for 1 au a year

// the second way: where the star is (parsecs) and how it moves (parsecs a year), then a straight line
function second(s, jd) {
  const a = s.ra * DEG, d = s.de * DEG, dist = 1000 / s.plx, t = (jd - (s.epoch || EPOCH)) / 365.25;
  const p = [cos(d) * cos(a), cos(d) * sin(a), sin(d)], ea = [-sin(a), cos(a), 0], ed = [-sin(d) * cos(a), -sin(d) * sin(a), cos(d)];
  const va = s.pma * ASEC / 1000 * dist, vd = s.pmd * ASEC / 1000 * dist, vr = (s.rv || 0) / KV / AUPC; // parsecs a year
  const r = [0, 1, 2].map((i) => p[i] * dist + (ea[i] * va + ed[i] * vd + p[i] * vr) * t), l = hypot(...r);
  return r.map((x) => x / l);
}
const sep = (a, b) => 2 * asin(min(1, hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / 2));
const NAMES = { 57939: 'Groombridge 1830', 104214: '61 Cygni A', 104217: '61 Cygni B', 66435: 'HR 5139', 61281: 'kappa Draconis', 68756: 'alpha Draconis', 72607: 'beta Ursae Minoris', 30438: 'HIP 30438 (Canopus)', 71683: 'alpha Centauri', 108870: 'epsilon Indi' };

export function starChecks(P, { row, LAT, yearBCE }) {
  const R = JSON.parse(fs.readFileSync(path.join(HERE, 'reference/stars.json'), 'utf8')), S = P.STARS, by = new Map(R.rows.map((s) => [s.hip, s]));
  const jdOf = (bce) => 2451545 + (1 - yearBCE(bce) - 2000) * 365.25; // the start of that year, as a Julian epoch
  const out = new Float32Array(S.n * 8);
  const packed = (jd) => { const n = P.skyStars(jd, out, 0, 99); return n; };
  const nearest = (u, n) => { let b = -1, bd = 9; for (let i = 0; i < n; i++) { const d = hypot(out[i * 8] - u[0], out[i * 8 + 1] - u[1], out[i * 8 + 2] - u[2]); if (d < bd) { bd = d; b = i; } } return [out[b * 8], out[b * 8 + 1], out[b * 8 + 2]]; };
  const star = (hip) => (hip === 71683 && R.alphaCen ? { ...R.alphaCen } : by.get(hip));

  // 1. the count
  const bytes = atob(S.d).length, n = packed(jdOf(1628));
  row(`stars packed (${S.n}) against stars kept by the tool (${R.kept}), and read back by the page (${n})`, abs(S.n - R.kept) + abs(n - R.kept), 0, 'stars');
  row(`the packed bytes: ${bytes} for ${S.nm} stars that move and ${S.n - S.nm} that do not`, abs(bytes - S.nm * 13 - (S.n - S.nm) * 9), 0, 'bytes');

  // 2. the three fastest, a second way, at three years
  for (const hip of R.fastest) {
    let worst = 0;
    for (const y of [1800, 1628, 1500]) { const jd = jdOf(y), m = packed(jd), u = second(star(hip), jd); worst = max(worst, sep(nearest(u, m), u) / ASEC); }
    const s = star(hip);
    row(`${NAMES[hip] || 'HIP ' + hip} (${(hypot(s.pma, s.pmd) / 1000).toFixed(2)}" a year): the page's star against a second way, worst of 3 years`, worst, 3, 'arcsec');
  }
  // 2b. the stars placed from Tycho-2 (D101): no parallax and no radial velocity, so a second way is a turn along the
  //     great circle of the motion by atan(motion x time), from the J2000 place
  for (const a of R.added || []) {
    let worst = 0;
    for (const y of [1800, 1628, 1500]) {
      const jd = jdOf(y), m = packed(jd), t = (jd - a.epoch) / 365.25, ra = a.ra * DEG, de = a.de * DEG, mu = hypot(a.pma, a.pmd) * ASEC / 1000;
      const p = [cos(de) * cos(ra), cos(de) * sin(ra), sin(de)], e = [-sin(ra), cos(ra), 0], n = [-sin(de) * cos(ra), -sin(de) * sin(ra), cos(de)];
      const q = [0, 1, 2].map((i) => (a.pma * e[i] + a.pmd * n[i]) / hypot(a.pma, a.pmd)), an = Math.atan(mu * t), u = [0, 1, 2].map((i) => p[i] * cos(an) + q[i] * Math.sin(an));
      worst = max(worst, sep(nearest(u, m), u) / ASEC);
    }
    row(`HIP ${a.hip}, placed from Tycho-2: the page's star against a second way, worst of 3 years`, worst, 3, 'arcsec');
  }

  // 3. the pole's height, and that it stands due north
  P.skySet(yearBCE(1628), 80, 23.5);
  { const p = [P.SKNP[6], P.SKNP[7], P.SKNP[8]], w = [0, 1, 2].map((i) => P.SKS[i * 3] * p[0] + P.SKS[i * 3 + 1] * p[1] + P.SKS[i * 3 + 2] * p[2]);
    row(`the sky's pole stands ${(asin(w[1]) / DEG).toFixed(4)}° high: against the latitude ${(LAT / DEG).toFixed(4)}°`, abs(asin(w[1]) - LAT) / ASEC, 1, 'arcsec');
    row('the sky\'s pole from due north', abs(atan2(w[0], -w[2])) / ASEC, 1, 'arcsec'); }

  // 4. the pole among the stars, 1628 BCE (T9 §3, as checked)
  { const jd = jdOf(1628), m = packed(jd); P.skPrec((jd - 2451545) / 36525); const pole = [P.SKP[6], P.SKP[7], P.SKP[8]];
    for (const [hip, want] of [[66435, 1.100], [61281, 5.077], [68756, 6.576], [72607, 7.085]]) {
      const u = nearest(second(star(hip), jd), m), d = acos(u[0] * pole[0] + u[1] * pole[1] + u[2] * pole[2]) / DEG;
      row(`T9: ${NAMES[hip]} from the pole in 1628 BCE: ${d.toFixed(3)}° (T9: ${want.toFixed(3)}°)`, abs(d - want), 0.01, 'degrees');
    }
    // 6. a star at the edge of sight: its greatest height without the air
    const u = nearest(second(star(30438), jd), m), dec = asin(u[0] * pole[0] + u[1] * pole[1] + u[2] * pole[2]), top = (dec + PI / 2 - LAT) / DEG;
    row(`T9: ${NAMES[30438]} at its highest in 1628 BCE: ${top.toFixed(3)}° (T9: 0.45° below the horizon)`, abs(top + 0.45), 0.02, 'degrees'); }

  // 5. the whole of a star's own motion, 1800 BCE to 2027 (T9 check, #29 and #30)
  { const jd = jdOf(1800), m = packed(jd), now = 2451545 + 27 * 365.25;
    for (const [hip, want, tol] of [[71683, 3.70, 0.02], [104214, 5.22, 0.01], [57939, 7.17, 0.01]]) {
      const s = star(hip), d = sep(nearest(second(s, jd), m), second(s, now)) / DEG;
      row(`T9: ${NAMES[hip]}'s own motion, 1800 BCE to 2027: ${d.toFixed(3)}° (T9: ${want.toFixed(2)}°)`, abs(d - want), tol, 'degrees', hip === 71683 && R.alphaCen ? '(the pair\'s centre of mass, by the orbit; T9 carried the brighter star by the catalogue)' : '');
    } }

  // 7. the Milky Way's frame: the page's three rows against the definition (ERFA icrs2g.c: the Hipparcos Catalogue, vol. 1, §1.5.3)
  { const sh = fs.readFileSync(path.join(SRC, 'shaders.js'), 'utf8'), g = ['GX', 'GY', 'GZ'].map((k) => sh.match(new RegExp(`const ${k} = vec3f\\(([^)]*)\\)`))[1].split(',').map(Number));
    const Pp = 192.85948 * DEG, Q = 27.12825 * DEG, Rr = 32.93192 * DEG; // the pole's right ascension and declination; the galactic longitude of the plane's ascending node on the equator
    const z = [cos(Q) * cos(Pp), cos(Q) * sin(Pp), sin(Q)], nd = [cos(Pp + PI / 2), sin(Pp + PI / 2), 0], zx = [z[1] * nd[2] - z[2] * nd[1], z[2] * nd[0] - z[0] * nd[2], z[0] * nd[1] - z[1] * nd[0]];
    const x = [0, 1, 2].map((i) => nd[i] * cos(Rr) - zx[i] * sin(Rr));
    row(`the Milky Way: the page's galactic pole against the definition (192.85948°, +27.12825°)`, sep(g[2], z) / ASEC, 0.01, 'arcsec');
    row(`the Milky Way: the page's galactic centre (${((atan2(g[0][1], g[0][0]) / DEG + 360) % 360).toFixed(5)}°, ${(asin(g[0][2]) / DEG).toFixed(5)}°) against the definition`, sep(g[0], x) / ASEC, 0.01, 'arcsec');
    const y = [g[2][1] * g[0][2] - g[2][2] * g[0][1], g[2][2] * g[0][0] - g[2][0] * g[0][2], g[2][0] * g[0][1] - g[2][1] * g[0][0]];
    row('the Milky Way: the page\'s three rows are square to each other', sep(g[1], y) / ASEC, 0.01, 'arcsec'); }
}
