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
  step: { label: "Plateau step: 5 masts + 3 drones", nodes: [["mic", 25], ["mic", 95], ["mic", 165], ["mic", 280], ["mic", 375], ["drone", 60, 110], ["drone", 200, 150], ["drone", 340, 150]] },
  build: { label: "Builder: 3 masts + 4 drones", nodes: [["mic", 60], ["mic", 200], ["mic", 340], ["drone", 25, 90], ["drone", 130, 170], ["drone", 270, 170], ["drone", 375, 90]] },
  ground: { label: "Ground only: 5 masts", nodes: [["mic", 20], ["mic", 110], ["mic", 200], ["mic", 290], ["mic", 380]] },
  row: { label: "Drones in a row: 5", nodes: [["drone", 30, 140], ["drone", 115, 140], ["drone", 200, 140], ["drone", 285, 140], ["drone", 370, 140]] }
};
const BASE = () => ({
  mode: "guided",                                          // "build": the flow builder (stacked fields, palettes)
  truth: { terrain: "flat", h0: 40, a: 80, U0: 4, profile: "uniform", alpha: 0.2,
    elems: [], core: 15,                                   // building blocks {type, x, z, q, beta} and their core radius (m)
    stepBase: 500, stepH: 40, stepL: 120, stepX: 170,      // plateau step: lower level (m a.s.l., labels only), height, slope
    eddy: { on: false, x: 200, z: 100, R: 35, V: 3 }, bubble: { on: false, x: 270, z: 70, R: 40, dC: 1.5 },
    cGround: 0.5, cGrad: -0.006, checker: { mode: "off", size: 80, amp: 2 }, ghost: { on: false, amp: 1.5, beta: 0.6 } },
  layout: "basic",
  data: { model: "ray", DS: true, dir: true, loc: true, noise: true, sD: 0.1, sTh: 1, sLoc: 0.15, seed: 1 },
  inv: { spacing: 25, lg: 0, corrS: true, ground: false },
  view: { color: "speed", arrows: "dev", right: "rec", rays: true, lines: false, fronts: "off", mag: "30", spheres: true, ft: 0.6 }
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
  e8: (s) => { s.truth.terrain = "step"; s.truth.U0 = 6; s.layout = "step"; },
  build: (s) => { s.mode = "build"; s.truth.U0 = 8; s.truth.profile = "shear"; s.truth.alpha = 0.2; s.layout = "build";
    s.view.arrows = "off"; s.view.lines = true; }
};
/* The flow builder (mode "build"). A palette button arms a tool; the next click in the field places it.
   Building blocks are the entries of the table of potential-flow singularities (model: makeTruth in play_model.js). */
const TOOLS = {
  source: { type: "source", q: 400, label: "Source", what: "source", tip: "Source (Quelle), F = (Q/2π) ln(Z − Z₀) with Q > 0: air streams out of the point, speed Q/(2πr)." },
  sink: { type: "source", q: -400, label: "Sink", what: "sink", tip: "Sink (Senke), F = (Q/2π) ln(Z − Z₀) with Q < 0: air streams into the point." },
  vccw: { type: "vortex", q: 400, label: "Vortex ↺", what: "vortex", tip: "Potential vortex (Potentialwirbel), F = −i (Γ/2π) ln(Z − Z₀) with Γ > 0: counter-clockwise, speed Γ/(2πr)." },
  vcw: { type: "vortex", q: -400, label: "Vortex ↻", what: "vortex", tip: "Potential vortex (Potentialwirbel), F = −i (Γ/2π) ln(Z − Z₀) with Γ < 0: clockwise." },
  dipole: { type: "dipole", q: 3000, beta: 0, label: "Dipole", what: "dipole", tip: "Dipole (Dipol), F = −(μ/2π) e^{iβ}/(Z − Z₀): a jet along its axis with a return flow on both sides. Turned against the wind it pushes the wind aside like a cylinder." },
  stag: { type: "stag", q: 0.01, label: "Stagnation flow", what: "stagnation flow", tip: "Stagnation-point flow (Staupunktströmung), F = (a/2)(Z − x₀)², centred on the ground: for a > 0 the air sinks and spreads sideways, for a < 0 it flows together and rises." },
  mic: { node: "mic", label: "Microphone", what: "microphone", tip: "Microphone on a 2 m mast. It stands on the ground below the point you click." },
  drone: { node: "drone", label: "Drone", what: "drone", tip: "Drone. It hovers where you click, at least 8 m above the ground." }
};
const ELEM = {
  source: { sym: "Q", unit: "m²/s", max: 1000, step: 20, d: 0, name: (q) => (q < 0 ? "Sink" : "Source"), slider: "Strength Q of the source (negative: sink)" },
  vortex: { sym: "Γ", unit: "m²/s", max: 1000, step: 20, d: 0, name: (q) => (q < 0 ? "Vortex ↻" : "Vortex ↺"), slider: "Circulation Γ of the vortex (positive: counter-clockwise)" },
  dipole: { sym: "μ", unit: "m³/s", max: 8000, step: 100, d: 0, name: () => "Dipole", slider: "Moment μ of the dipole" },
  stag: { sym: "a", unit: "1/s", max: 0.03, step: 0.001, d: 3, name: (q) => (q < 0 ? "Stagnation flow ↑" : "Stagnation flow ↓"), slider: "Strain rate a of the stagnation flow (positive: air sinks and spreads)" }
};
const svgIcon = (body) => `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">${body}</svg>`;
const ICON = {
  source: svgIcon('<circle cx="8" cy="8" r="6"/><path d="M8 4.8v6.4M4.8 8h6.4"/>'),
  sink: svgIcon('<circle cx="8" cy="8" r="6"/><path d="M4.8 8h6.4"/>'),
  vccw: svgIcon('<path d="M12.33 10.5A5 5 0 1 0 8 13"/><path d="M6 11.2L8.4 13L6 14.8"/>'),
  vcw: svgIcon('<g transform="matrix(-1 0 0 1 16 0)"><path d="M12.33 10.5A5 5 0 1 0 8 13"/><path d="M6 11.2L8.4 13L6 14.8"/></g>'),
  dipole: svgIcon('<circle cx="8" cy="8" r="6"/><path d="M4.5 8h7M9.3 5.8L11.5 8L9.3 10.2"/>'),
  stag: svgIcon('<path d="M8 2v6.5M5.8 6.3L8 8.5L10.2 6.3M2 13.5c3.6 0 6-1.6 6-5M14 13.5c-3.6 0-6-1.6-6-5"/>'),
  mic: svgIcon('<path d="M8 2.6L13.4 12.6H2.6Z"/>'),
  drone: svgIcon('<circle cx="8" cy="8" r="5.6"/><path d="M5.6 5.6l4.8 4.8M10.4 5.6l-4.8 4.8"/>')
};
// terrain presets of the builder: only the ground changes, so the same nodes and building blocks can be compared on each
const PRESETS = { flat: { label: "Flat", terrain: "flat" }, step: { label: "Plateau step", terrain: "step" }, hill: { label: "Hill", terrain: "hill" } };
const MAX_ELEMS = 8, MAX_NODES = 10, ELEM_H = 5;           // builder limits; a building block stays ELEM_H metres above the ground
// Missions of the builder: goals that the page checks by itself after every update. c = { sc: score in % (−1 if there
// is none), blocks: the building blocks with a strength, terrain, depth(block): how far inside the hull of the nodes
// the block sits (m, negative outside), low: the number of drones less than LOW_H metres above the ground,
// cyl: a dipole against the wind closes a body }.
// std: the mission compares scores, and a score is easy to move with a slider (a steeper profile, no noise, a broad
// core). Such a mission counts only while the settings in STD_KEYS are those of the start; terrain, nodes, blocks and
// the noise seed are the player's moves.
// A score goal must also name what the player has to do, and it must survive the noise: the score of one scene
// scatters by 2 to 3 points from one noise draw to the next. Over 40 draws (WORKFLOW.md, "Mission layouts") the scene
// of the start gives 81 to 86 % on flat ground and 81 to 89 % on the step, and two low drones lift the median by 6 and
// 3 points. So missions 1 and 3 ask for the two low drones and for a score that a sensible layout of them reaches in
// about nine of ten draws (flat: 36 to 40 of 40; step: 34 or 35 of 40, with a third drone above the slope 39). Two low
// drones in a corner reach it in about half of the draws, the scene of the start never. The vortex mission asks for
// the vortex as the only block, on flat ground, inside the hull.
// Each of these rules closes a way in which a mission had completed by itself: a clockwise vortex scores 74 % with
// the nodes of the start (it turns with the shear, so the variation is larger and the same error weighs less), any
// second block that adds variation does the same, a vortex on the hill top is cancelled by its mirror image, a vortex
// outside the hull hardly counts, the exponent α = 0.5 alone gives 93 %, a hull lifted off the ground 91 %, and a
// lucky noise draw 89 % on the step.
// The text of the card says "missions 1 to 3": keep the std missions first. selfTest() replays the layouts that must
// solve a mission and the loopholes that must not.
const LOW_H = 40;
const MISSIONS = [
  { id: "bl", std: true, name: "Boundary layer", text: `on flat ground with no building block, reach 87 % with two drones less than ${LOW_H} m above the ground`,
    hint: "The wind changes fastest close to the ground, where only the three masts listen. Add two drones 20 to 30 m above the ground.",
    ok: c => c.terrain === "flat" && !c.blocks.length && c.low >= 2 && c.sc >= 87 },
  { id: "vortex", std: true, name: "Catch a vortex", text: "on flat ground, reach 70 % with a vortex ↺ of at least 400 m²/s as the only block, 30 m or more inside the hull",
    hint: "The seven nodes of the start are too far apart for a core of 15 m. Place three drones around the vortex, new ones or ones you move there: two low ones left and right of it and one above.",
    ok: c => c.terrain === "flat" && c.sc >= 70 && c.blocks.length === 1 && c.blocks[0].type === "vortex" && c.blocks[0].q >= 400 && c.depth(c.blocks[0]) >= 30 },
  { id: "step", std: true, name: "Plateau step", text: `on the plateau step with no building block, reach 88 % with two drones less than ${LOW_H} m above the ground`,
    hint: "The same idea over terrain: put one drone low over each plateau. The crest hides the microphones from each other, so a third drone above the slope helps.",
    ok: c => c.terrain === "step" && !c.blocks.length && c.low >= 2 && c.sc >= 88 },
  { id: "cyl", name: "Cylinder", text: "close a body with a dipole against the wind",
    hint: "Profile Uniform, wind 4 m/s, core radius 8 m. Then a dipole of 8000 m³/s with its axis at 180°: the body has the radius √(μ/(2πU)).",
    ok: c => c.cyl },
];
const STD_KEYS = ["truth.profile", "truth.U0", "truth.alpha", "truth.cGround", "truth.cGrad", "truth.core",
  "data.model", "data.DS", "data.dir", "data.loc", "data.noise", "data.sD", "data.sTh", "data.sLoc",
  "inv.spacing", "inv.lg", "inv.corrS", "inv.ground"];
const missionDone = {};                                     // reached in this visit (shared by the home page and the full page)
const DEFAULT_EXP = "build";
// the builder's own wind and terrain controls (side column); in guided mode the same state is set in the "Scene" group below
const SIDE = [
  { group: "Wind", items: [
    { t: "range", k: "truth.U0", label: "Wind at 100 m, from the left", min: 0, max: 12, step: 0.5, unit: "m/s" },
    { t: "seg", k: "truth.profile", label: "Profile", opts: [["shear", "Boundary layer"], ["uniform", "Uniform"]] },
    { t: "range", k: "truth.alpha", label: "Exponent α of the boundary layer", min: 0.1, max: 0.5, step: 0.05, unit: "", show: "truth.profile=shear" }
  ] },
  { group: "Terrain and blocks", items: [
    { t: "range", k: "truth.h0", label: "Hill height", min: 10, max: 60, step: 1, unit: "m", show: "truth.terrain=hill" },
    { t: "range", k: "truth.stepH", label: "Step height", min: 10, max: 80, step: 1, unit: "m", show: "truth.terrain=step" },
    { t: "range", k: "truth.stepL", label: "Slope length", min: 80, max: 240, step: 5, unit: "m", show: "truth.terrain=step" },
    { t: "range", k: "truth.core", label: "Core radius of the blocks", min: 8, max: 40, step: 1, unit: "m" }
  ] }
];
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
    { t: "seg", k: "truth.terrain", label: "Terrain", opts: [["flat", "Flat"], ["hill", "Hill"], ["step", "Plateau step"]], show: "mode=guided" },
    { t: "range", k: "truth.h0", label: "Hill height", min: 10, max: 60, step: 1, unit: "m", show: "mode=guided&truth.terrain=hill" },
    { t: "range", k: "truth.stepBase", label: "Lower plateau, above sea level (labels only)", min: 0, max: 3000, step: 10, unit: "m", show: "mode=guided&truth.terrain=step" },
    { t: "range", k: "truth.stepH", label: "Step height", min: 10, max: 80, step: 1, unit: "m", show: "mode=guided&truth.terrain=step" },
    { t: "range", k: "truth.stepL", label: "Slope length", min: 80, max: 240, step: 5, unit: "m", show: "mode=guided&truth.terrain=step" },
    { t: "range", k: "truth.U0", label: "Wind U₀ (+ = to the right)", min: -10, max: 10, step: 0.5, unit: "m/s", show: "mode=guided" },
    { t: "seg", k: "truth.profile", label: "Profile", opts: [["uniform", "Uniform"], ["shear", "Boundary layer"]], show: "mode=guided" },
    { t: "range", k: "truth.alpha", label: "Profile exponent α (1: linear shear)", min: 0.1, max: 1, step: 0.05, unit: "", show: "mode=guided&truth.profile=shear" },
    { t: "check", k: "truth.eddy.on", label: "Eddy (drag ⊕)", show: "mode=guided" },
    { t: "range", k: "truth.eddy.V", label: "Eddy swirl V", min: -6, max: 6, step: 0.5, unit: "m/s", show: "mode=guided&truth.eddy.on" },
    { t: "range", k: "truth.eddy.R", label: "Eddy radius R", min: 15, max: 80, step: 1, unit: "m", show: "mode=guided&truth.eddy.on" },
    { t: "range", k: "truth.cGround", label: "δc at the ground", min: -2, max: 2, step: 0.1, unit: "m/s" },
    { t: "range", k: "truth.cGrad", label: "∂c/∂z", min: -0.02, max: 0.02, step: 0.001, unit: "1/s" },
    { t: "check", k: "truth.bubble.on", label: "Warm bubble (drag ◎)", show: "mode=guided" },
    { t: "range", k: "truth.bubble.dC", label: "Bubble δc", min: -3, max: 3, step: 0.1, unit: "m/s", show: "mode=guided&truth.bubble.on" },
    { t: "range", k: "truth.bubble.R", label: "Bubble radius", min: 15, max: 80, step: 1, unit: "m", show: "mode=guided&truth.bubble.on" },
    { t: "seg", k: "truth.checker.mode", label: "Checkerboard", opts: [["off", "Off"], ["wind", "Wind"], ["c", "Sound speed"]], show: "mode=guided" },
    { t: "range", k: "truth.checker.size", label: "Cell size ℓ", min: 30, max: 150, step: 5, unit: "m", show: "mode=guided&truth.checker.mode!=off" },
    { t: "range", k: "truth.checker.amp", label: "Amplitude", min: 0.5, max: 4, step: 0.1, unit: "m/s", show: "mode=guided&truth.checker.mode!=off" },
    { t: "check", k: "truth.ghost.on", label: "Ghost: invisible potential flow", show: "mode=guided" },
    { t: "range", k: "truth.ghost.amp", label: "Ghost peak speed", min: 0.5, max: 4, step: 0.1, unit: "m/s", show: "mode=guided&truth.ghost.on" }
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
const QUICK_KEYS = new Set(["truth.U0", "truth.alpha", "truth.core"]);   // sliders of the true field that leave the terrain alone: quick updates, see frame()
const getK = (o, k) => k.split(".").reduce((a, p) => a[p], o);
function setK(o, k, v) { const p = k.split("."), last = p.pop(); p.reduce((a, q) => a[q], o)[last] = v; }
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (v, d) => (Math.abs(v) < 0.5 * Math.pow(10, -d) ? 0 : v).toFixed(d);

/* =========================================================================
   4) The page
   ========================================================================= */
let inst = null;
let stdS = null;                            // the builder's scene as it starts: the reference for STD_KEYS
const stdState = () => stdS || (stdS = (() => { const s = BASE(); EXPS.build(s); return s; })());
let savedBuild = null;                      // the builder scene of this visit: the home page and #/play/build show the same one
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
    const out = [], p = new Playground(host, "e2", { ephemeral: true });
    // pair counts that the texts in content/playground.js quote: a change of the model or of a layout must not pass unnoticed
    const QUOTED = { e8: { ok: 22, blocked: 6, noray: 0 }, build: { ok: 18, blocked: 0, noray: 3 } };
    Object.keys(EXPS).forEach(id => {
      try {
        p.loadExp(id);
        const r = p.flush(), r2 = p.flush({ right: "std" }), r3 = p.flush({ right: "err", color: "c" });
        const err = r.err || r2.err || r3.err, q = QUOTED[id];
        const bad = q && Object.keys(q).some(k => r.pairs[k] !== q[k]) ? `pairs ok/blocked/no ray = ${r.pairs.ok}/${r.pairs.blocked}/${r.pairs.noray}, but the text quotes ${q.ok}/${q.blocked}/${q.noray}` : "";
        out.push({ exp: id, ok: !err && !bad && isFinite(r.chi2), msg: err || bad || `χ²/N = ${r.chi2.toFixed(2)}, wind error in hull ${r.eU.toFixed(3)} m/s`, r });
      } catch (e) { out.push({ exp: id, ok: false, msg: e.message }); }
    });
    p.destroy();
    try {                                      // the builder: every building block, every preset, every view
      const c = new Playground(host, "build", { compact: true, ephemeral: true });
      const r0 = c.flush(null, 4);
      ["source", "sink", "vccw", "vcw", "dipole", "stag"].forEach((k, i) => c.addElem(k, 60 + 55 * i, 50 + 25 * (i % 3)));
      const r1 = c.flush({ arrows: "total" }, 4);
      c.preset("step");
      const r2 = c.flush({ right: "err" }, 4);
      c.preset("hill");
      const r3 = c.flush({ right: "std", color: "vort" }, 4);
      const nl = c.streamlines().t.length, placed = c.elems().length, notes = c.notes();
      // the cylinder of the text: uniform 4 m/s, core 8 m, dipole 8000 m³/s against the wind → that mission, and only that one
      c.loadExp("build", true);
      const st = c.state(); st.truth.profile = "uniform"; st.truth.U0 = 4; st.truth.core = 8;
      const k = c.addElem("dipole", 200, 100); c.elems()[k].q = 8000; c.elems()[k].beta = Math.PI;
      c.sync(); const r4 = c.flush(null, 4), miss = c.missions().join();
      // the missions: what used to complete by itself must not, and the layouts noted in WORKFLOW.md must still solve them
      const scene = (fn) => { c.loadExp("build", true); c.flush(null, 4); fn(); c.sync(); const r = c.flush(null, 4); return r.err ? "error: " + r.err : c.missions().join(); };
      const drones = (a) => a.forEach(q => c.addNodeAt("drone", q[0], q[1]));
      const none = "false,false,false,false";
      const mi = [
        [scene(() => c.addElem("vcw", 200, 90)), none],                                   // clockwise: 74 % by itself
        [scene(() => c.addElem("vccw", 360, 160)), none],                                 // at the rim of the hull
        [scene(() => { c.state().truth.alpha = 0.5; }), none],                            // a steeper profile: 93 %
        [scene(() => { c.addElem("vccw", 200, 90); c.elems()[c.addElem("stag", 200, 0)].q = 0.02; }), none],   // a second block adds variation: 79 %
        [scene(() => { c.preset("hill"); c.flush(null, 4); c.addElem("vccw", 220, 49); }), none],              // on the hill top: 70 %
        [scene(() => { [6, 2, 1, 0].forEach(i => c.nodes().splice(i, 1)); }), none],      // three drones above 90 m: 91 %
        [scene(() => { c.preset("step"); c.flush(null, 4); drones([[200, 70]]); }), none], // one high drone, lucky draw: 91 %
        [scene(() => drones([[130, 25], [270, 25]])), "true,false,false,false"],
        [scene(() => { c.addElem("vccw", 200, 90); drones([[170, 50], [230, 50], [200, 130]]); }), "false,true,false,false"],
        [scene(() => { c.preset("step"); c.flush(null, 4); drones([[100, 20], [200, 70], [300, 55]]); }), "false,false,true,false"],
      ];
      const okMiss = miss === "false,false,false,true" && mi.every(q => q[0] === q[1]);
      // a quick update (a dragged block) leaves the measurement as it was; the full update that follows must give
      // exactly what a fresh computation of the same scene gives
      c.loadExp("build", true);
      const kq = c.addElem("vccw", 200, 90); const rq0 = c.flush(null, 4);
      c.elems()[kq].x = 230;
      const lag = c.quick(), rq1 = c.flush(), lag2 = c.stale();
      c.loadExp("build", true); c.addElem("vccw", 230, 90); const rq2 = c.flush(null, 4);
      const okQuick = lag === true && lag2 === false && rq1.eU !== rq0.eU && rq1.eU === rq2.eU && rq1.chi2 === rq2.chi2 && !rq1.err && !rq2.err;
      c.destroy();
      const err = r0.err || r1.err || r2.err || r3.err || r4.err;
      const fin = [r0, r1, r2, r3, r4].every(r => isFinite(r.chi2) && isFinite(r.eU));
      const okNotes = notes.length === 6 && notes.every(t => typeof t === "string" && t.length > 10);
      out.push({ exp: "builder", ok: !err && fin && placed === 6 && nl > 8 && okNotes && okMiss && okQuick,
        msg: err || `${placed} blocks, ${nl} streamlines, ${notes.length} notes, missions ${miss} | ${mi.map(q => q[0]).join(" | ")}${okMiss ? "" : " (NOT as expected)"}; quick update ${okQuick ? "ok" : `FAILED (${lag}, ${lag2}, ${rq0.eU}, ${rq1.eU}, ${rq2.eU})`}; wind error in hull ${r0.eU.toFixed(3)} (boundary layer only), ${r1.eU.toFixed(3)} (six blocks) m/s`, r: r0 });
    } catch (e) { out.push({ exp: "builder", ok: false, msg: e.message }); }
    try {                                      // the compact home-page version: mount, switch experiment, compute
      const c = new Playground(host, "e8", { compact: true, ephemeral: true });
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
  // no: the badge of the chip and of the sidebar entry (the number of a guided experiment, a mark for the builder)
  const exps = Array.from(tpl.content.querySelectorAll("section[data-exp]")).map(s => ({
    id: s.dataset.exp, no: /^e[0-9]+$/.test(s.dataset.exp) ? s.dataset.exp.slice(1) : "✦",
    title: s.dataset.title || s.dataset.exp, short: s.dataset.short || s.dataset.exp, html: s.innerHTML }));
  return { lead: part("lead"), how: part("how"), limits: part("limits"), exps };
}

function Playground(root, expId, opt) {
  const PM = MF.playModel, LX = PM.LX, LZ = PM.LZ, C0 = PM.C0;
  const compact = !!(opt && opt.compact);
  const ephemeral = !!(opt && opt.ephemeral);                // self-test instances neither read nor write the saved builder scene
  const GX = 100, GZ = 50, SX = 50, SZ = 25;                 // field grid (4 m) and error-bar grid (8 m)
  const text = parseText();
  let S = null, nodes = [], nextId = 1, sel = -1, expCur = null;
  let tool = null, selE = -1, undo = null, flashT = 0;       // builder: armed palette tool, selected building block, one-step undo
  const SL = { sig: null, t: [], ver: -1, r: [] };           // streamlines of the true and of the reconstructed field
  const RC = { sig: null, map: new Map() };                  // noise-free pair data of the current true field (PM.synthesize)
  let quickOnly = false, stale = false, settleT = 0;         // staged update while a building block moves, see frame()
  const SETTLE = 110;                                        // ms without a further move before the measurement follows
  const build = () => !!S && S.mode === "build";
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
  root.classList.add("pl-root");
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

  this.loadExp = (id, fresh) => loadExp(id && EXPS[id] ? id : DEFAULT_EXP, fresh);
  this.destroy = () => {
    dead = true; cancelAnimationFrame(raf); cancelAnimationFrame(playRaf); clearTimeout(FR.timer); clearTimeout(flashT); clearTimeout(settleT);
    ro.disconnect(); document.removeEventListener("mfat:theme", onTheme);
  };
  this.flush = (view, lv) => {                // run the pending update now (self-test, console experiments)
    if (view) { Object.assign(S.view, view); syncControls(); if (view.fronts) startFronts(); }
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    const l = Math.max(level, lv || 0, stale ? 4 : 0, 0); level = -1; quickOnly = false; lastErr = null;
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
  this.sync = () => { syncControls(); renderSel(); };   // after changing the state from outside (tools/shot.py scripts)
  // the builder, for tests and console experiments
  this.addElem = (key, x, z) => { if (level >= 4) runNow(4); const i = addElem(key, x, z); if (i >= 0) afterChange("truth.elems"); renderSel(); return i; };
  this.addNodeAt = (kind, x, z) => { if (level >= 4) runNow(4); const i = addNodeAt(kind, x, z); if (i >= 0) afterChange("layout"); renderSel(); return i; };
  this.preset = (k) => preset(k);
  this.arm = (k) => toolClick(k, false);
  this.tool = () => tool;
  this.elems = () => S.truth.elems;
  this.selection = () => ({ node: sel, elem: selE });
  this.streamlines = () => { if (T && sol) streamlines(); return SL; };
  this.geom = (which) => geom(which === "right" ? cvR : cvL);
  this.notes = () => S.truth.elems.map(elemNote);            // the lecture line of every building block
  this.missions = () => missNow.slice();                     // which missions the current scene fulfils
  this.quick = () => {                                       // what a dragged block triggers: field 1 now, the measurement later
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    level = -1; quickOnly = false; frame(4, true);
    return stale;
  };
  this.stale = () => stale;                                  // true while field 2 and the score wait for the measurement

  /* ---------- markup ---------- */
  function shellHTML() {
    const chips = text.exps.map(e => `<a class="pl-chip" data-exp="${esc(e.id)}" href="#/play/${esc(e.id)}"><b>${esc(e.no)}</b> ${esc(e.short)}</a>`).join("");
    const opt = (o, v) => `<option value="${o[0]}"${o[0] === v ? " selected" : ""}>${esc(o[1])}</option>`;
    const tools = (keys, label) => `<span class="pl-tools" role="group" aria-label="${label}" data-show="mode=build">${keys.map(k =>
      `<button type="button" class="pl-tool" data-tool="${k}" aria-pressed="false" title="${esc(TOOLS[k].tip)}">${ICON[k]}<span>${esc(TOOLS[k].label)}</span></button>`).join("")}</span>`;
    const head = compact ? "" : `<div class="phead"><span class="pnum" style="--pc:var(--accent)">▶</span><div><h1>2D tomography playground</h1>
        <div class="psec">Parts 4–7 live, in a vertical slice</div></div></div>
      <div class="lead pl-lead">${text.lead}</div>`;
    const tail = compact
      ? `<details class="x pl-more"><summary>Change the nodes, the data and the inversion</summary><div class="xb"><div class="pl-ctrl" data-o="ctrl"></div></div></details>
        <p class="pl-full"><a class="btn small" data-o="full" href="#/play">Open the full playground: data table and how it works →</a></p>`
      : `<div class="pl-ctrl" data-o="ctrl"></div>
      <details class="x pl-table"><summary>Data table: every datum, measured and fitted</summary><div class="xb"><div class="tw" data-o="table"></div></div></details>
      <h2 class="grp">How it works</h2>${text.how}
      <h2 class="grp">What the playground leaves out</h2><div class="pl-limits">${text.limits}</div>`;
    return `${head}
      <nav class="pl-chips" aria-label="Builder and guided experiments">${chips}${compact ? `<span class="pl-chips-end"><button type="button" class="btn small" data-act="reset" title="Put this experiment back to its starting scene">↺ Reset</button></span>` : ""}</nav>
      <div class="pl-bbar" data-show="mode=build">
        <span class="pl-bl">Terrain</span>
        <span class="seg" data-preset role="group" aria-label="Terrain preset">${Object.keys(PRESETS).map(k => `<button type="button" data-val="${k}">${esc(PRESETS[k].label)}</button>`).join("")}</span>
        <span class="pl-bend">
          <button type="button" class="btn small" data-act="undo" title="Take back the last removal, terrain change, clearing or reset">↶ Undo</button>
          <button type="button" class="btn small" data-act="clear" title="Remove all building blocks; wind, terrain and nodes stay">Clear blocks</button>
          <button type="button" class="btn small" data-act="reset" title="Back to the starting scene: flat ground, boundary-layer wind, no building blocks">↺ Reset</button>
          ${compact ? `<a class="btn small" href="#/play/e1">Guided experiments →</a>` : ""}
        </span>
      </div>
      <div class="pl-exp" aria-live="polite"></div>
      <div class="pl-main">
      <div class="pl-bars">
      <div class="pl-viewbar">
        <label>Colour <select data-v="color">${Object.keys(QTY).map(k => opt([k, QTY[k].label.split(" (")[0]], "")).join("")}</select></label>
        <label class="chk"><input type="checkbox" data-v="lines"> streamlines</label>
        <label>Arrows <select data-v="arrows">${[["dev", "wind minus its mean"], ["total", "total wind"], ["off", "off"]].map(o => opt(o, "")).join("")}</select></label>
        <span class="pl-vl" data-show="mode=build">Field 2 shows</span>
        <span class="seg" data-v="right" role="group" aria-label="Right panel">${[["rec", "Reconstruction"], ["err", "Error"], ["std", "Posterior std"]].map(o => `<button type="button" data-val="${o[0]}">${o[1]}</button>`).join("")}</span>
        <label class="chk"><input type="checkbox" data-v="rays"> rays</label>
      </div>
      <div class="pl-viewbar pl-frontbar" data-show="mode=guided">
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
        <figure class="pl-panel"><figcaption class="pl-pt"><span class="pl-ptt"><b data-o="ttl-l0">Truth</b> <span data-o="ttl-l"></span></span>${tools(["source", "sink", "vccw", "vcw", "dipole", "stag"], "Add a building block to the wind field")}</figcaption>
          <canvas data-panel="truth" tabindex="0"></canvas>
          <div class="pl-selbar" data-o="sel-t" data-show="mode=build"></div>
          <div class="pl-legend" data-o="leg-l"></div></figure>
        <figure class="pl-panel"><figcaption class="pl-pt"><span class="pl-ptt"><b data-o="ttl-r">Reconstruction</b> <span data-o="ttl-r2"></span></span>${tools(["mic", "drone"], "Add a microphone or a drone")}</figcaption>
          <canvas data-panel="right" tabindex="0"></canvas>
          <div class="pl-selbar" data-o="sel-m" data-show="mode=build"></div>
          <div class="pl-legend" data-o="leg-r"></div></figure>
        <div class="pl-legends" data-show="mode=build"><div class="pl-legend" data-o="leg-b1"></div><div class="pl-legend" data-o="leg-b2"></div></div>
      </div>
      <div class="pl-readout" data-o="readout"></div>
      <aside class="pl-side" data-show="mode=build" aria-label="Score, wind and terrain of the builder">
        <div class="pl-score" data-o="score"></div>
        <div class="pl-miss" data-o="miss" aria-live="polite"></div>
        ${SIDE.map(g => `<fieldset class="pl-fs"><legend>${esc(g.group)}</legend>${g.items.map(itemHTML).join("")}</fieldset>`).join("")}
      </aside>
      </div>
      <p class="pl-key">▲ microphone on a 2 m mast · ⊗ drone · dashed outline: convex hull of the nodes · thin lines: rays (or straight chords) of the measured pairs ·
        <span class="sw sw-b"></span>straight line runs through the ground · <span class="sw sw-n"></span>no direct ray above the ground in at least one direction (refraction: shadow zone)</p>
      <p class="pl-key" data-show="mode=build">Field 1: ⊕ source · ⊖ sink · ↺ ↻ vortex · → dipole (the arrow is its axis) · ⊥ stagnation flow on the ground · dotted circle: the smoothed core of the selected block ·
        small grey marks: the nodes of field 2 · lines with arrowheads: streamlines</p>
      <p class="pl-key" data-o="tkey" hidden></p>
      <p class="pl-key" data-o="fkey" hidden></p>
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
  function loadExp(id, fresh, keepUndo) {
    setPlaying(false);
    expCur = id;
    S = BASE(); EXPS[id](S);
    nextId = 1;                                // node ids seed the noise: every experiment starts with the same draw
    setLayout(S.layout);
    tool = null; selE = -1; hover = null;
    if (!keepUndo) undo = null;
    if (S.mode === "build" && savedBuild && !fresh && !ephemeral) restore(savedBuild);   // carry on with the scene built earlier
    loo = null;
    const bm = S.mode === "build";
    root.classList.toggle("pl-build", bm);
    cvL.setAttribute("aria-label", bm ? "Field 1, your wind field: choose a building block above, then click here to place it; drag a block to move it"
      : "True field with nodes; drag nodes, the eddy and the bubble");
    cvR.setAttribute("aria-label", bm ? "Field 2, the measured wind field, with the microphones and drones; drag them to move them"
      : "Reconstructed field, error or posterior standard deviation");
    const e = text.exps.find(x => x.id === id);
    const box = $(".pl-exp"), main = $(".pl-main");
    if (bm) main.appendChild(box); else main.before(box);  // the builder keeps its two fields at the top: its text stands beside them
    const head = e ? `<div class="pl-exph"><h2>${esc(e.title)}</h2>${bm ? "" : `<button type="button" class="btn small" data-act="reset">↺ Reset experiment</button>`}</div>` : "";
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
    $("[data-o=readout]").textContent = bm ? "Hover over a field to read the true and the measured wind at that point."
      : "Hover over a panel to read values. Drag nodes in either panel; masts slide along the ground. Double-click: add a drone / remove a node.";
    if (MF.typeset) MF.typeset(box);
    root.querySelectorAll(".pl-chip").forEach(a => a.classList.toggle("on", a.dataset.exp === id));
    syncControls(); renderSel();
    schedule(4);
  }
  const snapshot = () => JSON.stringify({ S, nodes, nextId });
  function restore(json) {
    const o = JSON.parse(json);
    S = o.S; nodes = o.nodes; nextId = o.nextId; sel = -1; selE = -1; tool = null; loo = null; drag = null;
  }
  function pushUndo() { if (build()) undo = snapshot(); }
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
    root.querySelectorAll("[data-show]").forEach(el => {     // conditions joined by "&": path, path=value or path!=value
      el.hidden = !el.dataset.show.split("&").every(c => {
        const m = c.match(/^([a-zA-Z0-9_.]+)(!?=)?(.*)$/), v = getK(S, m[1]);
        return m[2] === "=" ? String(v) === m[3] : m[2] === "!=" ? String(v) !== m[3] : !!v;
      });
    });
    root.querySelectorAll("[data-val]").forEach(el => { if (el.tagName === "SPAN") el.textContent = valText(el.dataset.val); });
    // the builder: presets, palettes, undo
    root.querySelectorAll("[data-preset] button").forEach(b => b.classList.toggle("on", b.dataset.val === S.truth.terrain));
    root.querySelectorAll("[data-tool]").forEach(b => {
      const t = TOOLS[b.dataset.tool], on = tool === b.dataset.tool;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false");
      b.disabled = t.type ? S.truth.elems.length >= MAX_ELEMS : nodes.length >= MAX_NODES;
    });
    const ub = root.querySelector('[data-act="undo"]');
    if (ub) ub.disabled = !undo;
    root.classList.toggle("pl-arm-t", !!tool && !!TOOLS[tool].type);
    root.classList.toggle("pl-arm-m", !!tool && !TOOLS[tool].type);
    root.classList.toggle("pl-hold", !!tool || sel >= 0 || selE >= 0);
    if (build()) elVals();
  }
  function valText(k) {
    const v = getK(S, k), inp = root.querySelector(`input[data-k="${k}"]`), unit = inp ? inp.dataset.unit : "";
    const step = inp ? +inp.step : 0.1, d = step >= 1 ? 0 : step >= 0.1 ? 1 : step >= 0.01 ? 2 : 3;
    if (k === "truth.stepH") return build() ? `${v} m` : `${v} m → far downstream ${S.truth.stepBase + v} m a.s.l.`;
    if (k === "truth.stepL") {               // the ground gains less than H along the slope (it reaches H only far downstream)
      const tr = PM.makeTerrain("step", 0, 80, { H: S.truth.stepH, L: v, xm: S.truth.stepX }), rise = PM.groundZ(tr, tr.x2) - PM.groundZ(tr, tr.x1);
      return `${v} m (rises ${rise.toFixed(0)} m: ${(Math.atan(rise / v) * 180 / Math.PI).toFixed(0)}°)`;
    }
    return (k === "inv.lg" ? `${fmt(v, 1)} (γ = ${fmtG(Math.pow(10, v))})` : fmt(v, d)) + (unit ? " " + unit : "");
  }

  /* ---------- events ---------- */
  function bindEvents() {
    root.addEventListener("input", (e) => {
      const el = e.target;
      if (el.dataset.k && el.type === "range") { setK(S, el.dataset.k, +el.value); afterChange(el.dataset.k, QUICK_KEYS.has(el.dataset.k)); }
      else if (el.hasAttribute("data-ft")) { setPlaying(false); S.view.ft = +el.value; syncFronts(); schedule(0); }
      else if (el.hasAttribute("data-elq") || el.hasAttribute("data-elb")) {     // strength and axis of the selected building block
        const en = S.truth.elems[selE];
        if (!en) return;
        if (el.hasAttribute("data-elq")) en.q = +el.value; else en.beta = +el.value * Math.PI / 180;
        elVals(); loo = null; schedule(4, true);
      }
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
      if (b.dataset.tool) { toolClick(b.dataset.tool, e.detail === 0); return; }   // detail 0: pressed with the keyboard
      if (b.parentElement.hasAttribute("data-preset")) { preset(b.dataset.val); return; }
      const segK = b.parentElement.dataset.k, segV = b.parentElement.dataset.v;
      if (segK) { setK(S, segK, b.dataset.val); afterChange(segK); return; }
      if (segV) { S.view[segV] = b.dataset.val; syncControls(); schedule(0); return; }
      const act = b.dataset.act;
      if (act === "play") setPlaying(!playing);
      else if (act === "reseed") { S.data.seed++; schedule(3); }
      else if (act === "auto") autoGamma();
      else if (act === "reset") { if (build()) { pushUndo(); loadExp(expCur, true, true); } else loadExp(expCur); }
      else if (act === "clear") clearElems();
      else if (act === "undo") undoLast();
      else if (act === "std") restoreStd();
      else if (act === "el-remove") removeElem(selE);
      else if (act === "add-mic" || act === "add-drone") addNode(act === "add-mic" ? "mic" : "drone");
      else if (act === "remove") removeNode(sel);
    });
    root.addEventListener("keydown", (e) => {              // Esc: put the armed tool down, then drop the selection
      if (e.key !== "Escape" || !build()) return;
      if (tool) tool = null; else if (sel >= 0 || selE >= 0) { sel = -1; selE = -1; } else return;
      syncControls(); renderSel(); schedule(0);
    });
    const tbl = root.querySelector(".pl-table");
    if (tbl) tbl.addEventListener("toggle", () => { if (tbl.open) renderTable(); });
    [cvL, cvR].forEach(cv => {
      cv.addEventListener("pointerdown", onDown);
      cv.addEventListener("pointermove", onMove);
      cv.addEventListener("pointerup", onUp);
      cv.addEventListener("pointercancel", onUp);
      cv.addEventListener("pointerleave", () => { hover = null; readout(); if (tool) schedule(0); });
      cv.addEventListener("dblclick", onDbl);
      cv.addEventListener("keydown", onKey);
    });
  }
  function afterChange(k, quick) {
    if (k !== "inv.lg") loo = null;          // the leave-out curve belongs to one data set and model
    syncControls();
    schedule(levelOf(k), quick);
  }
  // quick: the caller only moved a building block or a slider of the true field. If nothing else is waiting, the next
  // frame then redraws field 1 alone and the measurement follows when the pointer rests (see frame()).
  function schedule(lv, quick) {
    if (lv >= 1) quickOnly = !!quick && (quickOnly || level < 1);
    level = Math.max(level, lv);
    if (!raf && !dead) raf = requestAnimationFrame(() => { raf = 0; const l = level, q = quickOnly; level = -1; quickOnly = false; if (!dead) frame(l, q); });
  }
  function setStale(v) { stale = v; root.classList.toggle("pl-lag", v); }
  // An update at once, without waiting for the next animation frame. The timer that ends a quick phase uses it: a
  // page that is covered or embedded may get no animation frame while nothing moves, and the score must not hang.
  function runNow(lv) {
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    const l = Math.max(level, lv); level = -1; quickOnly = false;
    frame(l);
  }

  /* ---------- geometry of a panel ---------- */
  // On very wide screens the stylesheet enlarges the whole page (root font size above 100 px, see css/style.css).
  // The panels follow: they are laid out and drawn in page units, and one page unit is ui screen pixels.
  const uiScale = () => Math.max(1, (parseFloat(getComputedStyle(document.documentElement).fontSize) || 100) / 100);
  function geom(cv) {
    // builder: field 1 has no x labels of its own; field 2 right below it carries them
    const ui = uiScale(), W = (cv.parentElement.clientWidth || 600) / ui, ml = 36, mr = 8, mt = 6, mb = build() && cv === cvL ? 7 : 22;
    const pw = Math.max(120, W - ml - mr), ph = pw * LZ / LX;
    return { W, H: ph + mt + mb, ml, mt, mb, pw, ph, sx: pw / LX, ui };
  }
  const toPx = (g, x, z) => [g.ml + x * g.sx, g.mt + (LZ - z) * g.sx];
  const toXZ = (g, px, py) => [(px - g.ml) / g.sx, LZ - (py - g.mt) / g.sx];
  function evPos(cv, e) { const r = cv.getBoundingClientRect(), ui = uiScale(); return [(e.clientX - r.left) / ui, (e.clientY - r.top) / ui]; }

  /* ---------- pointer ---------- */
  // where a building block is grabbed and drawn: its point; a stagnation flow sits on the ground, its mark just above it
  const elemPx = (g, en) => { const p = toPx(g, en.x, en.z); if (en.type === "stag") p[1] -= 11; return p; };
  function hit(cv, px, py, touch) {
    const g = geom(cv), R = touch ? 22 : 14;
    let best = -1, bd = R;
    if (build()) {                             // builder: building blocks live in field 1, nodes in field 2
      if (cv === cvL) {
        S.truth.elems.forEach((en, i) => { const p = elemPx(g, en), d = Math.hypot(p[0] - px, p[1] - py); if (d < bd) { bd = d; best = i; } });
        return best >= 0 ? { kind: "elem", i: best } : null;
      }
      nodes.forEach((n, i) => { const p = toPx(g, n.x, n.z), d = Math.hypot(p[0] - px, p[1] - py); if (d < bd) { bd = d; best = i; } });
      return best >= 0 ? { kind: "node", i: best } : null;
    }
    nodes.forEach((n, i) => { const p = toPx(g, n.x, n.z), d = Math.hypot(p[0] - px, p[1] - py); if (d < bd) { bd = d; best = i; } });
    if (best >= 0) return { kind: "node", i: best };
    if (cv === cvL) {
      const t = S.truth;
      if (t.eddy.on) { const p = toPx(g, t.eddy.x, t.eddy.z); if (Math.hypot(p[0] - px, p[1] - py) < R) return { kind: "eddy" }; }
      if (t.bubble.on) { const p = toPx(g, t.bubble.x, t.bubble.z); if (Math.hypot(p[0] - px, p[1] - py) < R) return { kind: "bubble" }; }
    }
    return null;
  }
  function onDown(e) {
    const cv = e.currentTarget, [px, py] = evPos(cv, e), touch = e.pointerType === "touch";
    let h = null;
    if (build() && tool) {                     // an armed tool: this click places it (and the item can be dragged on at once)
      const t = TOOLS[tool], top = cv === cvL;
      if (!!t.type !== top) { hintFlash(top, top ? "Microphones and drones go into field 2 below." : "Building blocks go into field 1 above."); return; }
      const [x, z] = toXZ(geom(cv), px, py);
      const i = t.type ? addElem(tool, x, z) : addNodeAt(t.node, x, z);
      if (i < 0) return;
      const full = t.type ? S.truth.elems.length >= MAX_ELEMS : nodes.length >= MAX_NODES;
      if (!e.shiftKey || full) tool = null;
      h = { kind: t.type ? "elem" : "node", i };
      afterChange(t.type ? "truth.elems" : "layout");
      renderSel();
    } else {
      h = hit(cv, px, py, touch);
      const s0 = sel, e0 = selE;
      if (h && h.kind === "node") { sel = h.i; selE = -1; }
      else if (h && h.kind === "elem") { selE = h.i; sel = -1; }
      else if (!h) { sel = -1; selE = -1; }
      if (build() && (s0 !== sel || e0 !== selE)) renderSel();
    }
    if (h) {
      drag = Object.assign({ cv }, h);
      try { cv.setPointerCapture(e.pointerId); } catch (err) { /* synthetic or already-released pointer */ }
      e.preventDefault();
      try { cv.focus({ preventScroll: true }); } catch (err) { /* not focusable */ }
    }
    schedule(0);
  }
  function onMove(e) {
    const cv = e.currentTarget, [px, py] = evPos(cv, e), g = geom(cv);
    let [x, z] = toXZ(g, px, py);
    if (drag) {
      x = Math.min(LX - 2, Math.max(2, x)); z = Math.min(LZ - 2, Math.max(0, z));
      if (drag.kind === "node") { const n = nodes[drag.i]; n.x = x; n.z = z; S.layout = "custom"; $("[data-o=layout]").value = "custom"; }
      else if (drag.kind === "elem") { const en = S.truth.elems[drag.i]; en.x = x; en.z = z; clampElem(en); elVals(); }
      else { const o = S.truth[drag.kind]; o.x = x; o.z = Math.max(z, (T ? T.ground(x) : 0) + 5); }
      loo = null;
      schedule(4, drag.kind === "elem");
      return;
    }
    if (tool) cv.style.cursor = !!TOOLS[tool].type === (cv === cvL) ? "copy" : "not-allowed";
    else cv.style.cursor = hit(cv, px, py, e.pointerType === "touch") ? "grab" : "crosshair";
    hover = x >= 0 && x <= LX && z >= 0 && z <= LZ ? { x, z, cv } : null;
    readout();
    if (tool) schedule(0);                     // the ghost of the armed tool follows the pointer
  }
  function onUp(e) { if (drag) { try { drag.cv.releasePointerCapture(e.pointerId); } catch (err) { /* already released */ } drag = null; schedule(stale || quickOnly ? 4 : 0); } }   // let go of a block: the measurement follows now
  function onDbl(e) {
    if (build()) return;                       // the builder adds and removes with its buttons only
    const cv = e.currentTarget, [px, py] = evPos(cv, e), h = hit(cv, px, py);
    if (h && h.kind === "node") { removeNode(h.i); return; }
    const [x, z] = toXZ(geom(cv), px, py);
    if (x > 0 && x < LX && z > 0 && z < LZ) { nodes.push({ id: nextId++, kind: "drone", x, z }); sel = nodes.length - 1; S.layout = "custom"; afterChange("layout"); }
  }
  function onKey(e) {
    const d = e.shiftKey ? 10 : 2;
    const mv = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, d], ArrowDown: [0, -d] }[e.key];
    const del = e.key === "Delete" || e.key === "Backspace";
    if (build() && e.currentTarget === cvL) {  // field 1: the selected building block
      const en = S.truth.elems[selE];
      if (!en) return;
      if (mv) { en.x += mv[0]; en.z += mv[1]; clampElem(en); e.preventDefault(); afterChange("truth.elems", true); }
      else if (del) { e.preventDefault(); removeElem(selE); }
      else if (e.key === "+" || e.key === "-") {
        const sp = ELEM[en.type], lo = en.type === "dipole" ? 0 : -sp.max;
        en.q = Math.min(sp.max, Math.max(lo, +(en.q + (e.key === "+" ? sp.step : -sp.step)).toFixed(4)));
        e.preventDefault(); afterChange("truth.elems", true); renderSel();
      }
      return;
    }
    if (sel < 0) return;
    const n = nodes[sel];
    if (mv) { n.x += mv[0]; n.z += mv[1]; S.layout = "custom"; e.preventDefault(); afterChange("layout"); }
    else if (del) { e.preventDefault(); removeNode(sel); }
  }

  /* ---------- the builder: palettes, building blocks, presets ---------- */
  function toolClick(key, viaKeyboard) {
    const t = TOOLS[key];
    if (!t || !build()) return;
    if (viaKeyboard) {                         // no click will follow: the item goes to a free default spot and is selected
      tool = null;
      let i = -1;
      if (t.type) {
        const n = S.truth.elems.length, x = LX / 2 + 45 * ((n % 3) - 1);
        i = addElem(key, x, (T ? T.ground(x) : 0) + 60 + 25 * (n % 2));
        if (i >= 0) afterChange("truth.elems");
      } else { const n0 = nodes.length; addNode(t.node); i = nodes.length > n0 ? nodes.length - 1 : -1; }
      if (i >= 0) { try { (t.type ? cvL : cvR).focus({ preventScroll: true }); } catch (err) { /* not focusable */ } }
      syncControls(); renderSel();
      return;
    }
    tool = tool === key ? null : key;
    if (tool) { sel = -1; selE = -1; }
    syncControls(); renderSel(); schedule(0);
  }
  function clampElem(en, T_) {
    const tt = T_ || T;
    en.x = Math.min(LX - 2, Math.max(2, en.x));
    const g = tt ? tt.ground(en.x) : 0;
    en.z = en.type === "stag" ? g : Math.min(LZ - 2, Math.max(g + ELEM_H, en.z));
  }
  function addElem(key, x, z) {
    const t = TOOLS[key];
    if (!t || !t.type || !isFinite(x) || !isFinite(z) || S.truth.elems.length >= MAX_ELEMS) return -1;
    const en = { type: t.type, x, z, q: t.q, beta: t.beta || 0 };
    clampElem(en);
    S.truth.elems.push(en);
    selE = S.truth.elems.length - 1; sel = -1; loo = null;
    return selE;
  }
  function addNodeAt(kind, x, z) {
    if (!isFinite(x) || !isFinite(z) || (build() && nodes.length >= MAX_NODES)) return -1;
    const n = { id: nextId++, kind, x: Math.min(LX - 2, Math.max(2, x)), z: Math.min(LZ - 2, Math.max(0, z)) };
    if (T) PM.placeNodes(T, [n]);
    nodes.push(n);
    sel = nodes.length - 1; selE = -1; S.layout = "custom"; loo = null;
    return sel;
  }
  function removeElem(i) {
    if (i < 0 || i >= S.truth.elems.length) return;
    pushUndo();
    if (drag && drag.kind === "elem") drag = null;          // the held block may be the one that goes: its index would point elsewhere
    S.truth.elems.splice(i, 1); selE = -1;
    afterChange("truth.elems"); renderSel();
  }
  function clearElems() {
    if (!build() || !S.truth.elems.length) return;
    pushUndo();
    if (drag && drag.kind === "elem") drag = null;
    S.truth.elems = []; selE = -1;
    afterChange("truth.elems"); renderSel();
  }
  function undoLast() {
    if (!undo) return;
    const u = undo; undo = null;
    restore(u);
    afterChange("layout"); renderSel();
  }
  function preset(k) {
    const pr = PRESETS[k];
    if (!pr || !build()) return;
    pushUndo();
    S.truth.terrain = pr.terrain;                          // blocks and nodes stay; compute() puts them back above the new ground
    tool = null;
    afterChange("truth.terrain"); renderSel();
  }
  const signed = (v, d) => (v > 0 ? "+" : "") + fmt(v, d);
  function elVals() {                          // the texts next to the sliders of the selected building block
    const en = S.truth.elems[selE];
    if (!en) return;
    const sp = ELEM[en.type], nm = root.querySelector("[data-o=elname]"), q = root.querySelector("[data-o=elq]"), b = root.querySelector("[data-o=elb]");
    if (nm) nm.textContent = sp.name(en.q);
    if (q) q.textContent = `${en.type === "dipole" ? fmt(en.q, sp.d) : signed(en.q, sp.d)} ${sp.unit}`;
    if (b) b.textContent = `${Math.round((en.beta || 0) * 180 / Math.PI)}°`;
    const nt = root.querySelector("[data-o=elnote]");
    if (nt) nt.textContent = elemNote(en);
  }
  // wind speed without the building blocks at (x, z): what a block "sees" as its oncoming flow
  const BW = { sig: "", T: null, o: [0, 0, 0] };
  function baseWind(x, z) {
    const P = Object.assign({}, S.truth, { elems: [] }), sig = JSON.stringify(P);
    if (BW.sig !== sig) { BW.sig = sig; BW.T = PM.makeTruth(P, []); }
    BW.T.at(x, z, BW.o);
    return Math.hypot(BW.o[1], BW.o[2]);
  }
  // one line that ties the selected block to the classic superpositions of the lecture
  function elemNote(en) {
    const a = S.truth.core, U = en.type === "stag" ? 0 : baseWind(en.x, en.z), u1 = U.toFixed(1);
    if (en.type === "stag") return `u = a·x, w = −a·z around its ground point: ${(Math.abs(en.q) * 100).toFixed(1)} m/s at 100 m distance`;
    if (en.type === "vortex") return `swirl Γ/(2πr): ${(Math.abs(en.q) / (2 * Math.PI * 30)).toFixed(1)} m/s at 30 m, ${en.q > 0 ? "counter-clockwise" : "clockwise"}`;
    if (U < 0.5 || !en.q) return "";
    if (en.type === "source") {
      const r = Math.abs(en.q) / (2 * Math.PI * U), side = en.q > 0 ? "upstream" : "downstream";
      return r >= 1.3 * a ? `in the ${u1} m/s wind here: stagnation point Q/(2πU) = ${r.toFixed(0)} m ${side}${en.q > 0 ? " (half-body)" : ""}`
        : `stagnation point Q/(2πU) = ${r.toFixed(0)} m ${side} would lie inside the ${a} m core: lower the wind or the core radius to see it`;
    }
    const be = Math.round((en.beta || 0) * 180 / Math.PI), R = Math.sqrt(en.q / (2 * Math.PI * U));
    // The smoothed dipole reverses the wind at its centre, and so closes a body, once μ/(2πa²) > U: R > a. From about
    // 1.5 core radii on, the body is close to the cylinder of radius R. A radius below the limit is rounded down, so
    // that the note never prints it as the limit itself.
    const against = Math.abs(be - 180) <= 20, round = R >= 1.5 * a, rDown = (Math.floor(R * 10) / 10).toFixed(1);
    if (R <= a) return against ? `no closed body yet: the radius √(μ/(2πU)) = ${rDown} m has to exceed the core radius of ${a} m. Raise the strength, or lower the wind or the core radius`
      : `no closed body yet: that takes the axis at 180° and a radius √(μ/(2πU)) above the core radius of ${a} m; it is ${rDown} m`;
    const body = round ? `like a cylinder of radius √(μ/(2πU)) = ${R.toFixed(0)} m`
      : `a closed body, smaller than the cylinder radius √(μ/(2πU)) = ${R.toFixed(1)} m because the ${a} m core smooths the dipole`;
    return against ? `against the ${u1} m/s wind: ${body}` : `axis 180° turns it against the wind: then it ${round ? "acts" : "forms"} ${body}`;
  }
  // the line under each field: what the armed tool waits for, or the controls of the selected item, or a hint
  function renderSel() {
    if (!build()) return;
    clearTimeout(flashT);
    root.classList.toggle("pl-hold", !!tool || sel >= 0 || selE >= 0);
    const st = $("[data-o=sel-t]"), sm = $("[data-o=sel-m]"), t = tool ? TOOLS[tool] : null, en = S.truth.elems[selE];
    const more = `<span class="pl-dim">Shift-click places several · Esc cancels</span>`;
    if (t && t.type) st.innerHTML = `<span class="pl-armed">Click into field 1 to place the ${esc(t.what)}.</span> ${more}`;
    else if (en) {
      const sp = ELEM[en.type], lo = en.type === "dipole" ? 0 : -sp.max;
      st.innerHTML = `<b data-o="elname"></b>
        <label class="pl-selrng" title="${esc(sp.slider)}"><span>${sp.sym}</span><input type="range" data-elq min="${lo}" max="${sp.max}" step="${sp.step}" value="${en.q}" aria-label="${esc(sp.slider)}"><span class="val" data-o="elq"></span></label>
        ${en.type === "dipole" ? `<label class="pl-selrng" title="Direction of the jet through the dipole: 0° points to the right, 180° against the wind"><span>axis</span><input type="range" data-elb min="0" max="355" step="5" value="${Math.round((en.beta || 0) * 180 / Math.PI)}" aria-label="Axis angle of the dipole"><span class="val" data-o="elb"></span></label>` : ""}
        <button type="button" class="btn small" data-act="el-remove">Remove</button>
        <span class="pl-dim pl-elnote" data-o="elnote"></span>`;
      elVals();
    } else st.innerHTML = `<span class="pl-dim">${S.truth.elems.length ? "Click a building block to select it; drag it to move it."
      : "Choose a building block above, then click into this field to place it."}</span>`;
    if (t && t.node) sm.innerHTML = `<span class="pl-armed">Click into field 2 to place the ${esc(t.what)}${t.node === "mic" ? ": it stands on the ground below your click" : ""}.</span> ${more}`;
    else if (nodes[sel]) sm.innerHTML = `<b>Node ${sel + 1} · ${nodes[sel].kind === "mic" ? "microphone" : "drone"}</b> <span class="val" data-o="nodepos"></span>
        <span class="pl-dim">arrow keys move it</span> <button type="button" class="btn small" data-act="remove">Remove</button>`;
    else sm.innerHTML = `<span class="pl-dim">${nodes.length < 3 ? "Place at least 3 nodes: the field is reconstructed between them."
      : "Drag a microphone (▲) or a drone (⊗): the measured field follows. Every pair of nodes exchanges sound."}</span>`;
    nodePos();
  }
  function nodePos() {
    const el = root.querySelector("[data-o=nodepos]"), n = nodes[sel];
    if (el && n) el.textContent = `x = ${n.x.toFixed(0)} m, z = ${n.z.toFixed(0)} m`;
  }
  function hintFlash(top, msg) {
    const el = $(top ? "[data-o=sel-t]" : "[data-o=sel-m]");
    el.innerHTML = `<span class="pl-flash">${esc(msg)}</span>`;
    clearTimeout(flashT);
    flashT = setTimeout(() => { if (!dead) renderSel(); }, 1800);
  }
  function addNode(kind) {
    if (build() && nodes.length >= MAX_NODES) return;
    // put it where it is farthest from all other nodes
    let best = null, bd = -1;
    for (let x = 15; x <= LX - 15; x += 10) for (let z = kind === "mic" ? 0 : 30; z <= (kind === "mic" ? 0 : LZ - 15); z += 10) {
      const zz = kind === "mic" ? (T ? T.ground(x) : 0) + PM.MAST : Math.max(z, (T ? T.ground(x) : 0) + 20);
      const d = nodes.reduce((m, n) => Math.min(m, Math.hypot(n.x - x, n.z - zz)), 1e9);
      if (d > bd) { bd = d; best = [x, zz]; }
    }
    nodes.push({ id: nextId++, kind, x: best[0], z: best[1] });
    sel = nodes.length - 1; selE = -1; S.layout = "custom";
    afterChange("layout"); renderSel();
  }
  function removeNode(i) {
    if (i < 0 || i >= nodes.length) return;
    pushUndo();
    if (drag && drag.kind === "node") drag = null;
    nodes.splice(i, 1); sel = -1; S.layout = "custom";
    afterChange("layout"); renderSel();
  }

  /* ---------- computation ---------- */
  // One update. Its level says how much has to be redone: 0 draw, 1 solve, 2 model, 3 data, 4 true field.
  // Tracing the rays takes most of the time of a full update (see the timings in WORKFLOW.md). So while a building
  // block is dragged or one of its sliders moves ("quick"), only the true field is renewed: field 1 follows the
  // pointer, field 2 keeps the measurement it had and the score is dimmed (stale). The full update follows as soon as
  // the pointer rests for SETTLE ms or lets go, and before anything else is computed.
  function frame(lv, quick) {
    try {
      if (quick && lv >= 4 && build() && sol && G) {
        truthOnly();
        setStale(true);
        clearTimeout(settleT);
        settleT = setTimeout(() => { settleT = 0; if (!dead && stale) runNow(4); }, SETTLE);
      } else {
        if (stale && lv >= 1) lv = 4;          // the measurement is behind the true field: catch up completely
        if (lv >= 1) compute(lv);
      }
      draw();
    } catch (err) {
      console.error("playground", err);
      lastErr = err.message || String(err);
      $("[data-o=metrics]").innerHTML = `<div class="banner">Computation failed: ${esc(lastErr)}</div>`;
    }
  }
  function computeTruth() {
    const plain = Object.assign({}, S.truth, { ghost: { on: false } });
    let T0 = PM.makeTruth(plain, []);
    if (S.truth.elems.length) {                // a new terrain may have risen above a building block: lift it, then rebuild
      const before = JSON.stringify(S.truth.elems);
      S.truth.elems.forEach(en => clampElem(en, T0));
      if (JSON.stringify(S.truth.elems) !== before) T0 = PM.makeTruth(plain, []);
    }
    PM.placeNodes(T0, nodes);
    T = S.truth.ghost.on ? PM.makeTruth(S.truth, nodes) : T0;
    hull = PM.convexHull(nodes);
    // the true field changes only with the truth parameters (and, through the ghost, with the node positions)
    truthSig = JSON.stringify(S.truth) + (S.truth.ghost.on ? JSON.stringify(nodes.map(n => [n.x, n.z])) : "");
  }
  // the quick update of frame(): the new true field on its grid, over the reconstruction as it was
  function truthOnly() {
    computeTruth();
    const o = G;
    gridTruth();
    G.ru = o.ru; G.rw = o.rw; G.rc = o.rc; G.ro = o.ro;
    G.meas = o.meas || o;                      // the grid of the last measurement: the Error view compares with its true field
    if (!ephemeral) savedBuild = snapshot();
  }
  function compute(lv) {
    const t0 = performance.now();
    if (lv >= 4) computeTruth();
    if (lv >= 3) {                             // the rays of a pair are kept while the true field and its two nodes stay
      if (RC.sig !== truthSig) { RC.sig = truthSig; RC.map.clear(); }
      pairs = PM.synthesize(T, nodes, S.data, RC.map);
    }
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
    if (build() && !ephemeral) savedBuild = snapshot();
    if (stale) { clearTimeout(settleT); settleT = 0; setStale(false); }
  }

  /* ---------- streamlines ---------- */
  function streamlines() {
    if (SL.sig !== truthSig) { SL.sig = truthSig; SL.t = traceLines(T.at, true); }
    if (SL.ver !== solVer) { SL.ver = solVer; SL.r = traceLines(PM.modelAt(M.B, sol.m), false); }
  }
  // Seeds [x, z, direction, closed loops only]: where air enters the slice (left, right, top edge) and next to the
  // building blocks. Every line runs with the flow.
  function traceLines(at, truth) {
    const F = [0, 0, 0], seeds = [], out = [], a = S.truth.core;
    const gL = T.ground(0.5), gR = T.ground(LX - 0.5);
    for (let z = 6.25; z < LZ; z += 12.5) {
      if (z > gL + 1) { at(0.5, z, F); if (F[1] > 0.05) seeds.push([0.5, z, 1]); }
      if (z > gR + 1) { at(LX - 0.5, z, F); if (F[1] < -0.05) seeds.push([LX - 0.5, z, 1]); }
    }
    for (let x = 20; x < LX; x += 40) { at(x, LZ - 0.5, F); if (-F[2] > 0.05 && -F[2] > 0.25 * Math.hypot(F[1], F[2])) seeds.push([x, LZ - 0.5, 1]); }
    S.truth.elems.forEach(en => {
      if (!en.q) return;
      if (en.type === "source") {              // the air a source feeds in (or a sink takes out) reaches no edge seed
        if (truth) for (let k = 0; k < 8; k++) { const an = (k + 0.5) * Math.PI / 4; seeds.push([en.x + 0.5 * a * Math.cos(an), en.z + 0.5 * a * Math.sin(an), en.q > 0 ? 1 : -1]); }
      } else if (en.type === "vortex") [0.8, 1.6, 3, 5].forEach(f => seeds.push([en.x, en.z + f * a, 1, 1]));
      else if (en.type === "dipole") {
        const c = Math.cos(en.beta || 0), sn = Math.sin(en.beta || 0);
        [-2.2, -1, 1, 2.2].forEach(k => seeds.push([en.x - k * 0.8 * a * sn, en.z + k * 0.8 * a * c, 1, 1]));
      }
    });
    seeds.forEach(sd => {
      if (sd[0] < 0.5 || sd[0] > LX - 0.5 || sd[1] > LZ - 0.5 || sd[1] < T.ground(sd[0]) + 1) return;
      (sd[2] ? [sd[2]] : [1, -1]).forEach(dir => {
        const L = PM.streamline(at, sd[0], sd[1], { dir, step: sd[3] ? 2 : 4, ground: T.groundAt, maxLen: 900 });
        const n = L.length;
        // seeds beside a vortex or dipole (sd[3]) only add closed loops, the recirculating air that no edge seed reaches
        if (n < 8 || (sd[3] && !(L[n - 2] === sd[0] && L[n - 1] === sd[1]))) return;
        if (dir < 0) { const R = []; for (let k = L.length - 2; k >= 0; k -= 2) R.push(L[k], L[k + 1]); out.push(R); } else out.push(L);
      });
    });
    return out;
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
      if (dead || M !== Mx || stale || level >= 2) break;   // the model is replaced only by compute(): a quick phase or a pending change counts too
      res.push([+lg.toFixed(2), PM.looScore(Mx, Math.pow(10, lg), ySnap)]);
      st.textContent = `leaving pairs out… ${res.length}/25`;
      await new Promise(r => setTimeout(r, 0));
    }
    btn.disabled = false; looBusy = false;
    if (dead || M !== Mx || stale || level >= 2) { st.textContent = "interrupted: the scene changed"; return; }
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
      const Gm = stale && G.meas ? G.meas : G;   // field 2 waits for the measurement: its error belongs to the true field it was measured in
      const ev = new Float32Array(GX * GZ); let m = 0;
      for (let j = 0; j < GX * GZ; j++) {
        if (!G.air[j]) continue;
        ev[j] = q === "speed" ? Math.hypot(G.ru[j] - Gm.tu[j], G.rw[j] - Gm.tw[j]) : Math.abs(rv[j] - val(Gm.tu[j], Gm.tw[j], Gm.tc[j], Gm.to[j]));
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
    const bm = build();
    if (S.view.lines) streamlines();
    paint(cvL, { vals: tv, scale: left, grid: { nx: GX, nz: GZ, air: G.air, canvas: off }, arrows: arrows && arrows.t, pal, truth: true, lines: S.view.lines ? SL.t : null });
    paint(cvR, { vals: rightVals, scale: rightScale, grid: rightGrid, arrows: right === "rec" && arrows ? arrows.r : null, pal, truth: false,
      lines: S.view.lines && right === "rec" ? SL.r : null });
    const unit = QTY[q].unit;
    const rl = right === "rec" ? QTY[q].label : right === "err" ? (q === "speed" ? "error |U_rec − U_true|" : `error |Δ${q === "vort" ? "ω" : q}|`) : `posterior std of ${q === "speed" ? "U (√(σ_u² + σ_w²))" : q === "vort" ? "ω" : q}`;
    const ftxt = S.view.fronts === "all" ? ` · fronts at t = ${(+S.view.ft).toFixed(2)} s` : "";
    if (bm) {                                  // builder: one colour scale under both fields, a second one for error and std
      legend($("[data-o=leg-b1]"), left, (right === "rec" ? "Both fields: " : "Field 1: ") + QTY[q].label, unit, arrows);
      const l2 = $("[data-o=leg-b2]");
      l2.hidden = right === "rec";
      if (right !== "rec") legend(l2, rightScale, "Field 2: " + rl, unit, null);
      $("[data-o=ttl-l0]").textContent = "1 · Your wind field";
      $("[data-o=ttl-l]").textContent = "— the truth. Add:";
      $("[data-o=ttl-r]").textContent = right === "rec" ? "2 · Measured wind field" : right === "err" ? "2 · Error of the measured field" : "2 · Uncertainty of the measured field";
      $("[data-o=ttl-r2]").textContent = (right === "rec" ? "— what the nodes recover from sound alone" : right === "err" ? "— measured minus true" : "— posterior std (46)") + ". Add:";
    } else {
      legend($("[data-o=leg-l]"), left, QTY[q].label, unit, arrows);
      legend($("[data-o=leg-r]"), rightScale, rl, unit, right === "rec" ? arrows : null);
      $("[data-o=ttl-l0]").textContent = "Truth";
      $("[data-o=ttl-r]").textContent = right === "rec" ? "Reconstruction" : right === "err" ? "Error" : "Posterior std (46)";
      $("[data-o=ttl-r2]").textContent = (right === "std" ? "— how well the data pin the field down" : right === "err" ? "— reconstruction minus truth"
        : S.data.noise ? "— from the noisy data only" : "— from the data only") + ftxt;
      $("[data-o=ttl-l]").textContent = `— ${S.data.model === "ray" ? "rays" : "chords"} of all measured pairs${ftxt}`;
    }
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
      tk.textContent = `Plateau step: the ground is the dividing streamline of the wind plus a sheet of sources between x = ${T.tr.x1.toFixed(0)} and ${T.tr.x2.toFixed(0)} m (a half-body). `
        + `It is exactly level upstream of the sheet, has risen to z = ${T.ground(T.tr.x2).toFixed(1)} m at its end and to ${T.ground(LX).toFixed(1)} m at the right edge; the full height H = ${tt.stepH} m is reached only far downstream (the missing height falls off like 1/x).`
        + (bm ? "" : ` z = 0 is the lower plateau, ${tt.stepBase} m above sea level; that number only shifts the labels.`);
    }
    if (!stale) { drawMetrics(); drawScore(); }   // while field 2 waits for the measurement, its readings and the missions wait too
    drawLoo();
    readout();
    nodeInfo();
    nodePos();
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
    // hull (builder: in field 2 only, where the nodes live)
    const bm = build();
    if (!(bm && P.truth) && hull.length >= 3) {
      ctx.beginPath(); hull.forEach((h, i) => { const p = toPx(g, h[0], h[1]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath();
      ctx.setLineDash([5, 4]); halo(ctx, P.pal, 1); ctx.setLineDash([]);
    }
    if (P.lines) drawLines(ctx, g, P.lines, P.pal);
    if ((bm ? !P.truth : P.truth) && S.view.rays) drawRays(ctx, g, P.pal);
    if (P.arrows) drawArrows(ctx, g, P.arrows, P.pal);
    if (P.truth && !bm) drawHandles(ctx, g, P.pal);
    if (P.truth && bm) S.truth.elems.forEach((en, i) => drawElem(ctx, g, P.pal, en, i === selE, 1));
    drawNodes(ctx, g, P.pal, bm && P.truth);
    if (bm && tool && hover && hover.cv === cv && !!TOOLS[tool].type === !!P.truth) drawGhost(ctx, g, P.pal);
    ctx.restore();
    // frame and ticks
    ctx.strokeStyle = P.pal.muted; ctx.lineWidth = 1; ctx.strokeRect(g.ml + 0.5, g.mt + 0.5, g.pw - 1, g.ph - 1);
    ctx.fillStyle = P.pal.muted; ctx.font = "11px system-ui,-apple-system,'Segoe UI',sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    if (g.mb >= 16) for (let x = 0; x <= LX; x += 100) ctx.fillText(x === LX ? `${x} m` : String(x), Math.min(g.ml + x * g.sx, g.W - 18), g.mt + g.ph + 5);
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
  function arrowHead(ctx, x, y, an, h) {       // adds an open arrowhead at (x, y) that points along the screen angle an
    ctx.moveTo(x - h * Math.cos(an - 0.5), y - h * Math.sin(an - 0.5)); ctx.lineTo(x, y); ctx.lineTo(x - h * Math.cos(an + 0.5), y - h * Math.sin(an + 0.5));
  }
  function drawLines(ctx, g, list, pal) {      // streamlines, with arrowheads about every 110 m
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    ctx.beginPath();
    list.forEach(L => {
      for (let k = 0; k < L.length; k += 2) { const q = toPx(g, L[k], L[k + 1]); k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
      for (let i = 14; i < L.length / 2 - 2; i += 28) {
        const a = toPx(g, L[2 * i], L[2 * i + 1]), b = toPx(g, L[2 * i + 2], L[2 * i + 3]);
        arrowHead(ctx, b[0], b[1], Math.atan2(b[1] - a[1], b[0] - a[0]), 5);
      }
    });
    halo(ctx, pal, 1);
  }
  // one building block: a disc with its sign (source/sink), its sense of rotation (vortex), its axis (dipole) or ⊥ (stagnation flow)
  function drawElem(ctx, g, pal, en, selected, alpha) {
    const q = elemPx(g, en), x = q[0], y = q[1], r = 9;
    ctx.save();
    ctx.globalAlpha = alpha; ctx.lineCap = "round"; ctx.lineJoin = "round";
    if (selected) {
      if (en.type !== "stag") { ctx.beginPath(); ctx.arc(x, y, S.truth.core * g.sx, 0, 2 * Math.PI); ctx.setLineDash([2, 4]); halo(ctx, pal, 1); ctx.setLineDash([]); }
      ctx.beginPath(); ctx.arc(x, y, r + 4.5, 0, 2 * Math.PI); ctx.strokeStyle = pal.accent; ctx.lineWidth = 2.5; ctx.stroke();
    }
    if (en.type === "stag") { ctx.beginPath(); ctx.moveTo(x, y + r); ctx.lineTo(x, y + 11); ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6; ctx.stroke(); }
    ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = pal.panel; ctx.fill(); ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.beginPath();
    if (en.type === "source") { ctx.moveTo(x - 4.5, y); ctx.lineTo(x + 4.5, y); if (en.q >= 0) { ctx.moveTo(x, y - 4.5); ctx.lineTo(x, y + 4.5); } }
    else if (en.type === "vortex") {           // screen angles grow clockwise; z points up, so counter-clockwise looks counter-clockwise
      const ccw = en.q >= 0, a0 = (ccw ? 0.25 : 0.75) * Math.PI, a1 = (ccw ? -1.25 : 2.25) * Math.PI;
      ctx.arc(x, y, 4.8, a0, a1, ccw);
      arrowHead(ctx, x + 4.8 * Math.cos(a1), y + 4.8 * Math.sin(a1), ccw ? a1 - Math.PI / 2 : a1 + Math.PI / 2, 4);
    } else if (en.type === "dipole") {
      const c = Math.cos(en.beta || 0), sn = -Math.sin(en.beta || 0);
      ctx.moveTo(x - 5.5 * c, y - 5.5 * sn); ctx.lineTo(x + 5.5 * c, y + 5.5 * sn);
      arrowHead(ctx, x + 5.5 * c, y + 5.5 * sn, Math.atan2(sn, c), 4.5);
    } else {                                   // stagnation flow: down and apart (a > 0), or together and up (a < 0)
      const up = en.q < 0;
      ctx.moveTo(x, y - 5); ctx.lineTo(x, y + 3.5); ctx.moveTo(x - 5.5, y + 3.5); ctx.lineTo(x + 5.5, y + 3.5);
      arrowHead(ctx, x, up ? y - 5 : y + 3.5, up ? -Math.PI / 2 : Math.PI / 2, 3.5);
    }
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.restore();
  }
  function drawGhost(ctx, g, pal) {            // what the armed tool would place under the pointer
    const t = TOOLS[tool];
    if (t.type) { const en = { type: t.type, x: hover.x, z: hover.z, q: t.q, beta: t.beta || 0 }; clampElem(en); drawElem(ctx, g, pal, en, false, 0.6); return; }
    const n = { kind: t.node, x: hover.x, z: hover.z };
    PM.placeNodes(T, [n]);
    const q = toPx(g, n.x, n.z);
    ctx.save(); ctx.globalAlpha = 0.6; ctx.beginPath();
    if (n.kind === "mic") { ctx.moveTo(q[0], q[1] - 7); ctx.lineTo(q[0] + 6.5, q[1] + 4.5); ctx.lineTo(q[0] - 6.5, q[1] + 4.5); ctx.closePath(); }
    else ctx.arc(q[0], q[1], 6, 0, 2 * Math.PI);
    ctx.fillStyle = pal.panel; ctx.fill(); ctx.strokeStyle = pal.ink; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  }
  function drawNodes(ctx, g, pal, faint) {
    if (faint) {                               // builder, field 1: only a reminder of where the nodes of field 2 are
      nodes.forEach(n => {
        const q = toPx(g, n.x, n.z);
        ctx.beginPath();
        if (n.kind === "mic") { ctx.moveTo(q[0], q[1] - 4.5); ctx.lineTo(q[0] + 4, q[1] + 3); ctx.lineTo(q[0] - 4, q[1] + 3); ctx.closePath(); }
        else ctx.arc(q[0], q[1], 3.5, 0, 2 * Math.PI);
        ctx.globalAlpha = 0.8; ctx.fillStyle = pal.panel; ctx.fill(); ctx.strokeStyle = pal.muted; ctx.lineWidth = 1.2; ctx.stroke(); ctx.globalAlpha = 1;
      });
      return;
    }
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
  // the builder's score: how much of the wind's structure the measured field recovers inside the hull of the nodes
  function drawScore() {
    const el = root.querySelector("[data-o=score]");
    if (!el || !build() || !metrics) return;
    const m = metrics, x2 = sol.nData ? sol.chi2 / sol.nData : NaN;
    let label = "Recovered inside the hull", big, small, cls = "", sc = -1;
    if (nodes.length < 3 || !m.nH) { big = "—"; small = "Place at least 3 nodes that span an area: the score compares the two fields inside their hull (dashed outline)."; }
    else if (!(m.vU > 0.1)) {
      label = "Wind error inside the hull"; big = `${m.eU.toFixed(2)} m/s`;
      small = "The wind hardly varies inside the hull, so there is no structure to recover yet: add a building block or switch on the boundary layer.";
    } else {
      sc = Math.max(0, Math.min(100, 100 * (1 - m.eU / m.vU)));
      big = `${sc.toFixed(0)} %`; cls = sc >= 80 ? " good" : sc < 50 ? " warn" : "";
      small = `error ${m.eU.toFixed(2)} m/s of ${m.vU.toFixed(2)} m/s variation`;
    }
    const lost = [m.noray ? `${m.noray} without a direct ray` : "", m.blocked ? `${m.blocked} blocked by the ground` : ""].filter(Boolean).join(", ");
    const notes = [`${m.ok} of ${pairs.length} node pairs measured${lost ? ` (${lost})` : ""} · χ²/N<sub>d</sub> = ${isFinite(x2) ? x2.toFixed(2) : "—"}`];
    if (S.truth.elems.some(en => en.type === "source" && en.q)) notes.push("A source or sink adds or removes air in this slice. The reconstruction assumes a wind without sources (∇·U = 0) and cannot contain that part.");
    el.className = "pl-score" + cls;
    el.title = "100 % × (1 − RMS of |U_measured − U_true| / RMS of |U_true − mean wind of the whole slice|), both RMS taken inside the convex hull of the nodes";
    el.innerHTML = `<div class="pl-sc1"><span>${label}</span><b>${big}</b></div><div class="pl-sc2"><span>${small}</span>${notes.map(t => `<span>${t}</span>`).join("")}</div>`;
    drawMissions(sc < 0 ? -1 : Math.round(sc));             // the missions count the number that is shown
  }
  // a dipole within 20° of "against the wind" whose cylinder radius sqrt(mu/(2 pi U)) exceeds the core radius (see elemNote)
  function closesBody(en) {
    if (en.type !== "dipole" || !en.q) return false;
    const be = Math.round((en.beta || 0) * 180 / Math.PI), U = baseWind(en.x, en.z);
    return Math.abs(be - 180) <= 20 && U >= 0.5 && Math.sqrt(en.q / (2 * Math.PI * U)) > S.truth.core;
  }
  // how far inside the hull of the nodes a point lies (m); −1 outside
  function hullDepth(x, z) {
    if (!PM.inPoly(hull, x, z)) return -1;
    let d = Infinity;
    for (let i = 0, j = hull.length - 1; i < hull.length; j = i++) {
      const x0 = hull[j][0], z0 = hull[j][1], ex = hull[i][0] - x0, ez = hull[i][1] - z0;
      const t = Math.max(0, Math.min(1, ((x - x0) * ex + (z - z0) * ez) / (ex * ex + ez * ez || 1)));
      d = Math.min(d, Math.hypot(x - x0 - t * ex, z - z0 - t * ez));
    }
    return d;
  }
  const isStd = () => STD_KEYS.every(k => getK(S, k) === getK(stdState(), k));
  function restoreStd() {                      // back to the settings under which the score missions count; the scene stays
    if (!build() || isStd()) return;
    pushUndo();
    STD_KEYS.forEach(k => setK(S, k, getK(stdState(), k)));
    afterChange("truth.U0"); renderSel();
  }
  let missNow = [], missSig = "";
  function drawMissions(sc) {
    const el = root.querySelector("[data-o=miss]");
    if (!el) return;
    const blocks = S.truth.elems.filter(e => e.q), std = isStd();
    const low = T ? nodes.filter(n => n.kind === "drone" && n.z - T.ground(n.x) < LOW_H).length : 0;
    const c = { sc, blocks, terrain: S.truth.terrain, low, cyl: blocks.some(closesBody), depth: e => hullDepth(e.x, e.z) };
    missNow = MISSIONS.map(m => (std || !m.std) && !!m.ok(c));
    if (!ephemeral) missNow.forEach((v, i) => { if (v) missionDone[MISSIONS[i].id] = true; });
    const done = MISSIONS.map((m, i) => ephemeral ? missNow[i] : !!missionDone[m.id]);
    const held = !std && MISSIONS.some((m, i) => m.std && !done[i]);   // open score missions wait for the settings of the start
    const sig = done.join() + held;
    if (sig === missSig) return;
    missSig = sig;
    const next = MISSIONS.find((m, i) => !done[i]), n = done.filter(Boolean).length;
    el.innerHTML = `<div class="pl-mh"><span>Missions</span><b>${n} of ${MISSIONS.length}</b></div><ul>${MISSIONS.map((m, i) =>
      `<li class="${done[i] ? "done" : ""}"><i aria-hidden="true">${done[i] ? "✓" : "○"}</i><span><b>${esc(m.name)}:</b> ${esc(m.text)}${done[i] ? " (done)" : ""}</span></li>`).join("")}</ul>
      <p class="pl-mhint">${next ? `<b>Hint for “${esc(next.name)}”:</b> ${esc(next.hint)}` : "All four done. Now build something of your own."}</p>${held
      ? `<p class="pl-mstd">Missions 1 to 3 count only with the wind, the sound speed, the core radius and the measurement settings of the start. <button type="button" class="btn small" data-act="std">Restore them</button></p>` : ""}`;
  }
  function drawMetrics() {
    if (compact && build()) { $("[data-o=metrics]").innerHTML = ""; return; }   // home page: the score card replaces the chips
    const m = metrics, nd = sol.nData, nm = M.B.n, x2 = nd ? sol.chi2 / nd : NaN;
    const chip = (k, v, t) => `<div class="pl-stat" title="${esc(t)}"><span>${k}</span><b>${v}</b></div>`;
    const x2cls = !isFinite(x2) || !S.data.noise ? "" : x2 > 2 ? " warn" : x2 < 0.5 ? " low" : " good";
    const x2txt = !isFinite(x2) ? "" : !S.data.noise ? "noise off: σ only weights" : x2 > 2 ? "misfit above the noise" : x2 < 0.5 ? "fit below the noise" : "fits the noise";
    $("[data-o=metrics]").innerHTML = [
      chip("Nodes · pairs", `${nodes.length} · ${m.ok}${m.blocked ? ` <small>(${m.blocked} blocked)</small>` : ""}${m.noray ? ` <small>(${m.noray} no direct ray)</small>` : ""}`, "Pairs with data. Blocked: the straight line runs through the ground. No direct ray: refraction bends every ray between the two nodes into the ground (shadow zone)"),
      chip("Data N_d : unknowns N_m", `${nd} : ${nm}`, "Counting as in (41): data per window against coefficients (ψ and δc)"),
      `<div class="pl-stat${x2cls}" title="Data misfit per datum; ≈ 1 when the data are fitted to their noise level"><span>χ²/N_d</span><b>${isFinite(x2) ? x2.toFixed(2) : "—"}</b><small>${x2txt}</small></div>`,
      chip("Wind error in hull", isFinite(m.eU) ? `${m.eU.toFixed(2)} m/s` : "—", "RMS of |U_rec − U_true| inside the convex hull of the nodes"),
      chip("Wind varies by", isFinite(m.vU) ? `${m.vU.toFixed(2)} m/s` : "—", "RMS of |U_true − mean wind of the whole slice| inside the hull: the signal the error compares with"),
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
