# Authoring guide — MFAT learning site

Binding rules for everyone who writes content for this site (people and agents).
Source of all maths: `../MFAT/Acoustic Tomography of a Mean 3D Flow — Physical and Mathematical Scheme.md`
(the "PDF"; equations (1)–(54)). Site outline: `content/manifest.js`. Model step: step 2.3 in `content/part2a.js`.

---

## 1. Reader and goal

- **Reader:** one student with a B.Sc. in mathematics and aerospace engineering. Strong in calculus, linear algebra,
  analysis (Taylor, gradients, implicit functions, Fourier series), basic fluid mechanics (Euler equations, Mach number,
  potential flow, boundary layers). **Limited knowledge of named theorems** from acoustics, signal processing,
  statistics and inverse problems.
- **What the reader needs most:** *what each piece of logic does and why the whole pipeline needs it.* Every step says
  what it does (`<does>`), what it hands on (`passes=`), where its result is used (`usedin=`).
- **Priority 1:** every step explained — no skipped algebra, every theorem named, stated and linked.
  **Priority 2:** as short as possible. Visible text is short; the full detail lives in the expandable blocks.
- **Language:** English. Plain, precise sentences. No filler ("It is easy to see", "Note that", "Interestingly").
- **Connect briefly** to things the reader knows (Analysis 1/2, fluid mechanics/aerodynamics, linear algebra):
  one line in `<connect>`, not a lecture.

## 2. Files

- One file per unit; a part file contains exactly **one** call:
  - `MFAT.addPart(String.raw` ... `);` — part header plus its steps, or
  - `MFAT.addSteps("4", String.raw` ... `);` — further steps of part 4 (second file of a split part).
- Reference files use `MFAT.addRef(String.raw` ... `);` — one call per reference page; a file may hold several
  such calls, and several files may add groups to the same ref id (the toolbox does this).
