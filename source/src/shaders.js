// ============================================================================
// WGSL sources
// ============================================================================

const W_NOISE = /*wgsl*/`
fn ss(a: f32, b: f32, x: f32) -> f32 { let t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); }
fn h31(p: vec3f) -> f32 { var q = fract(p * vec3f(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
fn h33(p: vec3f) -> vec3f { var q = fract(p * vec3f(.1031, .1030, .0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yxx) * q.zyx); }
fn vn(p: vec3f) -> f32 {
  let i = floor(p); let f = fract(p); let u = f * f * (3. - 2. * f);
  return mix(mix(mix(h31(i), h31(i + vec3f(1., 0., 0.)), u.x), mix(h31(i + vec3f(0., 1., 0.)), h31(i + vec3f(1., 1., 0.)), u.x), u.y),
             mix(mix(h31(i + vec3f(0., 0., 1.)), h31(i + vec3f(1., 0., 1.)), u.x), mix(h31(i + vec3f(0., 1., 1.)), h31(i + vec3f(1., 1., 1.)), u.x), u.y), u.z);
}
fn fbm(p: vec3f, n: i32) -> f32 {
  var a = .5; var s = 0.; var q = p;
  for (var i = 0; i < n; i++) { s += a * vn(q); q = q * 2.03 + vec3f(17.1, 31.7, 5.3); a *= .5; }
  return s / (1. - 2. * a);
}
fn wor(p: vec3f) -> f32 {
  let i = floor(p); let f = fract(p); var d = 9.;
  for (var x = -1; x <= 1; x++) { for (var y = -1; y <= 1; y++) { for (var z = -1; z <= 1; z++) {
    let o = vec3f(f32(x), f32(y), f32(z)); let r = o + h33(i + o) - f; d = min(d, dot(r, r));
  } } }
  return sqrt(d);
}
`;

// ---------------------------------------------------------------- fullscreen helpers
const W_FS = /*wgsl*/`
@vertex fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f { return vec4f(f32(i32(i & 1u) * 4 - 1), f32(i32(i >> 1u) * 4 - 1), 0., 1.); }
`;

// rock detail texture (tileable): rg = slope, b = height, a = mottling
const W_DETAIL = W_NOISE + W_FS + /*wgsl*/`
fn hp(p: vec2f, per: f32) -> f32 { return h31(vec3f(p - per * floor(p / per), per)); }
fn tn(p: vec2f, per: f32) -> f32 {
  let i = floor(p); let f = fract(p); let u = f * f * (3. - 2. * f);
  return mix(mix(hp(i, per), hp(i + vec2f(1., 0.), per), u.x), mix(hp(i + vec2f(0., 1.), per), hp(i + vec2f(1., 1.), per), u.x), u.y);
}
fn tf(uv: vec2f, per: f32, n: i32) -> f32 { var a = .5; var s = 0.; var pr = per; for (var i = 0; i < n; i++) { s += a * tn(uv * pr + f32(i) * 7.3, pr); pr *= 2.; a *= .5; } return s / (1. - 2. * a); }
fn tw(p: vec2f, per: f32) -> vec3f {
  let i = floor(p); let f = fract(p); var d = vec2f(9.); var id = 0.;
  for (var x = -1; x <= 1; x++) { for (var y = -1; y <= 1; y++) {
    let o = vec2f(f32(x), f32(y)); let c = i + o; let cw = c - per * floor(c / per);
    let hh = h33(vec3f(cw, per)); let r = o + hh.xy - f; let l = dot(r, r);
    if (l < d.x) { d.y = d.x; d.x = l; id = hh.z; } else if (l < d.y) { d.y = l; }
  } }
  return vec3f(sqrt(d), id);
}
fn H(uv: vec2f) -> f32 {
  let wq = uv + .11 * (vec2f(tf(uv, 3., 4), tf(uv + .5, 3., 4)) - .5);
  let f = tf(wq, 3., 8);
  let r1 = 1. - abs(tf(wq + 1.7, 5., 6) * 2. - 1.);
  let cr = min(abs(tf(wq + 4.1, 4., 5) * 2. - 1.) * 7., 1.);
  let cr2 = min(abs(tf(wq.yx + 2.3, 9., 4) * 2. - 1.) * 9., 1.);
  let pt = tw(wq * 29., 29.);
  let pit = (1. - ss(.0, .34, pt.x)) * step(.62, pt.z);
  return f * .50 + r1 * r1 * .24 + cr * cr2 * .26 - pit * .07;
}
@fragment fn fs(@builtin(position) fc: vec4f) -> @location(0) vec4f {
  let uv = fc.xy / 1024.; let e = 1. / 1024.;
  let h = H(uv);
  let gx = H(uv + vec2f(e, 0.)) - H(uv - vec2f(e, 0.)); let gy = H(uv + vec2f(0., e)) - H(uv - vec2f(0., e));
  let s = clamp(vec2f(gx, gy) * 1024. * .5 * .075, vec2f(-1.), vec2f(1.));
  return vec4f(-s * .5 + .5, h, tf(uv + 3.7, 3., 5));
}
`;

// blit / mip / bloom chain
const W_BLIT = W_FS + /*wgsl*/`
@group(0) @binding(0) var t: texture_2d<f32>;
@group(0) @binding(1) var s: sampler;
fn uvOf(fc: vec4f, k: f32) -> vec2f { return fc.xy * k / vec2f(textureDimensions(t)); }
@fragment fn fsMip(@builtin(position) fc: vec4f) -> @location(0) vec4f { return textureSampleLevel(t, s, uvOf(fc, 2.), 0.); }
fn kar(c: vec3f) -> vec4f { let w = 1. / (1. + max(c.r, max(c.g, c.b))); return vec4f(c * w, w); }
@fragment fn fsDown0(@builtin(position) fc: vec4f) -> @location(0) vec4f {
  let uv = uvOf(fc, 2.); let e = 1. / vec2f(textureDimensions(t));
  let a = kar(min(textureSampleLevel(t, s, uv + e * vec2f(-1., -1.), 0.).rgb, vec3f(24.)));
  let b = kar(min(textureSampleLevel(t, s, uv + e * vec2f(1., -1.), 0.).rgb, vec3f(24.)));
  let c = kar(min(textureSampleLevel(t, s, uv + e * vec2f(-1., 1.), 0.).rgb, vec3f(24.)));
  let d = kar(min(textureSampleLevel(t, s, uv + e * vec2f(1., 1.), 0.).rgb, vec3f(24.)));
  let m = a + b + c + d;
  return vec4f(m.rgb / m.a, 1.);
}
@fragment fn fsDown(@builtin(position) fc: vec4f) -> @location(0) vec4f {
  let uv = uvOf(fc, 2.); let e = 1. / vec2f(textureDimensions(t));
  return (textureSampleLevel(t, s, uv + e * vec2f(-1., -1.), 0.) + textureSampleLevel(t, s, uv + e * vec2f(1., -1.), 0.)
        + textureSampleLevel(t, s, uv + e * vec2f(-1., 1.), 0.) + textureSampleLevel(t, s, uv + e * vec2f(1., 1.), 0.)) * .25;
}
@fragment fn fsUp(@builtin(position) fc: vec4f) -> @location(0) vec4f {
  let uv = uvOf(fc, .5); let e = .75 / vec2f(textureDimensions(t));
  return (textureSampleLevel(t, s, uv + e * vec2f(-1., -1.), 0.) + textureSampleLevel(t, s, uv + e * vec2f(1., -1.), 0.)
        + textureSampleLevel(t, s, uv + e * vec2f(-1., 1.), 0.) + textureSampleLevel(t, s, uv + e * vec2f(1., 1.), 0.)) * .25;
}
`;

// animated water texture: r = caustic, ba = surface slope
const W_WATER = W_FS + /*wgsl*/`
@group(0) @binding(0) var<uniform> tm: vec4f;
fn caus(uv: vec2f, t: f32) -> f32 {
  let p = uv * 6.2831853;
  var i = p; var c = 0.;
  for (var n = 1; n <= 5; n++) {
    let tt = t * (1. - 3.5 / f32(n));
    i = p + vec2f(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    let s = sin(i.x + tt); let k = cos(i.y + tt);
    c += abs(s * k) / (1.25 * sqrt(s * s + k * k) + 1e-4);
  }
  c = 1.17 - pow(c / 5., 1.4);
  return pow(abs(c), 8.);
}
const WK = array<vec3f, 10>(vec3f(1., 2., 1.), vec3f(-2., 1., .9), vec3f(3., 1., .6), vec3f(1., -4., .5), vec3f(4., 3., .4),
  vec3f(-3., 5., .32), vec3f(6., -2., .28), vec3f(5., 7., .2), vec3f(-8., 3., .18), vec3f(2., 11., .14));
@fragment fn fs(@builtin(position) fc: vec4f) -> @location(0) vec4f {
  let uv = fc.xy / ${WATER}.; let t = tm.x;
  let c = caus(uv, t * .45 + 23.);
  let wu = uv + .02 * vec2f(sin(6.2831853 * (uv.y * 2. + .1 * t)), cos(6.2831853 * (uv.x * 3. - .07 * t)));
  var s = vec2f(0.);
  for (var i = 0; i < 10; i++) {
    let k = WK[i];
    s += k.xy * k.z * cos(dot(k.xy, wu) * 6.2831853 + t * (.5 + .35 * sqrt(length(k.xy))) * select(-1., 1., (i & 1) == 0) + f32(i) * 1.7);
  }
  return vec4f(c, c, s * .06);
}
`;

// ---------------------------------------------------------------- shared scene code
// G is the per-frame block: sm = the island's shadow map, tm = the town's; sun.w = how fresh the breeze is (0-1); mis =
// exposure, light-shaft strength, 1 while the edge of the excavated walls is shown, the height of the sea surface at the
// camera; sunc = sunlight at sea level (w: 1 at night); cam.w = time in seconds; ly = THE THREE NUMBERS EVERY THING IS
// SHOWN BY (docs/layers/README.md): the layer (0 Found, 1 Inferred, 2 Imagined, moving smoothly during a change), the
// year BCE, the day of the year counted from the spring equinox, and w: how sharply a change of layer spreads as a wave;
// pt = the plain tone of the land where its colour has no source (w: 1 for the frames of a fade); pb = the plain tone of buildings.
// a colour from the data, as WGSL
const v3 = (c) => `vec3f(${c})`;
const S_G = /*wgsl*/`
struct G { vp: mat4x4f, sm: mat4x4f, cam: vec4f, right: vec4f, up: vec4f, fwd: vec4f, sun: vec4f, res: vec4f, mis: vec4f, sunc: vec4f, tm: mat4x4f, ly: vec4f, pt: vec4f, pb: vec4f, se: vec4f, s0: vec4f, s1: vec4f, s2: vec4f, mo: vec4f, mc: vec4f, ms: vec4f, ep: vec4f, x1: vec4f };
const TAU = 6.2831853;
const ZFAR = 6e4;
const LOW = ${LV > 1};
const DOM = ${DOM}.;
const RE = ${RE}.;
const RA = ${RA}.;
const HR = ${HR}.;
const HM = ${HM}.;
const BR = vec3f(5.802e-6, 13.558e-6, 33.1e-6);
const BO = vec3f(.65e-6, 1.881e-6, .085e-6);
const BM = ${BM};
const BME = ${BME};
const SKYI = ${SUNE * PI};
const SIG = vec3f(.058, .0235, .0195);
const KD = vec3f(.056, .0245, .0170);
const WCOL = vec3f(.13, .52, .92);
fn sat(x: f32) -> f32 { return clamp(x, 0., 1.); }
fn ss(a: f32, b: f32, x: f32) -> f32 { let t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); }
fn ign(p: vec2f) -> f32 { return fract(52.9829189 * fract(dot(p, vec2f(.06711056, .00583715)))); }
fn hs(x: f32) -> f32 { return fract(sin(x * 127.1) * 43758.5453); }
fn fin(c: vec3f) -> vec4f { return vec4f(min(max(c, vec3f(0.)), vec3f(60.)), 1.); }
fn h21(p: vec2f) -> f32 { var q = fract(p.xyx * vec3f(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
fn n2(p: vec2f) -> f32 { let i = floor(p); let f = fract(p); let u = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2f(1., 0.)), u.x), mix(h21(i + vec2f(0., 1.)), h21(i + vec2f(1., 1.)), u.x), u.y); }
// soft noise over the ground, 0 to 1, with features about 1/f metres across
fn gn(p: vec2f, f: f32) -> f32 { return n2(p * f) * .6 + n2(p * f * 2.7 + 11.3) * .28 + n2(p * f * 7.1 + 5.7) * .12; }
fn h22(p: vec2f) -> vec2f { var q = fract(p.xyx * vec3f(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
// stones fitted together (rubble in a wall, flags in a street): x = how far to the nearest joint, in cells; yz = the stone's own two numbers
fn vorc(p: vec2f, c: ptr<function, vec2f>) -> vec3f {
  let i = floor(p); let f = fract(p); var a = vec2f(0.); var b = vec2f(0.); var da = 9.; var db = 9.; var id = vec2f(0.);
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) {
    let o = vec2f(f32(x), f32(y)); let hh = h22(i + o); let r = o + hh - f; let d = dot(r, r);
    if (d < da) { db = da; b = a; da = d; a = r; id = hh; } else if (d < db) { db = d; b = r; }
  } }
  *c = a;
  return vec3f(dot((a + b) * .5, normalize(b - a)), id);
}
fn vor(p: vec2f) -> vec3f { var c: vec2f; return vorc(p, &c); }
// paving of large flagstones (T2#11); its colour is a liberty (A-L2). px = the width of a pixel there, in metres
fn flags(p: vec2f, px: f32) -> vec3f {
  let v = vor(p * 1.6); let fine = ss(.3, .06, px);
  return mix(vec3f(.25, .235, .21) * (.76 + .5 * v.y * fine + .12 * (1. - fine)), vec3f(.1, .09, .08), ss(.035, .008, v.x) * ss(.05, .012, px));
}
`;

