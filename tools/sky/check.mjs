#!/usr/bin/env node
// ============================================================================
// The sky's check (work order 011): the page's own functions against JPL Horizons and against T9's checked numbers
// ============================================================================
//   node tools/sky/check.mjs                 exit 0 only if every line is inside its tolerance
//   node tools/sky/check.mjs --wrong lat     the observer a degree too far north: must FAIL
//   node tools/sky/check.mjs --wrong clock   the clock error (ΔT) left out: must FAIL
//   node tools/sky/check.mjs --wrong year    1628 BCE taken as the year -1628 (it is -1627): must FAIL
//
// It runs the functions of source/src/sky.js themselves (tools/sky/lib.mjs, page()), not a copy. The reference answers
// are in tools/sky/reference/, asked of Horizons by tools/sky/fetch.mjs at instants and hours the fit never sampled. A
// second set of answers does not come from Horizons: research lane T9's numbers as its check confirmed them
// (docs/research/verification/T9.md §3). The tolerances and the reason for each are in docs/sky/README.md §4.
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { page, REF, ASEC, DEG, angle, SRC } from './lib.mjs';

const WRONG = process.argv.includes('--wrong') ? process.argv[process.argv.indexOf('--wrong') + 1] : '';
const STARS = existsSync(path.join(SRC, 'stars-data.js')), P = page({ withStars: STARS });
const { sin, cos, atan2, hypot, asin, acos, abs, max, PI, floor, round, sqrt } = Math, TAU = 2 * PI;
const LAT = P.SK_LAT + (WRONG === 'lat' ? DEG : 0), yearBCE = (y) => (WRONG === 'year' ? y + 1 : y); // 'year': 1628 BCE taken as the astronomical year -1628, which is 1629 BCE
if (WRONG === 'clock') P.setClock(0);
const ref = (f) => JSON.parse(readFileSync(path.join(REF, f), 'utf8')), NAMES = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn'];
let bad = 0; const lines = [];
const row = (what, got, tol, unit, note = '') => { const ok = got <= tol; if (!ok) bad++; lines.push(`${ok ? 'ok  ' : 'FAIL'} ${what.padEnd(58)} ${got.toFixed(got < 10 ? 3 : 1).padStart(9)} ${unit.padEnd(7)} (allowed ${tol})${note ? '  ' + note : ''}`); };
const head = (s) => lines.push('', s);
const o = new Float64Array(3), u = new Float64Array(3), v = new Float64Array(3), wrap = P.skWrap, cal = new Float64Array(3);
const MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const date = (jd) => { P.skCal(jd, cal); const d = floor(cal[2]), h = (cal[2] - d) * 24; return `${cal[0] <= 0 ? 1 - cal[0] + ' BCE' : cal[0] + ' CE'} ${MON[cal[1]]} ${d} ${String(floor(h)).padStart(2, '0')}:${String(floor((h % 1) * 60)).padStart(2, '0')}`; };

// ---- 1. the theories, at the same instant of dynamical time: geometric places from the Earth's centre ----------------
head('1. Against JPL Horizons (DE441): the direction from the Earth\'s centre at 400 instants of TDB, 1800 to 1499 BCE');
{
  const G = ref('geocentric.json'), ce = cos(P.EPS0), se = sin(P.EPS0), TOL = [10, 30, 30, 30, 30, 30, 30], DTOL = [1e-5, 1e-4, 1e-4, 1e-4, 1e-4, 1e-4, 1e-4];
  NAMES.forEach((name, b) => {
    let worst = 0, sum = 0, dist = 0;
    G.jd.forEach((jd, i) => {
      const T = (jd - P.SKM.t0) / 36525;
      if (b === 1) { const eps = P.skPrec((jd - 2451545) / 36525); P.skBody(1, T, o); const y = o[1] * cos(eps) - o[2] * sin(eps), z = o[1] * sin(eps) + o[2] * cos(eps), p = P.SKP; u[0] = p[0] * o[0] + p[3] * y + p[6] * z; u[1] = p[1] * o[0] + p[4] * y + p[7] * z; u[2] = p[2] * o[0] + p[5] * y + p[8] * z; }
      else { P.skBody(0, T, o); if (b > 1) { P.skBody(b, T, v); o[0] += v[0]; o[1] += v[1]; o[2] += v[2]; } u[0] = o[0]; u[1] = o[1] * ce - o[2] * se; u[2] = o[1] * se + o[2] * ce; }
      const r = G.bodies[name][i], a = angle(u, r) / ASEC; worst = max(worst, a); sum += a * a; dist = max(dist, abs(hypot(u[0], u[1], u[2]) / hypot(r[0], r[1], r[2]) - 1));
    });
    row(`${name}: direction, worst of ${G.jd.length} (rms ${sqrt(sum / G.jd.length).toFixed(1)})`, worst, TOL[b], 'arcsec');
    row(`${name}: distance, worst`, dist * 1e6, DTOL[b] * 1e6, 'ppm');
  });
}

