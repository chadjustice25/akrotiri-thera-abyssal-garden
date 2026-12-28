// ============================================================================
// #measure: the page takes a reading of the device it is on (work order 010; docs/measure/README.md)
// ============================================================================
// Opened with #measure after its address, the page says so in one line beside the button that enters the world. After that one press
// it flies a fixed tour by itself: its nine viewpoints, then one change of layer and one play of the excavation at the
// ninth. It ends on one still screen of plain text that a visitor can screenshot or copy. The rules are those Chad set for
// the visitor's position (D45): only when asked for, nothing sent, nothing stored, and it says how sure it is: a run that
// was disturbed shows no figures.
// Without #measure nothing here runs: MS is false, mst (main.js) stays 0, and no buffer below is made.
// The tour: a warm-up at every view (ME_WARM, as the views check has: the first frames at a view compile pipelines), then
// at each view ME_SETTLE milliseconds that are not measured, for the page's resolution scaler to settle, and ME_TIME that
// are. The scaler runs as it does in a visit, so a row is the frame rate and the size it was drawn at, together.
const ME_WARM = 800, ME_SETTLE = 4000, ME_TIME = 4000, ME_ROWS = 11, ME_N = 8192, ME_C = 12, ME_W = 87;
// every frame's length in the row being measured, and the finished rows (ME_C numbers a row): made once, here
const meF = MS && new Float32Array(ME_N), meR = MS && new Float64Array(ME_ROWS * ME_C), meSay = [], meNote = MS && document.createTextNode('');
const meStart = performance.now() - T0; // from the first script to the first frame drawn (this runs straight after it)
let meV = 0, meP = 0, meQ = 0, meT = 0, meN = 0, meS = 0, meG = 0, meGN = 0, meA = 0, meB = 0, meX = 0, meY = 0, meH = -1, meWhy = 0, meLock = null;
const meLook = (v) => { const p = POSES[v]; lookAt(p[0], p[1], p[2], p[3], p[4], p[5], p[6]); };
const meBegin = () => { meT = meN = meS = meG = meGN = meB = meQ = 0; meA = 1e9; F[GPU] = 0; };
// The one press (go() in main.js). Whatever the visitor moved in the menu goes back, at once, to what the world opens
// with; the stats line is put away, and the camera is the tour's until the end.
function meGo() {
  setLayer(1, 1); digWait = -1; setPlaying(0); F[LAY] = 1; digTo = F[DIG] = DTODAY; yearTo = F[YEAR] = 1628;
  setDay(DAY0); F[DAY] = dayTo; setTime(2); F[HOUR] = hourTo; setShow(0); setDiscs(4); setHomer(0); showAll();
  hud = false; info.textContent = ''; info.append(meNote); $('o').style.display = 'none'; release();
  $('m').inert = true; // (the menu takes 0.6 s to fade: a second press in that time must not change what is measured)
  // a phone left alone puts its screen out after half a minute, which would end the run: ask for it to stay on until the end
  if (navigator.wakeLock) navigator.wakeLock.request('screen').then((l) => { if (mst > 2) l.release(); else meLock = l; }).catch(() => 0);
  for (let r = 0; r < ME_ROWS; r++) meSay[r] = `Measuring this device · ${r < 9 ? `view ${r + 1} of 9` : r < 10 ? 'a change of layer' : 'a play of the excavation'} · leave the page alone · Esc stops`;
  meNote.data = 'Measuring this device · warming up · leave the page alone · Esc stops';
  document.addEventListener('visibilitychange', () => { if (document.hidden) meEnd(1); });
  // (a touch device goes fullscreen and turns just after the press: the window's size counts from the end of the warm-up)
  addEventListener('resize', () => { if (mst > 2) meFit(); else if (meP && (innerWidth !== meX || innerHeight !== meY)) meEnd(2); });
  meH = performance.memory ? performance.memory.usedJSHeapSize : -1; // (0 where the browser has the name and withholds the figure)
  meV = meP = meT = 0; meLook(0); mst = 2;
}
// After every drawn frame of a tour (frame() in main.js), with the time since the frame before. Nothing is allocated here.
function meStep(dtr) {
  if (mst !== 2) return;
  meT += dtr;
  if (!meP) { // the warm-up
    if (meT < ME_WARM) return;
    meT = 0;
    if (++meV < 9) meLook(meV); else { meV = 0; meP = 1; meLook(0); meNote.data = meSay[0]; meX = innerWidth; meY = innerHeight; }
    return;
  }
  if (meP < 2) { if (meT >= ME_SETTLE) { meP = 2; meBegin(); } return; } // settling
  // the play waits, not measured, until the layer has reached Found (or a minute has gone by: the row then says so)
  if (meP > 2) { if ((!F[LAY] && !fading) || meT > 6e4) { meP = 2; meBegin(); play(); } return; }
  // a measured frame
  if (meN < ME_N) meF[meN] = dtr;
  meN++; meS += dtr;
  // each reading that came back since the last frame, once: taken and cleared, so that a row in which none comes says so
  // (Chrome's own note: a GPU may reset its counter now and then; a reading of a second or more is dropped, as the scaler does)
  const g = F[GPU]; if (g > 0) { if (g < 1e3) { meG += g; meGN++; } F[GPU] = 0; }
  const pc = W * 100 / DW | 0; if (pc < meA) meA = pc; if (pc > meB) meB = pc;
  let end = false;
  if (meV < 9) end = meT >= ME_TIME;
  // the change of layer: to Found, and when that is over, back
  else if (meV < 10) { if (!meQ) { if (!F[LAY] && !fading) { meQ = 1; setLayer(1, 1); } } else if (F[LAY] === 1 && !fading) end = true; }
  // the play: over when the dig is back at today and nothing is fading
  else if (!playing && digWait === -1 && F[DIG] === DTODAY && !fading) end = true;
  const late = !end && meT > 6e4; // (no row runs longer than a minute, whatever happens; one that is not over by then shows no figures)
  if (!end && !late) return;
  // the row's figures: sorted in place, so that the 99th centile can be read off
  const n = meN < ME_N ? meN : ME_N, o = meV * ME_C; let a = 0, b = 0;
  for (let i = 0; i < n; i++) { const v = meF[i]; if (v > 33) a++; if (v > 100) b++; }
  meF.fill(Infinity, n); meF.sort();
  meR[o] = late ? 0 : meN; meR[o + 1] = meS; meR[o + 2] = meF[n - 1]; meR[o + 3] = meF[min(n - 1, floor(n * 0.99))]; meR[o + 4] = a; meR[o + 5] = b; meR[o + 6] = meF[0];
  meR[o + 7] = W; meR[o + 8] = H; meR[o + 9] = meA; meR[o + 10] = meB; meR[o + 11] = meGN ? meG / meGN : -1;
  if (++meV >= ME_ROWS) { meEnd(0); return; }
  meNote.data = meSay[meV];
  if (meV < 9) { meLook(meV); meP = 1; meT = 0; return; }
  // the two changes follow the ninth view where it stands, already settled; the play needs the Found layer, which it is given first
  if (meV < 10) { meBegin(); setLayer(0, 1); } else { meP = 3; meT = 0; setLayer(0, 1); }
}
// The end of a reading: why 0, the tour was flown whole; 1 the tab was hidden, 2 the window was resized or turned, 3 the
// graphics device was lost, 4 Esc. After it nothing more is drawn (frame() in main.js) and nothing is heard.
const ME_WHY = ['', 'the tab was hidden', 'the window was resized or turned', 'the graphics device was lost', 'Esc was pressed'];
function meEnd(why) {
  if (mst !== 2) return;
  mst = 3; meWhy = why;
  if (AC) AC.suspend(); // (and it stays so: audio.js)
  if (meLock) meLock.release();
  const ai = adapter.info || {}, pm = performance.memory, mb = (b) => (b / 1048576).toFixed(1) + ' MB', f1 = (v) => v.toFixed(1);
  const src = document.scripts[0].text; let h = 0x811c9dc5; for (let i = 0; i < src.length; i++) h = Math.imul(h ^ src.charCodeAt(i), 0x01000193);
  const L = [`Thera, 1628 BCE · #measure · ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC`];
  if (why) L.push(`INTERRUPTED: ${ME_WHY[why]}. This reading shows no figures. Load the page again to take it.`);
  else {
    // the table: ME_W characters wide, one row a view and one for each of the two changes
    const row = (a, b, c, d, e, f, g, i, j) => ('' + a).padEnd(8) + b.padStart(6) + c.padStart(7) + d.padStart(9) + ('' + e).padStart(7) + ('' + f).padStart(8) + g.padStart(10) + '  ' + i.padEnd(19) + j.padStart(11);
    L.push('This page measured itself on this device. Frame times are in milliseconds.', '', row('view', 'fps', '99th', 'slowest', '>33ms', '>100ms', 'shortest', 'drawn at', 'GPU ms'));
    for (let r = 0, o = 0; r < ME_ROWS; r++, o += ME_C) {
      if (!meR[o]) { L.push((r < 10 ? '9 layer' : '9 dig').padEnd(8) + '  not over within a minute: no figures'); continue; }
      L.push(row(r < 9 ? r + 1 : r < 10 ? '9 layer' : '9 dig', f1(meR[o] * 1000 / meR[o + 1]), f1(meR[o + 3]), f1(meR[o + 2]), meR[o + 4], meR[o + 5], f1(meR[o + 6]),
        `${meR[o + 7]}x${meR[o + 8]} (${meR[o + 9] < meR[o + 10] ? meR[o + 9] + '-' : ''}${meR[o + 10]}%)`, !hasTS ? 'not offered' : meR[o + 11] < 0 ? 'no reading' : meR[o + 11].toFixed(2)));
    }
    L.push('', `Rows 1 to 9: each viewpoint at rest, ${ME_SETTLE / 1000} s to settle, then ${ME_TIME / 1000} s measured. 9 layer: one change of layer there, to Found and back. 9 dig: one play of the excavation there, in Found.`,
      '"drawn at": the size the page\'s own scaler had chosen, and its share of the canvas\'s width (a range where it changed while measured). "shortest" shows the display\'s own pace.',
      `Fixed for the run: layer ${bLay[1].textContent}, time ${bTime[2].textContent}, date ${$('z').textContent}, excavation ${DWORD[1]}, excavated edge ${bShow[0].textContent}, sun and moon ${bDisc[2].textContent}.`);
  }
  L.push(`Detail ${LV ? 'Low' : 'High'} · canvas ${DW}x${DH} · pixel ratio ${+devicePixelRatio.toFixed(3)} · ${FMT}`,
    `Adapter: ${[ai.vendor, ai.architecture, ai.device, ai.description].filter((x) => x).join(' | ') || 'not named'} · GPU timing ${hasTS ? 'offered' : 'not offered'}`,
    `Start, from the first script to the first frame: ${(meStart / 1000).toFixed(1)} s · device memory ${mem ? mem + ' GB' : 'not offered'} · JavaScript heap ${pm && meH > 0 ? mb(meH) + ' before the run, ' + mb(pm.usedJSHeapSize) + ' after' : 'not offered'}`,
    navigator.userAgent, `Page ${(h >>> 0).toString(16).padStart(8, '0')} (${src.length} characters of script)`);
  // (long lines are broken at the table's width, so that one font size fits the screen both ways)
  $('mt').textContent = L.flatMap((l) => l.match(new RegExp(`.{1,${ME_W}}(?: +|$)|.{${ME_W}}`, 'g')) || ['']).map((l) => l.trimEnd()).join('\n');
  $('ms').hidden = false; meFit();
}
// the largest lettering at which the whole of the last screen is in the window
function meFit() { const el = $('ms'); let f = 19; do el.style.fontSize = --f + 'px'; while (f > 5 && (el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth)); }
if (MS) {
  mst = 1; $('kl').style.display = 'none'; // ("Go" in the list would start the tour and be undone by it)
  // the one line beside the button that enters the world (made here: the template holds only the last screen)
  const mn = document.createElement('p'); mn.id = 'mn'; mn.style.cssText = 'padding:.6em .8em;border-left:3px solid var(--dt);background:var(--hv)';
  mn.textContent = 'This address ends in #measure, so the page will measure itself on this device. Press “Enter 1628 BCE” once and leave it alone for about a minute and a half: it flies to its nine viewpoints by itself and ends on one screen of figures. Nothing is sent and nothing is stored.';
  bDive.before(mn);
  // Copy: the same text, onto the clipboard; where the browser will not, the text is left selected for the visitor to copy
  $('mc').onclick = () => {
    const say = (ok) => { $('mc').textContent = ok ? 'Copied' : 'Not copied: the text is selected'; };
    const old = () => { const r = document.createRange(), s = getSelection(); r.selectNodeContents($('mt')); s.removeAllRanges(); s.addRange(r); let ok = 0; try { ok = document.execCommand('copy'); } catch {} say(ok); };
    if (navigator.clipboard) navigator.clipboard.writeText($('mt').textContent).then(() => say(1), old); else old();
  };
}
