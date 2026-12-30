#!/usr/bin/env node
// ============================================================================
// The cases that work order 033 was refused for, as rows a page either passes or fails (work order 034)
// ============================================================================
//   node checks/touch-cases.mjs --page FILE [--only journeys-9,...] [--json FILE]
//        FILE: a development page (cd source && npm run build:dev); checks/touch-cases.sh makes it from the task's worktree
//   about a minute, four browsers side by side; exit 0 PASS, 1 FAIL, 3 ERROR; the last line is the result
//
// WHO WROTE IT AND WHY IT IS HERE: the integrator, from the second review of order 033 by Astra 6.3 (2026-12-29), before the
// lane that is to mend the page began. The lane's own check (tools/touch/check.mjs) passed 381 rows on a page with every one
// of these faults, so what decides is kept where the lane may not write (checks/), with its own copy of the helpers.
//   journeys-9, -35, -245   a house comes to the place a journey is on its way to: by the dig (9, 35), by a change of layer (245).
//                           Every corner of the house, 5 cm inside its outline and 10 cm outside, and the
//                           review's own places. The viewer never ends inside, and never with
//                           nothing under the feet
//   walls                   a double tap on a wall near by, from the street: the viewer stays in the street (the review's two places)
//   support                 90 double taps from two streets: no journey is on its way to a roof that is not there
//   fingers-wide, -tall     a second tap on the card and a finger on the picture, lifted in both orders; a second finger on the same
//                           part of the card; a fresh finger that moves while one that was let go of is still down; a drag whose whole
//                           way comes with the lifting
// Each group holds a CONTROL as well: an ordinary double tap that must travel, an ordinary finger that must turn the view. A page that
// passes the cases by travelling nowhere, or by taking no finger, fails.
// Inside and support are judged by the town's mesh, triangle by triangle, as it is drawn. It is this Mac's Chrome: no phone, no Safari.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), arg = (n) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : null; };
const PAGE = arg('page') && path.resolve(arg('page')), SHOT = path.join(ROOT, 'tools', 'town', 'shot.mjs');
if (!PAGE || !existsSync(PAGE)) { console.error(`ERROR touch-cases: no page (${PAGE || 'give --page FILE'})`); process.exit(3); }
const tmp = mkdtempSync(path.join(tmpdir(), 'touch-cases-'));
process.on('exit', () => rmSync(tmp, { recursive: true, force: true }));

