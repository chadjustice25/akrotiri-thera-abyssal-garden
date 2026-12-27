// ============================================================================
// THE SKY: where the sun, the moon, the planets and the stars stand (work order 011; docs/sky/README.md)
// ============================================================================
// A model, not an observation. The sun, the moon and the five planets come from series fitted to NASA's JPL DE441
// ephemeris for 1850 to 1450 BCE (tools/sky/fit.mjs writes them into sky-model.js; tools/sky/check.mjs measures them
// against answers from JPL Horizons). The sky of the date is reached by the long-term precession of Vondrák, Capitaine
// and Wallace (2011), with the numbers of ERFA's code of it (Copyright (C) 2013-2023, NumFOCUS Foundation; derived, with
// permission, from the SOFA library; its terms are in docs/sky/ERFA-LICENSE.txt and at the head of the page). The observer stands at the centre of the town's plan.
//
// The page's hour is local solar time: the sun is due south at 12. So the turn of the Earth is not taken from a clock
// but from the sun itself: the local sidereal time is the sun's right ascension plus the hour's angle. The clock error
// (ΔT) is needed only to say which instant an hour of a date is, and so how far the moon, the planets and the sun have
// gone along their paths by then. Nothing here allocates: every function fills arrays made once, below.
const SK_LON = 25.40345 * PI / 180, SK_LAT = 36.35170 * PI / 180, SK_H = 0.02; // the town's centre; km above the ellipsoid
const SK_AS = PI / 648000, SK_EPS0 = 84381.406 * SK_AS, SK_AU = 149597870.7, SK_LT = 499.004783836 / 86400 / 36525; // light's time over one au, in centuries
const SK_Y0 = 1800, SK_Y1 = 1500; // the years BCE the model is fitted and checked for; a year outside them is held at the nearer end
// the fundamental arguments of the series, by their place in SKM.arg: the mean longitudes of Mercury to Neptune (0-7),
// then the moon's: its elongation from the sun D, the sun's anomaly, the moon's anomaly, its distance from its node F,
// and its mean longitude
const A_D = 8, A_F = 11, A_LM = 12;

// ---- the calendar: the Julian calendar carried backwards, with astronomical year numbers (1628 BCE is -1627) --------
function skJd(y, m, d) { if (m < 3) { y--; m += 12; } return floor(365.25 * (y + 4716)) + floor(30.6001 * (m + 1)) + d - 1524.5; }
function skCal(jd, o) { // o: year, month, day with its fraction
  const z = floor(jd + 0.5), b = z + 1524, c = floor((b - 122.1) / 365.25), dd = floor(365.25 * c), e = floor((b - dd) / 30.6001);
  o[2] = b - dd - floor(30.6001 * e) + (jd + 0.5 - z); o[1] = e < 14 ? e - 1 : e - 13; o[0] = o[1] > 2 ? c - 4716 : c - 4715;
}
// The clock error ΔT = TT - UT in seconds: the curve JPL Horizons itself uses for these years, read from its answers
// (docs/sky/README.md §5), so that the page and its reference keep one clock. One standard error is about 2,300 s.
let SK_CLOCK = 1; // the check sets this to 0 to show that it notices a clock error left out
function skDeltaT(jd) { const u = ((jd - 2451545) / 365.25 + 2000 - 1825.44) / 100; return SK_CLOCK * (65.8 + 31.4576 * u * u); }