// ---------------------------------------------------------------- the sky, looked up by direction
// A small picture of the whole sky as the camera sees it, redrawn every frame: single scattering by air (Rayleigh), haze
// (Mie) and ozone along each view ray on a round Earth, plus a flat share for light scattered more than once. u is the
// compass angle from the sun, v the height above the horizon (stretched near it).
const SKYW = 192, SKYH = 108;
const W_SKYLUT = S_G + W_FS + /*wgsl*/`
@group(0) @binding(0) var<uniform> g: G;
fn rsi(ro: vec3f, rd: vec3f, r: f32) -> vec2f {
  let b = dot(ro, rd); let h = b * b - dot(ro, ro) + r * r;
  if (h < 0.) { return vec2f(-1.); }
  let q = sqrt(h); return vec2f(-b - q, -b + q);
}
fn dn(h: f32) -> vec3f { return vec3f(exp(-h / HR), exp(-h / HM), max(0., 1. - abs(h - 25000.) / 15000.)); }
fn tSun(p: vec3f, L: vec3f) -> vec3f {
  if (rsi(p, L, RE).x > 0.) { return vec3f(0.); }
  let tt = rsi(p, L, RA).y; var o = vec3f(0.);
  for (var i = 0; i < 8; i++) { o += dn(length(p + L * (tt * (f32(i) + .5) / 8.)) - RE); }
  o *= tt / 8.;
  return exp(-(BR * o.x + vec3f(BME * o.y) + BO * o.z));
}
@fragment fn fs(@builtin(position) fc: vec4f) -> @location(0) vec4f {
  let uv = fc.xy / vec2f(${SKYW}., ${SKYH}.);
  let c = uv.y * 2. - 1.; let el = sign(c) * c * c * 1.5708; let az = uv.x * TAU;
  let rd = vec3f(cos(el) * cos(az), sin(el), cos(el) * sin(az));
  let L = vec3f(sqrt(max(1. - g.sun.y * g.sun.y, 0.)), g.sun.y, 0.);
  let ro = vec3f(0., RE + max(g.cam.y, 2.), 0.);
  var tm = rsi(ro, rd, RA).y; let gh = rsi(ro, rd, RE).x; let ground = gh > 0.;
  if (ground) { tm = gh; }
  let mu = dot(rd, L); let pr = .0596831 * (1. + mu * mu);
  let pm = .0795775 * .36 / pow(1.64 - 1.6 * mu, 1.5);
  var T = vec3f(1.); var S = vec3f(0.);
  for (var i = 0; i < 32; i++) {
    let u = (f32(i) + .5) / 32.; let ds = tm * u / 16.;
    let p = ro + rd * (tm * u * u); let d = dn(length(p) - RE);
    let sr = BR * d.x; let sm = BM * d.y; let ex = sr + vec3f(BME * d.y) + BO * d.z;
    let ts = tSun(p, L);
    let ins = ts * (sr * pr + sm * pm) + (sr + vec3f(sm)) * (ts * .028 + vec3f(.0012, .0016, .0022) * ss(-.38, .1, g.sun.y));
    let sg = exp(-ex * ds);
    S += T * ins * (1. - sg) / max(ex, vec3f(1e-9));
    T *= sg;
  }
  // past the edge of the sea mesh the ray ends on open water
  if (ground) { S += T * vec3f(.004, .010, .018) * (tSun(ro + rd * tm, L) * max(L.y, 0.) + .03); }
  return vec4f(S, 1.);
}
`;

const S_B = S_G + /*wgsl*/`
@group(0) @binding(0) var<uniform> g: G;
@group(0) @binding(1) var sR: sampler;
@group(0) @binding(2) var sC: sampler;
@group(0) @binding(3) var sS: sampler_comparison;
@group(0) @binding(4) var tSh: texture_depth_2d;
@group(0) @binding(5) var tW: texture_2d<f32>;
@group(0) @binding(6) var tD: texture_2d<f32>;
@group(0) @binding(7) var tH: texture_2d<f32>;
@group(0) @binding(8) var tN: texture_2d<f32>;
@group(0) @binding(9) var tG: texture_2d<f32>;
@group(0) @binding(10) var tSky: texture_2d<f32>;
struct WV { w: array<vec4f, ${NWAVE * 2}> };
@group(0) @binding(11) var<uniform> wv: WV;
@group(0) @binding(12) var sA: sampler;
@group(0) @binding(13) var tTs: texture_depth_2d;
@group(0) @binding(14) var tT: texture_2d<f32>;
@group(0) @binding(15) var tT2: texture_2d<f32>;
// The town's table: a row a building (r), then the dig (work order 009): dg.x is the step of the excavation shown (0 before
// the first year ... the last step is today, when all that was dug is shown), and dw holds each building's window in those
// steps, two buildings to a row. The dig's place lives here, not in G, because G is full (docs/layers/README.md, §3b).
struct TB { r: array<vec4f, 512>, dg: vec4f, dw: array<vec4f, 256> };
@group(0) @binding(16) var<uniform> tb: TB;
const MIP0 = ${log2(DOM / TS)};
const LK = ${LK};
// ---- THE ONE VISIBILITY FUNCTION, the same text in every stage. A thing's layer with its turn in the wave (lt), the
// years it stands for (first and last, BCE, so first > last) and its days of the year (first and last, counted from the
// spring equinox; the window may run over the new year) give one number: 0 hidden to 1 shown.
// A change of layer spreads as a wave (D41): a thing whose turn is t (0 first, 1 last) is held back by t. In between,
// a thing is drawn through a screen of holes (holes(), below); nothing is sorted or blended.
fn visL(lt: vec2f) -> f32 { return clamp((g.ly.x - lt.x + 1.) * (1. + g.ly.w) - lt.y * g.ly.w, 0., 1.); }
fn visY(y: vec2f) -> f32 { return clamp((y.x - g.ly.y) / 3. + 1., 0., 1.) * clamp((g.ly.y - y.y) / 3. + 1., 0., 1.); }
fn visD(d: vec2f) -> f32 { let h = fract((d.y - d.x) / 365.) * 182.5; let q = abs(fract((g.ly.z - d.x - h) / 365. + .5) - .5) * 365.; return clamp((h - q) / 8. + 1., 0., 1.); }
fn vis(lt: vec2f, years: vec2f, days: vec2f) -> f32 { return visL(lt) * visY(years) * visD(days); }
// the dig: how far a found thing whose window in the dig's steps is w is shown at the step shown now (a window of 0, 0 is
// none, and the thing is not held back). The same dither shows it in between (D41).
fn visW(w: vec2f) -> f32 { return select(1., clamp((tb.dg.x - w.x) / max(w.y - w.x, .001), 0., 1.), w.y > 0.); }
fn visG(i: u32) -> f32 { let q = tb.dw[i >> 1u]; return visW(select(q.xy, q.zw, (i & 1u) == 1u)); }
// the turn of a place on the land: by its distance from the excavated centre (a liberty: a way of showing). The town has
// the first share of the wave; the land beyond it takes the rest
fn turn(p: vec2f) -> f32 { let d = distance(p, vec2f(${TOWNR.wave[0]}, ${TOWNR.wave[1]})) / ${TOWNR.wave[2]}.; return select(${TOWNR.wave[3]} * d, 1. - ${+(1 - TOWNR.wave[3]).toFixed(4)} * exp((1. - d) * ${TOWNR.wave[2] / TOWNR.wave[4]}), d > 1.); }
// how far the colours of the Inferred layer have come at a place whose turn is t
fn hue(t: f32) -> f32 { return visL(vec2f(1., t)); }
// FLAT SCREEN: the one place where a fade reads the pixel's own place on the screen (or, in a shadow map, the texel's).
// True where a thing shown by the share v leaves a hole. In a headset each eye would get its own pattern (ARCHITECTURE 12).
fn holes(v: f32, fc: vec2f) -> bool { return ign(fc) >= v; }
fn tuv(p: vec2f) -> vec2f { return p / DOM + .5; }
fn hgt(p: vec2f, l: f32) -> f32 { return textureSampleLevel(tH, sC, tuv(p), l).r; }
// the terrain's shadow: one map over the whole island, drawn again whenever the sun moves
fn shadow(p: vec3f) -> f32 {
  let s = g.sm * vec4f(p, 1.); let uv = vec2f(s.x * .5 + .5, .5 - s.y * .5); let z = s.z - .00004;
  if (any(abs(uv - .5) > vec2f(.499)) || z > 1.) { return 1.; }
  if (LOW) { return textureSampleCompareLevel(tSh, sS, uv, z); }
  let e = 1.3 / ${SHADOW}.; var a = 0.;
  for (var x = -1; x <= 1; x++) { for (var y = -1; y <= 1; y++) { a += textureSampleCompareLevel(tSh, sS, uv + vec2f(f32(x), f32(y)) * e, z); } }
  return a / 9.;
}
// the town's own shadow: a second, far finer map over the town alone, so that it holds in a street a metre wide
fn tsh(p: vec3f) -> f32 {
  let s = g.tm * vec4f(p, 1.); let uv = vec2f(s.x * .5 + .5, .5 - s.y * .5); let z = s.z - .0005;
  if (any(abs(uv - .5) > vec2f(.498)) || z > 1.) { return 1.; }
  // (Low reads the map once; but while a layer fades, a shadow drawn through the screen of holes needs the nine readings
  // to come out as a paler shadow and not as blotches: g.pt.w is 1 for the frames of a fade)
  if (LOW && g.pt.w == 0.) { return textureSampleCompareLevel(tTs, sS, uv, z); }
  let e = 1.1 / ${TSH}.; var a = 0.;
  for (var x = -1; x <= 1; x++) { for (var y = -1; y <= 1; y++) { a += textureSampleCompareLevel(tTs, sS, uv + vec2f(f32(x), f32(y)) * e, z); } }
  return a / 9.;
}
// where a point of the ground is on the town's plan (0-1 inside the square the plan covers)
fn tnuv(p: vec2f) -> vec2f { return (p - vec2f(${TNX}., ${TNZ}.)) / ${TNS}. + .5; }
// ---- air
// DIAGNOSIS (the page opened with #diag, see main.js): the screen is cut into seven upright bands, each drawn another way,
// to find on a device what cannot be seen from the Mac. In ordinary use band() is 0 everywhere and changes nothing.
fn band(x: f32) -> i32 { return i32(g.pb.w) * (1 + i32(clamp(x, 0., .999) * 7.)); }
fn skyUV(d: vec3f) -> vec2f {
  let el = asin(clamp(d.y, -1., 1.));
  return vec2f((atan2(d.z, d.x) - atan2(g.sun.z, g.sun.x)) / TAU, clamp(.5 + .5 * sign(el) * sqrt(abs(el) / 1.5708), .006, .994));
}
fn skyL(d: vec3f) -> vec3f { return textureSampleLevel(tSky, sR, skyUV(d), 0.).rgb * SKYI + vec3f(.0005, .0008, .0016) * g.sunc.w; }
fn seg(a: f32, d: f32) -> f32 { let x = a * d; if (abs(x) < .002) { return d * (1. - .5 * x); } return (1. - exp(-x)) / a; }
// what is left of light after d metres through the air from ro along rd (flat Earth: fine for the distances drawn)
fn airT(ro: vec3f, rd: vec3f, d: f32) -> vec3f {
  let y = max(ro.y, 0.);
  return exp(-(BR * (exp(-y / HR) * seg(rd.y / HR, d)) + vec3f(BME * exp(-y / HM) * seg(rd.y / HM, d))));
}
// haze: the lost light is replaced by the sky's own colour near the horizon in that direction
fn air(c: vec3f, ro: vec3f, rd: vec3f, d: f32) -> vec3f {
  let T = airT(ro, rd, d);
  return c * T + skyL(normalize(vec3f(rd.x, .035 + max(rd.y, 0.) * .5, rd.z))) * (1. - T);
}
// ---- water (the colours and falloffs are upstream's, lit by this world's sun and sky)
fn wlit() -> vec3f { return (g.sunc.rgb * (.25 + .75 * max(g.sun.y, 0.)) + skyL(vec3f(0., 1., 0.)) * 1.6) / 1.9; }
fn fogIn(ro: vec3f, rd: vec3f, d: f32) -> vec3f {
  let a = max(SIG - KD * rd.y, vec3f(1e-4));
  let I = (1. - exp(-a * d)) / a;
  let mu = max(dot(rd, g.sun.xyz), 0.); let m2 = mu * mu;
  return WCOL * SIG * exp(KD * min(ro.y, 0.)) * I * (1.22 + .3 * m2 * m2) * wlit() * .3;
}
fn wfog(c: vec3f, ro: vec3f, rd: vec3f, d: f32) -> vec3f { return c * exp(-SIG * d) + fogIn(ro, rd, d); }
// Everything between the eye and a point: air, water, or one after the other where the view crosses the sea surface.
// That is what makes going under and coming up seamless: no switch is thrown, the lengths just change.
fn medium(c: vec3f, wp: vec3f) -> vec3f {
  let v = wp - g.cam.xyz; let d = length(v); let rd = v / d; let hw = g.mis.w;
  let cu = g.cam.y < hw; let pu = wp.y < select(0., hw, d < 40.);
  if (cu == pu) { if (cu) { return wfog(c, g.cam.xyz, rd, d); } return air(c, g.cam.xyz, rd, d); }
  let tc = clamp((hw - g.cam.y) / (rd.y + select(-1e-6, 1e-6, rd.y >= 0.)), 0., d);
  let x = g.cam.xyz + rd * tc;
  if (cu) { return wfog(air(c, x, rd, d - tc), g.cam.xyz, rd, tc); }
  return air(wfog(c, x, rd, d - tc), g.cam.xyz, rd, tc);
}
fn cuv(p: vec3f) -> vec2f { return p.xz - g.sun.xz * (p.y / max(g.sun.y, .25)); }
fn caus(p: vec3f, d: f32) -> vec3f {
  let q = cuv(p); let o = vec2f(.004, .0025);
  let a = vec3f(textureSample(tW, sR, q / 3.3 + o).r, textureSample(tW, sR, q / 3.3).r, textureSample(tW, sR, q / 3.3 - o).r);
  let b = textureSample(tW, sR, q.yx / 6.9 + .37).r;
  return mix(min(pow(a, vec3f(2.3)) * 5. * (.45 + b * 1.3), vec3f(4.)), vec3f(.33), ss(35., 100., d));
}
// ---- waves (the table is WAVES in world.js)
fn wamp() -> f32 { return .22 + g.sun.w; }
// how far the surface point that rests at p is moved, on a mesh with cells of sp metres, over water dep metres deep
fn seaD(p: vec2f, sp: f32, dep: f32) -> vec3f {
  var o = vec3f(0.);
  for (var i = 0; i < ${NWG}; i++) {
    let a = wv.w[i * 2]; let b = wv.w[i * 2 + 1];
    let A = a.w * wamp() * clamp(dep * a.z * .6, .1, 1.) * sat(TAU / a.z / sp / 4. - .5);
    let th = dot(a.xy, p) * a.z - b.x * g.cam.w + b.y;
    o += vec3f(a.x * b.z * cos(th), sin(th), a.y * b.z * cos(th)) * A;
  }
  return o;
}
// the surface's slopes at rest point p, seen with pixels px metres wide: xy = slope, z = how much the crests pinch
fn seaS(p: vec2f, px: f32, dep: f32) -> vec3f {
  var o = vec3f(0.);
  for (var i = 0; i < ${NWAVE}; i++) {
    let a = wv.w[i * 2]; let b = wv.w[i * 2 + 1];
    let A = a.w * a.z * wamp() * clamp(dep * a.z * .6, .1, 1.) * sat(TAU / a.z / px / 5. - .8);
    let th = dot(a.xy, p) * a.z - b.x * g.cam.w + b.y;
    o += vec3f(a.xy * cos(th), b.z * sin(th)) * A;
  }
  return o;
}
// ---- the grid meshes: a vertex of level L (cells of s metres) is moved onto the coarser grids as it gets far from the
// camera, one level per doubling of distance, so neighbouring rings meet exactly and nothing pops. y0 is the height the
// distance is measured to. Returns xy = the position, z = the level it ended at (fractional while blending).
fn ring(q: vec2i, lv: vec4f, sea: bool) -> vec3f {
  var s = lv.z; var L = lv.w; var p = lv.xy + vec2f(q) * s; var e = L;
  for (var k = 0; k < 3; k++) {
    var y = 0.; if (!sea) { y = hgt(p, ${log2(TS / 128)}.); }
    let t = clamp(log2(max(distance(vec3f(p.x, y, p.y), g.cam.xyz), 1.) / LK) - L, 0., 1.);
    p = mix(p, floor(p / (2. * s)) * 2. * s, t); e = L + t;
    if (t < 1.) { break; }
    L += 1.; s *= 2.;
  }
  return vec3f(p, e);
}
`;

