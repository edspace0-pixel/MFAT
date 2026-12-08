/* Live demo "fronts": four nodes each emit a pulse; the fronts (rays of Hamilton's equations (9)) in a wind and
   sound-speed profile are morphed spheres; at a probe point P all front normals must obey one local (c, U)
   - the alignment system (51), the eikonal equation (7)-(8); the dashed circles are the uniform-field
   spheres (8)/(12) taken at the emitters (first term of (49), drift and radius of (50)). */
(function () {
"use strict";
let uid = 0;

// ---- core begin (pure physics; no DOM)
const BOX_W = 600, BOX_H = 250, C0 = 340, Z0 = 0.1, KARMAN = 0.4;
const NR = 360, DT = 0.002, NS = 800;
const EMIT = [[90, 40], [520, 60], [300, 210], [140, 190]];
const _w = [0, 0];

// exaggerated wind U(z) and dU/dz into w (U = (U(z), 0))
function windInto(par, z, w) {
  let u, du;
  if (par.prof === "uni") { u = par.U0; du = 0; }
  else if (par.prof === "lin") { u = par.U0 + par.a * z; du = par.a; }
  else { const zz = z < 2 ? 2 : z; u = par.us / KARMAN * Math.log(zz / Z0); du = z < 2 ? 0 : par.us / (KARMAN * z); }
  w[0] = par.X * u; w[1] = par.X * du;
}
function wind(par, z) { const w = [0, 0]; windInto(par, z, w); return w; }

// Hamilton's equations (9) for U = (U(z),0), c = c(z): state (z, kz); kx is constant; out = (dx, dz, dkz)
function deriv(par, kx, z, kz, o) {
  windInto(par, z, _w);
  const kap = Math.sqrt(kx * kx + kz * kz), c = C0 + par.g * z;
  o[0] = c * kx / kap + _w[0];
  o[1] = c * kz / kap;
  o[2] = -kap * par.g - kx * _w[1];
}

function newData() {
  const N = NR * (NS + 1);
  return { RX: new Float32Array(N), RZ: new Float32Array(N), RK: new Float32Array(N),
           KX: new Float32Array(NR), LEN: new Int16Array(NR) };
}

// shoot NR rays from the emitter, scaled so that omega = c|k| + U.k = 1 (then p = k); RK4, step DT
function trace(par, xe, ze, D) {
  const k1 = [0, 0, 0], k2 = [0, 0, 0], k3 = [0, 0, 0], k4 = [0, 0, 0], h = DT;
  const we = wind(par, ze), ce = C0 + par.g * ze;
  for (let j = 0; j < NR; j++) {
    const th = 2 * Math.PI * j / NR, ca = Math.cos(th), sa = Math.sin(th);
    const kap = 1 / (ce + we[0] * ca);
    const kx = kap * ca;
    let x = xe, z = ze, kz = kap * sa;
    const base = j * (NS + 1);
    D.KX[j] = kx; D.RX[base] = x; D.RZ[base] = z; D.RK[base] = kz;
    let n = 0;
    for (; n < NS; n++) {
      deriv(par, kx, z, kz, k1);
      deriv(par, kx, z + 0.5 * h * k1[1], kz + 0.5 * h * k1[2], k2);
      deriv(par, kx, z + 0.5 * h * k2[1], kz + 0.5 * h * k2[2], k3);
      deriv(par, kx, z + h * k3[1], kz + h * k3[2], k4);
      x += h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
      z += h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
      kz += h / 6 * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]);
      if (z <= 0 || z >= BOX_H || x <= 0 || x >= BOX_W) break;
      const i = base + n + 1;
      D.RX[i] = x; D.RZ[i] = z; D.RK[i] = kz;
    }
    D.LEN[j] = n;
  }
}

