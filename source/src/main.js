// ============================================================================
// renderer, camera and input
// ============================================================================
const $ = (id) => document.getElementById(id);
const canvas = $('c'), info = $('i'), body = document.body;
// The opening page's look (D55): plaster, dark or red ochre. The first one a visitor sees is drawn by chance, and the one
// in force is remembered, so that the page a visitor comes back to is the page they left. It is set here, before the
// page is first drawn, as a class on <html> (the class on <body> is the state of the page).
const bLook = $('lk').querySelectorAll('button');
const setLook = (i) => { keep('theraLook', i); document.documentElement.className = 'k' + i; bLook.forEach((b, j) => { b.className = i === j ? 'on' : ''; b.onclick = () => setLook(j); }); };
{ let k; try { k = localStorage.theraLook; } catch {} setLook(k >= 0 && k < 3 ? +k : Math.random() * 3 | 0); }
// a phone held upright gets the page turned on its side (see template.html)
const rot = matchMedia('(orientation:portrait) and (pointer:coarse)');
// loading bar: each stage glides it to `to` (the share done) over ~`ms` on the compositor, so it moves while this
// thread is busy
let loaded = 0, dead; // dead: the graphics device was lost
const say = (m, to, ms) => {
  if (!dead) $('s').textContent = m;
  const a = $('b').animate({ transform: [`scaleX(${loaded})`, `scaleX(${to})`] }, { duration: ms, fill: 'forwards', easing: 'cubic-bezier(.3,.5,.5,1)' });
  loaded = to;
  // go on once the animation runs: one not started before the thread gets busy stays stuck (timer: hidden tabs)
  return new Promise((r) => { a.ready.then(() => setTimeout(r)); setTimeout(r, document.hidden ? 0 : 1e3); });
};
// MEASURING (work order 010; measure.js): the page opened with #measure after its address takes a reading of the device it
// is on. mst is where that stands: 0 not measuring (always, without #measure), 1 waiting for the one press that enters the
// world, 2 flying its tour, 3 ended, with the last screen up. The address is read once, at load; a change of it to or from
// #measure loads the page again, so that adding #measure to an open page works as opening it does.
const MS = location.hash === '#measure';
let mst = 0;
addEventListener('hashchange', () => { if (MS || location.hash === '#measure') location.reload(); });
// (a page that was asked to measure and cannot start says which browser it is in, so that a screenshot of it is a reading too)
const fail = (m) => { throw new Error(MS ? m + ' Nothing was measured. This browser: ' + navigator.userAgent : m, { cause: 1 }); }; // cause marks a message that is shown as it is
if (!navigator.gpu) fail('This scene needs WebGPU. Try a current Chrome or Edge.');
const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
if (!adapter) fail('No WebGPU adapter found.');
$('w').hidden = !!navigator.userAgentData; // only Chromium-based browsers have it
const hasTS = adapter.features.has('timestamp-query');
// DIAGNOSIS: the page opened with #diag cuts the screen into seven bands, each drawn another way (band() in shaders.js), names
// them along the top, and writes what the device says of itself and any GPU error along the bottom. For a fault that shows
// on one device and not on the Mac: one screenshot from that device answers it. Nothing of it runs in ordinary use.
const DG = location.hash === '#diag';
let dgNote;
if (DG) {
  const st = 'position:fixed;left:0;right:0;z-index:9;pointer-events:none;font:11px/1.3 monospace;color:#fff;text-shadow:0 0 3px #000,0 0 3px #000;';
  const top = body.appendChild(document.createElement('div')); top.style = st + 'top:0;display:flex;text-align:center';
  ['1 as it was', '2 as it is now', '3 scene alone', '4 sky painted pink', '5 sky colours only', '6 faults: red scene, green shafts, blue glow', '7 moon, stars, planets, Milky Way alone']
    .forEach((t) => { top.appendChild(document.createElement('div')).textContent = t; top.lastChild.style = 'flex:1;padding:3em 2px 0' });
  dgNote = body.appendChild(document.createElement('div')); dgNote.style = st + 'bottom:0;padding:4px;white-space:pre-wrap;background:#0009';
  const ai = adapter.info || {};
  dgNote.textContent = navigator.userAgent + '\n' + [ai.vendor, ai.architecture, ai.device, ai.description].join(' | ') + ' | detail ' + LV + ' | canvas ' + navigator.gpu.getPreferredCanvasFormat() + ' | pixel ratio ' + devicePixelRatio + '\n' + [...adapter.features].join(' ');
}
const device = await adapter.requestDevice({ requiredFeatures: hasTS ? ['timestamp-query'] : [] });
device.addEventListener('uncapturederror', (e) => { console.error('GPU: ' + e.error.message); if (DG) dgNote.textContent += '\nGPU: ' + e.error.message; });
// out of memory or a GPU timeout: reload at Low, or on Low say what happened
device.lost.then((l) => {
  if (l.reason === 'destroyed') return; // the page is closing
  if (mst > 1) { meEnd(3); return; } // a reading under way is ended as interrupted; one already shown stays as it is
  if (!LV && !MS) { keep('abyssal', 2); location.reload(); } // (a page opened to measure stores no lower level: it says what happened)
  dead = body.className = 'l e'; $('s').textContent = 'The graphics device was lost. Reload the page to try again.';
});
const ctx = canvas.getContext('webgpu'), FMT = navigator.gpu.getPreferredCanvasFormat();
const Q = device.queue, HDR = 'rgba16float', DEPTH = 'depth32float';
const TU = GPUTextureUsage, BU = GPUBufferUsage, SS = GPUShaderStage;

const mod = (code) => device.createShaderModule({ code });
const buf = (data, usage) => { const b = device.createBuffer({ size: (data.byteLength + 3) & ~3, usage: usage | BU.COPY_DST }); Q.writeBuffer(b, 0, data.buffer || data, data.byteOffset || 0, data.byteLength); return b; };
const tex = (w, h, format, usage, mips = 1, samples = 1) => device.createTexture({ size: [w, h], format, usage, mipLevelCount: mips, sampleCount: samples });
const RT = TU.RENDER_ATTACHMENT | TU.TEXTURE_BINDING;

// ---------------------------------------------------------------- static resources
const sRep = device.createSampler({ addressModeU: 'repeat', addressModeV: 'repeat', magFilter: 'linear', minFilter: 'linear', mipmapFilter: 'linear', maxAnisotropy: LV > 1 ? 1 : 8 });
const sClamp = device.createSampler({ magFilter: 'linear', minFilter: 'linear', mipmapFilter: 'linear' });
const sAniso = device.createSampler({ magFilter: 'linear', minFilter: 'linear', mipmapFilter: 'linear', maxAnisotropy: LV > 1 ? 1 : 8 });
const sCmp = device.createSampler({ compare: 'less-equal', magFilter: 'linear', minFilter: 'linear' });
const TM = log2(TS) + 1; // mip levels of the baked terrain textures
const tShadow = tex(SHADOW, SHADOW, DEPTH, RT), tDummy = tex(1, 1, DEPTH, RT);
const tWater = tex(WATER, WATER, HDR, RT, 5), tDetail = tex(1024, 1024, 'rgba8unorm', RT, 11);
const tH = tex(TS, TS, 'r16float', RT | TU.COPY_SRC, TM), tNrm = tex(TS, TS, 'rgba8unorm', RT, TM), tGeo = tex(1024, 1024, 'rgba8unorm', RT, 11);
const tSky = tex(SKYW, SKYH, HDR, RT), tMw = tex(MWX, MWY, 'rgba8unorm', RT);
// the town: its own shadow map, and its plan (what is built on, how far the nearest wall is, where the evidence ends)
const TMM = log2(TMAPN) + 1, tTownSh = tex(TSH, TSH, 'depth16unorm', RT), tTown = tex(TMAPN, TMAPN, 'rgba8unorm', RT | TU.COPY_DST, TMM), tTown2 = tex(TMAPN, TMAPN, 'rgba8unorm', RT | TU.COPY_DST, TMM);

// the per-frame block (struct G in shaders.js): one for the scene, one each for drawing the island's and the town's shadow map
const UB = new Float32Array(128), UBS = new Float32Array(128), UBT = new Float32Array(128);
const ubo = device.createBuffer({ size: 512, usage: BU.UNIFORM | BU.COPY_DST }), uboS = device.createBuffer({ size: 512, usage: BU.UNIFORM | BU.COPY_DST }), uboT = device.createBuffer({ size: 512, usage: BU.UNIFORM | BU.COPY_DST });
// the table of the town's buildings (struct TB): a row each, its layer, its turn in the wave, the first and last year it stands for;
// then the dig's own numbers (TBU[2048], the step of the excavation shown: work order 009) and each building's window in
// the dig's steps (two numbers a building from TBU[2052]). Only the dig's 16 bytes are written again when the dig moves.
const TBU = new Float32Array(2048 + 4 + 1024), uboTab = device.createBuffer({ size: TBU.byteLength, usage: BU.UNIFORM | BU.COPY_DST });
const WT = new Float32Array(4), uboW = device.createBuffer({ size: 16, usage: BU.UNIFORM | BU.COPY_DST });
const uboWaves = buf(WAVES, BU.UNIFORM);
// the plants' table (struct PL in shaders.js): eight kinds of ground, then six rows of four numbers a plant
const NR = PLANT.r.length, PLB = new Float32Array(32 + NR * 24), uboPl = device.createBuffer({ size: PLB.byteLength, usage: BU.UNIFORM | BU.COPY_DST });

const VF = SS.VERTEX | SS.FRAGMENT | SS.COMPUTE, T2 = { binding: 0, visibility: VF, texture: {} };
const bgl0 = device.createBindGroupLayout({ entries: [
  { binding: 0, visibility: VF, buffer: {} },
  { binding: 1, visibility: VF, sampler: {} }, { binding: 2, visibility: VF, sampler: {} }, { binding: 3, visibility: VF, sampler: { type: 'comparison' } },
  { binding: 4, visibility: VF, texture: { sampleType: 'depth' } },
  ...[5, 6, 7, 8, 9, 10].map((binding) => ({ ...T2, binding })),
  { binding: 11, visibility: VF, buffer: {} }, { binding: 12, visibility: VF, sampler: {} },
  { binding: 13, visibility: VF, texture: { sampleType: 'depth' } }, { ...T2, binding: 14 }, { ...T2, binding: 15 }, { binding: 16, visibility: VF, buffer: {} }, { binding: 17, visibility: VF, buffer: {} }, { ...T2, binding: 18 }] });
const mkBG0 = (u, sh, ts) => device.createBindGroup({ layout: bgl0, entries: [u, sRep, sClamp, sCmp, sh, tWater, tDetail, tH, tNrm, tGeo, tSky, uboWaves, sAniso, ts, tTown, tTown2, uboTab, uboPl, tMw]
  .map((r, binding) => ({ binding, resource: r.createView ? r.createView() : r.size ? { buffer: r } : r })) });
const bg0 = mkBG0(ubo, tShadow, tTownSh), bg0s = mkBG0(uboS, tDummy, tDummy), bg0t = mkBG0(uboT, tDummy, tDummy);
const pl0 = device.createPipelineLayout({ bindGroupLayouts: [bgl0] });

const bglBlit = device.createBindGroupLayout({ entries: [{ binding: 0, visibility: SS.FRAGMENT, texture: {} }, { binding: 1, visibility: SS.FRAGMENT, sampler: {} }] });
const plBlit = device.createPipelineLayout({ bindGroupLayouts: [bglBlit] });
const mBlit = mod(W_BLIT);
const blitPipe = (entry, format, add) => device.createRenderPipeline({ layout: plBlit, vertex: { module: mBlit, entryPoint: 'vs' },
  fragment: { module: mBlit, entryPoint: entry, targets: [{ format, blend: add ? { color: { srcFactor: 'one', dstFactor: 'one' }, alpha: { srcFactor: 'one', dstFactor: 'one' } } : undefined }] } });
const pMip8 = blitPipe('fsMip', 'rgba8unorm'), pMip16 = blitPipe('fsMip', HDR), pMipR = blitPipe('fsMip', 'r16float'), pDown0 = blitPipe('fsDown0', HDR), pDown = blitPipe('fsDown', HDR), pUp = blitPipe('fsUp', HDR, true);
const mipView = (t, m) => t.createView({ baseMipLevel: m, mipLevelCount: 1 });
const blitBG = (view) => device.createBindGroup({ layout: bglBlit, entries: [{ binding: 0, resource: view }, { binding: 1, resource: sClamp }] });
const colorAtt = (view, clear) => ({ view, loadOp: clear ? 'clear' : 'load', storeOp: 'store', clearValue: [0, 0, 0, 0] });
// a full-screen pass with its own bindings: res = what goes in bindings 0, 1, 2 ... (null leaves a binding out)
const fsPipe = (code, format) => { const m = mod(code); return device.createRenderPipeline({ layout: 'auto', vertex: { module: m, entryPoint: 'vs' }, fragment: { module: m, entryPoint: 'fs', targets: [{ format }] } }); };
const fsBG = (p, res) => device.createBindGroup({ layout: p.getBindGroupLayout(0), entries: res.map((r, binding) => r && { binding, resource: r.createView ? r.createView() : r.size ? { buffer: r } : r }).filter((e) => e) });
// one draw into every mip of a texture: level 0 with `p`, the rest by halving
const bake = (e, t, mips, p, bg, pm) => {
  for (let i = 0; i < mips; i++) {
    const r = e.beginRenderPass({ colorAttachments: [colorAtt(mipView(t, i), true)] });
    r.setPipeline(i ? pm : p); if (i || bg) r.setBindGroup(0, i ? blitBG(mipView(t, i - 1)) : bg); r.draw(3); r.end();
  }
};

const BLEND = { color: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha' }, alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha' } };
const ADD = { color: { srcFactor: 'one', dstFactor: 'one' }, alpha: { srcFactor: 'one', dstFactor: 'one' } };
const A = (shaderLocation, offset, format) => ({ shaderLocation, offset, format });
const vbGrid = { arrayStride: 4, attributes: [A(0, 0, 'sint16x2')] }, ibLevel = { arrayStride: 16, stepMode: 'instance', attributes: [A(1, 0, 'float32x4')] };
const vbTownL = { arrayStride: 32, attributes: [A(0, 0, 'float32x3'), A(1, 12, 'float32x2'), A(2, 20, 'snorm8x4'), A(3, 24, 'uint8x4'), A(4, 28, 'uint16x2')] };
const ibSpeck = { arrayStride: 16, stepMode: 'instance', attributes: [A(0, 0, 'float32x4')] };
const ibStar = { arrayStride: 32, stepMode: 'instance', attributes: [A(0, 0, 'float32x4'), A(1, 16, 'float32x4')] };
const scenePipe = (m, vsE, fsE, buffers, o = {}) => device.createRenderPipeline({ layout: o.layout || pl0,
  vertex: { module: m, entryPoint: vsE, buffers },
  fragment: { module: m, entryPoint: fsE, targets: [{ format: HDR, blend: o.blend }] },
  primitive: { topology: o.strip ? 'triangle-strip' : 'triangle-list', cullMode: o.cull || 'none' },
  depthStencil: { format: DEPTH, depthWriteEnabled: !o.blend && !o.back || !!o.dw, depthCompare: o.back ? 'always' : 'greater', depthBias: o.bias ? 40 : 0, depthBiasSlopeScale: o.bias ? 3 : 0 }, multisample: { count: AA } });

await say('Compiling shaders…', 0.08, 300);
const mTerr = mod(W_TERR), mSea = mod(W_SEA), mSky = mod(W_SKY), mTown = mod(W_TOWN);
const pTerrain = scenePipe(mTerr, 'vs', 'fs', [vbGrid, ibLevel], { cull: 'back' });
// The town has two pipelines, and its shadow two: an opaque one for when nothing is fading, and one that may discard
// for the frames of a fade (fsF, fsS). At rest the layers cost what the town cost before them.
const pTown = scenePipe(mTown, 'vs', 'fs', [vbTownL], { cull: 'back' }), pTownF = scenePipe(mTown, 'vs', 'fsF', [vbTownL], { cull: 'back' });
const townSh = (fragment) => device.createRenderPipeline({ layout: pl0, vertex: { module: mTown, entryPoint: 'vsS', buffers: [vbTownL] }, fragment, primitive: { cullMode: 'none' },
  depthStencil: { format: 'depth16unorm', depthWriteEnabled: true, depthCompare: 'less', depthBias: 3, depthBiasSlopeScale: 2.5 } });
