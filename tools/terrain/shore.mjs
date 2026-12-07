#!/usr/bin/env node
// ============================================================================
// Draws the ring's shore on the bay, and its rim crest, by rule round Pre-Kameni (work order 007)
// ============================================================================
//   node tools/terrain/shore.mjs            prints the two lists for edits.json: the last outline of E4.fromTheBay, and E4.rimCrest
//   node tools/terrain/shore.mjs --check    exits 1 if edits.json does not hold exactly those two lists
// build.mjs does not run this: it reads the lists from edits.json, as it reads every other outline. Run this after a change
// to E7's place or axes, or to E4.shoreRule, paste the two lists, and build. The build then measures the water that is
// really left round the island and fails under E7.waterAtLeastMetres.
//
// The rule (every number is in E4.shoreRule; the line it draws is a liberty, T-L2 and T-L3):
//   1. From work order 004's abutment on Thera's wall (abutment) the shore runs straight to touch Pre-Kameni's ellipse
//      grown by waterMetres on every side.
//   2. It follows that curve round the island's south.
//   3. Where the curve passes north of northLimitZ (the middle of today's caldera: T1c#26, as build.mjs measures it) the
//      shore turns west along that line, until it meets work order 004's shore under Therasia's cape (joinsTheOldShoreOn).
//   4. Its corners are rounded (two passes of corner cutting) and its points thinned to one every 200 m or more.
//   5. The outline is closed through z = closesThroughZ, inside land that E4.southLand already holds: outlines are joined,
//      so only the bay between the old shore and the new one becomes land.
//   6. The rim crest is the shore pushed crestInlandMetres away from the island, one point every 450 m or more, at 260 m;
//      its first point stands at 250 m and its last points at 254 to 258 m, where it comes down to the ends that work
//      order 004 drew to meet Thera's rim and Therasia's ridge (crestEastEnd, crestWestEnd), which are kept as they are.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const E = JSON.parse(readFileSync(path.join(here, 'edits.json'), 'utf8')), R = E.E4.shoreRule, p = E.E7;
const az = p.longAxisAzimuthDegrees * Math.PI / 180, ax = Math.sin(az), azz = -Math.cos(az), [a, b] = p.semiAxesMetres, c = p.centre;
const far = (A, B) => Math.hypot(A[0] - B[0], A[1] - B[1]);
// the grown ellipse, sampled every half degree
const n = 720, pts = Array.from({ length: n }, (_, i) => { const t = i * 2 * Math.PI / n, u = (a + R.waterMetres) * Math.cos(t), v = (b + R.waterMetres) * Math.sin(t); return [c[0] + u * ax - v * azz, c[1] + u * azz + v * ax]; });
const step = (pts[0][0] - c[0]) * (pts[1][1] - c[1]) - (pts[0][1] - c[1]) * (pts[1][0] - c[0]) > 0 ? 1 : -1; // east, then south, then west
// 1. the tangent from the abutment that passes south of the island
const P0 = R.abutment; let ti = -1, best = -1e9;
for (let i = 0; i < n; i++) { const ang = Math.atan2(pts[i][1] - P0[1], -(pts[i][0] - P0[0])); if (pts[i][0] < P0[0] && ang > best) { best = ang; ti = i; } }
const inGrown = Math.hypot(((P0[0] - c[0]) * ax + (P0[1] - c[1]) * azz) / (a + R.waterMetres), ((P0[0] - c[0]) * -azz + (P0[1] - c[1]) * ax) / (b + R.waterMetres)) < 1;
if (ti < 0 || inGrown) { console.error('the abutment lies inside the grown ellipse: the island is too near Thera\'s wall for this rule'); process.exit(1); }
// 2, 3. round the south, then west along the limit
let shore = [P0], zmax = -1e9, turned = false;
for (let g = 0, i = ti; g < n; g++, i = (i + step + n) % n) {
  const q = pts[i]; if (q[1] > zmax) zmax = q[1]; else if (q[1] < zmax - 50) turned = true;
  if (q[1] < R.northLimitZ) { if (!turned) continue; const pr = pts[(i - step + n) % n], f = (R.northLimitZ - pr[1]) / (q[1] - pr[1]); shore.push([pr[0] + (q[0] - pr[0]) * f, R.northLimitZ]); break; }
  shore.push(q);
}
const [J0, J1] = R.joinsTheOldShoreOn, jf = (R.northLimitZ - J0[1]) / (J1[1] - J0[1]), join = [J0[0] + (J1[0] - J0[0]) * jf, R.northLimitZ];
if (shore[shore.length - 1][0] > join[0]) shore.push(join);
// 4. rounded corners (the two ends stay where they are), then thinned
for (let pass = 0; pass < 2; pass++) { const r = [shore[0]]; for (let k = 0; k + 1 < shore.length; k++) { const A = shore[k], B = shore[k + 1]; if (k > 0) r.push([A[0] * 0.75 + B[0] * 0.25, A[1] * 0.75 + B[1] * 0.25]); if (k + 2 < shore.length) r.push([A[0] * 0.25 + B[0] * 0.75, A[1] * 0.25 + B[1] * 0.75]); } r.push(shore[shore.length - 1]); shore = r; }
const thin = (L, d) => { const r = [L[0]]; for (const q of L) if (far(q, r[r.length - 1]) >= d) r.push(q); if (r[r.length - 1] !== L[L.length - 1]) r.push(L[L.length - 1]); return r; };
// 5. the outline
const outline = [...thin(shore, 200).map((q) => [Math.round(q[0]), Math.round(q[1])]), [Math.round(join[0]), R.closesThroughZ], [P0[0], R.closesThroughZ]];
// 6. the crest
const dense = []; for (let k = 0; k + 1 < shore.length; k++) { const A = shore[k], B = shore[k + 1], m = Math.max(1, Math.round(far(A, B) / 50)); for (let j = 0; j < m; j++) dense.push([A[0] + (B[0] - A[0]) * j / m, A[1] + (B[1] - A[1]) * j / m]); } dense.push(shore[shore.length - 1]);
const off = dense.map((q, k) => { const A = dense[Math.max(0, k - 6)], B = dense[Math.min(dense.length - 1, k + 6)]; let nx = -(B[1] - A[1]), nz = B[0] - A[0]; const l = Math.hypot(nx, nz); nx /= l; nz /= l; if ((q[0] - c[0]) * nx + (q[1] - c[1]) * nz < 0) { nx = -nx; nz = -nz; } return [q[0] + nx * R.crestInlandMetres, q[1] + nz * R.crestInlandMetres]; });
const east = R.crestEastEnd, west = R.crestWestEnd, e0 = east[east.length - 1], w0 = west[0];
const mid = thin(off, 450).filter((q) => far(q, e0) > 380 && far(q, w0) > 380 && q[0] < e0[0] - 100);
const crest = [...east, ...mid.map((q, k) => [Math.round(q[0]), Math.round(q[1]), k === 0 ? 250 : far(q, w0) < 700 ? 254 : far(q, w0) < 1150 ? 258 : E.E4.rimMaxMetres]), ...west];

const line = (l) => '[' + l.map((q) => '[' + q.join(', ') + ']').join(', ') + ']';
if (process.argv.includes('--check')) {
  const have = E.E4.fromTheBay[E.E4.fromTheBay.length - 1], ok = JSON.stringify(have) === JSON.stringify(outline) && JSON.stringify(E.E4.rimCrest) === JSON.stringify(crest);
  console.log(ok ? 'PASS: E4.fromTheBay\'s last outline and E4.rimCrest are what the rule draws' : 'FAIL: edits.json does not hold what the rule draws: run node tools/terrain/shore.mjs and paste its two lists');
  process.exit(ok ? 0 : 1);
}
console.log(`the shore: ${outline.length - 2} points from the abutment to work order 004's shore; the crest: ${crest.length} points\n`);
console.log('E4.fromTheBay, its last outline:\n      ' + line(outline) + '\n');
console.log('E4.rimCrest:\n    "rimCrest": ' + line(crest) + ',');
