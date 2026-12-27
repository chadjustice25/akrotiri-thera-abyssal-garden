// What the uncertainty of the clock error does to the sky the page shows (docs/sky/README.md §5).
//   node tools/sky/clock.mjs
// The page's hour is local solar time: the sun stands where its hour says, whatever the clock error. The clock error
// decides which instant that hour is, so every body that moves against the sun in that time is moved by it. This tool
// asks the page's own model for the sky at the same year, day and hour twice, once with its clock error and once with
// the clock error one standard error larger (Huber's figure, as checked in docs/research/verification/T9.md), and
// measures how far each body has moved against the horizon. The stars' figure is the turn between the two skies.
import { page } from './lib.mjs';

const P = page(), { acos, hypot, sqrt, sin, cos, min, max, PI } = Math, DEG = PI / 180;
const SIGMA = { 1800: 2931, 1628: 2314, 1500: 1897 }, NAMES = ['sun', 'moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'];
const dirs = () => { const o = []; for (let b = 0; b < 7; b++) { const h = P.SKGEO[b], a = P.SKAZ[b]; o.push([cos(h) * sin(a), sin(h), -cos(h) * cos(a)]); } return o; };
const sep = (a, b) => 2 * Math.asin(min(1, hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / 2));
const set = (k, y, d, h) => { P.setClock(k); P.SK.year = NaN; P.SK.y = NaN; P.skySet(y, d, h); };

console.log('One standard error of the clock error, at the same year, day and hour of the page: how far each body moves');
console.log('against the horizon, in arcminutes (mean over the year, and the most), over 365 days x 8 hours.\n');
for (const y of [1800, 1628, 1500]) {
  P.setClock(1); P.SK.year = NaN; P.skyYear(y); const dT = P.skDeltaT(P.SK.eq), k = 1 + SIGMA[y] / dT;
  const sum = new Float64Array(8), most = new Float64Array(8); let n = 0, disc = 0;
  for (let d = 0; d < 365; d++) for (let h = 1.5; h < 24; h += 3) {
    set(1, y, d, h); const a = dirs(), S1 = Array.from(P.SKS), t1 = P.SK.jd; disc += 2 * P.SKD[1] ** -1 * 1737.4 / 149597870.7 / DEG * 60;
    set(k, y, d, h); const b = dirs(), S2 = P.SKS;
    for (let i = 0; i < 7; i++) { const s = sep(a[i], b[i]) / DEG * 60; sum[i] += s; most[i] = max(most[i], s); }
    let tr = 0; for (let i = 0; i < 9; i++) tr += S1[i] * S2[i]; const st = acos(min(1, (tr - 1) / 2)) / DEG * 60; sum[7] += st; most[7] = max(most[7], st);
    n++;
  }
  disc /= n;
  console.log(`${y} BCE: the clock error ${dT.toFixed(0)} s, one standard error ${SIGMA[y]} s`);
  [...NAMES, 'the stars'].forEach((nm, i) => console.log(`  ${nm.padEnd(10)} mean ${(sum[i] / n).toFixed(2).padStart(6)}'   most ${most[i].toFixed(2).padStart(6)}'${i === 1 ? `   (${(sum[i] / n / disc).toFixed(2)} of its own disc of ${disc.toFixed(1)}'; two standard errors ${(2 * sum[i] / n).toFixed(1)}')` : ''}`));
}
P.setClock(1);
