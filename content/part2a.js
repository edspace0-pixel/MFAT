MFAT.addPart(String.raw`
<part id="2" title="Sound in a moving medium" short="Sound in wind" sec="§2">
<lead>All propagation physics follows from one fact: sound moves at the sound speed <i>relative to the air</i>, and the air moves with the wind. This part turns that fact into the eikonal equation — linear in \(c\) and \(\mathbf U\) — and into its exact solution for uniform fields: the drifting sphere.</lead>
<context><p><b>Needs:</b> assumptions A1–A2 (<a href="#/p/1">Part 1</a>). <b>Delivers:</b> the eikonal equation (7) used by the forward model (<a href="#/p/4">Part 4</a>) and the deformable fronts (<a href="#/p/8">Part 8</a>); the exact pair formulas (12)–(14) used for the quick look (<a href="#/p/7/7.5">7.5</a>).</p></context>

<step id="2.1" short="Wave equation" title="Convected wave equation" eqs="1 2" passes="wave equation for p′" usedin="2.2 3.3" status="verified">
<does><p>Linearizes mass and momentum conservation for a small sound disturbance in air that drifts with the wind \(\mathbf U\), and combines them into <b>one wave equation for the pressure</b>. Every later result (dispersion relation, eikonal equation, rays) is a consequence of this equation.</p></does>
<key>
\[\begin{aligned}
&\frac{\mathrm D\rho'}{\mathrm Dt}+\rho_0\,\nabla\cdot\mathbf u'=0,\qquad
\rho_0\,\frac{\mathrm D\mathbf u'}{\mathrm Dt}=-\nabla p',\\
&p'=c^{2}\rho',\qquad
\frac{\mathrm D}{\mathrm Dt}=\frac{\partial}{\partial t}+\mathbf U\cdot\nabla
\end{aligned}\tag{1}\]
\[\frac{\mathrm D^{2}\rho'}{\mathrm Dt^{2}}=-\rho_0\,\nabla\cdot\frac{\mathrm D\mathbf u'}{\mathrm Dt}=\nabla^{2}p'
\;\Longrightarrow\;
\frac{1}{c^{2}}\,\frac{\mathrm D^{2}p'}{\mathrm Dt^{2}}=\nabla^{2}p' \tag{2}\]
</key>
<pdfnote>The PDF requires only a uniform wind. Pulling \(c^{2}\) through \(\mathrm D^{2}/\mathrm Dt^{2}\) in the last step also needs uniform \(c\), and \(\rho_0\) must be constant in the momentum equation. For slowly varying fields, (2) holds locally up to terms of relative order \(\lambda/\Delta\) (A1); the eikonal equation of <a href="#/p/2/2.3">2.3</a> is exactly this local use.</pdfnote>
<connect>These are the Euler equations you know (mass and momentum), expanded to first order about a uniform state — the same small-disturbance idea as linearized aerodynamics.</connect>
<derive>
<p><b>Goal:</b> from the Euler equations of a compressible gas to a single equation for \(p'\) in air drifting with a uniform wind \(\mathbf U\).</p>
<ol class="chain">
<li><div class="m">\[\partial_t\rho+\nabla\cdot(\rho\mathbf u)=0,\qquad \rho\big(\partial_t\mathbf u+(\mathbf u\cdot\nabla)\mathbf u\big)=-\nabla p\]</div><div class="why">Euler equations for mass and momentum. Gravity is dropped: it only stratifies the background over the 10 km scale height, a relative change of \(\lambda/10\ \mathrm{km}\sim10^{-5}\) per wavelength. Viscosity and heat conduction are dropped: they attenuate the amplitude slowly but barely change the phase, which carries the data.</div></li>
<li><div class="m">\[\rho=\rho_0+\rho',\qquad \mathbf u=\mathbf U+\mathbf u',\qquad p=p_0+p'\]</div><div class="why">Perturbation ansatz: a uniform, steady background (constants \(\rho_0,\mathbf U,p_0\); it solves Euler trivially) plus a small acoustic fluctuation. "Small" is quantified in the numbers block: \(|\rho'|/\rho_0\) and \(|\mathbf u'|/c\) are about \(10^{-5}\) for 1 Pa.</div></li>
<li><div class="m">\[\partial_t\rho'+\mathbf U\cdot\nabla\rho'+\rho_0\,\nabla\cdot\mathbf u'+\nabla\cdot(\rho'\mathbf u')=0\]</div><div class="why">Insert into the mass equation and expand \(\nabla\cdot\big((\rho_0+\rho')(\mathbf U+\mathbf u')\big)\). The background terms \(\partial_t\rho_0\) and \(\nabla\cdot(\rho_0\mathbf U)\) vanish, and \(\nabla\cdot(\rho'\mathbf U)=\mathbf U\cdot\nabla\rho'\), because \(\rho_0\) and \(\mathbf U\) are constant.</div></li>
<li><div class="m">\[\frac{\mathrm D\rho'}{\mathrm Dt}+\rho_0\,\nabla\cdot\mathbf u'=0\]</div><div class="why">Drop \(\nabla\cdot(\rho'\mathbf u')\): it is a product of two fluctuations, smaller than the kept terms by a factor \(\sim10^{-5}\). The first two terms form the <a href="#/r/toolbox/material-derivative">material derivative</a> \(\mathrm D/\mathrm Dt\): the rate of change seen by an observer drifting with the air. First equation of <a href="#/eq/1">(1)</a>.</div></li>
<li><div class="m">\[(\rho_0+\rho')\big(\partial_t\mathbf u'+(\mathbf U+\mathbf u')\cdot\nabla\mathbf u'\big)=-\nabla p'\;\;\Longrightarrow\;\;\rho_0\,\frac{\mathrm D\mathbf u'}{\mathrm Dt}=-\nabla p'\]</div><div class="why">Insert into momentum (\(\nabla p_0=0\), and \(\mathbf U\) is constant so no \((\mathbf u'\cdot\nabla)\mathbf U\) term appears). Drop \(\rho'\,\partial_t\mathbf u'\), \(\rho'\,\mathbf U\cdot\nabla\mathbf u'\) and \(\rho_0(\mathbf u'\cdot\nabla)\mathbf u'\): all are products of two fluctuations. Second equation of (1).</div></li>
<li><div class="m">\[p'=\Big(\frac{\partial p}{\partial\rho}\Big)_{\!s}\rho'=c^{2}\rho'\]</div><div class="why">Sound oscillates too fast for heat to flow between air parcels, so each parcel keeps its entropy \(s\): the change is adiabatic. First-order <a href="#/r/toolbox/taylor">Taylor expansion</a> of \(p(\rho,s)\) about the background defines the sound speed \(c\) (ideal gas: \(c^{2}=\gamma R\vartheta\), \(\vartheta\) the air temperature). Third equation of (1).</div></li>
<li><div class="m">\[\frac{\mathrm D^{2}\rho'}{\mathrm Dt^{2}}+\rho_0\,\frac{\mathrm D}{\mathrm Dt}\big(\nabla\cdot\mathbf u'\big)=0\]</div><div class="why">Apply \(\mathrm D/\mathrm Dt\) to the mass equation of (1). The aim: make the velocity enter only through \(\mathrm D\mathbf u'/\mathrm Dt\), which the momentum equation gives.</div></li>
<li><div class="m">\[\frac{\mathrm D}{\mathrm Dt}\,\partial_m f=\partial_m\frac{\mathrm Df}{\mathrm Dt}-(\partial_mU_l)\,\partial_l f=\partial_m\frac{\mathrm Df}{\mathrm Dt}\]</div><div class="why">Product rule for \(\partial_m(\mathbf U\cdot\nabla f)=U_l\,\partial_m\partial_lf+(\partial_mU_l)\,\partial_lf\), together with the symmetry of second derivatives. The last term vanishes for uniform \(\mathbf U\): <b>D/Dt commutes with the gradient</b>. Hence \(\frac{\mathrm D}{\mathrm Dt}\nabla\cdot\mathbf u'=\nabla\cdot\frac{\mathrm D\mathbf u'}{\mathrm Dt}\).</div></li>
<li><div class="m">\[\frac{\mathrm D^{2}\rho'}{\mathrm Dt^{2}}=-\rho_0\,\nabla\cdot\frac{\mathrm D\mathbf u'}{\mathrm Dt}=\nabla\cdot\big(\nabla p'\big)=\nabla^{2}p'\]</div><div class="why">Move the second term of step 7 to the right, then insert the divergence of the momentum equation \(\rho_0\mathrm D\mathbf u'/\mathrm Dt=-\nabla p'\). First two equalities of <a href="#/eq/2">(2)</a>.</div></li>
<li><div class="m">\[\frac{1}{c^{2}}\,\frac{\mathrm D^{2}p'}{\mathrm Dt^{2}}=\nabla^{2}p'\]</div><div class="why">Insert \(\rho'=p'/c^{2}\). \(c\) is a constant, so it passes through \(\mathrm D^{2}/\mathrm Dt^{2}\). This is <a href="#/eq/2">(2)</a>.</div></li>
</ol>
<p><b>Check.</b> For \(\mathbf U=0\), \(\mathrm D/\mathrm Dt=\partial_t\) and (2) is the ordinary wave equation \(\partial_t^{2}p'=c^{2}\nabla^{2}p'\). With wind, the change of variables \(\mathbf x'=\mathbf x-\mathbf Ut\) (a <b>Galilean transformation</b> into the frame drifting with the air) turns \(\mathrm D/\mathrm Dt\) into \(\partial_t\): in that frame the wave equation is again the ordinary one.</p>
</derive>
<background title="Linearized flow equations" tool="linear-acoustics"><p>Sound is a tiny disturbance: pressure changes of 1 Pa on 10⁵ Pa. Writing every field as background plus fluctuation and keeping only terms linear in the fluctuations turns the nonlinear Euler equations into linear equations with constant coefficients, whose solutions superpose. This is the same step as the small-disturbance equations of aerodynamics; the only new ingredient is that the background moves.</p></background>
<background title="Material derivative" tool="material-derivative"><p>\(\mathrm Df/\mathrm Dt=\partial_tf+\mathbf U\cdot\nabla f\) is the rate of change of \(f\) along the path \(\mathbf x(t)=\mathbf x_0+\mathbf Ut\) of an air parcel (chain rule: \(\tfrac{\mathrm d}{\mathrm dt}f(\mathbf x(t),t)\)). Wind makes the fluctuation at a fixed point change faster or slower than the parcel feels it.</p></background>
<example title="Check: a plane pulse in 1D"><p>\(p'=f\big(x-(U+c)t\big)\) with \(\mathrm D/\mathrm Dt=\partial_t+U\partial_x\):</p>
\[\frac{\mathrm Dp'}{\mathrm Dt}=-(U+c)f'+Uf'=-c\,f',\qquad \frac{\mathrm D^{2}p'}{\mathrm Dt^{2}}=c^{2}f''=c^{2}\,\partial_x^{2}p'\ \checkmark\]
<p>The pulse moves at \(U+c\) downwind and (with \(f(x+(c-U)t)\)) at \(c-U\) upwind: \(350\) and \(330\ \mathrm{m/s}\) for \(U=10\ \mathrm{m/s}\), \(c=340\ \mathrm{m/s}\).</p></example>
<numbers><p>For a loud tone, \(p'=1\ \mathrm{Pa}\) (94 dB), \(\rho_0=1.2\ \mathrm{kg/m^3}\), \(c=340\ \mathrm{m/s}\):</p>
\[\frac{\rho'}{\rho_0}=\frac{p'}{\rho_0c^{2}}\approx7\times10^{-6},\qquad |\mathbf u'|=\frac{p'}{\rho_0c}\approx2.4\times10^{-3}\ \mathrm{m/s},\qquad \frac{|\mathbf u'|}{c}\approx7\times10^{-6}\]
<p>The acoustic velocity is thousands of times smaller than a 10 m/s wind; products of fluctuations (relative size \(\sim10^{-5}\)) are negligible.</p></numbers>
<watch><ul><li>\(\mathbf u'\) is the tiny acoustic particle velocity, not the wind; the wind is \(\mathbf U\).</li><li>\(\mathrm D/\mathrm Dt\) follows the air, not the wave: the wave moves relative to the air at speed \(c\).</li></ul></watch>
</step>

<step id="2.2" short="Dispersion" title="Dispersion relation, phase and ray velocity" eqs="3 4 5" passes="ω = c|k| + U·k" usedin="2.3 2.4 3.3 4.1" status="verified">
<does><p>Tries one plane wave in the wave equation <a href="#/eq/2">(2)</a>. This turns the PDE into the algebraic <b>dispersion relation</b> \(\omega(\mathbf k)\), which is <b>linear in \(c\) and \(\mathbf U\)</b> and defines two different velocities: the front's (phase) and the energy's (ray).</p></does>
<key>
\[p'=\hat p\,e^{\,i(\mathbf k\cdot\mathbf x-\omega t)}:\qquad
\frac{\partial}{\partial t}\to-i\omega,\quad
\nabla\to i\mathbf k,\quad
\frac{\mathrm D}{\mathrm Dt}\to-i\,(\omega-\mathbf U\cdot\mathbf k)\tag{3}\]
\[(\omega-\mathbf U\cdot\mathbf k)^{2}=c^{2}|\mathbf k|^{2}
\;\Longrightarrow\;
\omega=c\,|\mathbf k|+\mathbf U\cdot\mathbf k\tag{4}\]
\[v_{\mathrm{ph}}=\frac{\omega}{|\mathbf k|}=c+\mathbf U\cdot\hat{\mathbf n},\qquad
\mathbf v_{\mathrm{ray}}=\nabla_{\mathbf k}\,\omega=c\,\hat{\mathbf n}+\mathbf U,\qquad
\hat{\mathbf n}=\frac{\mathbf k}{|\mathbf k|}\tag{5}\]
</key>
<fig caption="One plane wave in wind, as vectors (U/c = 0.4 at 40° to n̂, exaggerated). The front moves along n̂ at v_ph = c + U·n̂; the energy moves along c n̂ + U. The front 1 s after O passes through the tip of the ray vector; the ray is tilted from n̂ by β with tan β = U⊥ₙ/(c + U·n̂), U⊥ₙ the wind component across n̂.">
<svg viewBox="0 0 480 240" role="img" aria-label="Vector diagram of front normal, wind and ray velocity">
<defs>
<marker id="m22-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-normal"/></marker>
<marker id="m22-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-ray"/></marker>
<marker id="m22-w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-wind"/></marker>
</defs>
<line x1="195.4" y1="23" x2="280.4" y2="170.2" class="s-sound mid"/>
<text x="204" y="24" class="tx-m">front 1 s later</text>
<line x1="209.9" y1="140" x2="249.7" y2="117" class="s-muted dash thin"/>
<line x1="80" y1="215" x2="209.9" y2="140" class="s-normal thick" marker-end="url(#m22-n)"/>
<line x1="209.9" y1="140" x2="230.4" y2="83.6" class="s-wind thick" marker-end="url(#m22-w)"/>
<line x1="80" y1="215" x2="230.4" y2="83.6" class="s-ray thick" marker-end="url(#m22-r)"/>
<path d="M131.96,185 A60,60 0 0 0 125.2,175.6" class="s-ink thin"/>
<circle cx="80" cy="215" r="4" class="f-ink"/>
<text x="62" y="232" class="tx tx-b">O</text>
<text x="146" y="198" class="tx f-normal tx-b">c n̂</text>
<text x="205" y="118" class="tx f-wind tx-b">U</text>
<text x="165" y="136" class="tx f-ray tx-b" text-anchor="end">c n̂ + U</text>
<text x="140" y="172" class="tx-m">β</text>
<text x="256" y="124" class="tx-m">v_ph</text>
<text x="238" y="58" class="tx-m">U⊥ₙ (along the front)</text>
<text x="286" y="176" class="tx-m">front</text>
</svg></fig>
<connect>The wind term is the <a href="#/r/toolbox/doppler">Doppler shift</a>: in the air's own frame the frequency is \(\omega'=\omega-\mathbf U\cdot\mathbf k=c|\mathbf k|\), and the moving air carries the wave pattern past a fixed observer at the extra rate \(\mathbf U\cdot\mathbf k\).</connect>
<derive>
<p><b>Goal:</b> turn the PDE (2) into an algebraic relation \(\omega(\mathbf k)\), then read off the two velocities.</p>
<ol class="chain">
<li><div class="m">\[p'(\mathbf x,t)=\hat p\,e^{\,i\theta},\qquad \theta=\mathbf k\cdot\mathbf x-\omega t\]</div><div class="why">Ansatz: <b>one</b> <a href="#/r/toolbox/plane-waves">Fourier mode</a>, with constant complex amplitude \(\hat p\), wave vector \(\mathbf k\) and frequency \(\omega\). It is a guess that is tested by insertion, not "the Fourier transform". It is enough because (2) is linear with constant coefficients: every solution is a superposition of such modes (Fourier), and each mode must satisfy the relation found below on its own.</div></li>
<li><div class="m">\[\partial_te^{i\theta}=-i\omega\,e^{i\theta},\qquad \partial_me^{i\theta}=ik_m\,e^{i\theta}\]</div><div class="why">\(\theta\) depends on \(t\) through \(-\omega t\), hence the factor \(-i\omega\) (minus sign!); and on \(x_m\) through \(k_mx_m\), hence \(+ik_m\). So \(\partial_t\to-i\omega\), \(\nabla\to i\mathbf k\). Equation <a href="#/eq/3">(3)</a>, first two entries.</div></li>
<li><div class="m">\[\frac{\mathrm D}{\mathrm Dt}=\partial_t+\mathbf U\cdot\nabla\;\to\;-i\omega+i\,\mathbf U\cdot\mathbf k=-i\,(\omega-\mathbf U\cdot\mathbf k)\]</div><div class="why">Insert step 2 into the definition of D/Dt from <a href="#/eq/1">(1)</a>. Third entry of (3). Applying D/Dt twice gives the factor \(\big(-i(\omega-\mathbf U\cdot\mathbf k)\big)^{2}=-(\omega-\mathbf U\cdot\mathbf k)^{2}\).</div></li>
<li><div class="m">\[\nabla^{2}\to(i\mathbf k)\cdot(i\mathbf k)=-|\mathbf k|^{2}\]</div><div class="why">\(\nabla^{2}=\nabla\cdot\nabla\); each \(\nabla\) gives \(i\mathbf k\).</div></li>
<li><div class="m">\[-\frac{(\omega-\mathbf U\cdot\mathbf k)^{2}}{c^{2}}\,\hat p\,e^{i\theta}=-|\mathbf k|^{2}\,\hat p\,e^{i\theta}\;\Longrightarrow\;(\omega-\mathbf U\cdot\mathbf k)^{2}=c^{2}|\mathbf k|^{2}\]</div><div class="why">Insert steps 3 and 4 into <a href="#/eq/2">(2)</a>. A non-trivial wave has \(\hat p\ne0\); divide by \(-\hat p\,e^{i\theta}/c^{2}\). First half of <a href="#/eq/4">(4)</a>.</div></li>
<li><div class="m">\[\omega=\mathbf U\cdot\mathbf k\;\pm\;c\,|\mathbf k|\]</div><div class="why">Take the square root (<a href="#/r/toolbox/quadratic-roots">two roots</a>).</div></li>
<li><div class="m">\[\omega=c\,|\mathbf k|+\mathbf U\cdot\mathbf k\]</div><div class="why">Keep the plus root. For \(\mathbf U=0\) it is \(\omega=c|\mathbf k|\), a crest of \(e^{i(\mathbf k\cdot\mathbf x-\omega t)}\) that moves <i>along</i> \(\mathbf k\). The minus root describes the same physical wave: \(p'\) is real, so modes come in pairs \((\mathbf k,\omega)\) and \((-\mathbf k,-\omega)\), and the minus root at \(\mathbf k\) equals minus the plus root at \(-\mathbf k\). Nothing is lost by keeping \(\omega\gt0\) and letting \(\mathbf k\) point along the propagation. This is <a href="#/eq/4">(4)</a>.</div></li>
<li><div class="m">\[v_{\mathrm{ph}}=\frac{\omega}{|\mathbf k|}=c+\mathbf U\cdot\frac{\mathbf k}{|\mathbf k|}=c+\mathbf U\cdot\hat{\mathbf n}\]</div><div class="why">The crests \(\mathbf k\cdot\mathbf x-\omega t=\text{const}\) are planes \(\hat{\mathbf n}\cdot\mathbf x=(\omega/|\mathbf k|)\,t+\text{const}\): they advance along \(\hat{\mathbf n}\) at \(\omega/|\mathbf k|\). Divide (4) by \(|\mathbf k|\). Only the wind component <i>along the normal</i> adds to \(c\).</div></li>
<li><div class="m">\[\frac{\partial|\mathbf k|}{\partial k_m}=\frac{\partial}{\partial k_m}\sqrt{k_lk_l}=\frac{k_m}{|\mathbf k|}=\hat n_m,\qquad \frac{\partial(U_lk_l)}{\partial k_m}=U_m\]</div><div class="why">Differentiate the two terms of \(\omega\) with respect to the components of \(\mathbf k\) (the index \(l\) is summed); \(\mathbf U\) and \(c\) do not depend on \(\mathbf k\).</div></li>
<li><div class="m">\[\mathbf v_{\mathrm{ray}}=\nabla_{\mathbf k}\,\omega=c\,\hat{\mathbf n}+\mathbf U\]</div><div class="why">Assemble. \(\nabla_{\mathbf k}\omega\) is the <a href="#/r/toolbox/dispersion">group velocity</a>: the velocity of a wave packet, i.e. of the energy. This is the ray velocity of <a href="#/eq/5">(5)</a>.</div></li>
<li><div class="m">\[\mathbf v_{\mathrm{ray}}\cdot\hat{\mathbf n}=c+\mathbf U\cdot\hat{\mathbf n}=v_{\mathrm{ph}},\qquad \mathbf v_{\mathrm{ray}}=v_{\mathrm{ph}}\,\hat{\mathbf n}+\mathbf U_{\perp n},\quad \mathbf U_{\perp n}=\mathbf U-(\mathbf U\cdot\hat{\mathbf n})\hat{\mathbf n}\]</div><div class="why">Split \(\mathbf U\) into its parts along and across \(\hat{\mathbf n}\). The ray moves with the front along \(\hat{\mathbf n}\) (energy cannot leave the front) and drifts <i>along</i> the front with the cross-normal wind.</div></li>
<li><div class="m">\[\tan\beta=\frac{|\mathbf U_{\perp n}|}{c+\mathbf U\cdot\hat{\mathbf n}}\approx\frac{|\mathbf U_{\perp n}|}{c}\]</div><div class="why">Angle \(\beta\) between ray and normal. The approximation drops the relative correction \(\mathbf U\cdot\hat{\mathbf n}/c\sim M\approx0.03\) in the denominator.</div></li>
</ol>
<p>Because (4) is linear in \(c\) and \(\mathbf U\), and homogeneous of degree one in \(\mathbf k\), dividing by \(\omega\) later (2.3) produces the eikonal equation that is linear in the unknowns.</p>
</derive>
<background title="Plane waves and Fourier modes" tool="plane-waves"><p>\(e^{i(\mathbf k\cdot\mathbf x-\omega t)}\) is constant on planes \(\hat{\mathbf n}\cdot\mathbf x=\text{const}+(\omega/|\mathbf k|)t\) that move along \(\hat{\mathbf n}\): wavelength \(\lambda=2\pi/|\mathbf k|\), period \(2\pi/\omega\). The physical pressure is the real part. Derivatives become multiplications, which is why a PDE with constant coefficients becomes an algebraic equation.</p></background>
<background title="Phase and group velocity" tool="dispersion"><p>The phase velocity \(\omega/|\mathbf k|\) is how fast a crest moves. A packet \(\int a(\mathbf k)e^{i(\mathbf k\cdot\mathbf x-\omega(\mathbf k)t)}\mathrm d\mathbf k\) with \(a\) concentrated near \(\mathbf k_0\) has its maximum where the phase is stationary in \(\mathbf k\): \(\mathbf x=\nabla_{\mathbf k}\omega\,t\). So energy moves at the group velocity \(\nabla_{\mathbf k}\omega\). They differ when \(\omega(\mathbf k)\) is not proportional to \(|\mathbf k|\); here wind makes them differ in direction.</p></background>
<example title="Doppler shift and wavelength at 2 kHz"><p>\(c=340\ \mathrm{m/s}\), \(\mathbf U\cdot\hat{\mathbf n}=5\ \mathrm{m/s}\) (wind component along the normal).</p>
<ul><li>Fixed pattern with the still-air wavelength \(\lambda=0.17\ \mathrm m\) (\(|\mathbf k|=2\pi/0.17\)): a fixed observer hears \(f=\dfrac{c+\mathbf U\cdot\hat{\mathbf n}}{\lambda}=2000+\dfrac{5}{0.17}\approx2029\ \mathrm{Hz}\).</li>
<li>Fixed emitted frequency \(f=2000\ \mathrm{Hz}\): the wavelength becomes \(\lambda=v_{\mathrm{ph}}/f=345/2000=0.1725\ \mathrm m\), and the frequency stays 2000 Hz (2.4).</li></ul></example>
<numbers><p>Crosswind \(U_{\perp n}=8\ \mathrm{m/s}\), \(c=340\ \mathrm{m/s}\): \(\beta\approx8/340=0.0235\ \mathrm{rad}\approx1.35^\circ\). Over a 300 m path the energy path lies \(\approx7\ \mathrm m\) beside the straight line along \(\hat{\mathbf n}\), about twice the 3.6 m Fresnel radius (<a href="#/p/1/1.2">1.2</a>): small, but not negligible against fine resolution.</p></numbers>
<watch><ul><li>\(\partial_t\to-i\omega\) for \(e^{i(\mathbf k\cdot\mathbf x-\omega t)}\) (not \(+i\omega\)); the sign is what makes \(\omega-\mathbf U\cdot\mathbf k\) appear.</li><li>The plane wave is one Fourier mode used as an <i>ansatz</i>, not a transform of the data.</li><li>\(\hat{\mathbf n}=\mathbf k/|\mathbf k|\) is the front normal, not the direction of energy flow, which is \(\mathbf v_{\mathrm{ray}}\).</li></ul></watch>
</step>

<step id="2.3" short="Eikonal" title="Eikonal equation and local slowness" eqs="6 7 8" passes="pattern Tᵢ, linear in c, U" usedin="2.4 2.5 4.1 4.5 8.2 8.4" status="verified">
<does><p>Describes the whole wave of emitter \(i\) by one <b>arrival-time pattern</b> \(T_i(\mathbf x)\) — the time at which the front passes \(\mathbf x\) — and derives the equation it obeys. For a given pattern this equation is <b>linear in \(c\) and \(\mathbf U\)</b>: the property the whole scheme exploits.</p></does>
<key>
\[\phi_i(\mathbf x,t)=\omega\big(t-T_i(\mathbf x)\big),\qquad \mathbf k=-\nabla\phi_i=\omega\,\nabla T_i \tag{6}\]
\[c(\mathbf x)\,|\nabla T_i|+\mathbf U(\mathbf x)\cdot\nabla T_i=1,\qquad T_i(\mathbf x_i)=0 \tag{7}\]
\[\nabla T_i=|\nabla T_i|\,\hat{\mathbf n}\quad\Longrightarrow\quad |\nabla T_i|=\frac{1}{c+\mathbf U\cdot\hat{\mathbf n}} \tag{8}\]
</key>
<fig caption="Fronts Tᵢ = const of one emitter in a uniform wind (U/c = 0.4, exaggerated for visibility). An array at P measures the normal n̂ ∥ ∇Tᵢ; the pulse's energy moves along c n̂ + U, which here is the straight line from xᵢ.">
<svg viewBox="0 0 540 240" role="img" aria-label="Drifting wavefronts with front normal and ray direction at a point P">
<defs>
<marker id="m23-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-normal"/></marker>
<marker id="m23-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-ray"/></marker>
<marker id="m23-w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-wind"/></marker>
</defs>
<line x1="22" y1="22" x2="72" y2="22" class="s-wind thick" marker-end="url(#m23-w)"/>
<text x="80" y="26" class="tx-m">U (exaggerated)</text>
<line x1="60" y1="120" x2="180" y2="120" class="s-muted dash thin"/>
<circle cx="100" cy="120" r="3" class="s-muted"/><circle cx="140" cy="120" r="3" class="s-muted"/><circle cx="180" cy="120" r="3" class="s-muted"/>
<text x="64" y="140" class="tx-m tx-s">centres drift with U</text>
<path d="M176.6,55.7 A100,100 0 0 1 176.6,184.3" class="s-sound mid"/>
<path d="M307.7,11.1 A200,200 0 0 1 307.7,228.9" class="s-sound mid"/>
<path d="M458.2,7.6 A300,300 0 0 1 458.2,232.4" class="s-sound mid"/>
<text x="184" y="190" class="tx-m">Tᵢ = t₁</text>
<text x="315" y="228" class="tx-m">Tᵢ = t₂</text>
<text x="465" y="230" class="tx-m">Tᵢ = t₃</text>
<circle cx="60" cy="120" r="4.5" class="f-ink"/>
<text x="40" y="112" class="tx tx-b">xᵢ</text>
<line x1="60" y1="120" x2="327.9" y2="51.6" class="s-ray dot thin"/>
<line x1="327.9" y1="51.6" x2="384.3" y2="31.1" class="s-normal thick" marker-end="url(#m23-n)"/>
<line x1="384.3" y1="31.1" x2="408.3" y2="31.1" class="s-wind mid dash" marker-end="url(#m23-w)"/>
<line x1="327.9" y1="51.6" x2="408.3" y2="31.1" class="s-ray thick" marker-end="url(#m23-r)"/>
<circle cx="327.9" cy="51.6" r="4" class="f-ink"/>
<text x="312" y="70" class="tx tx-b">P</text>
<text x="362" y="22" class="tx f-normal tx-b">n̂</text>
<text x="414" y="36" class="tx f-ray tx-b">c n̂ + U</text>
</svg></fig>
<connect>Wavefronts are the <a href="#/r/toolbox/gradient-level-sets">level sets</a> \(T_i=\text{const}\) of the pattern — like contour lines of a height map, with \(\nabla T_i\) perpendicular to them and pointing towards later arrival.</connect>
<derive>
<p><b>Goal:</b> turn the dispersion relation <a href="#/eq/4">(4)</a>, valid for one plane wave, into an equation for a curved front in a non-uniform medium.</p>
<ol class="chain">
<li><div class="m">\[p'(\mathbf x,t)\approx \hat p(\mathbf x)\,e^{-i\phi_i(\mathbf x,t)},\qquad \phi_i=\omega\big(t-T_i(\mathbf x)\big)\]</div><div class="why">By A1 the medium changes slowly over a wavelength, so locally the wave looks like a plane wave. Write its phase with one function \(T_i\): at \(t=T_i(\mathbf x)\) the phase at \(\mathbf x\) is zero — the front is there. One \(\omega\) serves everywhere because a steady medium conserves frequency along rays (A3, <a href="#/p/2/2.4">2.4</a>).</div></li>
<li><div class="m">\[\mathbf k=-\nabla\phi_i=\omega\,\nabla T_i\]</div><div class="why">For a plane wave, \(e^{i(\mathbf k\cdot\mathbf x-\omega t)}=e^{-i\phi}\) with \(\phi=\omega t-\mathbf k\cdot\mathbf x\), so \(\mathbf k=-\nabla\phi\). Define the local wave vector the same way; \(\nabla\phi_i=-\omega\nabla T_i\) because \(\omega t\) does not depend on \(\mathbf x\). This is <a href="#/eq/6">(6)</a>.</div></li>
<li><div class="m">\[\omega=c\,\big|\omega\nabla T_i\big|+\mathbf U\cdot\omega\nabla T_i\]</div><div class="why">Insert \(\mathbf k\) into the dispersion relation \(\omega=c|\mathbf k|+\mathbf U\cdot\mathbf k\) <a href="#/eq/4">(4)</a>, now with the local values \(c(\mathbf x)\), \(\mathbf U(\mathbf x)\).</div></li>
<li><div class="m">\[1=c\,|\nabla T_i|+\mathbf U\cdot\nabla T_i\]</div><div class="why">\(\omega\gt0\), so \(|\omega\nabla T_i|=\omega|\nabla T_i|\); divide by \(\omega\). The frequency drops out: every frequency in the band shares the same pattern (air is non-dispersive). With \(T_i(\mathbf x_i)=0\) — the clock starts at emission — this is <a href="#/eq/7">(7)</a>.</div></li>
<li><div class="m">\[\nabla T_i=|\nabla T_i|\,\hat{\mathbf n},\qquad \hat{\mathbf n}=\frac{\mathbf k}{|\mathbf k|}=\frac{\nabla T_i}{|\nabla T_i|}\]</div><div class="why">Any vector is its length times its unit direction. \(\hat{\mathbf n}\) is the front normal of <a href="#/eq/5">(5)</a>, since \(\mathbf k\parallel\nabla T_i\).</div></li>
<li><div class="m">\[1=|\nabla T_i|\,\big(c+\mathbf U\cdot\hat{\mathbf n}\big)\;\Longrightarrow\;|\nabla T_i|=\frac{1}{c+\mathbf U\cdot\hat{\mathbf n}}\]</div><div class="why">Insert into (7) and factor out \(|\nabla T_i|\). The bracket is the phase speed \(v_{\mathrm{ph}}\) of <a href="#/eq/5">(5)</a>, so (8) reads: seconds per metre of front advance \(=1/\)phase speed.</div></li>
</ol>
<p><b>Why linear?</b> Fix the pattern \(T_i\). At a point \(\mathbf x\), \(a=|\nabla T_i|\) and \(\mathbf b=\nabla T_i\) are just numbers, and (7) reads \(a\,c+\mathbf b\cdot\mathbf U=1\): one linear equation in the four unknowns \((c,U_1,U_2,U_3)\). Fronts from several emitters give several such equations at the same point — the seed of the node anemometer (<a href="#/p/4/4.5">4.5</a>) and of front alignment (<a href="#/p/8/8.4">8.4</a>).</p>
</derive>
<background title="Geometric acoustics (high-frequency limit)" tool="geometric-acoustics"><p>When the wavelength is much smaller than the scale on which \(c\) and \(\mathbf U\) change (A1), a wave locally behaves like a plane wave whose amplitude and direction vary slowly. Inserting \(\hat p(\mathbf x)\,e^{-i\omega(t-T(\mathbf x))}\) into the wave equation and keeping only the highest power of \(\omega\) gives exactly the eikonal equation; amplitudes only enter at the next order. The same limit turns wave optics into ray optics.</p></background>
<example title="Phase as a counter"><p>\(\phi_i(\mathbf x,t)/2\pi\) counts the periods that have passed at \(\mathbf x\) since the front arrived: negative before arrival (\(t\lt T_i\)), zero at arrival, positive afterwards. Only its derivatives enter the physics: \(-\nabla\phi_i=\mathbf k\) and \(\partial_t\phi_i=\omega\).</p></example>
<example title="Slowness in a 10 m/s wind"><p>\(\mathbf U=(10,0)\,\mathrm{m/s}\), \(c=340\,\mathrm{m/s}\), front normal at 60° to the wind: \(\hat{\mathbf n}=(\tfrac12,\tfrac{\sqrt3}{2})\).</p>
\[\mathbf U\cdot\hat{\mathbf n}=5\ \mathrm{m/s}\quad\Longrightarrow\quad|\nabla T_i|=\frac{1}{345}\ \mathrm{s/m}\]
<p>The front needs \(1/345\) s per metre along its normal — 5 m/s faster than in still air, because only the wind component along \(\hat{\mathbf n}\) counts.</p></example>
<watch><ul><li>\(\hat{\mathbf n}\) is the direction the <b>front faces</b> (phase travel). The pulse's energy moves along \(c\hat{\mathbf n}+\mathbf U\), a different direction whenever there is crosswind (<a href="#/p/2/2.2">2.2</a>). An array measures \(\hat{\mathbf n}\).</li><li>(8) holds <b>exactly</b> at every point within ray theory (A1); no linearization in the Mach number was used.</li></ul></watch>
</step>

<step id="2.4" short="Rays" title="Rays and frequency conservation" eqs="9" passes="rays; ω conserved" usedin="3.2 8.1 8.6" status="verified">
<does><p>Follows the pulse: rays are the characteristics of the eikonal equation, i.e. <b>Hamilton's equations with \(\omega(\mathbf x,\mathbf k,t)\) as Hamiltonian</b>. They give the ray path, and in a steady medium they show that the frequency never changes — which is why frequency bands separate the emitters.</p></does>
<key>
\[\begin{aligned}
&\frac{\mathrm dx_m}{\mathrm dt}=\frac{\partial\omega}{\partial k_m}=c\,\hat k_m+U_m,\qquad
\frac{\mathrm dk_m}{\mathrm dt}=-\frac{\partial\omega}{\partial x_m}=-|\mathbf k|\,\partial_mc-k_l\,\partial_mU_l,\\
&\frac{\mathrm d\omega}{\mathrm dt}=\frac{\partial\omega}{\partial t}\qquad(\text{sum over }l)
\end{aligned}\tag{9}\]
</key>
<fig caption="Example: shear flow U₁(x₃) growing with height (strongly exaggerated; U₁ = 0.3c at the emitter height). A downwind ray starts horizontally. Since k̇₃ = −k₁ ∂U₁/∂x₃ is negative here (k₁ and the shear are positive), the wave vector k (purple) tilts down and the ray bends towards the ground. The ray stays flatter than k̂ (27° vs 31° below horizontal at the later point) because the wind adds to its horizontal speed. Path integrated from (9).">
<svg viewBox="0 0 560 280" role="img" aria-label="Ray bending towards the ground in a wind that increases with height">
<defs>
<marker id="m24-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-normal"/></marker>
<marker id="m24-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-ray"/></marker>
<marker id="m24-w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-wind"/></marker>
</defs>
<line x1="8" y1="250" x2="552" y2="250" class="s-ink mid"/>
<text x="440" y="268" class="tx-m">ground, x₃ = 0</text>
<line x1="16" y1="250" x2="16" y2="30" class="s-muted thin"/>
<text x="22" y="28" class="tx-m">x₃</text>
<line x1="16" y1="200" x2="28" y2="200" class="s-wind thick" marker-end="url(#m24-w)"/>
<line x1="16" y1="150" x2="40" y2="150" class="s-wind thick" marker-end="url(#m24-w)"/>
<line x1="16" y1="100" x2="52" y2="100" class="s-wind thick" marker-end="url(#m24-w)"/>
<line x1="16" y1="50" x2="64" y2="50" class="s-wind thick" marker-end="url(#m24-w)"/>
<text x="74" y="54" class="tx-m">wind U₁(x₃) grows with height</text>
<path d="M60.0,100.0 L99.0,100.9 L137.7,103.6 L176.0,108.0 L213.7,114.2 L250.6,122.0 L286.5,131.4 L321.2,142.3 L354.7,154.6 L386.7,168.2 L417.3,183.1 L446.2,199.1 L473.4,216.1" class="s-ray thick" marker-end="url(#m24-r)"/>
<circle cx="60" cy="100" r="4.5" class="f-ink"/>
<text x="46" y="88" class="tx tx-b">xᵢ</text>
<line x1="219.8" y1="88.9" x2="207.6" y2="139.5" class="s-sound mid"/>
<line x1="213.7" y1="114.2" x2="262.3" y2="125.9" class="s-normal thick" marker-end="url(#m24-n)"/>
<text x="268" y="144" class="tx f-normal tx-b">k̂</text>
<line x1="431.7" y1="159.1" x2="402.9" y2="207.1" class="s-sound mid"/>
<line x1="417.3" y1="183.1" x2="460.2" y2="208.8" class="s-normal thick" marker-end="url(#m24-n)"/>
<text x="432" y="228" class="tx f-normal tx-b">k̂</text>
<text x="226" y="86" class="tx-m">front</text>
<text x="390" y="150" class="tx f-ray tx-b">ray</text>
</svg></fig>
<connect>This is Hamiltonian mechanics with \(\mathbf x\leftrightarrow q\), \(\mathbf k\leftrightarrow p\), \(\omega\leftrightarrow H\): a ray is a phase-space trajectory, and \(\omega\) is the "energy", conserved when \(H\) has no explicit time dependence — as for the harmonic oscillator and the pendulum.</connect>
<derive>
<p><b>Goal:</b> show that rays obey Hamilton's equations with Hamiltonian <a href="#/eq/4">(4)</a>, and evaluate the right-hand sides explicitly.</p>
<ol class="chain">
<li><div class="m">\[\omega(\mathbf x,\mathbf k,t)=c(\mathbf x,t)\,|\mathbf k|+\mathbf U(\mathbf x,t)\cdot\mathbf k\]</div><div class="why">The dispersion relation <a href="#/eq/4">(4)</a> with local values (A1: the medium varies slowly over a wavelength). Here \(\mathbf x,\mathbf k,t\) are <b>independent</b> arguments, exactly as \(q,p,t\) in a Hamiltonian \(H(q,p,t)\).</div></li>
<li><div class="m">\[p'\approx\hat p\,e^{i\theta(\mathbf x,t)}:\qquad \mathbf k=\nabla\theta,\quad \omega=-\partial_t\theta;\qquad\text{steady: }\theta=\omega_0\big(T(\mathbf x)-t\big)=-\phi\]</div><div class="why">A general slowly varying phase \(\theta\), signed as in \(e^{i(\mathbf k\cdot\mathbf x-\omega t)}\), defines the local wave vector and frequency as its space and time derivatives (for a plane wave they are the constants \(\mathbf k\), \(\omega\)). In a steady medium \(\theta\) is the phase of <a href="#/eq/6">(6)</a> with the sign flipped.</div></li>
<li><div class="m">\[\partial_t\theta+\omega\big(\mathbf x,\nabla\theta,t\big)=0\]</div><div class="why">Insert both into step 1: the local dispersion relation becomes a first-order PDE for \(\theta\), a <b>Hamilton–Jacobi equation</b> with Hamiltonian \(\omega\). For a steady medium and \(\theta=\omega_0(T-t)\) it reduces to the eikonal equation <a href="#/eq/7">(7)</a> after dividing by \(\omega_0\).</div></li>
<li><div class="m">\[\partial_t k_m+\frac{\partial\omega}{\partial x_m}+\frac{\partial\omega}{\partial k_l}\,\partial_mk_l=0\]</div><div class="why">Differentiate step 3 with respect to \(x_m\). The chain rule gives the explicit \(x_m\)-dependence of \(\omega\) plus the dependence through \(k_l=\partial_l\theta\), with \(\partial_m\partial_t\theta=\partial_tk_m\).</div></li>
<li><div class="m">\[\partial_mk_l=\partial_lk_m\quad\Longrightarrow\quad \Big(\partial_t+\frac{\partial\omega}{\partial k_l}\,\partial_l\Big)k_m=-\frac{\partial\omega}{\partial x_m}\]</div><div class="why">\(\mathbf k\) is a gradient, so its mixed derivatives are symmetric (Schwarz's theorem). The bracket on the left is the derivative along curves with \(\dot x_l=\partial\omega/\partial k_l\) (<a href="#/r/toolbox/hamilton">method of characteristics</a>). Along such a curve: \(\dot x_m=\partial\omega/\partial k_m\), \(\dot k_m=-\partial\omega/\partial x_m\). These are the rays.</div></li>
<li><div class="m">\[\frac{\mathrm d\omega}{\mathrm dt}=\frac{\partial\omega}{\partial x_m}\dot x_m+\frac{\partial\omega}{\partial k_m}\dot k_m+\frac{\partial\omega}{\partial t}
=\frac{\partial\omega}{\partial x_m}\frac{\partial\omega}{\partial k_m}-\frac{\partial\omega}{\partial k_m}\frac{\partial\omega}{\partial x_m}+\frac{\partial\omega}{\partial t}=\frac{\partial\omega}{\partial t}\]</div><div class="why">Chain rule for the value of the Hamiltonian along the curve (repeated \(m\) summed); the two middle terms cancel. In mechanics this is \(\mathrm dH/\mathrm dt=\partial H/\partial t\).</div></li>
<li><div class="m">\[\frac{\partial\omega}{\partial k_m}=c\,\frac{\partial|\mathbf k|}{\partial k_m}+U_l\,\frac{\partial k_l}{\partial k_m}=c\,\frac{k_m}{|\mathbf k|}+U_m=c\,\hat k_m+U_m\]</div><div class="why">\(\partial\sqrt{k_ik_i}/\partial k_m=k_m/|\mathbf k|\) and \(\partial k_l/\partial k_m=\delta_{lm}\). Same as the ray velocity <a href="#/eq/5">(5)</a>: the rays are the energy paths. First part of <a href="#/eq/9">(9)</a>.</div></li>
<li><div class="m">\[-\frac{\partial\omega}{\partial x_m}=-|\mathbf k|\,\partial_mc-k_l\,\partial_mU_l\;=\;-|\mathbf k|\,\partial_mc-\partial_m(\mathbf U\cdot\mathbf k)\big|_{\mathbf k\ \mathrm{fixed}}\]</div><div class="why">Differentiate with respect to \(x_m\) at <i>fixed</i> \(\mathbf k\) (so \(|\mathbf k|\) and \(k_l\) are constants). The index \(l\) is summed: \(k_l\partial_mU_l\) is the \(m\)-th component of \((\nabla\mathbf U)^{\mathsf T}\mathbf k\) with \((\nabla\mathbf U)_{lm}=\partial_mU_l\). Second part of (9).</div></li>
<li><div class="m">\[\frac{\partial\omega}{\partial t}=|\mathbf k|\,\partial_tc+\mathbf k\cdot\partial_t\mathbf U\]</div><div class="why">Explicit time dependence of the Hamiltonian comes only from a changing medium. Third part of (9).</div></li>
<li><div class="m">\[\partial_tc=0,\ \partial_t\mathbf U=0\quad\Longrightarrow\quad\frac{\mathrm d\omega}{\mathrm dt}=0\]</div><div class="why">In a steady medium \(\omega\) is constant along every ray. A fixed receiver therefore hears the frequency that the emitter sent.</div></li>
<li><div class="m">\[\frac{\mathrm dT}{\mathrm dt}=\nabla T\cdot\dot{\mathbf x}=\nabla T\cdot(c\,\hat{\mathbf n}+\mathbf U)=c|\nabla T|+\mathbf U\cdot\nabla T=1\]</div><div class="why">Along a ray of (7) (steady medium), insert \(\dot{\mathbf x}\) from step 7 and the eikonal equation <a href="#/eq/7">(7)</a>. The arrival time \(T_i\) is the elapsed time along the ray. This identity is used again in <a href="#/p/8/8.6">8.6</a>.</div></li>
</ol>
<p><b>Symmetry.</b> If \(c\) and \(\mathbf U\) do not depend on \(x_1\) then \(\dot k_1=-\partial\omega/\partial x_1=0\): \(k_1\) is conserved — the ignorable-coordinate rule of mechanics (and Snell's law for layered media).</p>
</derive>
<background title="Hamilton's equations and characteristics" tool="hamilton"><p>For \(H(q,p,t)\): \(\dot q=\partial H/\partial p\), \(\dot p=-\partial H/\partial q\), \(\mathrm dH/\mathrm dt=\partial H/\partial t\). Harmonic oscillator \(H=\tfrac{p^2}{2m}+\tfrac12m\Omega^2q^2\): \(\dot q=p/m\), \(\dot p=-m\Omega^2q\), energy constant. Pendulum \(H=\tfrac{p^2}{2ml^2}-mgl\cos q\): same structure. Here \(q\to\mathbf x\), \(p\to\mathbf k\), \(H\to\omega\); gradients of \(c\) and \(\mathbf U\) play the role of the potential that "forces" \(\mathbf k\). The difference: \(\omega\) is not quadratic but homogeneous of degree 1 in \(\mathbf k\).</p></background>
<background title="Refraction in gradients" tool="refraction"><p>A ray turns towards the region where the front moves slower: in \(\dot{\mathbf k}\) the term \(-|\mathbf k|\nabla c\) rotates \(\mathbf k\) towards smaller \(c\). With wind the relevant speed is \(c+\mathbf U\cdot\hat{\mathbf n}\); downwind this grows with height in a wind that increases with height, so downwind rays bend down and upwind rays bend up (shadow zone).</p></background>
<example title="Shear flow U = (U₁(x₃), 0, 0)"><p>\(c\) uniform, \(\omega=c|\mathbf k|+U_1(x_3)\,k_1\). Only \(\partial_3U_1\ne0\), so \(k_l\partial_mU_l\) is non-zero only for \(l=1\), \(m=3\):</p>
\[\dot k_1=0,\qquad \dot k_2=0,\qquad \dot k_3=-k_1\,\frac{\partial U_1}{\partial x_3}\]
<p>Downwind (\(k_1\gt0\)) with positive shear \(\partial U_1/\partial x_3\gt0\): \(\dot k_3\lt0\), the wave vector tilts <b>down</b> and the ray bends towards the ground. Upwind (\(k_1\lt0\)): \(\dot k_3\gt0\), the ray bends up. Start horizontally with \(k_3(0)=0\) and constant shear \(\gamma=\partial_3U_1\):</p>
\[k_3(t)=-k_1\gamma\,t,\qquad \tan\psi=-\frac{k_3}{k_1}=\gamma t,\qquad \dot x_3=c\,\frac{k_3}{|\mathbf k|}\approx-c\gamma t,\qquad \Delta x_3\approx-\tfrac12c\gamma t^{2}\]
<p>(\(\psi\) = tilt below horizontal; small-angle form \(|\mathbf k|\approx k_1\).) With \(\gamma=0.05\ \mathrm{s^{-1}}\) (5 m/s per 100 m) and \(c=340\ \mathrm{m/s}\): curvature radius \(c/\gamma\approx6.8\ \mathrm{km}\); after \(t=0.87\ \mathrm s\) (300 m) the normal is tilted \(\arctan0.0435\approx2.5^\circ\) and the ray lies \(\approx\tfrac12\cdot340\cdot0.05\cdot0.87^{2}\approx6.4\ \mathrm m\) below its starting heading. Relative to the chord that is a sag of \(\approx1.6\ \mathrm m\) (\(L^{2}/8R\)): this is the quantity limited in <a href="#/p/8/8.1">8.1</a>. A temperature lapse of \(\partial_3\vartheta=-0.01\ \mathrm{K/m}\) (near dry-adiabatic) gives \(\partial_3c=\tfrac{c}{2\vartheta}\partial_3\vartheta\approx-0.006\ \mathrm{s^{-1}}\), whose term \(-|\mathbf k|\partial_3c\) bends rays <i>up</i>, about eight times more weakly (\(0.006\) vs \(0.05\ \mathrm{s^{-1}}\)).</p></example>
<example title="Why the lines broaden by about 10⁻⁴"><p>Write \(\mathrm d\omega/\mathrm dt=\partial_t\omega=|\mathbf k|\big(\partial_tc+\hat{\mathbf n}\cdot\partial_t\mathbf U\big)\) and use \(|\mathbf k|\approx\omega/c\). With \(w=\delta c+\hat{\mathbf n}\cdot\mathbf u\) the turbulent fluctuation along the path (\(\sigma_w\approx1\ \mathrm{m/s}\)), integrate over one transit \(\tau\approx1\ \mathrm s\) (A3):</p>
\[\frac{\Delta\omega}{\omega}=\frac1c\int_0^\tau\partial_tw\,\mathrm dt\sim\frac{1}{c}\,\frac{\sigma_w}{T_{\mathrm{int}}}\,\tau=\frac{1\ \mathrm{m/s}\cdot1\ \mathrm s}{340\ \mathrm{m/s}\cdot20\ \mathrm s}\approx1.5\times10^{-4}\]
<p>(a fluctuation changes by about \(\sigma_w\) in a time \(T_{\mathrm{int}}\), so \(|\partial_tw|\sim\sigma_w/T_{\mathrm{int}}\)). That is the order \(10^{-4}\) of the PDF: \(0.2\)–\(0.3\ \mathrm{Hz}\) at \(2\ \mathrm{kHz}\). Emitter bands only need to be spaced by more than a few such widths — a negligible demand compared with the 2 kHz carrier.</p></example>
<watch><ul><li>In \(k_l\,\partial_mU_l\) the index \(l\) is summed: it is \(\partial_m(\mathbf U\cdot\mathbf k)\) at fixed \(\mathbf k\), not a "shear direction". Do not confuse it with \((\mathbf k\cdot\nabla)U_m=k_l\partial_lU_m\).</li><li>\(\omega\) is the frequency seen from the ground and is conserved; the air-frame frequency \(\omega-\mathbf U\cdot\mathbf k\) varies along the ray.</li><li>Moving nodes would add Doppler shifts; the nodes here are fixed (A5).</li></ul></watch>
</step>
</part>`);