// ---------------------------------------------------------------- the plants' table, and where things grow
// The same text for the ground's shader, the pass that places the plants and the plants' own shader, so that a plot of
// barley is one plot in all three. WHERE THINGS GROW IS A RULE, NOT A RECORD (tools/plants/rules.json, "where"; liberties
// V-L11 and V-L13): eight kinds of ground, each read from the land itself.
//   pl.hc[k]   the colour of kind k's plants on this day, and how much of the ground they hide seen from far
//   pl.r[i]    plant i: [0] its level and form, least and greatest height, width to height; [1] the dials of its shape;
//              [2] its leaf colour today, and how grown or how leafy it is; [3] the colour of its flowers or ears, and
//              how much it shows; [4], [5] the chance that a cell of each kind of ground holds one
// hab() gives a: barley, the wheats, pulse, vineyard; b: grove, low scrub, tall scrub with trees, wet ground; t: tilled;
// f: the way the plot's furrows run.
const PF = PLANT.fd, f1 = (v) => (Number.isInteger(v) ? v + '.' : '' + v);
const S_P = /*wgsl*/`
struct PL { hc: array<vec4f, 8>, r: array<array<vec4f, 6>, ${PLANT.r.length}> };
@group(0) @binding(17) var<uniform> pl: PL;
const HL = ${(log2(25) - log2(DOM / TS)).toFixed(2)};
struct HB { a: vec4f, b: vec4f, t: f32, f: f32 };
// the height of the ground at p as the ground is drawn there (the land's own mesh is coarser far off)
fn gy(p: vec2f) -> f32 { return hgt(p, max(log2(max(distance(vec3f(p.x, hgt(p, 3.), p.y), g.cam.xyz), 1.) / LK), 0.) - MIP0); }
fn stp(p: vec2f) -> f32 { let v = textureSampleLevel(tN, sC, tuv(p), HL).xy * 2. - 1.; return 1. - sqrt(max(1. - dot(v, v), .01)); }
fn hab(p: vec2f) -> HB {
  var o: HB; let h = hgt(p, HL); let s = stp(p);
  let st = mix(${PLANT.bare[0]}, ${PLANT.bare[1]}, ss(${PLANT.bare[2]}., ${PLANT.bare[3]}., h));
  var open = ss(st + .11, st - .11, s) * (1. - .92 * textureSampleLevel(tG, sC, tuv(p), HL).b) * ss(1.5, 4., h);
  // (nothing is planted in the town)
  let tu = tnuv(p); if (all(abs(tu - .5) < vec2f(.5))) { open *= ss(.05, .005, textureSampleLevel(tT, sC, tu, 5.).r); }
  let T = vec2f(${f1(PF[0])}, ${f1(PF[1])}); let Fi = vec2f(${f1(PF[3])}, ${f1(PF[4])});
  if (min(distance(p, T) / ${f1(PF[2])}, distance(p, Fi) / ${f1(PF[5])}) < 1.15) {
    // fields: strips of plough-land, block by block (a block has one direction); a strip is tilled whole or not at
    // all, by the ground at its own middle. v: the block; l: the place in the block's own frame; id: the strip
    var c: vec2f; let v = vorc(p / ${f1(PF[8])}, &c); let an = v.y * 3.14; let cs = cos(an); let sn = sin(an); let d = c * -${f1(PF[8])};
    let l = vec2f(d.x * cs + d.y * sn, d.y * cs - d.x * sn) / vec2f(${f1(PF[10])}, ${f1(PF[11])}); let ow = hs(floor(l.x) * 7.3 + v.z * 31.);
    let id = floor(vec2f(l.x, l.y + ow)); let fr = (.5 - abs(fract(vec2f(l.x, l.y + ow)) - .5)) * vec2f(${f1(PF[10])}, ${f1(PF[11])});
    let lc = (id + vec2f(.5, .5 - ow)) * vec2f(${f1(PF[10])}, ${f1(PF[11])}); let q = p - d + vec2f(lc.x * cs - lc.y * sn, lc.x * sn + lc.y * cs);
    let hh = h22(id + v.yz * 91.); let dF = distance(q, Fi) / ${f1(PF[5])};
    if (min(distance(q, T) / ${f1(PF[2])}, dF) < 1. - .25 * hh.y && stp(q) < ${PF[6]} && s < ${PF[6] * 2} && hgt(q, HL) < ${f1(PF[7])}) {
      let u = select(hh.x, ${PLANT.fg} + ${+(1 - PLANT.fg).toFixed(3)} * hh.x, dF < 1.);
      o.t = open * ss(0., ${f1(PF[9])}, min(min(fr.x, fr.y), v.x * ${f1(PF[8])})) * step(u, ${PLANT.sh[4]}); o.f = an;
      o.a = (step(vec4f(0., ${PLANT.sh.slice(0, 3)}), vec4f(u)) - step(vec4f(${PLANT.sh.slice(0, 4)}), vec4f(u))) * o.t;
      o.b.x = step(${PLANT.sh[3]}, u) * o.t;
    }
  }
  let w = open - o.t;
  o.b.y = w * (.4 + .6 * gn(p, .006));
  o.b.z = w * ss(${PLANT.wd[1]}, ${PLANT.wd[1] + 0.18}, gn(p + 3000., ${+(1 / PLANT.wd[0]).toFixed(5)}));
  o.b.w = open * ss(${PLANT.wt[0] * 0.4}, ${PLANT.wt[0] * 1.4}, hgt(p, HL + 3.) - h) * ss(${f1(PLANT.wt[1])}, ${PLANT.wt[1] * 0.5}, h);
  return o;
}
`;

// ---------------------------------------------------------------- one-time bakes of the terrain
// 1. Height: the 40 m data, smoothly interpolated, plus the detail the data cannot hold: gullies and spurs on slopes,
//    ledges on cliffs, blocky lava on Pre-Kameni, soft waves of sand under water. The detail has zero mean, stays within
//    a few metres, and fades out at the shore, so it never contradicts the data.
const S_BK = W_NOISE + W_FS + /*wgsl*/`
const DOM = ${DOM}.;
const TS = ${TS}.;
@group(0) @binding(0) var tC: texture_2d<f32>;
@group(0) @binding(1) var tK: texture_2d<u32>;
fn ld(p: vec2i) -> f32 { return textureLoad(tC, clamp(p, vec2i(0), vec2i(639)), 0).r; }
fn cl(p: vec2i, c: u32) -> f32 { return f32(textureLoad(tK, clamp(p, vec2i(0), vec2i(639)), 0).r == c); }
// share of rock class c at grid position u (cell centres at whole numbers)
fn cls(u: vec2f, c: u32) -> f32 {
  let i = vec2i(floor(u)); let f = fract(u);
  return mix(mix(cl(i, c), cl(i + vec2i(1, 0), c), f.x), mix(cl(i + vec2i(0, 1), c), cl(i + vec2i(1, 1), c), f.x), f.y);
}
`;
const W_BAKEH = S_BK + /*wgsl*/`
fn cw(f: f32) -> vec4f { let f2 = f * f; let f3 = f2 * f; return vec4f(-.5 * f3 + f2 - .5 * f, 1.5 * f3 - 2.5 * f2 + 1., -1.5 * f3 + 2. * f2 + .5 * f, .5 * f3 - .5 * f2); }
fn dw(f: f32) -> vec4f { let f2 = f * f; return vec4f(-1.5 * f2 + 2. * f - .5, 4.5 * f2 - 5. * f, -4.5 * f2 + 4. * f + .5, 1.5 * f2 - f); }
@fragment fn fs(@builtin(position) fc: vec4f) -> @location(0) vec4f {
  let uv = fc.xy / TS; let w = (uv - .5) * DOM;
  // Catmull-Rom through the 4 x 4 cells around the point, kept near the range of the four nearest so cliffs do not ring
  let u = uv * 640. - .5; let i = vec2i(floor(u)); let f = fract(u);
  let wx = cw(f.x); let wz = cw(f.y); let ex = dw(f.x); let ez = dw(f.y);
  var h = 0.; var gr = vec2f(0.); var lo = 1e9; var hi = -1e9;
  for (var b = 0; b < 4; b++) { for (var a = 0; a < 4; a++) {
    let v = ld(i + vec2i(a - 1, b - 1));
    h += v * wx[a] * wz[b]; gr += v * vec2f(ex[a] * wz[b], wx[a] * ez[b]);
    if (a > 0 && a < 3 && b > 0 && b < 3) { lo = min(lo, v); hi = max(hi, v); }
  } }
  let mg = (hi - lo) * .15 + 2.; h = clamp(h, lo - mg, hi + mg);
  let sl = length(gr) / 40.;
  let pk = cls(u, 3u);
  let p = vec3f(w.x, 0., w.y);
  let wa = vec2f(fbm(p * .004 + 3., 3), fbm(p * .004 + 19., 3)) - .5;
  let q = p + vec3f(wa.x, 0., wa.y) * 180.;
  let r1 = 1. - abs(fbm(q * .011, 4) * 2. - 1.);
  let r2 = 1. - abs(fbm(q * .037 + 7., 3) * 2. - 1.);
  var d = (r1 * r1 - .42) * 8. * ss(.06, .45, sl) + (r2 - .5) * 2.4 * ss(.03, .3, sl) + (fbm(p * .05, 3) - .5) * 1.4;
  // beds of lava and tuff stand out as ledges on steep faces
  let st = h / 16. + (fbm(p * .006, 2) - .5) * 3.;
  d += (ss(.3, .7, fract(st)) - fract(st)) * 16. * .5 * ss(.45, 1.1, sl);
  // Pre-Kameni: blocky lava with pressure ridges
  d = mix(d, (wor(p * .028 + wa.x * 4.) - .5) * 7. + (wor(p * .085 + 5.) - .5) * 3. + (r1 - .5) * 5., pk);
  h += d * ss(.4, 6., h);
  h += (fbm(p * .02 + 40., 3) - .5) * 1.3 * ss(-1.5, -9., h);
  return vec4f(h, 0., 0., 1.);
}
`;
// 2. Normal (rg), how much sky a point sees (b: horizon heights in 8 directions out to 450 m), and the pale share (a):
//    marble where the old basement is, pale sediment on the floor of the bay
const W_BAKEN = S_BK + /*wgsl*/`
@group(0) @binding(2) var tH: texture_2d<f32>;
@group(0) @binding(3) var sC: sampler;
fn H(uv: vec2f, l: f32) -> f32 { return textureSampleLevel(tH, sC, uv, l).r; }
@fragment fn fs(@builtin(position) fc: vec4f) -> @location(0) vec4f {
  let uv = fc.xy / TS; let e = 1. / TS; let m = DOM / TS;
  let n = normalize(vec3f(H(uv - vec2f(e, 0.), 0.) - H(uv + vec2f(e, 0.), 0.), 2. * m, H(uv - vec2f(0., e), 0.) - H(uv + vec2f(0., e), 0.)));
  let h0 = H(uv, 0.); var occ = 0.;
  for (var a = 0; a < 8; a++) {
    let dir = vec2f(cos(f32(a) * .7854 + .3), sin(f32(a) * .7854 + .3)); var mx = 0.;
    for (var r = 0; r < 5; r++) { let rad = 10. * pow(2.6, f32(r)); mx = max(mx, (H(uv + dir * rad / DOM, log2(rad / m) - 1.5) - h0) / rad); }
    occ += mx / sqrt(1. + mx * mx);
  }
  return vec4f(n.xz * .5 + .5, pow(1. - occ / 8., 1.6), cls(uv * 640. - .5, 5u) + cls(uv * 640. - .5, 6u));
}
`;
// 3. Rock shares: r light-grey andesite, g dark-grey andesite, b black glassy andesite, a the old basement
const W_BAKEG = S_BK + /*wgsl*/`
@fragment fn fs(@builtin(position) fc: vec4f) -> @location(0) vec4f {
  let uv = fc.xy / 1024.; let p = vec3f((uv - .5) * DOM, 0.).xzy;
  let u = uv * 640. - .5 + (vec2f(fbm(p * .006, 3), fbm(p * .006 + 31., 3)) - .5) * 5.;
  return vec4f(cls(u, 1u), cls(u, 2u), cls(u, 3u), cls(u, 4u) + cls(u, 5u));
}
`;