// arrival time T and slowness vector p at (px, pz) from the nearest ray sample, refined by a local linear
// interpolation in (ray index, time step); null when no front reaches the point
function probe(D, px, pz) {
  const { RX, RZ, RK, KX, LEN } = D;
  let best = 1e18, bj = -1, bn = -1;
  for (let j = 0; j < NR; j++) {
    const base = j * (NS + 1), L = LEN[j];
    for (let n = 0; n <= L; n++) {
      const dx = RX[base + n] - px, dz = RZ[base + n] - pz, d2 = dx * dx + dz * dz;
      if (d2 < best) { best = d2; bj = j; bn = n; }
    }
  }
  if (bj < 0) return null;
  const dist = Math.sqrt(best), j = bj, n = bn, L = LEN[j];
  const at = (jj, nn) => jj * (NS + 1) + nn;
  const jp = (j + 1) % NR, jm = (j + NR - 1) % NR;
  const alP = LEN[jp] >= n, alM = LEN[jm] >= n;
  const i0 = at(j, n), x0 = RX[i0], z0 = RZ[i0];
  const p0x = KX[j], p0z = RK[i0];
  // accept within 3 m, or within 0.6 of the local ray spacing where the rays fan out
  const spacing = alP ? Math.hypot(RX[at(jp, n)] - x0, RZ[at(jp, n)] - z0) : 0;
  if (dist > Math.max(3, 0.6 * spacing)) return null;
  // first-order Taylor value (grad T = p) as fallback
  let T = n * DT + (px - x0) * p0x + (pz - z0) * p0z, qx = p0x, qz = p0z, interp = false;
  if (L >= 1 && (alP || alM)) {
    const ja = alP ? jp : j, jb = alM ? jm : j, dj = (alP ? 1 : 0) + (alM ? 1 : 0);
    const Xj = (RX[at(ja, n)] - RX[at(jb, n)]) / dj, Zj = (RZ[at(ja, n)] - RZ[at(jb, n)]) / dj;
    const Pxj = (KX[ja] - KX[jb]) / dj, Pzj = (RK[at(ja, n)] - RK[at(jb, n)]) / dj;
    const na = Math.min(n + 1, L), nb = Math.max(n - 1, 0), dn = na - nb;
    const Xn = (RX[at(j, na)] - RX[at(j, nb)]) / dn, Zn = (RZ[at(j, na)] - RZ[at(j, nb)]) / dn;
    const Pzn = (RK[at(j, na)] - RK[at(j, nb)]) / dn;
    const det = Xj * Zn - Xn * Zj;
    if (Math.abs(det) > 1e-9) {
      const rx = px - x0, rz = pz - z0;
      const a = (rx * Zn - Xn * rz) / det, b = (Xj * rz - Zj * rx) / det;
      if (Math.abs(a) <= 1.5 && Math.abs(b) <= 4) {
        T = (n + b) * DT; qx = p0x + a * Pxj; qz = p0z + a * Pzj + b * Pzn; interp = true;
        if (dj === 2) {   // second-order term across the rays: p turns with the ray angle, so linear interpolation alone errs by ~1e-5
          const h2 = 0.5 * a * a;
          qx += h2 * (KX[jp] - 2 * KX[j] + KX[jm]);
          qz += h2 * (RK[at(jp, n)] - 2 * RK[i0] + RK[at(jm, n)]);
        }
      }
    }
  }
  return { T, p: [qx, qz], dist, j, n, x: [x0, z0], interp };
}

// perfect sphere of emitter e: uniform field (c, U) taken at the emitter; slowness at P from eq (8)
function sphereAt(par, e, px, pz) {
  const xe = EMIT[e][0], ze = EMIT[e][1];
  const ce = C0 + par.g * ze, Ue = wind(par, ze)[0];
  const dx = px - xe, dz = pz - ze;
  const A = ce * ce - Ue * Ue, B = dx * Ue;
  const t = (-B + Math.sqrt(B * B + A * (dx * dx + dz * dz))) / A;
  let nx = px - (xe + Ue * t), nz = pz - ze;
  const nn = Math.hypot(nx, nz) || 1; nx /= nn; nz /= nn;
  const s = 1 / (ce + Ue * nx);
  return { T: t, p: [nx * s, nz * s], c: ce, U: Ue };
}