- The content between the backticks is HTML with the custom tags below, plus LaTeX.
  **Never put a backtick (`) or the sequence `${` inside the content.**
- Write only your own file(s). Do not edit `js/`, `css/`, `index.html` or other content files.
- **Work incrementally** (usage limits can stop an agent at any moment; only what is on disk survives):
  create the file early with its header and the first complete step, run the checker, then add one step at a
  time with Edit (insert before the closing `</part>` / closing backtick), running the checker after each step.
  Never draft several steps in your head before writing them down.

## 3. Part and step format

```html
MFAT.addPart(String.raw`
<part id="4" title="Linearized forward model" short="Forward model" sec="§4">
<lead>1–3 sentences: what this part establishes and why the pipeline needs it.</lead>
<context><p><b>Needs:</b> … (links) <b>Delivers:</b> … (links)</p></context>

<step id="4.1" short="Travel time" title="Travel times as chord integrals" eqs="21 22 23"
      passes="τ ↔ chord average" usedin="4.2 5.2 7.2">
  <does>…</does>
  <key>\[ … \tag{23} \]</key>
  <pdfnote>…</pdfnote>
  <fig caption="…"><svg …>…</svg></fig>
  <demo name="…"></demo>
  <connect>…</connect>
  <derive>…</derive>
  <background title="Fermat's principle" tool="fermat">…</background>
  <example title="…">…</example>
  <numbers>…</numbers>
  <watch>…</watch>
</step>
</part>`);
```

| Element / attribute | Required | Rendered | Content and budget |
|---|---|---|---|
| `id` | yes | badge | exactly as in `content/manifest.js` |
| `title` | yes | heading | as in the manifest (small wording improvements allowed) |
| `short` | yes | roadmap node | ≤ 16 characters |
| `eqs` | if the step owns PDF equations | "(21)–(23)" badge | numbers from the manifest, space-separated |
| `passes` | yes (not on the last step) | label on the roadmap arrow to the next step | ≤ 30 characters: what this step hands on |
| `usedin` | recommended | "Used in →" chips | step ids where the result is used later |
| `status` | set by the verifier only | hides the "draft" badge | `status="verified"` once the step's maths was independently re-derived and fixed (also on `<entry>` / `<block>` of reference pages) |
| `<does>` | yes | visible | ≤ 45 words: what the step does **and** why the pipeline needs it |
| `<key>` | if `eqs` | visible box | the PDF's equations of this step with `\tag{n}` — the canonical statement |
| `<pdfnote>` | when deviating | visible, marked "≠ PDF" | precisely what differs from the PDF and why (see §8) |
| `<fig caption>` | where geometry helps | visible | inline SVG (see §6) |
| `<demo name>` | only where the manifest lists it | live demo | empty element: `<demo name="sphere"></demo>` |
| `<connect>` | recommended | visible line with 🔗 | ≤ 35 words: link to a known topic |
| `<derive>` | if `eqs` | expandable | the complete derivation (see §4) |
| `<background title tool>` | 0–2 per step | expandable | the named theorem/tool used, ≤ 150 words; `tool=` = toolbox id → adds a link |
| `<example title>` | optional | expandable | a worked example with numbers |
| `<numbers>` | optional | expandable | typical magnitudes with units and where they come from |
| `<watch>` | optional | visible warning | ≤ 70 words, usually 1–3 bullets: real pitfalls only |

Rules: put nothing else directly inside `<step>`. Use `<p>`, `<ul>`, `<ol>`, `<b>`, `<i>`, `<table class="t">`
(wrap wide tables in `<div class="tw">`), `<h4>` for sub-headings inside a block. No `<h1>`/`<h2>`.
Steps without PDF equations (e.g. 0.x, 1.x, 6.3, 9.1, 9.3) have `eqs=""` and may omit `<key>` and `<derive>`.

## 4. Derivations — every substep

```html
<derive>
<p><b>Goal:</b> one sentence.</p>
<ol class="chain">
  <li><div class="m">\[ … \]</div><div class="why">What was done and why it is allowed.</div></li>
  …
</ol>
<p>Optional closing paragraph: what the result means.</p>
</derive>
```

- **One move per line**: insert X into Y, expand, cancel, Taylor-expand to first order, integrate, rearrange, …
- The `why` names the rule or theorem (with a toolbox link the first time), says what was inserted (with an
  equation link), and for every approximation states **what is dropped and its size** (e.g. "drops terms of order
  \(M^2\approx10^{-3}\)").
- Nothing "follows easily": if the PDF jumps, fill the gap. If a line would need more than ~3 sentences of
  explanation, split it into two lines.
- The `<div class="m">` holds one display formula (or a short `aligned` block). Prose goes into `why` or into `<p>`.

## 5. Mathematics and notation

- Inline maths `\( … \)`, display maths `\[ … \]`. **No `$…$`.**
- **Never write `<` or `>` directly in maths** — use `\lt` and `\gt`. (A `<` followed by a letter is read as an
  HTML tag and silently eats the rest of the text.) Write `&` freely inside `aligned` / `array`.
- Notation exactly as in the PDF, e.g. `\mathbf U`, `\mathbf x_i`, `\hat{\mathbf t}`, `\hat{\mathbf n}_{ij}`,
  `\mathbf p_{ij}`, `\langle q\rangle_{ij}`, `\overline{q}`, `\partial_e`, `U_\parallel`, `U_\perp`, `c_\perp`,
  `\varepsilon_{ij}`, `\delta c`, `c_0`, `\vartheta`, `\mathrm d s`, `\frac{\mathrm D}{\mathrm Dt}`, `\boldsymbol\Psi`,
  `\mathbf C_d`, `\mathbf C_m`, `\mathbf C_{\mathrm{post}}`, `\mathbf G`, `\mathbf m`, `\mathbf d`.
- **Equation numbers:** the PDF's numbered equations carry `\tag{n}` in the `<key>` of the step that owns them
  (manifest). Elsewhere refer to them as links: `<a href="#/eq/23">(23)</a>`. Never invent new numbers;
  auxiliary equations stay unnumbered. Part 0 shows equations without `\tag`.
- Units in roman: `5\ \mathrm{m/s}`, `0.17\ \mathrm{m}`. Numbers with units everywhere.
- KaTeX is used (not full LaTeX). Fine: `\mathbf \hat \tilde \bar \overline \underbrace \langle \rangle
  \operatorname \tfrac \dfrac aligned array pmatrix cases \xrightarrow \Longrightarrow \boldsymbol \mathrm
  \mathcal \text \tag \lt \gt \lesssim \gtrsim \approx \propto \parallel \perp`. Not available: `\mathbb{0}`.

## 6. Figures (inline SVG)

- `<fig caption="…"><svg viewBox="0 0 W H" role="img" aria-label="…">…</svg></fig>` with W ≈ 480–640, H ≈ 160–320.
- Colours only through the theme classes (no hex colours, no `fill="black"`):
  strokes `s-ink s-muted s-line s-accent s-wind s-sound s-ray s-normal s-warn` (they set `fill:none`),
  fills `f-ink f-muted f-accent f-wind f-sound f-ray f-normal f-panel f-panel2 f-soft f-wind-soft f-sound-soft
  f-ray-soft f-normal-soft`, modifiers `dash dot thin mid thick`, text `tx tx-m tx-s tx-b tx-i`.
  Meaning: **wind = green (`wind`)**, **fronts/sound = blue (`sound`)**, **rays/energy = orange (`ray`)**,
  **front normals = purple (`normal`)**, geometry = `ink`/`muted`.
- Arrowheads: `<marker>` inside the svg's own `<defs>`; ids must be unique on the page — prefix with the step,
  e.g. `id="m41-arrow"`; marker path uses a fill class (`class="f-ray"`).
- Labels are SVG `<text>` with Unicode (τ, n̂, t̂, ê, Û, ᵢ ⱼ, ₁ ₂, ⟨⟩, ∥, ⊥, ∂, ∇); no LaTeX inside SVG.
- Geometry must be **correct**: compute coordinates (consistent with the maths); state any exaggeration in the
  caption ("wind exaggerated, U/c = 0.4").
- Use a figure where geometry carries the idea (fronts, chords, angles, kernels, weights, arrays); not for algebra.

## 7. Links

- Step: `<a href="#/p/4/4.1">4.1</a>` · equation: `<a href="#/eq/23">(23)</a>` ·
  toolbox entry: `<a href="#/r/toolbox/fermat">Fermat's principle</a>` ·
  reference pages: `#/r/symbols`, `#/r/equations`, `#/r/assumptions`, `#/r/numbers`, `#/r/toolbox`, `#/r/open` ·
  part: `#/p/4`.
- Use only ids that exist in `content/manifest.js` (steps, toolbox ids, refs).

## 8. Correctness and deviations from the PDF

- **Re-derive everything yourself.** Do not copy a formula you have not checked. Recompute every number.
- If the PDF is **wrong, imprecise, or states something too weakly/strongly**, write the correct version and add a
  `<pdfnote>`: what the PDF says, what is correct, why (one short paragraph). Additions that merely fill a gap
  in the explanation need no pdfnote.
- Known items (handle them where they belong):
  - **4.1:** the PDF integrates along the straight chord without saying why that is allowed → explain with
    **Fermat's principle** (travel time is stationary under small path changes, so path bending changes τ only at
    second order).
  - **4.5 and 8.4 (pdfnote required):** "four (or more) non-coplanar arrival directions" is **not sufficient**.
    The system with rows \((1,\hat{\mathbf n}^{\mathsf T})\) is singular iff all tips \(\hat{\mathbf n}\) lie in one
    plane \(\mathbf a\cdot\hat{\mathbf n}=b\) — e.g. all directions on one cone (same elevation): then vertical wind
    and sound speed trade off (\(\delta c=-b\,s,\ \delta\mathbf U=s\,\mathbf a\)). Correct condition:
    \(\operatorname{rank}[\,1\ \ \hat{\mathbf n}^{\mathsf T}]=4\), i.e. the directions do not all lie on one circle
    of the unit sphere. Linear non-coplanarity only excludes great circles. (In 2D: ≥3 distinct directions suffice.)
  - **6.2:** a field that is both a gradient and divergence-free is a **potential flow** (harmonic potential) —
    exactly the kind of flow terrain produces to first approximation. Travel times only see its potential at the
    nodes, which is why the direction data are essential.
  - **6.1:** "mass conservation removes a third of the unknowns" refers to the **wind** unknowns (3 → 2 per cell).

## 9. Toolbox entries and reference pages

```html
MFAT.addRef(String.raw`
<ref id="toolbox" title="Toolbox" icon="∇">
<lead>…</lead>
<group title="Waves & acoustics">
  <entry id="fermat" title="Fermat's principle" usedin="4.1 8.1">
    <oneline>≤ 25 words: what it says.</oneline>
    <explain>≤ 180 words: statement, key formula, the idea of why it holds.</explain>
    <more title="Derivation">optional, expandable</more>
    <connect>optional, ≤ 35 words</connect>
    <watch>optional</watch>
  </entry>
</group>
</ref>`);
```

Free-form blocks (tables etc.): `<block id="…" title="…">HTML</block>` inside a `<group>`; `fold="1"` makes it collapsible.

## 10. The student's own notes (calibration)

The student worked through PDF §2.1–2.4 by hand. Reuse these as worked examples (in Part 2):
- shear flow \(\mathbf U=(U_1(x_3),0,0)\): \(\dot k_1=0\), \(\dot k_3=-k_1\,\partial U_1/\partial x_3\lt 0\) for
  positive shear → the wave vector tilts down: downwind sound is refracted towards the ground;
- the slowness example \(|\nabla T_i|=1/345\ \mathrm{s/m}\) (already in 2.3);
- the phase \(\phi_i\) as a counter of periods since arrival (already in 2.3).

Typical slips to address as generic `<watch>` items (never "your notes say"): \(\partial_t\to-i\omega\) (not \(+i\omega\))
for \(e^{i(\mathbf k\cdot\mathbf x-\omega t)}\); the plane wave is **one Fourier mode used as an ansatz**, not "the
Fourier transform"; in \(k_l\,\partial_m U_l\) the index \(l\) is summed (it is \(\partial_m(\mathbf U\cdot\mathbf k)\)
at fixed \(\mathbf k\)), not a "shear direction"; \(\hat{\mathbf n}\) is the front normal, not the energy direction.
The student also studied Hamiltonian mechanics (generalized coordinates/momenta, harmonic oscillator, pendulum) —
connect Hamilton's ray equations to that.