// ---------------------------------------------------------------- terrain
const W_TERR = S_B + S_P + /*wgsl*/`
struct VO { @builtin(position) cp: vec4f, @location(0) wp: vec3f, @location(1) zen: vec3f };
@vertex fn vs(@location(0) q: vec2i, @location(1) lv: vec4f) -> VO {
  let r = ring(q, lv, false); let p = r.xy;
  let h = hgt(p, r.z - MIP0);
  let dq = p - g.cam.xz;
  var o: VO; o.wp = vec3f(p.x, h, p.y); o.zen = skyL(vec3f(0., 1., 0.));
  o.cp = g.vp * vec4f(p.x, h - dot(dq, dq) / (2. * RE), p.y, 1.);
  return o;
}
// the shadow map is drawn from a plain grid over the whole square, 9 m low: the grid is too coarse for gullies, and
// would otherwise put them in their own shade
@vertex fn vsS(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4f {
  let n = ${SG + 1}u; let p = (vec2f(f32(vi % n), f32(vi / n)) / ${SG}. - .5) * DOM;
  return g.vp * vec4f(p.x, hgt(p, ${log2(TS / SG)}.) - 9., p.y, 1.);
}
struct TP { h: f32, c: f32, n: vec3f };
fn tri(p: vec3f, n: vec3f, s: f32) -> TP {
  var w = pow(abs(n), vec3f(4.)); w /= (w.x + w.y + w.z);
  let x = textureSample(tD, sR, p.zy * s); let y = textureSample(tD, sR, p.xz * s); let z = textureSample(tD, sR, p.xy * s);
  var o: TP;
  o.h = x.b * w.x + y.b * w.y + z.b * w.z;
  o.c = x.a * w.x + y.a * w.y + z.a * w.z;
  let a = x.rg * 2. - 1.; let b = y.rg * 2. - 1.; let c = z.rg * 2. - 1.;
  o.n = vec3f(0., a.y, a.x) * w.x + vec3f(b.x, 0., b.y) * w.y + vec3f(c.x, c.y, 0.) * w.z;
  return o;
}
@fragment fn fs(i: VO) -> @location(0) vec4f {
  let uv = tuv(i.wp.xz); let nt = textureSample(tN, sA, uv); let gw = textureSample(tG, sA, uv);
  var n0 = vec3f(nt.x * 2. - 1., 0., nt.y * 2. - 1.); n0.y = sqrt(max(1. - dot(n0.xz, n0.xz), .01));
  let y = i.wp.y; let dist = length(i.wp - g.cam.xyz); let slope = 1. - n0.y;
  // rock detail at three sizes, each turned a different way so the tiles never line up, each faded out before its repeats show
  let pa = vec3f(i.wp.x * .8 - i.wp.z * .6, y, i.wp.x * .6 + i.wp.z * .8); let na = vec3f(n0.x * .8 - n0.z * .6, n0.y, n0.x * .6 + n0.z * .8);
  let pb = vec3f(i.wp.x * .6 + i.wp.z * .8, y, i.wp.z * .6 - i.wp.x * .8); let nb = vec3f(n0.x * .6 + n0.z * .8, n0.y, n0.z * .6 - n0.x * .8);
  var A = tri(pa, na, .011); var B = tri(pb, nb, .085); let C = tri(i.wp, n0, .66); let Fd = tri(pb, nb, 3.7);
  let fa = ss(3500., 600., dist); let fb = ss(420., 60., dist); let fk = ss(60., 6., dist); let ff = ss(14., 1.5, dist);
  A.n = vec3f(A.n.x * .8 + A.n.z * .6, A.n.y, A.n.z * .8 - A.n.x * .6) * fa; A.h = mix(.5, A.h, fa); A.c = mix(.5, A.c, fa);
  B.n = vec3f(B.n.x * .6 - B.n.z * .8, B.n.y, B.n.x * .8 + B.n.z * .6) * fb; B.h = mix(.5, B.h, fb); B.c = mix(.5, B.c, fb);
  let big = gn(i.wp.xz, .0021); let big2 = gn(i.wp.zx + 4000., .0068); let big3 = gn(pa.xz + 9000., .0034);
  let hd = (A.h * .3 + B.h * .4 + C.h * .3 * fk + .15 * (1. - fk)) * mix(1., .6 + .8 * Fd.h, ff);
  // Every colour below is a liberty (T-L8): no source gives the colour of any rock or soil on the island.
  // The ring's volcanic pile: beds of lava, scoria and tuff, banded by height, in the red, blue-black and ochre of the
  // rocks painted in the Akrotiri miniature frieze (grade B: shown, not found).
  let st = y / 23. + big * 2.6 + big2 * 1.3 + B.h * .3; let bed = hs(floor(st)); let sf = fract(st);
  var rk = mix(vec3f(.21, .10, .075), vec3f(.07, .072, .085), ss(.34, .5, bed));
  rk = mix(rk, vec3f(.30, .22, .115), ss(.64, .76, bed));
  rk = mix(rk, vec3f(.31, .28, .24), ss(.92, .97, bed));
  rk *= mix(.8, 1.15, hs(bed * 7.3)) * (1. - .25 * ss(.12, 0., sf) * ss(.3, .6, slope));
  // away from the cliffs the beds are hidden under their own rubble: one weathered brown-grey
  rk = mix(vec3f(.20, .17, .14) * (.8 + .4 * big), rk, ss(.3, .62, slope));
  rk = mix(rk, vec3f(.40, .40, .39) * (.8 + .4 * big2), gw.r);
  rk = mix(rk, vec3f(.135, .135, .15) * (.75 + .5 * big2), gw.g);
  rk = mix(rk, vec3f(.022, .022, .026) * (.7 + .6 * big2), gw.b);
  let fol = .8 + .4 * textureSample(tD, sR, vec2f(i.wp.x * .02 + i.wp.z * .05, i.wp.y * .6)).b;
  rk = mix(rk, mix(vec3f(.21, .23, .20), vec3f(.33, .28, .21), big) * fol, gw.a * (1. - nt.a));
  rk = mix(rk, vec3f(.47, .46, .43) * (.85 + .3 * B.c), gw.a * nt.a);
  rk *= .68 + .62 * hd;
  // Loose ground on gentle slopes: thin, sandy and dark over dark lava, red where the older tuff shows through it
  // (T3b#14a, T3b#44c; the texture is sourced, every colour is a liberty, T-L8 and V-L1)
  var earth = mix(${v3(PLANT.soil[0])}, ${v3(PLANT.soil[1])}, big2);
  earth = mix(earth, ${v3(PLANT.soil[2])}, ss(.52, .7, big) * ${PLANT.soilMix[0]});
  earth = mix(earth, ${v3(PLANT.soil[3])}, ss(.56, .74, big3) * ${PLANT.soilMix[1]});
  earth = mix(earth, rk, .3 * gw.a * nt.a + .25 * gw.r) * (.76 + .48 * B.h);
  // steep ground is bare rock, and high ground sooner (T3b#14a, grade B: "bare rock faces or poorly developed soils")
  let stp = mix(${PLANT.bare[0]}, ${PLANT.bare[1]}, ss(${PLANT.bare[2]}., ${PLANT.bare[3]}., y));
  let soil = ss(stp + .11, stp - .11, slope + (C.h - .5) * .1 * fk) * (1. - .92 * gw.b);
  // Grasses and annual herbs, the ground's own year (g.se: how green, how much of the soil they hide, how much is in
  // flower, how grey the dry ones have gone). The curve is lowland Crete's, leaned drier (T3c_Claude#222-228, grade C; V-L2, V-L3).
  let tuf = sat((B.h * .5 + C.h * .5 - .5) * 2.6 + .5);
  // (the cover is never whole: thin soil shows between the tufts, more where the soil is poorer and towards the bare rock)
  let cov = g.se.y * sat(.2 + .8 * A.h + .6 * big2 - .6 * ss(stp - .22, stp, slope));
  let hm = mix(cov * .9, sat((cov - tuf) * 3. + .5), fk * .8) * ss(1.5, 5., y);
  var herb = mix(mix(${v3(PLANT.gc[1])}, ${v3(PLANT.gc[2])}, sat(g.se.w + (big - .5) * .7)), ${v3(PLANT.gc[0])}, ss(0., 1., g.se.x * 1.6 - .6 * big3)) * (.62 + .76 * tuf);
  // (in flower: the annuals' share only, faint, because the yellow of a Cretan April is a broom that Thera has not got: V-L4)
  herb = mix(herb, ${v3(PLANT.gc[3])}, g.se.z * ${PLANT.gb} * (.4 + 1.6 * ss(.56, .74, C.h) * fk));
  earth = mix(earth, herb, hm);
  // Fields, and the far look of plants: the ground takes the colour of what grows on it, by the same rule the plants are
  // placed by (hab), so that a hillside does not go bare beyond the reach of single plants (V-L14). Tilled ground is
  // plain dark soil, in furrows near the eye. All of it belongs to the Inferred layer: hu is how far that has come here.
  let hu = hue(turn(i.wp.xz));
  if (hu > 0. && y > 1.) {
    let hb = hab(i.wp.xz);
    earth = mix(earth, ${v3(PLANT.til)} * (.75 + .5 * B.h) * (1. - .22 * sin(dot(i.wp.xz, vec2f(cos(hb.f), sin(hb.f))) * 9.) * ss(70., 8., dist)), hb.t);
    var tn = vec4f(0.);
    for (var k = 0; k < 4; k++) { tn += vec4f(pl.hc[k].rgb, 1.) * (hb.a[k] * pl.hc[k].a) + vec4f(pl.hc[k + 4].rgb, 1.) * (hb.b[k] * pl.hc[k + 4].a); }
    earth = mix(earth, tn.rgb / max(tn.a, .001) * (.6 + .8 * tuf), mix(min(tn.a, 1.) * .9, sat((tn.a - tuf) * 3. + .5), fk * .8));
  }
  var alb = mix(rk, earth, soil);
  // the shore: dark sand and shingle, wet at the water's edge
  alb = mix(alb, mix(vec3f(.15, .145, .135), rk, gw.b) * (.6 + .8 * C.h), ss(3.4, .9, y + (B.h - .5) * 2.4) * ss(.5, .2, slope));
  let wet = ss(.8, -.1, y);
  alb *= 1. - .5 * wet;
  // under water: dark volcanic sand on the flats (pale sediment in the bay), rock on the steeps
  let sand = mix(vec3f(.15, .145, .13), vec3f(.44, .43, .36), nt.a * (1. - gw.a));
  alb = mix(alb, mix(sand, rk * 1.1, sat(ss(.2, .55, slope) + gw.b)) * (.7 + .5 * B.h), ss(.1, -1.5, y));
  let N = normalize(n0 + (A.n * .22 + B.n * .5 + C.n * .6 * fk + vec3f(Fd.n.x * .6 - Fd.n.z * .8, Fd.n.y, Fd.n.x * .8 + Fd.n.z * .6) * .5 * ff) * (1.25 - .6 * ss(.1, -1.5, y)));
  let L = g.sun.xyz; let V = normalize(g.cam.xyz - i.wp);
  var E = g.sunc.rgb * shadow(i.wp + n0 * 2.);
  var ao = nt.b;
  var am = i.zen * (.3 + .7 * (N.y * .5 + .5)) + skyL(normalize(vec3f(N.x, .1, N.z))) * (.5 - .25 * N.y);
  // The layers: every colour above is a liberty, so the Found layer draws the land in one plain tone (D31); light, shadow
  // and haze stay. The colours come with the wave (D41): hu is how far they have come here.
  // sunlight thrown back by the ground around (which has the ground's colour, or the plain tone)
  let bnc = mix(g.pt.rgb, vec3f(.30, .25, .19), hu);
  am += g.sunc.rgb * max(L.y, 0.) * bnc * (.45 - .35 * N.y) * .5;
  let ca = caus(i.wp, dist);
  // the town: paved streets between its houses (T2#11), the houses' shadows, and on request the edge of the excavated walls
  let tu = tnuv(i.wp.xz); var mark = 0.; var pv = 0.;
  if (all(abs(tu - .5) < vec2f(.5)) && y > .5) {
    // (a street's paving and shade belong to its houses: where only what was found is shown, only its streets are, and
    // the rest arrive with their houses, by the turn the plan gives each place. In the Found layer the paving also waits
    // for the step of the dig of the nearest found building, t2.a x 255 / 16: L-L10)
    let tw = textureSampleLevel(tT, sC, tu, 0.); let t2 = textureSampleLevel(tT2, sC, tu, 0.); let sp = hue(t2.b);
    let dk = t2.a * 15.9375; let dgp = select(1., clamp(tb.dg.x - dk + 1., 0., 1.), dk > .5);
    let den = mix(textureSampleLevel(tT2, sC, tu, 4.).r * dgp, textureSampleLevel(tT, sC, tu, 4.).r, sp);
    pv = ss(.07, .24, den);
    alb = mix(alb, flags(i.wp.xz, dist * g.right.w * 2. * g.res.z) * (.8 + .4 * B.h), pv);
    // little sky reaches the foot of a wall, or the floor of a narrow street
    ao *= mix(1., (.5 + .5 * ss(0., .2, mix(t2.g, tw.g, sp))) * (1. - .4 * ss(.3, .9, den)), ss(.03, .15, den));
    // (and the walls throw sunlight back into the street)
    am += g.sunc.rgb * max(L.y, 0.) * bnc * .22 * ss(.1, .5, den);
    E *= tsh(i.wp + vec3f(0., .06, 0.));
    mark = ss(.085, .05, tw.b) * g.mis.z;
  }
  if (y < 0.) {
    // light under the sea: absorbed on the way down, gathered into caustics
    E *= exp(KD * (y / max(L.y, .25))) * (.3 + ca * .18); am = am * exp(KD * y * 1.3) * .8 + WCOL * wlit() * exp(KD * y) * .12;
  }
  // (the plain tone is a shade darker where a street is paved, so that a street can be told from the ground)
  alb = mix(g.pt.rgb * (1. - .2 * pv), alb, hu);
  let ndl = sat(dot(N, L));
  var c = alb * (E * ndl + (am + vec3f(.0016, .0022, .004) * g.sunc.w * (.4 + .6 * N.y)) * ao);
  // sheen on glassy lava and on wet shingle
  let gl = (gw.b * .12 + wet * .5 * step(0., y)) * hu;
  c += E * pow(sat(dot(N, normalize(V + L))), 24.) * gl * ndl;
  // the edge of the excavated walls, drawn on the ground: beyond it nothing is measured
  c = mix(c, vec3f(1., .3, .08) * (dot(E + am, vec3f(.4)) + .01), mark);
  return fin(medium(c, i.wp));
}
`;