// ---- precession (Vondrák, Capitaine & Wallace 2011, as in ERFA's ltpecl.c, ltpequ.c and ltp.c) ----------------------
// each row: a period in centuries, then the cosine and sine amplitudes of the two coordinates of a pole, in arcseconds
const LTP_E = [708.15, -5486.751211, -684.66156, 667.66673, -5523.863691, 2309, -17.127623, 2446.28388, -2354.886252, -549.74745, 1620, -617.517403, 399.671049, -428.152441, -310.998056, 492.2, 413.44294, -356.652376, 376.202861, 421.535876, 1183, 78.614193, -186.387003, 184.778874, -36.776172, 622, -180.732815, -316.80007, 335.321713, -145.278396, 882, -87.676083, 198.296701, -185.138669, -34.74445, 547, 46.140315, 101.135679, -120.97283, 22.885731];
const LTP_Q = [256.75, -819.940624, 75004.344875, 81491.287984, 1558.515853, 708.15, -8444.676815, 624.033993, 787.163481, 7774.939698, 274.2, 2600.009459, 1251.136893, 1251.296102, -2219.534038, 241.45, 2755.17563, -1102.212834, -1257.950837, -2523.969396, 2309, -167.659835, -2660.66498, -2966.79973, 247.850422, 492.2, 871.855056, 699.291817, 639.744522, -846.485643, 396.1, 44.769698, 153.16722, 131.600209, -1393.124055, 288.9, -512.313065, -950.865637, -445.040117, 368.526116, 231.1, -819.415595, 499.754645, 584.522874, 749.045012, 1610, -538.071099, -145.18821, -89.756563, 444.704518, 620, -189.793622, 558.116553, 524.42963, 235.934465, 157.87, -402.922932, -23.923029, -13.549067, 374.049623, 220.3, 179.516345, -165.405086, -210.157124, -171.33018, 1200, -9.814756, 9.344131, -44.919798, -22.899655];
const LTP_EP = [5851.607687, -0.1189, -0.00028913, 1.01e-7, -1600.8863, 1.1689818, -2e-7, -4.37e-7], LTP_QP = [5453.282155, 0.4252841, -0.00037173, -1.52e-7, -73750.93035, -0.7675452, -0.00018725, 2.31e-7];
const SKP = new Float64Array(9), SKE = new Float64Array(3); // the turn from the equator of J2000 to the mean equator and equinox of the date; the pole of the ecliptic of the date
function skPrec(t) { // t: centuries of TT from J2000. Fills SKP and SKE and returns the mean obliquity of the date
  let p = 0, q = 0, x = 0, y = 0, u = 1; const w = TAU * t;
  for (let i = 0; i < 40; i += 5) { const a = w / LTP_E[i], s = sin(a), c = cos(a); p += c * LTP_E[i + 1] + s * LTP_E[i + 3]; q += c * LTP_E[i + 2] + s * LTP_E[i + 4]; }
  for (let i = 0; i < 70; i += 5) { const a = w / LTP_Q[i], s = sin(a), c = cos(a); x += c * LTP_Q[i + 1] + s * LTP_Q[i + 3]; y += c * LTP_Q[i + 2] + s * LTP_Q[i + 4]; }
  for (let i = 0; i < 4; i++) { p += LTP_EP[i] * u; q += LTP_EP[4 + i] * u; x += LTP_QP[i] * u; y += LTP_QP[4 + i] * u; u *= t; }
  p *= SK_AS; q *= SK_AS; x *= SK_AS; y *= SK_AS;
  const z = sqrt(max(1 - x * x - y * y, 0)), wq = sqrt(max(1 - p * p - q * q, 0)), s0 = sin(SK_EPS0), c0 = cos(SK_EPS0), ex = p, ey = -q * c0 - wq * s0, ez = -q * s0 + wq * c0;
  let qx = y * ez - z * ey, qy = z * ex - x * ez, qz = x * ey - y * ex; const n = hypot(qx, qy, qz); qx /= n; qy /= n; qz /= n; // the equinox: where the ecliptic climbs through the equator
  SKP[0] = qx; SKP[1] = qy; SKP[2] = qz; SKP[3] = y * qz - z * qy; SKP[4] = z * qx - x * qz; SKP[5] = x * qy - y * qx; SKP[6] = x; SKP[7] = y; SKP[8] = z;
  SKE[0] = ex; SKE[1] = ey; SKE[2] = ez;
  return atan2(n, x * ex + y * ey + z * ez);
}
// 3 x 3 matrices, by rows. skMul: o = a b. skR1, skR3: a turn of the axes about x or z (ERFA's sign)
function skMul(a, b, o) { for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; }
function skR1(f, o) { const s = sin(f), c = cos(f); o[0] = 1; o[1] = o[2] = o[3] = o[6] = 0; o[4] = c; o[5] = s; o[7] = -s; o[8] = c; }
function skR3(f, o) { const s = sin(f), c = cos(f); o[0] = c; o[1] = s; o[3] = -s; o[4] = c; o[2] = o[5] = o[6] = o[7] = 0; o[8] = 1; }
function skApply(m, v, i, o, j) { const x = v[i], y = v[i + 1], z = v[i + 2]; o[j] = m[0] * x + m[1] * y + m[2] * z; o[j + 1] = m[3] * x + m[4] * y + m[5] * z; o[j + 2] = m[6] * x + m[7] * y + m[8] * z; }

