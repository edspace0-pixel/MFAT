/* Site outline — the plan every content file follows: part/step ids, equation → step map,
   reference pages, toolbox entry ids, demos. Used by authors for links and by the checker.
   The rendered site itself is built from the content files, not from this list. */
MFAT.manifest = {
  parts: [
    { id: "0", title: "The big picture", short: "Big picture", sec: "Start here", file: "part0.js", steps: [
      { id: "0.1", short: "The problem", title: "The problem and the measurement idea", eqs: [] },
      { id: "0.2", short: "Three levels", title: "Your idea in three levels of precision", eqs: [] },
      { id: "0.3", short: "What data say", title: "What each measurement tells you", eqs: [] },
      { id: "0.4", short: "Why linear", title: "Why the inversion is (mostly) linear", eqs: [] },
      { id: "0.5", short: "Result map", title: "Map of the key results", eqs: [] } ] },
    { id: "1", title: "Setup, assumptions and notation", short: "Setup", sec: "§1", file: "part1.js", steps: [
      { id: "1.1", short: "Setting", title: "Setting and unknowns", eqs: [] },
      { id: "1.2", short: "A1 Rays", title: "A1 · Geometric acoustics and the Fresnel radius", eqs: [] },
      { id: "1.3", short: "A2 Mach", title: "A2 · Low Mach number", eqs: [] },
      { id: "1.4", short: "A3–A4 Times", title: "A3 & A4 · Frozen transit, stationary window", eqs: [] },
      { id: "1.5", short: "A5 Nodes", title: "A5 · Ideal nodes", eqs: [] },
      { id: "1.6", short: "A6 Mass", title: "A6 · Mass conservation", eqs: [] },
      { id: "1.7", short: "Notation", title: "Notation essentials", eqs: [] } ] },
    { id: "2", title: "Sound in a moving medium", short: "Sound in wind", sec: "§2", file: "part2a.js + part2b.js", steps: [
      { id: "2.1", short: "Wave equation", title: "Convected wave equation", eqs: [1, 2] },
      { id: "2.2", short: "Dispersion", title: "Dispersion relation, phase and ray velocity", eqs: [3, 4, 5] },
      { id: "2.3", short: "Eikonal", title: "Eikonal equation and local slowness", eqs: [6, 7, 8] },
      { id: "2.4", short: "Rays", title: "Rays and frequency conservation", eqs: [9] },
      { id: "2.5", short: "Sphere", title: "Exact solution: the drifting sphere", eqs: [10, 11, 12] },
      { id: "2.6", short: "Reciprocity", title: "Reciprocal pair: wind and sound speed apart", eqs: [13] },
      { id: "2.7", short: "Front tilt", title: "Front tilt: crosswind from the law of sines", eqs: [14] } ] },
    { id: "3", title: "Measurement model", short: "Measurement", sec: "§3", file: "part3.js", steps: [
      { id: "3.1", short: "Pair data", title: "What one ordered pair delivers", eqs: [15] },
      { id: "3.2", short: "Arrival time", title: "Arrival time from a frequency band", eqs: [16, 17] },
      { id: "3.3", short: "Slowness", title: "Slowness vector from a receiver array", eqs: [18, 19] },
      { id: "3.4", short: "Counting", title: "Data per pair and per shot", eqs: [20] } ] },
    { id: "4", title: "Linearized forward model", short: "Forward model", sec: "§4", file: "part4a.js + part4b.js", steps: [
      { id: "4.1", short: "Travel time", title: "Travel times as chord integrals", eqs: [21, 22, 23] },
      { id: "4.2", short: "Sum & difference", title: "Reciprocal sum and difference", eqs: [24, 25] },
      { id: "4.3", short: "Direction", title: "Wavefront direction: the transverse kernel", eqs: [26, 27] },
      { id: "4.4", short: "Crosswind/shear", title: "Reverse direction: crosswind versus shear", eqs: [28, 29, 30] },
      { id: "4.5", short: "Node", title: "Local slowness: every node an anemometer", eqs: [31] },
      { id: "4.6", short: "Linear fields", title: "Linear fields: closed-form kernels", eqs: [32, 33] },
      { id: "4.7", short: "Chord filter", title: "What a chord sees", eqs: [34] } ] },
    { id: "5", title: "Time averaging over the window", short: "Averaging", sec: "§5", file: "part5.js", steps: [
      { id: "5.1", short: "Window", title: "Mean field and window criteria", eqs: [35] },
      { id: "5.2", short: "Bias", title: "Which averages are unbiased", eqs: [36, 37] },
      { id: "5.3", short: "Random error", title: "Random error of a time mean", eqs: [38, 39] },
      { id: "5.4", short: "Error bars", title: "Error bars and stationarity test", eqs: [40] } ] },
    { id: "6", title: "Identifiability and resolution", short: "Identifiability", sec: "§6", file: "part6.js", steps: [
      { id: "6.1", short: "Counting", title: "Counting data against unknowns", eqs: [41] },
      { id: "6.2", short: "Gradient fields", title: "Blind spot: gradient (potential) fields", eqs: [42] },
      { id: "6.3", short: "Geometry limits", title: "Geometric limits of chord data", eqs: [] } ] },
    { id: "7", title: "Linear inversion", short: "Linear inversion", sec: "§7", file: "part7.js", steps: [
      { id: "7.1", short: "Div-free basis", title: "Divergence-free representation", eqs: [43] },
      { id: "7.2", short: "Linear system", title: "The linear system d = Gm + ε", eqs: [44] },
      { id: "7.3", short: "Solve", title: "Bayesian (Tikhonov) solution", eqs: [45] },
      { id: "7.4", short: "Error map", title: "Uncertainty and resolution", eqs: [46] },
      { id: "7.5", short: "Stages", title: "Coarse-to-fine stages", eqs: [47] } ] },
    { id: "8", title: "Nonlinear refinement: deformable fronts", short: "Deformable fronts", sec: "§8", file: "part8a.js + part8b.js", steps: [
      { id: "8.1", short: "When needed", title: "When straight chords are not enough", eqs: [48] },
      { id: "8.2", short: "Patterns", title: "Patterns: drifting sphere plus deformation", eqs: [49] },
      { id: "8.3", short: "Deformation", title: "What the deformation means", eqs: [50] },
      { id: "8.4", short: "Alignment", title: "Alignment: all fronts obey one eikonal", eqs: [51] },
      { id: "8.5", short: "Objective", title: "One objective for everything", eqs: [52] },
      { id: "8.6", short: "Iteration", title: "Alternating iteration", eqs: [53] } ] },
    { id: "9", title: "Algorithm and verification", short: "Algorithm", sec: "§9", file: "part9.js", steps: [
      { id: "9.1", short: "Pipeline", title: "The full pipeline", eqs: [] },
      { id: "9.2", short: "Streamlines", title: "Streamlines of the mean wind", eqs: [54] },
      { id: "9.3", short: "Verification", title: "Verification before real data", eqs: [] } ] }
  ],
  refs: [
    { id: "symbols", title: "Symbols & notation", file: "ref_tables.js" },
    { id: "equations", title: "Equation index", file: "ref_tables.js" },
    { id: "assumptions", title: "Assumptions A1–A6", file: "ref_tables.js" },
    { id: "numbers", title: "Typical numbers", file: "ref_tables.js" },
    { id: "toolbox", title: "Toolbox", file: "ref_toolbox_a.js + ref_toolbox_b.js + ref_toolbox_c.js" },
    { id: "open", title: "Open questions: drones & complex terrain", file: "ref_open.js" }
  ],
  toolbox: [
    { id: "linear-acoustics", group: "Waves & acoustics", title: "Linearized flow equations (acoustic perturbations)" },
    { id: "material-derivative", group: "Waves & acoustics", title: "Material derivative" },
    { id: "plane-waves", group: "Waves & acoustics", title: "Plane waves and Fourier modes" },
    { id: "dispersion", group: "Waves & acoustics", title: "Dispersion relation, phase and group velocity" },
    { id: "doppler", group: "Waves & acoustics", title: "Doppler effect" },
    { id: "geometric-acoustics", group: "Waves & acoustics", title: "Geometric acoustics and the Fresnel zone" },
    { id: "hamilton", group: "Waves & acoustics", title: "Hamilton's equations and characteristics" },
    { id: "fermat", group: "Waves & acoustics", title: "Fermat's principle" },
    { id: "refraction", group: "Waves & acoustics", title: "Refraction in gradients (Snell, ray curvature)" },
    { id: "taylor", group: "Calculus & geometry", title: "Taylor expansion and linearization" },
    { id: "gradient-level-sets", group: "Calculus & geometry", title: "Gradient, directional derivative, level sets" },
    { id: "law-of-sines", group: "Calculus & geometry", title: "Law of sines" },
    { id: "quadratic-roots", group: "Calculus & geometry", title: "Quadratic equations: picking the physical root" },
    { id: "vector-calculus", group: "Calculus & geometry", title: "div, curl and the vector potential" },
    { id: "potential-flow", group: "Calculus & geometry", title: "Potential flow and the Helmholtz decomposition" },
    { id: "chord-average", group: "Calculus & geometry", title: "Line averages, sinc and the Fourier-slice theorem" },
    { id: "streamlines", group: "Calculus & geometry", title: "Streamlines as integral curves" },
    { id: "correlation", group: "Signals & measurement", title: "Cross-correlation, group delay, phase ambiguity" },
    { id: "cramer-rao", group: "Signals & measurement", title: "Cramér–Rao bound for timing" },
    { id: "array-tdoa", group: "Signals & measurement", title: "Arrays: time differences to direction" },
    { id: "sonic-anemometer", group: "Signals & measurement", title: "Sonic anemometer" },
    { id: "reynolds", group: "Statistics & turbulence", title: "Reynolds decomposition and stationarity" },
    { id: "autocorrelation", group: "Statistics & turbulence", title: "Autocorrelation and integral scales" },
    { id: "variance-of-mean", group: "Statistics & turbulence", title: "Variance of a time mean, batch means" },
    { id: "least-squares", group: "Inverse problems & numerics", title: "Linear least squares" },
    { id: "bayes-gauss", group: "Inverse problems & numerics", title: "Gaussian prior and posterior (Tikhonov)" },
    { id: "resolution-matrix", group: "Inverse problems & numerics", title: "Posterior covariance and resolution matrix" },
    { id: "cross-validation", group: "Inverse problems & numerics", title: "Leave-out cross-validation" },
    { id: "basis-functions", group: "Inverse problems & numerics", title: "Basis functions and quadrature" },
    { id: "eikonal-solvers", group: "Inverse problems & numerics", title: "Eikonal solvers: fast marching, fast sweeping" },
    { id: "penalty-alternating", group: "Inverse problems & numerics", title: "Penalty methods and alternating minimization" }
  ],
  demos: [
    { name: "sphere", file: "js/demo_sphere.js", steps: ["2.5"] },
    { name: "reciprocal", file: "js/demo_reciprocal.js", steps: ["2.6"] },
    { name: "chord", file: "js/demo_chord.js", steps: ["4.7"] },
    { name: "fronts", file: "js/demo_fronts.js", steps: ["0.2", "8.4"] }
  ],
  // "Try it in the 2D playground" chips: step id -> experiment id (content/playground.js, js/play_ui.js)
  play: {
    "0.2": "e7", "2.5": "e7", "2.6": "e1", "4.2": "e1", "4.3": "e2", "4.5": "e2", "4.7": "e5", "6.1": "e2", "6.2": "e3",
    "6.3": "e5", "7.1": "e2", "7.3": "e6", "7.4": "e2", "8.1": "e4", "8.2": "e7", "8.4": "e7", "9.3": "e5"
  }
};