// ---------------------------------------------------------------- the town's houses
// One mesh for the whole town (buildTown in world.js). A corner carries where it is on its wall (uv: metres along the wall,
// metres above the street), what it is made of (m.x), the house's own number (m.y), flags (m.z: bits 0-1 the stone of its
// walls, bit 2 drawn from the excavated plan, bit 3 string courses), the free ground before the wall (m.w, in steps of 5 cm),
// the wall's length and its height above the street. The stones, joints and timbers are drawn here.
// EVERY COLOUR HERE IS A LIBERTY (A-L2): no colour of any wall, roof or paving at Akrotiri is sourced, and it is not known
// whether the rubble was plastered outside. The materials are sourced: fieldstone and earth in a timber frame (T2#65, T2#67),
// off-white tuff round the openings and in string courses, hard-stone corner blocks (T2#68, T2#69), earth roofs (T2#70).
const W_TOWN = S_B + /*wgsl*/`
struct TI { @location(0) p: vec3f, @location(1) uv: vec2f, @location(2) n: vec4f, @location(3) m: vec4u, @location(4) li: vec2u };
struct TO { @builtin(position) cp: vec4f, @location(0) wp: vec3f, @location(1) uv: vec2f, @location(2) n: vec3f, @location(3) @interpolate(flat) m: vec4u, @location(4) @interpolate(flat) lh: vec2f, @location(5) zen: vec3f, @location(6) @interpolate(flat) fd: vec2f };
// The building's row of the table (tb): its layer, its turn in the wave, the first and the last year it stands for, and its
// window in the steps of the dig. Returns how far it is shown, and how far its colours have come (what was found stands
// plain in the Found layer).
fn shown(i: TI) -> vec2f { let t = tb.r[i.li.y]; return vec2f(vis(t.xy, t.zw, vec2f(0., 364.99)) * visG(i.li.y), select(hue(t.y), 1., t.x >= 1.)); }
@vertex fn vs(i: TI) -> TO {
  var o: TO; let dq = i.p.xz - g.cam.xz;
  o.wp = i.p; o.uv = i.uv; o.n = i.n.xyz; o.m = i.m; o.lh = vec2f(f32(i.li.x) / 2048., i.n.w * 31.75); o.zen = skyL(vec3f(0., 1., 0.)); o.fd = shown(i);
  o.cp = g.vp * vec4f(i.p.x, i.p.y - dot(dq, dq) / (2. * RE), i.p.z, 1.);
  // (a hidden building is dropped here, before a single pixel of it is worked out)
  if (o.fd.x <= 0.) { o.cp = vec4f(2., 2., 2., 1.); }
  return o;
}
// the town's shadow map: a building's shadow fades through the same screen of holes as the building
struct SO { @builtin(position) cp: vec4f, @location(0) @interpolate(flat) v: f32 };
@vertex fn vsS(i: TI) -> SO { var o: SO; o.v = shown(i).x; o.cp = g.vp * vec4f(i.p, 1.); if (o.v <= 0.) { o.cp = vec4f(2., 2., 2., 1.); } return o; }
@fragment fn fsS(i: SO) { if (holes(i.v, i.cp.xy)) { discard; } }
// dressed blocks in courses: xyz = colour factor and joint, for courses ch metres high of blocks about bl metres long
fn ashlar(uv: vec2f, ch: f32, bl: f32, fine: f32) -> vec2f {
  let r = floor(uv.y / ch); let x = uv.x / bl + hs(r) * 3.7; let c = floor(x);
  let e = min(min(fract(x), 1. - fract(x)) * bl, min(fract(uv.y / ch), 1. - fract(uv.y / ch)) * ch);
  return vec2f(mix(1., .82 + .36 * hs(c * 1.31 + r * 7.7), fine), ss(.016, .004, e) * fine);
}
fn shade(i: TO) -> vec4f {
  let mat = i.m.x; let seed = f32(i.m.y) / 255.; let stone = i.m.z & 3u; let gap = f32(i.m.w) * .05;
  let u = i.uv.x; let v = i.uv.y; let len = i.lh.x; let N0 = normalize(i.n);
  let dist = length(i.wp - g.cam.xyz); let px = dist * g.right.w * 2. * g.res.z;
  let fine = ss(.09, .012, px); let mid = ss(.5, .08, px);
  // (every texture is read before the materials part ways)
  let lev = abs(N0.y) > .7;
  let tx = select(vec2f(u, v), i.wp.xz, lev);
  let d1 = textureSample(tD, sR, tx * 1.37 + seed * 3.1); let d2 = textureSample(tD, sR, tx * .083 + seed * 7.3);
  let T = select(normalize(vec3f(N0.z, 0., -N0.x) + vec3f(1e-4, 0., 0.)), vec3f(1., 0., 0.), lev); let Bt = select(vec3f(0., 1., 0.), vec3f(0., 0., 1.), lev);
  var alb = vec3f(.3); var bump = 1.; var sky = 1.; var gloss = 0.;
  // each house's earth is a little its own: lighter or darker, greyer or redder
  let tuff = vec3f(.36, .335, .285); let hard = vec3f(.17, .16, .155);
  let earth = mix(vec3f(.2, .17, .135), vec3f(.235, .185, .13), hs(seed * 13.7)) * (.8 + .4 * hs(seed * 5.3 + 2.));
  if (mat == 0u || mat == 2u || mat == 6u) {
    if (stone == 0u || mat == 6u) {
      // fieldstone bound with earth, with what is left of an earth render over it
      let st = vor(vec2f(u, v) * vec2f(4.6, 6.2) + seed * 31.);
      var rock = mix(vec3f(.2, .175, .15), vec3f(.26, .235, .2), st.y);
      rock = mix(rock, vec3f(.125, .12, .125), step(.86, st.z));         // dark lava
      rock = mix(rock, vec3f(.225, .15, .12), step(st.z, .08));          // red scoria
      alb = mix(mix(vec3f(.21, .185, .155), rock, mid), earth * .8, ss(.09, .03, st.x) * fine);
      let render = ss(.42, .6, d2.a + .25 * d2.b + (seed - .5) * .5) * (1. - .7 * ss(1.1, .2, v));
      // (the render: weathered in broad patches, streaked below the parapet, rubbed thin where it meets the street)
      alb = mix(alb, earth * (.78 + .5 * d2.b) * (1. - .12 * ss(.3, .7, d1.a) * fine), render * .88);
      bump = 1. - .6 * render;
      // corner blocks of hard stone (T2#69), and the timbers of the wall's frame (T2#67; their heights are liberty A-L8)
      let qd = min(u, len - u); let qr = floor(v / .32);
      if (mat == 0u && len > 2.4 && qd < select(.32, .55, fract(qr * .5) < .25)) { alb = hard * (.85 + .4 * hs(qr + seed * 9.)) * (1. - .5 * ss(.02, .0, min(fract(v / .32), 1. - fract(v / .32)) * .32) * fine); bump = .5; }
      else if (mat == 0u) { alb = mix(alb, vec3f(.1, .072, .05) * (.7 + .6 * d1.b), (ss(.07, .05, abs(v - 1.)) + ss(.08, .06, abs(v - 2.17))) * (1. - render * .6) * mid); }
      if (mat == 6u) { alb = earth * (1. + .25 * d1.b); }
    } else {
      // dressed stone in courses: whitish tuff (Xeste 4, T2#24) or ignimbrite (Xeste 3's east front, T2#20)
      let a = ashlar(vec2f(u, v), select(.47, .37, stone == 1u), select(1.35, 1.02, stone == 1u), fine);
      alb = select(vec3f(.235, .195, .17), tuff * .95, stone == 1u) * a.x * (.85 + .3 * d2.b); alb *= 1. - .55 * a.y; bump = .45;
    }
    // damp and dirt at the foot of the wall
    alb *= 1. - .22 * ss(.7, 0., v) * select(1., 0., lev);
    if (mat == 2u) { sky = .5; }
  } else if (mat == 1u) {
    let a = ashlar(vec2f(u, v), .31, .46, fine); alb = tuff * a.x * (1. - .5 * a.y); bump = .35;
  } else if (mat == 3u) {
    alb = vec3f(.018, .016, .014); sky = .12; bump = 0.;
  } else if (mat == 4u) {
    let pl = fract(u / .21); alb = vec3f(.15, .1, .062) * (.75 + .5 * hs(floor(u / .21) + seed * 5.)) * (1. - .5 * ss(.06, .0, min(pl, 1. - pl)) * fine) * (.8 + .4 * d1.b); sky = .45; bump = .4;
  } else if (mat == 5u) {
    // a roof of rammed earth with sea pebbles in it (T2#70)
    // (no two roofs quite alike: newer or older earth, greyer where it holds the damp)
    alb = earth * (.8 + .45 * hs(seed * 9.1 + 4.)) * (.9 + .3 * d2.b) * mix(vec3f(1.), vec3f(.84, .9, 1.), ss(.45, .75, d2.a) * (.4 + .6 * hs(seed * 3.3))); alb = mix(alb, vec3f(.33, .32, .3), ss(.7, .8, d1.a) * fine * .8);
  } else if (mat == 9u) {
    alb = vec3f(.115, .08, .052) * (.7 + .6 * d1.b); sky = .5; bump = .3;
  } else if (mat == 7u) {
    alb = vec3f(.42, .2, .11) * (.8 + .4 * d1.b);
  } else if (mat == 8u) {
    alb = vec3f(.115, .115, .125) * (.75 + .5 * d1.b); gloss = .25; bump = .6;
  } else {
    alb = flags(i.wp.xz, px) * (.85 + .3 * d1.b);
  }
  // The layers: no colour or material above is sourced, so in the Found layer what was found stands in the plain tone,
  // whole (a liberty: its upper storeys, roofs and openings were not all found). Its colours come with the wave.
  alb = mix(g.pb.rgb, alb, i.fd.y); gloss *= i.fd.y;
  // with the edge of the evidence shown, what is reconstruction is drawn plain and pale
  let recon = g.mis.z * select(1., 0., (i.m.z & 4u) != 0u);
  alb = mix(alb, vec3f(.4, .41, .45), recon * .85);
  let dn = (d1.rg - .5) * bump * fine * (1. - recon) * i.fd.y;
  let N = normalize(N0 + (T * dn.x + Bt * dn.y) * .7);
  let L = g.sun.xyz;
  let E = g.sunc.rgb * shadow(i.wp + vec3f(0., 2., 0.)) * tsh(i.wp + N0 * .07);
  // how much sky a wall sees over the house across the street, and how much less at its foot
  if (!lev) { let up = max(i.lh.y - v, 0.); let far = gap * (1. + 7. * ss(7., 12.7, gap)); sky *= 1. - .85 * up / sqrt(up * up + far * far + .01); }
  // (a street is never quite dark: its walls light each other)
  if (!lev) { sky = max(sky, .3) * (.6 + .4 * ss(0., 1.3, v)); }
  var am = (i.zen * (.3 + .7 * (N.y * .5 + .5)) + skyL(normalize(vec3f(N.x, .1, N.z))) * (.5 - .25 * N.y)) * sky;
  // sunlight thrown back by the ground and the walls around
  am += g.sunc.rgb * max(L.y, 0.) * mix(g.pt.rgb, vec3f(.34, .27, .19), i.fd.y) * (.85 - .6 * N.y) * (.5 + .5 * sky);
  let ndl = sat(dot(N, L));
  var c = alb * (E * ndl + am + vec3f(.0016, .0022, .004) * g.sunc.w * (.4 + .6 * N.y) * sky);
  c += E * pow(sat(dot(N, normalize(normalize(g.cam.xyz - i.wp) + L))), 30.) * gloss * ndl;
  return fin(medium(c, i.wp));
}
@fragment fn fs(i: TO) -> @location(0) vec4f { return shade(i); }
// The same through the screen of holes, for the frames of a fade only: a shader that may discard costs the GPU its
// hidden-surface removal even when it discards nothing, so at rest the town is drawn with fs.
@fragment fn fsF(i: TO) -> @location(0) vec4f { if (holes(i.fd.x, i.cp.xy)) { discard; } return shade(i); }
`;

// ---------------------------------------------------------------- the sea surface (from above and from below)
const W_SEA = S_B + /*wgsl*/`
struct VO { @builtin(position) cp: vec4f, @location(0) wp: vec3f, @location(1) op: vec2f };
@vertex fn vs(@location(0) q: vec2i, @location(1) lv: vec4f) -> VO {
  let r = ring(q, lv, true); let p = r.xy;
  let d = seaD(p, exp2(r.z), max(-hgt(p, r.z - MIP0 + 1.), 0.));
  let dq = p - g.cam.xz;
  var o: VO; o.op = p; o.wp = vec3f(p.x + d.x, d.y, p.y + d.z);
  o.cp = g.vp * vec4f(o.wp.x, o.wp.y - dot(dq, dq) / (2. * RE), o.wp.z, 1.);
  return o;
}
@fragment fn fs(i: VO, @builtin(front_facing) ff: bool) -> @location(0) vec4f {
  let v = i.wp - g.cam.xyz; let d = length(v); let V = v / d; let L = g.sun.xyz;
  let pp = d * g.right.w * 2. * g.res.z; let px = pp / max(abs(V.y), .06);
  let lod = log2(max(pp, 1.) / (DOM / ${TS}.));
  let dep = -hgt(i.op, lod); let dc = max(dep, 0.);
  let sl = seaS(i.op, px, dc);
  // ripples smaller than the wave sum carries: the moving slope texture, twice
  let rp = (textureSample(tW, sR, i.op / 11.).ba + textureSample(tW, sR, i.op.yx / 2.7 + .4).ba * .7) * (.3 + .8 * g.sun.w) * clamp(dc * 2., .25, 1.) * ss(2.5, .5, pp);
  let N = normalize(vec3f(-sl.x - rp.x, 1. - sl.z, -sl.y - rp.y));
  let sh = shadow(i.wp);
  // (every texture is read before the two cases part: the shader may not sample after branching on the facing)
  let Rr = refract(V, N, .75); let pl = dc / max(-Rr.y, .25);
  let bp = i.op + Rr.xz * pl; let bn = textureSample(tN, sA, tuv(bp)); let bg = textureSample(tG, sA, tuv(bp));
  let cf = ss(1.2, .25, pp); let cs = mix(.75, textureSample(tW, sR, bp / 3.3).r, cf); let cb = mix(.5, textureSample(tW, sR, bp.yx / 6.9 + .37).r, cf);
  let fm = textureSample(tW, sR, i.op / 5.).r + textureSample(tW, sR, i.op.yx / 1.7).r * .6;
  let zen = skyL(vec3f(0., 1., 0.));
  if (!ff) {
    // from below (upstream's): the sky in Snell's window, the deep reflected around it
    let ci = sat(dot(V, N)); let k = 1. - 1.769 * (1. - ci * ci); let win = ss(0., .22, k);
    let rr = refract(V, -N, 1.33); let sd = max(dot(rr, L), 0.);
    let fr = pow(1. - sqrt(max(k, 0.)), 5.);
    let sky = (skyL(normalize(vec3f(rr.x, max(rr.y, .03), rr.z))) * 1.6 + g.sunc.rgb * sh * (pow(sd, 120.) * .35 + pow(sd, 1500.) * 5.)) * (1. - fr);
    let c = mix(fogIn(i.wp, reflect(V, -N), 300.) * 1.15, sky, win);
    return fin(medium(c, i.wp));
  }
  let far = sat(log2(px * 30. + 1.) / 7.);
  let ci = max(sat(dot(-V, N)), .2 * far); let F = .02 + .98 * pow(1. - ci, 5.);
  var R = reflect(V, N); R.y = abs(R.y) + .02 + far * (.3 + .2 * g.sun.w);
  // the sun's glitter: far waves are smaller than a pixel, so their facets spread the sun wider
  let al = mix(.035, .16 + .12 * g.sun.w, far); let a2 = al * al;
  let nh = sat(dot(N, normalize(L - V))); let dd = nh * nh * (a2 - 1.) + 1.;
  let spec = g.sunc.rgb * sh * min(a2 / (dd * dd) * .25 / max(ci, .08), mix(120., 14., far)) * F;
  // into the water: the bottom through the water column, and the water's own colour
  let bsl = 1. - sqrt(max(1. - dot(bn.xy * 2. - 1., bn.xy * 2. - 1.), .01));
  // (the sea floor is land: in the Found layer it has the plain tone too)
  let balb = mix(g.pt.rgb, mix(mix(vec3f(.15, .145, .13), vec3f(.44, .43, .36), bn.a * (1. - bg.a)), vec3f(.08, .08, .09), sat(ss(.2, .55, bsl) + bg.b)), hue(turn(bp))) * (.8 + .4 * cb);
  let bot = balb * (g.sunc.rgb * sh * max(L.y, 0.) * exp(KD * (-dc / max(L.y, .25))) * (.4 + min(pow(cs, 2.3) * 5., 3.) * (.45 + cb * 1.3) * .2 * ss(12., 2., dc)) + zen * exp(-KD * dc * 1.3) * .8);
  let body = wfog(bot, vec3f(i.wp.x, 0., i.wp.z), Rr, pl);
  var c = mix(body, skyL(normalize(R)), F) + spec;
  // foam: swash on the shore, and whitecaps where crests pinch in a breeze
  let swash = ss(.45, .0, dep) * ss(.25, .8, fm + .5 * sin(dep * 14. - g.cam.w * 1.1 + fm * 3.)) * ss(1500., 300., d) * (.35 + .65 * wamp());
  let cap = ss(.46, .8, sl.z + fm * .1) * ss(.3, .7, g.sun.w) * ss(2500., 300., d);
  let foam = sat(swash + cap);
  c = mix(c, (g.sunc.rgb * sh * (.3 + .7 * max(L.y, 0.)) + zen * 1.5) * .8, foam);
  let al2 = ss(.0, .18, dep + foam * .15);
  return vec4f(fin(medium(c, i.wp)).rgb * al2, al2);
}
`;

