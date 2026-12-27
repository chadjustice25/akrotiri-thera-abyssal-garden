#!/usr/bin/env node
// ============================================================================
// The fit: JPL's DE441 ephemeris, 1850 to 1450 BCE, as series small enough to carry in the page (work order 011)
// ============================================================================
//   node tools/sky/fetch.mjs fit      first: the positions, from JPL Horizons into tools/sky/cache/
//   node tools/sky/fit.mjs            writes source/src/sky-model.js (the same file on every run from the same cache)
//
// What is fitted, and how (docs/sky/README.md §2):
// - The sun about the Earth and Mercury, Venus, Mars, Jupiter and Saturn about the sun: an ellipse whose six elements
//   drift evenly with time, the form of Standish & Williams's approximate positions, fitted here by least squares to
//   DE441 in the ecliptic of J2000; then a series of periodic terms for what the ellipse leaves, each term's argument a
//   whole-number mix of the planets' mean longitudes (and, for the sun, of the moon's arguments, since the Earth circles
//   the centre of mass it shares with the moon).
// - The moon about the Earth: series alone, in the mean ecliptic and equinox of the date, in the moon's four arguments
//   (its elongation D, the sun's anomaly, its own anomaly and its distance from its node F). The arguments start from
//   the IAU 1980 expressions (ERFA's nut80.c) and are then fitted too, since those were made for the present.
// - Terms are chosen by size, largest first, from a list of candidate arguments, and all amplitudes are solved together.
// Nothing from DE441 is carried but these fitted numbers. The error is measured by tools/sky/check.mjs at instants and
// hours this fit never sampled.
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { page, lsqRows, fitData, lcg, T0, SRC, ASEC } from './lib.mjs';

const { cos, sin, atan2, hypot, PI, sqrt, asin, abs, round, floor, max, min } = Math, TAU = 2 * PI;
const NAMES = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'], ARGOF = [2, -1, 0, 1, 3, 4, 5, 6, 7]; // a body's mean longitude among the arguments
const model = { t0: T0, arg: Array.from({ length: 13 }, () => [0, 0, 0, 0]), kep: Array(9).fill(null), ser: Array.from({ length: 9 }, () => [[], [], []]) };
const P = page({ model }), se0 = sin(P.EPS0), ce0 = cos(P.EPS0), o3 = new Float64Array(3), wrap = (a) => a - TAU * round(a / TAU);
const QUICK = process.argv.includes('--quick'), t00 = Date.now(), log = (s) => console.log(`[${((Date.now() - t00) / 1000).toFixed(0).padStart(4)} s] ${s}`);
const stat = (a, k = 1) => { let m = 0, s = 0; for (const v of a) { m = max(m, abs(v)); s += v * v; } return `${(sqrt(s / a.length) * k).toFixed(2)} rms, ${(m * k).toFixed(2)} worst`; };

