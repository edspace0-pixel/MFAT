/* 2D tomography playground — the page (#/play): state, experiments, canvas panels, controls, data table.
   Numerics: js/play_model.js. Text: content/playground.js. Mounted by the router in js/core.js. */
(function () {
"use strict";
const MF = (window.MFAT = window.MFAT || {});

/* =========================================================================
   1) Colour scales, computed in OKLab. Sequential: one hue light -> dark (anchor flipped in dark mode);
      diverging: blue <-> neutral grey <-> red, equal arms. Blue = the field itself, orange = error/uncertainty.
   ========================================================================= */
const BLUE = ["#cde2fb", "#b7d3f6", "#9ec5f4", "#86b6ef", "#6da7ec", "#5598e7", "#3987e5", "#2a78d6", "#256abf",
  "#1c5cab", "#184f95", "#104281", "#0d366b"];
const hexToRgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const toLin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
const toByte = (v) => { v = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055; return Math.round(255 * Math.min(1, Math.max(0, v))); };
function rgbToLab(c) {
  const r = toLin(c[0]), g = toLin(c[1]), b = toLin(c[2]);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s, 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s];
}
function labToLin(c) {
  const l = Math.pow(c[0] + 0.3963377774 * c[1] + 0.2158037573 * c[2], 3);
  const m = Math.pow(c[0] - 0.1055613458 * c[1] - 0.0638541728 * c[2], 3);
  const s = Math.pow(c[0] - 0.0894841775 * c[1] - 1.2914855480 * c[2], 3);
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s];
}
const lab = (hex) => rgbToLab(hexToRgb(hex));
const hueOf = (hex) => { const c = lab(hex); return Math.atan2(c[2], c[1]); };
function lchClip(L, C, h) {                 // OKLCH -> OKLab, chroma reduced until inside sRGB
  const inG = (cc) => labToLin([L, cc * Math.cos(h), cc * Math.sin(h)]).every(v => v >= -1e-7 && v <= 1 + 1e-7);
  let lo = 0, hi = C;
  if (!inG(C)) { for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (inG(mid)) lo = mid; else hi = mid; } } else lo = C;
  return [L, lo * Math.cos(h), lo * Math.sin(h)];
}
function makeLUT(stops) {
  const lut = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) {
    const t = i / 255 * (stops.length - 1), k = Math.min(stops.length - 2, Math.floor(t)), f = t - k, A = stops[k], B = stops[k + 1];
    const rgb = labToLin([A[0] + f * (B[0] - A[0]), A[1] + f * (B[1] - A[1]), A[2] + f * (B[2] - A[2])]);
    lut[3 * i] = toByte(rgb[0]); lut[3 * i + 1] = toByte(rgb[1]); lut[3 * i + 2] = toByte(rgb[2]);
  }
  return lut;
}
function buildScales(dark) {
  const blue = BLUE.map(lab);
  const oh = hueOf("#eb6834"), om = lab(dark ? "#d95926" : "#eb6834");
  const oLo = dark ? lchClip(0.27, 0.05, oh) : lchClip(0.95, 0.035, oh), oHi = dark ? lchClip(0.92, 0.06, oh) : lchClip(0.42, 0.11, oh);
  const bp = lab(dark ? "#86b6ef" : "#184f95"), mid = lab(dark ? "#383835" : "#f0efec");
  const rp = lchClip(bp[0], dark ? 0.12 : 0.16, hueOf("#e34948"));
  return { seq: makeLUT(dark ? blue.slice().reverse() : blue), unc: makeLUT([oLo, om, oHi]), div: makeLUT([bp, mid, rp]),
    line: dark ? "#3987e5" : "#2a78d6" };
}
const STATUS = { critical: "#d03b3b", warning: "#fab219" };

/* =========================================================================
   2) Scenes: node layouts and experiments
   ========================================================================= */
const LAYOUTS = {
  basic: { label: "3 masts + 3 drones", nodes: [["mic", 30], ["mic", 200], ["mic", 370], ["drone", 95, 120], ["drone", 305, 120], ["drone", 200, 175]] },
  ring: { label: "Ring of 8", nodes: [["mic", 20], ["mic", 140], ["mic", 260], ["mic", 380], ["drone", 20, 105], ["drone", 380, 105], ["drone", 120, 188], ["drone", 280, 188]] },
  hill: { label: "Hill: 3 masts + 3 drones", nodes: [["mic", 40], ["mic", 200], ["mic", 360], ["drone", 110, 115], ["drone", 290, 115], ["drone", 200, 175]] },
  wide: { label: "Wide: 3 masts + 2 drones", nodes: [["mic", 15], ["mic", 200], ["mic", 385], ["drone", 15, 185], ["drone", 385, 185]] },
  low: { label: "Low: 4 masts + 3 drones", nodes: [["mic", 20], ["mic", 140], ["mic", 260], ["mic", 380], ["drone", 80, 45], ["drone", 200, 75], ["drone", 320, 45]] },
  step: { label: "Plateau step: 5 masts + 3 drones", nodes: [["mic", 25], ["mic", 100], ["mic", 170], ["mic", 250], ["mic", 375], ["drone", 60, 110], ["drone", 200, 150], ["drone", 340, 150]] },
  ground: { label: "Ground only: 5 masts", nodes: [["mic", 20], ["mic", 110], ["mic", 200], ["mic", 290], ["mic", 380]] },
  row: { label: "Drones in a row: 5", nodes: [["drone", 30, 140], ["drone", 115, 140], ["drone", 200, 140], ["drone", 285, 140], ["drone", 370, 140]] }
};
const BASE = () => ({
  truth: { terrain: "flat", h0: 40, a: 80, U0: 4, profile: "uniform", alpha: 0.2,
    stepBase: 500, stepH: 40, stepL: 120, stepX: 170,      // plateau step: lower level (m a.s.l., labels only), height, slope
    eddy: { on: false, x: 200, z: 100, R: 35, V: 3 }, bubble: { on: false, x: 270, z: 70, R: 40, dC: 1.5 },
    cGround: 0.5, cGrad: -0.006, checker: { mode: "off", size: 80, amp: 2 }, ghost: { on: false, amp: 1.5, beta: 0.6 } },
  layout: "basic",
  data: { model: "ray", DS: true, dir: true, loc: true, noise: true, sD: 0.1, sTh: 1, sLoc: 0.15, seed: 1 },
  inv: { spacing: 25, lg: 0, corrS: true, ground: false },
  view: { color: "speed", arrows: "dev", right: "rec", rays: true, fronts: "off", mag: "30", spheres: true, ft: 0.6 }
});
const EXPS = {
  e1: (s) => { s.truth.U0 = 6; s.data.dir = false; s.data.loc = false; s.inv.spacing = 50; s.inv.lg = 3; s.view.color = "c"; s.view.arrows = "total"; },
  e2: (s) => { s.truth.eddy.on = true; s.layout = "ring"; s.view.color = "vort"; },
  e3: (s) => { s.truth.terrain = "hill"; s.truth.U0 = 6; s.layout = "wide"; s.data.model = "linear"; s.data.noise = false; s.view.right = "err"; },
  e4: (s) => { s.truth.U0 = 10; s.truth.profile = "shear"; s.truth.alpha = 1; s.truth.cGrad = -0.02; s.layout = "low"; s.inv.lg = 3;
    Object.assign(s.data, { sD: 0.01, sTh: 0.1, sLoc: 0.02 }); s.view.color = "c"; s.view.right = "err"; },
  e5: (s) => { s.truth.U0 = 0; s.truth.cGround = 0; s.truth.cGrad = 0; s.truth.checker = { mode: "wind", size: 80, amp: 2 }; s.layout = "ring";
    s.data.model = "linear"; s.data.noise = false; s.inv.lg = -2; s.view.color = "vort"; s.view.arrows = "total"; },
  e6: (s) => { s.truth.eddy.on = true; s.layout = "ring"; s.view.color = "vort"; },
  e7: (s) => { s.truth.terrain = "hill"; s.truth.U0 = 6; s.layout = "wide"; s.data.model = "linear"; s.data.noise = false;
    Object.assign(s.view, { arrows: "off", fronts: "all", ft: 0.6, mag: "30", spheres: true }); },
  e8: (s) => { s.truth.terrain = "step"; s.truth.U0 = 6; s.layout = "step"; }
};
const DEFAULT_EXP = "e2";
const QTY = {
  speed: { label: "wind speed |U|", unit: "m/s" }, u: { label: "horizontal wind u", unit: "m/s" },
  w: { label: "vertical wind w", unit: "m/s" }, vort: { label: "vorticity ω (+ = counter-clockwise)", unit: "1/s" },
  c: { label: "sound speed c", unit: "m/s" }
};

/* =========================================================================
   3) Control panel spec (data-k = path into the state)
   ========================================================================= */