// ---------------------------------------------------------------- in the page: fingers, places, readings (from tools/touch/check.mjs of order 033)
const mkT = () => {
  const turn = matchMedia('(orientation:portrait) and (pointer:coarse)').matches, F = dev.F, down = new Map();
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)), frames = (n = 2) => new Promise((r) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : r()); f(); });
  const tch = (id, d) => new Touch({ identifier: id, target: d.el, clientX: d.x, clientY: d.y });
  const send = (type, id, d) => { const all = [...down].map(([k, v]) => tch(k, v)), on = [...down].filter(([, v]) => v.el === d.el).map(([k, v]) => tch(k, v)); d.el.dispatchEvent(new TouchEvent(type, { bubbles: true, cancelable: true, touches: all, targetTouches: on, changedTouches: [tch(id, d)] })); };
  // a place of the page as the viewer sees it (the page lies on its side on a phone held upright) is another place of the browser's window
  const cl = (x, y) => (turn ? [innerWidth - y, x] : [x, y]), offs = (dx, dy) => (turn ? [-dy, dx] : [dx, dy]);
  // the town as it is drawn: 32 bytes a corner (x, y, z as floats first, the row it belongs to in the last two bytes), and its triangles
  let MESH = null; const mesh = () => { if (!MESH) { const [v, ix] = dev.town.mesh; MESH = { f: new Float32Array(v.buffer, v.byteOffset, v.byteLength >> 2), s: new Uint16Array(v.buffer, v.byteOffset, v.byteLength >> 1), ix }; } return MESH; };
  const seg = (x, z, ax, az, bx, bz) => { const ex = bx - ax, ez = bz - az, l = ex * ex + ez * ez, t = l > 0 ? Math.min(Math.max(((x - ax) * ex + (z - az) * ez) / l, 0), 1) : 0; return Math.hypot(x - ax - ex * t, z - az - ez * t); };
  const box = (sel) => { const b = document.querySelector(sel).getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, r: b.width / 2 }; };
  for (const e of document.querySelectorAll('body>div:not([id])')) e.style.setProperty('display', 'none', 'important'); dev.quiet = 1; // (the development page's own panel lies where the control is)
  // open country: the flattest square of 80 m without a house, found once
  let fld = null;
  const findField = () => { for (let x = -900; x <= 700; x += 50) for (let z = 5000; z <= 6500; z += 50) { let lo = 1e9, hi = -1e9, ok = 1; for (let a = -40; a <= 40 && ok; a += 5) for (let b = -40; b <= 40; b += 5) { const h = dev.hAt(x + a, z + b); if (dev.solid(x + a, z + b) > h + 0.01 || h < 5) { ok = 0; break; } lo = Math.min(lo, h); hi = Math.max(hi, h); } if (ok && (!fld || hi - lo < fld[2])) fld = [x, z, hi - lo]; } };
  const T = {
    turn, wait, frames, w: turn ? innerHeight : innerWidth, h: turn ? innerWidth : innerHeight, short: Math.min(innerWidth, innerHeight),
    put: (id, sel, x, y) => { const d = { el: document.querySelector(sel), x, y }; down.set(id, d); send('touchstart', id, d); },
    at: (id, x, y) => { const d = down.get(id); d.x = x; d.y = y; send('touchmove', id, d); },
    lift: (id) => { const d = down.get(id); down.delete(id); send('touchend', id, d); },
    // a finger put down at a place of the page on whatever lies there, as a browser does it: says what it landed on
    hit: (id, x, y) => { const [a, b] = cl(x, y), el = document.elementFromPoint(a, b), d = { el, x: a, y: b }; down.set(id, d); send('touchstart', id, d); return el.id === 'c' ? 'the picture' : (el.closest('#ck') ? 'the card: ' : '') + (el.tagName === 'BUTTON' ? el.textContent : el.tagName.toLowerCase()); },
    // the middle of a thing, as a place of the page
    mid: (el) => { const b = (typeof el === 'string' ? document.querySelector(el) : el).getBoundingClientRect(); return turn ? [b.top + b.height / 2, innerWidth - b.left - b.width / 2] : [b.left + b.width / 2, b.top + b.height / 2]; },
    corner: (el, dx, dy) => { const b = (typeof el === 'string' ? document.querySelector(el) : el).getBoundingClientRect(); return turn ? [b.top + dx, innerWidth - b.right + dy] : [b.left + dx, b.top + dy]; },
    key: (code, v) => dispatchEvent(new KeyboardEvent(v ? 'keydown' : 'keyup', { code, bubbles: true })),
    // Is a viewer whose eye is at (x, y, z), feet at ft, inside what is drawn? Every triangle of every thing that is shown is looked at:
    // "under" if one lies over the place and higher than the feet (a roof, a parapet, a floor), "beside" if one that stands at the
    // body's height is nearer than 18 cm (the nearest thing the eye draws is 17 cm off at the picture's corner). Null if neither.
    inside: (x, y, z, ft) => {
      const { f, s, ix } = mesh(), sh = dev.town.shown;
      for (let i = 0; i < ix.length; i += 3) {
        const a = ix[i] * 8, b = ix[i + 1] * 8, c = ix[i + 2] * 8, ax = f[a], bx = f[b], cx = f[c]; if ((ax > x + 0.2 && bx > x + 0.2 && cx > x + 0.2) || (ax < x - 0.2 && bx < x - 0.2 && cx < x - 0.2)) continue;
        const az = f[a + 2], bz = f[b + 2], cz = f[c + 2]; if ((az > z + 0.2 && bz > z + 0.2 && cz > z + 0.2) || (az < z - 0.2 && bz < z - 0.2 && cz < z - 0.2)) continue;
        const ay = f[a + 1], by = f[b + 1], cy = f[c + 1], id = s[a * 2 + 15]; if (!(sh[id] > 0) || Math.max(ay, by, cy) <= ft + 0.3) continue;
        const d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);
        if (Math.abs(d) > 1e-6) { const u = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, v = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d, w = 1 - u - v, hh = u * ay + v * by + w * cy; if (u >= 0 && v >= 0 && w >= 0 && hh > ft + 0.3) return ['under', id, +hh.toFixed(2)]; }
        if (Math.min(ay, by, cy) < y + 0.1) { const m = Math.min(seg(x, z, ax, az, bx, bz), seg(x, z, bx, bz, cx, cz), seg(x, z, cx, cz, ax, az)); if (m < 0.18) return ['beside', id, +m.toFixed(2)]; }
      }
      return null;
    },
    // What a viewer whose feet are at the height ft stands on at (x, z), by the mesh as it is drawn and not by the page's own grid of cells:
    // 'the ground', or the row of the thing whose triangle is the highest under that very place, or null: nothing within DROP under the feet.
    // (DROP is 1.3 m and not a few cm: beside a parapet the grid holds a viewer at the parapet's height over the lower roof, an old
    // roughness of the walker that no order has asked to mend. Beside a roof's edge the street is 2.5 m down or more.)
    under: (x, z, ft) => {
      const DROP = 1.3; let top = dev.hAt(x, z), who = 'the ground'; if (top > ft + 0.35) top = -1e9; const { f, s, ix } = mesh(), sh = dev.town.shown;
      for (let i = 0; i < ix.length; i += 3) {
        const a = ix[i] * 8, b = ix[i + 1] * 8, c = ix[i + 2] * 8, id = s[a * 2 + 15]; if (!(sh[id] > 0)) continue;
        const ax = f[a], bx = f[b], cx = f[c], az = f[a + 2], bz = f[b + 2], cz = f[c + 2], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-6) continue;
        const u = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, v = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d, w = 1 - u - v; if (u < -1e-4 || v < -1e-4 || w < -1e-4) continue;
        const h = u * f[a + 1] + v * f[b + 1] + w * f[c + 1]; if (h > top && h < ft + 0.35) { top = h; who = id; }
      }
      return ft - top < DROP ? who : null;
    },
    // lifted somewhere else than where the last movement said: the whole displacement comes with the lifting
    liftAt: (id, x, y) => { const d = down.get(id); [d.x, d.y] = cl(x, y); down.delete(id); send('touchend', id, d); },
    off: (id) => { const d = down.get(id); down.delete(id); send('touchcancel', id, d); },
    clear: () => { for (const id of [...down.keys()]) T.lift(id); },
    // on the picture, at a place of the page
    pic: (id, x, y) => T.put(id, '#c', ...cl(x, y)), picTo: (id, x, y) => T.at(id, ...cl(x, y)),
    slide: async (id, x, y, dx, dy, n = 8, ms = 25) => { for (let k = 1; k <= n; k++) { T.picTo(id, x + dx * k / n, y + dy * k / n); await wait(ms); } },
    tap: async (id, x, y) => { T.pic(id, x, y); await frames(2); T.lift(id); },
    twice: async (id, x, y, gap = 60, dx = 0) => { await T.tap(id, x, y); const first = dev.state().asked.kind; await wait(gap); await T.tap(id, x + dx, y); await frames(2); return first; },
    // on the control: fx to the right and fy forward, as shares of its radius
    stick: (id, fx, fy) => { const b = box('#tj'), o = offs(fx * b.r, -fy * b.r); T.put(id, '#tj', b.x + o[0], b.y + o[1]); },
    stickTo: (id, fx, fy) => { const b = box('#tj'), o = offs(fx * b.r, -fy * b.r); T.at(id, b.x + o[0], b.y + o[1]); },
    btn: (id, sel) => { const b = box(sel); T.put(id, sel, b.x, b.y); },
    // what the page says of itself
    s: () => { const t = dev.state(); return { x: F[0], y: F[1], z: F[2], yaw: F[3], pitch: F[4], walk: t.walk, ground: t.ground, top: t.top, building: t.building, asked: t.asked.kind, id: t.asked.id, t: t.touch }; },
    speed: () => Math.hypot(F[13], F[15]), rise: () => F[14],
    // the viewer's move from a to b: forward and to the right of the way they faced at a, up, and over the ground
    rel: (a, b) => { const dx = b.x - a.x, dz = b.z - a.z; return { fwd: Math.sin(a.yaw) * dx - Math.cos(a.yaw) * dz, right: Math.cos(a.yaw) * dx + Math.sin(a.yaw) * dz, up: b.y - a.y, far: Math.hypot(dx, dz) }; },
    // places: on foot in open country, looking east, pitch radians up; high in the air; under the sea; over the town
    field: async (pitch = 0) => { if (!fld) findField(); dev.askOff(); const x = fld[0], z = fld[1], y = dev.hAt(x, z) + 1.5; dev.look(x, y, z, x + Math.cos(pitch), y + Math.sin(pitch), z, 1); await frames(30); },
    air: async (pitch = 0) => { dev.askOff(); dev.look(-2000, 300, 6000, -2000, 300 + Math.sin(pitch), 6000 - Math.cos(pitch)); await frames(8); },
    sea: async (pitch = 0) => { let z = 6500; while (dev.hAt(250, z) > -25 && z < 12000) z += 50; dev.look(250, -6, z, 250, -6 + Math.sin(pitch), z + Math.cos(pitch)); await frames(8); return dev.hAt(250, z); },
    town: async () => { dev.askOff(); dev.look(-135, 140, 6060, -135, 20, 5937); await frames(8); },
    // until no journey is under way (at most ms): what was seen on the way
    journey: async (ms = 12000) => { const t0 = performance.now(), o = { low: 1e9, high: -1e9, walks: new Set() }; while (dev.state().touch.journey && performance.now() - t0 < ms) { o.low = Math.min(o.low, F[1] - dev.solid(F[0], F[2])); o.high = Math.max(o.high, F[1]); o.walks.add(dev.state().walk); await frames(1); } o.seconds = (performance.now() - t0) / 1000; o.walks = [...o.walks]; return o; },
  };
  return T;
};

