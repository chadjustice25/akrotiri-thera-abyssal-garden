// ============================================================================
// quality level, chosen before anything is built
// ============================================================================
// LV: 0 High, 2 Low. Low bakes the terrain at half the resolution and smaller shadow maps, drops anti-aliasing and uses a
// coarser terrain mesh, cheaper filtering and fewer light shaft steps. (1 was Medium, taken out in D106: a visitor who had
// chosen it gets Low, without the pixel count Medium had come to.) A touch device starts at Low.
// localStorage.abyssal = "level,pixels,detail". abyssalLoad is set while the world is built: still set on the next
// visit means that load crashed the tab, so this one runs at Low.
// T0: when the page's script began, for the start time a reading gives (measure.js)
const T0 = performance.now(), mob = matchMedia('(pointer:coarse)').matches, mem = navigator.deviceMemory;
const keep = (k, v) => { try { localStorage[k] = v; } catch {} };
let SV = [], LV, bad;
try { SV = (localStorage.abyssal || '').split(','); bad = localStorage.abyssalLoad; } catch {}
if (SV[0] === '1') SV = [2];
LV = SV[0] ? +SV[0] : mob || mem <= 4 ? 2 : 0;
if (bad && !LV) { SV = [LV = 2]; keep('abyssal', LV); }
const SHADOW = LV ? 2048 : 4096, AA = LV > 1 ? 1 : 4, WATER = LV > 1 ? 256 : 512, RAYN = LV > 1 ? 12 : 30;
// TS: the baked terrain textures (height, normal) are TS x TS texels over the world square; GN: cells along one side of
// each ring of the terrain and sea meshes; SG: cells along one side of the mesh the shadow map is drawn from
const TS = LV ? 2048 : 4096, GN = LV > 1 ? 128 : 192, SG = LV ? 256 : 512;
// TSH: the map of the town's own shadows, which must hold at the scale of a street a metre wide
const TSH = LV ? 2048 : 4096;
