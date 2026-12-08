MFAT.addPart(String.raw`
<part id="0" title="The big picture" short="Big picture" sec="Start here">
<lead>Drones and microphones send coded sound pulses to each other. Sound moves at the sound speed <i>relative to the air</i>, so the arrival times and arrival directions of all pulses together reveal the window-averaged 3D wind and the sound speed in the volume between the nodes. Part 0 gives the whole idea in five short steps; every later part proves one piece of it.</lead>
<context><p>Start here, then follow the logic map on the <a href="#/">home page</a> or the parts in order. <b>Needs:</b> nothing but the maths of a B.Sc. <b>Delivers:</b> the picture in which every later step has a place — the three levels of precision (<a href="#/p/0/0.2">0.2</a>), the data (<a href="#/p/0/0.3">0.3</a>), the reason for linearity (<a href="#/p/0/0.4">0.4</a>) and a map of the key results (<a href="#/p/0/0.5">0.5</a>).</p></context>

<step status="verified" id="0.1" short="The problem" title="The problem and the measurement idea" eqs="" passes="τ and n̂ carry U and c" usedin="0.2 0.3 2.6 3.1">
<does><p>Every node sends a coded sound pulse and records when, and from which direction, each other pulse arrives. Sound moves at \(c\) relative to the air, so times and directions carry the wind: a sonic anemometer stretched from 15 cm to 300 m.</p></does>
<key>
<p><b>Goal.</b> The window-mean wind \(\mathbf U(\mathbf x)\) and sound speed \(C(\mathbf x)\) in a volume over complex terrain. <b>Data.</b> For every ordered pair \(i\to j\): the arrival time \(\tau_{ij}\) and the direction \(\hat{\mathbf n}_{ij}\) of the arriving wavefront. For a uniform field the pair formulas are exact (<a href="#/eq/12">(12)</a>, <a href="#/eq/13">(13)</a>):</p>
\[\tau_{ij}=\frac{L}{c_\perp+U_\parallel},\qquad
\tau_{ji}=\frac{L}{c_\perp-U_\parallel}
\quad\Longrightarrow\quad
U_\parallel=\frac L2\Big(\frac1{\tau_{ij}}-\frac1{\tau_{ji}}\Big),\qquad
c_\perp=\frac L2\Big(\frac1{\tau_{ij}}+\frac1{\tau_{ji}}\Big)\]
<p>\(L\) is the chord length, \(U_\parallel\) the wind component along the chord from \(i\) to \(j\), \(U_\perp\) the crosswind, \(c_\perp=\sqrt{c^2-U_\perp^2}\approx c\) (for \(U_\perp=8\ \mathrm{m/s}\) it is \(c-0.09\ \mathrm{m/s}\)). The pulse from \(i\) to \(j\) is sped up by a tail wind and slowed by a head wind; the reverse pulse sees the opposite. The difference of the two inverse times is therefore the wind, the sum is the sound speed.</p>
</key>
<fig caption="Schematic, not to scale: five nodes above terrain (drones, and microphones on masts at the two ends) and their ten chords (thin). One reciprocal pair is highlighted; the green wind field differs from place to place, so each chord feels its own average.">
<svg viewBox="0 0 560 262" role="img" aria-label="Five nodes over terrain with all chords, one reciprocal pair highlighted, and a wind field">
<defs>
<marker id="m01-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-ray"/></marker>
<marker id="m01-w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-wind"/></marker>
</defs>
<path d="M0,205 C60,205 90,190 130,200 C200,215 240,175 300,185 C360,195 400,215 460,200 C500,190 530,195 560,205 L560,262 L0,262 Z" class="f-panel2"/>
<path d="M0,205 C60,205 90,190 130,200 C200,215 240,175 300,185 C360,195 400,215 460,200 C500,190 530,195 560,205" class="s-muted mid"/>
<line x1="70" y1="188" x2="70" y2="201" class="s-ink thin"/>
<line x1="500" y1="170" x2="500" y2="192" class="s-ink thin"/>
<g class="s-line thin">
<line x1="70" y1="188" x2="170" y2="70"/><line x1="70" y1="188" x2="300" y2="140"/><line x1="70" y1="188" x2="500" y2="170"/>
<line x1="170" y1="70" x2="300" y2="140"/><line x1="170" y1="70" x2="430" y2="58"/><line x1="170" y1="70" x2="500" y2="170"/>
<line x1="300" y1="140" x2="430" y2="58"/><line x1="300" y1="140" x2="500" y2="170"/><line x1="430" y1="58" x2="500" y2="170"/>
</g>
<line x1="75.8" y1="180.6" x2="420.8" y2="56" class="s-ray mid" marker-end="url(#m01-r)"/>
<line x1="424.2" y1="65.4" x2="79.2" y2="190" class="s-ray mid" marker-end="url(#m01-r)"/>
<g class="s-wind thick">
<line x1="120" y1="150" x2="140" y2="152" marker-end="url(#m01-w)"/>
<line x1="250" y1="172" x2="272" y2="173" marker-end="url(#m01-w)"/>
<line x1="390" y1="162" x2="414" y2="160" marker-end="url(#m01-w)"/>
<line x1="108" y1="98" x2="138" y2="95" marker-end="url(#m01-w)"/>
<line x1="236" y1="40" x2="272" y2="36" marker-end="url(#m01-w)"/>
<line x1="345" y1="104" x2="379" y2="100" marker-end="url(#m01-w)"/>
<line x1="462" y1="112" x2="500" y2="106" marker-end="url(#m01-w)"/>
<line x1="14" y1="24" x2="44" y2="24" marker-end="url(#m01-w)"/>
</g>
<text x="52" y="28" class="tx-m">wind U(x), different everywhere</text>
<circle cx="70" cy="188" r="6" class="f-ink"/><circle cx="170" cy="70" r="6" class="f-ink"/><circle cx="300" cy="140" r="6" class="f-ink"/><circle cx="430" cy="58" r="6" class="f-ink"/><circle cx="500" cy="170" r="6" class="f-ink"/>
<text x="46" y="178" class="tx tx-b">xᵢ</text>
<text x="440" y="50" class="tx tx-b">xⱼ</text>
<text x="310" y="134" class="tx-m">drone</text>
<text x="82" y="218" class="tx-m">microphone on a mast</text>
<text x="20" y="238" class="tx-m">orange: pulse i→j gives τᵢⱼ, n̂ᵢⱼ (at xⱼ); pulse j→i gives τⱼᵢ, n̂ⱼᵢ (at xᵢ).</text>
<text x="20" y="254" class="tx-m">Every other pair does the same: N nodes give N(N−1) ordered pairs.</text>
</svg></fig>
<connect>A <a href="#/r/toolbox/sonic-anemometer">sonic anemometer</a> does exactly this over about 15 cm, in both directions, to read the wind at a point. Here the same reciprocal principle runs over 300 m and measures a volume.</connect>
<background title="Sonic anemometer" tool="sonic-anemometer"><p>A sonic anemometer has pairs of ultrasonic transducers a few ten centimetres apart. Each pair sends a pulse both ways and times both. The tail-wind pulse is faster than the head-wind pulse, and the difference of the inverse times is the wind along the axis; the sum is the sound speed, hence the temperature. Three axes give the 3D wind at one point, 20 times per second.</p><p>This scheme keeps the principle (reciprocal times) and changes three things: the path is about 2000 times longer (300 m instead of 15 cm), so it averages over space; the many chords of N nodes cross the volume, so the field can be reconstructed; and the arrival directions add the crosswind.</p></background>
<background title="Tomography: from chords to a field"><p>In a medical CT scanner, many X-ray beams through a body each give one number, the line integral of the absorption along the beam; solving all these equations at once yields the absorption at every point (\(\to\) <a href="#/p/7/7.2">7.2</a>). Here a "beam" is a sound chord, and the number it delivers is a line average of the wind and the sound speed (<a href="#/p/4/4.1">4.1</a>). The word <i>tomography</i> (slice-picture) stands for this: invert many line averages into a field.</p></background>
<example title="One chord: 300 m versus 15 cm"><p>\(c=340\ \mathrm{m/s}\), wind along the chord \(U_\parallel=5\ \mathrm{m/s}\), no crosswind.</p>
<div class="tw"><table class="t"><tr><th></th><th>chord 300 m</th><th>anemometer 15 cm</th></tr>
<tr><td>\(\tau_{ij}=L/(c+U_\parallel)\)</td><td>\(300/345=0.8696\ \mathrm s\)</td><td>\(0.15/345=434.8\ \mu\mathrm s\)</td></tr>
<tr><td>\(\tau_{ji}=L/(c-U_\parallel)\)</td><td>\(300/335=0.8955\ \mathrm s\)</td><td>\(0.15/335=447.8\ \mu\mathrm s\)</td></tr>
<tr><td>\(\tau_{ji}-\tau_{ij}\)</td><td>\(26.0\ \mathrm{ms}\)</td><td>\(13.0\ \mu\mathrm s\)</td></tr></table></div>
<p>Both give back the wind: \(\frac L2(1/\tau_{ij}-1/\tau_{ji})=150\,(1.1500-1.1167)\ \mathrm{s^{-1}}\cdot\mathrm m=5.0\ \mathrm{m/s}\) for the long chord. The relative time difference is \(\approx2U_\parallel/c=2.9\,\%\) in both cases: the signal is the ratio wind/sound speed, whatever the length.</p></example>
<numbers><p>Timing precision needed for \(\sigma_D=0.1\ \mathrm{m/s}\) from one pair (independent errors \(\sigma_\tau\) on both times). From \(D=\frac L2(1/\tau_{ij}-1/\tau_{ji})\) and \(\tau\approx L/c\): \(\sigma_D\approx\frac{c^{2}}{2L}\sqrt2\,\sigma_\tau\).</p>
<ul><li>\(L=300\ \mathrm m\): \(\sigma_\tau\approx0.1/(193\cdot1.41)\ \mathrm s\approx0.4\ \mathrm{ms}\) (a path error of 13 cm).</li><li>\(L=0.15\ \mathrm m\): \(\sigma_\tau\approx0.1/(3.9\cdot10^{5}\cdot1.41)\ \mathrm s\approx0.2\ \mu\mathrm s\).</li></ul>
<p>A long chord relaxes the timing requirement by a factor 2000 — at the price of seeing only the chord average. Pulse transit: \(L/c\approx0.9\ \mathrm s\) (assumption A3, <a href="#/p/1/1.4">1.4</a>).</p></numbers>
<watch><ul><li>\(c\) is not a constant: it follows the air temperature (\(c\approx20.05\sqrt{\vartheta/\mathrm K}\ \mathrm{m/s}\)). Wind and sound speed are both unknown; the reverse pulse is what separates them.</li><li>The measured direction \(\hat{\mathbf n}_{ij}\) is the wavefront normal at the receiver, not the direction to the emitter.</li></ul></watch>
</step>

<step status="verified" id="0.2" short="Three levels" title="Your idea in three levels of precision" eqs="" passes="levels 1 → 2 → 3, nested" usedin="2.5 4.1 7.5 8.4">
<does><p>The idea — each node's pulse front is a sphere morphed by wind and temperature, and all fronts must fit <i>one</i> field — exists at three nested levels of precision. The pipeline climbs them: exact formulas for a quick look, one linear solve, then front alignment where needed.</p></does>
<key>
<div class="tw"><table class="t">
<tr><th></th><th>Level 1 · drifting sphere</th><th>Level 2 · linearized chords</th><th>Level 3 · deformable fronts</th></tr>
<tr><td><b>Front is</b></td><td>an exact sphere: radius \(c\,t\), centre \(\mathbf x_i+\mathbf U t\)</td><td>never computed; each datum is a line average of the field</td><td>sphere plus a smooth deformation, \(T_i=T_i^{\mathrm{sphere}}+\sum_k\beta_{ik}\psi_k\)</td></tr>
<tr><td><b>Assumes</b></td><td>uniform \(\mathbf U\), \(c\) along the path</td><td>\(M\ll1\); straight chords (errors \(\sim M^2\))</td><td>only geometric acoustics (A1)</td></tr>
<tr><td><b>Solves</b></td><td>\(U_\parallel,c\) per pair; \(c,\mathbf U\) per node</td><td>one linear system \(\mathbf d=\mathbf G\mathbf m+\boldsymbol\epsilon\) for the whole field</td><td>field and all patterns, alternating</td></tr>
<tr><td><b>Alignment</b></td><td>none: each pair alone</td><td>implicit: all data share one field \(\mathbf m\)</td><td>explicit: all fronts obey one eikonal equation</td></tr>
<tr><td><b>Equations</b></td><td><a href="#/eq/10">(10)</a>–<a href="#/eq/14">(14)</a>, <a href="#/eq/31">(31)</a></td><td><a href="#/eq/21">(21)</a>–<a href="#/eq/30">(30)</a>, <a href="#/eq/44">(44)</a>–<a href="#/eq/46">(46)</a></td><td><a href="#/eq/49">(49)</a>–<a href="#/eq/53">(53)</a></td></tr>
<tr><td><b>On the site</b></td><td><a href="#/p/2/2.5">2.5</a>–<a href="#/p/2/2.7">2.7</a>, <a href="#/p/4/4.5">4.5</a>, quick look <a href="#/p/7/7.5">7.5</a></td><td><a href="#/p/4">Part 4</a> – <a href="#/p/7">Part 7</a></td><td><a href="#/p/8">Part 8</a></td></tr>
</table></div>
</key>
<fig caption="The three levels, schematically. Level 1: spheres whose centres drift (U/c = 0.35 exaggerated; dashed = still air). Level 2: chords through one shared field. Level 3: fronts of two emitters, stretched by gradients (schematic ellipses); at the crossing Q both obey the eikonal equation (7) with the same c and U — one linear equation per front; four or more fronts at a point give the system (51). Purple arrows: front normals n̂.">
<svg viewBox="0 0 600 232" role="img" aria-label="Three panels: drifting spheres, chords through one field, deformed fronts of two emitters crossing at a point">
<defs>
<marker id="m02-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-normal"/></marker>
<marker id="m02-w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-wind"/></marker>
<clipPath id="m02-clip"><rect x="402" y="24" width="196" height="172" class="f-panel"/></clipPath>
</defs>
<line x1="200" y1="8" x2="200" y2="224" class="s-line thin"/><line x1="400" y1="8" x2="400" y2="224" class="s-line thin"/>
<text x="10" y="16" class="tx tx-b">1 · drifting spheres</text>
<text x="210" y="16" class="tx tx-b">2 · chords, one field</text>
<text x="410" y="16" class="tx tx-b">3 · deformable fronts</text>
<circle cx="50" cy="100" r="40" class="s-muted dash thin"/>
<circle cx="64" cy="100" r="40" class="s-sound mid"/>
<circle cx="76.25" cy="100" r="75" class="s-sound mid"/>
<circle cx="50" cy="100" r="4" class="f-ink"/>
<text x="34" y="92" class="tx tx-b">xᵢ</text>
<circle cx="141.2" cy="62.5" r="3.5" class="f-ink"/>
<line x1="141.2" y1="62.5" x2="160.3" y2="51.5" class="s-normal thick" marker-end="url(#m02-n)"/>
<text x="146" y="78" class="tx tx-b">P</text>
<text x="160" y="46" class="tx f-normal tx-b">n̂</text>
<line x1="10" y1="206" x2="40" y2="206" class="s-wind thick" marker-end="url(#m02-w)"/>
<text x="46" y="210" class="tx-m">U (exaggerated)</text>
<g class="s-line thin"><line x1="225" y1="60" x2="370" y2="105"/><line x1="225" y1="150" x2="370" y2="105"/><line x1="225" y1="60" x2="225" y2="150"/></g>
<g class="s-wind thick">
<line x1="262" y1="92" x2="292" y2="90" marker-end="url(#m02-w)"/>
<line x1="300" y1="128" x2="328" y2="130" marker-end="url(#m02-w)"/>
<line x1="320" y1="72" x2="350" y2="70" marker-end="url(#m02-w)"/>
<line x1="252" y1="122" x2="278" y2="123" marker-end="url(#m02-w)"/>
</g>
<circle cx="225" cy="60" r="5" class="f-ink"/><circle cx="225" cy="150" r="5" class="f-ink"/><circle cx="370" cy="105" r="5" class="f-ink"/>
<text x="210" y="212" class="tx-m">one field (U, C) for all chords</text>
<g clip-path="url(#m02-clip)">
<ellipse cx="437" cy="148" rx="45" ry="36" class="s-sound mid"/>
<ellipse cx="452" cy="146" rx="90" ry="72" class="s-sound mid"/>
<ellipse cx="578" cy="48" rx="40" ry="33" class="s-sound mid dash"/>
<ellipse cx="586" cy="46" rx="80" ry="66" class="s-sound mid dash"/>
<ellipse cx="594" cy="44" rx="120" ry="99" class="s-sound mid dash"/>
</g>
<circle cx="425" cy="150" r="4" class="f-ink"/><circle cx="570" cy="50" r="4" class="f-ink"/>
<text x="409" y="166" class="tx tx-b">A</text><text x="552" y="44" class="tx tx-b">B</text>
<line x1="481.3" y1="77.9" x2="487.7" y2="54.8" class="s-normal thick" marker-end="url(#m02-n)"/>
<line x1="481.3" y1="77.9" x2="459.3" y2="87.6" class="s-normal thick" marker-end="url(#m02-n)"/>
<circle cx="481.3" cy="77.9" r="3.5" class="f-ink"/>
<text x="486" y="94" class="tx tx-b">Q</text>
<text x="410" y="212" class="tx-m">at Q both fronts obey (7)</text>
<text x="410" y="226" class="tx-m">with the same c and U</text>
</svg></fig>
<demo name="fronts"></demo>
<connect>Level 2 is the small-disturbance idea of linearized aerodynamics: solve the exact problem once for a simple base state (still air) and keep first order in the Mach number. Level 3 is the next-order correction.</connect>
<derive>
<p><b>Goal:</b> show that the three levels are nested approximations of one object, the solution of the eikonal equation <a href="#/eq/7">(7)</a>, and where "alignment" comes from.</p>
<ol class="chain">
<li><div class="m">\[c\,|\nabla T_i|+\mathbf U\cdot\nabla T_i=1,\qquad T_i(\mathbf x_i)=0,\qquad i=1,\dots,N\]</div><div class="why">The exact statement within geometric acoustics (A1): one arrival-time pattern \(T_i\) per emitter, all with the <b>same</b> \(c(\mathbf x)\), \(\mathbf U(\mathbf x)\) (<a href="#/p/2/2.3">2.3</a>). Level 3 works with this equation as it stands.</div></li>
<li><div class="m">\[v=U_\parallel+c_\perp,\qquad T_i(\mathbf x)=\frac{r}{v},\qquad r=|\mathbf x-\mathbf x_i|\]</div><div class="why">Level 1. In uniform fields the ray from the emitter is a straight line; the pulse that reaches \(\mathbf x\) moves along \(\hat{\mathbf r}\) with the speed \(v\) for which \(|v\hat{\mathbf r}-\mathbf U|=c\) (its velocity relative to the air has length \(c\)). With \(U_\parallel=\mathbf U\cdot\hat{\mathbf r}\) and squaring, \(v^2-2vU_\parallel+|\mathbf U|^2=c^2\) with the positive root \(v=U_\parallel+\sqrt{c^2-U_\perp^2}\) (<a href="#/r/toolbox/quadratic-roots">picking the physical root</a>). With \(r=L\) this is <a href="#/eq/12">(12)</a>; <a href="#/p/2/2.5">2.5</a> derives it in full.</div></li>
<li><div class="m">\[c=c_0+\delta c,\quad \frac{\lvert\delta c\rvert}{c_0},\ \frac{|\mathbf U|}{c_0}\lesssim M\approx0.03:\qquad
v=c_0+\delta c+U_\parallel+O(M^2c_0)\]</div><div class="why"><a href="#/r/toolbox/taylor">Taylor expansion</a> of \(c_\perp=\sqrt{c^2-U_\perp^2}\approx c-U_\perp^2/2c\) (<a href="#/eq/25">(25)</a>): the crosswind enters only at second order, size \(U_\perp^2/2c_0\approx0.09\ \mathrm{m/s}\) for 8 m/s.</div></li>
<li><div class="m">\[T_i=\frac{r}{c_0}\Big(1-\frac{\delta c+U_\parallel}{c_0}\Big)+O(M^2)\]</div><div class="why">Insert into step 2 and expand \(1/(1+x)\approx1-x\) with \(x=(\delta c+U_\parallel)/c_0\), dropping \(x^2\approx10^{-3}\). For uniform fields this is exactly the chord formula <a href="#/eq/23">(23)</a>: <b>level 1 is, to first order, the uniform special case of level 2</b>.</div></li>
<li><div class="m">\[\tau_{ij}\approx\frac{L}{c_0}-\frac1{c_0^{2}}\int_0^{L}\big(\delta c+\mathbf U\cdot\hat{\mathbf t}\big)\,\mathrm ds\]</div><div class="why">Level 2. For non-uniform fields the same first-order result follows directly from (7) by linearizing about still air (<a href="#/p/4/4.1">4.1</a>): the uniform value is replaced by an integral along the chord. The datum is a <b>linear functional</b> of \((\delta c,\mathbf U)\); stacked over all pairs and directions: \(\mathbf d=\mathbf G\mathbf m+\boldsymbol\epsilon\), <a href="#/eq/44">(44)</a>.</div></li>
<li><div class="m">\[\text{level 2:}\ \ T_i\ \text{is a functional of}\ (\delta c,\mathbf U)\quad\Longrightarrow\quad\text{no free pattern}\]</div><div class="why">Why alignment is <b>implicit</b> at level 2: the pattern of every emitter is computed from the same coefficient vector \(\mathbf m\), so the fronts cannot disagree with each other (to first order). There is nothing to align.</div></li>
<li><div class="m">\[T_i=T_i^{\mathrm{sphere}}+\sum_k\beta_{ik}\,\psi_k(\mathbf x),\qquad
\begin{pmatrix}|\nabla T_1|&\nabla T_1^{\mathsf T}\\\vdots&\vdots\\|\nabla T_N|&\nabla T_N^{\mathsf T}\end{pmatrix}\begin{pmatrix}c\\\mathbf U\end{pmatrix}=\begin{pmatrix}1\\\vdots\\1\end{pmatrix}\]</div><div class="why">Level 3. The first term is the exact level-1 sphere with the emitter's own \(c\), \(\mathbf U\) (<a href="#/eq/49">(49)</a>); the deformation carries everything else: the non-uniformity of the field (first order, which level 2 handles by chord integrals) and what level 2 drops (second order in \(M\), bent rays). Now each \(T_i\) is a free function, so nothing forces the patterns to agree: that is imposed by (7) at every point, one linear equation per emitter in the unknowns \((c,\mathbf U)\) (<a href="#/eq/51">(51)</a>; <a href="#/p/8/8.4">8.4</a>).</div></li>
</ol>
<p>Cost grows with the level: level 1 is a formula, level 2 one linear solve, level 3 an eikonal solve per emitter inside an iteration. The pipeline therefore runs them in this order and stops as soon as the residuals are at noise level (<a href="#/p/9/9.1">9.1</a>).</p>
</derive>
<example title="Where the three phrases of the idea land"><ul>
<li><i>"Every node emits a pulse."</i> Emitter \(i\) has its own pattern \(T_i\); its data are \(\tau_{ij}=T_i(\mathbf x_j)\), \(\mathbf p_{ij}=\nabla T_i(\mathbf x_j)\), <a href="#/eq/15">(15)</a>.</li>
<li><i>"Each front is an expanding sphere morphed by wind and temperature."</i> Level 1: the wind drifts the centre, the sound speed sets the radius, <a href="#/eq/10">(10)</a>. Level 3: uniform wind drifts the sphere, a sound-speed gradient accelerates the drift, strain stretches it into an ellipsoid, <a href="#/eq/50">(50)</a>.</li>
<li><i>"All fronts must be consistent with one field."</i> Level 2: all data are functionals of one coefficient vector \(\mathbf m\). Level 3: (51) at every point.</li></ul></example>
<numbers><p>What each level leaves out, for \(L=300\ \mathrm m\), \(c_0=340\ \mathrm{m/s}\), \(|\mathbf U|=10\ \mathrm{m/s}\):</p>
<ul><li>Level 2 drops terms of order \(M^2c_0=|\mathbf U|^2/c_0\approx0.3\ \mathrm{m/s}\) (<a href="#/eq/48">(48)</a>); in the wind combination they cancel (<a href="#/p/5/5.2">5.2</a>), in direction data they remain.</li>
<li>Ray bending: the mid-chord sag is \(s_{\mathrm{mid}}=L^2\kappa/8\) with \(\kappa=|\partial_e(c+U_\parallel)|/c_0\). A lapse-rate gradient \(0.006\ \mathrm{s^{-1}}\) gives \(0.2\ \mathrm m\); a strong shear \(0.05\ \mathrm{s^{-1}}\) gives \(1.7\ \mathrm m\). Both are far below the resolution \(\Delta\approx70\ \mathrm m\) (<a href="#/p/6/6.1">6.1</a>).</li>
<li>Level 1 on a non-uniform field returns some mixture of local and chord-mean values; it is only a first estimate.</li></ul></numbers>
<watch><ul><li>The levels are not rival methods: level 2 reproduces level 1 to first order for uniform fields, and level 3 contains both. Use the exact formulas as a quick look and test case, level 2 as the workhorse, level 3 only where the residuals demand it.</li><li>"Alignment" is not extra physics at levels 1–2; it appears as an explicit step only at level 3.</li></ul></watch>
</step>

<step status="verified" id="0.3" short="What data say" title="What each measurement tells you" eqs="" passes="data ↔ field functionals" usedin="3.1 4.2 4.4 4.5">
<does><p>Each ordered pair delivers four numbers: one arrival time, two direction components, one local slowness. Each family responds to a <b>different</b> part of the field, and the reverse pulse is what separates wind from sound speed and crosswind from shear. The inversion needs all of them.</p></does>
<key>
<div class="tw"><table class="t">
<tr><th>Datum</th><th>What it is</th><th>What it measures</th><th>Equations</th><th>Steps</th></tr>
<tr><td>\(\tau_{ij},\ \tau_{ji}\)<br>(1 number per ordered pair)</td><td>arrival times of the pulses in both directions</td><td><b>Difference</b> of inverse times: along-chord wind \(D\). <b>Sum</b>: chord-mean sound speed \(S\).</td><td><a href="#/eq/23">(23)</a>–<a href="#/eq/25">(25)</a></td><td><a href="#/p/4/4.1">4.1</a>, <a href="#/p/4/4.2">4.2</a></td></tr>
<tr><td>\(\hat{\mathbf n}_{ij},\ \hat{\mathbf n}_{ji}\)<br>(2 numbers each)</td><td>unit normal of the arriving front, seen by an array</td><td><b>Sum</b>: chord-mean crosswind. <b>Difference</b>: chord-integrated shear \(\partial_eU_\parallel\) (transverse change of the along-chord wind). Both are contaminated by the transverse gradient of the sound speed.</td><td><a href="#/eq/27">(27)</a>–<a href="#/eq/30">(30)</a></td><td><a href="#/p/4/4.3">4.3</a>, <a href="#/p/4/4.4">4.4</a></td></tr>
<tr><td>\(|\mathbf p_{ij}|\)<br>(1 number)</td><td>length of the slowness vector, \(1/\)(phase speed)</td><td>the <b>local</b> value \(c+\mathbf U\cdot\hat{\mathbf n}\) at the receiver. With enough different arrival directions the node is a virtual anemometer for \(c,\mathbf U\) at its own position.</td><td><a href="#/eq/8">(8)</a>, <a href="#/eq/31">(31)</a></td><td><a href="#/p/2/2.3">2.3</a>, <a href="#/p/4/4.5">4.5</a></td></tr>
</table></div>
\[D_{ij}=\frac L2\Big(\frac1{\tau_{ij}}-\frac1{\tau_{ji}}\Big)=\big\langle\mathbf U\cdot\hat{\mathbf t}\big\rangle_{ij},\qquad
S_{ij}=\frac L2\Big(\frac1{\tau_{ij}}+\frac1{\tau_{ji}}\Big)\approx\big\langle c\big\rangle_{ij}\]
\[-\frac{c_0}{2}\big(\hat{\mathbf n}_{ij}+\hat{\mathbf n}_{ji}\big)\cdot\mathbf e\approx\big\langle\mathbf U\cdot\mathbf e\big\rangle_{ij}+\tfrac12\!\int_0^L\!\partial_e\,\delta c\,\mathrm ds+\dots,\qquad
-c_0\big(\hat{\mathbf n}_{ij}-\hat{\mathbf n}_{ji}\big)\cdot\mathbf e\approx\int_0^L\!\partial_eU_\parallel\,\mathrm ds+\dots\]
\[c(\mathbf x_j)+\mathbf U(\mathbf x_j)\cdot\hat{\mathbf n}_{ij}=\frac1{|\mathbf p_{ij}|}\qquad(i\neq j)\]
<p>Here \(\mathbf e\perp\hat{\mathbf t}\) is a unit vector across the chord, \(\partial_e=\mathbf e\cdot\nabla\), \(\langle\cdot\rangle_{ij}\) the average along the chord, and "\(\dots\)" a term with the antisymmetric weight \(2s/L-1\) (shear in the sum, sound-speed gradient in the difference) that vanishes for linear fields; the exact forms <a href="#/eq/29">(29)</a>, <a href="#/eq/30">(30)</a> are in <a href="#/p/4/4.4">4.4</a>. Counts: 3 path data and 1 local datum per ordered pair, \(3N(N-1)\) and \(N(N-1)\) per shot, <a href="#/eq/20">(20)</a>.</p>
</key>
<pdfnote><p>The PDF says four or more <i>non-coplanar</i> arrival directions turn a node into an anemometer. That is not sufficient: the system with rows \((1,\hat{\mathbf n}^{\mathsf T})\) is singular whenever all arrival directions lie on one circle of the unit sphere, e.g. all pulses arrive at the same elevation. Correct: \(\operatorname{rank}[\,1\ \ \hat{\mathbf n}^{\mathsf T}]=4\). Details and the null vector in <a href="#/p/4/4.5">4.5</a>.</p></pdfnote>
<fig caption="What the two directions of a pair show about the transverse field (angles exaggerated about 10 times; the real tilt for 8 m/s is 1.4°). e points up across the chord. Left: crosswind only; both arriving fronts tilt the same way, so the sum measures it. Right: wind along the chord that grows with e (shear); the fronts tilt in opposite ways, so the difference measures it. n̂ᵢⱼ arrives at xⱼ, n̂ⱼᵢ at xᵢ.">
<svg viewBox="0 0 600 210" role="img" aria-label="Front normals at both ends of a chord: same tilt for crosswind, opposite tilt for shear">
<defs>
<marker id="m03-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-normal"/></marker>
<marker id="m03-w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-wind"/></marker>
</defs>
<line x1="300" y1="8" x2="300" y2="200" class="s-line thin"/>
<text x="10" y="18" class="tx tx-b">crosswind U⊥ only</text>
<text x="310" y="18" class="tx tx-b">shear ∂ₑU∥ only</text>
<line x1="40" y1="110" x2="260" y2="110" class="s-ray mid"/>
<line x1="88.5" y1="97.9" x2="40" y2="110" class="s-normal thick" marker-end="url(#m03-n)"/>
<line x1="211.5" y1="97.9" x2="260" y2="110" class="s-normal thick" marker-end="url(#m03-n)"/>
<line x1="100" y1="172" x2="100" y2="146" class="s-wind thick" marker-end="url(#m03-w)"/>
<line x1="150" y1="172" x2="150" y2="146" class="s-wind thick" marker-end="url(#m03-w)"/>
<line x1="200" y1="172" x2="200" y2="146" class="s-wind thick" marker-end="url(#m03-w)"/>
<circle cx="40" cy="110" r="5" class="f-ink"/><circle cx="260" cy="110" r="5" class="f-ink"/>
<text x="30" y="132" class="tx tx-b">xᵢ</text><text x="252" y="132" class="tx tx-b">xⱼ</text>
<text x="92" y="92" class="tx f-normal tx-b">n̂ⱼᵢ</text><text x="196" y="92" class="tx f-normal tx-b">n̂ᵢⱼ</text>
<text x="212" y="166" class="tx-m">U ⟂ chord</text>
<text x="40" y="198" class="tx-m">both tilt towards −e: sum → crosswind</text>
<line x1="340" y1="110" x2="560" y2="110" class="s-ray mid"/>
<line x1="388.5" y1="122.1" x2="340" y2="110" class="s-normal thick" marker-end="url(#m03-n)"/>
<line x1="511.5" y1="97.9" x2="560" y2="110" class="s-normal thick" marker-end="url(#m03-n)"/>
<line x1="430" y1="44" x2="466" y2="44" class="s-wind thick" marker-end="url(#m03-w)"/>
<line x1="430" y1="72" x2="448" y2="72" class="s-wind thick" marker-end="url(#m03-w)"/>
<line x1="470" y1="148" x2="452" y2="148" class="s-wind thick" marker-end="url(#m03-w)"/>
<line x1="480" y1="176" x2="444" y2="176" class="s-wind thick" marker-end="url(#m03-w)"/>
<circle cx="340" cy="110" r="5" class="f-ink"/><circle cx="560" cy="110" r="5" class="f-ink"/>
<text x="330" y="100" class="tx tx-b">xᵢ</text><text x="552" y="132" class="tx tx-b">xⱼ</text>
<text x="394" y="138" class="tx f-normal tx-b">n̂ⱼᵢ</text><text x="496" y="92" class="tx f-normal tx-b">n̂ᵢⱼ</text>
<text x="490" y="54" class="tx-m">U∥ grows with e</text>
<text x="340" y="198" class="tx-m">opposite tilts: difference → shear</text>
</svg></fig>
<connect>Sum and difference of the two reciprocal readings are the even and odd parts under reversing the pulse direction: crosswind and \(\delta c\) do not flip with the direction, the along-chord wind (and its shear) does.</connect>
<derive>
<p><b>Goal:</b> see why sums and differences of the reciprocal data isolate different fields (full derivations in <a href="#/p/4">Part 4</a>).</p>
<ol class="chain">
<li><div class="m">\[w_{ij}=\delta c+\mathbf U\cdot\hat{\mathbf t},\qquad w_{ji}=\delta c-\mathbf U\cdot\hat{\mathbf t}\]</div><div class="why">The pulse from \(j\) to \(i\) travels along \(-\hat{\mathbf t}\): the wind component along its path flips sign, the sound-speed deviation does not.</div></li>
<li><div class="m">\[\tau_{ij}\approx\frac{L}{c_0}\Big(1-\frac{\langle w_{ij}\rangle}{c_0}\Big)\;\Longrightarrow\;\frac1{\tau_{ij}}\approx\frac{c_0}{L}\Big(1+\frac{\langle w_{ij}\rangle}{c_0}\Big)\]</div><div class="why">Travel time (23), then invert with \(1/(1-x)\approx1+x\), dropping \(x^2\sim10^{-3}\).</div></li>
<li><div class="m">\[\frac L2\Big(\frac1{\tau_{ij}}-\frac1{\tau_{ji}}\Big)=\tfrac12\big(\langle w_{ij}\rangle-\langle w_{ji}\rangle\big)=\langle\mathbf U\cdot\hat{\mathbf t}\rangle,\quad
\frac L2\Big(\frac1{\tau_{ij}}+\frac1{\tau_{ji}}\Big)=c_0+\langle\delta c\rangle\]</div><div class="why">Subtract and add the two lines of step 2. The \(\delta c\) terms cancel in the difference, the wind terms cancel in the sum: this is (24). The sum has a small crosswind correction, (25).</div></li>
<li><div class="m">\[-c_0\,\hat{\mathbf n}_{ij}\cdot\mathbf e=\langle\mathbf U\cdot\mathbf e\rangle+\int_0^L\tfrac sL\,\partial_e\big(\delta c+U_\parallel\big)\mathrm ds,\quad
-c_0\,\hat{\mathbf n}_{ji}\cdot\mathbf e=\langle\mathbf U\cdot\mathbf e\rangle+\int_0^L\big(1-\tfrac sL\big)\,\partial_e\big(\delta c-U_\parallel\big)\mathrm ds\]</div><div class="why">The direction kernels (27) and (28) (<a href="#/p/4/4.3">4.3</a>, <a href="#/p/4/4.4">4.4</a>). The weight \(s/L\) grows towards the receiver: shifting the receiver sideways pivots the chord about the emitter and moves the chord point at distance \(s\) by \(s/L\) of the shift, so gradients near the receiver tilt the arriving front most. The crosswind term is the same in both lines: the vector \(\mathbf e\) is the same and the average is over the same chord.</div></li>
<li><div class="m">\[\text{sum:}\ \ 2\langle\mathbf U\cdot\mathbf e\rangle+\int_0^L\partial_e\delta c\,\mathrm ds+\int_0^L\big(\tfrac{2s}L-1\big)\partial_eU_\parallel\,\mathrm ds\]</div><div class="why">Add the two lines of step 4. The weights of \(\partial_e\delta c\) are \(\tfrac sL+1-\tfrac sL=1\); those of \(\partial_eU_\parallel\) are \(\tfrac sL-(1-\tfrac sL)=\tfrac{2s}L-1\). Half of it is <a href="#/eq/29">(29)</a>: the crosswind plus half the transverse sound-speed gradient plus a small shear term that is antisymmetric along the chord.</div></li>
<li><div class="m">\[\text{difference:}\ \ \int_0^L\partial_eU_\parallel\,\mathrm ds+\int_0^L\big(\tfrac{2s}L-1\big)\partial_e\delta c\,\mathrm ds\]</div><div class="why">Subtract: the crosswind cancels; the weights of \(\partial_eU_\parallel\) are \(\tfrac sL+1-\tfrac sL=1\), those of \(\partial_e\delta c\) are \(\tfrac{2s}L-1\). This is <a href="#/eq/30">(30)</a>.</div></li>
<li><div class="m">\[c+\mathbf U\cdot\hat{\mathbf n}=\frac1{|\nabla T_i|}\quad\text{at }\mathbf x=\mathbf x_j\]</div><div class="why">The third datum needs no kernel: (8) holds exactly at the receiver, so \(1/|\mathbf p_{ij}|\) is the phase speed there, a point value of the unknowns (<a href="#/p/2/2.3">2.3</a>). Several arrivals with different \(\hat{\mathbf n}\) give several equations for the four numbers \((c,\mathbf U)\) at that point: <a href="#/eq/31">(31)</a>.</div></li>
</ol>
</derive>
<background title="Why the confounding matters" tool="refraction"><p>A transverse sound-speed gradient \(\partial_e\delta c\) refracts the front and tilts the arriving normals the same way a crosswind does: for linear fields the direction sum <a href="#/eq/29">(29)</a> is \(\mathbf U(\mathbf M)\cdot\mathbf e+\tfrac L2\,\mathbf g\cdot\mathbf e\) (<a href="#/eq/33">(33)</a>), so a gradient \(\mathbf g\cdot\mathbf e\) is indistinguishable there from a crosswind \(\tfrac L2\,\mathbf g\cdot\mathbf e\). With the dry-adiabatic lapse rate \(\partial_z\vartheta=-0.01\ \mathrm{K/m}\): \(\partial_zc=\tfrac{c}{2\vartheta}\partial_z\vartheta\approx-0.006\ \mathrm{s^{-1}}\) (with \(\vartheta\approx288\ \mathrm K\)). On a horizontal 300 m chord (so \(\mathbf e\) is vertical) the mimicked crosswind is \(\tfrac L2|\partial_zc|\approx0.9\ \mathrm{m/s}\), large against the target accuracy of 0.1 m/s. Hence \(\delta c\) is a co-unknown, not a nuisance to be set to zero.</p></background>
<example title="Cone caveat: when a node cannot see its own vertical wind"><p>Rows \((1,\hat{\mathbf n}^{\mathsf T})\) with all arrivals at the same elevation \(\gamma_0\): every \(\hat{\mathbf n}\) satisfies \(\hat{\mathbf n}\cdot\hat{\mathbf z}=\sin\gamma_0\). Then \((\delta c,\delta\mathbf U)=(-s\sin\gamma_0,\ s\,\hat{\mathbf z})\) gives \(\delta c+\delta\mathbf U\cdot\hat{\mathbf n}=s(\,-\sin\gamma_0+\sin\gamma_0)=0\) for every row: a vertical wind \(s\) and a sound-speed change \(-s\sin\gamma_0\) cannot be told apart. Exactly singular is e.g. a node at the centre of a ring of drones at one height; nearly singular is the common case of drones at one height and similar distances, whose elevations barely differ, so the vertical wind is poorly determined. Arrivals from clearly different elevations (nodes at other heights) lift it (<a href="#/p/4/4.5">4.5</a>).</p></example>
<numbers><p>Sizes for \(L=300\ \mathrm m\), \(c_0=340\ \mathrm{m/s}\): the tilt of a front by 8 m/s crosswind is \(8/340=0.0235\ \mathrm{rad}=1.35^\circ\); a 1 m/s change of crosswind tilts by \(0.17^\circ\), so the array must resolve about \(3\cdot10^{-3}\) rad. Element spacing \(b\) and timing precision \(\sigma_{\Delta t}\) set \(\sigma_{\hat n}\approx c\,\sigma_{\Delta t}/b\) (<a href="#/eq/19">(19)</a>): \(b=0.5\ \mathrm m\) and \(\sigma_{\Delta t}=5\ \mu\mathrm s\) give \(3.4\cdot10^{-3}\) rad, i.e. about 1 m/s per single datum before averaging.</p></numbers>
<watch><ul><li>Travel times alone see only the along-chord wind; crosswind and shear exist only in the direction data.</li><li>\(|\mathbf p_{ij}|\) is a point value at the receiver, not a chord average.</li></ul></watch>
</step>

<step status="verified" id="0.4" short="Why linear" title="Why the inversion is (mostly) linear" eqs="" passes="linear data → one solve" usedin="4.1 5.1 5.2 7.2">
<does><p>Wind and sound speed enter the data <b>linearly</b> to first order in \(M\): the eikonal equation is linear in them, first-order data are line integrals, and the time average of a linear functional is the functional of the average. So window-mean data give the mean field in one linear solve.</p></does>
<key>
<div class="tw"><table class="t">
<tr><th>Statement</th><th>Linear in</th><th>Status</th></tr>
<tr><td>\(c\,|\nabla T_i|+\mathbf U\cdot\nabla T_i=1\) <a href="#/eq/7">(7)</a>, pattern \(T_i\) fixed</td><td>\(c,\ \mathbf U\) pointwise</td><td>exact</td></tr>
<tr><td>\(1/\tau=(c_\perp+U_\parallel)/L\) <a href="#/eq/12">(12)</a>, uniform fields</td><td>\(c,\ U_\parallel\), up to the crosswind term \(c_\perp-c\approx-U_\perp^2/2c\)</td><td>exact</td></tr>
<tr><td>\(\tau_{ij}\approx\frac{L}{c_0}-\frac1{c_0^2}\int_0^L(\delta c+\mathbf U\cdot\hat{\mathbf t})\,\mathrm ds\) <a href="#/eq/23">(23)</a></td><td>\(\delta c,\ \mathbf U\) along the chord</td><td>first order in \(M\)</td></tr>
<tr><td>direction kernel <a href="#/eq/27">(27)</a></td><td>\(\delta c,\ \mathbf U\) and their transverse derivatives</td><td>first order in \(M\)</td></tr>
<tr><td>\(c(\mathbf x_j)+\mathbf U(\mathbf x_j)\cdot\hat{\mathbf n}_{ij}=1/|\mathbf p_{ij}|\) <a href="#/eq/31">(31)</a></td><td>\(c,\ \mathbf U\) at the node</td><td>exact in \(c,\mathbf U\)</td></tr>
</table></div>
\[\overline{\int_0^{L}q(\mathbf x_i+s\hat{\mathbf t},t)\,\mathrm ds}=\int_0^{L}\overline{q}(\mathbf x_i+s\hat{\mathbf t})\,\mathrm ds
\qquad\Longrightarrow\qquad \text{window-mean data}=\text{kernel applied to the mean field}\]
</key>
<connect>The same trade as in linearized aerodynamics or in small oscillations: solve exactly about a simple base state, keep the first-order response, and check by how much the neglected terms (here \(\sim M^2\approx10^{-3}\)) matter.</connect>
<derive>
<p><b>Goal:</b> see exactly where the problem is linear, where it is not, and how large the nonlinear remainder is.</p>
<ol class="chain">
<li><div class="m">\[a\,c+\mathbf b\cdot\mathbf U=1,\qquad a=|\nabla T_i(\mathbf x)|,\quad\mathbf b=\nabla T_i(\mathbf x)\]</div><div class="why">The eikonal equation <a href="#/eq/7">(7)</a> at one point, with the pattern \(T_i\) <i>given</i>: \(a\) and \(\mathbf b\) are known numbers, the unknowns \((c,\mathbf U)\) enter linearly. Four fronts at the same point give four equations (<a href="#/eq/51">(51)</a>).</div></li>
<li><div class="m">\[\tau=\frac{L}{c+U_\parallel}\qquad\text{(nonlinear in }c,U_\parallel\text{)}\]</div><div class="why">But the pattern is itself <b>determined by</b> the field: the travel time is the solution of (7), and for a uniform field (12) with no crosswind it is a ratio. So the complete problem "field \(\to\) data" is nonlinear; the linearity is not automatic.</div></li>
<li><div class="m">\[|\nabla T_i|=\Big|\frac{\hat{\mathbf t}}{c_0}+\mathbf g\Big|=\frac1{c_0}+\hat{\mathbf t}\cdot\mathbf g+\frac{c_0}{2}\,|\mathbf g_\perp|^2+O(M^3),\qquad \mathbf g=\nabla T_i^{(1)}\]</div><div class="why">Write \(T_i=|\mathbf x-\mathbf x_i|/c_0+T_i^{(1)}\) (<a href="#/eq/21">(21)</a>; \(\mathbf g\sim M/c_0\) is small). Square the vector, \(1/c_0^2+2\,\hat{\mathbf t}\cdot\mathbf g/c_0+|\mathbf g|^2\), and <a href="#/r/toolbox/taylor">Taylor-expand</a> the root \(\sqrt{1+x}\approx1+\tfrac x2-\tfrac{x^2}8\); \(\mathbf g_\perp=\mathbf g-(\hat{\mathbf t}\cdot\mathbf g)\hat{\mathbf t}\). The PDF's (21) keeps the first two terms.</div></li>
<li><div class="m">\[\hat{\mathbf t}\cdot\mathbf g=-\frac{\delta c+\mathbf U\cdot\hat{\mathbf t}}{c_0^{2}}\qquad\text{dropping}\quad \delta c\,\hat{\mathbf t}\cdot\mathbf g,\ \ \mathbf U\cdot\mathbf g,\ \ \tfrac{c_0^2}{2}|\mathbf g_\perp|^2\]</div><div class="why">Insert step 3 and \(c=c_0+\delta c\) into (7) and collect by order. First order: \(c_0\,\hat{\mathbf t}\cdot\mathbf g+\delta c/c_0+\mathbf U\cdot\hat{\mathbf t}/c_0=0\), which is <a href="#/eq/22">(22)</a>. The three dropped terms are all products of two small quantities, of size \(M^2\approx10^{-3}\) against the leading \(1\); they are the whole second-order nonlinearity of the model.</div></li>
<li><div class="m">\[\tau_{ij}=\frac L{c_0}-\frac1{c_0^2}\int_0^L(\delta c+\mathbf U\cdot\hat{\mathbf t})\,\mathrm ds\]</div><div class="why">\(\hat{\mathbf t}\cdot\nabla\) is the derivative along the straight line from the emitter, so (22) is an ordinary differential equation for \(T_i^{(1)}\) with \(T_i^{(1)}(\mathbf x_i)=0\); integrate. The line is the <i>straight</i> chord because the corrections of a curved path change \(\tau\) only at second order (<a href="#/r/toolbox/fermat">Fermat's principle</a>, <a href="#/p/4/4.1">4.1</a>). The result <a href="#/eq/23">(23)</a> is a linear functional of \((\delta c,\mathbf U)\).</div></li>
<li><div class="m">\[\overline{\tau_{ij}}=\frac L{c_0}-\frac1{c_0^2}\int_0^L\big(\overline{\delta c}+\overline{\mathbf U}\cdot\hat{\mathbf t}\big)\,\mathrm ds\]</div><div class="why">The window mean \(\frac1T\int\cdots\mathrm dt\) and the chord integral \(\int\cdots\mathrm ds\) are both linear and act on different variables, so for continuous integrands they can be exchanged (Fubini's theorem on the product of the two intervals; the window average is the <a href="#/r/toolbox/reynolds">Reynolds average</a> of <a href="#/p/5/5.1">5.1</a>). The mean data therefore see the <i>mean</i> field \(\mathbf U\), \(C\), exactly as <a href="#/eq/35">(35)</a> defines them. Turbulence enters only through the dropped quadratic terms of step 4.</div></li>
<li><div class="m">\[\overline{\Big(\frac1{|\mathbf p|}\Big)}=\overline c+\overline{\mathbf U\cdot\hat{\mathbf n}}\ \ \text{is linear};\qquad \overline{|\mathbf p|}\ \ \text{is not}\]</div><div class="why">Node data: average the quantity that is linear in the field, the inverse slowness magnitude, not the slowness itself (the mean of \(1/x\) is not \(1/\)mean of \(x\)). The same reasoning picks \(1/\tau\) rather than \(\tau\) for the reciprocal combinations: the second-order term of \(1/\tau\) is \(-\mathrm{Var}_{ij}(w)/c_0^2\) (with \(w=\delta c\pm u_\parallel\) along the chord), zero for a uniform field and cancelled in \(D\) up to the small covariance of <a href="#/p/5/5.2">5.2</a>.</div></li>
<li><div class="m">\[\mathbf d=\mathbf G\,\mathbf m+\boldsymbol\epsilon\]</div><div class="why">Expand \(\delta c\) and \(\mathbf U\) in basis functions \(\mathbf m\) (<a href="#/p/7/7.1">7.1</a>) and apply the kernel of each datum to each basis function: one matrix \(\mathbf G\). This is <a href="#/eq/44">(44)</a>; everything of Part 7 follows from this one equation.</div></li>
</ol>
<p><b>What stays nonlinear.</b> (a) The terms of order \(M^2\): \(|\mathbf U|^2/c_0\approx0.3\ \mathrm{m/s}\) for 10 m/s; the crosswind part in \(S\) is kept in the model as <a href="#/eq/25">(25)</a>. (b) Ray bending: the chord kernels evaluate the field on the straight line. (c) The patterns \(T_i\) themselves when they are treated as unknowns: <a href="#/p/8">Part 8</a>.</p>
</derive>
<example title="Numbers: one chord, exact versus linear"><p>\(L=300\ \mathrm m\), \(c_0=c=340\ \mathrm{m/s}\), uniform tail wind \(U_\parallel=10\ \mathrm{m/s}\) (\(\varepsilon=10/340=0.02941\)).</p>
<ul><li>Exact: \(\tau=300/350=0.857143\ \mathrm s\). Linear (23): \(\tau\approx0.882353\,(1-0.029412)=0.856401\ \mathrm s\). Error \(0.74\ \mathrm{ms}=\frac{L}{c_0}\,\frac{\varepsilon^2}{1+\varepsilon}\approx8.4\cdot10^{-4}\,\frac L{c_0}\) — about twice the 0.4 ms timing precision of <a href="#/p/0/0.1">0.1</a>, so single travel times must be linearized with care.</li>
<li>Inverse time, exact: \(1/\tau=350/300=1.166667\ \mathrm{s^{-1}}\). Linear (24): \(\tfrac{c_0}{L}(1+\varepsilon)=1.133333\,(1.029412)=1.166667\ \mathrm{s^{-1}}\). Error \(0\) for a uniform field.</li></ul>
<p>Hence the scheme linearizes the <i>inverse</i> time (<a href="#/eq/24">(24)</a>). It is the variable in which the physics is almost exactly linear.</p></example>
<watch><ul><li>"Linear" refers to the unknown fields \(\delta c,\mathbf U\), not to the geometry: the kernels depend on node positions and chord directions in a nonlinear way, but those are known.</li><li>Linear does not mean identifiable. Travel times see a gradient (potential) wind only through its potential at the nodes (<a href="#/p/6/6.2">6.2</a>); linearity only makes the question answerable by linear algebra.</li></ul></watch>
</step>

<step status="verified" id="0.5" short="Result map" title="Map of the key results" eqs="" usedin="9.1">
<does><p>One graph of how the key equations follow from each other: from the wave equation through the eikonal equation to the linear system and the Bayesian solution, with the exact special cases and the front alignment branching off. Use it to see where any later step sits.</p></does>
<key>
<div class="tw"><table class="t">
<tr><th>Result</th><th>Says</th><th>Step</th></tr>
<tr><td><a href="#/eq/2">(2)</a></td><td>convected wave equation</td><td><a href="#/p/2/2.1">2.1</a></td></tr>
<tr><td><a href="#/eq/4">(4)</a></td><td>\(\omega=c|\mathbf k|+\mathbf U\cdot\mathbf k\)</td><td><a href="#/p/2/2.2">2.2</a></td></tr>
<tr><td><a href="#/eq/7">(7)</a>, <a href="#/eq/8">(8)</a></td><td>eikonal equation; local slowness \(1/(c+\mathbf U\cdot\hat{\mathbf n})\)</td><td><a href="#/p/2/2.3">2.3</a></td></tr>
<tr><td><a href="#/eq/12">(12)</a>–<a href="#/eq/14">(14)</a></td><td>drifting sphere; reciprocal pair; front tilt</td><td><a href="#/p/2/2.5">2.5</a>, <a href="#/p/2/2.6">2.6</a>, <a href="#/p/2/2.7">2.7</a></td></tr>
<tr><td><a href="#/eq/21">(21)</a>–<a href="#/eq/23">(23)</a></td><td>linearization about still air; travel-time kernel</td><td><a href="#/p/4/4.1">4.1</a></td></tr>
<tr><td><a href="#/eq/27">(27)</a></td><td>direction kernel</td><td><a href="#/p/4/4.3">4.3</a></td></tr>
<tr><td><a href="#/eq/31">(31)</a></td><td>node anemometer</td><td><a href="#/p/4/4.5">4.5</a></td></tr>
<tr><td><a href="#/eq/44">(44)</a>, <a href="#/eq/45">(45)</a></td><td>\(\mathbf d=\mathbf G\mathbf m+\boldsymbol\epsilon\); Bayesian solution</td><td><a href="#/p/7/7.2">7.2</a>, <a href="#/p/7/7.3">7.3</a></td></tr>
<tr><td><a href="#/eq/51">(51)</a></td><td>front alignment: all fronts obey one eikonal</td><td><a href="#/p/8/8.4">8.4</a></td></tr>
</table></div>
<h4>How to read a step card</h4>
<ul>
<li><b>Visible:</b> the short "does" paragraph (what the step does and why the pipeline needs it), the key equations in a box, a figure or demo, a 🔗 line to something you know, and a ⚠ warning for real pitfalls.</li>
<li><b>Folded:</b> "Step-by-step derivation" (every move with its reason), "Background" (the named theorem, with a link to the <a href="#/r/toolbox">Toolbox</a>), "Example", "Numbers". "Expand all" opens everything.</li>
<li><b>"≠ PDF" boxes</b> mark where this site corrects or sharpens the source document; a <b>draft</b> badge means the maths is not yet independently re-derived.</li>
<li><b>"Used in →" chips</b> at the bottom of a card point to the later steps that use its result; the roadmap bar at the top of a part shows the steps and what each hands on.</li>
<li><b>Reference pages:</b> <a href="#/r/symbols">symbols</a>, <a href="#/r/equations">equation index</a>, <a href="#/r/assumptions">assumptions A1–A6</a>, <a href="#/r/numbers">typical numbers</a>, <a href="#/r/open">open questions</a>. Press <b>/</b> anywhere to jump to the search box.</li></ul>
</key>
<fig caption="Derivation graph of the key results. Solid arrows: derived from; dashed arrows: used as a start value, check or constraint. Blue: physics of sound in wind; orange: linearization and its kernels; green-grey boxes: exact special cases; accent: linear inversion; purple: front alignment (level 3 of 0.2).">
<svg viewBox="0 0 700 545" role="img" aria-label="Derivation graph from the wave equation to the Bayesian solution and front alignment">
<defs>
<marker id="m05-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-muted"/></marker>
</defs>
<g class="s-muted mid">
<line x1="330" y1="46" x2="330" y2="68" marker-end="url(#m05-a)"/>
<line x1="330" y1="106" x2="330" y2="128" marker-end="url(#m05-a)"/>
<path d="M330,166 L330,190 L100,190 L100,213" marker-end="url(#m05-a)"/>
<path d="M330,166 L330,213" marker-end="url(#m05-a)"/>
<path d="M330,166 L330,190 L565,190 L565,213" marker-end="url(#m05-a)"/>
<line x1="100" y1="251" x2="100" y2="283" marker-end="url(#m05-a)"/>
<line x1="330" y1="251" x2="330" y2="283" marker-end="url(#m05-a)"/>
<line x1="565" y1="251" x2="565" y2="283" marker-end="url(#m05-a)"/>
<line x1="330" y1="321" x2="400" y2="353" marker-end="url(#m05-a)"/>
<line x1="565" y1="321" x2="500" y2="353" marker-end="url(#m05-a)"/>
<line x1="450" y1="391" x2="450" y2="423" marker-end="url(#m05-a)"/>
<line x1="450" y1="461" x2="450" y2="493" marker-end="url(#m05-a)"/>
</g>
<g class="s-muted mid dash">
<path d="M100,321 L100,443 L353,443" marker-end="url(#m05-a)"/>
<path d="M420,148 L690,148 L690,513 L547,513" marker-end="url(#m05-a)"/>
</g>
<g class="tx-m tx-s">
<text x="338" y="62">plane-wave ansatz</text>
<text x="338" y="122">k = ω∇T, divide by ω</text>
<text x="108" y="184">uniform U, c</text>
<text x="338" y="206">exact at a point</text>
<text x="473" y="184">weak fields, M ≪ 1</text>
<text x="108" y="272">invert the pair</text>
<text x="338" y="272">evaluate at the receiver</text>
<text x="573" y="272">integrate along the chord</text>
<text x="326" y="346" text-anchor="end">node rows of G</text>
<text x="548" y="346">chord rows of G</text>
<text x="458" y="412">Gaussian prior, least squares</text>
<text x="458" y="482">start field, prior</text>
<text x="108" y="418">first guess,</text>
<text x="108" y="432">outlier check</text>
<text x="428" y="142">one eikonal per emitter, shared c and U</text>
</g>
<rect x="240" y="10" width="180" height="36" rx="6" class="s-sound f-sound-soft"/>
<text x="330" y="25" text-anchor="middle" class="tx tx-b">(2) wave equation</text><text x="330" y="39" text-anchor="middle" class="tx-m tx-s">D²p′/Dt² = c² ∇²p′</text>
<rect x="240" y="70" width="180" height="36" rx="6" class="s-sound f-sound-soft"/>
<text x="330" y="85" text-anchor="middle" class="tx tx-b">(3)–(4) dispersion</text><text x="330" y="99" text-anchor="middle" class="tx-m tx-s">ω = c|k| + U·k</text>
<rect x="240" y="130" width="180" height="36" rx="6" class="s-sound f-sound-soft"/>
<text x="330" y="145" text-anchor="middle" class="tx tx-b">(6)–(7) eikonal</text><text x="330" y="159" text-anchor="middle" class="tx-m tx-s">c|∇T| + U·∇T = 1</text>
<rect x="25" y="215" width="150" height="36" rx="6" class="s-line f-wind-soft"/>
<text x="100" y="230" text-anchor="middle" class="tx tx-b">(12)–(14) sphere</text><text x="100" y="244" text-anchor="middle" class="tx-m tx-s">τ = L/(U∥ + c⊥)</text>
<rect x="240" y="215" width="180" height="36" rx="6" class="s-sound f-sound-soft"/>
<text x="330" y="230" text-anchor="middle" class="tx tx-b">(8) local slowness</text><text x="330" y="244" text-anchor="middle" class="tx-m tx-s">|∇T| = 1/(c + U·n̂)</text>
<rect x="470" y="215" width="190" height="36" rx="6" class="s-ray f-ray-soft"/>
<text x="565" y="230" text-anchor="middle" class="tx tx-b">(21)–(22) linearize</text><text x="565" y="244" text-anchor="middle" class="tx-m tx-s">about still air, first order</text>
<rect x="25" y="285" width="150" height="36" rx="6" class="s-line f-wind-soft"/>
<text x="100" y="300" text-anchor="middle" class="tx tx-b">quick look</text><text x="100" y="314" text-anchor="middle" class="tx-m tx-s">U∥, c, U⊥ per pair</text>
<rect x="240" y="285" width="180" height="36" rx="6" class="s-line f-wind-soft"/>
<text x="330" y="300" text-anchor="middle" class="tx tx-b">(31) node anemometer</text><text x="330" y="314" text-anchor="middle" class="tx-m tx-s">(1, n̂ᵀ)(c, U) = 1/|p|</text>
<rect x="470" y="285" width="190" height="36" rx="6" class="s-ray f-ray-soft"/>
<text x="565" y="300" text-anchor="middle" class="tx tx-b">(23) τ kernel · (27) n̂ kernel</text><text x="565" y="314" text-anchor="middle" class="tx-m tx-s">chord integrals, linear in δc, U</text>
<rect x="355" y="355" width="190" height="36" rx="6" class="s-accent f-soft"/>
<text x="450" y="370" text-anchor="middle" class="tx tx-b">(44) d = G m + ε</text><text x="450" y="384" text-anchor="middle" class="tx-m tx-s">one linear system</text>
<rect x="355" y="425" width="190" height="36" rx="6" class="s-accent f-soft"/>
<text x="450" y="440" text-anchor="middle" class="tx tx-b">(45) Bayesian solution</text><text x="450" y="454" text-anchor="middle" class="tx-m tx-s">m̂ = C_post Gᵀ C_d⁻¹ d</text>
<rect x="355" y="495" width="190" height="36" rx="6" class="s-normal f-normal-soft"/>
<text x="450" y="510" text-anchor="middle" class="tx tx-b">(51)–(53) fronts align</text><text x="450" y="524" text-anchor="middle" class="tx-m tx-s">all Tᵢ obey one eikonal</text>
<rect x="10" y="470" width="12" height="12" class="s-sound f-sound-soft"/><text x="28" y="480" class="tx-m tx-s">physics of sound in wind</text>
<rect x="10" y="488" width="12" height="12" class="s-ray f-ray-soft"/><text x="28" y="498" class="tx-m tx-s">linearization and kernels</text>
<rect x="10" y="506" width="12" height="12" class="s-line f-wind-soft"/><text x="28" y="516" class="tx-m tx-s">exact special cases</text>
<rect x="10" y="524" width="12" height="12" class="s-accent f-soft"/><text x="28" y="534" class="tx-m tx-s">linear inversion</text>
<rect x="190" y="524" width="12" height="12" class="s-normal f-normal-soft"/><text x="208" y="534" class="tx-m tx-s">front alignment</text>
</svg></fig>
<derive>
<p><b>Goal:</b> one line of justification for every arrow of the graph; each is derived in full in the step named.</p>
<ol class="chain">
<li><div class="m">\[\text{(2)}\;\to\;\text{(4)}:\qquad p'=\hat p\,e^{i(\mathbf k\cdot\mathbf x-\omega t)}\ \Longrightarrow\ (\omega-\mathbf U\cdot\mathbf k)^2=c^2|\mathbf k|^2\]</div><div class="why">Try one plane wave in the wave equation; derivatives become multiplications, the PDE becomes an algebraic relation, whose positive root is the dispersion relation, linear in \(c\) and \(\mathbf U\) (<a href="#/p/2/2.2">2.2</a>).</div></li>
<li><div class="m">\[\text{(4)}\;\to\;\text{(7)}:\qquad \mathbf k=\omega\nabla T_i\ \Longrightarrow\ c|\nabla T_i|+\mathbf U\cdot\nabla T_i=1\]</div><div class="why">For slowly varying fields (A1) the wave looks locally like a plane wave with phase \(\omega(t-T_i)\); insert its wave vector into (4) and divide by \(\omega\), which drops out (<a href="#/p/2/2.3">2.3</a>).</div></li>
<li><div class="m">\[\text{(7)}\;\to\;\text{(8)}:\qquad \nabla T_i=|\nabla T_i|\hat{\mathbf n}\ \Longrightarrow\ |\nabla T_i|=\frac1{c+\mathbf U\cdot\hat{\mathbf n}}\]</div><div class="why">Factor the gradient into length and direction and solve for the length (<a href="#/p/2/2.3">2.3</a>). Exact, no approximation.</div></li>
<li><div class="m">\[\text{(8)}\;\to\;\text{(31)}:\qquad c(\mathbf x_j)+\mathbf U(\mathbf x_j)\cdot\hat{\mathbf n}_{ij}=\frac1{|\mathbf p_{ij}|},\quad i\ne j\]</div><div class="why">Evaluate at the receiver \(\mathbf x_j\) where the slowness vector \(\mathbf p_{ij}\) is measured and stack the arrivals from all other nodes: a small linear system for \((c,\mathbf U)\) at the node (<a href="#/p/4/4.5">4.5</a>).</div></li>
<li><div class="m">\[\text{(7)}\;\to\;\text{(12)–(14)}:\qquad \tau=\frac{L}{U_\parallel+c_\perp},\quad U_\parallel=\frac L2\Big(\frac1{\tau_{ij}}-\frac1{\tau_{ji}}\Big),\quad\sin\alpha=\frac{U_\perp}{c}\]</div><div class="why">For uniform fields the front is a sphere with drifting centre, exact. The reverse pulse separates \(U_\parallel\) from \(c\); the law of sines in the triangle emitter–drifted centre–receiver gives the tilt \(\alpha\) of the front normal (<a href="#/p/2/2.5">2.5</a>–<a href="#/p/2/2.7">2.7</a>).</div></li>
<li><div class="m">\[\text{(7)}\;\to\;\text{(21)–(23)}:\qquad \tau_{ij}\approx\frac L{c_0}-\frac1{c_0^2}\int_0^L(\delta c+\mathbf U\cdot\hat{\mathbf t})\,\mathrm ds\]</div><div class="why">Expand the pattern about the still-air sphere, keep first order in \(M\), and integrate the resulting ODE along the straight chord (<a href="#/r/toolbox/fermat">Fermat</a> makes the straight path legitimate at this order, <a href="#/p/4/4.1">4.1</a>).</div></li>
<li><div class="m">\[\text{(23)}\;\to\;\text{(27)}:\qquad \hat{\mathbf n}_{ij}\cdot\mathbf e=c_0\,\mathbf e\cdot\nabla T_i^{(1)}(\mathbf x_j)\]</div><div class="why">The front normal is the gradient of the pattern; its component across the chord is the derivative of (23) when the receiver is moved sideways. Differentiating the chord integral gives the crosswind drift term (from the rotated chord direction) and the weight \(s/L\) on transverse gradients (<a href="#/p/4/4.3">4.3</a>).</div></li>
<li><div class="m">\[\text{(23),(27),(31)}\;\to\;\text{(44)}:\qquad G_{nk}=\mathcal K_n[\boldsymbol\phi_k]\]</div><div class="why">Every averaged datum is a linear functional of the field. Expand the field in basis functions and apply each datum's functional to each function: the entries of \(\mathbf G\) (<a href="#/p/7/7.2">7.2</a>).</div></li>
<li><div class="m">\[\text{(44)}\;\to\;\text{(45)}:\qquad \hat{\mathbf m}=\mathbf C_{\mathrm{post}}\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf d\]</div><div class="why">Gaussian noise and a Gaussian smoothness prior; completing the square in the exponent of the posterior (<a href="#/p/7/7.3">7.3</a>).</div></li>
<li><div class="m">\[\text{(7)}\;\&\;\text{(45)}\;\to\;\text{(51)}:\qquad \begin{pmatrix}|\nabla T_1|&\nabla T_1^{\mathsf T}\\\vdots&\vdots\\|\nabla T_N|&\nabla T_N^{\mathsf T}\end{pmatrix}\begin{pmatrix}c\\\mathbf U\end{pmatrix}=\mathbf 1\]</div><div class="why">Where second-order terms or bent rays matter, the patterns become unknowns and (7) is imposed for all emitters at every point. The linear solution (45) provides the start field and prior; the quick look gives the start values of the spheres (<a href="#/p/8/8.4">8.4</a>).</div></li>
</ol>
</derive>
<numbers><p>The whole chain in one set of orders of magnitude (A1–A6): wavelength \(\lambda=0.17\ \mathrm m\) at 2 kHz \(\ll\) Fresnel radius \(3.6\ \mathrm m\) \(\ll\) resolution \(\Delta\approx70\ \mathrm m\) \(\ll\) chord \(L=300\ \mathrm m\); \(M\approx0.03\), so neglected terms are \(M^2\approx10^{-3}\) (0.3 m/s); transit \(\approx1\ \mathrm s\) \(\ll\) integral time \(10\)–\(40\ \mathrm s\) \(\ll\) window \(30\ \mathrm{min}\). Details: <a href="#/r/assumptions">assumptions</a> and <a href="#/r/numbers">typical numbers</a>.</p></numbers>
<watch><ul><li>The graph shows logical dependence, not data flow in time. The processing order of a measurement campaign is the pipeline of <a href="#/p/9/9.1">9.1</a>.</li></ul></watch>
</step>
</part>`);