const INIT = `window.T=(${mkT.toString()})();1`;
const call = (fn, ...a) => `(${fn.toString()})(${a.map((v) => JSON.stringify(v)).join(',')})`;

// where a journey ended, and what is wrong with the place, if anything
const END = `window.END=()=>{const c=T.s(),ft=c.y-1.5,m=T.inside(c.x,c.y,c.z,ft),on=c.walk?T.under(c.x,c.z,ft):'(in the air)';return{at:[c.x,c.y,c.z].map((v)=>+v.toFixed(2)),walk:c.walk,on,inside:m,above:+(c.y-c.ground).toFixed(2),bad:m?'inside: '+m.join(' '):on===null?'nothing under the feet':!c.walk&&c.y-Math.max(c.ground,c.top)<4?'left hanging in the air, low, where it may not stand':''}};1`;
// a house (its row in the town's table) comes while the journey is under way
const pComes = async (row, how, more) => {
  const G = dev.town, o = G.outlines[row - 1], n = o.length / 2, out = []; let ax = 0, az = 0; for (let i = 0; i < n; i++) { ax += o[i * 2] / n; az += o[i * 2 + 1] / n; }
  dev.trial(2); dev.hour(12);
  const away = async () => { dev.layer(0, 1); if (how === 'dig') dev.dig('before', 1); await T.frames(4); }, come = () => (how === 'dig' ? dev.dig('today', 1) : dev.layer(1, 1));
  const spots = []; for (let i = 0; i < n; i++) { const dx = ax - o[i * 2], dz = az - o[i * 2 + 1], l = Math.hypot(dx, dz); for (const c of [-0.1, 0.05]) spots.push([`corner ${i}, ${Math.abs(c * 100)} cm ${c < 0 ? 'outside' : 'inside'}`, o[i * 2] + dx / l * c, o[i * 2 + 1] + dz / l * c]); }
  for (const [what, x, z] of [...more, ...spots]) {
    const g = dev.hAt(x, z);
    dev.trial(2); dev.askOff(); await away(); const before = G.shown[row]; dev.look(x, g + 40, z - 0.05, x, g, z); await T.frames(4); await T.twice(4, T.w / 2, T.h / 2, 40); const s = T.s(); await T.wait(700); come(); await T.frames(4); const during = [T.s().t.journey, G.shown[row]]; await T.journey(); await T.wait(300);
    out.push({ what, to: s.t.to && [s.t.to[0], s.t.to[2]].map((v) => +v.toFixed(2)), journey: s.t.journey, before, during, ...END() });
  }
  return out;
};
const xComes = (row, how) => (v) => [
  { state: `CONTROL: house ${row} is away at the start, a journey sets off to each of ${v.length} places at its corners, and the house comes ${how === 'dig' ? 'by the dig' : 'by a change of layer'} before it ends`, ok: v.length > 2 && v.every((r) => r.journey === 2 && !(r.before > 0) && r.during[0] === 2 && r.during[1] > 0), got: v.map((r) => [r.journey, r.before, ...r.during]), want: 'journey 2, shown 0, then journey 2 and shown over 0, at every corner' },
  { state: `house ${row} comes to the place while the journey is under way: where the viewer ends`, ok: v.every((r) => !r.bad), got: v.filter((r) => r.bad).length ? v.filter((r) => r.bad).map((r) => [r.what, r.bad, r.walk, r.above, r.at]) : v.map((r) => [r.what, r.on, r.above]), want: 'on foot on the ground or on a roof, or hovering well clear: never inside, never with nothing under the feet, never left hanging at the height of a street' }];
