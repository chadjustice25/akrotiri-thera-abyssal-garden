// ============================================================================
// development tools: only in dev.html (npm run build:dev), never in index.html
// ============================================================================
//   F    fly the camera along the scripted path (FLY in main.js), one minute through the whole world
//   B    the same flight as a benchmark: the resolution stays fixed, every frame is timed, the result is shown at the end
//   F, B or 1-9 during a flight stop it
//   dev.look(x, y, z, tx, ty, tz), dev.hour(h), dev.day(d, now), dev.F: for scripts that take pictures (y is an absolute height)
//   dev.layer(n, now), dev.year(y), dev.pick(choice, option): the layer, the year and the chooser, for scripts;
//   dev.at(0.4) holds the layer part of the way through a change, for a still picture of a fade
//   dev.hold(1) keeps the resolution full, so that a slower state shows as more milliseconds and not as fewer pixels;
//   dev.time(ms) times the frames for ms; dev.change(n) changes the layer and times every frame until the change is over.
//   tools/town/layers.mjs uses the three to measure the layers (docs/layers/README.md).
//   dev.counts() resolves to how many plants are in each of the five lists this frame (work order 005).
//   dev.dig(y, now) pins the dig (work order 009) at a year (1967 ... 1995), 'before', 'not dated' or 'today', or at a step
//   (0 ... 10, fractions too: a still part of the way through a step); with now it is there at once. dev.play() plays the dig
//   and times every frame until it is back at today, as dev.change does for a layer.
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
  const TN = 1 << 15, tF = new Float32Array(TN), tG = new Float32Array(TN), tL = new Float32Array(TN); let tn = -1, tEnd = 0, tTo = -1, tLast = 0, tDone = null, held = 0;
  const tStat = () => {
    const n = tn, f = Array.from(tF.subarray(0, n)), g = Array.from(tG.subarray(0, n)).sort((a, b) => a - b), sum = (a) => a.reduce((p, q) => p + q, 0);
    // the lowest frame rate over any half second: the frames that ended in it
    let low = 1e9; for (let i = 0, j = 0, w = 0; i < n; i++) { w += f[i]; while (w - f[j] >= 500) w -= f[j++]; if (w >= 500) low = min(low, (i - j + 1) * 1000 / w); }
    let w = 0, o25 = 0, o33 = 0; for (let i = 0; i < n; i++) { if (f[i] > f[w]) w = i; if (f[i] > 25) o25++; if (f[i] > 33) o33++; }
    return { frames: n, slowestFrameAtSeconds: +(sum(f.slice(0, w)) / 1000).toFixed(2), layerThen: +tL[w].toFixed(3), framesOver25Ms: o25, framesOver33Ms: o33, meanFrameMs: +(sum(f) / n).toFixed(2), seconds: +(sum(f) / 1000).toFixed(2), fps: +(n * 1000 / sum(f)).toFixed(1), fpsLowestHalfSecond: low > 1e8 ? null : +low.toFixed(1), slowestFrameMs: +Math.max(...f).toFixed(1), gpuMs: +(sum(g) / n).toFixed(2), gpuP95Ms: +g[min(n - 1, floor(n * 0.95))].toFixed(2), gpuMaxMs: +g[n - 1].toFixed(2), res: `${W}x${H}` };
  };
  const time = (ms = 3000, settle = 700) => new Promise((done) => setTimeout(() => { tn = 0; tTo = -1; tEnd = performance.now() + ms; tLast = 0; tDone = done; }, settle));
  const change = (to) => new Promise((done) => { setLayer(to, 1); tn = 0; tTo = to; tEnd = 0; tLast = 0; tDone = done; });
  // (a play of the dig: timed until it is back at today and nothing is fading; tTo -2 marks it)
  const playTimed = () => new Promise((done) => { play(); tn = 0; tTo = -2; tEnd = 0; tLast = 0; tDone = done; });
  const digStep = (y) => (y === 'before' ? 0 : y === 'not dated' ? DND : y === 'today' ? DTODAY : y >= 1000 ? TOWND.years.indexOf(y) + 1 || NaN : y);
  // frame() moves the free camera and then calls render(): step in between and put the camera on the path instead
  const draw = render;
  render = () => {
    if (held) dynT = -Infinity;
    if (TRUNKS && ++rbN % 8 === 0) readPlants();
    if (tn >= 0) {
      const now = performance.now();
      if (tLast && tn < TN) { tF[tn] = now - tLast; tL[tn] = F[LAY]; tG[tn++] = F[GPU]; }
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
  window.dev = { counts: readPlants, look: lookAt, hour: (h) => { hourTo = F[HOUR] = h; }, F, hAt, solid, pick, tone: (land, bld) => { TONE = land; TONEB = bld || land; return 1; }, year: setYear, day: (d, now) => { setDay(d); if (now) { const w = hourTo === hourOf(tIdx, F[DAY]); F[DAY] = dayTo; if (w) hourTo = F[HOUR] = hourOf(tIdx, dayTo); } return $('z').textContent; }, time, change, hold: (on) => { held = on; pix = DW * DH; resize(); return `${W}x${H}`; }, layer: (n, now) => { setLayer(n, 1); if (now) { F[LAY] = n; showAll(); } return n; }, dig: (y, now) => { const k = digStep(y); if (!(k >= 0 && k <= DTODAY)) return 'no such step: ' + y; setDig(k); if (now) { digWait = -1; F[DIG] = digTo = k; showAll(); } return k; }, play: playTimed, at: (v) => { layTo = F[LAY] = v; showAll(); return v; },
    state: () => ({ walk, show, x: F[CX], y: F[CY], z: F[CZ], feet: F[FEET], sea: F[HSEA], ground: hAt(F[CX], F[CZ]), top: tAt(F[CX], F[CZ]), layer: +F[LAY].toFixed(3), dig: +F[DIG].toFixed(3), digShown: capAt >= DTODAY ? 'today' : capAt === 0 ? 'before' : capAt === DND ? 'not dated' : TOWND.years[capAt - 1], caption: capOn, waiting: digWait, playing, fading, year: F[YEAR], day: +F[DAY].toFixed(2), hour: +F[HOUR].toFixed(3), building: ((i, j) => (i < 0 || j < 0 || i >= TGW || j >= TGH ? 0 : TGRID[j * TGW + i]))(floor((F[CX] - TGX) / TCELL), floor((F[CZ] - TGZ) / TCELL)), inside: ghost }) };
}