const pTownSh = townSh(), pTownShF = townSh({ module: mTown, entryPoint: 'fsS', targets: [] });
const pSea = scenePipe(mSea, 'vs', 'fs', [vbGrid, ibLevel], { blend: BLEND, dw: 1 });
// The sky is drawn first, behind everything, and takes no part in the depth test. (It used to be drawn last, at the far
// edge of depth: 1e-7 against a cleared 0. That was changed on a wrong guess at why an iPad's sky was black; the cause was
// ZFAR's, in shaders.js. It is kept because this order is the one seen to work on an iPad and an iPhone.)
const pSky = scenePipe(mSky, 'vs', 'fs', [], { back: true });
const pSpeck = scenePipe(mSky, 'vsP', 'fsP', [ibSpeck], { strip: true, blend: ADD });
// the stars and the planets: points of light added to the sky, drawn straight after it and before the land, which hides them
const ibLine = { arrayStride: 24, stepMode: 'instance', attributes: [A(0, 0, 'float32x3'), A(1, 12, 'float32x3')] };
const pHomer = scenePipe(mSky, 'vsH', 'fsH', [ibLine], { strip: true, blend: ADD, back: true });
const pStar = scenePipe(mSky, 'vsS', 'fsS', [ibStar], { strip: true, blend: ADD, back: true });
const pShadow = device.createRenderPipeline({ layout: pl0, vertex: { module: mTerr, entryPoint: 'vsS' }, primitive: { cullMode: 'none' },
  depthStencil: { format: DEPTH, depthWriteEnabled: true, depthCompare: 'less', depthBias: 2, depthBiasSlopeScale: 2 } });
// The plants: one pass that places them, and five lists it fills (three sizes of crown, two of tuft), each drawn from
// the count the GPU kept itself. IND0 is the five draws with nothing in them, written afresh before every frame.
// Like the town, each list has an opaque pipeline for when nothing is fading and one that may discard for a fade.
const IND0 = new Uint32Array(28); PVERT.forEach((v, i) => { IND0[i * 4] = v; }); IND0[20] = IND0[24] = 6;
const indPl = device.createBuffer({ size: 112, usage: BU.STORAGE | BU.INDIRECT | BU.COPY_DST | BU.COPY_SRC }), instPl = device.createBuffer({ size: (PBASE[4] + PCAP[4]) * 32, usage: BU.STORAGE | BU.COPY_SRC });
const bglPC = device.createBindGroupLayout({ entries: [0, 1].map((binding) => ({ binding, visibility: SS.COMPUTE, buffer: { type: 'storage' } })) });
const bglPI = device.createBindGroupLayout({ entries: [{ binding: 0, visibility: SS.VERTEX, buffer: { type: 'read-only-storage' } }] });
const bgPC = device.createBindGroup({ layout: bglPC, entries: [indPl, instPl].map((buffer, binding) => ({ binding, resource: { buffer } })) });
const bgPI = PCAP.map((n, i) => device.createBindGroup({ layout: bglPI, entries: [{ binding: 0, resource: { buffer: instPl, offset: PBASE[i] * 32, size: n * 32 } }] }));
const mPlace = mod(W_PLACE), plPC = device.createPipelineLayout({ bindGroupLayouts: [bgl0, bglPC] }), pPlace = device.createComputePipeline({ layout: plPC, compute: { module: mPlace, entryPoint: 'place' } }), pAfter = device.createComputePipeline({ layout: plPC, compute: { module: mPlace, entryPoint: 'after' } });
const mPlant = mod(W_PLANT), plPl = device.createPipelineLayout({ bindGroupLayouts: [bgl0, bglPI] });
const plantPipes = (f) => ['vA', 'vB', 'vC', 'vD', 'vE'].map((v, i) => scenePipe(mPlant, v, f, [], { layout: plPl, cull: i < 3 ? 'back' : 'none' }));
const pPl = plantPipes('fs'), pPlF = plantPipes('fsF'); pPl[0] = plantPipes('fsK')[0]; pPl[1] = scenePipe(mPlant, 'vB', 'fsK', [], { layout: plPl, cull: 'back' });
// (the crowns' shadows darken what is already drawn: nothing is added, and the depth is left as it is)
const pPlS = scenePipe(mPlant, 'vS', 'fsS', [], { layout: plPl, blend: { color: { srcFactor: 'zero', dstFactor: 'one-minus-src-alpha' }, alpha: { srcFactor: 'zero', dstFactor: 'one' } }, bias: 1 });

const pWater = fsPipe(W_WATER, HDR), bgWater = fsBG(pWater, [uboW]);
const waterViews = [0, 1, 2, 3, 4].map((m) => mipView(tWater, m)), waterBG = waterViews.map((v) => blitBG(v)), waterPass = waterViews.map((v) => ({ colorAttachments: [colorAtt(v, true)] }));
const pSkyLut = fsPipe(W_SKYLUT, HDR), bgSkyLut = fsBG(pSkyLut, [ubo]), passSky = { colorAttachments: [colorAtt(tSky.createView(), true)] };
const pRays = fsPipe(W_RAYS, HDR), pRB = fsPipe(W_RBLUR, HDR), pPost = fsPipe(W_POST, FMT);
const passShadow = { colorAttachments: [], depthStencilAttachment: { view: tShadow.createView(), depthClearValue: 1, depthLoadOp: 'clear', depthStoreOp: 'store' } };
const passTownSh = { colorAttachments: [], depthStencilAttachment: { view: tTownSh.createView(), depthClearValue: 1, depthLoadOp: 'clear', depthStoreOp: 'store' } };

// ---------------------------------------------------------------- the island: read the data, bake it into textures
await say('Reading the island…', 0.3, 700);
// marks a load in progress (quality.js); leaving the page before it ends is not a crash
if (!MS) keep('abyssalLoad', 1); // (a page opened to measure leaves no mark: were it to crash, the next ordinary visit is as it was)
addEventListener('pagehide', () => keep('abyssalLoad', ''));
const HN = 2048, HG = new Float32Array(HN * HN), HP = []; // heights on the CPU, for the camera: a 12.5 m grid, and its maxima at 200 m, 400 m ...
{
  const D = decodeTerrain(Uint8Array.from(atob(TERRAIN), (c) => c.charCodeAt(0))), n = D.N;
  const tC = tex(n, n, 'r32float', TU.TEXTURE_BINDING | TU.COPY_DST), tK = tex(n, n, 'r8uint', TU.TEXTURE_BINDING | TU.COPY_DST);
  Q.writeTexture({ texture: tC }, Float32Array.from(D.q, (v) => v * 0.25), { bytesPerRow: n * 4 }, [n, n]);
  Q.writeTexture({ texture: tK }, D.rock, { bytesPerRow: n }, [n, n]);
  await say('Raising the land…', 0.75, 1500);
  const pH = fsPipe(W_BAKEH, 'r16float'), pN = fsPipe(W_BAKEN, 'rgba8unorm'), pG = fsPipe(W_BAKEG, 'rgba8unorm'), pD = fsPipe(W_DETAIL, 'rgba8unorm');
  const m = log2(TS / HN), br = device.createBuffer({ size: HN * HN * 2, usage: BU.MAP_READ | BU.COPY_DST });
  const e = device.createCommandEncoder();
  bake(e, tDetail, 11, pD, null, pMip8);
  bake(e, tMw, 1, fsPipe(W_MILKY, 'rgba8unorm'));
  bake(e, tH, TM, pH, fsBG(pH, [tC, tK]), pMipR);
  bake(e, tNrm, TM, pN, fsBG(pN, [null, tK, tH, sClamp]), pMip8);
  bake(e, tGeo, 11, pG, fsBG(pG, [null, tK]), pMip8);
  e.copyTextureToBuffer({ texture: tH, mipLevel: m }, { buffer: br, bytesPerRow: HN * 2 }, [HN, HN]);
  Q.submit([e.finish()]);
  await br.mapAsync(GPUMapMode.READ);
  const h = new Uint16Array(br.getMappedRange());
  for (let i = 0; i < h.length; i++) { const v = h[i], x = (v >> 10) & 31, f = x ? (1 + (v & 1023) / 1024) * 2 ** (x - 15) : (v & 1023) * 2 ** -24; HG[i] = v & 32768 ? -f : f; }
  br.unmap(); br.destroy(); tC.destroy(); tK.destroy();
  for (let w = 128, src = HG, sw = HN; w >= 1; sw = w, w >>= 1) {
    const d = new Float32Array(w * w).fill(-1e9), k = sw / w;
    for (let j = 0; j < sw; j++) for (let i = 0; i < sw; i++) { const o = ((j / k) | 0) * w + ((i / k) | 0); if (src[j * sw + i] > d[o]) d[o] = src[j * sw + i]; }
    HP.push(d); src = d;
  }
}
// ground height at (x, z) (per frame: no allocations)
function hAt(x, z) {
  let u = (x / DOM + 0.5) * HN - 0.5, v = (z / DOM + 0.5) * HN - 0.5;
  u = u < 0 ? 0 : u > HN - 1.001 ? HN - 1.001 : u; v = v < 0 ? 0 : v > HN - 1.001 ? HN - 1.001 : v;
  const i = u | 0, j = v | 0, k = j * HN + i, a = HG[k], b = HG[k + HN];
  u -= i; v -= j;
  return (a + (HG[k + 1] - a) * u) * (1 - v) + (b + (HG[k + HN + 1] - b) * u) * v;
}
// the highest ground within about r metres of (x, z)
function hMax(x, z, r) {
  let l = Math.ceil(log2(r / 200)); l = l < 0 ? 0 : l > 7 ? 7 : l;
  const w = 128 >> l, d = HP[l], ci = floor((x / DOM + 0.5) * w), cj = floor((z / DOM + 0.5) * w); let m = -1e9;
  for (let j = cj - 1; j <= cj + 1; j++) for (let i = ci - 1; i <= ci + 1; i++) { const v = d[(j < 0 ? 0 : j >= w ? w - 1 : j) * w + (i < 0 ? 0 : i >= w ? w - 1 : i)]; if (v > m) m = v; }
  return m;
}

// ---------------------------------------------------------------- the town: its houses, its plan, and what stands where
await say('Building the town…', 0.9, 500);
const TB = buildTown(hAt), vbTown = buf(TB.v, BU.VERTEX), ibTown = buf(TB.ix, BU.INDEX), nTown = TB.ix.length, TGRID = TB.grid, TROW = TB.rows, NTB = TROW.length / 4;
{
  const e = device.createCommandEncoder();
  for (const [t, m] of [[tTown, TB.map], [tTown2, TB.map2]]) {
    Q.writeTexture({ texture: t }, m, { bytesPerRow: TMAPN * 4 }, [TMAPN, TMAPN]);
    for (let i = 1; i < TMM; i++) { const r = e.beginRenderPass({ colorAttachments: [colorAtt(mipView(t, i), true)] }); r.setPipeline(pMip8); r.setBindGroup(0, blitBG(mipView(t, i - 1))); r.draw(3); r.end(); }
  }
  Q.submit([e.finish()]);
  // nothing in the town is dated in the world's own years (D34): every row stands for the whole span of years. What was found
  // has a window in the steps of the dig, and the dig starts at today, when everything that was dug is shown
  for (let i = 0; i < NTB; i++) { TBU[i * 4] = TROW[i * 4]; TBU[i * 4 + 1] = TROW[i * 4 + 1]; TBU[i * 4 + 2] = 9999; TBU[2052 + i * 2] = TB.wins[i * 2]; TBU[2053 + i * 2] = TB.wins[i * 2 + 1]; }
  TBU[2048] = TOWND.years.length + 2;
  Q.writeBuffer(uboTab, 0, TBU);
}
// ---------------------------------------------------------------- the layers, the year and the day (docs/layers/README.md)
// The three numbers every thing is shown by: the layer (0 Found, 1 Inferred, 2 Imagined), the year BCE and the day of the
// year, counted from the spring equinox. Each glides to the value it was set to; nothing is rebuilt and nothing waits.
// The choices put to Chad (docs/layers/README.md, "The choices"), as built: TONE and TONEB, the plain tones of the land
// (with the sea floor) and of buildings, where a colour has no source; CROSS, the seconds the wave takes to cross the
// town; LIFT, 1 if a viewer standing where a house appears is lifted to its roof, 0 if the house is not solid for them
// until they have walked out of it.
let TONE = [0.2, 0.193, 0.176], TONEB = [0.33, 0.32, 0.295], CROSS = 3, LIFT = 1, layTo = 1, yearTo = 1628, dayTo = DAY0, fading = 0, ghost = 0;
const WAVE = 3, SHOWN = new Float32Array(NTB), LAY = 25, YEAR = 26, DAY = 27;
// The dig (work order 009, D44, D49): a fourth number, the step of the excavation the Found layer shows. 0 is before the
// first year, 1 ... DND - 1 the years (TOWND.years), DND what has no year, DTODAY today (everything that was dug). It glides
// like the others, at digRate steps a second. The two choices put to Chad (O33; docs/layers/README.md), as built: PLAYS,
// when the dig plays by itself ('every' time Found is chosen, the 'first' time in a visit, or only by the 'control'); PLAY,
// the seconds a play takes from before the first year to what has no year.
// The dig moves only in the Found layer, and a play only in front of the viewer (the review of work order 009): a step or
// a play asked for while another layer is shown, and a play asked for behind the menu, wait in digWait (-1 nothing, -2 a
// play, 0 ... DTODAY a step) until the layer has reached Found and, for a play, the menu is closed. frame() starts it.
let PLAYS = TOWND.plays, PLAY = TOWND.play, digTo = TOWND.years.length + 2, digRate = 1, playing = 0, played = 0, digWait = -1;
const DIG = 28, DHOLD = 29, DND = TOWND.years.length + 1, DTODAY = DND + 1;
// how far each building is shown, 0 to 1: the same sum as vis() in the shaders, worked out again only when a number has moved
function showAll() {
  const l = F[LAY], y = F[YEAR], g = F[DIG]; fading = l !== round(l) ? 1 : 0;
  for (let i = 1; i < NTB; i++) {
    let s = (l - TBU[i * 4] + 1) * (1 + WAVE) - TBU[i * 4 + 1] * WAVE, a = (TBU[i * 4 + 2] - y) / 3 + 1, b = (y - TBU[i * 4 + 3]) / 3 + 1;
    const w0 = TBU[2052 + i * 2], w1 = TBU[2053 + i * 2], c = w1 > 0 ? (g - w0) / (w1 - w0) : 1; // (the dig: visW in the shaders)
    s = (s < 0 ? 0 : s > 1 ? 1 : s) * (a < 0 ? 0 : a > 1 ? 1 : a) * (b < 0 ? 0 : b > 1 ? 1 : b) * (c < 0 ? 0 : c > 1 ? 1 : c);
    SHOWN[i] = s; if (s > 0 && s < 1) fading = 1;
  }
}
// Collision follows what is shown. The top of whatever is built at (x, z), or far below the ground where nothing is: a
// hidden building is not there, and one that is part shown stands part of its height, so a viewer on its roof is let
// down as it goes and lifted as it comes (or, with LIFT 0, is left inside it: ghost is the building they are in).
// The top of building id at (x, z): its parapet, or the top of the room that stands on its roof there (the West House's).
function topAt(id, x, z) {
  for (let k = 0; k < TB.rooms.length; k++) {
    const r = TB.rooms[k]; if (r[0] !== id) continue; let inn = true, s = 0;
    for (let i = 1; i < 9; i += 2) { const j = i === 7 ? 1 : i + 2, c = (r[j] - r[i]) * (z - r[i + 1]) - (r[j + 1] - r[i + 1]) * (x - r[i]); if (s === 0) s = c; else if (c * s < 0) inn = false; }
    if (inn) return r[9];
  }
  return TROW[id * 4 + 3];
}
function tAt(x, z) {
  const i = floor((x - TGX) / TCELL), j = floor((z - TGZ) / TCELL); if (i < 0 || j < 0 || i >= TGW || j >= TGH) return -1e9;
  const id = TGRID[j * TGW + i], s = SHOWN[id], o = id * 4;
  return !id || s <= 0 || id === ghost ? -1e9 : s >= 1 ? topAt(id, x, z) : LIFT || layTo < F[LAY] || digTo < F[DIG] ? TROW[o + 2] + (topAt(id, x, z) - TROW[o + 2]) * s : -1e9;
}
function sAt(x, z) { const h = hAt(x, z), t = tAt(x, z); return t > h ? t : h; }
// the same two, for a body 40 cm across (the narrowest street on the plan is about a metre between its walls)
function wallAt(x, z) { return max(tAt(x, z), tAt(x - 0.2, z), tAt(x + 0.2, z), tAt(x, z - 0.2), tAt(x, z + 0.2)); }
function solid(x, z) { return max(sAt(x, z), sAt(x - 0.2, z), sAt(x + 0.2, z), sAt(x, z - 0.2), sAt(x, z + 0.2)); }

