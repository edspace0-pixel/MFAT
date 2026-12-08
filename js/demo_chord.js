/* Live demo "chord": the average of one Fourier mode q(x) = cos(k.x + phi0) along a chord is
   Re[e^{i(k.M+phi0)}] sinc(L k.t/2); implements eq (34) of the PDF (section 4.5). */
(function () {
"use strict";
MFAT.demo("chord", function (el) {
  const F = MFAT.fmt;
  const SZ = 600;                 // field is SZ x SZ metres, drawn at 1 px per metre
  const D2R = Math.PI / 180, TWO_PI = 2 * Math.PI;
  const LAM_MIN = 20, LAM_MAX = 1000, LOGR = Math.log(LAM_MAX / LAM_MIN);
  const PW = 600, PH = 230;       // plot canvas size

  el.innerHTML = `<div class="demo-head"><span class="live">LIVE</span> What a chord sees: one Fourier mode and the sinc filter</div>
  <div class="demo-body">
    <div class="demo-stage">
      <canvas data-k="field" width="${SZ}" height="${SZ}" role="img" aria-label="Stripe pattern of the mode cos(k.x + phi0) with the chord and its midpoint M; drag M to move the chord" style="cursor:grab"></canvas>
      <div class="demo-note" style="padding:4px 2px 8px">Blue stripes: q &gt; 0, orange: q &lt; 0. Wave vector <b>k</b> points to the right.
        Drag the midpoint <b>M</b> (or use the phase slider).</div>
      <canvas data-k="plot" width="${PW}" height="${PH}" role="img" aria-label="Magnitude of sinc(L|k|cos(beta)/2) against the angle beta between chord and wave vector"></canvas>
    </div>
    <div class="demo-ctrl">
      <label><span class="row"><span>Field wavelength &lambda;<sub>q</sub> = 2&pi;/|k|</span><span class="val" data-v="lam"></span></span>
        <input type="range" data-c="lam" min="0" max="1" step="any"></label>
      <label><span class="row"><span>Chord length L</span><span class="val" data-v="L"></span></span>
        <input type="range" data-c="L" min="50" max="500" step="10" value="300"></label>
      <label><span class="row"><span>Angle &beta; between chord and k</span><span class="val" data-v="beta"></span></span>
        <input type="range" data-c="beta" min="0" max="90" step="1" value="30"></label>
      <label><span class="row"><span>Phase &phi;<sub>0</sub></span><span class="val" data-v="phi"></span></span>
        <input type="range" data-c="phi" min="0" max="360" step="1" value="0"></label>
      <div class="btns"><button class="btn small" data-b="ctr" type="button">Centre M</button></div>
      <div class="demo-out"><table>
        <tr><td>chord average (trapezoid, <span data-o="n"></span> pts)</td><td data-o="num"></td></tr>
        <tr><td>formula (34): Re[e<sup>i(k&middot;M+&phi;<sub>0</sub>)</sup>] &middot; sinc</td><td data-o="form"></td></tr>
        <tr><td>difference</td><td data-o="diff"></td></tr>
        <tr><td>midpoint value q(M)</td><td data-o="qm"></td></tr>
        <tr><td>sinc(L|k|cos &beta;/2)</td><td data-o="sinc"></td></tr>
        <tr><td>argument L|k|cos &beta;/2</td><td data-o="arg"></td></tr>
        <tr><td>L / &lambda;<sub>q</sub></td><td data-o="ratio"></td></tr>
      </table></div>
    </div>
  </div>
  <div class="demo-note">Chord average of q(x) = cos(k&middot;x + &phi;<sub>0</sub>) from the emitter x<sub>i</sub> = M &minus; (L/2)t&#770; to the receiver,
  computed by the trapezoid rule and by the closed form <a href="#/eq/34">(34)</a>; k &middot; t&#770; = |k| cos &beta;.
  Across the chord (&beta; = 90&deg;) nothing is lost; a mode whose wavelength along the chord, &lambda;<sub>q</sub>/cos &beta;, is shorter than L lies beyond the first zero and is damped to |sinc| &lt; 0.22.
  This is why chords in many orientations are needed (<a href="#/r/toolbox/chord-average">Fourier-slice theorem</a>).</div>`;

  const $ = (s) => el.querySelector(s);
  const field = $('[data-k="field"]'), plot = $('[data-k="plot"]');
  const fctx = field.getContext("2d"), pctx = plot.getContext("2d");
  const inp = {}, val = {}, out = {};
  el.querySelectorAll("[data-c]").forEach(i => { inp[i.dataset.c] = i; });
  el.querySelectorAll("[data-v]").forEach(i => { val[i.dataset.v] = i; });
  el.querySelectorAll("[data-o]").forEach(i => { out[i.dataset.o] = i; });

  // logarithmic wavelength slider: lambda = 20 m * 50^(s), s in [0,1]; default 150 m
  inp.lam.value = String(Math.log(150 / LAM_MIN) / LOGR);

  let M = { x: SZ / 2, y: SZ / 2 };     // chord midpoint in metres, y upward
  let P = null;                          // current parameters
  let img = null;                        // cached stripe image (offscreen canvas)

  const sinc = (x) => (Math.abs(x) < 1e-8 ? 1 : Math.sin(x) / x);

  function params() {
    const lam = LAM_MIN * Math.exp(LOGR * +inp.lam.value);
    const L = +inp.L.value, beta = +inp.beta.value * D2R, phi = +inp.phi.value * D2R;
    return { lam, k: TWO_PI / lam, L, beta, phi };
  }

  function clampM() {
    const hx = P.L / 2 * Math.abs(Math.cos(P.beta)), hy = P.L / 2 * Math.abs(Math.sin(P.beta));
    M.x = Math.min(SZ - hx, Math.max(hx, M.x));
    M.y = Math.min(SZ - hy, Math.max(hy, M.y));
  }

  // k points along +x, so q depends on x only: q(x) = cos(k x + phi0)
  const qAt = (x) => Math.cos(P.k * x + P.phi);

  function parseColor(s) {
    let m = /^#([0-9a-f]{6})$/i.exec(s);
    if (m) return [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4, 6), 16)];
    m = /^#([0-9a-f]{3})$/i.exec(s);
    if (m) return [...m[1]].map(h => parseInt(h + h, 16));
    m = /rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/.exec(s);
    if (m) return [+m[1], +m[2], +m[3]];
    return [128, 128, 128];
  }

  function buildImage() {          // stripes: only the phase/wavelength/theme change this
    const bg = parseColor(MFAT.css("--panel")), pos = parseColor(MFAT.css("--sound")), neg = parseColor(MFAT.css("--ray"));
    const off = document.createElement("canvas"); off.width = SZ; off.height = SZ;
    const octx = off.getContext("2d"), data = octx.createImageData(SZ, SZ), d = data.data;
    const col = new Uint8ClampedArray(SZ * 3);
    for (let i = 0; i < SZ; i++) {
      const q = qAt(i + 0.5), a = 0.78 * Math.abs(q), c = q >= 0 ? pos : neg;
      for (let j = 0; j < 3; j++) col[3 * i + j] = bg[j] + a * (c[j] - bg[j]);
    }
    for (let y = 0; y < SZ; y++) for (let x = 0; x < SZ; x++) {
      const o = 4 * (y * SZ + x);
      d[o] = col[3 * x]; d[o + 1] = col[3 * x + 1]; d[o + 2] = col[3 * x + 2]; d[o + 3] = 255;
    }
    octx.putImageData(data, 0, 0);
    img = off;
  }

  function physics() {
    const t = { x: Math.cos(P.beta), y: Math.sin(P.beta) };
    const N = Math.max(400, Math.ceil(200 * P.L / P.lam));    // at most lambda/200 per step
    const h = P.L / N, x0 = M.x - P.L / 2 * t.x;
    let sum = 0;                                               // trapezoid rule on s in [0, L]
    for (let n = 0; n <= N; n++) {
      const w = (n === 0 || n === N) ? 0.5 : 1;
      sum += w * qAt(x0 + n * h * t.x);
    }
    const num = sum * h / P.L;
    const arg = P.L * P.k * Math.cos(P.beta) / 2;
    const att = sinc(arg);
    const form = Math.cos(P.k * M.x + P.phi) * att;
    return { N, num, form, att, arg, qm: qAt(M.x), t };
  }

  function css(n) { return MFAT.css(n); }

  function drawField() {
    const X = (x) => x, Y = (y) => SZ - y;
    fctx.clearRect(0, 0, SZ, SZ);
    fctx.drawImage(img, 0, 0);
    // chord
    const hx = P.L / 2 * Math.cos(P.beta), hy = P.L / 2 * Math.sin(P.beta);
    const ex = M.x - hx, ey = M.y - hy, rx = M.x + hx, ry = M.y + hy;
    fctx.lineCap = "round";
    fctx.strokeStyle = css("--panel"); fctx.lineWidth = 8;
    fctx.beginPath(); fctx.moveTo(X(ex), Y(ey)); fctx.lineTo(X(rx), Y(ry)); fctx.stroke();
    fctx.strokeStyle = css("--ink"); fctx.lineWidth = 3.5;
    fctx.beginPath(); fctx.moveTo(X(ex), Y(ey)); fctx.lineTo(X(rx), Y(ry)); fctx.stroke();
    // endpoints and midpoint
    [[ex, ey], [rx, ry]].forEach(p => {
      fctx.fillStyle = css("--ink"); fctx.strokeStyle = css("--panel"); fctx.lineWidth = 2;
      fctx.beginPath(); fctx.arc(X(p[0]), Y(p[1]), 5, 0, TWO_PI); fctx.fill(); fctx.stroke();
    });
    fctx.fillStyle = css("--accent"); fctx.strokeStyle = css("--panel"); fctx.lineWidth = 2.5;
    fctx.beginPath(); fctx.arc(X(M.x), Y(M.y), 8, 0, TWO_PI); fctx.fill(); fctx.stroke();
    fctx.font = "bold 15px system-ui, sans-serif"; fctx.textAlign = "left"; fctx.textBaseline = "middle";
    const lx = M.x + 12, ly = M.y + 16;
    fctx.lineWidth = 4; fctx.strokeStyle = css("--panel"); fctx.strokeText("M", X(lx), Y(ly));
    fctx.fillStyle = css("--accent"); fctx.fillText("M", X(lx), Y(ly));
    // legend panel: k arrow and wavelength bar
    fctx.fillStyle = css("--panel"); fctx.globalAlpha = 0.88;
    fctx.fillRect(8, 8, 150, 62); fctx.globalAlpha = 1;
    fctx.strokeStyle = css("--ink"); fctx.fillStyle = css("--ink"); fctx.lineWidth = 2;
    fctx.beginPath(); fctx.moveTo(16, 26); fctx.lineTo(56, 26); fctx.stroke();
    fctx.beginPath(); fctx.moveTo(56, 26); fctx.lineTo(48, 21); fctx.lineTo(48, 31); fctx.closePath(); fctx.fill();
    fctx.font = "bold 14px system-ui, sans-serif"; fctx.textBaseline = "middle";
    fctx.fillText("k", 64, 26);
    const barLen = Math.min(P.lam, 138);
    fctx.strokeStyle = css("--accent"); fctx.lineWidth = 3;
    fctx.beginPath(); fctx.moveTo(16, 52); fctx.lineTo(16 + barLen, 52); fctx.stroke();
    fctx.fillStyle = css("--ink"); fctx.font = "12px system-ui, sans-serif";
    fctx.fillText("λ = " + Math.round(P.lam) + " m" + (P.lam > 138 ? " (bar cut)" : ""), 16, 62);
  }

  function drawPlot() {
    const ml = 48, mr = 14, mt = 26, mb = 36, w = PW - ml - mr, h = PH - mt - mb;
    const bx = (b) => ml + (b / 90) * w, by = (v) => mt + (1 - v) * h;
    const c = pctx;
    c.clearRect(0, 0, PW, PH);
    c.fillStyle = css("--panel"); c.fillRect(0, 0, PW, PH);
    c.font = "12px system-ui, sans-serif"; c.textBaseline = "middle";
    // grid and axes
    c.strokeStyle = css("--line"); c.lineWidth = 1; c.fillStyle = css("--muted");
    c.textAlign = "right";
    [0, 0.5, 1].forEach(v => { c.beginPath(); c.moveTo(ml, by(v)); c.lineTo(ml + w, by(v)); c.stroke(); c.fillText(String(v), ml - 6, by(v)); });
    c.textAlign = "center"; c.textBaseline = "top";
    for (let b = 0; b <= 90; b += 15) {
      c.beginPath(); c.moveTo(bx(b), mt); c.lineTo(bx(b), mt + h); c.stroke();
      c.fillText(b + "°", bx(b), mt + h + 6);
    }
    c.fillText("angle β between chord and k", ml + w / 2, mt + h + 20);
    c.textAlign = "left"; c.textBaseline = "middle"; c.fillStyle = css("--ink");
    c.fillText("|sinc(L|k| cos β / 2)|", ml, 12);
    // curve
    const A = P.L * P.k / 2;
    c.strokeStyle = css("--sound"); c.lineWidth = 2.5; c.lineJoin = "round";
    c.beginPath();
    for (let i = 0; i <= 720; i++) {
      const b = i / 8, v = Math.abs(sinc(A * Math.cos(b * D2R)));
      if (i === 0) c.moveTo(bx(b), by(v)); else c.lineTo(bx(b), by(v));
    }
    c.stroke();
    // zeros: L|k| cos beta = 2 pi n  <=>  cos beta = n lambda / L
    c.fillStyle = css("--ray"); c.strokeStyle = css("--panel"); c.lineWidth = 1.5;
    for (let n = 1; n * P.lam / P.L <= 1 + 1e-12; n++) {
      const b = Math.acos(Math.min(1, n * P.lam / P.L)) / D2R;
      c.beginPath(); c.arc(bx(b), by(0), 4, 0, TWO_PI); c.fill(); c.stroke();
    }
    // current beta
    const cb = P.beta / D2R, cv = Math.abs(sinc(A * Math.cos(P.beta)));
    c.strokeStyle = css("--accent"); c.lineWidth = 1.5; c.setLineDash([5, 4]);
    c.beginPath(); c.moveTo(bx(cb), mt); c.lineTo(bx(cb), mt + h); c.stroke(); c.setLineDash([]);
    c.fillStyle = css("--accent"); c.strokeStyle = css("--panel"); c.lineWidth = 2;
    c.beginPath(); c.arc(bx(cb), by(cv), 5.5, 0, TWO_PI); c.fill(); c.stroke();
    // legend
    c.textAlign = "right"; c.textBaseline = "middle"; c.fillStyle = css("--ray");
    c.beginPath(); c.arc(ml + w - 150, 12, 4, 0, TWO_PI); c.fill();
    c.fillStyle = css("--muted"); c.fillText("zeros: L|k| cos β = 2πn", ml + w, 12);
  }

  function labels() {
    val.lam.textContent = F(P.lam, P.lam < 100 ? 1 : 0) + " m";
    val.L.textContent = inp.L.value + " m";
    val.beta.textContent = inp.beta.value + "°";
    val.phi.textContent = inp.phi.value + "°";
  }

  function readouts() {
    const R = physics();
    out.n.textContent = R.N + 1;
    out.num.textContent = F(R.num, 4);
    out.form.textContent = F(R.form, 4);
    const df = R.num - R.form;
    out.diff.textContent = (Math.abs(df) < 5e-4 ? "✓ " : "≠ ") + df.toExponential(1);
    out.qm.textContent = F(R.qm, 4);
    out.sinc.textContent = F(R.att, 4);
    out.arg.textContent = F(R.arg, 3);
    out.ratio.textContent = F(P.L / P.lam, 2);
  }

  function update(rebuild) {
    P = params(); clampM();
    if (rebuild || !img) buildImage();
    labels(); readouts(); drawField(); drawPlot();
  }

  inp.lam.addEventListener("input", () => update(true));
  inp.phi.addEventListener("input", () => update(true));
  inp.L.addEventListener("input", () => update(false));
  inp.beta.addEventListener("input", () => update(false));
  $('[data-b="ctr"]').addEventListener("click", () => { M = { x: SZ / 2, y: SZ / 2 }; update(false); });

  // dragging the midpoint (mouse and touch via pointer events)
  let dragging = false;
  function toField(ev) {
    const r = field.getBoundingClientRect();
    return { x: (ev.clientX - r.left) / r.width * SZ, y: SZ - (ev.clientY - r.top) / r.height * SZ };
  }
  field.addEventListener("pointerdown", (ev) => {
    dragging = true; field.style.cursor = "grabbing";
    try { field.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
    const p = toField(ev); M.x = p.x; M.y = p.y; update(false); ev.preventDefault();
  });
  field.addEventListener("pointermove", (ev) => {
    if (!dragging) return;
    const p = toField(ev); M.x = p.x; M.y = p.y; update(false);
  });
  const stop = () => { dragging = false; field.style.cursor = "grab"; };
  field.addEventListener("pointerup", stop);
  field.addEventListener("pointercancel", stop);

  const onTheme = () => {
    if (!el.isConnected) { document.removeEventListener("mfat:theme", onTheme); return; }
    update(true);
  };
  document.addEventListener("mfat:theme", onTheme);

  update(true);
});
})();