## 11. Check before you finish

From the `mfat_website` folder run

```
py tools/check.py content/<your-file>.js
```

It must end with `OK — no errors.` Fix every error; fix warnings where sensible. The check renders your file with
the real site code in a headless browser (KaTeX errors, broken links, stray tags, unbalanced delimiters, missing
fields). `py tools/check.py --all` checks the whole site.

## 12. Live demos (for demo authors)

File `js/demo_<name>.js`:

```js
/* Live demo "<name>": one-line purpose; equations it implements. */
(function () {
"use strict";
MFAT.demo("<name>", function (el) {
  el.innerHTML = `<div class="demo-head"><span class="live">LIVE</span> Title</div>
    <div class="demo-body"><div class="demo-stage"><svg viewBox="0 0 640 360">…</svg></div>
    <div class="demo-ctrl">…controls…<div class="demo-out">…readouts…</div></div></div>
    <div class="demo-note">One or two sentences; cite the equation numbers.</div>`;
  // wire controls; redraw on input
});
})();
```

- Plain JavaScript, no libraries, no globals, works offline from `file://`. Several instances may exist on one page
  — scope all ids/queries to `el`.
- Theme: prefer SVG with the figure classes (theme switches automatically). For `<canvas>`, read colours with
  `MFAT.css("--wind")` etc. and redraw on `document.addEventListener("mfat:theme", …)`.
