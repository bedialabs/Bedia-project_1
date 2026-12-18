import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, CircuitBoard } from 'lucide-react'
import { navigation } from '../data/navigation'
import StatusBadge from './StatusBadge'

export default function Header() {
  const [open, setOpen] = useState(false)
  return <>
    <header className="topbar">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-mark"><CircuitBoard size={22} /></span>
        <span><b>BEDIA</b><small>ENGINEERING PORTFOLIO</small></span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.slice(0, 5).map(item => <NavLink key={item.path} to={item.path} end={item.path === '/'}>{item.label}</NavLink>)}
        <div className="nav-more">
          <span>More <span className="chevron">⌄</span></span>
          <div className="nav-dropdown">{navigation.slice(5).map(item => <NavLink key={item.path} to={item.path}>{item.label}</NavLink>)}</div>
        </div>
      </nav>
      <div className="topbar-right"><StatusBadge status="Researching" /><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button></div>
    </header>
    {open && <nav className="mobile-nav" aria-label="Mobile navigation">{navigation.map(item => <NavLink onClick={() => setOpen(false)} key={item.path} to={item.path}><item.icon size={17}/>{item.label}</NavLink>)}</nav>}
  </>
}
