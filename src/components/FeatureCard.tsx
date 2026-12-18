import type { LucideIcon } from 'lucide-react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
export default function FeatureCard({ title, description, path, icon: Icon, index }: { title: string; description: string; path: string; icon: LucideIcon; index: string }) {
  return <Link to={path} className="feature-card"><div className="feature-top"><span className="feature-icon"><Icon size={20}/></span><span className="feature-index">{index}</span></div><h3>{title}</h3><p>{description}</p><div className="card-link">Explore section <ArrowUpRight size={15}/></div></Link>
}