- Controls: `<label><span class="row"><span>Wind speed</span><span class="val">12 m/s</span></span><input type="range" …></label>`,
  `<select>`, buttons `class="btn small"`. Readouts in `<div class="demo-out"><table>…</table></div>` with units
  (`MFAT.fmt(x, digits)`).
- The physics must implement the referenced equations exactly; say which in the note. Exaggerations (e.g. wind
  ×3) must be visible in the UI.
- Performance: a redraw ≤ 30 ms; heavy recomputation only when physical parameters change. Animations with
  `requestAnimationFrame`; stop when `!el.isConnected`. Pointer events for dragging (mouse + touch).
- Check: `py tools/check.py js/demo_<name>.js` mounts the demo headless and reports exceptions.

## 13. The 2D playground (`#/play`)

Three files, kept apart so that each can change alone:

| File | What it holds |
|---|---|
| `content/playground.js` | the text: `MFAT.addPage("play", String.raw…)` with `<section data-part="lead|how|limits">`, one `<section data-exp="build" …>` for the flow builder and one `<section data-exp="eN" data-title="…" data-short="…">` per guided experiment. Same rules as every content file (maths, links, no backticks); `check.py` renders it. |
| `js/play_ui.js` | the page: experiment scenes (`EXPS`, same ids as the text), node layouts (`LAYOUTS`), the control spec (`CTRL`), drawing, interaction. |
| `js/play_model.js` | the numerics only (no DOM): true fields, exact rays, linear kernels, B-spline inversion, posterior std, leave-pair-out. |

