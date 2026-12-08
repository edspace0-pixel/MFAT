MFAT.addRef(String.raw`
<ref id="toolbox" title="Toolbox" icon="∇">
<lead>Short explanations of every theorem and tool the scheme uses, in five groups: waves &amp; acoustics, calculus &amp; geometry, signals &amp; measurement, statistics &amp; turbulence, inverse problems &amp; numerics. Each entry states the tool, shows its key formula, ties it to something you already know, and lists the steps that use it (the “Used in →” chips). The steps link here from their <i>background</i> blocks: open an entry whenever a step uses a name you do not know.</lead>

<group title="Waves &amp; acoustics">

<entry id="linear-acoustics" title="Linearized flow equations (acoustic perturbations)" usedin="2.1" status="verified">
<oneline>Write every field as a steady background plus a tiny fluctuation and keep only terms linear in the fluctuation: the nonlinear Euler equations become linear, so solutions superpose.</oneline>
<explain>
<p>Sound is a very small disturbance of the air. Split each field into a background (index 0 or capital letter) and a fluctuation (prime):</p>
\[\rho=\rho_0+\rho',\qquad \mathbf u=\mathbf U+\mathbf u',\qquad p=p_0+p',\qquad \frac{|\rho'|}{\rho_0},\ \frac{|\mathbf u'|}{c},\ \frac{|p'|}{\rho_0c^{2}}\ \ll 1\]
<p>Insert into the Euler equations and drop every product of two fluctuations (a <a href="#/r/toolbox/taylor">first-order Taylor expansion</a> in the fluctuations). What remains is linear in \(\rho',\mathbf u',p'\); the background is a steady solution that only supplies coefficients. Two consequences: (i) <b>superposition</b>: sums of solutions are solutions; (ii) for a uniform background the coefficients are constant, so <a href="#/r/toolbox/plane-waves">plane waves</a> solve it.</p>
<p>The system is closed by the <b>adiabatic law</b> \(p'=c^{2}\rho'\): sound oscillates too fast for heat to flow, so each air parcel keeps its entropy, and \(c^{2}=\gamma RT\) (\(\gamma=1.4\), \(R=287\ \mathrm{J/(kg\,K)}\); \(c=340\ \mathrm{m/s}\) at \(15^\circ\mathrm C\)).</p>
</explain>
<more title="Why the quadratic terms are negligible">
<p>Compare the dropped convective term \((\mathbf u'\cdot\nabla)\mathbf u'\) with the kept \(\partial_t\mathbf u'\). For a wave of frequency \(\omega\) and wave number \(|\mathbf k|=\omega/c\):</p>
\[\frac{|(\mathbf u'\cdot\nabla)\mathbf u'|}{|\partial_t\mathbf u'|}\sim\frac{|\mathbf u'|\,|\mathbf k|\,|\mathbf u'|}{\omega\,|\mathbf u'|}=\frac{|\mathbf u'|}{c}\]
<p>For a loud tone, \(p'=1\ \mathrm{Pa}\) (94 dB), with \(\rho_0=1.2\ \mathrm{kg/m^3}\):</p>
\[\frac{\rho'}{\rho_0}=\frac{p'}{\rho_0c^{2}}\approx7\times10^{-6},\qquad |\mathbf u'|=\frac{p'}{\rho_0c}\approx2.4\times10^{-3}\ \mathrm{m/s},\qquad \frac{|\mathbf u'|}{c}\approx7\times10^{-6}\]
<p>So the neglected terms are smaller than the kept ones by about \(10^{-5}\). The acoustic velocity is thousands of times smaller than a 10 m/s wind: the wind is background, not perturbation. Nonlinear effects (steepening, shocks) set in only near 140 dB and above.</p>
</more>
<connect>The same idea as linearized aerodynamics (small-disturbance theory) and as small oscillations of a pendulum, \(\sin\theta\approx\theta\): expand about an equilibrium and keep the linear part. Here the equilibrium moves with the wind.</connect>
<watch><p>The linearization is in the <i>sound amplitude</i>, not in the wind. The wind \(\mathbf U\) may be large; the smallness of \(M\approx0.03\) is a separate approximation (assumption A2, <a href="#/p/1/1.3">1.3</a>).</p></watch>
</entry>

<entry id="material-derivative" title="Material derivative" usedin="2.1" status="verified">
<oneline>The rate of change seen by an observer who drifts with the air: \(\mathrm D/\mathrm Dt=\partial_t+\mathbf U\cdot\nabla\).</oneline>
<explain>
<p>A fixed thermometer sees \(\partial_tf\). An air parcel moving with velocity \(\mathbf U\) sees \(f\) change along its path \(\mathbf x(t)=\mathbf x_0+\mathbf Ut\). By the chain rule:</p>
\[\frac{\mathrm Df}{\mathrm Dt}=\frac{\mathrm d}{\mathrm dt}f\big(\mathbf x(t),t\big)=\partial_tf+\mathbf U\cdot\nabla f\]
<p>The extra term \(\mathbf U\cdot\nabla f\) is the change caused by the air carrying a different value of \(f\) past the point. For a plane wave \(e^{i(\mathbf k\cdot\mathbf x-\omega t)}\) it gives \(\mathrm D/\mathrm Dt\to-i(\omega-\mathbf U\cdot\mathbf k)\): the frequency seen <i>in the air</i> is \(\omega-\mathbf U\cdot\mathbf k\).</p>
<p>For uniform \(\mathbf U\), \(\mathrm D/\mathrm Dt\) commutes with \(\nabla\), the step that turns <a href="#/eq/1">(1)</a> into the wave equation <a href="#/eq/2">(2)</a>. With a non-uniform wind \(\mathbf U(\mathbf x)\) this fails by the term \(-(\partial_mU_l)\,\partial_lf\) (see below).</p>
</explain>
<more title="Galilean change of frame, and the commutator">
<p>Put \(g(\mathbf x',t)=f(\mathbf x'+\mathbf Ut,t)\), the field seen in the frame \(\mathbf x'=\mathbf x-\mathbf Ut\) that drifts with the air. Then \(\partial_tg=\partial_tf+\mathbf U\cdot\nabla f=\mathrm Df/\mathrm Dt\): <b>\(\mathrm D/\mathrm Dt\) is the time derivative in the air's own frame.</b> Hence the convected wave equation is the ordinary wave equation in that frame.</p>
<p>Commutator, from the product rule and the symmetry of second derivatives:</p>
\[\frac{\mathrm D}{\mathrm Dt}\,\partial_mf-\partial_m\frac{\mathrm Df}{\mathrm Dt}=-(\partial_mU_l)\,\partial_lf\]
<p>It vanishes for uniform \(\mathbf U\). With shear it is the same term \(k_l\,\partial_mU_l\) that bends rays in <a href="#/p/2/2.4">2.4</a>.</p>
<p><b>Example.</b> A parcel keeps its temperature (\(\mathrm D\vartheta/\mathrm Dt=0\)) in a uniform horizontal gradient \(\partial_x\vartheta=0.01\ \mathrm{K/m}\) with \(U=10\ \mathrm{m/s}\) along \(x\). A fixed mast sees \(\partial_t\vartheta=-U\,\partial_x\vartheta=-0.1\ \mathrm{K/s}\): it cools although no parcel cools.</p>
</more>
<connect>Eulerian versus Lagrangian description from fluid mechanics: \(\mathrm D/\mathrm Dt\) is the Lagrangian time derivative written in Eulerian variables, as in the acceleration \(\partial_t\mathbf u+(\mathbf u\cdot\nabla)\mathbf u\) of the Euler equations.</connect>
<watch><p>\(\mathrm D/\mathrm Dt\) follows the <i>air</i>, not the sound wave. The wave moves relative to the air at the speed \(c\).</p></watch>
</entry>

<entry id="plane-waves" title="Plane waves and Fourier modes" usedin="2.2 4.7 7.1" status="verified">
<oneline>\(e^{i(\mathbf k\cdot\mathbf x-\omega t)}\) is the simplest wave. Derivatives turn into multiplications, so a linear PDE with constant coefficients becomes an algebraic equation.</oneline>
<explain>
<p>The function \(p'=\hat p\,e^{i(\mathbf k\cdot\mathbf x-\omega t)}\) (physical pressure: its real part) is constant on the planes \(\hat{\mathbf n}\cdot\mathbf x=\text{const}+(\omega/|\mathbf k|)\,t\), which move along the unit normal \(\hat{\mathbf n}=\mathbf k/|\mathbf k|\):</p>
\[\lambda=\frac{2\pi}{|\mathbf k|},\qquad \text{period }\frac{2\pi}{\omega},\qquad \partial_t\to-i\omega,\qquad \nabla\to i\mathbf k\]
<p>At 2 kHz in still air: \(\omega=12\,566\ \mathrm{rad/s}\), \(|\mathbf k|=\omega/c=37\ \mathrm{rad/m}\), \(\lambda=0.17\ \mathrm m\), period \(0.5\ \mathrm{ms}\).</p>
<p>It is used as an <b>ansatz</b> (a guess that is tested by insertion), and one mode suffices: if the PDE is linear with constant coefficients, every solution is a superposition \(\int\hat p(\mathbf k)\,e^{i(\mathbf k\cdot\mathbf x-\omega(\mathbf k)t)}\,\mathrm d\mathbf k\) (Fourier), and each mode must satisfy the dispersion relation <a href="#/r/toolbox/dispersion">on its own</a>.</p>
</explain>
<more title="Why exponentials: eigenfunctions of translation">
<p>\(e^{i\mathbf k\cdot\mathbf x}\) is an eigenfunction of every derivative: \(\partial_m e^{i\mathbf k\cdot\mathbf x}=ik_m\,e^{i\mathbf k\cdot\mathbf x}\). Any linear operator with constant coefficients is a polynomial in the \(\partial_m\), so it multiplies the mode by a number (its <i>symbol</i>). A PDE \(P(\partial_t,\nabla)\,p'=0\) therefore reduces to \(P(-i\omega,i\mathbf k)=0\). This is exactly the Fourier-series trick of Analysis 2, with a continuous family of \(\mathbf k\) instead of integers.</p>
<p><b>Real fields.</b> Since \(p'\) is real, modes come in pairs \((\mathbf k,\omega)\) and \((-\mathbf k,-\omega)\) with conjugate amplitudes. Keeping \(\omega\gt0\) and letting \(\mathbf k\) point along the propagation loses nothing.</p>
<p><b>Locally plane.</b> A spherical wave of radius \(r\) deviates from its tangent plane by \(a^{2}/(2r)\) over a patch of size \(a\); this is far below \(\lambda\) when \(a\ll\sqrt{\lambda r}\). Far from the emitter, a small array therefore sees a plane wave (used in <a href="#/p/3/3.3">3.3</a>).</p>
<p><b>Modes of the medium.</b> The same tool decomposes the unknown <i>field</i>, \(c(\mathbf x)=\sum\hat c_{\mathbf k}\,e^{i\mathbf k\cdot\mathbf x}\). Because the forward model is linear, one mode suffices to study what a chord sees (<a href="#/p/4/4.7">4.7</a>): there \(\mathbf k\) is the wave vector of a ripple in the wind, not of a sound wave.</p>
</more>
<connect>Fourier series from analysis and separation of variables for the vibrating string. The only change: the variable is the position vector, so the wave number is a vector \(\mathbf k\).</connect>
<watch><ul><li>With \(e^{i(\mathbf k\cdot\mathbf x-\omega t)}\): \(\partial_t\to-i\omega\) (not \(+i\omega\)).</li><li>The plane wave is one Fourier mode used as an ansatz, not the Fourier transform of the measured signal.</li></ul></watch>
</entry>

<entry id="dispersion" title="Dispersion relation, phase and group velocity" usedin="2.2" status="verified">
<oneline>The dispersion relation \(\omega(\mathbf k)\) says which frequencies go with which wave vectors. Its value gives the crest speed (phase velocity); its gradient gives the energy velocity (group velocity).</oneline>
<explain>
<p>Inserting a <a href="#/r/toolbox/plane-waves">plane wave</a> into a linear PDE leaves one algebraic condition \(\omega=\omega(\mathbf k)\), the <b>dispersion relation</b>. Two velocities follow:</p>
\[\mathbf v_{\mathrm{ph}}=\frac{\omega}{|\mathbf k|}\,\hat{\mathbf n}\ \ \text{(crests, along the normal)},\qquad \mathbf v_{\mathrm g}=\nabla_{\mathbf k}\,\omega\ \ \text{(wave packets and energy)}\]
<p>In moving air, \(\omega=c|\mathbf k|+\mathbf U\cdot\mathbf k\) <a href="#/eq/4">(4)</a> gives \(v_{\mathrm{ph}}=c+\mathbf U\cdot\hat{\mathbf n}\) and \(\mathbf v_{\mathrm g}=c\,\hat{\mathbf n}+\mathbf U\) <a href="#/eq/5">(5)</a>. The two differ in direction whenever the wind has a component across \(\hat{\mathbf n}\): the energy drifts sideways along the front.</p>
<p><b>Non-dispersive.</b> \(\omega\) is homogeneous of degree 1 in \(\mathbf k\), so \(\mathbf v_{\mathrm g}\) depends on the direction of \(\mathbf k\) only, not on its length. Every frequency travels equally fast: pulses keep their shape, and the received phase is linear in \(\omega\) (the basis of <a href="#/p/3/3.2">3.2</a>).</p>
</explain>
<more title="Derivation of the group velocity (wave packet)">
<p>Superpose modes with an amplitude \(a(\mathbf k)\) concentrated near \(\mathbf k_0\), and expand \(\omega(\mathbf k)\approx\omega_0+\mathbf v_{\mathrm g}\cdot(\mathbf k-\mathbf k_0)\) with \(\mathbf v_{\mathrm g}=\nabla_{\mathbf k}\omega(\mathbf k_0)\) (<a href="#/r/toolbox/taylor">first-order Taylor</a>):</p>
\[p'=\int a(\mathbf k)\,e^{i(\mathbf k\cdot\mathbf x-\omega(\mathbf k)t)}\,\mathrm d\mathbf k\approx e^{i(\mathbf k_0\cdot\mathbf x-\omega_0t)}\underbrace{\int a(\mathbf k)\,e^{i(\mathbf k-\mathbf k_0)\cdot(\mathbf x-\mathbf v_{\mathrm g}t)}\,\mathrm d\mathbf k}_{A(\mathbf x-\mathbf v_{\mathrm g}t)}\]
<p>A fast carrier \(e^{i(\mathbf k_0\cdot\mathbf x-\omega_0t)}\) is multiplied by an envelope \(A\) that moves rigidly with \(\mathbf v_{\mathrm g}\). The envelope carries the energy; the crests inside it move with \(v_{\mathrm{ph}}\). The neglected quadratic term of \(\omega\) makes a packet spread. Along \(\hat{\mathbf n}\) it vanishes here, because \(\omega\) is linear in \(|\mathbf k|\): a pulse keeps its shape. Across \(\hat{\mathbf n}\) it gives ordinary diffraction, which is small when \(\lambda\) is small (geometric acoustics).</p>
<p><b>Example in wind.</b> \(c=340\ \mathrm{m/s}\), normal \(\hat{\mathbf n}\) perpendicular to a \(U=8\ \mathrm{m/s}\) wind. Then \(v_{\mathrm{ph}}=340\ \mathrm{m/s}\) but \(\mathbf v_{\mathrm g}=(8,\ 340)\ \mathrm{m/s}\): the energy path is tilted by \(\arctan(8/340)=1.35^\circ\) against the normal. Over \(L=300\ \mathrm m\) that is \(7\ \mathrm m\) sideways.</p>
<p><b>Dispersive contrast.</b> Deep-water waves have \(\omega=\sqrt{gk}\): \(v_{\mathrm{ph}}=\sqrt{g/k}\) but \(v_{\mathrm g}=\mathrm d\omega/\mathrm dk=v_{\mathrm{ph}}/2\). Short waves are slower, so a splash spreads into a train. In air, the speed does not depend on frequency.</p>
</more>
<connect>Water waves and beating from fluid mechanics: the packet envelope moves at \(\mathrm d\omega/\mathrm dk\), not at \(\omega/k\). Two close tones show it: their beat envelope moves at \(\Delta\omega/\Delta k\).</connect>
<watch><p>The arrival time of a pulse is its <i>group</i> delay (envelope), not the delay of one crest. Because sound is non-dispersive the two agree, up to whole periods of the carrier.</p></watch>
</entry>

<entry id="doppler" title="Doppler effect" usedin="2.2" status="verified">
<oneline>Frequency shifts come from motion <i>relative to the air</i>. A steady wind alone shifts nothing for fixed nodes; it changes wavelength and travel time instead.</oneline>
<explain>
<p>Two different things are called Doppler shifts.</p>
<p><b>(a) Moving medium, fixed emitter and receiver.</b> In a steady medium \(\omega\) is constant along every ray (<a href="#/eq/9">(9)</a>), so the receiver hears exactly the emitted frequency. The wind enters through \(|\mathbf k|=\omega/(c+\mathbf U\cdot\hat{\mathbf n})\): the wavelength becomes \((c+\mathbf U\cdot\hat{\mathbf n})/f\) and the travel time changes. The term \(\mathbf U\cdot\mathbf k\) in \(\omega=c|\mathbf k|+\mathbf U\cdot\mathbf k\) is a Doppler shift only if \(\mathbf k\) is held fixed.</p>
<p><b>(b) Moving emitter or receiver.</b> In the frame of the air, with velocities \(\mathbf V'_{\mathrm s},\mathbf V'_{\mathrm r}\) relative to the air and \(\hat{\mathbf n}\) the propagation direction from emitter to receiver:</p>
\[f_{\mathrm r}=f_{\mathrm s}\,\frac{c-\mathbf V'_{\mathrm r}\cdot\hat{\mathbf n}}{c-\mathbf V'_{\mathrm s}\cdot\hat{\mathbf n}}\]
<p>Moving towards each other raises the frequency. Check: both nodes fixed in a wind \(\mathbf U\) have \(\mathbf V'_{\mathrm s}=\mathbf V'_{\mathrm r}=-\mathbf U\), and the ratio is 1, in agreement with (a). For a receiver in the ground frame with velocity \(\mathbf V_{\mathrm r}\) and a fixed emitter, \(\omega_{\mathrm r}=\omega-\mathbf k\cdot\mathbf V_{\mathrm r}=\omega\,\dfrac{c+(\mathbf U-\mathbf V_{\mathrm r})\cdot\hat{\mathbf n}}{c+\mathbf U\cdot\hat{\mathbf n}}\): only the velocity <i>relative to the air</i> appears.</p>
</explain>
<more title="Derivation and numbers">
<p><b>Moving receiver (ground frame).</b> A receiver at \(\mathbf x_{\mathrm r}(t)=\mathbf x_0+\mathbf V_{\mathrm r}t\) sees the phase \(\mathbf k\cdot\mathbf x_{\mathrm r}-\omega t=\text{const}-(\omega-\mathbf k\cdot\mathbf V_{\mathrm r})\,t\), so the observed frequency is \(\omega-\mathbf k\cdot\mathbf V_{\mathrm r}\). Insert \(\mathbf k=\omega\hat{\mathbf n}/(c+\mathbf U\cdot\hat{\mathbf n})\) (from <a href="#/eq/4">(4)</a>) to get the formula above.</p>
<p><b>Moving emitter (still air).</b> Pulses leave at times \(t_n=nT_{\mathrm s}\) from positions \(\mathbf x_n=\mathbf x_0+\mathbf V_{\mathrm s}t_n\) and arrive at \(t_n+|\mathbf x_{\mathrm r}-\mathbf x_n|/c\). Consecutive arrivals differ by</p>
\[T_{\mathrm r}=T_{\mathrm s}+\frac{|\mathbf x_{\mathrm r}-\mathbf x_{n+1}|-|\mathbf x_{\mathrm r}-\mathbf x_n|}{c}\approx T_{\mathrm s}\Big(1-\frac{\mathbf V_{\mathrm s}\cdot\hat{\mathbf n}}{c}\Big)\]
<p>(distance change \(=-\mathbf V_{\mathrm s}T_{\mathrm s}\cdot\hat{\mathbf n}\), with \(\hat{\mathbf n}\) from emitter to receiver). So \(f_{\mathrm r}=f_{\mathrm s}/(1-\mathbf V_{\mathrm s}\cdot\hat{\mathbf n}/c)\). A uniform wind is removed by the Galilean change of frame \(\mathbf x'=\mathbf x-\mathbf Ut\); then only velocities relative to the air matter. The difference between ray and normal direction (angle \(\approx U_\perp/c=1.35^\circ\) for \(U_\perp=8\ \mathrm{m/s}\)) changes \(\mathbf V\cdot\hat{\mathbf n}\) by at most \(|\mathbf V|\,U_\perp/c\): \(0.24\ \mathrm{m/s}\), i.e. \(1.4\ \mathrm{Hz}\) at 2 kHz, for \(|\mathbf V|=10\ \mathrm{m/s}\) across the chord; for motion along the chord only by the factor \(1-\cos1.35^\circ=3\times10^{-4}\).</p>
<p><b>Numbers</b> (\(f_{\mathrm s}=2000\ \mathrm{Hz}\), \(c=340\ \mathrm{m/s}\)):</p>
<ul>
<li>Emitter approaching at \(10\ \mathrm{m/s}\): \(2000/(1-10/340)=2060.6\ \mathrm{Hz}\), a shift of \(+60.6\ \mathrm{Hz}\) (first order: \(fV/c=58.8\ \mathrm{Hz}\)).</li>
<li>Receiver moving away at \(10\ \mathrm{m/s}\): \(2000\,(1-10/340)=1941.2\ \mathrm{Hz}\).</li>
<li>Balloon drifting with a \(5\ \mathrm{m/s}\) wind along \(\hat{\mathbf n}\): \(2000\cdot340/345=1971.0\ \mathrm{Hz}\) (it hears the air-frame frequency \(c|\mathbf k|\)), while a fixed receiver hears \(2000\ \mathrm{Hz}\).</li>
</ul>
</more>
<connect>The siren of a passing ambulance. In your mechanics courses: Galilean transformations, and the fact that only the velocity relative to the medium matters (unlike light, sound has a preferred frame: the air).</connect>
<watch><ul><li>Steady wind and fixed nodes: no frequency shift. This is why each emitter keeps its own band (<a href="#/p/2/2.4">2.4</a>).</li><li>Moving nodes (drones) shift the line by \(fV/c\approx59\ \mathrm{Hz}\) per \(10\ \mathrm{m/s}\), about 300 times the turbulent line width of \(0.2\ \mathrm{Hz}\) (assumption A5 excludes this).</li></ul></watch>
</entry>

<entry id="geometric-acoustics" title="Geometric acoustics and the Fresnel zone" usedin="1.2 2.3 6.3" status="verified">
<oneline>For wavelengths small against all scales of the medium, waves follow rays and the phase obeys the eikonal equation. The Fresnel zone sets the smallest structure a ray resolves.</oneline>
<explain>
<p><b>High-frequency (WKB) ansatz.</b> Write the wave as a slowly varying amplitude times a fast phase:</p>
\[p'(\mathbf x,t)=A(\mathbf x)\,e^{\,i\omega\,(T(\mathbf x)-t)},\qquad A=A_0+\frac{A_1}{i\omega}+\dots\]
<p>Inserted into the wave equation and sorted by powers of \(\omega\): the leading order \(\omega^{2}\) is the <b>eikonal equation</b> (\(|\nabla T|=1/c\) in still air, <a href="#/eq/7">(7)</a> with wind); the next order \(\omega^{1}\) is a <b>transport equation</b> for the amplitude along rays, \(\nabla\cdot(A^{2}\nabla T)=0\). The dropped term is \(\nabla^{2}A\), smaller by \((\lambda/2\pi\ell)^{2}\) when \(c,\mathbf U,A\) change on a scale \(\ell\gg\lambda\).</p>
<p><b>Fresnel zone.</b> Paths that detour around the straight line by less than \(\lambda/2\) add up in phase. Their region is an ellipsoid around the chord; at distance \(s\) from the emitter its radius is</p>
\[r_F(s)=\sqrt{\frac{\lambda\,s\,(L-s)}{L}},\qquad r_F\Big(\frac L2\Big)=\frac12\sqrt{\lambda L}\]
<p>Ray theory needs \(\lambda\ll\Delta\) <i>and</i> \(r_F\ll\Delta\), with \(\Delta\) the smallest resolved scale (A1, <a href="#/p/1/1.2">1.2</a>). At 2 kHz (\(\lambda=0.17\ \mathrm m\)) and \(L=300\ \mathrm m\): \(r_F=\tfrac12\sqrt{51}\ \mathrm m=3.6\ \mathrm m\).</p>
</explain>
<more title="Derivation of the eikonal and transport equations">
<p>Take a steady, still-air medium, \(\nabla^{2}p'-c^{-2}\partial_t^{2}p'=0\). Derivatives of the ansatz (product rule):</p>
\[\nabla p'=(\nabla A+i\omega A\nabla T)\,e^{i\omega(T-t)},\qquad
\nabla^{2}p'=\big[\nabla^{2}A+2i\omega\,\nabla A\cdot\nabla T+i\omega A\,\nabla^{2}T-\omega^{2}A|\nabla T|^{2}\big]e^{i\omega(T-t)}\]
<p>and \(\partial_t^{2}p'=-\omega^{2}p'\). The wave equation becomes</p>
\[\omega^{2}A\Big(\frac{1}{c^{2}}-|\nabla T|^{2}\Big)+i\omega\big(2\nabla A\cdot\nabla T+A\,\nabla^{2}T\big)+\nabla^{2}A=0\]
<p>For \(\omega\to\infty\) each power must vanish separately. \(\omega^{2}\): \(|\nabla T|^{2}=1/c^{2}\), the eikonal equation. \(\omega^{1}\): multiplying by \(A\) gives \(\nabla\cdot(A^{2}\nabla T)=0\), i.e. the energy flux \(A^{2}\nabla T/\rho_0\) has no divergence: amplitude falls as the ray tube widens (\(A\propto1/r\) for a spherical wave). With wind, the leading order of \(\mathrm D^{2}/\mathrm Dt^{2}\) is \(-(\omega-\mathbf U\cdot\mathbf k)^{2}\), and the same sorting yields <a href="#/eq/7">(7)</a>.</p>
</more>
<more title="Derivation of the Fresnel radius">
<p>A scattering point at distance \(r\) beside the chord, at distances \(d_1,d_2\) from emitter and receiver (\(d_1+d_2=L\)), lengthens the path by</p>
\[\sqrt{d_1^{2}+r^{2}}+\sqrt{d_2^{2}+r^{2}}-L\approx\frac{r^{2}}{2d_1}+\frac{r^{2}}{2d_2}=\frac{r^{2}L}{2d_1d_2}\]
<p>(Taylor expansion for \(r\ll d_{1,2}\)). Setting this equal to \(\lambda/2\) (phase difference \(\pi\), contributions start to cancel) gives \(r_F^{2}=\lambda d_1d_2/L\), largest at the midpoint, \(d_1d_2/L=L/4\). Numbers: \(\lambda=340/2000=0.17\ \mathrm m\), \(r_F=\tfrac12\sqrt{0.17\cdot300}=3.57\ \mathrm m\). At 500 Hz: \(\lambda=0.68\ \mathrm m\), \(r_F=7.1\ \mathrm m\) (four times the wavelength gives twice the radius).</p>
</more>
<connect>Ray optics from wave optics, and the WKB approximation of the Schrödinger equation: the same expansion in a small wavelength. The eikonal equation is the Hamilton–Jacobi equation of the rays (<a href="#/r/toolbox/hamilton">Hamilton</a>).</connect>
<watch><ul><li>In the exact finite-frequency theory the sensitivity of a measured travel time is zero <i>on</i> the ray and peaks inside the Fresnel zone around it. The chord model is its thin-ray limit and is accurate only for structures larger than \(r_F\).</li><li>Ray theory fails near caustics and in shadow zones, where amplitudes and arrivals are not given by one ray (assumption A5: one arrival per pair).</li></ul></watch>
</entry>

<entry id="hamilton" title="Hamilton's equations and characteristics" usedin="2.4 3.1 8.1" status="verified">
<oneline>Rays are the characteristic curves of the first-order PDE for the phase: they obey Hamilton's equations with \(\omega(\mathbf x,\mathbf k,t)\) as Hamiltonian.</oneline>
<explain>
<p>For a Hamiltonian \(H(q,p,t)\):</p>
\[\dot q=\frac{\partial H}{\partial p},\qquad \dot p=-\frac{\partial H}{\partial q},\qquad \frac{\mathrm dH}{\mathrm dt}=\frac{\partial H}{\partial t}\]
<p>The wave problem has the same structure, with the dispersion relation as Hamiltonian:</p>
<div class="tw"><table class="t">
<tr><th>Mechanics</th><th>Rays</th></tr>
<tr><td>position \(q\)</td><td>ray position \(\mathbf x\)</td></tr>
<tr><td>momentum \(p\)</td><td>wave vector \(\mathbf k\)</td></tr>
<tr><td>\(H(q,p,t)\)</td><td>\(\omega(\mathbf x,\mathbf k,t)=c\,|\mathbf k|+\mathbf U\cdot\mathbf k\)</td></tr>
<tr><td>energy conserved if \(\partial_tH=0\)</td><td>frequency conserved in a steady medium</td></tr>
<tr><td>\(p_m\) conserved if \(H\) is independent of \(q_m\)</td><td>\(k_m\) conserved if the medium is independent of \(x_m\)</td></tr>
</table></div>
<p>Result: <a href="#/eq/9">(9)</a>, \(\dot x_m=c\,\hat k_m+U_m\) and \(\dot k_m=-|\mathbf k|\,\partial_mc-k_l\,\partial_mU_l\) (sum over \(l\)). Differences from mechanics: \(\omega\) is homogeneous of degree 1 in \(\mathbf k\) (like a massless particle, not quadratic), and the “force” on \(\mathbf k\) comes from the gradients of \(c\) and \(\mathbf U\).</p>
</explain>
<more title="Why rays are characteristics of a first-order PDE">
<p>The local phase \(\theta\) (with \(\mathbf k=\nabla\theta\), \(\omega=-\partial_t\theta\)) obeys the Hamilton–Jacobi equation \(\partial_t\theta+\omega(\mathbf x,\nabla\theta,t)=0\). Differentiate it with respect to \(x_m\) and use \(\partial_m\partial_l\theta=\partial_l\partial_m\theta\) (Schwarz):</p>
\[\partial_tk_m+\frac{\partial\omega}{\partial k_l}\,\partial_lk_m=-\frac{\partial\omega}{\partial x_m}\]
<p>The left side is the derivative of \(k_m\) along curves with \(\dot x_l=\partial\omega/\partial k_l\). Along them \(\dot k_m=-\partial\omega/\partial x_m\). A PDE that reduces to ODEs along special curves is solved by the <b>method of characteristics</b>; for \(\partial_tu+a(\mathbf x)\cdot\nabla u=0\) these are the curves \(\dot{\mathbf x}=a\) along which \(u\) is constant.</p>
<p>The phase itself obeys \(\dot\theta=\partial_t\theta+\mathbf k\cdot\dot{\mathbf x}=-\omega+\mathbf k\cdot\nabla_{\mathbf k}\omega=0\), by Euler's theorem for functions homogeneous of degree 1 (\(\mathbf k\cdot\nabla_{\mathbf k}\omega=\omega\)). So the phase is constant along a ray; in terms of the arrival time, \(\mathrm dT/\mathrm dt=\nabla T\cdot\dot{\mathbf x}=1\): the clock runs at unit rate along the ray, which is the content of <a href="#/eq/53">(53)</a>. Solving the eikonal equation numerically by “shooting rays” integrates these ODEs from the emitter.</p>
<p><b>Check with \(c=0\).</b> Then \(\omega=\mathbf U\cdot\mathbf k\): \(\dot{\mathbf x}=\mathbf U\), \(\dot k_m=-k_l\partial_mU_l\). The “wave” is a pattern frozen into the flow and carried by the parcels; this is the transport equation \(\partial_t\theta+\mathbf U\cdot\nabla\theta=0\).</p>
<p><b>Harmonic oscillator.</b> \(H=\dfrac{p^{2}}{2m}+\tfrac12m\Omega^{2}q^{2}\): \(\dot q=p/m\), \(\dot p=-m\Omega^{2}q\), so \(\ddot q=-\Omega^{2}q\) and \(H\) is constant. Ray analogue: \(\omega=c\,|\mathbf k|\) with \(c\) depending on position acts as a potential that bends \(\mathbf k\) towards lower \(c\).</p>
<p><b>Shear flow.</b> For \(\mathbf U=(U_1(x_3),0,0)\) only \(\partial_3U_1\) is non-zero: \(\dot k_1=0\) (ignorable coordinate), \(\dot k_3=-k_1\,\partial_3U_1\). Downwind (\(k_1\gt0\)) with \(\partial_3U_1\gt0\), \(k_3\) decreases: the ray bends down (<a href="#/p/2/2.4">2.4</a>).</p>
</more>
<connect>Hamiltonian mechanics (generalized coordinates and momenta, harmonic oscillator, pendulum), and the method of characteristics for \(u_t+au_x=0\) from your PDE course: here the characteristics of a first-order PDE are phase-space trajectories.</connect>
<watch><ul><li>\(\mathbf x\), \(\mathbf k\), \(t\) are independent arguments of \(\omega\) when differentiating; only afterwards are they evaluated along the curve.</li><li>In \(k_l\,\partial_mU_l\) the index \(l\) is summed; it equals \(\partial_m(\mathbf U\cdot\mathbf k)\) at fixed \(\mathbf k\).</li></ul></watch>
</entry>

<entry id="fermat" title="Fermat's principle" usedin="0.4 0.5 4.1 5.2 8.1" status="verified">
<oneline>The actual ray makes the travel time between two points stationary among all paths, so a small path error changes the travel time only at second order.</oneline>
<explain>
<p><b>Statement.</b> In a steady medium, the travel time of a path \(\gamma\) from \(\mathbf x_i\) to \(\mathbf x_j\) is</p>
\[\tau[\gamma]=\int_\gamma\frac{\mathrm ds}{v(\mathbf x,\hat{\mathbf t})},\qquad v=U_\parallel+\sqrt{c^{2}-U_\perp^{2}}\approx c+\mathbf U\cdot\hat{\mathbf t}\]
<p>(\(v\): speed along the path direction \(\hat{\mathbf t}\), the same combination \(U_\parallel+c_\perp\) as in <a href="#/eq/12">(12)</a>). The rays are exactly the paths with \(\delta\tau=0\); the earliest arrival is the smallest such value, and it is \(T_i(\mathbf x_j)\).</p>
<p><b>Consequence.</b> Let a trial path differ from the ray by a transverse displacement of size \(\varepsilon\). Then \(\tau[\gamma]-\tau_{\mathrm{ray}}=O(\varepsilon^{2})\), not \(O(\varepsilon)\). In <a href="#/p/4/4.1">4.1</a> this is the reason why integrating along the straight chord, which is not the ray when the medium bends it, is correct to first order in \(\delta c\) and \(\mathbf U\). In <a href="#/p/8/8.1">8.1</a> it sets the size of the error: the chord model fails only when the second-order term, which grows with the squared gradient, is no longer small.</p>
</explain>
<more title="Why the change is of second order (variational argument)">
<p>Let \(\gamma_0\) be a ray and \(\gamma_\varepsilon=\gamma_0+\varepsilon\boldsymbol\eta\) a neighbouring path with the same end points (\(\boldsymbol\eta=0\) there). Expand the travel time in \(\varepsilon\) (<a href="#/r/toolbox/taylor">Taylor</a>):</p>
\[\tau[\gamma_\varepsilon]=\tau[\gamma_0]+\varepsilon\,\delta\tau[\boldsymbol\eta]+\tfrac12\varepsilon^{2}\,\delta^{2}\tau[\boldsymbol\eta]+\dots\]
<p>Fermat's principle says \(\delta\tau=0\) for the ray, so the linear term is absent: exactly as at a minimum of a function, \(f(x_0+\varepsilon)-f(x_0)=\tfrac12f''\varepsilon^{2}\) because \(f'(x_0)=0\). That \(\delta\tau=0\) gives the ray equation is the Euler–Lagrange argument; for the weakly bent case it is carried out next.</p>
<p><b>Chord versus bent ray.</b> Let the effective speed vary across the chord as \(v=c_0+g\,\eta\) (\(\eta\): transverse offset, \(g=\partial_e(c+U_\parallel)\) constant). With \(\mathrm ds_{\mathrm{arc}}\approx(1+\eta'^{2}/2)\,\mathrm ds\) and \(1/v\approx1/c_0-g\eta/c_0^{2}\):</p>
\[\tau[\eta]\approx\frac{L}{c_0}+\int_0^{L}\Big[\frac{\eta'^{2}}{2c_0}-\frac{g\,\eta}{c_0^{2}}\Big]\mathrm ds\]
<p>Stationarity (Euler–Lagrange: \(-\eta''/c_0-g/c_0^{2}=0\)) with \(\eta(0)=\eta(L)=0\) gives the parabola \(\eta^{*}=\dfrac{g}{2c_0}\,s\,(L-s)\), the circular arc of curvature \(\kappa=g/c_0\) with sagitta \(\eta^{*}_{\max}=gL^{2}/(8c_0)\). The straight chord is \(\eta=0\). Using \(\int\eta'^{2}=-\int\eta\eta''\) and \(\int_0^{L}s(L-s)\,\mathrm ds=L^{3}/6\):</p>
\[\tau_{\mathrm{chord}}-\tau_{\mathrm{ray}}=\frac{g}{2c_0^{2}}\int_0^{L}\eta^{*}\,\mathrm ds=\frac{g^{2}L^{3}}{24\,c_0^{3}}=\frac{\kappa^{2}L^{3}}{24\,c_0}\]
<p>It is positive (the ray is the faster path), quadratic in \(g\), while the path displacement is linear in \(g\).</p>
<p><b>Numbers.</b> Strong shear, \(g=0.05\ \mathrm{s^{-1}}\) (5 m/s per 100 m), \(L=300\ \mathrm m\), \(c_0=340\ \mathrm{m/s}\): \(\kappa=1.47\times10^{-4}\ \mathrm{m^{-1}}\) (\(R=6.8\ \mathrm{km}\)), sagitta \(1.65\ \mathrm m\), and</p>
\[\tau_{\mathrm{chord}}-\tau_{\mathrm{ray}}=\frac{0.05^{2}\cdot300^{3}}{24\cdot340^{3}}\ \mathrm s=7.2\times10^{-5}\ \mathrm s\ \ \Longleftrightarrow\ \ \frac{c_0\,\Delta\tau}{\tau}\approx0.03\ \mathrm{m/s}\]
<p>as an equivalent error in \(\langle c+U_\parallel\rangle\) of one direction, below the 0.09 m/s random error of <a href="#/eq/39">(39)</a>. Both directions are advanced by the same amount when the gradient is that of \(U_\parallel\) or of \(c\) alone (\(g^{2}\) is even), so it largely cancels in \(D_{ij}\) and enters \(S_{ij}\). The 1.65 m path error itself is \(0.55\,\%\) of \(L\).</p>
</more>
<more title="Moving air: the ray is Zermelo's time-optimal path">
<p>A boat with speed \(c\) relative to water, in a current \(\mathbf U\), takes ground velocity \(v\hat{\mathbf t}=c\hat{\mathbf h}+\mathbf U\) (\(\hat{\mathbf h}\): heading). Solving \(|v\hat{\mathbf t}-\mathbf U|=c\) for \(v\): \(v^{2}-2vU_\parallel+|\mathbf U|^{2}-c^{2}=0\), so \(v=U_\parallel+\sqrt{c^{2}-U_\perp^{2}}\), the speed above. The time-optimal path (Zermelo's navigation problem) has \(\dot{\mathbf x}=c\hat{\mathbf h}+\mathbf U\) and \(\dot{\hat h}_m=-(\delta_{mn}-\hat h_m\hat h_n)\big(\partial_nc+\hat h_l\,\partial_nU_l\big)\): identical to the ray equations <a href="#/eq/9">(9)</a> for \(\hat{\mathbf h}=\hat{\mathbf k}\). Sound rays are minimum-time flight routes, with the air as the wind.</p>
</more>
<connect>Snell's law of optics as “light takes the quickest path”; the calculus of variations (Euler–Lagrange, geodesics); and wind-optimal flight routing, Zermelo's problem from optimal control.</connect>
<watch><ul><li>Stationarity protects the <i>travel time</i> only. The arrival <i>direction</i> is not stationary: the end tangent of the arc differs from the chord by \(\kappa L/2=0.022\ \mathrm{rad}=1.3^\circ\) in the example, a first-order effect. That is why direction data see transverse gradients <a href="#/eq/27">(27)</a>.</li><li>Fermat needs a steady medium (A3: frozen during a transit) and one arrival per pair (A5).</li></ul></watch>
</entry>

<entry id="refraction" title="Refraction in gradients (Snell, ray curvature)" usedin="0.3 2.4 4.3 8.1" status="verified">
<oneline>Rays bend towards lower effective sound speed. Across an interface: Snell's law. In a smooth gradient: curvature \(\kappa=|\nabla_\perp c|/c\), so a chord of length \(L\) bows by \(\kappa L^{2}/8\).</oneline>
<explain>
<p><b>Snell's law.</b> In still air that depends on \(z\) only, the horizontal wave-vector component is conserved (\(\dot k_x=0\), <a href="#/eq/9">(9)</a>) and \(\omega\) is constant, so with \(\theta\) the angle between the ray and the vertical:</p>
\[k_x=\frac{\omega}{c}\sin\theta=\text{const}\quad\Longrightarrow\quad\frac{\sin\theta_1}{c_1}=\frac{\sin\theta_2}{c_2}\]
<p>Where \(c\) is smaller, \(\theta\) is smaller: the ray turns towards the vertical (towards the normal of the interface).</p>
<p><b>Smooth gradient.</b> Let \(\nabla_\perp c\) be the part of \(\nabla c\) perpendicular to the ray. The unit direction \(\hat{\mathbf t}\) of the ray changes along the arc length \(s\) as</p>
\[\frac{\mathrm d\hat{\mathbf t}}{\mathrm ds}=-\frac{\nabla_\perp c}{c},\qquad \kappa=\frac{|\nabla_\perp c|}{c}\]
<p>The ray curves towards the side where \(c\) is smaller. With wind, replace \(c\) by the effective speed \(c+\mathbf U\cdot\hat{\mathbf t}\) (\(\hat{\mathbf t}\) held fixed in the gradient): this is the ray bending that wind shear causes in <a href="#/p/2/2.4">2.4</a>.</p>
<p><b>Size.</b> A circular arc of curvature \(\kappa\) and chord \(L\) deviates from the chord by at most \(\kappa L^{2}/8\) (see below). Standard atmosphere, \(-6.5\ \mathrm{K/km}\): \(\partial_zc=-3.8\times10^{-3}\ \mathrm{s^{-1}}\), \(\kappa=1.1\times10^{-5}\ \mathrm{m^{-1}}\) (radius \(88\ \mathrm{km}\)), sagitta \(0.13\ \mathrm m\) over \(300\ \mathrm m\).</p>
</explain>
<more title="Derivation of the curvature formula and the sagitta">
<p>In still air the ray equations <a href="#/eq/9">(9)</a> are \(\dot{\mathbf x}=c\hat{\mathbf k}\) and \(\dot{\mathbf k}=-|\mathbf k|\nabla c\). Write \(\mathbf k=|\mathbf k|\hat{\mathbf k}\). The product rule gives \(\dot{\mathbf k}=\tfrac{\mathrm d|\mathbf k|}{\mathrm dt}\hat{\mathbf k}+|\mathbf k|\,\dot{\hat{\mathbf k}}\); since \(\dot{\hat{\mathbf k}}\perp\hat{\mathbf k}\), only the part of \(\dot{\mathbf k}\) perpendicular to \(\hat{\mathbf k}\) rotates the direction:</p>
\[\dot{\hat{\mathbf k}}=-\big(\nabla c-\hat{\mathbf k}(\hat{\mathbf k}\cdot\nabla c)\big)=-\nabla_\perp c\]
<p>The ray travels \(\mathrm ds=c\,\mathrm dt\), and in still air \(\hat{\mathbf t}=\hat{\mathbf k}\). Hence \(\mathrm d\hat{\mathbf t}/\mathrm ds=-\nabla_\perp c/c\), and its length is the curvature \(\kappa\). With wind, the same steps with \(\dot k_m=-|\mathbf k|\,(\partial_mc+\hat k_l\,\partial_mU_l)\) give \(\dot{\hat{\mathbf k}}=-\nabla_\perp(c+\mathbf U\cdot\hat{\mathbf k})\) (gradient taken at fixed \(\hat{\mathbf k}\)), up to corrections of relative size \(M\approx0.03\) from the difference between ray and normal.</p>
<p><b>Layered check.</b> For \(c=c(z)\) and \(\theta\) from the vertical, \(\nabla_\perp c=c_z\sin\theta\) in magnitude. Differentiating \(\sin\theta/c=\text{const}\) along the ray (\(\mathrm dz/\mathrm ds=\cos\theta\)):</p>
\[\frac{\cos\theta}{c}\,\theta'-\frac{\sin\theta}{c^{2}}\,c_z\cos\theta=0\quad\Longrightarrow\quad\theta'=\frac{c_z\sin\theta}{c}=\kappa\ (\text{for }c_z\gt0)\]
<p>This is the same \(\kappa\); it also shows that Snell's law is the integrated form of the curvature law. The sign: if \(c\) grows with height, \(\theta\) grows, the ray turns away from the vertical and, if it was climbing, bends back down.</p>
<p><b>Circular arcs.</b> If \(c=c_0+g z\) with constant \(g\), then \(\sin\theta/c=p\) is constant and \(\kappa=g\,p=g\sin\theta/c\) is constant along the ray: the ray is an exact circular arc of radius \(R=1/\kappa\). For a horizontal start, \(\theta=90^\circ\), \(R=c_0/g\). For a start at elevation \(\varphi\) above horizontal, \(R=c_0/(g\cos\varphi)\).</p>
<p><b>Sagitta.</b> A circular arc through two points \(L\) apart, with \(L\ll R\): the height above the chord is \(\eta(s)=\sqrt{R^{2}-(s-L/2)^{2}}-\sqrt{R^{2}-L^{2}/4}\approx\dfrac{s(L-s)}{2R}\) (Taylor expansion of the square roots), largest at the midpoint:</p>
\[\eta_{\max}=\frac{L^{2}}{8R}=\frac{\kappa L^{2}}{8},\qquad\text{end tangent differs from the chord by }\frac{\kappa L}{2}\]
<p>This matches the parabola found from <a href="#/r/toolbox/fermat">Fermat's principle</a>. The ray bulges to the high-speed side of the chord while its direction turns towards the low-speed side.</p>
<p><b>Examples</b> (\(L=300\ \mathrm m\), \(c_0=340\ \mathrm{m/s}\)):</p>
<ul>
<li>Strong shear, \(g=\partial_3U_1=0.05\ \mathrm{s^{-1}}\): \(\kappa=1.47\times10^{-4}\ \mathrm{m^{-1}}\), \(R=6.8\ \mathrm{km}\), sagitta \(1.65\ \mathrm m\), end-tangent change \(\kappa L/2=1.3^\circ\). Compare the Fresnel radius \(3.6\ \mathrm m\) at 2 kHz (<a href="#/r/toolbox/geometric-acoustics">geometric acoustics</a>): the bending is smaller than the Fresnel zone.</li>
<li>Surface inversion, \(+0.05\ \mathrm{K/m}\): \(\partial_zc=0.59\ \mathrm{m/(s\,K)}\times0.05\ \mathrm{K/m}=0.030\ \mathrm{s^{-1}}\), \(\kappa=8.7\times10^{-5}\ \mathrm{m^{-1}}\), sagitta \(0.98\ \mathrm m\).</li>
<li>A ray launched \(10^\circ\) above horizontal with \(g=0.05\ \mathrm{s^{-1}}\): \(R=c_0/(g\cos10^\circ)=6.9\ \mathrm{km}\); it climbs \(R(1-\cos10^\circ)=105\ \mathrm m\) and returns to the ground after \(2R\sin10^\circ=2.4\ \mathrm{km}\).</li>
</ul>
<p><b>Shadow zone.</b> If \(c+\mathbf U\cdot\hat{\mathbf t}\) <i>decreases</i> with height (upwind, or in a lapse atmosphere), rays curve upward. Beyond a limiting range no ray from a ground-level emitter reaches the ground: nothing is received, or only weak diffracted sound. This violates one arrival per pair (A5) and is a limit of the chord model.</p>
</more>
<connect>Snell's law from optics and the mirage; in a linear \(c(z)\) the curvature law gives a circular ray, as a uniform field gives a projectile its parabola.</connect>
<watch><ul><li>Rays bend towards <i>lower</i> speed, but the ray lies on the <i>faster</i> side of the chord: both statements hold, as the sagitta calculation shows.</li><li>For horizontal propagation the relevant gradient is that of \(c+U_\parallel\), not of \(c\) alone: a 5 m/s change of wind over 100 m bends rays more than the \(-6.5\ \mathrm{K/km}\) lapse rate by a factor \(\approx13\).</li></ul></watch>
</entry>

</group>
</ref>`);