// ---- 2. from Akrotiri, at instants of UT: the clock, the turn of the Earth, the horizon ------------------------------
head('2. Against JPL Horizons: as seen from Akrotiri at 120 instants of UT (the clock, the Earth\'s turn, the place)');
{
  const S = ref('akrotiri.json'); let dclock = 0;
  const worst = NAMES.map(() => [0, 0]); let moonSite = 0;
  S.jd.forEach((ut, i) => {
    const hz = S.bodies.sun[i], tt = ut + (WRONG === 'clock' ? 0 : hz.dT / 86400); // Horizons' own clock gives the instant; the model's clock gives the Earth's turn
    dclock = max(dclock, abs(P.skDeltaT(tt) - hz.dT));
    P.skyBodies(tt, 6); P.skyHorizon(P.skLst(), 6, LAT);
    NAMES.forEach((name, b) => {
      const h = S.bodies[name][i], el = h.el * DEG, az = h.az * DEG, m = P.SKGEO[b], a = P.SKAZ[b];
      const sep = acos(Math.min(1, sin(el) * sin(m) + cos(el) * cos(m) * cos(az - a))) / ASEC / 60; worst[b][0] = max(worst[b][0], sep);
    });
    // the moon's direction from the town among the stars of the ICRF: this needs the town's place on the turning Earth
    const cl = cos(P.SK.lst), sl = sin(P.SK.lst), sp = sin(LAT), cp = cos(LAT), fl = (1 - 1 / 298.257223563) ** 2, C = 1 / sqrt(cp * cp + fl * sp * sp), ox = (6378.137 * C + 0.02) * cp / 149597870.7, oz = (6378.137 * C * fl + 0.02) * sp / 149597870.7;
    o[0] = P.SKEQ[3] - ox * cl; o[1] = P.SKEQ[4] - ox * sl; o[2] = P.SKEQ[5] - oz; const n = P.SKNP; u[0] = n[0] * o[0] + n[3] * o[1] + n[6] * o[2]; u[1] = n[1] * o[0] + n[4] * o[1] + n[7] * o[2]; u[2] = n[2] * o[0] + n[5] * o[1] + n[8] * o[2];
    const hm = S.bodies.moon[i], ra = hm.ra * DEG, de = hm.dec * DEG; v[0] = cos(de) * cos(ra); v[1] = cos(de) * sin(ra); v[2] = sin(de); moonSite = max(moonSite, angle(u, v) / ASEC);
  });
  row('the clock error ΔT: the page\'s curve against Horizons\' own', dclock, 1, 'seconds');
  NAMES.forEach((name, b) => row(`${name}: height and compass direction without the air, worst`, worst[b][0], b === 1 ? 2.0 : 1.5, 'arcmin'));
  row('moon: its place among the stars as seen from the town, worst', moonSite, 40, 'arcsec');
  // The page's own way in, whole: skySet(year, day, hour), which turns the Earth by the hour and not by a clock. The hour
  // and the day are worked out from Horizons alone (the sun's place in the town's sky gives its hour angle).
  let n = 0, late = 0; const set = NAMES.map(() => 0);
  S.jd.forEach((ut, i) => {
    const s = S.bodies.sun[i], tt = ut + s.dT / 86400, el = s.el * DEG, az = s.az * DEG, hour = 12 + atan2(-cos(el) * sin(az), sin(el) * cos(P.SK_LAT) - cos(el) * cos(az) * sin(P.SK_LAT)) * 12 / PI;
    P.skCal(tt, cal); let y = 1 - cal[0]; P.skyYear(yearBCE(y)); if (tt < P.SK.mid) P.skyYear(yearBCE(++y));
    const day = round(tt - P.SK.mid - hour / 24); if (WRONG !== 'year' && (P.SK.held || day < 0 || day > 364)) return; // (the page's year has 365 days)
    P.skySet(yearBCE(y), day, hour); n++; late = max(late, abs(P.SK.jd - tt) * 86400);
    NAMES.forEach((name, b) => { const h = S.bodies[name][i], e = h.el * DEG; set[b] = max(set[b], acos(Math.min(1, sin(e) * sin(P.SKGEO[b]) + cos(e) * cos(P.SKGEO[b]) * cos(h.az * DEG - P.SKAZ[b]))) / ASEC / 60); });
  });
  row(`the page's year, day and hour set whole (skySet), at ${n} of them: the instant`, late, 15, 'seconds');
  NAMES.forEach((name, b) => row(`${name}: where skySet puts it over the town, worst`, set[b], 1.5, 'arcmin'));
  row('of the 120 instants, those the page has no day for', S.jd.length - n, 3, '');
}

