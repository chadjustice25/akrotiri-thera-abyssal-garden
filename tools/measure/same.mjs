#!/usr/bin/env node
// ============================================================================
// Are the pictures of two runs of the views check the same? (work order 010; Mac only: it decodes with sips)
// ============================================================================
//   node tools/measure/same.mjs DIR_A DIR_B [DIR_C ...]      each DIR holds view-1.jpg ... view-9.jpg and report.json
// Two runs of the views check on one page are never the same to the pixel: the sea moves, and the pictures are JPEGs. So
// this prints, for each view and each pair of folders, how far the two pictures are apart: the mean difference of a pixel
// (0 to 255, over red, green and blue) and the share of pixels more than 16 apart. Two runs of the page before a change
// give the noise; a run after the change is the same picture when it is no further from them than they are from each
// other. It also prints each run's stats line figures from report.json. It judges nothing: it exits 0.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const dirs = process.argv.slice(2), tmp = mkdtempSync(path.join(tmpdir(), 'same-'));
const pixels = (jpg, tag) => {
  const bmp = path.join(tmp, tag + '.bmp'); execFileSync('sips', ['-s', 'format', 'bmp', jpg, '--out', bmp], { stdio: 'ignore' });
  const b = readFileSync(bmp), off = b.readUInt32LE(10), w = b.readInt32LE(18), h = Math.abs(b.readInt32LE(22)), bpp = b.readUInt16LE(28) / 8, row = (w * bpp + 3) & ~3;
  return { w, h, bpp, row, off, b };
};
const apart = (p, q) => {
  if (p.w !== q.w || p.h !== q.h) return null;
  let sum = 0, far = 0;
  for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) { const i = p.off + y * p.row + x * p.bpp, j = q.off + y * q.row + x * q.bpp; const d = (Math.abs(p.b[i] - q.b[j]) + Math.abs(p.b[i + 1] - q.b[j + 1]) + Math.abs(p.b[i + 2] - q.b[j + 2])) / 3; sum += d; if (d > 16) far++; }
  return { mean: sum / (p.w * p.h), far: 100 * far / (p.w * p.h) };
};
for (const d of dirs) {
  const f = path.join(d, 'report.json'); if (!existsSync(f)) continue;
  const r = JSON.parse(readFileSync(f, 'utf8')), v = r.views || r.results || [];
  console.log(`${d}: ${v.map((x) => `${x.fps ?? '?'} fps ${x.gpuMs ?? x.gpu ?? '?'} ms ${x.scale ?? '?'}%`).join(' | ')}`);
}
console.log('\nview  ' + dirs.flatMap((a, i) => dirs.slice(i + 1).map((b) => `${path.basename(a)} : ${path.basename(b)}`.padEnd(40))).join(''));
for (let v = 1; v <= 9; v++) {
  const P = dirs.map((d, i) => pixels(path.join(d, `view-${v}.jpg`), `${i}-${v}`));
  console.log(String(v).padEnd(6) + dirs.flatMap((a, i) => dirs.slice(i + 1).map((b, k) => { const r = apart(P[i], P[i + 1 + k]); return (r ? `mean ${r.mean.toFixed(2)}, ${r.far.toFixed(2)}% over 16` : 'sizes differ').padEnd(40); })).join(''));
}
