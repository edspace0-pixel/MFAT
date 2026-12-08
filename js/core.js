/* =========================================================================
   MFAT learning site — core
   Registry → parser for the content tags → renderers → router → search/theme.
   Content lives in content/*.js (format: AUTHORING.md); layout lives here and
   in css/style.css. Runs from file:// — no fetch, no server, no CDN.
   ========================================================================= */
(function () {
"use strict";
const MF = (window.MFAT = window.MFAT || {});

/* =========================================================================
   1) Registry — content files hand in raw HTML strings
   ========================================================================= */
const RAW = { parts: [], steps: [], refs: [], pages: {} };
const DEMOS = {};
function srcName() { const s = document.currentScript; return s ? (s.getAttribute("src") || "inline") : "?"; }
MF.addPart  = (html) => { RAW.parts.push({ html: String(html), src: srcName() }); };
MF.addSteps = (partId, html) => { RAW.steps.push({ partId: String(partId), html: String(html), src: srcName() }); };
MF.addRef   = (html) => { RAW.refs.push({ html: String(html), src: srcName() }); };
MF.addPage  = (id, html) => { RAW.pages[id] = { html: String(html), src: srcName() }; };   // free-form page text (the playground)
MF.pageHTML = (id) => (RAW.pages[id] ? RAW.pages[id].html : "");
MF.demo     = (name, mount) => { DEMOS[name] = mount; };

/* =========================================================================
   2) Model
   ========================================================================= */
const S = {
  parts: [], partById: new Map(), stepById: new Map(),
  refs: [], refById: new Map(), entryById: new Map(),
  eqIndex: new Map(), problems: [], built: false
};
MF.state = S;
function problem(src, msg) { S.problems.push({ src, msg }); }

/* =========================================================================
   3) Helpers
   ========================================================================= */
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
MF.esc = esc;
const partOf = (sid) => String(sid).split(".")[0];
function plain(html) {
  const d = document.createElement("div"); d.innerHTML = html || "";
  return d.textContent.replace(/\\[()[\]]/g, "").replace(/\s+/g, " ").trim();
}
MF.plain = plain;
MF.css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
MF.fmt = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : "–");
function eqRange(eqs) {
  if (!eqs.length) return "";
  const n = eqs.map(Number).sort((a, b) => a - b);
  if (n.length === 1) return `(${n[0]})`;
  return n[n.length - 1] - n[0] === n.length - 1 ? `(${n[0]})–(${n[n.length - 1]})` : n.map(x => `(${x})`).join(" ");
}
function byStepId(a, b) {
  const x = a.id.split(".").map(Number), y = b.id.split(".").map(Number);
  return (x[0] - y[0]) || (x[1] - y[1]);
}
function manifestStep(sid) {
  const m = MF.manifest; if (!m) return null;
  for (const p of m.parts) for (const s of p.steps) if (s.id === sid) return { step: s, part: p };
  return null;
}

/* =========================================================================
   4) Parser — custom tags → plain objects
   ========================================================================= */
function parseHTML(html) { return new DOMParser().parseFromString("<!doctype html><body>" + html, "text/html").body; }
function kids(el, tag) { return el ? Array.from(el.children).filter(c => c.tagName.toLowerCase() === tag) : []; }
function kid(el, tag) { return kids(el, tag)[0] || null; }
function inner(el) { return el ? el.innerHTML.trim() : ""; }
function attr(el, name, def = "") { const v = el && el.getAttribute(name); return v == null ? def : v.trim(); }
function list(s) { return s ? s.split(/[\s,]+/).filter(Boolean) : []; }

const STEP_CHILDREN = new Set(["does", "key", "connect", "derive", "numbers", "watch", "pdfnote", "fig", "demo", "background", "example"]);
function parseStep(el, src) {
  const st = {
    id: attr(el, "id"), title: attr(el, "title"), short: attr(el, "short"), status: attr(el, "status"),
    eqs: list(attr(el, "eqs")), passes: attr(el, "passes"), usedin: list(attr(el, "usedin")), src,
    does: inner(kid(el, "does")), key: inner(kid(el, "key")), connect: inner(kid(el, "connect")),
    derive: inner(kid(el, "derive")), numbers: inner(kid(el, "numbers")), watch: inner(kid(el, "watch")),
    pdfnotes: kids(el, "pdfnote").map(inner),
    figs: kids(el, "fig").map(f => ({ html: inner(f), caption: attr(f, "caption") })),
    demos: kids(el, "demo").map(d => attr(d, "name")),
    backgrounds: kids(el, "background").map(b => ({ title: attr(b, "title"), tool: attr(b, "tool"), html: inner(b) })),
    examples: kids(el, "example").map(e => ({ title: attr(e, "title"), html: inner(e) }))
  };
  if (!st.id) problem(src, "a <step> has no id");
  Array.from(el.children).forEach(c => {
    const t = c.tagName.toLowerCase();
    if (!STEP_CHILDREN.has(t)) problem(src, `step ${st.id}: unexpected <${t}> directly inside <step> (allowed: ${[...STEP_CHILDREN].join(", ")})`);
  });
  return st;
}
function parsePart(raw) {
  const pe = parseHTML(raw.html).querySelector("part");
  if (!pe) { problem(raw.src, "no <part> element found"); return; }
  const p = {
    id: attr(pe, "id"), title: attr(pe, "title"), short: attr(pe, "short"), sec: attr(pe, "sec"),
    lead: inner(kid(pe, "lead")), context: inner(kid(pe, "context")), steps: [], src: raw.src
  };
  if (S.partById.has(p.id)) { problem(raw.src, `part ${p.id} defined twice`); return; }
  kids(pe, "step").forEach(se => p.steps.push(parseStep(se, raw.src)));
  S.parts.push(p); S.partById.set(p.id, p);
}
function parseExtraSteps(raw) {
  const body = parseHTML(raw.html);
  let p = S.partById.get(raw.partId);
  if (!p) { // part header not loaded (yet): create a stub from the manifest
    const mp = MF.manifest && MF.manifest.parts.find(x => x.id === raw.partId);
    p = { id: raw.partId, title: mp ? mp.title : "Part " + raw.partId, short: mp ? mp.short : "", sec: mp ? mp.sec : "", lead: "", context: "", steps: [], src: raw.src };
    S.parts.push(p); S.partById.set(p.id, p);
  }
  body.querySelectorAll("step").forEach(se => { if (!se.parentElement.closest("step")) p.steps.push(parseStep(se, raw.src)); });
}
function parseItem(c, src) {
  const t = c.tagName.toLowerCase();
  if (t === "entry") return {
    kind: "entry", id: attr(c, "id"), title: attr(c, "title"), usedin: list(attr(c, "usedin")), status: attr(c, "status"),
    oneline: inner(kid(c, "oneline")), explain: inner(kid(c, "explain")), connect: inner(kid(c, "connect")),
    watch: inner(kid(c, "watch")), more: kids(c, "more").map(m => ({ title: attr(m, "title"), html: inner(m) }))
  };
  if (t === "block") return { kind: "block", id: attr(c, "id"), title: attr(c, "title"), fold: attr(c, "fold") === "1", status: attr(c, "status"), html: inner(c) };
  problem(src, `unexpected <${t}> inside a <group> (allowed: entry, block)`); return null;
}
function parseRef(raw) {
  const re = parseHTML(raw.html).querySelector("ref");
  if (!re) { problem(raw.src, "no <ref> element found"); return; }
  const id = attr(re, "id");
  let r = S.refById.get(id);
  if (!r) {
    r = { id, title: attr(re, "title"), icon: attr(re, "icon"), lead: inner(kid(re, "lead")), groups: [], src: raw.src };
    S.refs.push(r); S.refById.set(id, r);
  } else if (!r.lead) r.lead = inner(kid(re, "lead"));
  kids(re, "group").forEach(g => r.groups.push({
    title: attr(g, "title"), items: Array.from(g.children).map(c => parseItem(c, raw.src)).filter(Boolean)
  }));
  const loose = Array.from(re.children).filter(c => ["entry", "block"].includes(c.tagName.toLowerCase()));
  if (loose.length) r.groups.push({ title: "", items: loose.map(c => parseItem(c, raw.src)).filter(Boolean) });
}
function build() {
  if (S.built) return; S.built = true;
  RAW.parts.forEach(r => { try { parsePart(r); } catch (e) { problem(r.src, "parse error: " + e.message); } });
  RAW.steps.forEach(r => { try { parseExtraSteps(r); } catch (e) { problem(r.src, "parse error: " + e.message); } });
  RAW.refs.forEach(r => { try { parseRef(r); } catch (e) { problem(r.src, "parse error: " + e.message); } });
  S.parts.sort((a, b) => Number(a.id) - Number(b.id));
  S.parts.forEach(p => {
    p.steps.sort(byStepId);
    p.steps.forEach(st => {
      if (S.stepById.has(st.id)) problem(st.src, `duplicate step id ${st.id}`);
      S.stepById.set(st.id, { step: st, part: p });
      st.eqs.forEach(n => {
        if (S.eqIndex.has(n)) problem(st.src, `equation (${n}) claimed by both ${S.eqIndex.get(n)} and ${st.id}`);
        else S.eqIndex.set(n, st.id);
      });
    });
  });
  // equations not (yet) claimed by content fall back to the manifest plan
  if (MF.manifest) MF.manifest.parts.forEach(p => p.steps.forEach(s => (s.eqs || []).forEach(n => {
    if (!S.eqIndex.has(String(n))) S.eqIndex.set(String(n), s.id);
  })));
  const order = MF.manifest ? MF.manifest.refs.map(r => r.id) : [];
  S.refs.sort((a, b) => (order.indexOf(a.id) + 1 || 99) - (order.indexOf(b.id) + 1 || 99));
  S.refs.forEach(r => r.groups.forEach(g => g.items.forEach(it => {
    if (it.kind === "entry") S.entryById.set(r.id + "/" + it.id, { entry: it, ref: r });
  })));
}

/* =========================================================================
   5) Renderers — pure functions returning HTML (used by the app and the checker)
   ========================================================================= */
function stepLink(sid) {
  const hit = S.stepById.get(sid);
  const ms = hit ? null : manifestStep(sid);
  const short = hit ? (hit.step.short || hit.step.title) : (ms ? ms.step.short : "");
  return `<a class="chip" style="--pc:var(--p${partOf(sid)})" href="#/p/${partOf(sid)}/${sid}"><b>${esc(sid)}</b>${short ? " " + esc(short) : ""}</a>`;
}
function det(cls, title, html) {
  return `<details class="x ${cls}"><summary>${title}</summary><div class="xb">${html}</div></details>`;
}
const DRAFT = `<span class="draft" title="Written by an agent; the maths has not yet been independently re-derived">draft</span>`;
const draftBadge = (item) => (item.status === "verified" ? "" : DRAFT);
function stepHTML(st, p) {
  let h = `<section class="step" id="s-${esc(st.id)}" data-step="${esc(st.id)}" style="--pc:var(--p${p.id})">
    <header class="sh"><a class="snum" href="#/p/${p.id}/${esc(st.id)}" title="Link to this step">${esc(st.id)}</a>
    <h2>${esc(st.title)}</h2>${draftBadge(st)}${st.eqs.length ? `<span class="eqs">${eqRange(st.eqs)}</span>` : ""}</header>`;
  // statement and figure: stacked, or side by side where the card is very wide (css: .sgrid)
  const main = (st.does ? `<div class="does">${st.does}</div>` : "") + (st.key ? `<div class="key">${st.key}</div>` : "")
    + st.pdfnotes.map(n => `<div class="pdfnote"><span class="tag">≠ PDF</span><div>${n}</div></div>`).join("");
  const media = st.figs.map(f => `<figure class="fig">${f.html}${f.caption ? `<figcaption>${esc(f.caption)}</figcaption>` : ""}</figure>`).join("");
  h += media ? `<div class="sgrid"><div class="smain">${main}</div><div class="smedia">${media}</div></div>` : main;
  st.demos.forEach(d => { h += `<div class="demo" data-demo="${esc(d)}"></div>`; });
  if (st.connect) h += `<div class="connect"><span class="ic">🔗</span><div>${st.connect}</div></div>`;
  if (st.derive) h += det("derive", "Step-by-step derivation", st.derive);
  st.backgrounds.forEach(b => {
    const link = b.tool ? `<p class="tl"><a href="#/r/toolbox/${esc(b.tool)}">Full entry in the Toolbox →</a></p>` : "";
    h += det("bg", `Background · ${esc(b.title)}`, b.html + link);
  });
  st.examples.forEach(e => { h += det("ex", `Example · ${esc(e.title)}`, e.html); });
  if (st.numbers) h += det("num", "Numbers", st.numbers);
  if (st.watch) h += `<div class="watch"><span class="ic">⚠</span><div>${st.watch}</div></div>`;
  const play = playChip(st.id);
  if (st.usedin.length || play) h += `<footer class="usedin">${st.usedin.length ? `Used in → ${st.usedin.map(stepLink).join(" ")}` : ""}${play}</footer>`;
  return h + `</section>`;
}
// "Try it" chip: the manifest maps step ids to playground experiments
function playChip(sid) {
  const exp = MF.manifest && MF.manifest.play && MF.manifest.play[sid];
  if (!exp) return "";
  const e = (MF.playground && MF.playground.experiments ? MF.playground.experiments() : []).find(x => x.id === exp);
  return `<a class="chip playchip" href="#/play/${esc(exp)}">▶ Try it in the 2D playground${e ? `: ${esc(e.short)}` : ""}</a>`;
}
function roadmapHTML(p) {
  const items = [];
  p.steps.forEach((s, i) => {
    items.push(`<li class="rmn"><a href="#/p/${p.id}/${esc(s.id)}" data-step="${esc(s.id)}"><span class="c">${esc(s.id)}</span><span class="t">${esc(s.short || s.title)}</span></a></li>`);
    if (i < p.steps.length - 1) items.push(`<li class="rme" aria-hidden="true"><span class="lab">${esc(s.passes)}</span></li>`);
  });
  return `<nav class="roadmap" aria-label="Steps of this part"><ol class="rm">${items.join("")}</ol></nav>`;
}
function partHTML(p) {
  const i = S.parts.indexOf(p), prev = S.parts[i - 1], next = S.parts[i + 1];
  // on wide screens the right rail lists the steps of this page (css: .prail); the buttons exist once per layout
  const tools = `<button class="btn small" data-act="expand">Expand all</button><button class="btn small" data-act="collapse">Collapse all</button>`;
  return `<div class="pwrap" style="--pc:var(--p${p.id})"><div class="pmain">
    <div class="phead"><span class="pnum">${esc(p.id)}</span><div><h1>${esc(p.title)}</h1><div class="psec">${esc(p.sec)}</div></div></div>
    ${p.lead ? `<div class="lead">${p.lead}</div>` : ""}
    ${p.context ? `<div class="context">${p.context}</div>` : ""}
    ${roadmapHTML(p)}
    <div class="tools">${tools}</div>
    ${p.steps.map(s => stepHTML(s, p)).join("")}
    <nav class="pnav">
      <span>${prev ? `<a class="btn" href="#/p/${prev.id}">← ${esc(prev.id)} · ${esc(prev.short || prev.title)}</a>` : `<a class="btn" href="#/">← Home</a>`}</span>
      <span>${next ? `<a class="btn" href="#/p/${next.id}">${esc(next.id)} · ${esc(next.short || next.title)} →</a>` : `<a class="btn" href="#/">Home →</a>`}</span>
    </nav></div>
    <aside class="prail" aria-label="On this page"><div class="pr-in"><div class="pr-h">On this page</div>
      ${p.steps.map(s => `<a href="#/p/${p.id}/${esc(s.id)}" data-id="${esc(s.id)}"><b>${esc(s.id)}</b> ${esc(s.short || s.title)}</a>`).join("")}
      <div class="pr-tools">${tools}</div></div></aside></div>`;
}
function entryHTML(r, it) {
  let h = `<article class="entry" id="e-${esc(it.id)}"><h3>${esc(it.title)} ${draftBadge(it)}</h3>`;
  if (it.oneline) h += `<p class="one">${it.oneline}</p>`;
  if (it.explain) h += `<div class="explain">${it.explain}</div>`;
  it.more.forEach(m => { h += det("more", esc(m.title || "More"), m.html); });
  if (it.connect) h += `<div class="connect"><span class="ic">🔗</span><div>${it.connect}</div></div>`;
  if (it.watch) h += `<div class="watch"><span class="ic">⚠</span><div>${it.watch}</div></div>`;
  if (it.usedin.length) h += `<footer class="usedin">Used in → ${it.usedin.map(stepLink).join(" ")}</footer>`;
  return h + `</article>`;
}
function blockHTML(it) {
  const id = it.id ? ` id="e-${esc(it.id)}"` : "";
  if (it.fold) return `<details class="block"${id}><summary>${esc(it.title)} ${draftBadge(it)}</summary>${it.html}</details>`;
  return `<section class="block"${id}>${it.title ? `<h3>${esc(it.title)} ${draftBadge(it)}</h3>` : ""}${it.html}</section>`;
}
function refHTML(r) {
  const entries = [];
  r.groups.forEach(g => g.items.forEach(it => { if (it.kind === "entry") entries.push({ g: g.title, it }); }));
  let toc = "";
  if (entries.length > 4) {
    let last = null;
    toc = `<div class="toc">` + entries.map(({ g, it }) => {
      const head = g !== last ? `${last !== null ? "</div>" : ""}${g ? `<div class="tocgrp">${esc(g)}</div>` : ""}<div class="tocchips">` : "";
      last = g;
      return head + `<a class="chip" href="#/r/${esc(r.id)}/${esc(it.id)}">${esc(it.title)}</a>`;
    }).join("") + `</div></div>`;
  }
  // groups made of entries only tile into columns on wide screens (css: .rgrid); tables keep the full width
  const groups = r.groups.map(g => `<section class="rgroup${g.items.length > 1 && g.items.every(it => it.kind === "entry") ? " rgrid" : ""}">${g.title ? `<h2>${esc(g.title)}</h2>` : ""}${g.items.map(it => it.kind === "entry" ? entryHTML(r, it) : blockHTML(it)).join("")}</section>`).join("");
  return `<div class="phead"><span class="pnum" style="--pc:var(--accent)">${esc(r.icon || "≡")}</span><div><h1>${esc(r.title)}</h1><div class="psec">Reference</div></div></div>
    ${r.lead ? `<div class="lead">${r.lead}</div>` : ""}${toc}${groups}`;
}
function homeHTML() {
  const H = MF.home || {};
  const tiles = (H.tiles || []).map(t => {
    const ok = S.refById.has(t.ref);
    return `<a class="tile${ok ? "" : " off"}" href="#/r/${esc(t.ref)}" style="--tc:var(${t.color || "--accent"})"><span class="ti">${esc(t.icon)}</span><span>${esc(t.title)}<small>${esc(t.sub)}</small></span></a>`;
  }).join("");
  const planned = MF.manifest ? MF.manifest.parts : [];
  const ids = [...new Set([...planned.map(p => p.id), ...S.parts.map(p => p.id)])].sort((a, b) => a - b);
  const cards = ids.map(id => {
    const p = S.partById.get(id), mp = planned.find(x => x.id === id);
    const title = p ? p.title : mp.title, sec = p ? p.sec : (mp.sec || "");
    const steps = p ? p.steps.map(s => ({ id: s.id, short: s.short || s.title })) : mp.steps;
    // first sentence of the lead, with its maths delimiters kept so that KaTeX renders them on the card
    const lead = document.createElement("div"); lead.innerHTML = p ? p.lead : "";
    const blurb = p ? lead.textContent.replace(/\s+/g, " ").trim().split(/(?<=\.)\s/)[0] : "Not written yet.";
    const nv = p ? p.steps.filter(s => s.status === "verified").length : 0;
    const vstat = !p ? "" : nv === p.steps.length && nv > 0 ? `<span class="vstat ok" title="Every step's maths independently re-derived">✓ verified</span>`
      : `<span class="vstat" title="Steps whose maths has been independently re-derived">${nv}/${p.steps.length} verified</span>`;
    return `<div class="pcard${p ? "" : " todo"}" style="--pc:var(--p${id})">
      <h3><span class="pnum">${esc(id)}</span><a href="#/p/${esc(id)}">${esc(title)}</a><span class="psecx">${esc(sec)}</span>${vstat}</h3>
      <p>${esc(blurb)}</p>
      <div class="chips">${steps.map(s => `<a class="chip" href="#/p/${esc(id)}/${esc(s.id)}"><b>${esc(s.id)}</b> ${esc(s.short)}</a>`).join("")}</div></div>`;
  }).join("");
  const future = (H.future || []).map(f => `<div class="fcard${f.href ? " built" : ""}"><h3>${f.href ? `<a href="${esc(f.href)}">${esc(f.title)}</a>` : esc(f.title)} <span class="st">${esc(f.status || "idea")}</span></h3><p>${f.desc}</p>${f.why ? `<p class="why">${f.why}</p>` : ""}${f.href ? `<p><a class="btn small" href="${esc(f.href)}">Open it →</a></p>` : ""}</div>`).join("");
  const probs = S.problems.length ? `<div class="banner"><b>${S.problems.length} content problem(s):</b> ${S.problems.slice(0, 6).map(p => esc(p.src + ": " + p.msg)).join(" · ")}</div>` : "";
  // order: what it is → play with it → how it hangs together → read it → look things up
  return `${probs}<section class="hero"><h1>${esc(H.title || "Mean-Flow Acoustic Tomography")}</h1>
      <div class="cta"><a class="btn primary" href="#/p/0">Start reading: the big picture →</a>
        <a class="btn" href="#lmap-h" data-jump="lmap-h">See the logic map ↓</a></div>
      <div class="lead">${H.lead || ""}</div></section>
    ${MF.playground ? `<section class="home-play" aria-label="2D tomography playground">
      <h2 class="grp">▶ Play with it <a class="more" href="#/play">full playground →</a></h2><p class="sub">${H.playnote || ""}</p>
      <div class="play" id="homeplay"></div></section>` : ""}
    <h2 class="grp" id="lmap-h">🗺️ The scheme at a glance</h2><p class="sub">${H.mapnote || ""}</p>
    <div class="lmap" id="lmap"></div>
    <h2 class="grp">📚 Learn it step by step</h2><p class="sub">Each part is one page: a roadmap of its steps on top, then one card per step. Equation numbers match the PDF.</p>
    <div class="plist">${cards}</div>
    <h2 class="grp">⚡ Look things up</h2><div class="tiles">${tiles}</div>
    <h2 class="grp">🧪 Future design ideas</h2><p class="sub">${H.futurenote || ""}</p><div class="future">${future}</div>`;
}
// Sidebar: the whole site as one outline. The open section shows its steps (or the playground's experiments).
function sideHTML() {
  const exps = MF.playground ? MF.playground.experiments() : [];
  const part = (p) => `<a class="sd-item" data-nav="p${esc(p.id)}" href="#/p/${esc(p.id)}" style="--pc:var(--p${esc(p.id)})" title="${esc(p.title)}"><span class="sd-n">${esc(p.id)}</span><span class="sd-t">${esc(p.short || p.title)}</span></a>
    <div class="sd-sub" data-sub="p${esc(p.id)}" style="--pc:var(--p${esc(p.id)})">${p.steps.map(s => `<a href="#/p/${esc(p.id)}/${esc(s.id)}" data-id="${esc(s.id)}"><b>${esc(s.id)}</b> ${esc(s.short || s.title)}</a>`).join("")}</div>`;
  return `<a class="sd-item" data-nav="home" href="#/"><span class="sd-ic">⌂</span><span class="sd-t">Overview</span></a>
    ${MF.playground ? `<a class="sd-item" data-nav="play" href="#/play"><span class="sd-ic">▶</span><span class="sd-t">2D playground</span></a>
    <div class="sd-sub" data-sub="play">${exps.map(e => `<a href="#/play/${esc(e.id)}" data-id="${esc(e.id)}"><b>${esc(e.id.slice(1))}</b> ${esc(e.short)}</a>`).join("")}</div>` : ""}
    <div class="sd-h">Learn the scheme</div>${S.parts.map(part).join("")}
    <div class="sd-h">Look up</div>${S.refs.map(r => `<a class="sd-item" data-nav="r-${esc(r.id)}" href="#/r/${esc(r.id)}"><span class="sd-ic">${esc(r.icon || "≡")}</span><span class="sd-t">${esc(r.title)}</span></a>`).join("")}`;
}
MF.render = { stepHTML, partHTML, refHTML, homeHTML, roadmapHTML };

/* =========================================================================
   6) Page logic — typeset, demos, scrolling
   ========================================================================= */
const KATEX_OPT = {
  delimiters: [{ left: "\\[", right: "\\]", display: true }, { left: "\\(", right: "\\)", display: false }],
  throwOnError: false, errorColor: "#dc2626", strict: "ignore", trust: false,
  ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "option", "svg"]
};
MF.typeset = function (root) {
  if (!window.renderMathInElement || !root) return;
  try { window.renderMathInElement(root, KATEX_OPT); } catch (e) { console.error("KaTeX:", e); }
};
function mountDemos(root) {
  root.querySelectorAll(".demo[data-demo]").forEach(el => {
    const name = el.dataset.demo, fn = DEMOS[name];
    if (!fn) { el.innerHTML = `<div class="demo-missing">Live demo “${esc(name)}” is not available yet.</div>`; return; }
    try { fn(el); } catch (e) {
      console.error("demo " + name, e);
      el.innerHTML = `<div class="demo-missing">Live demo “${esc(name)}” failed to start: ${esc(e.message)}</div>`;
    }
  });
}
MF.mountDemos = mountDemos;
let app = null, current = null, pendingEq = null;
function setTitle(t) { document.title = t ? `${plain(t)} — MFAT` : "MFAT · Mean-Flow Acoustic Tomography"; }
function crumbs(items) {
  return `<nav class="crumbs"><a href="#/">Home</a>${items.map(([label, href]) => ` <span class="sep">›</span> ${href ? `<a href="${href}">${esc(label)}</a>` : `<span>${esc(label)}</span>`}`).join("")}</nav>`;
}
function leave() {                          // the playground (full page or home strip) keeps listeners and timers
  if (MF.playground) MF.playground.unmount();
}
// sidebar: highlight where we are, open that section's list, mark the step or experiment
function markNav(key, sub) {
  const side = document.getElementById("side");
  if (!side) return;
  side.querySelectorAll(".sd-item.on, .sd-sub a.on").forEach(a => a.classList.remove("on"));
  side.querySelectorAll(".sd-sub").forEach(d => d.classList.toggle("open", d.dataset.sub === key));
  const it = side.querySelector(`.sd-item[data-nav="${key}"]`);
  if (!it) return;
  it.classList.add("on");
  const a = sub && side.querySelector(`.sd-sub[data-sub="${key}"] a[data-id="${CSS.escape(sub)}"]`);
  if (a) a.classList.add("on");
  const r = it.getBoundingClientRect(), s = side.getBoundingClientRect();
  if (r.top < s.top || r.bottom > s.bottom) side.scrollTop += r.top - s.top - 60;
}
function markStep(sid) {                    // current step in the sidebar list and in the right rail of a part page
  const side = document.getElementById("side");
  [side && side.querySelector(".sd-sub.open"), app.querySelector(".prail")].forEach(box => {
    if (!box) return;
    box.querySelectorAll("a.on").forEach(a => a.classList.remove("on"));
    const a = sid && box.querySelector(`a[data-id="${CSS.escape(sid)}"]`);
    if (a) a.classList.add("on");
  });
}
let spyRaf = 0;
function spy() {                            // on a part page: the step under the header is the current one
  spyRaf = 0;
  if (!current || current.kind !== "part") return;
  let cur = null;
  // a step jumped to lands about 150 px below the top (sticky header plus scroll margins), so look a little lower;
  // on very wide screens the stylesheet enlarges every length (root font size above 100 px), this one included
  const lim = 220 * Math.max(1, (parseFloat(getComputedStyle(document.documentElement).fontSize) || 100) / 100);
  app.querySelectorAll(".step").forEach(s => { if (s.getBoundingClientRect().top < lim) cur = s.dataset.step; });
  if (cur !== current.step) { current.step = cur; markStep(cur); }
}
function showPlay(exp) {
  if (current && current.kind === "play") { MF.playground.load(exp); markNav("play", exp || MF.playground.currentExp()); window.scrollTo(0, 0); return; }
  leave();
  current = { kind: "play" };
  app.innerHTML = crumbs([["2D playground"]]) + `<div class="play" id="play"></div>`;
  MF.playground.mount(document.getElementById("play"), exp);
  MF.typeset(app);
  markNav("play", MF.playground.currentExp());
  setTitle("2D tomography playground");
  window.scrollTo(0, 0);
}
function showHome() {
  leave();
  current = { kind: "home" };
  app.innerHTML = homeHTML();
  const hp = document.getElementById("homeplay");
  if (hp && MF.playground) MF.playground.mount(hp, MF.home && MF.home.playexp, { compact: true });
  const lm = document.getElementById("lmap");
  if (MF.logicmap && MF.home && MF.home.pipeline) MF.logicmap(lm, MF.home);
  MF.typeset(app);
  if (lm && lm._redraw) lm._redraw();
  markNav("home");
  setTitle("");
  window.scrollTo(0, 0);
}
function showPart(p) {
  leave();
  current = { kind: "part", id: p.id };
  app.innerHTML = crumbs([[`Part ${p.id} · ${p.short || p.title}`]]) + partHTML(p);
  MF.typeset(app); mountDemos(app);
  markNav("p" + p.id);
  setTitle(`${p.id} · ${p.title}`);
  window.scrollTo(0, 0);
}
function showRef(r) {
  leave();
  current = { kind: "ref", id: r.id };
  app.innerHTML = crumbs([["Reference"], [r.title]]) + refHTML(r);
  MF.typeset(app); mountDemos(app);
  markNav("r-" + r.id);
  setTitle(r.title);
  window.scrollTo(0, 0);
}
function flash(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), 2300); }
function focusStep(sid) {
  app.querySelectorAll(".rmn a.on").forEach(a => a.classList.remove("on"));
  if (!sid) return;
  const el = document.getElementById("s-" + sid);
  if (!el) return;
  const rm = app.querySelector(`.rmn a[data-step="${CSS.escape(sid)}"]`); if (rm) rm.classList.add("on");
  let target = el;
  if (pendingEq) {
    const tag = Array.from(el.querySelectorAll(".katex .tag")).find(t => t.textContent.replace(/\s/g, "") === `(${pendingEq})`);
    const disp = tag && tag.closest(".katex-display");
    if (disp) {
      const d = disp.closest("details"); if (d) d.open = true;
      target = disp; flash(disp, "eqflash");
    }
    pendingEq = null;
  }
  if (target === el) { el.scrollIntoView({ block: "start" }); flash(el, "flash"); }
  else target.scrollIntoView({ block: "center" });
}
function focusEntry(eid) {
  if (!eid) return;
  const el = document.getElementById("e-" + eid);
  if (el) { if (el.tagName === "DETAILS") el.open = true; el.scrollIntoView({ block: "start" }); flash(el, "flash"); }
}
function route() {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
  const seg = h.split("/").filter(Boolean);
  if (seg[0] === "eq" && S.eqIndex.has(seg[1])) {
    const sid = S.eqIndex.get(seg[1]);
    if (S.stepById.has(sid)) { pendingEq = seg[1]; location.replace(`#/p/${partOf(sid)}/${sid}`); return; }
  }
  if (seg[0] === "p" && S.partById.has(seg[1])) {
    const p = S.partById.get(seg[1]);
    if (!(current && current.kind === "part" && current.id === p.id)) showPart(p);
    focusStep(seg[2]);
    current.step = seg[2] || null; markStep(current.step);
    return;
  }
  if (seg[0] === "r" && S.refById.has(seg[1])) {
    const r = S.refById.get(seg[1]);
    if (!(current && current.kind === "ref" && current.id === r.id)) showRef(r);
    focusEntry(seg[2]);
    return;
  }
  if (seg[0] === "play" && MF.playground) { showPlay(seg[1]); return; }
  showHome();
}
function onAppClick(e) {
  const act = e.target.closest('[data-act="expand"], [data-act="collapse"]');   // other data-act buttons belong to the playground
  if (act) {
    const open = act.dataset.act === "expand";
    app.querySelectorAll("details.x").forEach(d => { d.open = open; });
    return;
  }
  const jump = e.target.closest("[data-jump]");
  if (jump) {
    e.preventDefault();
    const t = document.getElementById(jump.dataset.jump);
    if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  // re-clicking the link of the step you are on should still scroll there
  const a = e.target.closest('a[href^="#/"]');
  if (a && a.getAttribute("href") === location.hash) { e.preventDefault(); route(); }
}

/* =========================================================================
   7) Theme toggle and search
   ========================================================================= */
function initTheme() {
  const btn = document.getElementById("themebtn"); if (!btn) return;
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const cur = () => document.documentElement.getAttribute("data-theme") || (mq.matches ? "dark" : "light");
  const paint = () => { const d = cur() === "dark"; btn.textContent = d ? "☀" : "☾"; btn.title = d ? "Switch to light mode" : "Switch to dark mode"; };
  btn.addEventListener("click", () => {
    const next = cur() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("mfat-theme", next); } catch (e) { /* storage unavailable */ }
    paint(); document.dispatchEvent(new CustomEvent("mfat:theme"));
  });
  if (mq.addEventListener) mq.addEventListener("change", () => { paint(); document.dispatchEvent(new CustomEvent("mfat:theme")); });
  paint();
}
function initSearch() {
  const input = document.getElementById("search"), box = document.getElementById("results");
  if (!input || !box) return;
  const items = [];
  S.parts.forEach(p => {
    items.push({ label: `Part ${p.id} · ${plain(p.title)}`, tag: "Part", href: `#/p/${p.id}`, text: `${p.title} ${p.short} ${plain(p.lead)}` });
    p.steps.forEach(s => items.push({
      label: `${s.id} ${plain(s.title)}`, tag: `Part ${p.id} · ${p.short || p.title}`, href: `#/p/${p.id}/${s.id}`,
      text: `${s.id} ${s.title} ${s.short} ${plain(s.does)} ${s.backgrounds.map(b => b.title).join(" ")} ${s.eqs.map(n => `(${n})`).join(" ")}`
    }));
  });
  S.refs.forEach(r => {
    items.push({ label: r.title, tag: "Reference", href: `#/r/${r.id}`, text: r.title });
    r.groups.forEach(g => g.items.forEach(it => {
      if (it.kind === "entry") items.push({ label: plain(it.title), tag: r.title, href: `#/r/${r.id}/${it.id}`, text: `${it.title} ${plain(it.oneline)}` });
    }));
  });
  S.eqIndex.forEach((sid, n) => items.push({ label: `Equation (${n})`, tag: `in step ${sid}`, href: `#/eq/${n}`, text: `(${n}) eq ${n} equation ${n}` }));
  if (MF.playground) {
    items.push({ label: "2D tomography playground", tag: "Interactive", href: "#/play", text: "playground simulation inversion interactive 2d synthetic data rays" });
    MF.playground.experiments().forEach(e => items.push({ label: e.title, tag: "2D playground · experiment", href: `#/play/${e.id}`, text: `${e.title} ${plain(e.html)} playground experiment` }));
  }
  items.forEach(it => { it.lc = it.text.toLowerCase(); it.ll = it.label.toLowerCase(); });
  let hits = [], active = -1;
  const close = () => { box.classList.remove("show"); active = -1; };
  function run() {
    const q = input.value.trim().toLowerCase();
    if (!q) { close(); return; }
    const words = q.split(/\s+/);
    hits = items.filter(it => words.every(w => it.lc.includes(w) || it.ll.includes(w)))
      .sort((a, b) => (b.ll.includes(q) - a.ll.includes(q))).slice(0, 14);
    active = -1;
    box.innerHTML = hits.length ? hits.map((it, i) => `<a href="${it.href}" data-i="${i}"><span class="tag">${esc(it.tag)}</span>${esc(it.label)}</a>`).join("")
      : `<a><span class="tag">No match</span>Try another word (e.g. eikonal, Fresnel, (23))</a>`;
    box.classList.add("show");
  }
  input.addEventListener("input", run);
  input.addEventListener("keydown", e => {
    if (e.key === "Escape") { close(); input.blur(); return; }
    if (!box.classList.contains("show") || !hits.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); active = Math.min(hits.length - 1, active + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); active = Math.max(0, active - 1); }
    else if (e.key === "Enter") { e.preventDefault(); const it = hits[Math.max(0, active)]; location.hash = it.href; input.value = ""; close(); input.blur(); return; }
    else return;
    box.querySelectorAll("a").forEach((a, i) => a.classList.toggle("active", i === active));
  });
  box.addEventListener("click", () => { input.value = ""; close(); });
  document.addEventListener("click", e => { if (!e.target.closest(".search")) close(); });
  document.addEventListener("keydown", e => {
    if (e.key === "/" && document.activeElement !== input && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
  });
}

