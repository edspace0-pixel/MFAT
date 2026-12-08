MFAT.addPart(String.raw`
<part id="6" title="Identifiability and resolution" short="Identifiability" sec="§6">
<lead>Before inverting, ask what the data can determine at all. This part counts data against unknowns to get the achievable cell size, shows the one wind structure that no chord can see between the nodes, and lists the geometric directions in which chords are blind.</lead>
<context><p><b>Needs:</b> the data per shot (<a href="#/p/3/3.4">3.4</a>), the kernels (24), (27), (31), (34) (<a href="#/p/4">Part 4</a>) and mass conservation A6 (<a href="#/p/1/1.6">1.6</a>). <b>Delivers:</b> the resolution estimate that sets the basis size in <a href="#/p/7/7.1">7.1</a>, and the structures that must come from the prior or from extra nodes (<a href="#/p/7/7.3">7.3</a>, <a href="#/p/7/7.4">7.4</a>).</p></context>

<step status="verified" id="6.1" short="Counting" title="Counting data against unknowns" eqs="41" passes="resolution Δ ≈ 70 m" usedin="7.1 7.4">
<does><p>Counts the numbers the data supply and the numbers the field needs per resolution cell. Data must exceed unknowns by a factor 2–3, which fixes the finest cell size \(\Delta\) a given number of nodes \(N\) can support.</p></does>
<key>
\[N_{\mathrm{data}}=\underbrace{3N(N-1)}_{\text{path}}+\underbrace{N(N-1)}_{\text{local}},\qquad
N_{\mathrm{unknowns}}\approx\underbrace{2\,\frac{V}{\Delta^{3}}}_{\mathbf U,\ \nabla\cdot\mathbf U=0}+\underbrace{\frac{V}{\Delta^{3}}}_{C},\qquad
N_{\mathrm{data}}\gtrsim(2\text{--}3)\,N_{\mathrm{unknowns}}\tag{41}\]
\[N=20:\quad 3N(N-1)=1140\ \text{path data}\;\Longrightarrow\;
\Delta^{3}=\frac{2.5\cdot3V}{1140}\approx3.3\times10^{5}\ \mathrm{m^{3}}\;\Longrightarrow\;
\Delta\approx70\ \mathrm m\qquad(V=500\times500\times200\ \mathrm{m^{3}})\]
</key>
<pdfnote>(1) The PDF's lead says mass conservation removes "a third of the unknowns". It removes a third of the <i>wind</i> unknowns (3 → 2 per cell); of all unknowns (\(\mathbf U\) and \(C\): 4 → 3 per cell) it removes a quarter. (2) \(N_{\mathrm{data}}\) in (41) includes the \(N(N-1)\) local data, but the worked number uses the path data only. That is the right choice: local data probe the field only at the \(N\) nodes and carry at most \(4N\) independent numbers (80 for \(N=20\)), no volume information. With all 1520 data the result would be \(\Delta\approx63\ \mathrm m\).</pdfnote>
<connect>This is the bookkeeping of a linear system \(\mathbf{Gm}=\mathbf d\): at least as many independent rows as columns, plus redundancy so that noise averages out. Only the rows here are chords, and chords overlap.</connect>
<derive>
<p><b>Goal:</b> from the number of nodes \(N\) to the finest cell size \(\Delta\) for which an inversion is plausible.</p>
<ol class="chain">
<li><div class="m">\[N(N-1)\ \text{ordered pairs},\qquad N_{\mathrm{path}}=3N(N-1),\qquad N_{\mathrm{local}}=N(N-1)\]</div><div class="why">Every ordered pair \(i\to j\) delivers \(\tau_{ij}\) (1 number) and \(\hat{\mathbf n}_{ij}\) (2 numbers) as path data, and \(|\mathbf p_{ij}|\) (1 number) as local data (<a href="#/p/3/3.4">3.4</a>, <a href="#/eq/20">(20)</a>). For \(N=20\): \(380\) pairs, \(1140\) path and \(380\) local data. The two travel times of a reciprocal pair are independent: their sum gives \(C\), their difference the wind (<a href="#/eq/24">(24)</a>).</div></li>
<li><div class="m">\[\text{number of cells}=\frac{V}{\Delta^{3}}\]</div><div class="why">Divide the volume into cubes of side \(\Delta\), one basis function per cube for each field (<a href="#/p/7/7.1">7.1</a>). \(\Delta\) is the smallest scale to be resolved.</div></li>
<li><div class="m">\[3\ \text{wind components}-1\ \text{constraint}=2\ \text{per cell}\]</div><div class="why">Without a constraint \(\mathbf U\) has 3 numbers per cell. A6, \(\nabla\cdot\mathbf U=0\), is one scalar equation per cell. Two equivalent counts: for a Fourier mode \(\hat{\mathbf U}_{\mathbf k}\,e^{i\mathbf k\cdot\mathbf x}\) the constraint reads \(\mathbf k\cdot\hat{\mathbf U}_{\mathbf k}=0\), leaving 2 transverse polarizations per \(\mathbf k\); for \(\mathbf U=\nabla\times\boldsymbol\Psi\) the potential has 3 components, minus the gauge freedom \(\boldsymbol\Psi\to\boldsymbol\Psi+\nabla\chi\) (one scalar), again 2 (<a href="#/p/7/7.1">7.1</a>).</div></li>
<li><div class="m">\[N_{\mathrm{unknowns}}=(2+1)\,\frac{V}{\Delta^{3}}=\frac{3V}{\Delta^{3}}\]</div><div class="why">Add 1 sound-speed value \(C\) per cell. Only the wind loses a third (3 → 2); of the 4 numbers per cell, one quarter is removed.</div></li>
<li><div class="m">\[N_{\mathrm{data}}\ge N_{\mathrm{unknowns}}\quad(\text{necessary})\]</div><div class="why">The system \(\mathbf d=\mathbf G\mathbf m\) of <a href="#/p/7/7.2">7.2</a> has one row per datum and one column per unknown. With fewer independent rows than columns, many fields fit the data exactly (<a href="#/r/toolbox/least-squares">linear least squares</a>: rank \(\mathbf G\le\) rows). It is necessary, not sufficient: the rows must also be independent (<a href="#/p/6/6.2">6.2</a>, <a href="#/p/6/6.3">6.3</a>).</div></li>
<li><div class="m">\[\operatorname{Cov}(\hat{\mathbf m})=\sigma^{2}\big(\mathbf G^{\mathsf T}\mathbf G\big)^{-1}=\frac{\sigma^{2}}{r}\,\mathbf I\qquad\text{if }\ \mathbf G^{\mathsf T}\mathbf G=r\,\mathbf I\]</div><div class="why">For equal independent noise \(\sigma^{2}\) the least-squares estimate has this covariance (Gauss–Markov). In the ideal case where each unknown is seen by \(r\) independent unit-strength data, the noise variance drops by the redundancy \(r=N_{\mathrm{data}}/N_{\mathrm{unknowns}}\). At \(r=1\) the noise passes through unreduced, and any near-collinear rows make \((\mathbf G^{\mathsf T}\mathbf G)^{-1}\) larger still.</div></li>
<li><div class="m">\[r\gtrsim2\text{--}3\]</div><div class="why">Rule of thumb, not a theorem. Chords overlap: a chord of the mean length \(276\ \mathrm m\) (random node pairs in \(V\)) passes about 4 cells of width 70 m, and each cell is crossed by about 5 chords, so neighbouring rows of \(\mathbf G\) are correlated and fewer independent equations remain than rows. Noise adds to this. The factor 2–3 covers both.</div></li>
<li><div class="m">\[\frac{3V}{\Delta^{3}}\cdot2.5=3N(N-1)\;\Longrightarrow\;\Delta^{3}=\frac{2.5\,V}{N(N-1)}\]</div><div class="why">Insert steps 1 and 4 with the margin \(2.5\) into (41) and solve for \(\Delta\). The factor 3 cancels: three path data per pair against three unknowns per cell, so the number of cells is the number of ordered pairs divided by the margin.</div></li>
<li><div class="m">\[\Delta^{3}=\frac{2.5\cdot5\times10^{7}\ \mathrm{m^{3}}}{380}=3.29\times10^{5}\ \mathrm{m^{3}}\;\Longrightarrow\;\Delta=69\ \mathrm m\approx70\ \mathrm m\]</div><div class="why">\(V=500\cdot500\cdot200=5\times10^{7}\ \mathrm{m^{3}}\), \(N(N-1)=380\). That is \(152\) cells (about \(7\times7\times3\)) and \(456\) unknowns against \(1140\) data. The margin enters only through a cube root: factor 2 gives \(64\ \mathrm m\), factor 3 gives \(73\ \mathrm m\).</div></li>
<li><div class="m">\[\Delta\propto\Big(\frac{V}{N(N-1)}\Big)^{1/3}\approx V^{1/3}N^{-2/3}\]</div><div class="why">Data grow like \(N^{2}\), unknowns like \(\Delta^{-3}\). Doubling the nodes from 20 to 40 shrinks \(\Delta\) only by \(2^{2/3}\approx1.6\) (to \(43\ \mathrm m\)).</div></li>
</ol>
<p><b>What averaging does not change.</b> Window averaging (<a href="#/p/5">Part 5</a>) lowers the noise \(\sigma\) of each datum by \(\sqrt{2T_{\mathrm{int}}/T}\) (<a href="#/eq/39">(39)</a>); it does not add a single datum, so \(N_{\mathrm{data}}\) and \(\Delta\) stay as above. Only more <i>distinct chords</i> help: the target is stationary (A4), so data from different node configurations inside one window combine directly. With \(K\) configurations, \(N_{\mathrm{data}}\to K\,N_{\mathrm{data}}\) and \(\Delta\to\Delta\,K^{-1/3}\).</p>
</derive>
<background title="Variance of a least-squares estimate" tool="least-squares"><p>For \(\mathbf d=\mathbf G\mathbf m+\boldsymbol\epsilon\) with uncorrelated noise of equal variance \(\sigma^{2}\), the estimate \(\hat{\mathbf m}=(\mathbf G^{\mathsf T}\mathbf G)^{-1}\mathbf G^{\mathsf T}\mathbf d\) is the best linear unbiased one (Gauss–Markov theorem) and has covariance \(\sigma^{2}(\mathbf G^{\mathsf T}\mathbf G)^{-1}\). It needs \(\mathbf G^{\mathsf T}\mathbf G\) invertible, i.e. at least as many independent rows as columns. The more redundant and the better spread the rows, the smaller \((\mathbf G^{\mathsf T}\mathbf G)^{-1}\).</p></background>
<background title="Divergence-free fields have two polarizations" tool="vector-calculus"><p>A divergence-free field is a sum of Fourier modes with amplitude \(\hat{\mathbf U}_{\mathbf k}\perp\mathbf k\) (\(\nabla\cdot\to i\mathbf k\cdot\)). The perpendicular plane is 2-dimensional: 2 free numbers per wave vector instead of 3. Equivalently \(\mathbf U=\nabla\times\boldsymbol\Psi\) with \(\boldsymbol\Psi\) defined up to a gradient \(\nabla\chi\), whose curl is zero.</p></background>
<example title="Relocating the nodes"><p>\(K=8\) configurations of \(N=20\) drones: \(8\cdot1140=9120\) path data, \(\Delta=69\ \mathrm m/8^{1/3}=35\ \mathrm m\). Price: each configuration gets only \(T/8\). For \(T=30\ \mathrm{min}\), the datum error <a href="#/eq/39">(39)</a> rises from \(0.09\) to \(0.09\cdot\sqrt8\approx0.25\ \mathrm{m/s}\) (\(T/8=225\ \mathrm s\) is still \(\gg T_{\mathrm{int}}=20\ \mathrm s\)). Flight time between configurations also shortens the stationary window (A4).</p></example>
<numbers><p>Margin 2.5, \(V=5\times10^{7}\ \mathrm{m^{3}}\):</p>
<div class="tw"><table class="t"><tr><th>N</th><th>path data \(3N(N-1)\)</th><th>cells \(V/\Delta^{3}\)</th><th>\(\Delta\)</th></tr>
<tr><td>10</td><td>270</td><td>36</td><td>112 m</td></tr>
<tr><td>20</td><td>1140</td><td>152</td><td>69 m</td></tr>
<tr><td>30</td><td>2610</td><td>348</td><td>52 m</td></tr>
<tr><td>40</td><td>4680</td><td>624</td><td>43 m</td></tr></table></div></numbers>
<watch><ul><li>The count is necessary, not sufficient: 1140 chords that all run in one direction would still leave most unknowns free (<a href="#/p/6/6.3">6.3</a>).</li><li>The \(N(N-1)\) local data add no volume information; they pin the field only at the \(N\) nodes.</li></ul></watch>
</step>

<step status="verified" id="6.2" short="Gradient fields" title="Blind spot: gradient (potential) fields" eqs="42" passes="blind spot: potential flow" usedin="6.3 7.3 7.4">
<does><p>Shows that travel times of a gradient field \(\mathbf U=\nabla\phi\) are just potential differences between nodes. With A6 it is a <b>potential flow</b>, the classic first model of flow over terrain, and chords cannot resolve it between the nodes.</p></does>
<key>
\[\mathbf U=\nabla\phi\quad\Longrightarrow\quad
D_{ij}=\frac1{L}\int_0^{L}\nabla\phi\cdot\hat{\mathbf t}\,\mathrm ds=\frac{\phi(\mathbf x_j)-\phi(\mathbf x_i)}{L_{ij}}\tag{42}\]
\[\nabla\cdot\mathbf U=0\quad\Longrightarrow\quad\nabla^{2}\phi=0\qquad(\text{potential flow})\]
</key>
<pdfnote>The PDF says the direction data "see the transverse derivatives of such a field along the chord (27) and close this gap". That is too strong. For \(\mathbf U=\nabla\phi\) and \(\delta c=0\), integration by parts turns (27) into \(\hat{\mathbf n}_{ij}\cdot\mathbf e=-\mathbf U(\mathbf x_j)\cdot\mathbf e/c_0\) (derivation, steps 7–10): the direction datum of a potential flow is the wind <i>at the receiver</i>, nothing from between the nodes. In general (27) is the receiver wind plus a chord integral of the <i>vorticity</i> \((\nabla\times\mathbf U)\cdot(\mathbf e\times\hat{\mathbf t})\) and of \(\partial_e\delta c\). So directions add \(\nabla\phi\) at the nodes and an \(s/L\)-weighted chord integral of the vorticity; the curl-free part between the nodes stays free and must come from the prior (<a href="#/p/7/7.3">7.3</a>) or from more nodes.</pdfnote>
<fig caption="Potential flow over a hill (half-cylinder of radius a, uniform stream U∞; φ = U∞x(1 + a²/r²), exact). Green: streamlines; dashed grey: equipotentials φ = const at ±0.5, ±1.5, ±2.5 U∞a. The chord (orange, L = 5a, height 1.7a) crosses all six, so D = [φ(xⱼ) − φ(xᵢ)]/L = 5.55/5 = 1.11 U∞, although the wind along it varies from 0.96 to 1.35 U∞. Any other path between the same nodes (dotted) crosses the same net number of equipotentials.">
<svg viewBox="0 0 560 250" role="img" aria-label="Potential flow over a hill with streamlines, equipotentials and a chord between two nodes">
<defs>
<marker id="m62-w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0L10,5L0,10z" class="f-wind"/></marker>
</defs>
<path d="M156.0,215.0 L155.9,210.1 L155.7,205.1 L155.4,200.1 L155.0,194.9 L154.4,189.7 L153.7,184.3 L153.0,178.7 L152.1,172.9 L151.2,166.8 L150.2,160.5 L149.1,153.8 L148.0,146.7 L146.8,139.3 L145.6,131.4 L144.4,122.9 L143.2,113.9 L141.9,104.3 L140.7,93.9 L139.5,82.7 L138.3,70.5 L137.1,57.2 L136.0,42.6 L134.9,26.5" class="s-muted dash thin"/>
<path d="M233.5,174.0 L224.5,163.9 L220.7,158.1 L217.9,152.7 L215.4,147.5 L213.3,142.3 L211.4,136.9 L209.6,131.4 L208.0,125.7 L206.5,119.7 L205.1,113.5 L203.8,107.0 L202.5,100.1 L201.3,92.8 L200.2,85.1 L199.1,76.8 L198.1,68.1 L197.2,58.6 L196.3,48.5 L195.4,37.5 L194.6,25.5" class="s-muted dash thin"/>
<path d="M264.5,155.0 L261.2,140.3 L259.8,132.9 L258.8,126.5 L258.0,120.5 L257.3,114.6 L256.6,108.9 L256.0,103.0 L255.5,97.1 L255.0,91.1 L254.6,84.8 L254.1,78.4 L253.7,71.6 L253.4,64.6 L253.0,57.1 L252.7,49.3 L252.4,41.0 L252.1,32.2 L251.9,22.7" class="s-muted dash thin"/>
<path d="M295.5,155.0 L298.8,140.3 L300.2,132.9 L301.2,126.5 L302.0,120.5 L302.7,114.6 L303.4,108.9 L304.0,103.0 L304.5,97.1 L305.0,91.1 L305.4,84.8 L305.9,78.4 L306.3,71.6 L306.6,64.6 L307.0,57.1 L307.3,49.3 L307.6,41.0 L307.9,32.2 L308.1,22.7" class="s-muted dash thin"/>
<path d="M326.5,174.0 L335.5,163.9 L339.3,158.1 L342.1,152.7 L344.6,147.5 L346.7,142.3 L348.6,136.9 L350.4,131.4 L352.0,125.7 L353.5,119.7 L354.9,113.5 L356.2,107.0 L357.5,100.1 L358.7,92.8 L359.8,85.1 L360.9,76.8 L361.9,68.1 L362.8,58.6 L363.7,48.5 L364.6,37.5 L365.4,25.5" class="s-muted dash thin"/>
<path d="M404.0,215.0 L404.1,210.1 L404.3,205.1 L404.6,200.1 L405.0,194.9 L405.6,189.7 L406.3,184.3 L407.0,178.7 L407.9,172.9 L408.8,166.8 L409.8,160.5 L410.9,153.8 L412.0,146.7 L413.2,139.3 L414.4,131.4 L415.6,122.9 L416.8,113.9 L418.1,104.3 L419.3,93.9 L420.5,82.7 L421.7,70.5 L422.9,57.2 L424.0,42.6 L425.1,26.5" class="s-muted dash thin"/>
<path d="M13.4,192.1 L25.8,191.9 L38.2,191.8 L50.6,191.6 L63.0,191.4 L75.4,191.1 L87.8,190.8 L100.2,190.4 L112.6,189.9 L125.0,189.3 L137.4,188.4 L149.8,187.3 L162.2,185.6 L174.6,183.2 L187.0,179.5 L199.4,174.0 L211.8,166.7 L224.2,158.9 L236.6,151.9 L249.0,146.7 L261.4,143.2 L273.8,141.4 L286.2,141.4 L298.6,143.2 L311.0,146.7 L323.4,151.9 L335.8,158.9 L348.2,166.7 L360.6,174.0 L373.0,179.5 L385.4,183.2 L397.8,185.6 L410.2,187.3 L422.6,188.4 L435.0,189.3 L447.4,189.9 L459.8,190.4 L472.2,190.8 L484.6,191.1 L497.0,191.4 L509.4,191.6 L521.8,191.8 L534.2,191.9 L546.6,192.1" class="s-wind"/>
<line x1="38.2" y1="191.8" x2="75.4" y2="191.1" class="s-wind mid" marker-end="url(#m62-w)"/>
<line x1="249.0" y1="146.7" x2="286.2" y2="141.4" class="s-wind mid" marker-end="url(#m62-w)"/>
<path d="M13.4,162.7 L25.8,162.4 L38.2,162.1 L50.6,161.7 L63.0,161.3 L75.4,160.7 L87.8,160.1 L100.2,159.4 L112.6,158.4 L125.0,157.3 L137.4,155.9 L149.8,154.1 L162.2,151.8 L174.6,149.0 L187.0,145.6 L199.4,141.7 L211.8,137.4 L224.2,133.3 L236.6,129.6 L249.0,126.7 L261.4,124.6 L273.8,123.6 L286.2,123.6 L298.6,124.6 L311.0,126.7 L323.4,129.6 L335.8,133.3 L348.2,137.4 L360.6,141.7 L373.0,145.6 L385.4,149.0 L397.8,151.8 L410.2,154.1 L422.6,155.9 L435.0,157.3 L447.4,158.4 L459.8,159.4 L472.2,160.1 L484.6,160.7 L497.0,161.3 L509.4,161.7 L521.8,162.1 L534.2,162.4 L546.6,162.7" class="s-wind"/>
<line x1="38.2" y1="162.1" x2="75.4" y2="160.7" class="s-wind mid" marker-end="url(#m62-w)"/>
<line x1="249.0" y1="126.7" x2="286.2" y2="123.6" class="s-wind mid" marker-end="url(#m62-w)"/>
<path d="M13.4,123.8 L25.8,123.4 L38.2,122.9 L50.6,122.4 L63.0,121.8 L75.4,121.1 L87.8,120.3 L100.2,119.3 L112.6,118.3 L125.0,117.0 L137.4,115.6 L149.8,113.9 L162.2,112.0 L174.6,110.0 L187.0,107.7 L199.4,105.4 L211.8,103.1 L224.2,101.0 L236.6,99.1 L249.0,97.6 L261.4,96.5 L273.8,96.0 L286.2,96.0 L298.6,96.5 L311.0,97.6 L323.4,99.1 L335.8,101.0 L348.2,103.1 L360.6,105.4 L373.0,107.7 L385.4,110.0 L397.8,112.0 L410.2,113.9 L422.6,115.6 L435.0,117.0 L447.4,118.3 L459.8,119.3 L472.2,120.3 L484.6,121.1 L497.0,121.8 L509.4,122.4 L521.8,122.9 L534.2,123.4 L546.6,123.8" class="s-wind"/>
<line x1="38.2" y1="122.9" x2="75.4" y2="121.1" class="s-wind mid" marker-end="url(#m62-w)"/>
<line x1="249.0" y1="97.6" x2="286.2" y2="96.0" class="s-wind mid" marker-end="url(#m62-w)"/>
<path d="M13.4,79.0 L25.8,78.5 L38.2,78.0 L50.6,77.4 L63.0,76.8 L75.4,76.1 L87.8,75.3 L100.2,74.4 L112.6,73.5 L125.0,72.4 L137.4,71.3 L149.8,70.1 L162.2,68.9 L174.6,67.5 L187.0,66.2 L199.4,64.9 L211.8,63.7 L224.2,62.6 L236.6,61.6 L249.0,60.8 L261.4,60.3 L273.8,60.0 L286.2,60.0 L298.6,60.3 L311.0,60.8 L323.4,61.6 L335.8,62.6 L348.2,63.7 L360.6,64.9 L373.0,66.2 L385.4,67.5 L397.8,68.9 L410.2,70.1 L422.6,71.3 L435.0,72.4 L447.4,73.5 L459.8,74.4 L472.2,75.3 L484.6,76.1 L497.0,76.8 L509.4,77.4 L521.8,78.0 L534.2,78.5 L546.6,79.0" class="s-wind"/>
<line x1="38.2" y1="78.0" x2="75.4" y2="76.1" class="s-wind mid" marker-end="url(#m62-w)"/>
<line x1="249.0" y1="60.8" x2="286.2" y2="60.0" class="s-wind mid" marker-end="url(#m62-w)"/>
<path d="M218,215 A62,62 0 0 1 342,215 Z" class="f-panel2"/>
<path d="M218,215 A62,62 0 0 1 342,215" class="s-ink mid"/>
<line x1="8" y1="215" x2="552" y2="215" class="s-ink mid"/>
<text x="268" y="207" class="tx-m">hill</text>
<polyline points="125,109.6 125,41.4 435,41.4 435,109.6" class="s-ink thin dot"/>
<text x="196" y="35" class="tx-m tx-s">other path, same φ difference</text>
<line x1="125" y1="109.6" x2="435" y2="109.6" class="s-ray thick"/>
<circle cx="125" cy="109.6" r="4.5" class="f-ink"/>
<circle cx="435" cy="109.6" r="4.5" class="f-ink"/>
<text x="106" y="101" class="tx tx-b">xᵢ</text>
<text x="442" y="101" class="tx tx-b">xⱼ</text>
<text x="52" y="138" class="tx tx-s">φ = −2.77</text>
<text x="446" y="138" class="tx tx-s">φ = +2.77</text>
<text x="188" y="104" class="tx tx-b tx-s">chord</text>
<line x1="14" y1="20" x2="64" y2="20" class="s-wind mid" marker-end="url(#m62-w)"/>
<text x="70" y="24" class="tx f-wind tx-b">U∞</text>
<text x="470" y="178" class="tx f-wind tx-s">streamlines</text>
<text x="314" y="14" class="tx-m tx-s">φ = const</text>
</svg></fig>
<connect>Gradient theorem from Analysis 2: a conservative field has path-independent line integrals. In fluid mechanics it is the irrotational, incompressible flow with \(\mathbf U=\nabla\phi\), \(\nabla^{2}\phi=0\), for example flow past a cylinder or hill outside the boundary layer.</connect>
<derive>
<p><b>Goal:</b> show that the along-chord data of a gradient field are potential differences, find the fields that no travel time can see, and check what the direction data (27) add.</p>
<ol class="chain">
<li><div class="m">\[g(s)=\phi\big(\mathbf x_i+s\,\hat{\mathbf t}\big),\qquad g'(s)=\nabla\phi\cdot\hat{\mathbf t}\]</div><div class="why">Restrict \(\phi\) to the chord. The chain rule gives its derivative along the chord: the directional derivative \(\hat{\mathbf t}\cdot\nabla\phi\).</div></li>
<li><div class="m">\[D_{ij}=\big\langle\mathbf U\cdot\hat{\mathbf t}\big\rangle_{ij}=\frac1L\int_0^{L}g'(s)\,\mathrm ds=\frac{g(L)-g(0)}{L}=\frac{\phi(\mathbf x_j)-\phi(\mathbf x_i)}{L_{ij}}\]</div><div class="why">The wind combination of <a href="#/eq/24">(24)</a> with \(\mathbf U=\nabla\phi\), then the fundamental theorem of calculus (for line integrals: the <a href="#/r/toolbox/potential-flow">gradient theorem</a>). Everything between the end points cancels: this is <a href="#/eq/42">(42)</a>. Fermat's principle (<a href="#/p/4/4.1">4.1</a>) is what allows the straight chord here.</div></li>
<li><div class="m">\[L_{ij}D_{ij}+L_{jk}D_{jk}+L_{ki}D_{ki}=\oint\mathbf U\cdot\mathrm d\mathbf l=\iint(\nabla\times\mathbf U)\cdot\mathrm d\mathbf A=0\]</div><div class="why">Around a triangle of nodes the potential differences telescope to zero. In general the sum is the circulation, and <a href="#/r/toolbox/vector-calculus">Stokes' theorem</a> turns it into the vorticity flux through the triangle. So travel times measure vorticity only through such loops; a gradient field has none. Of its \(N(N-1)/2\) values \(D_{ij}\), only \(N-1\) are independent (\(\phi_k-\phi_1\)).</div></li>
<li><div class="m">\[\mathbf U\to\mathbf U+\nabla h,\qquad h(\mathbf x_k)=0\ \ \text{for all nodes }k\ \Longrightarrow\ D_{ij}\ \text{unchanged}\]</div><div class="why">Step 2 applied to \(h\): \(D_{ij}[\nabla h]=(h(\mathbf x_j)-h(\mathbf x_i))/L=0\). The sound-speed combination \(S_{ij}\) does not contain \(\mathbf U\) in the first-order model <a href="#/eq/24">(24)</a>. So \(\nabla h\) is invisible to all travel times, however strong it is between the nodes.</div></li>
<li><div class="m">\[\nabla\cdot\nabla h=\nabla^{2}h=0\]</div><div class="why">A6 (<a href="#/p/1/1.6">1.6</a>) demands \(\nabla\cdot\mathbf U=0\) for the hidden part too. So \(h\) is <i>harmonic</i>: \(\nabla h\) is a divergence-free and curl-free field, a potential flow.</div></li>
<li><div class="m">\[\dim\{\text{harmonic polynomials of degree}\le n\}=\sum_{\ell=0}^{n}(2\ell+1)=(n+1)^{2}\]</div><div class="why">Homogeneous harmonic polynomials of degree \(\ell\) in 3D are the solid spherical harmonics, \(2\ell+1\) of them. For \(N=20\) nodes, \(n=4\) gives \(25\gt20\) coefficients against \(20\) conditions \(h(\mathbf x_k)=0\) (linear algebra): a nonzero \(h\) exists. Its potential flow \(\nabla h\) gives \(D_{ij}=0\) on all 190 chords. Constants do not count (they have zero gradient), so modulo constants the margin is \(24\gt19\).</div></li>
<li><div class="m">\[\partial_e(\mathbf U\cdot\hat{\mathbf t})-\partial_s(\mathbf U\cdot\mathbf e)=e_a\hat t_b\,\partial_aU_b-\hat t_ae_b\,\partial_aU_b=(\nabla\times\mathbf U)\cdot(\mathbf e\times\hat{\mathbf t})\]</div><div class="why">Now the direction kernel <a href="#/eq/27">(27)</a>. \(\partial_e\) differentiates \(\mathbf U\) only (\(\hat{\mathbf t}\) fixed), \(\partial_s=\hat{\mathbf t}\cdot\nabla\) along the chord. Index form, then \((\nabla\times\mathbf U)_k=\varepsilon_{kab}\partial_aU_b\) with \(\varepsilon_{kab}\varepsilon_{kcd}=\delta_{ac}\delta_{bd}-\delta_{ad}\delta_{bc}\). The result is the vorticity component normal to the plane of \(\hat{\mathbf t}\) and \(\mathbf e\).</div></li>
<li><div class="m">\[\int_0^{L}\frac sL\,\partial_s(\mathbf U\cdot\mathbf e)\,\mathrm ds=\mathbf U(\mathbf x_j)\cdot\mathbf e-\big\langle\mathbf U\cdot\mathbf e\big\rangle_{ij}\]</div><div class="why">Integration by parts: \([\tfrac sL f]_0^L-\tfrac1L\int_0^Lf\,\mathrm ds\) with \(f=\mathbf U\cdot\mathbf e\); the boundary term at \(s=L\) is the receiver value.</div></li>
<li><div class="m">\[\big\langle\mathbf U\cdot\mathbf e\big\rangle_{ij}+\int_0^{L}\frac sL\,\partial_e\big(\delta c+\mathbf U\cdot\hat{\mathbf t}\big)\mathrm ds=\mathbf U(\mathbf x_j)\cdot\mathbf e+\int_0^{L}\frac sL\Big[(\nabla\times\mathbf U)\cdot(\mathbf e\times\hat{\mathbf t})+\partial_e\delta c\Big]\mathrm ds\]</div><div class="why">Replace \(\langle\mathbf U\cdot\mathbf e\rangle\) in the bracket of (27) by step 8, then combine \(\partial_e(\mathbf U\cdot\hat{\mathbf t})-\partial_s(\mathbf U\cdot\mathbf e)\) with step 7. Exact rewriting of (27), no new approximation.</div></li>
<li><div class="m">\[\mathbf U=\nabla\phi,\ \delta c=0\quad\Longrightarrow\quad\nabla\times\nabla\phi=0\quad\Longrightarrow\quad\hat{\mathbf n}_{ij}\cdot\mathbf e=-\frac{\mathbf U(\mathbf x_j)\cdot\mathbf e}{c_0}\]</div><div class="why">The curl of a gradient vanishes (Schwarz). Nothing from between the nodes remains. Check without integrals: for a gradient field the first-order pattern is \(T^{(1)}_i(\mathbf x)=-(\phi(\mathbf x)-\phi(\mathbf x_i))/c_0^{2}\) (step 2 on the chord to \(\mathbf x\)), so \(\nabla T^{(1)}_i=-\nabla\phi/c_0^{2}\) is local. The reverse wave (28) gives \(-\mathbf U(\mathbf x_i)\cdot\mathbf e/c_0\) at the other node.</div></li>
<li><div class="m">\[4N-1\ \text{numbers}\ (\phi_k-\phi_1,\ \nabla\phi_k)\ \ \text{versus}\ \ (n+1)^{2}-1\ \text{harmonic modes}\ \Longrightarrow\ n=8\ \ (N=20)\]</div><div class="why">All path data of a potential flow reduce to \(\phi\) and \(\nabla\phi\) at the nodes (directions from arrivals at different angles give all three components; the node anemometer <a href="#/eq/31">(31)</a> does the same). Hidden polynomial flows now start at degree 8: \(80\gt79\). Directions push the hidden scale down, but never to zero.</div></li>
</ol>
<p><b>What closes the gap.</b> (a) Vorticity: real flows with shear layers, separation or wakes have \(\nabla\times\mathbf U\ne0\), which directions and loops see (steps 3, 9). (b) The prior: a smoothness prior (<a href="#/p/7/7.3">7.3</a>) selects the smoothest harmonic interpolant of the node values, and the posterior variance (<a href="#/p/7/7.4">7.4</a>) reports how uncertain the rest is. (c) More nodes: each node adds 4 numbers about the potential; relocating nodes (<a href="#/p/6/6.1">6.1</a>) adds node positions and chords.</p>
</derive>
<background title="Gradient theorem, potential flow, Helmholtz" tool="potential-flow"><p>For a continuously differentiable \(\phi\), \(\int_C\nabla\phi\cdot\mathrm d\mathbf l=\phi(\text{end})-\phi(\text{start})\) on every path \(C\): the line integral is path-independent and the circulation around a closed loop is zero. In a simply connected region the converse holds: \(\nabla\times\mathbf U=0\Rightarrow\mathbf U=\nabla\phi\). With \(\nabla\cdot\mathbf U=0\), \(\nabla^{2}\phi=0\) (Laplace): \(\phi\) is fixed by its boundary data alone (no-penetration \(\partial_n\phi=0\) on terrain, plus the inflow); it has no free interior structure. Helmholtz decomposition: any field is a gradient plus a curl. Travel times see the gradient part only through \(\phi\) at the nodes.</p></background>
<background title="Stokes' theorem and circulation" tool="vector-calculus"><p>\(\oint_{\partial A}\mathbf U\cdot\mathrm d\mathbf l=\iint_A(\nabla\times\mathbf U)\cdot\mathrm d\mathbf A\): circulation around a loop equals vorticity flux through it. Reciprocal travel times around a closed loop of chords measure it: in ocean acoustic tomography this is the standard way to obtain vorticity.</p></background>
<example title="Hill flow versus uniform wind"><p>Figure with \(U_\infty=10\ \mathrm{m/s}\), \(a=100\ \mathrm m\). Chord along \(x\) at height \(1.7a\), \(L=5a=500\ \mathrm m\). The hill flow has \(D=1.11\,U_\infty=11.1\ \mathrm{m/s}\). A <b>uniform</b> wind of \(11.1\ \mathrm{m/s}\) (\(\phi=11.1\ \mathrm{m/s}\cdot x\)) has the same potential difference between the nodes, hence the same \(D\) and the same travel times.</p>
<p>They differ only at the nodes: at \(\mathbf x_j\) the hill flow is \(\mathbf U=(0.96,\,-0.10)\,U_\infty\) (the formula \(u=1+a^{2}(y^{2}-x^{2})/r^{4}\), \(v=-2a^{2}xy/r^{4}\)), so \(\hat{\mathbf n}\cdot\hat{\mathbf y}=-U_y/c_0=0.10\cdot10/340=3.0\times10^{-3}\ \mathrm{rad}\), against \(0\) for uniform wind; the node anemometer <a href="#/eq/31">(31)</a> reads \(U_x=9.6\) instead of \(11.1\ \mathrm{m/s}\). The speed-up over the hill (1.35 against 0.96 \(U_\infty\) along the chord) never shows up.</p></example>
<watch><ul><li>Blind does not mean zero: \(\phi\) and \(\nabla\phi\) <i>at the nodes</i> are measured. What is lost is the shape between them.</li><li>Only the curl-free part is hidden. A flow with vorticity (shear, wake) is seen through (27) and loops of chords.</li></ul></watch>
</step>

<step status="verified" id="6.3" short="Geometry limits" title="Geometric limits of chord data" eqs="" usedin="7.3 7.4 8.1">
<does><p>Lists where chords are blind for geometric reasons: along the chord, in the vertical for flat layouts, outside the hull of the nodes, and below the Fresnel radius. These limits, not the data count, decide where the inversion must lean on the prior.</p></does>
<pdfnote>(1) The PDF says near-horizontal chords alone "leave the vertical wind unconstrained". Precisely: the travel-time combination \(D_{ij}\) sees the vertical wind \(W\) with weight \(\sin\gamma\) (\(\gamma\) = chord elevation), so it is weakly constrained, in proportion to \(\sin\gamma\), and not at all only for \(\gamma=0\). The direction data (29) do see \(W\) on a horizontal chord, but mixed with the vertical sound-speed gradient (\(\approx0.9\ \mathrm{m/s}\) at \(L=300\ \mathrm m\)). (2) Outside the hull no chord passes at all; "all chords arrive from one side" holds for nodes on the rim.</pdfnote>
<fig caption="Vertical section through a node layout (500 × 200 m, 1 px = 1 m; 7 nodes, 21 chords). Shaded: convex hull of the nodes; every chord lies inside it. Orange: the 8 chords steeper than 30°, which carry most information on the vertical wind; grey: the others, 7 of them within 10° of horizontal. At the rim node G1 all arrivals come from one sector of about 60° (elevations −2° to 60°). The cross marks a point outside the hull, which no chord reaches. At this scale a Fresnel zone of radius 3.6 m would be about 7 px wide: chords are thin.">
<svg viewBox="0 32 560 224" role="img" aria-label="Vertical section of a node layout with convex hull, chords and a point outside the hull">
<polygon points="60,220 220,225 380,225 500,220 460,125 300,50 120,115" class="f-soft"/>
<polygon points="60,220 220,225 380,225 500,220 460,125 300,50 120,115" class="s-accent dash thin"/>
<line x1="60" y1="220" x2="220" y2="225" class="s-muted thin"/>
<line x1="60" y1="220" x2="380" y2="225" class="s-muted thin"/>
<line x1="60" y1="220" x2="500" y2="220" class="s-muted thin"/>
<line x1="60" y1="220" x2="120" y2="115" class="s-ray mid"/>
<line x1="60" y1="220" x2="300" y2="50" class="s-ray mid"/>
<line x1="60" y1="220" x2="460" y2="125" class="s-muted thin"/>
<line x1="220" y1="225" x2="380" y2="225" class="s-muted thin"/>
<line x1="220" y1="225" x2="500" y2="220" class="s-muted thin"/>
<line x1="220" y1="225" x2="120" y2="115" class="s-ray mid"/>
<line x1="220" y1="225" x2="300" y2="50" class="s-ray mid"/>
<line x1="220" y1="225" x2="460" y2="125" class="s-muted thin"/>
<line x1="380" y1="225" x2="500" y2="220" class="s-muted thin"/>
<line x1="380" y1="225" x2="120" y2="115" class="s-muted thin"/>
<line x1="380" y1="225" x2="300" y2="50" class="s-ray mid"/>
<line x1="380" y1="225" x2="460" y2="125" class="s-ray mid"/>
<line x1="500" y1="220" x2="120" y2="115" class="s-muted thin"/>
<line x1="500" y1="220" x2="300" y2="50" class="s-ray mid"/>
<line x1="500" y1="220" x2="460" y2="125" class="s-ray mid"/>
<line x1="120" y1="115" x2="300" y2="50" class="s-muted thin"/>
<line x1="120" y1="115" x2="460" y2="125" class="s-muted thin"/>
<line x1="300" y1="50" x2="460" y2="125" class="s-muted thin"/>
<line x1="8" y1="225" x2="552" y2="225" class="s-ink mid"/>
<circle cx="60" cy="220" r="4" class="f-ink"/>
<circle cx="220" cy="225" r="4" class="f-ink"/>
<circle cx="380" cy="225" r="4" class="f-ink"/>
<circle cx="500" cy="220" r="4" class="f-ink"/>
<circle cx="120" cy="115" r="4" class="f-ink"/>
<circle cx="300" cy="50" r="4" class="f-ink"/>
<circle cx="460" cy="125" r="4" class="f-ink"/>
<path d="M100,220 A40,40 0 0 0 79.8,185.2" class="s-normal thick"/>
<text x="6" y="168" class="tx-m tx-s">node G1:</text>
<text x="6" y="181" class="tx-m tx-s">arrivals</text>
<text x="6" y="194" class="tx-m tx-s">one-sided</text>
<line x1="514" y1="119" x2="526" y2="131" class="s-warn thick"/>
<line x1="514" y1="131" x2="526" y2="119" class="s-warn thick"/>
<text x="448" y="82" class="tx-m tx-s">outside the hull:</text>
<text x="448" y="95" class="tx-m tx-s">no chord, only</text>
<text x="448" y="108" class="tx-m tx-s">extrapolation</text>
<line x1="14" y1="246" x2="34" y2="246" class="s-ray mid"/>
<text x="40" y="250" class="tx-m tx-s">chord steeper than 30°</text>
<line x1="190" y1="246" x2="210" y2="246" class="s-muted thin"/>
<text x="216" y="250" class="tx-m tx-s">other chords</text>
<line x1="300" y1="246" x2="320" y2="246" class="s-accent dash thin"/>
<text x="326" y="250" class="tx-m tx-s">convex hull of the nodes</text>
</svg></fig>
<connect>As in X-ray computed tomography: parallel rays resolve nothing along their own direction, so the scanner turns to cover all angles (Fourier-slice theorem); outside the scanned region nothing is reconstructed.</connect>
<derive>
<p><b>Goal:</b> for each geometric limit, say what the data cannot see and by how much.</p>
<h4>1. Along the chord</h4>
<ol class="chain">
<li><div class="m">\[\big\langle e^{\,i\mathbf k\cdot\mathbf x}\big\rangle_{ij}=e^{\,i\mathbf k\cdot\mathbf M_{ij}}\operatorname{sinc}\!\Big(\frac{L\,\mathbf k\cdot\hat{\mathbf t}}{2}\Big)\]</div><div class="why">The chord filter <a href="#/eq/34">(34)</a>, derived in <a href="#/p/4/4.7">4.7</a>. Every smooth field is a sum of Fourier modes, and each chord average in <a href="#/eq/23">(23)</a>, <a href="#/eq/24">(24)</a> multiplies a mode by this factor (the \(s/L\)-weighted integral of <a href="#/eq/27">(27)</a> by a similar, asymmetric one).</div></li>
<li><div class="m">\[\mathbf k\cdot\hat{\mathbf t}=\frac{2\pi m}{L},\ \ m=\pm1,\pm2,\dots\quad\Longrightarrow\quad\text{response}=0\]</div><div class="why">\(\operatorname{sinc}x=\sin x/x\) vanishes at \(x=m\pi\). A mode with a whole number of wavelengths along the chord averages to zero: for \(L=300\ \mathrm m\), wavelengths along the chord of \(300,\,150,\,100,\dots\ \mathrm m\) are invisible.</div></li>
<li><div class="m">\[|\operatorname{sinc}x|\le\frac1{|x|}\quad\Longrightarrow\quad|\text{response}|\le\frac{\lambda_\parallel}{\pi L},\qquad\lambda_\parallel=\frac{2\pi}{|\mathbf k\cdot\hat{\mathbf t}|}\]</div><div class="why">\(|\sin x|\le1\) and \(x=L\,\mathbf k\cdot\hat{\mathbf t}/2=\pi L/\lambda_\parallel\). Structure much shorter than \(L\) along the chord is suppressed by \(\lambda_\parallel/\pi L\): at most \(3\,\%\) for \(\lambda_\parallel=30\ \mathrm m\), \(L=300\ \mathrm m\).</div></li>
<li><div class="m">\[\mathbf k\perp\hat{\mathbf t}\quad\Longrightarrow\quad\operatorname{sinc}0=1\]</div><div class="why">Variation across the chord passes unattenuated, however fine, but only along the one line the chord samples.</div></li>
</ol>
<p>A chord resolves across itself, along itself only down to about \(L\). Chords of all orientations are needed (<a href="#/r/toolbox/chord-average">Fourier-slice theorem</a>). A layout whose chords are all nearly parallel, such as nodes on one line, cannot resolve structure along that line, however many chords it has.</p>
<h4>2. Vertical wind with flat layouts</h4>
<ol class="chain">
<li><div class="m">\[D_{ij}=\cos\gamma\,\big\langle\mathbf U_h\cdot\hat{\mathbf h}\big\rangle_{ij}+\sin\gamma\,\big\langle W\big\rangle_{ij},\qquad\hat{\mathbf t}=(\cos\gamma\,\hat{\mathbf h},\ \sin\gamma)\]</div><div class="why">Split the chord direction into a horizontal unit vector \(\hat{\mathbf h}\) and the elevation \(\gamma\), and insert into \(D_{ij}=\langle\mathbf U\cdot\hat{\mathbf t}\rangle\) <a href="#/eq/24">(24)</a>. \(W\) enters only through the vertical component \(\sin\gamma\) of \(\hat{\mathbf t}\).</div></li>
<li><div class="m">\[\sigma_W\approx\frac{\sigma_D}{|\sin\gamma|}\]</div><div class="why">Error propagation for \(W\) from one chord when the horizontal part is known; \(\sigma_D\approx0.09\ \mathrm{m/s}\) from <a href="#/eq/39">(39)</a>. Values in the numbers block: at \(\gamma=5^\circ\) already \(1\ \mathrm{m/s}\), the size of typical vertical wind.</div></li>
<li><div class="m">\[-\frac{c_0}{2}\big(\hat{\mathbf n}_{ij}+\hat{\mathbf n}_{ji}\big)\cdot\hat{\mathbf z}=\big\langle W\big\rangle_{ij}+\frac12\int_0^{L}\partial_z\,\delta c\,\mathrm ds+\dots\]</div><div class="why">Direction data (29) with \(\mathbf e=\hat{\mathbf z}\) on a horizontal chord. They do see \(W\), but mixed with the vertical sound-speed gradient: \(\tfrac L2|\partial_zc|\approx0.9\ \mathrm{m/s}\) (<a href="#/p/4/4.6">4.6</a>). The two separate only through chords of different length and elevation, i.e. through the geometry.</div></li>
<li><div class="m">\[\hat n_z=\sin\gamma\ \ \text{for all arrivals}\ \Longrightarrow\ (\delta c,\ \delta\mathbf U)=s\,(-\sin\gamma,\ \hat{\mathbf z})\ \ \text{solves the homogeneous system (31)}\]</div><div class="why">Each row of <a href="#/eq/31">(31)</a> is \(c+\mathbf U\cdot\hat{\mathbf n}\); the shift changes it by \(-s\sin\gamma+s\,\hat n_z=0\). This is the cone caveat of <a href="#/p/4/4.5">4.5</a>: directions on one cone (equal elevation) lie on a plane \(\hat n_z=\text{const}\). For a flat layout \(\gamma\approx0\): the vertical wind at the node is free. The true \(\hat{\mathbf n}\) differs from \(\hat{\mathbf t}\) by \(O(M)\approx0.03\), so the system is nearly, not exactly, singular.</div></li>
<li><div class="m">\[W(z)=W(0)-\int_0^{z}\big(\partial_xU+\partial_yV\big)\mathrm dz'\]</div><div class="why">A6, \(\partial_zW=-(\partial_xU+\partial_yV)\), integrated upward at fixed \((x,y)\); \(W(0)=0\) on flat ground. This is a partial remedy built into the divergence-free basis (<a href="#/p/7/7.1">7.1</a>), but errors in the horizontal wind accumulate with height.</div></li>
</ol>
<h4>3. Outside the hull and at its rim</h4>
<ol class="chain">
<li><div class="m">\[\mathbf x_i+s\,\hat{\mathbf t}=\Big(1-\frac sL\Big)\mathbf x_i+\frac sL\,\mathbf x_j,\qquad0\le s\le L\]</div><div class="why">A chord point is a convex combination of its end nodes, so it lies in the convex hull of all nodes. No kernel reaches outside: there the field is determined only by the prior (<a href="#/p/7/7.3">7.3</a>), and the posterior variance (<a href="#/p/7/7.4">7.4</a>) rises toward the prior variance with distance from the hull.</div></li>
<li><div class="m">\[\text{rim node: all }\hat{\mathbf n}_{ij}\approx\hat{\mathbf t}_{ij}\text{ in a cone of half-angle }\alpha\ \Longrightarrow\ 1-\cos\alpha\approx\tfrac12\alpha^{2}\]</div><div class="why">From a rim node all other nodes lie in a half-space. In <a href="#/eq/31">(31)</a> the columns \(1\) and \(\hat{\mathbf n}\cdot\mathbf a\) (\(\mathbf a\) the cone axis) differ by at most \(1-\cos\alpha\); \(c\) and \(\mathbf U\cdot\mathbf a\) are separated only through that difference, so their error grows like \(1/(1-\cos\alpha)\): about \(7\times\) for \(\alpha=30^\circ\), \(66\times\) for \(10^\circ\). The system is singular iff all directions lie on one circle of the sphere (<a href="#/p/4/4.5">4.5</a>).</div></li>
<li><div class="m">\[S_{ij}=\big\langle c\big\rangle_{ij}\quad(\text{no wind in the first-order model})\]</div><div class="why">The reciprocal sum (<a href="#/eq/24">24</a>) pins the sound speed along every chord independently of the node system, which relieves the \(c\)–\(\mathbf U\) trade-off in the joint inversion. The trade-off remains in the node data alone.</div></li>
</ol>
<h4>4. Below the Fresnel radius</h4>
<ol class="chain">
<li><div class="m">\[2\sqrt{\Big(\frac L2\Big)^{2}+r^{2}}-L\approx\frac{2r^{2}}{L}=\frac\lambda2\quad\Longrightarrow\quad r_F=\frac12\sqrt{\lambda L}\]</div><div class="why">The first Fresnel zone contains the paths via a point at distance \(r\) from the chord midpoint whose length exceeds the direct one by less than half a wavelength (Taylor expansion of the square root). For \(2\ \mathrm{kHz}\), \(\lambda=0.17\ \mathrm m\), \(L=300\ \mathrm m\): \(r_F=3.6\ \mathrm m\).</div></li>
<li><div class="m">\[\frac{r_F}{\Delta}=\frac{3.6\ \mathrm m}{70\ \mathrm m}\approx0.05\ll1\]</div><div class="why">A1 requires \(r_F\ll\Delta\) (<a href="#/p/1/1.2">1.2</a>): then the chord integral (23) is a good model. At \(200\ \mathrm{Hz}\) the radius is \(11\ \mathrm m\); for \(L=1\ \mathrm{km}\) at \(2\ \mathrm{kHz}\), \(6.5\ \mathrm m\).</div></li>
<li><div class="m">\[\text{structure}\lesssim r_F:\quad\text{chord integral}\ \to\ \text{finite-frequency kernel}\]</div><div class="why">The travel time then depends on the frequency and on the position of the structure inside the Fresnel zone, and the sensitivity is a 3D "banana–doughnut" around the chord (known from seismology); it is smallest on the geometric ray itself. The chord theory cannot describe it. So \(r_F\) is a floor under the resolution, independent of the count in <a href="#/p/6/6.1">6.1</a>.</div></li>
</ol>
</derive>
<background title="Chord filter and Fourier-slice theorem" tool="chord-average"><p>The Fourier-slice theorem: integrating a field along all lines parallel to \(\hat{\mathbf t}\) gives a function on the plane perpendicular to \(\hat{\mathbf t}\), whose 2D Fourier transform is the 3D transform of the field restricted to the plane \(\mathbf k\cdot\hat{\mathbf t}=0\). A finite chord thickens this plane to a slab \(|\mathbf k\cdot\hat{\mathbf t}|\lesssim2\pi/L\) (main lobe of the sinc). A set of chord directions therefore covers a union of such slabs; all wave vectors are reached only if the directions spread over the sphere.</p></background>
<background title="Fresnel zone" tool="geometric-acoustics"><p>The first Fresnel zone is the region whose scattered paths arrive within half a period of the direct path, i.e. interfere constructively with it. It is widest at mid-chord, with radius \(r_F=\tfrac12\sqrt{\lambda L}\). Structure much smaller than \(r_F\) diffracts the wave instead of delaying it as a whole; structure much larger acts like a smooth medium, where rays and chord integrals are valid.</p></background>
<numbers><p>Vertical-wind error of a single chord, \(\sigma_W=\sigma_D/\sin\gamma\) with \(\sigma_D=0.09\ \mathrm{m/s}\):</p>
<div class="tw"><table class="t"><tr><th>elevation \(\gamma\)</th><th>1°</th><th>5°</th><th>10°</th><th>30°</th><th>60°</th></tr>
<tr><td>\(\sin\gamma\)</td><td>0.017</td><td>0.087</td><td>0.17</td><td>0.50</td><td>0.87</td></tr>
<tr><td>\(\sigma_W\) in m/s</td><td>5.2</td><td>1.0</td><td>0.52</td><td>0.18</td><td>0.10</td></tr></table></div></numbers>
<watch><ul><li>Orientation coverage matters more than the number of chords: 190 chords between nodes on one horizontal line are all parallel to it.</li><li>A flat array, all drones at one height, leaves \(W\) and the vertical sound-speed gradient nearly confounded; keep some nodes high.</li></ul></watch>
</step>
</part>`);
