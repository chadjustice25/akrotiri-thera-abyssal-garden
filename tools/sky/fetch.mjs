#!/usr/bin/env node
// ============================================================================
// What the sky's tools ask NASA's JPL Horizons (work order 011)
// ============================================================================
//   node tools/sky/fetch.mjs fit         positions to fit the model to, into tools/sky/cache/ (ignored by git)
//   node tools/sky/fetch.mjs reference   the answers the check compares with, into tools/sky/reference/ (committed)
//   node tools/sky/fetch.mjs planets     the planets' magnitudes and the geometry behind them, into tools/sky/reference/
// Horizons answers from JPL's DE441 ephemeris. Every answer is kept in the cache under a name made from the question, so
// that a second run asks nothing. The bodies: 10 the Sun, 301 the Moon, 1 2 4 5 6 the barycentres of Mercury, Venus,
// Mars, Jupiter and Saturn (for Mars, Jupiter and Saturn Horizons has the planet's own centre only for the years its
// moons' ephemerides cover; the barycentre is at most a few hundredths of an arcsecond away, seen from the Earth),
// 7 and 8 Uranus and Neptune (used only for the arguments of the terms they cause in Saturn).
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { vectors, horizons, rows, lcg, page, REF, SHOW0, SHOW1, FITSETS, fitData, SITE } from './lib.mjs';

