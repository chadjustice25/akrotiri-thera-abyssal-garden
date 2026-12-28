#!/usr/bin/env node
// ============================================================================
// #measure, every state against both ways in (work order 010, Part A): what the visitor sees, tried by script
// ============================================================================
//   node tools/measure/states.mjs [--only s1,s5a] [--out DIR] [--data docs/measure/data/states.json]
// It drives the released page (index.html) in headless Chrome with tools/town/shot.mjs, once for each state and each way
// in: "load" is #measure in the address when the page is opened, "after" is #measure put into the address of a page that
// is already open. For every run it writes down what it did and what the page then showed (the state of the page, the
// lines on it, the text of the last screen read by read.mjs), and keeps the pictures in DIR (ignored by git).
// docs/measure/README.md has the table these runs fill. The camera of a tour is read on the development page (dev.html),
// which has the same measuring code and can say where the camera is.
// It is not a check of speed: every device here is this Mac. It exits 1 if a run did not show what the table says.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, arg, shot, NO_TS, NO_GPU, LAST } from './lib.mjs';
import { readScreen } from './read.mjs';
import { pageNumber } from './version.mjs';

const OUT = path.resolve(ROOT, arg('out', path.join('.harness', 'views', '010', 'states'))), DATA = path.resolve(ROOT, arg('data', path.join('docs', 'measure', 'data', 'states.json')));
const ONLY = arg('only') ? arg('only').split(',') : null;
const PAGE = pageNumber(readFileSync(path.join(ROOT, 'index.html'), 'utf8')).page;
// what the page shows, read from the page itself
const OBS = `JSON.stringify({state:document.body.className,line:!!document.getElementById('mn'),last:!document.getElementById('ms').hidden,note:document.getElementById('i').textContent,corner:getComputedStyle(document.getElementById('o')).display,locked:!!document.pointerLockElement,fullscreen:!!document.fullscreenElement,layer:(document.querySelector('#r .on')||{}).textContent,time:(document.querySelector('#t .on')||{}).textContent,edge:(document.querySelector('#v .on')||{}).textContent,date:document.getElementById('z').textContent,wake:window.__wake,mark:window.__mark||0,hash:location.hash,loading:document.getElementById('s').textContent,bands:[...document.querySelectorAll('body>div>div')].some((d)=>d.textContent==='1 as it was'),stored:(()=>{try{return JSON.stringify(localStorage)}catch{return'refused'}})(),first:document.getElementById('mt').textContent.split('\\n').slice(0,2).join(' / '),fits:(()=>{const e=document.getElementById('ms');return e.hidden?null:e.scrollHeight<=e.clientHeight&&e.scrollWidth<=e.clientWidth})(),font:document.getElementById('ms').style.fontSize,copy:document.getElementById('mc').textContent,detail:(document.querySelector('#q .on')||{}).textContent})`;
const obs = (id, wait = 300) => ({ id, run: OBS, wait });
const NOTE = (word) => `new Promise((r)=>{const t=setInterval(()=>{if(document.getElementById('i').textContent.includes('${word}')){clearInterval(t);r(1)}},100)})`;
const key = (code, vk, text) => [{ cdp: ['Input.dispatchKeyEvent', { type: 'keyDown', code, key: code, windowsVirtualKeyCode: vk, ...(text ? { text } : {}) }], wait: 50 }, { cdp: ['Input.dispatchKeyEvent', { type: 'keyUp', code, key: code, windowsVirtualKeyCode: vk }], wait: 300 }];
const ESC = key('Escape', 27), ENTER = key('Enter', 13, '\r');
// the way in: at load the address carries #measure; after load it is put there, and the page loads itself again
const way = (w, hash = 'measure') => (w === 'load' ? { args: ['--hash', hash], steps: [] } : { args: [], steps: [{ run: 'window.__mark=1', wait: 0 }, obs('before'), { run: `location.hash='#${hash}'`, wait: 4000 }] });
// (the opening page's controls fade in for 0.8 s after the world is built, and cannot be pressed until they have: the press waits for them)
const press = (how) => [{ run: "document.getElementById('d').scrollIntoView({block:'center'})", wait: 1500 }, ...(how === 'click' ? [{ click: '#d', wait: 300 }] : how === 'tap' ? [{ tap: '#d', wait: 300 }] : ENTER)];
const tour = [{ id: 'pressed', run: 'Date.now()', wait: 2500 }, obs('touring'), { id: 'text', run: LAST, wait: 300 }, { id: 'ended', run: 'Date.now()', wait: 0 }, { name: 'last', wait: 300 }, obs('end')];

