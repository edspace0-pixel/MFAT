MFAT.addRef(String.raw`
<ref id="toolbox" title="Toolbox" icon="∇">

<group title="Statistics & turbulence">

<entry id="reynolds" title="Reynolds decomposition and stationarity" usedin="0.4 1.1 1.4 1.6 5.1" status="verified">
<oneline>Split a fluctuating field into its window mean and a zero-mean fluctuation, \(u=U+u'\). Averaging a product then leaves the mean product plus a covariance.</oneline>
<explain>
<p>For a signal \(u(\mathbf x,t)\) and a window of length \(T\), as in <a href="#/eq/35">(35)</a>:</p>
\[u=U+u',\qquad U=\overline{u}=\frac1T\int_{t_0}^{t_0+T}u\,\mathrm dt,\qquad \overline{u'}=0 .\]
<p>The last equation is not an assumption: \(\overline{u-U}=U-U=0\) by construction. The <b>Reynolds rules</b> for two fields \(a=A+a'\), \(b=B+b'\) and a constant \(k\):</p>
<ol>
<li>Linearity: \(\overline{ka+b}=kA+B\).</li>
<li>Averaging commutes with space derivatives and with line integrals: \(\overline{\partial_m a}=\partial_mA\), \(\overline{\int a\,\mathrm ds}=\int A\,\mathrm ds\). Hence \(\nabla\cdot\mathbf u=0\) gives \(\nabla\cdot\mathbf U=0\) (A6), and the first-order kernels of Part 4 return the mean field.</li>
<li>A mean factors out of an average: \(\overline{A\,b'}=A\,\overline{b'}=0\).</li>
<li><b>Products:</b> \(\overline{ab}=AB+\overline{a'b'}\). In particular \(\overline{a^{2}}=A^{2}+\sigma_a^{2}\).</li>
</ol>
<p>The covariance \(\overline{a'b'}\) is the only trace turbulence leaves in a quadratic average (in fluid mechanics: the Reynolds stress \(\rho\,\overline{u_i'u_j'}\)). In MFAT it appears in <a href="#/eq/37">(37)</a> as \(\overline{\operatorname{Cov}_{ij}(c,u_\parallel)}\) and \(\overline{\operatorname{Var}}\), of order \(\sigma^{2}/c_0\sim10^{-3}\ \mathrm{m/s}\): negligible (<a href="#/p/5/5.2">5.2</a>).</p>
<p><b>Stationarity</b> (A4): the statistics (mean, variance, covariance versus lag) do not depend on the window start \(t_0\). Then the long-run mean is the same for every window, and the window mean \(U=\overline u\) is an <i>unbiased estimate</i> of it, with the random error of <a href="#/r/toolbox/variance-of-mean">a time mean</a>. In real air this needs \(T_{\mathrm{int}}\ll T\ll\) the time of diurnal or synoptic trends, tested with <a href="#/p/5/5.4">sub-windows</a>.</p>
</explain>
<more title="Derivation of the product rule">
<ol class="chain">
<li><div class="m">\[ab=(A+a')(B+b')=AB+A\,b'+B\,a'+a'b'\]</div><div class="why">Insert the decomposition of both factors and multiply out. \(A\) and \(B\) are constants within the window (they do not depend on \(t\)).</div></li>
<li><div class="m">\[\overline{ab}=AB+A\,\overline{b'}+B\,\overline{a'}+\overline{a'b'}\]</div><div class="why">Average over the window; rule 1 (linearity), and \(\overline{AB}=AB\) because the average of a constant is that constant.</div></li>
<li><div class="m">\[\overline{ab}=AB+\overline{a'b'}\]</div><div class="why">\(\overline{a'}=\overline{b'}=0\). The cross terms vanish exactly, not only approximately, because the mean is taken over the same window that defines \(A\) and \(B\).</div></li>
</ol>
<p>The mean of a nonlinear function behaves the same way. For \(f(x)=1/(1+x)\) with fluctuating \(x=w/c_0\) (the slowness \(1/(c_0+w)=f/c_0\) that a travel time integrates, <a href="#/eq/36">(36)</a>), the second-order <a href="#/r/toolbox/taylor">Taylor expansion</a> \(f\approx1-x+x^{2}\) gives \(\overline{f}\approx1-\overline{x}+\overline{x^{2}}\), while \(f(\overline x)\approx1-\overline x+\overline x^{2}\): the mean of the inverse is <i>not</i> the inverse of the mean; the difference is \(\overline{x^{2}}-\overline x^{2}=\sigma_x^{2}\).</p>
</more>
<more title="Example: size of the turbulent bias">
<p>Wind fluctuations of \(\sigma_u=1\ \mathrm{m/s}\) about \(U=8\ \mathrm{m/s}\): \(\overline{u^{2}}=64+1=65\ \mathrm{m^{2}/s^{2}}\); the covariance changes the mean square by \(1.6\%\). In travel time, \(x=u_\parallel/c_0\) has \(\overline{x^{2}}=\sigma_u^{2}/c_0^{2}\), which in speed units is \(c_0\overline{x^{2}}=\sigma_u^{2}/c_0=1/340\approx3\times10^{-3}\ \mathrm{m/s}\). In (37) the along-chord variance \(\operatorname{Var}_{ij}\) is the scatter about the chord mean; for \(L\gg\ell\) its expectation is \(\sigma_u^{2}(1-2\ell/L)\), only slightly below \(\sigma_u^{2}\), so the term stays of order \(10^{-3}\ \mathrm{m/s}\). The mean crosswind term \(U_\perp^{2}/(2c_0)\approx0.09\ \mathrm{m/s}\) is a mean-field effect and is kept in the model.</p>
</more>
<connect>The Reynolds-averaged Navier–Stokes (RANS) equations of aerodynamics: average the equations of motion, and the nonlinear convection term leaves the Reynolds stress \(\overline{u_i'u_j'}\).</connect>
<watch><ul><li>The window mean \(U\) is a random variable that depends on \(T\) and \(t_0\); it equals the long-run mean only up to the error of <a href="#/eq/38">(38)</a>.</li><li>\(\overline{f(u)}\ne f(\overline u)\) for nonlinear \(f\): the bias is the covariance term, not zero.</li><li>\(\overline{\partial_tu}=[u(t_0{+}T)-u(t_0)]/T\) is small only for stationary signals; a trend does not average out.</li></ul></watch>
</entry>

<entry id="autocorrelation" title="Autocorrelation and integral scales" usedin="1.4 5.3" status="verified">
<oneline>\(\rho(\xi)\) says how long a fluctuation stays correlated with itself. Its integral \(T_{\mathrm{int}}\) is the memory time; Taylor's hypothesis makes it a length \(\ell\approx U\,T_{\mathrm{int}}\).</oneline>
<explain>
<p>For a stationary signal \(x(t)\) with mean \(\mu\) and variance \(\sigma^{2}\), the <b>autocorrelation function</b> is</p>
\[\rho(\xi)=\frac{\operatorname{Cov}\big(x(t),x(t+\xi)\big)}{\sigma^{2}}=\frac{\overline{x'(t)\,x'(t+\xi)}}{\overline{x'^{2}}},\qquad \rho(0)=1,\quad \rho(-\xi)=\rho(\xi),\quad |\rho|\le1 .\]
<p>It is the covariance of the signal with a copy of itself shifted by the lag \(\xi\), scaled so that perfect correlation is 1. Turbulence decorrelates: \(\rho\to0\) for large \(\xi\). The <b>integral time scale</b> is the area under the curve,</p>
\[T_{\mathrm{int}}=\int_0^{\infty}\rho(\xi)\,\mathrm d\xi .\]
<p>It is the width of a rectangle of height 1 with the same area. For the model \(\rho=e^{-\xi/\tau_c}\) one gets \(T_{\mathrm{int}}=\tau_c\). Values 10–40 s, as in A3 and A4, mean that samples closer than \(\sim T_{\mathrm{int}}\) are largely redundant (<a href="#/r/toolbox/variance-of-mean">variance of a mean</a>).</p>
<p>The same definition in space gives the <b>integral length scale</b> \(\ell=\int_0^\infty\rho(r)\,\mathrm dr\), the typical eddy size. It sets how fast a chord average \(\langle\cdot\rangle_{ij}\) averages turbulence out, \(\sim\sqrt{2\ell/L}\) in <a href="#/eq/39">(39)</a>.</p>
<p><b>Taylor's frozen-turbulence hypothesis:</b> if the mean wind \(U\) carries the eddies past the sensor faster than they change (\(\sigma_u/U\ll1\)), a time series at a fixed point is a space series along the wind. Then \(\rho_{\text{time}}(\xi)=\rho_{\text{space}}(U\xi)\) and \(\ell\approx U\,T_{\mathrm{int}}\).</p>
</explain>
<more title="Derivation of Taylor's relation">
<p>The condition: an eddy of size \(\ell\) changes on the time \(\ell/\sigma_u\) and passes the sensor in \(\ell/U\); the pattern is frozen if the second is much shorter. The same reasoning supports A3: during a transit of \(L/c\approx1\ \mathrm s\) the eddies move only \(U\cdot1\ \mathrm s\approx8\ \mathrm m\), small against \(\ell\approx50\ \mathrm m\), so each shot sees an almost frozen medium (<a href="#/p/1/1.4">1.4</a>).</p>
<ol class="chain">
<li><div class="m">\[q(\mathbf x,t)=q_0(\mathbf x-\mathbf U t)\ \Longrightarrow\ \partial_tq=-\mathbf U\cdot\nabla q\]</div><div class="why">Frozen pattern advected by a constant wind: the pattern \(q_0\) is shifted, not changed. The <i>chain rule</i> gives the time derivative. This is \(\mathrm Dq/\mathrm Dt=0\) of the <a href="#/r/toolbox/material-derivative">material derivative</a>.</div></li>
<li><div class="m">\[\operatorname{Cov}\big(q(\mathbf x,t),q(\mathbf x,t+\xi)\big)=\operatorname{Cov}\big(q_0(\mathbf y),q_0(\mathbf y-\mathbf U\xi)\big)\]</div><div class="why">Put \(\mathbf y=\mathbf x-\mathbf Ut\). A time lag \(\xi\) at a fixed point is a spatial shift \(\mathbf U\xi\) of the pattern.</div></li>
<li><div class="m">\[\rho_{\text{time}}(\xi)=\rho_{\text{space}}(U\xi)\ \Longrightarrow\ T_{\mathrm{int}}=\int_0^{\infty}\rho_{\text{space}}(U\xi)\,\mathrm d\xi=\frac{\ell}{U}\]</div><div class="why">Substitute \(r=U\xi\), \(\mathrm d\xi=\mathrm dr/U\) in the integral (valid for a spatial correlation measured along the wind).</div></li>
</ol>
</more>
<more title="Spectrum view: where the factor 2 T_int comes from">
<p>By the <b>Wiener–Khinchin theorem</b> the power spectral density is the Fourier transform of the autocovariance, \(S(f)=\sigma^{2}\int_{-\infty}^{\infty}\rho(\xi)\,e^{-2\pi if\xi}\,\mathrm d\xi\). At zero frequency, because \(\rho\) is even,</p>
\[S(0)=\sigma^{2}\int_{-\infty}^{\infty}\rho\,\mathrm d\xi=2\sigma^{2}T_{\mathrm{int}} .\]
<p>So \(2\sigma^{2}T_{\mathrm{int}}\) is the low-frequency level of the spectrum. A window mean is a boxcar filter with power response \(\operatorname{sinc}^{2}(\pi fT)\), so \(\operatorname{Var}(\overline x)=\int S(f)\operatorname{sinc}^{2}(\pi fT)\,\mathrm df\). The filter passes only \(|f|\lesssim1/T\ll1/T_{\mathrm{int}}\), where \(S\approx S(0)\), and \(\int\operatorname{sinc}^{2}(\pi fT)\,\mathrm df=1/T\); hence \(\operatorname{Var}(\overline x)\approx S(0)/T=2\sigma^{2}T_{\mathrm{int}}/T\), which is (38) (<a href="#/r/toolbox/variance-of-mean">variance of a mean</a>).</p>
</more>
<more title="Example: estimating T_int from data">
<p>Sample \(x_1,\dots,x_n\) at interval \(\Delta t\). The estimator is \(\hat\rho(k)=\sum_{m=1}^{n-k}x'_mx'_{m+k}\big/\sum_{m=1}^{n}x_m'^{2}\) with \(x'_m=x_m-\bar x\). Its noise is about \(1/\sqrt n\) at every lag, while the true \(\rho\) decays, so the tail of the sum adds noise but no signal. Practical rule: sum \(\hat\rho\) from lag 0 only up to the first zero crossing (or until it drops to \(\sim2/\sqrt n\)): \(\hat T_{\mathrm{int}}=\Delta t\big(\tfrac12+\sum_{k=1}^{k_0}\hat\rho(k)\big)\), the \(\tfrac12\) being the trapezoid-rule half weight at \(\xi=0\).</p>
<p>Numbers of the PDF: \(T_{\mathrm{int}}=20\ \mathrm s\), \(\ell=50\ \mathrm m\) are consistent with Taylor's relation for \(U=\ell/T_{\mathrm{int}}=2.5\ \mathrm{m/s}\). For \(U=8\ \mathrm{m/s}\) the same \(T_{\mathrm{int}}\) would mean \(\ell\approx160\ \mathrm m\), which is no longer \(\ll L=300\ \mathrm m\); the chord reduction \(\sqrt{2\ell/L}\) of (39) then loses its meaning (it would exceed 1).</p>
</more>
<connect>Signals and systems: white noise through a first-order low-pass with time constant \(\tau\) has \(\rho=e^{-|\xi|/\tau}\), so \(T_{\mathrm{int}}=\tau\), the system's memory.</connect>
<watch><ul><li>\(T_{\mathrm{int}}\) is an area, not the lag at which \(\rho\) first becomes small; for \(\rho=e^{-\xi/\tau_c}\) the two agree, for oscillating \(\rho\) they do not.</li><li>Taylor's relation holds along the mean wind and for \(\sigma_u\ll U\); in nearly calm air it fails and \(\ell\) must be estimated otherwise.</li></ul></watch>
</entry>

<entry id="variance-of-mean" title="Variance of a time mean, batch means" usedin="5.3 5.4" status="verified">
<oneline>A window mean of correlated data is as noisy as a mean of only \(T/(2T_{\mathrm{int}})\) independent samples. Batch means measure that noise from the data.</oneline>
<explain>
<p>Let \(x(t)\) be stationary with variance \(\sigma^{2}\) and autocorrelation \(\rho\) (<a href="#/r/toolbox/autocorrelation">autocorrelation</a>). The window mean \(\overline x\) has, as in <a href="#/eq/38">(38)</a>,</p>
\[\operatorname{Var}(\overline x)=\frac{\sigma^{2}}{T}\int_{-T}^{T}\Big(1-\frac{|\xi|}{T}\Big)\rho(\xi)\,\mathrm d\xi\;\approx\;\frac{\sigma^{2}}{T/(2T_{\mathrm{int}})}\qquad(T\gg T_{\mathrm{int}}).\]
<p>For independent samples the variance of a mean is \(\sigma^{2}/n\). Here \(n_{\mathrm{eff}}=T/(2T_{\mathrm{int}})\) plays the role of \(n\): one independent sample per \(2T_{\mathrm{int}}\), however fast one samples. The error falls only as \(1/\sqrt T\); faster sampling does not help once \(\Delta t\ll T_{\mathrm{int}}\).</p>
<p>Combined with the chord reduction \(\sqrt{2\ell/L}\) this gives the error (39) of an averaged datum, \(\sigma_{\overline D}\approx\sigma_u\sqrt{2\ell/L}\,\sqrt{2T_{\mathrm{int}}/T}\).</p>
<p><b>Batch means.</b> Cut the window into \(K\) sub-windows, each much longer than \(T_{\mathrm{int}}\). Their means \(d_1,\dots,d_K\) are nearly independent with a common variance \(s^{2}\), so \(\operatorname{Var}(\overline d)=s^{2}/K\), and the unbiased sample variance \(\frac1{K-1}\sum_k(d_k-\overline d)^{2}\) estimates \(s^{2}\). Hence</p>
\[\sigma_{\overline d}^{2}\approx\frac{1}{K(K-1)}\sum_{k=1}^{K}(d_k-\overline d)^{2},\]
<p>which is <a href="#/eq/40">(40)</a>. It needs no knowledge of \(\rho\) or \(T_{\mathrm{int}}\). The error bar \(\sigma_{\overline d}\) itself is uncertain by about \(1/\sqrt{2(K-1)}\) (32% for \(K=6\), Gaussian data), so \(K\approx5\)–\(10\); more, shorter sub-windows would violate \(T/K\gg T_{\mathrm{int}}\).</p>
</explain>
<more title="Derivation of the double integral (38)">
<p><b>Goal:</b> the variance of \(\overline x=\frac1T\int_0^Tx\,\mathrm dt\) in terms of \(\rho\).</p>
<ol class="chain">
<li><div class="m">\[\operatorname{Var}(\overline x)=\frac1{T^{2}}\int_0^T\!\!\int_0^T\operatorname{Cov}\big(x(t),x(t')\big)\,\mathrm dt\,\mathrm dt'\]</div><div class="why">The variance of a linear combination (here an integral) is the double sum of all covariances: \(\operatorname{Var}\sum a_ix_i=\sum_{i,j}a_ia_j\operatorname{Cov}(x_i,x_j)\), with \(a=1/T\).</div></li>
<li><div class="m">\[\operatorname{Cov}\big(x(t),x(t')\big)=\sigma^{2}\rho(t-t')\]</div><div class="why">Definition of \(\rho\) for a stationary signal: the covariance depends only on the lag \(\xi=t-t'\).</div></li>
<li><div class="m">\[\int_0^T\!\!\int_0^T\rho(t-t')\,\mathrm dt\,\mathrm dt'=\int_{-T}^{T}(T-|\xi|)\,\rho(\xi)\,\mathrm d\xi\]</div><div class="why">Change variables to \(\xi=t-t'\), keep \(t'\). For a fixed lag \(\xi\) the point \(t'\) must satisfy \(0\le t'\le T\) and \(0\le t'+\xi\le T\); this leaves an interval of length \(T-|\xi|\). Geometrically: the diagonal strips of the square \([0,T]^2\) are longest on the main diagonal.</div></li>
<li><div class="m">\[\operatorname{Var}(\overline x)=\frac{\sigma^{2}}{T}\int_{-T}^{T}\Big(1-\frac{|\xi|}{T}\Big)\rho(\xi)\,\mathrm d\xi\]</div><div class="why">Divide by \(T^{2}\) and insert step 2; this is the middle expression of (38).</div></li>
<li><div class="m">\[\approx\frac{\sigma^{2}}{T}\int_{-\infty}^{\infty}\rho\,\mathrm d\xi=\frac{\sigma^{2}}{T}\,2T_{\mathrm{int}}\]</div><div class="why">\(\rho\) is negligible for \(|\xi|\gtrsim5\,T_{\mathrm{int}}\), and \(5\,T_{\mathrm{int}}\ll T\). There the factor \(1-|\xi|/T\) is \(1\) up to a relative error \(\sim T_{\mathrm{int}}/T\), and the limits can be extended to \(\pm\infty\). \(\rho\) is even, so the integral is \(2\int_0^\infty\rho=2T_{\mathrm{int}}\).</div></li>
</ol>
<p>Check with \(\rho=e^{-|\xi|/\tau}\): the exact integral gives \(\operatorname{Var}(\overline x)=\frac{2\sigma^{2}\tau}{T}\big[1-\frac\tau T(1-e^{-T/\tau})\big]\). For \(\tau=20\ \mathrm s\), \(T=1800\ \mathrm s\) the bracket is \(0.989\), an error of 1.1% in (38).</p>
</more>
<more title="Example: how many independent samples?">
<p>\(T=30\ \mathrm{min}=1800\ \mathrm s\), \(T_{\mathrm{int}}=20\ \mathrm s\): \(n_{\mathrm{eff}}=1800/40=45\). With \(\sigma=1\ \mathrm{m/s}\): \(\sigma_{\overline x}=1/\sqrt{45}=0.15\ \mathrm{m/s}\). The chord factor \(\sqrt{2\ell/L}=\sqrt{100/300}=0.58\) (\(\ell=50\ \mathrm m\), \(L=300\ \mathrm m\)) brings this to \(0.086\approx0.09\ \mathrm{m/s}\), the value of (39).</p>
<p>A naive estimate from 1800 samples at \(\Delta t=1\ \mathrm s\), \(\sigma/\sqrt n=0.024\ \mathrm{m/s}\), is wrong by the factor \(\sqrt{\Delta t/(2T_{\mathrm{int}})}=0.16\): it is six times too optimistic. Batch means with \(K=6\) sub-windows of \(300\ \mathrm s=15\,T_{\mathrm{int}}\) each: \(s^{2}=\sigma^{2}\,2T_{\mathrm{int}}/300\), \(s=0.37\ \mathrm{m/s}\), \(s/\sqrt6=0.15\ \mathrm{m/s}\), in agreement with the formula.</p>
</more>
<connect>The standard error \(\sigma/\sqrt n\) of statistics, with \(n\) replaced by \(n_{\mathrm{eff}}\). For sums of correlated variables, positive correlation reduces the information per sample.</connect>
<watch><ul><li>Positive correlation (\(\rho\gt0\)) makes the mean <i>less</i> certain than the iid formula says. Never use \(\sigma/\sqrt{n}\) with \(n\) the number of samples.</li><li>Batches shorter than a few \(T_{\mathrm{int}}\) are still correlated and give an error bar that is too small.</li><li>A trend in the data inflates the batch scatter; this is exactly the stationarity test of <a href="#/p/5/5.4">5.4</a>.</li></ul></watch>
</entry>

</group>

<group title="Inverse problems & numerics">

<entry id="least-squares" title="Linear least squares" usedin="3.3 4.5 5.4 6.1 7.3 8.4 8.6" status="verified">
<oneline>Solve an overdetermined \(\mathbf d\approx\mathbf G\mathbf m\) by minimising the squared misfit; the minimiser solves the normal equations \(\mathbf G^{\mathsf T}\mathbf G\,\mathbf m=\mathbf G^{\mathsf T}\mathbf d\).</oneline>
<explain>
<p>With more data than unknowns, \(\mathbf G\in\mathbb R^{n\times p}\), \(n\gt p\), no \(\mathbf m\) fits exactly. Choose the one with the smallest misfit:</p>
\[\hat{\mathbf m}=\arg\min_{\mathbf m}\ \|\mathbf d-\mathbf G\mathbf m\|^{2}\quad\Longleftrightarrow\quad\mathbf G^{\mathsf T}\mathbf G\,\hat{\mathbf m}=\mathbf G^{\mathsf T}\mathbf d .\]
<p>Geometrically, \(\mathbf G\hat{\mathbf m}\) is the orthogonal projection of \(\mathbf d\) onto the column space of \(\mathbf G\); the residual is orthogonal to every column, \(\mathbf G^{\mathsf T}(\mathbf d-\mathbf G\hat{\mathbf m})=\mathbf 0\).</p>
<p><b>Rank.</b> The solution is unique iff \(\mathbf G\) has full column rank, \(\operatorname{rank}\mathbf G=p\), i.e. its null space is \(\{\mathbf 0\}\). Any \(\mathbf m_0\ne\mathbf 0\) with \(\mathbf G\mathbf m_0=\mathbf 0\) can be added to a solution without changing a single predicted datum. In MFAT such null vectors are the blind spots: gradient fields between the nodes (<a href="#/p/6/6.2">6.2</a>), and for the node system <a href="#/eq/31">(31)</a> a tilt that trades \(c\) against \(\mathbf U\) when all directions lie on one circle (<a href="#/p/4/4.5">4.5</a>).</p>
<p><b>Weighted least squares.</b> For noise with covariance \(\mathbf C_d\), minimise \((\mathbf d-\mathbf G\mathbf m)^{\mathsf T}\mathbf C_d^{-1}(\mathbf d-\mathbf G\mathbf m)\):</p>
\[\hat{\mathbf m}=(\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf G)^{-1}\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf d,\qquad\operatorname{Cov}(\hat{\mathbf m})=(\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf G)^{-1}.\]
<p>Precise data count more. By the <b>Gauss–Markov theorem</b> this is the best linear unbiased estimator (smallest covariance among all unbiased linear estimators); for Gaussian noise it is also the maximum-likelihood estimator. Equivalently, "whiten" first: with \(\mathbf C_d=\mathbf L\mathbf L^{\mathsf T}\) solve the ordinary problem for \(\mathbf L^{-1}\mathbf d\) and \(\mathbf L^{-1}\mathbf G\).</p>
</explain>
<more title="Conditioning and the SVD">
<p>With the singular values \(\sigma_1\ge\dots\ge\sigma_p\gt0\) of \(\mathbf G\), the condition number is \(\kappa=\sigma_1/\sigma_p\). Noise in \(\mathbf d\) along the weakest singular direction is amplified by \(1/\sigma_p\) in \(\hat{\mathbf m}\). Forming \(\mathbf G^{\mathsf T}\mathbf G\) squares it, \(\kappa(\mathbf G^{\mathsf T}\mathbf G)=\kappa^{2}\); numerically one solves with QR or SVD instead. A nearly rank-deficient \(\mathbf G\) is what <a href="#/r/toolbox/bayes-gauss">regularisation</a> repairs.</p>
</more>
<more title="Derivation of the normal equations">
<ol class="chain">
<li><div class="m">\[J(\mathbf m)=(\mathbf d-\mathbf G\mathbf m)^{\mathsf T}(\mathbf d-\mathbf G\mathbf m)=\mathbf d^{\mathsf T}\mathbf d-2\,\mathbf m^{\mathsf T}\mathbf G^{\mathsf T}\mathbf d+\mathbf m^{\mathsf T}\mathbf G^{\mathsf T}\mathbf G\,\mathbf m\]</div><div class="why">Expand the squared norm; \(\mathbf d^{\mathsf T}\mathbf G\mathbf m\) is a scalar and equals its transpose \(\mathbf m^{\mathsf T}\mathbf G^{\mathsf T}\mathbf d\).</div></li>
<li><div class="m">\[\nabla_{\mathbf m}J=-2\,\mathbf G^{\mathsf T}\mathbf d+2\,\mathbf G^{\mathsf T}\mathbf G\,\mathbf m=\mathbf 0\]</div><div class="why">Gradient of a quadratic form: \(\nabla(\mathbf a^{\mathsf T}\mathbf m)=\mathbf a\), \(\nabla(\mathbf m^{\mathsf T}\mathbf H\mathbf m)=2\mathbf H\mathbf m\) for symmetric \(\mathbf H\). Set it to zero at the minimum.</div></li>
<li><div class="m">\[\mathbf G^{\mathsf T}\mathbf G\,\hat{\mathbf m}=\mathbf G^{\mathsf T}\mathbf d\]</div><div class="why">Rearrange. The Hessian \(2\mathbf G^{\mathsf T}\mathbf G\) is positive semi-definite (\(\mathbf v^{\mathsf T}\mathbf G^{\mathsf T}\mathbf G\mathbf v=\|\mathbf G\mathbf v\|^{2}\ge0\)), so every stationary point is a minimum; positive definite iff \(\mathbf G\) has full column rank, then \(\hat{\mathbf m}\) is unique.</div></li>
<li><div class="m">\[\operatorname{Cov}(\hat{\mathbf m})=\mathbf H^{-1}\mathbf G^{\mathsf T}\,\sigma^{2}\mathbf I\,\mathbf G\mathbf H^{-1}=\sigma^{2}\mathbf H^{-1},\quad\mathbf H=\mathbf G^{\mathsf T}\mathbf G\]</div><div class="why">\(\hat{\mathbf m}=\mathbf H^{-1}\mathbf G^{\mathsf T}\mathbf d\) is linear in \(\mathbf d\), and \(\operatorname{Cov}(\mathbf A\mathbf d)=\mathbf A\operatorname{Cov}(\mathbf d)\mathbf A^{\mathsf T}\); here for independent noise of variance \(\sigma^{2}\).</div></li>
</ol>
</more>
<more title="Example: a node as a virtual anemometer">
<p>Node system <a href="#/eq/31">(31)</a> in 2D: unknowns \((c,U_x,U_y)\), rows \((1,\cos\theta_i,\sin\theta_i)\), data noise \(\sigma\). Three directions \(\theta=0^\circ,120^\circ,240^\circ\) give \(\mathbf G^{\mathsf T}\mathbf G=\operatorname{diag}(3,\tfrac32,\tfrac32)\), \(\kappa=\sqrt2\), and standard deviations \(0.58\sigma\) for \(c\), \(0.82\sigma\) for each wind component. Three directions within \(\pm10^\circ\) (a narrow cone of arrivals) give \(\kappa\approx280\); the errors are \(80\sigma\) for \(c\) and for \(U_x\) (the two are almost interchangeable, as \(\cos\theta\approx1\)). With \(\sigma=0.5\ \mathrm{m/s}\) the estimate of \(c\) is useless (\(\pm40\ \mathrm{m/s}\)). Directions must be spread, as in <a href="#/p/6/6.3">6.3</a>.</p>
</more>
<connect>Linear algebra: projection onto the column space, the pseudo-inverse and the SVD. The normal equations are the same stationarity condition as in the calculus of several variables.</connect>
<watch><ul><li>Least squares is exact only for a linear model; MFAT's nonlinear second-order terms are handled in Part 8.</li><li>A small residual does not mean a good model: a rank-deficient \(\mathbf G\) fits equally well with a wild \(\mathbf m\).</li><li>The minimum-norm and the regularised solutions are not "the" least-squares solution; they select one among the (near-)minimisers.</li></ul></watch>
</entry>

<entry id="bayes-gauss" title="Gaussian prior and posterior (Tikhonov)" usedin="7.3 8.5" status="verified">
<oneline>A Gaussian prior times a Gaussian likelihood is again Gaussian. Its mean is the Tikhonov-regularised least-squares solution, its covariance the error of the estimate.</oneline>
<explain>
<p><b>Bayes' theorem:</b> \(p(\mathbf m\,|\,\mathbf d)\propto p(\mathbf d\,|\,\mathbf m)\,p(\mathbf m)\), posterior \(\propto\) likelihood \(\times\) prior. With the noise model of <a href="#/eq/44">(44)</a> and a prior \(\mathbf m\sim\mathcal N(\mathbf 0,\mathbf C_m)\):</p>
\[p(\mathbf m\,|\,\mathbf d)\ \propto\ \exp\!\Big[-\tfrac12(\mathbf d-\mathbf G\mathbf m)^{\mathsf T}\mathbf C_d^{-1}(\mathbf d-\mathbf G\mathbf m)-\tfrac12\,\mathbf m^{\mathsf T}\mathbf C_m^{-1}\mathbf m\Big].\]
<p>The exponent is quadratic in \(\mathbf m\). <b>Completing the square</b> brings it to \(-\tfrac12(\mathbf m-\hat{\mathbf m})^{\mathsf T}\mathbf C_{\mathrm{post}}^{-1}(\mathbf m-\hat{\mathbf m})\): a Gaussian with</p>
\[\mathbf C_{\mathrm{post}}=\big(\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf G+\mathbf C_m^{-1}\big)^{-1},\qquad\hat{\mathbf m}=\mathbf C_{\mathrm{post}}\,\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf d,\]
<p>which is <a href="#/eq/45">(45)</a>. Data precision \(\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf G\) and prior precision \(\mathbf C_m^{-1}\) simply <i>add</i>. The mean is also the <b>maximum a posteriori</b> (MAP) point, the minimiser of</p>
\[J(\mathbf m)=(\mathbf d-\mathbf G\mathbf m)^{\mathsf T}\mathbf C_d^{-1}(\mathbf d-\mathbf G\mathbf m)+\mathbf m^{\mathsf T}\mathbf C_m^{-1}\mathbf m ,\]
<p>i.e. weighted <a href="#/r/toolbox/least-squares">least squares</a> plus a penalty. This is <b>Tikhonov regularisation</b>: the penalty makes \(\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf G+\mathbf C_m^{-1}\) invertible even when \(\mathbf G\) is rank-deficient, provided no nonzero \(\mathbf m\) is both unseen (\(\mathbf G\mathbf m=\mathbf 0\)) and free of penalty (\(\mathbf D_{\mathrm{rough}}\mathbf m=\mathbf 0\)); null-space components of \(\mathbf m\) are then set by the prior alone.</p>
</explain>
<more title="The prior weight γ">
<p>With \(\mathbf C_m^{-1}=\gamma\mathbf D_{\mathrm{rough}}\) the penalty is \(\gamma\,\mathbf m^{\mathsf T}\mathbf D_{\mathrm{rough}}\mathbf m\), a roughness of the field, e.g. \(\int|\nabla^{2}\psi|^{2}\mathrm dV\). \(\gamma\) is the prior precision (1/variance of the roughness): \(\gamma\to0\) gives pure least squares (noise-fitting, wild fields); \(\gamma\to\infty\) gives the smoothest field regardless of the data. For \(\mathbf C_d=\sigma^{2}\mathbf I\), the classical Tikhonov parameter is \(\lambda=\sigma^{2}\gamma\). \(\gamma\) is chosen by <a href="#/r/toolbox/cross-validation">leave-out prediction</a>.</p>
</more>
<more title="Completing the square, step by step">
<ol class="chain">
<li><div class="m">\[-2\ln p=\mathbf m^{\mathsf T}\mathbf A\,\mathbf m-2\,\mathbf b^{\mathsf T}\mathbf m+\text{const},\quad\mathbf A=\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf G+\mathbf C_m^{-1},\ \ \mathbf b=\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf d\]</div><div class="why">Expand both quadratic forms in the exponent; terms without \(\mathbf m\) (\(\mathbf d^{\mathsf T}\mathbf C_d^{-1}\mathbf d\)) go into the constant, which only fixes the normalisation. \(\mathbf A\) is symmetric as \(\mathbf C_d,\mathbf C_m\) are.</div></li>
<li><div class="m">\[\mathbf m^{\mathsf T}\mathbf A\,\mathbf m-2\,\mathbf b^{\mathsf T}\mathbf m=(\mathbf m-\mathbf A^{-1}\mathbf b)^{\mathsf T}\mathbf A\,(\mathbf m-\mathbf A^{-1}\mathbf b)-\mathbf b^{\mathsf T}\mathbf A^{-1}\mathbf b\]</div><div class="why">Complete the square, as for \(ax^{2}-2bx=a(x-b/a)^{2}-b^{2}/a\). Check by expanding the right side: the cross terms give \(-2\mathbf b^{\mathsf T}\mathbf m\), the constant cancels.</div></li>
<li><div class="m">\[p(\mathbf m\,|\,\mathbf d)\propto\exp\!\big[-\tfrac12(\mathbf m-\hat{\mathbf m})^{\mathsf T}\mathbf A\,(\mathbf m-\hat{\mathbf m})\big],\quad\hat{\mathbf m}=\mathbf A^{-1}\mathbf b\]</div><div class="why">The leftover constant \(-\mathbf b^{\mathsf T}\mathbf A^{-1}\mathbf b\) is independent of \(\mathbf m\) and is absorbed in the normalisation. Compare with the Gaussian density \(\exp[-\tfrac12(\mathbf m-\boldsymbol\mu)^{\mathsf T}\mathbf C^{-1}(\mathbf m-\boldsymbol\mu)]\): mean \(\boldsymbol\mu=\hat{\mathbf m}\), covariance \(\mathbf C_{\mathrm{post}}=\mathbf A^{-1}\). This is (45).</div></li>
</ol>
<p>Equivalent data-space form (push-through identity): \(\hat{\mathbf m}=\mathbf C_m\mathbf G^{\mathsf T}(\mathbf G\mathbf C_m\mathbf G^{\mathsf T}+\mathbf C_d)^{-1}\mathbf d\). It needs a solve of the size of the data (\(n\)) rather than of the model (\(p\)); use whichever is smaller.</p>
</more>
<more title="Example: one unknown, one datum">
<p>Datum \(d=m+\varepsilon\), \(\sigma_d=0.5\ \mathrm{m/s}\); prior \(m\sim\mathcal N(0,\sigma_m^{2})\), \(\sigma_m=1\ \mathrm{m/s}\). Precisions: data \(1/0.25=4\), prior \(1\). Posterior precision \(4+1=5\), so \(\sigma_{\mathrm{post}}=1/\sqrt5=0.45\ \mathrm{m/s}\), below both \(0.5\) and \(1\). Posterior mean \(\hat m=\frac{4}{5}\,d=0.8\,d\): the estimate is pulled 20% toward the prior mean. In many dimensions this "shrinkage" acts per singular direction with the filter factor \(\sigma_k^{2}/(\sigma_k^{2}+\lambda)\) (<a href="#/r/toolbox/least-squares">SVD</a>): well-measured combinations pass, poorly measured ones are damped.</p>
</more>
<connect>Estimation theory: this is the Kalman/Wiener update in one batch step; ridge regression in statistics is the case \(\mathbf D_{\mathrm{rough}}=\mathbf I\).</connect>
<watch><ul><li>The prior mean \(\mathbf 0\) means \(\delta c=0\) and zero wind: estimates shrink toward it where data are weak.</li><li>\(\mathbf C_{\mathrm{post}}\) is only as honest as \(\mathbf C_d\) and the prior: error bars (40) that are too small make it too small.</li><li>A roughness matrix is only semi-definite (constant and linear fields cost nothing), so the prior of (45) is improper and \(\mathbf C_m\) itself does not exist. (45) uses only \(\mathbf C_m^{-1}\) and holds under the condition above.</li></ul></watch>
</entry>

<entry id="resolution-matrix" title="Posterior covariance and resolution matrix" usedin="7.4 9.3" status="verified">
<oneline>\(\mathbf C_{\mathrm{post}}\) says how noisy the estimate is. The resolution matrix \(\mathbf R\) says how the true field is blurred into it: \(\mathbb E[\hat{\mathbf m}]=\mathbf R\,\mathbf m_{\mathrm{true}}\).</oneline>
<explain>
<p>Two different questions about an estimate \(\hat{\mathbf m}\) from <a href="#/r/toolbox/bayes-gauss">(45)</a>:</p>
<ul>
<li><b>Error:</b> how far is it from the truth? Answer: \(\mathbf C_{\mathrm{post}}\), the covariance of \(\hat{\mathbf m}-\mathbf m\) (noise scatter plus blur, see below). Mapped through the basis, \(\boldsymbol\phi_m^{\mathsf T}\mathbf C_{\mathrm{post}}\boldsymbol\phi_m\) with all its off-diagonal entries, it is the error map of <a href="#/eq/46">(46)</a>.</li>
<li><b>Bias / blur:</b> what does it return when there is <i>no</i> noise? Insert \(\mathbf d=\mathbf G\mathbf m_{\mathrm{true}}+\boldsymbol\epsilon\) with \(\mathbb E\boldsymbol\epsilon=\mathbf 0\):</li>
</ul>
\[\mathbb E[\hat{\mathbf m}]=\mathbf C_{\mathrm{post}}\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf G\,\mathbf m_{\mathrm{true}}=\mathbf R\,\mathbf m_{\mathrm{true}},\qquad\mathbf R=\mathbf I-\mathbf C_{\mathrm{post}}\mathbf C_m^{-1}.\]
<p>Reading \(\mathbf R\): <b>row \(k\)</b> is an averaging kernel, \(\hat m_k=\sum_lR_{kl}\,m_l\), a weighted average of the true coefficients around \(k\). <b>Column \(l\)</b> is the <b>point-spread function</b>: the estimate obtained when the truth is a single spike at \(l\) (\(\mathbf m_{\mathrm{true}}=\mathbf e_l\)). A perfectly resolved parameter has \(\mathbf R=\mathbf I\) there. Since \(\mathbf R\) factors through \(\mathbf G\), it has rank at most \(\operatorname{rank}\mathbf G\): a combination of parameters that no datum sees (null space) is returned as 0, and \(\operatorname{tr}\mathbf R\) is the effective number of resolved parameters.</p>
</explain>
<more title="Trade-off and the checkerboard test">
<p><b>Trade-off.</b> Raising \(\gamma\) lowers the variance (\(\mathbf C_{\mathrm{post}}\) shrinks) but spreads \(\mathbf R\) (more blur and shrinkage); lowering it does the opposite. No choice gives \(\mathbf R=\mathbf I\) and small variance at once unless the data are rich.</p>
<p><b>Checkerboard test.</b> Choose \(\mathbf m_{\mathrm{test}}\) as alternating \(\pm1\) cells of the target size \(\Delta\), compute synthetic data \(\mathbf d=\mathbf G\,\mathbf m_{\mathrm{test}}\) (add noise of the real size), run the real inversion, and plot \(\hat{\mathbf m}\). Without noise this displays \(\mathbf R\,\mathbf m_{\mathrm{test}}\). Where the sign pattern returns with amplitude near 1, scale \(\Delta\) is resolved; where it is smeared, faint or has changed sign, it is not (<a href="#/p/9/9.3">9.3</a>).</p>
</more>
<more title="Derivation of R and its identity">
<ol class="chain">
<li><div class="m">\[\hat{\mathbf m}=\mathbf C_{\mathrm{post}}\mathbf G^{\mathsf T}\mathbf C_d^{-1}(\mathbf G\mathbf m_{\mathrm{true}}+\boldsymbol\epsilon)\]</div><div class="why">Insert the data model (44) into the estimator (45).</div></li>
<li><div class="m">\[\mathbb E[\hat{\mathbf m}]=\mathbf R\,\mathbf m_{\mathrm{true}},\qquad\operatorname{Cov}(\hat{\mathbf m})=\mathbf C_{\mathrm{post}}\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf G\,\mathbf C_{\mathrm{post}}=\mathbf R\,\mathbf C_{\mathrm{post}}\]</div><div class="why">The expectation is linear and \(\mathbb E\boldsymbol\epsilon=\mathbf 0\), which gives \(\mathbf R\). For the covariance use \(\operatorname{Cov}(\mathbf A\boldsymbol\epsilon)=\mathbf A\mathbf C_d\mathbf A^{\mathsf T}\) with \(\mathbf A=\mathbf C_{\mathrm{post}}\mathbf G^{\mathsf T}\mathbf C_d^{-1}\).</div></li>
<li><div class="m">\[\mathbf C_{\mathrm{post}}\big(\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf G+\mathbf C_m^{-1}\big)=\mathbf I\ \Longrightarrow\ \mathbf R=\mathbf I-\mathbf C_{\mathrm{post}}\mathbf C_m^{-1}\]</div><div class="why">Definition of \(\mathbf C_{\mathrm{post}}\) as an inverse; move the prior term to the other side.</div></li>
<li><div class="m">\[\mathbb E\big[(\hat{\mathbf m}-\mathbf m)(\hat{\mathbf m}-\mathbf m)^{\mathsf T}\big]=\underbrace{\mathbf C_{\mathrm{post}}\mathbf C_m^{-1}\mathbf C_{\mathrm{post}}}_{\text{blur}}+\underbrace{\mathbf R\,\mathbf C_{\mathrm{post}}}_{\text{noise}}=\mathbf C_{\mathrm{post}}\]</div><div class="why">\(\hat{\mathbf m}-\mathbf m=(\mathbf R-\mathbf I)\mathbf m+\mathbf A\boldsymbol\epsilon\) with \(\mathbf R-\mathbf I=-\mathbf C_{\mathrm{post}}\mathbf C_m^{-1}\); average over the prior \(\mathbf m\sim\mathcal N(\mathbf 0,\mathbf C_m)\) and the noise (independent, so no cross terms). Factor out \(\mathbf C_{\mathrm{post}}\) on both sides: the middle is \(\mathbf C_m^{-1}+\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf G=\mathbf C_{\mathrm{post}}^{-1}\). So the noise part alone, \(\mathbf R\,\mathbf C_{\mathrm{post}}\), is smaller than \(\mathbf C_{\mathrm{post}}\).</div></li>
</ol>
<p><b>Example with two cells.</b> One datum averages both cells, \(\mathbf G=(1\ \ 1)\), \(\mathbf C_d=1\), prior \(\mathbf C_m^{-1}=\gamma\mathbf I\). Then \(\mathbf C_{\mathrm{post}}^{-1}=\begin{pmatrix}1+\gamma&1\\1&1+\gamma\end{pmatrix}\), and \(\mathbf R=\frac1{2+\gamma}\begin{pmatrix}1&1\\1&1\end{pmatrix}\): every row is the average of the two cells, the point-spread function of cell 1 puts equal amplitude into cell 2 (the datum cannot tell them apart), and \(\operatorname{tr}\mathbf R=2/(2+\gamma)\lt1\): one datum resolves at most one parameter, and the prior shrinks it. For \(\gamma\to0\): \(\mathbf R=\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix}\), the projector onto the one visible combination.</p>
</more>
<connect>Linear algebra: as \(\gamma\to0\), \(\mathbf R\) tends to a projector with kernel \(\operatorname{null}\mathbf G\) (\(\mathbf I\) at full column rank); for \(\gamma\gt0\) its eigenvalues lie in \([0,1]\): it projects and shrinks.</connect>
<watch><ul><li>A good checkerboard says only that <i>that</i> pattern, at that scale and phase, is recovered; it can be too optimistic. Inspect also a few point-spread columns, especially near the edge of the node array.</li><li>\(\mathbf R\) depends on the geometry, \(\mathbf C_d\) and \(\gamma\), not on the data values: with an assumed \(\mathbf C_d\) it can be computed before any measurement (flight planning).</li></ul></watch>
</entry>

<entry id="cross-validation" title="Leave-out cross-validation" usedin="7.4 7.5 9.3" status="verified">
<oneline>Hide part of the data, fit the rest, predict the hidden part. The prior weight \(\gamma\) (or resolution) with the smallest prediction error wins.</oneline>
<explain>
<p>A fit always matches the data it was fitted to; a large \(\gamma^{-1}\) (weak prior) can even match the noise. Only <i>unseen</i> data tell whether the model generalises. <b>Procedure</b> (K-fold cross-validation):</p>
<ol>
<li>Split the data into \(K\) groups (typically 5–10).</li>
<li>For each trial value of \(\gamma\): leave out group \(k\), compute \(\hat{\mathbf m}_{(k)}\) from the rest by <a href="#/eq/45">(45)</a>, predict \(\mathbf d_k^{\mathrm{pred}}=\mathbf G_k\hat{\mathbf m}_{(k)}\).</li>
<li>Score with the noise-weighted prediction error</li>
</ol>
\[E_{\mathrm{cv}}(\gamma)=\frac1{n}\sum_k\big(\mathbf d_k-\mathbf G_k\hat{\mathbf m}_{(k)}\big)^{\mathsf T}\mathbf C_{d,k}^{-1}\big(\mathbf d_k-\mathbf G_k\hat{\mathbf m}_{(k)}\big),\qquad n=\text{number of hidden data}.\]
<p>Choose \(\gamma\) at the minimum of \(E_{\mathrm{cv}}\). It has a U-shape: too weak a prior overfits, too strong a prior underfits. In the same way the resolution (basis size) is increased while the error keeps falling (<a href="#/p/7/7.5">stages of 7.5</a>).</p>
<p><b>Leave out whole pairs.</b> All data of one chord share almost the same kernel; removing one and keeping its twin tests nothing. So the groups are whole reciprocal pairs (or whole nodes, a harder test). The same prediction errors also test the error bars (below).</p>
</explain>
<more title="Consistency check of model and error bars">
<p> The expected covariance of the prediction error of group \(k\) is noise plus the uncertainty of the fitted field at those chords, \(\mathbf S_k=\mathbf C_{d,k}+\mathbf G_k\mathbf C_{\mathrm{post},(k)}\mathbf G_k^{\mathsf T}\). If model and error bars (<a href="#/eq/40">(40)</a>) are right, \(\chi^{2}_{\mathrm{cv}}=\frac1n\sum_k\mathbf r_k^{\mathsf T}\mathbf S_k^{-1}\mathbf r_k\approx1\) with \(\mathbf r_k=\mathbf d_k-\mathbf G_k\hat{\mathbf m}_{(k)}\). Much larger: the error bars are too small or the model (straight chords, A1) is wrong. Much smaller: the error bars are too large. This is the verification test of <a href="#/p/9/9.3">9.3</a>.</p>
</more>
<more title="Leave-one-out without refitting">
<p>For the whitened linear problem \(\mathbf y=\mathbf X\mathbf m\) with penalty \(\mathbf m^{\mathsf T}\mathbf P\mathbf m\) let \(\mathbf B=\mathbf X^{\mathsf T}\mathbf X+\mathbf P\), hat matrix \(\mathbf H=\mathbf X\mathbf B^{-1}\mathbf X^{\mathsf T}\) (it maps data to fitted data). Then the leave-one-out residual is</p>
\[y_i-\mathbf x_i^{\mathsf T}\hat{\mathbf m}_{(i)}=\frac{y_i-\hat y_i}{1-H_{ii}} .\]
<ol class="chain">
<li><div class="m">\[(\mathbf B-\mathbf x_i\mathbf x_i^{\mathsf T})^{-1}=\mathbf B^{-1}+\frac{\mathbf B^{-1}\mathbf x_i\mathbf x_i^{\mathsf T}\mathbf B^{-1}}{1-H_{ii}}\]</div><div class="why"><b>Sherman–Morrison formula</b> for the inverse of a rank-one update; leaving out datum \(i\) removes \(\mathbf x_i\mathbf x_i^{\mathsf T}\) from \(\mathbf X^{\mathsf T}\mathbf X\), and \(H_{ii}=\mathbf x_i^{\mathsf T}\mathbf B^{-1}\mathbf x_i\).</div></li>
<li><div class="m">\[\mathbf x_i^{\mathsf T}\hat{\mathbf m}_{(i)}=\mathbf x_i^{\mathsf T}(\mathbf B-\mathbf x_i\mathbf x_i^{\mathsf T})^{-1}(\mathbf X^{\mathsf T}\mathbf y-\mathbf x_iy_i)=\frac{\hat y_i-H_{ii}y_i}{1-H_{ii}}\]</div><div class="why">Insert step 1 and \(\mathbf B^{-1}\mathbf X^{\mathsf T}\mathbf y=\hat{\mathbf m}\), \(\mathbf x_i^{\mathsf T}\hat{\mathbf m}=\hat y_i\); the two terms combine as \((\hat y_i-H_{ii}y_i)\,[1+H_{ii}/(1-H_{ii})]\).</div></li>
<li><div class="m">\[y_i-\mathbf x_i^{\mathsf T}\hat{\mathbf m}_{(i)}=\frac{y_i(1-H_{ii})-\hat y_i+H_{ii}y_i}{1-H_{ii}}=\frac{y_i-\hat y_i}{1-H_{ii}}\]</div><div class="why">Subtract from \(y_i\) and simplify.</div></li>
</ol>
<p>The sum of the squares of these residuals is Allen's <b>PRESS</b> statistic. Check with the simplest case, estimating one mean from \(n\) data (no prior): \(H_{ii}=1/n\), residual factor \(n/(n-1)\); directly, \(d_i-\frac{S-d_i}{n-1}=\frac{n}{n-1}(d_i-\bar d)\) with \(S=\sum d\) ✓. For \(n=5\) the leave-out error is 25% larger than the fit residual. This avoids \(n\) refits; for \(K\)-fold with whole pairs one refits \(K\) times.</p>
</more>
<connect>Statistics and machine learning: the training error is optimistic, the test error is the honest one. Regularisation strength is a hyper-parameter chosen on validation data.</connect>
<watch><ul><li>Leaving out one datum of a strongly correlated set rewards overfitting. Split by pair or by region.</li><li>Cross-validation selects the best predictor of <i>chord data</i>; it does not prove the field is right where no chord passes (see the resolution matrix and the extrapolation outside the hull, <a href="#/p/6/6.3">6.3</a>).</li></ul></watch>
</entry>

<entry id="basis-functions" title="Basis functions and quadrature" usedin="7.1 7.2 8.2 8.6" status="verified">
<oneline>Represent a field by finitely many coefficients, \(f=\sum_kf_k\psi_k\). B-splines are local and smooth; Fourier modes are global. Gauss–Legendre quadrature evaluates each kernel integral along a chord.</oneline>
<explain>
<p>A <b>basis</b> \(\{\psi_k\}\) reduces an unknown function to coefficients \(f_k\) (<a href="#/eq/43">(43)</a>). Every kernel is linear, so the matrix entry is the kernel applied to the field of one coefficient, \(G_{nk}=\mathcal K_n[\boldsymbol\phi_k]\) (<a href="#/eq/44">(44)</a>): \(\psi_k\) for \(\delta c\), \(\nabla\times(\psi_k\,\hat{\mathbf e}_a)\) for the wind from component \(a\) of \(\boldsymbol\Psi\).</p>
<p><b>B-splines</b> (basis splines) of degree \(p\) on a knot grid with spacing \(h\) are piecewise polynomials of degree \(p\), joined smoothly (\(C^{p-1}\)). The cubic one has</p>
\[B(x)=\begin{cases}\tfrac23-x^{2}+\tfrac12|x|^{3},&|x|\le1\\[2pt]\tfrac16(2-|x|)^{3},&1\le|x|\le2\\[2pt]0,&|x|\ge2\end{cases}\qquad(x\ \text{in units of }h),\]
<p>with three properties that matter here:</p>
<ul>
<li><b>Local:</b> support \(4h\); a chord touches only the functions it crosses, so \(\mathbf G\) is sparse and the roughness matrix banded.</li>
<li><b>Smooth:</b> \(C^{2}\), so \(\nabla\times\boldsymbol\Psi\) is \(C^{1}\) and exactly divergence-free (mixed partials of a \(C^{2}\) function commute).</li>
<li><b>Polynomial reproduction:</b> \(\sum_kB(x-kh)=1\), and every polynomial of degree \(\le3\) is reproduced. So \(\delta c_0+\mathbf g\cdot\mathbf x\) and the linear wind of <a href="#/eq/47">(47)</a> (quadratic \(\boldsymbol\Psi\), e.g. \(\tfrac12\mathbf U_0\times\mathbf x\) for \(\mathbf U_0\)) are exact.</li>
</ul>
<p>In 3D use tensor products \(\psi_k(\mathbf x)=B(\tfrac{x_1-x_{k1}}h)B(\tfrac{x_2-x_{k2}}h)B(\tfrac{x_3-x_{k3}}h)\), \(4^{3}=64\) overlapping at any point. The knot spacing is the target resolution \(\Delta\).</p>
<p><b>Gauss–Legendre quadrature</b> evaluates each chord integral of a kernel:</p>
\[\int_0^{L}f(s)\,\mathrm ds\approx\frac L2\sum_{q=1}^{m}w_q\,f\Big(\frac L2(1+\xi_q)\Big),\]
<p>with \(\xi_q\) the roots of the Legendre polynomial \(P_m\) on \([-1,1]\) and positive weights \(w_q\). It is exact for polynomials up to degree \(2m-1\); with the chord split at the knot planes, \(m=5\) points per piece integrate the B-spline kernels exactly.</p>
</explain>
<more title="Fourier modes instead of B-splines">
<p>Fourier modes \(e^{\,i\mathbf k\cdot\mathbf x}\) are global and sharp in wavenumber: the chord average is the closed form <a href="#/eq/34">(34)</a>, the divergence constraint is \(\hat{\mathbf A}_{\mathbf k}\perp\mathbf k\) per mode, and smoothness priors are diagonal in \(\mathbf k\). The price: they assume periodicity (a box of wind data is not periodic, so use a larger period or cosine/sine modes), and each mode spreads over the whole volume.</p>
</more>
<more title="Gauss–Legendre: exact up to degree 2m−1, and why m = 5">
<p><b>Degree count.</b> Inside one cell, along an oblique chord, each of the three cubic factors of a tensor B-spline is a cubic in \(s\): \(\psi_k\) is of degree 9. \(\delta c\) gives degree 9; the wind \(\nabla\times\boldsymbol\Psi\) lowers one factor, degree 8; in <a href="#/eq/27">(27)</a>–<a href="#/eq/30">(30)</a> \(\partial_e\) lowers one more and the weight \(s/L\) raises one, so no integrand of <a href="#/eq/23">(23)</a>–<a href="#/eq/30">(30)</a> exceeds degree 9 \(=2\cdot5-1\). For chords along a grid axis fewer points suffice.</p>
<ol class="chain">
<li><div class="m">\[q(\xi)=P_m(\xi)\,a(\xi)+b(\xi),\quad\deg a,\deg b\le m-1\]</div><div class="why">Divide a polynomial \(q\) of degree \(\le2m-1\) by \(P_m\) (polynomial division): quotient \(a\) and remainder \(b\) have degree \(\le m-1\).</div></li>
<li><div class="m">\[\int_{-1}^{1}P_m\,a\,\mathrm d\xi=0\]</div><div class="why">\(P_m\) is orthogonal to all polynomials of lower degree (definition of Legendre polynomials).</div></li>
<li><div class="m">\[\sum_qw_q\,q(\xi_q)=\sum_qw_q\,b(\xi_q)=\int_{-1}^{1}b\,\mathrm d\xi=\int_{-1}^{1}q\,\mathrm d\xi\]</div><div class="why">At the roots \(P_m(\xi_q)=0\), so \(q=b\) there. Choose the weights so that the rule integrates every polynomial of degree \(\le m-1\) exactly (interpolation); then \(b\) is integrated exactly, and the first term contributes 0 on both sides.</div></li>
</ol>
<p>Check, \(m=2\): nodes \(\pm1/\sqrt3\), weights \(1,1\). \(\xi^{2}\): \(\tfrac13+\tfrac13=\tfrac23=\int_{-1}^1\xi^{2}\mathrm d\xi\) ✓; \(\xi^{3}\): \(0\) ✓; \(\xi^{4}\): \(\tfrac29\ne\tfrac25\) (degree 4 is not covered). Cubic B-spline values at the knots: \(B(0)=\tfrac23\), \(B(\pm1)=\tfrac16\), sum \(=1\) ✓.</p>
</more>
<more title="Example: how many unknowns?">
<p>Box \(500\times500\times200\ \mathrm m^{3}\), \(\Delta=70\ \mathrm m\). The count of <a href="#/eq/41">(41)</a> is in <i>degrees of freedom</i>: \(V/\Delta^{3}=5\times10^{7}/3.43\times10^{5}\approx146\) cells, times \(2+1\) fields \(\approx440\) unknowns, against \(3N(N-1)=1140\) path data for \(N=20\) (ratio 2.6).</p>
<p>The <i>coefficient</i> count is larger. In 1D, a cubic spline basis on \(n\) knot intervals has \(n+3\) members; so about \(10\times10\times6=600\) per scalar field (7, 7 and 3 intervals), and \(3\times600+600=2400\) coefficients for \(\boldsymbol\Psi\) and \(\delta c\), including the gauge redundancy of \(\boldsymbol\Psi\). As written, \(\mathbf G\) is therefore underdetermined; the smoothness prior and the gauge penalty make the solution unique, and the number of parameters the data actually fix is \(\operatorname{tr}\mathbf R\) (<a href="#/r/toolbox/resolution-matrix">resolution matrix</a>), not the number of coefficients.</p>
</more>
<connect>Analysis: Fourier series (global basis, spectral accuracy) versus piecewise polynomials as in the finite-element method (local hat functions are degree-1 B-splines).</connect>
<watch><ul><li>Only the local support makes \(\mathbf G\) sparse; with Fourier modes it is dense.</li><li>Quadrature across a knot plane without splitting is only approximate: the integrand has a kink there.</li><li>Fewer coefficients also means less freedom: the basis size is a resolution choice (<a href="#/r/toolbox/cross-validation">cross-validate it</a>).</li></ul></watch>
</entry>

<entry id="eikonal-solvers" title="Eikonal solvers: fast marching, fast sweeping" usedin="8.6 9.3" status="verified">
<oneline>Solve \(c|\nabla T|+\mathbf U\cdot\nabla T=1\) on a grid: fast marching fixes points in order of increasing \(T\) (like Dijkstra); fast sweeping repeats Gauss–Seidel sweeps in alternating directions.</oneline>
<explain>
<p>Both methods solve the eikonal equation <a href="#/eq/7">(7)</a> with \(T=0\) at the emitter, using a first-order <b>upwind</b> update: a grid value is computed from neighbours that have <i>smaller</i> \(T\) (information flows along the characteristics, away from the source). In 2D with spacing \(h\) and the smaller neighbour values \(a\) (in \(x_1\)) and \(b\) (in \(x_2\)), the isotropic case \(|\nabla T|=1/c\) becomes</p>
\[\Big(\frac{T-a}{h}\Big)^{2}+\Big(\frac{T-b}{h}\Big)^{2}=\frac1{c^{2}}\ \Rightarrow\ T=\begin{cases}\min(a,b)+h/c,&|a-b|\ge h/c,\\[2pt]\tfrac12\Big[a+b+\sqrt{2h^{2}/c^{2}-(a-b)^{2}}\Big],&|a-b|\lt h/c.\end{cases}\]
<p><b>Fast marching (FMM).</b> Keep <i>known</i> (final), <i>trial</i> (frontier, tentative) and <i>far</i> points. Repeat: move the trial point with the smallest \(T\) from a heap to known, update its neighbours. As \(T\) only grows along a characteristic, the smallest trial value is already correct: the argument of <b>Dijkstra's algorithm</b>. Cost \(O(M\log M)\) for \(M\) grid points.</p>
<p><b>Fast sweeping (FSM).</b> Start with \(T=\infty\) except at the source; sweep Gauss–Seidel-wise in all \(2^{d}\) index orderings (\(x_1\) up/down times \(x_2\) up/down, …), with \(T\leftarrow\min(T_{\mathrm{old}},T_{\mathrm{new}})\). Each sweep covers the characteristics running its way; one round suffices in a uniform medium, a few in smooth ones. Cost \(O(M)\) per sweep, no heap. With wind only the local update changes (below).</p>
</explain>
<more title="3D update and wind (anisotropy)">
<p>In 3D sort the neighbours \(a_1\le a_2\le a_3\), solve with the \(k=1,2,3\) smallest, and accept the first solution with \(T\le a_{k+1}\) (no unused neighbour is earlier; \(a_4=\infty\)).</p>
<p><b>Wind.</b> Eq. (7) reads \(c|\mathbf p|=1-\mathbf U\cdot\mathbf p\) with \(\mathbf p=\nabla T\). With upwind differences \(p_k=(T-a_k)/h\) squaring gives a quadratic for \(T\):</p>
\[c^{2}\sum_kp_k^{2}=\Big(1-\sum_kU_kp_k\Big)^{2},\qquad\text{keep the root with }1-\mathbf U\cdot\mathbf p\gt0\ (\text{sign of }c|\mathbf p|\ge0),\]
<p>the same choice as in <a href="#/r/toolbox/quadratic-roots">picking the physical root</a> of <a href="#/eq/11">(11)</a>. \(H(\mathbf p)=c|\mathbf p|+\mathbf U\cdot\mathbf p\) is convex, and \(|\mathbf U|\lt c\) makes \(H=1\) a closed surface around \(\mathbf p=\mathbf 0\), so the problem is well posed; sweeping works unchanged. Fast marching needs causality (the ray \(c\hat{\mathbf n}+\mathbf U\) must come from the neighbours used); at \(|\mathbf U|/c\approx0.03\) the ray tilts by at most \(\approx2^\circ\) and this holds nearly everywhere, but strong wind needs the <i>ordered upwind method</i> with a wider stencil.</p>
</more>
<more title="Derivation of the local update">
<ol class="chain">
<li><div class="m">\[(T-a)^{2}+(T-b)^{2}=\frac{h^{2}}{c^{2}}\ \Longrightarrow\ 2T^{2}-2(a+b)T+a^{2}+b^{2}-\frac{h^{2}}{c^{2}}=0\]</div><div class="why">Upwind finite differences replace the two partial derivatives in \(|\nabla T|^{2}=1/c^{2}\); expand and collect powers of \(T\).</div></li>
<li><div class="m">\[T=\frac{(a+b)\pm\sqrt{(a+b)^{2}-2\big(a^{2}+b^{2}-h^{2}/c^{2}\big)}}{2}=\frac{(a+b)\pm\sqrt{2h^{2}/c^{2}-(a-b)^{2}}}{2}\]</div><div class="why">Quadratic formula; \((a+b)^{2}-2a^{2}-2b^{2}=-(a-b)^{2}\).</div></li>
<li><div class="m">\[T-a=\tfrac12\big[(b-a)+\sqrt{\cdot}\big]\ge0\ \text{and}\ T-b\ge0\iff|a-b|\le\frac hc\]</div><div class="why">Upwind needs \(T\ge a,b\) (the neighbours must be earlier); only the \(+\) root can satisfy this, and it does iff \(\sqrt{\cdot}\ge|a-b|\), i.e. \(|a-b|\le h/c\). Otherwise use the one-sided update \(T=\min(a,b)+h/c\).</div></li>
</ol>
</more>
<more title="Example: numerical error at the source, and the cure">
<p>Uniform \(c=340\ \mathrm{m/s}\), \(h=10\ \mathrm m\), source at a grid node. The four direct neighbours get \(T=h/c=0.0294\ \mathrm s\). The diagonal node has \(a=b=0.0294\ \mathrm s\), so \(T=a+h/(\sqrt2c)=0.0502\ \mathrm s\); the exact value is \(\sqrt2h/c=0.0416\ \mathrm s\): 21% too large. The first-order scheme cannot represent the conical singularity \(T\approx r/c\) of the source, and this error is then carried outwards along the characteristics.</p>
<p>The cure is <b>factoring</b>: write \(T=T_0\,\tau\) (or \(T=T_0+T_1\)) with the known singular part \(T_0\) (a drifting sphere, <a href="#/eq/12">(12)</a>) and solve for the smooth remainder. This is the reason for the pattern ansatz <a href="#/eq/49">(49)</a>: exact singularity plus smooth correction.</p>
</more>
<connect>Graph theory: shortest paths (Dijkstra) with the cost of an edge given by travel time. Numerical analysis: upwind schemes for hyperbolic equations and Gauss–Seidel iteration.</connect>
<watch><ul><li>First-order accuracy: errors \(O(h)\) near the source and around caustics or kinks; refine near the emitter or factor out the singularity.</li><li>\(T\) is a first-arrival time: crossing rays (multipathing) are not represented, in line with A5 (one arrival per pair).</li><li>The slowness vector at a receiver is a finite difference or interpolation of \(T\); it is noisier than \(T\) itself.</li></ul></watch>
</entry>

<entry id="penalty-alternating" title="Penalty methods and alternating minimization" usedin="8.5 8.6" status="verified">
<oneline>Replace a hard constraint by a squared penalty of weight \(\mu\), raise \(\mu\) stepwise, and minimise over one block of unknowns at a time.</oneline>
<explain>
<p><b>Quadratic penalty.</b> The goal is to fit the data subject to the constraint that all patterns obey the eikonal equation, \(F_i(\mathbf x)=c\,|\nabla T_i|+\mathbf U\cdot\nabla T_i-1=0\) everywhere. Instead of imposing it exactly, add it to the objective, as in <a href="#/eq/52">(52)</a>:</p>
\[J_\mu(\mathbf m,T)=J_{\mathrm{data}}+\mu\sum_i\int_VF_i^{2}\,\mathrm dV .\]
<p>For finite \(\mu\) the constraint is violated by \(F=O(1/\mu)\); as \(\mu\to\infty\) the minimisers approach the constrained solution. Large \(\mu\) from the start is bad: the Hessian gets eigenvalues \(\sim\mu\) in the constraint directions and \(O(1)\) in the others (condition number \(\sim\mu\)), and a poor start is locked into a wrong local minimum. <b>Continuation:</b> start with small \(\mu\), solve, multiply \(\mu\) by about 3 and restart from the previous solution (<i>warm start</i>).</p>
<p><b>Alternating (block-coordinate) minimisation.</b> Split the unknowns into two blocks, field \(\mathbf m=(c,\mathbf U)\) coefficients and patterns \(T_i\), and iterate</p>
\[\mathbf m^{k+1}=\arg\min_{\mathbf m}J_\mu(\mathbf m,T^{k}),\qquad T^{k+1}=\arg\min_{T}J_\mu(\mathbf m^{k+1},T).\]
<p>Each block problem is easy: \(F\) is linear in \((c,\mathbf U)\) for fixed \(T\) (one sparse linear solve), and linear in \(T\) after replacing \(|\nabla T|\) by \(\hat{\mathbf n}^{0}\cdot\nabla T\) (<a href="#/eq/53">(53)</a>). With exact block minimisers \(J_\mu(\mathbf m^{k},T^{k})\) is non-increasing and bounded below by 0, hence convergent; for smooth \(J\) with two blocks every limit point is stationary (not necessarily a global minimum). The linearized pattern step (53) is only an approximate block minimiser, so this holds once \(\hat{\mathbf n}^{0}\) has settled (or with a line search).</p>
</explain>
<more title="Convergence speed and remedies">
<p>For a quadratic \(J\) the iteration is block Gauss–Seidel; the error shrinks per sweep by the factor \(\cos^{2}\Theta\), where \(\Theta\) is the angle between the two block subspaces in the inner product of the Hessian. <i>Strongly coupled blocks converge slowly.</i> The penalty couples \(\mathbf m\) and \(T\) with weight \(\mu\), so the more the constraint is enforced, the slower the alternation: the price of increasing \(\mu\). Remedies: few inner alternations per \(\mu\) (the warm start does the rest), a joint Gauss–Newton step, or an augmented Lagrangian that updates a multiplier instead of increasing \(\mu\) without bound. In the example below \(\cos\Theta=\mu/(1+\mu)\), the off-diagonal Hessian entry over the root of the diagonal ones.</p>
</more>
<more title="A two-variable example with exact numbers">
<p>Minimise \(J=(x-1)^{2}+y^{2}+\mu\,(x-y)^{2}\): data say \(x\approx1\), \(y\approx0\); the "constraint" is \(x=y\). The constrained answer is \(x=y=\tfrac12\).</p>
<ol class="chain">
<li><div class="m">\[x_\mu=\frac{1+\mu}{1+2\mu},\qquad y_\mu=\frac{\mu}{1+2\mu},\qquad x_\mu-y_\mu=\frac1{1+2\mu}\]</div><div class="why">Joint stationarity: \(\partial_xJ=2(x-1)+2\mu(x-y)=0\) and \(\partial_yJ=2y-2\mu(x-y)=0\). Adding gives \(y=1-x\), and the second equation becomes \(1-x=\mu(2x-1)\).</div></li>
<li><div class="m">\[x_\mu-\tfrac12=\frac{1}{2(1+2\mu)}=O(1/\mu)\]</div><div class="why">The penalty solution approaches the constrained one at rate \(1/\mu\); the constraint violation is the same order.</div></li>
<li><div class="m">\[x^{k+1}=\frac{1+\mu y^{k}}{1+\mu},\qquad y^{k+1}=\frac{\mu\,x^{k+1}}{1+\mu}\ \Longrightarrow\ y^{k+1}-y_\mu=\Big(\frac{\mu}{1+\mu}\Big)^{2}(y^{k}-y_\mu)\]</div><div class="why">Alternating exact minimisation: set \(\partial_xJ=0\) at fixed \(y\), then \(\partial_yJ=0\) at the new \(x\). The map for \(y\) is affine with slope \(\mu^{2}/(1+\mu)^{2}\); its fixed point is \(y_\mu\).</div></li>
</ol>
<div class="tw"><table class="t"><tr><th>\(\mu\)</th><th>1</th><th>10</th><th>100</th><th>1000</th></tr><tr><td>error after penalty, \(x_\mu-\tfrac12\)</td><td>0.17</td><td>0.024</td><td>0.0025</td><td>0.00025</td></tr><tr><td>rate per alternation</td><td>0.25</td><td>0.83</td><td>0.980</td><td>0.998</td></tr><tr><td>alternations for a factor \(10^{-3}\)</td><td>5</td><td>37</td><td>348</td><td>3456</td></tr></table></div>
<p>Better enforcement costs more iterations: with \(\mu\) multiplied by 3 per stage, the inner rate approaches 1 quickly. This is why one does not solve each stage to convergence.</p>
</more>
<connect>Lagrange multipliers from analysis: the penalty minimiser satisfies \(\nabla J=-2\mu F\,\nabla F\), i.e. \(\nabla J=-\lambda\nabla F\) with \(\lambda\approx2\mu F\). Alternating minimisation is Gauss–Seidel for linear systems.</connect>
<watch><ul><li>The joint problem is not convex: the result depends on the start (hence initialisation from <a href="#/p/7/7.3">section 7</a>) and may be a local minimum.</li><li>Stop on small field change relative to its posterior standard deviation, not on a fixed iteration count; \(J\) can keep falling slowly long after the field has settled.</li></ul></watch>
</entry>

</group>

</ref>`);