const CTRL = [
  { group: "Scene", items: [
    { t: "seg", k: "truth.terrain", label: "Terrain", opts: [["flat", "Flat"], ["hill", "Hill"], ["step", "Plateau step"]] },
    { t: "range", k: "truth.h0", label: "Hill height", min: 10, max: 60, step: 1, unit: "m", show: "truth.terrain=hill" },
    { t: "range", k: "truth.stepBase", label: "Lower plateau, above sea level", min: 0, max: 3000, step: 10, unit: "m", show: "truth.terrain=step" },
    { t: "range", k: "truth.stepH", label: "Step height", min: 10, max: 80, step: 1, unit: "m", show: "truth.terrain=step" },
    { t: "range", k: "truth.stepL", label: "Slope length", min: 80, max: 240, step: 5, unit: "m", show: "truth.terrain=step" },
    { t: "range", k: "truth.U0", label: "Mean wind U₀ (+ = to the right)", min: -10, max: 10, step: 0.5, unit: "m/s" },
    { t: "seg", k: "truth.profile", label: "Profile", opts: [["uniform", "Uniform"], ["shear", "Shear"]] },
    { t: "range", k: "truth.alpha", label: "Shear exponent α (1: linear)", min: 0.1, max: 1, step: 0.05, unit: "", show: "truth.profile=shear" },
    { t: "check", k: "truth.eddy.on", label: "Eddy (drag ⊕)" },
    { t: "range", k: "truth.eddy.V", label: "Eddy swirl V", min: -6, max: 6, step: 0.5, unit: "m/s", show: "truth.eddy.on" },
    { t: "range", k: "truth.eddy.R", label: "Eddy radius R", min: 15, max: 80, step: 1, unit: "m", show: "truth.eddy.on" },
    { t: "range", k: "truth.cGround", label: "δc at the ground", min: -2, max: 2, step: 0.1, unit: "m/s" },
    { t: "range", k: "truth.cGrad", label: "∂c/∂z", min: -0.02, max: 0.02, step: 0.001, unit: "1/s" },
    { t: "check", k: "truth.bubble.on", label: "Warm bubble (drag ◎)" },
    { t: "range", k: "truth.bubble.dC", label: "Bubble δc", min: -3, max: 3, step: 0.1, unit: "m/s", show: "truth.bubble.on" },
    { t: "range", k: "truth.bubble.R", label: "Bubble radius", min: 15, max: 80, step: 1, unit: "m", show: "truth.bubble.on" },
    { t: "seg", k: "truth.checker.mode", label: "Checkerboard", opts: [["off", "Off"], ["wind", "Wind"], ["c", "Sound speed"]] },
    { t: "range", k: "truth.checker.size", label: "Cell size ℓ", min: 30, max: 150, step: 5, unit: "m", show: "truth.checker.mode!=off" },
    { t: "range", k: "truth.checker.amp", label: "Amplitude", min: 0.5, max: 4, step: 0.1, unit: "m/s", show: "truth.checker.mode!=off" },
    { t: "check", k: "truth.ghost.on", label: "Ghost: invisible potential flow" },
    { t: "range", k: "truth.ghost.amp", label: "Ghost peak speed", min: 0.5, max: 4, step: 0.1, unit: "m/s", show: "truth.ghost.on" }
  ] },
  { group: "Nodes", items: [{ t: "layout" }, { t: "nodebtns" }] },
  { group: "Data", items: [
    { t: "check", k: "data.DS", label: "Travel times → D, S (24)–(25)" },
    { t: "check", k: "data.dir", label: "Front directions (27)" },
    { t: "check", k: "data.loc", label: "Local slowness (31)" },
    { t: "seg", k: "data.model", label: "Data from", opts: [["ray", "Exact rays"], ["linear", "Linear kernels"]] },
    { t: "check", k: "data.noise", label: "Noise" },
    { t: "range", k: "data.sD", label: "σ of D and S (200 m chord)", min: 0.01, max: 0.3, step: 0.01, unit: "m/s" },
    { t: "range", k: "data.sTh", label: "σ of a direction", min: 0.1, max: 5, step: 0.1, unit: "mrad" },
    { t: "range", k: "data.sLoc", label: "σ of a local slowness", min: 0.02, max: 0.5, step: 0.01, unit: "m/s" },
    { t: "button", act: "reseed", label: "New noise draw" }
  ] },
  { group: "Inversion", items: [
    { t: "select", k: "inv.spacing", label: "Basis spacing Δ", num: true, opts: [[20, "20 m"], [25, "25 m"], [33.34, "33 m"], [40, "40 m"], [50, "50 m"], [66.67, "67 m"], [100, "100 m"]] },
    { t: "range", k: "inv.lg", label: "Prior weight log₁₀ γ", min: -3, max: 3, step: 0.1, unit: "" },
    { t: "button", act: "auto", label: "Auto: leave pairs out (7.3)" },
    { t: "loo" },
    { t: "check", k: "inv.corrS", label: "S: crosswind term (25)" },
    { t: "check", k: "inv.ground", label: "Impermeable ground (extra prior, not in the doc)" }
  ] }
];
const levelOf = (k) => k === "layout" || k.startsWith("truth.") ? 4 : k.startsWith("data.") ? 3
  : k === "inv.lg" ? 1 : k.startsWith("inv.") ? 2 : 0;
const getK = (o, k) => k.split(".").reduce((a, p) => a[p], o);
function setK(o, k, v) { const p = k.split("."), last = p.pop(); p.reduce((a, q) => a[q], o)[last] = v; }
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (v, d) => (Math.abs(v) < 0.5 * Math.pow(10, -d) ? 0 : v).toFixed(d);

/* =========================================================================
   4) The page
   ========================================================================= */
let inst = null;
MF.playground = {
  // opt.compact: the home-page version (controls folded away, no data table or explanations)
  mount(el, expId, opt) { if (inst) inst.destroy(); inst = new Playground(el, expId, opt); return inst; },
  load(expId) { if (inst) inst.loadExp(expId); },
  unmount() { if (inst) { inst.destroy(); inst = null; } },
  current() { return inst; },
  currentExp() { return inst ? inst.exp() : null; },
  experiments() { return parseText().exps; },
  // used by MFAT.check (tools/check.py): run every experiment once, with every right-panel view, off-screen
  selfTest() {
    const host = document.createElement("div");
    host.style.cssText = "position:absolute;left:-10000px;top:0;width:1000px";
    document.body.appendChild(host);
    const out = [], p = new Playground(host, DEFAULT_EXP);
    Object.keys(EXPS).forEach(id => {
      try {
        p.loadExp(id);
        const r = p.flush(), r2 = p.flush({ right: "std" }), r3 = p.flush({ right: "err", color: "c" });
        const err = r.err || r2.err || r3.err;
        out.push({ exp: id, ok: !err && isFinite(r.chi2), msg: err || `χ²/N = ${r.chi2.toFixed(2)}, wind error in hull ${r.eU.toFixed(3)} m/s`, r });
      } catch (e) { out.push({ exp: id, ok: false, msg: e.message }); }
    });
    p.destroy();
    try {                                      // the compact home-page version: mount, switch experiment, compute
      const c = new Playground(host, "e8", { compact: true });
      const r = c.flush(null, 4);
      c.loadExp("e2");
      const r2 = c.flush({ fronts: "all" }, 4);
      c.destroy();
      out.push({ exp: "compact", ok: !r.err && !r2.err && isFinite(r.chi2), msg: r.err || r2.err || "compact mode ok", r });
    } catch (e) { out.push({ exp: "compact", ok: false, msg: e.message }); }
    host.remove();
    return out;
  }
};
function parseText() {
  const tpl = document.createElement("template");
  tpl.innerHTML = (MF.pageHTML && MF.pageHTML("play")) || "";
  const part = (id) => { const s = tpl.content.querySelector(`section[data-part="${id}"]`); return s ? s.innerHTML : ""; };
  const exps = Array.from(tpl.content.querySelectorAll("section[data-exp]")).map(s => ({
    id: s.dataset.exp, title: s.dataset.title || s.dataset.exp, short: s.dataset.short || s.dataset.exp, html: s.innerHTML }));
  return { lead: part("lead"), how: part("how"), limits: part("limits"), exps };
}

