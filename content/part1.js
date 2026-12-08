MFAT.addPart(String.raw`
<part id="1" title="Setup, assumptions and notation" short="Setup" sec="§1">
<lead>Six assumptions A1–A6 say when the scheme is valid, and a few symbols fix the language of everything that follows. This part states each assumption, derives what can be derived (Fresnel radius, size of the Mach-number terms, divergence of the mean wind) and names the later step that relies on it.</lead>
<context><p><b>Needs:</b> the big picture of <a href="#/p/0">Part 0</a>. <b>Delivers:</b> the assumptions A1–A6 (one-page summary: <a href="#/r/assumptions">Assumptions</a>) and the notation (<a href="#/r/symbols">Symbols</a>) used by <a href="#/p/2">Parts 2</a>–<a href="#/p/9">9</a>.</p></context>

<step status="verified" id="1.1" short="Setting" title="Setting and unknowns" eqs="" passes="nodes, bands; unknowns U, C" usedin="3.1 4.1 5.1 7.1">
<does><p>Fixes what is measured and what is sought. Fixed nodes emit pulses, each in its own frequency band; every node records, for every other node, <b>when</b> the pulse arrives and <b>which way its wavefront faces</b>. Sought: the window-mean wind \(\mathbf U(\mathbf x)\) <b>and</b> the window-mean sound speed \(C(\mathbf x)\).</p></does>
<fig caption="Plan view of the setting (N = 6 nodes, schematic). Every node i emits in its own band around f_i; every node records all other nodes. The N(N−1) = 30 ordered pairs lie on 15 chords (grey); one chord is highlighted. Inside the volume the unknowns are the mean wind (green) and the mean sound speed.">
<svg viewBox="0 0 540 250" role="img" aria-label="Six nodes with all chords between them and a mean wind field inside">
<defs>
<marker id="m11-w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" class="f-wind"/></marker>
</defs>
<rect x="60" y="30" width="420" height="190" rx="6" class="f-panel s-line thin dash"/>
<text x="68" y="46" class="tx-m tx-s">volume V spanned by the nodes</text>
<g class="s-muted thin">
<line x1="80" y1="60" x2="250" y2="40"/><line x1="80" y1="60" x2="440" y2="80"/><line x1="80" y1="60" x2="260" y2="205"/><line x1="80" y1="60" x2="90" y2="170"/>
<line x1="250" y1="40" x2="440" y2="80"/><line x1="250" y1="40" x2="460" y2="190"/><line x1="250" y1="40" x2="260" y2="205"/><line x1="250" y1="40" x2="90" y2="170"/>
<line x1="440" y1="80" x2="460" y2="190"/><line x1="440" y1="80" x2="260" y2="205"/><line x1="440" y1="80" x2="90" y2="170"/>
<line x1="460" y1="190" x2="260" y2="205"/><line x1="460" y1="190" x2="90" y2="170"/><line x1="260" y1="205" x2="90" y2="170"/>
</g>
<line x1="80" y1="60" x2="460" y2="190" class="s-accent mid"/>
<g class="s-wind mid">
<line x1="150" y1="95" x2="180" y2="90" marker-end="url(#m11-w)"/>
<line x1="230" y1="125" x2="268" y2="116" marker-end="url(#m11-w)"/>
<line x1="320" y1="150" x2="354" y2="134" marker-end="url(#m11-w)"/>
<line x1="180" y1="170" x2="206" y2="170" marker-end="url(#m11-w)"/>
<line x1="380" y1="115" x2="418" y2="100" marker-end="url(#m11-w)"/>
<line x1="320" y1="82" x2="346" y2="84" marker-end="url(#m11-w)"/>
</g>
<text x="272" y="108" class="tx f-wind tx-b">U(x), C(x)</text>
<g class="f-ink">
<circle cx="80" cy="60" r="5"/><circle cx="250" cy="40" r="5"/><circle cx="440" cy="80" r="5"/><circle cx="460" cy="190" r="5"/><circle cx="260" cy="205" r="5"/><circle cx="90" cy="170" r="5"/>
</g>
<g class="tx tx-b">
<text x="40" y="58">1 · f₁</text><text x="232" y="30">2 · f₂</text><text x="448" y="72">3 · f₃</text><text x="468" y="200">4 · f₄</text><text x="236" y="230">5 · f₅</text><text x="38" y="190">6 · f₆</text>
</g>
</svg></fig>
<connect>A sonic anemometer measures \(c\) and the wind at one point with one short path. Here the same reciprocal-path physics is applied to chords of hundreds of metres between many nodes, and then inverted for a 3D field.</connect>
<derive>
<p><b>Goal:</b> show that the sound speed is a temperature measurement, \(c\propto\sqrt{\vartheta}\), and size how much temperature uncertainty spoils a wind estimate. This is why \(C\) is estimated together with \(\mathbf U\) instead of being assumed.</p>
<ol class="chain">
<li><div class="m">\[p=\rho R\vartheta\]</div><div class="why">Ideal-gas law for dry air; \(R=287.05\ \mathrm{J/(kg\,K)}\) is the specific gas constant and \(\vartheta\) the absolute temperature in K.</div></li>
<li><div class="m">\[p\,\rho^{-\gamma}=\text{const along a fluid parcel},\qquad \gamma=1.4\]</div><div class="why">Sound oscillates far too fast (period \(\lt1\ \mathrm{ms}\) at 2 kHz) for heat to flow between neighbouring parcels, so each parcel keeps its entropy: the change is adiabatic (<a href="#/p/2/2.1">2.1</a>). For an ideal gas with constant heat-capacity ratio \(\gamma\) this is the isentropic relation \(p=K\rho^{\gamma}\) with a constant \(K\).</div></li>
<li><div class="m">\[c^{2}=\Big(\frac{\partial p}{\partial\rho}\Big)_{\!s}=\gamma K\rho^{\gamma-1}=\gamma\,\frac{p}{\rho}\]</div><div class="why">Definition of the sound speed used in <a href="#/eq/1">(1)</a> (\(p'=c^{2}\rho'\)): differentiate \(p=K\rho^{\gamma}\) with respect to \(\rho\) and write \(K\rho^{\gamma-1}=p/\rho\).</div></li>
<li><div class="m">\[c^{2}=\gamma R\,\vartheta\qquad\Longrightarrow\qquad c=\sqrt{\gamma R}\,\sqrt{\vartheta}\approx20.05\,\sqrt{\vartheta/\mathrm K}\ \ \mathrm{m/s}\]</div><div class="why">Insert \(p/\rho=R\vartheta\) from step 1. \(\sqrt{1.4\cdot287.05}=\sqrt{401.9}=20.05\). So \(c\propto\sqrt{\vartheta}\): the pressure drops out, only the temperature matters.</div></li>
<li><div class="m">\[\frac{\delta c}{c}=\frac12\,\frac{\delta\vartheta}{\vartheta},\qquad \frac{\partial c}{\partial\vartheta}=\frac{c}{2\vartheta}\approx\frac{343\ \mathrm{m/s}}{2\cdot293\ \mathrm K}=0.59\ \frac{\mathrm{m/s}}{\mathrm K}\]</div><div class="why">Logarithmic differentiation of \(c\propto\vartheta^{1/2}\) (first-order <a href="#/r/toolbox/taylor">Taylor expansion</a>). Evaluated at \(\vartheta=293\ \mathrm K\) (20 °C), \(c=20.05\sqrt{293.15}=343.2\ \mathrm{m/s}\).</div></li>
<li><div class="m">\[c^{2}\approx\gamma R\,\vartheta\,(1+0.51\,q)\]</div><div class="why">Water vapour is lighter than dry air, so moist air has a larger sound speed at the same temperature (\(q\) = specific humidity; the combination \(\vartheta(1+0.51q)\) is the "sonic temperature" of sonic anemometers). For 20 °C and 50 % relative humidity \(q\approx0.007\): \(c\) rises by \(0.51q/2\approx0.18\,\%\), i.e. \(0.6\ \mathrm{m/s}\), like a 1 K warmer dry atmosphere.</div></li>
<li><div class="m">\[\tau^{(\delta c)}-\tau^{(0)}=-\frac{L}{c_0^{2}}\,\delta c,\qquad \tau^{(U_\parallel)}-\tau^{(0)}=-\frac{L}{c_0^{2}}\,U_\parallel\]</div><div class="why">First-order travel-time change of a straight chord of length \(L\) from a uniform sound-speed change \(\delta c\) or a uniform along-chord wind \(U_\parallel\) (result of <a href="#/p/4/4.1">4.1</a>, <a href="#/eq/23">(23)</a>). Both enter in the <b>same</b> combination \(\delta c+U_\parallel\): a single one-way time cannot tell them apart, and \(1\ \mathrm K\) of temperature error mimics \(0.6\ \mathrm{m/s}\) of wind (\(\approx1.5\ \mathrm{ms}\) on \(L=300\ \mathrm m\)).</div></li>
<li><div class="m">\[U_\parallel\to-U_\parallel\ \text{ for the reverse pair},\qquad \delta c\to\delta c\]</div><div class="why">The reversed chord points the other way, so the wind component along it changes sign, while the sound speed does not. The pair of directions therefore separates the two (<a href="#/p/2/2.6">2.6</a>, <a href="#/p/4/4.2">4.2</a>). The scheme thus delivers a temperature map \(\vartheta\approx C^{2}/(\gamma R)\) as a by-product, and must not assume \(c\).</div></li>
</ol>
</derive>
<background title="Window mean (Reynolds decomposition)" tool="reynolds"><p>Split each instantaneous field into its mean over a window of length \(T\) and a fluctuation: \(\mathbf u(\mathbf x,t)=\mathbf U(\mathbf x)+\mathbf u'(\mathbf x,t)\), \(c=C+c'\), with \(\mathbf U(\mathbf x)=\frac1T\int_{t_0}^{t_0+T}\mathbf u\,\mathrm dt\) (<a href="#/eq/35">(35)</a>). By construction \(\overline{\mathbf u'}=0\). Capital letters are window means (the unknowns), lower case are instantaneous values. "Mean" means a <i>time</i> average at a fixed point; the spatial resolution \(\Delta\) is a separate question (<a href="#/p/6/6.1">6.1</a>).</p></background>
<example title="How much does an unknown temperature cost?"><p>Chord \(L=300\ \mathrm m\), nominal \(c_0=340\ \mathrm{m/s}\) (\(\tau_0=0.88\ \mathrm s\)). A volume 200 m deep with the dry-adiabatic lapse rate \(\partial_z\vartheta=-0.01\ \mathrm{K/m}\) has \(\Delta\vartheta=2\ \mathrm K\) between top and bottom, hence \(\Delta c\approx1.2\ \mathrm{m/s}\). If \(c\) were fixed at its value at the bottom and the wind were read from one-way times, a horizontal chord at the top would show an apparent along-chord wind of \(1.2\ \mathrm{m/s}\) (a chord from bottom to top, which averages, \(0.6\ \mathrm{m/s}\)) — 12 times the target accuracy \(\approx0.1\ \mathrm{m/s}\) (<a href="#/p/5/5.3">5.3</a>). With \(C(\mathbf x)\) as an unknown and both directions measured, the bias drops out of the difference \(D_{ij}\) (<a href="#/eq/24">(24)</a>).</p></example>
<numbers><div class="tw"><table class="t"><tr><th>\(\vartheta\)</th><th>\(c=20.05\sqrt{\vartheta}\)</th><th>\(c/(2\vartheta)\)</th></tr>
<tr><td>253 K (−20 °C)</td><td>318.9 m/s</td><td>0.63 m/s per K</td></tr>
<tr><td>273 K (0 °C)</td><td>331.3 m/s</td><td>0.61 m/s per K</td></tr>
<tr><td>288 K (15 °C)</td><td>340.3 m/s</td><td>0.59 m/s per K</td></tr>
<tr><td>293 K (20 °C)</td><td>343.2 m/s</td><td>0.59 m/s per K</td></tr></table></div>
<p>Vertical gradient: \(\partial_zc=\dfrac{c}{2\vartheta}\,\partial_z\vartheta\approx0.585\cdot(-0.01)=-0.006\ \mathrm{s^{-1}}\), the value used in <a href="#/p/4/4.6">4.6</a>.</p></numbers>
<watch><ul><li>\(C\) is not a nuisance to be set to \(c_0\): the travel time reacts to \(\delta c\) and to \(\mathbf U\cdot\hat{\mathbf t}\) alike.</li><li>\(\vartheta\) is the <i>absolute</i> temperature in K; the 20.05 only holds for K.</li></ul></watch>
</step>

<step status="verified" id="1.2" short="A1 Rays" title="A1 · Geometric acoustics and the Fresnel radius" eqs="" passes="chords are thin tubes" usedin="2.3 4.1 6.1 6.3">
<does><p>Condition A1: \(\lambda\ll\Delta\) and \(r_F=\tfrac12\sqrt{\lambda L}\ll\Delta\), with \(\Delta\) the smallest scale to resolve. The first makes the eikonal equation valid; the second makes a chord a <b>thin tube</b>, so travel times are chord integrals (Part 4) and not volume integrals.</p></does>
<fig caption="The first Fresnel zone of a chord (transverse scale exaggerated about ×8; for L = 300 m the true half-width is 3.6 m, 1.2 % of L). A path via an off-axis point P is longer than the chord by 2h²/L; at h = r_F the excess is λ/2 (phase lag π), and contributions from there begin to cancel those from the axis.">
<svg viewBox="0 0 540 210" role="img" aria-label="Chord between two nodes with the first Fresnel ellipse and a detour path via an off-axis point">
<defs>
<marker id="m12-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" class="f-ink"/></marker>
</defs>
<ellipse cx="270" cy="115" rx="220" ry="40" class="f-ray-soft s-ray mid"/>
<line x1="50" y1="115" x2="490" y2="115" class="s-ink mid"/>
<polyline points="50,115 270,75 490,115" class="s-ray dash"/>
<line x1="270" y1="115" x2="270" y2="75" class="s-ink thin" marker-start="url(#m12-a)" marker-end="url(#m12-a)"/>
<circle cx="50" cy="115" r="5" class="f-ink"/><circle cx="490" cy="115" r="5" class="f-ink"/>
<circle cx="270" cy="75" r="3.5" class="f-ray"/>
<text x="34" y="138" class="tx tx-b">xᵢ</text><text x="484" y="138" class="tx tx-b">xⱼ</text>
<text x="278" y="98" class="tx-m">h = r_F</text>
<text x="262" y="68" class="tx tx-b" text-anchor="end">P</text>
<text x="270" y="22" class="tx-m" text-anchor="middle">path via P is longer than the chord by 2h²/L</text>
<text x="270" y="38" class="tx-m" text-anchor="middle">= λ/2 at h = r_F  →  r_F = ½√(λL)</text>
<text x="270" y="140" class="tx-m" text-anchor="middle">first Fresnel zone (ellipsoid, foci at the nodes)</text>
<line x1="50" y1="178" x2="490" y2="178" class="s-ink thin" marker-start="url(#m12-a)" marker-end="url(#m12-a)"/>
<text x="270" y="196" class="tx-m" text-anchor="middle">L = 300 m</text>
</svg></fig>
<connect>Radio-link engineers keep the first Fresnel zone free of obstacles. Here it measures how thick the "line" of a chord really is: the region whose medium the travel time feels.</connect>
<derive>
<p><b>Goal:</b> find the half-width \(r_F\) of the region around a chord that contributes constructively to the wave arriving at the receiver, and evaluate it for 2 kHz and 300 m.</p>
<ol class="chain">
<li><div class="m">\[p'(\mathbf x_j)\;\sim\;\sum_{\text{paths}}a\,e^{\,i k\,\ell},\qquad k=\frac{2\pi}{\lambda}\]</div><div class="why"><a href="#/r/toolbox/geometric-acoustics">Huygens–Fresnel principle</a>: every point of space re-radiates the passing wave, so the signal at the receiver is a superposition of contributions along all paths \(\mathbf x_i\to\mathbf x\to\mathbf x_j\) of length \(\ell\). A path with excess length \(\delta\ell\) over the chord arrives with extra phase \(k\,\delta\ell=2\pi\,\delta\ell/\lambda\).</div></li>
<li><div class="m">\[\text{first Fresnel zone:}\quad \big|\mathbf x-\mathbf x_i\big|+\big|\mathbf x-\mathbf x_j\big|-L\;\le\;\frac{\lambda}{2}\]</div><div class="why">Paths with \(\delta\ell\le\lambda/2\) have a phase lag \(\le\pi\), so they reinforce the direct path; beyond that the sign flips and successive zones cancel in pairs. The set where \(\delta\ell\) equals \(\lambda/2\) bounds the zone that matters. It is an exact ellipsoid of revolution with the two nodes as foci (constant sum of distances).</div></li>
<li><div class="m">\[\ell(s,h)=\sqrt{s^{2}+h^{2}}+\sqrt{(L-s)^{2}+h^{2}}\]</div><div class="why">Take the point P at distance \(s\) from the emitter along the chord and distance \(h\) off the chord (perpendicular). Two right triangles (Pythagoras).</div></li>
<li><div class="m">\[\sqrt{a^{2}+h^{2}}=a\sqrt{1+\frac{h^{2}}{a^{2}}}\approx a+\frac{h^{2}}{2a}\]</div><div class="why">First-order <a href="#/r/toolbox/taylor">Taylor expansion</a> of \(\sqrt{1+x}\approx1+x/2\) with \(x=h^{2}/a^{2}\). It drops terms of order \(h^{4}/a^{3}\); for \(h\approx3.6\ \mathrm m\) and \(a\ge75\ \mathrm m\) (\(h/a\le0.05\)) that is a relative error of \(\lt10^{-3}\) in the excess length. Only the last few metres next to a node, where \(a\) is no longer \(\gg h\), are treated roughly; they do not matter for the mid-chord radius. Used with \(a=s\) and \(a=L-s\).</div></li>
<li><div class="m">\[\delta\ell=\frac{h^{2}}{2s}+\frac{h^{2}}{2(L-s)}=\frac{h^{2}L}{2\,s\,(L-s)}\]</div><div class="why">Insert step 4 into step 3, subtract the chord length \(s+(L-s)=L\), and combine the fractions over the common denominator \(2s(L-s)\). In the middle, \(s=L/2\), this gives the \(2h^{2}/L\) of the figure.</div></li>
<li><div class="m">\[\delta\ell=\frac{\lambda}{2}\quad\Longrightarrow\quad r_F(s)=\sqrt{\frac{\lambda\,s\,(L-s)}{L}}\]</div><div class="why">Solve step 5 for \(h\) when the excess equals half a wavelength. The zone is narrow near the nodes and widest in the middle.</div></li>
<li><div class="m">\[r_F\big(\tfrac L2\big)=\sqrt{\frac{\lambda}{L}\cdot\frac{L}{2}\cdot\frac{L}{2}}=\frac12\sqrt{\lambda L}\]</div><div class="why">\(s(L-s)\) is maximal at \(s=L/2\), where it equals \(L^{2}/4\). This is the Fresnel radius \(r_F\) of A1, the largest half-width of the zone. Equivalently, with \(x=s-L/2\), \(s(L-s)=L^{2}/4-x^{2}\), so \((x/\tfrac L2)^{2}+(h/r_F)^{2}=1\): an ellipse with semi-axes \(L/2\) and \(r_F\).</div></li>
<li><div class="m">\[\lambda=\frac{c}{f}=\frac{340}{2000}\ \mathrm m=0.17\ \mathrm m,\qquad r_F=\tfrac12\sqrt{0.17\cdot300}\ \mathrm m=\tfrac12\sqrt{51}\ \mathrm m=3.57\ \mathrm m\approx3.6\ \mathrm m\]</div><div class="why">Numbers of A1. \(r_F/L=0.012\), so the zone is a needle: the transverse scale of the figure is exaggerated. Compare with \(\Delta\): for \(\Delta=70\ \mathrm m\) (<a href="#/p/6/6.1">6.1</a>), \(\lambda/\Delta=0.0024\) and \(r_F/\Delta=0.05\).</div></li>
</ol>
</derive>
<background title="Huygens–Fresnel principle, Fresnel zones" tool="geometric-acoustics"><p>Each point of a wavefront acts as a source of secondary spherical waves; the field further on is their sum. Contributions from paths whose length differs by less than half a wavelength add up; the next ring of paths (excess between \(\lambda/2\) and \(\lambda\)) subtracts, and so on. The first Fresnel zone is where the sum is built up. For a travel time, the medium inside this zone matters, not only the medium exactly on the straight line.</p></background>
<background title="What fails if A1 is violated" tool="geometric-acoustics"><p><b>\(\lambda\ll\Delta\) fails:</b> the phase \(\omega(t-T_i)\) is no longer locally a plane wave; the eikonal equation (<a href="#/p/2/2.3">2.3</a>) does not describe the wave, diffraction dominates.</p><p><b>\(r_F\ll\Delta\) fails:</b> the travel time depends on a tube of radius \(\sim r_F\), not on a line. For travel times measured by cross-correlation the true sensitivity is a finite-frequency kernel filling the Fresnel zone, hollow on the ray itself (the "banana–doughnut" kernel of seismology); it acts like the chord integral only on fields smooth on the scale \(r_F\). Structure finer than \(r_F\) is smeared and cannot be resolved with chord kernels (<a href="#/p/6/6.3">6.3</a>).</p></background>
<numbers><div class="tw"><table class="t"><tr><th>\(f\)</th><th>\(\lambda=340/f\)</th><th>\(r_F\) (L = 300 m)</th><th>\(r_F/\Delta\) (Δ = 70 m)</th></tr>
<tr><td>500 Hz</td><td>0.68 m</td><td>7.1 m</td><td>0.10</td></tr>
<tr><td>2 kHz</td><td>0.17 m</td><td>3.6 m</td><td>0.05</td></tr>
<tr><td>8 kHz</td><td>0.043 m</td><td>1.8 m</td><td>0.03</td></tr></table></div>
<p>\(r_F\propto\sqrt{\lambda L}\): a 4× higher frequency halves it. For \(L=100\ \mathrm m\) and \(1000\ \mathrm m\) at 2 kHz: \(2.1\ \mathrm m\) and \(6.5\ \mathrm m\). Air absorbs high frequencies strongly (of order \(10\ \mathrm{dB/km}\) at 2 kHz, much more at 8 kHz), which limits how far \(f\) can be raised.</p></numbers>
<watch><ul><li>\(r_F\) is the <i>half</i>-width at mid-chord and grows only as \(\sqrt L\); a longer chord is not "much fatter".</li><li>The condition is \(r_F\ll\Delta\), not \(r_F\lt\Delta\): at \(r_F/\Delta=0.05\) the chord model is good, at 0.5 it is not.</li></ul></watch>
</step>

<step status="verified" id="1.3" short="A2 Mach" title="A2 · Low Mach number" eqs="" passes="first order in M" usedin="4.1 4.2 5.2 8.1">
<does><p>Condition A2: \(M=|\mathbf u|/c\approx0.03\). The forward model (Part 4) is <b>first order in \(M\)</b>, which makes it linear in the unknowns. Terms of relative size \(M^{2}\approx10^{-3}\) are dropped there, except the crosswind term of <a href="#/eq/25">(25)</a>: in absolute size \(c\,M^{2}\approx0.3\ \mathrm{m/s}\) is three times the accuracy aimed at.</p></does>
<pdfnote>The PDF says first-order theory neglects all \(M^{2}\) terms and that section 8 restores them. In fact section 4 already keeps the one large, exactly known second-order term, the crosswind term of <a href="#/eq/25">(25)</a> in the sound-speed combination \(S_{ij}\); the wind combination \(D_{ij}\) has no \(M^{2}\) term for uniform fields (see the derivation; <a href="#/p/8/8.1">8.1</a> states the same). Only the remaining ones (in the direction data, <a href="#/p/8/8.1">8.1</a>) wait for section 8.</pdfnote>
<connect>Same logic as small-disturbance aerodynamics: write the unknown as a known reference plus a small correction and drop products of corrections. Here the small parameter is \(M\), the wind relative to the speed of sound.</connect>
<derive>
<p><b>Goal:</b> show what first order in \(M\) drops, using the exact uniform-field solution (12) of <a href="#/p/2/2.5">2.5</a> as a test case, and express the size in m/s.</p>
<ol class="chain">
<li><div class="m">\[M=\frac{10\ \mathrm{m/s}}{340\ \mathrm{m/s}}=0.029,\qquad M^{2}=8.7\times10^{-4}\approx10^{-3}\]</div><div class="why">Typical numbers of A2: a 10 m/s wind in air of sound speed 340 m/s.</div></li>
<li><div class="m">\[\tau=\frac{L}{U_\parallel+c_\perp},\qquad c_\perp=\sqrt{c^{2}-U_\perp^{2}}\]</div><div class="why">Exact travel time in uniform wind and sound speed (<a href="#/eq/12">(12)</a>). It is the reference against which the first-order result is compared.</div></li>
<li><div class="m">\[\frac{c\,\tau}{L}=\frac{1}{m_\parallel+\sqrt{1-m_\perp^{2}}},\qquad m_\parallel=\frac{U_\parallel}{c},\quad m_\perp=\frac{U_\perp}{c}\]</div><div class="why">Divide numerator and denominator by \(c\). Now \(m_\parallel\) and \(m_\perp\) are numbers of order \(M\).</div></li>
<li><div class="m">\[\sqrt{1-m_\perp^{2}}=1-\tfrac12m_\perp^{2}+O(M^{4})\]</div><div class="why">Taylor expansion of \(\sqrt{1-x}\approx1-x/2\) (<a href="#/r/toolbox/taylor">Taylor</a>); the next term is \(O(m_\perp^{4})\).</div></li>
<li><div class="m">\[\frac{1}{1+x}=1-x+x^{2}-\dots,\quad x=m_\parallel-\tfrac12m_\perp^{2}
\;\Longrightarrow\;\frac{c\,\tau}{L}=1-m_\parallel+\Big(m_\parallel^{2}+\tfrac12m_\perp^{2}\Big)+O(M^{3})\]</div><div class="why">Geometric series in the small quantity \(x\) (\(x^{2}=m_\parallel^{2}+O(M^{3})\)). Order \(M\): \(-m_\parallel\), the first-order result <a href="#/eq/23">(23)</a> with \(\delta c=0\). Order \(M^{2}\): the bracket.</div></li>
<li><div class="m">\[\text{dropped by first order:}\quad m_\parallel^{2}+\tfrac12m_\perp^{2}\ \in\ \big[\tfrac12M^{2},\,M^{2}\big]\approx(4\text{–}9)\times10^{-4}\]</div><div class="why">Largest when the wind is along the chord (\(m_\parallel=M\)), smallest when it is across (\(m_\perp=M\)). On \(\tau=0.88\ \mathrm s\) this is \(\le0.8\ \mathrm{ms}\).</div></li>
<li><div class="m">\[\frac{L}{c\,\tau}=m_\parallel+\sqrt{1-m_\perp^{2}}=1+m_\parallel-\tfrac12m_\perp^{2}+O(M^{4})\]</div><div class="why">The inverse time is simpler than the time itself: <b>no \(m_\parallel^{2}\) term appears</b>. The exact sum and difference over both directions (\(m_\parallel\to-m_\parallel\)) therefore give \(D=c\,m_\parallel=U_\parallel\) (exact) and \(S=c\sqrt{1-m_\perp^{2}}\approx c-U_\perp^{2}/2c\), which is <a href="#/eq/25">(25)</a>.</div></li>
<li><div class="m">\[c\,M^{2}=\frac{|\mathbf U|^{2}}{c}=\frac{(10\ \mathrm{m/s})^{2}}{340\ \mathrm{m/s}}=0.29\ \mathrm{m/s},\qquad \frac{U_\perp^{2}}{2c}\Big|_{U_\perp=8}=\frac{64}{680}\ \mathrm{m/s}=0.094\ \mathrm{m/s}\]</div><div class="why">Convert relative order \(M^{2}\) into velocity units: multiply by \(c\). A relative \(10^{-3}\) sounds negligible, but it is 0.3 m/s, above the \(\approx0.1\ \mathrm{m/s}\) accuracy target, which is why (25) is kept in the forward model and why Part 8 exists.</div></li>
</ol>
</derive>
<background title="Linearization (Taylor expansion)" tool="taylor"><p>A quantity \(f(\varepsilon)\) with small \(\varepsilon\) is replaced by \(f(0)+f'(0)\,\varepsilon\); the error is of order \(\varepsilon^{2}\). In the scheme the small quantities are \(\delta c/c_0\) and \(\mathbf U/c_0\) (both \(\sim M\)); the travel time, the wavefront direction and the slowness become linear in them, hence linear in the unknown fields. That is what makes the inversion of Part 7 a linear least-squares problem.</p></background>
<numbers><p>Ladder of orders for \(|\mathbf U|=10\ \mathrm{m/s}\), \(c=340\ \mathrm{m/s}\):</p>
<div class="tw"><table class="t"><tr><th>order</th><th>\(c\,M^{n}\)</th><th>role</th></tr>
<tr><td>\(M^{1}\)</td><td>10 m/s</td><td>the signal: wind and \(\delta c\) in \(D\), \(S\)</td></tr>
<tr><td>\(M^{2}\)</td><td>0.29 m/s</td><td>crosswind term (25); direction data (8.1)</td></tr>
<tr><td>\(M^{3}\)</td><td>0.009 m/s</td><td>negligible</td></tr></table></div>
<p>Since \(cM^{2}\propto|\mathbf U|^{2}\), a 20 m/s gust has \(M=0.06\) and \(cM^{2}=1.2\ \mathrm{m/s}\): the first-order model degrades quickly above about 15 m/s.</p></numbers>
<watch><ul><li>"Relative \(10^{-3}\)" is not "negligible": in m/s it is 0.3, larger than the target accuracy.</li><li>\(M\) is built from the <i>instantaneous</i> wind including gusts, not from the window mean.</li></ul></watch>
</step>

<step status="verified" id="1.4" short="A3–A4 Times" title="A3 &amp; A4 · Frozen transit, stationary window" eqs="" passes="steady transit, long window" usedin="2.4 5.1 5.2 5.3 5.4">
<does><p>A3: a transit (\(L/c\approx1\ \mathrm s\)) is short against the turbulence time \(T_{\mathrm{int}}\approx10\)–\(40\ \mathrm s\): a pulse sees a frozen field, and both shots of a pair, sent together, see nearly the same one. A4: the window \(T\gg T_{\mathrm{int}}\) is stationary, so the mean exists and its noise falls like \(\sqrt{T_{\mathrm{int}}/T}\).</p></does>
<fig caption="Four time scales on a logarithmic axis (typical values). The scheme needs them in this order: transit ≪ turbulence integral time ≪ averaging window ≪ trends of the mean flow.">
<svg viewBox="0 0 540 215" role="img" aria-label="Logarithmic time axis with transit time, integral time scale, window length and trend time scale">
<line x1="40" y1="160" x2="525" y2="160" class="s-ink mid"/>
<g class="s-ink thin">
<line x1="85.2" y1="156" x2="85.2" y2="164"/><line x1="172.2" y1="156" x2="172.2" y2="164"/><line x1="259.2" y1="156" x2="259.2" y2="164"/><line x1="346.2" y1="156" x2="346.2" y2="164"/><line x1="433.2" y1="156" x2="433.2" y2="164"/><line x1="520.2" y1="156" x2="520.2" y2="164"/>
</g>
<g class="tx-m" text-anchor="middle">
<text x="85.2" y="178">1 s</text><text x="172.2" y="178">10 s</text><text x="259.2" y="178">100 s</text><text x="346.2" y="178">1000 s</text><text x="433.2" y="178">2.8 h</text><text x="520.2" y="178">28 h</text>
</g>
<text x="282" y="200" class="tx-m" text-anchor="middle">time scale (logarithmic axis)</text>
<rect x="76" y="22" width="9" height="16" rx="2" class="f-ray"/>
<text x="94" y="35" class="tx tx-b">transit L/c ≈ 0.9 s   (A3)</text>
<rect x="172.2" y="54" width="52.4" height="16" rx="2" class="f-sound"/>
<text x="232" y="67" class="tx tx-b">turbulence integral time T_int ≈ 10–40 s</text>
<rect x="326.9" y="86" width="67.7" height="16" rx="2" class="f-accent"/>
<line x1="368.4" y1="82" x2="368.4" y2="106" class="s-ink thin dash"/>
<text x="320" y="99" class="tx tx-b" text-anchor="end">window T ≈ 10–60 min, 30 min typical   (A4)</text>
<rect x="394.6" y="118" width="125.6" height="16" rx="2" class="f-muted"/>
<text x="388" y="131" class="tx tx-b" text-anchor="end">mean-flow trends (diurnal, synoptic)</text>
</svg></fig>
<connect>\(T_{\mathrm{int}}\) is the memory time of the turbulence: an eddy of size \(\ell=50\ \mathrm m\) swept past at \(5\ \mathrm{m/s}\) takes \(\ell/U=10\ \mathrm s\) to go by (Taylor's frozen-turbulence hypothesis: eddies are advected unchanged, so time lags map to lengths, <a href="#/r/toolbox/autocorrelation">integral scales</a>).</connect>
<derive>
<p><b>Goal:</b> make the three inequalities of A3/A4 quantitative: how frozen is a transit, how many independent samples does a window hold, and what simultaneous shots buy.</p>
<ol class="chain">
<li><div class="m">\[\tau_{\mathrm{tr}}=\frac{L}{c}=\frac{300\ \mathrm m}{340\ \mathrm{m/s}}=0.88\ \mathrm s\]</div><div class="why">Transit time of a pulse over the longest chord (the wind changes it by only 3 %).</div></li>
<li><div class="m">\[\rho(\xi)=\frac{\overline{w'(t)\,w'(t+\xi)}}{\sigma^{2}},\qquad T_{\mathrm{int}}=\int_0^{\infty}\rho(\xi)\,\mathrm d\xi\]</div><div class="why"><a href="#/r/toolbox/autocorrelation">Autocorrelation</a> \(\rho\) of a fluctuation \(w'\) (variance \(\sigma^{2}\)), and its integral time scale <a href="#/eq/38">(38)</a>: the area under \(\rho\). It is a memory time. For \(\rho=e^{-\xi/T_{\mathrm{int}}}\) the integral is exactly \(T_{\mathrm{int}}\).</div></li>
<li><div class="m">\[\rho(\tau_{\mathrm{tr}})=e^{-0.88/20}=0.957\qquad(T_{\mathrm{int}}=10\ \mathrm s:\ 0.92;\ \ 40\ \mathrm s:\ 0.98)\]</div><div class="why">Correlation of the field with itself one transit later (exponential model, \(T_{\mathrm{int}}=20\ \mathrm s\)). Above 0.9 for the whole range: the medium is "frozen" in the sense that the correlation has dropped by only a few percent while the pulse crosses it (the rms change of the fluctuation itself, \(\sigma\sqrt{2(1-\rho)}\), is about \(0.3\,\sigma\)). This is what the steady eikonal equation (<a href="#/eq/7">(7)</a>) and the conserved frequency of <a href="#/p/2/2.4">2.4</a> need; the unsteadiness left over broadens a line by \(10^{-4}\) of its frequency.</div></li>
<li><div class="m">\[\operatorname{Var}\big(\overline w\big)=\sigma^{2}\,\frac{2T_{\mathrm{int}}}{T}\quad\Longrightarrow\quad N_{\mathrm{eff}}=\frac{T}{2T_{\mathrm{int}}}=\frac{1800}{40}=45\]</div><div class="why">Variance of a time mean over the window, derived in <a href="#/p/5/5.3">5.3</a> (<a href="#/eq/38">(38)</a>); valid for \(T\gg T_{\mathrm{int}}\). The window is worth \(N_{\mathrm{eff}}\) independent samples; the rms error falls by \(\sqrt{2T_{\mathrm{int}}/T}=0.15\). With \(T\lt T_{\mathrm{int}}\) this formula and the whole error estimate fail.</div></li>
<li><div class="m">\[\overline{w}(t_0)=\frac1T\int_{t_0}^{t_0+T}\big[a+b\,(t-t_0)\big]\,\mathrm dt=a+\frac{bT}{2}\]</div><div class="why">Stationarity (A4) means the statistics, in particular the mean, do not change inside the window. A slow linear trend (slope \(b\)) is harmless to first order: the average equals the value at the window centre. It does inflate the apparent scatter, which is why <a href="#/p/5/5.4">5.4</a> tests for trends across sub-windows.</div></li>
<li><div class="m">\[D_{ij}=\Big\langle\mathbf U\cdot\hat{\mathbf t}\Big\rangle_{ij}+\tfrac12\Big(\big\langle\delta c\big\rangle^{(ij)}-\big\langle\delta c\big\rangle^{(ji)}\Big)\]</div><div class="why">Schematic form of the wind combination (<a href="#/eq/24">(24)</a>, at first order) for two shots that sample \(\delta c\) at different instants. Sent together, the two pulses cross the same point of the chord at times that differ by \(\le\tau_{\mathrm{tr}}\), so the bracket is small and \(c'\) cancels shot by shot. Sent \(\Delta t\) apart, the residual has rms \(\tfrac12\sigma_c\sqrt{2\,(1-\rho(\Delta t))}\) (see the example).</div></li>
</ol>
</derive>
<background title="Autocorrelation and integral scales" tool="autocorrelation"><p>The autocorrelation \(\rho(\xi)\in[-1,1]\) says how much a signal at time \(t+\xi\) still resembles itself at \(t\). Turbulent velocities decorrelate within seconds to tens of seconds. The integral time scale \(T_{\mathrm{int}}=\int_0^\infty\rho\,\mathrm d\xi\) condenses this into one number; samples closer than about \(T_{\mathrm{int}}\) are redundant, so averaging over \(T\) helps like \(T/(2T_{\mathrm{int}})\) independent samples, not like the number of data points.</p></background>
<background title="Stationarity" tool="reynolds"><p>A random signal is stationary if its statistics (mean, variance, autocorrelation) do not depend on the time at which they are measured. The window mean is then a property of the window, not of one lucky moment. Real weather is only stationary over a limited time: the sun heats the ground, fronts pass. The window must be long against the turbulence and short against these trends.</p></background>
<example title="Simultaneous versus sequential shots"><p>Sound-speed fluctuation \(\sigma_c=0.5\ \mathrm{m/s}\) (about 0.85 K), \(T_{\mathrm{int}}=20\ \mathrm s\), exponential \(\rho\). Per shot pair, before chord and window averaging, \(\operatorname{rms}\big[\tfrac12(c'_1-c'_2)\big]=\tfrac12\sigma_c\sqrt{2(1-\rho)}\):</p>
<div class="tw"><table class="t"><tr><th>lag \(\Delta t\) between the two shots</th><th>\(\rho\)</th><th>residual of \(c'\) in \(D_{ij}\)</th></tr>
<tr><td>\(\le0.9\ \mathrm s\) (simultaneous, only the transit offset)</td><td>\(\ge0.96\)</td><td>\(\le0.07\ \mathrm{m/s}\)</td></tr>
<tr><td>10 s</td><td>0.61</td><td>0.22 m/s</td></tr>
<tr><td>\(\gg T_{\mathrm{int}}\)</td><td>0</td><td>0.35 m/s</td></tr></table></div>
<p>After chord and window averaging (factors \(\sqrt{2\ell/L}=0.58\) and \(\sqrt{2T_{\mathrm{int}}/T}=0.15\), as in <a href="#/eq/39">(39)</a>) the last row still leaves \(\approx0.03\ \mathrm{m/s}\), a third of the whole error budget \(0.09\ \mathrm{m/s}\) of (39), that simultaneous shots avoid. With stationary statistics the sequential mean is not biased, it only has more scatter.</p></example>
<numbers><p>\(L/c=0.88\ \mathrm s\); \(T_{\mathrm{int}}\approx10\)–\(40\ \mathrm s\); \(T=30\ \mathrm{min}=1800\ \mathrm s\approx90\,T_{\mathrm{int}}\) (for 20 s); \(N_{\mathrm{eff}}=45\). Mean-flow trends: 1 K per hour is typical around sunrise; over 30 min that is \(0.5\ \mathrm K\approx0.3\ \mathrm{m/s}\) in \(c\) (harmless to first order, see step 5).</p></numbers>
<watch><ul><li>A3 compares the transit with the <i>turbulence</i> time, not sound with wind.</li><li>Stationary means constant statistics, not constant wind: the instantaneous wind fluctuates all the time.</li><li>\(T\) (window), \(T_{\mathrm{int}}\) (memory) and \(T_i(\mathbf x)\) (arrival-time field) are three different things (<a href="#/p/1/1.7">1.7</a>).</li></ul></watch>
</step>

<step status="verified" id="1.5" short="A5 Nodes" title="A5 · Ideal nodes" eqs="" passes="exact geometry, clean data" usedin="3.2 3.3 4.2 6.2 9.3">
<does><p>Condition A5: node positions and clocks are exact, the nodes do not disturb the flow, and every pair gives one clean arrival. This is a <b>modelling shortcut</b>: it lets the forward model use only the physics of the air. Each idealization hides one practical error source, sized below.</p></does>
<fig caption="One arrival per pair (A5) fails over hard ground: the ground-reflected path (orange) arrives later than the direct one by 2h₁h₂/L. Not to scale.">
<svg viewBox="0 24 540 166" role="img" aria-label="Direct and ground-reflected sound path between emitter and receiver">
<line x1="20" y1="160" x2="520" y2="160" class="s-ink mid"/>
<text x="470" y="178" class="tx-m">ground</text>
<line x1="60" y1="60" x2="480" y2="90" class="s-ink mid"/>
<polyline points="60,60 307.1,160 480,90" class="s-ray mid dash"/>
<line x1="60" y1="60" x2="60" y2="160" class="s-muted thin dot"/>
<line x1="480" y1="90" x2="480" y2="160" class="s-muted thin dot"/>
<circle cx="60" cy="60" r="5" class="f-ink"/><circle cx="480" cy="90" r="5" class="f-ink"/>
<text x="72" y="52" class="tx tx-b">emitter xᵢ</text>
<text x="400" y="80" class="tx tx-b">receiver xⱼ</text>
<text x="44" y="116" class="tx-m" text-anchor="end">h₁</text>
<text x="496" y="130" class="tx-m">h₂</text>
<text x="190" y="62" class="tx-m">direct, length ≈ L</text>
<text x="318" y="152" class="tx-m">reflected: longer by 2h₁h₂/L</text>
</svg></fig>
<connect>Momentum theory of a rotor (actuator disk) gives the downwash a hovering drone creates, \(v_i=\sqrt{T/(2\rho A)}\): the "undisturbed flow" of A5 is exactly what a rotor violates.</connect>
<derive>
<p><b>Goal:</b> size each hidden error of A5 in m/s, so that "exact" is replaced by a tolerance. Chord \(L=300\ \mathrm m\), \(c=340\ \mathrm{m/s}\), target accuracy \(0.1\ \mathrm{m/s}\).</p>
<ol class="chain">
<li><div class="m">\[S_{ij}=\frac{L}{2}\Big(\frac1{\tau_{ij}}+\frac1{\tau_{ji}}\Big)\ \Longrightarrow\ \frac{\delta S}{S}=\frac{\delta L}{L},\qquad \delta S=340\ \mathrm{m/s}\cdot\frac{0.1\ \mathrm m}{300\ \mathrm m}=0.11\ \mathrm{m/s}\]</div><div class="why">The chord length \(L=|\mathbf x_j-\mathbf x_i|\) is computed from the assumed node positions and multiplies the measured inverse times (<a href="#/eq/24">(24)</a>). A length error \(\delta L\) therefore scales the sound-speed combination by \(1+\delta L/L\). A 0.1 m position error costs 0.11 m/s of sound speed (0.19 K). The wind combination \(D_{ij}\) scales the same way but is multiplied by \(U_\parallel\ll c\): \(3\times10^{-4}\cdot10\ \mathrm{m/s}=0.003\ \mathrm{m/s}\).</div></li>
<li><div class="m">\[\delta\big(\hat{\mathbf n}_{ij}\cdot\mathbf e\big)\approx\frac{\delta x_\perp}{L},\qquad c\,\frac{\delta x_\perp}{L}=340\cdot\frac{0.1}{300}=0.11\ \mathrm{m/s}\]</div><div class="why">A node displaced across the chord by \(\delta x_\perp\) rotates the true chord direction by \(\delta x_\perp/L\) (small angle), while the data keep the assumed direction. The direction datum \(\hat{\mathbf n}\cdot\mathbf e\approx-U_\perp/c\) (<a href="#/eq/27">(27)</a>) is wrong by that angle, equivalent to a crosswind error \(c\,\delta x_\perp/L\). Both normals of the pair turn with the true chord, so the error cancels in the sum <a href="#/eq/29">(29)</a> and appears as \(2c\,\delta x_\perp/L\) in the shear combination <a href="#/eq/30">(30)</a>. The same per-datum size holds for the orientation of the receiver array: an attitude error of \(0.1/340=2.9\times10^{-4}\ \mathrm{rad}=0.017^\circ\) already costs \(0.1\ \mathrm{m/s}\).</div></li>
<li><div class="m">\[\tau^{\mathrm{meas}}_{ij}=\tau_{ij}+\delta,\quad\tau^{\mathrm{meas}}_{ji}=\tau_{ji}-\delta,\qquad \delta=b_j-b_i\]</div><div class="why">Clock offsets \(b_i\), \(b_j\) of emitter and receiver (time stamps = true time + offset). The offset enters the measured time from \(i\) to \(j\) with \(+\), and from \(j\) to \(i\) with \(-\), because emitter and receiver swap roles.</div></li>
<li><div class="m">\[D^{\mathrm{meas}}_{ij}-D_{ij}=\frac L2\Big(\frac1{\tau+\delta}-\frac1{\tau-\delta}\Big)=-\frac{L\,\delta}{\tau^{2}-\delta^{2}}\approx-\frac{c^{2}}{L}\,\delta\]</div><div class="why">Insert step 3 into the definition of \(D_{ij}\) (<a href="#/eq/24">(24)</a>), with \(\tau=L/c\) and \(\delta\ll\tau\). The error is exactly of the form of an along-chord wind. Numerically \(c^{2}/L=385\ \mathrm{m/s^{2}}\): <b>1 ms of clock offset looks like 0.39 m/s of wind</b>; 0.1 m/s needs \(|\delta|\lt0.26\ \mathrm{ms}\). The sum \(S_{ij}\) is affected only at order \(\delta^{2}/\tau^{2}\).</div></li>
<li><div class="m">\[-\frac{c^{2}}{L_{ij}}\,(b_j-b_i)=\frac{\phi(\mathbf x_j)-\phi(\mathbf x_i)}{L_{ij}},\qquad \phi(\mathbf x_i)=-c^{2}b_i\]</div><div class="why">The clock error of step 4 has exactly the structure of the potential-flow blind spot <a href="#/eq/42">(42)</a>: it looks like a wind \(\nabla\phi\) with a potential equal to \(-c^{2}\) times the node's clock offset. Travel times alone cannot separate clock offsets from such a field; the direction data can (<a href="#/p/6/6.2">6.2</a>). Hence clocks must be synchronized, for example by GPS-disciplined oscillators (microseconds, \(\ll0.26\ \mathrm{ms}\)).</div></li>
<li><div class="m">\[\delta\ell=\sqrt{L^{2}+(h_1+h_2)^{2}}-\sqrt{L^{2}+(h_1-h_2)^{2}}\approx\frac{(h_1+h_2)^{2}-(h_1-h_2)^{2}}{2L}=\frac{2h_1h_2}{L}\]</div><div class="why">Image-source construction: the ground-reflected path has the length of the straight line from the emitter to the mirror image of the receiver (Pythagoras, then \(\sqrt{L^{2}+a^{2}}\approx L+a^{2}/2L\) from <a href="#/r/toolbox/taylor">Taylor</a>). For \(h_1=h_2=10\ \mathrm m\): \(\delta\ell=0.67\ \mathrm m\), delay \(\delta\ell/c=2\ \mathrm{ms}\). A pulse must be shorter than this, i.e. bandwidth \(B\gtrsim500\ \mathrm{Hz}\), or the echo must be gated out; otherwise it biases both the arrival time and the apparent direction.</div></li>
<li><div class="m">\[v_i=\sqrt{\frac{T_{\mathrm{thr}}}{2\rho A}}=\sqrt{\frac{10\ \mathrm N}{2\cdot1.2\ \mathrm{kg/m^{3}}\cdot0.2\ \mathrm{m^{2}}}}\approx4.6\ \mathrm{m/s}\]</div><div class="why">Actuator-disk (momentum) theory for a hovering rotor system with thrust \(T_{\mathrm{thr}}\) (here a 1 kg multicopter) and disk area \(A\): induced velocity at the disk. A flow disturbance of several m/s, comparable with the wind to be measured, hence the microphones must be far from the rotor wake.</div></li>
</ol>
</derive>
<numbers><div class="tw"><table class="t"><tr><th>idealization</th><th>error</th><th>costs</th></tr>
<tr><td>position, along or across the chord</td><td>0.1 m on 300 m</td><td>0.11 m/s in \(C\) (along) or per direction datum (across)</td></tr>
<tr><td>array orientation</td><td>0.017°</td><td>0.1 m/s crosswind</td></tr>
<tr><td>clock offset</td><td>1 ms</td><td>0.39 m/s along-chord wind</td></tr>
<tr><td>ground echo, \(h_1=h_2=10\) m</td><td>+2 ms delay</td><td>needs \(B\gtrsim500\) Hz or gating</td></tr>
<tr><td>rotor downwash</td><td>\(\sim5\) m/s at the rotor</td><td>stay out of the wake</td></tr></table></div></numbers>
<watch><ul><li>A5 is an assumption about the <i>instrument</i>, not the atmosphere; it is the one most likely to fail first with drones (moving nodes, GNSS errors, rotor noise): see <a href="#/r/open">Open questions</a>.</li><li>Clock errors cancel in the sum \(S\) but not in the difference \(D\): they look like a gradient wind.</li></ul></watch>
</step>

<step status="verified" id="1.6" short="A6 Mass" title="A6 · Mass conservation" eqs="" passes="div U = 0 → 2 unknowns/cell" usedin="6.1 6.2 7.1 7.3">
<does><p>Condition A6: \(\nabla\cdot\mathbf U=0\). The mean wind is then a <b>divergence-free</b> field, which removes one of its three components' worth of freedom per cell (counted in <a href="#/p/6/6.1">6.1</a>) and allows the vector-potential basis of <a href="#/p/7/7.1">7.1</a>. Air is compressible, so this is an approximation; it is derived and sized below.</p></does>
<pdfnote>The PDF justifies A6 only in words (low Mach number, heights far below the density scale height). The mean continuity equation gives \(\nabla\cdot\mathbf U=U_z/H\) instead, with \(H\approx8\)–\(12\ \mathrm{km}\) (the PDF's 10 km is the middle of this range); the derivation shows that the difference is about \(10^{-3}\) of the wind gradient \(U/\Delta\), i.e. below \(0.01\ \mathrm{m/s}\) over a cell.</pdfnote>
<connect>In incompressible aerodynamics \(\nabla\cdot\mathbf u=0\) is the continuity equation. Air at \(M\lt0.3\) is treated as incompressible for the same reason; the only new point is that the <i>mean</i> flow of a deep atmosphere has a density that falls with height.</connect>
<derive>
<p><b>Goal:</b> derive \(\nabla\cdot\mathbf U\) from mass conservation for a window-mean wind in a stratified atmosphere, and show that it is negligible compared with the wind gradients the scheme resolves.</p>
<ol class="chain">
<li><div class="m">\[\frac{\partial\rho}{\partial t}+\nabla\cdot(\rho\,\mathbf u)=0\]</div><div class="why">Mass conservation (continuity equation) for the instantaneous density \(\rho\) and wind \(\mathbf u\): the mass in a fixed volume changes only by flux through its surface (<a href="#/r/toolbox/vector-calculus">divergence theorem</a>). Exact; it holds for the whole flow, turbulence included.</div></li>
<li><div class="m">\[\frac{\rho(t_0+T)-\rho(t_0)}{T}+\nabla\cdot\big(\overline{\rho\,\mathbf u}\big)=0\]</div><div class="why">Average over the window \(\int_{t_0}^{t_0+T}\cdot\,\mathrm dt/T\) (<a href="#/eq/35">(35)</a>). The time derivative integrates to the difference of the end values divided by \(T\); the average commutes with \(\nabla\) because the window is fixed. Here the first term is the end-to-end density change over the window.</div></li>
<li><div class="m">\[\Big|\frac{\Delta\rho}{\rho\,T}\Big|\approx\frac{1}{293\ \mathrm K}\cdot\frac{1\ \mathrm K}{3600\ \mathrm s}\approx10^{-6}\ \mathrm{s^{-1}}\]</div><div class="why">Size of the storage term. The density follows the temperature (\(\rho\propto1/\vartheta\) at fixed pressure), and a slow trend of 1 K per hour (A4, <a href="#/p/1/1.4">1.4</a>) is the largest mean-flow trend assumed. Compare with the wind-gradient scale \(U/\Delta=10/70\ \mathrm s^{-1}=0.14\ \mathrm s^{-1}\): the ratio is \(7\times10^{-6}\), so the term is dropped.</div></li>
<li><div class="m">\[\overline{\rho\,\mathbf u}=R\,\mathbf U+\overline{\rho'\,\mathbf u'},\qquad R(\mathbf x)\equiv\overline\rho\]</div><div class="why">Reynolds decomposition <a href="#/r/toolbox/reynolds">(toolbox)</a> of both factors, \(\rho=R+\rho'\), \(\mathbf u=\mathbf U+\mathbf u'\); the cross terms \(R\,\overline{\mathbf u'}\) and \(\overline{\rho'}\,\mathbf U\) vanish by definition of the mean. The remaining turbulent mass flux \(\overline{\rho'\mathbf u'}\) is dropped in the next step.</div></li>
<li><div class="m">\[\frac{|\rho'|}{R}\approx\frac{|\vartheta'|}{\vartheta}\approx\frac{1\ \mathrm K}{293\ \mathrm K}=3\times10^{-3},\qquad \frac{|\overline{\rho'\mathbf u'}|}{R\,|\mathbf U|}\lesssim3\times10^{-3}\cdot\frac{u'_{\mathrm{rms}}}{U}\approx6\times10^{-4}\]</div><div class="why">At low Mach number the pressure fluctuation of turbulence is only \(p'/p\sim\rho u'^{2}/p=\gamma\,(u'/c)^{2}\lesssim\gamma M^{2}\approx10^{-3}\) (A2, <a href="#/p/1/1.3">1.3</a>), so density fluctuations come from temperature fluctuations: \(\rho'/R=p'/p-\vartheta'/\vartheta\approx-\vartheta'/\vartheta\). With \(u'_{\mathrm{rms}}/U\approx0.2\) and a correlation of at most 1, the turbulent mass flux is under \(10^{-3}\) of the mean mass flux and is dropped. Low Mach number is what makes <b>density fluctuations small</b>; the mean density \(R\) is then a smooth function of height.</div></li>
<li><div class="m">\[\nabla\cdot\big(R\,\mathbf U\big)=0\ \Longrightarrow\ R\,\nabla\cdot\mathbf U+\mathbf U\cdot\nabla R=0\ \Longrightarrow\ \nabla\cdot\mathbf U=-\,\mathbf U\cdot\nabla\ln R\]</div><div class="why">What remains of steps 2–5. Product rule for the divergence, \(\nabla\cdot(R\mathbf U)=R\,\nabla\cdot\mathbf U+\mathbf U\cdot\nabla R\), then divide by \(R\gt0\). Exact for the mean-flow equation; no smallness has been used beyond steps 3 and 5.</div></li>
<li><div class="m">\[\frac{\mathrm dp}{\mathrm dz}=-\rho\,g,\quad p=\rho R_{\mathrm{gas}}\vartheta\ \Longrightarrow\ \frac{\mathrm d\ln p}{\mathrm dz}=-\frac{g}{R_{\mathrm{gas}}\vartheta}=-\frac1H,\qquad H=\frac{R_{\mathrm{gas}}\vartheta}{g}\]</div><div class="why">Hydrostatic balance (vertical momentum balance of the resting atmosphere) with the ideal-gas law. For an isothermal layer \(H\) is constant and \(p,\rho\propto e^{-z/H}\). \(H=287.05\cdot288/9.81=8.4\ \mathrm{km}\) at \(15\ ^\circ\mathrm C\) (7.3 km at \(-23\ ^\circ\mathrm C\)). Including the usual fall of temperature with height (\(\rho\propto\vartheta^{\,g/(R_{\mathrm{gas}}\Gamma)-1}\) for a lapse rate \(\Gamma\)) the density scale height becomes \(10.4\ \mathrm{km}\) at \(6.5\ \mathrm{K/km}\) and \(11.8\ \mathrm{km}\) for the dry-adiabatic \(9.8\ \mathrm{K/km}\): \(H\approx8\)–\(12\ \mathrm{km}\), the PDF's 10 km in the middle.</div></li>
<li><div class="m">\[\nabla\ln R=-\frac{\hat{\mathbf z}}{H}\quad\Longrightarrow\quad\nabla\cdot\mathbf U=\frac{U_z}{H}\]</div><div class="why">Insert the density profile into step 6, with \(H\) now the density scale height of step 7: \(\ln R=\text{const}-z/H\), so the gradient points straight down with magnitude \(1/H\); the dot product with \(\mathbf U\) picks the vertical wind \(U_z\) and flips the sign. Mean flow rising into thinner air must spread out horizontally, hence a positive divergence.</div></li>
<li><div class="m">\[\Big|\nabla\cdot\mathbf U\Big|=\frac{|U_z|}{H}\approx\frac{1\ \mathrm{m/s}}{8500\ \mathrm m}=1.2\times10^{-4}\ \mathrm{s^{-1}}\ \ll\ \frac{U}{\Delta}=0.14\ \mathrm{s^{-1}}\]</div><div class="why">Size of the divergence that A6 neglects: \(|U_z|\lesssim1\ \mathrm{m/s}\) for a mean wind of 10 m/s over modest terrain. Ratio \(8\times10^{-4}\approx10^{-3}\). In wind units: across a cell of size \(\Delta=70\ \mathrm m\) a violation of A6 by this amount changes the wind by \(\Delta\cdot|\nabla\cdot\mathbf U|=0.008\ \mathrm{m/s}\), below the \(0.1\ \mathrm{m/s}\) target. Over the full height of 200 m the density changes by \(200/8500=2.4\ \%\).</div></li>
</ol>
<p>Result: A6 holds to about \(10^{-3}\), because (i) the density scale height is \(\sim10^{4}\) m, much larger than the volume, and (ii) at low Mach number density and its fluctuations are nearly constant. If needed, the exact version is a one-line change: replace \(\mathbf U\) by the mass flux \(R\mathbf U\), which is exactly divergence-free, and rescale by \(R(z)/R(z_0)\), a known factor.</p>
</derive>
<background title="Divergence and the divergence theorem" tool="vector-calculus"><p>\(\nabla\cdot\mathbf F\) is the net outflow of \(\mathbf F\) per unit volume. The divergence theorem \(\oint\mathbf F\cdot\mathrm d\mathbf S=\int\nabla\cdot\mathbf F\,\mathrm dV\) turns "no net mass through the surface of any fixed volume" into the local equation \(\nabla\cdot(\rho\mathbf u)=0\). Product rule: \(\nabla\cdot(R\mathbf U)=R\,\nabla\cdot\mathbf U+\mathbf U\cdot\nabla R\). Consequence used later: every field of the form \(\nabla\times\boldsymbol\Psi\) is divergence-free, because \(\nabla\cdot\nabla\times=0\) (<a href="#/p/7/7.1">7.1</a>).</p></background>
<numbers><div class="tw"><table class="t"><tr><th>quantity</th><th>value</th></tr>
<tr><td>density scale height \(H\)</td><td>8–12 km (8.4 km isothermal at 15 °C)</td></tr>
<tr><td>density drop over a 200 m deep volume</td><td>2.4 %</td></tr>
<tr><td>\(|\nabla\cdot\mathbf U|=U_z/H\) for \(U_z=1\ \mathrm{m/s}\)</td><td>\(1.2\times10^{-4}\ \mathrm{s^{-1}}\)</td></tr>
<tr><td>typical gradient \(U/\Delta\)</td><td>\(0.14\ \mathrm s^{-1}\)</td></tr>
<tr><td>wind error from neglecting it over \(\Delta=70\) m</td><td>0.008 m/s</td></tr></table></div></numbers>
<watch><ul><li>A6 is for the <i>window mean</i>. The instantaneous wind has a divergence (the sound itself is a compression wave), which averages out.</li><li>Over steep terrain or in strong updrafts (\(U_z\sim5\ \mathrm{m/s}\)) the error grows five-fold, to \(0.04\ \mathrm{m/s}\) per cell; still small, but then use the exact \(R\mathbf U\) version.</li></ul></watch>
</step>

<step status="verified" id="1.7" short="Notation" title="Notation essentials" eqs="" usedin="2.5 3.1 4.1 4.3 5.1">
<does><p>Fixes the few objects every later formula uses: the ordered pair \(i\to j\), its chord (length \(L_{ij}\), direction \(\hat{\mathbf t}_{ij}\), midpoint \(\mathbf M_{ij}\), coordinate \(s\)), the transverse direction \(\mathbf e\), the chord average \(\langle q\rangle_{ij}\), and the three different "T"s. Full list: <a href="#/r/symbols">Symbols</a>.</p></does>
<fig caption="One chord. The emitter i is at s = 0, the receiver j at s = L. The unit vector t̂ points from i to j; ê is any unit vector perpendicular to it (the plane of ê is two-dimensional, so every chord has two independent choices). M_ij is the midpoint (not the Mach number!). Schematic, drawn in a plane.">
<svg viewBox="0 0 540 230" role="img" aria-label="Chord from emitter i to receiver j with unit vectors t-hat and e, coordinate s and midpoint M">
<defs>
<marker id="m17-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" class="f-ink"/></marker>
<marker id="m17-d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" class="f-muted"/></marker>
</defs>
<line x1="70" y1="160" x2="470" y2="80" class="s-ink mid"/>
<line x1="70" y1="160" x2="168.1" y2="140.4" class="s-accent thick"/>
<circle cx="168.1" cy="140.4" r="3.5" class="f-accent"/>
<line x1="270" y1="120" x2="328.8" y2="108.2" class="s-ink thick" marker-end="url(#m17-a)"/>
<line x1="270" y1="120" x2="260.2" y2="71" class="s-ink thick" marker-end="url(#m17-a)"/>
<path d="M 267.8,109.2 L 278.6,107.1 L 280.8,117.8" class="s-muted thin"/>
<line x1="78.8" y1="204.1" x2="478.8" y2="124.1" class="s-muted thin" marker-start="url(#m17-d)" marker-end="url(#m17-d)"/>
<circle cx="70" cy="160" r="5" class="f-ink"/><circle cx="470" cy="80" r="5" class="f-ink"/>
<circle cx="270" cy="120" r="4" class="f-panel s-ink mid"/>
<text x="46" y="182" class="tx tx-b">xᵢ</text><text x="476" y="72" class="tx tx-b">xⱼ</text>
<text x="40" y="150" class="tx-m">s = 0</text><text x="460" y="102" class="tx-m">s = L</text>
<text x="120" y="164" class="tx tx-b">s</text>
<text x="334" y="104" class="tx tx-b">t̂ᵢⱼ</text>
<text x="268" y="68" class="tx tx-b">ê  (⊥ t̂ᵢⱼ)</text>
<text x="246" y="138" class="tx tx-b" text-anchor="end">Mᵢⱼ</text>
<text x="290" y="178" class="tx-m">L = Lᵢⱼ = |xⱼ − xᵢ|</text>
<text x="270" y="22" class="tx-m" text-anchor="middle">⟨q⟩ᵢⱼ = (1/L) ∫₀ᴸ q(xᵢ + s t̂) ds   ·   ∂ₑ = ê·∇ at fixed t̂</text>
</svg></fig>
<connect>Same geometry as a line integral in calculus: parametrise the segment by arc length \(s\), take a unit tangent \(\hat{\mathbf t}\), and use the mean value of the integrand along it.</connect>
<derive>
<p><b>Goal:</b> define each chord quantity from the node positions alone, and check the relations used later (components of the wind, effect of reversing the pair).</p>
<ol class="chain">
<li><div class="m">\[L_{ij}=|\mathbf x_j-\mathbf x_i|,\qquad \hat{\mathbf t}_{ij}=\frac{\mathbf x_j-\mathbf x_i}{L_{ij}},\qquad \hat{\mathbf t}_{ji}=-\hat{\mathbf t}_{ij},\quad L_{ji}=L_{ij}\]</div><div class="why">The ordered pair \(i\to j\) has emitter \(i\) and receiver \(j\); \(i\to j\) and \(j\to i\) are different data (\(N(N-1)\) pairs, <a href="#/eq/20">(20)</a>) on the same segment (\(N(N-1)/2\) chords). Normalizing the difference vector gives the unit tangent; reversing the pair flips it.</div></li>
<li><div class="m">\[\mathbf x_{ij}(s)=\mathbf x_i+s\,\hat{\mathbf t}_{ij},\quad 0\le s\le L_{ij},\qquad \mathbf M_{ij}=\mathbf x_{ij}\big(\tfrac L2\big)=\tfrac12(\mathbf x_i+\mathbf x_j)\]</div><div class="why">Arc-length parametrization of the straight chord: \(s\) is the distance from the <b>emitter</b>, so for the reverse pair \(s\) runs from \(j\). \(\mathbf M_{ij}\) is the chord midpoint; the Mach number \(M\) (A2) is a different symbol.</div></li>
<li><div class="m">\[U_\parallel=\mathbf U\cdot\hat{\mathbf t},\qquad U_\perp=\big|\mathbf U\times\hat{\mathbf t}\big|=\big|\mathbf U-U_\parallel\hat{\mathbf t}\big|,\qquad U_\parallel^{2}+U_\perp^{2}=|\mathbf U|^{2}\]</div><div class="why">Split \(\mathbf U\) into a part along \(\hat{\mathbf t}\) and a part in the plane perpendicular to it. With \(\theta\) the angle between \(\mathbf U\) and \(\hat{\mathbf t}\): \(U_\parallel=|\mathbf U|\cos\theta\), \(|\mathbf U\times\hat{\mathbf t}|=|\mathbf U|\sin\theta\) (cross product), and \(\cos^{2}+\sin^{2}=1\) (Pythagoras). \(U_\parallel\) is signed, \(U_\perp\ge0\). Reversing the pair: \(U_\parallel\to-U_\parallel\), \(U_\perp\to U_\perp\) (<a href="#/p/2/2.6">2.6</a>).</div></li>
<li><div class="m">\[\mathbf U_\perp=\sum_{k=1,2}(\mathbf U\cdot\mathbf e_k)\,\mathbf e_k,\qquad U_\perp^{2}=(\mathbf U\cdot\mathbf e_1)^{2}+(\mathbf U\cdot\mathbf e_2)^{2},\qquad \mathbf e_k\cdot\hat{\mathbf t}=0,\ \mathbf e_1\cdot\mathbf e_2=0\]</div><div class="why">\(\{\hat{\mathbf t},\mathbf e_1,\mathbf e_2\}\) is an orthonormal basis of \(\mathbb R^{3}\), so \(\mathbf U\) is the sum of its components; the two transverse components are the two direction data \(\hat{\mathbf n}_{ij}\cdot\mathbf e_k\) of a pair (<a href="#/eq/27">(27)</a>). Any rotation of \((\mathbf e_1,\mathbf e_2)\) about \(\hat{\mathbf t}\) is allowed; the results do not depend on the choice. One \(\mathbf e\) is used for both \(i\to j\) and \(j\to i\).</div></li>
<li><div class="m">\[\partial_e q\equiv\mathbf e\cdot\nabla q,\qquad \langle q\rangle_{ij}=\frac1{L_{ij}}\int_0^{L_{ij}}q\big(\mathbf x_{ij}(s)\big)\,\mathrm ds,\qquad \langle q\rangle_{ji}=\langle q\rangle_{ij}\]</div><div class="why">\(\partial_e\) is the ordinary directional derivative (<a href="#/r/toolbox/gradient-level-sets">toolbox</a>) across the chord. The chord average is the mean value of \(q\) along the segment, and it does not care which end is the start (substitute \(s\to L-s\)). Caution: \(\langle\mathbf U\cdot\hat{\mathbf t}\rangle_{ji}=-\langle\mathbf U\cdot\hat{\mathbf t}\rangle_{ij}\), because the direction \(\hat{\mathbf t}\) inside the integrand flips.</div></li>
<li><div class="m">\[\mathbf U=\overline{\mathbf u},\quad C=\overline{c},\quad \overline{q}(\mathbf x)=\frac1T\int_{t_0}^{t_0+T}q(\mathbf x,t)\,\mathrm dt,\quad \delta c=C-c_0\]</div><div class="why">Capital letters are window means (the unknowns, <a href="#/eq/35">(35)</a>), lower case instantaneous values, \(c_0\) a constant reference (for example \(340\ \mathrm{m/s}\)) chosen so that \(|\delta c|\ll c_0\) (first-order expansion in <a href="#/p/4/4.1">4.1</a>). The chord average acts in <b>space</b>, the overbar in <b>time</b>; the two commute (fixed window, fixed chord) and are applied one after the other.</div></li>
</ol>
</derive>
<example title="One chord with numbers"><p>\(\mathbf x_i=(0,0,10)\ \mathrm m\), \(\mathbf x_j=(240,180,40)\ \mathrm m\), mean wind \(\mathbf U=(8,-2,0.5)\ \mathrm{m/s}\) (uniform).</p>
<ul><li>\(\mathbf x_j-\mathbf x_i=(240,180,30)\ \mathrm m\), \(L=\sqrt{57600+32400+900}\ \mathrm m=301.5\ \mathrm m\), \(\hat{\mathbf t}=(0.796,\,0.597,\,0.0995)\), \(\mathbf M=(120,90,25)\ \mathrm m\).</li>
<li>\(U_\parallel=8(0.796)-2(0.597)+0.5(0.0995)=5.22\ \mathrm{m/s}\); \(|\mathbf U|^{2}=68.25\), so \(U_\perp^{2}=68.25-27.29=40.96\), \(U_\perp=6.40\ \mathrm{m/s}\).</li>
<li>Take \(\mathbf e_1=(0.6,-0.8,0)\) (horizontal, perpendicular to \(\hat{\mathbf t}\): \(0.478-0.478+0=0\)) and \(\mathbf e_2=\hat{\mathbf t}\times\mathbf e_1=(0.080,\,0.060,\,-0.995)\): \(\mathbf U\cdot\mathbf e_1=6.40\), \(\mathbf U\cdot\mathbf e_2=0.02\); \(6.40^{2}+0.02^{2}=40.96\) confirms \(U_\perp\).</li>
<li>Reverse pair \(j\to i\): \(\hat{\mathbf t}_{ji}=-\hat{\mathbf t}\), \(U_\parallel=-5.22\ \mathrm{m/s}\), \(U_\perp=6.40\ \mathrm{m/s}\).</li></ul></example>
<numbers><div class="tw"><table class="t"><tr><th>symbol</th><th>is</th><th>unit</th><th>typical</th></tr>
<tr><td>\(T\)</td><td>length of the averaging window</td><td>s</td><td>10–60 min</td></tr>
<tr><td>\(T_{\mathrm{int}}\)</td><td>integral time scale (memory) of turbulence, <a href="#/p/1/1.4">1.4</a></td><td>s</td><td>10–40 s</td></tr>
<tr><td>\(T_i(\mathbf x)\)</td><td>arrival-time <i>field</i> of emitter \(i\); level sets are the wavefronts; \(\tau_{ij}=T_i(\mathbf x_j)\), \(\mathbf p_{ij}=\nabla T_i(\mathbf x_j)\)</td><td>s (a function of position)</td><td>0 to 1 s</td></tr></table></div></numbers>
<watch><ul><li>\(T\), \(T_{\mathrm{int}}\), \(T_i(\mathbf x)\) are unrelated; \(\mathbf M_{ij}\) (midpoint) is not \(M\) (Mach number); \(\mathbf e\) is a direction, \(e\) in \(\partial_e\) is only its label.</li><li>\(s\) always starts at the emitter; \(\hat{\mathbf t}\) flips with the pair, \(\mathbf e\) is kept.</li></ul></watch>
</step>
</part>`);
