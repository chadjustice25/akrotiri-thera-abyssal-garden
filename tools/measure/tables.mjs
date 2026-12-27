#!/usr/bin/env node
// ============================================================================
// The tables of the headroom runs (work order 010, Part B): reads docs/measure/data/headroom-run*-*.json, writes
// docs/measure/headroom.md
// ============================================================================
//   node tools/measure/tables.mjs [--data docs/measure/data] [--out docs/measure/headroom.md]
// Every figure in a table is the median of the runs that have the cell; "±" after it is half the distance between the
// highest and the lowest run. A cell whose runs are more than a millisecond apart is listed at the end by name.
// A cost by difference is given as a number only when it is larger than the cell's noise in every run and the runs agree
// on its sign; otherwise the cell reads "inside the noise". A pass's share at or under the step Chrome rounds timestamps
// to (0.1 ms) is marked.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, arg } from './lib.mjs';

const DATA = path.resolve(ROOT, arg('data', path.join('docs', 'measure', 'data'))), OUT = path.resolve(ROOT, arg('out', path.join('docs', 'measure', 'headroom.md')));
const runs = {}; // level -> [file's json]
for (const f of readdirSync(DATA).filter((n) => /^headroom-run\d+-\w+\.json$/.test(n)).sort()) { const j = JSON.parse(readFileSync(path.join(DATA, f), 'utf8')); (runs[j.level] ||= []).push(j); }
const LEVELS = ['high', 'medium', 'low'].filter((l) => runs[l]), NAME = { high: 'High', medium: 'Medium', low: 'Low' }, FRAME = 1000 / 60;
const med = (a) => { const s = a.filter((x) => x === x && x !== null && x !== undefined).sort((x, y) => x - y); return s.length ? (s.length % 2 ? s[s.length >> 1] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : NaN; };
const far = []; // cells whose runs are over a millisecond apart
// the runs' values of one reading of one cell
const vals = (level, key, get) => runs[level].map((j) => { const c = j.cells[key]; try { return c ? get(c) : NaN; } catch { return NaN; } });
const cell = (level, key, get, what, d = 1) => {
  const v = vals(level, key, get).filter((x) => x === x && x !== null), m = med(v); if (!v.length) return { m: NaN, s: '–' };
  const spread = Math.max(...v) - Math.min(...v); if (spread > 1) far.push(`${NAME[level]}, ${key}, ${what}: ${v.map((x) => x.toFixed(2)).join(', ')} ms`);
  return { m, spread, s: `${m.toFixed(d)}${v.length > 1 ? ` ±${(spread / 2).toFixed(1)}` : ''}` };
};
const table = (head, rows) => ['| ' + head.join(' | ') + ' |', '|' + head.map((h, i) => (i ? ' ---: ' : ' --- ')).join('|') + '|', ...rows.map((r) => '| ' + r.join(' | ') + ' |')].join('\n');
const gpu = (c) => c.gpuMs, frame = (c) => c.frameMs.ms, whole = (c) => c.whole.ms;
const L = [];
// frame: the mean length of a frame over the cell. Uncapped, Chrome now and then holds frames back and hands them over in a
// burst; the held time and the burst cancel in a mean, and do not in a median, which the many short frames of a burst pull
// down (the review of order 010 found the median reading the sky at view 1 as 3.45 ms where the mean reads 2.15).
const some = Object.values(runs)[0][0];
L.push('# The headroom tables', '', `Made by \`node tools/measure/tables.mjs\` from \`docs/measure/data/headroom-run*-*.json\` (work order 010, Part B). Do not edit by hand. \`docs/measure/README.md\` says how the runs were made and how to read them.`, '',
  `One Mac (${some.chrome}, headless, the adapter the views check uses), window ${some.window}: the canvas is 1600 by 812, drawn at full size (1,299,200 pixels) and at 60% of the width (960 by 488, 468,480 pixels). ${LEVELS.map((l) => `${NAME[l]}: ${runs[l].length} run${runs[l].length > 1 ? 's' : ''} (${runs[l].map((j) => j.when.slice(0, 16).replace('T', ' ')).join(', ')} UTC)`).join('; ')}. Each cell was measured for ${some.measuredMs} ms. All times are milliseconds. Every figure is the median of the runs; "±" is half the distance between the highest and the lowest run.`, '');
// in short: the two readings side by side, the Inferred layer and the Found
L.push('## In short', '', 'For each detail level and layer: the engine\'s own GPU figure with the frame rate at the display\'s pace ("figure"), 16.7 ms less it ("left"), and the length of a frame with the frame rate uncapped ("cost"), at full size and at 60%. The last column is 13.6 ms, the figure above which the page\'s scaler lowers the size, less the figure at 60%: the room in the figure before the scaler would take a view under the views check\'s floor.', '');
for (const level of LEVELS) for (const lay of ['Inferred', 'Found']) {
  const quiet = far.length; // (the cells of these tables are listed once, by the tables below)
  L.push(`**${NAME[level]}, ${lay}**`, '', table(['view', 'figure, full size', 'left', 'cost, full size', 'figure, 60%', 'left', 'cost, 60%', '13.6 less the figure at 60%'], [1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => {
    const a = cell(level, `paced v${v} s1 ${lay} engine`, gpu, ''), b = cell(level, `uncapped v${v} s1 ${lay} passes`, frame, ''), c = cell(level, `paced v${v} s0.6 ${lay} engine`, gpu, ''), d = cell(level, `uncapped v${v} s0.6 ${lay} passes`, frame, '');
    return [v, a.s, (FRAME - a.m).toFixed(1), b.s, c.s, (FRAME - c.m).toFixed(1), d.s, (13.6 - c.m).toFixed(1)];
  })), '');
  far.length = quiet;
}
for (const level of LEVELS) {
  L.push(`## ${NAME[level]} detail`, '');
  // 1. the engine's own figure at the display's pace, and the headroom the order asks for
  L.push(`### ${NAME[level]}: the engine's GPU figure at the display's pace, and 16.7 less it`, '', 'What the stats line shows as "GPU", measured with the frame rate at the display\'s 60 a second. "left" is 16.7 ms less the figure.', '');
  L.push(table(['view', 'Inferred, full size', 'left', 'Inferred, 60%', 'left', 'Found, full size', 'left', 'Found, 60%', 'left'], [1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => [v, ...[['Inferred', 1], ['Inferred', 0.6], ['Found', 1], ['Found', 0.6]].flatMap(([lay, s]) => { const c = cell(level, `paced v${v} s${s} ${lay} engine`, gpu, 'engine GPU'); return [c.s, c.m === c.m ? (FRAME - c.m).toFixed(1) : '–']; })])), '');
  // 2. what a frame costs with the frame rate uncapped
  L.push(`### ${NAME[level]}: what a frame costs, the frame rate uncapped`, '', 'The length of a frame when the browser draws as fast as it can (the mean frame of each run). "left" is 16.7 ms less it.', '');
  L.push(table(['view', 'Inferred, full size', 'left', 'Inferred, 60%', 'left', 'Found, full size', 'left', 'Found, 60%', 'left'], [1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => [v, ...[['Inferred', 1], ['Inferred', 0.6], ['Found', 1], ['Found', 0.6]].flatMap(([lay, s]) => { const c = cell(level, `uncapped v${v} s${s} ${lay} passes`, frame, 'uncapped frame'); return [c.s, c.m === c.m ? (FRAME - c.m).toFixed(1) : '–']; })])), '');
  // 3. pass by pass, by finish, at the display's pace
  for (const s of [1, 0.6]) {
    L.push(`### ${NAME[level]}: pass by pass at the display's pace, Inferred, ${s === 1 ? 'full size' : '60%'}`, '', 'Each column is what the group adds to the frame: its finish less the finish of the group before it, counted from the frame\'s beginning. "before the scene" is the water texture, the sky table and the placing of the plants together. "whole" is the frame from its first timestamp to its last; "less the engine\'s" is that whole less the engine\'s own figure for the same cell, measured just before it with the engine\'s two timestamps: in each run the columns before it add up to the whole by construction (their medians over the runs, shown here, need not quite), so this is the check that the wider timestamps measure the same frame. "own times added" is the sum of every group\'s own time from its beginning to its end, which is not the whole (see the record). A share at or under 0.10 ms is at or under the step Chrome rounds a timestamp to, and is marked "≤ step".', '');
    L.push(table(['view', 'before the scene', 'scene', 'light shafts', 'bloom', 'composite', 'whole', 'less the engine\'s', 'own times added'], [1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => {
      const k = `paced v${v} s${s} Inferred passes`, e = (g) => (c) => c.groups[g].endsAt, before = (c) => Math.max(c.groups.water.endsAt, c.groups['sky table'].endsAt, c.groups['plant placing'] ? c.groups['plant placing'].endsAt : 0);
      const f = (get, step) => { const m = med(vals(level, k, get)); return m === m ? (step && m < 0.105 ? '≤ step' : m.toFixed(2)) : '–'; };
      const eng = med(vals(level, `paced v${v} s${s} Inferred engine`, gpu)), wh = med(vals(level, k, whole));
      return [v, f(before, 1), f((c) => e('scene')(c) - before(c), 1), f((c) => e('light shafts')(c) - e('scene')(c), 1), f((c) => e('bloom')(c) - e('light shafts')(c), 1), f((c) => e('composite')(c) - e('bloom')(c), 1), cell(level, k, whole, 'whole frame by the wider timestamps', 2).s, wh === wh && eng === eng ? (wh - eng > 0 ? '+' : '') + (wh - eng).toFixed(2) : '–', f((c) => c.sumOfGroups)];
    })), '');
  }
  // 4. inside the scene pass, by difference, uncapped
  for (const s of [1, 0.6]) {
    L.push(`### ${NAME[level]}: inside the scene pass by difference, Inferred, ${s === 1 ? 'full size' : '60%'}, uncapped`, '', `"frame" is the frame as it is (the mean of its two measurements in the cell). Each kind's column is the frame as it is less the frame with that kind left out of the scene pass: what the frame gains when the kind is drawn. "twice" is the second measurement of the frame as it is less the first, the largest of the runs: the noise of the cell. A kind's cost is a number only where every run's difference is larger than that run's own "twice" and the runs agree on its sign; otherwise it reads "inside the noise".${s === 1 ? ' "shadow maps" is the frame with both shadow maps drawn in every frame, as while the hour or the date moves, less the frame as it is.' : ''}`, '');
    L.push(table(['view', 'frame', 'town', 'plants', 'sea', 'land', 'sky', 'twice', ...(s === 1 ? ['shadow maps'] : [])], [1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => {
      const at = `uncapped v${v} s${s} Inferred`, per = runs[level].map((j) => { const g = (w) => { const c = j.cells[`${at} ${w}`]; return c && c.frameMs ? c.frameMs.ms : NaN; }; const a = g('passes'), b = g('passes again'), base = (a + b) / 2; return { base, twice: b - a, sh: g('shadows') - base, k: Object.fromEntries(['town', 'plants', 'sea', 'land', 'sky'].map((n) => [n, base - g('without ' + n)])) }; });
      const ok = per.filter((p) => p.base === p.base), sure = (get) => { const d = ok.map((p) => [get(p), p.twice]).filter(([x]) => x === x); if (!d.length) return '–'; const m = med(d.map(([x]) => x)); return d.every(([x, t]) => Math.abs(x) > Math.abs(t) && Math.sign(x) === Math.sign(m)) ? (m > 0 ? '+' : '') + m.toFixed(2) : 'inside the noise'; };
      const tw = ok.map((p) => p.twice).sort((a, b) => Math.abs(b) - Math.abs(a))[0];
      return [v, ok.length ? med(ok.map((p) => p.base)).toFixed(2) : '–', ...['town', 'plants', 'sea', 'land', 'sky'].map((n) => sure((p) => p.k[n])), tw === undefined ? '–' : (tw > 0 ? '+' : '') + tw.toFixed(2), ...(s === 1 ? [sure((p) => p.sh)] : [])];
    })), '');
  }
  // 5. how the cost follows the pixels
  L.push(`### ${NAME[level]}: the cost against the pixel count, views 1 and 9, Inferred`, '', 'The render scale held at 40%, 60%, 80% and 100% of the canvas\'s width: 207,360, 468,480, 832,000 and 1,299,200 pixels.', '');
  L.push(table(['view', 'reading', '40%', '60%', '80%', '100%'], [1, 9].flatMap((v) => [[v, 'the engine\'s whole frame, paced', ...[0.4, 0.6, 0.8, 1].map((s) => cell(level, `paced sweep v${v} s${s}`, whole, 'whole frame (sweep)', 2).s)], [v, 'a frame, uncapped', ...[0.4, 0.6, 0.8, 1].map((s) => cell(level, `uncapped sweep v${v} s${s}`, frame, 'uncapped frame (sweep)', 2).s)]])), '');
  // 6. the JavaScript's own time
  const js = runs[level].flatMap((j) => Object.entries(j.cells).filter(([k, c]) => k.startsWith('paced') && c && c.jsMs != null).map(([, c]) => c.jsMs));
  L.push(`### ${NAME[level]}: the JavaScript's own time for a frame`, '', `The page's frame() from its first line to its last, at the display's pace, full size. Over all ${js.length} paced cells: median ${med(js).toFixed(2)} ms, lowest ${Math.min(...js).toFixed(2)}, highest ${Math.max(...js).toFixed(2)}. (Uncapped, the page's script waits inside the frame for the GPU, so its time there is not the script's own.)`, '',
    table(['layer', '1', '2', '3', '4', '5', '6', '7', '8', '9'], ['Inferred', 'Found'].map((lay) => [lay, ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => { const m = med(vals(level, `paced v${v} s1 ${lay} passes`, (c) => c.jsMs)); return m === m ? m.toFixed(2) : '–'; })])), '');
}
L.push('## Cells whose runs are more than a millisecond apart', '', 'Whole-frame cells only: the engine\'s figure, the whole frame by the wider timestamps, the uncapped frame and the sweeps. The shares of single passes and the cells with a kind left out are not checked here.', '', far.length ? far.map((f) => '- ' + f).join('\n') : 'None.', '');
const problems = Object.values(runs).flat().flatMap((j) => j.problems.map((p) => `${NAME[j.level]}, run ${j.run}: ${p}`));
L.push('## Problems the page logged during the runs', '', problems.length ? problems.map((p) => '- ' + p).join('\n') : 'None.', '');
writeFileSync(OUT, L.join('\n'));
console.log(`${path.relative(ROOT, OUT)}: ${LEVELS.map((l) => `${NAME[l]} ${runs[l].length} run(s)`).join(', ')}; ${far.length} cell(s) over a millisecond apart; ${problems.length} problem(s) logged`);
