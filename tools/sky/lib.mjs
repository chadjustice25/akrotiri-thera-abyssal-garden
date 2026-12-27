// ============================================================================
// The sky's tools: what they share (work order 011)
// ============================================================================
// - page(): the very functions the page uses. The page's source is plain scripts joined into one (source/build.mjs), not
//   modules, so the tools read the same files and run them together, as the terrain's tools read the page's decoder.
// - horizons(): one question to NASA's JPL Horizons, answered from tools/sky/cache/ when it was asked before. A request
//   carries the question and nothing else: no name, no address, no key.
// - small pieces of arithmetic the tools need and the page does not.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

export const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '..', '..');
export const CACHE = path.join(HERE, 'cache'), REF = path.join(HERE, 'reference'), SRC = path.join(ROOT, 'source', 'src');

// The page's sky, run outside the page. `model` replaces the fitted terms (the fit builds them up step by step);
// `withStars` also loads the star module.
export function page({ model = null, withStars = false } = {}) {
  const read = (f) => readFileSync(path.join(SRC, f), 'utf8');
  let src = read('math.js');
  src += model ? '\nconst SKM = __model;\n' : read('sky-model.js');
  if (withStars) src += read('stars-data.js');
  src += read('sky.js') + '\n;({ SKM, SKA, SK, SKEQ, SKW, SKALT, SKGEO, SKAZ, SKD, SKR, SKNP, SKS, SKP, SKE, skPrec, skBody, skArgs, skSer, skyBodies, skyHorizon, skLst, skRefr, skyYear, skyInstant, skySeason, skySet, skySun, skElong, skJd, skCal, skDeltaT, skMul, skR1, skR3, skApply, skWrap, skyStars, skMag, skRing, skMags, SKMAG, setClock: (v) => { SK_CLOCK = v; }, SK_LON, SK_LAT, EPS0: SK_EPS0, AS: SK_AS, LT: SK_LT' + (withStars ? ', STARS' : '') + ' })';
  return vm.runInNewContext(src, { __model: model, Math, Float64Array, Float32Array, Int8Array, Int16Array, Uint8Array, Uint16Array, atob, console }, { filename: 'sky.js' });
}

// ---- JPL Horizons -----------------------------------------------------------------------------------------------------
const API = 'https://ssd.jpl.nasa.gov/api/horizons.api';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function horizons(params, { fresh = false } = {}) {
  const q = Object.entries({ format: 'text', OBJ_DATA: 'NO', MAKE_EPHEM: 'YES', CSV_FORMAT: 'YES', ...params }).map(([k, v]) => `${k}=${encodeURIComponent(k === 'format' ? v : `'${v}'`)}`).join('&');
  const file = path.join(CACHE, 'horizons', createHash('sha256').update(q).digest('hex').slice(0, 20) + '.txt');
  if (!fresh && existsSync(file)) return readFileSync(file, 'utf8');
  for (let attempt = 0; ; attempt++) {
    const r = await fetch(API + '?' + q), text = await r.text();
    if (r.ok && text.includes('$$SOE')) { mkdirSync(path.dirname(file), { recursive: true }); writeFileSync(file, text); await sleep(400); return text; }
    if (attempt >= 3) throw new Error(`Horizons: ${r.status} ${text.slice(0, 600)}`);
    await sleep(3000 * (attempt + 1));
  }
}
// the rows between $$SOE and $$EOE, split at commas
export const rows = (text) => text.slice(text.indexOf('$$SOE') + 5, text.indexOf('$$EOE')).trim().split('\n').map((l) => l.split(',').map((s) => s.trim()));
// geometric positions (and velocities) in the ICRF, au and au/day, at instants of TDB given as Julian dates
export async function vectors(body, center, { start, stop, steps, tlist, vel = false, corr = 'NONE' }) {
  const out = [], chunk = 30000;
  const ask = async (p) => { for (const r of rows(await horizons({ COMMAND: body, CENTER: center, EPHEM_TYPE: 'VECTORS', REF_PLANE: 'FRAME', REF_SYSTEM: 'ICRF', VEC_TABLE: vel ? '2' : '1', VEC_CORR: corr, OUT_UNITS: 'AU-D', TIME_TYPE: 'TDB', ...p }))) out.push(vel ? [+r[0], +r[2], +r[3], +r[4], +r[5], +r[6], +r[7]] : [+r[0], +r[2], +r[3], +r[4]]); };
  if (tlist) { for (let i = 0; i < tlist.length; i += 40) await ask({ TLIST: tlist.slice(i, i + 40).map((t) => t.toFixed(6)).join(','), TLIST_TYPE: 'JD' }); return out; }
  const dt = (stop - start) / steps;
  for (let i = 0; i < steps; i += chunk) { const n = Math.min(chunk, steps - i), a = start + i * dt, b = a + n * dt; await ask({ START_TIME: `JD${a.toFixed(6)}`, STOP_TIME: `JD${b.toFixed(6)}`, STEP_SIZE: String(n) }); if (i + chunk < steps) out.pop(); }
  return out;
}

