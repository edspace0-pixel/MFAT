MFAT.addPart(String.raw`
<part id="9" title="Algorithm and verification" short="Algorithm" sec="§9">
<lead>This part ties the site together: the whole scheme as one pipeline (9.1), the last product of the inversion, the streamlines of the mean wind (9.2), and the three tests that must pass on synthetic data before any real measurement is believed (9.3).</lead>
<context><p><b>Needs:</b> every earlier part — measurement (<a href="#/p/3">3</a>), forward model (<a href="#/p/4">4</a>), averaging (<a href="#/p/5">5</a>), linear inversion (<a href="#/p/7">7</a>), fronts (<a href="#/p/8">8</a>). <b>Delivers:</b> the end-to-end recipe, equation (54), and the acceptance tests.</p></context>

<step status="verified" id="9.1" short="Pipeline" title="The full pipeline" eqs="" passes="pipeline → mean field" usedin="9.3">
<does><p>Strings the whole site into one flow: coded simultaneous shots, window averages, a staged linear inversion, and, only if the geometry or the Mach number demands it, the nonlinear front iteration. The end product is the mean field, its error map and its streamlines.</p></does>
<pdfnote>The PDF's flowchart is strictly feed-forward and cites the PDF's own section numbers; the boxes here cite the steps of this site (the PDF's "linear-field fit, 4.4" is step 4.6, "front iteration, 8.3" is 8.5–8.6, "full linear inversion, 7" is 7.1–7.4). The dashed arrows are added from the PDF's own text: a trend across sub-windows larger than the error bar (end of section 5.4) sends the window back to be shortened or moved, and the leave-out prediction error (end of 7.3 and stage 3 of 7.4) tunes the prior weight and the resolution.</pdfnote>
<fig caption="The pipeline of the scheme. Solid arrows: data flow. Dashed arrows: feedback loops. Blue boxes: measurement and averaging, grey boxes: inversion, green box: result. Numbers are steps of this site.">
<svg viewBox="0 0 650 610" role="img" aria-label="Flowchart of the full pipeline from frequency bands to streamlines, with a decision box and a bypass">
<defs>
<marker id="m91-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-ink"/></marker>
<marker id="m91-d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-muted"/></marker>
</defs>
<rect x="170" y="10" width="270" height="36" rx="8" class="f-sound-soft s-sound thin"/>
<text x="305" y="26" class="tx tx-b" text-anchor="middle">Frequency bands and window</text>
<text x="305" y="40" class="tx-m tx-s" text-anchor="middle">steps 2.4 · 3.2 · 5.1</text>
<rect x="170" y="68" width="270" height="36" rx="8" class="f-sound-soft s-sound thin"/>
<text x="305" y="84" class="tx tx-b" text-anchor="middle">Simultaneous shots</text>
<text x="305" y="98" class="tx-m tx-s" text-anchor="middle">steps 1.4 · 5.1</text>
<rect x="170" y="126" width="270" height="36" rx="8" class="f-sound-soft s-sound thin"/>
<text x="305" y="142" class="tx tx-b" text-anchor="middle">Arrival times τ and slowness vectors p</text>
<text x="305" y="156" class="tx-m tx-s" text-anchor="middle">steps 3.1 · 3.2 · 3.3 · 3.4</text>
<rect x="170" y="184" width="270" height="36" rx="8" class="f-sound-soft s-sound thin"/>
<text x="305" y="200" class="tx tx-b" text-anchor="middle">Window averages and error bars</text>
<text x="305" y="214" class="tx-m tx-s" text-anchor="middle">steps 5.1 · 5.2 · 5.3 · 5.4</text>
<rect x="170" y="242" width="270" height="36" rx="8" class="f-panel s-ink thin"/>
<text x="305" y="258" class="tx tx-b" text-anchor="middle">Quick look per pair and per node</text>
<text x="305" y="272" class="tx-m tx-s" text-anchor="middle">steps 2.6 · 2.7 · 4.5</text>
<rect x="170" y="300" width="270" height="36" rx="8" class="f-panel s-ink thin"/>
<text x="305" y="316" class="tx tx-b" text-anchor="middle">Linear-field fit (15 parameters)</text>
<text x="305" y="330" class="tx-m tx-s" text-anchor="middle">steps 4.6 · 7.5</text>
<rect x="170" y="358" width="270" height="36" rx="8" class="f-panel s-ink thin"/>
<text x="305" y="374" class="tx tx-b" text-anchor="middle">Full linear inversion</text>
<text x="305" y="388" class="tx-m tx-s" text-anchor="middle">steps 7.1 · 7.2 · 7.3 · 7.4</text>
<path d="M305,416 L440,448 L305,480 L170,448 Z" class="f-ray-soft s-ray thin"/>
<text x="305" y="446" class="tx tx-b" text-anchor="middle">Bending or second order?</text>
<text x="305" y="462" class="tx-m tx-s" text-anchor="middle">s_mid not ≪ Δ ? · 8.1</text>
<rect x="170" y="502" width="270" height="36" rx="8" class="f-panel s-ink thin"/>
<text x="305" y="518" class="tx tx-b" text-anchor="middle">Front iteration</text>
<text x="305" y="532" class="tx-m tx-s" text-anchor="middle">steps 8.2 · 8.4 · 8.5 · 8.6</text>
<rect x="170" y="560" width="270" height="36" rx="8" class="f-wind-soft s-wind thin"/>
<text x="305" y="576" class="tx tx-b" text-anchor="middle">Mean field, error map, streamlines</text>
<text x="305" y="590" class="tx-m tx-s" text-anchor="middle">steps 7.4 · 9.2</text>
<line x1="305" y1="46" x2="305" y2="68" class="s-ink mid" marker-end="url(#m91-a)"/>
<line x1="305" y1="104" x2="305" y2="126" class="s-ink mid" marker-end="url(#m91-a)"/>
<line x1="305" y1="162" x2="305" y2="184" class="s-ink mid" marker-end="url(#m91-a)"/>
<line x1="305" y1="220" x2="305" y2="242" class="s-ink mid" marker-end="url(#m91-a)"/>
<line x1="305" y1="278" x2="305" y2="300" class="s-ink mid" marker-end="url(#m91-a)"/>
<line x1="305" y1="336" x2="305" y2="358" class="s-ink mid" marker-end="url(#m91-a)"/>
<line x1="305" y1="394" x2="305" y2="416" class="s-ink mid" marker-end="url(#m91-a)"/>
<line x1="305" y1="480" x2="305" y2="502" class="s-ink mid" marker-end="url(#m91-a)"/>
<line x1="305" y1="538" x2="305" y2="560" class="s-ink mid" marker-end="url(#m91-a)"/>
<text x="313" y="496" class="tx-m">yes</text>
<path d="M440,448 H500 V578 H442" class="s-ink mid" marker-end="url(#m91-a)"/>
<text x="508" y="440" class="tx-m">no: straight</text>
<text x="508" y="454" class="tx-m">chords suffice</text>
<path d="M170,202 H130 V28 H168" class="s-muted dash mid" marker-end="url(#m91-d)"/>
<text x="122" y="104" class="tx-m tx-s" text-anchor="end">trend &gt; error bar:</text>
<text x="122" y="118" class="tx-m tx-s" text-anchor="end">shorten or move</text>
<text x="122" y="132" class="tx-m tx-s" text-anchor="end">the window (5.4)</text>
<path d="M440,368 C480,360 480,392 442,386" class="s-muted dash mid" marker-end="url(#m91-d)"/>
<text x="490" y="368" class="tx-m tx-s">leave-out error:</text>
<text x="490" y="382" class="tx-m tx-s">tune γ and Δ (7.3, 7.5)</text>
</svg></fig>
<connect>It is the usual flight-test data-reduction chain: record, average, fit a model, inspect residuals. Here the fit is a Bayesian least-squares problem and the residual check is built in as a feedback loop.</connect>
<background title="Stage by stage: what each box produces">
<ul>
<li><b>Bands and window:</b> one band per emitter, separable because frequency is conserved along rays (<a href="#/p/2/2.4">2.4</a>) and wide enough to resolve the phase ambiguity (<a href="#/eq/17">(17)</a>); a window much longer than \(T_{\mathrm{int}}\) (<a href="#/p/5/5.1">5.1</a>).</li>
<li><b>Shots:</b> both directions of every pair at the same instant (<a href="#/p/1/1.4">1.4</a>).</li>
<li><b>Data:</b> \(\tau_{ij}\) from group delay plus carrier phase (<a href="#/p/3/3.2">3.2</a>), \(\mathbf p_{ij}\) from array time differences (<a href="#/p/3/3.3">3.3</a>): 4 numbers per ordered pair.</li>
<li><b>Averages:</b> the unbiased combinations (<a href="#/p/5/5.2">5.2</a>) with sub-window error bars, which fill \(\mathbf C_d\) (<a href="#/p/5/5.4">5.4</a>).</li>
<li><b>Quick look:</b> \(U_\parallel,c,U_\perp\) per pair (<a href="#/p/2/2.6">2.6</a>, <a href="#/p/2/2.7">2.7</a>), \(c,\mathbf U\) per node (<a href="#/p/4/4.5">4.5</a>): outlier check.</li>
<li><b>Linear fit:</b> 15 parameters with the kernels <a href="#/eq/33">(33)</a> (<a href="#/p/4/4.6">4.6</a>, <a href="#/p/7/7.5">7.5</a>).</li>
<li><b>Full inversion:</b> \(\hat{\mathbf m}\), \(\mathbf C_{\mathrm{post}}\), \(\mathbf R\) (<a href="#/p/7/7.1">7.1</a>–<a href="#/p/7/7.4">7.4</a>).</li>
<li><b>Decision:</b> is the sag still \(\ll\Delta\) and \(M^{2}c_0\) far below the direction error bars (<a href="#/eq/48">(48)</a>)?</li>
<li><b>Front iteration:</b> starts from the linear result, alternates field and pattern steps (<a href="#/p/8/8.5">8.5</a>, <a href="#/p/8/8.6">8.6</a>).</li>
<li><b>Result:</b> \(\mathbf U(\mathbf x)\), \(C(\mathbf x)\), their variance (<a href="#/eq/46">(46)</a>) and streamlines (<a href="#/p/9/9.2">9.2</a>), trusted only after the tests of <a href="#/p/9/9.3">9.3</a>.</li>
</ul>
</background>
<watch><ul><li>Averaging comes <i>before</i> the inversion, and what is averaged are the inverse-time combinations, transverse direction components and inverse slowness magnitudes of <a href="#/p/5/5.2">5.2</a>, not raw \(\tau\) or unit vectors.</li><li>The decision uses the linear result, so a badly wrong linear field can misjudge the bending. In doubt, run the front iteration: it starts from the linear result and costs computation, not accuracy.</li></ul></watch>
</step>

<step status="verified" id="9.2" short="Streamlines" title="Streamlines of the mean wind" eqs="54" passes="curves along the mean wind">
<does><p>Turns the estimated mean wind into curves that follow it: integral curves of the unit direction field \(\mathbf U/|\mathbf U|\), traced numerically with Runge–Kutta 4. They show the flow pattern of the <i>mean</i> field, not the paths of air parcels in the turbulent flow.</p></does>
<key>
\[\frac{\mathrm d\mathbf x}{\mathrm d\ell}=\frac{\mathbf U(\mathbf x)}{|\mathbf U(\mathbf x)|}\tag{54}\]
</key>
<pdfnote>The PDF gives (54) without its conditions. It holds only where \(\mathbf U\ne0\): at a stagnation point the direction is undefined. And the curves are streamlines of the <i>mean</i> field \(\mathbf U\); an air parcel in the real, turbulent flow follows \(\mathrm d\mathbf x/\mathrm dt=\mathbf u(\mathbf x,t)\) and wanders away from them (see the numbers block).</pdfnote>
<fig caption="Streamlines of a saddle flow U = (a x, −a y), a = 0.05 s⁻¹ (curves x y = const; 3.2 px per metre, region ±85 m by ±45 m). Arrows give the direction. At the origin U = 0 and the direction is undefined; inside the dotted circle |U| &lt; 0.2 m/s the tracing stops. The dashed grey line is one schematic particle path of the turbulent flow: it crosses mean streamlines.">
<svg viewBox="0 0 560 330" role="img" aria-label="Streamlines of a saddle flow with a stagnation point and one wandering particle path">
<defs>
<marker id="m92-w" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-wind"/></marker>
</defs>
<path d="M290.7,6.0 L292.1,23.5 L293.8,38.9 L295.7,52.4 L297.9,64.2 L300.4,74.7 L303.2,83.8 L306.4,91.9 L310.1,98.9 L314.2,105.1 L319.0,110.6 L324.4,115.4 L330.5,119.6 L337.5,123.3 L345.4,126.5 L354.5,129.4 L364.8,131.9 L376.5,134.1 L389.8,136.0 L405.0,137.7 L422.3,139.2 L442.0,140.5 L464.4,141.7 L489.9,142.7 L519.0,143.6 L552.0,144.4" class="s-wind mid"/>
<line x1="319.2" y1="110.8" x2="321.9" y2="113.5" class="s-wind mid" marker-end="url(#m92-w)"/>
<path d="M290.7,294.0 L292.1,276.5 L293.8,261.1 L295.7,247.6 L297.9,235.8 L300.4,225.3 L303.2,216.2 L306.4,208.1 L310.1,201.1 L314.2,194.9 L319.0,189.4 L324.4,184.6 L330.5,180.4 L337.5,176.7 L345.4,173.5 L354.5,170.6 L364.8,168.1 L376.5,165.9 L389.8,164.0 L405.0,162.3 L422.3,160.8 L442.0,159.5 L464.4,158.3 L489.9,157.3 L519.0,156.4 L552.0,155.6" class="s-wind mid"/>
<line x1="319.2" y1="189.2" x2="321.9" y2="186.5" class="s-wind mid" marker-end="url(#m92-w)"/>
<path d="M269.3,6.0 L267.9,23.5 L266.2,38.9 L264.3,52.4 L262.1,64.2 L259.6,74.7 L256.8,83.8 L253.6,91.9 L249.9,98.9 L245.8,105.1 L241.0,110.6 L235.6,115.4 L229.5,119.6 L222.5,123.3 L214.6,126.5 L205.5,129.4 L195.2,131.9 L183.5,134.1 L170.2,136.0 L155.0,137.7 L137.7,139.2 L118.0,140.5 L95.6,141.7 L70.1,142.7 L41.0,143.6 L8.0,144.4" class="s-wind mid"/>
<line x1="240.8" y1="110.8" x2="238.1" y2="113.5" class="s-wind mid" marker-end="url(#m92-w)"/>
<path d="M269.3,294.0 L267.9,276.5 L266.2,261.1 L264.3,247.6 L262.1,235.8 L259.6,225.3 L256.8,216.2 L253.6,208.1 L249.9,201.1 L245.8,194.9 L241.0,189.4 L235.6,184.6 L229.5,180.4 L222.5,176.7 L214.6,173.5 L205.5,170.6 L195.2,168.1 L183.5,165.9 L170.2,164.0 L155.0,162.3 L137.7,160.8 L118.0,159.5 L95.6,158.3 L70.1,157.3 L41.0,156.4 L8.0,155.6" class="s-wind mid"/>
<line x1="240.8" y1="189.2" x2="238.1" y2="186.5" class="s-wind mid" marker-end="url(#m92-w)"/>
<path d="M315.6,6.0 L318.6,17.3 L321.8,27.6 L325.4,37.2 L329.2,46.0 L333.4,54.1 L337.9,61.6 L342.9,68.5 L348.2,74.9 L354.0,80.8 L360.2,86.2 L367.0,91.2 L374.4,95.8 L382.4,100.0 L391.1,103.9 L400.5,107.5 L410.8,110.8 L421.8,113.9 L433.9,116.7 L446.9,119.3 L461.1,121.7 L476.4,123.9 L493.1,126.0 L511.1,127.8 L530.7,129.6 L552.0,131.2" class="s-wind mid"/>
<line x1="351.6" y1="78.4" x2="354.3" y2="81.2" class="s-wind mid" marker-end="url(#m92-w)"/>
<path d="M315.6,294.0 L318.6,282.7 L321.8,272.4 L325.4,262.8 L329.2,254.0 L333.4,245.9 L337.9,238.4 L342.9,231.5 L348.2,225.1 L354.0,219.2 L360.2,213.8 L367.0,208.8 L374.4,204.2 L382.4,200.0 L391.1,196.1 L400.5,192.5 L410.8,189.2 L421.8,186.1 L433.9,183.3 L446.9,180.7 L461.1,178.3 L476.4,176.1 L493.1,174.0 L511.1,172.2 L530.7,170.4 L552.0,168.8" class="s-wind mid"/>
<line x1="351.6" y1="221.6" x2="354.3" y2="218.8" class="s-wind mid" marker-end="url(#m92-w)"/>
<path d="M244.4,6.0 L241.4,17.3 L238.2,27.6 L234.6,37.2 L230.8,46.0 L226.6,54.1 L222.1,61.6 L217.1,68.5 L211.8,74.9 L206.0,80.8 L199.8,86.2 L193.0,91.2 L185.6,95.8 L177.6,100.0 L168.9,103.9 L159.5,107.5 L149.2,110.8 L138.2,113.9 L126.1,116.7 L113.1,119.3 L98.9,121.7 L83.6,123.9 L66.9,126.0 L48.9,127.8 L29.3,129.6 L8.0,131.2" class="s-wind mid"/>
<line x1="208.4" y1="78.4" x2="205.7" y2="81.2" class="s-wind mid" marker-end="url(#m92-w)"/>
<path d="M244.4,294.0 L241.4,282.7 L238.2,272.4 L234.6,262.8 L230.8,254.0 L226.6,245.9 L222.1,238.4 L217.1,231.5 L211.8,225.1 L206.0,219.2 L199.8,213.8 L193.0,208.8 L185.6,204.2 L177.6,200.0 L168.9,196.1 L159.5,192.5 L149.2,189.2 L138.2,186.1 L126.1,183.3 L113.1,180.7 L98.9,178.3 L83.6,176.1 L66.9,174.0 L48.9,172.2 L29.3,170.4 L8.0,168.8" class="s-wind mid"/>
<line x1="208.4" y1="221.6" x2="205.7" y2="218.8" class="s-wind mid" marker-end="url(#m92-w)"/>
<path d="M365.3,6.0 L369.4,12.5 L373.6,18.8 L378.1,24.7 L382.7,30.4 L387.6,35.8 L392.7,41.0 L398.1,45.9 L403.7,50.6 L409.5,55.1 L415.7,59.4 L422.1,63.5 L428.9,67.5 L435.9,71.2 L443.3,74.8 L451.1,78.2 L459.2,81.4 L467.7,84.5 L476.6,87.5 L485.9,90.3 L495.7,93.0 L506.0,95.6 L516.7,98.1 L527.9,100.4 L539.7,102.7 L552.0,104.8" class="s-wind mid"/>
<line x1="390.9" y1="39.1" x2="393.6" y2="41.9" class="s-wind mid" marker-end="url(#m92-w)"/>
<path d="M365.3,294.0 L369.4,287.5 L373.6,281.2 L378.1,275.3 L382.7,269.6 L387.6,264.2 L392.7,259.0 L398.1,254.1 L403.7,249.4 L409.5,244.9 L415.7,240.6 L422.1,236.5 L428.9,232.5 L435.9,228.8 L443.3,225.2 L451.1,221.8 L459.2,218.6 L467.7,215.5 L476.6,212.5 L485.9,209.7 L495.7,207.0 L506.0,204.4 L516.7,201.9 L527.9,199.6 L539.7,197.3 L552.0,195.2" class="s-wind mid"/>
<line x1="390.9" y1="260.9" x2="393.6" y2="258.1" class="s-wind mid" marker-end="url(#m92-w)"/>
<path d="M194.7,6.0 L190.6,12.5 L186.4,18.8 L181.9,24.7 L177.3,30.4 L172.4,35.8 L167.3,41.0 L161.9,45.9 L156.3,50.6 L150.5,55.1 L144.3,59.4 L137.9,63.5 L131.1,67.5 L124.1,71.2 L116.7,74.8 L108.9,78.2 L100.8,81.4 L92.3,84.5 L83.4,87.5 L74.1,90.3 L64.3,93.0 L54.0,95.6 L43.3,98.1 L32.1,100.4 L20.3,102.7 L8.0,104.8" class="s-wind mid"/>
<line x1="169.1" y1="39.1" x2="166.4" y2="41.9" class="s-wind mid" marker-end="url(#m92-w)"/>
<path d="M194.7,294.0 L190.6,287.5 L186.4,281.2 L181.9,275.3 L177.3,269.6 L172.4,264.2 L167.3,259.0 L161.9,254.1 L156.3,249.4 L150.5,244.9 L144.3,240.6 L137.9,236.5 L131.1,232.5 L124.1,228.8 L116.7,225.2 L108.9,221.8 L100.8,218.6 L92.3,215.5 L83.4,212.5 L74.1,209.7 L64.3,207.0 L54.0,204.4 L43.3,201.9 L32.1,199.6 L20.3,197.3 L8.0,195.2" class="s-wind mid"/>
<line x1="169.1" y1="260.9" x2="166.4" y2="258.1" class="s-wind mid" marker-end="url(#m92-w)"/>
<line x1="293" y1="150" x2="552" y2="150" class="s-wind mid"/>
<line x1="400" y1="150" x2="405" y2="150" class="s-wind mid" marker-end="url(#m92-w)"/>
<line x1="267" y1="150" x2="8" y2="150" class="s-wind mid"/>
<line x1="160" y1="150" x2="155" y2="150" class="s-wind mid" marker-end="url(#m92-w)"/>
<line x1="280" y1="6" x2="280" y2="137" class="s-wind mid"/>
<line x1="280" y1="60" x2="280" y2="65" class="s-wind mid" marker-end="url(#m92-w)"/>
<line x1="280" y1="294" x2="280" y2="163" class="s-wind mid"/>
<line x1="280" y1="240" x2="280" y2="235" class="s-wind mid" marker-end="url(#m92-w)"/>
<path d="M315.8,7.1 L324.5,23.1 L329.7,36.2 L332.5,47.6 L334.8,58.0 L337.5,67.1 L341.0,74.9 L345.5,81.3 L350.8,86.3 L356.7,89.9 L362.9,92.3 L369.2,93.7 L375.4,94.3 L381.5,94.5 L387.4,94.5 L392.9,94.5 L398.2,94.8 L403.2,95.4 L407.9,96.6 L412.5,98.3 L416.9,100.7 L421.1,103.6 L425.3,106.9 L429.5,110.6 L433.7,114.4 L438.0,118.3 L442.4,121.8 L446.9,125.0 L451.6,127.6 L456.4,129.5 L461.3,130.7 L466.3,130.9 L471.4,130.4 L476.6,129.1 L481.9,127.1 L487.2,124.6 L492.4,121.8 L497.7,118.9 L502.9,116.2 L508.0,113.8 L513.1,111.9 L518.0,110.7 L522.9,110.3 L527.8,110.8 L532.5,112.2 L537.2,114.4" class="s-muted dash mid"/>
<circle cx="280" cy="150" r="12.8" class="s-ink dot"/>
<circle cx="280" cy="150" r="3" class="f-ink"/>
<line x1="8" y1="316" x2="34" y2="316" class="s-wind mid"/>
<text x="40" y="320" class="tx-m">mean streamline</text>
<line x1="140" y1="316" x2="166" y2="316" class="s-muted dash mid"/>
<text x="172" y="320" class="tx-m">particle path (schematic)</text>
<circle cx="345" cy="316" r="6" class="s-ink dot"/>
<text x="356" y="320" class="tx-m">|U| &lt; U_min: stop</text>
<circle cx="480" cy="316" r="3" class="f-ink"/>
<text x="490" y="320" class="tx-m">U = 0</text>
</svg></fig>
<connect>In steady flow, streamlines, pathlines and streaklines coincide (fluid mechanics). Here only the <i>mean</i> field is steady, so the coincidence holds for the mean field alone, not for real air parcels.</connect>
<derive>
<p><b>Goal:</b> from the definition of a streamline to the unit-speed equation (54), and then to a numerical scheme with a safe step size and a stopping rule.</p>
<ol class="chain">
<li><div class="m">\[\frac{\mathrm d\mathbf x}{\mathrm d\sigma}=\mathbf U\big(\mathbf x(\sigma)\big)\]</div><div class="why">Definition: a streamline is a curve whose tangent is the wind vector at every point. Any parameter \(\sigma\) with this property will do; read it as a pseudo-time, the time a parcel would need if the mean field were frozen. Equivalent: \(\mathrm d\mathbf x\times\mathbf U=0\), i.e. \(\mathrm dx_1/U_1=\mathrm dx_2/U_2=\mathrm dx_3/U_3\) (see <a href="#/r/toolbox/streamlines">streamlines as integral curves</a>).</div></li>
<li><div class="m">\[\mathbf U\ \text{Lipschitz}\;\Longrightarrow\;\text{exactly one curve through every start point}\]</div><div class="why"><b>Picard–Lindelöf theorem</b>: an ODE \(\dot{\mathbf x}=\mathbf f(\mathbf x)\) with a Lipschitz right-hand side has, for every initial point, a unique local solution. \(\mathbf U=\nabla\times\boldsymbol\Psi\) built from cubic B-splines (<a href="#/eq/43">(43)</a>) is continuously differentiable, hence locally Lipschitz. Consequence: two streamlines never cross, and a point with \(\mathbf U=0\) is itself a (constant) solution.</div></li>
<li><div class="m">\[\frac{\mathrm d\ell}{\mathrm d\sigma}=\Big|\frac{\mathrm d\mathbf x}{\mathrm d\sigma}\Big|=|\mathbf U(\mathbf x)|\]</div><div class="why">Arc length \(\ell=\int|\mathrm d\mathbf x|\) along the curve (length of the velocity vector, integrated). Insert step 1.</div></li>
<li><div class="m">\[\frac{\mathrm d\mathbf x}{\mathrm d\ell}=\frac{\mathrm d\mathbf x/\mathrm d\sigma}{\mathrm d\ell/\mathrm d\sigma}=\frac{\mathbf U}{|\mathbf U|}\]</div><div class="why">Chain rule for the change of parameter \(\sigma\to\ell\). It is allowed where \(|\mathbf U|\gt0\), because then \(\ell(\sigma)\) is strictly increasing and can be inverted. This is <a href="#/eq/54">(54)</a>. The curve is the same as in step 1; only its parametrization changed.</div></li>
<li><div class="m">\[\Big|\frac{\mathrm d\mathbf x}{\mathrm d\ell}\Big|=\frac{|\mathbf U|}{|\mathbf U|}=1\]</div><div class="why">Check, and the reason for normalizing: the right-hand side is a unit vector, so one step \(h\) in \(\ell\) always moves the point by (almost exactly) the length \(h\), whether the wind is 0.1 or 10 m/s. With step \(\mathrm d\sigma\) instead, a 5 s step covers 0.5 m in slow air and 50 m in fast air. The step can now be chosen as a fraction of the resolution \(\Delta\).</div></li>
<li><div class="m">\[\hat{\mathbf U}\equiv\frac{\mathbf U}{|\mathbf U|},\qquad \frac{\mathrm d\hat{\mathbf U}}{\mathrm d\ell}=\frac{1}{|\mathbf U|}\Big(\mathbf I-\hat{\mathbf U}\hat{\mathbf U}^{\mathsf T}\Big)\big(\hat{\mathbf U}\cdot\nabla\big)\mathbf U\]</div><div class="why">Curvature of the streamline. Quotient rule: \(\mathrm d\hat{\mathbf U}/\mathrm d\ell=\frac{1}{|\mathbf U|}\frac{\mathrm d\mathbf U}{\mathrm d\ell}-\frac{\mathbf U}{|\mathbf U|^{2}}\frac{\mathrm d|\mathbf U|}{\mathrm d\ell}\), with \(\mathrm d\mathbf U/\mathrm d\ell=(\hat{\mathbf U}\cdot\nabla)\mathbf U\) and \(\mathrm d|\mathbf U|/\mathrm d\ell=\hat{\mathbf U}\cdot\mathrm d\mathbf U/\mathrm d\ell\). The bracket removes the part along \(\hat{\mathbf U}\): only the turning of the direction remains. So the radius of curvature is \(R=|\mathbf U|/\big|(\mathbf I-\hat{\mathbf U}\hat{\mathbf U}^{\mathsf T})(\hat{\mathbf U}\cdot\nabla)\mathbf U\big|\); slow air or strong gradients mean tight bends.</div></li>
<li><div class="m">\[\mathbf k_1=\hat{\mathbf U}(\mathbf x_n),\ \ \mathbf k_2=\hat{\mathbf U}\big(\mathbf x_n+\tfrac h2\mathbf k_1\big),\ \ \mathbf k_3=\hat{\mathbf U}\big(\mathbf x_n+\tfrac h2\mathbf k_2\big),\ \ \mathbf k_4=\hat{\mathbf U}\big(\mathbf x_n+h\,\mathbf k_3\big)\]</div><div class="why">Classical <b>Runge–Kutta method of order 4</b> for \(\mathrm d\mathbf x/\mathrm d\ell=\mathbf f(\mathbf x)\) with \(\mathbf f=\hat{\mathbf U}\): four evaluations of the direction field per step, at the start, twice at the midpoint, and at the end of a trial step. \(\hat{\mathbf U}\) is evaluated from the estimated coefficients: \(\mathbf U=\nabla\times\boldsymbol\Psi\) needs the first derivatives of the basis functions.</div></li>
<li><div class="m">\[\mathbf x_{n+1}=\mathbf x_n+\frac h6\big(\mathbf k_1+2\mathbf k_2+2\mathbf k_3+\mathbf k_4\big)\]</div><div class="why">Weighted average of the four slopes (Simpson-like weights \(1,2,2,1\)). Taylor comparison with the exact flow shows agreement up to \(h^{4}\): local error \(O(h^{5})\), global error \(O(h^{4})\) on a fixed path length. Halving \(h\) cuts the error by about 16 (checked in the example).</div></li>
<li><div class="m">\[h\ll R_{\min}\sim\frac{|\mathbf U|}{|\nabla\mathbf U|},\qquad h\approx\frac{\Delta}{5}\ \text{as a start}\]</div><div class="why">Step-size rule: the step must be small against the smallest radius of curvature met on the path (step 6). The estimated field varies on the scale \(\Delta\), so where \(|\mathbf U|\) is not small \(R\gtrsim\Delta\) and \(h\approx\Delta/5\) suffices (a practical choice, not a theorem). Near slow air \(R\) shrinks (step 10): reduce \(h\) there or use an adaptive step.</div></li>
<li><div class="m">\[\mathbf U\approx\mathbf A\,(\mathbf x-\mathbf x_s),\quad \mathbf A=\nabla\mathbf U(\mathbf x_s),\ \operatorname{tr}\mathbf A=0\;\Longrightarrow\;\hat{\mathbf U}\to\frac{\mathbf A\hat{\mathbf r}}{|\mathbf A\hat{\mathbf r}|}\ \ (r\to0)\]</div><div class="why">Behaviour at a stagnation point \(\mathbf x_s\) (\(\mathbf U(\mathbf x_s)=0\), \(\mathbf A\) invertible): <a href="#/r/toolbox/taylor">Taylor expansion</a> to first order, \(\mathbf r=\mathbf x-\mathbf x_s=r\hat{\mathbf r}\); the trace vanishes by <a href="#/p/1/1.6">A6</a>. The limit of \(\hat{\mathbf U}\) depends on the direction \(\hat{\mathbf r}\) of approach, so \(\hat{\mathbf U}\) has no continuous extension to \(\mathbf x_s\); also \(R\sim r\) there, by step 6. Two streamlines that pass close to a saddle part ways.</div></li>
<li><div class="m">\[\text{stop if}\quad |\mathbf U(\mathbf x_n)|\lt U_{\min}\ \ \text{or}\ \ \mathbf x_n\notin\text{hull of the nodes}\]</div><div class="why">Stopping rule. The direction of \(\mathbf U\) is meaningful only if \(|\mathbf U|\) exceeds its posterior error \(\sigma_U\) from <a href="#/eq/46">(46)</a>: the direction error is about \(\sigma_U/|\mathbf U|\) rad. A practical value is \(U_{\min}\approx2\sigma_U\). Outside the convex hull of the nodes the field is extrapolation (<a href="#/p/6/6.3">6.3</a>). To trace backwards, use \(h\lt0\).</div></li>
<li><div class="m">\[\mathbf m^{(s)}=\hat{\mathbf m}+\mathbf L\mathbf z^{(s)},\quad \mathbf L\mathbf L^{\mathsf T}=\mathbf C_{\mathrm{post}},\quad \mathbf z^{(s)}\sim\mathcal N(\mathbf 0,\mathbf I)\]</div><div class="why">Uncertainty of the streamlines (a recommended addition, not in the PDF). Draw several coefficient vectors from the Gaussian posterior of <a href="#/eq/45">(45)</a> (Cholesky factor \(\mathbf L\)), trace one streamline per draw from the same seed, and show the bundle. The bundle fans out near saddles and slow air, exactly where the streamline is unreliable.</div></li>
</ol>
<p>The result is a picture of the mean flow pattern: where air enters, passes, splits and turns. It is a derived product of the inversion, not a new measurement.</p>
</derive>
<background title="Streamlines, pathlines and streaklines" tool="streamlines"><p>Streamline: tangent to the instantaneous velocity field at one instant. Pathline: trajectory of one parcel in time. Streakline: line of all parcels that passed one point earlier (smoke). In a steady field all three coincide. In the turbulent wind they do not, and the scheme only knows the window mean \(\mathbf U\): the curves of (54) are the streamlines of that mean field, an Eulerian quantity. Mean parcel paths (Lagrangian) differ, because positions scatter and the field is nonlinear in position.</p></background>
<background title="Runge–Kutta 4 in one picture"><p>The slope at the start (\(\mathbf k_1\)) is not the best slope over the whole step. \(\mathbf k_2\) and \(\mathbf k_3\) probe the midpoint (first with the start slope, then with the improved one) and \(\mathbf k_4\) the end point; Simpson weights \(1,2,2,1\) combine them. Euler uses only \(\mathbf k_1\) and is of order 1: its curve drifts off by \(O(h)\) per unit length, so curved streamlines spiral outward or inward.</p></background>
<example title="Saddle flow: exact check of RK4"><p>\(\mathbf U=(ax,-ay)\), \(a=0.05\ \mathrm s^{-1}\). Dividing the two components of \(\mathrm d\mathbf x/\mathrm d\sigma\): \(\mathrm dy/\mathrm dx=-y/x\), so \(xy=\text{const}\) exactly; the product is the invariant to monitor. Start at \((20,20)\ \mathrm m\): \(|\mathbf U|=0.05\cdot28.3=1.41\ \mathrm{m/s}\), \(\hat{\mathbf U}=(0.707,-0.707)\), \(xy=400\ \mathrm m^{2}\). One step \(h=5\ \mathrm m\):</p>
\[\mathbf k_1=(0.707,-0.707),\ \mathbf k_2=(0.767,-0.642),\ \mathbf k_3=(0.766,-0.643),\ \mathbf k_4=(0.818,-0.576)\]
\[\mathbf x_1=\mathbf x_0+\tfrac{5}{6}\big(\mathbf k_1+2\mathbf k_2+2\mathbf k_3+\mathbf k_4\big)=(23.825,\,16.789)\ \mathrm m,\quad xy=400.0003\]
<p>Euler gives \((23.536,16.464)\ \mathrm m\) and \(xy=387.5\), off by 3 % after one step. Following 40 m along the curve ends at \((57.087,\,7.007)\ \mathrm m\); the position error against a reference with \(h=0.05\ \mathrm m\) is \(6.5\times10^{-4}\ \mathrm m\) for \(h=10\), \(3.8\times10^{-5}\) for \(h=5\), \(2.3\times10^{-6}\) for \(h=2.5\ \mathrm m\): a factor 16 per halving. Curvature at the start: \((\hat{\mathbf U}\cdot\nabla)\mathbf U=a(0.707,0.707)\) is perpendicular to \(\hat{\mathbf U}\), so \(R=|\mathbf U|/a=28.3\ \mathrm m\), equal to the distance \(r\) from the stagnation point; hence \(h=5\ \mathrm m\) is safe here but would not be at \(r=5\ \mathrm m\). With \(U_{\min}=0.2\ \mathrm{m/s}\) the tracing stops at \(r=U_{\min}/a=4\ \mathrm m\).</p></example>
<numbers><p>Why mean streamlines are not particle paths. Take \(\sigma_u=1\ \mathrm{m/s}\), \(T_{\mathrm{int}}=20\ \mathrm s\) (as in <a href="#/eq/39">(39)</a>), mean wind \(5\ \mathrm{m/s}\). For times much longer than the correlation time, <b>Taylor's dispersion theory</b> (1921) gives a diffusive spread of released parcels \(\sigma_x\approx\sqrt{2\sigma_u^{2}T_{\mathrm{int}}\,t}\) (order-of-magnitude, with \(T_{\mathrm{int}}\) standing in for the Lagrangian time scale). After \(t=60\ \mathrm s\) (a 300 m trip) that is \(\sqrt{2\cdot1\cdot20\cdot60}\approx49\ \mathrm m\), comparable to the resolution \(\Delta\approx70\ \mathrm m\) of <a href="#/p/6/6.1">6.1</a>. The mean field resolves nothing below that scale anyway, but the curve is a mean pattern, not a forecast for one parcel.</p></numbers>
<watch><ul><li>Use arc length \(\ell\), not time: otherwise slow regions get tiny steps and fast regions huge ones.</li><li>Never trace into \(|\mathbf U|\lt U_{\min}\): the direction there is noise.</li><li>The curves show the <i>mean</i> flow; do not read them as the path of a smoke puff.</li></ul></watch>
</step>

<step status="verified" id="9.3" short="Verification" title="Verification before real data" eqs="">
<does><p>Three tests that must pass before a real measurement is believed: recover a prescribed field from synthetic data made with the full eikonal equation (manufactured solution), see which scales the geometry resolves (checkerboard and resolution matrix), and predict left-out data within their error (consistency). Each exposes a different class of failure.</p></does>
<pdfnote>The PDF says the leave-out residuals "should match the error bars of (40)". Precisely, the variance of a left-out residual is the error bar squared <i>plus</i> the posterior variance of its prediction from the remaining data (derivation, test 3). It is larger than the error bar by that second term and matches it only where the prediction is sharp. The quantity that should have unit variance is the standardized residual \(z\) defined there.</pdfnote>
<fig caption="The three tests as flows. Test 1 needs a solver for (7) that is independent of the forward kernels; test 2 needs no data at all, only G, C_d and C_m; test 3 is the only one that uses real measurements.">
<svg viewBox="0 0 640 300" role="img" aria-label="Three verification flows: manufactured solution, resolution test, leave-out test">
<defs>
<marker id="m93-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-ink"/></marker>
<marker id="m93-d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" class="f-muted"/></marker>
</defs>
<text x="10" y="14" class="tx tx-b">Test 1 · manufactured solution</text>
<rect x="10" y="22" width="112" height="46" rx="7" class="f-wind-soft s-wind thin"/>
<text x="66" y="42" class="tx tx-b" text-anchor="middle">Truth</text>
<text x="66" y="57" class="tx-m tx-s" text-anchor="middle">prescribe c, U</text>
<rect x="137" y="22" width="112" height="46" rx="7" class="f-sound-soft s-sound thin"/>
<text x="193" y="42" class="tx tx-b" text-anchor="middle">Exact data</text>
<text x="193" y="57" class="tx-m tx-s" text-anchor="middle">solve (7): τ, p</text>
<rect x="264" y="22" width="112" height="46" rx="7" class="f-sound-soft s-sound thin"/>
<text x="320" y="42" class="tx tx-b" text-anchor="middle">Corrupt</text>
<text x="320" y="57" class="tx-m tx-s" text-anchor="middle">turbulence, noise</text>
<rect x="391" y="22" width="112" height="46" rx="7" class="f-panel s-ink thin"/>
<text x="447" y="42" class="tx tx-b" text-anchor="middle">Pipeline</text>
<text x="447" y="57" class="tx-m tx-s" text-anchor="middle">as for real data</text>
<rect x="518" y="22" width="112" height="46" rx="7" class="f-wind-soft s-wind thin"/>
<text x="574" y="42" class="tx tx-b" text-anchor="middle">Compare</text>
<text x="574" y="57" class="tx-m tx-s" text-anchor="middle">m̂ against truth</text>
<line x1="122" y1="45" x2="137" y2="45" class="s-ink mid" marker-end="url(#m93-a)"/>
<line x1="249" y1="45" x2="264" y2="45" class="s-ink mid" marker-end="url(#m93-a)"/>
<line x1="376" y1="45" x2="391" y2="45" class="s-ink mid" marker-end="url(#m93-a)"/>
<line x1="503" y1="45" x2="518" y2="45" class="s-ink mid" marker-end="url(#m93-a)"/>
<path d="M574,68 V86 H66 V70" class="s-muted dash mid" marker-end="url(#m93-d)"/>
<text x="320" y="101" class="tx-m tx-s" text-anchor="middle">the truth is known: error map against the posterior σ</text>
<text x="10" y="134" class="tx tx-b">Test 2 · resolution (no data needed)</text>
<rect x="10" y="142" width="125" height="46" rx="7" class="f-panel s-ink thin"/>
<text x="72" y="162" class="tx tx-b" text-anchor="middle">Checkerboard</text>
<text x="72" y="177" class="tx-m tx-s" text-anchor="middle">in Ψ and δc, spacing Δ</text>
<rect x="175" y="142" width="125" height="46" rx="7" class="f-panel s-ink thin"/>
<text x="237" y="162" class="tx tx-b" text-anchor="middle">Noise-free data</text>
<text x="237" y="177" class="tx-m tx-s" text-anchor="middle">d = G m_true</text>
<rect x="340" y="142" width="125" height="46" rx="7" class="f-panel s-ink thin"/>
<text x="402" y="162" class="tx tx-b" text-anchor="middle">Invert</text>
<text x="402" y="177" class="tx-m tx-s" text-anchor="middle">m̂ = R m_true</text>
<rect x="505" y="142" width="125" height="46" rx="7" class="f-panel s-ink thin"/>
<text x="567" y="162" class="tx tx-b" text-anchor="middle">Read rows of R</text>
<text x="567" y="177" class="tx-m tx-s" text-anchor="middle">lobe width = scale</text>
<line x1="135" y1="165" x2="175" y2="165" class="s-ink mid" marker-end="url(#m93-a)"/>
<line x1="300" y1="165" x2="340" y2="165" class="s-ink mid" marker-end="url(#m93-a)"/>
<line x1="465" y1="165" x2="505" y2="165" class="s-ink mid" marker-end="url(#m93-a)"/>
<text x="10" y="234" class="tx tx-b">Test 3 · consistency (real data)</text>
<rect x="10" y="242" width="125" height="46" rx="7" class="f-sound-soft s-sound thin"/>
<text x="72" y="262" class="tx tx-b" text-anchor="middle">Leave out a pair</text>
<text x="72" y="277" class="tx-m tx-s" text-anchor="middle">all data of (i, j)</text>
<rect x="175" y="242" width="125" height="46" rx="7" class="f-panel s-ink thin"/>
<text x="237" y="262" class="tx tx-b" text-anchor="middle">Invert the rest</text>
<text x="237" y="277" class="tx-m tx-s" text-anchor="middle">m̂ without the pair</text>
<rect x="340" y="242" width="125" height="46" rx="7" class="f-panel s-ink thin"/>
<text x="402" y="262" class="tx tx-b" text-anchor="middle">Predict</text>
<text x="402" y="277" class="tx-m tx-s" text-anchor="middle">G m̂ for the pair</text>
<rect x="505" y="242" width="125" height="46" rx="7" class="f-ray-soft s-ray thin"/>
<text x="567" y="262" class="tx tx-b" text-anchor="middle">Compare</text>
<text x="567" y="277" class="tx-m tx-s" text-anchor="middle">z = r / √(σ² + s²)</text>
<line x1="135" y1="265" x2="175" y2="265" class="s-ink mid" marker-end="url(#m93-a)"/>
<line x1="300" y1="265" x2="340" y2="265" class="s-ink mid" marker-end="url(#m93-a)"/>
<line x1="465" y1="265" x2="505" y2="265" class="s-ink mid" marker-end="url(#m93-a)"/>
</svg></fig>
<connect>This is the verification and validation routine of CFD and flight test: a manufactured solution checks the code against a known answer, a resolution study checks the design, and held-back data check the model against reality.</connect>
<derive>
<p><b>Goal:</b> for each test, say what is computed, why it is the right quantity, and what the result should look like when everything is correct.</p>
<h4>Test 1 · manufactured solution</h4>
<ol class="chain">
<li><div class="m">\[\mathbf U_{\mathrm{true}}=\nabla\times\boldsymbol\Psi_{\mathrm{true}},\qquad c_{\mathrm{true}}=c_0+\delta c_{\mathrm{true}}\]</div><div class="why">Prescribe the truth. Writing the wind as a curl makes A6 hold exactly (<a href="#/eq/43">(43)</a>). Build \(\boldsymbol\Psi_{\mathrm{true}}\) and \(\delta c_{\mathrm{true}}\) from analytic functions (a potential-flow hump over terrain, a shear layer, a temperature gradient such as \(\partial_z\vartheta=-0.01\ \mathrm{K/m}\)), <i>not</i> from the inversion's own basis; otherwise model error is never tested.</div></li>
<li><div class="m">\[c\,|\nabla T_i|+\mathbf U\cdot\nabla T_i=1,\qquad T_i(\mathbf x_i)=0\;\;\Longrightarrow\;\;\tau_{ij}=T_i(\mathbf x_j),\ \ \mathbf p_{ij}=\nabla T_i(\mathbf x_j)\]</div><div class="why">Solve the full eikonal equation <a href="#/eq/7">(7)</a> for every emitter on a fine grid with a numerical <a href="#/r/toolbox/eikonal-solvers">eikonal solver</a> (fast sweeping: its upwind update is valid because the Hamiltonian \(c|\mathbf p|+\mathbf U\cdot\mathbf p\) is convex in \(\mathbf p\)). No linearization is used, so bending and \(M^{2}\) terms are present in the data. Cut the error at the emitter, where \(T_i\) has a cone-shaped singularity, by solving for the ratio of \(T_i\) to the drifting-sphere time of <a href="#/eq/12">(12)</a> (the factored eikonal equation), or for their difference as in <a href="#/eq/49">(49)</a>. Local slowness follows exactly from <a href="#/eq/8">(8)</a>.</div></li>
<li><div class="m">\[\delta D\approx\frac{c^{2}}{2L}\,\delta\tau\quad\Longrightarrow\quad\delta\tau\lesssim50\ \mu\mathrm s\ \text{ for }\ \delta D\lesssim0.01\ \mathrm{m/s}\]</div><div class="why">Accuracy the solver must reach. From <a href="#/eq/24">(24)</a>, \(D=\tfrac L2(1/\tau_{ij}-1/\tau_{ji})\) and \(\delta(1/\tau)=-\delta\tau/\tau^{2}\) with \(\tau\approx L/c\): \(\delta D=\tfrac L2\,c^{2}\delta\tau/L^{2}\) per direction. With \(c=340\ \mathrm{m/s}\) and \(L=300\ \mathrm m\), \(\delta D=0.01\ \mathrm{m/s}\) needs \(\delta\tau=52\ \mu\mathrm s\), a path-length accuracy \(c\,\delta\tau\approx2\ \mathrm{cm}\) (relative \(6\times10^{-5}\)). The solver error must be far below the quantity the test is meant to detect.</div></li>
<li><div class="m">\[\mathbf u(\mathbf x,t_k)=\mathbf U_{\mathrm{true}}+\mathbf u'(\mathbf x,t_k),\qquad c(\mathbf x,t_k)=c_{\mathrm{true}}+c'(\mathbf x,t_k)\]</div><div class="why">Synthetic turbulence with prescribed \(\sigma_u\), integral length \(\ell\) and time \(T_{\mathrm{int}}\) (for example random Fourier modes with that spectrum). Each shot \(k\) is a separate solve of (7), because the transit is frozen (A3) and the shots probe different instants. Averaging the shots then reproduces the window average of <a href="#/eq/35">(35)</a>, and the synthetic data carry the true second-order bias of <a href="#/eq/37">(37)</a>.</div></li>
<li><div class="m">\[\tau\to\tau+\xi_\tau,\quad\hat{\mathbf n}\to\hat{\mathbf n}+\boldsymbol\xi_n,\qquad \xi_\tau\sim\mathcal N(0,\sigma_\tau^{2}),\ \ \boldsymbol\xi_n\sim\mathcal N(\mathbf 0,\sigma_n^{2}\mathbf I_\perp)\]</div><div class="why">Measurement noise at the levels of <a href="#/eq/17">(17)</a> and <a href="#/eq/19">(19)</a>. Direction noise acts across the normal only (\(\mathbf I_\perp\)). The pipeline then estimates its own error bars from sub-windows as in <a href="#/eq/40">(40)</a>; they must come out consistent with the turbulence and noise that were put in.</div></li>
<li><div class="m">\[z_k=\frac{\hat m_k-m_{\mathrm{true},k}}{\sqrt{(\mathbf C_{\mathrm{post}})_{kk}}}\]</div><div class="why">Run the <i>unchanged</i> pipeline of <a href="#/p/9/9.1">9.1</a> and compare. From <a href="#/eq/45">(45)</a> with \(\mathbf d=\mathbf G\mathbf m_{\mathrm{true}}+\boldsymbol\epsilon\): \(\hat{\mathbf m}-\mathbf m_{\mathrm{true}}=(\mathbf R-\mathbf I)\mathbf m_{\mathrm{true}}+\mathbf C_{\mathrm{post}}\mathbf G^{\mathsf T}\mathbf C_d^{-1}\boldsymbol\epsilon\). For one fixed truth and repeated noise, \(z_k\) therefore has mean \(((\mathbf R-\mathbf I)\mathbf m_{\mathrm{true}})_k/\sqrt{(\mathbf C_{\mathrm{post}})_{kk}}\) (regularization bias) and variance \((\mathbf R\mathbf C_{\mathrm{post}})_{kk}/(\mathbf C_{\mathrm{post}})_{kk}\le1\); only for truths drawn from the prior is \(z_k\sim\mathcal N(0,1)\). So judge \(|z_k|\) against 1 where \(R_{kk}\approx1\) (test 2). With \(N_{\mathrm{MC}}=50\) noise realizations a spread is known to about \(1/\sqrt{2N_{\mathrm{MC}}}=10\ \%\). Large \(|z|\) at well-resolved places points to a bug, a wrong kernel or underestimated noise; large errors only where the resolution matrix is poor are expected (test 2).</div></li>
</ol>
<h4>Test 2 · resolution</h4>
<ol class="chain">
<li><div class="m">\[b^{\mathrm{true}}_k=(-1)^{n_1+n_2+n_3},\qquad \boldsymbol\Psi\ \text{checkerboard},\ \ \mathbf U=\nabla\times\boldsymbol\Psi\]</div><div class="why">Checkerboard with spacing \(\Delta\) in the coefficients of \(\delta c\) and of \(\boldsymbol\Psi\), not in \(\mathbf U\): a checkerboard wind generally has \(\nabla\cdot\mathbf U\ne0\) and would violate A6, which the representation (43) cannot even express.</div></li>
<li><div class="m">\[\mathbf d=\mathbf G\,\mathbf m_{\mathrm{true}}\;\;\Longrightarrow\;\;\hat{\mathbf m}=\mathbf C_{\mathrm{post}}\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf G\,\mathbf m_{\mathrm{true}}=\mathbf R\,\mathbf m_{\mathrm{true}}\]</div><div class="why">Noise-free data (\(\boldsymbol\epsilon=0\)) isolate the blur of the inversion. Insert into the estimator <a href="#/eq/45">(45)</a>; the matrix in front of \(\mathbf m_{\mathrm{true}}\) is the resolution matrix of <a href="#/eq/46">(46)</a>. With noise one has \(\mathbb E[\hat{\mathbf m}]=\mathbf R\mathbf m_{\mathrm{true}}\), the same statement. \(\mathbf R\) depends on \(\mathbf G\), \(\mathbf C_d\) and \(\mathbf C_m\) only, so it can be computed for a planned node layout before any measurement.</div></li>
<li><div class="m">\[\mathbf R=\mathbf I-\mathbf C_{\mathrm{post}}\,\mathbf C_m^{-1}\]</div><div class="why">From the definition <a href="#/eq/45">(45)</a>, \(\mathbf C_{\mathrm{post}}\big(\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf G+\mathbf C_m^{-1}\big)=\mathbf I\); move the prior term to the right. The missing part \(\mathbf C_{\mathrm{post}}\mathbf C_m^{-1}\mathbf m_{\mathrm{true}}\) is exactly what the prior suppresses where the data are weak. Eigenvalues of \(\mathbf R\) lie in \([0,1]\); \(\operatorname{tr}\mathbf R\) counts the effective number of coefficients the data determine.</div></li>
<li><div class="m">\[\hat m_k=\sum_lR_{kl}\,m_{\mathrm{true},l}\]</div><div class="why">Row \(k\) of \(\mathbf R\) is the weight with which the estimate at coefficient \(k\) averages the truth: an <i>averaging kernel</i> (the idea of Backus and Gilbert). Ideal: a single 1 on the diagonal. Reading: the width of the main lobe of a row is the length scale that cannot be separated at that place; \(R_{kk}\) near 1 means well resolved; side lobes and negative entries show leakage from other places.</div></li>
<li><div class="m">\[R_{kk}\lt\tfrac12\ \text{ (or the checkerboard amplitude returns below one half)}\;\Longrightarrow\;\text{scale }\Delta\text{ not resolved at }k\]</div><div class="why">The PDF's criterion "where the pattern is lost, that scale is not resolved", made quantitative. The threshold \(\tfrac12\) is a convention (an assumption, not a theorem); the map of \(R_{kk}\) over the volume shows where to coarsen the target or place more nodes.</div></li>
</ol>
<h4>Test 3 · consistency</h4>
<ol class="chain">
<li><div class="m">\[\hat{\mathbf m}_{-B}=\mathbf C_{\mathrm{post},-B}\,\mathbf G_{-B}^{\mathsf T}\,\mathbf C_{d,-B}^{-1}\,\mathbf d_{-B}\]</div><div class="why">Remove the set \(B\) (all data of one pair \(i\leftrightarrow j\): about 8 numbers of the 1520 for \(N=20\)) and run the inversion <a href="#/eq/45">(45)</a> on the rest. This is leave-out <a href="#/r/toolbox/cross-validation">cross-validation</a>.</div></li>
<li><div class="m">\[\mathbf r_B=\mathbf d_B-\mathbf G_B\,\hat{\mathbf m}_{-B}=\boldsymbol\epsilon_B+\mathbf G_B\big(\mathbf m_{\mathrm{true}}-\hat{\mathbf m}_{-B}\big)\]</div><div class="why">Predict the removed data and form the residual. The second form inserts \(\mathbf d_B=\mathbf G_B\mathbf m_{\mathrm{true}}+\boldsymbol\epsilon_B\) from <a href="#/eq/44">(44)</a>: residual = own noise + error of the prediction.</div></li>
<li><div class="m">\[\operatorname{Cov}(\mathbf r_B)=\mathbf C_{d,B}+\mathbf G_B\,\mathbf C_{\mathrm{post},-B}\,\mathbf G_B^{\mathsf T}\]</div><div class="why">The two terms of step 2 are independent, because the data covariance is diagonal (<a href="#/p/7/7.2">7.2</a>) and the removed noise \(\boldsymbol\epsilon_B\) played no part in \(\hat{\mathbf m}_{-B}\). Covariances add. The first term is the error bar of <a href="#/eq/40">(40)</a>, the second the prediction variance (posterior covariance mapped through the kernels, as in <a href="#/eq/46">(46)</a>). Valid if the prior is right. So residuals exceed the error bars even in a perfect model.</div></li>
<li><div class="m">\[z=\frac{r}{\sqrt{\sigma^{2}+s^{2}}},\qquad \sum z^{2}\approx\chi^{2}_{N_B}\ \ (\text{mean }N_B)\]</div><div class="why">Standardize each residual by the square root of its variance: \(\sigma^{2}\) the error bar, \(s^{2}\) the prediction variance. Then \(z\) has mean 0 and variance 1; for \(N_B\) independent residuals the sum of squares is chi-square distributed with mean \(N_B\) and variance \(2N_B\). Mean of \(z\) away from 0 signals bias (clock offset of one node, drift); variance above 1 signals underestimated error bars or model misfit; below 1, overestimated error bars.</div></li>
<li><div class="m">\[r_n^{\mathrm{LOO}}=\frac{d_n-\hat d_n}{1-H_{nn}},\qquad \mathbf H=\mathbf G\,\mathbf C_{\mathrm{post}}\,\mathbf G^{\mathsf T}\mathbf C_d^{-1}\]</div><div class="why">Shortcut for one datum at a time (and, with \((\mathbf I-\mathbf H_{BB})^{-1}\) in place of \(1/(1-H_{nn})\), for a block): the leave-out residual follows from the full fit, with no refit (case-deletion identity). Derivation: removing datum \(n\) (row \(\mathbf g_n^{\mathsf T}\) of \(\mathbf G\), variance \(\sigma_n^{2}\)) lowers \(\mathbf C_{\mathrm{post}}^{-1}\) by \(\mathbf g_n\mathbf g_n^{\mathsf T}/\sigma_n^{2}\); the Sherman–Morrison formula then gives \(\hat{\mathbf m}_{-n}=\hat{\mathbf m}-\mathbf C_{\mathrm{post}}\mathbf g_n\,(d_n-\hat d_n)/(\sigma_n^{2}-h_n)\) with \(h_n=\mathbf g_n^{\mathsf T}\mathbf C_{\mathrm{post}}\mathbf g_n\), so \(d_n-\mathbf g_n^{\mathsf T}\hat{\mathbf m}_{-n}=(d_n-\hat d_n)\,\sigma_n^{2}/(\sigma_n^{2}-h_n)\), and \(H_{nn}=h_n/\sigma_n^{2}\). The block form uses the Woodbury formula the same way.</div></li>
<li><div class="m">\[\gamma^{*}=\arg\min_\gamma\sum_B\mathbf r_B^{\mathsf T}\,\mathbf C_{d,B}^{-1}\,\mathbf r_B\]</div><div class="why">Use of the test: choose the prior weight \(\gamma\) of <a href="#/eq/45">(45)</a> (and the basis spacing, <a href="#/p/7/7.5">7.5</a>) such that the noise-weighted leave-out prediction error is smallest, and refine the resolution only while it keeps falling. This is the PDF's "choose the prior weight by leaving pairs out". Do not minimize the standardized misfit of step 4 instead: its denominator grows as \(\gamma\to0\), so it would favour no prior at all. At \(\gamma^{*}\), check that \(\sum z^{2}\) is close to the number of left-out data.</div></li>
</ol>
</derive>
<background title="Resolution matrix and the checkerboard test" tool="resolution-matrix"><p>\(\mathbf R=\mathbf C_{\mathrm{post}}\mathbf G^{\mathsf T}\mathbf C_d^{-1}\mathbf G\) says how a unit spike in the truth shows up in the estimate: column \(l\) of \(\mathbf R\) is the response to a spike at \(l\) (the point spread), row \(k\) is the averaging kernel of the estimate at \(k\). \(\mathbf R=\mathbf I\) means perfect recovery. A checkerboard is the cheapest probe of a whole scale at once, but one pattern probes one scale and orientation only; the full \(\mathbf R\) answers every pattern.</p></background>
<background title="Leave-out cross-validation" tool="cross-validation"><p>A model is judged by how well it predicts data it has not seen, not by how well it fits the data it was given. Repeat: hold back a group of data, fit the rest, predict the group. Hold back whole pairs, not single numbers: the numbers of one pair probe the same chord (and the combinations of <a href="#/eq/24">(24)</a> mix both directions), so the rest of the pair would predict a held-back number almost directly and the test would say little about the field between chords.</p></background>
<example title="What each test can and cannot reveal"><div class="tw"><table class="t">
<tr><th></th><th>Reveals</th><th>Cannot reveal</th></tr>
<tr><td><b>1 Manufactured solution</b></td><td>Coding errors (signs, factors, indices of kernels), bias of straight chords against the exact solution of (7), effect of turbulence and noise through the averaging, a prior that does not suit the truth.</td><td>Anything the synthetic world leaves out: terrain, non-stationarity, node position and clock errors, a real atmosphere that violates A1–A6. If data are made with the inversion's own kernels, the test passes trivially (inverse crime).</td></tr>
<tr><td><b>2 Resolution</b></td><td>Which scales the node layout, error levels and prior can separate; where to coarsen the target or add nodes; works before any data exist.</td><td>Bias from a wrong model (data values are not used); effects of turbulence; anything beyond the linear model.</td></tr>
<tr><td><b>3 Consistency</b></td><td>Outliers, underestimated error bars, common biases between different pairs, non-stationary data; tunes \(\gamma\) and the resolution on real data.</td><td>Errors common to all data that the model can absorb, so that every prediction repeats them; structure that no neighbouring chord samples; accuracy itself: a pair can be well predicted by an equally wrong neighbour.</td></tr>
</table></div></example>
<example title="A test ladder for test 1"><p>Climb in this order; each rung isolates one cause, so a failure points to one place.</p>
<ol><li><b>Uniform fields.</b> Compare the pipeline's per-pair quick look with the exact formulas <a href="#/eq/12">(12)</a>–<a href="#/eq/14">(14)</a>; also test the eikonal solver against (12). Agreement to solver accuracy.</li>
<li><b>Linear fields.</b> The closed-form kernels <a href="#/eq/33">(33)</a> are exact (to first order in \(M\)): the 15 parameters of <a href="#/eq/47">(47)</a> must come back.</li>
<li><b>Smooth non-linear fields.</b> Differences now come from bending, \(M^{2}\) and basis truncation: compare the first two with the sag estimate \(s_{\mathrm{mid}}\) of <a href="#/eq/48">(48)</a>.</li>
<li><b>Add turbulence</b>, then <b>noise</b>: errors should grow as predicted by <a href="#/eq/39">(39)</a> and the posterior covariance.</li></ol></example>
<numbers><p>\(N=20\) nodes: \(N(N-1)=380\) ordered pairs, 4 numbers each (\(\tau\), two direction components, \(|\mathbf p|\)): 1520 data. Target \(\Delta=70\ \mathrm m\) in \(500\times500\times200\ \mathrm m^{3}\): about 146 cells, so \(3\times146\approx440\) unknowns (<a href="#/eq/41">(41)</a>); ratio 3.5. Leaving out one pair removes 8 data (0.5 %); ten groups of 19 pairs remove 10 % each. Expected residual in test 3 if \(\sigma_D=0.09\ \mathrm{m/s}\) and the prediction error is \(s=0.05\ \mathrm{m/s}\): \(\sqrt{0.09^{2}+0.05^{2}}\approx0.10\ \mathrm{m/s}\); an observed rms of \(0.15\ \mathrm{m/s}\) would give a standardized rms of \(1.5\): with one \(D\) residual per pair, 190 in all, the rms of \(z\) is uncertain by only \(1/\sqrt{2\cdot190}\approx0.05\), so this is clearly too large.</p></numbers>
<watch><ul><li>Inverse crime: never generate the synthetic data with the kernels the inversion uses; solve (7) independently.</li><li>Passing all three tests shows that the pipeline is self-consistent. It does not show that the real atmosphere obeys A1–A6.</li></ul></watch>
</step>
</part>`);
