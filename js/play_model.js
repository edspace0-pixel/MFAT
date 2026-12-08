/* 2D tomography playground — numerics only (no DOM); the page is js/play_ui.js.
   A vertical x–z slice through the scheme:
   - truth: analytic fields — a divergence-free wind from a stream function (uniform or sheared flow over flat
     ground or a hill, an eddy, a checkerboard of eddies, the "ghost" potential flow) and a sound speed;
   - data per node pair: D and S (24)/(25), the front-normal deflection (27) and the local slowness (31), either
     from exact rays (Hamilton's equations (9) with two-point shooting) or from the linear kernels themselves;
   - inversion: the 2D form of (43) — u = ∂ψ/∂z, w = −∂ψ/∂x — on cubic B-splines with δc on the same basis,
     d = Gm + ε (44), a Gaussian roughness prior, posterior mean and covariance (45)/(46), leave-pair-out (7.3). */
(function () {
"use strict";
const MF = (window.MFAT = window.MFAT || {});
const LX = 400, LZ = 200, C0 = 343, MAST = 2, ZREF = 100, DOFF = 2, LREF = 100, LSG = 100;
const SIG_PSI = 12000, SIG_C = 30;      // weak magnitude prior on the coefficients: makes the solution unique
const GLX = [-0.8611363115940526, -0.3399810435848563, 0.3399810435848563, 0.8611363115940526];
const GLW = [0.3478548451374538, 0.6521451548625461, 0.6521451548625461, 0.3478548451374538];

/* =========================================================================
   1) Terrain and true fields
   ========================================================================= */
// The hill is the dividing streamline of uniform flow plus a doublet at depth a below the hill centre:
// eta(x,z) = z − H a (z+a)/((x−xc)² + (z+a)²) is that flow's stream function per unit speed. eta = 0 on the
// ground, so every stream function built from (x, eta) that vanishes at eta = 0 has no flow through the ground.
//
// Plateau – slope – plateau ("step"): uniform flow plus a uniform sheet of sources on the lower ground between
// x1 and x2 (strength per length q = 2 U H/(x2 − x1)). With F(u, z) = u atan2(z, u) + z ln r, r² = u² + z², the stream
// function per unit speed is
//     eta(x,z) = z + (s/pi) [F(x − x1, z) − F(x − x2, z)] − H,     s = H/(x2 − x1)  (nominal slope),
// and eta = 0 is the ground: exactly flat (z = 0) upstream of the slope foot, a nearly linear ramp of slope ≈ s
// between x1 and x2, then levelling off toward the upper plateau height H (it approaches H like 1/x, as every
// potential-flow half-body does). Far upstream eta → z, far downstream eta → z − H: height above the local ground.
//
// All three are complex potentials per unit speed, F_t(Z) = phi + i eta with Z = x + i z:
//     flat  F_t = Z,     hill  F_t = Z + H a/(Z − (xc − i a)),
//     step  F_t = Z + (s/pi) [(Z − x1) ln(Z − x1) − (Z − x2) ln(Z − x2)] − i H,
// and dF_t/dZ = eta_z + i eta_x. F_t maps the air above the ground onto the upper half of the (phi, eta) plane.
// The building blocks of the flow builder (sources, vortices, dipoles: see makeTruth) live in that plane, where the
// ground is the straight line eta = 0 and mirror images keep it a streamline.
function makeTerrain(kind, h0, a, step) {
  if (kind === "step") {
    const H = step.H, L = step.L, xm = step.xm === undefined ? 170 : step.xm, x1 = xm - L / 2, s = H / L;
    // the dividing streamline leaves the lower ground at the stagnation point, a little upstream of x1
    return { kind: "step", H, L, s, x1, x2: xm + L / 2, xs: x1 - L / (Math.exp(Math.PI / s) - 1) };
  }
  if (kind !== "hill") return { kind: "flat", xc: LX / 2, a, H: 0, h0: 0 };
  return { kind: "hill", xc: LX / 2, a, H: h0 * (h0 + a) / a, h0 };     // top height h0: h0 (h0 + a) = H a
}
function etaInto(tr, x, z, o) {           // o = [eta, d eta/dx, d eta/dz, phi]
  if (tr.kind === "step") {
    if (z === 0) z = 0;                   // −0 would put atan2 on the other side of its cut
    const u1 = x - tr.x1, u2 = x - tr.x2, q1 = u1 * u1 + z * z, q2 = u2 * u2 + z * z, k = tr.s / Math.PI;
    let t1 = Math.atan2(z, u1), t2 = Math.atan2(z, u2);
    // below z = 0 continue the two logarithms through the lower plateau (angles pi … 2 pi): their cuts then lie inside
    // the terrain (x > x1, x > x2), and eta stays continuous under the plateau upstream of the slope
    if (z < 0) { t1 += 2 * Math.PI; t2 += 2 * Math.PI; }
    const l1 = 0.5 * Math.log(q1 > 1e-18 ? q1 : 1e-18), l2 = 0.5 * Math.log(q2 > 1e-18 ? q2 : 1e-18);   // ln r
    o[0] = z + k * (u1 * t1 - u2 * t2 + z * (l1 - l2)) - tr.H;
    o[1] = k * (t1 - t2);                  // dF/du = atan2(z, u)
    o[2] = 1 + k * (l1 - l2);              // dF/dz = 1 + ln r
    o[3] = x + k * (u1 * l1 - u2 * l2 - z * (t1 - t2));       // Re[(u + i z) ln(u + i z)] = u ln r − z theta
    return;
  }
  if (tr.H === 0) { o[0] = z; o[1] = 0; o[2] = 1; o[3] = x; return; }
  const X = x - tr.xc, Z = z + tr.a, r2 = X * X + Z * Z, r4 = r2 * r2, Ha = tr.H * tr.a;
  o[0] = z - Ha * Z / r2;
  o[1] = 2 * Ha * X * Z / r4;
  o[2] = 1 - Ha * (X * X - Z * Z) / r4;
  o[3] = x + Ha * X / r2;
}
// ground height: the root z >= 0 of g(z) = z (X² + (z+a)²) − H a (z+a); g is convex for z >= 0 and g(H) > 0,
// so Newton from z = H converges monotonically
function groundZ(tr, x) {
  if (tr.kind === "step") {
    // upstream of the stagnation point the ground is z = 0; beyond it eta(x, ·) is negative just above z = 0 and
    // positive at z = H, and the ground is the root in between (bisection)
    if (x <= tr.xs) return 0;
    const o = [0, 0, 0];
    let lo = 1e-6, hi = tr.H;
    etaInto(tr, x, lo, o);
    if (o[0] >= 0) return 0;
    for (let k = 0; k < 60; k++) { const mid = 0.5 * (lo + hi); etaInto(tr, x, mid, o); if (o[0] < 0) lo = mid; else hi = mid; }
    return 0.5 * (lo + hi);
  }
  if (tr.H === 0) return 0;
  const X = x - tr.xc, a = tr.a, Ha = tr.H * a;
  let z = tr.H;
  for (let k = 0; k < 50; k++) {
    const Z = z + a, g = z * (X * X + Z * Z) - Ha * Z, dg = X * X + Z * Z + 2 * z * Z - Ha, dz = g / dg;
    z -= dz;
    if (Math.abs(dz) < 1e-12) break;
  }
  return z;
}

// P: truth parameters (see play_ui.js); nodes: [{x, z}] (only the ghost needs them)
//
// Building blocks (P.elems, the flow builder): the entries of the table of potential-flow singularities, added to
// the wind above. Each is defined in the (phi, eta) plane of the terrain flow, at W_k = F_t(Z_k), together with its
// mirror image below eta = 0, so that no air crosses the ground on any terrain. With d = (phi − phi_k, eta − eta_k)
// and r = |d| the free-space fields are
//     source / sink   F = (Q/2pi) ln(W − W_k):           (U, V) = (Q/2pi) d g(r²)
//     vortex          F = −i (Gamma/2pi) ln(W − W_k):     (U, V) = (Gamma/2pi) (−d_eta, d_phi) g(r²)   (Gamma > 0: counter-clockwise)
//     dipole          F = −(mu/2pi) e^{i beta}/(W − W_k):  from psi = (mu/2pi) (d_eta cos beta − d_phi sin beta) g(r²)
//     stagnation flow F = (A/2) (W − phi_0)², centred on the ground: (U, V) = A (phi − phi_0, −eta)         (no image needed)
// with g(r²) = (1 − exp(−r²/a²))/r²: a core of radius a (as in the Lamb–Oseen vortex) replaces the infinite speed at
// the centre by a smooth blob; from about 3 a outward g = 1/r² and the field is the singularity of the table. The
// mirror image adds (U, −V) evaluated at the mirrored point (phi, −eta). Back in the picture the added wind is
// (u − i w) = (U − i V) dF_t/dZ, that is u = U eta_z + V eta_x, w = V eta_z − U eta_x. Vortex, dipole and stagnation flow
// come from a stream function, so they are divergence-free everywhere; a source is not (that is what a source is).
// Because the map is conformal, a source or vortex keeps its strength; a dipole of moment mu e^{i beta} at Z_k has
// the moment mu e^{i beta} F_t'(Z_k) in the (phi, eta) plane, and a core of radius a has the radius a |F_t'(Z_k)|.
// Near the foot of the step F_t' → 0 (stagnation point of the terrain flow): there the core would shrink to nothing
// in the (phi, eta) plane while |F_t'| is about 1 a few metres away, and the added wind would grow without bound.
// So the core radius never falls below CORE_MAP_MIN a (this only acts where the terrain flow is slower than
// 0.75 U0: around the foot of the step; on the hill |F_t'| >= 0.90).
const CORE_MAP_MIN = 0.75;
const coreG = (r2, a2) => { const q = r2 / a2; return q < 1e-6 ? (1 - 0.5 * q) / a2 : -Math.expm1(-q) / r2; };
const coreGp = (r2, a2) => {               // dg/d(r²)
  const q = r2 / a2;
  return q < 1e-3 ? (-0.5 + q / 3 - q * q / 8) / (a2 * a2) : (q * Math.exp(-q) + Math.expm1(-q)) / (r2 * r2);
};
function makeTruth(P, nodes) {
  const tr = makeTerrain(P.terrain, P.h0, P.a || 80, { H: P.stepH || 40, L: P.stepL || 120, xm: P.stepX });
  const E = [0, 0, 0, 0];
  const EL = [], coreR = P.core > 0 ? P.core : 15;
  (P.elems || []).forEach(e => {
    if (!e || !isFinite(e.x) || !isFinite(e.q) || !e.q) return;
    if (e.type === "stag") {              // centred on the ground below x: its own z does not matter
      etaInto(tr, e.x, groundZ(tr, e.x), E);
      EL.push({ t: 3, p: E[3], k: e.q });
      return;
    }
    if (!isFinite(e.z)) return;
    etaInto(tr, e.x, e.z, E);
    const fr = E[2], fi = E[1], fm = Math.hypot(fr, fi), aW = coreR * Math.max(fm, CORE_MAP_MIN), k = e.q / (2 * Math.PI);
    const el = { t: e.type === "vortex" ? 1 : e.type === "dipole" ? 2 : 0, p: E[3], h: Math.max(E[0], 0.5), a2: aW * aW, k, c: 1, s: 0 };
    if (el.t === 2) { const bW = (e.beta || 0) + Math.atan2(fi, fr); el.k = k * fm; el.c = Math.cos(bW); el.s = Math.sin(bW); }
    EL.push(el);
  });
  const nEl = EL.length;
  const ed = P.eddy || {}, bu = P.bubble || {}, ck = P.checker || { mode: "off", size: 80, amp: 0 };
  // eddy: psi_e = A [G(x−xe, eta−ze) − G(x−xe, eta+ze)], G = exp(−(X²+Y²)/(2R²)), centre in (x, eta) coordinates;
  // the image term makes psi_e = 0 on the ground. A = V R e^{1/2}: peak swirl V at r = R (V > 0: counter-clockwise)
  let eA = 0, eX = 0, eZ = 0, eI = 0;
  if (ed.on) { etaInto(tr, ed.x, ed.z, E); eA = ed.V * ed.R * Math.sqrt(Math.E); eX = ed.x; eZ = Math.max(E[0], 1); eI = 1 / (2 * ed.R * ed.R); }
  const kk = Math.PI / (ck.size || 80);
  const ckA = ck.mode === "wind" ? ck.amp / kk : 0, ckC = ck.mode === "c" ? ck.amp : 0;
  const shear = P.profile === "shear", U0 = P.U0 || 0, al = P.alpha || 0.2;
  const bOn = !!bu.on, bI = bOn ? 1 / (2 * bu.R * bu.R) : 0;
  const cG = P.cGround || 0, cZ = P.cGrad || 0;

  function base(x, z, o) {                 // o = [c, u, w]; psi(x,z) = Psi(x, eta): u = Psi_eta eta_z, w = −(Psi_x + Psi_eta eta_x)
    etaInto(tr, x, z, E);
    const eta = E[0], hx = E[1], hz = E[2];
    let Px = 0, Pe;
    if (shear) { const e = eta > -0.9 * DOFF ? eta : -0.9 * DOFF; Pe = U0 * Math.pow((e + DOFF) / (ZREF + DOFF), al); }
    else Pe = U0;
    if (eA) {
      const X = x - eX, Y1 = eta - eZ, Y2 = eta + eZ, k2 = 2 * eI * eA;
      const g1 = Math.exp(-(X * X + Y1 * Y1) * eI), g2 = Math.exp(-(X * X + Y2 * Y2) * eI);
      Px -= k2 * X * (g1 - g2);
      Pe -= k2 * (Y1 * g1 - Y2 * g2);
    }
    if (ckA) {
      const sx = Math.sin(kk * x), cx = Math.cos(kk * x), se = Math.sin(kk * eta), ce = Math.cos(kk * eta);
      Px += ckA * kk * cx * se; Pe += ckA * kk * sx * ce;
    }
    o[1] = Pe * hz; o[2] = -(Px + Pe * hx);
    if (nEl) {
      const ph = E[3];
      let Uw = 0, Vw = 0;
      for (let i = 0; i < nEl; i++) {
        const el = EL[i], dp = ph - el.p;
        if (el.t === 3) { Uw += el.k * dp; Vw -= el.k * eta; continue; }
        const d1 = eta - el.h, d2 = -eta - el.h, r1 = dp * dp + d1 * d1, r2 = dp * dp + d2 * d2;
        const g1 = coreG(r1, el.a2), g2 = coreG(r2, el.a2);
        if (el.t === 0) { Uw += el.k * dp * (g1 + g2); Vw += el.k * (d1 * g1 - d2 * g2); }
        else if (el.t === 1) { Uw -= el.k * (d1 * g1 + d2 * g2); Vw += el.k * dp * (g1 - g2); }
        else {
          const m1 = d1 * el.c - dp * el.s, m2 = d2 * el.c - dp * el.s;
          const q1 = 2 * m1 * coreGp(r1, el.a2), q2 = 2 * m2 * coreGp(r2, el.a2);
          Uw += el.k * (el.c * (g1 + g2) + d1 * q1 + d2 * q2);
          Vw += el.k * (el.s * (g1 - g2) - dp * (q1 - q2));
        }
      }
      o[1] += Uw * hz + Vw * hx; o[2] += Vw * hz - Uw * hx;
    }
    let c = C0 + cG + cZ * z;
    if (bOn) { const X = x - bu.x, Z = z - bu.z; c += bu.dC * Math.exp(-(X * X + Z * Z) * bI); }
    if (ckC) c += ckC * Math.sin(kk * x) * Math.sin(kk * z);
    o[0] = c;
  }

  // ghost: U_g = grad phi, phi = Re f, f(w) = e^{i beta} prod_k (w − w_k)², w = (x + i z)/LSG. Harmonic, so
  // div U_g = 0; f and f' vanish at every node, so phi(node) = 0 and U_g(node) = 0: by (42), (27) and (31)
  // no datum of the linear model changes. U_g = (Re f', −Im f') with f' = f · sum_k 2/(w − w_k) (up to 1/LSG).
  let gx = null, gz = null, gA = 0, gc = 1, gs = 0;
  function ghostAdd(x, z, o) {
    const wx = x / LSG, wz = z / LSG;
    let pr = 1, pi = 0, sr = 0, si = 0;
    for (let k = 0; k < gx.length; k++) {
      const dr = wx - gx[k], di = wz - gz[k], m2 = dr * dr + di * di;
      if (m2 < 1e-24) return;
      const qr = dr * dr - di * di, qi = 2 * dr * di, npr = pr * qr - pi * qi;
      pi = pr * qi + pi * qr; pr = npr;
      sr += 2 * dr / m2; si -= 2 * di / m2;
    }
    const fr = pr * sr - pi * si, fi = pr * si + pi * sr;
    o[1] += gA * (fr * gc - fi * gs);
    o[2] -= gA * (fr * gs + fi * gc);
  }
  const T = { P, tr, ground: (x) => groundZ(tr, x), ghostScale: 0, nElems: nEl };
  T.base = base;
  T.at = base;
  if (P.ghost && P.ghost.on && nodes && nodes.length) {
    gx = nodes.map(n => n.x / LSG); gz = nodes.map(n => n.z / LSG);
    gc = Math.cos(P.ghost.beta || 0); gs = Math.sin(P.ghost.beta || 0); gA = 1;
    const o = [0, 0, 0];
    let mx = 0;
    for (let i = 0; i <= 80; i++) for (let k = 0; k <= 40; k++) {
      const x = LX * i / 80, z = LZ * k / 40;
      if (z < groundZ(tr, x)) continue;
      o[1] = 0; o[2] = 0; ghostAdd(x, z, o);
      mx = Math.max(mx, Math.hypot(o[1], o[2]));
    }
    gA = mx > 0 ? P.ghost.amp / mx : 0;
    T.ghostScale = gA;
    T.at = (x, z, o) => { base(x, z, o); ghostAdd(x, z, o); };
  }
  // ground line every metre (drawing, line-of-sight tests)
  const gl = new Float64Array(LX + 1);
  for (let i = 0; i <= LX; i++) gl[i] = groundZ(tr, i);
  T.groundLine = gl;
  T.groundAt = (x) => {
    if (x <= 0) return gl[0];
    if (x >= LX) return gl[LX];
    const i = Math.floor(x), f = x - i;
    return gl[i] * (1 - f) + gl[i + 1] * f;
  };
  // vorticity omega = dw/dx − du/dz (positive = counter-clockwise as drawn), by central differences
  const F = [0, 0, 0];
  T.vort = (x, z) => {
    const h = 0.5;
    T.at(x + h, z, F); const w1 = F[2]; T.at(x - h, z, F); const w0 = F[2];
    T.at(x, z + h, F); const u1 = F[1]; T.at(x, z - h, F); const u0 = F[1];
    return (w1 - w0) / (2 * h) - (u1 - u0) / (2 * h);
  };
  return T;
}

// node positions: microphones sit on 2 m masts on the ground, drones at least 8 m above it
function placeNodes(T, nodes) {
  nodes.forEach(n => {
    n.x = Math.min(LX - 2, Math.max(2, n.x));
    const g = T.ground(n.x);
    if (n.kind === "mic") n.z = g + MAST;
    else n.z = Math.min(LZ - 2, Math.max(g + 8, n.z));
  });
  return nodes;
}

function lineBlocked(T, a, b) {           // straight chord passes below the ground somewhere
  const L = Math.hypot(b.x - a.x, b.z - a.z), n = Math.max(2, Math.ceil(L));
  for (let k = 1; k < n; k++) {
    const f = k / n, x = a.x + f * (b.x - a.x), z = a.z + f * (b.z - a.z);
    if (z < T.groundAt(x) - 1e-6) return true;
  }
  return false;
}

/* =========================================================================
   2) Exact rays: Hamilton's equations (9) with omega = 1, so p = grad T and dT/dt = 1
   ========================================================================= */
function makeRayRHS(at) {
  const F = [0, 0, 0], h = 0.05;
  return function (x, z, px, pz, o) {
    at(x, z, F); const c = F[0], u = F[1], w = F[2];
    at(x + h, z, F); const c1 = F[0], u1 = F[1], w1 = F[2];
    at(x - h, z, F);
    const cx = (c1 - F[0]) / (2 * h), ux = (u1 - F[1]) / (2 * h), wx = (w1 - F[2]) / (2 * h);
    at(x, z + h, F); const c2 = F[0], u2 = F[1], w2 = F[2];
    at(x, z - h, F);
    const cz = (c2 - F[0]) / (2 * h), uz = (u2 - F[1]) / (2 * h), wz = (w2 - F[2]) / (2 * h);
    const pm = Math.hypot(px, pz);
    o[0] = c * px / pm + u;                    // dx/dt = c p/|p| + U
    o[1] = c * pz / pm + w;
    o[2] = -pm * cx - (px * ux + pz * wx);     // dp_m/dt = −|p| d_m c − p_l d_m U_l
    o[3] = -pm * cz - (px * uz + pz * wz);
  };
}
function rk4(rhs, s, dt, k1, k2, k3, k4, out) {
  rhs(s[0], s[1], s[2], s[3], k1);
  rhs(s[0] + 0.5 * dt * k1[0], s[1] + 0.5 * dt * k1[1], s[2] + 0.5 * dt * k1[2], s[3] + 0.5 * dt * k1[3], k2);
  rhs(s[0] + 0.5 * dt * k2[0], s[1] + 0.5 * dt * k2[1], s[2] + 0.5 * dt * k2[2], s[3] + 0.5 * dt * k2[3], k3);
  rhs(s[0] + dt * k3[0], s[1] + dt * k3[1], s[2] + dt * k3[2], s[3] + dt * k3[3], k4);
  for (let i = 0; i < 4; i++) out[i] = s[i] + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
}
// Two-point ray from a to b: shoot with front-normal angle th (relative to the chord) until the ray crosses the
// plane through b normal to the chord, then adjust th by the secant method until it hits b (miss < 1e-5 m).
// Returns travel time tau, slowness p at b (p = grad T: front normal times local slowness), path, ok flag.
function shoot(at, a, b, opts) {
  opts = opts || {};
  const rhs = makeRayRHS(at);
  const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz), tx = dx / L, tz = dz / L, ex = -tz, ez = tx;
  const F = [0, 0, 0];
  at(a.x, a.z, F);
  const c = F[0], u = F[1], w = F[2], Upar = u * tx + w * tz, Uper = u * ex + w * ez;
  const V = Upar + Math.sqrt(Math.max(c * c - Uper * Uper, 1));
  const n0x = (V * tx - u) / c, n0z = (V * tz - w) / c;          // uniform-field normal at the emitter, (12)–(14)
  const th0 = Math.atan2(n0x * ex + n0z * ez, n0x * tx + n0z * tz);
  const nSteps = Math.max(40, Math.ceil(L / (opts.step || 3))), dt = L / C0 / nSteps;
  const k1 = [0, 0, 0, 0], k2 = [0, 0, 0, 0], k3 = [0, 0, 0, 0], k4 = [0, 0, 0, 0];
  const s = [0, 0, 0, 0], s1 = [0, 0, 0, 0], d = [0, 0, 0, 0];
  const ground = opts.ground || null;
  function run(th, keep) {
    const nx = tx * Math.cos(th) + ex * Math.sin(th), nz = tz * Math.cos(th) + ez * Math.sin(th);
    at(a.x, a.z, F);
    const pm = 1 / (F[0] + F[1] * nx + F[2] * nz);               // omega = c|p| + U.p = 1
    s[0] = a.x; s[1] = a.z; s[2] = pm * nx; s[3] = pm * nz;
    let t = 0, sig = 0, clear = Infinity;
    const path = keep ? [a.x, a.z] : null;
    for (let it = 0; it < 4 * nSteps; it++) {
      rk4(rhs, s, dt, k1, k2, k3, k4, s1);
      const sig1 = (s1[0] - a.x) * tx + (s1[1] - a.z) * tz;
      if (!(sig1 > sig - 1e-9) || !isFinite(sig1)) return null;   // ray turned back or blew up
      if (sig1 >= L) {
        // land exactly on the plane sigma = L: partial step, then one Newton correction along the ray velocity
        let h = dt * (L - sig) / (sig1 - sig);
        rk4(rhs, s, h, k1, k2, k3, k4, s1);
        for (let r = 0; r < 2; r++) {
          const sg = (s1[0] - a.x) * tx + (s1[1] - a.z) * tz;
          rhs(s1[0], s1[1], s1[2], s1[3], d);
          const hh = (L - sg) / (d[0] * tx + d[1] * tz);
          rk4(rhs, s1, hh, k1, k2, k3, k4, s1);
          h += hh;
        }
        t += h;
        if (path) path.push(s1[0], s1[1]);
        return { miss: (s1[0] - a.x) * ex + (s1[1] - a.z) * ez, t, px: s1[2], pz: s1[3], path, clear };
      }
      for (let i = 0; i < 4; i++) s[i] = s1[i];
      t += dt; sig = sig1;
      if (keep && ground) clear = Math.min(clear, s[1] - ground(s[0]));   // accepted points only (not the overshoot)
      if (path && it % 3 === 2) path.push(s[0], s[1]);
    }
    return null;
  }
  let thA = th0, rA = run(thA, false);
  if (!rA) return { ok: false, L };
  if (Math.abs(rA.miss) < 1e-5) rA = run(thA, true);
  else {
    let thB = th0 + (rA.miss > 0 ? -1 : 1) * Math.min(0.02, Math.abs(rA.miss) / L + 1e-6), rB = run(thB, false);
    let ok = false;
    for (let it = 0; it < 14 && rB; it++) {
      if (Math.abs(rB.miss) < 1e-5) { ok = true; break; }
      const den = rB.miss - rA.miss;
      if (Math.abs(den) < 1e-15) break;
      const thC = thB - rB.miss * (thB - thA) / den;
      if (!isFinite(thC) || Math.abs(thC) > 0.6) break;
      thA = thB; rA = rB; thB = thC; rB = run(thB, false);
    }
    if (!ok) return { ok: false, L };
    rA = run(thB, true);
    if (!rA) return { ok: false, L };
  }
  const pm = Math.hypot(rA.px, rA.pz);
  return { ok: true, L, tau: rA.t, px: rA.px, pz: rA.pz, pm, nx: rA.px / pm, nz: rA.pz / pm,
           ne: (rA.px * ex + rA.pz * ez) / pm, path: rA.path, miss: rA.miss, clear: rA.clear };
}

/* =========================================================================
   3) Linear kernels applied to the true field (the "inverse crime" data model)
   ========================================================================= */
// For the ordered chord a -> b: <U.t> (24), <c> and <U_perp²> (25), the front-normal deflection n.e (27) and the
// local slowness datum c(b) + U(b).n − c0 (31) with n = normalize(t + (n.e) e). Composite 4-point Gauss.
function linearChord(T, a, b) {
  const at = T.at, F = [0, 0, 0], h = 0.05;
  const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz), tx = dx / L, tz = dz / L, ex = -tz, ez = tx;
  const nseg = Math.max(8, Math.ceil(L / 4)), hs = L / nseg / 2;
  let iUt = 0, iC = 0, iUp2 = 0, iUe = 0, iRef = 0;
  for (let k = 0; k < nseg; k++) {
    const sm = (2 * k + 1) * hs;
    for (let q = 0; q < 4; q++) {
      const s = sm + hs * GLX[q], wq = hs * GLW[q], x = a.x + s * tx, z = a.z + s * tz;
      at(x, z, F);
      const c = F[0], ut = F[1] * tx + F[2] * tz, ue = F[1] * ex + F[2] * ez;
      iUt += wq * ut; iC += wq * c; iUp2 += wq * ue * ue; iUe += wq * ue;
      at(x + h * ex, z + h * ez, F); const fp = F[0] + F[1] * tx + F[2] * tz;
      at(x - h * ex, z - h * ez, F); const fm = F[0] + F[1] * tx + F[2] * tz;
      iRef += wq * (s / L) * (fp - fm) / (2 * h);           // d_e (delta c + U.t), weight s/L (toward the receiver)
    }
  }
  const ne = -(iUe / L + iRef) / C0;                          // (27)
  let nx = tx + ne * ex, nz = tz + ne * ez; const nn = Math.hypot(nx, nz); nx /= nn; nz /= nn;
  at(b.x, b.z, F);
  return { L, Ut: iUt / L, c: iC / L, Up2: iUp2 / L, ne, nx, nz, loc: F[0] - C0 + F[1] * nx + F[2] * nz };
}