// ---------------------------------------------------------------- meshes
const GM = gridMesh(), vbMesh = buf(GM.v, BU.VERTEX), ibMesh = buf(GM.idx, BU.INDEX);
const LT = new Float32Array(64), LS = new Float32Array(64), ibTerr = buf(LT, BU.VERTEX), ibSea = buf(LS, BU.VERTEX); // one [x, z, cell, level] per ring
let ibShadowGrid;
{
  const n = SG + 1, ix = new Uint32Array(SG * SG * 6);
  for (let j = 0, k = 0; j < SG; j++) for (let i = 0; i < SG; i++) { const a = j * n + i; ix[k++] = a; ix[k++] = a + n; ix[k++] = a + 1; ix[k++] = a + 1; ix[k++] = a + n; ix[k++] = a + n + 1; }
  ibShadowGrid = buf(ix, BU.INDEX);
}
const NSPECK = 6000 >> LV, ibSpecks = buf(Float32Array.from({ length: NSPECK * 4 }, rnd), BU.VERTEX);
// The stars' own buffer: eight numbers each (sky.js, skyStars), the five planets first. It is filled again only when the
// instant has moved by a season, which a star's own motion needs; the planets' five are written whenever the sky moves.
const SKI = new Float32Array((5 + STARS.n) * 8), ibStars = buf(SKI, BU.VERTEX); let nStar = 0, starJd = -1e9, starOn = 0;
// Homer's lines (work order 012, D104; SKYK in known-data.js): off at every visit. Each line between two stars, stopping short of
// both, is cut into HCUT pieces, and each ring into HRING, so that a line follows the sky and is not lost whole when one end is behind the
// viewer. Six numbers a piece: its two ends in the stars' own frame. Filled again whenever the stars' places are.
const HLI = [], HRI = [], HCUT = 8, HRING = 56, HGAP = 0.012; let homer = 0;
for (const k in SKYK.things) { const t = SKYK.things[k]; if (t.l) for (const [a, b] of t.l) HLI.push(a, b); if (t.r) HRI.push(t.r); }
const NH = HLI.length / 2 * HCUT + HRI.length * HRING, HV = new Float32Array(NH * 6), ibHomer = buf(HV, BU.VERTEX), HC = new Float64Array(3);
const ringAt = (r) => { if (r.length === 2) { const o = (5 + r[0]) * 8; HC[0] = SKI[o]; HC[1] = SKI[o + 1]; HC[2] = SKI[o + 2]; } else { const a = r[0] * PI / 180, d = r[1] * PI / 180; HC[0] = cos(d) * cos(a); HC[1] = cos(d) * sin(a); HC[2] = sin(d); } }; // the middle of a ring: a star, or a place (degrees)
const homerPt = (o, x, y, z) => { const l = hypot(x, y, z); HV[o] = x / l; HV[o + 1] = y / l; HV[o + 2] = z / l; };
function homerSet() {
  let o = 0;
  for (let i = 0; i < HLI.length; i += 2) {
    const a = (5 + HLI[i]) * 8, b = (5 + HLI[i + 1]) * 8, dx = SKI[b] - SKI[a], dy = SKI[b + 1] - SKI[a + 1], dz = SKI[b + 2] - SKI[a + 2], g = min(HGAP / hypot(dx, dy, dz), 0.25);
    for (let k = 0; k < HCUT; k++, o += 6) for (let e = 0; e < 2; e++) { const t = g + (1 - 2 * g) * (k + e) / HCUT; homerPt(o + e * 3, SKI[a] + dx * t, SKI[a + 1] + dy * t, SKI[a + 2] + dz * t); }
  }
  for (let i = 0; i < HRI.length; i++) {
    const r = HRI[i], q = Math.tan(r[r.length - 1] * PI / 180); ringAt(r); const x = HC[0], y = HC[1], z = HC[2], l = hypot(x, y), ex = -y / l, ey = x / l, nx = -z * ey, ny = z * ex, nz = l;
    for (let k = 0; k < HRING; k++, o += 6) for (let e = 0; e < 2; e++) { const t = TAU * (k + e) / HRING, c = cos(t) * q, s = sin(t) * q; homerPt(o + e * 3, x + ex * c + nx * s, y + ey * c + ny * s, z + nz * s); }
  }
  Q.writeBuffer(ibHomer, 0, HV);
}

// ---------------------------------------------------------------- camera state, viewpoints, the scripted path
// per-frame float state lives in one preallocated array, so the frame loop allocates no heap numbers
const F = new Float64Array(40), P6 = new Float64Array(6), V3 = new Float64Array(3);
const CX = 0, CY = 1, CZ = 2, YAW = 3, PIT = 4, FX = 5, FY = 6, FZ = 7, RX = 8, RZ = 9, UX = 10, UY = 11, UZ = 12, VX = 13, VY = 14, VZ = 15, TIME = 16, FLT = 17, LAST = 18, GPU = 19, HUDT = 20, SPL = 21, HOUR = 22, HSEA = 23, FEET = 24;
F[LAY] = layTo; F[YEAR] = yearTo; F[DAY] = dayTo; F[DIG] = digTo; showAll();
// a height given above the ground (or the sea), or a depth below the surface, as an absolute height
const lift = (p) => { p[1] = p[1] < 0 ? p[1] : max(hAt(p[0], p[2]), 0) + p[1]; };
for (const p of POSES) lift(p);
lift(START);
// The viewer swims, flies or walks (D12). walk: on foot, with FEET the height of the ground underfoot. Eye height and pace
// are liberties (A-L9): TOWNR.eye is the one figure a source gives, an architect's reading of one room's paintings (T2#35, grade B).
let walk = 0, show = 0; // show: the edge of the excavated walls is drawn
// aim the camera from P6 = position + look-at point
function aim() {
  const dx = P6[3] - P6[0], dy = P6[4] - P6[1], dz = P6[5] - P6[2];
  F[CX] = P6[0]; F[CY] = P6[1]; F[CZ] = P6[2];
  F[YAW] = atan2(dx, -dz); F[PIT] = atan2(dy, sqrt(dx * dx + dz * dz));
}
const lookAt = (x, y, z, tx, ty, tz, onFoot) => { P6[0] = x; P6[1] = y; P6[2] = z; P6[3] = tx; P6[4] = ty; P6[5] = tz; aim(); F[VX] = F[VY] = F[VZ] = 0; walk = onFoot | 0; F[FEET] = y - TOWNR.eye; };
// A two-minute camera path (position + look-at, Catmull-Rom) for dev.js: in from the sea to the town, over its roofs and
// along its streets from above, round it, then up over the island, down into the bay, to Profitis Ilias and under the sea.
const FLY = new Float32Array([
  -40, 2.6, 6900, -135, 30, 5937,
  -70, 8, 6420, -135, 28, 5937,
  -105, 22, 6090, -138, 24, 5930,
  -128, 20, 6000, -140, 24, 5900,
  -146, 15, 5962, -146, 22, 5890,
  -148, 13, 5930, -135, 22, 5870,
  -128, 16, 5905, -110, 20, 5840,
  -112, 18, 5872, -60, 22, 5760,
  -70, 22, 5800, 40, 26, 5640,
  10, 28, 5690, 60, 24, 5560,
  60, 34, 5580, -60, 22, 5700,
  20, 45, 5490, -120, 14, 5940,
  -150, 60, 5560, -110, 14, 5930,
  -330, 120, 5760, -130, 20, 5900,
  -250, 30, 2400, -900, 200, -1500,
  -250, 6, 1345, -1250, 40, -2500,
  900, 20, 300, -700, 160, -2600,
  1250, 1.5, -450, -900, 150, -2700,
  900, 500, -5000, -1200, 0, -2000,
  -6000, 6000, -3000, 0, 0, 0,
  300, 9200, 13800, -300, 0, -200,
  4000, 3000, 9000, 4500, 400, 4500,
  5270, 3, 4050, -900, 100, -1600,
  1800, 60, 6100, 400, 0, 6300,
  250, -7, 6560, -135, -1, 6200,
]);
for (let i = 0; i < FLY.length; i += 6) FLY[i + 1] = FLY[i + 1] < 0 ? FLY[i + 1] : max(hAt(FLY[i], FLY[i + 2]), 0) + FLY[i + 1];
const FLYN = FLY.length / 6, FLYT = 120, LUTN = 1024, flyLUT = new Float32Array(LUTN + 1);
// camera spline (Catmull-Rom over position + look-at) at parameter F[SPL]
function flyRaw() {
  const s = F[SPL]; let i = floor(s) | 0; if (i > FLYN - 2) i = FLYN - 2;
  const u = s - i, i0 = (i > 0 ? i - 1 : 0) * 6, i1 = i * 6, i2 = (i + 1) * 6, i3 = (i + 2 < FLYN ? i + 2 : FLYN - 1) * 6;
  for (let o = 0; o < 6; o++) {
    const a = FLY[i0 + o], b = FLY[i1 + o], c = FLY[i2 + o], d = FLY[i3 + o];
    P6[o] = 0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
  }
  aim();
}
{ // time table: flyLUT[k] = spline parameter at fraction k/LUTN of the flight. It keeps the free camera's rule: slow when low, fast when
  // high, so that the flight crosses the island quickly, and it goes three times slower again over the town
  const M = 4096, len = new Float32Array(M + 1); let px = 0, py = 0, pz = 0;
  for (let k = 0; k <= M; k++) { F[SPL] = k / M * (FLYN - 1); flyRaw(); if (k) len[k] = len[k - 1] + hypot(F[CX] - px, F[CY] - py, F[CZ] - pz) / (7 + min(max(F[CY] - max(hAt(F[CX], F[CZ]), 0), 0) * 0.45, 500)) * (abs(F[CX] - TNX) < TNS / 2 && abs(F[CZ] - TNZ) < TNS / 2 ? 3 : 1); px = F[CX]; py = F[CY]; pz = F[CZ]; }
  for (let k = 0, j = 0; k <= LUTN; k++) { const d = k / LUTN * len[M]; while (j < M - 1 && len[j + 1] < d) j++; flyLUT[k] = (j + (d - len[j]) / max(len[j + 1] - len[j], 1e-6)) / M * (FLYN - 1); }
}
// camera on the scripted path at time F[FLT] (kept off the ground: the spline cuts corners)
function flyAt() {
  let s = F[FLT] / FLYT; s = s < 0 ? 0 : s > 1 ? 1 : s; s = s * s * (3 - 2 * s) * 0.25 + s * 0.75;
  s *= LUTN; let k = floor(s) | 0; if (k > LUTN - 1) k = LUTN - 1;
  F[SPL] = flyLUT[k] + (flyLUT[k + 1] - flyLUT[k]) * (s - k); flyRaw();
  F[CY] = max(F[CY], solid(F[CX], F[CZ]) + 1);
}

// ---------------------------------------------------------------- the sun, the time of day and the day of the year
// The hour moves towards hourTo (always forwards, as the sun does), and the day towards dayTo (the short way round the
// year). While either moves, and whenever the sun has moved since the shadow map was drawn, the map is drawn again from
// the new direction. The sun, the moon, the planets and the stars follow the date, the hour and the year (sky.js); the
// ground and the plants follow the date (plantsAt, season). The wind, the haze and the sea do not.
let hourTo = hourOf(2, dayTo, yearTo), tIdx = 2, named = 1, shSky = 0, moonK = -1, shadowAt = -1, shDay = -1, shLay = -1, shYear = 0, shDig = -1, expo = 1, wet = 0; // wet: 0 in the air to 1 under water, following the camera with a short delay, as eyes do
F[HOUR] = hourTo;
const STAR_M = 6.5, STAR_D = 0.03, MILKY = 0.07, MOONL = 6;
// How many times as wide as life the moon and the sun are drawn (D102; liberty S-L13): 1, 2 or 4, kept between visits.
// The page opens at 4: the view takes in about 100 degrees, so at their true size they are a few pixels wide.
const SIZES = [1, 2, 4];
let discs = 4; try { if (SIZES.includes(+localStorage.theraDiscs)) discs = +localStorage.theraDiscs; } catch {}
// the planets' colours, chosen by eye (liberty S-L7): Mercury, Venus, Mars, Jupiter, Saturn; red, green, blue with green at 1
const PLANETS = [1.08, 1, 0.86, 1.02, 1, 0.94, 1.45, 1, 0.55, 1.08, 1, 0.84, 1.14, 1, 0.74];
const MOONS = ['new moon', 'waxing crescent', 'first quarter', 'waxing gibbous', 'full moon', 'waning gibbous', 'last quarter', 'waning crescent'];
const moonNow = () => (round(SK.ph * 4 / PI) % 8) * 100 + round(SK.age), moonSay = (k) => MOONS[floor(k / 100)] + ', ' + k % 100 + (k % 100 === 1 ? ' day old' : ' days old');
function setSun() {
  skySet(F[YEAR], F[DAY], F[HOUR]);
  const el = SKALT[0], S = SKS, deg = el * 180 / PI, nt = sstep(-3, -11, deg);
  // exposure: steady by day, opening up through dusk to a night lit only by stars (far brighter than the eye would see it)
  expo = 0.42 * exp(2.9 * sstep(9, -5, deg) + 2 * sstep(-3, -12, deg));
  UB[48] = SKW[0]; UB[49] = SKW[1]; UB[50] = SKW[2]; UB[51] = windAt(F[HOUR]);
  // the sky's own numbers (struct G, s0 to ep): the turn from the stars' frame to the world's; the moon's direction and
  // the half-width of its disc as drawn; its colour through the air (it is sunlit rock: a fifth of the sunlight, reddened
  // and dimmed near the horizon as the sun is; by night it is drawn as if the exposure stopped opening at MOONL over its
  // size, so that a large disc shows its face and a small one still outshines the stars: liberty S-L5; and, like the sun's below,
  // it is the light of a moon no lower than the horizon, which is what hides it as it sets) and its lit share; the way from the moon to the sun, which gives its phase;
  // and the pole of the ecliptic, which turns its face the right way up
  for (let i = 0; i < 3; i++) { UB[96 + i * 4] = S[i * 3]; UB[97 + i * 4] = S[i * 3 + 1]; UB[98 + i * 4] = S[i * 3 + 2]; UB[120 + i] = S[i * 3] * SKE[0] + S[i * 3 + 1] * SKE[1] + S[i * 3 + 2] * SKE[2]; }
  UB[108] = SKW[3]; UB[109] = SKW[4]; UB[110] = SKW[5]; UB[111] = discs * 1737.4 / (SKD[1] * SK_AU);
  sunLight(max(SKALT[1], 0), V3); { const k = 0.2 * min(1, MOONL / discs / expo); UB[112] = V3[0] * k; UB[113] = V3[1] * k; UB[114] = V3[2] * k; } UB[115] = SK.lit;
  // the sun's disc (x1): its half-width, by the same choice, and its light: the light of a sun standing no lower than the
  // horizon, because the sea and the land are what hide it as it sets, not a fade
  sunLight(max(el, 0), V3); UB[124] = discs * 695700 / (SKD[0] * SK_AU); for (let i = 0; i < 3; i++) UB[125 + i] = V3[i] * 45;
  // the Date row's moon: its phase and its age in whole days, in the interface's own words (docs/WORLD_CLOCK.md §6 allows
  // the season and the moon's phase and no more). Written when a glide has ended, and only when it has changed.
  if (F[HOUR] === hourTo && F[DAY] === dayTo && F[YEAR] === yearTo) { const k = moonNow(); if (k !== moonK) { moonK = k; $('zm').textContent = 'Moon: ' + moonSay(k); } }
  { const x = SKW[0] * SKD[0] - SKW[3] * SKD[1], y = SKW[1] * SKD[0] - SKW[4] * SKD[1], z = SKW[2] * SKD[0] - SKW[5] * SKD[1], l = hypot(x, y, z); UB[116] = x / l; UB[117] = y / l; UB[118] = z / l; }
  sunLight(el, V3); UB[60] = V3[0]; UB[61] = V3[1]; UB[62] = V3[2];
  UB[63] = nt;
  // The stars' light. A star of magnitude STAR_M shows at STAR_D on the screen's scale at full night, and every other in
  // proportion to its catalogued light. This page's day is not as much brighter than its night as the real one is, so
  // the stars are also faded out by hand as the sun comes up to the horizon (liberty S-L8); the Milky Way sooner.
  if (abs(SK.jd - starJd) > 90) { starJd = SK.jd; nStar = skyStars(SK.jd, SKI, 40, STARS.lim); Q.writeBuffer(ibStars, 160, SKI, 40, nStar * 8); homerSet(); }
  // the planets: where the model puts them (already lifted by the air), as bright as Mallama and Hilton's formulas make them (sky.js)
  for (let b = 2; b < 7; b++) { const o = (b - 2) * 8; SKI[o] = SKW[b * 3]; SKI[o + 1] = SKW[b * 3 + 1]; SKI[o + 2] = SKW[b * 3 + 2]; SKI[o + 3] = 10 ** (-0.4 * SKMAG[b]); SKI[o + 4] = PLANETS[o / 8 * 3]; SKI[o + 5] = PLANETS[o / 8 * 3 + 1]; SKI[o + 6] = PLANETS[o / 8 * 3 + 2]; SKI[o + 7] = -b / 8; }
  Q.writeBuffer(ibStars, 0, SKI, 0, 40);
  starOn = sstep(1, -9, deg) ** 2;
  UB[99] = STAR_D / 56.4 * 10 ** (0.4 * STAR_M) * starOn; UB[103] = expo; UB[107] = MILKY / 56.4 * sstep(-6, -15, deg);
  // the shadow map looks along the sun's rays at the whole island (a sun under the horizon lights nothing)
  let lx = UB[48], ly = max(UB[49], 0.03), lz = UB[50]; const ll = hypot(lx, ly, lz); lx /= ll; ly /= ll; lz /= ll;
  const rl = hypot(ly, lx), rx = ly / rl, ry = -lx / rl, ux = -lz * ry, uy = lz * rx, uz = lx * ry - ly * rx, R = 18200, D = 19000, m = UBS;
  m[0] = rx / R; m[4] = ry / R; m[8] = 0; m[12] = 0;
  m[1] = ux / R; m[5] = uy / R; m[9] = uz / R; m[13] = 0;
  m[2] = -lx / (2 * D); m[6] = -ly / (2 * D); m[10] = -lz / (2 * D); m[14] = 0.5;
  m[3] = 0; m[7] = 0; m[11] = 0; m[15] = 1;
  for (let i = 0; i < 16; i++) UB[16 + i] = m[i];
  // the town's own map looks the same way, at a box just large enough to hold the town from that side
  let r0 = 1e9, r1 = -1e9, u0 = 1e9, u1 = -1e9, d0 = 1e9, d1 = -1e9; const t = UBT, hs = TNS / 2 - 45;
  for (let i = 0; i < 8; i++) {
    const x = TNX + (i & 1 ? hs : -hs), y = i & 2 ? 70 : 8, z = TNZ + (i & 4 ? hs : -hs), a = rx * x + ry * y, b = ux * x + uy * y + uz * z, c = -(lx * x + ly * y + lz * z);
    r0 = min(r0, a); r1 = max(r1, a); u0 = min(u0, b); u1 = max(u1, b); d0 = min(d0, c); d1 = max(d1, c);
  }
  const sr = 2 / (r1 - r0), su = 2 / (u1 - u0), sd = 1 / (d1 - d0);
  t[0] = rx * sr; t[4] = ry * sr; t[8] = 0; t[12] = -(r0 + r1) / (r1 - r0);
  t[1] = ux * su; t[5] = uy * su; t[9] = uz * su; t[13] = -(u0 + u1) / (u1 - u0);
  t[2] = -lx * sd; t[6] = -ly * sd; t[10] = -lz * sd; t[14] = -d0 * sd;
  t[3] = 0; t[7] = 0; t[11] = 0; t[15] = 1;
  for (let i = 0; i < 16; i++) UB[64 + i] = t[i];
}
setSun();