// ---- 3. the year: the spring equinox, the seasons, the calendar -------------------------------------------------------
head('3. The year and the calendar');
const season = (y, k, mean = 0) => { // the instant of TT when the sun's apparent longitude of the date is k quarter turns, in the astronomical year 1 - y (mean: from the mean equinox)
  let t = P.skJd(1 - y, [4, 7, 10, 1][k], [4.5, 7.5, 6.5, 3.5][k]);
  for (let i = 0; i < 6; i++) { P.skyBodies(t, 0); t -= wrap(atan2(P.SKEQ[1] * cos(P.SK.eps) + P.SKEQ[2] * sin(P.SK.eps), P.SKEQ[0]) - mean * P.SK.dpsi - k * PI / 2) * 365.2422 / TAU; }
  return t;
};
{
  const Sn = ref('seasons.json');
  for (const y of [1800, 1628, 1500]) {
    // Horizons' own longitude of the sun at seven instants about the equinox: where it crosses zero, by a straight line
    const R = Sn.years[y], lon = R.lon.map((l) => (l > 180 ? l - 360 : l)), n = lon.length, mt = R.jd.reduce((a, b) => a + b) / n, ml = lon.reduce((a, b) => a + b) / n;
    let sxy = 0, sxx = 0; for (let i = 0; i < n; i++) { sxy += (R.jd[i] - mt) * (lon[i] - ml); sxx += (R.jd[i] - mt) ** 2; }
    P.skyYear(yearBCE(y));
    row(`spring equinox of ${y} BCE (${date(P.SK.eq)} TT) against Horizons`, abs(P.SK.eq - (mt - ml / (sxy / sxx))) * 1440, 3, 'minutes');
  }
  // T9, as checked: 1628 BCE, Julian calendar, UT at the eclipse canon's clock error of 38,002 s (10 h 33 min)
  const CANON = 38002 / 86400, T9 = [['spring equinox', 0, 4, 4, 13, 18], ['June solstice', 1, 7, 7, 20, 23], ['September equinox', 2, 10, 6, 22, 21], ['December solstice (3 Jan 1628 BCE)', 3, 1, 3, 1, 41]];
  // T9's instants are those of the sun's apparent longitude from the mean equinox of the date, without the nodding of
  // the Earth's axis (nutation, 18 arcseconds in longitude in 1628 BCE). The page's equinox and Horizons' count from the
  // true equinox, the usual definition, and come 7 to 8 minutes later: both are printed, and T9's is compared like for like.
  for (const [name, k, mo, d, h, mi] of T9) { const y = yearBCE(1628), t = season(y, k, 1); row(`T9: ${name} ${MON[mo]} ${d} ${h}:${String(mi).padStart(2, '0')} UT; the model ${date(t - CANON).slice(9)} (with nutation ${date(season(y, k) - CANON).slice(-5)})`, abs(t - CANON - P.skJd(-1627, mo, d + (h + mi / 60) / 24)) * 1440, 1.5, 'minutes'); }
  // the calendar: a date both ways, and Horizons' own date for a Julian date
  P.skCal(Sn.calendar.jd, cal); const hz = /B\.C\. (\d+)-(\w+)-(\d+)/.exec(Sn.calendar.horizons);
  row(`the calendar: JD ${Sn.calendar.jd} is ${date(Sn.calendar.jd)}; Horizons: ${hz[0]}`, abs((WRONG === 'year' ? -cal[0] : 1 - cal[0]) - hz[1]) + abs(cal[1] - MON.indexOf(hz[2])) + abs(cal[2] - hz[3]), 0, 'days');
  let rt = 0; for (let jd = 1063000.5; jd < 1175000; jd += 137.3) { P.skCal(jd, cal); rt = max(rt, abs(P.skJd(cal[0], cal[1], cal[2]) - jd)); }
  row('the calendar: a Julian date to a date and back, worst over the span', rt * 86400, 0.001, 'seconds');
  // the seasonal date: day 0 is the local day of the equinox, and noon of it is within half a day of the equinox
  for (const y of [1800, 1628, 1500]) { const t = P.skyInstant(yearBCE(y), 0, 12); row(`day 0, hour 12 of ${y} BCE is ${date(t)} TT: from the equinox`, abs(t - P.SK.eq) * 24, 12, 'hours'); }
  // the hour: at the instant the page gives for an hour, a clock-driven Earth has the sun at that hour
  let hw = 0; for (const [d, h] of [[0, 6], [91, 12], [182.5, 18], [300, 3.3], [364, 23.9]]) { const t = P.skyInstant(yearBCE(1628), d, h); P.skyBodies(t, 0); hw = max(hw, abs(wrap(P.skLst() - atan2(P.SKEQ[1], P.SKEQ[0]) - (h - 12) * PI / 12 - TAU * (d % 1))) * 86400 / TAU); }
  row('the hour: the sun\'s hour angle at the instant given for an hour, worst', hw, 5, 'seconds');
  for (const y of [1800, 1628, 1500]) { const D = [0, 1, 2, 3].map((k) => P.skySeason(yearBCE(y), k)); let w = 0; D.forEach((d, k) => { P.skyBodies(P.skyInstant(yearBCE(y), d, 12), 0); w = max(w, abs(wrap(atan2(P.SKEQ[1] * cos(P.SK.eps) + P.SKEQ[2] * sin(P.SK.eps), P.SKEQ[0]) - k * PI / 2)) / DEG); }); row(`the menu's four marks in ${y} BCE, days ${D.join(', ')}: the sun at noon from the mark`, w, 0.52, 'degrees', '(half a day of its path)'); }
  const day0 = +/const DAY0 = ([\d.]+);/.exec(readFileSync(path.join(SRC, 'world.js'), 'utf8'))[1]; // on a fraction of a day the moon and the planets stand as at another moment than the sun
  row(`the day the world opens on (${day0}): how far from a whole day`, abs(day0 - round(day0)), 0, 'days');
}