/* =========================================================================
   4) Synthetic data per node pair, with reproducible noise
   ========================================================================= */
function hash01(n) {                       // mulberry32 step: uniform in [0, 1)
  let t = (n + 0x6D2B79F5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
function gauss(seed, a, b, k) {            // standard normal, fixed for (seed, node ids, datum kind)
  const n = (seed * 7919 + a * 104729 + b * 1299709 + k * 15485863) | 0;
  const u1 = 1 - hash01(n), u2 = hash01(n ^ 0x5bd1e995);
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}
// error of a window-mean D or S scales like 1/sqrt(L) (39); sD is quoted for a 200 m chord
const sigDS = (sD, L) => sD * Math.sqrt(200 / Math.max(L, 50));

// What one pair measures without noise: its status and, if sound gets through, D, S, the two arrival angles, the two
// local sound speeds and (ray model) the two paths. It depends only on the true field and on the two end points.
function pairExact(T, A, B, L, D) {
  if (lineBlocked(T, A, B)) return { status: "blocked" };
  if (D.model === "ray") {
    // a direct arrival needs an eigenray that stays above the ground; refraction can bend it into the ground
    // (upwind or under a temperature lapse: the refractive shadow zone), and then the pair has no direct path
    const o = { step: D.step, ground: T.groundAt };
    const fw = shoot(T.at, A, B, o), bw = shoot(T.at, B, A, o);
    if (!fw.ok || !bw.ok || fw.clear < -0.05 || bw.clear < -0.05) return { status: "noray" };
    return { status: "ok", D: L / 2 * (1 / fw.tau - 1 / bw.tau), S: L / 2 * (1 / fw.tau + 1 / bw.tau),   // (24)
      thF: fw.ne, thB: bw.ne, locF: 1 / fw.pm - C0, locB: 1 / bw.pm - C0,                                // (15), (31)
      pathF: fw.path, pathB: bw.path, tauF: fw.tau, tauB: bw.tau };
  }
  const lf = linearChord(T, A, B), lb = linearChord(T, B, A);
  return { status: "ok", D: lf.Ut, S: lf.c - lf.Up2 / (2 * C0),                                          // (24), (25)
    thF: lf.ne, thB: lb.ne, locF: lf.loc, locB: lb.loc };                                               // (27), (31)
}
// cache (optional): a Map that the caller keeps for as long as the true field T stays the same. A pair whose two nodes
// did not move is then not traced again: dragging one of N nodes costs N − 1 pairs instead of N(N − 1)/2. After the
// call the Map holds the pairs of this call only. The noise is added afresh from (seed, node ids), exactly as without
// a cache, so the data are the same numbers either way.
function synthesize(T, nodes, D, cache) {
  const pairs = [];
  const noise = D.noise ? 1 : 0;
  const keep = cache ? new Map() : null;
  for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
    const A = nodes[i], B = nodes[j], L = Math.hypot(B.x - A.x, B.z - A.z);
    const pr = { i, j, L, a: A, b: B };
    pairs.push(pr);
    if (L < 1) { pr.status = "short"; continue; }
    const key = cache ? `${D.model}|${D.step}|${A.x}|${A.z}|${B.x}|${B.z}` : "";
    const ex = (cache && cache.get(key)) || pairExact(T, A, B, L, D);
    if (keep) keep.set(key, ex);
    if (ex.status !== "ok") { pr.status = ex.status; continue; }
    if (ex.pathF) { pr.pathF = ex.pathF; pr.pathB = ex.pathB; pr.tauF = ex.tauF; pr.tauB = ex.tauB; }
    const sDS = sigDS(D.sD, L), sTh = D.sTh / 1000, sL = D.sLoc, s = D.seed | 0, ia = A.id | 0, ib = B.id | 0;
    pr.status = "ok";
    pr.sDS = sDS; pr.sTh = sTh; pr.sLoc = sL;
    pr.D = ex.D + noise * sDS * gauss(s, ia, ib, 1);
    pr.S = ex.S + noise * sDS * gauss(s, ia, ib, 2);
    pr.thF = ex.thF + noise * sTh * gauss(s, ia, ib, 3);
    pr.thB = ex.thB + noise * sTh * gauss(s, ib, ia, 3);
    pr.locF = ex.locF + noise * sL * gauss(s, ia, ib, 4);
    pr.locB = ex.locB + noise * sL * gauss(s, ib, ia, 4);
    pr.exact = { D: ex.D, S: ex.S, thF: ex.thF, thB: ex.thB, locF: ex.locF, locB: ex.locB };
  }
  if (cache) { cache.clear(); keep.forEach((v, k) => cache.set(k, v)); }
  return pairs;
}

/* =========================================================================
   5) Basis: tensor cubic B-splines on [0, LX] × [0, LZ]; m = (a: psi coefficients, b: delta-c coefficients)
   ========================================================================= */
function makeBasis(spacing) {
  const nx = Math.max(2, Math.round(LX / spacing)), nz = Math.max(2, Math.round(LZ / spacing));
  const npx = nx + 3, npz = nz + 3, nc = npx * npz;
  return { nx, nz, hx: LX / nx, hz: LZ / nz, npx, npz, nc, n: 2 * nc, spacing };
}
// the 4 cubic B-spline pieces active on a cell, at local t in [0,1]: values and d/dt, d²/dt², d³/dt³
function bsp(t, o0, o1, o2, o3) {
  const s = 1 - t, t2 = t * t, t3 = t2 * t;
  o0[0] = s * s * s / 6; o0[1] = (3 * t3 - 6 * t2 + 4) / 6; o0[2] = (-3 * t3 + 3 * t2 + 3 * t + 1) / 6; o0[3] = t3 / 6;
  o1[0] = -s * s / 2;    o1[1] = (3 * t2 - 4 * t) / 2;      o1[2] = (-3 * t2 + 2 * t + 1) / 2;          o1[3] = t2 / 2;
  o2[0] = s;             o2[1] = 3 * t - 2;                  o2[2] = -3 * t + 1;                          o2[3] = t;
  if (o3) { o3[0] = -1; o3[1] = 3; o3[2] = -3; o3[3] = 1; }
}
function cellOf(v, h, n) {
  let i = Math.floor(v / h);
  if (i < 0) i = 0; else if (i > n - 1) i = n - 1;
  return i;
}
// evaluation helper: fills X0..X2, Z0..Z2 (already divided by the cell size) and returns the first index
function makeEval(B) {
  const X0 = new Float64Array(4), X1 = new Float64Array(4), X2 = new Float64Array(4);
  const Z0 = new Float64Array(4), Z1 = new Float64Array(4), Z2 = new Float64Array(4);
  const ev = { X0, X1, X2, Z0, Z1, Z2, ix: 0, iz: 0 };
  ev.at = function (x, z) {
    const ix = cellOf(x, B.hx, B.nx), iz = cellOf(z, B.hz, B.nz);
    bsp(x / B.hx - ix, X0, X1, X2, null); bsp(z / B.hz - iz, Z0, Z1, Z2, null);
    for (let p = 0; p < 4; p++) { X1[p] /= B.hx; X2[p] /= B.hx * B.hx; Z1[p] /= B.hz; Z2[p] /= B.hz * B.hz; }
    ev.ix = ix; ev.iz = iz;
  };
  return ev;
}
// reconstruction at a point: o = [delta c, u, w, omega], omega = dw/dx − du/dz = −(psi_xx + psi_zz)
function evalModel(B, ev, m, x, z, o) {
  ev.at(x, z);
  const { X0, X1, X2, Z0, Z1, Z2, ix, iz } = ev, nc = B.nc, npz = B.npz;
  let dc = 0, u = 0, w = 0, om = 0;
  for (let p = 0; p < 4; p++) {
    const base = (ix + p) * npz + iz;
    for (let r = 0; r < 4; r++) {
      const k = base + r, a = m[k], b = m[nc + k];
      dc += b * X0[p] * Z0[r];
      u += a * X0[p] * Z1[r];
      w -= a * X1[p] * Z0[r];
      om -= a * (X2[p] * Z0[r] + X0[p] * Z2[r]);
    }
  }
  o[0] = dc; o[1] = u; o[2] = w; o[3] = om;
}

/* =========================================================================
   6) Kernel rows G_n (44): exact Gauss quadrature between the knot crossings of the chord
   ========================================================================= */
function chordPieces(B, xa, za, tx, tz, L) {
  const bs = [0, L];
  if (Math.abs(tx) > 1e-12) for (let i = 0; i <= B.nx; i++) { const s = (i * B.hx - xa) / tx; if (s > 1e-9 && s < L - 1e-9) bs.push(s); }
  if (Math.abs(tz) > 1e-12) for (let i = 0; i <= B.nz; i++) { const s = (i * B.hz - za) / tz; if (s > 1e-9 && s < L - 1e-9) bs.push(s); }
  return bs.sort((p, q) => p - q);
}
// rows for the ordered chord a -> b: D-row <U.t> (24), S-row <delta c> (25), th-row n.e (27); s runs from a
function chordRows(B, a, b, want) {
  const n = B.n, nc = B.nc, npz = B.npz, ev = makeEval(B);
  const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz), tx = dx / L, tz = dz / L, ex = -tz, ez = tx;
  const gD = want.D ? new Float64Array(n) : null, gS = want.S ? new Float64Array(n) : null, gT = want.th ? new Float64Array(n) : null;
  const bs = chordPieces(B, a.x, a.z, tx, tz, L);
  for (let k = 0; k < bs.length - 1; k++) {
    const hs = (bs[k + 1] - bs[k]) / 2;
    if (hs < 1e-12) continue;
    const sm = (bs[k] + bs[k + 1]) / 2;
    for (let q = 0; q < 4; q++) {
      const s = sm + hs * GLX[q], wq = hs * GLW[q], wl = wq / L, ws = wq * s / L;
      ev.at(a.x + s * tx, a.z + s * tz);
      const { X0, X1, X2, Z0, Z1, Z2, ix, iz } = ev;
      for (let p = 0; p < 4; p++) {
        const base = (ix + p) * npz + iz;
        for (let r = 0; r < 4; r++) {
          const kk = base + r;
          const b00 = X0[p] * Z0[r], b01 = X0[p] * Z1[r], b10 = X1[p] * Z0[r];
          if (gD) gD[kk] += wl * (tx * b01 - tz * b10);                     // U.t with u = psi_z, w = −psi_x
          if (gS) gS[nc + kk] += wl * b00;
          if (gT) {
            const b11 = X1[p] * Z1[r], b20 = X2[p] * Z0[r], b02 = X0[p] * Z2[r];
            const Ue = ex * b01 - ez * b10;
            const dUt = tx * (ex * b11 + ez * b02) - tz * (ex * b20 + ez * b11);  // d_e(U.t): u_x = b11, u_z = b02, w_x = −b20, w_z = −b11
            gT[kk] -= (wl * Ue + ws * dUt) / C0;
            gT[nc + kk] -= ws * (ex * b10 + ez * b01) / C0;                  // d_e delta c
          }
        }
      }
    }
  }
  return { gD, gS, gT, L };
}
// point row: delta c(x) + U(x).n (31); with psiOnly: psi(x) (impermeable-ground pseudo-datum)
function pointRow(B, x, z, nx, nz, psiOnly) {
  const g = new Float64Array(B.n), nc = B.nc, npz = B.npz, ev = makeEval(B);
  ev.at(x, z);
  const { X0, X1, Z0, Z1, ix, iz } = ev;
  for (let p = 0; p < 4; p++) for (let r = 0; r < 4; r++) {
    const kk = (ix + p) * npz + iz + r;
    if (psiOnly) { g[kk] = X0[p] * Z0[r]; continue; }
    g[kk] = nx * X0[p] * Z1[r] - nz * X1[p] * Z0[r];
    g[nc + kk] = X0[p] * Z0[r];
  }
  return g;
}
function nonzeros(g) {
  let c = 0;
  for (let k = 0; k < g.length; k++) if (g[k] !== 0) c++;
  const idx = new Int32Array(c), val = new Float64Array(c);
  c = 0;
  for (let k = 0; k < g.length; k++) if (g[k] !== 0) { idx[c] = k; val[c] = g[k]; c++; }
  return { idx, val };
}