// ---- the data -------------------------------------------------------------------------------------------------------
async function load(name) {
  const d = await fitData(name), n = d.length, D = { n, T: new Float64Array(n), lon: new Float64Array(n), lat: new Float64Array(n), r: new Float64Array(n), raw: d };
  for (let i = 0; i < n; i++) {
    const [jd, x, y, z] = d[i]; let X = x, Y = y * ce0 + z * se0, Z = -y * se0 + z * ce0; // the ICRF's equator to the ecliptic of J2000
    if (name === 'moon') { const eps = P.skPrec((jd - 2451545) / 36525), p = P.SKP, a = p[0] * x + p[1] * y + p[2] * z, b = p[3] * x + p[4] * y + p[5] * z, c = p[6] * x + p[7] * y + p[8] * z; X = a; Y = b * cos(eps) + c * sin(eps); Z = -b * sin(eps) + c * cos(eps); } // to the mean ecliptic of the date
    D.T[i] = (jd - T0) / 36525; D.r[i] = hypot(X, Y, Z); D.lon[i] = atan2(Y, X); D.lat[i] = asin(Z / D.r[i]);
  }
  return D;
}
// the elements of the ellipse a body is on at one instant, from its place and its speed (only to start the fit from)
function osculating(row) {
  const mu = 0.01720209895 ** 2, [, x, y0, z0, vx, vy0, vz0] = row, y = y0 * ce0 + z0 * se0, z = -y0 * se0 + z0 * ce0, vy = vy0 * ce0 + vz0 * se0, vz = -vy0 * se0 + vz0 * ce0;
  const r = hypot(x, y, z), v2 = vx * vx + vy * vy + vz * vz, hx = y * vz - z * vy, hy = z * vx - x * vz, hz = x * vy - y * vx, h = hypot(hx, hy, hz);
  const a = 1 / (2 / r - v2 / mu), ex = (vy * hz - vz * hy) / mu - x / r, ey = (vz * hx - vx * hz) / mu - y / r, ez = (vx * hy - vy * hx) / mu - z / r, e = hypot(ex, ey, ez);
  const inc = Math.acos(hz / h), O = atan2(hx, -hy), nx = cos(O), ny = sin(O); // the node's direction
  const w = atan2((ez / sin(inc)), ex * nx + ey * ny) + O;                     // the perihelion's longitude
  const cosE = (1 - r / a) / e, sinE = (x * vx + y * vy + z * vz) / (e * sqrt(mu * a)), E = atan2(sinE, cosE);
  return [a, e, inc, E - e * sinE + w, w, O, sqrt(mu / a ** 3) * 36525];
}
function fitKepler(b, D) {
  const n = D.n, m = 300, st = floor(n / m), X = [], Y = [];
  let prev = null;
  for (let i = 0; i < n; i += st) { const el = osculating(D.raw[i]); if (prev) { const dt = D.T[i] - prev.T; el[3] = prev.el[3] + el[6] * dt + wrap(el[3] - prev.el[3] - el[6] * dt); el[4] = prev.el[4] + wrap(el[4] - prev.el[4]); el[5] = prev.el[5] + wrap(el[5] - prev.el[5]); } prev = { T: D.T[i], el }; X.push(D.T[i]); Y.push(el); }
  const line = (j) => lsqRows(X.length, 2, (i, row) => { row[0] = 1; row[1] = X[i]; return Y[i][j]; });
  const [a, e, inc, L, w, O] = [0, 1, 2, 3, 4, 5].map(line), p = [a[0], a[1], e[0], e[1], inc[0], inc[1], L[0], L[1], 0, w[0], w[1], O[0], O[1]];
  model.kep[b] = p;
  const res = new Float64Array(3 * n), eval_ = (out) => { for (let i = 0; i < n; i++) { P.skBody(b, D.T[i], o3); const r = hypot(o3[0], o3[1], o3[2]), lat = asin(o3[2] / r); out[3 * i] = wrap(D.lon[i] - atan2(o3[1], o3[0])) * cos(lat); out[3 * i + 1] = D.lat[i] - lat; out[3 * i + 2] = (D.r[i] - r) / r; } };
  const J = p.map(() => new Float64Array(3 * n)), hs = [1e-7, 1e-7, 1e-8, 1e-8, 1e-7, 1e-7, 1e-7, 1e-7, 1e-7, 1e-6, 1e-6, 1e-5, 1e-5];
  for (let it = 0; it < 6; it++) {
    eval_(res);
    for (let k = 0; k < 13; k++) { p[k] += hs[k]; eval_(J[k]); p[k] -= hs[k]; for (let i = 0; i < 3 * n; i++) J[k][i] = (J[k][i] - res[i]) / hs[k]; }
    const x = lsqRows(3 * n, 13, (i, row) => { for (let k = 0; k < 13; k++) row[k] = -J[k][i]; return res[i]; });
    for (let k = 0; k < 13; k++) p[k] += x[k];
  }
  eval_(res);
  return stat(res, 1 / ASEC);
}

