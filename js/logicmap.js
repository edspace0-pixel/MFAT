/* =========================================================================
   Logic map (home page): pipeline row = what the system does, theory row =
   why it works. Connectors show which theory part feeds which pipeline step.
   Boxes are plain links; the SVG overlay only draws arrows (hidden on narrow
   screens, where each box lists its connections as text instead).
   Data: MFAT.home in content/home.js.
   ========================================================================= */
(function () {
"use strict";
const MF = window.MFAT;

MF.logicmap = function (el, H) {
  const esc = MF.esc;
  const byId = {};
  H.pipeline.forEach(b => { byId[b.id] = b; });
  H.theory.forEach(b => { byId[b.id] = b; });
  const fedBy = {}, feeds = {};
  H.edges.forEach(([t, p]) => { (fedBy[p] = fedBy[p] || []).push(t); (feeds[t] = feeds[t] || []).push(p); });

  function box(b, kind, i) {
    const tag = kind === "pipe" ? `Step ${i + 1} · Part ${b.part}` : `Part ${b.part}`;
    let rel = "";
    if (kind === "pipe" && fedBy[b.id]) rel = "fed by Part " + fedBy[b.id].map(t => byId[t].part).sort((x, y) => x - y).join(", ");
    if (kind === "theory") rel = feeds[b.id] ? "feeds → " + feeds[b.id].map(p => byId[p].short).join(" · ") : (b.note || "");
    return `<a class="lm-box${b.star ? " star" : ""}" href="${b.href}" data-id="${b.id}" style="--pc:var(--p${b.part})"${b.star ? ' title="★ your expanding-sphere idea lives here"' : ""}>
      <span class="lm-n">${tag}</span><span class="lm-t">${esc(b.title)}</span>
      <span class="lm-d">${b.desc}</span>${rel ? `<span class="lm-f">${esc(rel)}</span>` : ""}</a>`;
  }

  el.innerHTML = `
    <div class="lm-label">Pipeline · what the system does</div>
    <div class="lm-pipe">${H.pipeline.map((b, i) => box(b, "pipe", i)).join("")}</div>
    <div class="lm-label lm-label-th">Theory · why it works</div>
    <div class="lm-theory">${H.theory.map((b, i) => box(b, "theory", i)).join("")}</div>
    <svg class="lm-svg" aria-hidden="true"></svg>
    <div class="lm-legend"><span class="lm-star">★</span> your expanding-sphere idea · curved arrows: a theory part feeds a pipeline step ·
      dashed: the theory chain · hover a box to trace its links · click a box to open it</div>`;
  const svg = el.querySelector(".lm-svg");

  function draw() {
    const R = el.getBoundingClientRect();
    if (R.width < 50 || getComputedStyle(svg).display === "none") return;
    svg.setAttribute("width", R.width); svg.setAttribute("height", R.height);
    svg.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`);
    const rect = (id) => {
      const b = el.querySelector(`.lm-box[data-id="${id}"]`).getBoundingClientRect();
      return { x: b.left - R.left, y: b.top - R.top, w: b.width, h: b.height };
    };
    const head = (id, cls) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="${cls}"/></marker>`;
    let out = `<defs>${head("lm-a", "lm-head")}${head("lm-a-ink", "lm-head-ink")}${head("lm-a-hot", "lm-head-hot")}</defs>`;
    // 1) pipeline sequence: straight arrows in the gaps
    for (let i = 0; i < H.pipeline.length - 1; i++) {
      const a = rect(H.pipeline[i].id), b = rect(H.pipeline[i + 1].id);
      if (Math.abs(a.y - b.y) > 4) continue;
      const y = Math.min(a.y + a.h / 2, b.y + b.h / 2);
      out += `<path class="lm-seq" d="M${a.x + a.w + 2},${y} L${b.x - 2},${y}" marker-end="url(#lm-a-ink)"/>`;
    }
    // 2) theory chain (adjacent theory boxes on one row)
    (H.chain || []).forEach(([u, v]) => {
      const a = rect(u), b = rect(v);
      if (Math.abs(a.y - b.y) > 4) return;
      const y = a.y + a.h * 0.5;
      out += `<path class="lm-chain" d="M${a.x + a.w + 2},${y} L${b.x - 2},${y}" marker-end="url(#lm-a)"/>`;
    });
    // 3) theory -> pipeline connectors, endpoints spread along the box edges
    const nOut = {}, nIn = {}, kOut = {}, kIn = {};
    H.edges.forEach(([t, p]) => { nOut[t] = (nOut[t] || 0) + 1; nIn[p] = (nIn[p] || 0) + 1; });
    // sort so that connectors leaving a box go left-to-right (fewer crossings)
    const order = H.edges.slice().sort((e1, e2) => rect(e1[1]).x - rect(e2[1]).x);
    const pos = new Map();
    order.forEach(([t, p]) => { kOut[t] = (kOut[t] || 0) + 1; pos.set(t + ">" + p, { o: kOut[t] }); });
    H.edges.slice().sort((e1, e2) => rect(e1[0]).x - rect(e2[0]).x).forEach(([t, p]) => { kIn[p] = (kIn[p] || 0) + 1; pos.get(t + ">" + p).i = kIn[p]; });
    H.edges.forEach(([t, p]) => {
      const a = rect(t), b = rect(p), k = pos.get(t + ">" + p);
      const x1 = a.x + a.w * k.o / (nOut[t] + 1), y1 = a.y - 1;
      const x2 = b.x + b.w * k.i / (nIn[p] + 1), y2 = b.y + b.h + 2;
      const dy = Math.max(26, (y1 - y2) * 0.55);
      out += `<path class="lm-edge" data-from="${t}" data-to="${p}" d="M${x1},${y1} C${x1},${y1 - dy} ${x2},${y2 + dy} ${x2},${y2}" marker-end="url(#lm-a)"/>`;
    });
    // 4) bypass arc above the pipeline row
    if (H.bypass) {
      const [from, to, label] = H.bypass, a = rect(from), b = rect(to);
      if (Math.abs(a.y - b.y) < 4) {
        const x1 = a.x + a.w * 0.7, x2 = b.x + b.w * 0.3, y = a.y - 2;
        out += `<path class="lm-bypass" d="M${x1},${y} C${x1},${y - 30} ${x2},${y - 30} ${x2},${y}" marker-end="url(#lm-a)"/>`;
        out += `<text class="lm-bytx" x="${(x1 + x2) / 2}" y="${y - 26}" text-anchor="middle">${esc(label)}</text>`;
      }
    }
    svg.innerHTML = out;
    if (focused) focus(focused);
  }

  let focused = null;
  function focus(id) {
    focused = id;
    el.classList.toggle("lm-focus", !!id);
    el.querySelectorAll(".lm-box.hot").forEach(x => x.classList.remove("hot"));
    svg.querySelectorAll(".lm-edge").forEach(p => { p.classList.remove("hot"); p.setAttribute("marker-end", "url(#lm-a)"); });
    if (!id) return;
    const hot = new Set([id]);
    svg.querySelectorAll(".lm-edge").forEach(p => {
      if (p.dataset.from === id || p.dataset.to === id) {
        p.classList.add("hot"); p.setAttribute("marker-end", "url(#lm-a-hot)");
        hot.add(p.dataset.from); hot.add(p.dataset.to);
      }
    });
    hot.forEach(h => { const b = el.querySelector(`.lm-box[data-id="${h}"]`); if (b) b.classList.add("hot"); });
  }
  el.addEventListener("mouseover", e => { const b = e.target.closest(".lm-box"); const id = b ? b.dataset.id : null; if (id !== focused) focus(id); });
  el.addEventListener("mouseleave", () => focus(null));
  el.addEventListener("focusin", e => { const b = e.target.closest(".lm-box"); focus(b ? b.dataset.id : null); });
  el.addEventListener("focusout", () => focus(null));

  draw();
  el._redraw = draw;
  if (window.ResizeObserver) { const ro = new ResizeObserver(() => draw()); ro.observe(el); }
  else window.addEventListener("resize", draw);
};
})();
