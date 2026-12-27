// What the scripts of tools/measure/ share (work order 010): running tools/town/shot.mjs and reading what it returned.
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
export const flag = (n) => process.argv.includes('--' + n);
// JavaScript for --init: the adapter the page is given says it has no timestamp queries (as a browser that does not offer
// them would), and the page then asks for none
export const NO_TS = `(()=>{const g=navigator.gpu;if(!g)return;const o=g.requestAdapter.bind(g);g.requestAdapter=async(x)=>{const a=await o(x);if(a)Object.defineProperty(a,'features',{value:new Set([...a.features].filter((n)=>n!=='timestamp-query'))});return a}})()`;
// ... and the browser has no WebGPU at all
export const NO_GPU = `Object.defineProperty(Navigator.prototype,'gpu',{get(){return undefined}})`;
// JavaScript for a run step: resolves with the text of the last screen once it is up
export const LAST = `new Promise((r)=>{const t=setInterval(()=>{if(!document.getElementById('ms').hidden){clearInterval(t);r(document.getElementById('mt').textContent)}},250)})`;
// Runs shot.mjs with these arguments and steps; returns what every step with an id or a name returned, by that id, the
// problems the page logged, and everything shot.mjs printed. out is the folder its pictures and its JSON go to.
export function shot(out, args, steps, timeout = 600) {
  mkdirSync(out, { recursive: true });
  const json = path.join(out, 'run.json');
  const r = spawnSync('node', [path.join(ROOT, 'tools', 'town', 'shot.mjs'), '--out', out, '--json', json, '--timeout', String(timeout), ...args, '--steps', JSON.stringify(steps)], { encoding: 'utf8', maxBuffer: 1 << 28 });
  if (r.status !== 0) { console.error(r.stdout, r.stderr); throw new Error('shot.mjs failed: ' + args.join(' ')); }
  const d = JSON.parse(readFileSync(json, 'utf8'));
  return { by: Object.fromEntries(d.results.filter((x) => x.step).map((x) => [x.step, x.value ?? x.heap])), problems: d.problems, stdout: r.stdout };
}
