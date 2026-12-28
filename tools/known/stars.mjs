// ============================================================================
// Which packed star is which (work order 012, Part E): shared by build.mjs and check.mjs
// ============================================================================
// The IAU list gives a star's place today; the page packs its place about 1650 BCE and its own motion. The packed stars are
// carried forward to the list's date (J2000) by the page's own function, and a named star is the one packed star within REACH
// of its place and LIGHT of its magnitude. No match, or more than one, is an error. A star that corrections in sky.json give
// a motion through space (alpha Centauri) is carried back to the packed stars' middle date and compared there.
import { DEG, page } from '../sky/lib.mjs';
export const REACH = 1, LIGHT = 0.3; // arcminutes, magnitudes
const J2000 = 2451545, LAT = 36.3517 * DEG, vec = (ra, de) => [Math.cos(de * DEG) * Math.cos(ra * DEG), Math.cos(de * DEG) * Math.sin(ra * DEG), Math.sin(de * DEG)];
export function pageSky() {
  const P = page({ withStars: true }), S = P.STARS, mid = (S.jd0 + S.jd1) / 2, at = (jd) => { const a = new Float64Array(S.n * 8), n = P.skyStars(jd, a, 0, S.lim); if (n !== S.n) throw new Error('the page leaves out stars, so a packed number is not a drawn one'); return a; };
  // the pole of 1800, 1650 and 1500 BCE among the stars: how high each star climbs
  const poles = [S.jd0, mid, S.jd1].map((jd) => { P.skyBodies(jd, 0); return [P.SKNP[6], P.SKNP[7], P.SKNP[8]]; });
  return { n: S.n, now: at(J2000), then: at(mid), mid, poles, lift: P.skRefr };
}
const carry = (c, jd) => { // a straight line through space, seen from the sun
  const y = (jd - c.epoch) / 365.25, p = vec(c.ra, c.de), a = c.ra * DEG, d = c.de * DEG, k = DEG / 3.6e6, vr = c.rv * c.plx / 4.74047 * k;
  const e = [-Math.sin(a), Math.cos(a), 0], n = [-Math.sin(d) * Math.cos(a), -Math.sin(d) * Math.sin(a), Math.cos(d)], o = p.map((v, i) => v + y * (e[i] * c.pma * k + n[i] * c.pmd * k + v * vr)), l = Math.hypot(...o); return o.map((v) => v / l);
};
export function matchStars(K, sky) {
  return K.stars.map(([name, hip, mag0, ra0, de0]) => {
    const c = K.corrections[hip] || {}, mag = c.mag ?? mag0, u = c.rv === undefined ? vec(c.ra ?? ra0, c.de ?? de0) : carry(c, sky.mid), a = c.rv === undefined ? sky.now : sky.then, hits = [];
    if (c.leave) return { name, hip, mag, left: c.why };
    for (let i = 0; i < sky.n; i++) { const o = i * 8, off = Math.hypot(a[o] - u[0], a[o + 1] - u[1], a[o + 2] - u[2]) / DEG * 60, m = -2.5 * Math.log10(a[o + 3]); if (off <= REACH && Math.abs(m - mag) <= LIGHT) hits.push({ i, off, m }); }
    if (hits.length !== 1) return { name, hip, mag, error: `${name} (HIP ${hip}): ${hits.length} packed stars within ${REACH}' and ${LIGHT} magnitude of its place` };
    const t = hits[0], o = t.i * 8, alt = Math.max(...sky.poles.map((q) => 90 - Math.abs(LAT - Math.asin(q[0] * sky.then[o] + q[1] * sky.then[o + 1] + q[2] * sky.then[o + 2])) / DEG));
    const up = alt + sky.lift(alt * DEG) / DEG; return { name, hip, mag, i: t.i, off: t.off, dm: t.m - mag, alt: up, rises: up > 0, corrected: c.why }; // (as seen: lifted by the air)
  });
}
