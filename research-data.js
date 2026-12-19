window.RESEARCH=[
 {
  "slug": "anomaly-detection",
  "title": "Electrical Anomaly Detection",
  "category": "Diagnostics",
  "date": "2026-12-15",
  "status": "Planned",
  "summary": "Research direction: distinguish normal variation from meaningful deviations using measured data and reference behavior.",
  "body": "<h2>Research objective</h2>\n<p>Investigate methods for identifying deviations in electrical measurements without assuming that every deviation represents a hardware fault.</p>\n<h2>Questions to investigate</h2>\n<ul>\n<li>How should a normal operating reference be established?</li>\n<li>Which features can be extracted from voltage, current, ripple or temperature data?</li>\n<li>How can operating conditions and measurement uncertainty be accounted for?</li>\n<li>How should false alarms and missed detections be evaluated?</li>\n</ul>\n<h2>Documentation boundary</h2>\n<p>No anomaly-detection algorithm has been implemented or evaluated. Statistical and machine-learning methods remain research options.</p>"
 },
 {
  "slug": "measurement-fundamentals",
  "title": "Electrical Measurement Fundamentals",
  "category": "Instrumentation",
  "date": "2026-12-15",
  "status": "Planned",
  "summary": "Study the principles and limitations of measuring voltage, current, ripple and temperature in power electronics.",
  "body": "<h2>Research objective</h2>\n<p>Understand measurement bandwidth, accuracy, loading, isolation, grounding, probe selection and safety before defining a measurement architecture.</p>\n<h2>Questions to investigate</h2>\n<ul>\n<li>What bandwidth is needed for the phenomena of interest?</li>\n<li>How can a measurement setup affect the circuit being measured?</li>\n<li>What are the limitations of different current-sensing approaches?</li>\n<li>How should calibration and uncertainty be documented?</li>\n</ul>\n<h2>Documentation boundary</h2>\n<p>No measurement equipment or sensing architecture has been selected. Do not attempt measurements on live GPU power circuitry without qualified supervision and appropriate equipment.</p>"
 },
 {
  "slug": "vrm-fundamentals",
  "title": "GPU Voltage Regulator Modules",
  "category": "Power Delivery",
  "date": "2026-12-15",
  "status": "Researching",
  "summary": "Study area: how voltage regulation supports GPU power delivery, and which design concepts matter for diagnostic research.",
  "body": "<h2>Research objective</h2>\n<p>Build a reliable conceptual understanding of the GPU voltage regulator module (VRM) before selecting any measurement method or hardware.</p>\n<h2>Questions to investigate</h2>\n<ul>\n<li>What role does a multiphase buck converter play in GPU power delivery?</li>\n<li>How do switching devices, inductors and capacitors contribute to regulation?</li>\n<li>Which operating conditions influence voltage behavior?</li>\n<li>What measurement points can be observed safely and meaningfully?</li>\n</ul>\n<h2>Documentation boundary</h2>\n<p>This note defines a research direction, not a completed technical analysis. Add sourced explanations, diagrams and calculations as the topic is studied. Cite manufacturer documentation or reputable technical references for specific claims.</p>"
 }
];