// ---- the series ------------------------------------------------------------------------------------------------------
const SKA = new Float64Array(64); // the fundamental arguments at the instant, in radians
function skArgs(T) { const a = SKM.arg; for (let i = 0; i < a.length; i++) { const c = a[i]; SKA[i] = c[0] + (c[1] + (c[2] + c[3] * T) * T) * T; } }
// a list of terms, each: how many arguments it has, then (argument, multiplier) for each, then its sine and cosine amplitudes
function skSer(a) { let s = 0; for (let p = 0; p < a.length;) { const n = a[p++]; let th = 0; for (let j = 0; j < n; j++, p += 2) th += SKA[a[p]] * a[p + 1]; s += a[p] * sin(th) + a[p + 1] * cos(th); p += 2; } return s; }
// A body's geometric place at T (centuries of TT from SKM.t0), in au. 0 the sun about the Earth, 2 to 6 Mercury, Venus,
// Mars, Jupiter and Saturn about the sun: an ellipse whose elements drift evenly (the form of Standish & Williams),
// plus the series, in the ecliptic of J2000. 1 the moon about the Earth: series alone, in the mean ecliptic of the date.
function skBody(b, T, o) {
  skArgs(T);
  let lon = SKA[A_LM], lat = 0, r = 0;
  if (b !== 1) {
    const k = SKM.kep[b], a = k[0] + k[1] * T, e = k[2] + k[3] * T, inc = k[4] + k[5] * T, w = k[9] + k[10] * T, O = k[11] + k[12] * T, M = (k[6] + (k[7] + k[8] * T) * T - w) % TAU;
    let E = M + e * sin(M); for (let i = 0; i < 7; i++) E -= (E - e * sin(E) - M) / (1 - e * cos(E));
    const xv = a * (cos(E) - e), yv = a * sqrt(1 - e * e) * sin(E), u = atan2(yv, xv) + w - O, su = sin(u);
    r = hypot(xv, yv); lon = O + atan2(su * cos(inc), cos(u)); lat = asin(su * sin(inc));
  }
  const s = SKM.ser[b]; lon += skSer(s[0]); lat += skSer(s[1]); r += skSer(s[2]);
  const cb = cos(lat); o[0] = r * cb * cos(lon); o[1] = r * cb * sin(lon); o[2] = r * sin(lat);
}