// eq (51) in 2D: rows [|p|, p_x, p_z] (c, U_x, U_z)^T = 1, least squares; returns null if fewer than 3 rows
function align(ps) {
  if (ps.length < 3) return null;
  const S = C0, M = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
  const rows = ps.map(p => [S * Math.hypot(p[0], p[1]), S * p[0], S * p[1]]);
  rows.forEach(a => { for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) M[i][j] += a[i] * a[j]; M[i][3] += a[i] * S; } });
  for (let c = 0; c < 3; c++) {
    let piv = c;
    for (let r = c + 1; r < 3; r++) if (Math.abs(M[r][c]) > Math.abs(M[piv][c])) piv = r;
    if (Math.abs(M[piv][c]) < 1e-9) return { singular: true };
    const tmp = M[c]; M[c] = M[piv]; M[piv] = tmp;
    for (let r = 0; r < 3; r++) if (r !== c) {
      const f = M[r][c] / M[c][c];
      for (let k = c; k < 4; k++) M[r][k] -= f * M[c][k];
    }
  }
  const x = [M[0][3] / M[0][0], M[1][3] / M[1][1], M[2][3] / M[2][2]];
  let r2 = 0;
  rows.forEach(a => { const d = a[0] * x[0] + a[1] * x[1] + a[2] * x[2] - S; r2 += d * d; });
  return { c: x[0], Ux: x[1], Uz: x[2], res: Math.sqrt(r2) / S, m: ps.length };
}
// ---- core end

const COLS = ["sound", "ray", "wind", "normal"];
const SC = 0.9, ML = 100, MT = 22, GY = MT + SC * BOX_H, VW = 660, VH = 292;
const X = (x) => ML + SC * x, Y = (z) => GY - SC * z;
const r1 = (v) => v.toFixed(1);