// ---- arithmetic -------------------------------------------------------------------------------------------------------
// least squares by the normal equations with a Cholesky factor. fill(i, row) writes row i of the matrix (m numbers) and
// returns the value it should give. Rows are made one at a time, so a fit of hundreds of terms to 160,000 instants fits.
export function lsqRows(n, m, fill, stride = 1) {
  const N = new Float64Array(m * m), g = new Float64Array(m), row = new Float64Array(m);
  for (let i = 0; i < n; i += stride) { const bi = fill(i, row); for (let j = 0; j < m; j++) { const a = row[j]; if (a === 0) continue; g[j] += a * bi; const o = j * m; for (let k = 0; k <= j; k++) N[o + k] += a * row[k]; } }
  const sc = new Float64Array(m); for (let j = 0; j < m; j++) sc[j] = N[j * m + j] > 0 ? 1 / Math.sqrt(N[j * m + j]) : 1;
  for (let j = 0; j < m; j++) { g[j] *= sc[j]; for (let k = 0; k <= j; k++) N[j * m + k] *= sc[j] * sc[k]; N[j * m + j] += 1e-12; }
  for (let j = 0; j < m; j++) { for (let k = 0; k <= j; k++) { let s = N[j * m + k]; for (let p = 0; p < k; p++) s -= N[j * m + p] * N[k * m + p]; N[j * m + k] = j === k ? Math.sqrt(Math.max(s, 1e-300)) : s / N[k * m + k]; } }
  const x = new Float64Array(m);
  for (let j = 0; j < m; j++) { let s = g[j]; for (let p = 0; p < j; p++) s -= N[j * m + p] * x[p]; x[j] = s / N[j * m + j]; }
  for (let j = m - 1; j >= 0; j--) { let s = x[j]; for (let p = j + 1; p < m; p++) s -= N[p * m + j] * x[p]; x[j] = s / N[j * m + j]; }
  for (let j = 0; j < m; j++) x[j] *= sc[j];
  return x;
}
export const ASEC = Math.PI / 648000, DEG = Math.PI / 180;
export const angle = (a, b) => { const cx = a[1] * b[2] - a[2] * b[1], cy = a[2] * b[0] - a[0] * b[2], cz = a[0] * b[1] - a[1] * b[0]; return Math.atan2(Math.hypot(cx, cy, cz), a[0] * b[0] + a[1] * b[1] + a[2] * b[2]); };
// a seeded generator, so that the instants a check draws are the same on every run
export const lcg = (seed) => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
// the span the fit covers and the span the page shows, as Julian dates of TT: about 1850 to 1450 BCE, and the spring of
// 1800 BCE to the spring of 1499 BCE (the page's year 1500 BCE ends there)
export const FIT0 = 1045700.5, FIT1 = 1192200.5, T0 = 1118950.5, SHOW0 = 1063990, SHOW1 = 1174320;

// the fit's samples: a step for each body that is no round number of days, from 1850 to 1450 BCE. The bodies: 10 the Sun,
// 301 the Moon, 1 2 4 5 6 7 8 the barycentres of the planets' systems, Mercury to Neptune
export const FITSETS = { sun: ['10', '500@399', 47000], moon: ['301', '500@399', 163000], mercury: ['1', '500@10', 36000], venus: ['2', '500@10', 24000], mars: ['4', '500@10', 16000], jupiter: ['5', '500@10', 8600], saturn: ['6', '500@10', 6400], uranus: ['7', '500@10', 3000], neptune: ['8', '500@10', 3000] };
export const fitData = async (name) => { const [b, c, n] = FITSETS[name]; return vectors(b, c, { start: FIT0, stop: FIT1, steps: n, vel: name !== 'moon' }); };
// Akrotiri, the centre of the town's plan (docs/town/README.md §1): east longitude, latitude, height in km
export const SITE = '25.40345,36.35170,0.02';