// ---------------------------------------------------------------- render targets (rebuilt on resize)
// The scene is drawn at `pix` pixels and scaled up to the window. frame() tunes it for 60 fps; it starts where the last
// visit left it.
const PIXMAX = 2560 * 1440, PIXMIN = mob ? 25e4 : 5e5;
let W = 0, H = 0, DW = 0, DH = 0, pix = +SV[1] || (LV > 1 ? 41e4 : mob ? 1280 * 720 : PIXMAX), dynN = 0, dynT = 0, dynG = 0, dynGN = 0, dynBad = 0, dynOk = 0, dynWait = 3;
let passScene, passRays, passBlur, bgBlur, passPost, bgRays, bgPost, bloomPass = [], bloomBG = [], targets = [];
const NB = 6;
function resize() {
  DW = max(2, round(canvas.clientWidth * devicePixelRatio)); DH = max(2, round(canvas.clientHeight * devicePixelRatio));
  const s = min(1, sqrt(pix / (DW * DH)));
  const w = max(2, round(DW * s) & ~1), h = max(2, round(DH * s) & ~1);
  if (w === W && h === H) return;
  dynN = dynG = dynGN = 0; dynT = -300; // let the new size settle before measuring again
  W = w; H = h; canvas.width = W; canvas.height = H;
  ctx.configure({ device, format: FMT, alphaMode: 'opaque' });
  for (const t of targets) t.destroy();
  const tMS = tex(AA > 1 ? W : 1, H, HDR, TU.RENDER_ATTACHMENT, 1, AA), tDp = tex(W, H, DEPTH, RT, 1, AA);
  const tRes = tex(W, H, HDR, RT), tRay = tex(W / 2, H / 2, HDR, RT), tRay2 = tex(W / 2, H / 2, HDR, RT);
  targets = [tMS, tDp, tRes, tRay, tRay2];
  const bl = [];
  for (let i = 0; i < NB; i++) { const t = tex(max(1, W >> (i + 1)), max(1, H >> (i + 1)), HDR, RT); bl.push(t); targets.push(t); }
  const vRes = tRes.createView(), vBl = bl.map((t) => t.createView());
  // without anti-aliasing (Low) the scene goes straight into the resolve target, and tMS is one unused column
  passScene = { colorAttachments: [{ view: AA > 1 ? tMS.createView() : vRes, resolveTarget: AA > 1 ? vRes : undefined, loadOp: 'clear', storeOp: AA > 1 ? 'discard' : 'store', clearValue: [0, 0, 0, 1] }],
    depthStencilAttachment: { view: tDp.createView(), depthClearValue: 0, depthLoadOp: 'clear', depthStoreOp: 'store' } };
  passRays = { colorAttachments: [colorAtt(tRay.createView(), true)] };
  passBlur = { colorAttachments: [colorAtt(tRay2.createView(), true)] };
  bgBlur = fsBG(pRB, [tRay]);
  passPost = { colorAttachments: [{ view: null, loadOp: 'clear', storeOp: 'store', clearValue: [0, 0, 0, 1] }] };
  bgRays = fsBG(pRays, [ubo, sRep, sCmp, tShadow, tWater, tDp]);
  bgPost = fsBG(pPost, [ubo, sClamp, tRes, tRay2, bl[0], tDp]);
  bloomPass = []; bloomBG = [];
  // down: res -> b0 -> ... -> b5 ; up: b5 -> b4 (additive) ... -> b0
  for (let i = 0; i < NB; i++) { bloomPass.push({ colorAttachments: [colorAtt(vBl[i], true)] }); bloomBG.push(blitBG(i ? vBl[i - 1] : vRes)); }
  for (let i = NB - 1; i > 0; i--) { bloomPass.push({ colorAttachments: [colorAtt(vBl[i - 1], false)] }); bloomBG.push(blitBG(vBl[i])); }
  UB[52] = W; UB[53] = H; UB[54] = 1 / W; UB[55] = 1 / H;
}
resize();
addEventListener('resize', resize);

// ---------------------------------------------------------------- timing (GPU timestamp queries)
let qs, qResolve, qRead = [], tsBegin, tsEnd;
if (hasTS) {
  qs = device.createQuerySet({ type: 'timestamp', count: 2 });
  qResolve = device.createBuffer({ size: 16, usage: BU.QUERY_RESOLVE | BU.COPY_SRC });
  for (let i = 0; i < 6; i++) {
    const b = device.createBuffer({ size: 16, usage: BU.MAP_READ | BU.COPY_DST });
    const o = { b, busy: false, done: null };
    o.done = () => {
      const a = new BigInt64Array(b.getMappedRange());
      const ms = Number(a[1] - a[0]) / 1e6; F[GPU] = ms; b.unmap(); o.busy = false;
      if (dynT > 0 && ms > 0 && ms < 1e3) { dynG += ms; dynGN++; }
    };
    qRead.push(o);
  }
  tsBegin = { querySet: qs, beginningOfPassWriteIndex: 0 }; tsEnd = { querySet: qs, endOfPassWriteIndex: 1 };
}

// ---------------------------------------------------------------- frame
let hud = false;
let kf = 0, kb = 0, kl = 0, kr = 0, ku = 0, kd = 0, ks = 0, mdx = 0, mdy = 0, lkx = 0, lky = 0, l2x = 0, l2y = 0, hN = 0, hMax_ = 0, hMin = 1e9, hPer = 1e9, hLate = 0, hTot = 0, tId = NaN, tN = 0, tx0 = 0, ty0 = 0, tx = 0, ty = 0;
const TANH = 0.6, NEAR = 0.1, RAYS = 0.5;
const submitList = [null];
// The rings to draw around the camera: fills `out` with [x, z, cell, level] from the finest level worth drawing to the
// coarsest, and returns how many. A level is skipped when the camera is so far above everything it could show (the
// sea, or the highest ground under that ring) that the shader would blend all of it into the next level anyway.
function rings(out, n, sea) {
  let l0 = 0; while (l0 < n - 1 && (sea ? abs(F[CY]) - 2 : F[CY] - hMax(F[CX], F[CZ], GN / 2 * 2 ** l0)) >= 2 * LK * 2 ** l0) l0++;
  for (let l = l0, k = 0; l < n; l++, k += 4) { const s = 2 ** l; out[k] = floor(F[CX] / (2 * s)) * 2 * s; out[k + 1] = floor(F[CZ] / (2 * s)) * 2 * s; out[k + 2] = s; out[k + 3] = l; }
  return n - l0;
}
// ---------------------------------------------------------------- the year of the ground
// What the grasses and annual herbs look like on day d of the year (counted from the spring equinox), into UB[92..95]:
// how green, how much of the soil they hide, how much is in flower, how grey the dry ones have gone. The keys are the
// phases of the lowland Cretan year (PLANT.gk, five numbers a key; tools/plants/rules.json has the claim behind each).
// LEAN is how far that curve is leaned drier for Thera (a liberty, V-L3): the dry season comes that many days sooner
// and its cover is thinner. It is one of Chad's three choices (docs/plants/README.md).
let LEAN = PLANT.leanAt;
function season(d) {
  const k = PLANT.gk, n = k.length, l = PLANT.gl, o = PLANT.lean[LEAN], dd = d > 290 ? d - 365 : d;
  const w = sstep(l[0] - 365, l[1], dd) * (1 - sstep(l[2], l[3], dd)), ds = (d + o[0] * w) % 365;
  let i = n - 5; for (let j = 0; j < n; j += 5) if (k[j] <= ds) i = j;
  const j = (i + 5) % n, span = (k[j] - k[i] + 365) % 365, t = sstep(0, 1, ((ds - k[i] + 365) % 365) / span);
  for (let c = 1; c < 5; c++) UB[91 + c] = mix(k[i + c], k[j + c], t);
  UB[93] *= 1 - (1 - o[1]) * (1 - UB[92]) * w;
}
// ---------------------------------------------------------------- the year of the plants
// Fills the plants' table for day d (PLB; nothing is allocated): each plant's months are in PLANT.r[i][25], three
// characters a month, January first (how grown or leafy, how far its leaves have turned, how much flower or ear),
// and the day glides between the middles of two months. Then the eight kinds of ground get the colour of what grows on
// them. COVER is how thick the wild cover is: one of Chad's three choices (docs/plants/README.md).
let COVER = PLANT.covAt, plDay = -1, plCov = -1;
const mo = (s, i) => { const c = s.charCodeAt(i); return (c < 58 ? c - 48 : c - 87) / 35; }, HSUM = new Float32Array(8);
// how much of the ground a kind's plants hide, seen from far (the two kinds of wild scrub take the choice's share instead)
const FARC = [0.92, 0.92, 0.85, 0.4, 0.3, 0, 0, 0.7];
function plantsAt(d) {
  if (d === plDay && COVER === plCov) return;
  plDay = d; plCov = COVER;
  const mf = ((d + 78.5) / 365 * 12 + 11.5) % 12, m0 = floor(mf), t = mf - m0, a = m0 * 3, b = (m0 + 1) % 12 * 3, cv = PLANT.cov[COVER];
  PLB.fill(0, 0, 32); HSUM.fill(0);
  for (let i = 0; i < NR; i++) {
    const r = PLANT.r[i], s = r[25], o = 32 + i * 24, gr = mix(mo(s, a), mo(s, b), t), tn = mix(mo(s, a + 1), mo(s, b + 1), t), ann = r[0] >= 8;
    for (let c = 0; c < 8; c++) PLB[o + c] = r[c];
    for (let c = 0; c < 3; c++) { PLB[o + 8 + c] = mix(r[8 + c], r[11 + c], tn); PLB[o + 12 + c] = r[14 + c]; }
    PLB[o + 11] = gr; PLB[o + 15] = mix(mo(s, a + 2), mo(s, b + 2), t);
    for (let k = 0; k < 8; k++) {
      const w = PLB[o + 16 + k] = r[17 + k] * (k === 5 || k === 6 ? cv[1] : 1), g2 = w * (ann ? gr : 1);
      HSUM[k] += w; PLB[k * 4 + 3] += g2;
      for (let c = 0; c < 3; c++) PLB[k * 4 + c] += g2 * PLB[o + 8 + c] * (ann ? 1 : 0.45 + 0.55 * gr);
    }
  }
  for (let k = 0; k < 8; k++) {
    const g2 = PLB[k * 4 + 3]; if (!g2) continue;
    for (let c = 0; c < 3; c++) PLB[k * 4 + c] /= g2;
    PLB[k * 4 + 3] = (k === 5 ? cv[0] : k === 6 ? min(1, cv[0] * 1.6) : FARC[k]) * (g2 / HSUM[k]);
  }
  Q.writeBuffer(uboPl, 0, PLB);
}
function render() {
  // camera basis (right vector is horizontal)
  const cx = F[CX], cy = F[CY], cz = F[CZ], pitch = F[PIT], yaw = F[YAW];
  const cp = cos(pitch), fy = sin(pitch), rx = cos(yaw), rz = sin(yaw), fx = cp * rz, fz = -cp * rx;
  const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;
  F[FX] = fx; F[FY] = fy; F[FZ] = fz; F[RX] = rx; F[RZ] = rz; F[UX] = ux; F[UY] = uy; F[UZ] = uz;
  const asp = W / H, sx = 1 / (TANH * asp), sy = 1 / TANH, m = UB;
  m[0] = rx * sx; m[4] = 0; m[8] = rz * sx; m[12] = -(rx * cx + rz * cz) * sx;
  m[1] = ux * sy; m[5] = uy * sy; m[9] = uz * sy; m[13] = -(ux * cx + uy * cy + uz * cz) * sy;
  m[2] = 0; m[6] = 0; m[10] = 0; m[14] = NEAR;
  m[3] = fx; m[7] = fy; m[11] = fz; m[15] = -(fx * cx + fy * cy + fz * cz);
  m[32] = cx; m[33] = cy; m[34] = cz; m[35] = F[TIME];
  m[36] = rx; m[37] = 0; m[38] = rz; m[39] = TANH * asp;
  m[40] = ux; m[41] = uy; m[42] = uz; m[43] = TANH;
  m[44] = fx; m[45] = fy; m[46] = fz; m[47] = NEAR;
  m[57] = RAYS; m[58] = show; m[59] = F[HSEA];
  m[80] = F[LAY]; m[81] = F[YEAR]; m[82] = F[DAY]; m[83] = WAVE; m[84] = TONE[0]; m[85] = TONE[1]; m[86] = TONE[2]; m[87] = fading; m[88] = TONEB[0]; m[89] = TONEB[1]; m[90] = TONEB[2]; m[91] = +DG;
  season(F[DAY]); plantsAt(F[DAY]);
  const moved = shadowAt !== F[HOUR] || shDay !== F[DAY] || shSky !== F[YEAR];
  if (moved) { setSun(); Q.writeBuffer(uboS, 0, UBS); shadowAt = F[HOUR]; shDay = F[DAY]; shSky = F[YEAR]; }
  // the town's shadow map is drawn again while its owners change: when the sun moves, and on every frame of a fade
  // (the dig's step lives in the town's table, which every pass reads: written only when it has moved)
  if (TBU[2048] !== F[DIG]) { TBU[2048] = F[DIG]; Q.writeBuffer(uboTab, 8192, TBU, 2048, 4); }
  const townSh = moved || shLay !== m[80] || shYear !== m[81] || shDig !== F[DIG];
  if (townSh) { shLay = UBT[80] = m[80]; shYear = UBT[81] = m[81]; shDig = F[DIG]; UBT[83] = WAVE; Q.writeBuffer(uboT, 0, UBT); }
  // at rest in the Found layer only what was found is drawn: its triangles come first
  const nDraw = m[80] ? nTown : TB.nF;
  m[56] = expo * (1 + 0.6 * wet);
  Q.writeBuffer(ubo, 0, UB);
  WT[0] = F[TIME]; Q.writeBuffer(uboW, 0, WT);
  const nT = rings(LT, TLV, 0), nS = rings(LS, SLV, 1);
  Q.writeBuffer(ibTerr, 0, LT); Q.writeBuffer(ibSea, 0, LS);

  const e = device.createCommandEncoder();
  let slot = null;
  if (hasTS) { for (let i = 0; i < qRead.length; i++) if (!qRead[i].busy) { slot = qRead[i]; break; } }
  waterPass[0].timestampWrites = slot ? tsBegin : undefined;
  passPost.timestampWrites = slot ? tsEnd : undefined;
  // animated water texture + mips
  let r = e.beginRenderPass(waterPass[0]); r.setPipeline(pWater); r.setBindGroup(0, bgWater); r.draw(3); r.end();
  for (let i = 1; i < 5; i++) { r = e.beginRenderPass(waterPass[i]); r.setPipeline(pMip16); r.setBindGroup(0, waterBG[i - 1]); r.draw(3); r.end(); }
  // the sky, and the shadow map when the sun has moved
  r = e.beginRenderPass(passSky); r.setPipeline(pSkyLut); r.setBindGroup(0, bgSkyLut); r.draw(3); r.end();
  if (moved) { r = e.beginRenderPass(passShadow); r.setPipeline(pShadow); r.setBindGroup(0, bg0s); r.setIndexBuffer(ibShadowGrid, 'uint32'); r.drawIndexed(SG * SG * 6); r.end(); }
  if (townSh) { r = e.beginRenderPass(passTownSh); r.setPipeline(fading ? pTownShF : pTownSh); r.setBindGroup(0, bg0t); r.setVertexBuffer(0, vbTown); r.setIndexBuffer(ibTown, 'uint32'); r.drawIndexed(nDraw); r.end(); }
  // the plants are placed for this frame (none in the Found layer at rest: they belong to Inferred)
  Q.writeBuffer(indPl, 0, IND0);
  if (m[80] > 0) { const c = e.beginComputePass(); c.setPipeline(pPlace); c.setBindGroup(0, bg0); c.setBindGroup(1, bgPC); c.dispatchWorkgroups(GP / 8, GP / 8, 4); c.setPipeline(pAfter); c.dispatchWorkgroups(1); c.end(); }
  // scene: sky, land, sea, and specks in the water when the camera is in it
  r = e.beginRenderPass(passScene);
  r.setBindGroup(0, bg0); r.setPipeline(pSky); r.draw(3);
  if (starOn > 0 && cy >= F[HSEA]) { r.setPipeline(pStar); r.setVertexBuffer(0, ibStars); r.draw(4, 5 + nStar); if (homer) { r.setPipeline(pHomer); r.setVertexBuffer(0, ibHomer); r.draw(4, NH); } }
  r.setVertexBuffer(0, vbMesh); r.setIndexBuffer(ibMesh, 'uint16');
  r.setPipeline(pTerrain); r.setVertexBuffer(1, ibTerr);
  r.drawIndexed(GM.nFull, 1, 0, 0, 0); if (nT > 1) r.drawIndexed(GM.nRing, nT - 1, GM.nFull, 0, 1);
  r.setPipeline(fading ? pTownF : pTown); r.setVertexBuffer(0, vbTown); r.setIndexBuffer(ibTown, 'uint32'); r.drawIndexed(nDraw);
  if (m[80] > 0) {
    for (let i = 0; i < 5; i++) { r.setPipeline((fading ? pPlF : pPl)[i]); r.setBindGroup(1, bgPI[i]); r.drawIndirect(indPl, i * 16); }
    r.setPipeline(pPlS); for (let i = 0; i < 2; i++) { r.setBindGroup(1, bgPI[i]); r.drawIndirect(indPl, 80 + i * 16); }
  }
  r.setPipeline(pSea); r.setVertexBuffer(0, vbMesh); r.setIndexBuffer(ibMesh, 'uint16'); r.setVertexBuffer(1, ibSea);
  r.drawIndexed(GM.nFull, 1, 0, 0, 0); if (nS > 1) r.drawIndexed(GM.nRing, nS - 1, GM.nFull, 0, 1);
  if (cy < F[HSEA]) { r.setPipeline(pSpeck); r.setVertexBuffer(0, ibSpecks); r.draw(4, NSPECK); }
  r.end();
  // light shafts
  r = e.beginRenderPass(passRays); r.setPipeline(pRays); r.setBindGroup(0, bgRays); r.draw(3); r.end();
  r = e.beginRenderPass(passBlur); r.setPipeline(pRB); r.setBindGroup(0, bgBlur); r.draw(3); r.end();
  // bloom
  for (let i = 0; i < bloomPass.length; i++) {
    r = e.beginRenderPass(bloomPass[i]); r.setPipeline(i === 0 ? pDown0 : i < NB ? pDown : pUp); r.setBindGroup(0, bloomBG[i]); r.draw(3); r.end();
  }
  // composite
  passPost.colorAttachments[0].view = ctx.getCurrentTexture().createView();
  r = e.beginRenderPass(passPost); r.setPipeline(pPost); r.setBindGroup(0, bgPost); r.draw(3); r.end();
  if (slot) { e.resolveQuerySet(qs, 0, 2, qResolve, 0); e.copyBufferToBuffer(qResolve, 0, slot.b, 0, 16); }
  submitList[0] = e.finish();
  Q.submit(submitList);
  if (slot) { slot.busy = true; slot.b.mapAsync(GPUMapMode.READ).then(slot.done); }
}