// a wall near by, from the street
const pWalls = async () => {
  dev.trial(2); dev.hour(12); const o = {}, cx = T.w / 2, cy = T.h / 2;
  const go = async (p) => { dev.trial(2); dev.askOff(); dev.look(...p, 1); await T.frames(30); const a = T.s(); await T.twice(4, cx, cy); const s = T.s(); await T.journey(); await T.wait(600); const c = T.s(); return { from: [a.x, a.y, a.z].map((v) => +v.toFixed(2)), journey: s.t.journey, up: +(c.y - a.y).toFixed(2), moved: +T.rel(a, c).far.toFixed(2), roof: c.top > c.ground + 0.3, ...END() }; };
  { const x = -151.5, z = 5912.6, y = dev.hAt(x, z) + 1.5; o.eleven = await go([x, y, z, x, y, z + 1]); }
  { T.key('Digit7', 1); T.key('Digit7', 0); await T.frames(20); const s = T.s(), b = 5 * Math.PI / 180; o.seven = await go([s.x, s.y, s.z, s.x + Math.sin(b), s.y, s.z + Math.cos(b)]); }
  { await T.field(-0.3); dev.trial(2); const a = T.s(); await T.twice(4, cx, cy); const s = T.s(); await T.journey(); await T.wait(400); const c = T.s(); o.open = { journey: s.t.journey, moved: T.rel(a, c).far, walk: c.walk, ...END() }; }
  { dev.trial(2); dev.askOff(); const r = 4, q = dev.town.outlines[r - 1], n = q.length / 2; let ax = 0, az = 0; for (let i = 0; i < n; i++) { ax += q[i * 2] / n; az += q[i * 2 + 1] / n; } const top = dev.solid(ax, az); dev.look(ax, top + 25, az + 20, ax, top, az); await T.frames(8); await T.twice(4, cx, cy); const s = T.s(); await T.journey(); await T.wait(300); const c = T.s(); o.roof = { journey: s.t.journey, building: c.building, want: r, ...END() }; }
  return o;
};
const street = (r) => r.journey > 0 && r.walk === 1 && !r.roof && Math.abs(r.up) < 1.5 && r.on === 'the ground' && !r.bad;
const xWalls = (v) => [
  { state: 'a double tap on the wall of house 11, on foot in the street at (-151.5, 5912.6), facing south', ok: street(v.eleven), got: v.eleven, want: 'a journey that ends on foot on the ground of the street, not on a roof' },
  { state: 'a double tap from viewpoint 7, level, 5 degrees east of south', ok: street(v.seven), got: v.seven, want: 'a journey that ends on foot on the ground of the street, not on a roof or beside one' },
  { state: 'CONTROL: a double tap on open ground near by', ok: v.open.journey === 1 && v.open.moved > 1.5 && v.open.walk === 1 && !v.open.bad, got: v.open, want: 'walked to' },
  { state: 'CONTROL: a double tap on the middle of a roof, from the air', ok: v.roof.journey === 2 && v.roof.building === v.roof.want && v.roof.walk === 1 && !v.roof.bad && v.roof.above > 2, got: v.roof, want: 'on that roof, on foot' }];