// ---------------------------------------------------------------- the sky behind everything, and specks drifting in the water
const HOMERL = 0.014; // how bright Homer's lines are, against a star of magnitude 0
const W_SKY = S_B + /*wgsl*/`
const HOMERL = ${HOMERL};
struct VO { @builtin(position) cp: vec4f, @location(0) rd: vec3f };
@vertex fn vs(@builtin(vertex_index) i: u32) -> VO {
  var o: VO; let p = vec2f(f32(i & 1u), f32(i >> 1u)) * 4. - 1.;
  o.rd = g.fwd.xyz + g.right.xyz * (p.x * g.right.w) + g.up.xyz * (p.y * g.up.w);
  o.cp = vec4f(p, .5, 1.);
  return o;
}
// THE MOON: a ball lit by the sun, where the model puts it (sky.js; docs/sky/README.md), drawn at its true size or 2 or 4
// times as wide, as the visitor chooses (D102; liberty S-L13). g.mo: its direction and the half-width of its disc as drawn; g.ms: the way from it to the sun; g.mc: sunlit rock seen through the air;
// g.ep: the pole of the ecliptic, which its own north lies near. Its dark plains are eleven soft patches placed by eye
// where the large ones lie, from no map (liberty S-L5). Its middle is a fifth of the sunlight (0.66) by day and less at
// night (setSun), and a lit edge at most twice that, far under the 16-bit ceiling. It lights nothing here: that is work order 026.
const MARE = array<vec4f, 11>(${[[-17, 34, 17], [18, 27, 10.5], [30, 8, 12.5], [59, 17, 7.5], [51, -5, 10], [34, -16, 5.5], [-16, -21, 10.5], [-39, -24, 6.5], [-55, 25, 15], [-47, 3, 15], [0, 57, 7]].map(([lo, la, r]) => { const d = Math.PI / 180, c = (v) => v.toFixed(4); return `vec4f(${c(Math.cos(la * d) * Math.sin(lo * d))}, ${c(Math.sin(la * d))}, ${c(Math.cos(la * d) * Math.cos(lo * d))}, ${c(Math.cos(r * d))})`; }).join(', ')});
// At its true size the disc is only some six pixels wide on a screen 800 high, and a young moon's lit edge is thinner than one, so each
// pixel is the mean of sixteen points: a thin crescent keeps its light, and the edge is smooth without being cut back.
// Returns its light, and how much of the pixel its disc covers: its dark side hides the Milky Way too.
fn moon(rd: vec3f) -> vec4f {
  let m = g.mo.xyz; let z = dot(rd, m); let px = 2. * g.up.w * g.res.w * dot(rd, g.fwd.xyz) / g.mo.w; // a pixel's width, in half-widths of the disc
  let q0 = (rd - m * z) / g.mo.w; let l0 = length(q0);
  if (z <= 0. || l0 >= 1. + px) { return vec4f(0.); }
  let nn = normalize(g.ep.xyz - m * dot(g.ep.xyz, m)); let ea = cross(nn, m); let c0 = q0 * min(1., .98 / max(l0, 1e-4)); let mc = sqrt(1. - dot(c0, c0));
  let p = vec3f(-dot(c0, ea), dot(c0, nn), mc); // on the moon: east, north, towards us
  var dk = 0.;
  for (var k = 0; k < 11; k++) { let c = MARE[k]; dk = max(dk, ss(c.w - .03, c.w + .03, dot(p, c.xyz))); }
  var li = 0.; var cv = 0.;
  for (var k = 0; k < 16; k++) {
    var q = q0 + (g.right.xyz * (f32(k & 3) - 1.5) + g.up.xyz * (f32(k / 4) - 1.5)) * px * .25; q -= m * dot(q, m); let r2 = dot(q, q);
    if (r2 < 1.) { cv += .0625; let mu = sqrt(1. - r2); let mu0 = max(dot(q - m * mu, g.ms.xyz), 0.); li += 2. * mu0 / (mu0 + mu + 1e-4); } // the full moon is as bright at its edge as at its middle (the law of Lommel and Seeliger)
  }
  return vec4f(g.mc.rgb * mix(1., .4, dk) * (li / 16.), cv);
}
// THE AIR OVER A STAR: what is left of its light at a height h (radians) above the horizon, through the page's own air
// taken as three even layers over a round Earth (the molecules HR deep, the haze HM deep, the ozone thin and 25 km up).
// It dims and reddens a star near the horizon as the sun is dimmed and reddened there (world.js, sunLight).
fn airS(h: f32) -> vec3f {
  let s = max(sin(h), 0.); let a = RE / HR; let b = RE / HM; let c = RE / (RE + 25000.);
  let xr = (2. * a + 1.) / (sqrt(a * a * s * s + 2. * a + 1.) + a * s);
  let xm = (2. * b + 1.) / (sqrt(b * b * s * s + 2. * b + 1.) + b * s);
  let xo = 1. / sqrt(1. - c * c * (1. - s * s));
  return exp(-(BR * (HR * xr) + vec3f(BME * HM * xm) + BO * (15000. * xo)));
}
// THE MILKY WAY: made here, not a photograph of the sky (liberty S-L10, grade C). It lies along the galactic equator. GX,
// GY, GZ turn ICRS into galactic coordinates (ERFA's icrs2g.c: the galactic pole at 192.85948, +27.12825 degrees and the
// longitude of the ascending node of the galactic plane on the equator 32.93192 degrees, from the Hipparcos Catalogue,
// vol. 1, §1.5.3): x toward the galactic centre, z toward the galactic north pole. Its clouds are drawn once, when the
// page opens, into tMw (W_MILKY below); here they are turned with the stars, given their grain and dimmed by the air.
// g.s2.w: its brightness.
@group(0) @binding(18) var tMw: texture_2d<f32>;
const GX = vec3f(-.0548755604162154, -.873437090234885, -.483835015548713);
const GY = vec3f(.494109427875584, -.444829629960011, .746982244497219);
const GZ = vec3f(-.867666149019005, -.198076373431202, .455983776175067);
fn h31(p: vec3f) -> f32 { var q = fract(p * vec3f(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
fn n3(p: vec3f) -> f32 {
  let i = floor(p); let f = fract(p); let u = f * f * (3. - 2. * f); let e = vec2f(0., 1.);
  return mix(mix(mix(h31(i), h31(i + e.yxx), u.x), mix(h31(i + e.xyx), h31(i + e.yyx), u.x), u.y),
    mix(mix(h31(i + e.xxy), h31(i + e.yxy), u.x), mix(h31(i + e.xyy), h31(i + e.yyy), u.x), u.y), u.z);
}
fn milky(rd: vec3f) -> vec3f {
  if (g.s2.w <= 0. || rd.y < 0.) { return vec3f(0.); }
  let e = g.s0.xyz * rd.x + g.s1.xyz * rd.y + g.s2.xyz * rd.z;
  let q = vec3f(dot(GX, e), dot(GY, e), dot(GZ, e));
  if (abs(q.z) > .45) { return vec3f(0.); }
  let t = textureSampleLevel(tMw, sR, vec2f(atan2(q.y, q.x) / TAU, q.z / .9 + .5), 0.).rgb;
  // stars at the edge of sight, as a grain; where a pixel is wider than a grain, the mean of it, so that it does not flicker
  let px = 2. * g.up.w * g.res.w * dot(rd, g.fwd.xyz);
  let gr = mix(pow(n3(q * 330. + 5.), 5.) * 5., .406, ss(.8, 1.6, px * 330.)) + mix(pow(n3(q * 610.), 7.) * 5., .22, ss(.8, 1.6, px * 610.));
  return t * t * airS(asin(rd.y)) * ((.86 + .3 * gr) * 7. * g.s2.w);
}
// THE STARS AND THE PLANETS: points of light, one small square each (sky.js, skyStars; docs/sky/README.md §7).
// a: a star's direction in the catalogue's frame (ICRS) at the year shown, and its light (1 for magnitude 0);
// b: its colour and a number of its own, which is negative for a planet: a planet's direction is already the world's
// and already lifted by the air. g.s0 to g.s2 turn the catalogue's frame into the world's at this instant (precession,
// nutation, the Earth's turning, the latitude: one rotation for all the stars); g.s0.w is the light on the screen's
// scale for magnitude 0, g.s1.w the exposure. A star is lifted by the air as the sun is (Saemundsson's formula),
// dimmed and reddened by it (airS), hidden under the sea's horizon, behind the moon and under water, and twinkles more
// the lower it stands (liberty S-L9). One brighter than the screen can show grows a little instead, never to the
// moon's size (liberty S-L8), and is held under 30, far under the 16-bit ceiling.
struct SO { @builtin(position) cp: vec4f, @location(0) uv: vec2f, @location(1) @interpolate(flat) c: vec3f };
@vertex fn vsS(@builtin(vertex_index) vi: u32, @location(0) a: vec4f, @location(1) b: vec4f) -> SO {
  var o: SO; let q = vec2f(f32(vi & 1u), f32(vi >> 1u)) * 2. - 1.;
  var d = a.xyz; var h = asin(clamp(d.y, -1., 1.)); var tw = .25;
  if (b.w >= 0.) {
    d = vec3f(dot(g.s0.xyz, a.xyz), dot(g.s1.xyz, a.xyz), dot(g.s2.xyz, a.xyz));
    let t = asin(clamp(d.y, -1., 1.)); let e = max(t * 57.29578, -1.);
    h = t + .000296706 / tan((e + 10.3 / (e + 5.11)) * .01745329);
    let hz = normalize(d.xz + vec2f(1e-9, 0.)) * cos(h); d = vec3f(hz.x, sin(h), hz.y); tw = 1.;
  }
  let sd = abs(b.w); let low = 1. - sat(sin(h));
  tw = 1. + tw * (.06 + .34 * low * low * low) * sin(g.cam.w * (9. + 7. * sd) + sd * 600.) * sin(g.cam.w * (5.3 + 3. * sd) + sd * 90.);
  let sc = b.rgb * airS(h) * (a.w * g.s0.w * tw); let cap = 1.2 / g.s1.w;
  let k = max(max(sc.r, max(sc.g, sc.b)) / cap, 1.);
  let m = d - g.mo.xyz; let z = dot(d, g.fwd.xyz);
  let hide = h < -sqrt(2. * max(g.cam.y, 2.) / RE) || dot(m, m) < g.mo.w * g.mo.w || g.cam.y < g.mis.w || z < .05 || a.w <= 0.;
  let c = vec2f(dot(d, g.right.xyz) / (z * g.right.w), dot(d, g.up.xyz) / (z * g.up.w));
  // (a light too strong for the screen grows a little and glows a little, and on a screen 800 high stays narrower than the moon at its true size: Venus at its best is some 4 pixels across, the full moon 6)
  o.cp = vec4f(c + q * min(2.2 * pow(k, .08), 3.4) * g.res.zw * 2., .5, 1.); o.uv = q; o.c = min(sc / pow(k, .75), vec3f(30.));
  if (hide) { o.cp = vec4f(2., 2., 2., 1.); }
  return o;
}
@fragment fn fsS(i: SO) -> @location(0) vec4f {
  let bd = band(i.cp.x * g.res.z); let m = max(1. - dot(i.uv, i.uv), 0.);
  if (bd == 4 || bd == 5) { return vec4f(0.); } // diagnosis: those two bands show the sky without them
  return vec4f(i.c * (m * m * m), 0.);
}
@fragment fn fs(i: VO) -> @location(0) vec4f {
  let rd = normalize(i.rd);
  let bd = band(i.cp.x * g.res.z);
  if (bd == 4) { return vec4f(1., 0., 1., 1.); } // diagnosis: does this draw land at all
  if (bd == 5) { return fin(skyL(rd)); } // diagnosis: the sky's colours alone, no sun and no stars
  let mn = moon(rd);
  if (bd == 7) { return fin(mn.rgb + milky(rd) * (1. - mn.a)); } // diagnosis: the moon and the Milky Way alone on black (the stars and the planets are drawn after them)
  // under water with nothing in the way: just the water
  if (g.cam.y < g.mis.w) { return fin(fogIn(g.cam.xyz, rd, 1e5)); }
  var c = skyL(rd);
  // the sun's disc: g.x1 holds the half-width it is drawn with, which follows the same choice as the moon's, and its light
  let sw = g.up.w * g.res.w * dot(rd, g.fwd.xyz);
  c += g.x1.yzw * ss(g.x1.x + sw, g.x1.x - sw, length(rd - g.sun.xyz));
  c += mn.rgb + milky(rd) * (1. - mn.a);
  return fin(c);
}
// HOMER'S LINES (work order 012, D104): the constellations Homer names, drawn after a modern figure (liberty K-L2): off
// until the menu's row turns them on. Each piece runs between two directions in the catalogue's frame (homerSet in main.js), turned and
// lifted as the stars are. Thin and faint: they fade with the stars, stop at the discs of the sun and the moon, and the land and the sea are drawn over them.
struct LO { @builtin(position) cp: vec4f, @location(0) d: vec3f, @location(1) e: f32 };
fn upS(a: vec3f) -> vec3f {
  let d = vec3f(dot(g.s0.xyz, a), dot(g.s1.xyz, a), dot(g.s2.xyz, a)); let t = asin(clamp(d.y, -1., 1.)); let e = max(t * 57.29578, -1.);
  let h = t + .000296706 / tan((e + 10.3 / (e + 5.11)) * .01745329); let hz = normalize(d.xz + vec2f(1e-9, 0.)) * cos(h); return vec3f(hz.x, sin(h), hz.y);
}
fn onS(d: vec3f) -> vec3f { let z = dot(d, g.fwd.xyz); return vec3f(dot(d, g.right.xyz) / (z * g.right.w), dot(d, g.up.xyz) / (z * g.up.w), z); }
@vertex fn vsH(@builtin(vertex_index) vi: u32, @location(0) a: vec3f, @location(1) b: vec3f) -> LO {
  var o: LO; let q = vec2f(f32(vi & 1u) * 2. - 1., f32(vi >> 1u)); let A = upS(a); let B = upS(b); let ca = onS(A); let cb = onS(B);
  let px = (cb.xy - ca.xy) / g.res.zw; let n = normalize(vec2f(-px.y, px.x) + vec2f(1e-6, 0.)) * max(1.1, .0012 / g.res.w);
  o.cp = vec4f(mix(ca.xy, cb.xy, q.y) + n * q.x * g.res.zw * 2., .5, 1.); o.d = mix(A, B, q.y); o.e = q.x;
  if (ca.z < .05 || cb.z < .05 || g.cam.y < g.mis.w) { o.cp = vec4f(2., 2., 2., 1.); }
  return o;
}
@fragment fn fsH(i: LO) -> @location(0) vec4f {
  let bd = band(i.cp.x * g.res.z); if (bd == 4 || bd == 5) { return vec4f(0.); } // (as the stars: the seventh band shows them)
  let rd = normalize(i.d); if (length(rd - g.mo.xyz) < g.mo.w || length(rd - g.sun.xyz) < g.x1.x) { return vec4f(0.); }
  let low = ss(-sqrt(2. * max(g.cam.y, 2.) / RE), .02, rd.y);
  return vec4f(vec3f(.55, .74, 1.) * (g.s0.w * HOMERL * low * (1. - i.e * i.e)), 0.);
}
struct PO { @builtin(position) cp: vec4f, @location(0) uv: vec2f, @location(1) @interpolate(flat) pr: vec2f };
@vertex fn vsP(@builtin(vertex_index) vi: u32, @location(0) a: vec4f) -> PO {
  var o: PO; let q = vec2f(f32(vi & 1u), f32(vi >> 1u)) * 2. - 1.; let t = g.cam.w; let B = 44.;
  var p = a.xyz * B + vec3f(t * .22, t * .05, t * .13) + .5 * vec3f(sin(t * .3 + a.x * 60.), sin(t * .23 + a.y * 50.), cos(t * .27 + a.z * 70.));
  p = g.cam.xyz + (fract((p - g.cam.xyz) / B + .5) - .5) * B;
  let d = length(p - g.cam.xyz); let sz = .012 + .045 * a.w * a.w * a.w;
  let w = p + (g.right.xyz * q.x + g.up.xyz * q.y) * max(sz, d * .0011);
  o.cp = g.vp * vec4f(w, 1.); o.uv = q;
  let lit = dot(g.sunc.rgb * exp(KD * (p.y / max(g.sun.y, .25))) + skyL(vec3f(0., 1., 0.)) * exp(KD * p.y), vec3f(.2, .5, .3));
  o.pr = vec2f(ss(B * .5, B * .32, d) * ss(.6, 2.5, d) * min(1., sz / (d * .0011)) * ss(g.mis.w - .3, g.mis.w - 1.5, p.y) * step(hgt(p.xz, 1.), p.y) * (.6 + .4 * sin(t * (1. + a.w * 2.) + a.x * 100.)) * exp(-SIG.g * d) * lit, a.w);
  return o;
}
@fragment fn fsP(i: PO) -> @location(0) vec4f {
  let m = ss(1., .2, length(i.uv));
  return vec4f(mix(vec3f(1.), vec3f(.7, 1., .9), i.pr.y) * min(m * m * i.pr.x * .5, 6.), 0.);
}
`;