// Rows of the linear system from the synthetic pairs. Each row: sparse g, datum y, sigma s, kind, pair index.
function buildRows(B, T, pairs, opt) {
  const rows = [];
  const add = (g, y, s, kind, pi, extra) => { const nz = nonzeros(g); rows.push(Object.assign({ idx: nz.idx, val: nz.val, y, y0: y, s, kind, pair: pi }, extra || {})); };
  pairs.forEach((pr, pi) => {
    if (pr.status !== "ok") return;
    const A = pr.a, Bn = pr.b;
    if (opt.DS || opt.dir) {
      const f = chordRows(B, A, Bn, { D: opt.DS, S: opt.DS, th: opt.dir });
      if (opt.DS) {
        add(f.gD, pr.D, pr.sDS, "D", pi, { tag: "D" });
        add(f.gS, pr.S - C0, pr.sDS, "S", pi, { tag: "S", chord: [A, Bn] });       // y = S − c0 (+ U_perp² term, see solve)
      }
      if (opt.dir) {
        add(f.gT, pr.thF, pr.sTh, "th", pi, { tag: "thF" });
        add(chordRows(B, Bn, A, { th: true }).gT, pr.thB, pr.sTh, "th", pi, { tag: "thB" });
      }
    }
    if (opt.loc) {
      // (31) uses the measured front normal: rebuild it from the measured deflection n.e
      const L = pr.L, tx = (Bn.x - A.x) / L, tz = (Bn.z - A.z) / L, ex = -tz, ez = tx;
      const nF = [Math.sqrt(1 - pr.thF * pr.thF) * tx + pr.thF * ex, Math.sqrt(1 - pr.thF * pr.thF) * tz + pr.thF * ez];
      const nB = [-Math.sqrt(1 - pr.thB * pr.thB) * tx - pr.thB * ex, -Math.sqrt(1 - pr.thB * pr.thB) * tz - pr.thB * ez];
      add(pointRow(B, Bn.x, Bn.z, nF[0], nF[1]), pr.locF, pr.sLoc, "loc", pi, { tag: "locF" });
      add(pointRow(B, A.x, A.z, nB[0], nB[1]), pr.locB, pr.sLoc, "loc", pi, { tag: "locB" });
    }
  });
  const nReal = rows.length;
  if (opt.ground) {                        // extra prior: no flow through the ground, psi = 0 along it
    const step = B.spacing / 2;
    for (let x = 0; x <= LX + 1e-9; x += step) add(pointRow(B, x, T.ground(x), 0, 0, true), 0, 0.5, "ground", -1);
  }
  return { rows, nReal };
}