// ---- series ---------------------------------------------------------------------------------------------------------
// every whole-number mix of some arguments within the ranges given, each once (a term and its negative are one term)
function combos(args, ranges, out = [], seen = new Set()) {
  const k = args.map(() => 0);
  const rec = (i) => {
    if (i === args.length) { const f = k.find((v) => v !== 0); if (f === undefined || f < 0) return; const t = args.map((a, j) => [a, k[j]]).filter((q) => q[1] !== 0), key = t.join(';'); if (!seen.has(key)) { seen.add(key); out.push(t); } return; }
    for (let v = ranges[i][0]; v <= ranges[i][1]; v++) { k[i] = v; rec(i + 1); }
  };
  rec(0);
  return out;
}
const rateOf = (k) => k.reduce((s, [a, m]) => s + m * model.arg[a][1], 0);
// the arguments' values at every sample
function phiOf(T) { const out = model.arg.map(() => new Float64Array(T.length)); for (let a = 0; a < model.arg.length; a++) { const c = model.arg[a], f = out[a]; for (let i = 0; i < T.length; i++) f[i] = c[0] + (c[1] + (c[2] + c[3] * T[i]) * T[i]) * T[i]; } return out; }
const theta = (k, phi, i) => { let s = 0; for (let j = 0; j < k.length; j++) s += k[j][1] * phi[k[j][0]][i]; return s; };
// Solve the amplitudes of the terms in `terms` (and `poly` powers of T) against y; returns the solution and fills res
function solve(T, y, phi, terms, poly, res, stride = 1) {
  const m = poly + 2 * terms.length, n = T.length;
  const x = lsqRows(n, m, (i, row) => { let u = 1; for (let p = 0; p < poly; p++) { row[p] = u; u *= T[i]; } for (let t = 0; t < terms.length; t++) { const th = theta(terms[t].k, phi, i); row[poly + 2 * t] = sin(th); row[poly + 2 * t + 1] = cos(th); } return y[i]; }, stride);
  for (let t = 0; t < terms.length; t++) { terms[t].S = x[poly + 2 * t]; terms[t].C = x[poly + 2 * t + 1]; }
  for (let i = 0; i < n; i++) { let s = 0, u = 1; for (let p = 0; p < poly; p++) { s += x[p] * u; u *= T[i]; } for (let t = 0; t < terms.length; t++) { const th = theta(terms[t].k, phi, i); s += terms[t].S * sin(th) + terms[t].C * cos(th); } res[i] = y[i] - s; }
  return x;
}
// Add terms, largest first, until the worst of what is left is under `target` or there are `cap` terms
function grow(S, cands, { cap, target, floorAmp, stride = 1, label }) {
  const { T, y, phi, terms, poly, res } = S, n = T.length, rnd = lcg(11), sub = Array.from({ length: min(n, 6000) }, () => floor(rnd() * n)), used = new Set(terms.map((t) => t.k.join(';')));
  const tooClose = (r, list) => list.some((q) => abs(q - r) < 0.4);
  for (;;) {
    let worst = 0; for (let i = 0; i < n; i++) worst = max(worst, abs(res[i]));
    if (worst < target || terms.length >= cap) break;
    const sc = [];
    for (const k of cands) { if (used.has(k.join(';'))) continue; let a = 0, b = 0; for (const i of sub) { const th = theta(k, phi, i); a += res[i] * sin(th); b += res[i] * cos(th); } sc.push([hypot(a, b) * 2 / sub.length, k]); }
    sc.sort((p, q) => q[0] - p[0]);
    const rates = terms.map((t) => rateOf(t.k)), add = [];
    for (const [amp, k] of sc) { if (add.length >= 6 || amp < floorAmp || amp < sc[0][0] * 0.3) break; const r = rateOf(k); if (abs(r) < 0.4 || tooClose(r, rates)) continue; rates.push(r); add.push(k); }
    if (!add.length) break;
    for (const k of add) { terms.push({ k, S: 0, C: 0 }); used.add(k.join(';')); }
    S.x = solve(T, y, phi, terms, poly, res, stride);
  }
  S.x = solve(T, y, phi, terms, poly, res, 1);
  if (label) log(`${label}: ${terms.length} terms, left ${stat(res, S.unit)}`);
}
const flat = (terms, dec) => terms.flatMap((t) => [t.k.length, ...t.k.flat(), +t.S.toFixed(dec), +t.C.toFixed(dec)]);

// ---- 1. the ellipses ------------------------------------------------------------------------------------------------
const data = {};
for (const b of [0, 2, 3, 4, 5, 6, 7, 8]) { data[b] = await load(NAMES[b]); const s = fitKepler(b, data[b]); const k = model.kep[b]; model.arg[ARGOF[b]] = [k[6] - (b === 0 ? PI : 0), k[7], k[8], 0]; log(`${NAMES[b].padEnd(8)} the ellipse alone leaves ${s} arcseconds (along the path, across it and in distance, as angles)`); }

