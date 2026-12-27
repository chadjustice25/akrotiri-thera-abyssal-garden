#!/usr/bin/env node
// ============================================================================
// Reads the last screen of a #measure run (work order 010) and says whether it is whole
// ============================================================================
//   node tools/measure/read.mjs FILE      FILE holds the text of the last screen (what its Copy button copies)
// A whole reading has a row for each of the nine views and for the two changes, and every cell of every row is a number,
// or, in the GPU column only, the words "not offered". An interrupted reading has no row at all. Anything else FAILs:
// a missing row, an empty cell, a cell that is not a number ("no reading" among them), or rows under "INTERRUPTED".
// Exit 0 PASS, 1 FAIL; the last line is the result. The page's number is also printed (version.mjs gives a file's).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const ROWS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '9 layer', '9 dig'];
const COLS = [['view', 8], ['fps', 6], ['p99', 7], ['slowest', 9], ['over33', 7], ['over100', 8], ['shortest', 10], ['drawnAt', 21], ['gpu', 11]];
export function readScreen(text) {
  const lines = text.split('\n'), out = { interrupted: null, rows: [], problems: [], detail: null, page: null, timing: null };
  const why = lines.find((l) => l.startsWith('INTERRUPTED: '));
  if (why) out.interrupted = why.slice(13).split('.')[0];
  out.detail = (text.match(/^Detail (\w+)/m) || [])[1] || null; out.page = (text.match(/^Page ([0-9a-f]{8})/m) || [])[1] || null;
  out.timing = (text.match(/GPU timing (offered|not offered)/) || [])[1] || null;
  for (const l of lines) {
    const label = ROWS.find((r) => l.slice(0, 8).trimEnd() === r); if (!label) continue;
    const row = {}; let at = 0;
    for (const [name, w] of COLS) { row[name] = l.slice(at, at + w).trim(); at += w; }
    for (const [name] of COLS.slice(1)) {
      const c = row[name];
      if (c === '') out.problems.push(`row ${label}: ${name} is empty`);
      else if (name === 'drawnAt') { if (!/^\d+x\d+ \((\d+-)?\d+%\)$/.test(c)) out.problems.push(`row ${label}: drawn at "${c}"`); }
      else if (name === 'gpu' && c === 'not offered') { if (out.timing !== 'not offered') out.problems.push(`row ${label}: GPU "not offered", but the screen says timing is ${out.timing}`); }
      else if (name === 'gpu' && out.timing === 'not offered') out.problems.push(`row ${label}: GPU "${c}", but the screen says timing is not offered`);
      else if (!/^\d+(\.\d+)?$/.test(c) || !Number.isFinite(+c)) out.problems.push(`row ${label}: ${name} "${c}" is not a number`);
      else if (+c === 0 && !name.startsWith('over')) out.problems.push(`row ${label}: ${name} is 0`);
      else row[name] = +c;
    }
    out.rows.push(row);
  }
  if (out.interrupted) { if (out.rows.length) out.problems.push('an interrupted reading shows rows'); }
  else for (const r of ROWS) if (out.rows.filter((x) => x.view === r).length !== 1) out.problems.push(`row ${r}: found ${out.rows.filter((x) => x.view === r).length} times`);
  if (!out.detail) out.problems.push('no detail level'); if (!out.page) out.problems.push('no page number'); if (!out.timing) out.problems.push('GPU timing not stated');
  return out;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const r = readScreen(readFileSync(process.argv[2], 'utf8'));
  for (const p of r.problems) console.log('  ' + p);
  console.log(`page ${r.page}, detail ${r.detail}, GPU timing ${r.timing}`);
  console.log(r.problems.length ? `FAIL read: ${r.problems.length} problem(s)` : r.interrupted ? `PASS read: interrupted (${r.interrupted}), and no figures shown` : `PASS read: ${r.rows.length} rows, no empty cell`);
  process.exit(r.problems.length ? 1 : 0);
}