// what a journey is on its way to, from two streets
const pSupport = async () => {
  dev.trial(2); dev.hour(12); const bad = [], kinds = { ground: 0, roof: 0, hover: 0, none: 0 }; let n = 0;
  T.key('Digit7', 1); T.key('Digit7', 0); await T.frames(20); const v7 = T.s(), y0 = dev.hAt(-151.5, 5912.6) + 1.5;
  for (const p of [[v7.x, v7.y, v7.z, v7.x + Math.sin(0.09), v7.y, v7.z + Math.cos(0.09)], [-151.5, y0, 5912.6, -151.5, y0 + 0.1, 5913.6]]) for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) {
    dev.trial(2); dev.askOff(); dev.look(...p, 1); await T.frames(4); const x = T.w * (0.08 + 0.84 * i / 8), y = T.h * (0.2 + 0.72 * j / 4), a = T.s(); await T.twice(4, x, y, 40); const t = T.s().t; n++;
    if (!t.journey) { kinds.none++; continue; } if (Math.hypot(t.to[0] - a.x, t.to[2] - a.z) < 0.01) { kinds.hover++; continue; }
    const ft = t.journey === 1 ? dev.solid(t.to[0], t.to[2]) : t.to[1] - 1.5, on = T.under(t.to[0], t.to[2], ft), m = T.inside(t.to[0], ft + 1.5, t.to[2], ft); kinds[on === 'the ground' ? 'ground' : 'roof']++;
    if (on === null || m) bad.push([n, t.to.map((q) => (q === null ? q : +q.toFixed(2))), on === null ? 'nothing under the feet' : 'inside: ' + m.join(' ')]);
  }
  dev.trial(2); return { taps: n, kinds, bad };
};
const xSupport = (v) => [{ state: 'the places that double taps in two streets lead to', ok: v.bad.length === 0, got: { unsupported: v.bad.length, first: v.bad.slice(0, 6) }, want: 'something under the feet at every one, and none inside' },
  { state: 'CONTROL: most of those taps set off', ok: v.taps === 90 && v.kinds.none <= 30 && v.kinds.ground >= 20, got: v.kinds, want: 'at most 30 of 90 that go nowhere, at least 20 to the ground' }];
