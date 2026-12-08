MFAT.addRef(String.raw`
<ref id="toolbox" title="Toolbox" icon="∇">

<group title="Calculus & geometry">

<entry id="taylor" title="Taylor expansion and linearization" usedin="0.2 0.4 1.1 1.2 1.3 1.5 2.1 2.6 3.3 4.1 4.2 4.3 5.2 8.3 8.6 9.2" status="verified">
<oneline>Near a point a smooth function equals its value plus a linear term plus a remainder of higher order. "To first order" means: drop the remainder.</oneline>
<explain>
<p>One variable: \(f(a+h)=f(a)+f'(a)\,h+\tfrac12 f''(a)\,h^{2}+O(h^{3})\). Several variables, with the Hessian \(\mathbf H=(\partial_m\partial_nf)\):</p>
\[f(\mathbf a+\mathbf d)=f(\mathbf a)+\nabla f(\mathbf a)\cdot\mathbf d+\tfrac12\,\mathbf d^{\mathsf T}\mathbf H\,\mathbf d+O(|\mathbf d|^{3}).\]
<p>The scheme's small parameter is the Mach number \(M\approx0.03\); dropping the quadratic term costs a relative error \(M^{2}\approx10^{-3}\). The expansions it uses:</p>
<div class="tw"><table class="t">
<tr><th>Expansion</th><th>First dropped term</th><th>Used in</th></tr>
<tr><td>\(|\mathbf a+\mathbf d|\approx|\mathbf a|+\hat{\mathbf a}\cdot\mathbf d\)</td><td>\(\tfrac12|\mathbf d_\perp|^{2}/|\mathbf a|\)</td><td><a href="#/p/4/4.1">4.1</a> (21), <a href="#/p/8/8.6">8.6</a> (53)</td></tr>
<tr><td>\(\dfrac{1}{1-\varepsilon}\approx1+\varepsilon+\varepsilon^{2}\), \(\ \dfrac{1}{1+\varepsilon}\approx1-\varepsilon+\varepsilon^{2}\)</td><td>\(\pm\varepsilon^{3}\)</td><td><a href="#/p/4/4.2">4.2</a> (24), <a href="#/p/5/5.2">5.2</a> (36)</td></tr>
<tr><td>\(\sqrt{1-x}\approx1-\tfrac x2\)</td><td>\(-\tfrac18x^{2}\)</td><td><a href="#/p/4/4.2">4.2</a> (25)</td></tr>
<tr><td>\(q(\mathbf x_i+s\hat{\mathbf r})\approx q_i+s\,\hat{\mathbf r}\cdot\nabla q\)</td><td>\(\tfrac12s^{2}\,\hat{\mathbf r}^{\mathsf T}\mathbf H\hat{\mathbf r}\)</td><td><a href="#/p/8/8.3">8.3</a> (50)</td></tr>
</table></div>
<p>A shifted argument is the same rule: \(T(\mathbf x+\varepsilon\mathbf e)\approx T(\mathbf x)+\varepsilon\,\mathbf e\cdot\nabla T\), used in <a href="#/p/4/4.3">4.3</a>.</p>
</explain>
<more title="Why |a + d| ≈ |a| + â·d">
<p>Square and take the root:</p>
\[|\mathbf a+\mathbf d|=|\mathbf a|\sqrt{1+\frac{2\,\hat{\mathbf a}\cdot\mathbf d}{|\mathbf a|}+\frac{|\mathbf d|^{2}}{|\mathbf a|^{2}}}
\approx|\mathbf a|\Big[1+\frac{\hat{\mathbf a}\cdot\mathbf d}{|\mathbf a|}+\frac{|\mathbf d|^{2}-(\hat{\mathbf a}\cdot\mathbf d)^{2}}{2|\mathbf a|^{2}}\Big]
=|\mathbf a|+\hat{\mathbf a}\cdot\mathbf d+\frac{|\mathbf d_\perp|^{2}}{2|\mathbf a|}.\]
<p>The second step uses \(\sqrt{1+y}\approx1+\tfrac y2-\tfrac{y^{2}}8\) with \(y=2\hat{\mathbf a}\cdot\mathbf d/|\mathbf a|+|\mathbf d|^{2}/|\mathbf a|^{2}\); \(\mathbf d_\perp=\mathbf d-(\hat{\mathbf a}\cdot\mathbf d)\hat{\mathbf a}\) is the part of \(\mathbf d\) across \(\mathbf a\). Equivalently \(\nabla|\mathbf x|=\hat{\mathbf x}\). Only the part of \(\mathbf d\) <i>along</i> \(\mathbf a\) changes the length at first order; a sideways change enters at second order. In (21), \(\mathbf a=\hat{\mathbf t}/c_0\) and \(\mathbf d=\nabla T_i^{(1)}\), so the neglected term is \(\tfrac12c_0|\nabla_\perp T_i^{(1)}|^{2}\), a relative error \(\sim M^{2}\). In (53), \(\mathbf a=\nabla T_i^{0}\) is the current iterate: \(|\mathbf g|\approx|\mathbf g^{0}|+\hat{\mathbf n}^{0}\cdot(\mathbf g-\mathbf g^{0})=\hat{\mathbf n}^{0}\cdot\mathbf g\), the tangent plane of the cone \(|\mathbf g|\).</p>
</more>
<more title="Linearization = Fréchet derivative">
<p>A map \(F\) is <b>Fréchet differentiable</b> at \(\mathbf a\) if a <i>linear</i> map \(\mathrm DF(\mathbf a)\) exists with \(|F(\mathbf a+\mathbf h)-F(\mathbf a)-\mathrm DF(\mathbf a)\mathbf h|/|\mathbf h|\to0\). In \(\mathbb R^{n}\) it is the Jacobian; for scalar \(f\) it is \(\mathbf h\mapsto\nabla f\cdot\mathbf h\). The first-order Taylor formula is this statement; the quadratic term needs \(C^{2}\).</p>
<p>The forward model of <a href="#/p/4">Part 4</a> is such a derivative, but in function space: the "point" is the still-air medium \((c_0,\mathbf U=\mathbf 0)\), the "increment" is \((\delta c,\mathbf U)\). For the travel time along the straight chord, \(F[c]=\int_0^L\mathrm ds/c\). From \(\frac1{c_0+\delta c}=\frac1{c_0}-\frac{\delta c}{c_0^{2}}+\dots\):</p>
\[\mathrm DF[c_0]\,\delta c=-\frac{1}{c_0^{2}}\int_0^{L}\delta c\,\mathrm ds,\]
<p>which is the kernel of <a href="#/eq/23">(23)</a> (the wind enters as \(\delta c\to\delta c+\mathbf U\cdot\hat{\mathbf t}\)). Because \(\mathrm DF\) is linear in the increment, the inverse problem becomes linear least squares (<a href="#/p/7">Part 7</a>). Iterating "linearize, solve, re-linearize" is the Gauss–Newton idea; the pattern step of <a href="#/p/8/8.6">8.6</a> applies it to \(|\nabla T_i|\) through <a href="#/eq/53">(53)</a>.</p>
</more>
<more title="Example: the crosswind term in S">
<p>\(c_\perp=\sqrt{c^{2}-U_\perp^{2}}=c\sqrt{1-x}\), \(x=U_\perp^{2}/c^{2}\). With \(U_\perp=8\ \mathrm{m/s}\), \(c=340\ \mathrm{m/s}\): \(x=64/115600=5.5\times10^{-4}\). Then \(c_\perp\approx c-\frac{U_\perp^{2}}{2c}=c-0.094\ \mathrm{m/s}\); the dropped term is \(-\tfrac18x^{2}c\approx-1.3\times10^{-5}\ \mathrm{m/s}\).</p>
</more>
<connect>This is the first-order Taylor theorem of Analysis 1/2, read as: the derivative is the best linear approximation, and a linear model is what the inversion can solve.</connect>
<watch><ul><li>The small quantity must be small <i>relative to the expansion point</i>: \(|\mathbf d|\ll|\mathbf a|\), \(|\varepsilon|\lt1\). In (21) it is the correction \(\nabla T_i^{(1)}\) against \(1/c_0\), not \(\delta c\) itself.</li><li>\(|\cdot|\) is not differentiable at \(\mathbf 0\): never expand it about \(\mathbf a\approx\mathbf 0\).</li></ul></watch>
</entry>

<entry id="gradient-level-sets" title="Gradient, directional derivative, level sets" usedin="1.7 2.3 2.7 3.1 4.1 4.3 8.2 8.4" status="verified">
<oneline>The gradient of a scalar field points across its level sets towards the steepest increase, and its length is the rate of that increase per metre.</oneline>
<explain>
<p>For a scalar \(T(\mathbf x)\): \(\nabla T=(\partial_1T,\partial_2T,\partial_3T)\). The rate of change along a unit direction \(\mathbf u\) (directional derivative) is</p>
\[\partial_{\mathbf u}T=\mathbf u\cdot\nabla T,\qquad \max_{|\mathbf u|=1}\partial_{\mathbf u}T=|\nabla T|\ \text{ for }\ \mathbf u=\frac{\nabla T}{|\nabla T|}.\]
<p>Along a level set \(\{T=t\}\) the value does not change, so \(\nabla T\perp\) level set. In MFAT, \(T_i\) is the arrival time of emitter \(i\): the level sets are the <b>wavefronts</b>, \(\hat{\mathbf n}=\nabla T_i/|\nabla T_i|\) is the front normal, \(\mathbf p=\nabla T_i\) the slowness vector. Neighbouring fronts \(T\) and \(T+\mathrm dT\) are \(\mathrm dT/|\nabla T|\) apart, so the front moves at speed \(1/|\nabla T|\): this is (8).</p>
</explain>
<more title="Derivation: normal, spacing, speed">
<ol class="chain">
<li><div class="m">\[T\big(\mathbf x(\sigma)\big)=t\ \Longrightarrow\ \nabla T\cdot\mathbf x'(\sigma)=0\]</div><div class="why">Chain rule along any curve \(\mathbf x(\sigma)\) inside the level set. Every tangent vector is orthogonal to \(\nabla T\), so \(\nabla T\) is normal wherever \(\nabla T\ne\mathbf 0\) (then the <i>implicit function theorem</i> makes the level set a smooth surface).</div></li>
<li><div class="m">\[T(\mathbf x+\delta\,\hat{\mathbf n})\approx T(\mathbf x)+\delta\,|\nabla T|\]</div><div class="why">First-order <a href="#/r/toolbox/taylor">Taylor</a> step along the normal, \(\hat{\mathbf n}\cdot\nabla T=|\nabla T|\). Setting the right side to \(t+\mathrm dT\) gives the gap \(\delta=\mathrm dT/|\nabla T|\) between neighbouring fronts.</div></li>
<li><div class="m">\[v=\frac{\delta}{\mathrm dT}=\frac{1}{|\nabla T|}\]</div><div class="why">The front passes both surfaces \(\mathrm dT\) apart in time, so its speed along \(\hat{\mathbf n}\) is the phase speed \(c+\mathbf U\cdot\hat{\mathbf n}\) of <a href="#/eq/5">(5)</a>; this is <a href="#/eq/8">(8)</a>.</div></li>
<li><div class="m">\[\frac{\mathrm d}{\mathrm ds}\,T^{(1)}(\mathbf x_i+s\hat{\mathbf t})=\hat{\mathbf t}\cdot\nabla T^{(1)}\]</div><div class="why">Directional derivative along the chord. It is why the left side of <a href="#/eq/22">(22)</a> can be integrated straight along the chord to give <a href="#/eq/23">(23)</a>.</div></li>
</ol>
</more>
<more title="Example: still air and a 10 m/s wind">
<p>Still air, \(c=340\ \mathrm{m/s}\): \(T=r/c\), \(\nabla T=\hat{\mathbf r}/c\), \(|\nabla T|=1/340\ \mathrm{s/m}\), the fronts are spheres. In the wind example of <a href="#/p/2/2.3">2.3</a> (10 m/s at 60° to the normal), \(\mathbf U\cdot\hat{\mathbf n}=5\ \mathrm{m/s}\): \(|\nabla T|=1/345\ \mathrm{s/m}\), the front is \(1.5\%\) faster along that normal.</p>
</more>
<connect>Contour lines of a height map: \(\nabla h\) is the uphill direction, perpendicular to the contours, steeper where they crowd. Here "height" is arrival time.</connect>
<watch><ul><li>\(\nabla T\) gives the front's normal, not the direction in which the energy travels (<a href="#/p/2/2.2">2.2</a>).</li><li>\(\mathbf p=\nabla T\) is a gradient, so it is curl-free: \(\partial_mp_l=\partial_lp_m\). This is the symmetry used in <a href="#/p/2/2.4">2.4</a>.</li></ul></watch>
</entry>

<entry id="law-of-sines" title="Law of sines" usedin="2.7" status="verified">
<oneline>In any triangle, each side divided by the sine of its opposite angle is the same number.</oneline>
<explain>
<p>For sides \(a,b,c\) opposite the angles \(A,B,C\):</p>
\[\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}\ (=2R,\ R=\text{circumradius}).\]
<p>Use it when two sides and one angle opposite one of them are known, and the other angle is wanted. In <a href="#/p/2/2.7">2.7</a> the triangle has the emitter \(\mathbf x_i\), the drifted centre \(\mathbf x_i+\mathbf U\tau\) and the receiver \(\mathbf x_j\). Its sides are the drift \(|\mathbf U|\tau\), the sound path \(c\tau\) and the chord \(L\). Drift and sound path are known from the physics, so one angle gives the other: \(\sin\alpha=|\mathbf U|\sin\theta/c\).</p>
</explain>
<more title="Proof">
<p>Drop the altitude \(h\) from the vertex \(C\) onto the line \(AB\). It is \(h=b\sin A\) (right triangle with hypotenuse \(b\) at \(A\)) and also \(h=a\sin B\) (hypotenuse \(a\) at \(B\)). Hence \(b\sin A=a\sin B\), i.e. \(a/\sin A=b/\sin B\). The same argument from another vertex gives the third ratio.</p>
</more>
<more title="Example: 6 + 8 m/s wind, 300 m chord">
<p>\(c=340\ \mathrm{m/s}\), \(\mathbf U\) at \(\theta=53.13^\circ\) to the chord, \(|\mathbf U|=10\ \mathrm{m/s}\) (so \(U_\parallel=6\), \(U_\perp=8\ \mathrm{m/s}\)). From (12): \(\tau=300/(6+339.906)=0.8673\ \mathrm s\). Sides: drift \(8.673\ \mathrm m\), sound path \(294.88\ \mathrm m\), chord \(300\ \mathrm m\). Law of sines: \(\sin\alpha=10\sin53.13^\circ/340=8/340\), \(\alpha=1.348^\circ\). Check by the law of cosines at the emitter: \(\sqrt{300^{2}+8.673^{2}-2\cdot300\cdot8.673\cos\theta}=294.88\ \mathrm m=c\tau\) ✓.</p>
</more>
<connect>Plain trigonometry. The same triangle in vector form is the quadratic (10)–(11) of <a href="#/p/2/2.5">2.5</a>; the law of sines is its geometric reading.</connect>
<watch><ul><li>Match each side with the angle <i>opposite</i> it: the drift side \(|\mathbf U|\tau\) faces the receiver angle \(\alpha\); the sound side \(c\tau\) faces the emitter angle \(\theta\).</li><li>\(\sin\alpha=\sin(180^\circ-\alpha)\), so two angles fit. Here \(|\mathbf U|\lt c\) makes \(\alpha\) the angle opposite the shorter side, hence acute.</li></ul></watch>
</entry>

<entry id="quadratic-roots" title="Quadratic equations: picking the physical root" usedin="0.2 2.2 2.5 8.2" status="verified">
<oneline>A quadratic has two roots; Vieta's product rule shows which sign pattern they have, and the physics (time runs forward) selects one.</oneline>
<explain>
<p>For \(a\tau^{2}+b\tau+c'=0\): \(\ \tau_{\pm}=\dfrac{-b\pm\sqrt{b^{2}-4ac'}}{2a}\), with <b>Vieta's relations</b></p>
\[\tau_+ +\tau_-=-\frac ba,\qquad \tau_+\tau_-=\frac{c'}{a}.\]
<p>In <a href="#/eq/11">(11)</a>: \(a=c^{2}-|\mathbf U|^{2}\), \(b=2LU_\parallel\), \(c'=-L^{2}\). For subsonic wind (\(|\mathbf U|\lt c\), A2) \(a\gt0\), so the product \(-L^{2}/a\) is negative: <b>one positive and one negative root</b>. The travel time is the positive one. The negative root solves the same squared equation (10) with \(c\tau\) replaced by \(-c\tau\), i.e. a converging wave that arrives <i>before</i> the emission time; squaring in (10) created it.</p>
</explain>
<more title="Result: the positive root is (12)">
<ol class="chain">
<li><div class="m">\[b^{2}-4ac'=4L^{2}U_\parallel^{2}+4L^{2}\big(c^{2}-U_\parallel^{2}-U_\perp^{2}\big)=4L^{2}\big(c^{2}-U_\perp^{2}\big)=4L^{2}c_\perp^{2}\]</div><div class="why">Insert \(a,b,c'\) and use \(|\mathbf U|^{2}=U_\parallel^{2}+U_\perp^{2}\). The discriminant is a perfect square, so the roots stay simple.</div></li>
<li><div class="m">\[\tau_\pm=\frac{L\,(-U_\parallel\pm c_\perp)}{c^{2}-|\mathbf U|^{2}}\]</div><div class="why">Quadratic formula with \(\sqrt{b^{2}-4ac'}=2Lc_\perp\) and \(c_\perp=\sqrt{c^{2}-U_\perp^{2}}\gt0\).</div></li>
<li><div class="m">\[c^{2}-|\mathbf U|^{2}=c_\perp^{2}-U_\parallel^{2}=(c_\perp-U_\parallel)(c_\perp+U_\parallel)\]</div><div class="why">Difference of squares.</div></li>
<li><div class="m">\[\tau_+=\frac{L\,(c_\perp-U_\parallel)}{(c_\perp-U_\parallel)(c_\perp+U_\parallel)}=\frac{L}{c_\perp+U_\parallel},\qquad
\tau_-=-\frac{L}{c_\perp-U_\parallel}\]</div><div class="why">Cancel the common factor (non-zero since \(c_\perp\gt|U_\parallel|\) when \(|\mathbf U|\lt c\)). \(\tau_+\gt0\) is <a href="#/eq/12">(12)</a>. \(\tau_-\) is the negative root; check \(\tau_+\tau_-=-L^{2}/(c_\perp^{2}-U_\parallel^{2})=c'/a\) ✓.</div></li>
</ol>
<p>The final form \(L/(U_\parallel+c_\perp)\) is also the numerically safe one: \((-b+\sqrt{\cdot})/2a\) subtracts two nearly equal numbers and divides by a small \(a\) when the wind approaches the sound speed; the form after cancelling does not.</p>
</more>
<more title="Example: 6 + 8 m/s wind, 300 m chord">
<p>\(c=340\), \(U_\parallel=6\), \(U_\perp=8\ \mathrm{m/s}\): \(a=115500\), \(b=3600\), \(c'=-90000\). Then \(\sqrt{b^{2}-4ac'}=203943.5\) and \(\tau_\pm=(-3600\pm203943.5)/231000\), i.e. \(\tau_+=0.86729\ \mathrm s\) and \(\tau_-=-0.89846\ \mathrm s\). Compare \(L/(6+339.906)=0.86729\ \mathrm s\) and \(-L/(339.906-6)=-0.89846\ \mathrm s\) ✓.</p>
</more>
<connect>Squaring an equation of the form \(|\mathbf v|=c\tau\) (a length equals a non-negative number) always adds the spurious solution \(c\tau\lt0\). Same trap as \(\sqrt{x^{2}}=|x|\).</connect>
<watch><ul><li>Check the sign of the product of roots before discarding one: it fails for supersonic wind (\(|\mathbf U|\gt c\), Mach cone), where both roots have the same sign.</li></ul></watch>
</entry>

<entry id="vector-calculus" title="div, curl and the vector potential" usedin="1.6 4.6 6.1 6.2 7.1" status="verified">
<oneline>Divergence measures net outflow, curl measures rotation; every curl is divergence-free, so writing the wind as a curl builds in mass conservation.</oneline>
<explain>
<p>For \(\mathbf U=(U_1,U_2,U_3)\): \(\nabla\cdot\mathbf U=\partial_mU_m\) and \((\nabla\times\mathbf U)_i=\varepsilon_{ijk}\partial_jU_k\). <b>Divergence theorem:</b> \(\oint_{\partial V}\mathbf U\cdot\hat{\mathbf n}\,\mathrm dS=\int_V\nabla\cdot\mathbf U\,\mathrm dV\), so \(\nabla\cdot\mathbf U=0\) means no net flow out of any volume (A6). Two identities from the symmetry of second derivatives (Schwarz):</p>
\[\nabla\times(\nabla\phi)=\mathbf 0,\qquad \nabla\cdot(\nabla\times\boldsymbol\Psi)=0.\]
<p><b>Vector potential.</b> On a ball, \(\nabla\cdot\mathbf U=0\) holds <i>if and only if</i> \(\mathbf U=\nabla\times\boldsymbol\Psi\) for some \(\boldsymbol\Psi\) (Poincaré lemma). \(\boldsymbol\Psi\) is not unique: \(\boldsymbol\Psi+\nabla\chi\) gives the same \(\mathbf U\), which is the freedom that (43) removes by a penalty (or by \(\nabla\cdot\boldsymbol\Psi=0\)). Used in <a href="#/p/7/7.1">7.1</a>.</p>
</explain>
<more title="Proof of the two identities and the count of free functions">
<p>With the Levi-Civita symbol \(\varepsilon_{ijk}\) (antisymmetric in all indices): \(\nabla\cdot(\nabla\times\boldsymbol\Psi)=\varepsilon_{ijk}\,\partial_i\partial_j\Psi_k=0\), because \(\partial_i\partial_j\) is symmetric in \((i,j)\) and \(\varepsilon_{ijk}\) is antisymmetric. In the same way \((\nabla\times\nabla\phi)_i=\varepsilon_{ijk}\partial_j\partial_k\phi=0\).</p>
<p>Free functions: \(\boldsymbol\Psi\) has 3 components, the gauge \(\chi\) removes one, leaving <b>2 free scalar functions</b> — exactly the "3 → 2 per cell" of <a href="#/p/6/6.1">6.1</a>. In 2D, \(\boldsymbol\Psi=(0,0,\psi)\) gives \(\mathbf U=(\partial_y\psi,-\partial_x\psi)\): the stream function. For one Fourier mode, \(\nabla\cdot(\hat{\mathbf A}e^{i\mathbf k\cdot\mathbf x})=i\,\mathbf k\cdot\hat{\mathbf A}\,e^{i\mathbf k\cdot\mathbf x}\) vanishes iff \(\hat{\mathbf A}\perp\mathbf k\): two transverse amplitudes per mode.</p>
</more>
<more title="Why the wind is (almost) divergence-free">
<p>Mass conservation is \(\nabla\cdot(\rho\mathbf U)=0\) for the mean flow. In an atmosphere with \(\rho\propto e^{-z/H}\), \(H\approx10\ \mathrm{km}\): \(\nabla\cdot(\rho\mathbf U)=\rho\big(\nabla\cdot\mathbf U-W/H\big)\), so \(\nabla\cdot\mathbf U=W/H\), with \(W\) the vertical wind. For \(W=1\ \mathrm{m/s}\): \(10^{-4}\ \mathrm{s^{-1}}\), against typical gradients \(U/\Delta=10/70\approx0.14\ \mathrm{s^{-1}}\): a \(0.07\,\%\) effect. That is A6 (<a href="#/p/1/1.6">1.6</a>).</p>
</more>
<connect>Incompressible flow from fluid mechanics: continuity \(\nabla\cdot\mathbf U=0\), vorticity \(\boldsymbol\omega=\nabla\times\mathbf U\), the stream function in 2D. The vector potential is its 3D generalisation.</connect>
</entry>

<entry id="potential-flow" title="Potential flow and the Helmholtz decomposition" usedin="6.2" status="verified">
<oneline>A flow that is irrotational and incompressible is the gradient of a harmonic function. Terrain makes the outer flow approximately like this.</oneline>
<explain>
<p><b>Helmholtz decomposition.</b> A smooth field decaying at infinity (or with given boundary data) splits into</p>
\[\mathbf U=\nabla\phi+\nabla\times\boldsymbol\Psi,\qquad \nabla\cdot\boldsymbol\Psi=0,\qquad \nabla^{2}\phi=\nabla\cdot\mathbf U,\quad \nabla\times\mathbf U=-\nabla^{2}\boldsymbol\Psi.\]
<p>\(\nabla\phi\) carries the sources (divergence), \(\nabla\times\boldsymbol\Psi\) the vorticity (<a href="#/r/toolbox/vector-calculus">identities</a>). <b>Potential flow:</b> \(\nabla\times\mathbf U=\mathbf 0\) gives \(\mathbf U=\nabla\phi\) on a simply connected domain; with \(\nabla\cdot\mathbf U=0\) this is <b>Laplace's equation</b> \(\nabla^{2}\phi=0\). A harmonic \(\phi\) is fixed by its boundary data, up to a constant when only \(\partial_n\phi\) is given (\(\partial_n\phi=0\) on terrain, the oncoming stream far upstream).</p>
<p><b>Why terrain gives this to first approximation.</b> In inviscid flow vorticity is carried with the fluid (Helmholtz/Kelvin): air that arrives irrotational stays so. Viscosity makes vorticity only at the wall, confined to the boundary layer until the flow separates behind the hill. Outside both, the flow adapts to the shape of the terrain as a potential flow.</p>
<p>In MFAT: <a href="#/p/6/6.2">6.2</a>. Travel times see only \(\phi\) at the nodes (42), so the direction data are essential.</p>
</explain>
<more title="Example: flow over a sinusoidal ridge">
<p>Uniform stream \(U_\infty\) over \(z=h_0\cos kx\) (small slope \(kh_0\ll1\)). The perturbation potential must satisfy Laplace and the tangency condition \(w=U_\infty\,\partial_xh\) at \(z\approx0\):</p>
\[\phi'=U_\infty h_0\,e^{-kz}\sin kx,\qquad u'=U_\infty h_0k\,e^{-kz}\cos kx,\qquad w'=-U_\infty h_0k\,e^{-kz}\sin kx.\]
<p>Check: \(\nabla^{2}\phi'\propto(-k^{2}+k^{2})=0\) ✓, \(w'(z=0)=U_\infty\partial_xh=-U_\infty h_0k\sin kx\) ✓. With \(U_\infty=8\ \mathrm{m/s}\), \(h_0=20\ \mathrm m\), wavelength \(500\ \mathrm m\) (\(k=0.01257\ \mathrm m^{-1}\)): speed-up on the crest \(2.0\ \mathrm{m/s}\) at the ground and \(0.74\ \mathrm{m/s}\) at \(z=80\ \mathrm m\) (factor \(e^{-1.005}\)); vertical wind amplitude \(2.0\ \mathrm{m/s}\). The terrain's influence decays like \(e^{-kz}\), i.e. over \(\lambda/2\pi\approx80\ \mathrm m\).</p>
<p>The vertical wind is invisible to near-horizontal chords (<a href="#/p/6/6.3">6.3</a>).</p>
</more>
<more title="What this means for the linear-field model (47)">
<p>For \(\mathbf U=\nabla\phi\), the gradient matrix \(\mathbf A=\nabla\nabla\phi\) is <b>symmetric</b> (curl-free) and <b>trace-free</b> (Laplace): 5 numbers instead of 8. The direction data measure exactly \(\hat{\mathbf t}^{\mathsf T}\mathbf A\mathbf e\) (33), i.e. second derivatives of \(\phi\) along chords. The travel times measure only \(\phi\) at the end nodes: any harmonic \(\phi'\) that vanishes at all nodes is invisible to them.</p>
</more>
<connect>Aerodynamics: potential flow past a cylinder or wing is exactly this. The flow is solved by \(\nabla^{2}\phi=0\) with \(\partial_n\phi=0\) on the body, and viscosity is confined to the boundary layer.</connect>
<watch><ul><li>The atmospheric boundary layer is thick (100 m or more) and sheared, and the hill may separate the flow: the potential model is a first approximation for the outer flow and fails in wakes, which carry vorticity.</li><li>Stable stratification and turbulence also produce vorticity. Treat potential flow as a prior, not a constraint.</li></ul></watch>
</entry>

<entry id="chord-average" title="Line averages, sinc and the Fourier-slice theorem" usedin="4.6 4.7 6.3" status="verified">
<oneline>A chord average of a linear field is its midpoint value; of a Fourier mode, the midpoint value times a sinc. Many chord directions sample the field's Fourier transform.</oneline>
<explain>
<p><b>Linear field.</b> With \(q(\mathbf x)=q(\mathbf M)+\mathbf g\cdot(\mathbf x-\mathbf M)\) and \(\mathbf x=\mathbf M+(s-\tfrac L2)\hat{\mathbf t}\): \(\langle q\rangle=q(\mathbf M)+\mathbf g\cdot\hat{\mathbf t}\,\tfrac1L\int_0^L(s-\tfrac L2)\,\mathrm ds=q(\mathbf M)\). The antisymmetric weight integrates to zero (32).</p>
<p><b>One Fourier mode.</b> The chord average is a boxcar filter of length \(L\) along \(\hat{\mathbf t}\), and the Fourier transform of a boxcar is a sinc:</p>
\[\big\langle e^{\,i\mathbf k\cdot\mathbf x}\big\rangle_{ij}=e^{\,i\mathbf k\cdot\mathbf M}\operatorname{sinc}\!\Big(\frac{L\,\mathbf k\cdot\hat{\mathbf t}}{2}\Big).\]
<p>Modes with \(\mathbf k\perp\hat{\mathbf t}\) pass with weight 1; along-chord wavelengths \(L/m\) vanish exactly. This is <a href="#/p/4/4.7">4.7</a> (34).</p>
<p><b>Fourier-slice (projection-slice) theorem.</b> The line integrals of \(f\) along all parallel lines in direction \(\hat{\mathbf t}\) form a function on the plane perpendicular to \(\hat{\mathbf t}\) (a line in 2D). Its Fourier transform equals the \(n\)-D Fourier transform of \(f\) restricted to that plane through the origin. Chords from many directions therefore fill the Fourier space of the field; missing directions leave a hole there (<a href="#/p/6/6.3">6.3</a>).</p>
</explain>
<more title="Derivations">
<ol class="chain">
<li><div class="m">\[\frac1L\int_0^{L}e^{\,i\mathbf k\cdot(\mathbf x_i+s\hat{\mathbf t})}\mathrm ds=e^{\,i\mathbf k\cdot\mathbf M}\,\frac1L\int_{-L/2}^{L/2}e^{\,i\kappa u}\,\mathrm du,\qquad \kappa=\mathbf k\cdot\hat{\mathbf t}\]</div><div class="why">Shift the integration variable to \(u=s-L/2\) (so \(\mathbf x_i+s\hat{\mathbf t}=\mathbf M+u\hat{\mathbf t}\)) and factor out the constant phase at the midpoint.</div></li>
<li><div class="m">\[\frac1L\int_{-L/2}^{L/2}e^{\,i\kappa u}\,\mathrm du=\frac{e^{\,i\kappa L/2}-e^{-i\kappa L/2}}{i\kappa L}=\frac{\sin(\kappa L/2)}{\kappa L/2}\]</div><div class="why">Elementary integral, then \(e^{ix}-e^{-ix}=2i\sin x\). This is the transfer function of a boxcar filter of width \(L\).</div></li>
<li><div class="m">\[\operatorname{sinc}x\approx1-\frac{x^{2}}{6},\qquad\Rightarrow\qquad \langle q\rangle\approx q(\mathbf M)+\frac{L^{2}}{24}\,\partial_{\hat{\mathbf t}}^{2}q\]</div><div class="why">Taylor of \(\sin x/x\) with \(x=\kappa L/2\), and \(\partial_{\hat{\mathbf t}}^{2}\to-\kappa^{2}\) for a mode. The midpoint rule is exact for linear fields and has an error of order \(L^{2}q''/24\) for curved ones. Same result directly: \(\tfrac12q''\cdot\tfrac1L\int u^{2}\mathrm du=\tfrac12q''\cdot\tfrac{L^{2}}{12}\).</div></li>
<li><div class="m">\[\int f(\mathbf x)\,e^{-i\kappa\,\mathbf e\cdot\mathbf x}\,\mathrm d^{2}x=\int\Big[\int f(y\mathbf e+s\hat{\mathbf t})\,\mathrm ds\Big]e^{-i\kappa y}\,\mathrm dy\]</div><div class="why">Projection-slice theorem in 2D. Write \(\mathbf x=y\,\mathbf e+s\,\hat{\mathbf t}\) (orthonormal, \(\mathrm d^{2}x=\mathrm dy\,\mathrm ds\)). Since \(\mathbf e\cdot\mathbf x=y\), the exponential does not depend on \(s\); the inner integral is the line integral (projection) \(Pf(y)\). The left side is \(\hat f\) at \(\mathbf k=\kappa\mathbf e\), a line through the origin perpendicular to the chords. In 3D the same step gives a plane.</div></li>
</ol>
</more>
<more title="Example: what a 300 m chord sees">
<p>Along-chord wavelength \(\lambda\): weight \(\operatorname{sinc}(\pi L/\lambda)\), \(L=300\ \mathrm m\). \(\lambda=600\ \mathrm m\): \(\operatorname{sinc}(\pi/2)=2/\pi=0.64\). \(\lambda=300\ \mathrm m\): \(\operatorname{sinc}\pi=0\). \(\lambda=1\ \mathrm{km}\): \(\operatorname{sinc}(0.942)=0.86\). Across-chord variation (\(\mathbf k\perp\hat{\mathbf t}\)) of any wavelength passes with weight 1. A field \(10\ \mathrm{m/s}\cos(2\pi x/300\ \mathrm m)\) along the chord is invisible.</p>
</more>
<connect>This is CT scanning (Radon transform; filtered back-projection) with a finite beam length. The finite chord is a low-pass filter along itself.</connect>
<watch><ul><li>Sinc has side lobes, so wavelengths shorter than \(L\) are not removed but leak back with weight \(\lesssim1/(\pi L/\lambda)\) and sign changes.</li><li>The theorem needs chords from many directions; one direction gives one slice of Fourier space only.</li></ul></watch>
</entry>

<entry id="streamlines" title="Streamlines as integral curves" usedin="9.2" status="verified">
<oneline>A streamline is a curve that is everywhere tangent to the wind; it is found by integrating an ordinary differential equation along the field.</oneline>
<explain>
<p>With arc length \(\ell\) as parameter, <a href="#/eq/54">(54)</a> is \(\mathrm d\mathbf x/\mathrm d\ell=\mathbf U/|\mathbf U|\). Using any other parameter \(\sigma\) with \(\mathrm d\ell=|\mathbf U|\,\mathrm d\sigma\) gives</p>
\[\frac{\mathrm d\mathbf x}{\mathrm d\sigma}=\mathbf U(\mathbf x),\qquad \mathbf x(0)=\mathbf x_0,\]
<p>the same curves, but defined at stagnation points \(\mathbf U=\mathbf 0\), where (54) is not. If \(\mathbf U\) is Lipschitz (the B-spline field of <a href="#/p/7/7.1">7.1</a> is), the Picard–Lindelöf theorem gives exactly one solution curve through every point, so streamlines never cross (at \(\mathbf U=\mathbf 0\) the curve degenerates to a point). A divergence-free field has no sources or sinks (its flow preserves volume), so no streamline emanates from or drains into a point inside the volume.</p>
<p>The estimated field is steady (a window mean, <a href="#/p/5/5.1">5.1</a>), so streamlines and pathlines of this field coincide. Instantaneous streamlines of the turbulent flow differ.</p>
</explain>
<more title="Computing them">
<ol class="chain">
<li><div class="m">\[\mathbf x_{n+1}=\mathbf x_n+\frac h6\,(\mathbf k_1+2\mathbf k_2+2\mathbf k_3+\mathbf k_4)\]</div><div class="why">Fourth-order Runge–Kutta on \(\hat{\mathbf U}=\mathbf U/|\mathbf U|\), with \(\mathbf k_1=\hat{\mathbf U}(\mathbf x_n)\), \(\mathbf k_2=\hat{\mathbf U}(\mathbf x_n+\tfrac h2\mathbf k_1)\), \(\mathbf k_3=\hat{\mathbf U}(\mathbf x_n+\tfrac h2\mathbf k_2)\), \(\mathbf k_4=\hat{\mathbf U}(\mathbf x_n+h\mathbf k_3)\). Local error \(O(h^{5})\), global \(O(h^{4})\). The step \(h\) is a length, in metres.</div></li>
<li><div class="m">\[\mathbf U(\mathbf x)=\sum_k\nabla\times\big(\mathbf a_k\psi_k(\mathbf x)\big)\ \text{evaluated at the current point}\]</div><div class="why">The field is known as basis coefficients (43), so it can be evaluated anywhere, with no grid interpolation. Stop at the edge of the convex hull of the nodes, where the field is extrapolation (<a href="#/p/6/6.3">6.3</a>).</div></li>
<li><div class="m">\[\mathbf U^{(s)}=\text{field of }\mathbf m^{(s)}\sim\mathcal N(\hat{\mathbf m},\mathbf C_{\mathrm{post}})\]</div><div class="why">Uncertainty: draw several coefficient vectors from the posterior (45), trace one streamline per draw. The spread of the bundle is the error of the streamline.</div></li>
</ol>
</more>
<more title="Example: why not Euler's method">
<p>Rotation \(\mathbf U\propto(-y,x)\): streamlines are circles. Take \(R=100\ \mathrm m\), \(h=5\ \mathrm m\), 126 steps per revolution. Euler steps along the tangent and spirals outwards, since each step adds \(h^{2}\) to \(R^{2}\): after 126 steps \(R^{2}=100^{2}+126\cdot25\), \(R\) is larger by 14.7 %. RK4 keeps the radius to \(9\times10^{-9}\) relative error.</p>
</more>
<connect>Streamlines are the field lines of ODE theory (flows of vector fields); in 2D, \(\psi=\) const along them for a stream function \(\psi\). Flow visualisation in fluid mechanics uses the same curves.</connect>
<watch><ul><li>Streamline, pathline and streakline coincide only in steady flow. Here the field is a mean, so the lines say where the <i>mean</i> flow goes, not where one parcel goes.</li><li>Near stagnation points small errors in \(\mathbf U\) make large errors in direction.</li></ul></watch>
</entry>

</group>

<group title="Signals & measurement">

<entry id="correlation" title="Cross-correlation, group delay, phase ambiguity" usedin="3.2" status="verified">
<oneline>Slide the known pulse over the record: the correlation peak marks the delay. Its envelope gives a coarse delay, the carrier phase a fine one, ambiguous by whole periods.</oneline>
<explain>
<p>The record is \(r(t)=A\,s(t-\tau)+n(t)\): known pulse \(s\), unknown delay \(\tau\) and amplitude \(A\), white noise \(n\). The <b>cross-correlation</b> is the inner product of the record with the template shifted by \(t'\):</p>
\[C(t')=\int r(t)\,s(t-t')\,\mathrm dt=A\,R_s(\tau-t')+\text{noise},\qquad R_s(u)=\int s(t)\,s(t-u)\,\mathrm dt.\]
<p>By Cauchy–Schwarz, \(|R_s(u)|\le R_s(0)=E\) (the pulse energy), so \(C\) peaks at \(t'=\tau\). <b>Matched-filter theorem:</b> among all linear filters this one gives the largest peak-to-noise ratio, \(\mathrm{SNR}=2E/N_0\) for white noise of one-sided density \(N_0\) (proof below). For a band of width \(W\) and a pulse of length \(T_p\) this is the in-band SNR times \(2WT_p\): the <i>processing gain</i> that lets a weak coded pulse be found.</p>
<p><b>Two readings of the same peak.</b> A delay \(\tau\) multiplies the spectrum by \(e^{-i\omega\tau}\) (Fourier shift theorem), so the cross-spectrum has the phase \(-\omega\tau\) and the slope of that phase is \(-\tau\): the <b>group delay</b> <a href="#/eq/16">(16)</a>. In the time domain it is the position of the <i>envelope</i> of \(C\), whose width is about \(1/W\). Inside the envelope \(C\) oscillates at the carrier frequency \(f\): its fine position is the <b>carrier phase</b>, precise but identical for \(\tau\) and \(\tau+m/f\) (\(m\in\mathbb Z\)). The envelope picks \(m\), the phase refines \(\tau\) (<a href="#/p/3/3.2">3.2</a>).</p>
<p>Several emitters in disjoint bands do not disturb each other: by Parseval's theorem the correlation integral is a spectral overlap, which is zero for disjoint bands.</p>
</explain>
<more title="Proof of the matched-filter theorem">
<ol class="chain">
<li><div class="m">\[y=\int r(t)\,g(t)\,\mathrm dt=\underbrace{A\!\int s(t-\tau)\,g(t)\,\mathrm dt}_{\text{signal}}+\underbrace{\int n(t)\,g(t)\,\mathrm dt}_{\text{noise}}\]</div><div class="why">Any linear filter read out at one instant is a weighted integral of the record with some weight \(g\). The noise term has zero mean and variance \(\tfrac{N_0}{2}\int g^{2}\,\mathrm dt\) (white noise of two-sided density \(N_0/2\)).</div></li>
<li><div class="m">\[\mathrm{SNR}_g=\frac{A^{2}\big(\int s(t-\tau)\,g(t)\,\mathrm dt\big)^{2}}{\tfrac{N_0}{2}\int g^{2}\,\mathrm dt}\ \le\ \frac{A^{2}\int s^{2}\,\mathrm dt\ \int g^{2}\,\mathrm dt}{\tfrac{N_0}{2}\int g^{2}\,\mathrm dt}=\frac{2A^{2}E}{N_0}\]</div><div class="why">Cauchy–Schwarz \((\int s_\tau g)^{2}\le\int s_\tau^{2}\int g^{2}\) (a shifted copy has the same energy). Equality holds iff \(g\propto s(t-\tau)\): the best filter is the template itself, i.e. the correlation.</div></li>
<li><div class="m">\[E=P\,T_p,\quad \mathrm{SNR}_{\mathrm{in}}=\frac{P}{N_0W}\ \Longrightarrow\ \frac{2E}{N_0}=2WT_p\;\mathrm{SNR}_{\mathrm{in}}\]</div><div class="why">Pulse power \(P\), length \(T_p\), noise power \(N_0W\) in the band. For \(W=690\ \mathrm{Hz}\), \(T_p=0.2\ \mathrm s\): gain \(2WT_p=276\) (24 dB). The gain depends on the time-bandwidth product only, not on the pulse shape.</div></li>
</ol>
</more>
<more title="Example: envelope and carrier for a flat band">
<p>A pulse with flat power spectrum of width \(W\) around \(f\) has the autocorrelation</p>
\[R_s(u)=E\,\operatorname{sinc}(\pi Wu)\,\cos(2\pi f u)\]
<p>(inverse Fourier transform of two rectangles: a sinc envelope times the carrier). For \(f=2\ \mathrm{kHz}\), \(W=690\ \mathrm{Hz}\): the envelope first vanishes at \(1/W=1.45\ \mathrm{ms}\); the carrier period is \(0.5\ \mathrm{ms}\). The peak at \(u=0\) has height \(1\), the neighbouring carrier peaks at \(u=\pm0.5\ \mathrm{ms}\) have height \(\operatorname{sinc}(1.084)=0.82\), then \(0.38\) at \(\pm1\ \mathrm{ms}\). Noise perturbs the peak heights by \(1/\sqrt{\mathrm{SNR}}\) (0.1 at SNR 100). So the gap of 0.18 between best and second-best peak is all that separates the right period from the wrong one if only peak heights are compared; estimating the envelope position from the whole band does better, with the precision \(\sigma_{\mathrm{group}}\) of <a href="#/eq/17">(17)</a> (<a href="#/r/toolbox/cramer-rao">Cramér–Rao</a>).</p>
</more>
<connect>Linear algebra: \(C(t')\) is the inner product \(\langle r,s_{t'}\rangle\) of the record with the shifted template. The best shift has the smallest angle between them; by Cauchy–Schwarz it is zero only at the true delay without noise.</connect>
<watch><ul><li>Amplitude and sign of \(A\) are unknown: find the peak on the <i>envelope</i> (magnitude of the analytic signal), then use the phase for the fine value.</li><li>A sample interval of \(20.8\ \mu\mathrm s\) (48 kHz) is larger than \(\sigma_{\mathrm{phase}}=8\ \mu\mathrm s\): interpolate the peak (or use the cross-spectrum phase), never take the best sample.</li><li>A platform moving at \(v\) stretches the pulse by \(v/c\): at \(1\ \mathrm{m/s}\) a \(0.2\ \mathrm s\) pulse is off by \(0.59\ \mathrm{ms}\), comparable to the peak width. Nodes must be at rest (A5) or the template must be Doppler-corrected.</li></ul></watch>
</entry>
<entry id="cramer-rao" title="Cramér–Rao bound for timing" usedin="3.2" status="verified">
<oneline>No unbiased estimator beats the inverse Fisher information. For a delay in white noise this is \(1/(2\pi B_{\mathrm{rms}}\sqrt{\mathrm{SNR}})\): the bandwidth, not the pulse length, sets the timing precision.</oneline>
<explain>
<p><b>Cramér–Rao bound.</b> Data \(\mathbf x\) have the density \(p(\mathbf x;\theta)\) with an unknown parameter \(\theta\). The <b>Fisher information</b> is \(I(\theta)=\mathbb E\big[(\partial_\theta\ln p)^{2}\big]=-\mathbb E\big[\partial_\theta^{2}\ln p\big]\): how sharply the likelihood reacts to \(\theta\). For every unbiased estimator \(\hat\theta\):</p>
\[\operatorname{Var}\hat\theta\ \ge\ \frac{1}{I(\theta)}.\]
<p>Independent data add their information, so \(n\) samples give \(I=nI_1\). An estimator that reaches the bound is <i>efficient</i>.</p>
<p><b>Delay of a known pulse</b> in white Gaussian noise (record \(r=s(t-\tau)+n\)). With the energy SNR \(=2E/N_0\) after correlation (<a href="#/r/toolbox/correlation">correlation</a>) and the RMS bandwidth \(B_{\mathrm{rms}}\) of the pulse spectrum about its centroid \(\bar f\):</p>
\[\sigma_{\mathrm{group}}\ \ge\ \frac{1}{2\pi B_{\mathrm{rms}}\sqrt{\mathrm{SNR}}}\quad(\text{carrier phase unknown}),\qquad \sigma_{\mathrm{phase}}\ \ge\ \frac{1}{2\pi \bar f\sqrt{\mathrm{SNR}}}\quad(\text{period known}).\]
<p>This is <a href="#/eq/17">(17)</a>. Timing information is the pulse's rate of change: a delay is seen only where the signal has slope, and the slope grows with frequency. A pure tone has \(B_{\mathrm{rms}}=0\): it carries no group-delay information, only a phase, ambiguous modulo one period. Duration enters only through the energy \(E\): doubling \(T_p\) improves \(\sigma\) by \(\sqrt2\), doubling the bandwidth at fixed power by \(2\).</p>
<p>Consequence for the scheme: a timing error \(\sigma_\tau\) on each of the two travel times of a pair gives \(\sigma_D\approx c^{2}\sigma_\tau/(\sqrt2L)\) for the along-chord wind <a href="#/eq/24">(24)</a>; \(\sigma_\tau=8\ \mu\mathrm s\) (phase, SNR 100, 2 kHz) gives \(2.2\ \mathrm{mm/s}\) on a 300 m chord.</p>
</explain>
<more title="Derivation for a delay, with unknown carrier phase">
<ol class="chain">
<li><div class="m">\[\ln p(r;\tau)=-\frac{1}{N_0}\int\big(r(t)-s(t-\tau)\big)^{2}\,\mathrm dt+\text{const}\]</div><div class="why">Log-likelihood of white Gaussian noise of two-sided density \(N_0/2\): the density is \(\propto\exp(-\int n^{2}\mathrm dt/N_0)\) with \(n=r-s_\tau\).</div></li>
<li><div class="m">\[\partial_\tau\ln p=-\frac{2}{N_0}\int n(t)\,s'(t-\tau)\,\mathrm dt\]</div><div class="why">Differentiate under the integral; \(\partial_\tau s(t-\tau)=-s'(t-\tau)\), and \(r-s_\tau=n\) at the true \(\tau\).</div></li>
<li><div class="m">\[I_{\tau\tau}=\frac{4}{N_0^{2}}\cdot\frac{N_0}{2}\int s'^{2}\,\mathrm dt=\frac{2}{N_0}\int s'^{2}\,\mathrm dt=\frac{2E}{N_0}\,(2\pi)^{2}\langle f^{2}\rangle\]</div><div class="why">Fisher information is the variance of the score; for white noise \(\operatorname{Var}\!\int n g=\tfrac{N_0}{2}\int g^{2}\). Parseval turns \(\int s'^{2}\) into \((2\pi)^{2}\int f^{2}|S|^{2}\mathrm df\), and \(\langle f^{2}\rangle\) is the mean-square frequency weighted by \(|S|^{2}\). For a carrier \(\bar f\) it is dominated by \(\bar f^{2}\). With known phase this gives \(\sigma_{\mathrm{phase}}\).</div></li>
<li><div class="m">\[\mathbf I=\mathrm{SNR}\begin{pmatrix}(2\pi)^{2}\langle f^{2}\rangle&-2\pi\bar f\\ -2\pi\bar f&1\end{pmatrix}\quad\text{for }(\tau,\varphi)\]</div><div class="why">Add an unknown carrier phase \(\varphi\): a delay multiplies the positive-frequency spectrum by \(e^{-2\pi i f\tau}\) and a phase shift by \(e^{i\varphi}\); the derivative factors are \(-2\pi i f\) and \(i\). The off-diagonal entry is \(2\pi\bar f\) times the diagonal \(\varphi\varphi\) one, up to sign: a small delay and a small phase shift look alike at the carrier.</div></li>
<li><div class="m">\[\operatorname{Var}\hat\tau\ \ge\ \Big[I_{\tau\tau}-\frac{I_{\tau\varphi}^{2}}{I_{\varphi\varphi}}\Big]^{-1}=\frac{1}{\mathrm{SNR}\,(2\pi)^{2}\,(\langle f^{2}\rangle-\bar f^{2})}=\frac{1}{\mathrm{SNR}\,(2\pi B_{\mathrm{rms}})^{2}}\]</div><div class="why">With a nuisance parameter the bound is the inverse of the Schur complement of the Fisher matrix, i.e. the \(\tau\tau\) entry of \(\mathbf I^{-1}\). The carrier part of the delay information is used up by the unknown phase; only the spread of frequencies about the centroid remains: \(B_{\mathrm{rms}}^{2}=\langle f^{2}\rangle-\bar f^{2}\).</div></li>
<li><div class="m">\[\sigma_{\mathrm{group}}\ge\frac{1}{2\pi\cdot200\ \mathrm{Hz}\cdot10}=79.6\ \mu\mathrm s,\qquad \sigma_{\mathrm{phase}}\ge\frac{1}{2\pi\cdot2000\ \mathrm{Hz}\cdot10}=8.0\ \mu\mathrm s\]</div><div class="why">\(B_{\mathrm{rms}}=200\ \mathrm{Hz}\) (a flat band of width \(W=\sqrt{12}\,B_{\mathrm{rms}}=690\ \mathrm{Hz}\), since the variance of a uniform distribution of width \(W\) is \(W^{2}/12\)), \(\bar f=2\ \mathrm{kHz}\), \(\mathrm{SNR}=100\). Compare the half period \(1/(2f)=250\ \mu\mathrm s\): \(3\sigma_{\mathrm{group}}=239\ \mu\mathrm s\) just fits, the condition of <a href="#/eq/17">(17)</a>.</div></li>
</ol>
</more>
<connect>Statistics: the mean of \(n\) Gaussian samples of variance \(\sigma^{2}\) has \(I=n/\sigma^{2}\), bound \(\sigma^{2}/n\), reached by the sample mean. For linear Gaussian models the bound is the least-squares covariance \(\sigma^{2}(\mathbf A^{\mathsf T}\mathbf A)^{-1}\) (<a href="#/p/7">Part 7</a>). The proof is a Cauchy–Schwarz inequality, like the matched filter.</connect>
<watch><ul><li>The bound holds for unbiased estimators, white Gaussian noise and the correct signal model. Real estimators reach it only above a threshold SNR; below it, wrong-period errors of \(1/f\) dominate.</li><li>\(B_{\mathrm{rms}}\) is measured from the centroid: a flat band of width 690 Hz around 2 kHz has \(B_{\mathrm{rms}}=690/\sqrt{12}=200\ \mathrm{Hz}\), not 2 kHz.</li><li>Wind noise is coloured (strong at low frequency): the bound then weights \(f^{2}|S|^{2}\) by \(1/N(f)\), favouring bands where the noise is low. Turbulent scintillation adds its own timing scatter on top of the bound.</li></ul></watch>
</entry>
<entry id="array-tdoa" title="Arrays: time differences to direction" usedin="3.3" status="verified">
<oneline>An array hears one wave at several points. The delays \(\Delta t_m=\mathbf p\cdot\mathbf b_m\) give the slowness vector: its direction is the front normal, its length the inverse phase speed.</oneline>
<explain>
<p>Near the reference element \(\mathbf x\) the arrival-time field is a plane: \(T(\mathbf x+\mathbf b)\approx T(\mathbf x)+\mathbf p\cdot\mathbf b\) with \(\mathbf p=\nabla T\) (<a href="#/r/toolbox/taylor">Taylor</a>). Element \(m\) at \(\mathbf x+\mathbf b_m\) hears the wave \(\Delta t_m\) later:</p>
\[\Delta\mathbf t=\mathbf B\,\mathbf p,\qquad \mathbf B=\begin{pmatrix}\mathbf b_1^{\mathsf T}\\ \vdots\\ \mathbf b_K^{\mathsf T}\end{pmatrix}\ \Longrightarrow\ \hat{\mathbf p}=(\mathbf B^{\mathsf T}\mathbf B)^{-1}\mathbf B^{\mathsf T}\Delta\mathbf t\quad(K=3:\ \mathbf B^{-1}\Delta\mathbf t).\]
<p>Then \(\hat{\mathbf n}=\mathbf p/|\mathbf p|\) and \(|\mathbf p|^{-1}=c+\mathbf U\cdot\hat{\mathbf n}\) (<a href="#/eq/8">(8)</a>). Each \(\Delta t_m\) is estimated by <a href="#/r/toolbox/correlation">cross-correlating</a> the element records; its precision follows the <a href="#/r/toolbox/cramer-rao">Cramér–Rao bound</a>.</p>
<p><b>Why three baselines, not two.</b> Classical bearing estimation knows the sound speed, so \(|\mathbf p|=1/c\) and only the direction (two angles) is unknown; two baselines in a plane suffice, with a mirror ambiguity about that plane. Here \(c\) and \(\mathbf U\) are unknown, so \(|\mathbf p|\) is a third unknown, and it is the measurement that makes a node an anemometer (<a href="#/eq/31">(31)</a>). The three baselines must not lie in one plane: \(\det\mathbf B=\mathbf b_1\cdot(\mathbf b_2\times\mathbf b_3)\ne0\).</p>
<p><b>Precision.</b> For independent errors \(\sigma_{\Delta t}\): \(\operatorname{cov}\mathbf p=\sigma_{\Delta t}^{2}(\mathbf B^{\mathsf T}\mathbf B)^{-1}\), so with spacing \(b\) the direction and the relative length are known to \(c\,\sigma_{\Delta t}/b\) <a href="#/eq/19">(19)</a>. Larger \(b\) is better until the plane-wave approximation (curvature of the fronts, \(b^{2}/2cL\)) fails.</p>
</explain>
<more title="Derivation of the error and the geometry factor">
<ol class="chain">
<li><div class="m">\[\Delta\mathbf t=\mathbf B\mathbf p+\mathbf e,\quad \mathbf e\sim\mathcal N(\mathbf 0,\sigma_{\Delta t}^{2}\mathbf I)\ \Longrightarrow\ \operatorname{cov}\hat{\mathbf p}=\sigma_{\Delta t}^{2}(\mathbf B^{\mathsf T}\mathbf B)^{-1}\]</div><div class="why">Linear model with independent errors: the least-squares covariance (<a href="#/p/7">Part 7</a>), which equals the Cramér–Rao bound for Gaussian errors.</div></li>
<li><div class="m">\[\mathbf B=b\,\mathbf I\ \Longrightarrow\ \operatorname{cov}\hat{\mathbf p}=\frac{\sigma_{\Delta t}^{2}}{b^{2}}\mathbf I\]</div><div class="why">Best case: three orthogonal baselines of length \(b\). Every component of \(\mathbf p\) has the standard deviation \(\sigma_{\Delta t}/b\).</div></li>
<li><div class="m">\[\delta\hat{\mathbf n}=\frac{(\mathbf I-\hat{\mathbf n}\hat{\mathbf n}^{\mathsf T})\,\delta\mathbf p}{|\mathbf p|},\qquad \frac{\delta|\mathbf p|}{|\mathbf p|}=\hat{\mathbf n}\cdot\frac{\delta\mathbf p}{|\mathbf p|}\]</div><div class="why">First-order variation of \(\mathbf p/|\mathbf p|\) and \(|\mathbf p|\). The transverse part of \(\delta\mathbf p\) tilts the direction, the longitudinal part changes the length. With \(|\mathbf p|\approx1/c\) both are of size \(c\,\sigma_{\Delta t}/b\): this is <a href="#/eq/19">(19)</a>. For the regular tetrahedron the factor is between 0.7 and 1.4 (<a href="#/p/3/3.3">3.3</a>).</div></li>
<li><div class="m">\[\frac{c\,\sigma_{\Delta t}}{b}=\frac{340\cdot10^{-6}}{0.5}=6.8\cdot10^{-4}\ \mathrm{rad}=0.039^\circ\]</div><div class="why">\(b=0.5\ \mathrm m\), \(\sigma_{\Delta t}=1\ \mu\mathrm s\). Equivalent to a crosswind error \(c\cdot6.8\cdot10^{-4}=0.23\ \mathrm{m/s}\).</div></li>
</ol>
</more>
<more title="Example: a nearly flat array">
<p>Baselines \((b,0,0)\), \((0,b,0)\), \((0,0,h)\) with \(b=0.5\ \mathrm m\), \(h=0.05\ \mathrm m\): \(\mathbf B=\operatorname{diag}(b,b,h)\), so \(\sigma_{p_z}=\sigma_{\Delta t}/h\) is ten times \(\sigma_{p_x}\). The vertical component of \(\hat{\mathbf n}\) has an error of \(340\cdot10^{-6}/0.05=6.8\cdot10^{-3}\ \mathrm{rad}=0.39^\circ\). For \(h\to0\) (coplanar) the vertical component of \(\mathbf p\) is not measurable at all: \(\mathbf p+s\,\mathbf e_z\) gives the same \(\Delta\mathbf t\). The smallest singular value of \(\mathbf B\) sets the worst error.</p>
</more>
<connect>The slope of a plane from three height differences. In the far field, hyperbolic time-difference positioning degenerates to a plane wave, and only the direction remains.</connect>
<watch><ul><li>Sign: \(\Delta t_m\gt0\) when \(\mathbf b_m\cdot\hat{\mathbf n}\gt0\): the element lies further along the direction of propagation of the front.</li><li>Element positions must be known to \(c\,\sigma_{\Delta t}=0.34\ \mathrm{mm}\) for \(\sigma_{\Delta t}=1\ \mu\mathrm s\); a flexing boom or a drone's motion spoils this.</li><li>With \(b=0.5\ \mathrm m\) the delays reach \(b/c=1.5\ \mathrm{ms}\), three periods at 2 kHz: the carrier phase alone is ambiguous, use the group delay as in <a href="#/p/3/3.2">3.2</a>. Spacing \(b\lt\lambda/2=8.5\ \mathrm{cm}\) avoids this but costs a factor 6 in angle precision.</li></ul></watch>
</entry>
<entry id="sonic-anemometer" title="Sonic anemometer" usedin="0.1 2.6 4.2 4.5" status="verified">
<oneline>Two transducers 15 cm apart send pulses both ways. The difference of the inverse transit times gives the along-path wind, the sum the sound speed; three paths give 3D wind.</oneline>
<explain>
<p>Path length \(d\), unit vector \(\hat{\mathbf t}\), uniform wind \(\mathbf U\), sound speed \(c\). The exact transit times are those of the drifting sphere <a href="#/eq/12">(12)</a> with \(L\to d\), and the reciprocal formulas are <a href="#/eq/13">(13)</a>:</p>
\[\frac1{\tau_{\pm}}=\frac{c_\perp\pm U_\parallel}{d}\ \Longrightarrow\ U_\parallel=\frac d2\Big(\frac1{\tau_+}-\frac1{\tau_-}\Big),\quad c_\perp=\frac d2\Big(\frac1{\tau_+}+\frac1{\tau_-}\Big),\quad c^{2}=c_\perp^{2}+U_\perp^{2}.\]
<p>Using <i>inverse</i> times makes both relations exact and linear. The sensor needs only the path length \(d\) and a clock; no calibration against the air is needed. The sound speed gives the temperature, \(c\approx20.05\sqrt{T/\mathrm K}\ \mathrm{m/s}\) (the "sonic temperature", slightly humidity-dependent).</p>
<p><b>Three axes.</b> Each path measures one projection \(U_{\parallel k}=\mathbf U\cdot\hat{\mathbf t}_k\). With three non-coplanar directions, \(\mathbf T\mathbf U=\mathbf v\) with \(\mathbf T=(\hat{\mathbf t}_k^{\mathsf T})\) and \(\mathbf v=(U_{\parallel k})\), so \(\mathbf U=\mathbf T^{-1}\mathbf v\): the same linear algebra as the receiver array (<a href="#/r/toolbox/array-tdoa">array-tdoa</a>). The three \(c_\perp\) values must agree after adding \(U_{\perp k}^{2}\).</p>
<p><b>MFAT as a network of 300 m "anemometers".</b> Every reciprocal pair is a sonic anemometer with \(d=L\approx300\ \mathrm m\); \(N\) nodes give \(N(N-1)/2\) of them in many directions (45 for \(N=10\)). The result is the same, except that the quantity measured is the <i>chord average</i> (<a href="#/r/toolbox/chord-average">chord average</a>), not a point value, and the crosswind is read from the wavefront direction (<a href="#/p/4/4.3">4.3</a>). Fields are rebuilt by joint inversion (Part 7). A node that hears pulses from several directions is also an anemometer without any reciprocal path: the system <a href="#/eq/31">(31)</a> (<a href="#/p/4/4.5">4.5</a>).</p>
</explain>
<more title="Derivation of the reciprocal formulas">
<ol class="chain">
<li><div class="m">\[\tau_\pm=\frac{d}{c_\perp\pm U_\parallel}\]</div><div class="why">Insert \(L=d\) and the direction \(\pm\hat{\mathbf t}\) into <a href="#/eq/12">(12)</a>; reversing the direction flips \(U_\parallel\) and leaves \(U_\perp\), \(c_\perp\) unchanged (<a href="#/p/2/2.6">2.6</a>). Exact for a uniform wind.</div></li>
<li><div class="m">\[\frac1{\tau_+}-\frac1{\tau_-}=\frac{2U_\parallel}{d},\qquad \frac1{\tau_+}+\frac1{\tau_-}=\frac{2c_\perp}{d}\]</div><div class="why">Invert both lines and subtract or add; the sound speed cancels in the first and the wind in the second.</div></li>
<li><div class="m">\[\sigma_{U_\parallel}\approx\frac{c^{2}}{\sqrt2\,d}\,\sigma_\tau\]</div><div class="why">With \(\tau\approx d/c\): \(\delta(1/\tau)=\delta\tau/\tau^{2}=c^{2}\delta\tau/d^{2}\); the difference of two independent terms gives \(\sqrt2\,c^{2}\sigma_\tau/d^{2}\), times \(d/2\). For a target of \(0.1\ \mathrm{m/s}\): \(\sigma_\tau=0.2\ \mu\mathrm s\) at \(d=0.15\ \mathrm m\), \(0.4\ \mathrm{ms}\) at \(300\ \mathrm m\). The signal, a time difference of \(2U_\parallel/c\approx3\,\%\) of the transit time for \(U_\parallel=5\ \mathrm{m/s}\), is the same fraction at any length.</div></li>
</ol>
</more>
<more title="Example: three paths, 3D wind">
<p>Paths \(\hat{\mathbf t}_1=(1,0,0)\), \(\hat{\mathbf t}_2=(0,1,0)\), \(\hat{\mathbf t}_3=(1,1,1)/\sqrt3\); true wind \(\mathbf U=(4,3,5)\ \mathrm{m/s}\), \(c=340\ \mathrm{m/s}\). The reciprocal pairs give \(U_{\parallel}=4,\ 3,\ 12/\sqrt3=6.928\ \mathrm{m/s}\). Solving: \(U_1=4\), \(U_2=3\), \(U_3=\sqrt3\cdot6.928-4-3=5\ \mathrm{m/s}\) ✓. The crosswinds are \(U_{\perp k}=\sqrt{34},\sqrt{41},\sqrt2=5.83,\ 6.40,\ 1.41\ \mathrm{m/s}\). Taking \(c_\perp\) as the sound speed would be too low by \(U_\perp^{2}/2c=0.050,\ 0.060,\ 0.003\ \mathrm{m/s}\); \(0.06\ \mathrm{m/s}\) is about \(0.1\ \mathrm K\) in sonic temperature. That is why \(c^{2}=c_\perp^{2}+U_\perp^{2}\) is used.</p>
</more>
<connect>The same principle drives ultrasonic transit-time flow meters in pipes. Eddy-covariance flux towers in micrometeorology use sonic anemometers to measure the turbulent fluctuations that a boundary-layer course describes.</connect>
<watch><ul><li>A sonic anemometer averages over 15 cm and a transit of 0.4 ms; MFAT averages over 300 m and a transit of 0.9 s. Small eddies enter the field as noise, large ones as signal, and the chord filter (sinc) sets the border.</li><li>The transducers and their frame disturb the flow and shadow the path, so real instruments need calibration. MFAT assumes undisturbed nodes (A5).</li><li>\(c\) follows the temperature and the humidity; it is not a constant (<a href="#/p/2/2.6">2.6</a>).</li></ul></watch>
</entry>

</group>

</ref>`);