// ---------------------------------------------------------------- the Milky Way's clouds, drawn once when the page opens
// MWX by MWY texels: across, the galactic longitude, all the way round from the centre; up, the sine of the latitude, from
// -.45 to .45 (27 degrees either side). Each texel holds the square root of a quarter of the light, so that eight bits
// are enough in the dark parts. The bright clouds and the clouds of dust are placed by eye after ESO's panorama of the
// whole Milky Way (eso0932a, ESO/S. Brunier, CC BY 4.0); nothing of the photograph is carried, and all the fine detail
// is noise (liberty S-L10; docs/sky/README.md §9). Drawn for every pixel of every frame it cost up to 2 ms on the Mac.
const MWX = LV > 1 ? 2048 : 4096, MWY = MWX * 9 / 64;
const W_MILKY = W_NOISE + W_FS + /*wgsl*/`
const MWB = array<vec4f, 9>(vec4f(1., -3.2, 7.5, 1.15), vec4f(-1., 7.5, 10., .5), vec4f(24., -2.6, 4., .55), vec4f(-32., -.6, 4.5, .6), vec4f(68., 2.5, 9., .42), vec4f(44., -4., 8., .3), vec4f(-73., -.5, 8., .32), vec4f(-55., 1., 8., .22), vec4f(97., -2.5, 7., .25)); // bright clouds: longitude, latitude, radius (degrees), light
const MWD = array<vec4f, 16>(vec4f(28., 3.4, 7., 2.4), vec4f(20., 7., 8.5, 2.4), vec4f(37., 2.2, 6., 2.), vec4f(47., 1.2, 5.5, 1.5), vec4f(56., .6, 5., 1.3), vec4f(80., 0., 5., 1.7), vec4f(18., 1.6, 4., 1.6), vec4f(-2., 6.4, 2.6, 1.5), vec4f(-9., 2.4, 3.4, 1.3), vec4f(6., 2.2, 3., 1.), vec4f(-21., 9.5, 5., 1.5), vec4f(-28., 6.5, 4., 1.6), vec4f(-22., .2, 3.4, 1.3), vec4f(-41., 1.8, 4.5, 1.), vec4f(-57., -.4, 3.2, 1.6), vec4f(112., 2.5, 9., 1.2)); // dark clouds of dust: the same, and depth
fn rdg(p: vec3f) -> f32 { return 1. - abs(2. * vn(p) - 1.); }
@fragment fn fs(@builtin(position) fc: vec4f) -> @location(0) vec4f {
  let z = fc.y * ${.9 / MWY} - .45; let lo = fc.x * ${2 * PI / MWX}; let q = vec3f(vec2f(cos(lo), sin(lo)) * sqrt(1. - z * z), z);
  let wp = vec3f(vn(q * 9. + 3.), vn(q * 9. + 17.), vn(q * 9. + 41.)) - .5; let wf = vec3f(vn(q * 31. + 5.), vn(q * 31. + 23.), vn(q * 31. + 57.)) - .5;
  let r = q + wp * .05 + wf * .022;
  let l0 = atan2(q.y, q.x) * 57.29578; let b0 = q.z * 57.29578; let b = r.z * 57.29578;
  let l = l0 + (fract((atan2(r.y, r.x) * 57.29578 - l0) / 360. + .5) - .5) * 360.; // (the short way round, so that nothing breaks opposite the centre)
  let n = vn(q * 14. + 9.) * .5 + vn(r * 33.) * .3 + vn(r * 80.) * .2;
  // the light of the stars too faint to tell apart
  let ce = exp(-l0 * l0 / 1400.); let w = 4.6 + 3.2 * ce;
  var m = (.24 + .36 * ce) * (exp(-(b0 + 1.) * (b0 + 1.) / (w * w)) + .5 * exp(-abs(b0 - 1.) / (w * 1.15)));
  for (var k = 0; k < 9; k++) { let c = MWB[k]; let d = vec2f(mix(l0, l, .6) - c.x, (mix(b0, b, .6) - c.y) * 1.35) / c.z; m += c.w * exp(-dot(d, d)) * .75; }
  m *= .3 + 1.4 * ss(.2, .8, n);
  // the dust in front of it: clouds with torn edges, and threads
  var t = 0.;
  for (var k = 0; k < 16; k++) { let c = MWD[k]; let d = vec2f((l - c.x) * .8, (b - c.y) * 1.5) / c.z; t += c.w * exp(-dot(d, d) * 1.2); }
  let f = rdg(r * 26. + 11.) * .5 + rdg(r * 61. + 7.) * .3 + rdg(q * 140.) * .2;
  t = min(t, 2.4) * (.22 + 1.25 * ss(.38, .82, f + .07 * t)) + exp(-(b - 1.) * (b - 1.) / 22.) * (1.5 * ss(.6, .9, f) + .8 * ss(.5, .72, vn(r * 19. + 77.)));
  let col = mix(vec3f(.8, .89, 1.), vec3f(1., .87, .68), clamp(ce * exp(-b0 * b0 / 90.) * 1.1, 0., 1.));
  return vec4f(sqrt(col * exp(-t * vec3f(.85, 1.05, 1.3)) * (ss(.45, .3, abs(z)) * m * .25)), 1.);
}
`;

// ---------------------------------------------------------------- light shafts under water (half resolution; upstream's)
const W_RAYS = S_G + W_FS + /*wgsl*/`
@group(0) @binding(0) var<uniform> g: G;
@group(0) @binding(1) var sR: sampler;
@group(0) @binding(2) var sS: sampler_comparison;
@group(0) @binding(3) var tSh: texture_depth_2d;
@group(0) @binding(4) var tW: texture_2d<f32>;
@group(0) @binding(5) var tDp: texture_depth${AA > 1 ? '_multisampled' : ''}_2d;
// DIAGNOSIS (the page opened with #diag, see main.js): the screen is cut into seven upright bands, each drawn another way,
// to find on a device what cannot be seen from the Mac. In ordinary use band() is 0 everywhere and changes nothing.
fn band(x: f32) -> i32 { return i32(g.pb.w) * (1 + i32(clamp(x, 0., .999) * 7.)); }
@fragment fn fs(@builtin(position) fc: vec4f) -> @location(0) vec4f {
  let dp = textureLoad(tDp, vec2i(fc.xy) * 2, 0);
  // The distance goes into a 16-bit float, which holds nothing above 65504: where nothing was drawn (the sky) it came to
  // 100000, and a device that stores that as infinity blackens the sky two passes later. ZFAR keeps it in range.
  // (Band 1 of the diagnosis leaves it as it was.)
  let zl = min(g.fwd.w / max(dp, 1e-6), select(ZFAR, 1e9, band(fc.x * 2. * g.res.z) == 1));
  if (g.cam.y >= g.mis.w) { return vec4f(0., 0., 0., zl); }
  let uv = fc.xy * 2. * g.res.zw;
  let nd = vec2f(uv.x * 2. - 1., 1. - uv.y * 2.);
  let rv = g.fwd.xyz + g.right.xyz * (nd.x * g.right.w) + g.up.xyz * (nd.y * g.up.w);
  let rl = length(rv); let rd = rv / rl;
  var tm = min(zl * rl, 110.);
  if (rd.y > 1e-4) { tm = min(tm, (g.mis.w - g.cam.y) / rd.y); }
  let ro = g.cam.xyz; let sx = vec3f(g.sun.x, max(g.sun.y, .25), g.sun.z);
  let dt = tm / ${RAYN}.; let j = ign(fc.xy);
  var acc = vec3f(0.);
  for (var n = 0; n < ${RAYN}; n++) {
    let t = (f32(n) + j) * dt; let p = ro + rd * t;
    let s = g.sm * vec4f(p, 1.);
    let vis = textureSampleCompareLevel(tSh, sS, vec2f(s.x * .5 + .5, .5 - s.y * .5), s.z - .0002);
    let q = p.xz - sx.xz * (p.y / sx.y);
    let pat = ss(.3, .7, textureSampleLevel(tW, sR, q / 27., 2.5).r) * ss(.15, .6, textureSampleLevel(tW, sR, q.yx / 11. + .3, 2.).r);
    acc += exp(-SIG * t + KD * (p.y / sx.y)) * (vis * (.012 + pat * 6.));
  }
  let mu = max(dot(rd, g.sun.xyz), 0.);
  return vec4f(min(acc * dt * SIG * (WCOL + vec3f(.04, .07, .05)) * g.sunc.rgb * (.2 + 2. * mu * mu * mu) * g.mis.y * .3, vec3f(20.)), zl);
}
`;
// depth-aware 3x3 blur of the half-res shafts (hides the sampling dither)
const W_RBLUR = W_FS + /*wgsl*/`
@group(0) @binding(0) var tR: texture_2d<f32>;
@fragment fn fs(@builtin(position) fc: vec4f) -> @location(0) vec4f {
  let p = vec2i(fc.xy); let mx = vec2i(textureDimensions(tR)) - 1;
  let c = textureLoad(tR, p, 0);
  var acc = vec3f(0.); var ws = 0.;
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) {
    let r = textureLoad(tR, clamp(p + vec2i(x, y) , vec2i(0), mx), 0);
    let w = 1. / (.03 + abs(r.a - c.a) / c.a);
    acc += r.rgb * w; ws += w;
  } }
  return vec4f(acc / ws, c.a);
}
`;

// ---------------------------------------------------------------- final composite
const W_POST = S_G + W_FS + /*wgsl*/`
@group(0) @binding(0) var<uniform> g: G;
@group(0) @binding(1) var sC: sampler;
@group(0) @binding(2) var tS: texture_2d<f32>;
@group(0) @binding(3) var tR: texture_2d<f32>;
@group(0) @binding(4) var tB: texture_2d<f32>;
@group(0) @binding(5) var tDp: texture_depth${AA > 1 ? '_multisampled' : ''}_2d;
fn tmap(x: vec3f) -> vec3f { return sat3((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14)); }
fn sat3(x: vec3f) -> vec3f { return clamp(x, vec3f(0.), vec3f(1.)); }
// DIAGNOSIS (the page opened with #diag, see main.js): the screen is cut into seven upright bands, each drawn another way,
// to find on a device what cannot be seen from the Mac. In ordinary use band() is 0 everywhere and changes nothing.
fn band(x: f32) -> i32 { return i32(g.pb.w) * (1 + i32(clamp(x, 0., .999) * 7.)); }
// 1 where a number is infinite or not a number (read from its bits: a comparison may be optimised away)
fn bad(x: f32) -> f32 { return f32((bitcast<u32>(x) & 0x7f800000u) == 0x7f800000u); }
fn bad3(v: vec3f) -> f32 { return max(bad(v.x), max(bad(v.y), bad(v.z))); }
@fragment fn fs(@builtin(position) fc: vec4f) -> @location(0) vec4f {
  let px = vec2i(fc.xy);
  let uv = fc.xy * g.res.zw;
  let bd = band(uv.x);
  let zf = min(g.fwd.w / max(textureLoad(tDp, px, 0), 1e-6), select(ZFAR, 1e9, bd == 1));
  // depth-aware upsample of the half-res shafts
  let h = fc.xy * .5 - .5; let b = floor(h); let f = h - b; let bi = vec2i(b);
  let mx = vec2i(textureDimensions(tR)) - 1;
  var acc = vec3f(0.); var ws = 0.;
  for (var k = 0; k < 4; k++) {
    let o = vec2i(k & 1, k >> 1);
    let r = textureLoad(tR, clamp(bi + o, vec2i(0), mx), 0);
    let bw = mix(1. - f.x, f.x, f32(o.x)) * mix(1. - f.y, f.y, f32(o.y));
    let w = (bw + .02) / (.02 + abs(r.a - zf) / zf);
    acc += r.rgb * w; ws += w;
  }
  var c = textureLoad(tS, px, 0).rgb;
  let bl = textureSampleLevel(tB, sC, uv, 0.).rgb;
  // diagnosis: band 6 maps the faults (red: the scene; green: the light shafts; blue: the glow), and a white line parts the bands
  if (bd == 6) { let r = textureLoad(tR, clamp(bi, vec2i(0), mx), 0); return vec4f(vec3f(.12) + .88 * vec3f(bad3(c), max(bad3(r.rgb), max(bad(r.a), bad3(acc / ws))), bad3(bl)), 1.); }
  if (bd > 0 && fract(uv.x * 7.) < .004) { return vec4f(1.); }
  // (bands 3 to 5 of the diagnosis show the scene alone, with no light shafts and no glow)
  if (bd < 3) { c += acc / ws; c = mix(c, bl, .05) + bl * .02; }
  c *= g.mis.x;
  let q = uv - .5;
  c *= 1. - dot(q, q) * .4;
  c = tmap(c);
  let l0 = dot(c, vec3f(.2126, .7152, .0722));
  let l = mix(l0, l0 * l0 * (3. - 2. * l0), .4);
  c *= l / max(l0, 1e-4);
  c = mix(vec3f(l), c, .96);
  c = pow(max(c, vec3f(0.)), vec3f(1. / 2.2));
  let n = ign(fc.xy) + ign(fc.xy + 37.) - 1.;
  return vec4f(c + n / 255., 1.);
}
`;