// ---- the instant -----------------------------------------------------------------------------------------------------
// SKEQ: each body's apparent place from the Earth's centre on the true equator and equinox of the date, in au (7 x 3).
// SKW: its direction in the world's frame (x east, y up, z south) as seen from the town, lifted by the air. SKALT, SKAZ:
// its height and its compass direction (from north through east), in radians, as drawn. SKD: its distance from the town.
const SKEQ = new Float64Array(21), SKW = new Float64Array(21), SKALT = new Float64Array(7), SKAZ = new Float64Array(7), SKD = new Float64Array(7), SKR = new Float64Array(7), SKGEO = new Float64Array(7); // SKGEO: the height without the air
const SKNP = new Float64Array(9), SKS = new Float64Array(9); // the equator of J2000 to the true equator of the date; the same to the world's frame at the instant (for the stars)
const skA = new Float64Array(9), skB = new Float64Array(9), skC = new Float64Array(9), skV = new Float64Array(3), skU = new Float64Array(3), skX = new Float64Array(3);
const SK = { jd: 0, eps: 0, dpsi: 0, lst: 0, year: 0, eq: 0, mid: 0, held: 0, elong: 0, lit: 0, age: 0, wax: 1, ph: 0, y: NaN, d: NaN, h: NaN };
// Everything about an instant that does not depend on the turn of the Earth. jd: a Julian date of TT. upTo: the last
// body wanted (0 the sun alone, 1 the sun and the moon, 6 all).
function skyBodies(jd, upTo) {
  const T = (jd - SKM.t0) / 36525, eps = skPrec((jd - 2451545) / 36525);
  skArgs(T);
  // nutation: the four largest terms of the IAU 1980 series (ERFA's nut80.c), from the moon's node and the sun's and the moon's longitudes
  const om = SKA[A_LM] - SKA[A_F], f2 = 2 * (SKA[A_F] + om), d2 = 2 * SKA[A_D];
  const dpsi = (-171996 * sin(om) - 13187 * sin(f2 - d2) - 2274 * sin(f2) + 2062 * sin(2 * om)) * 1e-4 * SK_AS, deps = (92025 * cos(om) + 5736 * cos(f2 - d2) + 977 * cos(f2) - 895 * cos(2 * om)) * 1e-4 * SK_AS;
  SK.jd = jd; SK.eps = eps + deps; SK.dpsi = dpsi;
  skR1(-(eps + deps), skA); skR3(-dpsi, skB); skMul(skA, skB, skC); // skC: the mean ecliptic of the date to the true equator
  skR1(eps, skA); skMul(skC, skA, skB); skMul(skB, SKP, SKNP);        // SKNP: nutation after precession
  skR1(-SK_EPS0, skA); skMul(SKNP, skA, skB);                            // skB: the ecliptic of J2000 to the true equator of the date
  // the sun, where its light left it: that is also the shift of its place by the Earth's own speed (aberration)
  skBody(0, T, skV); const rs = hypot(skV[0], skV[1], skV[2]); skBody(0, T - rs * SK_LT, skV); skApply(skB, skV, 0, SKEQ, 0); SKR[0] = rs;
  if (upTo < 1) return;
  skBody(1, T, skV); skApply(skC, skV, 0, SKEQ, 3);
  for (let b = 2; b <= upTo; b++) {
    skBody(b, T, skU); skBody(0, T, skX);
    const tr = T - hypot(skU[0] + skX[0], skU[1] + skX[1], skU[2] + skX[2]) * SK_LT; // the planet where its light left it, and the Earth then: light's time and aberration together
    skBody(b, tr, skU); skBody(0, tr, skX); SKR[b] = hypot(skU[0], skU[1], skU[2]);
    skU[0] += skX[0]; skU[1] += skX[1]; skU[2] += skX[2]; skApply(skB, skU, 0, SKEQ, b * 3);
  }
}
// The local sidereal time of the instant last given to skyBodies, from a clock: the Earth's rotation angle at UT (ERFA's
// era00.c) and the precession gathered since J2000 (the polynomial of ERFA's gmst06.c, used far outside the years it was
// made for; what that costs is measured in docs/sky/README.md §5). Used to find which instant an hour of a date is.
function skLst() {
  const t = (SK.jd - 2451545) / 36525, du = SK.jd - skDeltaT(SK.jd) / 86400 - 2451545;
  return TAU * ((du % 1) + 0.7790572732640 + 0.00273781191135448 * du) + (0.014506 + (4612.156534 + (1.3915817 + (-0.00000044 + (-0.000029956 - 0.0000000368 * t) * t) * t) * t) * t) * SK_AS + SK.dpsi * cos(SK.eps) + SK_LON;
}
// The air lifts what is near the horizon: Sæmundsson's formula (1986), for a true height h in radians; the lift is
// returned in radians. Below one degree under the horizon the lift is held at its value there.
function skRefr(h) { const d = max(h * 180 / PI, -1); return 1.02 / Math.tan((d + 10.3 / (d + 5.11)) * PI / 180) * PI / 10800; }
// The horizon: every body up to `upTo` as seen from the town when the local sidereal time is lst (radians). lat: the
// observer's latitude (the page always gives SK_LAT; the check gives a wrong one on purpose).
function skyHorizon(lst, upTo, lat) {
  const cl = cos(lst), sl = sin(lst), sp = sin(lat), cp = cos(lat), fl = (1 - 1 / 298.257223563) ** 2, C = 1 / sqrt(cp * cp + fl * sp * sp);
  const ox = (6378.137 * C + SK_H) * cp / SK_AU, oz = (6378.137 * C * fl + SK_H) * sp / SK_AU; // the observer from the Earth's centre (WGS 84)
  SK.lst = lst;
  for (let b = 0; b <= upTo; b++) {
    const x = SKEQ[b * 3] - ox * cl, y = SKEQ[b * 3 + 1] - ox * sl, z = SKEQ[b * 3 + 2] - oz;
    const xm = x * cl + y * sl, e = -x * sl + y * cl, up = xm * cp + z * sp, n = -xm * sp + z * cp, d = hypot(e, up, n), alt = Math.asin(up / d), ra = alt + skRefr(alt), ch = cos(ra) / hypot(e, n);
    SKD[b] = d; SKGEO[b] = alt; SKALT[b] = ra; SKAZ[b] = (atan2(e, n) + TAU) % TAU; SKW[b * 3] = e * ch; SKW[b * 3 + 1] = sin(ra); SKW[b * 3 + 2] = -n * ch;
  }
  skA[0] = -sl; skA[1] = cl; skA[2] = 0; skA[3] = cp * cl; skA[4] = cp * sl; skA[5] = sp; skA[6] = sp * cl; skA[7] = sp * sl; skA[8] = -cp; skMul(skA, SKNP, SKS);
}
const skWrap = (a) => a - TAU * round(a / TAU);
// The year: its spring equinox by the model (the sun's apparent longitude of the date is zero), and the local midnight
// that begins the day the equinox falls in. y: the year BCE as the page counts it, held inside the tested years.
function skyYear(y) {
  const yi = clamp(round(y), SK_Y1, SK_Y0);
  SK.held = yi !== round(y);
  if (yi === SK.year) return;
  let t = skJd(1 - yi, 4, 4.5);
  for (let i = 0; i < 6; i++) { skyBodies(t, 0); t -= skWrap(atan2(SKEQ[1] * cos(SK.eps) + SKEQ[2] * sin(SK.eps), SKEQ[0])) * 365.2422 / TAU; }
  skyBodies(t, 0);
  SK.year = yi; SK.eq = t; SK.mid = t - (((skLst() - atan2(SKEQ[1], SKEQ[0])) / TAU + 0.5) % 1 + 1) % 1;
}
// The instant (a Julian date of TT) of an hour of local solar time on a day counted from the spring equinox. The day may
// be a fraction while the date glides: the instant then moves evenly and the sun stays at its hour.
function skyInstant(y, day, hour) {
  skyYear(y);
  const t = SK.mid + day + hour / 24; skyBodies(t, 0);
  return t - skWrap(skLst() - atan2(SKEQ[1], SKEQ[0]) - (hour - 12) * PI / 12 - TAU * (day % 1)) / TAU;
}
// The day of the page's year that the mark k falls on: 0 the spring equinox, 1 the summer solstice, 2 the autumn equinox,
// 3 the winter solstice: the local day of the instant the sun's apparent longitude of the date is k quarter turns. The
// seasons are not of one length, so the marks are not evenly spaced (in 1628 BCE: 0, 94, 186, 274).
function skySeason(y, k) {
  skyYear(y); let t = SK.eq + k * 91.3;
  for (let i = 0; i < 6; i++) { skyBodies(t, 0); t -= skWrap(atan2(SKEQ[1] * cos(SK.eps) + SKEQ[2] * sin(SK.eps), SKEQ[0]) - k * PI / 2) * 365.2422 / TAU; }
  SK.y = NaN; // the arrays now hold the sun alone
  return floor(t - SK.mid);
}
// How far the moon is ahead of the sun along the ecliptic at a Julian date of TT, in radians (0 at new moon)
function skElong(jd) { skyBodies(jd, 1); const ce = cos(SK.eps), se = sin(SK.eps); return atan2(SKEQ[4] * ce + SKEQ[5] * se, SKEQ[3]) - atan2(SKEQ[1] * ce + SKEQ[2] * se, SKEQ[0]); }
// The whole sky for a year, a day and an hour of the page. Does nothing when none of the three has moved.
function skySet(y, day, hour) {
  if (y === SK.y && day === SK.d && hour === SK.h) return;
  SK.y = y; SK.d = day; SK.h = hour;
  const t = skyInstant(y, day, hour);
  // the moon's age: the time since the new moon before, found on the model
  let e = ((skElong(t) % TAU) + TAU) % TAU, tn = t - e * 29.530589 / TAU;
  for (let i = 0, s = 1; i < 12 && abs(s) > 1e-6; i++) { s = skWrap(skElong(tn)) * 29.530589 / TAU; tn -= s; }
  SK.age = t - tn; SK.wax = e < PI ? 1 : -1; SK.ph = e;
  skyBodies(t, 6); skMags();
  skyHorizon(atan2(SKEQ[1], SKEQ[0]) + (hour - 12) * PI / 12, 6, SK_LAT);
  // the moon's lit share, from the angle between the moon and the sun as the town sees them, without the air
  const cs = sin(SKGEO[0]) * sin(SKGEO[1]) + cos(SKGEO[0]) * cos(SKGEO[1]) * cos(SKAZ[0] - SKAZ[1]);
  SK.elong = acos(clamp(cs, -1, 1)); SK.lit = (1 + cos(atan2(SKD[0] * sin(SK.elong), SKD[1] - SKD[0] * cs))) / 2;
}
// The sun alone, for finding the hour of a named moment: its height as drawn (radians) at an hour of a day; `o` takes its direction
function skySun(y, day, hour, o) {
  skyBodies(skyInstant(y, day, hour), 0);
  skyHorizon(atan2(SKEQ[1], SKEQ[0]) + (hour - 12) * PI / 12, 0, SK_LAT);
  if (o) { o[0] = SKW[0]; o[1] = SKW[1]; o[2] = SKW[2]; }
  SK.y = NaN; // the arrays now hold the sun alone
  return SKALT[0];
}

