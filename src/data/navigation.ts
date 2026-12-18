import type { LucideIcon } from 'lucide-react'
import { Activity, BookOpen, Cpu, FileText, FlaskConical, GitBranch, Layers3, LayoutDashboard, Microscope, Package, RadioTower, ShieldCheck } from 'lucide-react'

export type NavItem = { label: string; path: string; icon: LucideIcon; description: string }
export const navigation: NavItem[] = [
  { label: 'Home', path: '/', icon: LayoutDashboard, description: 'Project introduction' },
  { label: 'Overview', path: '/overview', icon: FileText, description: 'Scope and objectives' },
  { label: 'Research', path: '/research', icon: BookOpen, description: 'Technical fundamentals' },
  { label: 'Architecture', path: '/architecture', icon: Layers3, description: 'System design' },
  { label: 'Development', path: '/development', icon: GitBranch, description: 'Engineering log' },
  { label: 'Experiments', path: '/experiments', icon: FlaskConical, description: 'Tests and simulations' },
  { label: 'Software', path: '/software', icon: Activity, description: 'Algorithms and interface' },
  { label: 'Hardware', path: '/hardware', icon: Cpu, description: 'Components and circuits' },
  { label: 'Validation', path: '/validation', icon: ShieldCheck, description: 'Evidence and results' },
  { label: 'Resources', path: '/resources', icon: Package, description: 'Papers and datasheets' },
]