// ---------------------------------------------------------------- plants: placed by rule on the GPU, every frame
// Nothing is stored and JavaScript does no work for any one plant (docs/plants/README.md). The ground round the viewer
// is cut into cells at four sizes, a size for each size of plant (PLANT.lv), GP x GP cells a level. A cell's own number
// gives four dice, the same every frame and on every GPU. The first two put a spot in the cell; the spot must be shown by
// its layer and its turn in the wave (the one visibility function), be on land and in view; the third picks the plant
// by the chances of the ground there (hab), or none; the fourth is the plant's own number: its height between its least
// and greatest, and the seed of its shape. What is kept goes into one of five lists by its form and by how large it
// looks, and the GPU draws each list from the count it kept itself (indirect draws).
// TRUE SCALE: a plant's height is in metres, and it stands where its spot is on the land (ARCHITECTURE 12).
const GP = PLANT.gp, PCAP = [1024, 16384, 65536, 32768, 65536], PVERT = [2556, 456, 90, 144, 24], PBASE = PCAP.map((_, i) => PCAP.slice(0, i).reduce((a, b) => a + b, 0));
const W_PLACE = S_B + S_P + /*wgsl*/`
struct I { p: vec4f, q: vec4f };   // p: where it stands, and its height; q: its row in the table with its own number as the fraction, how far it is shown, how much sun reaches it
@group(1) @binding(0) var<storage, read_write> cn: array<atomic<u32>, 28>;
@group(1) @binding(1) var<storage, read_write> ia: array<I>;
fn pcg(v: u32) -> u32 { let s = v * 747796405u + 2891336453u; let w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u; return (w >> 22u) ^ w; }
fn put(l: u32, it: I) {
  let i = atomicAdd(&cn[l * 4u + 1u], 1u);
  if (i < array<u32, 5>(${PCAP.map((v) => v + 'u')})[l]) { ia[array<u32, 5>(${PBASE.map((v) => v + 'u')})[l] + i] = it; } else { atomicSub(&cn[l * 4u + 1u], 1u); }
}
// (the two nearer lists of crowns are drawn a second time, as shadows on the ground: their counts are copied for that)
@compute @workgroup_size(1) fn after() { atomicStore(&cn[21], atomicLoad(&cn[1])); atomicStore(&cn[25], atomicLoad(&cn[5])); }
@compute @workgroup_size(8, 8, 1) fn place(@builtin(global_invocation_id) id: vec3u) {
  let L = id.z; let c = array<f32, 4>(${PLANT.lv.map(f1)})[L]; let r1 = c * ${GP / 2}.;
  let o = vec2i(floor(g.cam.xz / (2. * c))) * 2 + vec2i(id.xy) - ${GP / 2};
  var h = pcg(bitcast<u32>(o.x) + pcg(bitcast<u32>(o.y) + pcg(L + 7u)));
  let d1 = f32(h >> 8u) / 16777216.; h = pcg(h); let d2 = f32(h >> 8u) / 16777216.; h = pcg(h); let d3 = f32(h >> 8u) / 16777216.; h = pcg(h); let d4 = f32(h >> 8u) / 16777216.;
  let pz = (vec2f(o) + vec2f(d1, d2)) * c; let dq = pz - g.cam.xz; let dd = length(dq);
  if (dd > r1) { return; }
  let v = visL(vec2f(1., turn(pz)));
  if (v <= 0.) { return; }
  let y = gy(pz); let p = vec3f(pz.x, y, pz.y);
  let cp = g.vp * vec4f(p.x, y - dot(dq, dq) / (2. * RE), p.z, 1.); let mg = c * 2. + 1.;
  if (y < 1.5 || cp.w < -mg || abs(cp.x) > cp.w + mg || abs(cp.y) > cp.w + mg * 2.5) { return; }
  let hb = hab(pz);
  var acc = 0.; var k = -1;
  for (var i = array<i32, 5>(${PLANT.ls})[L]; i < array<i32, 5>(${PLANT.ls})[L + 1u]; i++) { acc += dot(pl.r[i][4], hb.a) + dot(pl.r[i][5], hb.b); if (d3 < acc) { k = i; break; } }
  if (k < 0) { return; }
  let R = pl.r[k]; let kd = u32(R[0].x);
  // (an annual is as tall as it has grown; everything sinks into the ground at the edge of its level's reach)
  let H = mix(R[0].y, R[0].z, d4) * select(1., R[2].w, kd >= 8u) * (1. - ss(.8, 1., dd / r1));
  if (H < .03) { return; }
  var it: I; it.p = vec4f(p, H); it.q = vec4f(f32(k) + d4 * .999, v, shadow(p + vec3f(0., H * .6, 0.)), f32(1u - ((kd >> 2u) & 1u)));
  let ps = H / max(distance(p, g.cam.xyz), .5);
  if ((kd & 4u) == 0u) { put(select(select(2u, 1u, ps > .03), 0u, ps > .12), it); } else { put(select(4u, 3u, ps > .05), it); }
}
`;
// Drawing: no vertex buffer. A corner's place comes from its number, the plant from the list. Every plant is one of two
// forms, each a recipe with a few dials (pl.r[i][1]):
//   a crown   a trunk and up to seven lumpy lobes of leaf (trees, bushes, cushions): where the crown starts, how many
//             lobes, how conical, how thick the trunk. A tree that has lost its leaves keeps the lobes as twigs.
//   a tuft    up to twelve blades from one foot (cereals, reeds, rushes): how far they lean, how many, how far they
//             droop, and whether each carries a head (an ear, a plume) or one tall stem does.
// Three sizes of crown and two of tuft, by how large the plant looks. Colour and season come from the table; the flecks
// of leaf and flower are drawn here. A plant fades with its layer through the same screen of holes as the town (fsF).
const W_PLANT = S_B + S_P + /*wgsl*/`
struct I { p: vec4f, q: vec4f };
@group(1) @binding(0) var<storage, read> inst: array<I>;
struct VO { @builtin(position) cp: vec4f, @location(0) wp: vec3f, @location(1) n: vec3f, @location(2) c: vec4f, @location(3) @interpolate(flat) f: vec4f, @location(4) u: vec4f, @location(5) zen: vec3f, @location(6) @interpolate(flat) v: vec4f, @location(7) d: vec3f };
const CN = array<u32, 6>(0u, 1u, 2u, 2u, 1u, 3u);
const BARK = vec3f(.085, .07, .058);
fn outp(it: I, l: vec3f, n: vec3f, d: vec3f, c: vec4f, f: vec4f, gr: f32) -> VO {
  var o: VO; let w = it.p.xyz + l; let dq = w.xz - g.cam.xz;
  o.wp = w; o.n = n; o.d = d; o.c = c; o.f = f; o.u = vec4f(l, fract(it.q.x)); o.zen = skyL(vec3f(0., 1., 0.)); o.v = vec4f(it.q.yz, it.q.w * clamp(3. / it.p.w, .6, 8.), gr);
  o.cp = g.vp * vec4f(w.x, w.y - dot(dq, dq) / (2. * RE), w.z, 1.);
  return o;
}
// T corners of trunk, then lobes of A x B faces; ML lobes at most
fn crown(vi: u32, ii: u32, T: u32, A: u32, B: u32, ML: f32) -> VO {
  let it = inst[ii]; let R = pl.r[u32(it.q.x)]; let sd = fract(it.q.x); let H = it.p.w;
  let W = H * R[0].w; let tb = R[1].x * H; let ch = H - tb; let gr = select(R[2].w, 1., R[0].x >= 8.);
  if (vi < T) {
    let c = CN[vi % 6u]; let v = f32(c >> 1u); let a = f32(vi / 6u + (c & 1u)) * TAU * 6. / f32(T) + sd * 6.; let d = vec3f(cos(a), 0., sin(a));
    return outp(it, d * (R[1].w * H * (1. - .5 * v)) + vec3f(0., mix(-.5, tb + ch * .5, v) * step(.001, R[1].w), 0.), d, d, vec4f(BARK, .7), vec4f(0.), 9.);
  }
  let lv = vi - T; let per = A * B * 6u; let j = f32(lv / per); let q = (lv % per) / 6u; let c = CN[lv % 6u];
  let n = min(R[1].y, ML); let iu = (q % A + (c & 1u)) % A; let iv = q / A + (c >> 1u);
  let th = f32(iu) / f32(A) * TAU; let ph = f32(iv) / f32(B) * 3.14159;
  let dir = vec3f(sin(ph) * cos(th), cos(ph), sin(ph) * sin(th));
  let t = (j + .5) / n; let an = j * 2.4 + sd * TAU; let h1 = hs(j * 5.3 + sd * 77.); let cone = R[1].z;
  // one lobe is the whole crown; more share it out: round a middle one, or stacked up the trunk for a conical tree
  var ce = vec3f(0., tb + ch * .5, 0.); var ra = vec3f(W * (.5 - .12 * cone), ch * .55, W * (.5 - .12 * cone));
  if (n > 1.5) {
    let rr = W * mix(select(.3, .39, j < .5), .42 * (1.15 - t), cone) * (.8 + .4 * h1) * sqrt(R[1].y / n);
    let ro = W * mix(.27 * step(.5, j), .12 * (1. - t), cone);
    ce = vec3f(cos(an) * ro, tb + ch * mix(select(.3 + .45 * h1, .55, j < .5), .12 + .8 * t, cone), sin(an) * ro);
    ra = vec3f(rr, min(rr * mix(.85, 1.1, cone), ch * .5), rr); ce.y = min(ce.y, H - ra.y);
  }
  let hv = hs(f32(iu * u32(iv > 0u && iv < B)) * 3.1 + f32(iv) * 17.3 + j * 31.7 + sd * 113.);
  var l = ce + dir * ra * (.86 + .2 * hv + .14 * sin(th * 3. + j * 2. + sd * 50.) * sin(ph * 2.));
  l.y = max(l.y, .02);
  if (j >= n) { l = vec3f(0.); }
  return outp(it, l, normalize(dir + normalize(l - vec3f(0., tb + ch * .4, 0.))), dir, vec4f(mix(BARK * 1.2, R[2].rgb, sat(gr * 1.6 - .1)), .4 + .6 * sat((l.y - tb) / max(ch, .01))), R[3], gr);
}
// blades of S pieces each; MB blades at most
fn tuft(vi: u32, ii: u32, S: u32, MB: f32) -> VO {
  let it = inst[ii]; let R = pl.r[u32(it.q.x)]; let sd = fract(it.q.x); let H = it.p.w;
  let per = S * 6u; let j = f32(vi / per); let c = CN[vi % 6u]; let s = f32((vi % per) / 6u + (c >> 1u)) / f32(S);
  let nb = min(R[1].y, MB); let h1 = hs(j * 7.1 + sd * 91.); let h2 = hs(j * 3.3 + sd * 47.);
  let az = j * 2.4 + sd * TAU; let d = vec2f(cos(az), sin(az)); let one = R[1].w > 1.5; let st = one && j < .5;
  let hh = H * select(.72 + .28 * h1, select(.32, mix(.32, 1., sat(R[3].w * 4.)), st), one);
  let ou = H * R[0].w * .5 * sqrt(h2) * select(1., 0., st) + (s * R[1].x * (.3 + 1.4 * h2) * select(1., select(2.2, .1, st), one) + s * s * R[1].z) * hh;
  let hd = R[3].w * step(.5, R[1].w) * select(1., f32(st), one);
  let wd = (.012 + H * .02) * pow(R[1].y / nb, .7) * (1. - s * (1. - .6 * hd));
  // (the engine's own wind bends the tips a little)
  let sw = sin(g.cam.w * 1.6 + it.p.x * .35 + it.p.z * .27 + j) * (.2 + g.sun.w) * .05 * s * s * hh;
  var l = vec3f(d.x * ou + sw, s * hh * (1. - .3 * R[1].z * s), d.y * ou + sw * .6) + vec3f(d.y * -1., 0., d.x) * ((f32(c & 1u) - .5) * wd);
  if (j >= nb) { l = vec3f(0.); }
  return outp(it, l, normalize(vec3f(d.x * .5, 1., d.y * .5)), vec3f(0.), vec4f(mix(R[2].rgb * (.5 + .5 * s), R[3].rgb, hd * ss(.45, 1., s)), .5 + .5 * s), vec4f(0.), 1.);
}
@vertex fn vA(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VO { return crown(vi, ii, 36u, 10u, 6u, 7.); }
@vertex fn vB(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VO { return crown(vi, ii, 24u, 6u, 4u, 3.); }
@vertex fn vC(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VO { return crown(vi, ii, 0u, 5u, 3u, 1.); }
@vertex fn vD(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VO { return tuft(vi, ii, 2u, 12.); }
@vertex fn vE(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VO { return tuft(vi, ii, 1u, 4.); }
// FLAT SCREEN: px is the width of a pixel at the plant, in metres. The flecks fade out before they are smaller than a pixel.
fn px(i: VO) -> f32 { return length(i.wp - g.cam.xyz) * g.right.w * 2. * g.res.z; }
// soft noise that stays on the plant, f features to the metre (i.v.z makes them finer on a small plant)
fn n3(i: VO, f: f32) -> f32 { let q = (i.u.xyz + i.u.w * 40.) * f * max(i.v.z, 1.); return .5 * (n2(q.xz) + n2(vec2f(q.x + q.z, q.y * 1.4) * .8 + 9.)); }
fn lit(i: VO) -> vec4f {
  let N = normalize(i.n); let L = g.sun.xyz; let V = normalize(g.cam.xyz - i.wp); let p = px(i) * max(i.v.z, 1.);
  // leaves: light and dark flecks, coarse and fine
  let m = mix(.5, n3(i, 4.), ss(.25, .06, p)) * .5 + mix(.5, n3(i, 19.), ss(.05, .013, p)) * .5;
  var alb = i.c.rgb * (.3 + 1.4 * m);
  // flowers are flecks of their own colour (V-L16)
  alb = mix(alb, i.f.rgb, mix(i.f.w * .25, step(.76 - .2 * i.f.w, n3(i, 24.)) * step(.001, i.f.w), ss(.05, .015, p)));
  let am = i.zen * (.3 + .7 * (N.y * .5 + .5)) + g.sunc.rgb * max(L.y, 0.) * vec3f(.3, .25, .19) * (.45 - .35 * N.y) * .5;
  let c = alb * (g.sunc.rgb * i.v.y * (sat(dot(N, L) * .65 + .35) * (.5 + .5 * i.c.a) + .3 * pow(sat(dot(V, L) * -1.), 3.)) + (am + vec3f(.0016, .0022, .004) * g.sunc.w) * i.c.a);
  return fin(medium(c, i.wp));
}
// A crown's edge is ragged: where a lobe turns away from the eye, leaves are cut out of it, more of them the fewer
// leaves the plant carries (a bare tree is a lace of twigs). Only the two nearer sizes of crown are cut.
fn cut(i: VO) -> bool {
  return i.v.z > 0. && mix(1.7, .62, i.v.w) * (.25 + .75 * n3(i, 3.5)) * (.6 + .8 * n3(i, 13.)) > abs(dot(normalize(i.d), normalize(g.cam.xyz - i.wp)));
}
@fragment fn fs(i: VO) -> @location(0) vec4f { return lit(i); }
@fragment fn fsK(i: VO) -> @location(0) vec4f { if (cut(i)) { discard; } return lit(i); }
@fragment fn fsF(i: VO) -> @location(0) vec4f { if (holes(i.v.x, i.cp.xy) || cut(i)) { discard; } return lit(i); }
// The shadow of a crown: a soft dark oval on the ground where the crown's middle shades it, longer when the sun is low.
// A stand-in for a true shadow, which the island's one shadow map is far too coarse to hold.
struct SO { @builtin(position) cp: vec4f, @location(0) uv: vec2f, @location(1) @interpolate(flat) a: f32 };
@vertex fn vS(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> SO {
  let it = inst[ii]; let R = pl.r[u32(it.q.x)]; let c = CN[vi]; var o: SO; o.uv = vec2f(f32(c & 1u), f32(c >> 1u)) * 2. - 1.;
  let H = it.p.w; let W = H * R[0].w * .62; let L = g.sun.xyz; let sd = normalize(L.xz + vec2f(1e-4, 0.)) * -1.; let el = max(L.y, .25);
  let p = it.p.xz + sd * (H * (.5 + .5 * R[1].x) * sqrt(1. - el * el) / el + o.uv.y * W * (.5 + .5 / el)) + vec2f(sd.y * -1., sd.x) * o.uv.x * W;
  let dq = p - g.cam.xz;
  o.a = it.q.y * it.q.z * ss(.02, .2, L.y) * .72 * select(R[2].w, 1., R[0].x >= 8.);
  o.cp = g.vp * vec4f(p.x, gy(p) + .05 - dot(dq, dq) / (2. * RE), p.y, 1.);
  return o;
}
@fragment fn fsS(i: SO) -> @location(0) vec4f { return vec4f(0., 0., 0., i.a * ss(1., .45, length(i.uv))); }
`;
