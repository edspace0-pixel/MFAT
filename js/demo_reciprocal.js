/* Live demo "reciprocal": two nodes shoot at each other; the pair of travel times (12) separates
   along-chord wind from sound speed (13), (24), (25); effect of a clock offset on D. */
(function () {
"use strict";
var uid = 0;

MFAT.demo("reciprocal", function (el) {
  var id = "rc" + (++uid) + "-";
  var P = { L: 300, W: 8, phi: 30, T: 15, dt: 0, zoom: "diff" };

  el.innerHTML =
    '<div class="demo-head"><span class="live">LIVE</span> Reciprocal shots: A ↔ B</div>' +
    '<div class="demo-body"><div class="demo-stage"><svg viewBox="0 0 640 432" role="img" ' +
    'aria-label="Nodes A and B, wind decomposed along and across the chord, and the two travel times on a common axis">' +
    '<defs>' +
    '<marker id="' + id + 'aw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="f-wind"/></marker>' +
    '<marker id="' + id + 'ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="f-ray"/></marker>' +
    '</defs>' +
    '<g data-r="geo"></g><g data-r="full"></g><g data-r="zoom"></g></svg></div>' +
    '<div class="demo-ctrl">' +
    ctl("L", "Distance L", 50, 500, 5) +
    ctl("W", "Wind speed |U|", 0, 25, 0.5) +
    ctl("phi", "Wind direction rel. to A→B", 0, 360, 1) +
    ctl("T", "Air temperature", -10, 35, 1) +
    ctl("dt", "Clock offset dt (B's clock ahead)", 0, 200, 1) +
    '<label><span class="row"><span>Zoom axis shows</span></span>' +
    '<select data-k="zoom"><option value="diff">the difference τBA − τAB</option>' +
    '<option value="clock">the clock offset ±dt</option></select></label>' +
    '<div class="btns"><button type="button" class="btn small" data-act="reset">Reset</button></div>' +
    '<div class="demo-out"><table data-r="out"></table></div></div></div>' +
    '<div class="demo-note">Exact uniform-field times (<a href="#/eq/12">12</a>); the sum and difference of the inverse times give ' +
    'c and U∥ (<a href="#/eq/13">13</a>, <a href="#/eq/24">24</a>); the naive c ≈ S misses the crosswind term ' +
    '−U⊥²/(2c) (<a href="#/eq/25">25</a>). Wind arrows: 4 px per m/s, not to scale with L. ' +
    'A clock offset dt shifts the two measured times in opposite directions and acts like a false wind ≈ −c²dt/L.</div>';

  function ctl(k, name, lo, hi, step) {
    return '<label><span class="row"><span>' + name + '</span><span class="val" data-v="' + k + '"></span></span>' +
      '<input type="range" data-k="' + k + '" min="' + lo + '" max="' + hi + '" step="' + step + '" value="' + P[k] + '"></label>';
  }
  var q = function (s) { return el.querySelector(s); };
  var fmt = MFAT.fmt;
  var UNITS = { L: " m", W: " m/s", phi: "°", T: " °C", dt: " µs" };

  /* ---------- physics ---------- */
  function model() {
    var c = 331.3 * Math.sqrt(1 + P.T / 273.15);
    var ph = P.phi * Math.PI / 180;
    var Ux = P.W * Math.cos(ph), Uy = P.W * Math.sin(ph);
    var Up = Ux, Uq = Math.abs(Uy);
    var cp = Math.sqrt(c * c - Uq * Uq);
    var L = P.L, dt = P.dt * 1e-6;
    var tAB = L / (cp + Up), tBA = L / (cp - Up);
    var mAB = tAB + dt, mBA = tBA - dt;
    var D = L / 2 * (1 / tAB - 1 / tBA), S = L / 2 * (1 / tAB + 1 / tBA);
    var Dm = L / 2 * (1 / mAB - 1 / mBA), Sm = L / 2 * (1 / mAB + 1 / mBA);
    var up1 = Up + 0.01;
    var d1 = L / (cp - up1) - L / (cp + up1);
    return { c: c, ph: ph, Ux: Ux, Uy: Uy, Up: Up, Uq: Uq, cp: cp, L: L, dt: dt, tAB: tAB, tBA: tBA,
      mAB: mAB, mBA: mBA, D: D, S: S, Dm: Dm, Sm: Sm,
      dTau: tBA - tAB, dTau1: d1 - (tBA - tAB), Sx: Math.sqrt(S * S + Uq * Uq) };
  }

  /* ---------- drawing helpers ---------- */
  function line(x1, y1, x2, y2, cls, extra) {
    return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) +
      '" class="' + cls + '" ' + (extra || "") + '/>';
  }
  function txt(x, y, s, cls, anchor) {
    return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" class="' + cls + '"' +
      (anchor ? ' text-anchor="' + anchor + '"' : "") + '>' + s + '</text>';
  }
  function niceStep(raw) {
    var p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
  }
  function clean(x, d) { var s = fmt(x, d); return /^-0(\.0*)?$/.test(s) ? s.slice(1) : s; }

  /* axis with ticks; offsets o in seconds around centre xm, half-span H over pixel half-width hw */
  function axis(xm, hw, y, H, f, unit, withZero) {
    var g = line(xm - hw, y, xm + hw, y, "s-ink thin");
    var step = niceStep(2 * H / 5), d = Math.max(0, -Math.floor(Math.log10(step * f) + 1e-9));
    for (var k = Math.ceil(-H / step - 1e-9); k * step <= H * (1 + 1e-9); k++) {
      var o = k * step, x = xm + o / H * hw;
      g += line(x, y, x, y + 4, "s-ink thin");
      g += txt(x, y + 15, clean(o * f, d), "tx-m tx-s", "middle");
    }
    return g;
  }

  /* ---------- redraw ---------- */
  function draw() {
    var m = model(), fm = fmt;
    // value labels
    Object.keys(UNITS).forEach(function (k) {
      var v = q('[data-v="' + k + '"]'); if (v) v.textContent = P[k] + UNITS[k];
    });

    /* geometry panel */
    var Ax = 70, Bx = 570, y0 = 125, Mx = 320, kx = 4;
    var g = line(Ax, y0, Bx, y0, "s-ink mid");
    g += '<circle cx="' + Ax + '" cy="' + y0 + '" r="9" class="f-panel2 s-ink thick"/>';
    g += '<circle cx="' + Bx + '" cy="' + y0 + '" r="9" class="f-panel2 s-ink thick"/>';
    g += txt(Ax, y0 + 28, "A = xᵢ", "tx tx-b", "middle") + txt(Bx, y0 + 28, "B = xⱼ", "tx tx-b", "middle");
    // sound arrows
    g += line(Ax + 16, y0 - 16, Ax + 100, y0 - 16, "s-ray mid", 'marker-end="url(#' + id + 'ar)"');
    g += txt(Ax + 58, y0 - 24, "τAB", "tx tx-b", "middle");
    g += line(Bx - 16, y0 + 16, Bx - 100, y0 + 16, "s-ray mid", 'marker-end="url(#' + id + 'ar)"');
    g += txt(Bx - 58, y0 + 34, "τBA", "tx tx-b", "middle");
    // wind
    var tx = Mx + kx * m.Ux, ty = y0 - kx * m.Uy, px = Mx + kx * m.Ux;
    g += '<circle cx="' + Mx + '" cy="' + y0 + '" r="3" class="f-wind"/>';
    if (Math.abs(kx * m.Ux) > 3)
      g += line(Mx, y0, px, y0, "s-wind thin dash", 'marker-end="url(#' + id + 'aw)"');
    if (Math.abs(kx * m.Uy) > 3)
      g += line(px, y0, tx, ty, "s-wind thin dash", 'marker-end="url(#' + id + 'aw)"');
    if (Math.hypot(tx - Mx, ty - y0) > 3)
      g += line(Mx, y0, tx, ty, "s-wind thick", 'marker-end="url(#' + id + 'aw)"');
    var ph = P.phi;
    if (ph > 0 && ph < 360 && P.W > 0) {
      var r = 26, a = m.ph, ex = Mx + r * Math.cos(a), ey = y0 - r * Math.sin(a);
      g += '<path d="M' + (Mx + r) + ' ' + y0 + ' A' + r + ' ' + r + ' 0 ' + (ph > 180 ? 1 : 0) + ' 0 ' + ex.toFixed(1) + ' ' + ey.toFixed(1) +
        '" class="s-muted thin"/>';
      g += txt(Mx + 38 * Math.cos(a / 2), y0 - 38 * Math.sin(a / 2) + 4, "φ", "tx-m tx-s", "middle");
    }
    // legend
    g += txt(12, 18, "chord A→B, L = " + P.L + " m", "tx tx-s");
    g += txt(12, 33, "wind U = " + fm(P.W, 1) + " m/s at φ = " + P.phi + "°", "tx tx-s");
    g += txt(12, 48, "U∥ = " + clean(m.Up, 2) + " m/s (along, A→B positive)", "tx tx-s");
    g += txt(12, 63, "U⊥ = " + fm(m.Uq, 2) + " m/s (across)", "tx tx-s");
    q('[data-r="geo"]').innerHTML = g;

    /* full-scale axis */
    var x0 = 70, x1 = 610, w = x1 - x0;
    var tmax = Math.max(m.tAB, m.tBA) * 1.08;
    var X = function (t) { return x0 + t / tmax * w; };
    var f = '';
    f += txt(12, 256, "Both travel times on one axis (full scale)", "tx tx-s tx-b");
    var xa = X(m.tAB), xb = X(m.tBA), lo = Math.min(xa, xb), hi = Math.max(xa, xb);
    f += '<rect x="' + x0 + '" y="262" width="' + (xa - x0).toFixed(1) + '" height="13" class="f-ray" fill-opacity=".55"/>';
    f += '<rect x="' + x0 + '" y="279" width="' + (xb - x0).toFixed(1) + '" height="13" class="f-sound" fill-opacity=".55"/>';
    f += '<rect x="' + (lo - 0.5).toFixed(1) + '" y="259" width="' + (hi - lo + 1).toFixed(1) + '" height="36" class="f-warn" fill-opacity=".35"/>';
    f += txt(x0 - 6, 272, "AB", "tx-m tx-s", "end") + txt(x0 - 6, 289, "BA", "tx-m tx-s", "end");
    f += txt(x0 + 6, 272, "τAB = " + fm(m.tAB * 1e3, 1) + " ms", "tx tx-s");
    f += txt(x0 + 6, 289, "τBA = " + fm(m.tBA * 1e3, 1) + " ms", "tx tx-s");
    f += fullAxis(tmax, x0, w);
    q('[data-r="full"]').innerHTML = f;

    /* zoom panel */
    q('[data-r="zoom"]').innerHTML = P.zoom === "clock" ? zoomClock(m) : zoomDiff(m);

    /* readouts */
    var us = function (s) { return clean(s * 1e6, 1) + " µs"; };
    var rows = [
      ["h", "Medium"],
      ["c (dry air)", fm(m.c, 2) + " m/s"],
      ["c⊥ = √(c²−U⊥²)", fm(m.cp, 3) + " m/s"],
      ["h", "Travel times (12)"],
      ["τAB = L/(c⊥+U∥)", fm(m.tAB * 1e3, 3) + " ms"],
      ["τBA = L/(c⊥−U∥)", fm(m.tBA * 1e3, 3) + " ms"],
      ["Δτ = τBA−τAB", clean(m.dTau * 1e3, 3) + " ms = " + clean(m.dTau * 1e6, 0) + " µs"],
      ["≈ 2LU∥/c²", us(2 * m.L * m.Up / (m.c * m.c))],
      ["h", "Separation (13), (24)"],
      ["D = (L/2)(1/τAB−1/τBA)", clean(m.D, 4) + " m/s"],
      ["true U∥", clean(m.Up, 4) + " m/s"],
      ["S = (L/2)(1/τAB+1/τBA)", fm(m.S, 4) + " m/s"],
      ["naive c ≈ S, error S−c", clean(m.S - m.c, 4) + " m/s"],
      ["−U⊥²/(2c) (25)", clean(-m.Uq * m.Uq / (2 * m.c), 4) + " m/s"],
      ["√(S²+U⊥²) − c", clean(m.Sx - m.c, 4) + " m/s"],
      ["h", "Clock offset dt = " + P.dt + " µs"],
      ["D′ from τAB+dt, τBA−dt", clean(m.Dm, 4) + " m/s"],
      ["D′ − D", clean(m.Dm - m.D, 4) + " m/s"],
      ["−c²dt/L estimate", clean(-m.c * m.c * m.dt / m.L, 4) + " m/s"],
      ["S′ − S", clean(m.Sm - m.S, 4) + " m/s"],
      ["h", "Resolution needed"],
      ["1 cm/s of U∥ ↔ Δτ change", clean(m.dTau1 * 1e6, 1) + " µs"],
      ["1 cm/s ↔ clock error", clean(0.01 * m.L / (m.c * m.c) * 1e6, 1) + " µs"]
    ];
    q('[data-r="out"]').innerHTML = rows.map(function (r) {
      return r[0] === "h" ? '<tr><td colspan="2"><b>' + r[1] + '</b></td></tr>'
        : '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>';
    }).join("");
  }

  /* full-scale time axis 0 ... tmax, labels in seconds */
  function fullAxis(tmax, x0, w) {
    var y = 298, step = niceStep(tmax / 5), s = line(x0, y, x0 + w, y, "s-ink thin");
    var d = Math.max(0, -Math.floor(Math.log10(step) + 1e-9));
    for (var t = 0; t <= tmax * (1 + 1e-9); t += step) {
      var x = x0 + t / tmax * w;
      s += line(x, y, x, y + 4, "s-ink thin") + txt(x, y + 15, fmt(t, d), "tx-m tx-s", "middle");
    }
    s += txt(x0 + w, y + 28, "t after the shot (s)", "tx-m tx-s", "end");
    return s;
  }

  /* zoom: offsets from the mean of the two true times */
  function zoomDiff(m) {
    var half = m.dTau / 2, oAB = -half, oBA = half, mAB = -half + m.dt, mBA = half - m.dt;
    var H = Math.max(Math.abs(oAB), Math.abs(mAB), Math.abs(mBA), 5e-6) * 1.5;
    var U = H >= 1e-3 ? { u: "ms", f: 1e3 } : { u: "µs", f: 1e6 };
    var xm = 340, hw = 270, y = 392;
    var X = function (o) { return xm + o / H * hw; };
    var g = txt(12, 334, "Zoom: offsets from the mean of τAB and τBA (" + U.u + ")", "tx tx-s tx-b");
    g += axis(xm, hw, y, H, U.f, U.u, true);
    var a = X(oAB), b = X(oBA), left = a <= b;
    g += line(a, 346, a, y, "s-ray thick") + line(b, 346, b, y, "s-ray thick").replace("s-ray", "s-sound");
    g += txt(left ? a - 5 : a + 5, 375, "τAB", "tx tx-b", left ? "end" : "start");
    g += txt(left ? b + 5 : b - 5, 375, "τBA", "tx tx-b", left ? "start" : "end");
    g += line(a, 352, b, 352, "s-warn thick") + line(a, 347, a, 357, "s-warn thick") + line(b, 347, b, 357, "s-warn thick");
    g += txt((a + b) / 2, 345, "Δτ = " + clean(m.dTau * 1e3, 3) + " ms = " + clean(m.dTau * 1e6, 0) + " µs",
      "tx tx-b", "middle");
    if (m.dt > 0) {
      var c1 = X(mAB), c2 = X(mBA);
      g += line(c1, 380, c1, y, "s-ray thin dash") + '<circle cx="' + c1.toFixed(1) + '" cy="380" r="3.5" class="s-ray mid f-panel"/>';
      g += line(c2, 380, c2, y, "s-sound thin dash") + '<circle cx="' + c2.toFixed(1) + '" cy="380" r="3.5" class="s-sound mid f-panel"/>';
    }
    g += txt(12, 426, "solid: true times; dashed with circle: measured with clock offset (τAB+dt, τBA−dt)", "tx-m tx-s");
    return g;
  }

  /* zoom: true versus measured arrival, per direction */
  function zoomClock(m) {
    var H = Math.max(m.dt * 1.5, 10e-6), f = 1e6, y = 392;
    var g = txt(12, 334, "Zoom: true versus measured arrival time, offset from the true time (µs)", "tx tx-s tx-b");
    var panels = [
      { xm: 200, name: "A→B (measured at B): +dt", cls: "s-ray", o: m.dt },
      { xm: 490, name: "B→A (measured at A): −dt", cls: "s-sound", o: -m.dt }];
    var hw = 120;
    panels.forEach(function (p) {
      g += axis(p.xm, hw, y, H, f, "µs", true);
      g += txt(p.xm, 362, p.name, "tx tx-s", "middle");
      var xt = p.xm, xmeas = p.xm + p.o / H * hw;
      g += line(xt, 372, xt, y, p.cls + " thick");
      g += txt(xt, 369, "true", "tx-m tx-s", "middle");
      if (m.dt > 0) {
        g += line(xmeas, 378, xmeas, y, p.cls + " thin dash") + '<circle cx="' + xmeas.toFixed(1) + '" cy="378" r="3.5" class="' + p.cls + ' mid f-panel"/>';
        g += line(xt, 384, xmeas, 384, "s-warn thick");
      }
    });
    g += txt(12, 426, "solid: true time; dashed with circle: measured. One shot of D uses both, so the errors add: Δτ is off by 2dt = " +
      clean(2 * P.dt, 0) + " µs", "tx-m tx-s");
    return g;
  }

  /* ---------- wiring ---------- */
  el.querySelectorAll("input[data-k]").forEach(function (inp) {
    inp.addEventListener("input", function () { P[inp.dataset.k] = parseFloat(inp.value); draw(); });
  });
  q('select[data-k="zoom"]').addEventListener("change", function (e) { P.zoom = e.target.value; draw(); });
  q('[data-act="reset"]').addEventListener("click", function () {
    P.L = 300; P.W = 8; P.phi = 30; P.T = 15; P.dt = 0;
    el.querySelectorAll("input[data-k]").forEach(function (inp) { inp.value = P[inp.dataset.k]; });
    draw();
  });
  draw();
});
})();