// fingers
const pFingers = async () => {
  const o = {}, cx = T.w / 2, cy = T.h / 2, S = 80, A = -3, B = 0, menu = async () => { document.getElementById('o').click(); await T.frames(3); document.getElementById('d').click(); await T.frames(3); };
  const place = (x, y) => { const [a, b] = T.turn ? [innerWidth - y, x] : [x, y], e = document.elementFromPoint(a, b); return !e ? '' : e.id === 'c' ? 'picture' : e.closest('#ck') ? 'card' : 'other'; };
  dev.trial(3);
  { await T.air(); const a = T.s(); T.pic(B, cx, cy); await T.slide(B, cx, cy, S, 0); const b = T.s(); T.lift(B); o.one = Math.abs(b.yaw - a.yaw); }
  // a fresh finger moves while one that the menu let go of is still down
  { await T.air(); T.pic(A, cx - 90, cy); await T.wait(450); await menu(); T.pic(B, cx + 40, cy + 40); await T.wait(60); const a = T.s(); await T.slide(B, cx + 40, cy + 40, S, 0); await T.frames(3); const b = T.s(); T.lift(A); await T.frames(2); T.lift(B); o.fresh = Math.abs(b.yaw - a.yaw); dev.askOff(); await T.wait(400); }
  // the place: where a first tap opens a card that covers it, and the picture is free 32 px to its right
  let P = null; await T.town();
  for (const y of [cy, cy + 40, cy - 40]) { if (P) break; await T.town(); await T.tap(B, cx, y); await T.frames(2); if (T.s().asked === 'nothing') { dev.askOff(); await T.wait(450); continue; } let r = 0; for (let x = 20; x < T.w - 60; x += 2) if (place(x, y) === 'card' && place(x + 32, y) === 'picture') r = x; dev.askOff(); await T.wait(450);
    for (const x of [r, r - 6, r - 12]) { if (P || !r) break; await T.town(); await T.tap(B, x, y); await T.frames(2); if (place(x, y) === 'card' && place(x + 32, y) === 'picture') P = [x, y]; dev.askOff(); await T.wait(450); } }
  o.place = P;
  if (P) {
    const [x, y] = P;
    { await T.town(); await T.tap(B, x, y); await T.wait(40); const on = [T.hit(A, x, y)]; await T.frames(1); on.push(T.hit(5, x + 32, y)); await T.frames(1); T.lift(5); await T.frames(3); const a = T.s(); T.lift(A); await T.frames(3); const b = T.s(); o.pictureFirst = { on, journey: [a.t.journey, b.t.journey] }; dev.trial(3); dev.askOff(); await T.wait(450); }
    { await T.town(); await T.tap(B, x, y); await T.wait(40); const on = [T.hit(A, x, y)]; await T.frames(1); on.push(T.hit(5, x + 32, y)); await T.frames(1); T.lift(A); await T.frames(3); const a = T.s(); await T.slide(5, x + 32, y, S, 0); await T.frames(3); const b = T.s(); T.lift(5); o.cardFirst = { on, journey: a.t.journey, turned: Math.abs(b.yaw - a.yaw) }; dev.trial(3); dev.askOff(); await T.wait(450); }
    // a second finger on the very same part of the card, further than a second tap may be from the first
    { await T.town(); await T.tap(B, x, y); await T.wait(40); const el = (u, w) => { const [a, b] = T.turn ? [innerWidth - w, u] : [u, w]; return document.elementFromPoint(a, b); }; let q = null;
      for (let u = x; u > x - 42 && !q; u -= 6) for (let w = y - 42; w < y + 42 && !q; w += 6) { if (Math.hypot(u - x, w - y) > 40 || place(u, w) !== 'card') continue; const e0 = el(u, w); for (let dy = -160; dy <= 160 && !q; dy += 6) for (let dx = -240; dx <= 60 && !q; dx += 6) if (Math.hypot(u + dx - x, w + dy - y) > 50 && Math.hypot(dx, dy) > 46 && el(u + dx, w + dy) === e0) q = [u, w, u + dx, w + dy]; }
      if (q) { dev.askOff(); await T.wait(450); await T.town(); await T.tap(B, x, y); await T.wait(40); const on = [T.hit(A, q[0], q[1])]; await T.frames(1); on.push(T.hit(5, q[2], q[3])); await T.frames(1); T.lift(A); await T.frames(3); const a = T.s(); await T.slide(5, q[2], q[3], 40, 0); await T.frames(3); const b = T.s(); T.clear(); o.sameCard = { on, places: q, turned: Math.abs(b.yaw - a.yaw) + Math.abs(b.pitch - a.pitch) }; } else o.sameCard = null; dev.trial(3); dev.askOff(); await T.wait(450); }
  }
  // a drag whose whole way comes with the lifting, between two taps
  { await T.field(-0.3); dev.trial(2); await T.tap(B, cx, cy); const t1 = performance.now(); await T.wait(20); T.pic(B, cx, cy + 50); T.picTo(B, cx + 6, cy + 50); await T.frames(1); T.liftAt(B, cx + 85, cy + 50); await T.wait(20); const gap = performance.now() - t1; await T.tap(B, cx, cy); await T.frames(3); o.late = { gap: Math.round(gap), journey: T.s().t.journey }; dev.trial(2); dev.askOff(); await T.wait(450); }
  { await T.town(); dev.trial(2); await T.twice(B, cx, cy); o.twice = T.s().t.journey; dev.trial(2); }
  o.short = T.short; return o;
};
const TURN = 0.25; // (radians that 80 px must turn the view at least; an ordinary finger turns it by about 0.5)
const xFingers = (v) => [
  { state: 'CONTROL: one finger slides 80 px on the picture', ok: v.one > TURN, got: v.one, want: `the view turns by more than ${TURN}` },
  { state: 'CONTROL: an ordinary double tap', ok: v.twice > 0, got: v.twice, want: 'a journey' },
  { state: 'a fresh finger slides 80 px while one that the menu let go of is still down', ok: v.fresh > TURN, got: v.fresh, want: `the view turns by more than ${TURN}` },
  { state: 'CONTROL: a place was found where the card a tap opens covers the finger and the picture beside it is free', ok: !!v.place && v.pictureFirst.on[0].startsWith('the card') && v.pictureFirst.on[1] === 'the picture' && v.cardFirst.on[0].startsWith('the card') && v.cardFirst.on[1] === 'the picture', got: [v.place, v.pictureFirst && v.pictureFirst.on, v.cardFirst && v.cardFirst.on], want: 'a place, one finger on the card and one on the picture' },
  ...(v.place ? [
    { state: 'two fingers, one on the card where the second tap would be and one on the picture: the one on the picture is lifted first', ok: v.pictureFirst.journey.join() === '0,0', got: v.pictureFirst, want: 'two fingers are no double tap: no journey, then or when the other is lifted' },
    { state: 'the same two fingers, the one on the card lifted first; then the other slides 80 px', ok: v.cardFirst.journey === 0 && v.cardFirst.turned > TURN, got: v.cardFirst, want: `no journey, and the view turns by more than ${TURN}` },
    { state: 'a second finger on the same part of the card, further off than a second tap may be, slides 80 px after the first is lifted', ok: !!v.sameCard && v.sameCard.on.every((w) => w.startsWith('the card')) && v.sameCard.turned < 0.01, got: v.sameCard || 'no such place was found: the row is to be written anew, not passed', want: "the card's own finger: the view does not turn" }] : []),
  { state: 'between two taps, a drag of 85 px whose way comes with the lifting', ok: v.late.gap < 300 && v.late.journey === 0, got: v.late, want: 'the last tap is a first tap: no journey (and the taps within 300 ms, or the row says nothing)' }];