function frame(now) {
  if (mst > 2) return; // the last screen of a reading is up (measure.js): it is a still screen, and nothing more is drawn
  requestAnimationFrame(frame);
  const dtr = now - F[LAST]; F[LAST] = now;
  let dt = dtr / 1000; if (dt > 0.1) dt = 0.1;
  // Dynamic resolution for 60 fps: every second (0.4 s behind the menu) scale the pixel count by k
  if (dtr < 1e3 && (dynT += dtr) > 0 && (dynN++, dynT > (menu ? 400 : 1000))) {
    const a = dynT / dynN, g = dynGN ? dynG / dynGN : 0; let k = 1;
    // with GPU timing: keep it between 9.8 and 13.6 ms
    if (g) { if (g > 13.6 || g < 9.8) k = 11.7 / g; }
    // without: slow for two periods in a row means fewer pixels, and twice as long before trying to go back up
    else if (a > 17.6) { dynOk = 0; if (++dynBad > 1) { k = 15 / a; dynBad = 0; dynWait = min(dynWait * 2, 60); } }
    // at the display's rate there is no telling if there is room, so try a little more now and then
    else { dynBad = 0; if (a < 12.5) k = 15 / a; else if (++dynOk > dynWait) { k = 1.17; dynOk = 0; } }
    k = k < 0.5 ? 0.5 : k > 1.7 ? 1.7 : k; const top = min(PIXMAX, DW * DH), was = pix;
    pix *= k; pix = pix < PIXMIN ? PIXMIN : pix > top ? top : pix;
    if (was !== pix && !MS) keep('abyssal', [LV, pix < top ? pix | 0 : '']); // nothing kept at full resolution, and nothing by a page opened to measure
    dynN = dynT = dynG = dynGN = 0; resize();
  }
  F[TIME] += dt;
  wet += ((F[CY] < F[HSEA] ? 1 : 0) - wet) * (1 - exp(-dt * 4));
  // The layer glides to the one chosen, and can be turned round on the way: nothing jumps, because every thing is shown
  // by where the number is. The wave crosses the town in CROSS seconds (the town has the first TOWNR.wave[3] of the turns).
  // The year glides too (no control in the released page: nothing is dated in the world's years). So does the dig's step.
  if (F[LAY] !== layTo || F[YEAR] !== yearTo || F[DIG] !== digTo) {
    const d = layTo - F[LAY], st = dt * TOWNR.wave[3] * WAVE / (1 + WAVE) / CROSS, e = yearTo - F[YEAR], se = dt * 12, g = digTo - F[DIG], sg = dt * digRate;
    F[LAY] = abs(d) <= st ? layTo : F[LAY] + (d < 0 ? -st : st); F[YEAR] = abs(e) <= se ? yearTo : F[YEAR] + (e < 0 ? -se : se);
    F[DIG] = abs(g) <= sg ? digTo : F[DIG] + (g < 0 ? -sg : sg);
    showAll();
  }
  // A play of the dig: down to before the first year, quickly; up through the years at PLAY seconds for the whole; a pause
  // on what has no year, so that its caption can be read; then back to today, where nothing more changes
  if (digWait !== -1 && !F[LAY] && (digWait > -2 || !menu)) {
    if (digWait > -2) setDig(digWait); else { digWait = -1; setPlaying(1); digGo(0, max(F[DIG], 0.01) / TOWND.down); }
  }
  if (playing && F[DIG] === digTo) {
    if (playing === 1) { playing = 2; digTo = DND; digRate = DND / PLAY; }
    else if (playing === 2) { playing = 3; F[DHOLD] = TOWND.hold; }
    else if ((F[DHOLD] -= dt) <= 0) { setPlaying(0); digTo = DTODAY; digRate = 8; }
  }
  digShown();
  if (knFade !== fading) { knFade = fading; if (!fading && !dKn.hidden) knState(); } // (the open list says what is drawn, once a change has ended)
  // (with LIFT 0: a viewer standing where a house is appearing is inside it, and it is not solid for them until they leave)
  if (!LIFT) { const i = floor((F[CX] - TGX) / TCELL), j = floor((F[CZ] - TGZ) / TCELL), id = i < 0 || j < 0 || i >= TGW || j >= TGH ? 0 : TGRID[j * TGW + i]; if (id && SHOWN[id] < 1 && (layTo > F[LAY] || digTo > F[DIG])) ghost = id; else if (id !== ghost) ghost = 0; } else ghost = 0;
  // The day glides to the one chosen, the short way round the year. A named moment follows the sun: if the hour is at
  // one (or on its way to one: named), it stays with it as the day or the year moves, so Golden stays golden from
  // midsummer to midwinter. (hourOf keeps its last answer, so this costs nothing while neither moves.)
  if (F[DAY] !== dayTo) {
    const gap = ((dayTo - F[DAY]) % 365 + 547.5) % 365 - 182.5, st = max(abs(gap) * 2.5, 25) * dt;
    F[DAY] = st >= abs(gap) ? dayTo : (F[DAY] + (gap < 0 ? -st : st) + 365) % 365;
  }
  if (named) { const h = hourOf(tIdx, F[DAY], F[YEAR]); if (F[HOUR] === hourTo) F[HOUR] = h; hourTo = h; }
  // the hour glides to the chosen moment, forwards through the day
  if (F[HOUR] !== hourTo) { const gap = (hourTo - F[HOUR] + 24) % 24, st = max(gap * 2.2, 1.5) * dt; F[HOUR] = st >= gap ? hourTo : (F[HOUR] + st) % 24; }
  {
    // touch: holding the finger away from where it went down keeps turning, like a joystick
    if (tN) {
      const tr = 4 / (innerWidth < innerHeight ? innerWidth : innerHeight); let jx = (tx - tx0) * tr, jy = (ty - ty0) * tr;
      jx = jx > 1 ? 1 : jx < -1 ? -1 : jx; jy = jy > 1 ? 1 : jy < -1 ? -1 : jy;
      lkx += jx * 1.5 * dt; lky += jy * dt;
    }
    // mouse look through two cascaded low-pass stages
    const kq = 1 - exp(-dt * 30); lkx += mdx * 0.0022; lky += mdy * 0.0022; mdx = 0; mdy = 0;
    const ax = lkx * kq, ay = lky * kq; lkx -= ax; lky -= ay; l2x += ax; l2y += ay;
    const dyw = l2x * kq, dpt = l2y * kq; l2x -= dyw; l2y -= dpt;
    const yaw = F[YAW] + dyw; let pitch = F[PIT] - dpt; pitch = pitch < -1.55 ? -1.55 : pitch > 1.55 ? 1.55 : pitch;
    // Three ways to move (D12). Swimming under the surface and flying above it are one free camera: in the water it moves
    // at upstream's swimming pace, in the air the pace grows with the height above the ground, so the whole island is a
    // short flight from anywhere. Coming down onto land puts the viewer on foot; E or Space takes off again; walking out of
    // one's depth becomes swimming.
    const k = 1 - exp(-dt * 4.5), go1 = tN && now - tapT > TAPMS, mf = go1 ? 0.7 : tN ? 0 : kf - kb, // (a finger that may still be a tap moves nobody: it steers at once, and goes on once it is a drag or is held)
      mr = kr - kl, mu = ku - kd, cp = cos(pitch), sy = sin(yaw), cw = cos(yaw), fast = ks || tN > 1;
    let x = F[CX], y = F[CY], z = F[CZ], vx = F[VX], vy = F[VY], vz = F[VZ];
    if (walk) {
      // on foot: along the ground at a walking pace. A wall, or anything higher than a step, stops the walker.
      const sp = TOWNR.pace * (fast ? TOWNR.hurry : 1), kw = 1 - exp(-dt * 9); let ft = F[FEET];
      vx += ((sy * mf + cw * mr) * sp - vx) * kw; vz += ((-cw * mf + sy * mr) * sp - vz) * kw;
      const nx = x + vx * dt, nz = z + vz * dt;
      if (solid(nx, z) - ft <= TOWNR.step) x = nx; else vx = 0;
      if (solid(x, nz) - ft <= TOWNR.step) z = nz; else vz = 0;
      const gr = solid(x, z);
      if (ft > gr + 0.02) { vy -= 9.8 * dt; ft += vy * dt; if (ft <= gr) { ft = gr; vy = 0; } } // down a step, or off a roof
      // up a step. Nothing higher than a step is walked onto (the two lines above), so ground that is higher than that
      // under the feet has risen there: a house coming in, which carries the walker to its roof however fast it comes (D56)
      else { vy = 0; ft += (gr - ft) * (1 - exp(-dt * 14)); }
      F[FEET] = ft; y += (ft + TOWNR.eye - y) * (1 - exp(-dt * 12));
      if (y < gr + 0.3) y = gr + 0.3; // (a house that comes in faster than the eye follows: never inside its roof)
      // up and away (on a touch screen: look well up and keep going); or out of one's depth, and swimming
      if (ku || (go1 && pitch > 0.6)) { walk = 0; vy = 5; } else if (hAt(x, z) < 0.3 - TOWNR.eye) { walk = 0; vy = -2.5; }
    } else {
      const g0 = hAt(x, z), agl = y - (g0 > 0 ? g0 : 0), sp = (y < F[HSEA] ? 7 : 7 + min(max(agl, 0) * 0.45, 500)) * (fast ? 3.7 : 1);
      vx += ((sy * cp * mf + cw * mr) * sp - vx) * k; vy += ((sin(pitch) * mf + mu) * sp - vy) * k; vz += ((-cw * cp * mf + sy * mr) * sp - vz) * k;
      // the houses are solid from every side: a wall stops the camera, a roof carries it
      const nx = x + vx * dt, nz = z + vz * dt, was = solid(x, z) + 0.6; let t = wallAt(nx, z);
      if (t > y - 0.5 && t > was) vx = 0; else x = nx;
      t = wallAt(x, nz); if (t > y - 0.5 && t > was) vz = 0; else z = nz;
      x = x < -6e4 ? -6e4 : x > 6e4 ? 6e4 : x; z = z < -6e4 ? -6e4 : z > 6e4 ? 6e4 : z; y += vy * dt;
      // the ground is solid too: the camera rides over it and loses the speed that carried it down. Touching down on
      // land on purpose, or wading out of the sea, puts the viewer on foot.
      const gr = solid(x, z), lo = gr + 0.7;
      if (y < lo) {
        if (hAt(x, z) > 0.3 - TOWNR.eye && !ku && (kd || vy < -0.4 || y < F[HSEA] + 0.6)) { walk = 1; F[FEET] = gr; vx *= 0.3; vz *= 0.3; }
        y = lo; if (vy < 0) vy = 0;
      }
      if (y > 14e3) y = 14e3;
    }
    F[YAW] = yaw; F[PIT] = pitch; F[VX] = vx; F[VY] = vy; F[VZ] = vz; F[CX] = x; F[CY] = y; F[CZ] = z;
  }
  render();
  if (askK) askHold(); // (after the sky and the layers have moved on, so that a card never says what this picture does not show)
  if (mst > 1) meStep(dtr);
  if (hud) {
    hN++; if (dtr > hMax_) hMax_ = dtr; if (dtr < hMin) hMin = dtr; if (dtr > hPer * 1.5) { hLate++; hTot++; }
    F[HUDT] += dtr / 1000;
    if (F[HUDT] > 0.5) { info.textContent = `${(hN / F[HUDT]).toFixed(0)} fps  ·  worst frame ${hMax_.toFixed(1)} ms  ·  late frames ${hLate} (total ${hTot})  ·  GPU ${F[GPU].toFixed(2)} ms  ·  ${W}x${H} (${W * 100 / DW | 0}%)`; F[HUDT] = 0; hPer = hMin; hN = 0; hMax_ = 0; hMin = 1e9; hLate = 0; }
  }
}
// the sea surface over the camera, for the shaders, the camera's pace and the sound; called before every drawn frame
const draw = render;
render = () => { F[HSEA] = seaAt(F[CX], F[CZ], F[TIME], max(-hAt(F[CX], F[CZ]), 0), UB[51]); draw(); };