// ---- 4. T9's other numbers --------------------------------------------------------------------------------------------
head('4. Against T9\'s checked numbers (docs/research/verification/T9.md §3), which do not come from Horizons');
{
  // the mean obliquity and the pole of the date at the Julian epochs -1799.0, -1627.0 and -1499.0
  [[-1799, 23.90253, 204.4884, 69.3136], [-1627, 23.88417, 203.3621, 70.2039], [-1499, 23.87027, 202.5256, 70.8708]].forEach(([ep, ob, ra, de]) => {
    const eps = P.skPrec((ep - 2000) / 100), p = P.SKP;
    row(`mean obliquity at ${ep}.0: ${(eps / DEG).toFixed(5)}° (T9: ${ob}°)`, abs(eps / DEG - ob) * 3600, 0.05, 'arcsec');
    row(`pole of the date at ${ep}.0 among the stars of J2000 (T9: ${ra}°, +${de}°)`, hypot(wrap(atan2(p[7], p[6]) - ra * DEG) * cos(de * DEG), asin(p[8]) - de * DEG) / ASEC, 0.5, 'arcsec');
  });
  // sunrise over a sea horizon, the sun's centre 0.833° under it (T9's convention): at the solstices by the page's own
  // horizon on the day of the solstice; at the equinox from the sun's declination at the instant of the equinox
  const rise = (y, d) => { let a = 2, b = 9; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; P.skySun(y, d, m); if (P.SKGEO[0] < -0.833 * DEG) a = m; else b = m; } P.skySun(y, d, a); return P.SKAZ[0] / DEG; };
  P.skyYear(yearBCE(1628));
  const dJun = floor(season(yearBCE(1628), 1) - P.SK.mid), dDec = floor(season(yearBCE(1628) - 1, 3) - P.SK.mid); P.skyYear(yearBCE(1628));
  for (const [name, day, want] of [['June solstice (day ' + dJun + ')', dJun, 59.10], ['December solstice (day ' + dDec + ', early Jan 1627 BCE)', dDec, 119.48]]) {
    P.SK.year = 0; const y = yearBCE(1628); let a = 2, b = 9;
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2, t = P.skyInstant(y, day, m); P.skyBodies(t, 0); P.skyHorizon(atan2(P.SKEQ[1], P.SKEQ[0]) + (m - 12) * PI / 12, 0, LAT); if (P.SKGEO[0] < -0.833 * DEG) a = m; else b = m; }
    row(`T9: sunrise at the ${name}: ${(P.SKAZ[0] / DEG).toFixed(2)}° from north (T9: ${want}°)`, abs(P.SKAZ[0] / DEG - want), 0.03, 'degrees');
  }
  { P.skyBodies(season(yearBCE(1628), 0), 0); const dec = asin(P.SKEQ[2] / hypot(P.SKEQ[0], P.SKEQ[1], P.SKEQ[2])), az = acos((sin(dec) - sin(LAT) * sin(-0.833 * DEG)) / (cos(LAT) * cos(-0.833 * DEG))) / DEG;
    row(`T9: sunrise at the spring equinox: ${az.toFixed(2)}° from north (T9: 89.39°)`, abs(az - 89.39), 0.03, 'degrees'); }
  // the total eclipse of the moon of 9 January 1629 BCE, greatest at 08:05:14 TD (NASA's canon): the moon must stand
  // opposite the sun then, and nearest to that point at that minute. It needs no clock error.
  { const t0 = P.skJd(-1628 - (WRONG === 'year' ? 1 : 0), 1, 9 + (8 + 5 / 60 + 14 / 3600) / 24), sep = (t) => { P.skyBodies(t, 1); u[0] = -P.SKEQ[0]; u[1] = -P.SKEQ[1]; u[2] = -P.SKEQ[2]; v[0] = P.SKEQ[3]; v[1] = P.SKEQ[4]; v[2] = P.SKEQ[5]; return angle(u, v) / DEG; };
    const near = (f) => { let best = 0, bs = 1e9; for (let m = -15; m <= 15; m += 0.05) { const q = f(m); if (q < bs) { bs = q; best = m; } } return best; };
    // DE441's own nearest approach, from Horizons' places a minute apart (a parabola through the three nearest)
    const E = ref('seasons.json').eclipse, hs = E.jd.map((_, i) => angle(E.sun[i].map((x) => -x), E.moon[i]) / DEG); let im = hs.indexOf(Math.min(...hs)); im = Math.min(Math.max(im, 1), hs.length - 2);
    const hmin = (E.jd[im] - t0) * 1440 + 0.5 * (hs[im - 1] - hs[im + 1]) / (hs[im - 1] - 2 * hs[im] + hs[im + 1]), mmin = near((m) => { P.skBody(0, (t0 + m / 1440 - P.SKM.t0) / 36525, o); const T = (t0 + m / 1440 - P.SKM.t0) / 36525, eps = P.skPrec((t0 + m / 1440 - 2451545) / 36525), p = P.SKP, ce = cos(P.EPS0), se = sin(P.EPS0); u[0] = -o[0]; u[1] = -(o[1] * ce - o[2] * se); u[2] = -(o[1] * se + o[2] * ce); P.skBody(1, T, o); const y = o[1] * cos(eps) - o[2] * sin(eps), z = o[1] * sin(eps) + o[2] * cos(eps); v[0] = p[0] * o[0] + p[3] * y + p[6] * z; v[1] = p[1] * o[0] + p[4] * y + p[7] * z; v[2] = p[2] * o[0] + p[5] * y + p[8] * z; return angle(u, v); });
    row(`T9: eclipse of the moon, 9 Jan 1629 BCE 08:05:14 TD: the moon from the point opposite the sun`, sep(t0), 0.45, 'degrees', '(inside the Earth\'s shadow: the canon gives an umbral magnitude of 1.599)');
    row(`the same eclipse: the model's nearest approach (${mmin.toFixed(2)} min after 08:05:14) against DE441's own (${hmin.toFixed(2)} min)`, abs(mmin - hmin), 0.5, 'minutes');
    row('T9: the same eclipse: the model\'s nearest approach against the canon\'s 08:05:14 TD', abs(mmin), 5, 'minutes', '(the canon\'s moon is ELP-2000/82, not DE441: the line above measures what that is worth)'); }
  // the equation of time in 1628 BCE: the sun's hour angle at local mean noon, day by day
  { let lo = [9, 0], hi = [-9, 0], mean = 0;
    for (let d = 0; d < 366; d++) { const ut = P.skJd(-1627, 1, 1 + d) + 0.5 - P.SK_LON / TAU, tt = ut + P.skDeltaT(ut) / 86400; P.skyBodies(tt, 0); const e = wrap(P.skLst() - atan2(P.SKEQ[1], P.SKEQ[0])) * 720 / PI; mean += e / 366; if (e < lo[0]) lo = [e, ut]; if (e > hi[0]) hi = [e, ut]; }
    row(`T9: the sun slowest ${(lo[0] - mean).toFixed(1)} min on ${date(lo[1] + P.SK_LON / TAU).slice(9, 15)} (T9: -18.5, Feb 16)`, abs(lo[0] - mean + 18.5), 0.15, 'minutes');
    row(`T9: the sun fastest +${(hi[0] - mean).toFixed(1)} min on ${date(hi[1] + P.SK_LON / TAU).slice(9, 15)} (T9: +11.9, Jun 4)`, abs(hi[0] - mean - 11.9), 0.15, 'minutes');
    row(`the clock's noon (UT, as Horizons keeps it) from the year's mean sun: ${mean.toFixed(2)} min`, abs(mean), 2, 'minutes', '(T9 counts from the mean sun; 2 min is a twentieth of the clock error\'s standard error)'); }
  // the sun nearest the Earth in 1628 BCE
  { let bt = 0, br = 9; for (let d = 300; d < 340; d += 0.01) { const t = P.skJd(-1627, 1, 1 + d); P.skBody(0, (t - P.SKM.t0) / 36525, o); const r = hypot(o[0], o[1], o[2]); if (r < br) { br = r; bt = t; } }
    row(`T9: the sun nearest, ${br.toFixed(6)} au on ${date(bt - 38002 / 86400).slice(9)} UT (T9: 0.981929 au, Nov 16.81)`, abs(br - 0.981929) * 1e6, 3, 'ppm'); }
}