// ---------------------------------------------------------------- run them
const init = [{ run: INIT, wait: 100 }, { run: END, wait: 50 }], dev_ = (size) => ['--device', size, '--hash', 'touch', '--level', 'low', '--nohud'];
const step = (fn, a, expect) => [...init, { id: 'v', run: call(fn, ...a), wait: 50, expect }];
const groups = {
  'fingers-wide': { args: dev_('844x390'), steps: step(pFingers, [], xFingers) }, 'fingers-tall': { args: dev_('390x844'), steps: step(pFingers, [], xFingers) },
  walls: { args: dev_('844x390'), steps: step(pWalls, [], xWalls) }, support: { args: dev_('844x390'), steps: step(pSupport, [], xSupport) },
  'journeys-9': { args: dev_('844x390'), steps: step(pComes, [9, 'dig', [["the review's own place", -123.43, 5888.48]]], xComes(9, 'dig')) }, 'journeys-35': { args: dev_('844x390'), steps: step(pComes, [35, 'dig', []], xComes(35, 'dig')) }, 'journeys-245': { args: dev_('844x390'), steps: step(pComes, [245, 'layer', [["the review's own place", -88.48, 5608.02]]], xComes(245, 'layer')) },
};
const only = arg('only') ? arg('only').split(',') : Object.keys(groups);
for (const n of only) if (!groups[n]) { console.error(`ERROR touch-cases: no group ${n} (there are: ${Object.keys(groups).join(', ')})`); process.exit(3); }
const one = (name) => new Promise((done) => {
  const g = groups[name], sf = path.join(tmp, name + '-steps.json'), jf = path.join(tmp, name + '.json'); writeFileSync(sf, JSON.stringify(g.steps.map(({ expect, ...s }) => s)));
  const p = spawn(process.execPath, [SHOT, '--page', PAGE, '--steps-file', sf, '--json', jf, '--out', path.join(tmp, name), ...g.args], { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = ''; p.stdout.on('data', (d) => { log += d; }); p.stderr.on('data', (d) => { log += d; });
  p.on('exit', () => { let r; try { r = JSON.parse(readFileSync(jf, 'utf8')); } catch { done({ name, dead: log.slice(-900) }); return; }
    const x = r.results.find((s) => s.step === 'v'), s = g.steps.find((q) => q.expect); if (!x || !x.value || typeof x.value !== 'object') { done({ name, dead: `the step gave no reading: ${JSON.stringify(x).slice(0, 600)} ${(r.problems || []).join(' | ').slice(0, 300)}` }); return; }
    let rows; try { rows = s.expect(x.value); } catch (e) { done({ name, dead: `the reading could not be judged: ${e.message}` }); return; } done({ name, rows, problems: r.problems || [] }); });
});
const queue = [...only], all = []; await Promise.all([0, 1, 2, 3].map(async () => { while (queue.length) all.push(await one(queue.shift())); })); all.sort((a, b) => only.indexOf(a.name) - only.indexOf(b.name));
let bad = 0, ctl = 0, dead = 0, n = 0; const f3 = (k, x) => (typeof x === 'number' ? +x.toFixed(3) : x), names = [];
for (const g of all) {
  if (g.dead !== undefined) { dead++; console.log(`== ${g.name}: no result\n${g.dead}`); continue; }
  for (const r of g.rows) { n++; if (!r.ok) { bad++; if (r.state.startsWith('CONTROL')) ctl++; names.push(g.name); } console.log(`${r.ok ? 'ok  ' : 'BAD '} ${g.name}: ${r.state}\n       ${r.ok ? '' : `expected ${r.want}; `}came back ${JSON.stringify(r.got, f3).slice(0, 700)}`); }
  for (const p of g.problems) { n++; bad++; names.push(g.name); console.log(`BAD  ${g.name}: the page logged: ${p.slice(0, 300)}`); }
}
if (arg('json')) writeFileSync(path.resolve(arg('json')), JSON.stringify(all, null, 1) + '\n');
if (dead) { console.error(`ERROR touch-cases: ${dead} of ${all.length} groups gave no result`); process.exit(3); }
if (bad) { console.error(`FAIL touch-cases: ${bad} of ${n} rows are wrong${ctl ? ` (${ctl} of them controls: ordinary touch is broken)` : ''}, in ${[...new Set(names)].join(', ')}; each BAD row says what was expected`); process.exit(1); }
console.log(`PASS touch-cases: ${n} rows in ${all.length} groups: a house that comes during a journey, walls, support under the feet, fingers on the card and let go of`); process.exit(0);