- **Every number an experiment text claims must come from running it.** In the browser console:
  `p = MFAT.playground.current(); p.loadExp("e3"); p.state().inv.ground = true; p.flush(null, 4)` returns χ²/N, the
  wind and c errors in the hull, the pair counts and, with fronts on, `fronts.between` / `fronts.recv` (the
  "Front offset" chip). Node ids restart at 1 in every experiment and seed the noise, so an experiment's default view
  is reproducible: measure there. Other noise draws differ, so write "about", and check how much a statistic scatters
  over draws before quoting it (e.g. χ²/N in e1 ranges from about 0.5 to 1.2).
- **Visual checks without a visible browser:** `tools/play_shot.html` mounts one experiment with a JSON settings patch
  (see the comment at its top); take the screenshot with headless Edge and look at it.
- Step pages link to experiments through `MFAT.manifest.play` (`"6.2": "e3"` adds a "Try it" chip to step 6.2).
- Numerics changes: run `py tools/play_test.py` (exact solutions, see the "How the numerics are checked" block);
  `py tools/check.py --all` also runs every experiment in every view off-screen.
- **The flow builder** is the experiment id `build` (`S.mode = "build"` in its scene). Its sidebar and chip badge is
  "✦" (`no` in `parseText()`); guided experiments show their number. Its building blocks are
  `S.truth.elems = [{type: "source"|"vortex"|"dipole"|"stag", x, z, q, beta}]` with one core radius `S.truth.core`;
  the palette (`TOOLS`), the per-type slider ranges (`ELEM`), the presets (`PRESETS`) and the missions (`MISSIONS`)
  are tables at the top of `js/play_ui.js`. A mission must be reached by hand before it is written down; note the
  layout in `WORKFLOW.md`.
