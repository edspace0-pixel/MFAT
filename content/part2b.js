MFAT.addSteps("2", String.raw`
<step id="2.5" short="Sphere" title="Exact solution: the drifting sphere" eqs="10 11 12" passes="τᵢⱼ = L/(U∥ + c⊥)" usedin="2.6 2.7 7.5 8.2 9.3" status="verified">
<does><p>Solves the propagation problem <b>exactly</b> for uniform \(c\) and \(\mathbf U\): the front is a sphere whose centre drifts with the wind. Putting the receiver on it gives a quadratic for the travel time; its physical root is the pair formula used by every quick look and solver test.</p></does>
<key>
\[\big|\mathbf d-\mathbf U\tau_{ij}\big|^{2}=c^{2}\tau_{ij}^{2},\qquad \mathbf d=\mathbf x_j-\mathbf x_i=L\,\hat{\mathbf t} \tag{10}\]
\[\big(c^{2}-U_\parallel^{2}-U_\perp^{2}\big)\tau^{2}+2L\,U_\parallel\,\tau-L^{2}=0 \tag{11}\]
\[c_\perp\equiv\sqrt{c^{2}-U_\perp^{2}}:\qquad \tau_{ij}=\frac{L\,(c_\perp-U_\parallel)}{c^{2}-|\mathbf U|^{2}}=\frac{L}{U_\parallel+c_\perp} \tag{12}\]
</key>
<fig caption="Drifting sphere (wind exaggerated, U/c = 0.4, θ = 35°). At time τ the front is the sphere of radius cτ around the drifted centre x_i + Uτ; the receiver x_j lies on it. The front normal n̂ points from the drifted centre through the receiver.">
<svg viewBox="0 75 540 225" role="img" aria-label="Sphere of radius c tau centred at the drifted emitter position, passing through the receiver">
<defs>
<marker id="m25-w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-wind"/></marker>
<marker id="m25-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-normal"/></marker>
</defs>
<path d="M421.3,109.0 A276.7,276.7 0 0 1 401.5,283.4" class="s-sound thick"/>
<text x="428" y="102" class="tx-m">front at t = τ</text>
<line x1="60" y1="230" x2="420" y2="230" class="s-ink"/>
<text x="232" y="250" class="tx-m">L</text>
<line x1="150.7" y1="166.5" x2="150.7" y2="230" class="s-wind thin dot"/>
<text x="158" y="202" class="tx-m tx-s">U⊥τ</text>
<line x1="60" y1="240" x2="150.7" y2="240" class="s-wind thin"/>
<text x="84" y="254" class="tx-m tx-s">U∥τ</text>
<line x1="60" y1="230" x2="148" y2="167.7" class="s-wind thick" marker-end="url(#m25-w)"/>
<text x="64" y="188" class="tx f-wind tx-b">Uτ</text>
<line x1="150.7" y1="166.5" x2="420" y2="230" class="s-sound mid"/>
<text x="272" y="184" class="tx f-sound tx-b">cτ</text>
<line x1="420" y1="230" x2="470" y2="241.9" class="s-normal thick" marker-end="url(#m25-n)"/>
<text x="462" y="266" class="tx f-normal tx-b">n̂</text>
<circle cx="60" cy="230" r="4.5" class="f-ink"/>
<text x="38" y="224" class="tx tx-b">xᵢ</text>
<circle cx="150.7" cy="166.5" r="3.5" class="f-wind"/>
<text x="126" y="156" class="tx-m">xᵢ + Uτ</text>
<circle cx="420" cy="230" r="4.5" class="f-ink"/>
<text x="398" y="222" class="tx tx-b">xⱼ</text>
</svg></fig>
<connect>In the air's own frame, <a href="#/eq/2">(2)</a> is the ordinary wave equation, so the front is a plain expanding sphere. The lab frame sees it carried along: a Galilean shift.</connect>
<demo name="sphere"></demo>
<derive>
<p><b>Goal:</b> the exact travel time \(\tau_{ij}\) from emitter \(i\) to receiver \(j\) for constant \(c\) and \(\mathbf U\).</p>
<ol class="chain">
<li><div class="m">\[\big|\mathbf x-(\mathbf x_i+\mathbf U t)\big|=c\,t\]</div><div class="why">In the air frame, sound from an impulse emitted at \(\mathbf x_i\) at \(t=0\) spreads as a sphere of radius \(ct\). That frame moves with velocity \(\mathbf U\), so the centre sits at \(\mathbf x_i+\mathbf Ut\) in the lab frame. The front is the set of all \(\mathbf x\) satisfying this.</div></li>
<li><div class="m">\[\big|\mathbf d-\mathbf U\tau\big|=c\,\tau,\qquad \mathbf d=\mathbf x_j-\mathbf x_i=L\,\hat{\mathbf t}\]</div><div class="why">The arrival is the event "front reaches the receiver": insert \(\mathbf x=\mathbf x_j\), \(t=\tau_{ij}\) and subtract \(\mathbf x_i\) inside the norm.</div></li>
<li><div class="m">\[\big|\mathbf d-\mathbf U\tau\big|^{2}=c^{2}\tau^{2}\]</div><div class="why">Square both sides to get rid of the norm. This is <a href="#/eq/10">(10)</a>. Squaring also admits solutions of \(|\mathbf d-\mathbf U\tau|=-c\tau\); the root choice below deals with that.</div></li>
<li><div class="m">\[|\mathbf d-\mathbf U\tau|^{2}=|\mathbf d|^{2}-2\tau\,\mathbf d\cdot\mathbf U+\tau^{2}|\mathbf U|^{2}\]</div><div class="why">Binomial formula for the inner product: \(|\mathbf a-\mathbf b|^{2}=(\mathbf a-\mathbf b)\cdot(\mathbf a-\mathbf b)\), using bilinearity and symmetry.</div></li>
<li><div class="m">\[|\mathbf d|^{2}=L^{2},\qquad \mathbf d\cdot\mathbf U=L\,\hat{\mathbf t}\cdot\mathbf U=L\,U_\parallel\]</div><div class="why">\(\mathbf d=L\hat{\mathbf t}\) with \(|\hat{\mathbf t}|=1\), and \(U_\parallel=\mathbf U\cdot\hat{\mathbf t}\) by definition.</div></li>
<li><div class="m">\[\mathbf U=U_\parallel\hat{\mathbf t}+\mathbf U_\perp,\quad \mathbf U_\perp\cdot\hat{\mathbf t}=0\;\Longrightarrow\;|\mathbf U|^{2}=U_\parallel^{2}+2U_\parallel\underbrace{\hat{\mathbf t}\cdot\mathbf U_\perp}_{0}+|\mathbf U_\perp|^{2}=U_\parallel^{2}+U_\perp^{2}\]</div><div class="why">Split the wind into its part along the chord and the rest, which is perpendicular to it (Pythagoras). The length of the rest is \(U_\perp=|\mathbf U_\perp|=|\mathbf U\times\hat{\mathbf t}|\), because \(|\mathbf U\times\hat{\mathbf t}|=|\mathbf U|\sin\theta\) is exactly the perpendicular component.</div></li>
<li><div class="m">\[L^{2}-2L\,U_\parallel\,\tau+\big(U_\parallel^{2}+U_\perp^{2}\big)\tau^{2}=c^{2}\tau^{2}\]</div><div class="why">Insert the three previous lines into (10): the left side of the first equation in <a href="#/eq/11">(11)</a>.</div></li>
<li><div class="m">\[A\,\tau^{2}+B\,\tau+C=0,\qquad A=c^{2}-|\mathbf U|^{2},\ \ B=2L\,U_\parallel,\ \ C=-L^{2}\]</div><div class="why">Move everything to one side and collect powers of \(\tau\). This is <a href="#/eq/11">(11)</a>. Low Mach number (A2) gives \(|\mathbf U|\lt c\), hence \(A\gt0\).</div></li>
<li><div class="m">\[\tau_\pm=\frac{-B\pm\sqrt{B^{2}-4AC}}{2A},\qquad B^{2}-4AC=4L^{2}\big(U_\parallel^{2}+c^{2}-U_\parallel^{2}-U_\perp^{2}\big)=4L^{2}c_\perp^{2}\]</div><div class="why"><a href="#/r/toolbox/quadratic-roots">Quadratic formula</a>. The discriminant simplifies because \(U_\parallel^{2}\) cancels; the remainder is \(c^{2}-U_\perp^{2}=c_\perp^{2}\), the sound speed reduced by the crosswind. It is positive, since \(U_\perp\le|\mathbf U|\lt c\).</div></li>
<li><div class="m">\[\tau_\pm=\frac{L\,(-U_\parallel\pm c_\perp)}{A}\]</div><div class="why">Insert \(B=2LU_\parallel\) and \(\sqrt{4L^{2}c_\perp^{2}}=2Lc_\perp\) and cancel the factor 2.</div></li>
<li><div class="m">\[\tau_+\tau_-=\frac{C}{A}=-\frac{L^{2}}{A}\lt0,\qquad c_\perp^{2}-U_\parallel^{2}=A\gt0\;\Rightarrow\;c_\perp\gt|U_\parallel|\]</div><div class="why">Vieta's product of roots (see <a href="#/r/toolbox/quadratic-roots">quadratic roots</a>): the roots have opposite signs. With \(c_\perp\gt|U_\parallel|\) the numerator of \(\tau_+\) is positive, that of \(\tau_-\) negative. Take \(\tau_+\): an arrival time must be positive, and the unsquared (10) says \(c\tau=|\mathbf d-\mathbf U\tau|\ge0\).</div></li>
<li><div class="m">\[\tau_-=-\frac{L\,(U_\parallel+c_\perp)}{(c_\perp-U_\parallel)(c_\perp+U_\parallel)}=-\frac{L}{c_\perp-U_\parallel}\]</div><div class="why">What the discarded root is: minus the travel time of the reversed pair (<a href="#/p/2/2.6">2.6</a> shows \(\tau_{ji}=L/(c_\perp-U_\parallel)\)). It solves \(|\mathbf d-\mathbf U\tau|=-c\tau\), a time-reversed spurious solution created by squaring.</div></li>
<li><div class="m">\[\tau_{ij}=\tau_+=\frac{L\,(c_\perp-U_\parallel)}{A},\qquad A=c^{2}-U_\perp^{2}-U_\parallel^{2}=c_\perp^{2}-U_\parallel^{2}=(c_\perp-U_\parallel)(c_\perp+U_\parallel)\]</div><div class="why">The first form of <a href="#/eq/12">(12)</a>. The denominator is rewritten with \(c^{2}-U_\perp^{2}=c_\perp^{2}\) and the difference of squares \(a^{2}-b^{2}=(a-b)(a+b)\).</div></li>
<li><div class="m">\[\tau_{ij}=\frac{L\,(c_\perp-U_\parallel)\,(c_\perp+U_\parallel)}{(c_\perp-U_\parallel)(c_\perp+U_\parallel)^{2}}=\frac{L\,\big(c_\perp^{2}-U_\parallel^{2}\big)}{A\,(c_\perp+U_\parallel)}=\frac{L}{c_\perp+U_\parallel}\]</div><div class="why">Multiply numerator and denominator by \(c_\perp+U_\parallel\). The numerator becomes \(L(c_\perp^{2}-U_\parallel^{2})=LA\), which cancels the \(A\) in the denominator. (Equivalently, cancel the common factor \(c_\perp-U_\parallel\neq0\) directly.) This is the second form of <a href="#/eq/12">(12)</a>.</div></li>
</ol>
<p><b>Checks.</b> \(\mathbf U=\mathbf 0\): \(\tau=L/c\). Wind along the chord (\(U_\perp=0\)): \(\tau=L/(c+U_\parallel)\), the speeds simply add. Wind across the chord (\(U_\parallel=0\)): \(\tau=L/\sqrt{c^{2}-U_\perp^{2}}\gt L/c\): the sound must be aimed upwind of the receiver, which is a longer way, so the crosswind never speeds up the pair. First order in \(U/c\): \(\tau\approx\frac{L}{c}\big(1-\frac{U_\parallel}{c}\big)\), which is <a href="#/eq/23">(23)</a> for \(\delta c=0\).</p>
</derive>
<background title="Quadratic equation: which root?" tool="quadratic-roots"><p>\(A\tau^{2}+B\tau+C=0\) has the roots \(\tau_\pm=(-B\pm\sqrt{B^{2}-4AC})/2A\) and obeys Vieta's rules \(\tau_++\tau_-=-B/A\), \(\tau_+\tau_-=C/A\). Here \(AC\lt0\), so the roots have opposite signs and exactly one is physical. Squaring an equation can create a spurious second solution; always test the roots in the unsquared equation (here: \(c\tau\ge0\)).</p></background>
<background title="Why a sphere, drifting"><p>For uniform \(\mathbf U\) the substitution \(\mathbf x'=\mathbf x-\mathbf Ut\), \(t'=t\) turns \(\mathrm D/\mathrm Dt\) into \(\partial_{t'}\), so <a href="#/eq/2">(2)</a> becomes the plain wave equation in \((\mathbf x',t')\). An impulse at \(\mathbf x_i\) there produces the sphere \(|\mathbf x'-\mathbf x_i|=ct\); transforming back moves its centre to \(\mathbf x_i+\mathbf Ut\). Sound is not "blown" like a ball: only the medium moves.</p></background>
<example title="300 m chord, 10 m/s wind at 60° to it"><p>\(c=340\ \mathrm{m/s}\), \(L=300\ \mathrm m\), \(U_\parallel=10\cos60^\circ=5\ \mathrm{m/s}\), \(U_\perp=10\sin60^\circ=8.66\ \mathrm{m/s}\).</p>
\[c_\perp=\sqrt{340^{2}-8.66^{2}}=339.889\ \mathrm{m/s},\qquad \tau_{ij}=\frac{300}{5+339.889}\ \mathrm s=0.8698\ \mathrm s\]
<p>Still air: \(300/340=0.8824\ \mathrm s\). The wind saves 12.5 ms. Check: inserted into (11), the left side vanishes (residual \(\lt10^{-10}\ \mathrm{m^2}\) in double precision).</p></example>
<numbers><p>Typical: \(L/c\approx0.9\ \mathrm s\). A 5 m/s along-chord wind shifts \(\tau\) by \(L U_\parallel/c^{2}\approx13\ \mathrm{ms}\). The crosswind enters only through \(U_\perp^{2}/(2c)\): 8.7 m/s changes \(c_\perp\) by 0.11 m/s, i.e. 0.3 ms in \(\tau\).</p></numbers>
<watch><ul><li>The sphere is centred on the <b>drifted</b> position \(\mathbf x_i+\mathbf U\tau\), not on the emitter. Expect the arrival direction to differ from \(\hat{\mathbf t}\) (<a href="#/p/2/2.7">2.7</a>).</li><li>Exact only for <b>uniform</b> \(c\), \(\mathbf U\). In real fields (12) gives chord-averaged estimates.</li></ul></watch>
</step>

<step id="2.6" short="Reciprocity" title="Reciprocal pair: wind and sound speed apart" eqs="13" passes="U∥ and c⊥ from τᵢⱼ, τⱼᵢ" usedin="2.7 4.2 4.4 7.5 9.3" status="verified">
<does><p>Sends sound both ways along the same chord. Reversing the direction flips the along-chord wind but not the crosswind or the sound speed, so the difference and sum of the two <b>inverse</b> travel times give \(U_\parallel\) and \(c_\perp\) apart, exactly. This is the principle of a sonic anemometer.</p></does>
<key>
\[\frac{1}{\tau_{ij}}=\frac{c_\perp+U_\parallel}{L},\quad \frac{1}{\tau_{ji}}=\frac{c_\perp-U_\parallel}{L}\ \Longrightarrow\ U_\parallel=\frac{L}{2}\Big(\frac{1}{\tau_{ij}}-\frac{1}{\tau_{ji}}\Big),\quad c^{2}=\Big[\frac{L}{2}\Big(\frac{1}{\tau_{ij}}+\frac{1}{\tau_{ji}}\Big)\Big]^{2}+U_\perp^{2} \tag{13}\]
</key>
<demo name="reciprocal"></demo>
<connect>Two speeds, \(c_\perp+U_\parallel\) downwind and \(c_\perp-U_\parallel\) upwind: half their difference is the wind, half their sum the sound speed (here \(c_\perp\), slightly reduced by the crosswind). Like rowing a boat up and down a river.</connect>
<derive>
<p><b>Goal:</b> from the two measured times \(\tau_{ij}\), \(\tau_{ji}\) of one chord, get \(U_\parallel\), \(c_\perp\) and \(c\).</p>
<ol class="chain">
<li><div class="m">\[\hat{\mathbf t}_{ji}=-\hat{\mathbf t}_{ij}\equiv-\hat{\mathbf t},\qquad L_{ji}=L_{ij}=L\]</div><div class="why">The reverse pair has emitter \(j\) and receiver \(i\): the chord vector is \(\mathbf x_i-\mathbf x_j=-\mathbf d\).</div></li>
<li><div class="m">\[U_\parallel^{(ji)}=\mathbf U\cdot(-\hat{\mathbf t})=-U_\parallel,\qquad U_\perp^{(ji)}=|\mathbf U\times(-\hat{\mathbf t})|=U_\perp,\qquad c^{(ji)}=c\]</div><div class="why">The dot product changes sign with the vector, the length of a cross product does not. Both pulses travel through the same field at the same instant (A3, simultaneous transmission on different frequencies, <a href="#/p/5/5.1">5.1</a>), so \(\mathbf U\) and \(c\) are the same.</div></li>
<li><div class="m">\[\tau_{ji}=\frac{L}{-U_\parallel+c_\perp}=\frac{L}{c_\perp-U_\parallel}\]</div><div class="why">Apply the exact result <a href="#/eq/12">(12)</a> to the reverse pair. \(c_\perp=\sqrt{c^{2}-U_\perp^{2}}\) depends only on \(U_\perp\), so it is unchanged.</div></li>
<li><div class="m">\[\frac{1}{\tau_{ij}}=\frac{c_\perp+U_\parallel}{L},\qquad \frac{1}{\tau_{ji}}=\frac{c_\perp-U_\parallel}{L}\]</div><div class="why">Invert both. \(L/\tau\) is the mean speed of the pulse along the chord; in these variables wind and sound speed enter <i>linearly</i>. With the times themselves they would not: \(\tau_{ji}-\tau_{ij}=2LU_\parallel/(c_\perp^{2}-U_\parallel^{2})\) still contains \(U_\parallel\) in the denominator.</div></li>
<li><div class="m">\[\frac{1}{\tau_{ij}}-\frac{1}{\tau_{ji}}=\frac{2U_\parallel}{L}\;\Longrightarrow\;U_\parallel=\frac{L}{2}\Big(\frac{1}{\tau_{ij}}-\frac{1}{\tau_{ji}}\Big)\]</div><div class="why">Subtract: \(c_\perp\) cancels. First half of <a href="#/eq/13">(13)</a>; it is the quantity \(D_{ij}\) of <a href="#/p/4/4.2">4.2</a>.</div></li>
<li><div class="m">\[\frac{1}{\tau_{ij}}+\frac{1}{\tau_{ji}}=\frac{2c_\perp}{L}\;\Longrightarrow\;S_{ij}\equiv\frac{L}{2}\Big(\frac{1}{\tau_{ij}}+\frac{1}{\tau_{ji}}\Big)=c_\perp\]</div><div class="why">Add: \(U_\parallel\) cancels. \(S_{ij}\) is the sound-speed combination of <a href="#/p/4/4.2">4.2</a>; here it equals \(c_\perp\) exactly.</div></li>
<li><div class="m">\[c^{2}=c_\perp^{2}+U_\perp^{2}=S_{ij}^{2}+U_\perp^{2}\]</div><div class="why">Undo the definition of \(c_\perp\): square it and solve for \(c^{2}\). Second half of <a href="#/eq/13">(13)</a>.</div></li>
<li><div class="m">\[c=\sqrt{S_{ij}^{2}+U_\perp^{2}}\approx S_{ij}+\frac{U_\perp^{2}}{2S_{ij}}\]</div><div class="why"><a href="#/r/toolbox/taylor">Taylor expansion</a> \(\sqrt{1+x}\approx1+x/2\) with \(x=U_\perp^{2}/S^{2}\); it drops terms of order \(U_\perp^{4}/(8c^{3})\approx3\cdot10^{-5}\ \mathrm{m/s}\) for \(U_\perp=10\ \mathrm{m/s}\). The correction is 0.04 m/s at \(U_\perp=5\ \mathrm{m/s}\) and 0.15 m/s at 10 m/s.</div></li>
</ol>
<p>The pair alone leaves \(U_\perp\) open: the times fix <i>two</i> numbers (\(U_\parallel\), \(c_\perp\)), the wind and sound speed are <i>three</i> (\(U_\parallel\), \(U_\perp\), \(c\)). The front tilt of <a href="#/p/2/2.7">2.7</a> supplies \(U_\perp\).</p>
</derive>
<background title="Sonic anemometer" tool="sonic-anemometer"><p>A sonic anemometer has two (or three) pairs of ultrasonic transducers a path length \(L\approx10\)–\(20\ \mathrm{cm}\) apart. Each pair sends a pulse each way and records \(\tau_{12},\tau_{21}\); then \(U_\parallel=\tfrac L2(1/\tau_{12}-1/\tau_{21})\) and \(c\approx\tfrac L2(1/\tau_{12}+1/\tau_{21})\) (sound speed gives the sonic temperature). Three non-coplanar axes give the full vector. In MFAT every node pair is such an instrument with \(L\approx300\ \mathrm m\) — a path average rather than a point value.</p></background>
<example title="Numbers of 2.5 inverted"><p>\(L=300\ \mathrm m\), \(\tau_{ij}=0.86984\ \mathrm s\), \(\tau_{ji}=300/(339.889-5)=0.89582\ \mathrm s\) (from the example of <a href="#/p/2/2.5">2.5</a>).</p>
\[\tfrac{1}{\tau_{ij}}=1.14963,\ \ \tfrac{1}{\tau_{ji}}=1.11630\ \ \Longrightarrow\ \ U_\parallel=150\times0.03333=5.00\ \mathrm{m/s},\ \ S=150\times2.26593=339.89\ \mathrm{m/s}\]
<p>With \(U_\perp=8.66\ \mathrm{m/s}\): \(c^{2}=339.89^{2}+75=115600\), \(c=340\ \mathrm{m/s}\).</p></example>
<numbers><h4>Size of the signal (\(L=300\ \mathrm m\), \(U_\parallel=5\ \mathrm{m/s}\), \(c=340\ \mathrm{m/s}\))</h4>
\[\tau_{ji}-\tau_{ij}=\frac{2LU_\parallel}{c_\perp^{2}-U_\parallel^{2}}\approx\frac{2LU_\parallel}{c^{2}}=\frac{2\cdot300\cdot5}{340^{2}}\ \mathrm s\approx26\ \mathrm{ms}\quad\Big(\text{against }\tau\approx0.88\ \mathrm s,\ \text{i.e. }2U_\parallel/c\approx3\%\Big)\]
<h4>Timing needed for a given wind accuracy</h4>
<p>Invert the line above: \(\delta U_\parallel=c^{2}\,\delta(\Delta\tau)/(2L)\). Two independent timing errors \(\sigma_\tau\) give \(\sigma_{\Delta\tau}=\sqrt2\,\sigma_\tau\), so</p>
\[\sigma_\tau=\frac{\sqrt2\,L\,\sigma_U}{c^{2}}\ \Longrightarrow\ \sigma_U=1\ \mathrm{cm/s}:\ \ \sigma_\tau\approx\frac{1.41\cdot300\cdot0.01}{340^{2}}\ \mathrm s\approx37\ \mu\mathrm s\ \ (\text{a path error of }1.2\ \mathrm{cm})\]
<p>For 10 cm/s: 0.37 ms. At 48 kHz sampling one sample is 21 µs, so 1 cm/s needs sub-sample timing from the correlation peak (<a href="#/p/3/3.2">3.2</a>). A 15 cm sonic anemometer needs \(\sigma_\tau=1.41\cdot0.15\cdot0.01/340^{2}\ \mathrm s\approx18\ \mathrm{ns}\) for the same 1 cm/s: the long baseline makes timing easy, at the price of averaging over 300 m.</p></numbers>
<watch><ul><li>\(S_{ij}\) is \(c_\perp\), not \(c\). The difference is the crosswind term, 0.04 m/s at 5 m/s crosswind.</li><li>The difference of times contains <b>clock offsets</b> (offset \(b_j-b_i\) enters \(\tau_{ij}\), the opposite sign enters \(\tau_{ji}\)): they cancel in the sum but add \(2(b_i-b_j)\) to \(\Delta\tau\). For 1 cm/s the nodes must be synchronised to about 25 µs (A5); GPS-disciplined clocks do far better.</li></ul></watch>
</step>

<step id="2.7" short="Front tilt" title="Front tilt: crosswind from the law of sines" eqs="14" usedin="4.3 4.4 7.5 8.4 9.3" status="verified">
<does><p>Reads the <b>crosswind</b> from the tilt of the arriving front. The front is centred on the drifted point, so at the receiver its normal differs from the chord direction by an angle \(\alpha\) with \(\sin\alpha=U_\perp/c\). With <a href="#/p/2/2.6">2.6</a>, one reciprocal pair then gives the whole wind vector and \(c\).</p></does>
<key>
\[\frac{\sin\alpha}{|\mathbf U|\,\tau}=\frac{\sin\theta}{c\,\tau}\ \Longrightarrow\ \sin\alpha=\frac{|\mathbf U|\sin\theta}{c}=\frac{U_\perp}{c},\qquad \alpha=\angle(\hat{\mathbf n}_{ij},\hat{\mathbf t}),\ \ \theta=\angle(\mathbf U,\hat{\mathbf t}) \tag{14}\]
</key>
<fig caption="Triangle emitter xᵢ – drifted centre xᵢ + Uτ – receiver xⱼ (same geometry as 2.5, wind exaggerated, θ = 35°, U/c = 0.4, so α = 13.3°). The side |U|τ faces the angle α at the receiver; the side cτ faces the angle θ at the emitter.">
<svg viewBox="0 129 540 161" role="img" aria-label="Triangle of emitter, drifted centre and receiver with angles theta at the emitter and alpha at the receiver">
<defs>
<marker id="m27-w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-wind"/></marker>
<marker id="m27-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-normal"/></marker>
<marker id="m27-t" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-ink"/></marker>
</defs>
<line x1="60" y1="230" x2="420" y2="230" class="s-ink"/>
<text x="232" y="250" class="tx-m">L = |xⱼ − xᵢ|</text>
<line x1="60" y1="230" x2="148" y2="167.7" class="s-wind thick" marker-end="url(#m27-w)"/>
<text x="46" y="190" class="tx f-wind tx-b">|U|τ</text>
<line x1="150.7" y1="166.5" x2="420" y2="230" class="s-sound mid"/>
<text x="272" y="184" class="tx f-sound tx-b">cτ</text>
<path d="M90,230 A30,30 0 0 0 84.6,212.8" class="s-wind thin"/>
<text x="96" y="222" class="tx tx-b">θ</text>
<path d="M320,230 A100,100 0 0 1 322.7,207.1" class="s-sound thin"/>
<text x="298" y="224" class="tx tx-b">α</text>
<line x1="420" y1="230" x2="480" y2="230" class="s-ink dash thin" marker-end="url(#m27-t)"/>
<text x="484" y="234" class="tx tx-b">t̂</text>
<line x1="420" y1="230" x2="476" y2="243.3" class="s-normal thick" marker-end="url(#m27-n)"/>
<text x="480" y="256" class="tx f-normal tx-b">n̂</text>
<path d="M450,230 A30,30 0 0 1 449.2,236.9" class="s-normal thin"/>
<text x="452" y="224" class="tx tx-m tx-s">α</text>
<circle cx="60" cy="230" r="4.5" class="f-ink"/>
<text x="36" y="248" class="tx tx-b">xᵢ</text>
<circle cx="150.7" cy="166.5" r="3.5" class="f-wind"/>
<text x="118" y="156" class="tx-m">xᵢ + Uτ</text>
<circle cx="420" cy="230" r="4.5" class="f-ink"/>
<text x="400" y="216" class="tx tx-b">xⱼ</text>
</svg></fig>
<connect>A boat of speed \(c\) crossing a river of speed \(U_\perp\) must aim upstream by \(\sin\alpha=U_\perp/c\): the same triangle, with the sound front as the boat.</connect>
<derive>
<p><b>Goal:</b> the angle \(\alpha\) between the arriving front normal \(\hat{\mathbf n}_{ij}\) and the chord \(\hat{\mathbf t}\).</p>
<ol class="chain">
<li><div class="m">\[E=\mathbf x_i,\qquad C=\mathbf x_i+\mathbf U\tau,\qquad R=\mathbf x_j\]</div><div class="why">The three corners: emitter, drifted centre of the sphere at the arrival time (<a href="#/p/2/2.5">2.5</a>), receiver.</div></li>
<li><div class="m">\[|EC|=|\mathbf U|\,\tau,\qquad |CR|=|\mathbf d-\mathbf U\tau|=c\,\tau,\qquad |ER|=L\]</div><div class="why">The first side is the drift. The second is the sphere radius, by <a href="#/eq/10">(10)</a>: the receiver lies on the front. The third is the chord.</div></li>
<li><div class="m">\[\hat{\mathbf n}_{ij}=\frac{\mathbf x_j-C}{|\mathbf x_j-C|}=\frac{\mathbf d-\mathbf U\tau}{c\,\tau}\]</div><div class="why">At the arrival time the front is the sphere around \(C\). The normal of a sphere (a <a href="#/r/toolbox/gradient-level-sets">level set</a> of the distance from \(C\)) is radial: along \(\overrightarrow{CR}\), outward.</div></li>
<li><div class="m">\[\angle R=\angle\big(\overrightarrow{RE},\overrightarrow{RC}\big)=\angle\big(-\hat{\mathbf t},-\hat{\mathbf n}_{ij}\big)=\alpha,\qquad \angle E=\angle\big(\overrightarrow{EC},\overrightarrow{ER}\big)=\angle(\mathbf U,\hat{\mathbf t})=\theta\]</div><div class="why">Reversing both vectors does not change the angle. \(\overrightarrow{RE}=-L\hat{\mathbf t}\), \(\overrightarrow{RC}=-c\tau\,\hat{\mathbf n}_{ij}\), and \(\overrightarrow{EC}=\mathbf U\tau\).</div></li>
<li><div class="m">\[\text{opposite }\angle R:\ |EC|=|\mathbf U|\tau,\qquad \text{opposite }\angle E:\ |CR|=c\tau\]</div><div class="why">A side is "opposite" the corner it does not touch. So the drift side faces the receiver angle \(\alpha\), and the sound-travel side faces the emitter angle \(\theta\). Swapping them would give \(\sin\alpha=c\sin\theta/|\mathbf U|\), which exceeds 1 for most wind directions.</div></li>
<li><div class="m">\[\frac{\sin\alpha}{|\mathbf U|\,\tau}=\frac{\sin\theta}{c\,\tau}\]</div><div class="why"><a href="#/r/toolbox/law-of-sines">Law of sines</a>: in any triangle, the sine of each angle divided by the opposite side is the same for all three corners. Apply it to the corners \(R\) and \(E\). This is <a href="#/eq/14">(14)</a>, first form.</div></li>
<li><div class="m">\[\sin\alpha=\frac{|\mathbf U|\,\sin\theta}{c}\]</div><div class="why">Multiply by \(|\mathbf U|\tau\); the unknown \(\tau\) cancels, so the tilt needs no timing.</div></li>
<li><div class="m">\[|\mathbf U|\sin\theta=|\mathbf U\times\hat{\mathbf t}|=U_\perp\;\Longrightarrow\;\sin\alpha=\frac{U_\perp}{c}\]</div><div class="why">The length of a cross product is \(|\mathbf a||\mathbf b|\sin\) of the enclosed angle, and \(|\hat{\mathbf t}|=1\). This is the definition of \(U_\perp\) in the notation.</div></li>
<li><div class="m">\[\hat{\mathbf n}_{ij}=\frac{L\hat{\mathbf t}-\mathbf U\tau}{c\tau}=\frac{L/\tau-U_\parallel}{c}\,\hat{\mathbf t}-\frac{\mathbf U_\perp}{c}=\frac{c_\perp}{c}\,\hat{\mathbf t}-\frac{\mathbf U_\perp}{c}\]</div><div class="why">Independent check without the triangle. Split \(\mathbf U=U_\parallel\hat{\mathbf t}+\mathbf U_\perp\) and insert \(L/\tau=U_\parallel+c_\perp\) from <a href="#/eq/12">(12)</a>. The two parts are perpendicular and satisfy \((c_\perp/c)^{2}+(U_\perp/c)^{2}=1\), so \(\cos\alpha=c_\perp/c\) and \(\sin\alpha=U_\perp/c\) agree with (14). The tilt points <b>against</b> the crosswind vector.</div></li>
<li><div class="m">\[c_\perp=c\cos\alpha,\qquad U_\perp=c\sin\alpha,\qquad c=\frac{S_{ij}}{\cos\alpha}\]</div><div class="why">Combine with \(S_{ij}=c_\perp\) from <a href="#/p/2/2.6">2.6</a>. The measured angle closes the gap that the times leave open.</div></li>
</ol>
<p><b>Rays versus fronts.</b> From the normal above, \(c\,\hat{\mathbf n}_{ij}+\mathbf U=(L/\tau)\,\hat{\mathbf t}\): the ray velocity <a href="#/eq/5">(5)</a> points exactly along the chord, while the front normal is tilted away from it by \(\alpha\). Traced backwards, \(-\hat{\mathbf n}_{ij}\) points at the drifted centre \(C\), not at the emitter: the source appears displaced downwind by \(U_\perp\tau\) across the chord. For small angles \(\alpha\approx U_\perp/c\) in radians (relative error \(\alpha^{2}/6\approx1.4\cdot10^{-4}\) at \(U_\perp=10\ \mathrm{m/s}\)).</p>
</derive>
<background title="Law of sines" tool="law-of-sines"><p>In a triangle with angles \(A,B,C\) and opposite sides \(a,b,c\): \(\sin A/a=\sin B/b=\sin C/c\) (= \(1/2R\) with circumradius \(R\)). Proof: drop the height \(h=b\sin C=c\sin B\) onto side \(a\) and divide. It turns "two sides and one angle" into the second angle — here \(|\mathbf U|\tau\), \(c\tau\) and \(\theta\) give \(\alpha\).</p></background>
<example title="Quick look from one reciprocal pair, and a test case"><p><b>Recipe.</b> Measure \(\tau_{ij},\tau_{ji}\) and the normal \(\hat{\mathbf n}_{ij}\) at \(j\) (<a href="#/p/3/3.3">3.3</a>). Then:</p>
<ol><li>\(U_\parallel\) and \(S_{ij}=c_\perp\) from <a href="#/eq/13">(13)</a>;</li><li>\(\cos\alpha=\hat{\mathbf n}_{ij}\cdot\hat{\mathbf t}\) and \(c=S_{ij}/\cos\alpha\);</li><li>\(\mathbf U_\perp=-c\,\big(\hat{\mathbf n}_{ij}-(\hat{\mathbf n}_{ij}\cdot\hat{\mathbf t})\hat{\mathbf t}\big)\) from the transverse part of the normal, and \(\mathbf U=U_\parallel\hat{\mathbf t}+\mathbf U_\perp\).</li></ol>
<p>That is four unknowns (\(c\), \(\mathbf U\)) from four numbers (two times, two direction components). The reverse normal \(\hat{\mathbf n}_{ji}\) must show the same transverse part, since \(\mathbf U_\perp\) does not change sign; in a non-uniform field their difference measures gradients (<a href="#/p/4/4.4">4.4</a>).</p>
<p><b>Test case.</b> Choose any uniform \(c\), \(\mathbf U\) and any node layout; (12) to (14) give exact times and normals. The exact quick look and the front iteration (Part 8) must return \(c\), \(\mathbf U\) to rounding error; the first-order stages (<a href="#/p/7/7.5">7.5</a>) to within their neglected \(O(M^{2})\) terms, e.g. \(|\mathbf U|^{2}/c_0\approx0.3\ \mathrm{m/s}\) at 10 m/s (<a href="#/eq/48">(48)</a>). The same holds for the whole pipeline (<a href="#/p/9/9.3">9.3</a>).</p></example>
<numbers><div class="tw"><table class="t"><tr><th>\(U_\perp\)</th><th>\(\alpha=\arcsin(U_\perp/c)\)</th><th>lateral shift \(U_\perp\tau\) over 300 m</th></tr>
<tr><td>1 m/s</td><td>0.17°</td><td>0.9 m</td></tr>
<tr><td>5 m/s</td><td>0.84°</td><td>4.4 m</td></tr>
<tr><td>10 m/s</td><td>1.69°</td><td>8.8 m</td></tr></table></div>
<p>\(c=340\ \mathrm{m/s}\), \(\tau\approx0.88\ \mathrm s\). For 5 m/s: \(\sin\alpha=5/340=0.01471\), \(\alpha=0.01471\ \mathrm{rad}=0.84^\circ\).</p>
<p><b>Precision.</b> By <a href="#/eq/19">(19)</a>, an array of spacing \(b=1\ \mathrm m\) with timing error \(\sigma_{\Delta t}=10\ \mu\mathrm s\) gives \(\sigma_{\hat n}\approx c\sigma_{\Delta t}/b=3.4\ \mathrm{mrad}\), i.e. \(\sigma_{U_\perp}=c\,\sigma_{\hat n}\approx1.2\ \mathrm{m/s}\) per shot. The tilt is the weaker datum: the wind along the chord needs 37 µs for 1 cm/s, the crosswind needs far better angles.</p></numbers>
<watch><ul><li>\(\alpha\) is the angle of the <b>front normal</b> against the chord; the ray still runs along the chord.</li><li>A 0.84° tilt is a tiny signal; the array must resolve milliradians.</li><li>(12)–(14) are exact only for <b>uniform</b> fields. In a real field transverse gradients add to the tilt (<a href="#/eq/27">(27)</a>), so the quick look is approximate.</li></ul></watch>
</step>
`);