// ---------------------------------------------------------------- input
const bTime = $('t').querySelectorAll('button');
const setTime = (i) => { tIdx = i; named = 1; hourTo = hourOf(i, F[DAY], F[YEAR]); bTime.forEach((b, j) => { b.className = i === j ? 'on' : ''; }); };
bTime.forEach((b, i) => { b.onclick = () => setTime(i); });
setTime(2);
// the edge of the excavated walls, drawn on the ground on request (key L, or the menu): beyond it the town is reconstruction
const bShow = $('v').querySelectorAll('button');
const setShow = (on) => { show = on ? 1 : 0; bShow.forEach((b, j) => { b.className = show === j ? 'on' : ''; }); };
bShow.forEach((b, i) => { b.onclick = () => setShow(i); });
setShow(0);
// Homer's lines: the row and the line of text that stands on the screen while they are on. Off at every visit, and not kept.
const bHom = $('ho').querySelectorAll('button');
const setHomer = (on) => { homer = on ? 1 : 0; $('hl').hidden = !homer; bHom.forEach((b, j) => { b.className = homer === j ? 'on' : ''; }); };
bHom.forEach((b, i) => { b.onclick = () => setHomer(i); });
setHomer(0);
// the size of the sun's and the moon's discs (D102): the menu's row alone, kept for the next visit when it is chosen
const bDisc = $('sm').querySelectorAll('button');
const setDiscs = (n) => { discs = n; setSun(); bDisc.forEach((b, j) => { b.className = SIZES[j] === n ? 'on' : ''; }); };
bDisc.forEach((b, j) => { b.onclick = () => { keep('theraDiscs', SIZES[j]); setDiscs(SIZES[j]); }; });
setDiscs(discs);
// The layer: Found, Inferred, Imagined (D38). setLayer() is the one way in, for the menu, the K key and whatever comes
// later (a link, a headset: ARCHITECTURE 12). Imagined holds nothing yet, so its button waits and K passes it by.
const bLay = $('r').querySelectorAll('button'), LINES = ['Only what was dug up, where it was found', 'Adds what the evidence points to', 'Adds what brings the place to life'];
// Leaving Found takes the dig back to today, in the time the wave takes to cross the town, and drops whatever waited.
// Choosing Found plays the dig by itself as PLAYS says, unless quiet (a script, or a year of the dig chosen from another
// layer): the play waits until the layer has reached Found and the viewer is in the world.
const setLayer = (i, quiet) => {
  if (i && !layTo) { digWait = -1; setPlaying(0); digGo(DTODAY, max(DTODAY - F[DIG], 0.01) / CROSS); }
  else if (!i && layTo && !quiet && (PLAYS === 'every' || (PLAYS === 'first' && !played))) { played = 1; digWait = -2; setPlaying(0); }
  layTo = i; bLay.forEach((b, j) => { b.className = i === j ? 'on' : ''; }); $('e').textContent = LINES[i];
};
bLay.forEach((b, i) => { b.onclick = () => setLayer(i); });
const setYear = (y) => { yearTo = y; };
// ---- the dig (work order 009): the control and the caption. setDig(k) is the one way in to a step (0 before the first year
// ... DTODAY today), for the menu's row, the , and . keys and whatever comes later; play() plays it; R or the menu's Play
// button plays it or stops it on the step it has reached. Choosing a step or a play from another layer changes the layer to
// Found first, and the dig waits until it is there (digWait); a play asked for behind the menu waits for the viewer too.
// Every label, year and mark in the caption comes from the town's data (TOWND, written by tools/town/build.mjs from
// tools/town/town.json); the page adds only the fixed words of its interface.
const digGo = (k, rate) => { digTo = k; digRate = rate; };
// (the button's one text node is kept and its words changed: the end of a play, inside a frame, makes nothing new)
const bPlay = $('dg').querySelector('button'), bPlayT = bPlay.firstChild, setPlaying = (v) => { playing = v; bPlayT.data = v || digWait === -2 ? 'Stop' : 'Play'; };
const setDig = (k) => {
  k = k < 0 ? 0 : k > DTODAY ? DTODAY : k;
  if (layTo) setLayer(0, 1);
  digWait = F[LAY] ? k : -1; setPlaying(0);
  if (!F[LAY]) digGo(k, max(DND / PLAY, abs(k - F[DIG])));
};
const play = () => { played = 1; if (layTo) setLayer(0, 1); digWait = -2; setPlaying(0); };
const playOrStop = () => { if (digWait === -2) { digWait = -1; setPlaying(0); } else if (playing) setDig(playing === 1 ? 0 : Math.ceil(F[DIG] - 1e-6)); else play(); };
const stepDig = (d) => setDig((digWait >= 0 ? digWait : playing ? capAt : digTo) + d);
const cap = $('dc'), bDig = $('dg'), digB = [], DWORD = ['Not dated', 'Today'];
let capAt = -1, capOn = -1;
const KNOFF = ['not drawn in this layer', '', 'paving drawn with the houses beside it']; // (the caption's marks, and the list's)
{
  // the menu's row: Play, a button for each year, what has no year, today
  const row = bDig.querySelector('i');
  bPlay.onclick = playOrStop;
  for (let k = 1; k <= DTODAY; k++) { const b = document.createElement('button'); b.textContent = k < DND ? TOWND.years[k - 1] : DWORD[k - DND]; b.onclick = () => setDig(k); row.append(b); digB[k] = b; }
  // the caption: one block for each step but today, built once, and shown one at a time
  const marks = KNOFF;
  for (let k = 0; k < DTODAY; k++) {
    const d = document.createElement('div'), t = document.createElement('b');
    t.textContent = k === 0 ? 'Before ' + TOWND.years[0] : k < DND ? 'Begun in ' + TOWND.years[k - 1] : DWORD[0];
    d.append(t);
    for (const [s, label, note, drawn, n] of TOWND.rows) if (s === k) {
      const p = document.createElement('p'), m = [note, marks[drawn]].filter((x) => x).join(' · ');
      p.textContent = label + (n ? ` (${n})` : '');
      if (m) { const q = document.createElement('small'); q.textContent = ' · ' + m; p.append(q); }
      d.append(p);
    }
    d.hidden = true; cap.append(d);
  }
}
// What the menu marks (capAt): the step chosen, also while it waits or the town is going down to it; going up, the step
// coming in. What the caption names (capOn, -1 for nothing): the same step, but only while the picture agrees with it. It
// is hidden while the layer is not yet Found, and while the dig goes down, when later places are still fading out.
function digShown() {
  const dn = digTo < F[DIG], at = Math.ceil((dn ? digTo : F[DIG]) - 1e-6), k = digWait >= 0 ? digWait : at, c = F[LAY] || dn || at >= DTODAY ? -1 : at; // (a step part way, as dev.dig can pin, is named by the step coming in)
  if (c !== capOn) { if (capOn >= 0) cap.children[capOn].hidden = true; if (c >= 0) cap.children[c].hidden = false; cap.hidden = c < 0; capOn = c; }
  if (k !== capAt) { capAt = k; for (let j = 1; j <= DTODAY; j++) digB[j].className = j === k ? 'on' : ''; }
}
setLayer(1); digShown();
// The date: a day of the year, counted from the spring equinox and named as today's calendar names that time of year.
// These are seasonal dates, not dates in any calendar of the time. setDay() is the one way in, for the menu's slider, its
// four marks (the equinoxes and the solstices) and the [ and ] keys.
const sDay = $('f'), ML = [31, 30, 31, 30, 31, 31, 30, 31, 30, 31, 31, 28];
const setDay = (d) => {
  dayTo = ((d % 365) + 365) % 365; let n = round(dayTo) % 365 + 19, m = 0; while (n >= ML[m]) n -= ML[m++];
  sDay.value = round(dayTo) % 365; $('z').textContent = (n + 1) + ' ' + 'MarAprMayJunJulAugSepOctNovDecJanFeb'.substr(m % 12 * 3, 3); // (days 346 to 364 are 1 to 19 March again)
};
sDay.oninput = () => setDay(+sDay.value);
$('n').querySelectorAll('button').forEach((b, i) => { b.onclick = () => setDay(skySeason(F[YEAR], i)); }); // the day the model has the sun there, in the year shown
setDay(dayTo);
// the stats line: key H, or the menu's Stats button on a touch screen
const stat = () => { hud = !hud; hTot = 0; hPer = 1e9; info.textContent = ''; };
$('y').onclick = stat;
// ---------------------------------------------------------------- asking how a thing is known (work order 012; docs/known/README.md)
// The key Y asks about what is under the middle of the view, and a tap about what is under the finger. One line is followed
// from the eye, once, on the CPU: through the town's grid and over the ground's height, until it goes under a roof that is
// drawn, or under the ground or the sea. The answer goes on one card, built once here and filled only when something is
// asked. It shows the name, whether the thing was found or is ours, and a few sentences; a button on it opens how we know (D113), and the
// key Y a second time does the same. It never comes by itself and does not follow the view. Asking again puts it away, and so does asking at
// nothing, opening the menu, or the end of what it names being drawn. Every word on it is a field of the data (TOWNK, LANDK) or
// one of the interface's fixed words, all of them in SAY.
const SAY = {
  // the card: what shows whether a thing was found or is ours, and the button that opens the rest
  signs: ['Found by excavation', 'Our reconstruction', "Today's land, changed by us", 'Computed for this hour', 'Drawn by eye along its real line'],
  more: 'How we know', less: 'Show less', close: 'Close', key: ' (Y)',
  // a building
  dugIn: ['Digging began here in ', '.'], noYear: 'We have no exact year for any digging here.',
  hows: ['About half or more of this outline follows the public map of the excavated walls. The rest is our reconstruction.', 'It stands inside the public map of the excavation, but its outline is our reconstruction.', 'Nobody has dug here, so what stood here is not known. We drew this house about the size of the houses found inside the excavated walls.'],
  sure: 'How sure', weigh: { A: 'strong evidence', B: 'partial evidence', C: 'no direct evidence', 'B/C': 'partial or no direct evidence' }, graded: [' (grade ', ')'], theYear: 'The date of the digging: ', itself: 'The building: ', noGrade: 'No grade is given.', noHouse: 'We have no evidence for this house itself.',
  when: 'When digging began', as: ', taken with ', shown: 'Shown in', shownIn: ['Found, the layer of what was dug up, and in Inferred.', 'Inferred only. In Found it is not there.', 'Every layer: the land is the same in all of them.'],
  part: 'Part of', name: 'Name', modern: 'A modern one. Its ancient name is not known.',
  sources: 'Sources', ai: 'What we took from them was checked by AI agents. No archaeologist has checked it yet.', why: ['Where we had to choose for ourselves, ', 'our records give the reason', ' under ', '.'], nothing: 'None.',
  rules: 'https://github.com/chadjustice25/akrotiri-thera-abyssal-garden/blob/main/docs/HISTORICAL_STANDARD.md#6-liberties',
  // the ground
  ground: 'The ground here', whole: 'The land as a whole', was: "It is today's land, changed back towards how it was before the eruption.", thisEdit: 'This change: ',
  // the sky: what the names are, how a place is known, and what is made by eye (docs/sky/README.md, 5 and 12)
  today: "today's name", greek: 'later Greek', greekName: 'Later Greek name', greekIn: 'Named in', bodies: ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'],
  star: 'The star stands where it stood at this date and hour. Its size and brightness are made by eye.', planet: "The planet stands where it stood at this date and hour. Its size and colour are made by eye, and its brightness follows today's formulas.",
  sun: 'The sun stands where it stood at this date and hour.', moon: '. Its place and its phase are computed for this date and hour.',
  wide: ['We draw it ', ' times as wide as in life, because a screen squeezes a wide view into a small space: at its true size it would look several times smaller than in life. You can choose its size in the menu.'], trueSize: 'We draw it at its true size, which looks several times smaller on a screen than in life. You can choose its size in the menu.',
  sureStar: 'Its place: strong evidence (grade A), from the Hipparcos catalogue. Its size, brightness and colour: made by eye (grade C), the colour from the catalogue at half strength.',
  surePlanet: "Its place: strong evidence (grade A), by a model fitted to NASA JPL's DE441. Its size, brightness and colour: made by eye (grade C), the brightness by today's formulas.",
  sureSun: "Its place: strong evidence (grade A), by a model fitted to NASA JPL's DE441. Its size, brightness and colour: made by eye (grade C).",
  sureMoon: "Its phase: strong evidence (grade A). Its place: partial evidence (grade B), by a model fitted to NASA JPL's DE441. Its size, brightness and colour: made by eye (grade C).",
  sureBand: 'It lies along the galactic equator and turns with the stars. Its clouds, brightness and colour: made by eye (grade C).',
  scripts: 'Linear A and Cretan Hieroglyphic are undeciphered, and no star name is known from the Linear B tablets, which are palace accounts.', iau: 'From the IAU Catalog of Star Names. ',
  // the list
  none: 'not given', unchecked: ' (not checked)', layer: 'Layer', layers: ['Found', 'Inferred', 'Imagined'], begun: 'Begun in ', undated: DWORD[0], gradeYear: 'Grade of that year', gradeEdit: 'Grade of that change', claims: 'Our checks', by: 'Claims checked by', who: 'AI agents, and no archaeologist', codes: ' Each code, such as T2#58, opens our check of the claim with that number.', liberty: 'Our own choice, entry',
  town: 'The town, in the order its excavation was begun', land: "The land, by what we changed from today's", plants: 'The plants that are drawn, each placed by us', gradeThera: 'Grade on Thera', go: 'Go', notYet: 'not drawn at this step of the excavation',
  show: 'Show the list', hide: 'Hide the list', checks: 'https://github.com/chadjustice25/akrotiri-thera-abyssal-garden/blob/main/docs/research/verification/',
};
// how a line is followed: the furthest a building and the ground can be asked about, in metres, and the step inside the town;
// a tap: the longest it lasts, in milliseconds, and the furthest the finger moves, in the page's own pixels
const ASKB = 3000, ASKG = 20000, ASKS = 0.2, TAPMS = 350, TAPPX = 12;
const ckNew = (t, to, c) => { const e = document.createElement(t); if (c) e.className = c; to.append(e); return e; };
const card = $('ck').lastElementChild, ring = $('ck').firstElementChild, ckT = ckNew('b', card), ckM = ckNew('small', ckT), ckS = ckNew('p', card, 's'), ckP = [], ckD = [];
ckT.prepend(''); ckNew('i', ckS); ckNew('span', ckS);
for (let i = 0; i < 3; i++) ckP.push(ckNew('p', card));
const ckL = ckNew('dl', card), ckR = ckNew('div', card), ckB = ckNew('button', ckR), ckX = ckNew('button', ckR);
for (let i = 0; i < 7; i++) ckD.push([ckNew('dt', ckL), ckNew('dd', ckL)]);
const ckMore = (o) => { ckL.hidden = !o; ckB.textContent = (o ? SAY.less : SAY.more) + (mob ? '' : SAY.key); card.scrollTop = 0; };
// (a browser makes no click while another finger is down, as with the menu button, so the finger's own lifting presses; one that has
// moved was scrolling the card. The click that may follow a lifting is not a second press. The card can lie over the thing that was asked
// at, so a finger can close it on the card itself; where the mouse is held by the picture, the key Y does both)
let ckY = 0;
const ckPress = (b, f) => {
  let at = -1e9; const press = (e) => { if (e.timeStamp - at < 350) return; at = e.timeStamp; b.blur(); f(); };
  b.onclick = press; b.addEventListener('touchstart', (e) => { ckY = card.scrollTop; }, { passive: true });
  b.addEventListener('touchend', (e) => { const c = e.changedTouches[0]; if (e.cancelable) e.preventDefault(); if (card.scrollTop === ckY && document.elementFromPoint(c.clientX, c.clientY) === b) press(e); });
};
ckPress(ckB, () => ckMore(ckL.hidden)); ckPress(ckX, () => askOff()); ckX.textContent = SAY.close; ckX.hidden = !mob;
card.hidden = true; ring.hidden = true;
const ringA = ring.animate([{ opacity: 1 }, { opacity: 0 }], 900); ringA.cancel(); ringA.onfinish = () => { ring.hidden = true; }; // (one, played again at each press)
const recOf = new Uint8Array(NTB); for (const [a, b, r, on] of TOWNK.runs) for (let i = a; i <= b; i++) recOf[i] = on ? r + i - a : r;
let TTOP = -1e9; for (let i = 1; i < NTB; i++) TTOP = max(TTOP, TROW[i * 4 + 3]); for (const r of TB.rooms) TTOP = max(TTOP, r[9]);
// what is asked and answered: askK 0 nothing, 1 a row of the town's table, 2 the ground, 3 the sky; askN the row or the record
let askK = 0, askN = 0, ckN = 0, ckK = 0, askH = -1, askM = 0, askT = 0; const AO = new Float64Array(3); // (askH: the star of a figure that was asked at; askM: the moon's words as given; askT: the instant the sky was last looked at for the card; AO: where the line starts)
 const AK = new Float64Array(4); // (the place the line ended, and how far off)