/* =========================================================================
   7) Prior: roughness relative to the linear field of (47) — H² seminorm of U and of delta c
   ========================================================================= */
// R(U) = (LREF⁴/A) ∫ |∇∇u|² + |∇∇w|² = (LREF⁴/A) ∫ psi_xxx² + 3 psi_xxz² + 3 psi_xzz² + psi_zzz²
// R(c) = (LREF⁴/A) ∫ dc_xx² + 2 dc_xz² + dc_zz²       (both zero exactly for linear fields; in (m/s)²)
const priorCache = new Map();
function priorMats(B) {
  const key = B.nx + "x" + B.nz;
  if (priorCache.has(key)) return priorCache.get(key);
  const nc = B.nc, npz = B.npz, PU = new Float64Array(nc * nc), PC = new Float64Array(nc * nc);
  const fac = Math.pow(LREF, 4) / (LX * LZ);
  const X = [0, 1, 2, 3].map(() => new Float64Array(4)), Z = [0, 1, 2, 3].map(() => new Float64Array(4));
  const idx = new Int32Array(16), v = [0, 1, 2, 3, 4, 5, 6].map(() => new Float64Array(16));
  const wU = [1, 3, 3, 1], wC = [1, 2, 1];
  for (let ix = 0; ix < B.nx; ix++) for (let iz = 0; iz < B.nz; iz++) {
    for (let qa = 0; qa < 4; qa++) for (let qb = 0; qb < 4; qb++) {
      bsp((GLX[qa] + 1) / 2, X[0], X[1], X[2], X[3]); bsp((GLX[qb] + 1) / 2, Z[0], Z[1], Z[2], Z[3]);
      const w = GLW[qa] * GLW[qb] * B.hx * B.hz / 4 * fac, hx = B.hx, hz = B.hz;
      let c = 0;
      for (let p = 0; p < 4; p++) for (let r = 0; r < 4; r++, c++) {
        idx[c] = (ix + p) * npz + iz + r;
        v[0][c] = X[3][p] * Z[0][r] / (hx * hx * hx);
        v[1][c] = X[2][p] * Z[1][r] / (hx * hx * hz);
        v[2][c] = X[1][p] * Z[2][r] / (hx * hz * hz);
        v[3][c] = X[0][p] * Z[3][r] / (hz * hz * hz);
        v[4][c] = X[2][p] * Z[0][r] / (hx * hx);
        v[5][c] = X[1][p] * Z[1][r] / (hx * hz);
        v[6][c] = X[0][p] * Z[2][r] / (hz * hz);
      }
      for (let a = 0; a < 16; a++) {
        const ra = idx[a] * nc;
        for (let b = 0; b < 16; b++) {
          const cb = idx[b];
          PU[ra + cb] += w * (wU[0] * v[0][a] * v[0][b] + wU[1] * v[1][a] * v[1][b] + wU[2] * v[2][a] * v[2][b] + wU[3] * v[3][a] * v[3][b]);
          PC[ra + cb] += w * (wC[0] * v[4][a] * v[4][b] + wC[1] * v[5][a] * v[5][b] + wC[2] * v[6][a] * v[6][b]);
        }
      }
    }
  }
  const out = { PU, PC };
  priorCache.set(key, out);
  return out;
}

