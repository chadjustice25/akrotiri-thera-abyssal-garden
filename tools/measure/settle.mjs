#!/usr/bin/env node
// ============================================================================
// How long the page's resolution scaler takes to settle after a jump to a viewpoint (work order 010, Part A)
// ============================================================================
//   node tools/measure/settle.mjs [--page index.html] [--device 1180x820] [--level high] [--watch 12] [--out DIR]
// It opens the released page as a touch device of that size (an iPad on its side by default) in headless Chrome, enters
// the world, warms up as the views check does, then jumps to each of the nine viewpoints and watches the stats line for
// --watch seconds: every change of the size the scene is drawn at, and when it came. It does so twice: as Chrome is, with
// GPU timing, and with the adapter saying it has no timestamp queries, which is the scaler's other set of rules.
// The settling time and the measured time of a #measure tour (ME_SETTLE and ME_TIME in source/src/measure.js) were chosen
// from what this prints (docs/measure/README.md). The device is emulated: the GPU is this Mac's. It is not a check.
import path from 'node:path';
import { ROOT, arg, shot, NO_TS } from './lib.mjs';

const PAGE = arg('page', 'index.html'), DEVICE = arg('device', '1180x820'), LEVEL = arg('level', 'high'), WATCH = Number(arg('watch', '12')), OUT = path.resolve(ROOT, arg('out', path.join('.harness', 'views', '010', 'settle')));
const watch = `new Promise((r)=>{const a=[],t0=performance.now();let last='';const id=setInterval(()=>{const m=document.getElementById('i').textContent.match(/GPU ([\\d.]+) ms.*?(\\d+x\\d+) \\((\\d+)%\\)/);const s=m?m[2]+' '+m[3]+'%':'';const t=(performance.now()-t0)/1000;if(s&&s!==last){a.push([+t.toFixed(1),s,+m[1]]);last=s}if(t>${WATCH}){clearInterval(id);r(a)}},100)})`;
const steps = [];
for (let v = 1; v <= 9; v++) steps.push({ key: 'Digit' + v, wait: 800 });
for (let v = 1; v <= 9; v++) steps.push({ key: 'Digit' + v, wait: 0 }, { id: 'view ' + v, run: watch, wait: 0 });
for (const [name, init] of [['with GPU timing', null], ['without GPU timing', NO_TS]]) {
  const r = shot(path.join(OUT, init ? 'no-ts' : 'ts'), ['--page', PAGE, '--device', DEVICE, '--level', LEVEL, ...(init ? ['--init', init] : [])], steps);
  console.log(`\n${name}: ${PAGE} as a touch device of ${DEVICE} at pixel ratio 2, detail ${LEVEL}. After each jump: [seconds, size drawn at, GPU ms on the stats line] at every change of size.`);
  for (let v = 1; v <= 9; v++) { const a = r.by['view ' + v]; console.log(`  view ${v}: ${a.map((x) => `${x[0]} s ${x[1]}${init ? '' : ' (' + x[2] + ' ms)'}`).join('  ->  ')}   last change at ${a.length > 1 ? a[a.length - 1][0] : 0} s`); }
  if (r.problems.length) console.log(`  ${r.problems.length} problem(s) logged: ${r.problems[0]}`);
}
