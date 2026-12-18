import { marked } from 'marked'
import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import StatusBadge from '../components/StatusBadge'
import { BookOpen, Search, ArrowUpRight } from 'lucide-react'

type Article = { title:string; category:string; date:string; status:string; summary:string; body:string; slug:string }
const modules = import.meta.glob('../content/research/*.md', { eager:true, query:'?raw', import:'default' }) as Record<string,string>
function parseArticle(raw:string, slug:string):Article {
  const match = raw.match(/^---\s*([\s\S]*?)\s*---\s*([\s\S]*)$/)
  const meta:Record<string,string> = {}
  if (match) match[1].split('\n').forEach(line => { const i=line.indexOf(':'); if(i>0) meta[line.slice(0,i).trim()] = line.slice(i+1).trim().replace(/^["']|["']$/g,'') })
  return { title:meta.title ?? slug, category:meta.category ?? 'Research', date:meta.date ?? '', status:meta.status ?? 'Planned', summary:meta.summary ?? '', body:marked.parse(match?.[2] ?? raw) as string, slug }
}
const articles = Object.entries(modules).map(([path,raw])=>parseArticle(raw,path.split('/').pop()?.replace('.md','') ?? 'note'))
export default function Research() {
  const [query,setQuery] = useState('')
  const [selected,setSelected] = useState<Article|null>(null)
  const filtered = articles.filter(a => `${a.title} ${a.category} ${a.summary}`.toLowerCase().includes(query.toLowerCase()))
  return <div className="inner-page">
    <SectionHeading eyebrow="KNOWLEDGE BASE / FUNDAMENTALS" title="Research Library" description="A structured knowledge base for the electrical and computational principles behind BEDIA."/>
    <div className="research-toolbar"><div className="research-count"><BookOpen size={17}/><span>{articles.length} research topics initialized</span></div><label className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search research topics..." aria-label="Search research topics"/></label></div>
    {selected ? <div className="research-reader"><button className="back-link" onClick={()=>setSelected(null)}>← Back to research library</button><div className="eyebrow">{selected.category} / {selected.date}</div><h2>{selected.title}</h2><StatusBadge status={selected.status}/><div className="markdown-body" dangerouslySetInnerHTML={{__html:selected.body}}/></div> :
    <div className="research-grid">{filtered.map((a,i)=><button className="research-card" key={a.slug} onClick={()=>setSelected(a)}><div className="research-card-top"><span className="research-number">R-{String(i+1).padStart(3,'0')}</span><StatusBadge status={a.status}/></div><div className="eyebrow">{a.category}</div><h3>{a.title}</h3><p>{a.summary}</p><span className="card-link">Open research note <ArrowUpRight size={15}/></span></button>)}</div>}
    {!selected && filtered.length===0 && <div className="empty-state">No topics match this search.</div>}
    <div className="research-footnote">Research topics are initialized for future study. Their presence does not indicate that the research has been completed.</div>
  </div>
}