// ---- the planets' light ------------------------------------------------------------------------------------------------
// Each planet's V magnitude by Mallama and Hilton (2018, "Computing apparent planetary magnitudes for The Astronomical
// Almanac", Astronomy and Computing 25, 10; their equations 2, 3, 4, 6, 8 and 10), from its distance from the sun r and
// from the Earth d (au), the angle a at the planet between the sun and the Earth (degrees) and, for Saturn, the sine sb
// of the tilt of its rings. Mars is given without its turning and its seasons (they are worth 0.11 and 0.15 of a
// magnitude at most, by the same paper), and no dust storm.
function skMag(b, r, d, a, sb) {
  const k = 5 * Math.log10(r * d);
  if (b === 2) return k - 0.613 + a * (6.3280e-2 + a * (-1.6336e-3 + a * (3.3644e-5 + a * (-3.4265e-7 + a * (1.6893e-9 - 3.0334e-12 * a)))));
  if (b === 3) return a <= 163.7 ? k - 4.384 + a * (-1.044e-3 + a * (3.687e-4 + a * (-2.814e-6 + 8.938e-9 * a))) : k + 236.05828 + a * (-2.81914 + 8.39034e-3 * a);
  if (b === 4) return k - 1.601 + a * (0.02267 - 0.0001302 * a);
  if (b === 5) return k - 9.395 + a * (-3.7e-4 + 6.16e-4 * a);
  return k - 8.914 - 1.825 * sb + 0.026 * a - 0.378 * sb * exp(-2.25 * a);
}
// The tilt of Saturn's rings: the pole of Saturn (JPL Horizons' answers for it, 40.589 and 83.537 degrees in the ICRF at
// J2000 and 0.036 and 0.004 degrees less each century, carried back to the date: docs/sky/README.md §8) against the
// directions from Saturn to the Earth and to the sun; the paper's "effective" tilt is the root of the two multiplied
// when they have one sign, and nothing when they have not. s, e: Saturn and the sun from the Earth, in one frame with
// the pole p. Returns the sine of the tilt, held at 27 degrees, where the paper's formula ends.
function skRing(sx, sy, sz, ex, ey, ez, px, py, pz) {
  const ds = hypot(sx, sy, sz), hx = ex - sx, hy = ey - sy, hz = ez - sz, dh = hypot(hx, hy, hz);
  const be = asin(clamp(-(sx * px + sy * py + sz * pz) / ds, -1, 1)), bs = asin(clamp((hx * px + hy * py + hz * pz) / dh, -1, 1));
  return be * bs > 0 ? sin(min(sqrt(be * bs), 0.4712389)) : 0;
}
// The five planets' magnitudes for the instant last given to skyBodies(jd, 6), into SKMAG[2..6]
const SKMAG = new Float64Array(7);
function skMags() {
  const R = hypot(SKEQ[0], SKEQ[1], SKEQ[2]), T = (SK.jd - 2451545) / 36525, pa = (40.589 - 0.036 * T) * PI / 180, pd = (83.537 - 0.004 * T) * PI / 180;
  skV[0] = cos(pd) * cos(pa); skV[1] = cos(pd) * sin(pa); skV[2] = sin(pd); skApply(SKNP, skV, 0, skV, 0); // Saturn's pole in the frame of the date
  for (let b = 2; b < 7; b++) {
    const x = SKEQ[b * 3], y = SKEQ[b * 3 + 1], z = SKEQ[b * 3 + 2], d = hypot(x, y, z), r = SKR[b];
    SKMAG[b] = skMag(b, r, d, acos(clamp((r * r + d * d - R * R) / (2 * r * d), -1, 1)) * 180 / PI, b === 6 ? skRing(x, y, z, SKEQ[0], SKEQ[1], SKEQ[2], skV[0], skV[1], skV[2]) : 0);
  }
}

