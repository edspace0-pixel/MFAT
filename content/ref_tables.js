/* Reference tables: symbols, equation index, assumptions A1-A6, typical numbers. */

MFAT.addRef(String.raw`
<ref id="symbols" title="Symbols & notation" icon="Σ">
<lead>Every symbol of the source document, grouped by role, with unit and the step where it first matters. Many letters carry two or three meanings; the last block lists the clashes and how to tell the meanings apart. Units: "1" means dimensionless.</lead>

<group title="Geometry and nodes">
<block id="sym-geometry" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Symbol</th><th>Meaning</th><th>Unit</th><th>First in</th></tr>
<tr><td>\(N\)</td><td>number of nodes (each emits and receives)</td><td>1</td><td><a href="#/p/1/1.1">1.1</a></td></tr>
<tr><td>\(\mathbf x_i,\ f_i\)</td><td>position and carrier frequency of node \(i\)</td><td>m, Hz</td><td><a href="#/p/1/1.1">1.1</a></td></tr>
<tr><td>\(i\to j\)</td><td>ordered pair: emitter \(i\), receiver \(j\) (\(N(N-1)\) of them)</td><td>1</td><td><a href="#/p/1/1.7">1.7</a></td></tr>
<tr><td>\(\mathbf d\)</td><td>chord vector \(\mathbf x_j-\mathbf x_i=L\hat{\mathbf t}\)</td><td>m</td><td><a href="#/p/2/2.5">2.5</a></td></tr>
<tr><td>\(L_{ij}\) (or \(L\))</td><td>chord length \(|\mathbf x_j-\mathbf x_i|\)</td><td>m</td><td><a href="#/p/1/1.7">1.7</a></td></tr>
<tr><td>\(\hat{\mathbf t}_{ij}\) (or \(\hat{\mathbf t}\))</td><td>unit vector from emitter \(i\) to receiver \(j\)</td><td>1</td><td><a href="#/p/1/1.7">1.7</a></td></tr>
<tr><td>\(\mathbf M_{ij}\)</td><td>chord midpoint \(\tfrac12(\mathbf x_i+\mathbf x_j)\); not the Mach number</td><td>m</td><td><a href="#/p/1/1.7">1.7</a></td></tr>
<tr><td>\(s\)</td><td>distance from the emitter along the chord, \(0\le s\le L\)</td><td>m</td><td><a href="#/p/4/4.1">4.1</a></td></tr>
<tr><td>\(\mathbf e\)</td><td>unit vector perpendicular to \(\hat{\mathbf t}\) (transverse direction)</td><td>1</td><td><a href="#/p/4/4.3">4.3</a></td></tr>
<tr><td>\(\partial_e\)</td><td>transverse derivative \(\mathbf e\cdot\nabla\) at fixed \(\hat{\mathbf t}\)</td><td>1/m</td><td><a href="#/p/4/4.3">4.3</a></td></tr>
<tr><td>\(\varepsilon\)</td><td>small sideways shift of the receiver along \(\mathbf e\) (a length; not \(\varepsilon_{ij}\))</td><td>m</td><td><a href="#/p/4/4.3">4.3</a></td></tr>
<tr><td>\(\mathbf r,\ r,\ \hat{\mathbf r}\)</td><td>offset from emitter \(\mathbf x-\mathbf x_i\), its length and direction</td><td>m, m, 1</td><td><a href="#/p/8/8.2">8.2</a></td></tr>
<tr><td>\(\bar{\mathbf x}\)</td><td>expansion centre of the linear field (e.g. network centre); not a window average</td><td>m</td><td><a href="#/p/4/4.6">4.6</a></td></tr>
<tr><td>\(\lambda\)</td><td>acoustic wavelength \(c/f\)</td><td>m</td><td><a href="#/p/1/1.2">1.2</a></td></tr>
<tr><td>\(r_F\)</td><td>Fresnel radius \(\tfrac12\sqrt{\lambda L}\): half-width (radius) at mid-chord of the zone that influences a travel time</td><td>m</td><td><a href="#/p/1/1.2">1.2</a></td></tr>
<tr><td>\(\Delta\)</td><td>smallest resolved length (cell size of the basis); also "resolution"</td><td>m</td><td><a href="#/p/1/1.2">1.2</a>, <a href="#/p/6/6.1">6.1</a></td></tr>
<tr><td>\(V\)</td><td>volume spanned by the nodes (also the integration domain in (52))</td><td>m³</td><td><a href="#/p/6/6.1">6.1</a></td></tr>
<tr><td>\(\mathbf b_m,\ b\)</td><td>baseline vector from the reference element to element \(m\) of the receiver array; \(b\) = element spacing</td><td>m</td><td><a href="#/p/3/3.3">3.3</a></td></tr>
<tr><td>\(\mathbf B\)</td><td>\(3\times3\) matrix with rows \(\mathbf b_m^{\mathsf T}\)</td><td>m</td><td><a href="#/p/3/3.3">3.3</a></td></tr>
</table></div>
</block>
</group>

<group title="Fields: wind, sound speed, temperature">
<block id="sym-fields" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Symbol</th><th>Meaning</th><th>Unit</th><th>First in</th></tr>
<tr><td>\(\mathbf u,\ c\)</td><td>instantaneous wind and sound speed (functions of \(\mathbf x,t\))</td><td>m/s</td><td><a href="#/p/1/1.7">1.7</a></td></tr>
<tr><td>\(\mathbf U,\ C\)</td><td>window-mean wind and sound speed: the unknowns. In Parts 2 and 4 the same letters also denote the locally uniform values the formulas are written for</td><td>m/s</td><td><a href="#/p/1/1.1">1.1</a></td></tr>
<tr><td>\(c_0\)</td><td>constant reference sound speed (about 340 m/s)</td><td>m/s</td><td><a href="#/p/1/1.7">1.7</a></td></tr>
<tr><td>\(\delta c\)</td><td>deviation \(C-c_0\) (in Part 5 also \(c-c_0\) for the instantaneous field)</td><td>m/s</td><td><a href="#/p/1/1.7">1.7</a></td></tr>
<tr><td>\(U_\parallel,\ U_\perp\)</td><td>along-chord wind \(\mathbf U\cdot\hat{\mathbf t}\) and cross-chord wind \(|\mathbf U\times\hat{\mathbf t}|\) (a magnitude, \(\ge0\))</td><td>m/s</td><td><a href="#/p/1/1.7">1.7</a></td></tr>
<tr><td>\(u_\parallel,\ u_\perp\)</td><td>the same components of the instantaneous wind \(\mathbf u\) (Part 5)</td><td>m/s</td><td><a href="#/p/5/5.2">5.2</a></td></tr>
<tr><td>\(c_\perp\)</td><td>crosswind-reduced sound speed \(\sqrt{c^2-U_\perp^2}\)</td><td>m/s</td><td><a href="#/p/2/2.5">2.5</a></td></tr>
<tr><td>\(w_{ij}\)</td><td>effective speed perturbation along chord \(i\to j\): \(\delta c+u_\parallel\); \(w_{ji}=\delta c-u_\parallel\)</td><td>m/s</td><td><a href="#/p/5/5.2">5.2</a></td></tr>
<tr><td>\(M\)</td><td>Mach number \(|\mathbf u|/c\approx0.03\)</td><td>1</td><td><a href="#/p/1/1.3">1.3</a></td></tr>
<tr><td>\(\vartheta\)</td><td>air temperature; must be absolute (kelvin) in \(c/(2\vartheta)\), since \(c^2=\gamma R\vartheta\)</td><td>K</td><td><a href="#/p/4/4.6">4.6</a></td></tr>
<tr><td>\(\rho_0,\ p_0\)</td><td>background density and pressure (uniform in the derivation of (1))</td><td>kg/m³, Pa</td><td><a href="#/p/2/2.1">2.1</a></td></tr>
<tr><td>\(\gamma,\ R\)</td><td>in \(c^2=\gamma R\vartheta\) only: ratio of specific heats (1.4) and specific gas constant (287 J/(kg K))</td><td>1, J/(kg K)</td><td><a href="#/p/2/2.1">2.1</a></td></tr>
<tr><td>\(\nabla c,\ \nabla\mathbf U\)</td><td>gradient of the sound speed; velocity-gradient tensor \((\nabla\mathbf U)_{ml}=\partial_mU_l\)</td><td>1/s</td><td><a href="#/p/8/8.3">8.3</a></td></tr>
<tr><td>\(\mathbf S\)</td><td>strain-rate tensor \(\tfrac12(\nabla\mathbf U+\nabla\mathbf U^{\mathsf T})\), a symmetric matrix (bold, no indices) in (50)</td><td>1/s</td><td><a href="#/p/8/8.3">8.3</a></td></tr>
<tr><td>\(\mathbf U_0,\ \mathbf A,\ \delta c_0,\ \mathbf g\)</td><td>linear field (32): wind at the centre, trace-free gradient matrix (\(\operatorname{tr}\mathbf A=0\)), sound-speed deviation at the centre, sound-speed gradient</td><td>m/s, 1/s, m/s, 1/s</td><td><a href="#/p/4/4.6">4.6</a></td></tr>
<tr><td>\(\phi\)</td><td>scalar potential of a gradient wind \(\mathbf U=\nabla\phi\) in (42)</td><td>m²/s</td><td><a href="#/p/6/6.2">6.2</a></td></tr>
</table></div>
</block>
</group>

<group title="Waves and rays">
<block id="sym-waves" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Symbol</th><th>Meaning</th><th>Unit</th><th>First in</th></tr>
<tr><td>\(p',\ \rho',\ \mathbf u'\)</td><td>acoustic perturbations of pressure, density, particle velocity (tiny; <i>not</i> turbulent fluctuations)</td><td>Pa, kg/m³, m/s</td><td><a href="#/p/2/2.1">2.1</a></td></tr>
<tr><td>\(\frac{\mathrm D}{\mathrm Dt}\)</td><td>material derivative \(\partial_t+\mathbf U\cdot\nabla\) (derivative following the air)</td><td>1/s</td><td><a href="#/p/2/2.1">2.1</a></td></tr>
<tr><td>\(\hat p,\ \hat{\mathbf u}\)</td><td>complex amplitudes of the plane wave</td><td>Pa, m/s</td><td><a href="#/p/2/2.2">2.2</a></td></tr>
<tr><td>\(\omega,\ f\)</td><td>angular frequency and frequency, \(\omega=2\pi f\)</td><td>rad/s, Hz</td><td><a href="#/p/2/2.2">2.2</a></td></tr>
<tr><td>\(\mathbf k,\ |\mathbf k|\)</td><td>wave vector (points along the front normal), wavenumber \(2\pi/\lambda\)</td><td>rad/m</td><td><a href="#/p/2/2.2">2.2</a></td></tr>
<tr><td>\(\hat{\mathbf n}\)</td><td>front normal \(\mathbf k/|\mathbf k|=\nabla T_i/|\nabla T_i|\); not the energy direction</td><td>1</td><td><a href="#/p/2/2.2">2.2</a></td></tr>
<tr><td>\(v_{\mathrm{ph}}\)</td><td>phase velocity \(\omega/|\mathbf k|=c+\mathbf U\cdot\hat{\mathbf n}\), speed of the front along \(\hat{\mathbf n}\)</td><td>m/s</td><td><a href="#/p/2/2.2">2.2</a></td></tr>
<tr><td>\(\mathbf v_{\mathrm{ray}}\)</td><td>ray (group) velocity \(\nabla_{\mathbf k}\omega=c\hat{\mathbf n}+\mathbf U\), direction and speed of the energy</td><td>m/s</td><td><a href="#/p/2/2.2">2.2</a></td></tr>
<tr><td>\(\beta\)</td><td>angle between ray and front normal, \(\tan\beta=|\mathbf U_{\perp n}|/(c+\mathbf U\cdot\hat{\mathbf n})\) (2.2, 3.3); in <a href="#/p/4/4.5">4.5</a> \(\beta\) is an elevation angle</td><td>rad</td><td><a href="#/p/2/2.2">2.2</a></td></tr>
<tr><td>\(T_i(\mathbf x)\)</td><td>arrival-time field ("pattern") of emitter \(i\); wavefronts are its level sets; \(T_i(\mathbf x_i)=0\)</td><td>s</td><td><a href="#/p/1/1.7">1.7</a>, <a href="#/p/2/2.3">2.3</a></td></tr>
<tr><td>\(\phi_i(\mathbf x,t)\)</td><td>phase of the wave of emitter \(i\), \(\omega(t-T_i)\): counts periods since arrival, times \(2\pi\)</td><td>rad</td><td><a href="#/p/2/2.3">2.3</a></td></tr>
<tr><td>\(\nabla T_i\)</td><td>slowness vector: magnitude \(1/(c+\mathbf U\cdot\hat{\mathbf n})\), direction \(\hat{\mathbf n}\)</td><td>s/m</td><td><a href="#/p/2/2.3">2.3</a></td></tr>
<tr><td>\(x_m,\ k_m,\ \hat k_m\)</td><td>components in the ray equations (9); \(l\) is a summed index</td><td>m, rad/m, 1</td><td><a href="#/p/2/2.4">2.4</a></td></tr>
<tr><td>\(\alpha\)</td><td>front tilt: angle between front normal \(\hat{\mathbf n}\) and chord \(\hat{\mathbf t}\); \(\sin\alpha=U_\perp/c\)</td><td>rad</td><td><a href="#/p/2/2.7">2.7</a></td></tr>
<tr><td>\(\theta\)</td><td>angle between the wind \(\mathbf U\) and the chord \(\hat{\mathbf t}\); in steps 2.2 and 2.4 it is also the phase \(\mathbf k\cdot\mathbf x-\omega t\)</td><td>rad</td><td><a href="#/p/2/2.7">2.7</a></td></tr>
<tr><td>\(\tau_{ij}\)</td><td>arrival (travel) time \(T_i(\mathbf x_j)\)</td><td>s</td><td><a href="#/p/1/1.7">1.7</a></td></tr>
<tr><td>\(\mathbf p_{ij},\ \hat{\mathbf n}_{ij}\)</td><td>measured slowness vector \(\nabla T_i(\mathbf x_j)\) and its normal \(\mathbf p_{ij}/|\mathbf p_{ij}|\)</td><td>s/m, 1</td><td><a href="#/p/3/3.1">3.1</a></td></tr>
<tr><td>\(\langle q\rangle_{ij}\)</td><td>chord average \(\tfrac1{L}\int_0^{L}q\,\mathrm ds\) of a field \(q\) along chord \(i\to j\)</td><td>unit of \(q\)</td><td><a href="#/p/1/1.7">1.7</a></td></tr>
</table></div>
</block>
</group>

<group title="Measurement data and derived pair quantities">
<block id="sym-data" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Symbol</th><th>Meaning</th><th>Unit</th><th>First in</th></tr>
<tr><td>\(\varphi_{ij}(\omega),\ \varphi_i^{\mathrm{emit}}(\omega)\)</td><td>received and emitted spectral phase of the band; \(\varphi_{ij}=\varphi_i^{\mathrm{emit}}-\omega\tau_{ij}\) (mod \(2\pi\)). Not the field phase \(\phi_i\)</td><td>rad</td><td><a href="#/p/3/3.2">3.2</a></td></tr>
<tr><td>\(B_{\mathrm{rms}}\)</td><td>RMS bandwidth of the emitted band</td><td>Hz</td><td><a href="#/p/3/3.2">3.2</a></td></tr>
<tr><td>\(\mathrm{SNR}\)</td><td>signal-to-noise power ratio after correlation (a ratio, not dB)</td><td>1</td><td><a href="#/p/3/3.2">3.2</a></td></tr>
<tr><td>\(\sigma_{\mathrm{group}},\ \sigma_{\mathrm{phase}}\)</td><td>timing precision of the group delay (coarse, unambiguous) and of the carrier phase (fine, ambiguous by whole periods)</td><td>s</td><td><a href="#/p/3/3.2">3.2</a></td></tr>
<tr><td>\(\Delta t_m\)</td><td>arrival-time difference between element \(m\) and the reference element, \(\approx\mathbf p_{ij}\cdot\mathbf b_m\)</td><td>s</td><td><a href="#/p/3/3.3">3.3</a></td></tr>
<tr><td>\(\Delta\mathbf t\)</td><td>vector \((\Delta t_1,\Delta t_2,\Delta t_3)^{\mathsf T}\) (bold, no index)</td><td>s</td><td><a href="#/p/3/3.3">3.3</a></td></tr>
<tr><td>\(\sigma_{\hat{\mathbf n}},\ \sigma_{|\mathbf p|},\ \sigma_{\Delta t}\)</td><td>precision of the normal (radians), of the relative slowness magnitude, and of one \(\Delta t_m\)</td><td>rad, 1, s</td><td><a href="#/p/3/3.3">3.3</a></td></tr>
<tr><td>\(N_{\mathrm{path}},\ N_{\mathrm{local}}\)</td><td>numbers of path-type data (\(\tau,\hat{\mathbf n}\); \(3N(N-1)\)) and local data (\(|\mathbf p|\); \(N(N-1)\)) per shot</td><td>1</td><td><a href="#/p/3/3.4">3.4</a></td></tr>
<tr><td>\(\varepsilon_{ij}\)</td><td>relative travel-time shortening \(\langle\delta c+\mathbf U\cdot\hat{\mathbf t}\rangle/c_0\), so \(\tau=\tfrac{L}{c_0}(1-\varepsilon_{ij})\); \(\varepsilon_{ji}\) uses the reverse wind sign</td><td>1</td><td><a href="#/p/4/4.1">4.1</a></td></tr>
<tr><td>\(D_{ij}\)</td><td>reciprocal difference \(\tfrac L2(1/\tau_{ij}-1/\tau_{ji})\): chord-mean along-chord wind \(\langle\mathbf U\cdot\hat{\mathbf t}\rangle\)</td><td>m/s</td><td><a href="#/p/4/4.2">4.2</a></td></tr>
<tr><td>\(S_{ij}\)</td><td>reciprocal sum \(\tfrac L2(1/\tau_{ij}+1/\tau_{ji})\): chord-mean sound speed (minus the crosswind term \(\langle U_\perp^2\rangle/2c_0\))</td><td>m/s</td><td><a href="#/p/4/4.2">4.2</a></td></tr>
<tr><td>\(\eta_{ij}\)</td><td>second-order travel-time term \(\langle w_{ij}^2\rangle/c_0^2\)</td><td>1</td><td><a href="#/p/5/5.2">5.2</a></td></tr>
<tr><td>\(\mathrm{sinc}\,x\)</td><td>\(\sin x/x\), the chord's boxcar filter in Fourier space</td><td>1</td><td><a href="#/p/4/4.7">4.7</a></td></tr>
<tr><td>\(N_{\mathrm{data}},\ N_{\mathrm{unknowns}}\)</td><td>number of data per window, number of coefficients at resolution \(\Delta\)</td><td>1</td><td><a href="#/p/6/6.1">6.1</a></td></tr>
</table></div>
</block>
</group>

<group title="Averaging and statistics">
<block id="sym-stats" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Symbol</th><th>Meaning</th><th>Unit</th><th>First in</th></tr>
<tr><td>\(\overline{q}\)</td><td>average of \(q\) over the window (time mean); not the expansion centre \(\bar{\mathbf x}\)</td><td>unit of \(q\)</td><td><a href="#/p/1/1.7">1.7</a>, <a href="#/p/5/5.1">5.1</a></td></tr>
<tr><td>\(T\)</td><td>window length (e.g. 30 min)</td><td>s</td><td><a href="#/p/1/1.4">1.4</a></td></tr>
<tr><td>\(t_0\)</td><td>window start time</td><td>s</td><td><a href="#/p/5/5.1">5.1</a></td></tr>
<tr><td>\(T_{\mathrm{int}}\)</td><td>integral time scale of turbulence, \(\int_0^\infty\rho\,\mathrm d\xi\) (about 10–40 s)</td><td>s</td><td><a href="#/p/1/1.4">1.4</a></td></tr>
<tr><td>\(\ell\)</td><td>integral length scale of turbulence (about 50 m); in (54) the same letter is the streamline arc length</td><td>m</td><td><a href="#/p/5/5.3">5.3</a></td></tr>
<tr><td>\(\rho(\xi)\)</td><td>normalized autocorrelation function of a signal at lag \(\xi\) (\(\rho(0)=1\)); not a density</td><td>1</td><td><a href="#/p/5/5.3">5.3</a></td></tr>
<tr><td>\(\xi\)</td><td>time lag \(t-t'\)</td><td>s</td><td><a href="#/p/5/5.3">5.3</a></td></tr>
<tr><td>\(\sigma^2,\ \sigma_u\)</td><td>variance of a signal; standard deviation of the turbulent wind (about 1 m/s)</td><td>unit², m/s</td><td><a href="#/p/5/5.3">5.3</a></td></tr>
<tr><td>\(c',\ u'_\parallel\)</td><td>turbulent fluctuations about the window mean (\(c-C\), \(u_\parallel-U_\parallel\)); not the acoustic \(\mathbf u'\)</td><td>m/s</td><td><a href="#/p/5/5.2">5.2</a></td></tr>
<tr><td>\(\operatorname{Cov}_{ij},\ \operatorname{Var}_{ij}\)</td><td>covariance and variance of two fields <i>along the chord</i> at one instant: \(\langle ab\rangle-\langle a\rangle\langle b\rangle\)</td><td>(m/s)²</td><td><a href="#/p/5/5.2">5.2</a></td></tr>
<tr><td>\(\operatorname{Var}(\overline x)\)</td><td>variance of a window mean (random error squared)</td><td>unit²</td><td><a href="#/p/5/5.3">5.3</a></td></tr>
<tr><td>\(\sigma_{\overline D}\)</td><td>random error of an averaged wind datum \(\overline D_{ij}\) (0.09 m/s in the example); written \(\sigma_D\) elsewhere</td><td>m/s</td><td><a href="#/p/5/5.3">5.3</a></td></tr>
<tr><td>\(K,\ d_k,\ \overline d\)</td><td>number of sub-windows; their means of one datum; mean of the \(d_k\)</td><td>1, unit of datum</td><td><a href="#/p/5/5.4">5.4</a></td></tr>
<tr><td>\(\sigma^2_{\overline d}\)</td><td>error bar (variance) of a datum from the scatter of its sub-window means</td><td>unit²</td><td><a href="#/p/5/5.4">5.4</a></td></tr>
<tr><td>\(O(M^3)\)</td><td>terms of order Mach number cubed or smaller (dropped)</td><td>1</td><td><a href="#/p/5/5.2">5.2</a></td></tr>
</table></div>
</block>
</group>

<group title="Linear inversion">
<block id="sym-inversion" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Symbol</th><th>Meaning</th><th>Unit</th><th>First in</th></tr>
<tr><td>\(\psi_k(\mathbf x)\)</td><td>scalar basis function number \(k\) (e.g. tensor B-spline at resolution \(\Delta\))</td><td>1</td><td><a href="#/p/7/7.1">7.1</a></td></tr>
<tr><td>\(\boldsymbol\Psi(\mathbf x)\)</td><td>vector potential of the wind, \(\mathbf U=\nabla\times\boldsymbol\Psi\); defined only up to a gradient</td><td>m²/s</td><td><a href="#/p/7/7.1">7.1</a></td></tr>
<tr><td>\(\mathbf a_k,\ b_k\)</td><td>coefficients (vector, scalar) of \(\psi_k\) in \(\boldsymbol\Psi\) and in \(\delta c\)</td><td>m²/s, m/s</td><td><a href="#/p/7/7.1">7.1</a></td></tr>
<tr><td>\(\chi\)</td><td>arbitrary scalar function: \(\boldsymbol\Psi\to\boldsymbol\Psi+\nabla\chi\) leaves \(\mathbf U\) unchanged (gauge freedom)</td><td>m³/s</td><td><a href="#/p/7/7.1">7.1</a></td></tr>
<tr><td>\(\hat{\mathbf A}_{\mathbf k}\)</td><td>Fourier amplitude of \(\boldsymbol\Psi\) at wave vector \(\mathbf k\); the constraint is \(\hat{\mathbf A}_{\mathbf k}\perp\mathbf k\). Here \(\mathbf k\) is a wave vector again</td><td>m²/s</td><td><a href="#/p/7/7.1">7.1</a></td></tr>
<tr><td>\(\mathbf d\)</td><td>data vector (all averaged \(D,S,\hat{\mathbf n}\)-components, \(1/|\mathbf p|\)); not the chord vector \(\mathbf d\) of (10)</td><td>mixed</td><td><a href="#/p/7/7.2">7.2</a></td></tr>
<tr><td>\(\mathbf m=(\mathbf a,\mathbf b)\)</td><td>model vector of all coefficients</td><td>mixed</td><td><a href="#/p/7/7.2">7.2</a></td></tr>
<tr><td>\(\mathbf G,\ G_{nk}\)</td><td>forward matrix; entry = datum \(n\)'s kernel \(\mathcal K_n\) applied to the field of coefficient \(k\) alone</td><td>mixed</td><td><a href="#/p/7/7.2">7.2</a></td></tr>
<tr><td>\(\mathcal K_n\)</td><td>linear functional (chord integral kernel) of datum \(n\): one of (24), (27)–(31); the quadratic crosswind term of (25) is moved to the data side (<a href="#/p/7/7.2">7.2</a>)</td><td>mixed</td><td><a href="#/p/7/7.2">7.2</a></td></tr>
<tr><td>\(\boldsymbol\phi_k\)</td><td>field produced by coefficient \(k\) alone (wind or sound speed); not the phases \(\phi_i,\varphi_{ij}\) or the potential \(\phi\)</td><td>m/s</td><td><a href="#/p/7/7.2">7.2</a></td></tr>
<tr><td>\(\boldsymbol\epsilon\)</td><td>data-noise vector (bold epsilon), \(\sim\mathcal N(\mathbf 0,\mathbf C_d)\); not \(\varepsilon_{ij}\) or the shift \(\varepsilon\)</td><td>as \(\mathbf d\)</td><td><a href="#/p/7/7.2">7.2</a></td></tr>
<tr><td>\(\mathcal N(\text{mean},\mathbf C)\)</td><td>Gaussian distribution with the given mean vector and covariance matrix \(\mathbf C\)</td><td>-</td><td><a href="#/p/7/7.2">7.2</a></td></tr>
<tr><td>\(\mathbf C_d\)</td><td>data covariance (diagonal; entries from (40))</td><td>unit²</td><td><a href="#/p/7/7.2">7.2</a></td></tr>
<tr><td>\(\mathbf C_m,\ \mathbf C_m^{-1}\)</td><td>prior covariance of the coefficients and its inverse \(\gamma\,\mathbf D_{\mathrm{rough}}\) (improper prior if \(\mathbf D_{\mathrm{rough}}\) is singular, <a href="#/p/7/7.3">7.3</a>)</td><td>unit²</td><td><a href="#/p/7/7.3">7.3</a></td></tr>
<tr><td>\(\gamma\)</td><td>prior (smoothness) weight; not the ratio of specific heats</td><td>mixed</td><td><a href="#/p/7/7.3">7.3</a></td></tr>
<tr><td>\(\mathbf D_{\mathrm{rough}}\)</td><td>roughness matrix (penalizes rough coefficient patterns, e.g. through second differences); not \(D_{ij}\) or \(\mathrm D/\mathrm Dt\)</td><td>-</td><td><a href="#/p/7/7.3">7.3</a></td></tr>
<tr><td>\(\hat{\mathbf m},\ \mathbf C_{\mathrm{post}}\)</td><td>posterior mean (the estimate) and posterior covariance \((\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf G+\mathbf C_m^{-1})^{-1}\)</td><td>-</td><td><a href="#/p/7/7.3">7.3</a></td></tr>
<tr><td>\(\operatorname{Var}\,U_m(\mathbf x)\)</td><td>pointwise variance of wind component \(m\) (error map); the \(\boldsymbol\phi_m(\mathbf x)\) in (46) is the vector mapping \(\mathbf m\) to \(U_m(\mathbf x)\), not a \(\boldsymbol\phi_k\)</td><td>m²/s²</td><td><a href="#/p/7/7.4">7.4</a></td></tr>
<tr><td>\(\mathbf R,\ \mathbb E\)</td><td>resolution matrix \(\mathbf C_{\mathrm{post}}\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf G\) (\(\mathbb E[\hat{\mathbf m}]=\mathbf R\mathbf m_{\mathrm{true}}\)); expectation. \(\mathbf R\) is not the gas constant</td><td>1</td><td><a href="#/p/7/7.4">7.4</a></td></tr>
<tr><td>\(\mathbf m_{\mathrm{true}}\)</td><td>true (unknown) coefficient vector</td><td>mixed</td><td><a href="#/p/7/7.4">7.4</a></td></tr>
</table></div>
</block>
</group>

<group title="Deformable fronts and streamlines">
<block id="sym-fronts" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Symbol</th><th>Meaning</th><th>Unit</th><th>First in</th></tr>
<tr><td>\(\kappa\)</td><td>curvature estimate of a bent ray, \(|\partial_e(c+U_\parallel)|/c_0\) (wave-normal curvature; the energy path also bends with vorticity, <a href="#/p/8/8.1">8.1</a>)</td><td>1/m</td><td><a href="#/p/8/8.1">8.1</a></td></tr>
<tr><td>\(s_{\mathrm{mid}}\)</td><td>mid-chord sag of the bent ray, \(L^2\kappa/8\); not the chord coordinate \(s\)</td><td>m</td><td><a href="#/p/8/8.1">8.1</a></td></tr>
<tr><td>\(M^2c_0\)</td><td>size of second-order terms in speed units, \(|\mathbf U|^2/c_0\)</td><td>m/s</td><td><a href="#/p/8/8.1">8.1</a></td></tr>
<tr><td>\(\mathbf U_i,\ c_i\)</td><td>wind and sound speed at emitter \(i\) (from (31)); the sphere in (49) uses them</td><td>m/s</td><td><a href="#/p/8/8.2">8.2</a></td></tr>
<tr><td>\(\beta_{ik}\)</td><td>coefficient of basis function \(\psi_k\) in the smooth deformation of pattern \(i\); not the ray tilt angle \(\beta\) of step 2.2</td><td>s</td><td><a href="#/p/8/8.2">8.2</a></td></tr>
<tr><td>\(T_i^{(1)}\)</td><td>first-order correction of the pattern, \(T_i-|\mathbf x-\mathbf x_i|/c_0\)</td><td>s</td><td><a href="#/p/4/4.1">4.1</a></td></tr>
<tr><td>\(r(\hat{\mathbf r},t)\)</td><td>radius of the front at time \(t\) in direction \(\hat{\mathbf r}\) (equation (50))</td><td>m</td><td><a href="#/p/8/8.3">8.3</a></td></tr>
<tr><td>\(J\)</td><td>objective function minimized in the front iteration</td><td>1</td><td><a href="#/p/8/8.5">8.5</a></td></tr>
<tr><td>\(\overline\tau_{ij},\ \overline{\mathbf p}_{ij}\)</td><td>window-averaged measured arrival time and slowness vector</td><td>s, s/m</td><td><a href="#/p/8/8.5">8.5</a></td></tr>
<tr><td>\(\sigma_\tau,\ \sigma_p\)</td><td>standard deviations of the time and the slowness data used as weights in (52); not \(\sigma_{\mathrm{group}}\) or \(\sigma_{|\mathbf p|}\)</td><td>s, s/m</td><td><a href="#/p/8/8.5">8.5</a></td></tr>
<tr><td>\(\mu\)</td><td>weight of the eikonal-alignment penalty (multiplied by about 3 each round); not a mean</td><td>1/m³</td><td><a href="#/p/8/8.5">8.5</a></td></tr>
<tr><td>\(\hat{\mathbf n}^{0}\)</td><td>current estimate of the front normal, held fixed in one linearization (53)</td><td>1</td><td><a href="#/p/8/8.6">8.6</a></td></tr>
<tr><td>\(\ell\) (in (54))</td><td>arc length along a streamline: \(\mathrm d\mathbf x/\mathrm d\ell=\mathbf U/|\mathbf U|\); not the turbulence length scale \(\ell\)</td><td>m</td><td><a href="#/p/9/9.2">9.2</a></td></tr>
</table></div>
</block>
</group>

<group title="Notation clashes">
<block id="sym-clashes" title="Same letter, different meaning" status="verified">
<p>The source document reuses letters. The rule of thumb: look at the <b>typeface</b> (bold = vector or matrix), the <b>decoration</b> (hat, bar, prime, brackets), the <b>indices</b> (\(ij\) = a pair, \(k\) = a basis function, \(m\) = a component) and the <b>unit</b>.</p>
<div class="tw"><table class="t">
<tr><th>Symbol</th><th>Meanings</th><th>How to tell them apart</th></tr>
<tr><td>\(M\), \(\mathbf M_{ij}\)</td><td>Mach number (\(M\approx0.03\), \(M^2\)); chord midpoint</td><td>Plain, no subscript, dimensionless, appears in orders of magnitude. The midpoint is bold with the pair indices \(ij\) and is a position in m.</td></tr>
<tr><td>\(S_{ij}\), \(\mathbf S\), \(\mathrm{SNR}\), \(s\)</td><td>reciprocal sum (m/s); strain-rate tensor (1/s); signal-to-noise ratio; chord coordinate</td><td>\(S_{ij}\) has the pair indices and is a speed. Bold \(\mathbf S\) is a \(3\times3\) matrix in <a href="#/p/8/8.3">8.3</a>. The ratio is always written SNR. Lower-case \(s\) is a length along the chord (and \(s_{\mathrm{mid}}\) the sag, \(s\) the entropy once in <a href="#/p/2/2.1">2.1</a>).</td></tr>
<tr><td>\(\varepsilon_{ij}\), \(\varepsilon\), \(\boldsymbol\epsilon\), \(\eta_{ij}\)</td><td>relative travel-time shortening (dimensionless); sideways shift of the receiver (m); noise vector; second-order travel-time term</td><td>\(\varepsilon_{ij}\) carries the pair indices. The shift appears only in <a href="#/p/4/4.3">4.3</a> as \(\mathbf x_j+\varepsilon\mathbf e\). The noise vector is bold and lives in \(\mathbf d=\mathbf G\mathbf m+\boldsymbol\epsilon\) (<a href="#/p/7/7.2">7.2</a>).</td></tr>
<tr><td>\(D_{ij}\), \(\frac{\mathrm D}{\mathrm Dt}\), \(\mathbf D_{\mathrm{rough}}\), \(\sigma_{\overline D}\)</td><td>reciprocal difference (m/s); material derivative; roughness matrix; error of the averaged \(D\)</td><td>Italic \(D\) with \(ij\): a wind speed. Upright \(\mathrm D\) over \(\mathrm Dt\): an operator. \(\mathbf D_{\mathrm{rough}}\) is bold with the subscript "rough". \(\sigma_{\overline D}\) (the PDF's \(\sigma_D\)) is a standard deviation.</td></tr>
<tr><td>\(T_i(\mathbf x)\), \(T\), \(T_{\mathrm{int}}\), \(\hat{\mathbf t}\), \(t\)</td><td>pattern of emitter \(i\) (s); window length (s); integral time scale (s); chord direction (unit vector); time</td><td>The pattern has the index \(i\) and a position argument. Plain \(T\) is the window length (<a href="#/p/1/1.7">1.7</a>, <a href="#/p/5/5.1">5.1</a>). \(T_{\mathrm{int}}\) has its own subscript and satisfies \(T_{\mathrm{int}}\ll T\). The chord direction has a hat and is dimensionless. Upright \(\mathsf T\) in \(\mathbf B^{\mathsf T}\) is the matrix transpose. Temperature is always \(\vartheta\), never \(T\).</td></tr>
<tr><td>\(c\), \(C\), \(\mathbf C_d,\mathbf C_m,\mathbf C_{\mathrm{post}}\)</td><td>instantaneous sound speed; window-mean sound speed; covariance matrices</td><td>Capital \(C\) is the time mean (unknown of the inversion). Lower-case \(c\) is instantaneous in Part 5; in the propagation formulas (Parts 2, 4, 8) it is the local sound speed, which after averaging stands for \(C\). The \(\mathbf C\) with subscripts \(d\), \(m\), post is bold and a matrix. Subscripts on \(c\) (\(c_0\), \(c_\perp\), \(c_i\)) are different speeds again: reference, crosswind-reduced, at emitter \(i\).</td></tr>
<tr><td>\(\ell\), \(l\)</td><td>turbulence integral length (m); streamline arc length; summation index (\(k_l\partial_mU_l\))</td><td>\(\ell\) in (39) is a length scale with \(\ell\ll L\). In (54) it is the integration variable \(\mathrm d\mathbf x/\mathrm d\ell\). The plain \(l\) in (9) is a dummy index summed over 1, 2, 3.</td></tr>
<tr><td>\(\mathbf d\), \(d_k\), \(\mathrm d\)</td><td>data vector; chord vector; sub-window means of a datum; differential</td><td>Bold \(\mathbf d\) is the data vector in Parts 7–8 but the chord vector \(\mathbf x_j-\mathbf x_i\) in (10) — the context decides (<a href="#/p/2/2.5">2.5</a> vs <a href="#/p/7/7.2">7.2</a>). \(d_k\) is a scalar with sub-window index. Upright \(\mathrm d\) is the differential.</td></tr>
<tr><td>\(\mathbf k\), \(k\), \(K\), \(\mathcal K_n\)</td><td>wave vector; index of a basis function or Fourier mode; number of sub-windows; kernel functional of datum \(n\)</td><td>Bold \(\mathbf k\) (rad/m) is the wave vector, \(|\mathbf k|=2\pi/\lambda\). Plain \(k\) in \(\psi_k,\mathbf a_k,b_k,\beta_{ik}\) is an integer index. Capital \(K\) counts sub-windows (<a href="#/p/5/5.4">5.4</a>). Script \(\mathcal K_n\) is an operator (<a href="#/p/7/7.2">7.2</a>).</td></tr>
<tr><td>\(m\), \(\mathbf m\), \(\mathbf b_m\), \(U_m\)</td><td>component or element index; model vector</td><td>Plain \(m\) as an index runs over components (\(\partial_m\), \(x_m\), \(U_m\)) or array elements (\(\mathbf b_m,\Delta t_m\)). The bold \(\mathbf m=(\mathbf a,\mathbf b)\) is the model vector. \(\mathbf M\) (capital) is the midpoint.</td></tr>
<tr><td>\(n\), \(N\), \(\hat{\mathbf n}\), \(\mathcal N\)</td><td>datum index in \(G_{nk}\); number of nodes; front normal; Gaussian distribution</td><td>Hat = normal; plain capital \(N\) = node count and its derivatives \(N_{\mathrm{path}}\), \(N_{\mathrm{data}}\); script \(\mathcal N\) = normal distribution.</td></tr>
<tr><td>\(b\), \(\mathbf b_m\), \(\mathbf B\), \(b_k\), \(B_{\mathrm{rms}}\)</td><td>element spacing; baseline vectors; baseline matrix; coefficient of \(\delta c\); RMS bandwidth</td><td>Scalar \(b\) in (19) is a length (m). \(b_k\) has an index \(k\) and carries the sound-speed coefficient (<a href="#/p/7/7.1">7.1</a>). \(B_{\mathrm{rms}}\) has the subscript and unit Hz. Bold capital \(\mathbf B\) is the \(3\times3\) matrix.</td></tr>
<tr><td>\(\gamma\), \(R\), \(\mathbf R\)</td><td>prior weight; ratio of specific heats; chord elevation angle (<a href="#/p/6/6.3">6.3</a>); gas constant; resolution matrix</td><td>\(\gamma\) in (45) multiplies \(\mathbf D_{\mathrm{rough}}\); in 6.3 it is an angle (rad). The thermodynamic \(\gamma R\vartheta\) appears only in the derivation of \(c\) (<a href="#/p/2/2.1">2.1</a>). Bold \(\mathbf R\) with \(\mathbf C_{\mathrm{post}}\) is the resolution matrix.</td></tr>
<tr><td>A1–A6, \(\mathbf A\), \(\hat{\mathbf A}_{\mathbf k}\)</td><td>assumptions; trace-free gradient matrix of the linear wind; Fourier amplitude of \(\boldsymbol\Psi\)</td><td>The assumptions are written A1–A6 (upright, with a number). Bold \(\mathbf A\) is a matrix (<a href="#/p/4/4.6">4.6</a>); \(\hat{\mathbf A}_{\mathbf k}\) has a hat and a wave-vector subscript.</td></tr>
<tr><td>\(\phi\), \(\phi_i(\mathbf x,t)\), \(\varphi_{ij}(\omega)\), \(\boldsymbol\phi_k\)</td><td>wind potential; field phase of the wave; spectral phase of the band; field of one coefficient</td><td>Four different Greek \(\phi\)'s. Plain \(\phi\) is a scalar potential (<a href="#/p/6/6.2">6.2</a>); \(\phi_i(\mathbf x,t)\) is a phase in radians (<a href="#/p/2/2.3">2.3</a>); \(\varphi_{ij}(\omega)\) is a function of frequency (<a href="#/p/3/3.2">3.2</a>); bold \(\boldsymbol\phi_k\) is a field in the system matrix (<a href="#/p/7/7.2">7.2</a>).</td></tr>
<tr><td>\(\theta\), \(\vartheta\), \(\alpha\), \(\beta\), \(\beta_{ik}\)</td><td>angle wind–chord (and, in the derivations of 2.2 and 2.4, the phase \(\mathbf k\cdot\mathbf x-\omega t\)); air temperature; front-tilt angle; ray-tilt angle (elevation angle in 4.5); deformation coefficients</td><td>Curly \(\vartheta\) is always temperature in kelvin. \(\theta\) is the wind angle in (14). \(\alpha\) is between \(\hat{\mathbf n}\) and \(\hat{\mathbf t}\); \(\beta\) (2.2, 3.3) is between ray and normal, in <a href="#/p/4/4.5">4.5</a> the common elevation of the arrivals. \(\beta_{ik}\) has two indices and is a pattern coefficient (<a href="#/p/8/8.2">8.2</a>).</td></tr>
<tr><td>\(\mathbf u\), \(\mathbf u'\), \(u'_\parallel\), \(c'\)</td><td>instantaneous wind; acoustic particle velocity; turbulent fluctuation</td><td>Primes mean "acoustic" in Parts 2–3 (\(p',\rho',\mathbf u'\); amplitudes of order \(10^{-3}\ \mathrm{m/s}\)) and "turbulent" in Part 5 (\(c',u'_\parallel\); up to order 1 m/s). Part 5 never uses the acoustic ones.</td></tr>
<tr><td>\(\mathbf U\), \(U_\parallel\), \(U_\perp\), \(\mathbf U_i\), \(\mathbf U_0\), \(U_m\)</td><td>mean wind vector; its chord components; wind at emitter \(i\); wind at the expansion centre; component \(m\)</td><td>The subscript tells the position or component: \(\parallel,\perp\) relative to the chord, \(i\) a node, \(0\) the centre of the linear field, \(m\) a coordinate index. \(U_\perp\) is a magnitude (\(\ge0\)).</td></tr>
<tr><td>\(p'\), \(\mathbf p_{ij}\), \(p_0\)</td><td>acoustic pressure; slowness vector</td><td>Pressure always has a prime or the subscript 0. The slowness vector is bold with two indices and measured in s/m.</td></tr>
<tr><td>\(\rho\), \(\rho(\xi)\), \(\rho_0\), \(\rho'\)</td><td>density; autocorrelation function</td><td>The autocorrelation has the lag argument \(\xi\) (Part 5, <a href="#/r/toolbox/autocorrelation">toolbox</a>); densities carry \(0\) or a prime.</td></tr>
<tr><td>\(i\), \(\mathrm e\), \(e^{\,\cdot}\)</td><td>imaginary unit and node index; Euler's number; transverse unit vector \(\mathbf e\)</td><td>The imaginary unit sits inside exponentials (\(e^{\,i\mathbf k\cdot\mathbf x}\)); the node index is a subscript (\(T_i\)). A plain \(e\) carrying an exponent is Euler's number; bold \(\mathbf e\) is the unit vector across the chord.</td></tr>
<tr><td>\(\overline{q}\), \(\langle q\rangle_{ij}\), \(\bar{\mathbf x}\)</td><td>window (time) average; chord (space) average; centre of the linear field</td><td>An overline over a field = time average over \(T\) (<a href="#/eq/35">(35)</a>). Angle brackets with \(ij\) = space average along the chord (<a href="#/p/1/1.7">1.7</a>). The first-order kernels commute with the time average (<a href="#/p/5/5.1">5.1</a>). A bar over bold \(\mathbf x\) is a position, not an average.</td></tr>
<tr><td>\(\Delta\), \(\Delta t_m\), \(\Delta\mathbf t\)</td><td>resolution length; time differences between array elements</td><td>\(\Delta\) alone is a length (m) and appears with \(V\) in \(V/\Delta^3\). \(\Delta t_m\) is a time (s) with an element index.</td></tr>
<tr><td>\(\sigma\) (many)</td><td>standard deviations of different things</td><td>Read the subscript: \(\sigma_u\) turbulent wind; \(\sigma_{\overline D}\) averaged wind datum; \(\sigma_{\mathrm{group}},\sigma_{\mathrm{phase}}\) timing of the pulse; \(\sigma_{\Delta t}\) array time difference; \(\sigma_{\hat{\mathbf n}}\) direction; \(\sigma_\tau,\sigma_p\) weights in (52).</td></tr>
<tr><td>\(\mu\)</td><td>penalty weight of (52)</td><td>The only meaning in this text; it is not a mean or a viscosity.</td></tr>
<tr><td>\(\partial_e\), \(\partial_m\), \(\partial_t\)</td><td>transverse derivative; derivative with respect to \(x_m\); time derivative</td><td>Index \(e\) is the unit vector across the chord and acts at fixed \(\hat{\mathbf t}\); \(m\) is a coordinate index; \(t\) is time.</td></tr>
</table></div>
</block>
</group>

</ref>`);
MFAT.addRef(String.raw`
<ref id="equations" title="Equation index" icon="#">
<lead>All 54 numbered equations of the source document: what each says in words, the step that derives it, and its status. <b>Types:</b> <i>definition</i> introduces a quantity or a model; <i>exact</i> holds without approximation (within the stated physics, A1 where noted); <i>first-order</i> is linearized in the Mach number or in the perturbation (<a href="#/r/assumptions/a2">A2</a>); <i>statistical</i> concerns averages, noise and error; <i>algorithm</i> is a procedure or objective. Click a number to jump to the equation in its step.</lead>

<group title="Part 2 · Sound in a moving medium (1)–(14)">
<block id="eq-part2" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Eq.</th><th>Meaning in words</th><th>Owning step</th><th>Type</th></tr>
<tr><td><a href="#/eq/1">(1)</a></td><td>Linearized mass, momentum and adiabatic law for a small disturbance in air drifting with the wind; definition of \(\mathrm D/\mathrm Dt\)</td><td><a href="#/p/2/2.1">2.1</a></td><td>first-order (in the perturbation)</td></tr>
<tr><td><a href="#/eq/2">(2)</a></td><td>Convected wave equation: the ordinary wave equation seen from the drifting air</td><td><a href="#/p/2/2.1">2.1</a></td><td>exact (uniform wind and \(c\))</td></tr>
<tr><td><a href="#/eq/3">(3)</a></td><td>Plane-wave rules: \(\partial_t\to-i\omega\), \(\nabla\to i\mathbf k\), \(\mathrm D/\mathrm Dt\to-i(\omega-\mathbf U\cdot\mathbf k)\)</td><td><a href="#/p/2/2.2">2.2</a></td><td>definition</td></tr>
<tr><td><a href="#/eq/4">(4)</a></td><td>Dispersion relation \(\omega=c|\mathbf k|+\mathbf U\cdot\mathbf k\): sound moves at \(c\) relative to the air, plus Doppler shift</td><td><a href="#/p/2/2.2">2.2</a></td><td>exact</td></tr>
<tr><td><a href="#/eq/5">(5)</a></td><td>Phase velocity \(c+\mathbf U\cdot\hat{\mathbf n}\) of the front; ray (group) velocity \(c\hat{\mathbf n}+\mathbf U\) of the energy</td><td><a href="#/p/2/2.2">2.2</a></td><td>exact</td></tr>
<tr><td><a href="#/eq/6">(6)</a></td><td>Phase from an arrival-time pattern; wave vector \(\mathbf k=\omega\nabla T_i\)</td><td><a href="#/p/2/2.3">2.3</a></td><td>definition (ansatz of geometric acoustics, A1)</td></tr>
<tr><td><a href="#/eq/7">(7)</a></td><td>Eikonal equation \(c|\nabla T_i|+\mathbf U\cdot\nabla T_i=1\): linear in \(c\) and \(\mathbf U\) for given patterns</td><td><a href="#/p/2/2.3">2.3</a></td><td>exact (leading order in \(\lambda/\Delta\))</td></tr>
<tr><td><a href="#/eq/8">(8)</a></td><td>Local slowness magnitude \(|\nabla T_i|=1/(c+\mathbf U\cdot\hat{\mathbf n})\)</td><td><a href="#/p/2/2.3">2.3</a></td><td>exact</td></tr>
<tr><td><a href="#/eq/9">(9)</a></td><td>Ray equations: Hamilton's equations for \(\omega(\mathbf k,\mathbf x)\); \(\omega\) constant in a steady medium</td><td><a href="#/p/2/2.4">2.4</a></td><td>exact</td></tr>
<tr><td><a href="#/eq/10">(10)</a></td><td>Receiver lies on the sphere that grows at \(c\) around the drifting centre \(\mathbf x_i+\mathbf Ut\)</td><td><a href="#/p/2/2.5">2.5</a></td><td>exact (uniform fields)</td></tr>
<tr><td><a href="#/eq/11">(11)</a></td><td>Quadratic in the travel time \(\tau\) after expanding the square with \(U_\parallel,U_\perp\)</td><td><a href="#/p/2/2.5">2.5</a></td><td>exact</td></tr>
<tr><td><a href="#/eq/12">(12)</a></td><td>Exact travel time \(\tau=L/(U_\parallel+c_\perp)\), \(c_\perp=\sqrt{c^2-U_\perp^2}\)</td><td><a href="#/p/2/2.5">2.5</a></td><td>exact</td></tr>
<tr><td><a href="#/eq/13">(13)</a></td><td>Reciprocal pair separates \(U_\parallel\) (difference of \(1/\tau\)) from \(c\) (sum, with \(U_\perp^2\))</td><td><a href="#/p/2/2.6">2.6</a></td><td>exact</td></tr>
<tr><td><a href="#/eq/14">(14)</a></td><td>Front tilt \(\sin\alpha=U_\perp/c\) from the law of sines</td><td><a href="#/p/2/2.7">2.7</a></td><td>exact</td></tr>
</table></div>
</block>
</group>

<group title="Part 3 · Measurement model (15)–(20)">
<block id="eq-part3" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Eq.</th><th>Meaning in words</th><th>Owning step</th><th>Type</th></tr>
<tr><td><a href="#/eq/15">(15)</a></td><td>What a pair delivers: arrival time \(T_i(\mathbf x_j)\), slowness vector \(\nabla T_i(\mathbf x_j)\), its direction \(\hat{\mathbf n}_{ij}\)</td><td><a href="#/p/3/3.1">3.1</a></td><td>definition</td></tr>
<tr><td><a href="#/eq/16">(16)</a></td><td>Received phase is linear in \(\omega\); its slope is minus the arrival time (non-dispersive air)</td><td><a href="#/p/3/3.2">3.2</a></td><td>exact</td></tr>
<tr><td><a href="#/eq/17">(17)</a></td><td>Precision of group delay and carrier phase; condition \(B_{\mathrm{rms}}\sqrt{\mathrm{SNR}}\gtrsim f_i\) to resolve the period ambiguity</td><td><a href="#/p/3/3.2">3.2</a></td><td>statistical</td></tr>
<tr><td><a href="#/eq/18">(18)</a></td><td>Three baselines and \(\Delta t_m\approx\mathbf p\cdot\mathbf b_m\) give the slowness vector \(\mathbf p=\mathbf B^{-1}\Delta\mathbf t\)</td><td><a href="#/p/3/3.3">3.3</a></td><td>first-order (\(T_i\) linear over the baseline)</td></tr>
<tr><td><a href="#/eq/19">(19)</a></td><td>Direction and relative-magnitude error \(\approx c\,\sigma_{\Delta t}/b\)</td><td><a href="#/p/3/3.3">3.3</a></td><td>statistical</td></tr>
<tr><td><a href="#/eq/20">(20)</a></td><td>Counts per shot: \(N_{\mathrm{path}}=3N(N-1)\), \(N_{\mathrm{local}}=N(N-1)\)</td><td><a href="#/p/3/3.4">3.4</a></td><td>definition</td></tr>
</table></div>
</block>
</group>

<group title="Part 4 · Linearized forward model (21)–(34)">
<block id="eq-part4" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Eq.</th><th>Meaning in words</th><th>Owning step</th><th>Type</th></tr>
<tr><td><a href="#/eq/21">(21)</a></td><td>Pattern = still-air part \(|\mathbf x-\mathbf x_i|/c_0\) (spherical fronts) plus first-order correction; expansion of \(|\nabla T_i|\)</td><td><a href="#/p/4/4.1">4.1</a></td><td>first-order</td></tr>
<tr><td><a href="#/eq/22">(22)</a></td><td>Eikonal equation linearized: \(\hat{\mathbf t}\cdot\nabla T_i^{(1)}=-(\delta c+\mathbf U\cdot\hat{\mathbf t})/c_0^2\)</td><td><a href="#/p/4/4.1">4.1</a></td><td>first-order</td></tr>
<tr><td><a href="#/eq/23">(23)</a></td><td>Travel time = still-air time minus the chord integral of \(\delta c+\mathbf U\cdot\hat{\mathbf t}\); defines \(\varepsilon_{ij}\)</td><td><a href="#/p/4/4.1">4.1</a></td><td>first-order</td></tr>
<tr><td><a href="#/eq/24">(24)</a></td><td>Reciprocal difference \(D_{ij}\) gives the chord-mean along-chord wind; sum \(S_{ij}\) the chord-mean sound speed</td><td><a href="#/p/4/4.2">4.2</a></td><td>first-order</td></tr>
<tr><td><a href="#/eq/25">(25)</a></td><td>Second-order crosswind correction \(-\langle U_\perp^2\rangle/2c_0\) in \(S_{ij}\) (up to 0.1 m/s)</td><td><a href="#/p/4/4.2">4.2</a></td><td>first-order (plus one kept \(O(M^2)\) term)</td></tr>
<tr><td><a href="#/eq/26">(26)</a></td><td>Shift the receiver sideways: derivative of the correction across the chord gives \(\hat{\mathbf n}\cdot\mathbf e=c_0\,\mathbf e\cdot\nabla T_i^{(1)}\)</td><td><a href="#/p/4/4.3">4.3</a></td><td>first-order</td></tr>
<tr><td><a href="#/eq/27">(27)</a></td><td>Direction kernel: chord-mean crosswind plus receiver-weighted transverse gradients of \(\delta c+U_\parallel\)</td><td><a href="#/p/4/4.3">4.3</a></td><td>first-order</td></tr>
<tr><td><a href="#/eq/28">(28)</a></td><td>Reverse-direction kernel: weight \(1-s/L\), opposite sign of \(U_\parallel\)</td><td><a href="#/p/4/4.4">4.4</a></td><td>first-order</td></tr>
<tr><td><a href="#/eq/29">(29)</a></td><td>Sum of both directions: crosswind plus \(\tfrac12\int\partial_e\delta c\) plus a centred shear term</td><td><a href="#/p/4/4.4">4.4</a></td><td>first-order</td></tr>
<tr><td><a href="#/eq/30">(30)</a></td><td>Difference of both directions: total shear \(\int\partial_eU_\parallel\) plus a centred \(\partial_e\delta c\) term</td><td><a href="#/p/4/4.4">4.4</a></td><td>first-order</td></tr>
<tr><td><a href="#/eq/31">(31)</a></td><td>Node equations \(c+\mathbf U\cdot\hat{\mathbf n}_{ij}=1/|\mathbf p_{ij}|\), stacked over arrivals: a virtual sonic anemometer at each receiver. The PDF's "four non-coplanar directions" is not sufficient; the matrix needs rank 4 (see <a href="#/p/4/4.5">4.5</a>)</td><td><a href="#/p/4/4.5">4.5</a></td><td>exact</td></tr>
<tr><td><a href="#/eq/32">(32)</a></td><td>Linear fields (trace-free \(\mathbf A\)): chord average equals midpoint value; \(\partial_eU_\parallel=\hat{\mathbf t}^{\mathsf T}\mathbf A\mathbf e\); antisymmetric weight integrates to 0</td><td><a href="#/p/4/4.6">4.6</a></td><td>definition (model class)</td></tr>
<tr><td><a href="#/eq/33">(33)</a></td><td>Closed-form kernels for linear fields: each reciprocal pair = anemometer at the midpoint plus two shear components; crosswind confounded with \(\mathbf g\)</td><td><a href="#/p/4/4.6">4.6</a></td><td>first-order (exact for linear fields at this order)</td></tr>
<tr><td><a href="#/eq/34">(34)</a></td><td>Chord average of a Fourier mode: phase at the midpoint times \(\operatorname{sinc}(L\,\mathbf k\cdot\hat{\mathbf t}/2)\)</td><td><a href="#/p/4/4.7">4.7</a></td><td>exact</td></tr>
</table></div>
</block>
</group>

<group title="Part 5 · Time averaging (35)–(40)">
<block id="eq-part5" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Eq.</th><th>Meaning in words</th><th>Owning step</th><th>Type</th></tr>
<tr><td><a href="#/eq/35">(35)</a></td><td>Window means \(\mathbf U\), \(C\): time averages of \(\mathbf u\), \(c\) over \([t_0,t_0+T]\)</td><td><a href="#/p/5/5.1">5.1</a></td><td>definition</td></tr>
<tr><td><a href="#/eq/36">(36)</a></td><td>Inverse travel time of one shot to second order: extra terms \(\varepsilon^2-\eta\) with \(w_{ij}=\delta c\pm u_\parallel\). It omits the crosswind term \(-\langle u_\perp^2\rangle/2c_0^2\), which (37) contains (see 5.2)</td><td><a href="#/p/5/5.2">5.2</a></td><td>second-order expansion (one shot)</td></tr>
<tr><td><a href="#/eq/37">(37)</a></td><td>Window-averaged \(D\) and \(S\): the mean plus covariance and variance biases of turbulence (pure wind terms cancel in \(D\))</td><td><a href="#/p/5/5.2">5.2</a></td><td>statistical</td></tr>
<tr><td><a href="#/eq/38">(38)</a></td><td>Variance of a time mean \(\approx\sigma^2\,2T_{\mathrm{int}}/T\), with \(T_{\mathrm{int}}\) the integral of the autocorrelation</td><td><a href="#/p/5/5.3">5.3</a></td><td>statistical</td></tr>
<tr><td><a href="#/eq/39">(39)</a></td><td>Random error of an averaged wind datum: chord factor \(\sqrt{2\ell/L}\) times time factor \(\sqrt{2T_{\mathrm{int}}/T}\); example 0.09 m/s</td><td><a href="#/p/5/5.3">5.3</a></td><td>statistical</td></tr>
<tr><td><a href="#/eq/40">(40)</a></td><td>Error bar of a datum from the scatter of \(K\) sub-window means: \(\sum(d_k-\overline d)^2/(K(K-1))\)</td><td><a href="#/p/5/5.4">5.4</a></td><td>statistical</td></tr>
</table></div>
</block>
</group>

<group title="Parts 6–7 · Identifiability and linear inversion (41)–(47)">
<block id="eq-part67" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Eq.</th><th>Meaning in words</th><th>Owning step</th><th>Type</th></tr>
<tr><td><a href="#/eq/41">(41)</a></td><td>Counting: data \(4N(N-1)\) against unknowns \(3V/\Delta^3\), with margin factor 2–3; example \(N=20\) gives \(\Delta\approx70\) m (from the 1140 path data alone)</td><td><a href="#/p/6/6.1">6.1</a></td><td>definition (rule of thumb)</td></tr>
<tr><td><a href="#/eq/42">(42)</a></td><td>For a gradient wind \(\mathbf U=\nabla\phi\), \(D_{ij}\) depends only on the end values of \(\phi\): blind to the field between the nodes</td><td><a href="#/p/6/6.2">6.2</a></td><td>exact</td></tr>
<tr><td><a href="#/eq/43">(43)</a></td><td>Wind as curl of a vector potential (divergence-free by construction); \(\delta c\) in the same basis</td><td><a href="#/p/7/7.1">7.1</a></td><td>definition</td></tr>
<tr><td><a href="#/eq/44">(44)</a></td><td>Linear model \(\mathbf d=\mathbf G\mathbf m+\boldsymbol\epsilon\) with \(G_{nk}=\mathcal K_n[\boldsymbol\phi_k]\) and Gaussian noise</td><td><a href="#/p/7/7.2">7.2</a></td><td>definition (statistical model)</td></tr>
<tr><td><a href="#/eq/45">(45)</a></td><td>Gaussian prior with smoothness weight; posterior mean and covariance (Tikhonov solution)</td><td><a href="#/p/7/7.3">7.3</a></td><td>statistical</td></tr>
<tr><td><a href="#/eq/46">(46)</a></td><td>Pointwise variance map from \(\mathbf C_{\mathrm{post}}\); resolution matrix \(\mathbf R\) with \(\mathbb E[\hat{\mathbf m}]=\mathbf R\mathbf m_{\mathrm{true}}\)</td><td><a href="#/p/7/7.4">7.4</a></td><td>statistical</td></tr>
<tr><td><a href="#/eq/47">(47)</a></td><td>Linear-field fit has 15 parameters: \(3+8+1+3\)</td><td><a href="#/p/7/7.5">7.5</a></td><td>definition</td></tr>
</table></div>
</block>
</group>

<group title="Parts 8–9 · Deformable fronts, algorithm (48)–(54)">
<block id="eq-part89" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Eq.</th><th>Meaning in words</th><th>Owning step</th><th>Type</th></tr>
<tr><td><a href="#/eq/48">(48)</a></td><td>When straight chords fail: curvature \(\kappa\), mid-chord sag \(s_{\mathrm{mid}}=L^2\kappa/8\ll\Delta\), second-order size \(M^2c_0\approx0.3\) m/s</td><td><a href="#/p/8/8.1">8.1</a></td><td>first-order (criterion)</td></tr>
<tr><td><a href="#/eq/49">(49)</a></td><td>Pattern = exact drifting sphere with emitter values plus a smooth deformation \(\sum_k\beta_{ik}\psi_k\)</td><td><a href="#/p/8/8.2">8.2</a></td><td>definition</td></tr>
<tr><td><a href="#/eq/50">(50)</a></td><td>Front radius to second order in \(t\): drift, sound-speed gradient (acceleration) and strain (ellipsoid)</td><td><a href="#/p/8/8.3">8.3</a></td><td>first-order (Taylor in \(r\), \(O(r^3)\) dropped)</td></tr>
<tr><td><a href="#/eq/51">(51)</a></td><td>Alignment: for fixed patterns the eikonal gives one linear equation per emitter at each point; residual measures disagreement. The "four non-coplanar normals" condition is again too weak (rank 4 needed, see <a href="#/p/8/8.4">8.4</a>)</td><td><a href="#/p/8/8.4">8.4</a></td><td>exact (given the patterns)</td></tr>
<tr><td><a href="#/eq/52">(52)</a></td><td>Objective \(J\): data misfit in \(\tau\) and \(\mathbf p\), plus eikonal penalty (weight \(\mu\)), plus prior</td><td><a href="#/p/8/8.5">8.5</a></td><td>algorithm</td></tr>
<tr><td><a href="#/eq/53">(53)</a></td><td>Linearization \(|\nabla T|\approx\hat{\mathbf n}^0\cdot\nabla T\): the eikonal becomes \((c\hat{\mathbf n}^0+\mathbf U)\cdot\nabla T=1\), unit growth along the ray</td><td><a href="#/p/8/8.6">8.6</a></td><td>algorithm (first-order about \(\hat{\mathbf n}^0\))</td></tr>
<tr><td><a href="#/eq/54">(54)</a></td><td>Streamlines: integral curves \(\mathrm d\mathbf x/\mathrm d\ell=\mathbf U/|\mathbf U|\) of the mean wind</td><td><a href="#/p/9/9.2">9.2</a></td><td>definition</td></tr>
</table></div>
</block>
</group>

</ref>`);
MFAT.addRef(String.raw`
<ref id="assumptions" title="Assumptions A1–A6" icon="A">
<lead>Six validity conditions (section 1.1 of the source document). Each entry gives the statement, what it means physically, the numbers that make it plausible, what breaks when it fails, and where the scheme relaxes it. Parts of the maths are exact without them; the entries say which.</lead>

<entry id="a1" status="verified" title="A1 · Geometric acoustics" usedin="1.2 2.3 2.4 3.3 4.1 4.3 4.7 6.3 8.1">
<oneline>\[\lambda\ll\Delta,\qquad r_F=\tfrac12\sqrt{\lambda L}\ll\Delta\]</oneline>
<explain>
<p><b>Meaning.</b> The sound field varies slowly over one wavelength, so each emitter's wave is described by a local arrival time and a ray instead of by a full wave field. This gives the eikonal equation <a href="#/eq/7">(7)</a> and justifies treating a travel time as a <i>line integral along the chord</i> (<a href="#/eq/23">(23)</a>). The Fresnel radius \(r_F\) is the half-width of the zone around the chord that still influences the travel time.</p>
<p><b>Numbers.</b> \(f=2\ \mathrm{kHz}\), \(c_0=340\ \mathrm{m/s}\) give \(\lambda=0.17\ \mathrm m\); for \(L=300\ \mathrm m\), \(r_F=\tfrac12\sqrt{0.17\times300}=3.6\ \mathrm m\). Against \(\Delta\approx70\ \mathrm m\): \(\lambda/\Delta\approx2\times10^{-3}\), \(r_F/\Delta\approx0.05\).</p>
<p><b>Where it is relaxed.</b> Not at all in the source: structure smaller than \(r_F\) is declared unresolvable (<a href="#/p/6/6.3">6.3</a>). Replacing chords by finite-frequency (Fresnel-zone) kernels would be the remedy.</p>
</explain>
<watch><b>If violated</b> (eddies or obstacles of size \(\lesssim r_F\)): sound scatters and diffracts instead of refracting. Travel times and directions then depend on the field off the chord, the line-integral kernels (23), (27) and the sinc filter (34) are biased, and the eikonal equation (7) no longer describes the arrival time.</watch>
</entry>

<entry id="a2" status="verified" title="A2 · Low Mach number" usedin="1.3 4.1 4.2 4.3 4.4 5.2 8.1 8.3">
<oneline>\[M=\frac{|\mathbf u|}{c}\approx0.03,\qquad M^2\approx10^{-3}\]</oneline>
<explain>
<p><b>Meaning.</b> The wind is small against the sound speed, so the eikonal equation can be expanded to first order in \(\delta c/c_0\) and \(\mathbf U/c_0\). Every datum then becomes a <i>linear</i> functional of the fields with a kernel along the straight chord (Part 4), and the inversion is linear least squares (Part 7). The exact results (12)–(14) (any uniform fields with \(|\mathbf U|\lt c\)) and the nodal equation (31) (pointwise, any fields) do not need A2.</p>
<p><b>Numbers.</b> \(|\mathbf U|=10\ \mathrm{m/s}\), \(c_0=340\ \mathrm{m/s}\): \(M=0.029\), \(M^2=8.7\times10^{-4}\). In speed units the second-order scale is \(M^2c_0=|\mathbf U|^2/c_0\approx0.3\ \mathrm{m/s}\) (<a href="#/eq/48">(48)</a>); the one second-order term that matters for sound speed, \(U_\perp^2/2c_0\approx0.09\ \mathrm{m/s}\) for \(U_\perp=8\ \mathrm{m/s}\), is kept in <a href="#/eq/25">(25)</a>.</p>
<p><b>Where it is relaxed.</b> Part 8: criteria in <a href="#/p/8/8.1">8.1</a>, then the nonlinear front iteration (<a href="#/p/8/8.2">8.2</a>–<a href="#/p/8/8.6">8.6</a>) replaces the linear kernels by the full eikonal equation. In the wind combination \(D_{ij}\) the pure-wind second-order terms cancel by symmetry; only a covariance term of about \(10^{-4}\ \mathrm{m/s}\) and a small bending cross term (\(\lesssim0.01\ \mathrm{m/s}\)) survive (<a href="#/p/5/5.2">5.2</a>, <a href="#/p/8/8.1">8.1</a>).</p>
</explain>
<watch><b>If violated</b> (strong wind, \(M\gtrsim0.1\) gives \(M^2c_0\approx3\ \mathrm{m/s}\)): direction data and the sound-speed combination are biased by second-order terms, and straight-chord kernels are wrong by more than the target accuracy of 0.1 m/s. The linear stages (<a href="#/p/7/7.5">7.5</a>) then give only a starting field for the nonlinear refinement.</watch>
</entry>

<entry id="a3" status="verified" title="A3 · Quasi-frozen transit" usedin="1.4 2.4 2.6 3.2 5.1 5.2">
<oneline>\[\frac{L}{c}\approx1\ \mathrm s\ \ll\ T_{\mathrm{int}}\approx10\text{–}40\ \mathrm s\]</oneline>
<explain>
<p><b>Meaning.</b> The air barely changes while a pulse crosses the network, so each shot probes one <i>instantaneous steady</i> field. This is what allows the steady eikonal equation (7) for a single shot, the conservation of frequency along a ray (<a href="#/eq/9">(9)</a>), and the reciprocity argument of (13): both directions of a pair are sent at the same time on different frequency bands and see the same field.</p>
<p><b>Numbers.</b> \(L/c_0=300/340=0.88\ \mathrm s\). Against \(T_{\mathrm{int}}=10\)–\(40\ \mathrm s\) the ratio is \(0.02\)–\(0.09\): "much shorter" is a factor of about 11 to 45, not 1000, so the assumption is comfortable but not extreme.</p>
<p><b>Where it is relaxed.</b> Not in the source. Turbulence-induced unsteadiness is accepted as a small line broadening (about \(10^{-4}\) of the frequency, 0.2 Hz at 2 kHz; <a href="#/p/2/2.4">2.4</a>).</p>
</explain>
<watch><b>If violated</b> (longer chords, faster turbulence, i.e. shorter \(T_{\mathrm{int}}\), or non-simultaneous shots): the two directions of a pair no longer see the same field, so the reciprocal pair of (13) mixes sound-speed and wind variations in time into \(D_{ij}\); frequency is not conserved along the ray, and the bands of different emitters can overlap. Shots would need a time-dependent forward model.</watch>
</entry>

<entry id="a4" status="verified" title="A4 · Stationary window" usedin="1.4 5.1 5.3 5.4 6.1">
<oneline>\[T\gg T_{\mathrm{int}},\qquad \text{statistics constant over }T\]</oneline>
<explain>
<p><b>Meaning.</b> The window is long against the turbulence integral time scale, so the time mean converges (random error \(\propto\sqrt{2T_{\mathrm{int}}/T}\), <a href="#/eq/38">(38)</a>) and is the same for any window start. It is also short against trends of the mean flow itself (diurnal, synoptic), so "the mean field" is defined. The two conditions bracket the window: \(T_{\mathrm{int}}\ll T\ll\) time of trends.</p>
<p><b>Numbers.</b> \(T=30\ \mathrm{min}=1800\ \mathrm s\), \(T_{\mathrm{int}}=20\ \mathrm s\): \(T/T_{\mathrm{int}}=90\), about 45 independent samples, error factor \(\sqrt{2T_{\mathrm{int}}/T}=0.15\).</p>
<p><b>Where it is relaxed.</b> Checked, not relaxed: the sub-window scatter (40) gives the error bar, and a trend across sub-windows larger than that scatter flags non-stationarity (<a href="#/p/5/5.4">5.4</a>). The remedy is a shorter or shifted window. Combining node configurations within one window (<a href="#/p/6/6.1">6.1</a>) needs A4 as well.</p>
</explain>
<watch><b>If violated:</b> with \(T\sim T_{\mathrm{int}}\) the time mean keeps nearly the full turbulent scatter \(\sigma_u\); with a drifting mean flow the average mixes different states, the data of different configurations are not consistent, and (38)–(40) underestimate the error.</watch>
</entry>

<entry id="a5" status="verified" title="A5 · Ideal nodes" usedin="1.5 3.2 3.3 4.5 5.1 8.6">
<oneline>Exact positions and clocks, undisturbed flow, one arrival per pair (free field).</oneline>
<explain>
<p><b>Meaning.</b> Every datum is interpreted as if \(\mathbf x_i\), \(\mathbf x_j\) and the emission time were known exactly, the nodes did not disturb the wind they measure, and the arrival of a pulse is a single clean event (no echoes from ground or buildings).</p>
<p><b>Numbers (recomputed here, not in the source).</b> Clock offset \(\delta\) between emitter and receiver enters the reciprocal difference as \(\delta D=c_0^2\,\delta/L\approx385\,\delta\ \mathrm{m/s}\) per second, so \(0.1\ \mathrm{m/s}\) corresponds to \(\delta\approx0.26\ \mathrm{ms}\) (about half the 0.5 ms period at 2 kHz). A chord-length error \(\delta L\) changes \(S_{ij}\) by \(c_0\,\delta L/L\): \(\delta L=0.1\ \mathrm m\) already gives \(0.11\ \mathrm{m/s}\) (and \(D_{ij}\) by only \(D\,\delta L/L\approx3\times10^{-3}\ \mathrm{m/s}\) for \(D=10\ \mathrm{m/s}\)). Node positions must therefore be known to about 0.1 m, clocks to sub-millisecond.</p>
<p><b>Where it is relaxed.</b> Not in the source. Node positions, clock offsets and rotor effects of drones are the first items of the open-questions page (<a href="#/r/open">open questions</a>); a natural extension adds them as nuisance unknowns to \(\mathbf m\) in (44).</p>
</explain>
<watch><b>If violated:</b> position and clock errors are systematic and do not average out over the window; sound speed is the most sensitive quantity. Echoes give two arrivals per pair, so the single group delay of <a href="#/eq/16">(16)</a> is biased and the array direction (18) mixes two wave vectors. A flow disturbed by the node itself (a drone's downwash) corrupts \(\mathbf p_{ij}\) and \(|\mathbf p_{ij}|\) in (31) at the receiver.</watch>
</entry>

<entry id="a6" status="verified" title="A6 · Mass conservation" usedin="1.6 4.6 6.1 6.2 7.1 7.5">
<oneline>\[\nabla\cdot\mathbf U=0\]</oneline>
<explain>
<p><b>Meaning.</b> The window-mean wind is divergence-free. This removes a third of the <i>wind</i> unknowns (3 components → 2 free ones per cell, <a href="#/eq/41">(41)</a>) and makes it exact by writing \(\mathbf U=\nabla\times\boldsymbol\Psi\) (<a href="#/eq/43">(43)</a>). The linear-field model (32) uses the same condition as \(\operatorname{tr}\mathbf A=0\) (8 instead of 9 gradient parameters, <a href="#/eq/47">(47)</a>). Averaging preserves it: \(\overline{\nabla\cdot\mathbf u}=\nabla\cdot\mathbf U\).</p>
<p><b>Numbers.</b> True mass conservation is \(\nabla\cdot(\rho_0\mathbf U)=0\), so \(\nabla\cdot\mathbf U=U_z/H\) with the density scale height \(H=\vartheta/(g/R-\Gamma)\) (hydrostatics with \(\rho=p/R\vartheta\); gravity \(g\), lapse rate \(\Gamma\)): 8.4 km isothermal, 10.4 km for the standard \(6.5\ \mathrm{K/km}\), 11.8 km dry-adiabatic, so the source's 10 km is right. For \(U_z=1\ \mathrm{m/s}\): \(\approx10^{-4}\ \mathrm{s^{-1}}\), against horizontal velocity gradients of order \(0.1\ \mathrm{s^{-1}}\) (10 m/s over 100 m). A 200 m deep volume changes density by about 2 %.</p>
<p><b>Where it is relaxed.</b> Not in the source. If needed, \(\mathbf U=\rho_0^{-1}\nabla\times\boldsymbol\Psi\) with a known profile \(\rho_0(z)\) satisfies \(\nabla\cdot(\rho_0\mathbf U)=0\) exactly.</p>
</explain>
<watch><b>If violated</b> (volume height comparable to \(H\), or a mean flow that changes over the window, see A4): the curl representation forces a wrong constraint into the estimate (a spurious source or sink is projected onto a divergence-free field). A6 does <i>not</i> remove potential flows (\(\nabla\cdot\mathbf U=0\) and \(\mathbf U=\nabla\phi\) with \(\nabla^2\phi=0\)); these are exactly the blind spot of travel times (<a href="#/p/6/6.2">6.2</a>).</watch>
</entry>

</ref>`);
MFAT.addRef(String.raw`
<ref id="numbers" title="Typical numbers" icon="≈">
<lead>Every number the scheme quotes, recomputed from its formula. The last column compares with the source document: "ok" means the recomputed value rounds to the quoted one; anything else is flagged. Values marked <i>derived here</i> are not in the source; they follow from its formulas with the assumptions named in the row. Reference case: \(c_0=340\ \mathrm{m/s}\) (about 15 °C), \(|\mathbf U|=10\ \mathrm{m/s}\), \(U_\perp=8\ \mathrm{m/s}\), \(f=2\ \mathrm{kHz}\), \(L=300\ \mathrm m\).</lead>

<group title="Acoustics and geometry">
<block id="num-acoustics" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Quantity</th><th>Value</th><th>Origin</th><th>Why it matters</th><th>Check</th></tr>
<tr><td>sound speed \(c_0\)</td><td>340 m/s</td><td>\(c=\sqrt{\gamma R\vartheta}=\sqrt{1.4\cdot287\cdot288\ \mathrm K}=340\) (<a href="#/p/2/2.1">2.1</a>)</td><td>reference around which everything is linearized</td><td>ok</td></tr>
<tr><td>Mach number \(M\)</td><td>\(10/340=0.029\approx0.03\)</td><td>A2, <a href="#/p/1/1.3">1.3</a></td><td>small parameter of the first-order theory</td><td>ok</td></tr>
<tr><td>\(M^2\)</td><td>\(8.7\times10^{-4}\approx10^{-3}\)</td><td>A2, <a href="#/p/5/5.2">5.2</a></td><td>relative size of dropped terms</td><td>ok (order of magnitude)</td></tr>
<tr><td>wavelength \(\lambda\)</td><td>\(340/2000=0.17\ \mathrm m\)</td><td>\(\lambda=c/f\) (A1)</td><td>must be far below the resolution \(\Delta\)</td><td>ok</td></tr>
<tr><td>period \(1/f\)</td><td>0.5 ms</td><td>2 kHz carrier</td><td>carrier phase is ambiguous by multiples of this (<a href="#/p/3/3.2">3.2</a>)</td><td>derived here</td></tr>
<tr><td>chord length \(L\)</td><td>300 m</td><td>example geometry</td><td>sets travel time, Fresnel radius, chord-averaging</td><td>-</td></tr>
<tr><td>Fresnel radius \(r_F\)</td><td>\(\tfrac12\sqrt{0.17\cdot300}=3.57\approx3.6\ \mathrm m\)</td><td>A1, <a href="#/p/1/1.2">1.2</a></td><td>finest structure that a chord can resolve</td><td>ok</td></tr>
<tr><td>transit time \(L/c_0\)</td><td>\(300/340=0.88\ \mathrm s\approx1\ \mathrm s\)</td><td>A3, <a href="#/p/1/1.4">1.4</a></td><td>must be short against \(T_{\mathrm{int}}\)</td><td>ok</td></tr>
<tr><td>slowness \(|\nabla T_i|\)</td><td>\(1/345\ \mathrm{s/m}=2.90\ \mathrm{ms/m}\)</td><td>(8) with \(c=340\), \(\mathbf U\cdot\hat{\mathbf n}=5\ \mathrm{m/s}\) (<a href="#/p/2/2.3">2.3</a>)</td><td>magnitude of the local datum \(|\mathbf p_{ij}|\)</td><td>ok</td></tr>
<tr><td>line broadening</td><td>\(10^{-4}f=0.2\ \mathrm{Hz}\) at 2 kHz</td><td><a href="#/p/2/2.4">2.4</a></td><td>bands of different emitters stay separable</td><td>ok</td></tr>
<tr><td>ray/normal tilt, front tilt</td><td>\(U_\perp/c=8/340=0.0235\ \mathrm{rad}=1.35^\circ\)</td><td>(14), <a href="#/p/2/2.7">2.7</a>; <a href="#/p/2/2.2">2.2</a></td><td>direction signal that gives the crosswind</td><td>derived here</td></tr>
<tr><td>cross-chord drift of the front centre</td><td>\(U_\perp\tau\approx8\times0.88=7\ \mathrm m\)</td><td>(10), (14), <a href="#/p/2/2.7">2.7</a></td><td>the normal \(\hat{\mathbf n}_{ij}\) points back to the drifted centre, so the source appears 7 m downwind (about \(2r_F\)); the energy itself still travels along the chord</td><td>derived here</td></tr>
<tr><td>travel-time shift by 1 m/s of wind</td><td>\(L/c_0^2\approx2.6\ \mathrm{ms}\)</td><td>(23): \(\Delta\tau=\tau\,\Delta U/c_0\)</td><td>scale of the timing problem; \(\tau\) changes by 26 ms for 10 m/s</td><td>derived here</td></tr>
</table></div>
</block>
</group>

<group title="Second-order terms and confounding">
<block id="num-second" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Quantity</th><th>Value</th><th>Origin</th><th>Why it matters</th><th>Check</th></tr>
<tr><td>crosswind term in \(S_{ij}\)</td><td>\(U_\perp^2/2c_0=64/680=0.094\approx0.09\ \mathrm{m/s}\) (\(U_\perp=8\)); \(0.147\ \mathrm{m/s}\) for \(U_\perp=10\)</td><td>(25), <a href="#/p/4/4.2">4.2</a></td><td>kept in the forward model; exceeds the target accuracy of 0.1 m/s in strong crosswind</td><td>ok</td></tr>
<tr><td>second-order scale \(M^2c_0\)</td><td>\(100/340=0.29\approx0.3\ \mathrm{m/s}\)</td><td>(48), <a href="#/p/8/8.1">8.1</a></td><td>size of direction-data biases and trigger for the nonlinear refinement</td><td>ok</td></tr>
<tr><td>same, as a direction error</td><td>\(0.3/340\approx9\times10^{-4}\ \mathrm{rad}=0.05^\circ\)</td><td>(27): \(\hat{\mathbf n}\cdot\mathbf e=-\langle\mathbf U\cdot\mathbf e\rangle/c_0+\dots\)</td><td>compare with direction precision \(c\,\sigma_{\Delta t}/b\) in (19)</td><td>derived here</td></tr>
<tr><td>temperature sensitivity \(\mathrm dc/\mathrm d\vartheta\)</td><td>\(c/(2\vartheta)=340/(2\cdot288)=0.59\approx0.6\ \mathrm{m/s}\) per K</td><td>\(c\propto\sqrt{\vartheta}\) (<a href="#/p/4/4.6">4.6</a>)</td><td>a temperature change of 1 K moves the sound speed by 0.6 m/s, six times the 0.1 m/s wind accuracy aimed at, so \(C\) has to be estimated, not assumed</td><td>ok (\(\vartheta\) in kelvin)</td></tr>
<tr><td>vertical sound-speed gradient</td><td>\(\partial_zc=0.59\times(-0.01)=-0.0059\approx-0.006\ \mathrm{s^{-1}}\)</td><td>\(\partial_z\vartheta=-0.01\ \mathrm{K/m}\) (about the dry-adiabatic lapse rate)</td><td>drives refraction and the confounding below</td><td>ok</td></tr>
<tr><td>confounding of crosswind with \(\partial_zc\)</td><td>\(\tfrac L2|\partial_zc|=150\times0.0059=0.88\approx0.9\ \mathrm{m/s}\)</td><td>(33), <a href="#/p/4/4.6">4.6</a>: \(\tfrac L2\mathbf g\cdot\mathbf e\)</td><td>why \(\mathbf g\) must be solved jointly with \(\mathbf U\), and why \(\delta c\) is in the unknowns</td><td>ok</td></tr>
<tr><td>mid-chord sag \(s_{\mathrm{mid}}\)</td><td>\(\kappa=0.006/340=1.8\times10^{-5}\ \mathrm{m^{-1}}\); \(s_{\mathrm{mid}}=300^2\kappa/8=0.20\ \mathrm m\)</td><td>(48) with \(\partial_e(c+U_\parallel)\approx\partial_zc\)</td><td>0.2 m is far below \(\Delta\approx70\ \mathrm m\): straight chords hold in a normal lapse rate</td><td>derived here</td></tr>
<tr><td>turbulent bias, wind</td><td>\(\tfrac{2}{c_0}\overline{c'u'_\parallel}\sim10^{-4}\ \mathrm{m/s}\)</td><td>(37), <a href="#/p/5/5.2">5.2</a></td><td>negligible in \(D_{ij}\)</td><td>order only: needs \(\overline{c'u'_\parallel}\approx0.017\ \mathrm{m^2/s^2}\), e.g. correlation 0.06 with \(\sigma_c\approx0.3\), \(\sigma_u=1\ \mathrm{m/s}\)</td></tr>
<tr><td>turbulent bias, sound speed</td><td>\(\tfrac{1}{c_0}\overline{\mathrm{Var}_{ij}(c)+\mathrm{Var}_{ij}(u_\parallel)}\approx2\times10^{-3}\ \mathrm{m/s}\); \(\tfrac12\langle u_\perp'^2\rangle/c_0\approx3\times10^{-3}\ \mathrm{m/s}\)</td><td>(37) with \(\sigma_u=1\), \(\sigma_c\approx0.3\ \mathrm{m/s}\); \(\mathrm{Var}_{ij}\approx(1-2\ell/L)\sigma^2=0.67\sigma^2\)</td><td>still far below 0.09 m/s, but the PDF's "\(\sim10^{-3}\)" is an order of magnitude (<a href="#/p/5/5.2">5.2</a>)</td><td>PDF correct as an order; recomputed 2–5\(\times10^{-3}\)</td></tr>
<tr><td>turbulent direction terms</td><td>\(\sigma_u^2/c_0^2=8.7\times10^{-6}\approx10^{-5}\ \mathrm{rad}\)</td><td><a href="#/p/5/5.2">5.2</a></td><td>why transverse components are averaged, not unit vectors</td><td>ok</td></tr>
</table></div>
</block>
</group>

<group title="Window, turbulence and random error">
<block id="num-stats" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Quantity</th><th>Value</th><th>Origin</th><th>Why it matters</th><th>Check</th></tr>
<tr><td>integral time \(T_{\mathrm{int}}\)</td><td>10–40 s (example 20 s)</td><td>A3, A4, (39)</td><td>sets how many independent samples the window holds</td><td>input</td></tr>
<tr><td>window \(T\)</td><td>30 min = 1800 s</td><td>(39)</td><td>trades random error against stationarity</td><td>input</td></tr>
<tr><td>\(T/T_{\mathrm{int}}\); independent samples</td><td>90; \(T/(2T_{\mathrm{int}})=45\)</td><td>(38)</td><td>A4 is satisfied by a factor of 90</td><td>derived here</td></tr>
<tr><td>turbulent wind \(\sigma_u\); length \(\ell\)</td><td>1 m/s; 50 m</td><td>(39)</td><td>turbulence level and eddy size entering the error</td><td>input</td></tr>
<tr><td>chord factor</td><td>\(\sqrt{2\ell/L}=\sqrt{1/3}=0.577\)</td><td>(39)</td><td>a long chord averages eddies out</td><td>derived here</td></tr>
<tr><td>time factor</td><td>\(\sqrt{2T_{\mathrm{int}}/T}=\sqrt{40/1800}=0.149\)</td><td>(38)</td><td>a long window averages turbulence out</td><td>derived here</td></tr>
<tr><td>\(\sigma_{\overline D}\)</td><td>\(1\times0.577\times0.149=0.086\approx0.09\ \mathrm{m/s}\); range 0.06–0.12 m/s for \(T_{\mathrm{int}}=10\)–40 s</td><td>(39), <a href="#/p/5/5.3">5.3</a></td><td>the accuracy of every wind datum; also \(\sigma_D=0.09\ \mathrm{m/s}\) used in the inversion</td><td>ok (rounds 0.086 up)</td></tr>
<tr><td>timing needed for the wind</td><td>wind error \(c_0^2\,\delta\tau/L\); 0.1 m/s \(\leftrightarrow\) a clock error 0.26 ms; \(\sigma_D=0.09\ \mathrm{m/s}\) \(\leftrightarrow\) \(\sigma_\tau\approx0.33\ \mathrm{ms}\) per travel time</td><td>(24): \(D=\tfrac{c_0^2}{2L}(\tau_{ji}-\tau_{ij})\)</td><td>timing errors must stay well below 0.3 ms (about half the carrier period) not to dominate the turbulent error</td><td>derived here</td></tr>
<tr><td>period-ambiguity condition</td><td>\(B_{\mathrm{rms}}\sqrt{\mathrm{SNR}}\ge(3/\pi)f_i=0.955\,f_i\approx1.9\ \mathrm{kHz}\) at 2 kHz; e.g. \(B_{\mathrm{rms}}=100\ \mathrm{Hz}\) needs \(\mathrm{SNR}\ge365\) (25.6 dB)</td><td>(17), <a href="#/p/3/3.2">3.2</a>; 100 Hz is an assumed example</td><td>needed to use the precise carrier phase; then \(\sigma_{\mathrm{phase}}\approx4\ \mu\mathrm s\), \(\sigma_{\mathrm{group}}\approx83\ \mu\mathrm s\)</td><td>ok (the source writes \(\gtrsim f_i\)); example derived here</td></tr>
<tr><td>direction precision</td><td>crosswind error \(c_0\sigma_{\hat{\mathbf n}}=c_0^2\sigma_{\Delta t}/b\); for 0.1 m/s: \(\sigma_{\hat{\mathbf n}}=2.9\times10^{-4}\ \mathrm{rad}\), i.e. \(\sigma_{\Delta t}=0.43\ \mu\mathrm s\) at \(b=0.5\ \mathrm m\) (assumed)</td><td>(19), (27), <a href="#/p/3/3.3">3.3</a></td><td>direction data are much harder to get than times; this is why they are averaged and why small eddies near the receiver matter (<a href="#/p/5/5.3">5.3</a>)</td><td>derived here</td></tr>
</table></div>
</block>
</group>

<group title="Counting and resolution">
<block id="num-counting" title="" status="verified">
<div class="tw"><table class="t">
<tr><th>Quantity</th><th>Value</th><th>Origin</th><th>Why it matters</th><th>Check</th></tr>
<tr><td>nodes \(N\); ordered pairs</td><td>20; \(N(N-1)=380\)</td><td>(20), <a href="#/p/3/3.4">3.4</a></td><td>number of chords (each used in both directions)</td><td>ok</td></tr>
<tr><td>\(N_{\mathrm{path}}\), \(N_{\mathrm{local}}\)</td><td>\(3\cdot380=1140\); \(380\)</td><td>(20)</td><td>per shot: 1 time + 2 direction components per pair; 1 slowness magnitude per pair</td><td>ok</td></tr>
<tr><td>\(N_{\mathrm{data}}\)</td><td>\(1140+380=1520\)</td><td>(41), <a href="#/p/6/6.1">6.1</a></td><td>total data per window</td><td>ok</td></tr>
<tr><td>volume \(V\)</td><td>\(500\times500\times200=5\times10^{7}\ \mathrm{m^3}\)</td><td>(41)</td><td>region to be resolved</td><td>ok</td></tr>
<tr><td>resolution \(\Delta\) for margin 2–3</td><td>using 1140 path data: \(\Delta=(3Vk/N_{\mathrm{data}})^{1/3}=64\)–\(73\ \mathrm m\) for \(k=2\)–3; \(70\ \mathrm m\) means \(k=2.6\)</td><td>(41): \(N_{\mathrm{data}}\gtrsim k\cdot3V/\Delta^3\)</td><td>the achievable cell size of the field</td><td>ok (but see next row)</td></tr>
<tr><td>same with all 1520 data</td><td>\(\Delta=58\)–\(67\ \mathrm m\)</td><td>(41) as written (path + local)</td><td>the example uses only the 1140 path data, a conservative choice (the source does not say why; plausibly because the 380 local data only sense the field at the 20 node positions)</td><td>flag: the formula (41) counts 1520, the example 1140</td></tr>
<tr><td>unknowns at \(\Delta=70\ \mathrm m\)</td><td>\(V/\Delta^3=146\) cells; \(3\times146=437\) unknowns; \(1140/437=2.6\)</td><td>(41)</td><td>the example is self-consistent</td><td>derived here</td></tr>
<tr><td>linear-field parameters</td><td>\(3+8+1+3=15\)</td><td>(47), <a href="#/p/7/7.5">7.5</a></td><td>stage 2 of the inversion; trace-free \(\mathbf A\) has 8, not 9</td><td>ok</td></tr>
<tr><td>density scale height \(H\)</td><td>\(\vartheta/(g/R-\Gamma)=288/(0.0342-0.0065)=10.4\ \mathrm{km}\) (standard lapse rate); 8.4 km isothermal, 11.8 km dry-adiabatic</td><td>A6, <a href="#/p/1/1.6">1.6</a></td><td>\(\nabla\cdot(\rho_0\mathbf U)=0\) differs from \(\nabla\cdot\mathbf U=0\) by \(U_z/H\); 200 m is about 2 % of \(H\)</td><td>ok (source: 10 km)</td></tr>
<tr><td>penalty factor</td><td>×3 per iteration</td><td><a href="#/p/8/8.6">8.6</a></td><td>how fast the alignment penalty \(\mu\) is stiffened</td><td>input</td></tr>
</table></div>
</block>
</group>

<group title="Where the source and the recomputation differ">
<block id="num-flags" title="Flags" status="verified">
<ul>
<li><b>Rounding only (no change needed):</b> \(M^2=8.7\times10^{-4}\) quoted as \(10^{-3}\); \(L/c_0=0.88\ \mathrm s\) as "1 s"; \(\sigma_{\overline D}=0.086\) as 0.09 m/s; \(\partial_zc=0.0059\) as 0.006 \(\mathrm{s^{-1}}\); \(0.88\) as 0.9 m/s.</li>
<li><b>Density scale height:</b> the source's 10 km is right for a standard lapse rate (10.4 km); \(R\vartheta/g=8.4\ \mathrm{km}\) is the isothermal (pressure) scale height. Either way \(h\ll H\) for \(h\le200\ \mathrm m\).</li>
<li><b>Resolution estimate:</b> "\(\Delta\approx70\ \mathrm m\)" follows from the 1140 path data only (margin 2.6). With the 1520 data of (41) the same margin gives 58–67 m.</li>
<li><b>Temperature in kelvin:</b> \(c/(2\vartheta)\) is only 0.59 m/s per K if \(\vartheta\) is absolute; with a Celsius value the formula would give 11 m/s per K. The source does not state the unit.</li>
<li><b>Turbulent bias in \(S_{ij}\):</b> recomputed at 2–5\(\times10^{-3}\ \mathrm{m/s}\) (the within-chord variance is \((1-2\ell/L)\sigma^2\), not reduced to \(2\ell\sigma^2/L\), and \(\tfrac12\langle u_\perp^2\rangle\) adds \(\sigma_u^2/c_0\)); the source says "\(\sim10^{-3}\)". Conclusion unchanged: far below 0.09 m/s.</li>
<li><b>Not recomputable from the source:</b> the \(10^{-4}\ \mathrm{m/s}\) of the covariance term depends on a correlation coefficient that the source does not give.</li>
</ul>
</block>
</group>

</ref>`);
/* ==== NUMBERS-END ==== */