// The line from (ox, oy, oz) along the unit direction (dx, dy, dz): 1 a building (its row in askR), 2 the ground, 3 the
// sea, anything too far off to ask about, or a building only part shown (it is drawn full of holes, so nothing answers until the change has ended), 0 none of these: the sky. The world curves away under it as the shaders draw it.
let askR = 0;
function askRay(ox, oy, oz, dx, dy, dz) {
  const wet = oy < 0, dh = hypot(dx, dz); let t = 0; askR = 0;
  while (t < 5e4) {
    const x = ox + dx * t, z = oz + dz * t, y = oy + dy * t + (dh * t) ** 2 / (2 * RE), i = floor((x - TGX) / TCELL), j = floor((z - TGZ) / TCELL), sq = abs(x) < DOM / 2 && abs(z) < DOM / 2, g = sq ? hAt(x, z) : -1e3;
    AK[0] = x; AK[1] = y; AK[2] = z; AK[3] = t;
    const town = i >= 0 && j >= 0 && i < TGW && j < TGH && y < TTOP;
    if (town) { const id = TGRID[j * TGW + i]; if (id && SHOWN[id] > 0 && y < topAt(id, x, z)) { askR = id; return t > ASKB || SHOWN[id] < 1 ? 3 : 1; } }
    if (y <= g) return t > ASKG ? 3 : 2;
    if (wet ? y >= 0 : y <= 0) return 3;
    t += town ? ASKS : min(max((y - max(g, wet ? -1e3 : 0)) * 0.3, ASKS), 40);
    if (!sq && !wet && dy > 0) break;
  }
  return 0;
}
const ckSay = (text, note) => { const p = ckP[ckN++]; p.textContent = text; p.className = note ? 'f' : ''; }; // a sentence of the card's face, or a note in smaller letters
const ckPut = (label, value) => { const [t, d] = ckD[ckK++]; t.textContent = label; d.textContent = value; }; // a line of what the button opens
const ckUp = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const ckShow = (title, small, sign) => { // (sign: a number of SAY.signs, which also picks the mark's colour)
  ckT.firstChild.data = ckUp(title); ckM.textContent = small; ckS.className = 's s' + sign; ckS.lastChild.textContent = SAY.signs[sign];
  ckP.forEach((p, i) => { p.hidden = i >= ckN; }); ckD.forEach(([t, d], i) => { t.hidden = d.hidden = i >= ckK; }); ckMore(false); card.hidden = false;
};
const ckDone = (c) => !UNCHK.includes(c); // (where no claim was checked, the card does not say who checked them)
const ckLink = (to, text, url) => { const a = ckNew(url ? 'a' : 'span', to); a.textContent = text; if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; } };
// Sources: the works behind the claims c, each once, then those given beside them (g: numbers of SRCK.w), who checked them, and the liberty b.
// (a work is marked where a claim taken from it was not checked)
const ckClaims = (c, b, g) => {
  ckPut(SAY.sources, ''); const d = ckD[ckK - 1][1], works = new Map(); let line = d;
  for (const s of c || []) for (const w of SRCK.c[s]) works.set(w, works.get(w) || !ckDone(s));
  for (const w of g) if (!works.has(w)) works.set(w, false);
  for (const [w, un] of works) { line = ckNew('div', d); ckLink(line, SRCK.w[w][0], SRCK.w[w][2]); line.append(', ' + SRCK.w[w][1] + (un ? SAY.unchecked : '') + '. '); }
  ckNew('div', d).textContent = !works.size ? SAY.nothing : !c || !c.length || c.some(ckDone) ? SAY.ai : '';
  if (b) { line = ckNew('div', d); line.append(' ' + SAY.why[0]); ckLink(line, SAY.why[1], SAY.rules); line.append(SAY.why[2] + b + SAY.why[3]); }
};
// a grade as the data has it ("B", "A (range)", "B for three storeys (official summary)") in words; what follows the letter is kept, but for "(range)"
const ckGrade = (q) => { const g = q.split(' ')[0], rest = q.slice(g.length); return SAY.weigh[g] + SAY.graded[0] + g + SAY.graded[1] + (rest && !rest.startsWith(' (') ? ',' + rest : '') + '.'; };
const ckBuilding = (r) => {
  const y = r.s < DND ? TOWND.years[r.s - 1] : 0, day = r.w ? r.w.split(' (')[0] : '';
  if (r.s !== undefined) ckSay(y ? SAY.dugIn[0] + y + SAY.dugIn[1] : SAY.noYear);
  if (r.h !== undefined) ckSay(SAY.hows[r.h]);
  ckPut(SAY.sure, r.h === 2 ? SAY.noHouse : [r.y ? SAY.theYear + ckGrade(r.y) : '', r.q ? SAY.itself + ckGrade(r.q) : ''].filter(Boolean).join(' ') || SAY.noGrade);
  if (day || r.a) ckPut(SAY.when, day + (y ? (day ? ' ' : '') + y : '') + (r.a ? SAY.as + r.a : ''));
  ckPut(SAY.shown, SAY.shownIn[r.l]); if (r.g) ckPut(SAY.part, r.g);
  if (/^[A-Z"]/.test(r.n)) ckPut(SAY.name, SAY.modern); // (what we only describe, "unnamed building" or "a house we added", begins with a small letter in the data)
  ckClaims(r.c, r.b, [...(r.h === 0 ? SRCK.g.map : []), ...(r.s < DND ? SRCK.g.years : [])]); ckShow(r.n, '', r.l);
};
const ckLand = (r) => { ckSay(r.s); ckPut(SAY.whole, SAY.was); ckPut(SAY.sure, r.q ? SAY.thisEdit + ckGrade(r.q) : SAY.noGrade); ckPut(SAY.shown, SAY.shownIn[2]); ckClaims(r.c, r.b, []); ckShow(SAY.ground, '', 2); };
// ---- the sky (work order 012, Part E): asked only where the line meets no land, no sea and no building. What answers has a number:
// 0 the sun, 1 the moon, 2 to 6 the planets, 10 the Milky Way, 20 on a group (SKG), 100 on a named star (SKYK.stars).
const SKG = ['pleiades', 'hyades', 'bootes', 'dog', 'orion', 'bear'].map((k) => SKYK.things[k]), SKN = SKYK.stars.map((s) => s[1]);
const SKL = SKN.map((n) => (SKYK.things.orion.l.flat().includes(n) ? 4 : SKYK.things.bear.l.flat().includes(n) ? 5 : -1)); // the group whose lines a named star is part of
const SKT = SKN.map((n) => (n === SKYK.things.sirius.i ? SKYK.things.sirius : n === SKYK.things.arcturus.i ? SKYK.things.arcturus : null));
// the reach round a point of light, for the key and for a finger; a star answers while its light (1 for magnitude 0) times how far the
// stars have come out passes SKSEE; a group from SKGON of full night; the band within SKBAND of its middle and from SKBON of its full
// light; the moon while more than MOONSEE of it is lit. Angles in radians.
const REACHK = 0.0175, REACHF = 0.05, SKSEE = 0.02, SKGON = 0.3, SKBAND = 0.16, SKBON = 0.3, MOONSEE = 0.005, DV = new Float64Array(3);
const skDip = () => -sqrt(2 * max(F[CY], 2) / RE);
// a direction in the stars' frame, as the page draws it: turned to this instant and lifted by the air (vsS)
const skTurn = (x, y, z) => { const S = SKS, a = S[0] * x + S[1] * y + S[2] * z, b = S[3] * x + S[4] * y + S[5] * z, c = S[6] * x + S[7] * y + S[8] * z, t = Math.asin(clamp(b, -1, 1)), h = t + skRefr(t), l = cos(h) / (hypot(a, c) + 1e-12); DV[0] = a * l; DV[1] = sin(h); DV[2] = c * l; };
// is the thing of this number in the picture now? Leaves its direction in DV
const skSeen = (n) => {
  if (F[CY] < F[HSEA]) return false;
  if (n < 2) { DV[0] = SKW[n * 3]; DV[1] = SKW[n * 3 + 1]; DV[2] = SKW[n * 3 + 2]; return DV[1] > skDip() - UB[n ? 111 : 124] && (!n || SK.lit > MOONSEE); }
  if (n === 10) return UB[107] > SKBON * MILKY / 56.4;
  let light = 1;
  if (n < 7) { const o = (n - 2) * 8; DV[0] = SKI[o]; DV[1] = SKI[o + 1]; DV[2] = SKI[o + 2]; light = SKI[o + 3]; }
  else if (n < 100) { const g = SKG[n - 20]; if (!homer && n > 21) return false; if (g.r) ringAt(g.r); else { const o = (5 + g.l[0][0]) * 8; HC[0] = SKI[o]; HC[1] = SKI[o + 1]; HC[2] = SKI[o + 2]; } skTurn(HC[0], HC[1], HC[2]); if (starOn < SKGON) return false; }
  else { const o = (5 + SKN[n - 100]) * 8; skTurn(SKI[o], SKI[o + 1], SKI[o + 2]); light = SKI[o + 3]; }
  return light * starOn > SKSEE && DV[1] > sin(skDip()) && hypot(DV[0] - UB[108], DV[1] - UB[109], DV[2] - UB[110]) > UB[111];
};
// what answers along a unit direction, or -1. Of points of light within reach the nearest answers, a brighter one from a little further
// than a faint one. The line asked along is clear sky; a thing beside it answers only if the line to it is clear too (skClear).
const skClear = () => askRay(AO[0], AO[1], AO[2], DV[0], DV[1], DV[2]) === 0;
const skDisc = (n, dx, dy, dz, reach) => { if (!skSeen(n)) return 9; const d = hypot(DV[0] - dx, DV[1] - dy, DV[2] - dz), r = UB[n ? 111 : 124]; return d < r || (d < r + reach * 0.25 && skClear()) ? d / r : 9; };
const askSky = (dx, dy, dz, reach) => {
  if (F[CY] < F[HSEA]) return -1; askH = -1;
  const s = skDisc(0, dx, dy, dz, reach), m = skDisc(1, dx, dy, dz, reach); if (min(s, m) < 9) return s < m ? 0 : 1;
  let best = -1, score = 9;
  for (let k = 0; k < 5 + SKN.length; k++) { const n = k < 5 ? k + 2 : k + 95; if (!skSeen(n)) continue; const a = hypot(DV[0] - dx, DV[1] - dy, DV[2] - dz) / reach; if (a > 1) continue; const w = a - 0.3 * Math.log10(SKI[k < 5 ? k * 8 + 3 : (5 + SKN[k - 5]) * 8 + 3]); if (w < score && skClear()) { score = w; best = n; } }
  if (best >= 2 && best < 7) return best;
  if (homer || best < 0) for (let g = 0; g < (homer ? 4 : 2); g++) if (skSeen(20 + g) && hypot(DV[0] - dx, DV[1] - dy, DV[2] - dz) < SKG[g].r[SKG[g].r.length - 1] * PI / 180 + reach * 0.15 && skClear()) return 20 + g; // (its middle in clear sky, as a star's own place must be)
  if (best >= 0) { if (homer && SKL[best - 100] >= 0) { askH = best; return 20 + SKL[best - 100]; } return best; }
  const S = SKS, p = SKYK.pole, ex = S[0] * dx + S[3] * dy + S[6] * dz, ey = S[1] * dx + S[4] * dy + S[7] * dz, ez = S[2] * dx + S[5] * dy + S[8] * dz;
  return skSeen(10) && dy > 0 && abs(p[0] * ex + p[1] * ey + p[2] * ez) < SKBAND ? 10 : -1;
};
const AEG = SKYK.aegean.indexOf('.') + 1; // (its first sentence stands on the face of every card of the sky but the sun's and the moon's, which give all of it under "Name")
const ckSky = (n) => {
  const T = SKYK.things, t = n === 3 ? T.venus : n === 10 ? T.milky : n >= 100 ? SKT[n - 100] : n >= 20 ? SKG[n - 20] : null, group = n >= 22 && n < 100, star = n >= 20;
  // (Venus is the evening star when it stands east of the sun, the morning star when west)
  const west = n === 3 && SKEQ[0] * SKEQ[10] - SKEQ[1] * SKEQ[9] < 0;
  if (n === 1) { askM = moonNow(); ckSay(ckUp(moonSay(askM)) + SAY.moon); } else ckSay(n === 0 ? SAY.sun : t ? t.s : star ? SAY.star : SAY.planet);
  ckSay(n < 2 ? (discs > 1 ? SAY.wide[0] + discs + SAY.wide[1] : SAY.trueSize) : SKYK.aegean.slice(0, AEG), n < 2);
  ckPut(SAY.sure, n === 0 ? SAY.sureSun : n === 1 ? SAY.sureMoon : n === 10 ? SAY.sureBand : star ? SAY.sureStar : SAY.surePlanet);
  if (t && t.o) ckPut(group ? SAY.greekIn : SAY.greekName, (group ? '' : (west ? t.o2 : t.o) + ' · ') + (west ? t.p2 : t.p));
  ckPut(SAY.name, (n >= 100 ? SAY.iau : '') + (n < 2 ? SKYK.aegean : SAY.scripts));
  ckClaims(t && t.c, '', [...(n === 10 ? SRCK.g.band : star ? SRCK.g.star : SRCK.g.solar), ...(n >= 100 ? SRCK.g.named : []), ...SRCK.g.scripts]);
  ckShow(group ? t.o : n < 7 ? SAY.bodies[n] : n >= 100 ? SKYK.stars[n - 100][0] : t.n, group ? SAY.greek : SAY.today, n === 10 ? 4 : 3);
};
const askOff = () => { askK = 0; card.hidden = true; };
// ask along a direction from a place: true if something answered
const askFrom = (ox, oy, oz, dx, dy, dz, reach) => {
  AO[0] = ox; AO[1] = oy; AO[2] = oz; const k = askRay(ox, oy, oz, dx, dy, dz); askOff(); ckN = 0; ckK = 0;
  if (k === 1) { askK = 1; askN = askR; ckBuilding(TOWNK.recs[recOf[askR]]); }
  else if (k === 2) { const n = landAt(AK[0], AK[2], hAt(AK[0], AK[2])); if (n >= 0) { askK = 2; askN = n; ckLand(LANDK[n]); } }
  else if (k === 0) { const n = askSky(dx, dy, dz, reach || REACHK); if (n >= 0) { askK = 3; askN = n; askT = askSkyAt(); ckSky(n); } }
  return askK > 0;
};
// a press at a place on the screen (nx, ny: -1 to 1, right and up): asks. On the thing whose card is open, or on nothing, it puts
// the card away; on anything else it asks about that (Chad on his iPad, 2026-12-28: the ground gave no card after a building's). FLAT SCREEN: a
// headset would ask along the hand's own line, by askFrom(). The ring marks for a moment where the press asked.
const AD = new Float64Array(3), askAim = (nx, ny) => { const a = nx * TANH * W / H, b = ny * TANH, dx = F[FX] + F[RX] * a + F[UX] * b, dy = F[FY] + F[UY] * b, dz = F[FZ] + F[RZ] * a + F[UZ] * b, l = hypot(dx, dy, dz); AD[0] = dx / l; AD[1] = dy / l; AD[2] = dz / l; };
const askAt = (nx, ny, reach, aimed, key) => { // (aimed: a tap, whose line was taken as the finger went down; the view may have turned a little since)
  const k = askK, n = askN, h = askH, shut = ckL.hidden; if (!aimed) askAim(nx, ny);
  askFrom(F[CX], F[CY], F[CZ], AD[0], AD[1], AD[2], reach);
  if (k && (!askK || (askK === k && askN === n && (k < 3 || askH === h)))) { if (key && askK && shut) ckMore(true); else askOff(); return; } // (the key, asked at the same thing: first the rest of the card, then away)
  ring.style.left = (nx + 1) * 50 + '%'; ring.style.top = (1 - ny) * 50 + '%'; ring.hidden = false; ringA.currentTime = 0; ringA.play();
};
// every frame while a card is open: is what it names still drawn?
// (a body of the sky must also stand clear of land and walls from where the viewer is, looked at only when the sky has moved or houses are
// coming or going: a card stays when it is the viewer who walks on)
const askSkyAt = () => F[YEAR] * 8784 + F[DAY] * 24 + F[HOUR];
const askHold = () => {
  if (askK === 1) { if (SHOWN[askN] <= 0) askOff(); return; }
  if (askK !== 3) return;
  if (askH >= 0 ? !homer || !skSeen(askH) : !skSeen(askN) || (askN === 1 && moonNow() !== askM)) { askOff(); return; }
  const at = askSkyAt(); if (at === askT && !fading) return; askT = at; if (askN === 10) return;
  AO[0] = F[CX]; AO[1] = F[CY]; AO[2] = F[CZ]; if (skClear()) return;
  // the sun and the moon are wide: they answer a press while any of the disc shows, so their card stays while its top or a side does
  if (askN < 2) {
    const r = UB[askN ? 111 : 124] * 0.95, x = DV[0], y = DV[1], z = DV[2], h = hypot(x, z) + 1e-9;
    for (let i = 0; i < 3; i++) { const s = i === 1 ? r : i === 2 ? -r : 0; DV[0] = x - z / h * s; DV[1] = i ? y : y + r; DV[2] = z + x / h * s; const l = hypot(DV[0], DV[1], DV[2]); DV[0] /= l; DV[1] /= l; DV[2] /= l; if (skClear()) return; }
  }
  askOff();
};
// ---------------------------------------------------------------- the one way to a place on the Earth (work order 012, Part D; D43, D45)
// placeAt(lat, lon, dir): puts the viewer at a latitude and a longitude, in degrees north and east, looking level in the
// direction dir, in degrees from true north through east. On land it is the ground of 1628 BCE at eye height, on foot; where a
// building of the layer shown stands, its roof (D56, as a walker is lifted by a house that comes in); where the model has
// sea, over the water. It takes no height. Any input can call it, without the menu. It returns 1 the ground, 2 the top of a building
// or of the jar, there or within the 20 cm a body needs (the viewer then stands on it), 3 over the water, and 0 for a place outside the world's square, or for what is no number: then nothing has changed. No allocation.
const SEAUP = 3; // metres above the sea's mean level, clear of the waves
const placeAt = (lat, lon, dir) => {
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || !Number.isFinite(dir)) return 0;
  const x = geoX(lon), z = geoZ(lat), a = dir * PI / 180; if (!(abs(x) < DOM / 2 - 0.01 && abs(z) < DOM / 2 - 0.01 && abs(a) < 1e6)) return 0;
  const g = hAt(x, z), t = solid(x, z), wet = t < 0, y = wet ? SEAUP : t + TOWNR.eye;
  lookAt(x, y, z, x + sin(a), y, z - cos(a), wet ? 0 : 1); return wet ? 3 : wallAt(x, z) > g + 0.3 ? 2 : 1;
};
// ---------------------------------------------------------------- the list of the places, the land and the plants
// Built from the same records the first time it is opened, behind the menu. "Go" stands the viewer by one rule: in the open,
// the first of the distances GOM (metres) that can be stood at from the place's edge (its centre and size are the town's data), on the first of
// GOB bearings, counted from the south through the west, from which a level line of view meets the place; a street or a square is stood in, looking the way that is
// longest open. A place that is not drawn is faced from the same distance. It changes neither the layer nor the dig.
const GOM = [9, 7, 5, 4, 3, 1.5, 0.5], GOB = 32, bKn = $('kl').querySelector('button'), dKn = $('ki');
const open1 = (x, z) => tAt(x, z) < hAt(x, z) + 0.3 && solid(x, z) < hAt(x, z) + 0.3;
const goTo = (p) => {
  const lat = (z) => GEO[1] - z / GEO[3], lon = (x) => GEO[0] + x / GEO[2], up = TOWNR.eye; let best = -1, bx = p.x, bz = p.z, bd = 0;
  const drawn = p.r.some((r) => SHOWN[r] > 0);
  if (!p.d || p.m === 2) { // a street or a square: the open spot nearest its middle, and the longest way to look
    for (let r = 0; r < 8 && best < 0; r += 0.5) for (let b = 0; b < GOB && best < 0; b++) { const a = b * 2 * PI / GOB, x = p.x + r * sin(a), z = p.z - r * cos(a); if (open1(x, z) || p.r.includes(TGRID[floor((z - TGZ) / TCELL) * TGW + floor((x - TGX) / TCELL)])) { best = 0; bx = x; bz = z; } }
    for (let b = 0; b < GOB; b++) { const a = b * 2 * PI / GOB, y = solid(bx, bz) + up; askRay(bx, y, bz, sin(a), 0, -cos(a)); const l = min(AK[3], 60); if (l > best) { best = l; bd = b * 360 / GOB; } }
  } else {
    for (const m of GOM) for (let b = 0; b < GOB && best < 0; b++) {
      const a = PI + b * 2 * PI / GOB; let s = p.d * 0.2; // walk out from the centre to the first open spot past the place's own walls
      for (let r = s; r < p.d + 2; r += 0.25) { const i = floor((p.x + r * sin(a) - TGX) / TCELL), j = floor((p.z - r * cos(a) - TGZ) / TCELL); if (p.r.includes(TGRID[j * TGW + i])) s = r; }
      const x = p.x + (s + m) * sin(a), z = p.z - (s + m) * cos(a); if (!open1(x, z)) continue;
      askRay(x, solid(x, z) + up, z, -sin(a), 0, cos(a)); if (drawn ? p.r.includes(askR) : AK[3] > s + m) { best = 1; bx = x; bz = z; bd = (a * 180 / PI + 180) % 360; }
    }
  }
  return placeAt(lat(bz), lon(bx), bd);
};
const knRows = []; let knFade = 0;
const knState = () => { for (const [p, el] of knRows) el.textContent = p.m === 2 ? KNOFF[2] : p.r.some((r) => SHOWN[r] > 0) ? '' : F[LAY] < 0.5 && p.m ? SAY.notYet : KNOFF[0]; };
const knList = () => {
  const el = (t, text, to) => { const e = document.createElement(t); if (text) e.textContent = text; to.append(e); return e; };
  const claims = (to, c) => { el('small', SAY.claims + ' ', to); if (!c.length) el('span', SAY.none, to); c.forEach((s, i) => { const l = s.split(/[# ]/)[0]; if (i) to.append(', '); if (LANEK.includes(l)) { const a = el('a', s, to); a.href = SAY.checks + l + '.md'; a.target = '_blank'; a.rel = 'noopener'; } else el('span', s, to); if (UNCHK.includes(s)) el('span', SAY.unchecked, to); }); };
  const pair = (to, k, v) => { el('small', k + ' ', to); el('span', v + ' · ', to); };
  el('p', SAY.by + ' ' + SAY.who + '.' + SAY.codes, dKn);
  el('h2', SAY.town, dKn);
  for (const p of TOWNK.list) {
    const d = el('div', '', dKn), t = el('p', '', d), b = el('button', SAY.go, d); el('b', p.n, t); el('br', '', t);
    el('span', (p.s < DND ? SAY.begun + TOWND.years[p.s - 1] : SAY.undated) + (p.w ? ' · ' + p.w : '') + ' · ', t); if (p.s < DND || p.y) pair(t, SAY.gradeYear, p.y || SAY.none);
    claims(t, p.c); knRows.push([p, el('em', '', t)]); b.onclick = () => { goTo(p); go(); };
  }
  for (const [head, recs] of [[SAY.land, LANDK], [SAY.plants, PLANTK]]) {
    el('h2', head, dKn);
    for (const r of recs) { const t = el('p', '', el('div', '', dKn)); el('b', r.n, t); el('br', '', t); if (r.l !== undefined) pair(t, SAY.layer, SAY.layers[r.l]); pair(t, recs === LANDK ? SAY.gradeEdit : SAY.gradeThera, r.q || SAY.none); claims(t, r.c || []); if (r.b) { t.append(' · '); el('small', SAY.liberty + ' ', t); el('span', r.b, t); } }
  }
};
bKn.onclick = () => { if (!knRows.length) knList(); dKn.hidden = !dKn.hidden; bKn.textContent = dKn.hidden ? SAY.show : SAY.hide; knState(); };
const key = (e, v) => {
  switch (e.code) {
    case 'KeyW': kf = v; break; case 'KeyS': kb = v; break; case 'KeyA': kl = v; break; case 'KeyD': kr = v; break;
    case 'Space': if (!menu) e.preventDefault(); // up, like E; in the world it must not press the last button clicked
    case 'KeyE': ku = v; break; case 'KeyQ': case 'KeyX': kd = v; break; case 'ShiftLeft': case 'ShiftRight': ks = v; break;
    // the date, a week back or on (held down, it keeps going)
    case 'BracketLeft': if (v) setDay(round(dayTo) - 7); break; case 'BracketRight': if (v) setDay(round(dayTo) + 7); break;
    default: if (v && !e.repeat) {
      if (e.code === 'KeyH') stat();
      else if (e.code === 'KeyM') mute();
      else if (e.code === 'KeyT') setTime((tIdx + 1) % TIMES.length);
      else if (e.code === 'Escape') ui(true);
      else if (e.code === 'KeyL') setShow(!show);
      else if (e.code === 'KeyK') setLayer(layTo ? 0 : 1);
      else if (e.code === 'Comma') stepDig(-1);
      else if (e.code === 'Period') stepDig(1);
      else if (e.code === 'KeyR') playOrStop();
      else if (e.code === 'KeyY') askAt(0, 0, 0, 0, 1);
      else if (e.code >= 'Digit1' && e.code <= 'Digit9') lookAt(...POSES[e.code.charCodeAt(5) - 49]);
    }
  }
};
// behind the menu only the stats and mute keys work
addEventListener('keydown', (e) => {
  if (mst > 1) { if (mst < 3 && e.code === 'Escape') meEnd(4); return; }
  if (menu && e.code !== 'KeyH' && e.code !== 'KeyM') return; sound(); key(e, 1);
});
addEventListener('keyup', (e) => key(e, 0));
const release = () => { kf = kb = kl = kr = ku = kd = ks = 0; tId = NaN; tN = 0; tapT = -1e9; };
const capture = () => { if (mst > 1) return; sound(); const p = canvas.requestPointerLock({ unadjustedMovement: true }); if (p && p.catch) p.catch(() => canvas.requestPointerLock()).catch(() => 0); };
canvas.addEventListener('click', capture);
addEventListener('mousemove', (e) => { if (document.pointerLockElement === canvas) { mdx += e.movementX; mdy += e.movementY; } });
addEventListener('blur', release);
// (Safari numbers a finger with any whole number, below zero too: whether one is down is tN, never the sign of tId)
let tapT = -1e9; // when the touch that may be a tap began
const tapX = (x) => x / canvas.clientWidth * 2 - 1, tapY = (y) => 1 - (rot.matches ? y + innerWidth : y) / canvas.clientHeight * 2; // (on a page turned on its side the finger's y runs from minus the page's height)
const touch = (e) => {
  if (e.cancelable) e.preventDefault(); if (mst > 1 || menu) return; sound(); const on = e.targetTouches, was = tId; tN = on.length; // (only the fingers that went down on the picture)
  let f = null, first = false; for (let i = 0; i < tN; i++) if (on[i].identifier === tId) f = on[i];
  // (a finger that was let go of, by the menu or a lost window, takes hold again only when it is put down anew)
  if (!f) { tId = NaN; if (tN && (e.type === 'touchstart' || was === was)) { f = on[0]; tId = f.identifier; first = true; } else tN = 0; }
  if (f) {
    // the touch axes turn with the page when it lies on its side
    const x = rot.matches ? f.clientY : f.clientX, y = rot.matches ? -f.clientX : f.clientY, s = 1100 / min(innerWidth, innerHeight);
    if (first) { tx0 = x; ty0 = y; tapT = tN === 1 && e.type === 'touchstart' ? e.timeStamp : -1e9; if (tapT > 0) askAim(tapX(x), tapY(y)); } else { mdx += (x - tx) * s; mdy += (y - ty) * s; } // the view follows the finger at once
    tx = x; ty = y;
    if (tN > 1 || hypot(x - tx0, y - ty0) > TAPPX) tapT = -1e9; // a drag or a second finger is not a tap
  } else {
    const quick = e.type === 'touchend' && !menu && e.timeStamp - tapT < TAPMS; tapT = -1e9; let c = null; for (let i = 0; i < e.changedTouches.length; i++) if (e.changedTouches[i].identifier === was) c = e.changedTouches[i];
    if (!quick || !c || hypot((rot.matches ? c.clientY : c.clientX) - tx0, (rot.matches ? -c.clientX : c.clientY) - ty0) > TAPPX) return; // (called off, another finger, or lifted elsewhere with no move told)
    askAt(tapX(tx0), tapY(ty0), REACHF, 1);
  }
};
for (const n of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) canvas.addEventListener(n, touch, { passive: false });

// ---------------------------------------------------------------- menu
// The scene keeps rendering (blurred by CSS) behind the menu. Esc, losing the mouse or the corner button open it.
let menu = true;
const bDive = $('d');
const ui = (m) => {
  if (dead) return;
  if (m) { askOff(); if (!dKn.hidden) knState(); }
  menu = m; body.className = m ? 'm' : document.pointerLockElement ? 'g p' : 'g';
  // focus the start button so Enter works (delayed: it can't take focus while still hidden)
  if (m) { release(); setTimeout(() => menu && bDive.focus(), 100); } else document.activeElement.blur();
};
const go = () => {
  sound(); ui(false); bDive.textContent = 'Resume';
  // phones: go fullscreen and ask for landscape; where that is refused the CSS rotation still applies
  if (mob) document.documentElement.requestFullscreen?.()?.then(() => screen.orientation.lock('landscape')).catch(() => 0);
  if (mst === 1) meGo(); else if (!mob) capture(); // (a tour takes no mouse: it flies by itself)
};
bDive.onclick = go; $('o').onclick = () => ui(true);
// (no browser makes a click of a touch while another finger is down, so the menu's button answers the finger itself)
$('o').addEventListener('touchend', (e) => { const c = e.changedTouches[0]; e.preventDefault(); if (document.elementFromPoint(c.clientX, c.clientY) === $('o')) ui(true); });
// detail buttons, Low and High: the current level is lit, the other reloads the page with its own
$('q').querySelectorAll('button').forEach((b, i) => { if ((i ? 0 : 2) === LV) b.className = 'on'; else b.onclick = () => { keep('abyssal', i ? 0 : 2); location.reload(); }; });
document.addEventListener('pointerlockchange', () => ui(!document.pointerLockElement));

// draw the first frame and wait for the GPU to finish it (pipelines get compiled on first use) before the reveal
lookAt(...START);
await say('Letting the light in…', 1, 400);
render(); await Q.onSubmittedWorkDone();
setTimeout(keep, 15e3, 'abyssalLoad', ''); // the load counts as survived after 15 s of frames
ui(true);
requestAnimationFrame((t) => { F[LAST] = t; requestAnimationFrame(frame); });
