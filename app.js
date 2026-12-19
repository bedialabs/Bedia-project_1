(function () {
  var NAV = [
    ['Home', '/', ''], ['Overview', '/overview', ''], ['Research', '/research', ''],
    ['Architecture', '/architecture', ''], ['Development', '/development', ''],
    ['Experiments', '/experiments', ''], ['Software', '/software', ''],
    ['Hardware', '/hardware', ''], ['Validation', '/validation', ''], ['Resources', '/resources', '']
  ];
  var SUMMARIES = [
    ['RS', 'Research Library', 'Build a grounded understanding of GPU power delivery, voltage regulation and electrical behavior.', '/research'],
    ['AR', 'System Architecture', 'Define how measurement, acquisition, analysis and visualization may fit together.', '/architecture'],
    ['EX', 'Experiments', 'Record procedures, observations and limitations when real tests or simulations begin.', '/experiments'],
    ['SW', 'Software', 'Document data processing, anomaly detection logic and the diagnostic interface.', '/software'],
    ['HW', 'Hardware', 'Track component research, measurement methods and future prototype revisions.', '/hardware'],
    ['VL', 'Validation', 'Present evidence, reference comparisons and measured limitations transparently.', '/validation']
  ];
  var PAGES = {
    overview: { eyebrow: 'PROJECT / DEFINITION', title: 'Project Overview', description: 'The problem, intended function, scope and boundaries of the BEDIA research project.', intro: 'BEDIA investigates a software-enabled diagnostic instrument for identifying potential electrical anomalies in GPU power delivery systems. The first research focus is the Voltage Regulator Module (VRM), using GPU architectures as a technical reference.', items: ['Investigate electrical behavior in GPU VRM and power delivery systems.', 'Research safe and appropriate measurement methods for selected electrical parameters.', 'Explore reference-based analysis and software-assisted anomaly identification.', 'Design a clear interface for presenting observations and diagnostic sessions.'], status: 'Researching' },
    architecture: { eyebrow: 'ENGINEERING / SYSTEM DESIGN', title: 'Engineering Architecture', description: 'A living record of the system design, interfaces and engineering decisions.', intro: 'The architecture is intentionally open. Measurement hardware, sensors, signal conditioning, acquisition electronics and software interfaces will be selected only after research and feasibility analysis.', items: ['Measurement subsystem — sensing approach and measurable quantities.', 'Signal conditioning and data acquisition — to be researched.', 'Processing and anomaly detection — reference comparison and algorithms.', 'Interface, storage and reporting — future software modules.'], status: 'Planned' },
    development: { eyebrow: 'PROJECT / CHANGE HISTORY', title: 'Development Journey', description: 'A chronological record of decisions, iterations, problems and lessons learned.', intro: 'This log will become the primary record of how BEDIA evolves. Entries should describe what was actually done, why a decision was made, what evidence informed it and what remains unresolved.', items: ['Record dated research and development entries.', 'Attach diagrams, photographs, code references and supporting sources.', 'Separate completed work from proposed next steps.', 'Preserve failed approaches and lessons learned.'], status: 'Planned' },
    experiments: { eyebrow: 'ENGINEERING / EVIDENCE', title: 'Experiments & Simulations', description: 'A structured archive for real measurements, simulations and repeatable procedures.', intro: 'No experiments or measurements are claimed at this stage. When work begins, every record should include its setup, procedure, instrument context, raw observations, uncertainty and limitations.', items: ['Experiment ID, objective and date.', 'Circuit or system configuration and equipment used.', 'Procedure, expected behavior and actual observations.', 'Data tables, plots, analysis, limitations and conclusion.'], status: 'Planned' },
    software: { eyebrow: 'DEVELOPMENT / SOFTWARE', title: 'Software Development', description: 'Document the software architecture and implementation as it takes shape.', intro: 'The intended software direction includes data acquisition, signal processing, anomaly analysis, visualization and diagnostic session records. No algorithm or software module is represented as implemented yet.', items: ['Data ingestion and acquisition interfaces.', 'Signal processing and statistical analysis.', 'Anomaly detection methods and potential ML research.', 'Graphical interface, data visualization and session storage.'], status: 'Planned' },
    hardware: { eyebrow: 'DEVELOPMENT / HARDWARE', title: 'Hardware Development', description: 'Track component research, circuit design, prototype construction and revisions.', intro: 'No hardware components have been selected or assembled for the BEDIA instrument. This section will distinguish researched candidates from purchased, assembled and tested hardware.', items: ['Component comparisons and datasheet analysis.', 'Measurement front-end and protection research.', 'Circuit diagrams, PCB revisions and prototype records.', 'Measurement setup, enclosure and hardware revision history.'], status: 'Planned' },
    validation: { eyebrow: 'ENGINEERING / VERIFICATION', title: 'Results & Validation', description: 'Evidence-based reporting of accuracy, repeatability, detection performance and limitations.', intro: 'There are no validated results at this stage. Future claims must be traceable to documented test procedures and real data, including false positives, false negatives and known blind spots.', items: ['Measurement accuracy and repeatability.', 'Reference comparisons and test datasets.', 'Detection performance, false positives and false negatives.', 'Validation reports, limitations and version comparisons.'], status: 'Planned' },
    resources: { eyebrow: 'LIBRARY / REFERENCES', title: 'Resources', description: 'A curated library of research papers, datasheets, diagrams, datasets and project files.', intro: 'This library will collect the sources that support engineering decisions. Each resource should include its title, publisher or author, date, version and a short note explaining its relevance.', items: ['Technical papers and reference literature.', 'Datasheets and manufacturer documentation.', 'Schematics, circuit diagrams and technical PDFs.', 'Code repositories, datasets and project documentation.'], status: 'Planned' }
  };
  var menuOpen = false, query = '', selected = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function badge(status) {
    var cls = String(status || 'Planned').toLowerCase().replace(/ /g, '-');
    return '<span class="status status-' + cls + '"><i></i>' + esc(status || 'Planned') + '</span>';
  }
  function heading(eyebrow, title, desc) {
    return '<div class="section-heading"><div class="eyebrow">' + esc(eyebrow) + '</div><h1>' + esc(title) + '</h1>' + (desc ? '<p>' + esc(desc) + '</p>' : '') + '</div>';
  }
  function route() {
    var h = location.hash.replace(/^#/, '') || '/';
    if (h.charAt(0) !== '/') h = '/' + h;
    return h;
  }
  function navLink(item, extra) {
    var active = route() === item[1] ? ' class="active"' : '';
    return '<a href="#' + item[1] + '"' + active + (extra || '') + '>' + esc(item[0]) + '</a>';
  }
  function header() {
    var main = NAV.slice(0, 5).map(function (n) { return navLink(n); }).join('');
    var more = NAV.slice(5).map(function (n) { return navLink(n); }).join('');
    var mobile = menuOpen ? '<nav class="mobile-nav" aria-label="Mobile navigation">' + NAV.map(function (n) { return navLink(n); }).join('') + '</nav>' : '';
    return '<header class="topbar"><a href="#/" class="brand"><span class="brand-mark">B</span><span><b>BEDIA</b><small>ENGINEERING PORTFOLIO</small></span></a>' +
      '<nav class="desktop-nav" aria-label="Main navigation">' + main + '<div class="nav-more"><span>More <span class="chevron">&#8964;</span></span><div class="nav-dropdown">' + more + '</div></div></nav>' +
      '<div class="topbar-right">' + badge('Researching') + '<button class="menu-toggle" id="menuBtn" aria-label="Toggle navigation">' + (menuOpen ? '&#10005;' : '&#9776;') + '</button></div></header>' + mobile;
  }
  function footer() {
    return '<footer class="footer"><div><div class="footer-brand">BEDIA<span> / ENGINEERING R&amp;D</span></div><p>Documenting the engineering process, not just the final product.</p></div><div class="footer-meta"><span>Independent research project</span><span>Planning &amp; Research</span><span>&copy; ' + new Date().getFullYear() + ' BEDIA</span></div></footer>';
  }
  function home() {
    var cards = SUMMARIES.map(function (s, i) {
      return '<a href="#' + s[3] + '" class="feature-card"><div class="feature-top"><span class="feature-icon">' + s[0] + '</span><span class="feature-index">0' + (i + 1) + '</span></div><h3>' + esc(s[1]) + '</h3><p>' + esc(s[2]) + '</p><div class="card-link">Explore section &#8599;</div></a>';
    }).join('');
    return '<div class="home-page"><section class="hero"><div class="hero-copy">' +
      '<div class="eyebrow"><span class="live-dot"></span> INDEPENDENT ENGINEERING R&amp;D</div>' +
      '<h1>Understanding power.<br><em>Detecting the abnormal.</em></h1>' +
      '<p class="hero-lead">BEDIA is an engineering research project exploring software-assisted diagnostics for electrical anomalies in GPU power delivery systems.</p>' +
      '<div class="hero-actions"><a class="button button-primary" href="#/overview">Explore the project &rarr;</a><a class="button button-quiet" href="#/development">Development log &#8600;</a></div>' +
      '<div class="hero-status">' + badge('Researching') + '<span>Current stage · Planning and fundamentals research</span></div></div>' +
      '<div class="hero-visual" aria-label="Abstract power delivery system illustration"><div class="visual-grid"></div><div class="visual-label label-a">POWER DELIVERY / CONCEPT</div>' +
      '<div class="circuit-board"><div class="board-chip"><span>GPU</span><small>REFERENCE SYSTEM</small></div><div class="trace trace-one"></div><div class="trace trace-two"></div><div class="trace trace-three"></div><div class="node node-one"></div><div class="node node-two"></div><div class="node node-three"></div><div class="board-module mod-one">VRM</div><div class="board-module mod-two">SENSE</div><div class="board-output"><span class="output-line"></span><span>DATA &rarr; ANALYSIS</span></div></div>' +
      '<div class="visual-label label-b">FIG. 01 — CONCEPTUAL SYSTEM VIEW</div><div class="visual-coordinates">BEDIA / R&amp;D / 001</div></div></section>' +
      '<section class="problem-strip"><div class="strip-title"><span>01 / THE ENGINEERING QUESTION</span><h2>Can electrical behavior reveal<br>early signs of a fault?</h2></div><div class="strip-copy"><p>GPU power delivery relies on tightly regulated electrical behavior. This project investigates whether selected measurements and software analysis can help identify deviations from a reference operating pattern.</p><a href="#/overview" class="text-link">Read project scope &rarr;</a></div></section>' +
      '<section class="section-block"><div class="section-top"><div><div class="eyebrow">02 / PROJECT WORKSPACE</div><h2>Explore the engineering process</h2></div><span class="section-count">10 DOCUMENTATION AREAS</span></div><div class="feature-grid">' + cards + '</div><div class="all-sections"><span>All project sections</span><a href="#/research">Browse research &rarr;</a></div></section>' +
      '<section class="focus-panel"><div><div class="eyebrow">03 / INITIAL RESEARCH FOCUS</div><h2>GPU Voltage Regulator Module</h2><p>The initial technical reference is the GPU VRM and its power delivery system. The exact measurement architecture, sensing approach and target parameters remain subjects for research and validation.</p><a href="#/research" class="text-link">Open research library &rarr;</a></div><div class="focus-tags"><span>VOLTAGE</span><span>CURRENT</span><span>RIPPLE</span><span>TEMPERATURE</span><span>POWER BEHAVIOR</span><small>Potential parameters — not yet implemented</small></div></section>' +
      '<div class="closing-note"><span class="note-mark">i</span><p><b>Research integrity.</b> BEDIA is at the planning and research stage. This website distinguishes proposed capabilities from measured, implemented and validated outcomes.</p></div></div>';
  }
  function generic(key) {
    var info = PAGES[key] || PAGES.overview;
    var items = info.items.map(function (t, i) { return '<div class="scope-item"><span>' + ('0' + (i + 1)).slice(-2) + '</span><p>' + esc(t) + '</p></div>'; }).join('');
    return '<div class="inner-page">' + heading(info.eyebrow, info.title, info.description) +
      '<div class="page-status-row">' + badge(info.status) + '<span>Content state · Initial website foundation</span></div><div class="content-layout"><article class="content-main"><div class="article-lead">' + esc(info.intro) + '</div><h2>Current documentation scope</h2><div class="scope-list">' + items + '</div>' +
      '<div class="empty-state"><span>+</span><div><b>Documentation area ready</b><p>Add verified project material here as the research progresses. No results or completed work are implied by this template.</p></div></div></article>' +
      '<aside class="content-aside"><div class="aside-card"><div class="eyebrow">DOCUMENTATION STANDARD</div><h3>Evidence before claims.</h3><p>Keep objectives, methods, observations and conclusions distinct. Cite sources and record uncertainty.</p><div class="aside-rule"></div><div class="aside-meta"><span>PROJECT</span><b>BEDIA / R&amp;D</b></div><div class="aside-meta"><span>STAGE</span><b>' + esc(info.status) + '</b></div></div><div class="aside-hint"><span>Content is intentionally limited until real research material is available.</span></div></aside></div></div>';
  }
  function research() {
    var list = window.RESEARCH || [];
    if (selected) {
      var a = list.filter(function (x) { return x.slug === selected; })[0];
      if (a) return '<div class="inner-page">' + '<div class="research-reader"><button class="back-link" id="backBtn">&larr; Back to research library</button><div class="eyebrow">' + esc(a.category) + ' / ' + esc(a.date) + '</div><h2>' + esc(a.title) + '</h2>' + badge(a.status) + '<div class="markdown-body">' + a.body + '</div></div></div>';
    }
    var q = query.toLowerCase();
    var filtered = list.filter(function (a) { return (a.title + ' ' + a.category + ' ' + a.summary).toLowerCase().indexOf(q) !== -1; });
    var cards = filtered.map(function (a, i) {
      return '<button class="research-card" data-slug="' + esc(a.slug) + '"><div class="research-card-top"><span class="research-number">R-' + ('00' + (i + 1)).slice(-3) + '</span>' + badge(a.status) + '</div><div class="eyebrow">' + esc(a.category) + '</div><h3>' + esc(a.title) + '</h3><p>' + esc(a.summary) + '</p><span class="card-link">Open research note &#8599;</span></button>';
    }).join('');
    return '<div class="inner-page">' + heading('KNOWLEDGE BASE / FUNDAMENTALS', 'Research Library', 'A structured knowledge base for the electrical and computational principles behind BEDIA.') +
      '<div class="research-toolbar"><div class="research-count"><span>' + list.length + ' research topics initialized</span></div><label class="search-box"><input id="searchBox" value="' + esc(query) + '" placeholder="Search research topics..." aria-label="Search research topics"></label></div>' +
      '<div class="research-grid">' + cards + '</div>' + (filtered.length === 0 ? '<div class="empty-state">No topics match this search.</div>' : '') +
      '<div class="research-footnote">Research topics are initialized for future study. Their presence does not indicate that the research has been completed.</div></div>';
  }
  function render(keepFocus) {
    var r = route(), body, label = 'BEDIA';
    NAV.forEach(function (n) { if (n[1] === r) label = n[0].toUpperCase(); });
    if (r === '/') body = home();
    else if (r === '/research') body = research();
    else if (PAGES[r.slice(1)]) body = generic(r.slice(1));
    else body = '<div class="inner-page"><h1>Page not found</h1><p>The requested BEDIA documentation page does not exist.</p></div>';
    document.getElementById('app').innerHTML = header() + '<main class="page-shell"><div class="breadcrumbs"><span>PROJECT</span><b>/</b>' + label + '</div>' + body + '</main>' + footer();
    var mb = document.getElementById('menuBtn');
    if (mb) mb.onclick = function () { menuOpen = !menuOpen; render(); };
    var bb = document.getElementById('backBtn');
    if (bb) bb.onclick = function () { selected = null; render(); window.scrollTo(0, 0); };
    var cards = document.querySelectorAll('.research-card');
    for (var i = 0; i < cards.length; i++) cards[i].onclick = function () { selected = this.getAttribute('data-slug'); render(); window.scrollTo(0, 0); };
    var sb = document.getElementById('searchBox');
    if (sb) {
      sb.oninput = function () { query = sb.value; var pos = sb.selectionStart; render(true); var n = document.getElementById('searchBox'); n.focus(); n.setSelectionRange(pos, pos); };
    }
    if (!keepFocus) { /* scroll handled on navigation */ }
  }
  window.addEventListener('hashchange', function () { menuOpen = false; selected = null; render(); window.scrollTo(0, 0); });
  render();
})();