/* =========================================================================
   8) Dense linear algebra (row-major, symmetric positive definite)
   ========================================================================= */
function cholesky(A, n) {                  // A = L Lᵀ in place (lower triangle); false if not positive definite
  for (let j = 0; j < n; j++) {
    const rj = j * n;
    let d = A[rj + j];
    for (let k = 0; k < j; k++) d -= A[rj + k] * A[rj + k];
    if (!(d > 0)) return false;
    d = Math.sqrt(d); A[rj + j] = d;
    for (let i = j + 1; i < n; i++) {
      const ri = i * n;
      let s = A[ri + j];
      for (let k = 0; k < j; k++) s -= A[ri + k] * A[rj + k];
      A[ri + j] = s / d;
    }
  }
  return true;
}
function forwardSub(L, n, b, k0) {         // b <- L⁻¹ b, b[k] = 0 for k < k0
  for (let i = k0 || 0; i < n; i++) {
    const ri = i * n;
    let s = b[i];
    for (let k = k0 || 0; k < i; k++) s -= L[ri + k] * b[k];
    b[i] = s / L[ri + i];
  }
}
function backSub(L, n, b) {                // b <- L⁻ᵀ b
  for (let i = n - 1; i >= 0; i--) {
    let s = b[i];
    for (let k = i + 1; k < n; k++) s -= L[k * n + i] * b[k];
    b[i] = s / L[i * n + i];
  }
}
function lowerInverse(L, n) {              // M = L⁻¹ (lower triangular)
  const M = new Float64Array(n * n), col = new Float64Array(n);
  for (let j = 0; j < n; j++) {
    col.fill(0); col[j] = 1;
    forwardSub(L, n, col, j);
    for (let i = j; i < n; i++) M[i * n + j] = col[i];
  }
  return M;
}