// ---- 2. the moon ----------------------------------------------------------------------------------------------------
{
  const D = data[1] = await load('moon'), n = D.n, tj0 = (T0 - 2451545) / 36525;
  // the IAU 1980 arguments (ERFA's nut80.c), in arcseconds and whole turns per century from J2000, moved to this fit's epoch
  const iau = { 8: [1072261.307, 1105601.328, -6.891, 0.019, 1236], 9: [1287099.804, 1292581.224, -0.577, -0.012, 99], 10: [485866.733, 715922.633, 31.310, 0.064, 1325], 11: [335778.877, 295263.137, -13.257, 0.011, 1342], om: [450160.280, -482890.539, 7.455, 0.008, -5] };
  const at = (c, T) => { const t = tj0 + T; return (c[0] + (c[1] + (c[2] + c[3] * t) * t) * t) * ASEC + c[4] * t * TAU; }, cubic = (f) => Array.from(lsqRows(4, 4, (i, row) => { const T = i - 1.5; row[0] = 1; row[1] = T; row[2] = T * T; row[3] = T ** 3; return f(T); }));
  for (const a of [8, 9, 10, 11]) model.arg[a] = cubic((T) => at(iau[a], T));
  model.arg[12] = cubic((T) => at(iau[11], T) + at(iau.om, T));
  const cands = combos([8, 9, 10, 11], [[0, 6], [-2, 2], [-4, 4], [-4, 4]]);
  const mk = (unit) => ({ T: D.T, y: new Float64Array(n), phi: null, terms: [], poly: 0, res: new Float64Array(n), unit });
  const L = mk(1 / ASEC), B = mk(1 / ASEC), R = mk(1 / ASEC / 0.00257); L.poly = 4; B.poly = 1; R.poly = 1; B.y = D.lat; R.y = D.r;
  const refresh = () => { const phi = phiOf(D.T); L.phi = B.phi = R.phi = phi; for (let i = 0; i < n; i++) L.y[i] = wrap(D.lon[i] - phi[12][i]); for (const S of [L, B, R]) S.x = solve(S.T, S.y, S.phi, S.terms, S.poly, S.res, 4); for (let p = 0; p < 4; p++) model.arg[12][p] += L.x[p]; };
  // move the four arguments so that all three series fit better: one step of Gauss and Newton's method
  const argStep = () => {
    const g = new Float64Array(4), st = 5, x = lsqRows(3 * n, 16, (i3, row) => {
      const i = floor(i3 / 3), S = [L, B, R][i3 % 3], sc = i3 % 3 === 2 ? 1 / 0.00257 : 1; g.fill(0);
      for (const t of S.terms) { const th = theta(t.k, S.phi, i), d = t.S * cos(th) - t.C * sin(th); for (const [a, m] of t.k) g[a - 8] += m * d; }
      for (let a = 0; a < 4; a++) { let u = sc; for (let p = 0; p < 4; p++) { row[a * 4 + p] = g[a] * u; u *= D.T[i]; } }
      return S.res[i] * sc;
    }, st);
    for (let a = 0; a < 4; a++) for (let p = 0; p < 4; p++) model.arg[8 + a][p] += x[a * 4 + p];
    return max(...x.map(abs));
  };
  refresh();
  const plan = QUICK ? [[12, 12, 8]] : [[14, 10, 8], [40, 30, 25], [90, 60, 50], [170, 110, 90], [260, 150, 120]];
  for (const [cl, cb, cr] of plan) {
    grow(L, cands, { cap: cl, target: 4 * ASEC, floorAmp: 0.4 * ASEC, stride: 4 }); grow(B, cands, { cap: cb, target: 4 * ASEC, floorAmp: 0.4 * ASEC, stride: 4 }); grow(R, cands, { cap: cr, target: 4 * ASEC * 0.00257, floorAmp: 0.4 * ASEC * 0.00257, stride: 4 });
    for (let it = 0; it < 3; it++) { const step = argStep(); refresh(); if (step < 1e-9) break; }
    log(`moon     ${L.terms.length}+${B.terms.length}+${R.terms.length} terms: longitude ${stat(L.res, 1 / ASEC)}, latitude ${stat(B.res, 1 / ASEC)}, distance ${stat(R.res, R.unit)} arcseconds`);
  }
  // the planets' pull on the moon: the same search again, with Venus's, the Earth's, Mars's and Jupiter's mean longitudes mixed in
  if (!QUICK) {
    const more = cands.slice(), seen = new Set(cands.map((k) => k.join(';')));
    combos([1, 2, 10], [[-20, 20], [-20, 20], [-1, 1]], more, seen); combos([1, 2, 8], [[-8, 8], [-8, 8], [-2, 2]], more, seen); combos([1, 2, 8, 10], [[-4, 4], [-4, 4], [-2, 2], [-1, 1]], more, seen);
    combos([2, 4, 10], [[-6, 6], [-6, 6], [-1, 1]], more, seen); combos([2, 4, 8], [[-4, 4], [-4, 4], [-2, 2]], more, seen); combos([2, 3, 10], [[-8, 8], [-8, 8], [-1, 1]], more, seen); combos([2, 3, 8], [[-4, 4], [-4, 4], [-2, 2]], more, seen);
    combos([1, 2, 11], [[-6, 6], [-6, 6], [-1, 1]], more, seen); combos([2, 4, 11], [[-4, 4], [-4, 4], [-1, 1]], more, seen);
    grow(L, more, { cap: 330, target: 3 * ASEC, floorAmp: 0.3 * ASEC, stride: 4 }); grow(B, more, { cap: 200, target: 3 * ASEC, floorAmp: 0.3 * ASEC, stride: 4 }); grow(R, more, { cap: 160, target: 3 * ASEC * 0.00257, floorAmp: 0.3 * ASEC * 0.00257, stride: 4 });
    for (let it = 0; it < 2; it++) { const step = argStep(); refresh(); if (step < 1e-9) break; }
    log(`moon     with the planets' terms, ${L.terms.length}+${B.terms.length}+${R.terms.length} terms: longitude ${stat(L.res, 1 / ASEC)}, latitude ${stat(B.res, 1 / ASEC)}, distance ${stat(R.res, R.unit)} arcseconds`);
  }
  for (const S of [L, B, R]) S.x = solve(S.T, S.y, S.phi, S.terms, S.poly, S.res, 1);
  for (let p = 0; p < 4; p++) model.arg[12][p] += L.x[p];
  model.ser[1] = [flat(L.terms, 11), [0, 0, +B.x[0].toFixed(11), ...flat(B.terms, 11)], [0, 0, +R.x[0].toFixed(13), ...flat(R.terms, 13)]];
  data.moonFit = { L, B, R };
}

