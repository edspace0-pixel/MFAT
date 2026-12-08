/* Home page data: hero text, logic map (pipeline + theory + connectors), quick-reference tiles,
   future design ideas. Rendered by homeHTML() in js/core.js and MFAT.logicmap in js/logicmap.js. */
MFAT.home = {
  title: "Mean-Flow Acoustic Tomography",
  lead: `Drones (or masts with microphones) send coded sound pulses to each other. Sound travels at the sound
    speed <i>relative to the air</i>, and the air moves with the wind — so the arrival times and arrival directions
    of all pulses, taken together, reveal the window-averaged 3D wind field and the sound speed between the nodes.
    This site explains every step of the scheme, from the wave equation to the reconstructed field.`,
  playnote: `A vertical slice through the scheme, live. Field 1 is the true wind: a boundary-layer wind from the left, to which
    you add sources, sinks, vortices and dipoles with a click. Field 2 is what microphones (▲) and drones (⊗) recover of it
    from sound alone.`,
  playexp: "build",
  mapnote: "Top row: what happens, in order. Bottom row: the theory each step relies on. Click any box to open it.",
  futurenote: "Not part of the current scheme — ideas worth building next.",

  pipeline: [
    { id: "emit", short: "Emit", part: 3, title: "Emit coded pulses", href: "#/p/3/3.2",
      desc: "Every node sends its own narrow frequency band; all nodes at the same time." },
    { id: "measure", short: "Measure", part: 3, title: "Measure τ and p", href: "#/p/3/3.1",
      desc: "For every ordered pair: arrival time and slowness vector (front normal and local slowness)." },
    { id: "average", short: "Average", part: 5, title: "Average the window", href: "#/p/5",
      desc: "Window means of the reciprocal combinations, directions and node data, with error bars." },
    { id: "quick", short: "Quick look", part: 7, title: "Quick look", href: "#/p/7/7.5", star: true,
      desc: "Exact drifting-sphere formulas per pair and per node: first estimates, outlier check." },
    { id: "linear", short: "Linear inversion", part: 7, title: "Linear inversion", href: "#/p/7",
      desc: "All data in one linear system d = Gm + ε with a divergence-free basis; Bayesian solve." },
    { id: "fronts", short: "Front alignment", part: 8, title: "Front alignment", href: "#/p/8", star: true,
      desc: "If needed: deformable fronts that must all obey one eikonal equation." },
    { id: "field", short: "Mean field", part: 9, title: "Mean wind field", href: "#/p/9",
      desc: "U(x), C(x), point-wise error map and streamlines — verified on synthetic data first." }
  ],
  theory: [
    { id: "t1", part: 1, title: "Setup & assumptions", href: "#/p/1", note: "A1–A6 hold throughout",
      desc: "When rays, low Mach number and window averages are valid." },
    { id: "t2", part: 2, title: "Sound in moving air", href: "#/p/2", star: true,
      desc: "Wave equation → eikonal, linear in c and U → the exact drifting sphere." },
    { id: "t3", part: 3, title: "Measurement model", href: "#/p/3",
      desc: "What τ and p are, and how precisely a band and an array measure them." },
    { id: "t4", part: 4, title: "Forward model", href: "#/p/4",
      desc: "Each datum is a weighted chord average of c and U; every node a virtual anemometer." },
    { id: "t5", part: 5, title: "Time averaging", href: "#/p/5",
      desc: "Which window means are unbiased; random error and its error bar." },
    { id: "t6", part: 6, title: "Identifiability", href: "#/p/6",
      desc: "What the data can and cannot see; resolution and blind spots." }
  ],
  edges: [
    ["t3", "emit"], ["t3", "measure"], ["t2", "measure"], ["t5", "average"],
    ["t2", "quick"], ["t4", "quick"], ["t4", "linear"], ["t6", "linear"], ["t2", "fronts"]
  ],
  chain: [["t2", "t3"], ["t3", "t4"], ["t4", "t5"]],
  bypass: ["linear", "field", "no bending: skip Part 8"],

  tiles: [
    { ref: "symbols", icon: "Σ", title: "Symbols & notation", sub: "every symbol and where it appears", color: "--p2" },
    { ref: "equations", icon: "#", title: "Equation index", sub: "(1)–(54), one line each, linked", color: "--p4" },
    { ref: "assumptions", icon: "A", title: "Assumptions A1–A6", sub: "meaning, numbers, where used", color: "--p1" },
    { ref: "numbers", icon: "≈", title: "Typical numbers", sub: "orders of magnitude in the scheme", color: "--p5" },
    { ref: "toolbox", icon: "∇", title: "Toolbox", sub: "background theorems, explained briefly", color: "--p3" },
    { ref: "open", icon: "?", title: "Open questions", sub: "drones & complex terrain", color: "--p6" }
  ],

  future: [
    { title: "Interactive 2D tomography playground", status: "built", href: "#/play",
      desc: `Place nodes on a 2D terrain cross-section, pick a wind field (uniform, shear layer, eddy, flow over a hill),
        generate synthetic arrival times, directions and local slowness with exact rays (Part 2) plus noise, run the linear
        inversion of Part 7, and compare reconstruction, error map, posterior std and a checkerboard resolution test.
        A builder for wind fields made of potential-flow elements (it sits at the top of this page) and eight guided
        experiments, among them the pulse fronts and a plateau–slope–plateau terrain.`,
      why: "Turns Parts 4–7 into something you can play with, and doubles as the first prototype of the processing code." },
    { title: "Node-geometry planner", status: "idea",
      desc: `For a proposed drone layout: chord coverage, the conditioning of every node's local system (31)/(51)
        — including the cone degeneracy — and the expected resolution; suggests where an extra or moved node helps most.`,
      why: "Geometry decides what can be resolved (Part 6) before any sound is emitted." },
    { title: "Error budget for drones", status: "idea",
      desc: "Turns position, clock-sync and motion errors of each node into errors of D, S and the directions, using the formulas of Parts 2–5.",
      why: "Tells you how good positioning, clock synchronization and hover stability must be." },
    { title: "Manufactured-solution test bench", status: "idea",
      desc: "A script for step 9.3: prescribed field → exact data → full pipeline → comparison with the truth.",
      why: "The backbone for validating any implementation before field data exist." },
    { title: "3D field viewer", status: "idea",
      desc: "Explore a reconstructed U(x) with streamlines, error iso-surfaces and chord coverage.",
      why: "Makes the final product of the pipeline inspectable." }
  ]
};