/* =========================================================================
   9) Inversion (45): A = GᵀC_d⁻¹G + gamma (R_U ⊕ R_c) + weak ridge;  m = A⁻¹ GᵀC_d⁻¹ d
   ========================================================================= */
function makeModel(B, T, pairs, opt) {
  const { rows, nReal } = buildRows(B, T, pairs, opt);
  const n = B.n, GtWG = new Float64Array(n * n);
  rows.forEach(r => {
    const w = 1 / (r.s * r.s), idx = r.idx, val = r.val, m = idx.length;
    for (let a = 0; a < m; a++) {
      const ra = idx[a] * n, va = w * val[a];
      for (let b = 0; b < m; b++) GtWG[ra + idx[b]] += va * val[b];
    }
  });
  return { B, T, pairs, opt, rows, nReal, GtWG, prior: priorMats(B) };
}
function rhsOf(M) {
  const g = new Float64Array(M.B.n);
  M.rows.forEach(r => { const w = r.y / (r.s * r.s); for (let a = 0; a < r.idx.length; a++) g[r.idx[a]] += w * r.val[a]; });
  return g;
}
function factor(M, gamma) {
  const B = M.B, n = B.n, nc = B.nc, A = M.GtWG.slice(), { PU, PC } = M.prior;
  for (let i = 0; i < nc; i++) {
    const ra = i * n, rb = (nc + i) * n + nc, rp = i * nc;
    for (let j = 0; j < nc; j++) { A[ra + j] += gamma * PU[rp + j]; A[rb + j] += gamma * PC[rp + j]; }
    A[ra + i] += 1 / (SIG_PSI * SIG_PSI);
    A[rb + i] += 1 / (SIG_C * SIG_C);
  }
  return cholesky(A, n) ? A : null;
}
// chord mean of U_perp² from the current estimate, for the second-order term of (25)
function chordUp2(B, m, a, b) {
  const ev = makeEval(B), o = [0, 0, 0, 0];
  const L = Math.hypot(b.x - a.x, b.z - a.z), tx = (b.x - a.x) / L, tz = (b.z - a.z) / L, ex = -tz, ez = tx;
  const nseg = Math.max(4, Math.ceil(L / 10)), hs = L / nseg / 2;
  let I = 0;
  for (let k = 0; k < nseg; k++) for (let q = 0; q < 4; q++) {
    const s = (2 * k + 1) * hs + hs * GLX[q];
    evalModel(B, ev, m, a.x + s * tx, a.z + s * tz, o);
    const ue = o[1] * ex + o[2] * ez;
    I += hs * GLW[q] * ue * ue;
  }
  return I / L;
}
function predict(r, m) { let s = 0; for (let a = 0; a < r.idx.length; a++) s += r.val[a] * m[r.idx[a]]; return s; }