const what = process.argv[2];
if (what === 'fit') {
  for (const name of Object.keys(FITSETS)) { const t = Date.now(), v = await fitData(name); console.log(`${name.padEnd(8)} ${v.length} instants, ${((Date.now() - t) / 1000).toFixed(1)} s`); }
} else if (what === 'reference') {
  mkdirSync(REF, { recursive: true });
  const rnd = lcg(1628), N = 400, tl = Array.from({ length: N }, () => SHOW0 + rnd() * (SHOW1 - SHOW0)).sort((a, b) => a - b);
  // 1. geometric places from the Earth's centre, in the ICRF, at 400 instants of TDB drawn across the years shown
  const geo = { note: 'JPL Horizons, DE441: geometric position from the centre of the Earth in the ICRF, in au, at Julian dates of TDB. Asked ' + new Date().toISOString().slice(0, 10) + ' by tools/sky/fetch.mjs. Bodies 1, 2, 4, 5 and 6 are the barycentres of the planets\' systems.', jd: tl, bodies: {} };
  for (const [name, id] of [['sun', '10'], ['moon', '301'], ['mercury', '1'], ['venus', '2'], ['mars', '4'], ['jupiter', '5'], ['saturn', '6']]) { geo.bodies[name] = (await vectors(id, '500@399', { tlist: tl })).map((r) => r.slice(1)); console.log(`geocentric ${name}: ${geo.bodies[name].length}`); }
  writeFileSync(path.join(REF, 'geocentric.json'), JSON.stringify(geo) + '\n');
  // 2. as seen from Akrotiri: the Moon's geometric place from the site, and Horizons' own clock and horizon at instants of UT
  const tu = Array.from({ length: 120 }, () => SHOW0 + rnd() * (SHOW1 - SHOW0)).sort((a, b) => a - b);
  const site = { note: 'JPL Horizons, DE441, observer at east longitude 25.40345, latitude 36.35170, 20 m: at Julian dates of UT. az, el: the apparent direction without the air (degrees, azimuth from north through east); dT: TDB minus UT in seconds (Horizons\' own clock error); ra, dec: astrometric place in the ICRF (degrees). Asked ' + new Date().toISOString().slice(0, 10) + '.', jd: tu, bodies: {} };
  for (const [name, id] of [['sun', '10'], ['moon', '301'], ['mercury', '1'], ['venus', '2'], ['mars', '4'], ['jupiter', '5'], ['saturn', '6']]) {
    const out = [];
    for (let i = 0; i < tu.length; i += 40) for (const r of rows(await horizons({ COMMAND: id, CENTER: 'coord@399', COORD_TYPE: 'GEODETIC', SITE_COORD: SITE, EPHEM_TYPE: 'OBSERVER', QUANTITIES: '1,4,30', ANG_FORMAT: 'DEG', APPARENT: 'AIRLESS', EXTRA_PREC: 'YES', TIME_TYPE: 'UT', CAL_FORMAT: 'JD', TLIST: tu.slice(i, i + 40).map((t) => t.toFixed(6)).join(','), TLIST_TYPE: 'JD' }))) out.push(r);
    site.bodies[name] = out.map((r) => { const f = r.filter((x) => x !== '' && !/^[*CNAmrest]$/.test(x)).map(Number); return { ra: f[1], dec: f[2], az: f[3], el: f[4], dT: f[5] }; });
    console.log(`from Akrotiri ${name}: ${out.length}  first ${JSON.stringify(site.bodies[name][0])}`);
  }
  writeFileSync(path.join(REF, 'akrotiri.json'), JSON.stringify(site) + '\n');
  // 3. the sun's apparent longitude of the date from the Earth's centre, by Horizons' own frame of the date, at seven
  // instants of TT about the model's spring equinox in three years
  const P = page(), sea = { note: 'JPL Horizons, DE441, from the centre of the Earth: the Sun\'s apparent ecliptic longitude and latitude of date (quantity 31, degrees) at Julian dates of TT about the spring equinox the model computes. Asked ' + new Date().toISOString().slice(0, 10) + '.', years: {} };
  for (const y of [1800, 1628, 1500]) {
    P.skyYear(y); const tl2 = Array.from({ length: 7 }, (_, k) => +(P.SK.eq + (k - 3) * 0.02).toFixed(6));
    sea.years[y] = { jd: tl2, lon: rows(await horizons({ COMMAND: '10', CENTER: '500@399', EPHEM_TYPE: 'OBSERVER', QUANTITIES: '31', ANG_FORMAT: 'DEG', EXTRA_PREC: 'YES', TIME_TYPE: 'TT', CAL_FORMAT: 'JD', TLIST: tl2.join(','), TLIST_TYPE: 'JD' })).map((r) => +r.filter((x) => x !== '' && !/^[*CNAmrest]$/.test(x))[1]) };
    console.log(`the sun's longitude about the equinox of ${y} BCE: ${sea.years[y].lon.join(' ')}`);
  }
  // the calendar: Horizons' own date for one Julian date (its calendar before 1582 is the Julian one, carried backwards)
  sea.calendar = { jd: 1126000.5, horizons: rows(await horizons({ COMMAND: '10', CENTER: '500@399', EPHEM_TYPE: 'VECTORS', VEC_TABLE: '1', TIME_TYPE: 'TDB', TLIST: '1126000.5', TLIST_TYPE: 'JD' }))[0][1] };
  console.log('the calendar: JD 1126000.5 is ' + sea.calendar.horizons);
  // the eclipse of the moon of 9 January 1629 BCE (NASA's canon: greatest at 08:05:14 TD): the sun and the moon from the
  // Earth's centre by DE441, minute by minute for half an hour about it, to find DE441's own nearest approach
  const te = P.skJd(-1628, 1, 9 + (8 + 5 / 60 + 14 / 3600) / 24), tle = Array.from({ length: 31 }, (_, k) => +(te + (k - 15) / 1440).toFixed(6));
  sea.eclipse = { jd: tle, sun: (await vectors('10', '500@399', { tlist: tle })).map((r) => r.slice(1)), moon: (await vectors('301', '500@399', { tlist: tle })).map((r) => r.slice(1)) };
  writeFileSync(path.join(REF, 'seasons.json'), JSON.stringify(sea) + '\n');
} else if (what === 'planets') {
  // The planets' light (Part D). Horizons gives a magnitude for Mercury (199) and Venus (299) in these years; for Mars,
  // Jupiter and Saturn it has the planet's own centre only in recent centuries, so for them it gives, in these years,
  // the distances and the angle at the planet (from the barycentres 4, 5, 6), and in recent years the magnitude with
  // the geometry it was worked out from, to test the formulas by themselves. Saturn's pole (quantity 32) is its own.
  const rnd = lcg(11), tl = Array.from({ length: 60 }, () => +(SHOW0 + rnd() * (SHOW1 - SHOW0)).toFixed(4)).sort((a, b) => a - b);
  const now = Array.from({ length: 30 }, (_, k) => +(2451545 + k * 397.3).toFixed(1));
  const ask = async (id, t) => { const out = []; for (let i = 0; i < t.length; i += 30) for (const r of rows(await horizons({ COMMAND: id, CENTER: '500@399', EPHEM_TYPE: 'OBSERVER', QUANTITIES: '9,19,20,24,32', ANG_FORMAT: 'DEG', TIME_TYPE: 'TT', CAL_FORMAT: 'JD', TLIST: t.slice(i, i + 30).join(','), TLIST_TYPE: 'JD', CSV_FORMAT: 'YES' }))) { const f = r.filter((x) => x !== '' && !/^[*CNAmrest]$/.test(x)); out.push({ mag: f[1] === 'n.a.' ? null : +f[1], r: +f[3], d: +f[5], sto: +f[7], pole: f[8] === 'n.a.' ? null : [+f[8], +f[9]] }); } return out; };
  const pl = { note: 'JPL Horizons, from the centre of the Earth, at Julian dates of TT: mag the apparent visual magnitude (quantity 9), r and d the distances from the Sun and the Earth in au (19, 20), sto the angle at the body between the Sun and the Earth in degrees (24), pole the right ascension and declination of its north pole in the ICRF (32). then: the years shown (199 and 299 the planets Mercury and Venus; 4, 5, 6 the barycentres of Mars, Jupiter and Saturn, for which Horizons gives no magnitude). now: 30 dates from 2000 to 2032 for the planets 499, 599 and 699 themselves, with the geometric places of the planet and of the Sun from the Earth in the ICRF (au). Asked ' + new Date().toISOString().slice(0, 10) + '.', then: { jd: tl }, now: { jd: now } };
  for (const id of ['199', '299', '4', '5', '6']) { pl.then[id] = await ask(id, tl); console.log(`then ${id}: ${pl.then[id].length}  first ${JSON.stringify(pl.then[id][0])}`); }
  for (const id of ['499', '599', '699']) { pl.now[id] = await ask(id, now); pl.now[id + 'xyz'] = (await vectors(id, '500@399', { tlist: now })).map((r) => r.slice(1)); console.log(`now ${id}: ${pl.now[id].length}  first ${JSON.stringify(pl.now[id][0])}`); }
  pl.now.sunxyz = (await vectors('10', '500@399', { tlist: now })).map((r) => r.slice(1));
  writeFileSync(path.join(REF, 'planets.json'), JSON.stringify(pl) + '\n');
} else console.log('usage: node tools/sky/fetch.mjs fit | reference | planets');