// ---- 3. what the ellipses leave: the sun and the five planets -------------------------------------------------------
for (const b of [0, 2, 3, 4, 5, 6]) {
  const D = data[b], n = D.n, own = ARGOF[b], others = [0, 1, 2, 3, 4, 5, 6, 7].filter((a) => a !== own), cands = [], seen = new Set();
  for (const q of others) combos([own, q], [[-8, 8], [-8, 8]], cands, seen);
  if (b >= 5) { combos([3, 4, 5], [[-3, 3], [-6, 6], [-6, 6]], cands, seen); combos([4, 5, 6], [[-6, 6], [-6, 6], [-4, 4]], cands, seen); combos([4, 5, 7], [[-4, 4], [-4, 4], [-3, 3]], cands, seen); }
  if (b === 0) combos([8, 9, 10, 11], [[0, 2], [-1, 1], [-1, 1], [-1, 1]], cands, seen);
  for (let round_ = 0; round_ < 2; round_++) {
    // what the ellipse leaves, in longitude, latitude and distance
    const phi = phiOf(D.T), mk = (unit) => ({ T: D.T, y: new Float64Array(n), phi, terms: round_ ? data[b].S[mk.i++].terms : [], poly: 0, res: new Float64Array(n), unit }); mk.i = 0;
    const L = mk(1 / ASEC), B = mk(1 / ASEC), R = mk(1 / ASEC); model.ser[b] = [[], [], []];
    let rbar = 0;
    for (let i = 0; i < n; i++) { P.skBody(b, D.T[i], o3); const r = hypot(o3[0], o3[1], o3[2]); L.y[i] = wrap(D.lon[i] - atan2(o3[1], o3[0])); B.y[i] = D.lat[i] - asin(o3[2] / r); R.y[i] = D.r[i] - r; rbar += r / n; }
    R.unit = 1 / ASEC / rbar;
    const tol = (b === 0 ? 0.5 : 2) * ASEC, opt = (S, k) => ({ cap: QUICK ? 6 : 60, target: tol * k, floorAmp: tol * k / 5 });
    for (const S of [L, B, R]) { S.res.set(S.y); if (round_) solve(S.T, S.y, S.phi, S.terms, 0, S.res, 1); grow(S, cands, opt(S, S === R ? rbar : 1)); }
    data[b].S = [L, B, R];
    model.ser[b] = [flat(L.terms, 11), flat(B.terms, 11), flat(R.terms, 11)];
    if (round_ === 0) {
      // fit the ellipse again to the positions with the series taken off, so that the two share the slow part cleanly
      const save = { lon: D.lon, lat: D.lat, r: D.r }, phi2 = phi, ev = (S, i) => { let s = 0; for (const t of S.terms) { const th = theta(t.k, phi2, i); s += t.S * sin(th) + t.C * cos(th); } return s; };
      D.lon = Float64Array.from(save.lon, (v, i) => v - ev(L, i)); D.lat = Float64Array.from(save.lat, (v, i) => v - ev(B, i)); D.r = Float64Array.from(save.r, (v, i) => v - ev(R, i));
      model.ser[b] = [[], [], []]; fitKepler(b, D); Object.assign(D, save);
      const k = model.kep[b]; model.arg[ARGOF[b]] = [k[6] - (b === 0 ? PI : 0), k[7], k[8], 0];
    } else log(`${NAMES[b].padEnd(8)} ${L.terms.length}+${B.terms.length}+${R.terms.length} terms: longitude ${stat(L.res, 1 / ASEC)}, latitude ${stat(B.res, 1 / ASEC)}, distance ${stat(R.res, R.unit)} arcseconds`);
  }
}

