/* Text of the 2D tomography playground (#/play). The interactive part is js/play_ui.js (numerics: js/play_model.js).
   Sections: data-part="lead" | "how" | "limits", one data-exp="build" for the flow builder and one data-exp="eN" per
   guided experiment (the scenes are defined in js/play_ui.js under the same ids). Same rules as every content file: AUTHORING.md. */
MFAT.addPage("play", String.raw`
<section data-part="lead">
<p>A vertical slice through the scheme, 400 m long and 200 m high (\(x\) along the ground, \(z\) up). You set the true
wind and place microphones (on 2 m masts) and drones. The page computes what every pair of nodes measures, adds noise
and runs the linear inversion of <a href="#/p/7">Part 7</a>, live in your browser. Build your own wind field first, or
take one of the eight guided experiments.</p>
</section>

<section data-exp="build" data-title="Build your own wind field" data-short="Build a field">
<p class="goal">Field 1 is the true wind: a boundary-layer wind from the left plus every building block you place.
Field 2 is what the microphones and drones recover of it from sound alone. The score is the share of the wind's
variation, inside the dashed hull of the nodes, that field 2 gets right.</p>
<ul>
<li><b>Build:</b> click a building block above field 1, then click into the field. Drag it, set its strength in the
line below the field, remove it again. The blocks are the entries of the table of potential flows from an
aerodynamics lecture: source and sink, vortex, dipole, stagnation flow. The wind slider is its parallel flow.
While a block or a wind slider moves, field 1 follows at once. Field 2 and the score need a new measurement; they
follow as soon as you pause or let go. Until then the score and the other numbers of the last measurement are
pale.</li>
<li><b>Measure:</b> add microphones and drones to field 2 in the same way, or drag the ones that are there.</li>
<li><b>Missions:</b> four goals stand beside the fields. The page ticks them off by itself. The first three ask for
a score and name what you have to place for it. They count only with the wind, the sound speed, the core radius and
the measurement settings of the start, so the score has to come from where you put the nodes. If you have changed one
of these settings, a button in the card restores them. A score changes by 2 to 3 points from one noise draw to the
next (button <i>New noise draw</i>), so a layout that just misses a goal can reach it with the next draw.</li>
</ul>
<details class="x"><summary>What sound recovers, block by block</summary><div class="xb">
<p>Each number is for the scene at the start plus one block at \(x = 200\) m, \(z = 90\) m. The stagnation flow
sits on the ground below that point.</p>
<ul>
<li><b>No block: 84 %.</b> Only the wind profile is there, \(u\propto(z+2\,\mathrm m)^{0.2}\) with 8 m/s at 100 m.
Three of the 21 pairs are missing: the pairs between two masts. Close to the ground the wind grows quickly with
height. Sound that travels against it is bent upward, away from the ground, and no direct ray reaches the other mast.
This is a shadow zone, as in <a href="#/play/e4">experiment 4</a>. Drones at low height fill the gap.</li>
<li><b>Stagnation flow</b> (\(a = 0.01\ \mathrm{s^{-1}}\)): 88 %. Its wind is linear in \(x\) and \(z\). Such a field
costs the prior nothing (<a href="#/eq/47">(47)</a>), and every pair measures it without error
(<a href="#/eq/33">(33)</a>).</li>
<li><b>Vortex</b> (\(\Gamma = 400\ \mathrm{m^2/s}\), counter-clockwise): 57 %. Its swirl is concentrated in a core
of 15 m, finer than the mesh of sound paths. More nodes around it raise the score, and so does a larger core
radius.</li>
<li><b>The same vortex, clockwise:</b> 74 %, although sound recovers it no better. The error is 0.5 m/s in both
cases. The score is the share of the wind's variation that is recovered, and the variation differs. A clockwise
vortex blows with the wind above its centre and against it below, the same way the boundary layer shears, so the two
add up: 1.9 m/s of variation instead of 1.1 m/s. In uniform wind the two senses score nearly the same: 56 % and 55 %.</li>
<li><b>Dipole</b> (\(\mu = 3000\ \mathrm{m^3/s}\)): 77 %. At \(8000\ \mathrm{m^3/s}\) it is 58 %, for the same reason
as the vortex.</li>
<li><b>Source</b> (\(Q = 400\ \mathrm{m^2/s}\)): 36 %, and no layout of nodes repairs it. A source adds air inside the
slice. The reconstruction is built from a stream function, \(u=\partial_z\psi\), \(w=-\partial_x\psi\)
(the 2D form of <a href="#/eq/43">(43)</a>). Such a wind has \(\nabla\cdot\mathbf U=0\) everywhere, so it cannot
contain a source. In a real wind, air can enter a slice from the side. This 2D model has no such way out.</li>
</ul>
</div></details>
<details class="x"><summary>The classic superpositions</summary><div class="xb">
<p>Set <i>Profile</i> to <i>Uniform</i> and the core radius to 8 m. Then the pictures of the lecture appear in field 1:</p>
<ul>
<li><b>Half-body:</b> one source in the wind. The stagnation point lies \(Q/(2\pi U)\) upstream of it: 20 m for
\(Q = 1000\ \mathrm{m^2/s}\) and 8 m/s.</li>
<li><b>Rankine oval:</b> a source and, downstream of it, a sink of the same strength.</li>
<li><b>Cylinder:</b> a dipole with its axis at 180°, against the wind. The closed streamline is a circle of radius
\(\sqrt{\mu/(2\pi U)}\): 18 m for \(\mu = 8000\ \mathrm{m^3/s}\) and 4 m/s. On top of it the wind is about twice the
oncoming one. The body closes once this radius exceeds the core radius. Close to that limit it is smaller than the
circle, because the core smooths the dipole: 8 % smaller at 1.5 core radii, about 1 % from 2 core radii on.</li>
<li><b>Cylinder with lift:</b> add a clockwise vortex at the same place. Both stagnation points move to the lower
side.</li>
</ul>
<p>The line below field 1 gives these lengths for the selected block. Such bodies score 10 % or less: they are
smaller than the gaps between the sound paths.</p>
</div></details>
<details class="x"><summary>Terrain, mirror images, and what is not a potential flow</summary><div class="xb">
<ul>
<li><b>The terrain is made of the same blocks.</b> The hill is the wind plus one dipole buried below the ground. The
plateau step is the wind plus a row of sources along the base of the slope. In both, the ground is the streamline
that separates the wind from the air of the buried blocks.</li>
<li><b>Mirror images.</b> Every block has a mirror image below the ground, so that no block blows through the ground.
On the hill and the step, blocks and images are bent with the terrain flow by a conformal map
(<i>How it works</i>, 1).</li>
<li><b>Core.</b> A point singularity has infinite speed at its centre. Here each block is spread over a core
(radius 15 m unless you change it). From about three core radii outward it is the singularity of the table.</li>
<li><b>Not a potential flow:</b> the boundary-layer profile. It carries vorticity. The blocks are laid over it. The
result has no flow through the ground and, sources apart, no divergence, but it does not solve the equations of
motion.</li>
</ul>
</div></details>
<p class="links">Theory: <a href="#/p/6">Part 6: what the data can see</a> · <a href="#/p/7">Part 7: linear inversion</a></p>
</section>

<section data-exp="e1" data-title="Reciprocal pairs: wind and sound speed" data-short="Reciprocal pairs">
<p class="goal">Travel times alone. By <a href="#/eq/24">(24)</a> the difference of a reciprocal pair gives the
chord-mean along-chord wind \(\langle\mathbf U\cdot\hat{\mathbf t}\rangle\), the sum the chord-mean sound speed.</p>
<ul>
<li><b>Look for:</b> the reconstructed sound speed matches the truth inside the dashed hull of the nodes. The true field
is linear (uniform wind, constant \(\partial_z c\)), and \(\log_{10}\gamma = 3\) lets the inversion fit only such a
field: the 8 parameters of the 2D version of <a href="#/eq/47">(47)</a>.</li>
<li><b>Look for:</b> \(\chi^2/N_d\) averages \((N_d - 8)/N_d \approx 0.7\), not 1, because fitting 8 parameters absorbs
part of the noise. A single draw scatters widely: press <i>New noise draw</i> a few times and it ranges from about 0.5
to 1.2.</li>
<li><b>Try:</b> untick <i>Noise</i>, set the right panel to <i>Error</i>, then untick <i>S: crosswind term (25)</i>. The
sound speed now comes out too low by about 0.02 m/s. The vertical chord from mast 2 to drone 6 is pure crosswind; its
\(S\) is low by the full \(U_\perp^2/(2c_0) = 6^2/686 \approx 0.05\) m/s.</li>
</ul>
<p class="links">Theory: <a href="#/p/2/2.6">2.6 reciprocal pair</a> · <a href="#/p/4/4.2">4.2 sum and difference</a></p>
</section>

<section data-exp="e2" data-title="An eddy between the nodes" data-short="Eddy">
<p class="goal">A rotating eddy (peak swirl 3 m/s, radius 35 m) in a 4 m/s wind, seen by eight nodes with all three data
types: travel times, front directions <a href="#/eq/27">(27)</a> and local slowness <a href="#/eq/31">(31)</a>.</p>
<ul>
<li><b>Look for:</b> with the colour on vorticity \(\omega\), the eddy comes back weaker and smoother. The wind error
in the hull is about a third of the wind's variation. The eddy is small compared with the gaps between the chords.</li>
<li><b>Right panel <i>Posterior std</i></b> <a href="#/eq/46">(46)</a>: small where chords cross from many directions,
large outside the hull. It depends on the geometry and the noise only, not on the true field.</li>
<li><b>Try:</b> untick <i>Front directions</i> and <i>Local slowness</i>, so that only \(D\) and \(S\) remain. The wind
error in the hull rises from about 0.4 to 0.7 m/s. Then drag the eddy (the ⊕ handle) to the edge of the hull and beyond.</li>
<li><b>Try:</b> change the basis spacing \(\Delta\) and watch the data count \(N_d\) against the unknowns \(N_m\)
(<a href="#/eq/41">(41)</a>). There are always more unknowns than data here; the prior decides the rest.</li>
</ul>
<p class="links">Theory: <a href="#/p/4/4.3">4.3 directions</a> · <a href="#/p/4/4.5">4.5 node anemometer</a> ·
<a href="#/p/6/6.1">6.1 counting</a> · <a href="#/p/7/7.4">7.4 error map</a></p>
</section>

<section data-exp="e3" data-title="Flow over a hill: the blind spot" data-short="Hill blind spot">
<p class="goal">Uniform wind over a hill is a potential flow: curl-free and divergence-free. That is exactly the field
type that chord data cannot see between the nodes (<a href="#/eq/42">(42)</a>). The data here are perfect: no noise,
computed with the linear model itself.</p>
<ul>
<li><b>Look for:</b> the hill hides the three masts from each other (red, dashed). Even with perfect data the wind
error in the hull is about 0.2 m/s, out of a 0.7 m/s variation. Between the nodes the reconstruction is the prior's guess.</li>
<li><b>Try:</b> tick <i>Ghost</i>. It adds a potential flow \(\nabla\phi\) with \(\phi = 0\) and \(\nabla\phi = 0\) at
every node, up to 1.5 m/s elsewhere. The truth changes visibly, but not a single datum does. Travel times see only
\(\phi(\mathbf x_j) - \phi(\mathbf x_i)\), directions and local slowness only \(\mathbf U\) at the nodes (6.2). So the
reconstruction stays put, and the error map now shows the ghost.</li>
<li><b>Try:</b> with the ghost on, double-click to add a drone in the middle. The ghost has to vanish there too, so it
changes shape and moves away from the nodes. With more nodes, less potential flow hides between them.</li>
<li><b>Try:</b> without the ghost, tick <i>Impermeable ground</i>, an extra prior that is not in the doc. It states that
no wind blows through the ground (\(\psi = 0\) along it): information that no datum carries. The wind error in the hull
drops from about 0.21 to 0.09 m/s.</li>
</ul>
<p class="links">Theory: <a href="#/p/6/6.2">6.2 blind spot</a> · <a href="#/p/7/7.1">7.1 divergence-free basis</a></p>
</section>

<section data-exp="e4" data-title="Shear layer and bent rays" data-short="Bent rays">
<p class="goal">A strong linear wind shear (0.2 m/s at the ground, 20 m/s at 200 m) and a sound speed that falls with
height bend the longest rays by 4–6 m (\(L^2\kappa/8\), <a href="#/eq/48">(48)</a>). The inversion still uses the
straight chords of <a href="#/p/4">Part 4</a>, and the noise is set very low (0.01 m/s, 0.1 mrad).</p>
<ul>
<li><b>Look for:</b> three pairs of masts lose their upwind ray (orange, dotted). Refraction bends every ray from the
downwind mast toward the upwind one into the ground: the far mast sits in a refractive shadow zone.</li>
<li><b>Look for:</b> the true field is linear, and \(\log_{10}\gamma = 3\) fits exactly that kind of field. Still
\(\chi^2/N_d \approx 3\), and the sound speed is off by about 0.05 m/s. The exact data contain second-order bending
effects that the straight-chord kernels lack: <i>model error</i>.</li>
<li><b>Try:</b> switch <i>Data from</i> to <i>Linear kernels</i>. \(\chi^2/N_d\) drops to about 0.6 (below 1, because
the fit absorbs part of the noise) and the \(c\) error to about 0.005 m/s. The truth is the same, but the data now
come from the model the inversion assumes.</li>
<li><b>Try:</b> back to <i>Exact rays</i>, then set \(\log_{10}\gamma = 0\). \(\chi^2/N_d\) now looks perfect, because
the flexible field absorbs the model error. The \(c\) error, however, is about 0.09 m/s, against 0.03 m/s with
linear-kernel data. A good misfit does not prove the model right; the bending check (48) does. Where it fails, the
nonlinear refinement of <a href="#/p/8">Part 8</a> takes over.</li>
</ul>
<p class="links">Theory: <a href="#/p/8/8.1">8.1 when chords are not enough</a> · <a href="#/p/2/2.4">2.4 rays</a></p>
</section>

<section data-exp="e5" data-title="Checkerboard: what can be resolved?" data-short="Checkerboard">
<p class="goal">The classic resolution test: a grid of counter-rotating wind cells, noise-free data from the linear model
(so nothing but geometry and prior limits the result). What comes back is what this node layout can resolve.</p>
<ul>
<li><b>Look for:</b> 80 m cells inside the hull come back with roughly the right shape; the wind error there is about a
fifth of the pattern's strength. Cells outside the hull, or crossed by few chords, fade toward zero, the prior's
preferred value.</li>
<li><b>Try:</b> cell size \(\ell = 120\) m comes back almost perfectly; at \(\ell = 50\) m nothing does. Each chord
averages the field along its length (<a href="#/eq/34">(34)</a>), so patterns finer than the chord spacing cannot be
recovered, however clean the data are. Then switch the checkerboard to sound speed, or remove nodes.</li>
</ul>
<p class="links">Theory: <a href="#/p/4/4.7">4.7 what a chord sees</a> · <a href="#/p/6/6.3">6.3 geometric limits</a> ·
<a href="#/p/7/7.4">7.4 resolution</a></p>
</section>

<section data-exp="e6" data-title="Choosing the prior weight" data-short="Prior weight">
<p class="goal">The weight \(\gamma\) of <a href="#/eq/45">(45)</a> trades data fit against smoothness. Leaving pairs
out and predicting their data picks it from the data themselves.</p>
<ul>
<li><b>Try:</b> set \(\log_{10}\gamma = -3\). \(\chi^2/N_d\) drops to about 0.2: the field fits the noise along with
the signal. At \(+3\), \(\chi^2/N_d\) climbs to about 20 and the eddy is smoothed away.</li>
<li><b>Try:</b> press <i>Auto</i>. The curve shows the leave-pair-out error against \(\gamma\), and its minimum becomes
the new weight (here around \(\log_{10}\gamma \approx -1\)).</li>
<li><b>Note:</b> even at the best \(\gamma\) the leave-out error is well above 1. A left-out pair's prediction carries
the reconstruction's own uncertainty and its blur of the eddy on top of the pair's noise (see <a href="#/p/9/9.3">9.3</a>).</li>
</ul>
<p class="links">Theory: <a href="#/p/7/7.3">7.3 Bayesian solution</a> · <a href="#/p/9/9.3">9.3 verification</a></p>
</section>

<section data-exp="e7" data-title="Fronts: do the spheres align?" data-short="Fronts">
<p class="goal">The original idea, drawn: every node's pulse is an expanding sphere (here a circle) that the wind drifts and
deforms. The truth panel shows the true fronts. The right panel shows the fronts the reconstruction predicts (solid)
over the true ones (dashed). Hill flow, five nodes, perfect data.</p>
<ul>
<li><b>Look for:</b> press <i>▶ Play</i> and all five pulses expand together. The dotted circles are the uniform-field
spheres of <a href="#/eq/12">(12)</a>, drifted by the wind at each emitter (about 6 m per second, nearly 8 on the hill
top). Each front's
distance from its sphere is magnified ×30. At ×1 the fronts look like perfect circles: over the hill the morphing is
at most about 1.4 m in several hundred. That is why the scheme needs microsecond timing (<a href="#/p/3">Part 3</a>).</li>
<li><b>Look for:</b> where a front reaches another node, the reconstructed front arrives with it. The chip
<i>Front offset</i> shows about 0.02 m at the receivers and about 0.05 m RMS between the nodes. Between the nodes is
where the data leave the field open.</li>
<li><b>Try:</b> set <i>Fronts</i> to node 4 (a drone) and <i>Magnify</i> to ×100, then tick <i>Ghost</i> and raise its
peak speed to 4 m/s. For a potential flow \(\nabla\phi\), every front at a point \(\mathbf x\) moves outward by
\(\phi(\mathbf x)/c_0\) (first order, by <a href="#/eq/42">(42)</a>): the same shift for every emitter, and none at the
nodes, where \(\phi = 0\). The true fronts move; the reconstructed ones cannot, because no datum changed. The offset
between the nodes grows from about 0.01 to 0.10 m, while at the receivers it stays below 0.02 m. Both families pass
every node together and each obeys one eikonal equation. So the alignment of all fronts (<a href="#/p/8/8.4">8.4</a>),
like the chord data, cannot see a potential flow between the nodes.</li>
<li><b>Try:</b> untick the ghost, set <i>Fronts</i> back to all nodes and tick <i>Impermeable ground</i>: the offset
between the nodes halves, from about 0.05 to 0.03 m.</li>
</ul>
<p class="links">Theory: <a href="#/p/0/0.2">0.2 the idea</a> · <a href="#/p/2/2.5">2.5 drifting sphere</a> ·
<a href="#/p/8/8.2">8.2 deformed spheres</a> · <a href="#/p/8/8.4">8.4 alignment</a> · <a href="#/p/6/6.2">6.2 blind spot</a></p>
</section>

<section data-exp="e8" data-title="Plateau, slope, plateau" data-short="Plateau step">
<p class="goal">Wind arrives over a low plateau, climbs a slope and continues over a plateau 40 m higher (set here to
500 m and 540 m above sea level; the slope is 120 m long and rises at 15° on average). Two metres above the ground the
air slows from 5.5 m/s to 3.5 m/s at the foot of the slope and is fastest at the crest, 6.9 m/s. Along the slope it
rises with up to 1.7 m/s of vertical wind.</p>
<ul>
<li><b>Look for:</b> the arrows show the wind minus its mean. They point backward at the foot, upward along the slope
and forward over the crest. Six mast pairs cannot see each other (red, dashed): the crest hides masts 4 and 5 on the
upper plateau from masts 1 to 3 below. The three drones see every node.</li>
<li><b>Look for:</b> the wind error inside the hull is about 0.15 m/s, out of a variation of 0.6 m/s. Set
<i>Colour</i> to the vertical wind \(w\) to see how well the updraught over the slope comes back.</li>
<li><b>Try:</b> untick <i>Front directions</i> and <i>Local slowness</i>. With travel times alone the error grows to
about 0.25 m/s. Tick them again, then tick <i>Impermeable ground</i>: the error falls to about 0.10 m/s. The slope
forces the air upward, and this prior knows where the slope is.</li>
<li><b>Try:</b> set <i>Slope length</i> to 240 m. The crest is now so flat that mast 4 comes into view from below, and
only the three pairs with mast 5 stay hidden.</li>
<li><b>Try:</b> set <i>Profile</i> to <i>Boundary layer</i>. The wind now varies almost twice as much. Its profile is
steepest right at the ground, steeper than the smooth splines can follow: the error rises to about 0.27 m/s and
\(\chi^2/N_d\) to 1.4.</li>
<li><b>Note:</b> the upper plateau is not level. It reaches 32 m at the end of the slope and 38 m at the right edge.
The ground of this scene is the dividing streamline of the wind plus a row of sources. Such a body approaches its
final height only slowly, like \(1/x\).</li>
</ul>
<p class="links">Theory: <a href="#/p/6/6.2">6.2 blind spot</a> · <a href="#/p/6/6.3">6.3 geometric limits</a> ·
<a href="#/p/4/4.3">4.3 directions</a> · <a href="#/r/open">open questions: complex terrain</a></p>
</section>

<section data-part="how">
<details class="x"><summary>1 · The true field</summary><div class="xb">
<p>The wind comes from a stream function, \(u = \partial_z\psi\), \(w = -\partial_x\psi\), so \(\nabla\cdot\mathbf U = 0\)
holds exactly. This is the 2D form of <a href="#/eq/43">(43)</a>. Every building block is a function of \(x\) and of
\[ \eta(x,z) = z - \frac{H a\,(z + a)}{(x - x_c)^2 + (z + a)^2}, \]
the stream function (per unit speed) of uniform flow past a doublet buried at depth \(a\) below the hill centre
\(x_c\). The curve \(\eta = 0\) is the ground: flat for \(H = 0\), a hill of top height \(h_0\) for
\(H a = h_0(h_0 + a)\). Any \(\psi\) that vanishes at \(\eta = 0\) has no flow through the ground.</p>
<p>The <i>plateau step</i> uses a different \(\eta\): uniform flow plus a uniform sheet of sources along the base of
the slope, between \(x_1\) and \(x_2\),
\[ \begin{gathered}
\eta(x,z) = z + \frac{s}{\pi}\Big[F(x - x_1, z) - F(x - x_2, z)\Big] - H, \\
F(u,z) = u\,\operatorname{atan2}(z,u) + z\ln\sqrt{u^2 + z^2},
\qquad s = \frac{H}{x_2 - x_1}.
\end{gathered} \]
Here \(\eta = 0\) is exactly flat upstream of the slope and climbs between \(x_1\) and \(x_2\), a little less
steeply than \(s\): with \(H = 40\) m and a 120 m slope it gains 32 m there, 15° on average. Behind the slope it
approaches the upper level \(H\) like \(1/x\). Far upstream \(\eta \to z\) and far downstream \(\eta \to z - H\): the
height above the local ground.</p>
<ul>
<li><b>Mean wind:</b> \(\psi = U_0\,\eta\) (uniform: a potential flow over the hill and the step) or a boundary-layer
profile, the power law \(u \propto \big((\eta + 2\,\mathrm m)/102\,\mathrm m\big)^{\alpha}\), with \(U_0\) the speed at
\(\eta = 100\) m.</li>
<li><b>Building blocks</b> (the builder): each \(\eta\) above is the imaginary part of a complex potential per unit
speed, \(F_t(Z) = \phi_t + \mathrm i\,\eta\) with \(Z = x + \mathrm iz\):
\[ \begin{aligned}
F_t &= Z &&\quad (\text{flat}), \\[3pt]
F_t &= Z + \frac{H a}{Z - (x_c - \mathrm ia)} &&\quad (\text{hill}), \\[3pt]
F_t &= Z + \frac{s}{\pi}\Big[(Z - x_1)\ln(Z - x_1) - (Z - x_2)\ln(Z - x_2)\Big] - \mathrm iH &&\quad (\text{step}).
\end{aligned} \]
\(W = F_t(Z)\) maps the air onto the upper half plane, in which the ground is the straight line \(\eta = 0\). A block
at \(Z_k\) is placed at \(W_k = F_t(Z_k)\) in that plane, with the potentials of the table:
\[ \begin{aligned}
&\frac{Q}{2\pi}\ln(W - W_k) &&\quad (\text{source, sink}), \\[3pt]
&-\mathrm i\,\frac{\Gamma}{2\pi}\ln(W - W_k) &&\quad (\text{vortex}), \\[3pt]
&-\frac{\mu\,e^{\mathrm i\beta}F_t'(Z_k)}{2\pi}\,\frac{1}{W - W_k} &&\quad (\text{dipole}), \\[3pt]
&\frac a2\,(W - \phi_0)^2 &&\quad (\text{stagnation flow}).
\end{aligned} \]
Each block gets a mirror image at \(\overline{W_k}\), which keeps \(\eta = 0\) a streamline: a source is mirrored by a
source, a vortex by a vortex that turns the other way. The stagnation flow is centred on the ground (\(\phi_0\) real)
and needs no image. The wind in the picture is \(u - \mathrm iw = (\mathrm dF/\mathrm dW)\,F_t'(Z)\). Sources and
vortices keep their strength under the map; the dipole moment is multiplied by \(F_t'(Z_k)\), as written above.
Signs: \(\Gamma > 0\) turns counter-clockwise, and \(\beta\) is the direction of the jet through the dipole
(\(\beta = 0\): to the right, the dipole of the table).</li>
<li><b>Core of a block:</b> the factor \(1/r^2\) of each singularity is replaced by
\(\big(1 - e^{-r^2/a_W^2}\big)/r^2\), the profile of a Lamb–Oseen vortex. It is finite at the centre and equal to
\(1/r^2\) from about three core radii outward. In the \(W\) plane the core radius is \(a_W = a\,|F_t'(Z_k)|\), which is
\(a\) metres in the picture. At the foot of the step \(F_t' \to 0\); there \(a_W\) is not allowed to fall below
\(0.75\,a\), or the block's wind would grow without bound.</li>
<li><b>Eddy</b> (guided experiments): a Gaussian \(\psi\) with peak swirl \(V\) at radius \(R\), minus its mirror image
below the ground (positive \(V\): counter-clockwise as drawn).</li>
<li><b>Checkerboard:</b> \(\psi = A\sin(\pi x/\ell)\sin(\pi\eta/\ell)\), cells of size \(\ell\).</li>
<li><b>Ghost:</b> \(\mathbf U = \nabla\phi\) with \(\phi = \operatorname{Re} f\), \(f(\zeta) = e^{i\beta}\prod_k(\zeta - \zeta_k)^2\),
\(\zeta = x + iz\), \(\zeta_k\) the nodes. Harmonic, so divergence-free; \(f\) and \(f'\) vanish at every node.
Scaled to the chosen peak speed.</li>
<li><b>Sound speed:</b> \(c = c_0 + \delta c_{\mathrm{ground}} + (\partial_z c)\,z\), plus a warm (or cool) Gaussian
bubble and an optional checkerboard; \(c_0 = 343\) m/s.</li>
</ul>
</div></details>

<details class="x"><summary>2 · Synthetic data</summary><div class="xb">
<p>Every pair whose straight chord stays above the ground is measured in both directions (with exact rays, both rays
must stay above the ground too):</p>
<ul>
<li><b>Exact rays:</b> Hamilton's equations <a href="#/eq/9">(9)</a> with \(\omega = 1\), so that \(\mathbf p = \nabla T\),
integrated with fourth-order Runge–Kutta in 3 m steps. The launch direction is corrected (secant method) until the ray
lands within 10 µm of the receiver. The arrival time is \(\tau_{ij}\), and \(\mathbf p\) at the receiver is the
measured slowness vector <a href="#/eq/15">(15)</a>.</li>
<li><b>Linear kernels:</b> the data are computed with the same first-order model the inversion uses, so the only error
left is the noise.</li>
</ul>
<p>Four kinds of data result: \(D_{ij}\) and \(S_{ij}\) from <a href="#/eq/24">(24)</a>; the deflection
\(\hat{\mathbf n}_{ij}\cdot\hat{\mathbf e}\) of each arriving front from its chord (\(\hat{\mathbf e}\): the chord's
normal in the plane), <a href="#/eq/27">(27)</a>; and the local slowness datum
\(1/|\mathbf p_{ij}| - c_0 = \delta c(\mathbf x_j) + \mathbf U(\mathbf x_j)\cdot\hat{\mathbf n}_{ij}\),
<a href="#/eq/31">(31)</a>. The noise is Gaussian. For \(D\) and \(S\) it scales like \(1/\sqrt L\) as in
<a href="#/eq/39">(39)</a>; the slider sets its value for a 200 m chord. The same seed always gives the same noise.</p>
</div></details>

<details class="x"><summary>3 · The inversion</summary><div class="xb">
<p>\(\psi\) and \(\delta c\) are expanded in cubic B-splines with knot spacing \(\Delta\)
(<a href="#/eq/43">(43)</a>). Each datum is one row of \(\mathbf G\) in \(\mathbf d = \mathbf G\mathbf m + \boldsymbol\epsilon\)
(<a href="#/eq/44">(44)</a>). The rows are the kernels (24), (25), (27) and (31), integrated exactly with Gauss
quadrature between the points where the chord crosses knot lines. The prior of <a href="#/eq/45">(45)</a> penalizes
roughness relative to a linear field:</p>
\[ \gamma\,\mathbf m^{\mathsf T}\mathbf D_{\mathrm{rough}}\,\mathbf m = \gamma\,\frac{\ell^4}{A}\int_A\Big(|\nabla\nabla u|^2 + |\nabla\nabla w|^2 + |\nabla\nabla\,\delta c|^2\Big)\,\mathrm dA,
\qquad |\nabla\nabla f|^2 = f_{xx}^2 + 2f_{xz}^2 + f_{zz}^2, \]
<p>with \(\ell = 100\) m and \(A\) the slice area. It vanishes exactly for linear fields, the 2D version of
<a href="#/eq/47">(47)</a>. Those fields have 8 parameters (\(\mathbf U_0\): 2, trace-free \(\mathbf A\): 3,
\(\delta c_0\): 1, \(\mathbf g\): 2), and the data must fix them. A very weak prior on the size of the coefficients
makes the solution unique where nothing else does. One example is the constant in \(\psi\), which never changes
\(\mathbf U\).</p>
<p>The normal equations are solved by Cholesky factorization. The \(S\) data are then corrected by the crosswind
term \(\langle U_\perp^2\rangle/(2c_0)\) of <a href="#/eq/25">(25)</a>, computed from that first solution, and the
system is solved once more. The <i>Posterior std</i> panel is
\(\sqrt{\boldsymbol\phi^{\mathsf T}\mathbf C_{\mathrm{post}}\boldsymbol\phi}\) from <a href="#/eq/46">(46)</a>.
<i>Auto</i> removes the data \(P\) of one pair at a time. It predicts them from the rest without refitting, via
\((\mathbf I - \mathbf H_{PP})^{-1}\mathbf r_P\), where \(\mathbf r\) are the residuals divided by their \(\sigma\) and
\(\mathbf H = \mathbf C_d^{-1/2}\mathbf G\,\mathbf C_{\mathrm{post}}\mathbf G^{\mathsf T}\mathbf C_d^{-1/2}\)
(Woodbury identity). It then keeps the \(\gamma\) with the smallest mean square.</p>
</div></details>

<details class="x"><summary>4 · Fronts</summary><div class="xb">
<p>A front is traced with a fan of 240 rays from the emitter. Hamilton's equations <a href="#/eq/9">(9)</a> are
integrated through the true field, or through the reconstructed one, using the exact derivatives of the B-splines.
The rays are launched with front normals in all directions and scaled to \(\omega = 1\), so that the ray parameter is
the travel time. Positions are stored every 20 ms, and the front at time \(t\) is the curve through all rays'
positions at \(t\). A ray stops where it leaves the slice or meets the ground; ground reflections are not modelled.</p>
<p>Each emitter has a uniform-field sphere: the exact front <a href="#/eq/10">(10)</a>, <a href="#/eq/12">(12)</a> of
the true \(c\) and \(\mathbf U\) at the emitter, with centre \(\mathbf x_i + \mathbf U t\) and radius \(c\,t\). Every
front point is drawn at its magnified radial distance from that sphere, \(c\,t + M\,(r - c\,t)\); \(M = 1\) shows the
true geometry. <i>Front offset</i> is the RMS radial distance between the reconstructed and the true fronts of the
drawn emitters. It is taken over the whole expansion, from 0.06 to 1.3 s every 20 ms, not only at the time on the slider.
Its receiver part is \((\tau_{\mathrm{rec}} - \tau_{\mathrm{true}})\,c_0\) from two-point rays in both fields.</p>
<p>Why the ghost moves every front by \(\phi/c_0\): to first order the travel time is the chord integral
<a href="#/eq/23">(23)</a>. For \(\mathbf U = \nabla\phi\) it changes by
\(-\big(\phi(\mathbf x) - \phi(\mathbf x_i)\big)/c_0^2\), and \(\phi(\mathbf x_i) = 0\) at every node. A later arrival by
\(\delta T\) moves the front back by \(c_0\,\delta T\).</p>
</div></details>

<details class="x"><summary>5 · How the numerics are checked</summary><div class="xb">
<p><code>tools/play_test.html</code> (run with <code>py tools/play_test.py</code>) checks the code against exact results:</p>
<ul>
<li>rays in a uniform field against the drifting sphere <a href="#/eq/12">(12)</a>, <a href="#/eq/14">(14)</a>
(travel times agree to about \(10^{-15}\) s), and rays in a linear \(c(z)\) against the exact circular-arc travel time;</li>
<li>kernel rows against brute-force quadrature, and against the closed forms <a href="#/eq/33">(33)</a> for a linear
field, to machine precision;</li>
<li>a linear field gives zero roughness; the hill flow is tangent to the ground and divergence-free;</li>
<li>the plateau step: the ground is a streamline (to about \(10^{-13}\) m), exactly flat upstream, and the wind over
it is tangent to the ground, divergence-free and curl-free; the wind equals a direct sum over 4000 point sources
along the base of the slope (to about \(10^{-7}\) m/s);</li>
<li>the building blocks: their wind agrees with a second, independent implementation in complex arithmetic
(330 values on the three terrains, to about \(10^{-13}\) m/s) and, on flat ground, with the formulas of the table
plus mirror image; no block blows through the ground on any terrain; vortex, dipole and stagnation flow are
divergence-free also inside their cores; the flux out of a source is \(Q\) and the circulation of a vortex
\(\Gamma\);</li>
<li>the ghost changes no datum of the linear model (\(D\) to about \(10^{-14}\) m/s, directions and local slowness to
about \(10^{-10}\));</li>
<li>leave-pair-out by the Woodbury formula equals refitting without the pair;</li>
<li>reused rays: when one node moves, only the rays of its own pairs are traced again; the data are identical, bit
for bit, to tracing every pair;</li>
<li>exact-ray data approach the linear model at least quadratically as the fields get weaker;</li>
<li>fronts: in a uniform field every ray-fan point lies on the drifting sphere (10) to about \(10^{-12}\) m; in a linear
\(c(z)\) the travel time to every point matches the exact formula to about \(10^{-12}\) s; the reconstructed-field fans
use B-spline derivatives that agree with finite differences.</li>
</ul>
</div></details>
</section>

<section data-part="limits">
<ul>
<li><b>2D only.</b> There is no wind across the slice. The cone degeneracy of <a href="#/p/4/4.5">4.5</a> has no 2D
counterpart: a line meets the unit circle in at most two points, so any three distinct arrival directions give
\(\operatorname{rank}\,[1\ \hat{\mathbf n}^{\mathsf T}] = 3\).</li>
<li><b>Hardly any ground effects.</b> A pair is dropped when its straight chord or, with exact rays, one of its two
rays runs into the ground; the latter is a refractive shadow zone. Ground reflections and diffraction over the hill,
which would still carry some sound there, are not modelled.</li>
<li><b>Steady truth.</b> The noise stands for the random error of the window means (<a href="#/p/5">Part 5</a>); there is
no turbulence and no averaging bias (<a href="#/eq/36">(36)</a>, <a href="#/eq/37">(37)</a>).</li>
<li><b>The builder is kinematics only.</b> Its blocks are potential flows laid over the chosen wind profile. The sum
has no flow through the ground and, sources apart, no divergence, but it does not obey the equations of motion: a real
vortex would drift with the wind, and a real boundary layer would separate behind a body.</li>
<li><b>Perfect nodes.</b> Positions, clocks and array orientations are exact; see
<a href="#/r/open">Open questions</a> for what this hides.</li>
</ul>
</section>
`);