function Playground(root, expId, opt) {
  const PM = MF.playModel, LX = PM.LX, LZ = PM.LZ, C0 = PM.C0;
  const compact = !!(opt && opt.compact);
  const GX = 100, GZ = 50, SX = 50, SZ = 25;                 // field grid (4 m) and error-bar grid (8 m)
  const text = parseText();
  let S = null, nodes = [], nextId = 1, sel = -1, expCur = null;
  let T = null, pairs = [], M = null, sol = null, hull = [], meanU = [0, 0];
  let G = null, Gstd = null, scales = null, dark = false, metrics = null, loo = null, looBusy = false;
  let raf = 0, level = -1, drag = null, hover = null, dead = false, lastErr = null, curArrowMax = 1;
  const fmtG = (g) => g >= 100 || g < 0.01 ? g.toExponential(0) : String(+g.toPrecision(2));
  // fronts: fans cached per emitter (key: field version + node id + position), traced one per timer tick
  const FR = { ver: 0, truth: new Map(), rec: new Map(), recv: new Map(), timer: 0, off: null, todo: 0, done: 0 };
  const FT_MIN = 0.04, FT_MAX = 1.3;
  let truthSig = "", solVer = 0, playing = false, playRaf = 0, playLast = 0;
  const off = document.createElement("canvas"); off.width = GX; off.height = GZ;
  const offS = document.createElement("canvas"); offS.width = SX; offS.height = SZ;

  root.innerHTML = shellHTML();
  root.classList.toggle("pl-compact", compact);
  const $ = (sel_) => root.querySelector(sel_);
  const cvL = $("canvas[data-panel=truth]"), cvR = $("canvas[data-panel=right]");
  buildControls();
  bindEvents();
  const ro = new ResizeObserver(() => schedule(0));
  ro.observe($(".pl-panels"));
  const onTheme = () => { scales = null; schedule(0); };
  document.addEventListener("mfat:theme", onTheme);
  loadExp(expId && EXPS[expId] ? expId : DEFAULT_EXP);

  this.loadExp = (id) => loadExp(id && EXPS[id] ? id : DEFAULT_EXP);
  this.destroy = () => {
    dead = true; cancelAnimationFrame(raf); cancelAnimationFrame(playRaf); clearTimeout(FR.timer);
    ro.disconnect(); document.removeEventListener("mfat:theme", onTheme);
  };
  this.flush = (view, lv) => {                // run the pending update now (self-test, console experiments)
    if (view) { Object.assign(S.view, view); syncControls(); if (view.fronts) startFronts(); }
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    const l = Math.max(level, lv || 0, 0); level = -1; lastErr = null;
    frame(l);
    if (!lastErr && frontEmitters().length) {  // trace the fronts now instead of in the background
      clearTimeout(FR.timer);
      try { frontsStep(FR.ver, true); } catch (err) { lastErr = "fronts: " + (err.message || err); }
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      level = -1;
      if (!lastErr) frame(0);
    }
    return { err: lastErr, chi2: sol ? sol.chi2 / sol.nData : NaN, eU: metrics ? metrics.eU : NaN, eC: metrics ? metrics.eC : NaN,
      vU: metrics ? metrics.vU : NaN, eUa: metrics ? metrics.eUa : NaN, nData: sol ? sol.nData : 0, ms: metrics ? metrics.ms : NaN,
      pairs: metrics ? { ok: metrics.ok, blocked: metrics.blocked, noray: metrics.noray } : null, fronts: FR.off };
  };
  this.state = () => S;
  this.exp = () => expCur;
  this.nodes = () => nodes;
  this.sync = () => syncControls();          // after changing the state from outside (tools/play_shot.html)

  /* ---------- markup ---------- */
  function shellHTML() {
    const chips = text.exps.map(e => `<a class="pl-chip" data-exp="${esc(e.id)}" href="#/play/${esc(e.id)}"><b>${esc(e.id.slice(1))}</b> ${esc(e.short)}</a>`).join("");
    const opt = (o, v) => `<option value="${o[0]}"${o[0] === v ? " selected" : ""}>${esc(o[1])}</option>`;
    const head = compact ? "" : `<div class="phead"><span class="pnum" style="--pc:var(--accent)">▶</span><div><h1>2D tomography playground</h1>
        <div class="psec">Parts 4–7 live, in a vertical slice</div></div></div>
      <div class="lead pl-lead">${text.lead}</div>`;
    const tail = compact
      ? `<details class="x pl-more"><summary>Change the scene, the nodes, the data and the inversion</summary><div class="xb"><div class="pl-ctrl" data-o="ctrl"></div></div></details>
        <p class="pl-full"><a class="btn small" data-o="full" href="#/play">Open the full playground: data table and how it works →</a></p>`
      : `<div class="pl-ctrl" data-o="ctrl"></div>
      <details class="x pl-table"><summary>Data table: every datum, measured and fitted</summary><div class="xb"><div class="tw" data-o="table"></div></div></details>
      <h2 class="grp">How it works</h2>${text.how}
      <h2 class="grp">What the playground leaves out</h2><div class="pl-limits">${text.limits}</div>`;
    return `${head}
      <nav class="pl-chips" aria-label="Guided experiments">${chips}${compact ? `<span class="pl-chips-end"><button type="button" class="btn small" data-act="reset" title="Put this experiment back to its starting scene">↺ Reset</button></span>` : ""}</nav>
      <div class="pl-exp" aria-live="polite"></div>
      <div class="pl-bars">
      <div class="pl-viewbar">
        <label>Colour <select data-v="color">${Object.keys(QTY).map(k => opt([k, QTY[k].label.split(" (")[0]], "")).join("")}</select></label>
        <label>Arrows <select data-v="arrows">${[["dev", "wind minus its mean"], ["total", "total wind"], ["off", "off"]].map(o => opt(o, "")).join("")}</select></label>
        <span class="seg" data-v="right" role="group" aria-label="Right panel">${[["rec", "Reconstruction"], ["err", "Error"], ["std", "Posterior std"]].map(o => `<button type="button" data-val="${o[0]}">${o[1]}</button>`).join("")}</span>
        <label class="chk"><input type="checkbox" data-v="rays"> rays</label>
      </div>
      <div class="pl-viewbar pl-frontbar">
        <label>Fronts <select data-v="fronts" aria-label="Which pulse fronts to draw"></select></label>
        <label>Magnify deviations <select data-v="mag">${[["1", "×1 (true geometry)"], ["10", "×10"], ["30", "×30"], ["100", "×100"]].map(o => opt(o, "")).join("")}</select></label>
        <label class="chk"><input type="checkbox" data-v="spheres"> uniform-field spheres (12)</label>
        <span class="pl-ftime" data-o="ftime"><button type="button" class="btn small" data-act="play">▶ Play</button>
          <input type="range" data-ft min="0.04" max="1.3" step="0.005" aria-label="Time since the pulses were sent">
          <span class="val" data-o="ftv"></span></span>
        <span class="pl-status" data-o="fstat"></span>
      </div>
      </div>
      <div class="pl-panels">
        <figure class="pl-panel"><figcaption class="pl-pt"><b>Truth</b> <span data-o="ttl-l"></span></figcaption>
          <canvas data-panel="truth" tabindex="0" aria-label="True field with nodes; drag nodes, the eddy and the bubble"></canvas>
          <div class="pl-legend" data-o="leg-l"></div></figure>
        <figure class="pl-panel"><figcaption class="pl-pt"><b data-o="ttl-r">Reconstruction</b> <span data-o="ttl-r2"></span></figcaption>
          <canvas data-panel="right" tabindex="0" aria-label="Reconstructed field, error or posterior standard deviation"></canvas>
          <div class="pl-legend" data-o="leg-r"></div></figure>
      </div>
      <p class="pl-key">▲ microphone on a 2 m mast · ⊗ drone · dashed outline: convex hull of the nodes · thin lines: rays (or straight chords) of the measured pairs ·
        <span class="sw sw-b"></span>straight line runs through the ground · <span class="sw sw-n"></span>no direct ray: refraction bends it into the ground</p>
      <p class="pl-key" data-o="tkey" hidden></p>
      <p class="pl-key" data-o="fkey" hidden></p>
      <div class="pl-readout" data-o="readout">Hover over a panel to read values. Drag nodes in either panel; masts slide along the ground. Double-click: add a drone / remove a node.</div>
      <div class="pl-metrics" data-o="metrics"></div>
      ${tail}`;
  }
  function buildControls() {
    const html = CTRL.map(g => `<fieldset class="pl-fs"><legend>${esc(g.group)}</legend>${g.items.map(itemHTML).join("")}</fieldset>`).join("");
    $("[data-o=ctrl]").innerHTML = html;
  }
  function itemHTML(it) {
    const show = it.show ? ` data-show="${esc(it.show)}"` : "";
    if (it.t === "range") return `<label class="pl-rng"${show}><span class="row"><span>${esc(it.label)}</span><span class="val" data-val="${it.k}"></span></span>
      <input type="range" data-k="${it.k}" min="${it.min}" max="${it.max}" step="${it.step}" data-unit="${esc(it.unit)}"></label>`;
    if (it.t === "check") return `<label class="chk"${show}><input type="checkbox" data-k="${it.k}"> ${esc(it.label)}</label>`;
    if (it.t === "seg") return `<div class="pl-row"${show}><span>${esc(it.label)}</span><span class="seg" data-k="${it.k}" role="group" aria-label="${esc(it.label)}">${it.opts.map(o => `<button type="button" data-val="${o[0]}">${esc(o[1])}</button>`).join("")}</span></div>`;
    if (it.t === "select") return `<label class="pl-row"${show}><span>${esc(it.label)}</span><select data-k="${it.k}"${it.num ? " data-num" : ""}>${it.opts.map(o => `<option value="${o[0]}">${esc(o[1])}</option>`).join("")}</select></label>`;
    if (it.t === "button") return `<div class="btns"><button type="button" class="btn small" data-act="${it.act}">${esc(it.label)}</button><span class="pl-status" data-o="st-${it.act}"></span></div>`;
    if (it.t === "layout") return `<label class="pl-row"><span>Layout</span><select data-o="layout">${Object.keys(LAYOUTS).map(k => `<option value="${k}">${esc(LAYOUTS[k].label)}</option>`).join("")}<option value="custom" hidden>Custom</option></select></label>`;
    if (it.t === "nodebtns") return `<div class="btns"><button type="button" class="btn small" data-act="add-mic">+ mast</button>
      <button type="button" class="btn small" data-act="add-drone">+ drone</button>
      <button type="button" class="btn small" data-act="remove">Remove selected</button></div>
      <p class="pl-hint" data-o="nodeinfo"></p>`;
    if (it.t === "loo") return `<div class="pl-loo" data-o="loo" hidden></div>`;
    return "";
  }

  /* ---------- state ---------- */
  function loadExp(id) {
    setPlaying(false);
    expCur = id;
    S = BASE(); EXPS[id](S);
    nextId = 1;                                // node ids seed the noise: every experiment starts with the same draw
    setLayout(S.layout);
    loo = null;
    const e = text.exps.find(x => x.id === id);
    const box = $(".pl-exp");
    const head = e ? `<div class="pl-exph"><h2>${esc(e.title)}</h2><button type="button" class="btn small" data-act="reset">↺ Reset experiment</button></div>` : "";
    if (e && compact) {                        // home page: one line (title and goal) that opens into the walk-through,
      const tpl = document.createElement("template");   // so that the panels stay on the first screen
      tpl.innerHTML = e.html;
      const goal = tpl.content.querySelector(".goal"), gh = goal ? goal.innerHTML : "";
      if (goal) goal.remove();
      const was = box.querySelector("details");
      box.innerHTML = `<details class="x pl-expd"${was && was.open ? " open" : ""}><summary><b>${esc(e.title)}</b><span class="g">${gh}</span></summary><div class="xb">${tpl.innerHTML}</div></details>`;
      const full = $("[data-o=full]");
      if (full) full.setAttribute("href", `#/play/${id}`);
    } else box.innerHTML = e ? head + e.html : "";
    if (MF.typeset) MF.typeset(box);
    root.querySelectorAll(".pl-chip").forEach(a => a.classList.toggle("on", a.dataset.exp === id));
    syncControls();
    schedule(4);
  }
  function setLayout(k) {
    S.layout = k;
    nodes = LAYOUTS[k].nodes.map(n => ({ id: nextId++, kind: n[0], x: n[1], z: n[2] || 0 }));
    sel = -1;
  }
  function syncFronts() {
    if (S.view.fronts.startsWith("n") && !nodes.some(n => "n" + n.id === S.view.fronts)) S.view.fronts = "off";
    const sel_ = $('[data-v="fronts"]');
    const opts = [["off", "off"], ["all", "all nodes, one time"]].concat(nodes.map((n, i) => ["n" + n.id, `node ${i + 1} (${n.kind === "mic" ? "mast" : "drone"}): every 0.1 s`]));
    const html = opts.map(o => `<option value="${o[0]}">${esc(o[1])}</option>`).join("");
    if (sel_.innerHTML !== html) sel_.innerHTML = html;
    $("[data-o=ftime]").hidden = S.view.fronts !== "all";
    const ft = $("[data-ft]");
    ft.value = S.view.ft;
    $("[data-o=ftv]").textContent = `t = ${(+S.view.ft).toFixed(2)} s`;
  }
  function syncControls() {
    syncFronts();
    root.querySelectorAll("[data-k]").forEach(el => {
      const v = getK(S, el.dataset.k);
      if (el.type === "checkbox") el.checked = !!v;
      else if (el.classList.contains("seg")) el.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.val === String(v)));
      else if (el.tagName === "SELECT") { const opts = Array.from(el.options); const o = opts.find(x => Math.abs(+x.value - v) < 0.01) || opts.find(x => x.value === String(v)); if (o) el.value = o.value; }
      else el.value = v;
    });
    root.querySelectorAll("[data-v]").forEach(el => {
      const v = S.view[el.dataset.v];
      if (el.type === "checkbox") el.checked = !!v;
      else if (el.classList.contains("seg")) el.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.val === v));
      else el.value = v;
    });
    $("[data-o=layout]").value = LAYOUTS[S.layout] ? S.layout : "custom";
    root.querySelectorAll("[data-show]").forEach(el => {
      const m = el.dataset.show.match(/^([\w.]+)(!?=)?(.*)$/), v = getK(S, m[1]);
      el.hidden = !(m[2] === "=" ? String(v) === m[3] : m[2] === "!=" ? String(v) !== m[3] : !!v);
    });
    root.querySelectorAll("[data-val]").forEach(el => { if (el.tagName === "SPAN") el.textContent = valText(el.dataset.val); });
  }
  function valText(k) {
    const v = getK(S, k), inp = root.querySelector(`input[data-k="${k}"]`), unit = inp ? inp.dataset.unit : "";
    const step = inp ? +inp.step : 0.1, d = step >= 1 ? 0 : step >= 0.1 ? 1 : step >= 0.01 ? 2 : 3;
    if (k === "truth.stepH") return `${v} m → upper plateau at ${S.truth.stepBase + v} m`;
    if (k === "truth.stepL") return `${v} m (mean slope ${(Math.atan(S.truth.stepH / v) * 180 / Math.PI).toFixed(0)}°)`;
    return (k === "inv.lg" ? `${fmt(v, 1)} (γ = ${fmtG(Math.pow(10, v))})` : fmt(v, d)) + (unit ? " " + unit : "");
  }

  /* ---------- events ---------- */
  function bindEvents() {
    root.addEventListener("input", (e) => {
      const el = e.target;
      if (el.dataset.k && el.type === "range") { setK(S, el.dataset.k, +el.value); afterChange(el.dataset.k); }
      else if (el.hasAttribute("data-ft")) { setPlaying(false); S.view.ft = +el.value; syncFronts(); schedule(0); }
    });
    root.addEventListener("change", (e) => {
      const el = e.target;
      if (el.dataset.k && el.type === "checkbox") { setK(S, el.dataset.k, el.checked); afterChange(el.dataset.k); }
      else if (el.dataset.k && el.tagName === "SELECT") { setK(S, el.dataset.k, el.hasAttribute("data-num") ? +el.value : el.value); afterChange(el.dataset.k); }
      else if (el.dataset.v) {
        S.view[el.dataset.v] = el.type === "checkbox" ? el.checked : el.value;
        if (el.dataset.v === "fronts") { if (el.value !== "all") setPlaying(false); syncFronts(); startFronts(); }
        schedule(0);
      }
      else if (el.dataset.o === "layout") { setLayout(el.value); afterChange("layout"); }
    });
    root.addEventListener("click", (e) => {
      const chip = compact && e.target.closest(".pl-chip");
      if (chip) { e.preventDefault(); loadExp(chip.dataset.exp); return; }   // on the home page experiments switch in place
      const b = e.target.closest("button");
      if (!b || !root.contains(b)) return;
      const segK = b.parentElement.dataset.k, segV = b.parentElement.dataset.v;
      if (segK) { setK(S, segK, b.dataset.val); afterChange(segK); return; }
      if (segV) { S.view[segV] = b.dataset.val; syncControls(); schedule(0); return; }
      const act = b.dataset.act;
      if (act === "play") setPlaying(!playing);
      else if (act === "reseed") { S.data.seed++; schedule(3); }
      else if (act === "auto") autoGamma();
      else if (act === "reset") loadExp(expCur);
      else if (act === "add-mic" || act === "add-drone") addNode(act === "add-mic" ? "mic" : "drone");
      else if (act === "remove") removeNode(sel);
    });
    const tbl = root.querySelector(".pl-table");
    if (tbl) tbl.addEventListener("toggle", () => { if (tbl.open) renderTable(); });
    [cvL, cvR].forEach(cv => {
      cv.addEventListener("pointerdown", onDown);
      cv.addEventListener("pointermove", onMove);
      cv.addEventListener("pointerup", onUp);
      cv.addEventListener("pointercancel", onUp);
      cv.addEventListener("pointerleave", () => { hover = null; readout(); });
      cv.addEventListener("dblclick", onDbl);
      cv.addEventListener("keydown", onKey);
    });
  }
  function afterChange(k) {
    if (k !== "inv.lg") loo = null;          // the leave-out curve belongs to one data set and model
    syncControls();
    schedule(levelOf(k));
  }
  function schedule(lv) {
    level = Math.max(level, lv);
    if (!raf && !dead) raf = requestAnimationFrame(() => { raf = 0; const l = level; level = -1; if (!dead) frame(l); });
  }

  /* ---------- geometry of a panel ---------- */
  // On very wide screens the stylesheet enlarges the whole page (root font size above 100 px, see css/style.css).
  // The panels follow: they are laid out and drawn in page units, and one page unit is ui screen pixels.
  const uiScale = () => Math.max(1, (parseFloat(getComputedStyle(document.documentElement).fontSize) || 100) / 100);
  function geom(cv) {
    const ui = uiScale(), W = (cv.parentElement.clientWidth || 600) / ui, ml = 36, mr = 8, mt = 6, mb = 22;
    const pw = Math.max(120, W - ml - mr), ph = pw * LZ / LX;
    return { W, H: ph + mt + mb, ml, mt, pw, ph, sx: pw / LX, ui };
  }
  const toPx = (g, x, z) => [g.ml + x * g.sx, g.mt + (LZ - z) * g.sx];
  const toXZ = (g, px, py) => [(px - g.ml) / g.sx, LZ - (py - g.mt) / g.sx];
  function evPos(cv, e) { const r = cv.getBoundingClientRect(), ui = uiScale(); return [(e.clientX - r.left) / ui, (e.clientY - r.top) / ui]; }

  /* ---------- pointer ---------- */
  function hit(cv, px, py) {
    const g = geom(cv);
    let best = -1, bd = 14;
    nodes.forEach((n, i) => { const p = toPx(g, n.x, n.z), d = Math.hypot(p[0] - px, p[1] - py); if (d < bd) { bd = d; best = i; } });
    if (best >= 0) return { kind: "node", i: best };
    if (cv === cvL) {
      const t = S.truth;
      if (t.eddy.on) { const p = toPx(g, t.eddy.x, t.eddy.z); if (Math.hypot(p[0] - px, p[1] - py) < 14) return { kind: "eddy" }; }
      if (t.bubble.on) { const p = toPx(g, t.bubble.x, t.bubble.z); if (Math.hypot(p[0] - px, p[1] - py) < 14) return { kind: "bubble" }; }
    }
    return null;
  }
  function onDown(e) {
    const cv = e.currentTarget, [px, py] = evPos(cv, e), h = hit(cv, px, py);
    if (h && h.kind === "node") sel = h.i;
    if (h) {
      drag = Object.assign({ cv }, h);
      try { cv.setPointerCapture(e.pointerId); } catch (err) { /* synthetic or already-released pointer */ }
      e.preventDefault();
    }
    else if (sel >= 0) sel = -1;
    schedule(0);
  }
  function onMove(e) {
    const cv = e.currentTarget, [px, py] = evPos(cv, e), g = geom(cv);
    let [x, z] = toXZ(g, px, py);
    if (drag) {
      x = Math.min(LX - 2, Math.max(2, x)); z = Math.min(LZ - 2, Math.max(0, z));
      if (drag.kind === "node") { const n = nodes[drag.i]; n.x = x; n.z = z; S.layout = "custom"; $("[data-o=layout]").value = "custom"; }
      else { const o = S.truth[drag.kind]; o.x = x; o.z = Math.max(z, (T ? T.ground(x) : 0) + 5); }
      loo = null;
      schedule(4);
      return;
    }
    const h = hit(cv, px, py);
    cv.style.cursor = h ? "grab" : "crosshair";
    hover = x >= 0 && x <= LX && z >= 0 && z <= LZ ? { x, z } : null;
    readout();
  }
  function onUp(e) { if (drag) { try { drag.cv.releasePointerCapture(e.pointerId); } catch (err) { /* already released */ } drag = null; schedule(0); } }
  function onDbl(e) {
    const cv = e.currentTarget, [px, py] = evPos(cv, e), h = hit(cv, px, py);
    if (h && h.kind === "node") { removeNode(h.i); return; }
    const [x, z] = toXZ(geom(cv), px, py);
    if (x > 0 && x < LX && z > 0 && z < LZ) { nodes.push({ id: nextId++, kind: "drone", x, z }); sel = nodes.length - 1; S.layout = "custom"; afterChange("layout"); }
  }
  function onKey(e) {
    if (sel < 0) return;
    const d = e.shiftKey ? 10 : 2, n = nodes[sel];
    const mv = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, d], ArrowDown: [0, -d] }[e.key];
    if (mv) { n.x += mv[0]; n.z += mv[1]; S.layout = "custom"; e.preventDefault(); afterChange("layout"); }
    else if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); removeNode(sel); }
  }
  function addNode(kind) {
    // put it where it is farthest from all other nodes
    let best = null, bd = -1;
    for (let x = 15; x <= LX - 15; x += 10) for (let z = kind === "mic" ? 0 : 30; z <= (kind === "mic" ? 0 : LZ - 15); z += 10) {
      const zz = kind === "mic" ? (T ? T.ground(x) : 0) + PM.MAST : Math.max(z, (T ? T.ground(x) : 0) + 20);
      const d = nodes.reduce((m, n) => Math.min(m, Math.hypot(n.x - x, n.z - zz)), 1e9);
      if (d > bd) { bd = d; best = [x, zz]; }
    }
    nodes.push({ id: nextId++, kind, x: best[0], z: best[1] });
    sel = nodes.length - 1; S.layout = "custom";
    afterChange("layout");
  }
  function removeNode(i) {
    if (i < 0 || i >= nodes.length) return;
    nodes.splice(i, 1); sel = -1; S.layout = "custom";
    afterChange("layout");
  }

  /* ---------- computation ---------- */
  function frame(lv) {
    try {
      if (lv >= 1) compute(lv);
      draw();
    } catch (err) {
      console.error("playground", err);
      lastErr = err.message || String(err);
      $("[data-o=metrics]").innerHTML = `<div class="banner">Computation failed: ${esc(lastErr)}</div>`;
    }
  }
  function compute(lv) {
    const t0 = performance.now();
    if (lv >= 4) {
      const plain = Object.assign({}, S.truth, { ghost: { on: false } });
      const T0 = PM.makeTruth(plain, []);
      PM.placeNodes(T0, nodes);
      T = S.truth.ghost.on ? PM.makeTruth(S.truth, nodes) : T0;
      hull = PM.convexHull(nodes);
      // the true field changes only with the truth parameters (and, through the ghost, with the node positions)
      truthSig = JSON.stringify(S.truth) + (S.truth.ghost.on ? JSON.stringify(nodes.map(n => [n.x, n.z])) : "");
    }
    if (lv >= 3) pairs = PM.synthesize(T, nodes, S.data);
    if (lv >= 2) M = PM.makeModel(PM.makeBasis(S.inv.spacing), T, pairs, { DS: S.data.DS, dir: S.data.dir, loc: S.data.loc, corrS: S.inv.corrS, ground: S.inv.ground });
    sol = PM.solve(M, Math.pow(10, S.inv.lg));
    if (!sol.ok) throw new Error(sol.msg);
    solVer++;
    Gstd = null;
    if (lv >= 4 || !G) gridTruth();
    gridRec();
    metrics = computeMetrics(performance.now() - t0);
    const tbl = root.querySelector(".pl-table");
    if (tbl && tbl.open) renderTable();
    if (S.view.fronts !== "off") startFronts();
  }

  /* ---------- fronts: the expanding spheres, traced through the true and the reconstructed field ---------- */
  const keyOf = (n) => `${n.id}@${n.x.toFixed(3)},${n.z.toFixed(3)}`;
  const keyT = (n) => truthSig + "|" + keyOf(n), keyR = (n) => solVer + "|" + keyOf(n);
  function frontEmitters() {
    if (!S || S.view.fronts === "off") return [];
    if (S.view.fronts === "all") return nodes.slice();
    const n = nodes.find(q => "n" + q.id === S.view.fronts);
    return n ? [n] : [];
  }
  function startFronts() {
    FR.ver++; clearTimeout(FR.timer); FR.off = null;
    const em = frontEmitters(), kt = new Set(em.map(keyT)), kr = new Set(em.map(keyR));
    [FR.truth, FR.rec, FR.recv].forEach((map, i) => { [...map.keys()].forEach(k => { if (!(i ? kr : kt).has(k)) map.delete(k); }); });
    FR.todo = 3 * em.length; FR.done = 0;
    if (!em.length) { fstat(""); return; }
    const v = FR.ver;
    FR.timer = setTimeout(() => frontsStep(v, false), drag ? 250 : 0);   // wait while a node is being dragged
  }
  // computes one missing fan (or receiver set) per call so the page stays responsive; sync: all at once
  function frontsStep(v, sync) {
    if (dead || v !== FR.ver || !T || !sol) return;
    const em = frontEmitters();
    for (;;) {
      let did = false;
      for (const n of em) {
        if (!FR.truth.has(keyT(n))) { FR.truth.set(keyT(n), PM.rayFan(PM.makeRayRHS(T.at), T.at, n, { ground: T.groundAt })); did = true; break; }
        if (!FR.rec.has(keyR(n))) { FR.rec.set(keyR(n), PM.rayFan(PM.modelRHS(M.B, sol.m), PM.modelAt(M.B, sol.m), n, { ground: T.groundAt })); did = true; break; }
        if (!FR.recv.has(keyR(n))) { FR.recv.set(keyR(n), PM.receiverOffsets(T.at, PM.modelAt(M.B, sol.m), n, nodes.filter(q => q !== n), T.groundAt)); did = true; break; }
      }
      if (!did) { FR.off = frontStats(em); fstat(""); schedule(0); return; }
      FR.done = em.reduce((s, n) => s + FR.truth.has(keyT(n)) + FR.rec.has(keyR(n)) + FR.recv.has(keyR(n)), 0);
      if (!sync) { fstat(`tracing fronts… ${FR.done}/${FR.todo}`); schedule(0); FR.timer = setTimeout(() => frontsStep(v, false), 0); return; }
    }
  }
  function fstat(t) { const el = root.querySelector("[data-o=fstat]"); if (el) el.textContent = t; }
  function frontStats(em) {
    let s2 = 0, n = 0, skipped = 0, r2 = 0, rn = 0, rmax = 0;
    em.forEach(q => {
      const a = FR.truth.get(keyT(q)), b = FR.rec.get(keyR(q)), r = FR.recv.get(keyR(q));
      if (a && b) { const o = PM.frontOffset(a, b, a); skipped += o.skipped; if (o.n) { s2 += o.rms * o.rms * o.n; n += o.n; } }
      (r || []).forEach(x => { if (x) { r2 += x.d * x.d; rn++; rmax = Math.max(rmax, Math.abs(x.d)); } });
    });
    return { between: n ? Math.sqrt(s2 / n) : NaN, recv: rn ? Math.sqrt(r2 / rn) : NaN, rmax, rn, n, skipped };
  }
  // front at time t as polylines; each point: [x, z] true and [x, z] drawn, the drawn one with its radial distance from
  // the uniform-field sphere of ref (centre src + U t, radius c t) magnified M times
  function frontLines(fan, ref, t, M) {
    const nr = fan.nr, N = fan.K + 1, kf = t / fan.dtS, k0 = Math.floor(kf + 1e-9), f = kf - k0 > 1e-9 ? kf - k0 : 0;
    if (k0 < 1 || k0 + (f ? 1 : 0) > fan.K) return [];
    const need = k0 + (f ? 1 : 0);
    const Cx = ref.src.x + ref.U[0] * t, Cz = ref.src.z + ref.U[1] * t, R = ref.c * t, gap = Math.max(12, 10 * Math.PI * R / nr);
    const pts = new Array(nr);
    for (let j = 0; j < nr; j++) {
      if (fan.alive[j] < need) { pts[j] = null; continue; }
      const i = j * N + k0;
      let x = fan.X[i], z = fan.Z[i];
      if (f) { x += f * (fan.X[i + 1] - x); z += f * (fan.Z[i + 1] - z); }
      const dx = x - Cx, dz = z - Cz, d = Math.hypot(dx, dz) || 1e-9, r = Math.max(0.15 * R, R + M * (d - R));
      pts[j] = [x, z, Cx + r * dx / d, Cz + r * dz / d];
    }
    // neighbouring live rays are joined (cyclic); a dead ray or a wide gap (diverging rays, fold) breaks the curve
    const d0 = pts.findIndex(p => !p), s0 = d0 < 0 ? 0 : d0 + 1, order = [];
    for (let s = 0; s < nr; s++) order.push((s0 + s) % nr);
    if (d0 < 0) order.push(order[0]);
    const lines = [];
    let cur = [];
    order.forEach(j => {
      const p = pts[j];
      if (!p) { if (cur.length > 1) lines.push(cur); cur = []; return; }
      if (cur.length) { const q = cur[cur.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > gap) { if (cur.length > 1) lines.push(cur); cur = []; } }
      cur.push(p);
    });
    if (cur.length > 1) lines.push(cur);
    return lines;
  }
  function drawFronts(ctx, g, pal, truthPanel) {
    const em = frontEmitters();
    if (!em.length) return;
    const M = +S.view.mag || 1, all = S.view.fronts === "all";
    const times = all ? [+S.view.ft] : Array.from({ length: 13 }, (_, i) => +(0.1 * (i + 1)).toFixed(1));
    const trace = (lines) => {
      ctx.beginPath();
      lines.forEach(l => l.forEach((p, i) => { const q = toPx(g, p[2], p[3]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }));
    };
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    em.forEach(n => {
      const a = FR.truth.get(keyT(n)), b = FR.rec.get(keyR(n));
      if (!a) return;
      times.forEach(t => {
        if (S.view.spheres && truthPanel) {
          const C = toPx(g, a.src.x + a.U[0] * t, a.src.z + a.U[1] * t);
          ctx.beginPath(); ctx.arc(C[0], C[1], a.c * t * g.sx, 0, 2 * Math.PI);
          ctx.setLineDash([2, 4]); halo(ctx, pal, 0.8); ctx.setLineDash([]);
        }
        if (truthPanel) { trace(frontLines(a, a, t, M)); halo(ctx, pal, 1.7); return; }
        trace(frontLines(a, a, t, M)); ctx.setLineDash([5, 4]); halo(ctx, pal, 1); ctx.setLineDash([]);
        if (b) { trace(frontLines(b, a, t, M)); halo(ctx, pal, 1.9); }
      });
    });
  }
  function setPlaying(p) {
    playing = p;
    const b = root.querySelector('[data-act="play"]');
    if (b) b.textContent = p ? "❚❚ Pause" : "▶ Play";
    if (playRaf) { cancelAnimationFrame(playRaf); playRaf = 0; }
    if (p && !dead) { if (+S.view.ft >= FT_MAX - 1e-6) S.view.ft = FT_MIN; playLast = 0; playRaf = requestAnimationFrame(tick); }
  }
  function tick(ts) {                          // all pulses expand together: 0 → 1.3 s in 8 s of screen time
    playRaf = 0;
    if (!playing || dead) return;
    if (S.view.fronts !== "all") { setPlaying(false); return; }
    // at most 50 ms per frame, so that a tab that was hidden resumes where it stopped instead of jumping to the end
    if (playLast) S.view.ft = Math.min(FT_MAX, +S.view.ft + Math.min(ts - playLast, 50) / 1000 * FT_MAX / 8);
    playLast = ts;
    syncFronts(); schedule(0);
    if (+S.view.ft >= FT_MAX) { setPlaying(false); return; }
    playRaf = requestAnimationFrame(tick);
  }
  function gridTruth() {
    const n = GX * GZ, F = [0, 0, 0];
    G = { tu: new Float32Array(n), tw: new Float32Array(n), tc: new Float32Array(n), to: new Float32Array(n),
      ru: new Float32Array(n), rw: new Float32Array(n), rc: new Float32Array(n), ro: new Float32Array(n),
      air: new Uint8Array(n), hull: new Uint8Array(n) };
    let su = 0, sw = 0, na = 0;
    for (let k = 0; k < GZ; k++) for (let i = 0; i < GX; i++) {
      const x = (i + 0.5) * LX / GX, z = (k + 0.5) * LZ / GZ, j = k * GX + i;
      if (z < T.groundAt(x)) continue;
      G.air[j] = 1;
      G.hull[j] = PM.inPoly(hull, x, z) ? 1 : 0;
      T.at(x, z, F);
      G.tc[j] = F[0]; G.tu[j] = F[1]; G.tw[j] = F[2]; G.to[j] = T.vort(x, z);
      su += F[1]; sw += F[2]; na++;
    }
    meanU = na ? [su / na, sw / na] : [0, 0];
  }
  function gridRec() {
    const B = M.B, ev = PM.makeEval(B), o = [0, 0, 0, 0];
    for (let k = 0; k < GZ; k++) for (let i = 0; i < GX; i++) {
      const j = k * GX + i;
      if (!G.air[j]) continue;
      PM.evalModel(B, ev, sol.m, (i + 0.5) * LX / GX, (k + 0.5) * LZ / GZ, o);
      G.rc[j] = C0 + o[0]; G.ru[j] = o[1]; G.rw[j] = o[2]; G.ro[j] = o[3];
    }
  }
  function gridStd() {
    const B = M.B, ev = PM.makeEval(B), o = [0, 0, 0, 0], n = SX * SZ;
    Gstd = { c: new Float32Array(n), u: new Float32Array(n), w: new Float32Array(n), o: new Float32Array(n), air: new Uint8Array(n) };
    for (let k = 0; k < SZ; k++) for (let i = 0; i < SX; i++) {
      const x = (i + 0.5) * LX / SX, z = (k + 0.5) * LZ / SZ, j = k * SX + i;
      if (z < T.groundAt(x) - 4) continue;
      Gstd.air[j] = 1;
      PM.stdAt(sol, ev, x, z, o);
      Gstd.c[j] = o[0]; Gstd.u[j] = o[1]; Gstd.w[j] = o[2]; Gstd.o[j] = o[3];
    }
  }
  function computeMetrics(ms) {
    let eU = 0, eC = 0, nH = 0, eUa = 0, nA = 0, vU = 0;
    for (let j = 0; j < GX * GZ; j++) {
      if (!G.air[j]) continue;
      const du = G.ru[j] - G.tu[j], dw = G.rw[j] - G.tw[j], dc = G.rc[j] - G.tc[j];
      eUa += du * du + dw * dw; nA++;
      if (G.hull[j]) { eU += du * du + dw * dw; eC += dc * dc; nH++; vU += (G.tu[j] - meanU[0]) ** 2 + (G.tw[j] - meanU[1]) ** 2; }
    }
    const cnt = (s) => pairs.filter(p => p.status === s).length;
    return { ms, nH, eU: nH ? Math.sqrt(eU / nH) : NaN, eC: nH ? Math.sqrt(eC / nH) : NaN, eUa: nA ? Math.sqrt(eUa / nA) : NaN,
      vU: nH ? Math.sqrt(vU / nH) : NaN, ok: cnt("ok"), blocked: cnt("blocked"), noray: cnt("noray") };
  }

  /* ---------- leave-pair-out choice of gamma ---------- */
  async function autoGamma() {
    if (looBusy || !M || M.nReal < 4) { $("[data-o=st-auto]").textContent = M && M.nReal < 4 ? "too few data" : ""; return; }
    looBusy = true;
    const st = $("[data-o=st-auto]"), btn = root.querySelector('[data-act="auto"]');
    btn.disabled = true;
    const ySnap = M.rows.map(r => r.y), Mx = M, res = [];
    for (let lg = -3; lg <= 3.001; lg += 0.25) {
      if (dead || M !== Mx) break;
      res.push([+lg.toFixed(2), PM.looScore(Mx, Math.pow(10, lg), ySnap)]);
      st.textContent = `leaving pairs out… ${res.length}/25`;
      await new Promise(r => setTimeout(r, 0));
    }
    btn.disabled = false; looBusy = false;
    if (dead || M !== Mx) { st.textContent = "interrupted: the scene changed"; return; }
    const ok = res.filter(r => isFinite(r[1]));
    if (!ok.length) { st.textContent = "failed"; return; }
    const best = ok.reduce((a, b) => (b[1] < a[1] ? b : a));
    loo = { res: ok, best };
    S.inv.lg = best[0];
    st.textContent = `best log₁₀ γ = ${best[0].toFixed(2)}`;
    syncControls();
    schedule(1);
  }
  function drawLoo() {
    const box = $("[data-o=loo]");
    if (!loo) { box.hidden = true; return; }
    box.hidden = false;
    const W = 260, H = 120, ml = 34, mb = 22, mt = 8, mr = 8, r = loo.res;
    const ys = r.map(p => p[1]), lo = Math.min(...ys), hi = Math.max(...ys), useLog = hi / lo > 20;
    const fy = (v) => (useLog ? Math.log10(v) : v), y0 = fy(lo), y1 = fy(hi) + 1e-12;
    const X = (lg) => ml + (lg + 3) / 6 * (W - ml - mr), Y = (v) => mt + (1 - (fy(v) - y0) / (y1 - y0)) * (H - mt - mb);
    const path = r.map((p, i) => `${i ? "L" : "M"}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join("");
    const b = loo.best;
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Leave-pair-out error against log10 gamma">
      <line class="pl-ax" x1="${ml}" y1="${H - mb}" x2="${W - mr}" y2="${H - mb}"/>
      ${[-3, -2, -1, 0, 1, 2, 3].map(t => `<text class="pl-tk" x="${X(t)}" y="${H - mb + 13}" text-anchor="middle">${t}</text>`).join("")}
      <text class="pl-tk" x="${ml - 4}" y="${Y(lo) + 4}" text-anchor="end">${lo.toFixed(2)}</text>
      <text class="pl-tk" x="${ml - 4}" y="${Y(hi) + 4}" text-anchor="end">${hi.toFixed(hi > 100 ? 0 : 1)}</text>
      <path d="${path}" fill="none" stroke="${scales ? scales.line : "#2a78d6"}" stroke-width="2"/>
      ${r.map(p => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="4" fill="${scales ? scales.line : "#2a78d6"}" stroke="var(--panel)" stroke-width="1.5"><title>log₁₀ γ = ${p[0]}: mean square ${p[1].toFixed(3)}</title></circle>`).join("")}
      <circle cx="${X(b[0])}" cy="${Y(b[1])}" r="7.5" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
      <text class="pl-tk" x="${X(b[0])}" y="${Math.max(Y(b[1]) - 11, 10)}" text-anchor="middle">best</text>
    </svg><div class="pl-hint">Leave-pair-out mean square (per datum, in units of σ²${useLog ? ", log scale" : ""}) against log₁₀ γ.</div>`;
  }

  /* ---------- drawing ---------- */
  function css(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }
  function isDark() {
    const t = document.documentElement.getAttribute("data-theme");
    return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function draw() {
    if (!G || !sol) return;
    const d = isDark();
    if (!scales || d !== dark) { dark = d; scales = buildScales(dark); }
    const ink = css("--ink"), panel = css("--panel"), muted = css("--muted"), panel2 = css("--panel2"), accent = css("--accent");
    const pal = { ink, panel, muted, panel2, accent };
    const q = S.view.color, right = S.view.right;
    // values of the chosen quantity
    const val = (u, w, c, o) => q === "speed" ? Math.hypot(u, w) : q === "u" ? u : q === "w" ? w : q === "vort" ? o : c;
    const tv = new Float32Array(GX * GZ), rv = new Float32Array(GX * GZ);
    let lo = Infinity, hi = -Infinity;
    for (let j = 0; j < GX * GZ; j++) {
      if (!G.air[j]) continue;
      tv[j] = val(G.tu[j], G.tw[j], G.tc[j], G.to[j]); rv[j] = val(G.ru[j], G.rw[j], G.rc[j], G.ro[j]);
      lo = Math.min(lo, tv[j]); hi = Math.max(hi, tv[j]);
      if (right === "rec") { lo = Math.min(lo, rv[j]); hi = Math.max(hi, rv[j]); }
    }
    const left = scaleFor(q, lo, hi);
    let rightScale, rightVals = rv, rightGrid = { nx: GX, nz: GZ, air: G.air, canvas: off };
    if (right === "rec") rightScale = left;
    else if (right === "err") {
      const ev = new Float32Array(GX * GZ); let m = 0;
      for (let j = 0; j < GX * GZ; j++) {
        if (!G.air[j]) continue;
        ev[j] = q === "speed" ? Math.hypot(G.ru[j] - G.tu[j], G.rw[j] - G.tw[j]) : Math.abs(rv[j] - tv[j]);
        m = Math.max(m, ev[j]);
      }
      rightVals = ev; rightScale = { lut: scales.unc, lo: 0, hi: m || 1e-9, kind: "unc" };
    } else {
      if (!Gstd) gridStd();
      const n = SX * SZ, sv = new Float32Array(n); let m = 0;
      for (let j = 0; j < n; j++) {
        if (!Gstd.air[j]) continue;
        sv[j] = q === "speed" ? Math.hypot(Gstd.u[j], Gstd.w[j]) : q === "u" ? Gstd.u[j] : q === "w" ? Gstd.w[j] : q === "vort" ? Gstd.o[j] : Gstd.c[j];
        m = Math.max(m, sv[j]);
      }
      rightVals = sv; rightScale = { lut: scales.unc, lo: 0, hi: m || 1e-9, kind: "unc" };
      rightGrid = { nx: SX, nz: SZ, air: Gstd.air, canvas: offS };
    }
    // arrows: shared scale from the truth
    const arrows = S.view.arrows === "off" ? null : arrowSet();
    paint(cvL, { vals: tv, scale: left, grid: { nx: GX, nz: GZ, air: G.air, canvas: off }, arrows: arrows && arrows.t, pal, truth: true });
    paint(cvR, { vals: rightVals, scale: rightScale, grid: rightGrid, arrows: right === "rec" && arrows ? arrows.r : null, pal, truth: false });
    const unit = QTY[q].unit;
    legend($("[data-o=leg-l]"), left, QTY[q].label, unit, arrows);
    const rl = right === "rec" ? QTY[q].label : right === "err" ? (q === "speed" ? "error |U_rec − U_true|" : `error |Δ${q === "vort" ? "ω" : q}|`) : `posterior std of ${q === "speed" ? "U (√(σ_u² + σ_w²))" : q === "vort" ? "ω" : q}`;
    legend($("[data-o=leg-r]"), rightScale, rl, unit, right === "rec" ? arrows : null);
    $("[data-o=ttl-r]").textContent = right === "rec" ? "Reconstruction" : right === "err" ? "Error" : "Posterior std (46)";
    const ftxt = S.view.fronts === "all" ? ` · fronts at t = ${(+S.view.ft).toFixed(2)} s` : "";
    $("[data-o=ttl-r2]").textContent = (right === "std" ? "— how well the data pin the field down" : right === "err" ? "— reconstruction minus truth"
      : S.data.noise ? "— from the noisy data only" : "— from the data only") + ftxt;
    $("[data-o=ttl-l]").textContent = `— ${S.data.model === "ray" ? "rays" : "chords"} of all measured pairs${ftxt}`;
    const fk = $("[data-o=fkey]"), fon = S.view.fronts !== "off";
    fk.hidden = !fon;
    if (fon) {
      const em = frontEmitters(), M = +S.view.mag || 1;
      fk.textContent = (S.view.fronts === "all" ? `Fronts of all ${em.length} nodes at one time t, all pulses sent at t = 0 (▶ Play). `
        : `Fronts of node ${nodes.indexOf(em[0]) + 1} every 0.1 s. `) + "Truth panel: true fronts (solid). Right panel: reconstructed fronts (solid) over the true ones (dashed). "
        + (S.view.spheres ? "Dotted (truth panel): the uniform-field sphere of each emitter, (12). " : "")
        + (M > 1 ? `Each front's distance from that sphere is magnified ×${M}; at ×1 the true geometry shows how tiny the morphing is.` : "True geometry (×1).");
    }
    const tk = $("[data-o=tkey]"), tt = S.truth;
    tk.hidden = tt.terrain !== "step";
    if (tt.terrain === "step") {
      tk.textContent = `Plateau step: the lower plateau lies ${tt.stepBase} m above sea level (z = 0 in the picture). The slope runs from ${T.tr.x1.toFixed(0)} to ${T.tr.x2.toFixed(0)} m along the ground. `
        + `The upper plateau levels off toward ${tt.stepBase + tt.stepH} m above sea level (z = ${tt.stepH} m); at the right edge it has reached z = ${T.ground(LX).toFixed(1)} m, because a potential flow approaches its upper level only gradually.`;
    }
    drawMetrics();
    drawLoo();
    readout();
    nodeInfo();
  }
  function scaleFor(q, lo, hi) {
    if (!isFinite(lo)) { lo = 0; hi = 1; }
    const signed = q === "w" || q === "vort" || (q === "u" && lo < 0 && hi > 0 && -lo > 0.15 * hi);
    if (signed) { const m = Math.max(Math.abs(lo), Math.abs(hi)) || 1e-9; return { lut: scales.div, lo: -m, hi: m, kind: "div" }; }
    if (hi - lo < 1e-9) { lo -= 0.5; hi += 0.5; }
    return { lut: scales.seq, lo, hi, kind: "seq" };
  }
  function arrowSet() {
    const B = M.B, ev = PM.makeEval(B), o = [0, 0, 0, 0], F = [0, 0, 0], step = 25, t = [], r = [];
    const sub = S.view.arrows === "dev" ? meanU : [0, 0];
    let vmax = 0;
    for (let x = step / 2; x < LX; x += step) for (let z = step / 2; z < LZ; z += step) {
      if (z < T.groundAt(x) + 4) continue;
      T.at(x, z, F); const tu = F[1] - sub[0], tw = F[2] - sub[1];
      PM.evalModel(B, ev, sol.m, x, z, o); const ru = o[1] - sub[0], rw = o[2] - sub[1];
      t.push([x, z, tu, tw]); r.push([x, z, ru, rw]);
      vmax = Math.max(vmax, Math.hypot(tu, tw));
    }
    curArrowMax = Math.max(vmax, 0.3);       // one arrow scale for both panels, set by the truth
    return { t, r, vmax: curArrowMax, sub, step };
  }
  function paint(cv, P) {
    const g = geom(cv), dpr = (window.devicePixelRatio || 1) * g.ui;      // backing-store pixels per page unit
    cv.style.height = g.H * g.ui + "px";
    if (cv.width !== Math.round(g.W * dpr) || cv.height !== Math.round(g.H * dpr)) { cv.width = Math.round(g.W * dpr); cv.height = Math.round(g.H * dpr); }
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, g.W, g.H);
    ctx.fillStyle = P.pal.panel; ctx.fillRect(0, 0, g.W, g.H);
    // field image
    const { nx, nz, air, canvas } = P.grid, oc = canvas.getContext("2d"), img = oc.createImageData(nx, nz), sc = P.scale;
    for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) {
      const j = k * nx + i, p = 4 * ((nz - 1 - k) * nx + i);
      if (!air[j]) { img.data[p + 3] = 0; continue; }
      const t = Math.min(1, Math.max(0, (P.vals[j] - sc.lo) / (sc.hi - sc.lo))), li = 3 * Math.round(t * 255);
      img.data[p] = sc.lut[li]; img.data[p + 1] = sc.lut[li + 1]; img.data[p + 2] = sc.lut[li + 2]; img.data[p + 3] = 255;
    }
    oc.putImageData(img, 0, 0);
    ctx.save();
    ctx.beginPath(); ctx.rect(g.ml, g.mt, g.pw, g.ph); ctx.clip();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(canvas, g.ml, g.mt, g.pw, g.ph);
    // fronts (under the ground, which hides magnified points that dip below it)
    if (S.view.fronts !== "off") drawFronts(ctx, g, P.pal, P.truth);
    // ground
    ctx.beginPath();
    for (let x = 0; x <= LX; x += 2) { const p = toPx(g, x, T.groundLine[x]); x ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
    ctx.lineTo(g.ml + g.pw, g.mt + g.ph + 2); ctx.lineTo(g.ml, g.mt + g.ph + 2); ctx.closePath();
    ctx.fillStyle = P.pal.panel2; ctx.fill();
    ctx.strokeStyle = P.pal.muted; ctx.lineWidth = 1.5; ctx.stroke();
    // hull
    if (hull.length >= 3) {
      ctx.beginPath(); hull.forEach((h, i) => { const p = toPx(g, h[0], h[1]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath();
      ctx.setLineDash([5, 4]); halo(ctx, P.pal, 1); ctx.setLineDash([]);
    }
    if (P.truth && S.view.rays) drawRays(ctx, g, P.pal);
    if (P.arrows) drawArrows(ctx, g, P.arrows, P.pal);
    if (P.truth) drawHandles(ctx, g, P.pal);
    drawNodes(ctx, g, P.pal);
    ctx.restore();
    // frame and ticks
    ctx.strokeStyle = P.pal.muted; ctx.lineWidth = 1; ctx.strokeRect(g.ml + 0.5, g.mt + 0.5, g.pw - 1, g.ph - 1);
    ctx.fillStyle = P.pal.muted; ctx.font = "11px system-ui,-apple-system,'Segoe UI',sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    for (let x = 0; x <= LX; x += 100) ctx.fillText(x === LX ? `${x} m` : String(x), Math.min(g.ml + x * g.sx, g.W - 18), g.mt + g.ph + 5);
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    for (let z = 0; z <= LZ; z += 100) ctx.fillText(String(z), g.ml - 5, g.mt + (LZ - z) * g.sx);
    ctx.save(); ctx.translate(10, g.mt + g.ph / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = "center"; ctx.fillText("z (m)", 0, 0); ctx.restore();
  }
  function halo(ctx, pal, w) {         // a line readable on any field colour: surface halo, then ink
    const lw = ctx.lineWidth;
    ctx.strokeStyle = pal.panel; ctx.lineWidth = w + 2.5; ctx.globalAlpha = 0.75; ctx.stroke();
    ctx.globalAlpha = 1; ctx.strokeStyle = pal.ink; ctx.lineWidth = w; ctx.stroke(); ctx.lineWidth = lw;
  }
  function drawRays(ctx, g, pal) {
    pairs.forEach(pr => {
      const sel_ = sel >= 0 && (pr.i === sel || pr.j === sel);
      ctx.beginPath();
      if (pr.status === "ok" && pr.pathF) { const pts = pr.pathF; for (let k = 0; k < pts.length; k += 2) { const p = toPx(g, pts[k], pts[k + 1]); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } }
      else { const a = toPx(g, pr.a.x, pr.a.z), b = toPx(g, pr.b.x, pr.b.z); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
      if (pr.status === "ok") { ctx.strokeStyle = pal.ink; ctx.globalAlpha = sel_ ? 0.85 : 0.32; ctx.lineWidth = sel_ ? 1.6 : 1; ctx.stroke(); ctx.globalAlpha = 1; }
      else {
        ctx.setLineDash(pr.status === "blocked" ? [6, 4] : [2, 3]);
        ctx.strokeStyle = pr.status === "blocked" ? STATUS.critical : STATUS.warning; ctx.lineWidth = 1.6; ctx.stroke(); ctx.setLineDash([]);
      }
    });
  }
  function drawArrows(ctx, g, list, pal) {
    const sc = (0.92 * 25 * g.sx) / curArrowMax;
    list.forEach(([x, z, u, w]) => {
      const L = Math.hypot(u, w) * sc;
      if (L < 1.5) return;
      const p = toPx(g, x, z), dx = u * sc, dy = -w * sc, ex = p[0] + dx / 2, ey = p[1] + dy / 2, h = Math.min(6, 0.4 * L), an = Math.atan2(dy, dx);
      ctx.beginPath(); ctx.moveTo(p[0] - dx / 2, p[1] - dy / 2); ctx.lineTo(ex, ey);
      ctx.moveTo(ex - h * Math.cos(an - 0.45), ey - h * Math.sin(an - 0.45)); ctx.lineTo(ex, ey); ctx.lineTo(ex - h * Math.cos(an + 0.45), ey - h * Math.sin(an + 0.45));
      ctx.lineCap = "round"; ctx.lineJoin = "round"; halo(ctx, pal, 1.4);
    });
  }
  function drawHandles(ctx, g, pal) {
    const t = S.truth;
    [["eddy", t.eddy], ["bubble", t.bubble]].forEach(([k, o]) => {
      if (!o.on) return;
      const p = toPx(g, o.x, o.z);
      ctx.beginPath(); ctx.arc(p[0], p[1], o.R * g.sx, 0, 2 * Math.PI); ctx.setLineDash([3, 4]); halo(ctx, pal, 1); ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(p[0], p[1], 6, 0, 2 * Math.PI); ctx.fillStyle = pal.panel; ctx.fill(); ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.beginPath();
      if (k === "eddy") { ctx.moveTo(p[0] - 6, p[1]); ctx.lineTo(p[0] + 6, p[1]); ctx.moveTo(p[0], p[1] - 6); ctx.lineTo(p[0], p[1] + 6); }
      else { ctx.arc(p[0], p[1], 2.5, 0, 2 * Math.PI); }
      ctx.stroke();
    });
  }
  function drawNodes(ctx, g, pal) {
    ctx.font = "bold 11px system-ui,-apple-system,'Segoe UI',sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "bottom";
    nodes.forEach((n, i) => {
      const p = toPx(g, n.x, n.z);
      if (i === sel) { ctx.beginPath(); ctx.arc(p[0], p[1], 11, 0, 2 * Math.PI); ctx.strokeStyle = pal.accent; ctx.lineWidth = 2.5; ctx.stroke(); }
      ctx.beginPath();
      if (n.kind === "mic") { ctx.moveTo(p[0], p[1] - 7); ctx.lineTo(p[0] + 6.5, p[1] + 4.5); ctx.lineTo(p[0] - 6.5, p[1] + 4.5); ctx.closePath(); }
      else ctx.arc(p[0], p[1], 6, 0, 2 * Math.PI);
      ctx.fillStyle = pal.panel; ctx.fill(); ctx.strokeStyle = pal.ink; ctx.lineWidth = 2; ctx.stroke();
      if (n.kind === "drone") { ctx.beginPath(); ctx.moveTo(p[0] - 3, p[1] - 3); ctx.lineTo(p[0] + 3, p[1] + 3); ctx.moveTo(p[0] + 3, p[1] - 3); ctx.lineTo(p[0] - 3, p[1] + 3); ctx.lineWidth = 1.3; ctx.stroke(); }
      const lx = p[0] + 8, ly = p[1] - 5;
      ctx.lineWidth = 3; ctx.strokeStyle = pal.panel; ctx.strokeText(String(i + 1), lx, ly); ctx.fillStyle = pal.ink; ctx.fillText(String(i + 1), lx, ly);
    });
  }
  function legend(el, sc, label, unit, arrows) {
    const n = 7, ticks = [];
    for (let k = 0; k < n; k += 3) ticks.push(sc.lo + (sc.hi - sc.lo) * k / (n - 1));
    const d = Math.max(0, Math.min(4, 2 - Math.floor(Math.log10(Math.max(Math.abs(sc.hi - sc.lo), 1e-9)))));
    const grad = [];
    for (let k = 0; k <= 10; k++) { const li = 3 * Math.round(k / 10 * 255); grad.push(`rgb(${sc.lut[li]},${sc.lut[li + 1]},${sc.lut[li + 2]}) ${k * 10}%`); }
    const arrowTxt = arrows ? `<span class="pl-arr">Arrows: ${S.view.arrows === "dev" ? `wind minus its mean (${fmt(arrows.sub[0], 1)}, ${fmt(arrows.sub[1], 1)}) m/s` : "total wind"}; longest = ${arrows.vmax.toFixed(1)} m/s</span>` : "";
    el.innerHTML = `<div class="pl-bar" style="background:linear-gradient(90deg,${grad.join(",")})"></div>
      <div class="pl-ticks"><span>${fmt(ticks[0], d)}</span><span>${fmt(ticks[1], d)}</span><span>${fmt(ticks[2], d)}</span></div>
      <div class="pl-lab">${esc(label)} (${esc(unit)})${sc.kind === "div" ? " · blue negative, red positive" : ""} ${arrowTxt}</div>`;
  }
  function drawMetrics() {
    const m = metrics, nd = sol.nData, nm = M.B.n, x2 = nd ? sol.chi2 / nd : NaN;
    const chip = (k, v, t) => `<div class="pl-stat" title="${esc(t)}"><span>${k}</span><b>${v}</b></div>`;
    const x2cls = !isFinite(x2) || !S.data.noise ? "" : x2 > 2 ? " warn" : x2 < 0.5 ? " low" : " good";
    const x2txt = !isFinite(x2) ? "" : !S.data.noise ? "noise off: σ only weights" : x2 > 2 ? "misfit above the noise" : x2 < 0.5 ? "fit below the noise" : "fits the noise";
    $("[data-o=metrics]").innerHTML = [
      chip("Nodes · pairs", `${nodes.length} · ${m.ok}${m.blocked ? ` <small>(${m.blocked} blocked)</small>` : ""}${m.noray ? ` <small>(${m.noray} no direct ray)</small>` : ""}`, "Pairs with data. Blocked: the straight line runs through the ground. No direct ray: refraction bends every ray between the two nodes into the ground (shadow zone)"),
      chip("Data N_d : unknowns N_m", `${nd} : ${nm}`, "Counting as in (41): data per window against coefficients (ψ and δc)"),
      `<div class="pl-stat${x2cls}" title="Data misfit per datum; ≈ 1 when the data are fitted to their noise level"><span>χ²/N_d</span><b>${isFinite(x2) ? x2.toFixed(2) : "—"}</b><small>${x2txt}</small></div>`,
      chip("Wind error in hull", isFinite(m.eU) ? `${m.eU.toFixed(2)} m/s` : "—", "RMS of |U_rec − U_true| inside the convex hull of the nodes"),
      chip("Wind varies by", isFinite(m.vU) ? `${m.vU.toFixed(2)} m/s` : "—", "RMS of |U_true − mean| inside the hull: the signal the error compares with"),
      chip("c error in hull", isFinite(m.eC) ? `${m.eC.toFixed(3)} m/s` : "—", "RMS of c_rec − c_true inside the hull"),
      chip("Wind error, whole slice", isFinite(m.eUa) ? `${m.eUa.toFixed(2)} m/s` : "—", "RMS over everything above the ground, including extrapolation"),
      S.view.fronts !== "off" ? chip("Front offset (RMS)", !frontEmitters().length || (FR.off && !isFinite(FR.off.between)) ? "—"
        : FR.off ? `${FR.off.between.toFixed(2)} m <small>between nodes · ${isFinite(FR.off.recv) ? FR.off.recv.toFixed(2) : "—"} m at the receivers`
          + `${FR.off.skipped > 0.05 * (FR.off.n + FR.off.skipped) ? ` · ${Math.round(100 * FR.off.skipped / (FR.off.n + FR.off.skipped))}% of front points unmatched` : ""}</small>`
        : "<small>tracing…</small>",
        "Radial distance between the reconstructed and the true fronts of the drawn emitters, RMS over the whole expansion (t = 0.06–1.3 s every 20 ms, not only the time on the slider); at the receivers: arrival-time difference × c₀ of two-point rays in both fields") : "",
      chip("Compute", `${m.ms.toFixed(0)} ms`, "Truth, data (rays), matrix and solve for the last change")
    ].join("");
  }
  function nodeInfo() {
    const el = $("[data-o=nodeinfo]");
    if (!el) return;
    el.textContent = sel >= 0 ? `Selected: node ${sel + 1} (${nodes[sel].kind === "mic" ? "mast" : "drone"}) at x = ${nodes[sel].x.toFixed(0)} m, z = ${nodes[sel].z.toFixed(0)} m. Arrow keys move it (Shift: 10 m), Delete removes it.`
      : "Click a node to select it; drag to move it.";
  }
  function readout() {
    const el = $("[data-o=readout]");
    if (!hover || !T || !sol) return;
    const { x, z } = hover;
    if (z < T.groundAt(x)) { el.textContent = `x = ${x.toFixed(0)} m, z = ${z.toFixed(0)} m: below the ground`; return; }
    const F = [0, 0, 0], o = [0, 0, 0, 0], s = [0, 0, 0, 0];
    T.at(x, z, F);
    PM.evalModel(M.B, PM.makeEval(M.B), sol.m, x, z, o);
    let std = "";
    if (S.view.right === "std") { PM.stdAt(sol, PM.makeEval(M.B), x, z, s); std = ` · ±σ: u ${s[1].toFixed(2)}, w ${s[2].toFixed(2)}, c ${s[0].toFixed(3)}`; }
    el.textContent = `x = ${x.toFixed(0)} m, z = ${z.toFixed(0)} m · truth: u ${F[1].toFixed(2)}, w ${F[2].toFixed(2)} m/s, c ${F[0].toFixed(2)} m/s · reconstruction: u ${o[1].toFixed(2)}, w ${o[2].toFixed(2)}, c ${(C0 + o[0]).toFixed(2)}${std}`;
  }
  function renderTable() {
    if (!sol) return;
    const fit = new Map();
    M.rows.slice(0, M.nReal).forEach(r => { if (!fit.has(r.pair)) fit.set(r.pair, {}); fit.get(r.pair)[r.tag] = [r.y, PM.predict(r, sol.m)]; });
    const cell = (v, scale, d) => (v ? `${(v[0] * scale).toFixed(d)} <span class="fit">${(v[1] * scale).toFixed(d)}</span>` : "—");
    const rows = pairs.map((p, k) => {
      const f = fit.get(k) || {};
      const st = p.status === "ok" ? "" : p.status === "blocked" ? "blocked by the ground" : p.status === "noray" ? "no direct ray above the ground (refraction)" : p.status;
      return `<tr><td>${p.i + 1}–${p.j + 1}</td><td>${p.L.toFixed(0)}</td>${st ? `<td colspan="7">${st}</td>` : `<td>${cell(f.D, 1, 3)}</td><td>${cell(f.S, 1, 3)}</td><td>${cell(f.thF, 1000, 2)}</td><td>${cell(f.thB, 1000, 2)}</td><td>${cell(f.locF, 1, 3)}</td><td>${cell(f.locB, 1, 3)}</td><td>${p.sDS.toFixed(3)}</td>`}</tr>`;
    }).join("");
    $("[data-o=table]").innerHTML = `<table class="t pl-tbl"><thead><tr><th>Pair i–j</th><th>L (m)</th><th>D (m/s)</th><th>S − c₀ + U⊥² term (m/s)</th>
      <th>n̂·ê at j (mrad)</th><th>n̂·ê at i (mrad)</th><th>loc at j (m/s)</th><th>loc at i (m/s)</th><th>σ_D,S</th></tr></thead><tbody>${rows}</tbody></table>
      <p class="pl-hint">Each cell: measured value, then <span class="fit">the reconstruction's prediction</span>. Directions are the deflection of the arriving front from the chord, (27); "loc" is 1/|p| − c₀, (31).</p>`;
  }
}
})();
