#!/usr/bin/env node
// ============================================================================
// Does a held finger move the viewer, whatever number the browser gives the finger?
// ============================================================================
//   cd source && npm run build:dev        first: writes ../dev.html (never committed)
//   node tools/touch/check.mjs            about 25 seconds; exit 0 PASS, 1 FAIL, 3 ERROR
// Safari on an iPhone and an iPad starts numbering fingers at a random whole number, below zero in some sessions and not
// in others (read in Safari 26.4 on a simulated iPhone, 2026-12-27: 3 of 10 fresh starts). Until then the page took a
// number below zero for "no finger": the view turned and nothing moved. Headless Chrome numbers fingers from 0, so this
// check makes its own touch events. It is this Mac's Chrome, not a phone.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), out = mkdtempSync(path.join(tmpdir(), 'touch-'));
process.on('exit', () => rmSync(out, { recursive: true, force: true }));
const hold = (id) => `(async () => {
  const c = document.querySelector('canvas'), x = innerWidth / 2, y = innerHeight / 2, wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const at = () => { const s = dev.state(); return [s.x, s.z, s.yaw]; };
  const send = (type, px) => { const t = new Touch({ identifier: ${id}, target: c, clientX: px, clientY: y }), l = type === 'touchend' ? [] : [t];
    c.dispatchEvent(new TouchEvent(type, { cancelable: true, bubbles: true, touches: l, targetTouches: l, changedTouches: [t] })); };
  dev.look(-2000, 300, 6000, -2000, 300, 0); await wait(300);
  const a = at(); send('touchstart', x); await wait(1000);
  const b = at(); send('touchmove', x + 80); await wait(1000);
  const d = at(); send('touchend', x + 80); await wait(1500);
  const e = at(); await wait(500); const f = at();
  return { id: ${id}, held: Math.hypot(b[0] - a[0], b[1] - a[1]), slid: Math.hypot(d[0] - b[0], d[1] - b[1]), turned: d[2] - b[2], after: Math.hypot(f[0] - e[0], f[1] - e[1]) };
})()`;
const steps = [0, 7, -1, -5, -1894563428].map((id) => ({ run: hold(id), wait: 100 }));
const r = spawnSync(process.execPath, [path.join(ROOT, 'tools/town/shot.mjs'), '--out', out, '--device', '1180x820', '--level', 'low', '--steps', JSON.stringify(steps), '--json', path.join(out, 'r.json')], { encoding: 'utf8', timeout: 90e3 });
let rows = [];
try {
  const walk = (v) => { if (typeof v === 'string' && v[0] === '{') { try { v = JSON.parse(v); } catch { return; } } if (!v || typeof v !== 'object') return; if ('held' in v && 'after' in v) rows.push(v); else Object.values(v).forEach(walk); };
  walk(JSON.parse(readFileSync(path.join(out, 'r.json'), 'utf8')));
} catch {}
if (rows.length !== steps.length) { console.error(r.stdout, r.stderr); console.log(`ERROR touch: ${rows.length} of ${steps.length} holds read`); process.exit(3); }
let bad = 0;
for (const o of rows) {
  const ok = o.held > 20 && o.slid > 20 && o.turned > 0.5 && o.after < 1; if (!ok) bad++;
  console.log(`${ok ? 'ok  ' : 'BAD '} finger ${String(o.id).padStart(11)}: held 1 s moved ${o.held.toFixed(1)} m, slid 1 s moved ${o.slid.toFixed(1)} m and turned ${o.turned.toFixed(2)}, lifted moved ${o.after.toFixed(2)} m`);
}
console.log(bad ? `FAIL touch: ${bad} of ${rows.length} fingers did not move the viewer as they should` : `PASS touch: ${rows.length} fingers`);
process.exit(bad ? 1 : 0);
