// ============================================================================
// development tools: only in dev.html (npm run build:dev), never in index.html
// ============================================================================
//   F    fly the camera along the scripted path (FLY in main.js), one minute through the whole world
//   B    the same flight as a benchmark: the resolution stays fixed, every frame is timed, the result is shown at the end
//   F, B or 1-9 during a flight stop it
//   dev.look(x, y, z, tx, ty, tz), dev.hour(h), dev.day(d, now), dev.F: for scripts that take pictures (y is an absolute height)
//   dev.sky(): the instant in both forms of the date and where the sun, the moon and the planets stand; dev.lookAt(name):
//   turn the camera to one of them; dev.gaze(az, alt): turn it to a compass direction and a height, in degrees
//   dev.layer(n, now), dev.year(y), dev.pick(choice, option): the layer, the year and the chooser, for scripts;
//   dev.at(0.4) holds the layer part of the way through a change, for a still picture of a fade
//   dev.hold(1) keeps the resolution full, so that a slower state shows as more milliseconds and not as fewer pixels;
//   dev.time(ms) times the frames for ms; dev.change(n) changes the layer and times every frame until the change is over.
//   tools/town/layers.mjs uses the three to measure the layers (docs/layers/README.md).
//   dev.counts() resolves to how many plants are in each of the five lists this frame (work order 005).
//   dev.dig(y, now) pins the dig (work order 009) at a year (1967 ... 1995), 'before', 'not dated' or 'today', or at a step
//   (0 ... 10, fractions too: a still part of the way through a step); with now it is there at once. dev.play() plays the dig
//   and times every frame until it is back at today, as dev.change does for a layer.
//   Work order 010 (docs/measure/README.md): dev.passes(ms) times each group of passes of a frame by itself, with a wider
//   set of timestamps than the engine's two; dev.leave(kind) leaves one kind of thing out of the scene pass ('town',
//   'plants', 'sea', 'land', 'sky'; '' puts it back), so that its cost can be taken by difference; dev.shadows(1) draws
//   both shadow maps in every frame, as while the sun moves. dev.change and dev.play also list every frame over 100 ms.
//   tools/measure/headroom.mjs and tools/measure/changes.mjs use them.
//
// THE CHOOSER (work order 004). Three choices are Chad's, and the panel at the foot of the screen names each and the
// option in force in plain words; a click or the key shown beside it goes to the next option. What the released page does
// is the option marked "built" (TONE, CROSS and LIFT in main.js): Chad chose 1D, 2A and 3A on 2026-12-02. docs/layers/README.md has what each costs.
//   U, I    the year back and on by 25 (no control in the released page: nothing in the world is dated). To show that the
//           year's plumbing works, DATED below gives four buildings years of their own HERE ONLY. They are dice, not evidence.
{
  const CH = [
    { name: 'The plain tones of Found', key: 'Z', code: 'KeyZ', at: 0, opts: [['Plaster on stone', 'white buildings on land a third deeper, a warm grey', [0.2, 0.193, 0.176], [0.33, 0.32, 0.295]], ['Plaster on card', 'white buildings on a dark neutral ground, as a model on its board', [0.16, 0.158, 0.15], [0.33, 0.32, 0.295]], ['Plaster on slate', 'white buildings on blue-grey land, as in a drawing', [0.14, 0.16, 0.19], [0.32, 0.32, 0.31]]], set: (o) => { TONE = o[2]; TONEB = o[3] || o[2]; } },
    { name: 'The wave crosses the town in', key: 'V', code: 'KeyV', at: 0, opts: [['3 seconds', 'brisk', 3], ['5 seconds', 'unhurried', 5], ['10 seconds', 'slow enough to follow house by house', 10]], set: (o) => { CROSS = o[2]; } },
    { name: 'A viewer standing where a house appears', key: 'C', code: 'KeyC', at: 0, opts: [['is lifted to its roof', 'never inside a wall', 1], ['is left inside it', 'its walls are not solid for them until they walk out', 0]], set: (o) => { LIFT = o[2]; } },
    // work order 005: three more (tools/plants/rules.json, 'choices'; docs/plants/README.md). The released page does the option marked "built".
    { name: 'The ground in late May is', key: 'G', code: 'KeyG', at: PLANT.leanAt, opts: [['as lowland Crete', 'the Cretan year as it is', 0], ['two weeks ahead of Crete', 'the dry season comes two weeks sooner and its cover is a fifth thinner', 1], ['four weeks ahead of Crete', 'four weeks sooner, and its cover nearly half thinner', 2]], set: (o) => { LEAN = o[2]; } },
    { name: 'The wild cover is', key: 'N', code: 'KeyN', at: PLANT.covAt, opts: [['thin', 'about 12% of the ground under shrubs', 0], ['open', 'about 30%', 1], ['thick', 'about 60%', 2]], set: (o) => { COVER = o[2]; } },
    // work order 009: two more (tools/town/town.json, layers.dig; docs/layers/README.md). The released page does the option marked "built".
    { name: 'The dig plays', key: 'O', code: 'KeyO', at: ['every', 'first', 'control'].indexOf(TOWND.plays), opts: [['every time Found is chosen', 'from before the first year to today', 'every'], ['the first time Found is chosen in a visit', 'and after that only by the control', 'first'], ['only by the control', 'the Play button or R', 'control']], set: (o) => { PLAYS = o[2]; played = 0; } },
    { name: 'A play of the dig takes', key: ';', code: 'Semicolon', at: TOWND.play === 3 ? 0 : 1, opts: [['3 seconds', "the wave's time across the town", 3], ['8 seconds', 'about a second for each dated year', 8]], set: (o) => { PLAY = o[2]; } },
    { name: 'A walker and a tree: the walker', key: 'J', code: 'KeyJ', at: PLANT.trunks, opts: [['walks through it', 'nothing that grows stops a walker', 0], ['is stopped by its trunk', 'in this development page only: the trunks near the walker are read back from the graphics card', 1]], set: (o) => { TRUNKS = o[2]; } },
  ], BUILT = CH.map((c) => c.at);
  // ---- work order 005: how many plants are placed (dev.counts()), and trunks that stop a walker. The plants exist only on
  // the graphics card, so the nearest crowns' list is read back a few times a second (this allocates: development page only).
  let TRUNKS = 0, nTr = 0, rbN = 0, rbP = null;
  const rb = device.createBuffer({ size: 112 + 1024 * 32, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ }), TR = new Float32Array(1024 * 3), CNT = new Uint32Array(5);
  const readPlants = () => rbP || (rbP = (() => {
    const e = device.createCommandEncoder(); e.copyBufferToBuffer(indPl, 0, rb, 0, 112); e.copyBufferToBuffer(instPl, 0, rb, 112, 1024 * 32); Q.submit([e.finish()]);
    return rb.mapAsync(GPUMapMode.READ).then(() => {
      const u = new Uint32Array(rb.getMappedRange(0, 112)), f = new Float32Array(rb.getMappedRange(112, 1024 * 32));
      for (let i = 0; i < 5; i++) CNT[i] = u[i * 4 + 1];
      nTr = 0;
      // a trunk: a crown of the two larger sizes of plant whose trunk is at least 4 cm thick; a walker is 25 cm wider
      for (let i = 0; i < min(CNT[0], 1024); i++) { const k = floor(f[i * 8 + 4]), r = PLB[32 + k * 24 + 7] * f[i * 8 + 3]; if (PLB[32 + k * 24] % 4 >= 2 && r > 0.04) { TR[nTr * 3] = f[i * 8]; TR[nTr * 3 + 1] = f[i * 8 + 2]; TR[nTr * 3 + 2] = r + 0.25; nTr++; } }
      rb.unmap(); rbP = null; return Array.from(CNT);
    });
  })());
  // (a trunk is a wall to a walker outside it; one who stands where a tree appears can walk out)
  const solid0 = solid;
  solid = (x, z) => {
    let s = solid0(x, z);
    if (TRUNKS) for (let i = 0; i < nTr; i++) { const r = TR[i * 3 + 2] ** 2; if ((x - TR[i * 3]) ** 2 + (z - TR[i * 3 + 1]) ** 2 < r && (F[CX] - TR[i * 3]) ** 2 + (F[CZ] - TR[i * 3 + 1]) ** 2 >= r) s += 9; }
    return s;
  };
  const panel = document.createElement('div');
  panel.style.cssText = 'position:absolute;left:1.2em;bottom:1em;font:.78em/1.5 ui-monospace,monospace;text-shadow:0 1px 4px #000;background:#03131cb3;border-radius:.6em;padding:.6em .9em;max-width:46em';
  body.append(panel);
  const pick = (i, k) => { const c = CH[i]; c.at = k === undefined ? (c.at + 1) % c.opts.length : k; c.set(c.opts[c.at]); paint(); return c.opts[c.at][0]; };
  const paint = () => {
    panel.replaceChildren(...['Choices for Chad (work orders 004, 005 and 009). Click a line, or press its key, for the next option.', ...CH.map((c) => `[${c.key}]  ${c.name}: ${c.opts[c.at][0].toUpperCase()} (${c.opts[c.at][1]})${c.at === BUILT[CH.indexOf(c)] ? '  · built' : ''}   — ${c.at + 1} of ${c.opts.length}`), `[K] layer: ${['Found', 'Inferred', 'Imagined'][layTo] || 'held at ' + layTo}   [U] [I] year: ${yearTo} BCE (four buildings are dated here, by dice)   [,] [.] [R] dig: ${capAt >= DTODAY ? 'today' : capAt === 0 ? 'before' : capAt === DND ? 'not dated' : TOWND.years[capAt - 1]}${playing ? ' (playing)' : ''}`]
      .map((t, i) => { const d = document.createElement('div'); d.textContent = t; if (i > 0 && i <= CH.length) { d.style.cursor = 'pointer'; d.onclick = () => pick(i - 1); } else d.style.opacity = i ? 1 : 0.7; return d; }));
    panel.style.display = menu || dev.quiet ? 'none' : ''; // (dev.quiet = 1 hides the panel, for a clean picture)
  };
  setInterval(paint, 400);
  // four buildings with years of their own, for the development build only: [building's number, first year, last year] (BCE)
  const DATED = [[40, 1640, 0], [120, 1660, 1600], [200, 9999, 1620], [300, 1700, 1610]]; // (all four stand in 1628)
  for (const [id, a, b] of DATED) { TBU[id * 4 + 2] = a; TBU[id * 4 + 3] = b; }
  Q.writeBuffer(uboTab, 0, TBU); showAll();
  addEventListener('keydown', (e) => {
    if (menu || e.repeat) return;
    const c = CH.findIndex((q) => q.code === e.code);
    if (c >= 0) pick(c); else if (e.code === 'KeyU') setYear(yearTo + 25); else if (e.code === 'KeyI') setYear(yearTo - 25);
  });
  const LOGN = 1 << 16, logFrame = new Float32Array(LOGN), logGpu = new Float32Array(LOGN);
  let flying = false, bench = false, last = 0, nFrame = 0, nGpu = 0;
  const stop = () => { flying = bench = false; dynT = 0; };
  const report = () => {
    const st = (a, n) => { const s = Array.from(a.subarray(0, n)).sort((x, y) => x - y); let sum = 0; for (const v of s) sum += v; return { n, avg: sum / n, p99: s[min(n - 1, floor(n * 0.99))], max: s[n - 1] }; };
    const fm = (o) => `avg ${o.avg.toFixed(2)}  p99 ${o.p99.toFixed(2)}  max ${o.max.toFixed(2)} ms`;
    const f = st(logFrame, nFrame);
    info.textContent = `Fly-through ${W}x${H}, ${f.n} frames\nframe  ${fm(f)}\nGPU    ${nGpu ? fm(st(logGpu, nGpu)) : 'timestamp-query unavailable'}`;
  };
  // ---- timing: every frame's length and the GPU's time for it (the engine's own timestamp queries), into two fixed arrays
  const TN = 1 << 15, tF = new Float32Array(TN), tG = new Float32Array(TN), tL = new Float32Array(TN), tD = new Float32Array(TN); let tn = -1, tEnd = 0, tTo = -1, tLast = 0, tDone = null, held = 0, tHeap = 0;
  const heapNow = () => (performance.memory ? performance.memory.usedJSHeapSize : null);
  const tStat = () => {
    const n = tn, f = Array.from(tF.subarray(0, n)), g = Array.from(tG.subarray(0, n)).sort((a, b) => a - b), sum = (a) => a.reduce((p, q) => p + q, 0);
    // the lowest frame rate over any half second: the frames that ended in it
    let low = 1e9; for (let i = 0, j = 0, w = 0; i < n; i++) { w += f[i]; while (w - f[j] >= 500) w -= f[j++]; if (w >= 500) low = min(low, (i - j + 1) * 1000 / w); }
    let w = 0, o25 = 0, o33 = 0; for (let i = 0; i < n; i++) { if (f[i] > f[w]) w = i; if (f[i] > 25) o25++; if (f[i] > 33) o33++; }
    // (work order 010) every frame over 100 ms: when it came, the layer and the dig's step then; and the heap, not collected
    const long = []; for (let i = 0, t = 0; i < n; i++) { if (f[i] > 100) long.push({ ms: +f[i].toFixed(1), atSeconds: +(t / 1000).toFixed(2), layer: +tL[i].toFixed(3), dig: +tD[i].toFixed(3) }); t += f[i]; }
    return { framesOver100Ms: long.length, long, heapBefore: tHeap, heapAfter: heapNow(), frames: n, slowestFrameAtSeconds: +(sum(f.slice(0, w)) / 1000).toFixed(2), layerThen: +tL[w].toFixed(3), framesOver25Ms: o25, framesOver33Ms: o33, meanFrameMs: +(sum(f) / n).toFixed(2), seconds: +(sum(f) / 1000).toFixed(2), fps: +(n * 1000 / sum(f)).toFixed(1), fpsLowestHalfSecond: low > 1e8 ? null : +low.toFixed(1), slowestFrameMs: +Math.max(...f).toFixed(1), gpuMs: +(sum(g) / n).toFixed(2), gpuP95Ms: +g[min(n - 1, floor(n * 0.95))].toFixed(2), gpuMaxMs: +g[n - 1].toFixed(2), res: `${W}x${H}` };
  };
  const time = (ms = 3000, settle = 700) => new Promise((done) => setTimeout(() => { tn = 0; tTo = -1; tEnd = performance.now() + ms; tLast = 0; tDone = done; }, settle));
  const change = (to) => new Promise((done) => { tHeap = heapNow(); setLayer(to, 1); tn = 0; tTo = to; tEnd = 0; tLast = 0; tDone = done; });
  // (a play of the dig: timed until it is back at today and nothing is fading; tTo -2 marks it)
  const playTimed = () => new Promise((done) => { tHeap = heapNow(); play(); tn = 0; tTo = -2; tEnd = 0; tLast = 0; tDone = done; });
  const digStep = (y) => (y === 'before' ? 0 : y === 'not dated' ? DND : y === 'today' ? DTODAY : y >= 1000 ? TOWND.years.indexOf(y) + 1 || NaN : y);
  // ---- work order 010, Part B: what each group of passes costs (docs/measure/README.md). Development page only.
  // The engine times a whole frame with two timestamps (main.js, "timing"). While dev.passes() runs, a second set of 18
  // gives each group its own pair: the first pass of a group writes its beginning, the last its end. The engine's own two
  // descriptors (tsBegin, tsEnd) are pointed at the wider set for that time, so its own figure, F[GPU], stands still; the
  // whole frame is read here from the same two moments (the water's beginning, the composite's end). The set is resolved
  // in a second command buffer after the frame's own. On the GPU this was written on (Apple, Metal) a pass's own time, from
  // its beginning to its end, is not the time the GPU spent on it: the passes' times overlap, and their sum is about three
  // times the whole frame (docs/measure/README.md). So each group's finish is kept as well, counted from the frame's
  // beginning: what a group adds to the frame is its finish less the finish of the group before it.
  // Three groups are not drawn in every frame: the sun's shadow map (only
  // while the hour, the date or the year moves), the town's (then, and in every frame of a fade) and the placing of the plants (not
  // in Found): a frame's figure for one is kept only if render() drew it, by render()'s own rule, worked out again below.
  const GROUPS = ['water', 'sky table', 'sun shadow', 'town shadow', 'plant placing', 'scene', 'light shafts', 'bloom', 'composite'], NQ = 18, PN = 4096;
  const ppT = new Float32Array(10 * PN), ppE = new Float32Array(9 * PN), ppF = new Float32Array(4 * PN), q2Read = []; let pp = 0, ppN = -1, ppBad = 0, forceSh = 0, ppGen = 0, qs2 = null, q2Res = null, jsOn = 0, jsS = 0, jsN = 0, jsL = 0;
  const tw = (b, e) => { const o = { querySet: qs2 }; if (b >= 0) o.beginningOfPassWriteIndex = b; if (e >= 0) o.endOfPassWriteIndex = e; return o; };
  let TW = null;
  if (hasTS) {
    qs2 = device.createQuerySet({ type: 'timestamp', count: NQ }); q2Res = device.createBuffer({ size: NQ * 8, usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC });
    TW = { w4: tw(-1, 1), sky: tw(2, 3), sun: tw(4, 5), town: tw(6, 7), place: { timestampWrites: tw(8, 9) }, scene: tw(10, 11), rays: tw(12, -1), blur: tw(-1, 13), b0: tw(14, -1), b1: tw(-1, 15) };
    for (let i = 0; i < 6; i++) {
      const o = { b: device.createBuffer({ size: NQ * 8, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST }), busy: false, ran: 0, gen: 0, done: null };
      o.done = () => {
        const a = new BigInt64Array(o.b.getMappedRange()), ms = (i0, i1) => Number(a[i1] - a[i0]) / 1e6;
        // (a reading asked for before this cell began belongs to another cell, and is let go)
        if (ppN >= 0 && ppN < PN && o.gen === ppGen) {
          // (Chrome's own note: a GPU may reset its counter now and then; a frame with a figure below 0 or over a second is dropped)
          let ok = 1; for (let g = 0; g < 9; g++) { if (g > 1 && g < 5 && !(o.ran & 1 << g - 2)) continue; const v = ms(g * 2, g * 2 + 1); if (v < 0 || v > 1e3) ok = 0; }
          const w = ms(0, 17); if (w < 0 || w > 1e3) ok = 0;
          if (ok) { for (let g = 0; g < 9; g++) { const no = (g === 2 && !(o.ran & 1)) || (g === 3 && !(o.ran & 2)) || (g === 4 && !(o.ran & 4)); ppT[g * PN + ppN] = no ? NaN : ms(g * 2, g * 2 + 1); ppE[g * PN + ppN] = no ? NaN : ms(0, g * 2 + 1); } ppT[9 * PN + ppN] = w; ppN++; } else ppBad++;
        }
        o.b.unmap(); o.busy = false;
      };
      q2Read.push(o);
    }
    // the placing of the plants begins its pass with no descriptor: while the passes are timed, it is given one
    const bcp = GPUCommandEncoder.prototype.beginComputePass;
    GPUCommandEncoder.prototype.beginComputePass = function (d) { return bcp.call(this, pp ? TW.place : d); };
  }
  const ppSet = (on) => {
    pp = on;
    tsBegin.querySet = on ? qs2 : qs; tsEnd.querySet = on ? qs2 : qs; tsEnd.endOfPassWriteIndex = on ? 17 : 1;
    if (on) tsEnd.beginningOfPassWriteIndex = 16; else delete tsEnd.beginningOfPassWriteIndex;
    waterPass[4].timestampWrites = on ? TW.w4 : undefined; passSky.timestampWrites = on ? TW.sky : undefined; passShadow.timestampWrites = on ? TW.sun : undefined; passTownSh.timestampWrites = on ? TW.town : undefined;
    if (!on) passScene.timestampWrites = passRays.timestampWrites = passBlur.timestampWrites = bloomPass[0].timestampWrites = bloomPass[bloomPass.length - 1].timestampWrites = undefined;
  };
  const ppStat = (A, o, n) => { const s = []; for (let i = 0; i < n; i++) if (A[o + i] === A[o + i]) s.push(A[o + i]); if (!s.length) return null; s.sort((a, b) => a - b); let t = 0; for (const v of s) t += v; return { ms: +(t / s.length).toFixed(3), median: +s[s.length >> 1].toFixed(3), p10: +s[floor(s.length * 0.1)].toFixed(3), p90: +s[floor(s.length * 0.9)].toFixed(3), frames: s.length }; };
  // dev.passes(ms): resolves to each group's own time and its finish (mean and median over ms), the whole frame's from
  // the same timestamps, the sum of the groups' own times, the length of a frame as the page saw it (frameMs: the cost of
  // a frame when the browser's frame rate is uncapped), the JavaScript's own time for a frame, and the frame rate.
  // With the frame rate uncapped the timestamps do not come back to the page (the read-backs wait for a pause that never
  // comes), so the groups and the whole are null and frameMs is the reading. About once a second the browser then holds
  // the page's frames back for some 0.2 s and hands them over in a burst, a fraction of a millisecond apart: so
  // frameMs.typical is the mean of the frames that are neither (from 0.4 of the median up to 50 ms), frameMs.stalls
  // counts the frames of 50 ms and over, and frameMs.burst those under 0.4 of the median.
  const passes = (ms = 2500, settle = 600) => new Promise((done) => {
    if (!hasTS) { done(null); return; }
    ppSet(1);
    setTimeout(() => {
      ppGen++; ppN = ppBad = jsS = jsN = jsL = 0; jsOn = 1; const t0 = performance.now();
      setTimeout(() => {
        const n = ppN, secs = (performance.now() - t0) / 1000, groups = {}; let sum = 0; ppN = -1; jsOn = 0; ppSet(0);
        GROUPS.forEach((g, i) => { const own = ppStat(ppT, i * PN, n), end = ppStat(ppE, i * PN, n); groups[g] = own && { ms: own.ms, median: own.median, endsAt: end.ms, endsAtMedian: end.median, frames: own.frames }; if (own) sum += own.ms; });
        const whole = ppStat(ppT, 9 * PN, n);
        done({ groups, whole, sumOfGroups: +sum.toFixed(3), frameMs: frameStat(min(jsN - 1, 4 * PN)), frames: n, dropped: ppBad, jsMs: jsN ? +(jsS / jsN).toFixed(3) : null, fps: +(jsN / secs).toFixed(1), res: `${W}x${H}`, left: leftOut || 'nothing', shadowsForced: forceSh });
      }, ms);
    }, settle);
  });
  const frameStat = (n) => { const o = ppStat(ppF, 0, n); if (!o) return null; let t = 0, k = 0, st = 0; const lo = 0.4 * o.median; for (let i = 0; i < n; i++) { if (ppF[i] >= 50) st++; else if (ppF[i] >= lo) { t += ppF[i]; k++; } } o.typical = k ? +(t / k).toFixed(3) : null; o.stalls = st; o.burst = n - k - st; return o; };
  // the JavaScript's own time for a frame: frame() from its first line to its last (it allocates nothing: two clock
  // readings), and the length of every frame, from the time the browser gave one frame to the time it gave the next
  const frame0 = frame;
  frame = (now) => { if (!jsOn) { frame0(now); return; } const t = performance.now(); frame0(now); jsS += performance.now() - t; if (jsL && jsN <= 4 * PN) ppF[jsN - 1] = now - jsL; jsL = now; jsN++; };
  // dev.leave(kind): the draws of one kind of thing in the scene pass are not made (its pipelines are known; a draw made
  // while one of them is set is dropped). What the kind hid is then drawn in its place, so a difference is the cost of the
  // frame with the kind against the frame without it, not the kind's own fragments alone.
  let leftOut = '', skip = null, cur = null, patched = 0;
  const leave = (kind) => {
    if (!patched) {
      patched = 1; const RP = GPURenderPassEncoder.prototype, sp = RP.setPipeline, d0 = RP.draw, d1 = RP.drawIndexed, d2 = RP.drawIndirect;
      RP.setPipeline = function (p) { cur = p; return sp.call(this, p); };
      RP.draw = function (a, b, c, d) { if (!skip || !skip.has(cur)) return d0.call(this, a, b, c, d); };
      RP.drawIndexed = function (a, b, c, d, e) { if (!skip || !skip.has(cur)) return d1.call(this, a, b, c, d, e); };
      RP.drawIndirect = function (a, b) { if (!skip || !skip.has(cur)) return d2.call(this, a, b); };
    }
    const K = { town: [pTown, pTownF], plants: [...pPl, ...pPlF, pPlS], sea: [pSea], land: [pTerrain], sky: [pSky, pStar] };
    if (kind && !K[kind]) return 'no such kind: ' + kind;
    leftOut = kind || ''; skip = kind ? new Set(K[kind]) : null; return leftOut || 'nothing';
  };
  // frame() moves the free camera and then calls render(): step in between and put the camera on the path instead
  const draw0 = render;
  const draw = () => {
    let slot = null;
    if (forceSh) shadowAt = -1;
    if (pp) {
      passScene.timestampWrites = TW.scene; passRays.timestampWrites = TW.rays; passBlur.timestampWrites = TW.blur; bloomPass[0].timestampWrites = TW.b0; bloomPass[bloomPass.length - 1].timestampWrites = TW.b1;
      const mv = shadowAt !== F[HOUR] || shDay !== F[DAY] || shSky !== F[YEAR], ran = (mv ? 1 : 0) | (mv || shLay !== Math.fround(F[LAY]) || shYear !== Math.fround(F[YEAR]) || shDig !== F[DIG] ? 2 : 0) | (F[LAY] > 0 ? 4 : 0);
      // (only in a frame where the engine writes its two timestamps: it leaves them out when its own read-backs are all busy)
      if (qRead.some((o) => !o.busy)) for (const o of q2Read) if (!o.busy) { slot = o; o.ran = ran; o.gen = ppGen; break; }
    }
    draw0();
    if (slot) { const e = device.createCommandEncoder(); e.resolveQuerySet(qs2, 0, NQ, q2Res, 0); e.copyBufferToBuffer(q2Res, 0, slot.b, 0, NQ * 8); Q.submit([e.finish()]); slot.busy = true; slot.b.mapAsync(GPUMapMode.READ).then(slot.done); }
  };
  render = () => {
    if (held) dynT = -Infinity;
    if (TRUNKS && ++rbN % 8 === 0) readPlants();
    if (tn >= 0) {
      const now = performance.now();
      if (tLast && tn < TN) { tF[tn] = now - tLast; tL[tn] = F[LAY]; tD[tn] = F[DIG]; tG[tn++] = F[GPU]; }
      tLast = now;
      if (tTo >= 0 && !tEnd && F[LAY] === tTo && !fading) tEnd = now + 300; // (a little past the end, for the last shadow map)
      if (tTo === -2 && !tEnd && !playing && digWait === -1 && F[DIG] === DTODAY && !fading) tEnd = now + 300;
      if (tEnd && now > tEnd) { const r = tStat(); tn = -1; tDone(r); }
    }
    if (flying) {
      const dtr = F[LAST] - last; last = F[LAST];
      F[FLT] += min(dtr / 1000, 0.1); flyAt();
      if (bench) { if (nFrame < LOGN) logFrame[nFrame++] = dtr; if (F[GPU] > 0 && nGpu < LOGN) logGpu[nGpu++] = F[GPU]; }
      if (F[FLT] >= FLYT) { if (bench) report(); stop(); }
    }
    draw();
  };
  addEventListener('keydown', (e) => {
    if (menu || e.repeat) return;
    if (e.code === 'KeyF' || e.code === 'KeyB') {
      if (flying) stop();
      else {
        flying = true; bench = e.code === 'KeyB'; F[FLT] = 0; last = F[LAST]; nFrame = nGpu = 0;
        // a benchmark hides the stats line and holds the resolution: dynT at -Infinity keeps frame() from tuning it
        if (bench) { hud = false; info.textContent = ''; dynT = -Infinity; }
      }
    } else if (/Digit[1-9]/.test(e.code)) stop();
  });
  // (the dev page's own line of work order 003 sits at the bottom right: its caption of the dig goes just above it)
  $('dc').style.bottom = '3.2em';
  const askSaid = () => ({ kind: ['nothing', 'building', 'ground', 'sky'][askK], row: askK === 1 ? askN : null, id: askK === 1 ? TOWNK.recs[recOf[askN]].i : askK === 2 ? LANDK[askN].i : askK === 3 ? (askN < 7 ? SAY.bodies[askN] : askN === 10 ? 'milky' : askN < 100 ? ['pleiades', 'hyades', 'bootes', 'dog', 'orion', 'bear'][askN - 20] : SKYK.stars[askN - 100][0]) : null, at: [...AK].map((v) => +v.toFixed(2)), open: !card.hidden, more: !ckL.hidden, text: card.hidden ? '' : [ckT.firstChild.data + (ckM.textContent && ' · ' + ckM.textContent), ckS.textContent, ...ckP.filter((p) => !p.hidden).map((p) => p.textContent), ...ckD.filter(([t]) => !t.hidden).map(([t, d]) => t.textContent + ': ' + d.textContent)].join(' | ') });
  window.dev = { counts: readPlants, look: lookAt, hour: (h) => { named = 0; hourTo = F[HOUR] = h; }, F, hAt, solid, pick, tone: (land, bld) => { TONE = land; TONEB = bld || land; return 1; }, year: setYear, day: (d, now) => { setDay(d); if (now) { F[DAY] = dayTo; if (named) hourTo = F[HOUR] = hourOf(tIdx, dayTo, F[YEAR]); } return $('z').textContent; }, time, change, hold: (on) => { held = on; pix = DW * DH; resize(); return `${W}x${H}`; }, layer: (n, now) => { setLayer(n, 1); if (now) { F[LAY] = n; showAll(); } return n; }, passes, leave, shadows: (on) => { forceSh = on ? 1 : 0; return forceSh; }, groups: GROUPS, dig: (y, now) => { const k = digStep(y); if (!(k >= 0 && k <= DTODAY)) return 'no such step: ' + y; setDig(k); if (now) { digWait = -1; F[DIG] = digTo = k; showAll(); } return k; }, play: playTimed, at: (v) => { layTo = F[LAY] = v; showAll(); return v; },
    state: () => ({ walk, show, yaw: +F[YAW].toFixed(4), pitch: +F[PIT].toFixed(4), x: F[CX], y: F[CY], z: F[CZ], feet: F[FEET], sea: F[HSEA], ground: hAt(F[CX], F[CZ]), top: tAt(F[CX], F[CZ]), layer: +F[LAY].toFixed(3), dig: +F[DIG].toFixed(3), digShown: capAt >= DTODAY ? 'today' : capAt === 0 ? 'before' : capAt === DND ? 'not dated' : TOWND.years[capAt - 1], caption: capOn, asked: askSaid(), homer, homerText: !$('hl').hidden && getComputedStyle($('hl')).display !== 'none', place: { lat: +(GEO[1] - F[CZ] / GEO[3]).toFixed(6), lon: +(GEO[0] + F[CX] / GEO[2]).toFixed(6), dir: +(((F[YAW] * 180 / PI) % 360 + 360) % 360).toFixed(2) }, waiting: digWait, playing, fading, year: F[YEAR], day: +F[DAY].toFixed(2), hour: +F[HOUR].toFixed(3), building: ((i, j) => (i < 0 || j < 0 || i >= TGW || j >= TGH ? 0 : TGRID[j * TGW + i]))(floor((F[CX] - TGX) / TCELL), floor((F[CZ] - TGZ) / TCELL)), inside: ghost, sky: dev.sky() }),
    // ASKING (work order 012): ask along a line from a place in the world, or along the middle of the view when no place is
    // given; the same code the key and the tap run. Returns askSaid(): what answered, its record's id, and the card's text.
    ask: (x, y, z, dx, dy, dz) => { if (x === undefined) { askOff(); askAt(0, 0); return askSaid(); } const l = hypot(dx, dy, dz); askFrom(x, y, z, dx / l, dy / l, dz / l); return askSaid(); },
    // the town's table and grid as the page holds them, for scripts that choose where to stand (tools/known/states.mjs)
    town: { grid: TGRID, x: TGX, z: TGZ, w: TGW, h: TGH, cell: TCELL, rows: TROW, shown: SHOWN, rec: recOf, K: TOWNK, rooms: TB.rooms }, landAt, askAt,
    // the sky's part: where the page draws what has this number (skSeen) and whether it is in the picture; Homer's lines on or off
    skyAt: (n) => { const seen = skSeen(n); return { seen, d: [...DV], stars: +starOn.toFixed(3) }; }, skyNames: () => SKYK.stars.map((s) => s[0]), homer: (on) => { setHomer(on); return homer; }, discs: (n) => { setDiscs(n); return n; },
    // THE ONE WAY TO A PLACE (work order 012, Part D): what placeAt() returns, and the list's Go to the place numbered k
    place: placeAt, go: (k) => goTo(TOWNK.list[k]),
    askOff: () => { askOff(); return 1; },
    unchecked: UNCHK, // (the claims marked "(not checked)": a test puts one in)
    // THE SKY at the instant shown (work order 011): the instant in both forms of the date, and where each body stands.
    // year: the year BCE the sky is computed for (held: the page's year is outside 1800 to 1500 BCE and the sky is held
    // at the nearer end). julian: the date in the Julian calendar carried backwards, in dynamical time (TT) and in
    // universal time by the page's clock error; seasonal: the page's own date. Heights are as drawn (lifted by the air),
    // in degrees; compass directions run from north through east.
    // skyParts(stars, milky): for timing what the new sky costs (tools/sky/cost-steps.json): 0 leaves the stars and the
    // planets, or the Milky Way, undrawn until the sky next moves; skyParts(1, 1) asks the sky to be set again.
    skyParts: (stars, milky) => { if (stars && milky) { setSun(); return 1; } if (!stars) starOn = 0; if (!milky) UB[107] = 0; return 1; },
    gaze: (az, alt) => { const a = az * PI / 180, h = alt * PI / 180; lookAt(F[CX], F[CY], F[CZ], F[CX] + 1000 * sin(a) * cos(h), F[CY] + 1000 * sin(h), F[CZ] - 1000 * cos(a) * cos(h)); return 1; },
    lookAt: (n) => { const k = dev.sky()[n]; dev.gaze(k.az, max(k.alt, -5)); return k; },
    sky: () => {
      skySet(F[YEAR], F[DAY], F[HOUR]);
      const c = [0, 0, 0], two = (v) => String(v).padStart(2, '0'), fmt = (jd) => { skCal(jd, c); const d = floor(c[2]), h = (c[2] - d) * 24, m = floor((h % 1) * 60 + 1e-6); return `${c[0]}-${two(c[1])}-${two(d)} (${c[0] <= 0 ? 1 - c[0] + ' BCE' : c[0] + ' CE'}) ${two(floor(h))}:${two(m)}`; }; // astronomical year numbers: 1628 BCE is -1627
      const o = { year: SK.year, held: SK.held, jd: +SK.jd.toFixed(5), julian: fmt(SK.jd) + ' TT', julianUT: fmt(SK.jd - skDeltaT(SK.jd) / 86400) + ' UT', deltaT: round(skDeltaT(SK.jd)), seasonal: `day ${+F[DAY].toFixed(2)} from the spring equinox (${F[DAY] === dayTo ? $('z').textContent : 'on its way to ' + $('z').textContent}), ${+F[HOUR].toFixed(3)} h local solar time`, equinox: fmt(SK.eq) + ' TT', moon: { lit: +SK.lit.toFixed(3), age: +SK.age.toFixed(2), waxing: SK.wax > 0, elongation: +(SK.elong * 180 / PI).toFixed(2), halfWidth: +(asin(1737.4 / (SKD[1] * SK_AU)) * 180 / PI).toFixed(4) }, discs: { times: discs, moon: +(UB[111] * 180 / PI).toFixed(4), sun: +(UB[124] * 180 / PI).toFixed(4), moonLight: +(UB[113] * expo).toFixed(4) } };
      ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn'].forEach((n, b) => { o[n] = Object.assign(o[n] || {}, { alt: +(SKALT[b] * 180 / PI).toFixed(3), az: +(SKAZ[b] * 180 / PI).toFixed(3) }); if (b > 1) o[n].mag = +SKMAG[b].toFixed(2); });
      // the place the sky is computed for, and the town's centre as the world has it (TNX, TNZ, by the four numbers of tools/terrain/lib.mjs)
      o.place = { lat: +(SK_LAT * 180 / PI).toFixed(5), lon: +(SK_LON * 180 / PI).toFixed(5), town: [TNX, TNZ], townLat: +(36.405 - TNZ / 110966).toFixed(5), townLon: +(25.405 + TNX / 89706).toFixed(5) }; o.stars = nStar;
      return o;
    } };
}