MFAT.demo("fronts", function (el) {
  const id = "frt" + (++uid);
  const F0 = MFAT.fmt;
  const F = (x, d) => F0(Math.abs(x) < 0.5 * Math.pow(10, -(d === undefined ? 2 : d)) ? 0 : x, d);
  const sw = (e) => `<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--${COLS[e]});margin-right:4px"></span>`;
  const markers = COLS.map((c, e) => `<marker id="${id}-m${e}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="f-${c}"/></marker>`).join("");

  el.innerHTML = `<div class="demo-head"><span class="live">LIVE</span> Every node's pulse front: one wind and one sound speed at each point</div>
  <div class="demo-body">
    <div class="demo-stage">
      <svg viewBox="0 0 ${VW} ${VH}" role="img" aria-label="Vertical slice, 600 m by 250 m: four emitters, their expanding fronts morphed by wind and temperature, dashed perfect spheres, and the probe point P with the front normals">
        <defs>${markers}
          <marker id="${id}-mw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="f-wind"/></marker>
          <clipPath id="${id}-clip"><rect x="${ML}" y="${MT}" width="${SC * BOX_W}" height="${SC * BOX_H}"/></clipPath>
        </defs>
        <g class="stat"></g>
        <g class="dyn"></g>
      </svg>
      <div class="demo-note" style="padding:6px 2px 4px">
        <span style="color:var(--muted)">&#9473;</span> front (ray positions at time t, colour = emitter) &nbsp;
        <span style="color:var(--muted)">- - -</span> perfect sphere (uniform field of the emitter) &nbsp;
        <span style="color:var(--muted)">&middot;&middot;&middot;</span> ray from the emitter to P &nbsp;
        <b>arrows at P</b> = front normals (slowness directions); *angle from +x, counter-clockwise (up = +)
      </div>
      <div class="demo-out"><table data-o="tab"></table></div>
      <div class="demo-out" style="margin-top:8px"><table data-o="rec"></table>
        <div data-o="msg" style="font-size:12.5px;color:var(--muted);padding:4px 4px 2px"></div></div>
    </div>
    <div class="demo-ctrl">
      <label><span class="row"><span>Wind profile U(z)</span><span class="val" data-v="wx"></span></span>
        <select data-c="prof" style="min-width:0;max-width:100%"><option value="lin" selected>linear shear U0 + a z</option>
          <option value="uni">uniform U0</option>
          <option value="log">log (u*/0.4) ln(z/0.1 m)</option></select></label>
      <label data-w="U0"><span class="row"><span>U<sub>0</sub> (real wind, before the exaggeration)</span><span class="val" data-v="U0"></span></span>
        <input type="range" data-c="U0" min="0" max="15" step="0.5" value="2"></label>
      <label data-w="a"><span class="row"><span>Shear a = dU/dz</span><span class="val" data-v="a"></span></span>
        <input type="range" data-c="a" min="-0.06" max="0.06" step="0.005" value="0.03"></label>
      <label data-w="us" style="display:none"><span class="row"><span>Friction velocity u*</span><span class="val" data-v="us"></span></span>
        <input type="range" data-c="us" min="0.1" max="0.8" step="0.05" value="0.4"></label>
      <label><span class="row"><span>Sound-speed gradient g in c = 340 + g z</span><span class="val" data-v="g"></span></span>
        <input type="range" data-c="g" min="-0.01" max="0.01" step="0.0005" value="-0.005">
        <span style="font-size:12px;color:var(--muted)">negative = normal lapse (colder aloft), positive = inversion</span></label>
      <label><span class="row"><span>Wind exaggeration</span><span class="val" data-v="X" style="color:var(--warn);font-weight:700"></span></span>
        <select data-c="X"><option value="1">&times;1 (real wind)</option><option value="3" selected>&times;3</option><option value="5">&times;5</option></select></label>
      <div class="row" style="display:flex;flex-wrap:wrap;gap:4px 12px" data-o="emit"></div>
      <label><span class="row"><span>Time t</span><span class="val" data-v="t"></span></span>
        <input type="range" data-c="t" min="0" max="${NS}" step="1" value="350"></label>
      <div class="btns">
        <button class="btn small primary" data-b="play" type="button">Play</button>
        <button class="btn small" data-b="arr" type="button">t = last arrival at P</button>
        <button class="btn small" data-b="rst" type="button">t = 0</button>
      </div>
      <label style="flex-direction:row;align-items:center;gap:6px"><input type="checkbox" data-c="perfect"> assume perfect spheres at P</label>
      <label style="flex-direction:row;align-items:center;gap:6px"><input type="checkbox" data-c="rays"> show some rays</label>
      <div class="demo-out" data-o="perf" style="font-size:12px"></div>
    </div>
  </div>
  <div class="demo-note">Rays: Hamilton's equations (9) with the wind and sound speed shown (360 rays per node, RK4, step 2 ms, scaled to &omega; = 1 so that p = k).
  The front at time t joins the ray positions; at P the normal of every front is the slowness vector p<sub>i</sub> = &nabla;T<sub>i</sub>, and eq (51) asks for one (c, U) with c|p<sub>i</sub>| + U&middot;p<sub>i</sub> = 1 for all i.
  The dashed circle is the exact sphere (10)/(12) of a uniform field equal to the field at the emitter (first term of (49)): the gap to the solid front is the deformation, to leading order the accelerated drift and stretching of (50). Ground reflections are not modelled.
  <b>2D slice: 3 fronts with distinct normals fix (c, U<sub>x</sub>, U<sub>z</sub>); in 3D you need at least 4 fronts whose normals do not all lie on one cone (one circle of the unit sphere).</b></div>`;

  const $ = (s) => el.querySelector(s);
  const stat = $(".stat"), dyn = $(".dyn"), svg = $("svg");
  const inp = {}, val = {}, out = {};
  el.querySelectorAll("[data-c]").forEach(i => { inp[i.dataset.c] = i; });
  el.querySelectorAll("[data-v]").forEach(i => { val[i.dataset.v] = i; });
  el.querySelectorAll("[data-o]").forEach(i => { out[i.dataset.o] = i; });
  const wrap = {};
  el.querySelectorAll("[data-w]").forEach(i => { wrap[i.dataset.w] = i; });
  const playBtn = $('[data-b="play"]');

  // emitter toggles
  const act = [true, true, true, true];
  out.emit.innerHTML = EMIT.map((p, e) => `<label style="flex-direction:row;align-items:center;gap:4px"><input type="checkbox" data-e="${e}" checked>${sw(e)}E${e + 1}</label>`).join("");
  out.emit.querySelectorAll("[data-e]").forEach(cb => cb.addEventListener("change", () => { act[+cb.dataset.e] = cb.checked; schedule(2 | 4); }));

  const data = EMIT.map(() => newData());
  const valid = [false, false, false, false];
  let par = null, PP = { x: 330, z: 110 }, ti = 350, playing = false, last = 0, raf = 0, pend = 0, tms = 0, nTraced = 0;
  let pr = [null, null, null, null], sp = [null, null, null, null], al = null, tl = 0;

  // ---- static parts
  function drawStatic() {
    let g = `<rect x="${ML}" y="${MT}" width="${SC * BOX_W}" height="${SC * BOX_H}" class="s-line thin"/>`;
    g += `<rect x="${ML}" y="${GY}" width="${SC * BOX_W}" height="16" class="f-muted" fill-opacity=".18"/>`;
    for (let x = 0; x < BOX_W; x += 10) g += `<line x1="${r1(X(x))}" y1="${GY + 16}" x2="${r1(X(x) + 8)}" y2="${GY}" class="s-muted thin" stroke-opacity=".5"/>`;
    for (let x = 0; x <= BOX_W; x += 100) g += `<text x="${r1(X(x))}" y="${GY + 28}" text-anchor="middle" class="tx tx-m tx-s">${x}</text>`;
    g += `<text x="${r1(X(BOX_W))}" y="${GY + 41}" text-anchor="end" class="tx tx-m tx-s">x (m); ground z = 0</text>`;
    for (let z = 0; z <= BOX_H; z += 50) g += `<text x="${ML - 6}" y="${r1(Y(z) + 4)}" text-anchor="end" class="tx tx-m tx-s">${z}</text>`;
    g += `<text x="${ML - 6}" y="${MT - 7}" text-anchor="end" class="tx tx-m tx-s">z (m)</text>`;
    stat.innerHTML = g;
  }

  // ---- physics parameters
  function readPar() {
    return { prof: inp.prof.value, U0: +inp.U0.value, a: +inp.a.value, us: +inp.us.value, g: +inp.g.value, X: +inp.X.value };
  }
  function labelsPhys() {
    val.U0.textContent = F(+inp.U0.value, 1) + " m/s";
    val.a.textContent = F(+inp.a.value, 3) + " 1/s";
    val.us.textContent = F(+inp.us.value, 2) + " m/s";
    val.g.textContent = F(+inp.g.value, 4) + " 1/s";
    val.X.textContent = "wind ×" + inp.X.value;
    val.wx.textContent = "";
    wrap.U0.style.display = inp.prof.value === "log" ? "none" : "";
    wrap.a.style.display = inp.prof.value !== "lin" ? "none" : "";
    wrap.us.style.display = inp.prof.value !== "log" ? "none" : "";
  }
  function labelsTime() { val.t.textContent = F(ti * DT * 1000, 0) + " ms"; }

  function ensureRays() {
    const t0 = performance.now();
    let cnt = 0;
    for (let e = 0; e < 4; e++) if (act[e] && !valid[e]) { trace(par, EMIT[e][0], EMIT[e][1], data[e]); valid[e] = true; cnt++; }
    if (cnt) { tms = performance.now() - t0; nTraced = cnt; }
  }

  // ---- probe + alignment
  function computeProbe() {
    const perfect = inp.perfect.checked;
    const ps = [];
    for (let e = 0; e < 4; e++) {
      pr[e] = null; sp[e] = null;
      if (!act[e]) continue;
      sp[e] = sphereAt(par, e, PP.x, PP.z);
      pr[e] = valid[e] ? probe(data[e], PP.x, PP.z) : null;
      const use = perfect ? sp[e] : pr[e];
      if (use) ps.push(use.p);
    }
    al = align(ps);
    const cT = C0 + par.g * PP.z, uT = wind(par, PP.z)[0];
    // arrival-time maximum for the jump button
    tl = 0;
    for (let e = 0; e < 4; e++) { const u = perfect ? sp[e] : pr[e]; if (u) tl = Math.max(tl, u.T); }
    // readouts
    let h = `<tr><td>node</td><td>T<sub>i</sub>(P)</td><td>|p<sub>i</sub>|</td><td>n&#770; angle*</td></tr>`;
    for (let e = 0; e < 4; e++) {
      const u = perfect ? sp[e] : pr[e];
      const nm = `${sw(e)}E${e + 1}`;
      if (!act[e]) h += `<tr><td>${nm}</td><td colspan="3">off</td></tr>`;
      else if (!u) h += `<tr><td>${nm}</td><td colspan="3">no front reaches P</td></tr>`;
      else h += `<tr><td>${nm}</td><td>${F(u.T * 1000, 1)} ms</td><td>${F(Math.hypot(u.p[0], u.p[1]) * 1000, 4)} ms/m</td><td>${F(Math.atan2(u.p[1], u.p[0]) * 180 / Math.PI, 1)}&deg;</td></tr>`;
    }
    out.tab.innerHTML = h;
    let r = `<tr><td>at P = (${F(PP.x, 0)}, ${F(PP.z, 0)}) m</td><td>recovered</td><td>true (wind &times;${par.X})</td><td>diff</td></tr>`;
    if (al && !al.singular) {
      r += `<tr><td>c</td><td>${F(al.c, 2)}</td><td>${F(cT, 2)}</td><td>${F(al.c - cT, 2)}</td></tr>`;
      r += `<tr><td>U<sub>x</sub></td><td>${F(al.Ux, 2)}</td><td>${F(uT, 2)}</td><td>${F(al.Ux - uT, 2)}</td></tr>`;
      r += `<tr><td>U<sub>z</sub></td><td>${F(al.Uz, 2)}</td><td>${F(0, 2)}</td><td>${F(al.Uz, 2)}</td></tr>`;
      r += `<tr><td>residual &#8741;A x &minus; 1&#8741;</td><td colspan="3">${al.res.toExponential(2)}</td></tr>`;
    } else if (al) {
      r += `<tr><td colspan="4">singular: the normals do not fix (c, U)</td></tr>`;
    } else {
      r += `<tr><td colspan="4">need at least 3 fronts at P</td></tr>`;
    }
    out.rec.innerHTML = r;
    let m;
    if (!al) m = "Switch on at least three nodes whose fronts reach P (or move P).";
    else if (al.singular) m = "The normals lie too close together (rank of [|p| p] below 3): c and U cannot be separated.";
    else if (al.m === 3) m = "3 fronts, 3 unknowns: the system is square, so the residual is 0 by construction. Switch on the 4th node: it is the redundant front that tests the alignment.";
    else if (perfect && par.prof === "uni" && par.g === 0) m = "Uniform field: the perfect spheres are the exact fronts (10)&ndash;(12), so they align and recover the true (c, U). Add shear or a sound-speed gradient to see them fail.";
    else if (perfect) m = "Perfect spheres: each emitter's sphere is a different guess of the field, so c|p| + U&middot;p = 1 cannot hold for all of them with one (c, U): the residual and the error of the recovered values show the misalignment.";
    else m = "True fronts: all obey the same local c(P), U(P), so the residual is zero up to ray sampling and recovered = true. The pattern deformation (49) must keep exactly this property.";
    out.msg.innerHTML = m;
  }

  // ---- drawing
  function frontPath(D, n) {
    let d = "", pen = false, px = 0, pz = 0;
    for (let jj = 0; jj <= NR; jj++) {
      const j = jj % NR;
      if (D.LEN[j] < n) { pen = false; continue; }
      const i = j * (NS + 1) + n, x = D.RX[i], z = D.RZ[i];
      d += (pen && Math.hypot(x - px, z - pz) <= 25 ? "L" : "M") + r1(X(x)) + " " + r1(Y(z));
      pen = true; px = x; pz = z;
    }
    return d;
  }
  function rayPath(D, j, nmax) {
    const base = j * (NS + 1), L = Math.min(D.LEN[j], nmax);
    let d = "";
    for (let n = 0; n <= L; n += 4) d += (n ? "L" : "M") + r1(X(D.RX[base + n])) + " " + r1(Y(D.RZ[base + n]));
    if (L % 4) d += "L" + r1(X(D.RX[base + L])) + " " + r1(Y(D.RZ[base + L]));
    return d;
  }
  function arrow(x, z, p, e, extra) {
    const m = Math.hypot(p[0], p[1]) || 1, len = 42;
    const x2 = X(x) + len * p[0] / m, y2 = Y(z) - len * p[1] / m;
    return `<line x1="${r1(X(x))}" y1="${r1(Y(z))}" x2="${r1(x2)}" y2="${r1(y2)}" class="s-${COLS[e]} thick" marker-end="url(#${id}-m${e})" ${extra || ""}/>`;
  }

  function draw() {
    const n = ti, t = n * DT, perfect = inp.perfect.checked;
    let g = `<g clip-path="url(#${id}-clip)">`;
    for (let e = 0; e < 4; e++) {
      if (!act[e]) continue;
      const s = sp[e] || sphereAt(par, e, PP.x, PP.z);
      // perfect sphere, dashed
      g += `<circle cx="${r1(X(EMIT[e][0] + s.U * t))}" cy="${r1(Y(EMIT[e][1]))}" r="${r1(SC * s.c * t)}" class="s-${COLS[e]} dash mid" stroke-opacity=".8"/>`;
    }
    if (inp.rays.checked) {
      for (let e = 0; e < 4; e++) if (act[e] && valid[e])
        for (let j = 0; j < NR; j += 24) g += `<path d="${rayPath(data[e], j, n)}" class="s-${COLS[e]} thin" stroke-opacity=".45"/>`;
    }
    for (let e = 0; e < 4; e++) {
      if (!act[e] || !valid[e]) continue;
      g += `<path d="${frontPath(data[e], n)}" class="s-${COLS[e]} thick"/>`;
    }
    g += `</g>`;
    // emitters
    for (let e = 0; e < 4; e++) {
      const cx = X(EMIT[e][0]), cy = Y(EMIT[e][1]);
      g += act[e] ? `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="5" class="f-${COLS[e]}"/>` : `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="4.5" class="s-${COLS[e]} thin" stroke-opacity=".5"/>`;
      g += `<text x="${r1(cx + 8)}" y="${r1(cy - 6)}" class="tx tx-s tx-b" ${act[e] ? "" : 'fill-opacity=".5"'}>E${e + 1}</text>`;
    }
    // ray to P and normals at P
    for (let e = 0; e < 4; e++) {
      if (!act[e]) continue;
      const u = pr[e];
      if (u && !perfect && valid[e]) g += `<path d="${rayPath(data[e], u.j, u.n)}" class="s-${COLS[e]} dot mid"/>`;
      if (perfect) {
        if (u) g += arrow(PP.x, PP.z, u.p, e, 'stroke-opacity=".4"');
        if (sp[e]) g += arrow(PP.x, PP.z, sp[e].p, e);
      } else if (u) g += arrow(PP.x, PP.z, u.p, e);
    }
    // probe point
    g += `<circle cx="${r1(X(PP.x))}" cy="${r1(Y(PP.z))}" r="6" class="f-panel s-ink mid" style="cursor:grab"/>`;
    g += `<text x="${r1(X(PP.x) + 9)}" y="${r1(Y(PP.z) + 16)}" class="tx tx-s tx-b">P</text>`;
    // current time label
    g += `<text x="${r1(X(BOX_W) - 4)}" y="${MT + 13}" text-anchor="end" class="tx tx-s tx-b">t = ${F(t * 1000, 0)} ms</text>`;
    // wind profile (exaggerated) in the left margin
    g += `<text x="6" y="${MT + 2}" class="tx tx-s tx-b f-warn">wind &times;${par.X}</text>`;
    let umax = 0;
    for (let z = 0; z <= BOX_H; z += 10) umax = Math.max(umax, Math.abs(wind(par, z)[0]));
    if (umax > 0.01) {
      for (let z = 25; z < BOX_H; z += 50) {
        const u = wind(par, z)[0], len = 34 * u / umax, x0 = 40;
        g += `<line x1="${x0}" y1="${r1(Y(z))}" x2="${r1(x0 + len)}" y2="${r1(Y(z))}" class="s-wind thick" marker-end="url(#${id}-mw)"/>`;
      }
      g += `<text x="6" y="${GY + 28}" class="tx tx-s tx-m">max ${F(umax, 1)} m/s</text>`;
      g += `<text x="6" y="${GY + 41}" class="tx tx-s tx-m">(exaggerated)</text>`;
    }
    dyn.innerHTML = g;
  }

  function perfNote() {
    out.perf.textContent = nTraced ? `ray tracing: ${F(tms, 0)} ms for ${nTraced} node${nTraced > 1 ? "s" : ""} (${NR} rays, ${NS} steps of ${DT * 1000} ms)` : "";
  }

  // ---- scheduling: bit 1 = rays, 2 = probe, 4 = redraw
  function run() {
    raf = 0;
    const f = pend; pend = 0;
    if (f & 1) { for (let e = 0; e < 4; e++) valid[e] = false; par = readPar(); labelsPhys(); }
    if (f & 3) { ensureRays(); computeProbe(); perfNote(); }
    labelsTime();
    draw();
  }
  function schedule(f) {
    pend |= f;
    if (!raf) raf = requestAnimationFrame(() => { if (el.isConnected) run(); else raf = 0; });
  }
  function syncNow(f) { pend |= f; if (raf) { cancelAnimationFrame(raf); raf = 0; } run(); }

  ["prof", "U0", "a", "us", "g", "X"].forEach(k => inp[k].addEventListener("input", () => schedule(1 | 2 | 4)));
  inp.perfect.addEventListener("change", () => schedule(2 | 4));
  inp.rays.addEventListener("change", () => schedule(4));
  inp.t.addEventListener("input", () => { ti = +inp.t.value; schedule(4); });

  // ---- time controls
  function setT(i) { ti = Math.max(0, Math.min(NS, Math.round(i))); inp.t.value = String(ti); schedule(4); }
  let playRaf = 0;
  function setPlaying(p) {
    playing = p; playBtn.textContent = p ? "Pause" : "Play";
    if (playRaf) { cancelAnimationFrame(playRaf); playRaf = 0; }   // never two tick chains (fast pause/play)
    if (p) { if (ti >= NS) setT(0); last = 0; playRaf = requestAnimationFrame(tick); }
  }
  function tick(ts) {
    playRaf = 0;
    if (!playing) return;
    if (!el.isConnected) { playing = false; return; }
    if (last) setT(ti + (ts - last) / 8000 * NS);   // full sweep in 8 s
    last = ts;
    if (ti >= NS) { setPlaying(false); return; }
    playRaf = requestAnimationFrame(tick);
  }
  playBtn.addEventListener("click", () => setPlaying(!playing));
  $('[data-b="arr"]').addEventListener("click", () => { setPlaying(false); setT(Math.ceil(tl / DT)); });
  $('[data-b="rst"]').addEventListener("click", () => { setPlaying(false); setT(0); });

  // ---- dragging P
  let drag = false;
  function moveP(ev) {
    const r = svg.getBoundingClientRect();
    if (!r.width || !r.height) return;   // hidden svg: no NaN for P
    const vx = (ev.clientX - r.left) * VW / r.width, vy = (ev.clientY - r.top) * VH / r.height;
    PP.x = Math.max(5, Math.min(BOX_W - 5, (vx - ML) / SC));
    PP.z = Math.max(2, Math.min(BOX_H - 2, (GY - vy) / SC));
    schedule(2 | 4);
  }
  svg.addEventListener("pointerdown", (ev) => {
    drag = true; try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
    moveP(ev); ev.preventDefault();
  });
  svg.addEventListener("pointermove", (ev) => { if (drag) moveP(ev); });
  const endDrag = () => { drag = false; };
  svg.addEventListener("pointerup", endDrag);
  svg.addEventListener("pointercancel", endDrag);

  drawStatic();
  par = readPar();
  syncNow(1 | 2 | 4);
});
})();