const S = [];
const add = (id, row, w, did, args, steps, expect) => S.push({ id: id + '-' + w, row, way: w, did, args: ['--page', 'index.html', '--nodive', '--nolevel', ...args], steps, expect });
for (const w of ['load', 'after']) {
  const A = (hash) => way(w, hash);
  // 1 and 6: a computer; then the last screen is up
  add('s1', 'a computer, mouse and keys; then the last screen is up: Esc, the corner button, a reload', w,
    `${w === 'load' ? 'a mouse click on' : 'the Enter key on'} "Enter 1628 BCE"; the whole tour; Copy; then Esc, the keys 3 and H, a click where the corner button would be, and a reload`,
    A().args, [...A().steps, { name: 'menu', wait: 1200 }, obs('menu'), { id: 'heap before', heap: 1, wait: 0 }, ...press(w === 'load' ? 'click' : 'enter'), ...tour, { id: 'heap after', heap: 1, wait: 0 },
      { cdp: ['Browser.grantPermissions', { permissions: ['clipboardReadWrite', 'clipboardSanitizedWrite'] }], wait: 100 }, { click: '#mc', wait: 600 }, { id: 'clipboard', run: 'navigator.clipboard.readText()', wait: 100 }, obs('copied'),
      ...ESC, { key: 'Digit3', wait: 200 }, { key: 'KeyH', wait: 200 }, { cdp: ['Input.dispatchMouseEvent', { type: 'mousePressed', x: 1570, y: 25, button: 'left', clickCount: 1 }], wait: 50 }, { cdp: ['Input.dispatchMouseEvent', { type: 'mouseReleased', x: 1570, y: 25, button: 'left', clickCount: 1 }], wait: 600 },
      obs('after esc'), { id: 'text after esc', run: `document.getElementById('mt').textContent`, wait: 0 }, { cdp: ['Page.reload', {}], wait: 4000 }, obs('reloaded'), { name: 'reloaded', wait: 200 }],
    (r, o) => { whole(r, o, 'High'); if (o.saw.copied.copy !== 'Copied') o.wrong.push('the button does not read "Copied"'); if (o.saw['after esc'].corner !== 'none') o.wrong.push('the corner button is shown'); if (r.by.clipboard !== r.by.text) o.wrong.push('the clipboard does not hold the screen\'s text'); if (r.by['text after esc'] !== r.by.text || !o.saw['after esc'].last) o.wrong.push('the last screen changed after Esc, keys or a click'); if (o.saw.reloaded.state !== 'm' || !o.saw.reloaded.line || o.saw.reloaded.last) o.wrong.push('a reload did not bring back the opening page with its line'); });
  // 2: a touch device, on its side and upright (and a phone, both ways, at load)
  for (const [name, dev] of [['ipad-side', '1180x820'], ['ipad-upright', '820x1180'], ...(w === 'load' ? [['phone-side', '844x390'], ['phone-upright', '390x844'], ['small-phone-side', '667x375']] : [])]) {
    add('s2-' + name, 'a touch device, upright and on its side (emulated)', w, `a touch device of ${dev} at pixel ratio 2; a tap on "Enter 1628 BCE"; the whole tour`,
      [...A().args, '--device', dev], [...A().steps, { name: 'menu', wait: 1200 }, obs('menu'), ...press('tap'), ...tour], (r, o) => { whole(r, o, null); if (!o.saw.end.fits) o.wrong.push('the last screen does not fit the window'); });
  }
  // 3: the adapter has no timestamps
  add('s3', 'the adapter has no timestamps', w, 'the adapter says it has no timestamp queries; a click; the whole tour', [...A().args, '--init', NO_TS], [...A().steps, obs('menu'), ...press('click'), ...tour],
    (r, o) => { whole(r, o, 'High'); if (o.read.timing !== 'not offered' || o.read.rows.some((x) => x.gpu !== 'not offered')) o.wrong.push('a GPU cell is not "not offered"'); });
  // 4: a key, a touch or the menu during the tour
  add('s4', 'a key, a touch or the menu during the tour', w, 'during view 2: the keys 5, W (held 1.5 s), H, K, T, L and M, and a click on the scene; then Esc',
    A().args, [...A().steps, ...press('click'), { run: NOTE('view 2'), wait: 500 }, { name: 'before', png: 1, wait: 0 }, { key: 'Digit5', wait: 100 }, { hold: ['KeyW', 'ShiftLeft'], ms: 1500, wait: 100 }, { key: 'KeyH', wait: 100 }, { key: 'KeyK', wait: 100 }, { key: 'KeyT', wait: 100 }, { key: 'KeyL', wait: 100 }, { key: 'KeyM', wait: 100 }, { click: 'canvas', wait: 500 },
      { name: 'after', png: 1, wait: 0 }, obs('during'), ...ESC, obs('end'), { id: 'text', run: `document.getElementById('mt').textContent`, wait: 0 }, { name: 'last', wait: 200 }],
    (r, o) => { const d = o.saw.during; if (d.state !== 'g' || d.locked || d.corner !== 'none' || d.layer !== 'Inferred' || d.time !== 'Afternoon' || !/view 2 of 9/.test(d.note)) o.wrong.push('a key or a click changed the tour: ' + JSON.stringify(d)); stopped(r, o, 'Esc was pressed'); });
  add('s4-touch', 'a key, a touch or the menu during the tour', w, 'a touch device of 1180x820; during view 2: a tap on the scene and a finger dragged across it',
    [...A().args, '--device', '1180x820'], [...A().steps, ...press('tap'), { run: NOTE('view 2'), wait: 500 }, { tap: 'canvas', wait: 300 },
      { cdp: ['Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 500, y: 400 }] }], wait: 100 }, { cdp: ['Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 800, y: 300 }] }], wait: 600 }, { cdp: ['Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }], wait: 300 }, obs('during'), { name: 'during', wait: 0 }],
    (r, o) => { const d = o.saw.during; if (d.state !== 'g' || d.last || d.corner !== 'none' || !/view 2 of 9/.test(d.note)) o.wrong.push('a touch changed the tour: ' + JSON.stringify(d)); });
  // 5: the tab hidden, or the window resized, during the tour (and the device turned, and the graphics device lost)
  add('s5-hidden', 'the tab hidden, or the window resized, during the tour', w, 'during view 2: another tab is opened in front of the page for 1.5 s, then the page is brought back',
    A().args, [...A().steps, ...press('click'), { run: NOTE('view 2'), wait: 500 }, { cdp: ['Target.createTarget', { url: 'about:blank' }], wait: 1500 }, { id: 'while hidden', run: 'document.visibilityState', wait: 0 }, { cdp: ['Page.bringToFront', {}], wait: 1000 }, obs('end'), { id: 'text', run: `document.getElementById('mt').textContent`, wait: 0 }, { name: 'last', wait: 200 }],
    (r, o) => { if (r.by['while hidden'] !== 'hidden') o.wrong.push('the tab was not hidden'); stopped(r, o, 'the tab was hidden'); });
  add('s5-resized', 'the tab hidden, or the window resized, during the tour', w, 'during view 2: the window is made 1300 by 700',
    A().args, [...A().steps, ...press('click'), { run: NOTE('view 2'), wait: 500 }, { cdp: ['Emulation.setDeviceMetricsOverride', { width: 1300, height: 700, deviceScaleFactor: 1, mobile: false }], wait: 1000 }, obs('end'), { id: 'text', run: `document.getElementById('mt').textContent`, wait: 0 }, { name: 'last', wait: 200 }],
    (r, o) => stopped(r, o, 'the window was resized or turned'));
  add('s5-turned', 'the tab hidden, or the window resized, during the tour', w, 'a touch device of 1180x820; during view 2 it is turned upright',
    [...A().args, '--device', '1180x820'], [...A().steps, ...press('tap'), { run: NOTE('view 2'), wait: 500 }, { cdp: ['Emulation.setDeviceMetricsOverride', { width: 820, height: 1180, deviceScaleFactor: 2, mobile: true }], wait: 1000 }, obs('end'), { id: 'text', run: `document.getElementById('mt').textContent`, wait: 0 }, { name: 'last', wait: 200 }],
    (r, o) => stopped(r, o, 'the window was resized or turned'));
  add('s5-warm', 'the tab hidden, or the window resized, during the tour', w, 'the window is made 1300 by 700 two seconds after the press, during the warm-up; then Esc during view 1',
    A().args, [...A().steps, ...press('click'), { wait: 1700 }, { cdp: ['Emulation.setDeviceMetricsOverride', { width: 1300, height: 700, deviceScaleFactor: 1, mobile: false }], wait: 300 }, { run: NOTE('view 1'), wait: 1500 }, obs('during'), ...ESC, obs('end'), { id: 'text', run: `document.getElementById('mt').textContent`, wait: 0 }],
    (r, o) => { if (o.saw.during.last || !/view 1 of 9/.test(o.saw.during.note)) o.wrong.push('a resize during the warm-up ended the tour'); stopped(r, o, 'Esc was pressed'); });
  add('s5-lost', 'the tab hidden, or the window resized, during the tour', w, 'during view 2: the browser\'s GPU process is killed, which loses the graphics device',
    A().args, [...A().steps, ...press('click'), { run: NOTE('view 2'), wait: 500 }, { cdp: ['Browser.crashGpuProcess', {}], wait: 3000 }, obs('end'), { id: 'text', run: `document.getElementById('mt').textContent`, wait: 0 }, { name: 'last', wait: 200 }],
    (r, o) => { stopped(r, o, 'the graphics device was lost'); if (/"abyssal":"[12]/.test(o.saw.end.stored)) o.wrong.push('a lower level was stored: ' + o.saw.end.stored); /* (added after load, the ordinary page before may have stored its own High, "0,") */ });
  // 7: #diag and #measure both asked for
  for (const h of ['diag#measure', 'measure#diag']) add('s7-' + h.replace('#', '-'), '#diag and #measure both asked for', w, `the address ends in #${h}; a click on "Enter 1628 BCE"`, A(h).args, [...A(h).steps, obs('menu'), ...press('click'), { wait: 3000 }, obs('entered'), { name: 'entered', wait: 0 }],
    (r, o) => { for (const k of ['menu', 'entered']) if (o.saw[k].line || o.saw[k].last || o.saw[k].bands || /Measuring/.test(o.saw[k].note)) o.wrong.push('the page measured or drew its bands: ' + JSON.stringify(o.saw[k])); if (w === 'after' && o.saw.menu.mark !== 1) o.wrong.push('the page loaded itself again'); if (!o.saw.entered.state.startsWith('g')) o.wrong.push('the world was not entered'); });
  // 8: the page fails to start
  add('s8', 'the page fails to start (no WebGPU)', w, 'the browser has no WebGPU', [...A().args, '--init', NO_GPU], [...A().steps, obs('failed'), { name: 'failed', wait: 0 }],
    (r, o) => { const f = o.saw.failed; if (f.state !== 'l e' || f.line || f.last || !/^This scene needs WebGPU\. Try a current Chrome or Edge\. Nothing was measured\. This browser: Mozilla/.test(f.loading)) o.wrong.push('the failure screen: ' + JSON.stringify(f)); });
  // 9: the detail level was changed in the menu before the run
  { const lvl = ['Low', 1];
    add('s9', 'the detail level was changed in the menu before the run', w, `a click on ${lvl[0]} in the menu's Detail row, which loads the page again; then a click on "Enter 1628 BCE" and the whole tour`,
      A().args, [...A().steps, obs('menu'), { run: "document.getElementById('q').scrollIntoView({block:'center'})", wait: 400 }, { click: `#q button:nth-of-type(${lvl[1]})`, wait: 5000 }, obs('at the level'), ...press('click'), ...tour],
      (r, o) => { whole(r, o, lvl[0]); const m = o.saw['at the level']; if (m.state !== 'm' || !m.line || m.hash !== '#measure') o.wrong.push('after the change of level: ' + JSON.stringify(m)); }); }
}
// added at the review of the order: what the visitor moved in the menu goes back, and a second press while the menu fades does
// nothing (both read during view 1); the screen is asked to stay on, and let go at the end
const WAKE = `(()=>{const w=window.__wake={asked:0,let:0};if(navigator.wakeLock)navigator.wakeLock.request=async(t)=>{w.asked++;return{release:async()=>{w.let++}}}})()`;
add('s10', 'the menu was changed before the run, and pressed again while it fades', 'load', 'Found, Night, the excavated edge shown and a date in autumn are chosen in the menu; a click on "Enter 1628 BCE" and, a tenth of a second later, one on Night; Esc during view 1',
  ['--hash', 'measure', '--init', WAKE], [{ run: "document.querySelectorAll('#r button')[0].click();document.querySelectorAll('#t button')[3].click();document.querySelectorAll('#v button')[1].click();document.querySelectorAll('#n button')[2].click()", wait: 1500 }, obs('menu'), { run: "document.querySelectorAll('#t button')[3].scrollIntoView({block:'center'});JSON.stringify([...document.querySelectorAll('#d')].map((e)=>e.getBoundingClientRect().top))", wait: 1500 }, { click: '#d', wait: 100 }, { click: '#t button:nth-of-type(4)', wait: 100 }, { run: NOTE('view 1'), wait: 1500 }, obs('during'), ...ESC, obs('end'), { id: 'text', run: `document.getElementById('mt').textContent`, wait: 0 }],
  (r, o) => { const m = o.saw.menu, d = o.saw.during; if (m.layer !== 'Found' || m.time === 'Afternoon' || m.edge === d.edge || m.date === d.date) o.wrong.push('the menu was not changed: ' + JSON.stringify(m)); if (d.layer !== 'Inferred' || d.time !== 'Afternoon' || d.edge !== 'Hidden' || d.date !== '25 May') o.wrong.push('the tour is not at the opening settings: ' + JSON.stringify(d)); if (d.wake.asked !== 1 || o.saw.end.wake.let !== 1) o.wrong.push('the screen lock: ' + JSON.stringify(o.saw.end.wake)); stopped(r, o, 'Esc was pressed'); });
// ... the timestamps stop coming back half way: the rows after that say so, and do not repeat the last figure that came
add('s11', 'the timestamps stop coming back during the tour', 'load', 'from view 7 on no read-back of a timestamp ever completes; the whole tour',
  ['--hash', 'measure', '--init', `(()=>{const P=GPUBuffer.prototype,m=P.mapAsync;P.mapAsync=function(...a){return window.__stall?new Promise(()=>{}):m.apply(this,a)}})()`], [obs('menu'), ...press('click'), { run: NOTE('view 7'), wait: 0 }, { run: 'window.__stall=1', wait: 0 }, ...tour],
  (r, o) => { o.read = readScreen(r.by.text || ''); const g = Object.fromEntries(o.read.rows.map((x) => [x.view, x.gpu])); if (!(g[6] > 0) || ['8', '9', '9 layer', '9 dig'].some((v) => g[v] !== 'no reading')) o.wrong.push('the GPU column: ' + JSON.stringify(g)); });
// ... the graphics device is lost while the menu is up: the page says so, does not load again and stores nothing
add('s12', 'the graphics device is lost before the press', 'load', 'the browser\'s GPU process is killed while the opening page is up', ['--hash', 'measure'], [{ run: 'window.__mark=1', wait: 0 }, obs('menu'), { cdp: ['Browser.crashGpuProcess', {}], wait: 4000 }, obs('end')],
  (r, o) => { const x = o.saw.end; if (x.state !== 'l e' || !/graphics device was lost/.test(x.loading) || x.mark !== 1) o.wrong.push('after the loss: ' + JSON.stringify(x)); if (/"abyssal/.test(x.stored)) o.wrong.push('something was stored: ' + x.stored); });
// 9 again: a visitor who had chosen Medium, which D106 took out: the page opens at Low and does not take Medium's pixel count
add('s9-medium', 'the detail level was changed in the menu before the run', 'load', 'Medium is stored with its pixel count as on an earlier visit, and the page loaded again',
  ['--hash', 'measure'], [{ run: "localStorage.abyssal='1,250000'", wait: 100 }, { cdp: ['Page.reload', {}], wait: 4000 }, obs('end')],
  (r, o) => { const x = o.saw.end; if (x.state !== 'm' || x.detail !== 'Low') o.wrong.push('the page did not open at Low: ' + JSON.stringify(x)); });
// 9 again: High chosen in the menu, on a page that opens at Low because Low was stored on an earlier visit
add('s9-high', 'the detail level was changed in the menu before the run', 'load', 'Low is stored as on an earlier visit and the page loaded again; a click on High in the menu\'s Detail row, which loads the page again; then a click on "Enter 1628 BCE" and the whole tour',
  ['--hash', 'measure'], [{ run: "localStorage.abyssal='2'", wait: 100 }, { cdp: ['Page.reload', {}], wait: 4000 }, obs('menu'), { run: "document.getElementById('q').scrollIntoView({block:'center'})", wait: 400 }, { click: '#q button:nth-of-type(2)', wait: 5000 }, obs('at the level'), ...press('click'), ...tour],
  (r, o) => { whole(r, o, 'High'); if (o.saw.menu.detail !== 'Low') o.wrong.push('the page did not open at Low: ' + o.saw.menu.detail); const m = o.saw['at the level']; if (m.state !== 'm' || !m.line || m.hash !== '#measure' || m.detail !== 'High') o.wrong.push('after the change of level: ' + JSON.stringify(m)); });
// what every run owes: added after load, the page before was the ordinary one; and nothing went wrong in the browser's log,
// but for the runs that take the graphics device or WebGPU away
function always(s, o) {
  const b = o.saw.before; if (s.way === 'after' && (!b || b.line || b.last || /Nothing was measured/.test(b.loading))) o.wrong.push('before #measure was added: ' + JSON.stringify(b));
  if (!/^s(8|12|5-lost)/.test(s.id) && o.logged.length) o.wrong.push('the page logged: ' + o.logged.join(' | '));
}
// a whole reading: every row, the level asked for, this build's number, the corner button gone and no mouse taken on the way
function whole(r, o, level) {
  o.read = readScreen(r.by.text || ''); o.seconds = +((r.by.ended - r.by.pressed) / 1000).toFixed(0);
  o.wrong.push(...o.read.problems);
  if (o.read.interrupted) o.wrong.push('interrupted: ' + o.read.interrupted);
  if (level && o.read.detail !== level) o.wrong.push(`detail ${o.read.detail}, not ${level}`);
  if (o.read.page !== PAGE) o.wrong.push(`page ${o.read.page}, and index.html is ${PAGE}`);
  if (o.saw.menu && (o.saw.menu.state !== 'm' || !o.saw.menu.line || o.saw.menu.last)) o.wrong.push('before the press: ' + JSON.stringify(o.saw.menu));
  const t = o.saw.touring; if (t.state !== 'g' || t.locked || t.corner !== 'none' || !/^Measuring this device/.test(t.note)) o.wrong.push('during the tour: ' + JSON.stringify(t));
  if (!o.saw.end.last) o.wrong.push('the last screen is not up');
}
// an interrupted reading: marked, with its reason, and no figures
function stopped(r, o, why) {
  o.read = readScreen(r.by.text || ''); o.wrong.push(...o.read.problems);
  if (!o.saw.end.last) o.wrong.push('the last screen is not up');
  if (o.read.interrupted !== why) o.wrong.push(`marked "${o.read.interrupted}", not "${why}"`);
  if (o.read.rows.length) o.wrong.push('an interrupted reading shows rows');
}

// one run on the development page: where the camera is before and after the keys and the click of s4
const CAM = (id) => ({ id, run: 'JSON.stringify(dev.state())', wait: 0 });
const still = (r, o) => { const pick = (k) => { const c = JSON.parse(r.by[k]); return Object.fromEntries(['x', 'y', 'z', 'yaw', 'pitch', 'layer', 'hour', 'show', 'day', 'dig'].map((n) => [n, c[n]])); }; o.camera = { before: pick('camera before'), after: pick('camera after') }; if (o.camera.before.yaw === undefined || JSON.stringify(o.camera.before) !== JSON.stringify(o.camera.after)) o.wrong.push('the camera or a setting moved: ' + JSON.stringify(o.camera)); };
S.push({ id: 's4-camera', row: 'a key, a touch or the menu during the tour', way: 'load', did: 'the development page (dev.html, the same measuring code): the camera\'s place and direction and the settings read before and after the keys and the click of s4', args: ['--page', 'dev.html', '--nodive', '--nolevel', '--hash', 'measure'],
  steps: [...press('click'), { run: NOTE('view 2'), wait: 500 }, CAM('camera before'), { key: 'Digit5', wait: 100 }, { hold: ['KeyW', 'ShiftLeft'], ms: 1500, wait: 100 }, ...['KeyK', 'KeyT', 'KeyL', 'KeyM', 'KeyR'].map((k) => ({ key: k, wait: 100 })), { click: 'canvas', wait: 500 }, CAM('camera after')], expect: still });
S.push({ id: 's4-touch-camera', row: 'a key, a touch or the menu during the tour', way: 'load', did: 'the development page: the same, before and after the tap and the dragged finger of s4-touch', args: ['--page', 'dev.html', '--nodive', '--nolevel', '--hash', 'measure', '--device', '1180x820'],
  steps: [...press('tap'), { run: NOTE('view 2'), wait: 500 }, CAM('camera before'), { tap: 'canvas', wait: 300 }, { cdp: ['Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 500, y: 400 }] }], wait: 100 }, { cdp: ['Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 800, y: 300 }] }], wait: 600 }, { cdp: ['Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }], wait: 300 }, CAM('camera after')], expect: still });

const all = existsSync(DATA) ? JSON.parse(readFileSync(DATA, 'utf8')) : { runs: {} };
let bad = 0;
for (const s of S) {
  if (ONLY && !ONLY.some((k) => s.id === k || s.id.startsWith(k + '-'))) continue;
  if (s.args.includes('dev.html') && !existsSync(path.join(ROOT, 'dev.html'))) { console.log(`WRONG  ${s.id}: not run, no dev.html (cd source && npm run build:dev)`); bad++; continue; }
  const dir = path.join(OUT, s.id), o = { row: s.row, way: s.way, did: s.did, saw: {}, wrong: [], pictures: path.relative(ROOT, dir) };
  let r;
  try { r = shot(dir, s.args, s.steps, 240); } catch (e) { o.wrong.push('the run failed: ' + e.message); r = { by: {}, problems: [] }; }
  for (const [k, v] of Object.entries(r.by)) if (typeof v === 'string' && v.startsWith('{"state"')) o.saw[k] = JSON.parse(v);
  if (r.by['heap before'] !== undefined) o.heap = { before: r.by['heap before'], after: r.by['heap after'] };
  if (r.by.text) o.text = r.by.text;
  o.logged = r.problems;
  try { always(s, o); s.expect(r, o); } catch (e) { o.wrong.push('could not be judged: ' + e.message); }
  all.runs[s.id] = o;
  if (o.wrong.length) bad++;
  console.log(`${o.wrong.length ? 'WRONG' : 'as said'}  ${s.id}${o.seconds ? '  (' + o.seconds + ' s from the press to the last screen)' : ''}${o.wrong.length ? '\n    ' + o.wrong.join('\n    ') : ''}`);
  mkdirSync(path.dirname(DATA), { recursive: true });
  all.page = PAGE; all.when = new Date().toISOString(); all.note = 'Written by tools/measure/states.mjs. Every device here is this Mac: a touch device is emulated in headless Chrome.';
  writeFileSync(DATA, JSON.stringify(all, null, 1) + '\n');
}
console.log(bad ? `\n${bad} run(s) did not show what the table says` : '\nevery run showed what the table says');
process.exit(bad ? 1 : 0);