// ---- 5. the stars (Part B) --------------------------------------------------------------------------------------------
if (STARS) { const { starChecks } = await import('./stars-check.mjs'); head('5. The stars'); starChecks(P, { row, LAT, yearBCE, WRONG }); }

// ---- 6. the planets' light (Part D) ----------------------------------------------------------------------------------
if (existsSync(path.join(REF, 'planets.json'))) {
  head('6. The planets\' light: Mallama and Hilton\'s formulas as the page has them, against JPL Horizons');
  const PL = ref('planets.json'), DG = PI / 180, ID = { 2: '199', 3: '299', 4: '4', 5: '5', 6: '6' };
  // in the years shown: the page's own distances and angle at the planet, and for Mercury and Venus its magnitude
  for (let b = 2; b < 7; b++) {
    let wa = 0, wm = 0, n = 0;
    PL.then.jd.forEach((jd, i) => {
      const h = PL.then[ID[b]][i]; P.skyBodies(jd, 6); P.skMags();
      const R = hypot(P.SKEQ[0], P.SKEQ[1], P.SKEQ[2]), d = hypot(P.SKEQ[b * 3], P.SKEQ[b * 3 + 1], P.SKEQ[b * 3 + 2]), r = P.SKR[b], a = acos((r * r + d * d - R * R) / (2 * r * d)) / DG;
      wa = max(wa, abs(a - h.sto)); if (h.mag !== null && h.sto < 160) { wm = max(wm, abs(P.SKMAG[b] - h.mag)); n++; }
    });
    row(`${NAMES[b]}: the angle at the planet between the sun and the Earth, worst of ${PL.then.jd.length}`, wa, 0.02, 'degrees');
    if (n) row(`${NAMES[b]}: its magnitude in the years shown, worst of ${n} (those under 160° of phase)`, wm, 0.02, 'mag');
  }
  // the formulas by themselves, on Horizons' own geometry of recent years (it has no magnitude for these three in the years shown)
  { let wm = 0, wj = 0, ws = 0, wp = 0;
    PL.now.jd.forEach((jd, i) => {
      const m = PL.now['499'][i], j = PL.now['599'][i], q = PL.now['699'][i], T = (jd - 2451545) / 36525;
      wm = max(wm, abs(P.skMag(4, m.r, m.d, m.sto, 0) - m.mag)); wj = max(wj, abs(P.skMag(5, j.r, j.d, j.sto, 0) - j.mag));
      const pa = q.pole[0] * DG, pd = q.pole[1] * DG, sx = PL.now['699xyz'][i], e = PL.now.sunxyz[i];
      ws = max(ws, abs(P.skMag(6, q.r, q.d, q.sto, P.skRing(sx[0], sx[1], sx[2], e[0], e[1], e[2], cos(pd) * cos(pa), cos(pd) * sin(pa), sin(pd))) - q.mag));
      wp = max(wp, hypot((40.589 - 0.036 * T - q.pole[0]) * cos(pd), 83.537 - 0.004 * T - q.pole[1]));
    });
    row(`Mars: the formula on Horizons' geometry of 2000 to 2032, worst of ${PL.now.jd.length}`, wm, 0.2, 'mag', '(Horizons adds the planet\'s turning and its seasons, which the page leaves out)');
    row(`Jupiter: the same`, wj, 0.01, 'mag');
    row(`Saturn: the same, with the tilt of its rings worked out as the page does`, ws, 0.03, 'mag');
    row(`Saturn's pole: the page's two numbers and their yearly change against Horizons, 2000 to 2032`, wp, 0.001, 'degrees'); }
}

console.log(lines.join('\n').trimStart());
console.log(`\n${bad ? 'FAIL' : 'PASS'} sky: ${bad ? bad + ' line(s) outside tolerance' : 'every line inside its tolerance'}${WRONG ? ` (run with a wrong input on purpose: ${WRONG})` : ''}`);
process.exit(bad ? 1 : 0);
