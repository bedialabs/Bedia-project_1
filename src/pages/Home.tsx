import { ArrowDownRight, ArrowRight, Activity, Cpu, Gauge, Waves, Database, ScanSearch } from 'lucide-react'
import { Link } from 'react-router-dom'
import StatusBadge from '../components/StatusBadge'
import FeatureCard from '../components/FeatureCard'
import { navigation } from '../data/navigation'

const summaries = [
  { title: 'Research Library', description: 'Build a grounded understanding of GPU power delivery, voltage regulation and electrical behavior.', path: '/research', icon: Activity },
  { title: 'System Architecture', description: 'Define how measurement, acquisition, analysis and visualization may fit together.', path: '/architecture', icon: Cpu },
  { title: 'Experiments', description: 'Record procedures, observations and limitations when real tests or simulations begin.', path: '/experiments', icon: Gauge },
  { title: 'Software', description: 'Document data processing, anomaly detection logic and the diagnostic interface.', path: '/software', icon: ScanSearch },
  { title: 'Hardware', description: 'Track component research, measurement methods and future prototype revisions.', path: '/hardware', icon: Waves },
  { title: 'Validation', description: 'Present evidence, reference comparisons and measured limitations transparently.', path: '/validation', icon: Database },
]
export default function Home() {
  return <div className="home-page">
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="live-dot"/> INDEPENDENT ENGINEERING R&amp;D</div>
        <h1>Understanding power.<br/><em>Detecting the abnormal.</em></h1>
        <p className="hero-lead">BEDIA is an engineering research project exploring software-assisted diagnostics for electrical anomalies in GPU power delivery systems.</p>
        <div className="hero-actions"><Link className="button button-primary" to="/overview">Explore the project <ArrowRight size={17}/></Link><Link className="button button-quiet" to="/development">Development log <ArrowDownRight size={17}/></Link></div>
        <div className="hero-status"><StatusBadge status="Researching"/><span>Current stage · Planning and fundamentals research</span></div>
      </div>
      <div className="hero-visual" aria-label="Abstract power delivery system illustration">
        <div className="visual-grid"/>
        <div className="visual-label label-a">POWER DELIVERY / CONCEPT</div>
        <div className="circuit-board">
          <div className="board-chip"><span>GPU</span><small>REFERENCE SYSTEM</small></div>
          <div className="trace trace-one"/><div className="trace trace-two"/><div className="trace trace-three"/>
          <div className="node node-one"/><div className="node node-two"/><div className="node node-three"/>
          <div className="board-module mod-one">VRM</div><div className="board-module mod-two">SENSE</div>
          <div className="board-output"><span className="output-line"/><span>DATA → ANALYSIS</span></div>
        </div>
        <div className="visual-label label-b">FIG. 01 — CONCEPTUAL SYSTEM VIEW</div>
        <div className="visual-coordinates">BEDIA / R&amp;D / 001</div>
      </div>
    </section>
    <section className="problem-strip">
      <div className="strip-title"><span>01 / THE ENGINEERING QUESTION</span><h2>Can electrical behavior reveal<br/>early signs of a fault?</h2></div>
      <div className="strip-copy"><p>GPU power delivery relies on tightly regulated electrical behavior. This project investigates whether selected measurements and software analysis can help identify deviations from a reference operating pattern.</p><Link to="/overview" className="text-link">Read project scope <ArrowRight size={15}/></Link></div>
    </section>
    <section className="section-block">
      <div className="section-top"><div><div className="eyebrow">02 / PROJECT WORKSPACE</div><h2>Explore the engineering process</h2></div><span className="section-count">10 DOCUMENTATION AREAS</span></div>
      <div className="feature-grid">{summaries.map((item, i) => <FeatureCard key={item.path} {...item} index={`0${i+1}`}/>)}</div>
      <div className="all-sections"><span>All project sections</span><Link to="/research">Browse research <ArrowRight size={15}/></Link></div>
    </section>
    <section className="focus-panel">
      <div><div className="eyebrow">03 / INITIAL RESEARCH FOCUS</div><h2>GPU Voltage Regulator Module</h2><p>The initial technical reference is the GPU VRM and its power delivery system. The exact measurement architecture, sensing approach and target parameters remain subjects for research and validation.</p><Link to="/research" className="text-link">Open research library <ArrowRight size={15}/></Link></div>
      <div className="focus-tags"><span>VOLTAGE</span><span>CURRENT</span><span>RIPPLE</span><span>TEMPERATURE</span><span>POWER BEHAVIOR</span><small>Potential parameters — not yet implemented</small></div>
    </section>
    <div className="closing-note"><span className="note-mark">i</span><p><b>Research integrity.</b> BEDIA is at the planning and research stage. This website distinguishes proposed capabilities from measured, implemented and validated outcomes.</p></div>
  </div>
}
