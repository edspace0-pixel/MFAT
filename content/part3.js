MFAT.addPart(String.raw`
<part id="3" title="Measurement model" short="Measurement" sec="§3">
<lead>Every ordered pair (emitter \(i\), receiver \(j\)) delivers an arrival time and a slowness vector. This part says what these numbers are, how a frequency band makes the time unambiguous, how a small receiver array makes the vector, and how many numbers one shot yields. Everything after it treats them as the data.</lead>
<context><p><b>Needs:</b> the arrival-time pattern \(T_i\) and its eikonal equation (<a href="#/p/2/2.3">2.3</a>), frequency conservation along rays (<a href="#/p/2/2.4">2.4</a>). <b>Delivers:</b> \(\tau_{ij}\), \(\hat{\mathbf n}_{ij}\), \(|\mathbf p_{ij}|\) — the inputs of the forward model (<a href="#/p/4">Part 4</a>) — and the data count used in <a href="#/p/6/6.1">6.1</a>.</p></context>

<step id="3.1" status="verified" short="Pair data" title="What one ordered pair delivers" eqs="15" passes="τ, n̂, |p| per ordered pair" usedin="3.2 3.3 3.4 4.1 4.3 4.5">
<does><p>Defines the four numbers per ordered pair: the arrival time \(\tau_{ij}=T_i(\mathbf x_j)\) and the slowness vector \(\mathbf p_{ij}=\nabla T_i(\mathbf x_j)\), split into direction \(\hat{\mathbf n}_{ij}\) (2 numbers) and length \(|\mathbf p_{ij}|\) (1 number). Three integrate along the path, one is local; the forward model needs that split.</p></does>
<key>
\[\tau_{ij}=T_i(\mathbf x_j),\qquad \mathbf p_{ij}=\nabla T_i(\mathbf x_j),\qquad \hat{\mathbf n}_{ij}=\frac{\mathbf p_{ij}}{|\mathbf p_{ij}|} \tag{15}\]
</key>
<fig caption="One pair in still air (for clarity). The time τᵢⱼ and the direction n̂ᵢⱼ depend on the whole chord; the length |pᵢⱼ| depends only on the medium at the receiver. Fronts Tᵢ = const are arcs around the emitter.">
<svg viewBox="0 0 560 250" role="img" aria-label="Emitter, chord and receiver with wavefronts; the arrival time and normal are path-integrated, the slowness magnitude is local">
<defs>
<marker id="m31-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-normal"/></marker>
</defs>
<rect x="60" y="118" width="400" height="24" class="f-ray-soft"/>
<path d="M330.5,57.5 A280,280 0 0 1 330.5,202.5" class="s-sound thin"/>
<path d="M388.4,42 A340,340 0 0 1 388.4,218" class="s-sound thin"/>
<path d="M446.3,26.5 A400,400 0 0 1 446.3,233.5" class="s-sound mid"/>
<text x="452" y="22" class="tx-m tx-s">Tᵢ = τᵢⱼ</text>
<line x1="60" y1="130" x2="460" y2="130" class="s-ray thick"/>
<circle cx="60" cy="130" r="5" class="f-ink"/>
<text x="46" y="116" class="tx tx-b">xᵢ</text>
<circle cx="460" cy="130" r="5" class="f-ink"/>
<text x="448" y="154" class="tx tx-b">xⱼ</text>
<circle cx="460" cy="130" r="18" class="s-normal dash thin"/>
<line x1="478" y1="130" x2="528" y2="130" class="s-normal thick" marker-end="url(#m31-n)"/>
<text x="500" y="120" class="tx f-normal tx-b">n̂ᵢⱼ</text>
<text x="70" y="176" class="tx-m">path-integrated: τᵢⱼ (1 number), n̂ᵢⱼ (2 numbers)</text>
<text x="70" y="194" class="tx-m tx-s">both depend on c and U along the whole chord</text>
<text x="70" y="222" class="tx-m">local: |pᵢⱼ| = 1/(c + U·n̂ᵢⱼ) at xⱼ only (1 number)</text>
</svg></fig>
<connect>Like a contour map: \(T_i\) is the height, \(\tau_{ij}\) the height at \(\mathbf x_j\), \(\mathbf p_{ij}\) the gradient there — perpendicular to the contour, with length = 1/(speed at which the front advances).</connect>
<derive>
<p><b>Goal:</b> say exactly what the four numbers are, and show from the eikonal equation which of them depend on the whole path and which only on the receiver.</p>
<ol class="chain">
<li><div class="m">\[\tau_{ij}=T_i(\mathbf x_j)\]</div><div class="why">\(T_i(\mathbf x)\) is the time at which the front of emitter \(i\) passes \(\mathbf x\) (<a href="#/p/2/2.3">2.3</a>). Evaluated at the receiver it is the measured arrival time. One number.</div></li>
<li><div class="m">\[\mathbf p_{ij}=\nabla T_i(\mathbf x_j)\]</div><div class="why">The gradient of the pattern at the receiver: three components. By <a href="#/eq/6">(6)</a>, \(\mathbf p=\mathbf k/\omega\), the wave vector per unit angular frequency — the <i>slowness vector</i>. Its unit is s/m: seconds needed per metre of front advance.</div></li>
<li><div class="m">\[\mathbf p_{ij}=|\mathbf p_{ij}|\,\hat{\mathbf n}_{ij},\qquad |\hat{\mathbf n}_{ij}|=1\]</div><div class="why">Split the vector into length and unit direction. A unit vector has two free numbers (two angles), so the three components of \(\mathbf p\) are 1 (length) + 2 (direction). Together with \(\tau\): <b>four numbers per pair</b>.</div></li>
<li><div class="m">\[|\mathbf p_{ij}|=\frac{1}{c(\mathbf x_j)+\mathbf U(\mathbf x_j)\cdot\hat{\mathbf n}_{ij}}\]</div><div class="why">This is <a href="#/eq/8">(8)</a> at \(\mathbf x=\mathbf x_j\). It is exact and algebraic: no integral over the path, only \(c\) and \(\mathbf U\) at the receiver and the measured direction. So \(|\mathbf p_{ij}|\) is a <b>local</b> datum — one linear equation for the four unknowns \((c,\mathbf U)\) at \(\mathbf x_j\).</div></li>
<li><div class="m">\[\mathbf v_{\mathrm{ray}}\cdot\nabla T_i=(c\,\hat{\mathbf n}+\mathbf U)\cdot|\nabla T_i|\,\hat{\mathbf n}=c|\nabla T_i|+\mathbf U\cdot\nabla T_i=1\]</div><div class="why">Insert \(\nabla T_i=|\nabla T_i|\hat{\mathbf n}\) and the ray velocity \(\mathbf v_{\mathrm{ray}}=c\hat{\mathbf n}+\mathbf U\) of <a href="#/eq/5">(5)</a>; the last equality is the eikonal equation <a href="#/eq/7">(7)</a>. Moving along a ray, \(T_i\) therefore grows at unit rate: \(\mathrm dT_i/\mathrm dt=1\).</div></li>
<li><div class="m">\[\tau_{ij}=\int_{\text{ray}}\frac{\mathrm d\ell}{|\mathbf v_{\mathrm{ray}}|}\]</div><div class="why">Integrate \(\mathrm dT_i/\mathrm dt=1\) from the emitter (\(T_i=0\)) to the receiver: the arrival time is the travel time along the ray, which depends on \(c\) and \(\mathbf U\) everywhere on the path — <b>path-integrated</b>. <a href="#/p/4/4.1">4.1</a> turns this into a chord integral.</div></li>
<li><div class="m">\[\frac{\mathrm dk_m}{\mathrm dt}=-|\mathbf k|\,\partial_m c-k_l\,\partial_m U_l\quad\Longrightarrow\quad\hat{\mathbf n}_{ij}\ \text{accumulates along the ray}\]</div><div class="why">By <a href="#/eq/9">(9)</a> (<a href="#/r/toolbox/hamilton">Hamilton's ray equations</a>) the wave vector, hence \(\hat{\mathbf n}=\mathbf k/|\mathbf k|\), is turned continuously by gradients of \(c\) and \(\mathbf U\) (sum over \(l\)). The direction at the receiver is the launch direction plus all these turns, and the launch direction is the one whose ray, drifted by \(\mathbf U\) on the way, hits \(\mathbf x_j\) (in uniform wind nothing turns and the tilt <a href="#/eq/14">(14)</a> is pure drift). Both depend on the whole path: <b>path-integrated</b> too. Eq. (7) alone does not fix it locally — it fixes only the length \(|\nabla T_i|\) once \(\hat{\mathbf n}\) is known.</div></li>
</ol>
<p>Result: \(\tau_{ij}\) (1) and \(\hat{\mathbf n}_{ij}\) (2) are path data, \(|\mathbf p_{ij}|\) (1) is a local datum. The kernels are derived in <a href="#/p/4/4.1">4.1</a>, <a href="#/p/4/4.3">4.3</a> and <a href="#/p/4/4.5">4.5</a>.</p>
</derive>
<background title="Gradient and level sets" tool="gradient-level-sets"><p>For a scalar field \(T\), the gradient \(\nabla T\) points in the direction of steepest increase and is perpendicular to the level sets \(T=\text{const}\); its length is the rate of change per metre along that normal. For the arrival-time pattern the level sets are the wavefronts, \(\hat{\mathbf n}=\nabla T/|\nabla T|\) is the front normal, and \(1/|\nabla T|\) is the speed at which the front advances along its normal (phase speed).</p></background>
<example title="One pair, 300 m, 5 m/s tailwind"><p>Uniform fields, \(c=340\ \mathrm{m/s}\), \(U_\parallel=5\ \mathrm{m/s}\), \(U_\perp=0\), \(L=300\ \mathrm m\). Then \(\hat{\mathbf n}_{ij}=\hat{\mathbf t}\) and</p>
\[|\mathbf p_{ij}|=\frac{1}{345}\ \mathrm{s/m}=2.90\ \mathrm{ms/m},\qquad \tau_{ij}=\frac{300}{345}\ \mathrm s=0.870\ \mathrm s=L\,|\mathbf p_{ij}|\]
<p>Reverse pair: \(|\mathbf p_{ji}|=1/335\ \mathrm{s/m}\), \(\tau_{ji}=0.896\ \mathrm s\). In a uniform field the local and the path datum agree; in a real field they differ, and the difference is information.</p></example>
<watch><ul><li>\(\hat{\mathbf n}_{ij}\) is the front normal, not the direction from \(i\) to \(j\) and not the ray direction: crosswind tilts it by \(\approx U_\perp/c\) (<a href="#/p/2/2.7">2.7</a>).</li><li>Only \(|\mathbf p_{ij}|\) is local. Do not give \(\tau\) or \(\hat{\mathbf n}\) a point kernel.</li></ul></watch>
</step>

<step id="3.2" status="verified" short="Arrival time" title="Arrival time from a frequency band" eqs="16 17" passes="τ without period slips" usedin="3.3 5.3 7.2">
<does><p>Measures \(\tau_{ij}\) from a narrow band. The group delay (phase slope across the band) is unambiguous but coarse and picks the period; the carrier phase, precise but known only modulo \(2\pi\), gives the fine value, at the µs level the reciprocal wind estimate (<a href="#/p/4/4.2">4.2</a>) needs.</p></does>
<key>
\[\varphi_{ij}(\omega)=\varphi_i^{\mathrm{emit}}(\omega)-\omega\,\tau_{ij}\ \ (\mathrm{mod}\ 2\pi)\quad\Longrightarrow\quad\tau_{ij}=-\frac{\partial}{\partial\omega}\Big(\varphi_{ij}-\varphi_i^{\mathrm{emit}}\Big) \tag{16}\]
\[\sigma_{\mathrm{group}}\approx\frac{1}{2\pi B_{\mathrm{rms}}\sqrt{\mathrm{SNR}}},\quad \sigma_{\mathrm{phase}}\approx\frac{1}{2\pi f_i\sqrt{\mathrm{SNR}}},\quad 3\,\sigma_{\mathrm{group}}\lt\frac{1}{2f_i}\ \Longleftrightarrow\ B_{\mathrm{rms}}\sqrt{\mathrm{SNR}}\gtrsim f_i \tag{17}\]
</key>
<pdfnote>(17) states Cramér–Rao <i>lower bounds</i>; real estimators reach them only above a threshold SNR, and the last condition in (17) is that threshold for the carrier. Below it, wrong-period errors of \(1/f_i\) dominate and the \(\sigma\) formulas do not apply. SNR means the energy SNR after correlation, \(2E/N_0\). The exact algebra gives \(B_{\mathrm{rms}}\sqrt{\mathrm{SNR}}\gt 3f_i/\pi\approx0.95\,f_i\); the PDF rounds the factor to 1.</pdfnote>
<fig caption="Candidate arrival times of one pulse at f = 2 kHz: the carrier phase fixes the grid τ₀ + m/f (fine, every 500 µs); the group delay (SNR = 100, B_rms = 200 Hz) must pick the right grid point, so its ±3σ band must stay inside ±1/(2f).">
<svg viewBox="0 20 600 200" role="img" aria-label="Time axis with candidate arrival times spaced one carrier period apart, a coarse group-delay band around the true one, and half-period limits">
<defs>
<marker id="m32-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-muted"/></marker>
</defs>
<line x1="30" y1="130" x2="580" y2="130" class="s-muted" marker-end="url(#m32-a)"/>
<text x="540" y="152" class="tx-m tx-s">time offset</text>
<rect x="240.3" y="62" width="119.5" height="68" class="f-sound-soft"/>
<line x1="237.5" y1="52" x2="237.5" y2="142" class="s-warn dash thin"/>
<line x1="362.5" y1="52" x2="362.5" y2="142" class="s-warn dash thin"/>
<text x="206" y="46" class="tx-m tx-s">−1/(2f)</text>
<text x="344" y="46" class="tx-m tx-s">+1/(2f)</text>
<line x1="175" y1="118" x2="175" y2="142" class="s-ink thick"/>
<line x1="300" y1="106" x2="300" y2="142" class="s-accent thick"/>
<line x1="425" y1="118" x2="425" y2="142" class="s-ink thick"/>
<line x1="50" y1="118" x2="50" y2="142" class="s-ink thick"/>
<line x1="550" y1="118" x2="550" y2="142" class="s-ink thick"/>
<text x="38" y="164" class="tx-m">τ₀−2/f</text>
<text x="158" y="164" class="tx-m">τ₀−1/f</text>
<text x="288" y="164" class="tx tx-b">τ₀</text>
<text x="408" y="164" class="tx-m">τ₀+1/f</text>
<text x="528" y="164" class="tx-m">τ₀+2/f</text>
<line x1="240.3" y1="90" x2="359.8" y2="90" class="s-sound thick"/>
<text x="248" y="82" class="tx f-sound tx-b">group ±3σ = ±239 µs</text>
<line x1="294" y1="106" x2="306" y2="106" class="s-accent thick"/>
<text x="312" y="104" class="tx-m tx-s">phase ±3σ = ±24 µs</text>
<text x="30" y="192" class="tx-m">grid spacing 1/f = 500 µs ≙ 0.17 m of path;</text>
<text x="30" y="210" class="tx-m">the group band fits inside ±250 µs, so the right grid point is chosen.</text>
</svg></fig>
<connect>Fourier shift theorem: delaying a signal by \(\tau\) multiplies its spectrum by \(e^{-i\omega\tau}\) — a phase that is linear in \(\omega\) with slope \(-\tau\). Reading the delay off the slope is the same as locating the peak of the correlation.</connect>
<derive>
<p><b>Goal:</b> show why one tone is ambiguous, how the band removes the ambiguity, and what SNR is needed.</p>
<ol class="chain">
<li><div class="m">\[r_j(t)=A\,s_i(t-\tau_{ij})+n(t)\]</div><div class="why">The pattern \(T_i\) is the same for every frequency: \(\omega\) dropped out of the eikonal equation <a href="#/eq/7">(7)</a> (non-dispersive air). The receiver therefore hears the emitted signal \(s_i\), delayed by \(\tau_{ij}=T_i(\mathbf x_j)\), scaled by an amplitude \(A\), plus noise \(n\).</div></li>
<li><div class="m">\[\cos\!\big(\omega(t-\tau)+\varphi^{\mathrm{emit}}\big)=\cos\!\big(\omega t+\varphi^{\mathrm{emit}}-\omega\tau\big)\]</div><div class="why">Write each spectral component of \(s_i\) as \(\cos(\omega t+\varphi^{\mathrm{emit}}(\omega))\) and delay it by \(\tau\): replace \(t\to t-\tau\). The offset of the cosine argument is the received phase \(\varphi_{ij}=\varphi^{\mathrm{emit}}-\omega\tau\), the same \(-\omega T_i\) as in <a href="#/eq/6">(6)</a>. A phase is an angle, so it is measured only \(\mathrm{mod}\ 2\pi\): first half of <a href="#/eq/16">(16)</a>.</div></li>
<li><div class="m">\[\omega\,\big(\tau+\tfrac{m}{f}\big)=\omega\tau+2\pi m,\qquad m\in\mathbb Z\]</div><div class="why">With \(\omega=2\pi f\), shifting \(\tau\) by whole periods \(m/f\) changes the phase by whole turns, which \(\mathrm{mod}\ 2\pi\) is invisible. <b>One tone fixes \(\tau\) only up to \(1/f\)</b> (0.5 ms \(\approx\) 0.17 m of path at 2 kHz; over a 0.87 s transit about 1700 periods).</div></li>
<li><div class="m">\[\varphi_{ij}(\omega)-\varphi_i^{\mathrm{emit}}(\omega)=-\omega\,\tau_{ij}+2\pi\,m\]</div><div class="why">Measure the phase at many frequencies of the band and unwrap it (remove the jumps of \(2\pi\)): the integer \(m\) becomes constant over \(\omega\).</div></li>
<li><div class="m">\[\tau_{ij}=-\frac{\partial}{\partial\omega}\Big(\varphi_{ij}-\varphi_i^{\mathrm{emit}}\Big)\]</div><div class="why">Differentiate the unwrapped phase with respect to \(\omega\): the constant \(2\pi m\) disappears and \(\partial_\omega(-\omega\tau)=-\tau\). This is the group delay, second half of <a href="#/eq/16">(16)</a>. For a comb with tone spacing \(\Delta f\) the slope is known only modulo \(1/\Delta f\), so \(\Delta f\) is chosen below the inverse of the possible range of \(\tau\) (\(\pm3\,\%\) of 0.87 s from the wind: \(\Delta f\lesssim20\ \mathrm{Hz}\)); a phase code has the same property through its correlation peak.</div></li>
<li><div class="m">\[\sigma_{\mathrm{group}}\approx\frac{1}{2\pi B_{\mathrm{rms}}\sqrt{\mathrm{SNR}}}\]</div><div class="why">Cramér–Rao bound for the delay of a known waveform with unknown carrier phase in white noise (<a href="#/r/toolbox/cramer-rao">toolbox</a>): the information on \(\tau\) is the energy of the waveform's time derivative, i.e. its spectrum weighted by \((2\pi f)^2\), measured from the spectral centroid because the carrier phase is unknown; \(B_{\mathrm{rms}}\) is the RMS spread about the centroid. SNR is the energy SNR \(2E/N_0\) after correlation.</div></li>
<li><div class="m">\[\sigma_\varphi=\frac{1}{\sqrt{\mathrm{SNR}}}\ \Longrightarrow\ \sigma_{\mathrm{phase}}=\frac{\sigma_\varphi}{2\pi f}=\frac{1}{2\pi f\sqrt{\mathrm{SNR}}}\]</div><div class="why">The Cramér–Rao bound for the phase of a sinusoid in white noise is \(1/\sqrt{\mathrm{SNR}}\) rad. A phase error \(\sigma_\varphi\) at frequency \(\omega=2\pi f\) is a time error \(\sigma_\varphi/\omega\). This is the group-delay formula with \(B_{\mathrm{rms}}\) replaced by \(f\): once the period is known, the whole carrier frequency, not only the band, carries timing information. It is \(f/B_{\mathrm{rms}}\) times smaller (10 times for 2 kHz and 200 Hz).</div></li>
<li><div class="m">\[|\hat\tau_{\mathrm{group}}-\tau|\lt\frac{1}{2f}\ \Longrightarrow\ \text{correct integer }m\]</div><div class="why">The phase leaves the candidates \(\tau_0+m/f\), spaced \(1/f\). Choosing the one nearest the group-delay estimate is right exactly when the estimate is off by less than half the spacing. For a Gaussian error, requiring \(3\sigma_{\mathrm{group}}\) to fit makes a wrong choice rarer than 0.3 % (two-sided 3σ tail, 0.27 %).</div></li>
<li><div class="m">\[3\,\sigma_{\mathrm{group}}\lt\frac{1}{2f}\ \Longleftrightarrow\ \frac{3}{2\pi B_{\mathrm{rms}}\sqrt{\mathrm{SNR}}}\lt\frac{1}{2f}\]</div><div class="why">Insert \(\sigma_{\mathrm{group}}\) from the sixth line.</div></li>
<li><div class="m">\[6f\lt2\pi B_{\mathrm{rms}}\sqrt{\mathrm{SNR}}\ \Longleftrightarrow\ B_{\mathrm{rms}}\sqrt{\mathrm{SNR}}\gt\frac{3f}{\pi}\approx0.95\,f\]</div><div class="why">Cross-multiply (all quantities positive) and divide by \(2\pi\). Rounding \(0.95\to1\): \(B_{\mathrm{rms}}\sqrt{\mathrm{SNR}}\gtrsim f_i\), the last statement of <a href="#/eq/17">(17)</a>.</div></li>
<li><div class="m">\[\mathrm{SNR}\gt\Big(\frac{3f}{\pi B_{\mathrm{rms}}}\Big)^{2}=\Big(\frac{3\cdot2000}{\pi\cdot200}\Big)^{2}=9.55^{2}\approx91\]</div><div class="why">Numbers for \(f=2\ \mathrm{kHz}\), \(B_{\mathrm{rms}}=200\ \mathrm{Hz}\): SNR of about 100 (20 dB) after correlation.</div></li>
<li><div class="m">\[r_j(t)=\sum_k A_k\,s_k(t-\tau_{kj})+n(t),\qquad \int s_k(t-\tau_{kj})\,s_i(t-t')\,\mathrm dt=\frac{1}{2\pi}\int S_k(\omega)\,S_i^{*}(\omega)\,e^{\,i\omega(t'-\tau_{kj})}\,\mathrm d\omega\approx0\]</div><div class="why">All emitters sound at once; the receiver sums them. Parseval's theorem, \(\int f\,g^{*}\,\mathrm dt=\frac{1}{2\pi}\int F\,G^{*}\,\mathrm d\omega\) (with the shift theorem for the delays), turns the correlation into a spectral overlap. It vanishes when the bands of \(k\) and \(i\) do not overlap (up to small spectral leakage of finite pulses, which guard bands keep negligible). Frequencies are conserved along rays in a steady medium (<a href="#/p/2/2.4">2.4</a>), so band \(i\) arrives as band \(i\); turbulence broadens a line by only \(10^{-4}f\) (0.2 Hz). Correlating \(r_j\) with the template \(s_i\) therefore isolates emitter \(i\): <b>distinct bands allow simultaneous shots</b>.</div></li>
</ol>
<p>Result: the group delay chooses the period, the carrier phase delivers \(\tau_{ij}\) at \(\sigma_{\mathrm{phase}}\) (8 µs at SNR 100). The pipeline therefore works with phase-accurate times, which the wind estimate of <a href="#/p/4/4.2">4.2</a> needs.</p>
</derive>
<background title="Cross-correlation and matched filter" tool="correlation"><p>The correlation \(C(t')=\int r(t)\,s(t-t')\,\mathrm dt\) of the record with the known emitted waveform peaks at \(t'=\tau\). Among all linear filters it gives the largest peak-to-noise ratio in white noise (matched-filter theorem, by Cauchy–Schwarz); that peak SNR is \(2E/N_0\), i.e. the input SNR in the band times about \(2WT_p\) (band width \(W\), pulse length \(T_p\)). The width of the peak is \(\sim1/B_{\mathrm{rms}}\): the group delay is the peak of its envelope, the carrier phase is the position of the fine oscillation inside it.</p></background>
<background title="Cramér–Rao bound" tool="cramer-rao"><p>No unbiased estimator has smaller variance than the inverse Fisher information. For a delay it is the signal's derivative energy over the noise level, which gives the \(1/(2\pi B\sqrt{\mathrm{SNR}})\) form: a wider band means a sharper correlation peak.</p></background>
<example title="Design check at 2 kHz, 300 m"><p>\(f=2\ \mathrm{kHz}\), \(B_{\mathrm{rms}}=200\ \mathrm{Hz}\) (a flat band of width \(W=\sqrt{12}\,B_{\mathrm{rms}}\approx690\ \mathrm{Hz}\)), SNR = 100 after correlation.</p>
\[\sigma_{\mathrm{group}}=\frac{1}{2\pi\cdot200\cdot10}=79.6\ \mu\mathrm s,\quad 3\sigma_{\mathrm{group}}=239\ \mu\mathrm s\lt250\ \mu\mathrm s=\frac{1}{2f},\quad \sigma_{\mathrm{phase}}=8.0\ \mu\mathrm s\]
<p>In path length: 2.7 cm (group) versus 2.7 mm (phase). The wind estimate \(D_{ij}=\tfrac L2(1/\tau_{ij}-1/\tau_{ji})\) of <a href="#/eq/24">(24)</a> has, with \(\tau\approx L/c\) and independent errors,</p>
\[\sigma_D\approx\frac{L}{2}\sqrt2\,\frac{c^{2}}{L^{2}}\,\sigma_\tau=\frac{c^{2}\sigma_\tau}{\sqrt2\,L}=2.2\ \mathrm{mm/s}\ \ (\text{phase}),\quad 22\ \mathrm{mm/s}\ \ (\text{group}).\]
<p>A matched filter on a 0.2 s pulse in the 690 Hz band reaches SNR \(\approx2WT_p\approx280\) from 0 dB input SNR in the band.</p></example>
<numbers><p>SNR threshold \((3f/\pi B_{\mathrm{rms}})^2\) for \(B_{\mathrm{rms}}=200\ \mathrm{Hz}\): \(f=2\ \mathrm{kHz}\to91\) (19.6 dB); \(5\ \mathrm{kHz}\to570\) (27.6 dB); \(10\ \mathrm{kHz}\to2280\) (33.6 dB). Twenty bands of 690 Hz occupy about 14 kHz.</p></numbers>
<watch><ul><li>The threshold grows as \((f/B_{\mathrm{rms}})^2\): high-carrier nodes need much more SNR (and sound is absorbed more at high \(f\)).</li><li>Phase-accurate times need clocks stable to \(\ll8\ \mu\mathrm s\) (A5) and a frozen medium during the pulse (A3).</li><li>A wrong period is a jump of \(1/f\) in \(\tau\), not noise: treat it as an outlier.</li></ul></watch>
</step>

<step id="3.3" status="verified" short="Slowness" title="Slowness vector from a receiver array" eqs="18 19" passes="n̂ and |p| from Δt" usedin="4.3 4.5 8.4">
<does><p>Measures \(\mathbf p_{ij}\) with a small receiver array: three time differences to a reference element give three linear equations \(\mathbf p\cdot\mathbf b_m=\Delta t_m\), solvable for non-coplanar baselines. The pipeline needs \(\hat{\mathbf n}\) for crosswind (<a href="#/p/4/4.3">4.3</a>) and \(|\mathbf p|\) for the node anemometer (<a href="#/p/4/4.5">4.5</a>).</p></does>
<key>
\[\Delta t_m=T_i(\mathbf x_j+\mathbf b_m)-T_i(\mathbf x_j)\approx\mathbf p_{ij}\cdot\mathbf b_m,\ \ m=1,2,3\ \Longrightarrow\ \mathbf p_{ij}=\mathbf B^{-1}\Delta\mathbf t,\ \ \mathbf B=\begin{pmatrix}\mathbf b_1^{\mathsf T}\\ \mathbf b_2^{\mathsf T}\\ \mathbf b_3^{\mathsf T}\end{pmatrix} \tag{18}\]
\[-i\rho_0(\omega-\mathbf U\cdot\mathbf k)\,\hat{\mathbf u}=-i\,\mathbf k\,\hat p\ \Longrightarrow\ \hat{\mathbf u}\parallel\mathbf k\parallel\hat{\mathbf n}\]
\[\sigma_{\hat{\mathbf n}}\approx\frac{\sigma_{|\mathbf p|}}{|\mathbf p|}\approx\frac{c\,\sigma_{\Delta t}}{b} \tag{19}\]
</key>
<pdfnote>(1) "The magnitude of the measured vector is the local slowness" holds for the array only. The particle-velocity vector has magnitude \(|\hat{\mathbf u}|=|\hat p|/(\rho_0c)\), set by the pressure amplitude: a velocity sensor delivers \(\hat{\mathbf n}\) only, and \(|\mathbf p|\) needs the array. (2) "≈" in (18) hides a curvature term up to \(b^2/(2cL)\), comparable to \(\sigma_{\Delta t}\), see the derivation.</pdfnote>
<fig caption="Regular tetrahedron of edge b: reference element R₀ and elements 1–3 at x + bₘ, seen in orthographic projection. The front passes R₀ first and element m later, by the distance bₘ·n̂ along the normal (dashed): Δtₘ = |p| (bₘ·n̂) = p·bₘ.">
<svg viewBox="0 32 600 268" role="img" aria-label="Tetrahedral array with reference element R0, three baselines and an incoming plane wavefront with normal n-hat">
<defs>
<marker id="m33-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-normal"/></marker>
</defs>
<polygon points="278.4,45.5 162.9,97.5 232.9,257.9 348.4,205.9" class="f-sound-soft s-sound thin"/>
<text x="238" y="278" class="tx-m tx-s">front through R₀</text>
<line x1="332.5" y1="188.1" x2="273.9" y2="212.6" class="s-normal dash thin"/>
<line x1="310.8" y1="136" x2="303.2" y2="139.2" class="s-normal dash thin"/>
<line x1="286.1" y1="72.2" x2="229.9" y2="95.8" class="s-normal dash thin"/>
<line x1="332.5" y1="188.1" x2="310.8" y2="136" class="s-muted thin"/>
<line x1="310.8" y1="136" x2="286.1" y2="72.2" class="s-muted thin"/>
<line x1="332.5" y1="188.1" x2="286.1" y2="72.2" class="s-muted thin"/>
<line x1="215" y1="170" x2="332.5" y2="188.1" class="s-ink mid"/>
<line x1="215" y1="170" x2="310.8" y2="136" class="s-ink mid"/>
<line x1="215" y1="170" x2="286.1" y2="72.2" class="s-ink mid"/>
<circle cx="215" cy="170" r="5" class="f-ink"/>
<circle cx="332.5" cy="188.1" r="4" class="f-ink"/>
<circle cx="310.8" cy="136" r="4" class="f-ink"/>
<circle cx="286.1" cy="72.2" r="4" class="f-ink"/>
<text x="176" y="188" class="tx tx-b">R₀</text>
<text x="340" y="196" class="tx tx-b">b₁</text>
<text x="318" y="132" class="tx tx-b">b₂</text>
<text x="292" y="66" class="tx tx-b">b₃</text>
<line x1="180.7" y1="103.2" x2="230.2" y2="82.4" class="s-normal thick" marker-end="url(#m33-n)"/>
<text x="196" y="76" class="tx f-normal tx-b">n̂</text>
<text x="400" y="70" class="tx tx-b">Per element m = 1, 2, 3:</text>
<text x="400" y="92" class="tx-m">Δtₘ = T(x + bₘ) − T(x)</text>
<text x="400" y="112" class="tx-m">     ≈ p·bₘ = |p| (bₘ·n̂)</text>
<text x="400" y="146" class="tx tx-b">Stacked: Δt = B p</text>
<text x="400" y="166" class="tx-m">B has rows bₘᵀ,</text>
<text x="400" y="186" class="tx-m">det B = b₁·(b₂×b₃) ≠ 0</text>
<text x="400" y="206" class="tx-m">⇔ baselines not coplanar</text>
<text x="400" y="240" class="tx-m tx-s">fronts at later times lie</text>
<text x="400" y="256" class="tx-m tx-s">further along +n̂</text>
</svg></fig>
<connect>Like estimating the slope of a plane from three height differences; the plane is the front, locally flat over the array.</connect>
<derive>
<p><b>Goal:</b> obtain \(\mathbf p_{ij}\) from measured time differences, show that its direction is the front normal (for both an array and a particle-velocity sensor), and give its precision.</p>
<ol class="chain">
<li><div class="m">\[T_i(\mathbf x_j+\mathbf b_m)=T_i(\mathbf x_j)+\nabla T_i(\mathbf x_j)\cdot\mathbf b_m+\tfrac12\,\mathbf b_m^{\mathsf T}\mathbf H\,\mathbf b_m+O(b^3)\]</div><div class="why"><a href="#/r/toolbox/taylor">Taylor expansion</a> of the pattern about the reference element; \(\mathbf H=\nabla\nabla T_i\) is the Hessian (matrix of second derivatives).</div></li>
<li><div class="m">\[\Delta t_m\approx\mathbf p_{ij}\cdot\mathbf b_m\]</div><div class="why">Subtract \(T_i(\mathbf x_j)\) and drop the quadratic term; \(\nabla T_i(\mathbf x_j)=\mathbf p_{ij}\) by <a href="#/eq/15">(15)</a>. What is dropped: fronts are close to spheres of radius \(L\) around the emitter, so \(T\approx r/c\) and \(\mathbf H\approx(\mathbf I-\hat{\mathbf r}\hat{\mathbf r}^{\mathsf T})/(cL)\). The term is at most \(b^2/(2cL)=1.2\ \mu\mathrm s\) for \(b=0.5\ \mathrm m\), \(L=300\ \mathrm m\): not negligible against \(\sigma_{\Delta t}=1\ \mu\mathrm s\) (see Watch).</div></li>
<li><div class="m">\[\underbrace{\begin{pmatrix}\Delta t_1\\ \Delta t_2\\ \Delta t_3\end{pmatrix}}_{\Delta\mathbf t}=\underbrace{\begin{pmatrix}\mathbf b_1^{\mathsf T}\\ \mathbf b_2^{\mathsf T}\\ \mathbf b_3^{\mathsf T}\end{pmatrix}}_{\mathbf B}\mathbf p_{ij}\]</div><div class="why">Row \(m\) of \(\mathbf B\mathbf p\) is \(\mathbf b_m^{\mathsf T}\mathbf p=\mathbf b_m\cdot\mathbf p\). Three equations, three unknown components of \(\mathbf p\).</div></li>
<li><div class="m">\[\det\mathbf B=\mathbf b_1\cdot(\mathbf b_2\times\mathbf b_3)\neq0\ \Longleftrightarrow\ \mathbf p_{ij}=\mathbf B^{-1}\Delta\mathbf t\]</div><div class="why">The triple product is the volume of the parallelepiped of the baselines: nonzero exactly when they are non-coplanar. If they were coplanar, a vector \(\mathbf a\perp\) that plane would give \(\mathbf B\mathbf a=\mathbf 0\), and \(\mathbf p+s\mathbf a\) would produce the same \(\Delta\mathbf t\): the component of \(\mathbf p\) normal to the array plane would be unmeasurable. This is <a href="#/eq/18">(18)</a>.</div></li>
<li><div class="m">\[\mathbf B\mathbf B^{\mathsf T}=b^{2}\begin{pmatrix}1&\tfrac12&\tfrac12\\ \tfrac12&1&\tfrac12\\ \tfrac12&\tfrac12&1\end{pmatrix}\ \Rightarrow\ \text{eigenvalues }2b^2,\ \tfrac12b^2,\ \tfrac12b^2\]</div><div class="why">Regular tetrahedron of edge \(b\): the three baselines have length \(b\) and mutual angles of 60°, so \(\mathbf b_m\cdot\mathbf b_n=b^2/2\) for \(m\neq n\). The eigenvalues are \(1+2\cdot\tfrac12\) and \(1-\tfrac12\) (twice). Hence \(|\det\mathbf B|=b^3/\sqrt2\) and the singular values of \(\mathbf B\) are \(\sqrt2\,b\), \(b/\sqrt2\), \(b/\sqrt2\): well conditioned (ratio 2).</div></li>
<li><div class="m">\[\mathbf p_{ij}\perp\{\text{fronts}\},\qquad \hat{\mathbf n}_{ij}=\frac{\mathbf p_{ij}}{|\mathbf p_{ij}|}\ \ne\ \frac{\mathbf v_{\mathrm{ray}}}{|\mathbf v_{\mathrm{ray}}|}\]</div><div class="why">\(\Delta t_m\) is the time difference of the <i>front</i> (a level set of \(T_i\)) at two elements, and the gradient of \(T_i\) is perpendicular to its level sets. The ray velocity \(\mathbf v_{\mathrm{ray}}=c\hat{\mathbf n}+\mathbf U\) of <a href="#/eq/5">(5)</a> is tilted from \(\hat{\mathbf n}\) by an angle \(\beta\) with \(\tan\beta\approx U_{\perp}/c\) (the wind component normal to \(\hat{\mathbf n}\)): 1.35° for 8 m/s. Compare the precision of 0.04° below.</div></li>
<li><div class="m">\[\rho_0\frac{\mathrm D\mathbf u'}{\mathrm Dt}=-\nabla p',\quad \mathbf u'=\hat{\mathbf u}\,e^{i(\mathbf k\cdot\mathbf x-\omega t)},\quad p'=\hat p\,e^{i(\mathbf k\cdot\mathbf x-\omega t)}\]</div><div class="why">Particle-velocity sensor: start from the momentum equation of <a href="#/eq/1">(1)</a> and a plane wave as in <a href="#/eq/3">(3)</a> (one Fourier mode used as an ansatz).</div></li>
<li><div class="m">\[-i\rho_0(\omega-\mathbf U\cdot\mathbf k)\,\hat{\mathbf u}=-i\,\mathbf k\,\hat p\]</div><div class="why">Replace \(\mathrm D/\mathrm Dt\to-i(\omega-\mathbf U\cdot\mathbf k)\) and \(\nabla\to i\mathbf k\) by (3). Not \(+i\omega\): \(\partial_t e^{-i\omega t}=-i\omega e^{-i\omega t}\).</div></li>
<li><div class="m">\[\hat{\mathbf u}=\frac{\hat p}{\rho_0(\omega-\mathbf U\cdot\mathbf k)}\,\mathbf k=\frac{\hat p}{\rho_0\,c\,|\mathbf k|}\,\mathbf k=\frac{\hat p}{\rho_0 c}\,\hat{\mathbf n}\]</div><div class="why">Divide by the bracket. This is allowed because the dispersion relation <a href="#/eq/4">(4)</a> gives \(\omega-\mathbf U\cdot\mathbf k=c|\mathbf k|\gt0\): the frequency seen from the moving air (intrinsic frequency) is \(c\) times the wavenumber, never zero. So \(\hat{\mathbf u}\parallel\mathbf k\parallel\hat{\mathbf n}\) exactly, for any wind.</div></li>
<li><div class="m">\[\frac{|\nabla\mathbf U|}{\omega}\approx\frac{0.1\ \mathrm{s^{-1}}}{2\pi\cdot2000\ \mathrm{s^{-1}}}\approx8\cdot10^{-6}\]</div><div class="why">In a non-uniform mean wind the linearized momentum equation has the extra term \(\rho_0\,\mathbf u'\cdot\nabla\mathbf U\), compared with \(\rho_0\partial_t\mathbf u'\sim\rho_0\omega\mathbf u'\). Its relative size is tiny by A1, so the result of the previous line holds locally.</div></li>
<li><div class="m">\[\delta\mathbf p=\mathbf B^{-1}\delta(\Delta\mathbf t),\qquad \mathrm{cov}(\mathbf p)=\mathbf B^{-1}\,\mathrm{cov}(\Delta\mathbf t)\,\mathbf B^{-\mathsf T},\qquad \mathrm{cov}(\Delta\mathbf t)=\sigma_e^{2}\,(\mathbf I+\mathbf 1\mathbf 1^{\mathsf T})\]</div><div class="why">Errors map linearly: \(\mathrm{cov}(\mathbf A\mathbf x)=\mathbf A\,\mathrm{cov}(\mathbf x)\mathbf A^{\mathsf T}\). Each \(\Delta t_m=t_m-t_0\) is a difference of element times with independent errors \(\sigma_e\): variance \(2\sigma_e^2\equiv\sigma_{\Delta t}^2\), and the shared reference \(t_0\) correlates any two differences by \(\sigma_e^2\) (\(\mathbf 1=(1,1,1)^{\mathsf T}\)).</div></li>
<li><div class="m">\[\mathrm{cov}(\mathbf p)=\sigma_e^{2}\Big(\sum_{k=0}^{3}(\mathbf x_k-\bar{\mathbf x})(\mathbf x_k-\bar{\mathbf x})^{\mathsf T}\Big)^{-1}=\sigma_e^{2}\,\frac{2}{b^{2}}\,\mathbf I=\frac{\sigma_{\Delta t}^{2}}{b^{2}}\,\mathbf I\]</div><div class="why">Same thing seen as a fit: \(\mathbf B^{-1}\) passes the plane \(t_0+\mathbf p\cdot(\mathbf x-\mathbf x_0)\) exactly through the four element times, and a fitted slope has covariance \(\sigma_e^2\) times the inverse spread matrix of the positions (<a href="#/r/toolbox/least-squares">least squares</a>). For the regular tetrahedron the spread is isotropic, \(\tfrac43R^2\mathbf I=\tfrac{b^2}{2}\mathbf I\) (circumradius \(R^2=\tfrac38b^2\)). So every component of \(\mathbf p\) has standard deviation \(\sigma_{\Delta t}/b\), in every direction.</div></li>
<li><div class="m">\[\frac{\sigma_{|\mathbf p|}}{|\mathbf p|}=\sigma_{\hat{\mathbf n}}=\frac{\sigma_{\Delta t}/b}{|\mathbf p|}\approx\frac{c\,\sigma_{\Delta t}}{b}\]</div><div class="why">\(\delta\hat{\mathbf n}=(\delta\mathbf p-\hat{\mathbf n}\,(\hat{\mathbf n}\cdot\delta\mathbf p))/|\mathbf p|\) is the part of \(\delta\mathbf p\) perpendicular to \(\hat{\mathbf n}\) (two components, one per tilt angle), divided by \(|\mathbf p|=1/(c+\mathbf U\cdot\hat{\mathbf n})\approx1/c\) (drops the wind's \(M\approx3\ \%\), irrelevant for an error estimate). The length error is the component along \(\hat{\mathbf n}\). Each is \(\sigma_{\Delta t}/(b|\mathbf p|)\): <a href="#/eq/19">(19)</a>, with factor 1 here; less symmetric arrays add an order-1 geometry factor.</div></li>
<li><div class="m">\[\frac{340\cdot10^{-6}}{0.5}=6.8\cdot10^{-4}\ \mathrm{rad}\approx0.04^\circ,\qquad \delta U_\perp=c\,\sigma_{\hat{\mathbf n}}=\frac{c^{2}\sigma_{\Delta t}}{b}=0.23\ \mathrm{m/s}\]</div><div class="why">\(b=0.5\ \mathrm m\), \(\sigma_{\Delta t}=1\ \mu\mathrm s\), \(c=340\ \mathrm{m/s}\). By <a href="#/eq/14">(14)</a>, \(\sin\alpha=U_\perp/c\), so an angle error \(\sigma_{\hat{\mathbf n}}\) is a crosswind error \(c\,\sigma_{\hat{\mathbf n}}\) per shot (averaging over the window reduces the random part, Part 5).</div></li>
</ol>
</derive>
<background title="Arrays: time differences to direction" tool="array-tdoa"><p>An array of sensors records the same wave with different delays. For a plane wave the delay at element \(m\) relative to a reference is \(\Delta t_m=\mathbf p\cdot\mathbf b_m\), where \(\mathbf p=\hat{\mathbf n}/v_{\mathrm{ph}}\) is the slowness vector. Three non-coplanar baselines determine \(\mathbf p\) (time difference of arrival, TDOA). The delays are estimated by cross-correlating element records (<a href="#/p/3/3.2">3.2</a>). Larger spacing \(b\) improves the angle (19) but weakens the plane-wave approximation.</p></background>
<example title="What 0.04° means for crosswind"><p>Crosswind \(U_\perp=8\ \mathrm{m/s}\), \(c=340\ \mathrm{m/s}\): by <a href="#/eq/14">(14)</a> the front is tilted against the chord by</p>
\[\alpha=\arcsin\frac{8}{340}=0.0235\ \mathrm{rad}=1.35^\circ\]
<p>One shot with \(\sigma_{\hat{\mathbf n}}=6.8\cdot10^{-4}\ \mathrm{rad}\) measures it to 3 %, i.e. \(\pm0.23\ \mathrm{m/s}\). In the uniform case the ray is the chord itself; the array reports the normal, which is tilted from the chord by \(\alpha\).</p></example>
<numbers><p>Regular tetrahedron, \(b=0.5\ \mathrm m\): \(|\det\mathbf B|=b^3/\sqrt2=0.088\ \mathrm m^3\); singular values \(0.71,\ 0.35,\ 0.35\ \mathrm m\). Element delays are up to \(b/c=1.5\ \mathrm{ms}\), three periods of a 2 kHz tone. To get \(\sigma_{\Delta t}=1\ \mu\mathrm s\) from carrier phases, each element needs \(\sigma_{\mathrm{phase}}=1/\sqrt2\ \mu\mathrm s\), i.e. SNR \(=(2\pi f\sigma)^{-2}\approx1.3\cdot10^4\) (41 dB) at 2 kHz after correlation (<a href="#/p/3/3.2">3.2</a>), far above the SNR of about 100 that only resolves the period.</p></numbers>
<watch><ul><li>The array measures the <b>front normal</b>; the ray differs by \(\approx U_\perp/c\) (1.35° at 8 m/s, 35 times the precision).</li><li>Wavefront curvature adds up to \(b^2/(2cL)=1.2\ \mu\mathrm s\) to \(\Delta t_m\) (bias \(\approx b/2L=8\cdot10^{-4}\) rad). Keep \(b\lesssim\sqrt{2cL\sigma_{\Delta t}}=0.45\ \mathrm m\), or subtract the spherical-front term; short chords are worse.</li></ul></watch>
</step>

<step id="3.4" status="verified" short="Counting" title="Data per pair and per shot" eqs="20" usedin="6.1 7.2">
<does><p>Counts what one simultaneous shot delivers: \(N(N-1)\) ordered pairs, each with three path data and one local datum. The pipeline needs the count to judge, in <a href="#/p/6/6.1">6.1</a>, whether the data can determine the unknown fields.</p></does>
<key>
\[N_{\mathrm{path}}=3N(N-1),\qquad N_{\mathrm{local}}=N(N-1) \tag{20}\]
<div class="tw"><table class="t">
<tr><th>datum</th><th>definition</th><th>count</th><th>carries</th></tr>
<tr><td>\(\tau_{ij}\)</td><td>\(T_i(\mathbf x_j)\)</td><td>1</td><td>chord integral of \(c+\mathbf U\cdot\hat{\mathbf t}\), <a href="#/eq/23">(23)</a>, <a href="#/p/4/4.1">4.1</a></td></tr>
<tr><td>\(\hat{\mathbf n}_{ij}\)</td><td>\(\nabla T_i/|\nabla T_i|\) at \(\mathbf x_j\)</td><td>2</td><td>chord-mean crosswind and transverse gradients, <a href="#/eq/27">(27)</a>, <a href="#/p/4/4.3">4.3</a></td></tr>
<tr><td>\(|\mathbf p_{ij}|\)</td><td>\(|\nabla T_i(\mathbf x_j)|\)</td><td>1</td><td>local \(c+\mathbf U\cdot\hat{\mathbf n}\) at \(\mathbf x_j\), <a href="#/eq/31">(31)</a>, <a href="#/p/4/4.5">4.5</a></td></tr>
</table></div>
</key>
<fig caption="Ordered pairs for N = 6: the N(N−1) = 30 off-diagonal cells (row = emitter i, column = receiver j). Each cell holds 4 numbers. The highlighted cells 2→5 and 5→2 are the two directions of one chord; they are different data.">
<svg viewBox="0 0 560 280" role="img" aria-label="Grid of emitters versus receivers with the diagonal excluded and one reciprocal pair highlighted">
<text x="80" y="22" class="tx tx-b">receiver j →</text>
<text x="2" y="42" class="tx tx-b tx-s">emitter i ↓</text>
<rect x="80" y="50" width="36" height="36" class="f-panel2 s-line thin"/>
<rect x="116" y="50" width="36" height="36" class="f-panel s-line thin"/>
<rect x="152" y="50" width="36" height="36" class="f-panel s-line thin"/>
<rect x="188" y="50" width="36" height="36" class="f-panel s-line thin"/>
<rect x="224" y="50" width="36" height="36" class="f-panel s-line thin"/>
<rect x="260" y="50" width="36" height="36" class="f-panel s-line thin"/>
<rect x="80" y="86" width="36" height="36" class="f-panel s-line thin"/>
<rect x="116" y="86" width="36" height="36" class="f-panel2 s-line thin"/>
<rect x="152" y="86" width="36" height="36" class="f-panel s-line thin"/>
<rect x="188" y="86" width="36" height="36" class="f-panel s-line thin"/>
<rect x="224" y="86" width="36" height="36" class="f-ray-soft s-ray mid"/>
<rect x="260" y="86" width="36" height="36" class="f-panel s-line thin"/>
<rect x="80" y="122" width="36" height="36" class="f-panel s-line thin"/>
<rect x="116" y="122" width="36" height="36" class="f-panel s-line thin"/>
<rect x="152" y="122" width="36" height="36" class="f-panel2 s-line thin"/>
<rect x="188" y="122" width="36" height="36" class="f-panel s-line thin"/>
<rect x="224" y="122" width="36" height="36" class="f-panel s-line thin"/>
<rect x="260" y="122" width="36" height="36" class="f-panel s-line thin"/>
<rect x="80" y="158" width="36" height="36" class="f-panel s-line thin"/>
<rect x="116" y="158" width="36" height="36" class="f-panel s-line thin"/>
<rect x="152" y="158" width="36" height="36" class="f-panel s-line thin"/>
<rect x="188" y="158" width="36" height="36" class="f-panel2 s-line thin"/>
<rect x="224" y="158" width="36" height="36" class="f-panel s-line thin"/>
<rect x="260" y="158" width="36" height="36" class="f-panel s-line thin"/>
<rect x="80" y="194" width="36" height="36" class="f-panel s-line thin"/>
<rect x="116" y="194" width="36" height="36" class="f-sound-soft s-sound mid"/>
<rect x="152" y="194" width="36" height="36" class="f-panel s-line thin"/>
<rect x="188" y="194" width="36" height="36" class="f-panel s-line thin"/>
<rect x="224" y="194" width="36" height="36" class="f-panel2 s-line thin"/>
<rect x="260" y="194" width="36" height="36" class="f-panel s-line thin"/>
<rect x="80" y="230" width="36" height="36" class="f-panel s-line thin"/>
<rect x="116" y="230" width="36" height="36" class="f-panel s-line thin"/>
<rect x="152" y="230" width="36" height="36" class="f-panel s-line thin"/>
<rect x="188" y="230" width="36" height="36" class="f-panel s-line thin"/>
<rect x="224" y="230" width="36" height="36" class="f-panel s-line thin"/>
<rect x="260" y="230" width="36" height="36" class="f-panel2 s-line thin"/>
<text x="94" y="42" class="tx-m">1</text>
<text x="130" y="42" class="tx-m">2</text>
<text x="166" y="42" class="tx-m">3</text>
<text x="202" y="42" class="tx-m">4</text>
<text x="238" y="42" class="tx-m">5</text>
<text x="274" y="42" class="tx-m">6</text>
<text x="62" y="72" class="tx-m">1</text>
<text x="62" y="108" class="tx-m">2</text>
<text x="62" y="144" class="tx-m">3</text>
<text x="62" y="180" class="tx-m">4</text>
<text x="62" y="216" class="tx-m">5</text>
<text x="62" y="252" class="tx-m">6</text>
<text x="232" y="108" class="tx-m tx-s">2→5</text>
<text x="124" y="216" class="tx-m tx-s">5→2</text>
<text x="330" y="70" class="tx tx-b">Per cell (ordered pair):</text>
<text x="330" y="94" class="tx-m">τ  — 1 path number</text>
<text x="330" y="114" class="tx-m">n̂  — 2 path numbers</text>
<text x="330" y="134" class="tx-m">|p| — 1 local number</text>
<text x="330" y="170" class="tx tx-b">N = 6:  30 cells</text>
<text x="330" y="192" class="tx-m">path  3·30 = 90</text>
<text x="330" y="212" class="tx-m">local 1·30 = 30</text>
</svg></fig>
<connect>Counting equations against unknowns, as in a linear system \(\mathbf A\mathbf x=\mathbf b\): here the number of rows grows like \(N^2\), while a node adds only a few unknowns of its own.</connect>
<derive>
<p><b>Goal:</b> count the numbers one shot delivers.</p>
<ol class="chain">
<li><div class="m">\[N\,(N-1)\ \text{ordered pairs}\ (i\to j),\ i\neq j\]</div><div class="why">Choose the emitter in \(N\) ways, then a different receiver in \(N-1\) ways. A pair \(i\to j\) and its reverse \(j\to i\) are counted separately: they are different data (<a href="#/p/2/2.6">2.6</a>), because the along-chord wind changes sign. There are \(N(N-1)/2\) distinct chords, each measured twice.</div></li>
<li><div class="m">\[\underbrace{\tau_{ij}}_{1}+\underbrace{\hat{\mathbf n}_{ij}}_{2}=3\ \text{path data},\qquad \underbrace{|\mathbf p_{ij}|}_{1}=1\ \text{local datum}\]</div><div class="why">From <a href="#/p/3/3.1">3.1</a>: the slowness vector has three components, a unit vector only two free numbers, so \(\hat{\mathbf n}_{ij}\) counts 2 and \(|\mathbf p_{ij}|\) counts 1. \(\tau\) and \(\hat{\mathbf n}\) integrate along the path, \(|\mathbf p|\) is local.</div></li>
<li><div class="m">\[N_{\mathrm{path}}=3\,N(N-1),\qquad N_{\mathrm{local}}=1\cdot N(N-1)\]</div><div class="why">Multiply the pairs by the numbers per pair: <a href="#/eq/20">(20)</a>. All pairs are measured in a single shot, because the nodes sound in distinct bands at the same time (<a href="#/p/3/3.2">3.2</a>); no sequence of \(N\) separate shots is needed.</div></li>
<li><div class="m">\[N=20:\quad N(N-1)=380,\quad N_{\mathrm{path}}=3\cdot380=1140,\quad N_{\mathrm{local}}=380\]</div><div class="why">Insert \(N=20\). Together \(1520=4N(N-1)\) numbers, the \(N_{\mathrm{data}}\) of <a href="#/eq/41">(41)</a>.</div></li>
<li><div class="m">\[N-1=19\ \text{local equations at each node, for 4 unknowns}\ (c,\mathbf U)\]</div><div class="why">Each receiver \(j\) records one \(|\mathbf p_{ij}|\) per other node: 19 equations <a href="#/eq/31">(31)</a> in \(c(\mathbf x_j)\) and the three components of \(\mathbf U(\mathbf x_j)\), so the node systems are strongly overdetermined. At least 4 arrivals are needed, and their directions must not all lie on one circle of the unit sphere (<a href="#/p/4/4.5">4.5</a>).</div></li>
</ol>
</derive>
<numbers><p>Growth \(\propto N^2\): \(N=5\): 20 pairs, 60 path + 20 local. \(N=10\): 90 pairs, 270 + 90. \(N=20\): 380 pairs, 1140 + 380. With a 4-element array per node, \(N=20\) means 80 microphones.</p></numbers>
<watch><ul><li>These are counts of numbers, not of independent pieces of information: chords overlap, and the unknowns are fields (<a href="#/p/6/6.1">6.1</a>).</li><li>Averaging over the window reduces the error of each datum, not the count.</li></ul></watch>
</step>
</part>`);
