# MFAT learning site — workflow & documentation

Interactive, offline learning site (open `index.html` by double-click) that explains the concept document
**"Acoustic Tomography of a Mean 3D Flow — Physical and Mathematical Scheme"** (23 Sep 2026, in `../MFAT/`)
step by step, for one reader: a maths + aerospace-engineering student who knows the mathematics but not all the
named theorems behind it.

---

## 1. Decisions (agreed with the user, 2026-10-31)

| Question | Decision |
|---|---|
| Overview at the top of the home page | **Layered logic map**: pipeline row (*what the system does*: emit → measure → average → quick look → linear inversion → front alignment → mean field) above a theory row (*why it works*: Parts 1–6). Connectors show which theory feeds which pipeline step. Every box opens its part; ★ marks where the student's own "expanding spheres must align" idea lives. |
| Part pages | **One scrolling page per part** with a step roadmap on top (numbered steps; arrows labelled with what each step hands on), then one card per step. Every step still has its own link (`#/p/4/4.1`). |
| Visualization | SVG figure wherever geometry carries the idea, plus **4 live demos**: drifting sphere (2.5), reciprocal pair (2.6), chord as sinc filter (4.7), morphing fronts & alignment (0.2, 8.4). The interactive 2D tomography playground is listed under **Future design ideas** at the bottom of the home page. |
| Scope | The concept document, fully explained, plus one page **"Open questions: drones & complex terrain"** (clearly marked as not part of the PDF). |
| Language & style | English. Priority 1: every substep explained (complete derivation chains, every theorem named and linked). Priority 2: as short as possible (visible text short, detail in expandable blocks). Brief connections to topics the reader knows. |
| Defaults | Same look as the Analysis 2 site (light/dark), KaTeX bundled offline, equation numbers identical to the PDF, **no progress checkmarks**, every deviation from the PDF marked "≠ PDF", the student's worked examples reused, every unit checked by an adversarial maths verifier. |