/* =========================================================================
   8) Start
   ========================================================================= */
function initNav() {
  const side = document.getElementById("side"), btn = document.getElementById("navbtn"), back = document.getElementById("sideback");
  if (!side) return;
  side.innerHTML = sideHTML();
  // below 1180 px the sidebar is a drawer behind the ☰ button
  const set = (open) => { document.body.classList.toggle("nav-open", open); if (btn) btn.setAttribute("aria-expanded", String(open)); };
  if (btn) btn.addEventListener("click", () => set(!document.body.classList.contains("nav-open")));
  if (back) back.addEventListener("click", () => set(false));
  side.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  window.addEventListener("scroll", () => { if (!spyRaf) spyRaf = requestAnimationFrame(spy); }, { passive: true });
}
MF.start = function () {
  app = document.getElementById("app");
  build();
  if (S.problems.length) console.warn("MFAT content problems:", S.problems);
  initTheme(); initSearch(); initNav();
  window.addEventListener("hashchange", route);
  app.addEventListener("click", onAppClick);
  route();
};

/* =========================================================================
   9) Self-check (used by tools/check.html; not part of normal page use)
   ========================================================================= */
MF.check = function (opts) {
  opts = opts || {};
  build();
  const R = { problems: S.problems.slice(), katex: [], unknown: [], links: [], leftovers: [], missing: [], warnings: [], demos: [], stats: {} };
  const host = document.createElement("div"); host.id = "checkhost"; document.body.appendChild(host);
  const m = MF.manifest || { parts: [], refs: [], toolbox: [] };
  const planned = new Set(); m.parts.forEach(p => p.steps.forEach(s => planned.add(s.id)));
  const tools = new Set((m.toolbox || []).map(t => t.id));
  S.entryById.forEach((v, k) => { if (k.startsWith("toolbox/")) tools.add(k.slice(8)); });
  const refsOk = new Set(m.refs.map(r => r.id)); S.refs.forEach(r => refsOk.add(r.id));
  function resolves(href) {
    const seg = href.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (!seg.length) return true;
    if (seg[0] === "p") return (S.partById.has(seg[1]) || m.parts.some(p => p.id === seg[1])) && (!seg[2] || S.stepById.has(seg[2]) || planned.has(seg[2]));
    if (seg[0] === "eq") { const n = Number(seg[1]); return Number.isInteger(n) && n >= 1 && n <= 54; }
    if (seg[0] === "play") return !!RAW.pages.play && (!seg[1] || RAW.pages.play.html.includes(`data-exp="${seg[1]}"`));
    if (seg[0] === "r") {
      if (!refsOk.has(seg[1])) return false;
      if (!seg[2]) return true;
      if (seg[1] === "toolbox") return tools.has(seg[2]);
      return S.entryById.has(seg[1] + "/" + seg[2]) || !!host.querySelector("#e-" + CSS.escape(seg[2]));
    }
    return false;
  }
  function where(el, base) {
    const s = el.closest(".step"), e = el.closest(".entry,.block");
    return base + (s ? " › step " + s.dataset.step : "") + (e && e.id ? " › " + e.id.slice(2) : "");
  }
  function inspect(base) {
    host.querySelectorAll("*").forEach(e => {
      if (e instanceof HTMLUnknownElement) R.unknown.push({ where: where(e, base), tag: e.tagName.toLowerCase(), context: (e.parentElement ? e.parentElement.textContent : "").slice(0, 140) });
    });
    host.querySelectorAll('a[href^="#"]').forEach(a => {
      const href = a.getAttribute("href");
      if (!resolves(href)) R.links.push({ where: where(a, base), href, text: a.textContent.slice(0, 60) });
    });
    MF.typeset(host);
    formulas += host.querySelectorAll(".katex").length;
    host.querySelectorAll(".katex-error").forEach(e => R.katex.push({ where: where(e, base), msg: e.getAttribute("title") || "", src: e.textContent.slice(0, 200) }));
    const tw = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
    let n; while ((n = tw.nextNode())) {
      if (n.parentElement.closest(".katex,svg,code,pre")) continue;
      if (/\\[()[\]]/.test(n.nodeValue)) R.leftovers.push({ where: where(n.parentElement, base), text: n.nodeValue.trim().slice(0, 140) });
    }
  }
  let formulas = 0;
  const words = (html) => plain(html).split(/\s+/).filter(Boolean).length;
  S.parts.forEach(p => {
    host.innerHTML = partHTML(p); inspect("part " + p.id);
    if (opts.demos) {
      host.querySelectorAll(".demo[data-demo]").forEach(el => {
        const fn = DEMOS[el.dataset.demo];
        if (!fn) { R.demos.push({ demo: el.dataset.demo, ok: false, msg: "not registered (file not loaded?)" }); return; }
        try { fn(el); R.demos.push({ demo: el.dataset.demo, ok: true, msg: "mounted" }); } catch (e) { R.demos.push({ demo: el.dataset.demo, ok: false, msg: e.message }); }
      });
    }
    p.steps.forEach(st => {
      const w = (msg) => R.warnings.push(`step ${st.id}: ${msg}`);
      if (!st.title) R.problems.push({ src: st.src, msg: `step ${st.id}: missing title` });
      if (!st.does) R.problems.push({ src: st.src, msg: `step ${st.id}: missing <does>` });
      if (st.eqs.length && !st.derive) R.problems.push({ src: st.src, msg: `step ${st.id}: has equations but no <derive>` });
      if (!st.short) w("missing short= (roadmap label)");
      else if (st.short.length > 16) w(`short= "${st.short}" is longer than 16 characters`);
      if (!st.passes && st !== p.steps[p.steps.length - 1]) w("missing passes= (roadmap arrow label)");
      if (st.passes && st.passes.length > 34) w(`passes= is long (${st.passes.length} chars)`);
      if (words(st.does) > 60) w(`<does> has ${words(st.does)} words (budget 45)`);
      if (words(st.connect) > 45) w(`<connect> has ${words(st.connect)} words (budget 35)`);
      if (words(st.watch) > 90) w(`<watch> has ${words(st.watch)} words (budget 70)`);
      st.eqs.forEach(n => { if (!new RegExp("\\\\tag\\{" + n + "\\}").test(st.key + st.derive)) w(`equation (${n}) claimed in eqs= but no \\tag{${n}} in <key>`); });
      if (planned.size && !planned.has(st.id)) w("step id is not in the manifest");
    });
  });
  S.refs.forEach(r => { host.innerHTML = refHTML(r); inspect("ref " + r.id); });
  Object.keys(RAW.pages).forEach(id => { host.innerHTML = RAW.pages[id].html; inspect("page " + id); });
  if (opts.demos && MF.playground && MF.playground.selfTest) {
    MF.playground.selfTest().forEach(t => R.demos.push({ demo: `playground ${t.exp}`, ok: t.ok, msg: t.msg }));
  }
  if (opts.demos) {
    const mounted = new Set(R.demos.map(d => d.demo));
    Object.keys(DEMOS).filter(n => !mounted.has(n)).forEach(n => {
      host.innerHTML = `<div class="demo" data-demo="${esc(n)}"></div>`;
      try { DEMOS[n](host.firstChild); R.demos.push({ demo: n, ok: true, msg: "mounted (standalone)" }); }
      catch (e) { R.demos.push({ demo: n, ok: false, msg: e.message }); }
    });
  }
  if (opts.all) {
    m.parts.forEach(p => p.steps.forEach(s => { if (!S.stepById.has(s.id)) R.missing.push("step " + s.id); }));
    (m.toolbox || []).forEach(t => { if (!S.entryById.has("toolbox/" + t.id)) R.missing.push("toolbox entry " + t.id); });
    m.refs.forEach(r => { if (!S.refById.has(r.id)) R.missing.push("reference page " + r.id); });
    for (let n = 1; n <= 54; n++) {
      const sid = S.eqIndex.get(String(n)), hit = sid && S.stepById.get(sid);
      if (!hit) R.missing.push(`equation (${n}) not claimed by any step`);
    }
  }
  R.stats = { parts: S.parts.length, steps: S.stepById.size, refs: S.refs.length, entries: S.entryById.size, formulas };
  host.remove();
  return R;
};
})();