function solve(M, gamma) {
  const n = M.B.n, t0 = performance.now();
  M.rows.forEach(r => { r.y = r.y0; });
  const L = factor(M, gamma);
  if (!L) return { ok: false, msg: "the normal matrix is not positive definite" };
  let m = rhsOf(M);
  forwardSub(L, n, m); backSub(L, n, m);
  if (M.opt.corrS) {                       // (25): move <U_perp²>/(2 c0) to the data side with the estimated U, re-solve
    M.rows.forEach(r => { if (r.kind === "S") r.y = r.y0 + chordUp2(M.B, m, r.chord[0], r.chord[1]) / (2 * C0); });
    m = rhsOf(M);
    forwardSub(L, n, m); backSub(L, n, m);
  }
  let chi2 = 0;
  for (let k = 0; k < M.nReal; k++) { const r = M.rows[k], e = (r.y - predict(r, m)) / r.s; chi2 += e * e; }
  return { ok: true, M, gamma, L, m, chi2, nData: M.nReal, ms: performance.now() - t0, Linv: null };
}
// posterior standard deviation (46) of delta c, u, w, omega at (x, z): Var = phiᵀ C_post phi = |L⁻¹ phi|²
function stdAt(sol, ev, x, z, o) {
  const B = sol.M.B, n = B.n, nc = B.nc, npz = B.npz;
  if (!sol.Linv) sol.Linv = lowerInverse(sol.L, n);
  const Mi = sol.Linv;
  ev.at(x, z);
  const { X0, X1, X2, Z0, Z1, Z2, ix, iz } = ev;
  const acc = [0, 0, 0, 0], col = new Int32Array(16), fc = new Float64Array(16), fu = new Float64Array(16), fw = new Float64Array(16), fo = new Float64Array(16);
  let c = 0;
  for (let p = 0; p < 4; p++) for (let r = 0; r < 4; r++, c++) {
    col[c] = (ix + p) * npz + iz + r;
    fc[c] = X0[p] * Z0[r]; fu[c] = X0[p] * Z1[r]; fw[c] = -X1[p] * Z0[r]; fo[c] = -(X2[p] * Z0[r] + X0[p] * Z2[r]);
  }
  let kmin = n;
  for (let q = 0; q < 16; q++) kmin = Math.min(kmin, col[q]);
  for (let i = kmin; i < n; i++) {         // row i of L⁻¹ times the four functionals
    const ri = i * n;
    let vc = 0, vu = 0, vw = 0, vo = 0;
    for (let q = 0; q < 16; q++) {
      const ka = col[q], ma = Mi[ri + ka], mb = Mi[ri + nc + ka];
      vc += mb * fc[q]; vu += ma * fu[q]; vw += ma * fw[q]; vo += ma * fo[q];
    }
    acc[0] += vc * vc; acc[1] += vu * vu; acc[2] += vw * vw; acc[3] += vo * vo;
  }
  o[0] = Math.sqrt(acc[0]); o[1] = Math.sqrt(acc[1]); o[2] = Math.sqrt(acc[2]); o[3] = Math.sqrt(acc[3]);
}

// Leave-pair-out prediction error (7.3) for one gamma: whitened residuals r, hat matrix H = W½ G A⁻¹ Gᵀ W½;
// leaving out the rows P of one pair changes their residual to (I − H_PP)⁻¹ r_P (Woodbury). Mean square per datum.
function looScore(M, gamma, ySnap) {
  const n = M.B.n, L = factor(M, gamma);
  if (!L) return NaN;
  const real = M.rows.slice(0, M.nReal);
  M.rows.forEach((r, k) => { r.y = ySnap[k]; });
  const m = rhsOf(M); forwardSub(L, n, m); backSub(L, n, m);
  const groups = new Map();
  real.forEach((r, k) => { if (!groups.has(r.pair)) groups.set(r.pair, []); groups.get(r.pair).push(k); });
  let tot = 0, cnt = 0;
  const v = new Float64Array(n);
  groups.forEach(ks => {
    const q = ks.length, V = ks.map(k => {
      const r = real[k]; v.fill(0);
      let k0 = n;
      for (let a = 0; a < r.idx.length; a++) { v[r.idx[a]] = r.val[a] / r.s; k0 = Math.min(k0, r.idx[a]); }
      forwardSub(L, n, v, k0);
      return v.slice(k0);
    });
    const off = ks.map(k => { let k0 = n; real[k].idx.forEach(i => { k0 = Math.min(k0, i); }); return k0; });
    const H = [], res = [];
    for (let a = 0; a < q; a++) {
      H.push([]);
      const ra = real[ks[a]]; res.push((ra.y - predict(ra, m)) / ra.s);
      for (let b = 0; b < q; b++) {
        const o = Math.max(off[a], off[b]);
        let s = 0;
        for (let i = o; i < n; i++) s += V[a][i - off[a]] * V[b][i - off[b]];
        H[a].push((a === b ? 1 : 0) - s);    // I − H
      }
    }
    const x = smallSolve(H, res);
    x.forEach(e => { tot += e * e; cnt++; });
  });
  return cnt ? tot / cnt : NaN;
}
function smallSolve(A, b) {                // Gaussian elimination with partial pivoting (tiny systems)
  const n = b.length, M = A.map((r, i) => r.concat([b[i]]));
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = c + 1; r < n; r++) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
  }
  const x = new Array(n).fill(0);
  for (let r = n - 1; r >= 0; r--) { let s = M[r][n]; for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k]; x[r] = s / M[r][r]; }
  return x;
}

/* =========================================================================
   10) Fronts: ray fans — the expanding spheres of the scheme — in the true or in the reconstructed field
   ========================================================================= */
