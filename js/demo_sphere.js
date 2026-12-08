/* Live demo "sphere": the drifting sound front of a uniform wind, the arrival triangle and the
   closed-form travel time and front angle; implements eqs (10)-(14) of the PDF (section 2.5). */
(function () {
"use strict";
let uid = 0;
MFAT.demo("sphere", function (el) {
  const id = "sph" + (++uid);
  const F = MFAT.fmt;
  const W = 640, H = 380, D2R = Math.PI / 180;

  el.innerHTML = `<div class="demo-head"><span class="live">LIVE</span> The drifting sound sphere of a uniform wind</div>
  <div class="demo-body">
    <div class="demo-stage">
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Plane of chord and wind: still-air circle, drifted front, arrival triangle, front normal and angle alpha">
        <defs>
          <marker id="${id}-aw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="f-wind"/></marker>
          <marker id="${id}-an" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="f-normal"/></marker>
          <marker id="${id}-am" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="f-muted"/></marker>
        </defs>
        <g class="dyn"></g>
      </svg>
      <div class="demo-note" style="padding:6px 2px 0">
        <span style="color:var(--muted)">- - -</span> still-air circle &nbsp;
        <span style="color:var(--sound)">&#9473;</span> actual front &nbsp;
        <span style="color:var(--wind)">&#9473;</span> trail of the centre &nbsp;
        <span style="color:var(--ray)">&#9473;</span> ray (energy path) &nbsp;
        <span style="color:var(--normal)">&#9473;</span> front normal
      </div>
    </div>
    <div class="demo-ctrl">
      <label><span class="row"><span>Chord length L</span><span class="val" data-v="L"></span></span>
        <input type="range" data-c="L" min="100" max="500" step="10" value="300"></label>
      <label><span class="row"><span>Wind speed |U|</span><span class="val" data-v="U"></span></span>
        <input type="range" data-c="U" min="0" max="100" step="1" value="25">
        <span style="font-size:12px;color:var(--muted)">real winds are about 0-20 m/s; larger values exaggerate the geometry</span></label>
      <label><span class="row"><span>Wind direction &theta; (angle between U and chord)</span><span class="val" data-v="th"></span></span>
        <input type="range" data-c="th" min="0" max="360" step="1" value="60"></label>
      <label><span class="row"><span>Sound speed c</span><span class="val" data-v="c"></span></span>
        <input type="range" data-c="c" min="320" max="360" step="1" value="340"></label>
      <label><span class="row"><span>Time t</span><span class="val" data-v="t"></span></span>
        <input type="range" data-c="t" min="0" max="1250" step="1" value="500"></label>
      <div class="btns">
        <button class="btn small primary" data-b="play" type="button">Play</button>
        <button class="btn small" data-b="arr" type="button">Jump to arrival</button>
        <button class="btn small" data-b="rst" type="button">t = 0</button>
      </div>
      <div class="demo-out"><table>
        <tr><td>U<sub>&#8741;</sub> = |U| cos &theta;</td><td data-o="up"></td></tr>
        <tr><td>U<sub>&#8869;</sub> = |U| |sin &theta;|</td><td data-o="uq"></td></tr>
        <tr><td>c<sub>&#8869;</sub> = &radic;(c&sup2; &minus; U<sub>&#8869;</sub>&sup2;)</td><td data-o="cp"></td></tr>
        <tr><td>&tau; from (12): L/(U<sub>&#8741;</sub>+c<sub>&#8869;</sub>)</td><td data-o="t12"></td></tr>
        <tr><td>&tau; from quadratic (11)</td><td data-o="t11"></td></tr>
        <tr><td>still air L/c</td><td data-o="t0"></td></tr>
        <tr><td>&tau; &minus; L/c</td><td data-o="dt"></td></tr>
        <tr><td>&alpha; from the drawn triangle (centre &rarr; R)</td><td data-o="am"></td></tr>
        <tr><td>&alpha; = arcsin(U<sub>&#8869;</sub>/c), (14)</td><td data-o="af"></td></tr>
      </table></div>
    </div>
  </div>
  <div class="demo-note">Exact for uniform fields: eqs <a href="#/eq/10">(10)</a>&ndash;<a href="#/eq/14">(14)</a>. The front is the circle |x &minus; (x<sub>i</sub> + U t)| = c t; the receiver sits on it at t = &tau;.
  The drawing uses &tau; from the quadratic (11), the readout compares it with the closed form (12); the angle &alpha; is measured from the drawn triangle and compared with (14).</div>`;

  const $ = (s) => el.querySelector(s);
  const dyn = $(".dyn");
  const inp = {}, val = {};
  el.querySelectorAll("[data-c]").forEach(i => { inp[i.dataset.c] = i; });
  el.querySelectorAll("[data-v]").forEach(i => { val[i.dataset.v] = i; });
  const out = {};
  el.querySelectorAll("[data-o]").forEach(i => { out[i.dataset.o] = i; });
  const playBtn = $('[data-b="play"]');

  let f = 500;            // time in thousandths of tau
  let playing = false, last = 0;
  let P = null;           // physics, recomputed when a physical slider moves
  let T = null;           // view transform

  function physics() {
    const L = +inp.L.value, Um = +inp.U.value, th = +inp.th.value, c = +inp.c.value;
    const thr = th * D2R;
    const Upar = Um * Math.cos(thr);
    const Usg = Um * Math.sin(thr);            // signed crosswind (for the drawing)
    const Uperp = Math.abs(Usg);
    const cperp = Math.sqrt(c * c - Uperp * Uperp);
    const tau12 = L / (Upar + cperp);
    const a = c * c - Upar * Upar - Uperp * Uperp, b = 2 * L * Upar;
    const tauq = (-b + Math.sqrt(b * b + 4 * a * L * L)) / (2 * a);
    const Ux = Upar, Uy = Usg;
    const Cx = Ux * tauq, Cy = Uy * tauq;       // C = E + U tau
    const nx = L - Cx, ny = -Cy;                // C -> R
    const alphaSigned = Math.atan2(ny, nx);     // angle of the normal against the chord direction
    return { L, Um, th, c, Upar, Uperp, cperp, tau12, tauq, Ux, Uy, Cx, Cy, alphaSigned,
             alphaFormula: Math.asin(Uperp / c), alphaMeas: Math.abs(alphaSigned) };
  }

  function view() {
    // bounding box of E, R, C plus padding in terms of the sound path c*tau, so arcs near the chord stay visible
    const pad = 0.5 * P.c * P.tauq;
    const xs = [0, P.L, P.Cx], ys = [0, 0, P.Cy];
    const x0 = Math.min(...xs) - pad, x1 = Math.max(...xs) + pad;
    const y0 = Math.min(...ys) - pad, y1 = Math.max(...ys) + pad;
    const s = Math.min(W / (x1 - x0), H / (y1 - y0));
    const ox = W / 2 - s * (x0 + x1) / 2, oy = H / 2 + s * (y0 + y1) / 2;
    T = { s, ox, oy };
  }
  const X = (x) => T.ox + T.s * x;
  const Y = (y) => T.oy - T.s * y;
  const r1 = (v) => v.toFixed(1);

  function arc(cx, cy, r, a0, a1) {   // arc about pixel centre, from math angle a0 to a1 (radians), shorter way
    const px = (a) => [cx + r * Math.cos(a), cy - r * Math.sin(a)];
    const [x0, y0] = px(a0), [x1, y1] = px(a1);
    const sweep = (a1 - a0) > 0 ? 0 : 1;
    return `<path d="M${r1(x0)} ${r1(y0)} A${r} ${r} 0 0 ${sweep} ${r1(x1)} ${r1(y1)}" class="s-ink mid"/>`;
  }

  function draw() {
    const t = (f / 1000) * P.tauq;
    const arrived = f >= 1000 - 1e-9;
    const s = T.s, c = P.c;
    const Ex = X(0), Ey = Y(0), Rx = X(P.L), Ry = Y(0);
    const Ctx = X(P.Ux * t), Cty = Y(P.Uy * t);       // drifted centre at time t
    const R0 = s * c * t;
    let g = "";
    // still-air circle and actual front
    g += `<circle cx="${r1(Ex)}" cy="${r1(Ey)}" r="${r1(R0)}" class="s-muted dash thin"/>`;
    g += `<circle cx="${r1(Ctx)}" cy="${r1(Cty)}" r="${r1(R0)}" class="f-sound-soft"/>`;
    g += `<circle cx="${r1(Ctx)}" cy="${r1(Cty)}" r="${r1(R0)}" class="s-sound thick"/>`;
    // chord and ray (travelled part of the energy path)
    g += `<line x1="${r1(Ex)}" y1="${r1(Ey)}" x2="${r1(Rx)}" y2="${r1(Ry)}" class="s-muted dot thin"/>`;
    const pr = Math.min(f / 1000, 1);
    const Qx = Ex + (Rx - Ex) * pr;
    g += `<line x1="${r1(Ex)}" y1="${r1(Ey)}" x2="${r1(Qx)}" y2="${r1(Ey)}" class="s-ray thick"/>`;
    g += `<circle cx="${r1(Qx)}" cy="${r1(Ey)}" r="4" class="f-ray"/>`;
    // trail of the centre
    if (Math.hypot(Ctx - Ex, Cty - Ey) > 8)
      g += `<line x1="${r1(Ex)}" y1="${r1(Ey)}" x2="${r1(Ctx)}" y2="${r1(Cty)}" class="s-wind thick" marker-end="url(#${id}-aw)"/>`;
    g += `<circle cx="${r1(Ctx)}" cy="${r1(Cty)}" r="3" class="f-wind"/>`;
    // arrival construction
    if (arrived) {
      const Cx = X(P.Cx), Cy = Y(P.Cy);
      g += `<polygon points="${r1(Ex)},${r1(Ey)} ${r1(Cx)},${r1(Cy)} ${r1(Rx)},${r1(Ry)}" class="f-ray-soft"/>`;
      g += `<line x1="${r1(Ex)}" y1="${r1(Ey)}" x2="${r1(Cx)}" y2="${r1(Cy)}" class="s-wind thick"/>`;
      g += `<line x1="${r1(Ex)}" y1="${r1(Ey)}" x2="${r1(Rx)}" y2="${r1(Ry)}" class="s-ray thick"/>`;
      // front normal C -> R, extended beyond R
      const dx = Rx - Cx, dy = Ry - Cy, dl = Math.hypot(dx, dy) || 1;
      const ex = Rx + 48 * dx / dl, ey = Ry + 48 * dy / dl;
      g += `<line x1="${r1(Cx)}" y1="${r1(Cy)}" x2="${r1(Rx)}" y2="${r1(Ry)}" class="s-normal thick"/>`;
      g += `<line x1="${r1(Rx)}" y1="${r1(Ry)}" x2="${r1(ex)}" y2="${r1(ey)}" class="s-normal thick" marker-end="url(#${id}-an)"/>`;
      g += `<text x="${r1(ex + 8)}" y="${r1(ey + 4)}" class="tx tx-s tx-b f-normal">n&#770;<tspan dy="3" font-size="9">ij</tspan></text>`;
      // chord direction beyond R
      g += `<line x1="${r1(Rx)}" y1="${r1(Ry)}" x2="${r1(Rx + 62)}" y2="${r1(Ry)}" class="s-muted mid" marker-end="url(#${id}-am)"/>`;
      g += `<text x="${r1(Rx + 54)}" y="${r1(Ry + (dy >= 0 ? -6 : 15))}" class="tx tx-s tx-b">t&#770;</text>`;
      // angle alpha at R
      const a = P.alphaSigned;
      if (Math.abs(a) > 0.004) {
        g += arc(Rx, Ry, 36, 0, a);    // the normal C->R has math angle a against the chord direction
        const am = a / 2, rl = Math.abs(a) > 0.12 ? 52 : 70;
        g += `<text x="${r1(Rx + rl * Math.cos(am))}" y="${r1(Ry - rl * Math.sin(am) + (a > 0 ? -2 : 12))}" class="tx tx-s tx-b">&alpha; = ${F(Math.abs(a) / D2R, 2)}&deg;</text>`;
      }
      // C marker and side labels
      g += `<circle cx="${r1(Cx)}" cy="${r1(Cy)}" r="3.5" class="f-ink"/>`;
      const side = P.Uy >= 0 ? -1 : 1;  // put C label on the outer side
      g += `<text x="${r1(Cx)}" y="${r1(Cy + side * 14)}" text-anchor="middle" class="tx tx-s tx-b">centre x&#7522; + U&#964;</text>`;
      const mid = (x1, y1, x2, y2, ox, oy, txt, cls) =>
        `<text x="${r1((x1 + x2) / 2 + ox)}" y="${r1((y1 + y2) / 2 + oy)}" text-anchor="middle" class="tx tx-s ${cls}">${txt}</text>`;
      if (Math.abs(P.Uy) > 1) {
        g += mid(Ex, Ey, Cx, Cy, -22, P.Uy >= 0 ? -10 : 18, "|U|&#964;", "f-wind");
        g += mid(Cx, Cy, Rx, Ry, 14, P.Uy >= 0 ? -4 : 14, "c&#964;", "f-normal");
      }
      g += mid(Ex, Ey, Rx, Ry, 0, P.Uy >= 0 ? 16 : -8, "L", "f-ray");
    }
    // E and R
    g += `<circle cx="${r1(Ex)}" cy="${r1(Ey)}" r="5" class="f-ink"/><text x="${r1(Ex - 8)}" y="${r1(Ey + 18)}" text-anchor="middle" class="tx tx-b">E = x<tspan dy="3" font-size="9">i</tspan></text>`;
    g += `<circle cx="${r1(Rx)}" cy="${r1(Ry)}" r="5" class="f-ink"/><text x="${r1(Rx + 4)}" y="${r1(Ry + 18)}" text-anchor="middle" class="tx tx-b">R = x<tspan dy="3" font-size="9">j</tspan></text>`;
    // theta arc at E
    const thS = P.th <= 180 ? P.th * D2R : (P.th - 360) * D2R;
    if (P.Um > 0.5 && Math.abs(thS) > 0.02) {
      g += arc(Ex, Ey, 26, 0, thS);
      const am = thS / 2;
      g += `<text x="${r1(Ex + 40 * Math.cos(am))}" y="${r1(Ey - 40 * Math.sin(am) + 4)}" text-anchor="middle" class="tx tx-s tx-b">&theta;</text>`;
    }
    // wind arrow in the corner
    if (P.Um > 0.5) {
      const L0 = 10 + 0.3 * P.Um, cx0 = 56, cy0 = 62;   // arrow length 13..40 px, centred in a 112 x 112 panel
      const bx = cx0 + L0 * Math.cos(P.th * D2R), by = cy0 - L0 * Math.sin(P.th * D2R);
      const ax = cx0 - L0 * Math.cos(P.th * D2R), ay = cy0 + L0 * Math.sin(P.th * D2R);
      g += `<rect x="4" y="4" width="104" height="116" rx="8" class="f-panel2" opacity=".85"/>`;
      g += `<line x1="${r1(ax)}" y1="${r1(ay)}" x2="${r1(bx)}" y2="${r1(by)}" class="s-wind thick" marker-end="url(#${id}-aw)"/>`;
      g += `<text x="10" y="19" class="tx tx-s tx-b">wind U, ${F(P.Um, 0)} m/s</text>`;
      g += `<text x="10" y="114" class="tx tx-s tx-m">arrow length ~ |U|</text>`;
    }
    dyn.innerHTML = g;
  }

  function readouts() {
    out.up.textContent = F(P.Upar, 2) + " m/s";
    out.uq.textContent = F(P.Uperp, 2) + " m/s";
    out.cp.textContent = F(P.cperp, 3) + " m/s";
    out.t12.textContent = F(P.tau12 * 1000, 4) + " ms";
    out.t11.textContent = F(P.tauq * 1000, 4) + " ms" + (Math.abs(P.tau12 - P.tauq) < 1e-9 ? " ✓" : " ≠");
    out.t0.textContent = F(P.L / P.c * 1000, 4) + " ms";
    out.dt.textContent = F((P.tau12 - P.L / P.c) * 1000, 3) + " ms";
    out.am.textContent = F(P.alphaMeas / D2R, 3) + "°";
    out.af.textContent = F(P.alphaFormula / D2R, 3) + "°" + (Math.abs(P.alphaMeas - P.alphaFormula) < 1e-7 ? " ✓" : " ≠");
  }

  function labels() {
    val.L.textContent = inp.L.value + " m";
    val.U.textContent = inp.U.value + " m/s";
    val.th.textContent = inp.th.value + "°";
    val.c.textContent = inp.c.value + " m/s";
    const t = (f / 1000) * P.tauq;
    val.t.textContent = F(t * 1000, 1) + " ms = " + F(f / 1000, 2) + " τ";
  }

  function physChanged() { P = physics(); view(); readouts(); labels(); draw(); }
  function timeChanged() { inp.t.value = String(Math.round(f)); labels(); draw(); }

  ["L", "U", "th", "c"].forEach(k => inp[k].addEventListener("input", physChanged));
  inp.t.addEventListener("input", () => { f = +inp.t.value; labels(); draw(); });

  function setPlaying(p) {
    playing = p; playBtn.textContent = p ? "Pause" : "Play";
    if (p) { if (f >= 1250) f = 0; last = 0; requestAnimationFrame(tick); }
  }
  function tick(ts) {
    if (!playing) return;
    if (!el.isConnected) { playing = false; return; }
    if (last) f += (ts - last) / 5000 * 1250;   // full sweep in 5 s
    last = ts;
    if (f >= 1250) { f = 1250; timeChanged(); setPlaying(false); return; }
    timeChanged();
    requestAnimationFrame(tick);
  }
  playBtn.addEventListener("click", () => setPlaying(!playing));
  $('[data-b="arr"]').addEventListener("click", () => { setPlaying(false); f = 1000; timeChanged(); });
  $('[data-b="rst"]').addEventListener("click", () => { setPlaying(false); f = 0; timeChanged(); });

  physChanged();
});
})();
