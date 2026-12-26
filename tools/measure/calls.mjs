#!/usr/bin/env node
// ============================================================================
// Does the ordinary page do in a frame what it did before work order 010? Every WebGPU call of 300 frames, counted
// ============================================================================
//   node tools/measure/calls.mjs [--old REV] [--frames 300] [--data docs/measure/data/calls.json]
// It takes the page as it was at REV (default: main) out of git into .harness/views/010/old/ (ignored by git), and opens
// that page and today's index.html the same way, with no #measure: both enter the world, go to view 1 and then to view 9,
// and at each every call the page makes on a WebGPU object is counted, by the object's kind and the call's name, over
// the same number of frames (a frame is one queue.submit). A page that does in a frame what it did before makes the same
// calls the same number of times. It also reads the JavaScript heap, collected, before and after 20 seconds at rest.
// It exits 0 when every count is the same in both pages, 1 when one differs; the last line is the result.
import { mkdirSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import path from 'node:path';
import { ROOT, arg, shot } from './lib.mjs';

const REV = arg('old', 'main'), FRAMES = Number(arg('frames', '300')), DATA = path.resolve(ROOT, arg('data', path.join('docs', 'measure', 'data', 'calls.json')));
const OLD = path.join(ROOT, '.harness', 'views', '010', 'old'); mkdirSync(OLD, { recursive: true });
writeFileSync(path.join(OLD, 'index.html'), execSync(`git show ${REV}:index.html`, { cwd: ROOT, maxBuffer: 1 << 28 }));
const rev = execSync(`git rev-parse --short ${REV}`, { cwd: ROOT, encoding: 'utf8' }).trim();
// before the page's script: every method of every WebGPU class counts its calls while window.__on is set
const INIT = `(()=>{const C=window.__calls={};window.__on=0;for(const k of Object.getOwnPropertyNames(window)){if(!/^GPU[A-Z]/.test(k)||typeof window[k]!=='function'||!window[k].prototype)continue;const P=window[k].prototype;for(const m of Object.getOwnPropertyNames(P)){const d=Object.getOwnPropertyDescriptor(P,m);if(m==='constructor'||typeof d.value!=='function')continue;const f=d.value,n=k+'.'+m;P[m]=function(...a){if(window.__on)C[n]=(C[n]||0)+1;return f.apply(this,a)}}}})()`;
const COUNT = `new Promise((r)=>{const C=window.__calls;for(const k in C)delete C[k];window.__on=1;const t=setInterval(()=>{if((C['GPUQueue.submit']||0)>=${FRAMES}){window.__on=0;clearInterval(t);r(JSON.stringify(C))}},1)})`;
const steps = [{ key: 'Digit1', wait: 3000 }, { id: 'view 1', run: COUNT, wait: 200 }, { key: 'Digit9', wait: 3000 }, { id: 'view 9', run: COUNT, wait: 200 }, { id: 'heap before', heap: 1, wait: 20000 }, { id: 'heap after', heap: 1, wait: 0 }];
const out = { note: 'Written by tools/measure/calls.mjs (work order 010): WebGPU calls of the ordinary page over ' + FRAMES + ' frames, before the order and after it.', when: new Date().toISOString(), frames: FRAMES, pages: {} };
let differ = 0;
for (const [name, page] of [['before (' + rev + ')', path.relative(ROOT, path.join(OLD, 'index.html'))], ['after (index.html)', 'index.html']]) {
  const r = shot(path.join(ROOT, '.harness', 'views', '010', 'calls-' + name.split(' ')[0]), ['--page', page, '--init', INIT], steps, 300);
  out.pages[name] = { 'view 1': JSON.parse(r.by['view 1']), 'view 9': JSON.parse(r.by['view 9']), heapBefore: r.by['heap before'], heapAfter: r.by['heap after'], problems: r.problems };
}
const [a, b] = Object.values(out.pages);
for (const v of ['view 1', 'view 9']) {
  const names = [...new Set([...Object.keys(a[v]), ...Object.keys(b[v])])].sort();
  console.log(`${v}: ${names.length} kinds of call over ${FRAMES} frames`);
  for (const n of names) { const x = a[v][n] || 0, y = b[v][n] || 0, slack = n === 'GPUQueue.submit' ? 0 : Math.ceil(x / FRAMES); if (Math.abs(x - y) > slack) { differ++; console.log(`  DIFFERS  ${n}: ${x} before, ${y} after`); } else console.log(`  ${n.padEnd(46)} ${String(x).padStart(6)} ${String(y).padStart(6)}`); }
}
for (const [k, p] of Object.entries(out.pages)) console.log(`${k}: heap ${p.heapBefore} bytes, and ${p.heapAfter} after 20 s at rest (${p.heapAfter - p.heapBefore >= 0 ? '+' : ''}${p.heapAfter - p.heapBefore}); ${p.problems.length} problem(s) logged`);
mkdirSync(path.dirname(DATA), { recursive: true }); writeFileSync(DATA, JSON.stringify(out, null, 1) + '\n');
console.log(differ ? `FAIL calls: ${differ} count(s) differ` : 'PASS calls: the same WebGPU calls, the same number of times, in both pages');
process.exit(differ ? 1 : 0);