**Decisions of 2026-12-08** (the user's requests of that day; the table above still holds where it is not replaced here)

| Question | Decision |
|---|---|
| Screen use | **Full width.** The site outline is a fixed sidebar on the left, the content fills the rest of the window. Above 2600 px window width the whole interface scales up (root font size), so a very large screen shows the same layout larger instead of small text between empty margins. |
| Home page | Order: what it is → **play with it** → how it hangs together (logic map) → read it → look things up. The playground sits at the top of the home page in a compact version. |
| Playground default | The **flow builder**. Field 1 on top is the true wind: an atmospheric boundary-layer wind from the left, plus the building blocks of potential theory (source, sink, vortex, dipole, stagnation flow), each placed with "click the button, then click into the field". Field 2 below is the measured field; microphones and drones are placed there the same way. Terrain presets: Flat, Plateau step, Hill. |
| Guided experiments | The eight experiments stay as they are (two panels side by side) and are reached through the chips and the sidebar. Experiment 8 is the plateau – slope – plateau terrain the user asked for. |
| Game elements | A score (share of the wind's variation inside the hull that is recovered) and four missions that the page ticks off by itself. No points, no timers. |

## 2. Architecture

```
mfat_website/
  index.html            shell: header (search, theme), <main id="app">, script list
  css/style.css         all styles; theme tokens on :root (dark via prefers-color-scheme or [data-theme])
  js/core.js            registry → parser for the content tags → renderers → router → search/theme → self-check
  js/logicmap.js        the layered logic map on the home page (HTML boxes + SVG connector overlay)
  js/demo_*.js          live demos (sphere, reciprocal, chord, fronts), registered with MFAT.demo(name, mount)
  js/play_model.js      2D playground numerics (no DOM): true fields (terrain flows, wind profiles, potential-flow
                        building blocks with mirror images), exact rays, kernels, B-spline inversion, LOO
  js/play_ui.js         2D playground (#/play): the flow builder and the guided experiments in one component;
                        canvas panels, controls, score and missions, data table, self-test
  content/manifest.js   the outline: part/step ids, equation→step map, toolbox ids, demo placements, playground chips
  content/home.js       home page data: hero text, logic-map boxes and edges, tiles, future design ideas
  content/part*.js      Parts 0–9 (Parts 2, 4, 8 are split into a/b files)
  content/ref_*.js      reference pages: symbols, equation index, assumptions, numbers (ref_tables.js),
                        toolbox (ref_toolbox_a/b/c.js), open questions (ref_open.js)
  content/playground.js text of the 2D playground: lead, the builder, 8 guided experiments, how it works, limits
  tools/check.py        content checker (static rules + real render in headless Edge/Chrome)
  tools/check.html      the page check.py renders headless
  tools/play_test.py    numerical tests of the playground against exact solutions (renders tools/play_test.html)
  tools/play_ref.js     reference winds of the building blocks from an independent implementation (used by the tests)
  tools/shot.py         screenshot of any route at any window size and theme, or a scripted measurement on the page
                        (headless Edge/Chrome; shows the page inside tools/shot_frame.html)
  tools/play_shot.html  dev page: one experiment + a JSON settings patch, computed synchronously — for headless
                        screenshots (msedge --headless=new --screenshot=… "…/play_shot.html?exp=e7&theme=dark&patch=…")
  assets/katex/         KaTeX 0.16.11 (offline maths rendering)
  AUTHORING.md          binding format and style rules for content
```

- **Content = data, layout = code.** Content files contain HTML with custom tags (`<part>`, `<step>`, `<does>`,
  `<key>`, `<derive>`, `<background>`, `<watch>`, `<pdfnote>`, …) plus LaTeX, wrapped in `String.raw` template
  literals. `js/core.js` parses them with `DOMParser` and renders the cards — the layout can change without touching
  content.
- **Routing via URL hash:** `#/` home · `#/p/4` part · `#/p/4/4.1` step · `#/r/toolbox/fermat` reference entry ·
  `#/eq/23` jumps to the step that owns equation (23) and highlights it · `#/play` the 2D playground (it opens the
  flow builder, `#/play/build`), `#/play/e3` one of its guided experiments. Back/forward work; links are shareable.
- **Layout and units.** All lengths are in rem with 1 rem = 100 px (`.13rem` = 13 px); the rule is explained at the
  top of `css/style.css`. Above 2600 px the root size grows with the window. Canvases read the same factor
  (`uiScale()` in `js/play_ui.js`).
- **The playground has two modes in one component.** `S.mode = "guided"` (experiments e1–e8, panels side by side) or
  `"build"` (the builder: fields stacked, palettes, selection bars, score, missions, side column). The builder is the
  experiment id `build`: route `#/play/build`, the default of `#/play`, and the compact instance on the home page.
  The scene built on the home page is kept in memory and shown again on the full page (and back).
- **Step card:** `does` + key equations visible; then figure/demo, a 🔗 connection line, and expandable blocks
  (step-by-step derivation, background theorem, examples, numbers); ⚠ watch-outs; "≠ PDF" notes; "Used in →" chips.
- **Search:** header box or the `/` key — finds parts, steps, toolbox entries and equation numbers.
- **Theme:** follows the system; the ☾/☀ button overrides it (stored in the browser as `mfat-theme`).

## 3. Editing content

1. Read `AUTHORING.md` (format, budgets, maths conventions, figure classes, link formats).
2. Edit the relevant `content/*.js` file. Write files with an editor or Claude's Write/Edit tools —
   **not** with shell heredocs (Windows bash eats doubled backslashes).
3. Run `py tools/check.py content/<file>.js` (or `py tools/check.py --all`) — it must end with `OK — no errors.`
4. Reload the browser page (the site is a single-page app: hash navigation alone does not reload content).

Pitfalls the checker catches: a backtick or `${` inside content; `a<b` in maths (write `a \lt b`); unbalanced
`\( \)` / `\[ \]`; KaTeX errors; broken internal links; unknown tags; missing step fields.

## 4. How it was built

- **Phase 1 (main session):** shell, styles, renderer, logic map, home data, manifest, checker, authoring guide and
  a model step (2.3, eikonal) to set tone and density. Verified in the browser and with deliberately broken input.
- **Phase 2 (workflow `mfat-site-content`):** 22 units — 13 part files, 3 toolbox files, the reference tables, the
  open-questions page, 4 demos. Each unit: one author agent → one adversarial verifier that re-derives every formula,
  recomputes every number and fixes in place → finally one integrator for cross-file consistency and `check.py --all`.
- **Phase 3 (main session):** full-site check, browser QA of every page in light and dark mode and at phone width,
  demo tests.

**Lesson (cost):** the first run started all 22 author agents at once at maximum reasoning effort. All of them hit
the session usage limit after ~21 minutes (≈2.1 M tokens) **before a single file was written**. The second run
therefore (a) drafts with at most 5 agents at a time (Sonnet, effort high) and verifies with at most 4 (Opus, effort
high), (b) makes every agent write step by step so that work on disk survives an interruption, (c) drafts everything
first and verifies afterwards, and (d) marks every step "draft" until a verifier sets `status="verified"`.
To resume after an interruption: re-run the workflow script with `args = { skipDraft: [...], skipVerify: [...] }`
listing the units already finished (the verifier also skips steps that already carry `status="verified"`).

**Outcome (4 workflow runs, 2026-10-31 → 2026-11-01):** 10 parts / 51 steps, 6 reference pages (31 toolbox entries,
12 open questions, symbols, equation index, assumptions, numbers), 4 live demos, 45 figures, 7939 formulas — every
step and entry carries `status="verified"`; `py tools/check.py --all` → OK. The verifiers logged 292 findings and fixed
them in place: **35 real maths errors in the drafts** (e.g. reversed Levi-Civita sign, wrong sign of ∂_z c, a missing
crosswind term in the second-order travel time, correlated array time differences treated as independent, a
prior-weight rule that would always choose "no prior", wrong root rule in the 3D fast-marching update), 139 imprecise
statements, 20 missing steps, 27 pedagogy and 47 format issues, plus **24 issues in the PDF itself** (section 6).
Browser QA: all 5 demo instances driven over every control range (no NaN, no exceptions), no console errors, no
horizontal page overflow at 640 px, all 45 figures theme-aware.

## 5. Change log

- **2026-10-31 — Site created.** Design agreed with the user (section 1); shell, renderer, logic map, checker,
  authoring guide and model step 2.3 built and tested.
- **2026-10-31 → 11-01 — Content.** Run 1 died at the usage limit with no output; runs 2–4 drafted (Sonnet) and
  verified (Opus) all units with throttled concurrency and incremental writes (lesson in section 4).
- **2026-11-01 — QA.** Full-site check OK; demos, console, overflow and theme checks passed (see outcome above).
- **2026-11-02 — 2D tomography playground (`#/play`).** Built in the main session, no agents. A vertical x–z slice
  (400 m × 200 m, flat or hill): divergence-free true fields from a stream function, exact two-point rays (Hamilton's
  equations (9), RK4 + secant shooting) or the linear kernels (24), (25), (27), (31) as data, noise ∝ 1/√L (39), and
  the inversion of Part 7 (ψ and δc on cubic B-splines, roughness prior whose null space is the linear field (47),
  Cholesky, posterior std (46), leave-pair-out γ via the Woodbury identity). Six guided experiments; every number in
  their text was measured in the running page. `py tools/play_test.py`: 35 checks against exact solutions pass (rays
  vs (12)/(14) to 1e-15 s, kernels vs (33) to machine precision, ghost invisible to 1e-14, LOO = refit to 1e-14).
  `check.py --all` also runs all experiments in all views (180 renders in light and dark: no errors). Linked from the
  hero, the future-ideas card ("built") and "Try it" chips on 13 steps (`MFAT.manifest.play`).
- **2026-11-02 — Fronts in the playground (experiment e7).** The expanding spheres of the student's original idea,
  drawn: ray fans (240 rays, Hamilton's equations (9); in the reconstructed field with analytic B-spline derivatives)
  for one node (isochrones every 0.1 s) or all nodes at one time with a ▶ animation. Truth panel: true fronts and the
  uniform-field spheres (12); right panel: reconstructed fronts over the true ones. Front deviations from the sphere are
  magnified (×1/10/30/100) because the real morphing is tiny (≤ 1.4 m in several hundred metres in e7). A "Front offset"
  chip gives the RMS radial distance between reconstructed and true fronts, separately at the receivers. Fans are traced
  by a background job (cached per field version and node), so dragging stays fluid. New tests: fans against the exact
  drifting sphere (10)/(12) and the linear-c(z) travel time (both ~1e-12), analytic vs finite-difference ray equations,
  the offset metric (exact) — 43 checks in total. **Review:** an ultracode workflow ran four independent read-only
  reviewers (physics, UI, text claims, whole model). They re-derived Hamilton's equations and the B-spline bookkeeping,
  confirmed the ghost's front shift φ(x)/c₀ numerically to ~2 %, re-measured every claim of e1–e7, and found 11 minor
  issues, all fixed: the offset metric matched points only against the neighbouring rays (now searches outward; in a
  fine checkerboard it had been 24 % too low), the play animation kept running after switching experiments and jumped
  after a hidden tab, three text numbers and two wordings. Node ids now restart per experiment, so every experiment
  opens with the same noise draw and its numbers are reproducible.
- **2026-12-08 — Full-width layout, playground on the home page, plateau step (experiment e8).** The page now uses
  the whole window: sidebar outline plus full-width main column, rem units with a root size that grows on screens
  wider than 2600 px. The home page got the playground strip under the hero. New terrain: plateau – slope – plateau,
  an exact potential flow (uniform wind plus a uniform sheet of sources along the base of the slope; the ground is
  the dividing streamline, flat upstream, approaching the upper level like 1/x). New tool `tools/shot.py`:
  screenshots of any route at any window size and theme in headless Edge, and scripted measurements
  (`py tools/shot.py - ROUTE --run-file probe.js` prints what the script returns).
- **2026-12-08 — Flow builder (`#/play/build`, the new default of the playground and of the home page).**
  *Model* (`makeTruth` in `js/play_model.js`): each terrain flow is a conformal map `F_t(Z) = φ_t + iη` of the air
  onto the upper half plane (flat `Z`; hill `Z + Ha/(Z − (x_c − ia))`; step `Z + (s/π)[(Z−x₁)ln(Z−x₁) − (Z−x₂)ln(Z−x₂)] − iH`).
  A building block at `Z_k` lives at `W_k = F_t(Z_k)` with a mirror image at the conjugate point, so no block blows
  through the ground on any terrain. Blocks follow the lecture's table of singularities (`z = x + iy` there):
  source/sink `(Q/2π) ln z`, vortex `−i(Γ/2π) ln z` (Γ > 0 counter-clockwise), dipole `−(μ/2π)e^{iβ}/z` (β = 0: the
  table's x-dipole; β = 180°: against the wind, the cylinder), stagnation flow `(a/2) z²` centred on the ground. Every
  singularity has a Gaussian core, `1/r² → (1 − e^{−r²/a²})/r²`. The boundary-layer profile `u ∝ ((η+2)/102)^α` is not
  a potential flow; the blocks are added to it kinematically.
  *Interface* (`js/play_ui.js`): palette buttons arm a tool, the next click in the matching field places the item and
  keeps dragging it; selection bar under each field (strength, dipole axis, Remove, and a line that ties the block to
  the lecture: stagnation point of the half-body, cylinder radius); presets change only the terrain; one-step undo;
  keyboard placement; limits of 8 blocks and 10 nodes; streamlines in both fields.
  *Checks:* an independent reviewer agent re-implemented the block physics in complex arithmetic (Python/numpy); the
  page's wind agrees with it to 5·10⁻¹⁴ m/s at 330 points on the three terrains (`tools/play_ref.js`, section 14 of
  `tools/play_test.html`). Two of its findings changed the model: near the foot of the step `F_t' → 0`, and a core
  radius `a|F_t'|` let the added wind of a block grow to several times its flat-ground value (now the core radius in
  the map plane is at least 0.75 a; worst case 1.3 times flat ground); and the step's logarithms had their branch cut
  under the lower plateau (now continued through it). `py tools/play_test.py`: 67 checks. The self-test in
  `check.py --all` also compares the pair counts that the texts quote (builder 18/0/3, e8 22/6/0). A second reviewer
  criticised the planned interface before it was built (12 findings: no double-click actions, selection bar at the
  field, score defined for every state, presets keep the blocks, and so on); all were adopted.
  *Experiment 8* moved two masts (x = 95, 165, 280 instead of 100, 170, 250): one mast pair had been hidden by only
  6 cm of ground, which made the count fragile. Now the crest hides masts 4 and 5 from masts 1 to 3 by at least 1.5 m.
  Its text was corrected (mean slope 15°, not 18°; why the upper plateau is not level) and re-measured.

## 6. Issues found in the PDF (marked "≠ PDF" on the site)

The most consequential ones; every one is explained in its step:
- **6.2 — direction data do not close the gradient-field gap.** For U = ∇φ the direction kernel (27) reduces exactly
  to the wind at the receiver; the curl-free part between the nodes stays invisible to *all* chord data and must come
  from the prior or more nodes. Relevant because flow over terrain is close to potential flow.
- **4.5 / 8.4 — "four non-coplanar directions" is not sufficient.** Singular iff all direction tips lie on one plane
  a·n̂ = b (one circle of the unit sphere, e.g. equal elevation): vertical wind and sound speed trade off. Correct
  condition: rank[1 n̂ᵀ] = 4.
- **5.2 — ray bending by eddies** enters at the same order M² as the kept terms (≈ +0.01 m/s in S̄); the PDF's
  10⁻³ m/s variance term holds for σ_u ≈ 0.6 m/s, not for the σ_u = 1 m/s used elsewhere.
- **8.1 — (48) is the wave-normal curvature;** the energy path also turns with the vorticity, at the same order.
- **7.1 / 7.3 — gauge penalty leaves harmonic χ; the smoothness prior is improper** (D_rough singular) — fine only
  if the data fix its null space (the 15 affine parameters of (47)).
- **7.2 — (25) is not linear** (U_⊥² term → move to the data side and iterate); a diagonal C_d is an approximation.
- **9.3 — leave-out residuals are larger than the error bars of (40)** (Var = C_d + G C_post Gᵀ).
- **6.1 — "a third of the unknowns"** means the wind unknowns; Δ ≈ 70 m uses path data only (≈ 63 m with all data).
- **3.2 / 3.3 — (17) are Cramér–Rao bounds** (threshold B_rms√SNR > 3f/π ≈ 0.95 f); (18) hides a front-curvature
  term b²/(2cL) ≈ 1.2 µs, comparable to the timing precision; |p| comes from the array, not a velocity sensor.
- Smaller ones: (2) also needs uniform c and ρ₀; (54) needs U ≠ 0; δc means the instantaneous deviation in (36)–(37);
  A6 is accurate to div U ≈ U_z/H; ∂c/∂ϑ = c/(2ϑ) needs ϑ in kelvin.

## 7. Next steps (suggestions)

1. ~~Build the 2D tomography playground~~ — done (2026-11-02, see change log and section 8).
2. Decide how to handle the **potential-flow blind spot** (6.2) and the **cone condition** (4.5) in the drone layout —
   the node-geometry planner idea would quantify both. The playground suggests one concrete step: an
   impermeable-ground prior (section 8).
3. Work through the **Open questions** page (attitude accuracy of the arrays, clock sync, multipath) before hardware.
4. Playground extensions worth having: ~~fronts of the truth and the reconstruction~~ (done, e7); ~~building the
   true field from potential-flow elements~~ (done, the flow builder); the nonlinear refinement of Part 8 as a second
   solver; moving node configurations within one window (6.1: "relocating nodes multiplies the chords"); a shareable
   link that stores the current settings or the built scene; a divergence term in the reconstruction, so that the
   out-of-plane inflow of a real 3D wind (the builder's "source") can be fitted.

## 8. What the 2D playground showed (measured, 2026-11-02)

Numbers from the six experiments; they are specific to a 400 m × 200 m slice with 5–8 nodes, so read them as trends.
- **Directions and local slowness pay off.** With only D and S the eddy's wind error in the hull is ≈ 0.7 m/s; with
  all three data types ≈ 0.4 m/s (of a 1.26 m/s variation).
- **Potential flow hides between the nodes, and fewer nodes hide more.** A "ghost" ∇φ with φ = 0 and ∇φ = 0 at every
  node changes no datum of the linear model (checked to 1e-14). With 5 nodes it reaches 1 m/s inside their hull, with
  6–7 nodes only centimetres per second (it moves out to the edges).
- **An impermeable-ground prior (ψ = 0 on the terrain, not in the doc) helps.** Noise-free hill flow, 5 nodes: wind
  error in the hull 0.21 → 0.09 m/s; with noisy ray data 0.30 → 0.18 m/s. Worth adding to the real algorithm.
- **A good misfit does not prove the model.** In a strong linear shear, exact-ray data fitted with straight chords
  give χ²/N ≈ 3 and a 0.05 m/s sound-speed error when only the linear field is allowed; with a flexible prior
  χ²/N looks perfect (≈ 0.7) but the c error is 0.09 m/s, against 0.03 with model-consistent data. The flexible
  field absorbs model error. Check bending with (48), not with χ².
- **Refraction removes near-ground pairs.** In that shear, 3 of the 21 pairs (all between masts) lose their upwind
  ray (shadow zone).
- **Resolution, not bending, limits typical cases.** For an eddy with 8 nodes, exact-ray and linear-kernel data give
  nearly the same reconstruction even when single directions differ by several mrad.
- **χ²/N below 1 is normal here.** With fewer data than unknowns, the expected χ² is N_d minus the effective number
  of fitted parameters (e1: ≈ (30 − 8)/30 ≈ 0.7 for the 8-parameter linear field).
- **Leave-pair-out picks γ near the error minimum** (eddy: log₁₀γ ≈ −1 to −1.25); the leave-out error there is
  ≈ 7σ², not 1, because a left-out pair's prediction carries the reconstruction's own error (9.3).
- **Aligned fronts inherit the potential-flow blind spot.** A ghost ∇φ (φ = 0 and ∇φ = 0 at the nodes) moves every
  front at x outward by φ(x)/c₀ — the same for every emitter, zero at the nodes (confirmed point by point to ~2 %).
  The ghost-shifted fronts still pass every node together and obey one eikonal equation, so the deformable-front
  alignment of Part 8 cannot see the ghost either. Fronts of drone 4 in e7: offset between the nodes 0.013 → 0.10 m
  with a 4 m/s ghost, at the receivers unchanged (0.016 m).
- **The morphing is tiny.** Over a 40 m hill in a 6 m/s wind the fronts deviate at most 1.4 m from the uniform-field
  spheres over 300–450 m of travel; reconstructed and true fronts differ by ≈ 0.05 m between nodes and ≈ 0.02 m at the
  receivers. Seeing this needs ×30 magnification — and measuring it needs microsecond timing (Part 3).

### What the flow builder showed (measured 2026-12-08; default layout: masts at x = 60, 200, 340 and four drones)

- **A boundary layer shadows the ground.** With `u ∝ (z+2 m)^0.2`, 8 m/s at 100 m, the three mast-to-mast pairs lose
  their upwind ray (refraction away from the ground). 18 of 21 pairs remain and 84 % of the wind's variation in the
  hull is recovered (error 0.19 of 1.16 m/s). Two drones at 35 m height bring it to 90–92 %.
- **Smooth and broad is recoverable, compact is not.** One block in the middle of the field: stagnation flow
  (linear wind) 88 %; vortex of 400 m²/s with a 15 m core 57 % (uniform wind, core 8/15/25/40 m: 39/56/73/82 %);
  dipole 3000 m³/s 77 %, 8000 m³/s 58 %. Three more nodes around the vortex give 73 %.
- **A source cannot be represented.** The reconstruction uses a stream function, so it contains only winds with
  ∇·U = 0. One source of 400 m²/s: 36 %, and extra nodes do not help (38 % with three more drones). This is a
  property of the 2D model: in three dimensions a slice can gain air from the side.
- **The classic bodies are below the resolution.** Half-body, Rankine oval and cylinder (dipole against the wind,
  radius √(μ/(2πU)) = 18 m) look like the textbook pictures in field 1 and score 10 % or less.
- **Terrain presets with the same nodes:** flat 84 %, plateau step 88 % (2 pairs blocked), hill 82 % (3 blocked,
  2 without a direct ray).
- **A steep profile at the ground is a representation limit.** In experiment 8 with the boundary layer, χ²/N_d rises
  to 1.4 also when the data come from the linear kernels: the splines with their smoothness prior cannot follow the
  profile near the ground. It is not ray bending.
- **Mission layouts that were tried** (so that the goals are known to be reachable): boundary layer 90 %: add drones
  at (302, 35) and (132, 35); vortex 70 %: vortex +400 at (200, 90), then drone (166, 35), mast at x = 268, drone
  (200, 150) → 73 %; plateau step 90 %: add a drone at (200, 70) → 91 %; cylinder: uniform profile, 4 m/s, core 8 m,
  dipole 8000 m³/s, axis 180°.