// the reconstructed field as an at-function (c, u, w) and with an analytic Hamilton right-hand side (9):
// u = psi_z, w = −psi_x, so grad u = (psi_xz, psi_zz), grad w = (−psi_xx, −psi_xz); grad c = grad delta c
function modelAt(B, m) {
  const ev = makeEval(B), o = [0, 0, 0, 0];
  return function (x, z, F) { evalModel(B, ev, m, x, z, o); F[0] = C0 + o[0]; F[1] = o[1]; F[2] = o[2]; };
}
function modelRHS(B, m) {
  const ev = makeEval(B), nc = B.nc, npz = B.npz;
  return function (x, z, px, pz, out) {
    ev.at(x, z);
    const { X0, X1, X2, Z0, Z1, Z2, ix, iz } = ev;
    let dc = 0, cx = 0, cz = 0, u = 0, ux = 0, uz = 0, w = 0, wx = 0, wz = 0;
    for (let p = 0; p < 4; p++) {
      const base = (ix + p) * npz + iz;
      for (let r = 0; r < 4; r++) {
        const k = base + r, a = m[k], b = m[nc + k];
        const b00 = X0[p] * Z0[r], b10 = X1[p] * Z0[r], b01 = X0[p] * Z1[r], b11 = X1[p] * Z1[r];
        dc += b * b00; cx += b * b10; cz += b * b01;
        u += a * b01; ux += a * b11; uz += a * X0[p] * Z2[r];
        w -= a * b10; wx -= a * X2[p] * Z0[r]; wz -= a * b11;
      }
    }
    const c = C0 + dc, pm = Math.hypot(px, pz);
    out[0] = c * px / pm + u;
    out[1] = c * pz / pm + w;
    out[2] = -pm * cx - (px * ux + pz * wx);
    out[3] = -pm * cz - (px * uz + pz * wz);
  };
}
// Fan of nr rays from src with front normals at angles 2 pi j/nr, each scaled so that omega = c|p| + U.p = 1 (then the
// ray parameter is the travel time). Positions are stored every dtS seconds up to K dtS; a ray stops when it leaves the
// slice or goes below the ground (no reflections), alive[j] = its last stored level. The front at time k dtS is the
// curve through the stored positions of level k. c and U at the source define the uniform-field sphere (10)/(12).
function rayFan(rhs, at, src, opts) {
  opts = opts || {};
  const nr = opts.nr || 240, dtS = opts.dtS || 0.02, sub = opts.sub || 2, K = opts.K || 66, h = dtS / sub;
  const ground = opts.ground || (() => 0), N = K + 1;
  const X = new Float64Array(nr * N), Z = new Float64Array(nr * N), alive = new Int16Array(nr);
  const F = [0, 0, 0], s = [0, 0, 0, 0], s1 = [0, 0, 0, 0];
  const k1 = [0, 0, 0, 0], k2 = [0, 0, 0, 0], k3 = [0, 0, 0, 0], k4 = [0, 0, 0, 0];
  at(src.x, src.z, F);
  const c = F[0], U = [F[1], F[2]];
  for (let j = 0; j < nr; j++) {
    const th = (opts.th0 || 0) + 2 * Math.PI * j / nr, nx = Math.cos(th), nz = Math.sin(th), pm = 1 / (c + U[0] * nx + U[1] * nz);
    s[0] = src.x; s[1] = src.z; s[2] = pm * nx; s[3] = pm * nz;
    X[j * N] = src.x; Z[j * N] = src.z;
    let last = 0;
    for (let k = 1; k <= K; k++) {
      for (let q = 0; q < sub; q++) { rk4(rhs, s, h, k1, k2, k3, k4, s1); s[0] = s1[0]; s[1] = s1[1]; s[2] = s1[2]; s[3] = s1[3]; }
      if (!(s[0] >= 0 && s[0] <= LX && s[1] <= LZ && s[1] >= ground(s[0]))) break;
      X[j * N + k] = s[0]; Z[j * N + k] = s[1]; last = k;
    }
    alive[j] = last;
  }
  return { nr, K, dtS, X, Z, alive, src: { x: src.x, z: src.z }, c, U };
}
const wrapAngle = (a) => a - 2 * Math.PI * Math.round(a / (2 * Math.PI));
// Radial distance of each front point from the reference sphere: centre src + U t, radius c t (taken from ref).
// Front offset of fan B against fan A (same source): at every stored time from level 3 on, B's radial deviation minus
// A's, interpolated in the polar angle around the drifted centre. B's ray j is matched to the interval of two
// neighbouring live A rays that brackets its angle, searched outward from A's ray j (a strong field can turn B's ray by
// several ray spacings); points with no bracket within 40 rays (dead rays, folds) are counted in "skipped".
function frontOffset(A, B, ref) {
  ref = ref || A;
  const nr = A.nr, K = Math.min(A.K, B.K), NA = A.K + 1, NB = B.K + 1, reach = Math.min(nr >> 1, 40);
  const phi = new Float64Array(nr), dev = new Float64Array(nr), ok = new Uint8Array(nr);
  const bracket = (ja, ph) => {
    const jb = (ja + 1) % nr;
    if (!ok[ja] || !ok[jb]) return null;
    const pb = wrapAngle(phi[jb] - phi[ja]), pp = wrapAngle(ph - phi[ja]);
    return pb > 0 && pp >= 0 && pp <= pb ? dev[ja] + (pp / pb) * (dev[jb] - dev[ja]) : null;
  };
  let s2 = 0, n = 0, mx = 0, skipped = 0;
  for (let k = 3; k <= K; k++) {
    const t = k * A.dtS, Cx = ref.src.x + ref.U[0] * t, Cz = ref.src.z + ref.U[1] * t, R = ref.c * t;
    for (let j = 0; j < nr; j++) {
      ok[j] = A.alive[j] >= k ? 1 : 0;
      if (!ok[j]) continue;
      const dx = A.X[j * NA + k] - Cx, dz = A.Z[j * NA + k] - Cz;
      phi[j] = Math.atan2(dz, dx); dev[j] = Math.hypot(dx, dz) - R;
    }
    for (let j = 0; j < nr; j++) {
      if (B.alive[j] < k) continue;
      const dx = B.X[j * NB + k] - Cx, dz = B.Z[j * NB + k] - Cz, ph = Math.atan2(dz, dx), dB = Math.hypot(dx, dz) - R;
      let val = null;
      for (let s = 0; s <= reach && val === null; s++) {           // intervals (j−1−s, j−s) and (j+s, j+s+1)
        val = bracket((j - 1 - s + 2 * nr) % nr, ph);
        if (val === null) val = bracket((j + s) % nr, ph);
      }
      if (val === null) { skipped++; continue; }
      const e = dB - val;
      s2 += e * e; n++; mx = Math.max(mx, Math.abs(e));
    }
  }
  return { rms: n ? Math.sqrt(s2 / n) : NaN, max: mx, n, skipped };
}
// Arrival-time offsets at the receivers: two-point rays from src to every other node in both fields; pairs whose true
// ray does not stay above the ground are skipped. Returns (tau_B − tau_A) c0 in metres per receiver.
function receiverOffsets(atA, atB, src, others, ground) {
  return others.map(r => {
    const a = shoot(atA, src, r, { ground }), b = shoot(atB, src, r, { ground });
    if (!a.ok || !b.ok || a.clear < -0.05) return null;
    return { node: r, dt: b.tau - a.tau, d: (b.tau - a.tau) * C0 };
  });
}

/* =========================================================================
   11) Geometry helpers
   ========================================================================= */
// Streamline through (x0, z0): midpoint rule in arc length, in the direction dir (+1 with the wind, −1 against it).
// Stops at the frame, at the ground, in still air, after maxLen metres, or when it comes back to its start (closed
// streamline). Returns [x0, z0, x1, z1, ...].
function streamline(at, x0, z0, opts) {
  opts = opts || {};
  const h = opts.step || 3, dir = opts.dir || 1, ground = opts.ground || null, maxN = Math.ceil((opts.maxLen || 1000) / h);
  const F = [0, 0, 0], out = [x0, z0];
  let x = x0, z = z0;
  for (let n = 0; n < maxN; n++) {
    at(x, z, F);
    let sp = Math.hypot(F[1], F[2]);
    if (!(sp > 1e-3)) break;
    const xm = x + 0.5 * h * dir * F[1] / sp, zm = z + 0.5 * h * dir * F[2] / sp;
    at(xm, zm, F);
    sp = Math.hypot(F[1], F[2]);
    if (!(sp > 1e-3)) break;
    x += h * dir * F[1] / sp; z += h * dir * F[2] / sp;
    if (!isFinite(x) || !isFinite(z)) break;
    out.push(x, z);
    if (x < 0 || x > LX || z > LZ || z < (ground ? ground(x) : 0) - 0.5) break;
    if (n > 8 && Math.hypot(x - x0, z - z0) < 0.75 * h) { out.push(x0, z0); break; }
  }
  return out;
}

function convexHull(pts) {                 // monotone chain; returns the hull polygon (counter-clockwise)
  const P = pts.map(p => [p.x, p.z]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (P.length < 3) return P;
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const p of P) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
function inPoly(poly, x, z) {
  if (poly.length < 3) return false;
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

MF.playModel = {
  LX, LZ, C0, MAST, makeTerrain, etaInto, groundZ, makeTruth, placeNodes, lineBlocked, shoot, linearChord, synthesize,
  makeBasis, bsp, makeEval, evalModel, chordRows, pointRow, buildRows, priorMats, cholesky, forwardSub, backSub,
  lowerInverse, makeModel, factor, solve, stdAt, looScore, predict, chordUp2, convexHull, inPoly, sigDS, gauss,
  makeRayRHS, modelAt, modelRHS, rayFan, frontOffset, receiverOffsets, streamline
};
})();