// ---- the stars (stars-data.js, made by tools/sky/stars.mjs from the Hipparcos Catalogue; docs/sky/README.md §7) --------
// Each star is held as its direction midway through the span (ICRS) and, if it moves enough to matter, the step it
// takes from one end of the span to the other: its own motion through space, worked out by the tool. Here that step is
// followed in a straight line to the instant asked for. Precession, nutation and the Earth's turning are one rotation
// for all the stars together (SKS), applied where they are drawn.
// A star's colour: its colour index B-V is the ratio of its blue light to its green, and the red follows on the same
// slope (Wien's law, for light of 680, 550 and 440 nm, which the page's air is given for). A star of the sun's own
// colour index (SK_BV0) is white, as sunlight is in this page. The colour is drawn at half that strength (liberty S-L7).
const SK_BV0 = 0.65, SK_RED = (1 / 550 - 1 / 680) / (1 / 440 - 1 / 550);
let skSB = null;
function skStarBytes() { if (!skSB) { const s = atob(STARS.d); skSB = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) skSB[i] = s.charCodeAt(i); } return skSB; }
// Fills out from index o with eight numbers for each star no fainter than lim: its direction at the instant jd (ICRS),
// its light (1 for magnitude 0), its colour (red, green, blue; green is 1) and a number of its own from 0 to 1.
// Returns how many stars it wrote. Called when the year changes, not in every frame.
function skyStars(jd, out, o, lim) {
  const b = skStarBytes(), u = (jd - (STARS.jd0 + STARS.jd1) / 2) / (STARS.jd1 - STARS.jd0), vm = lim * 100 + 200, k = SK_AS * 0.1 * u; let p = 0, n = 0;
  for (let i = 0; i < STARS.n; i++) {
    const mv = i < STARS.nm, v = b[p + 6] | b[p + 7] << 8;
    if (v <= vm) {
      const ra = (b[p] | b[p + 1] << 8 | b[p + 2] << 16) * (TAU / 16777216), de = ((b[p + 3] | b[p + 4] << 8 | b[p + 5] << 16) / 16777215 - 0.5) * PI;
      const cr = cos(ra), sr = sin(ra), cd = cos(de), sd = sin(de); let x = cd * cr, y = cd * sr, z = sd;
      if (mv) {
        const kx = ((b[p + 9] | b[p + 10] << 8) << 16 >> 16) * k, ky = ((b[p + 11] | b[p + 12] << 8) << 16 >> 16) * k;
        x += -sr * kx - sd * cr * ky; y += cr * kx - sd * sr * ky; z += cd * ky; const l = hypot(x, y, z); x /= l; y /= l; z /= l;
      }
      const c = b[p + 8] === 255 ? 0 : (b[p + 8] - 25) / 50 - SK_BV0;
      out[o] = x; out[o + 1] = y; out[o + 2] = z; out[o + 3] = 10 ** (-0.004 * (v - 200));
      out[o + 4] = 10 ** (0.2 * SK_RED * c); out[o + 5] = 1; out[o + 6] = 10 ** (-0.2 * c); out[o + 7] = (i * 0.61803398875) % 1;
      o += 8; n++;
    }
    p += mv ? 13 : 9;
  }
  return n;
}
