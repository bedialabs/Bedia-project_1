import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import { navigation } from '../data/navigation'
export default function Layout() {
  const location = useLocation()
  const current = navigation.find(n => n.path === location.pathname)
  return <><Header/><main className="page-shell"><div className="breadcrumbs"><span>PROJECT</span><b>/</b>{current?.label.toUpperCase() ?? 'BEDIA'}</div><Outlet/></main><Footer/></>
}