- **Missions must not be reachable by a setting.** A mission with `std: true` counts only while the settings in
  `STD_KEYS` equal the builder's start (`stdState()`); otherwise the card shows a note with the button "Restore them"
  (`restoreStd()`). Give this flag to every mission whose goal is a score, and state in `ok` what the text states
  (the vortex mission checks the sense of rotation, that the vortex is the only block and, with `hullDepth()`, that
  it sits inside the hull). The missions compare the rounded score that the card shows. `selfTest()` holds, per
  mission, one scene that must pass and scenes that must not; add both for a new mission.
- **A score goal names what the player places, and is set from many noise draws.** The score of one scene scatters
  by 2 to 3 points between noise draws. A goal one or two points above the start is then reached by luck, and a
  layout that passes in the default draw can fail in most others. Put the ingredient into `ok` and into the mission
  text (missions 1 and 3: `c.low >= 2`, two drones less than `LOW_H` m above the ground). Then measure over 40 draws
  (`p.state().data.seed = s; p.flush(null, 3); p.missions()` for s = 1 … 40): the scene of the start must never
  pass, the layout of the hint in about nine of ten draws. Note the counts in `WORKFLOW.md`, section 8.
- **Staged update.** `schedule(lv, quick)` with the levels 0 draw, 1 solve, 2 model, 3 data, 4 true field. With
  `quick` (a block on the move, a block slider, a range input listed in `QUICK_KEYS`) only field 1 is recomputed
  (`truthOnly()`); field 2 and the score are marked as behind (`stale`, class `pl-lag`) and follow `SETTLE` ms after
  the last move, at pointer release, or before any other computation. While they are behind, every number of the
  last measurement is pale (score, detail line, chips), the Error view compares with the true field of that
  measurement (`G.meas`), and a running `autoGamma()` stops. Anything new that reads `G`, `M` or `sol` together with
  the true field must make the same choice: the last measurement, or wait. The catch-up runs from a timer that calls
  `runNow(4)`; do not make it wait for an animation frame, because a hidden or covered page gets almost none. In a
  script, `p.quick()` does what a dragged block does, `p.stale()` tells whether field 2 is behind, and
  `p.flush(null, 4)` always computes everything.
- **Ray cache.** `PM.synthesize(T, nodes, D, cache)` reuses the noise-free data of the node pairs that did not move.
  The key holds the data model, the step size and both positions; the UI clears the map when the true field changes
  (`truthSig`). A new setting that changes the rays belongs into the key or into `truthSig`. Section 15 of
  `tools/play_test.html` checks that the data are bit-identical with and without the cache.
- **Pair counts quoted in a text are guarded.** `QUOTED` in `selfTest()` (`js/play_ui.js`) holds the pair counts that
  the builder text and experiment 8 state. If you change a layout, the model or such a sentence, update both; the
  self-test in `check.py --all` fails otherwise.
- **Measuring and looking without a visible browser:** `tools/shot.py`. In Git Bash set `export MSYS_NO_PATHCONV=1`
  first, or routes starting with `#/` are rewritten.
  `py tools/shot.py out.png "#/play/build" --w 1920 --h 1000 --theme dark` takes a picture;
  `py tools/shot.py - "#/play/build" --run-file probe.js` runs the script (an async function body; `MFAT`, `document`
  are the page's) and prints what it returns. In a script: `const p = MFAT.playground.current();
  p.loadExp("build", true); p.addElem("vccw", 200, 90); p.addNodeAt("drone", 166, 35); const r = p.flush(null, 4);`
  gives `r.eU`, `r.vU`, `r.chi2`, `r.pairs`; `p.missions()` and `p.notes()` return the mission states and the
  lecture lines of the blocks. `p.addElem` and `p.addNodeAt` first run a pending full update, so that the item is
  placed on the terrain of the scene just loaded. After changing `p.state()` directly, call `p.sync()`, and
  `p.flush(null, 4)` before you add items to a terrain you changed that way.
- **Long edits on Windows:** a shell command longer than a few thousand characters is refused. Write the patch as a
  Python file and run it with `py`, instead of a long heredoc.