// ---- 4. write the module --------------------------------------------------------------------------------------------
const r = (a, decs) => a.map((v, i) => +v.toFixed(Array.isArray(decs) ? decs[i] : decs));
const out = { t0: T0, arg: model.arg.map((c) => r(c, [10, 10, 11, 12])), kep: model.kep.slice(0, 7).map((k) => k && r(k, 12)), ser: model.ser.slice(0, 7) };
const counts = out.ser.map((s) => s.map((a) => { let c = 0; for (let p = 0; p < a.length; c++) p += 3 + 2 * a[p]; return c; }).join('+')).join(', ');
const text = `// ============================================================================
// THE SKY'S MODEL: written by tools/sky/fit.mjs. Do not edit by hand.
// ============================================================================
// Series fitted to NASA's JPL DE441 ephemeris (asked of JPL Horizons) for 1850 to 1450 BCE. t0: the Julian date of TT that
// time is counted from, in centuries. arg: the arguments, each a cubic in that time, in radians (the mean longitudes of
// Mercury, Venus, the Earth, Mars, Jupiter, Saturn, Uranus and Neptune; the moon's elongation, the sun's anomaly, the
// moon's anomaly, its distance from its node and its mean longitude). kep: for the sun about the Earth and for Mercury,
// Venus, Mars, Jupiter and Saturn about the sun, an ellipse's elements and their drift a century (au and radians, in the
// ecliptic of J2000). ser: for each body the terms of its longitude, latitude and distance (sky.js, skSer).
// Terms, as longitude+latitude+distance for the sun, the moon, Mercury, Venus, Mars, Jupiter, Saturn: ${counts}.
const SKM = ${JSON.stringify(out)};
`;
if (!QUICK) writeFileSync(path.join(SRC, 'sky-model.js'), text);
log(`${QUICK ? 'quick run: nothing written' : 'wrote source/src/sky-model.js'}, ${text.length} bytes; terms ${counts}`);
