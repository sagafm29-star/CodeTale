import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Github, ArrowUpRight, Play, Sparkles, GitCommitHorizontal, Star, GitFork, Code2, Clock3, ExternalLink, ChevronRight, LoaderCircle, Film, Copy, Check, Zap, Layers3, Terminal, Globe2 } from 'lucide-react'
import './style.css'

const API = 'https://api.github.com'
const fmt = n => Intl.NumberFormat('en', { notation: n > 9999 ? 'compact' : 'standard' }).format(n || 0)
const date = s => s ? new Date(s).toLocaleDateString('en', { month:'short', day:'numeric', year:'numeric' }) : '—'
function parseRepo(input) {
  const clean = input.trim().replace(/\.git$/, '').replace(/\/$/, '')
  const match = clean.match(/(?:github\.com\/)?([^/\s]+)\/([^/\s?#]+)/i)
  if (!match) throw new Error('Paste a GitHub repository URL like github.com/vercel/next.js')
  return { owner: match[1], repo: match[2] }
}
async function getJSON(url) {
  const r = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
  if (!r.ok) {
    if (r.status === 404) throw new Error('Repository not found, or it is private.')
    if (r.status === 403) throw new Error('GitHub rate limit reached. Try again in a minute.')
    throw new Error('GitHub returned an error. Please try again.')
  }
  return r.json()
}
function App() {
  const [url,setUrl] = useState(new URLSearchParams(window.location.search).get('repo') || 'https://github.com/sagafm29-star/Reporeel')
  const [data,setData] = useState(null)
  const [loading,setLoading] = useState(false)
  const [error,setError] = useState('')
  const [copied,setCopied] = useState(false)
  const [playing,setPlaying] = useState(false)
  async function generate(e) {
    e?.preventDefault(); setError(''); setLoading(true); setData(null)
    try {
      const {owner,repo} = parseRepo(url)
      const root = await getJSON(`${API}/repos/${owner}/${repo}`)
      const [languages, commits, contents] = await Promise.all([
        getJSON(root.languages_url),
        getJSON(`${API}/repos/${owner}/${repo}/commits?per_page=6`),
        getJSON(`${API}/repos/${owner}/${repo}/contents`)
      ])
      setData({root,languages,commits,contents})
    } catch(err) { setError(err.message) }
    finally { setLoading(false) }
  }
  const total = data ? Object.values(data.languages).reduce((a,b)=>a+b,0) : 0
  const languageRows = data ? Object.entries(data.languages).sort((a,b)=>b[1]-a[1]).slice(0,5) : []
  const colors = ['#a78bfa','#60a5fa','#34d399','#fbbf24','#fb7185']
  async function copyLink() {
    await navigator.clipboard.writeText(window.location.href + '?repo=' + encodeURIComponent(data.root.full_name))
    setCopied(true); setTimeout(()=>setCopied(false),1800)
  }
  return <main>
    <nav className="nav"><a className="brand" href="#"><span className="brand-icon"><Film size={19}/></span>repo<span>reel</span></a><div className="nav-right"><span className="live-dot"/> BUILT FOR BUILDERS <a href="https://github.com/sagafm29-star/Reporeel" target="_blank" rel="noreferrer" className="nav-github"><Github size={16}/> GitHub <ArrowUpRight size={13}/></a></div></nav>
    <section className="hero">
      <div className="eyebrow"><Sparkles size={14}/> YOUR REPOSITORY, REIMAGINED</div>
      <h1>Your code has<br/><span>a story. Tell it.</span></h1>
      <p className="sub">Turn any GitHub repository into a cinematic project showcase. No slides. No setup. Just your work, in motion.</p>
      <form className="search" onSubmit={generate}><Github size={19}/><input value={url} onChange={e=>setUrl(e.target.value)} placeholder="Paste a GitHub repository URL..." aria-label="GitHub repository URL"/><button disabled={loading}>{loading?<LoaderCircle className="spin" size={17}/>:<><Play size={15} fill="currentColor"/> MAKE MY REEL</>}</button></form>
      {error && <div className="error">{error}</div>}
      <div className="hint"><span>↳</span> Try any public GitHub repository · No sign-in required</div>
    </section>
    {!data ? <section className="preview-wrap">
      <div className="preview-label"><span>THE REEL EXPERIENCE</span><span>01 / 04</span></div>
      <div className="mock-reel">
        <div className="mock-top"><span className="mock-pill"><span className="live-dot"/> PROJECT SPOTLIGHT</span><span className="mono">00:18</span></div>
        <div className="mock-center"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="cube"><Code2 size={48}/></div><div className="mock-caption">BUILD SOMETHING<br/><em>THAT MATTERS.</em></div></div>
        <div className="mock-bottom"><div><div className="mono muted">GITHUB REPOSITORY</div><strong>your-next-big-thing</strong></div><div className="mock-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
      </div>
      <div className="steps"><div><b>01</b><span>PASTE A REPO</span></div><ChevronRight/><div><b>02</b><span>WE BUILD THE STORY</span></div><ChevronRight/><div><b>03</b><span>SHARE YOUR REEL</span></div></div>
    </section> : <section className="result">
      <div className="result-head"><div><div className="eyebrow"><span className="live-dot"/> YOUR REEL IS READY</div><h2>{data.root.name}</h2><p>{data.root.description || 'A project worth showing off.'}</p></div><button className="share" onClick={copyLink}>{copied?<Check size={16}/>:<Copy size={16}/>} {copied?'COPIED':'COPY REEL LINK'}</button></div>
      <div className="reel-card">
        <div className="reel-meta"><span className="mock-pill">✦ PROJECT SPOTLIGHT</span><span className="mono">{data.root.full_name}</span></div>
        <div className="reel-main"><div className="reel-symbol"><Code2 size={42}/></div><div className="reel-title">{data.root.name}<span>THE STORY SO FAR.</span></div><div className="reel-desc">{data.root.description || 'Built with curiosity. Shipped with purpose.'}</div></div>
        <div className="reel-stats"><div><Star/><b>{fmt(data.root.stargazers_count)}</b><small>STARS</small></div><div><GitFork/><b>{fmt(data.root.forks_count)}</b><small>FORKS</small></div><div><GitCommitHorizontal/><b>{fmt(data.commits.length)}+</b><small>RECENT COMMITS</small></div><div><Layers3/><b>{data.contents.length}</b><small>ROOT FILES</small></div></div>
        <div className="reel-foot"><span>MADE WITH REPOREEL</span><span>{data.root.language || 'OPEN SOURCE'} · {data.root.default_branch}</span></div>
      </div>
      <div className="data-grid">
        <article className="panel"><div className="panel-title"><Code2 size={16}/> THE TECH STACK</div>{languageRows.length ? languageRows.map(([name,val],i)=><div className="lang" key={name}><div><span>{name}</span><span className="mono">{Math.round(val/total*100)}%</span></div><div className="track"><i style={{width:(val/total*100)+'%',background:colors[i]}}/></div></div>) : <p className="empty">No language data yet.</p>}</article>
        <article className="panel"><div className="panel-title"><GitCommitHorizontal size={16}/> LATEST MOVES</div>{data.commits.slice(0,5).map((c,i)=><div className="commit" key={c.sha}><span className="commit-dot"/><div><b>{c.commit.message.split('\n')[0].slice(0,58)}</b><small>{c.commit.author?.name || 'Contributor'} · {date(c.commit.author?.date)}</small></div></div>)}</article>
      </div>
      <div className="repo-link"><div><Globe2 size={17}/><span>Want the full source?</span></div><a href={data.root.html_url} target="_blank" rel="noreferrer">EXPLORE ON GITHUB <ExternalLink size={14}/></a></div>
      <button className="again" onClick={()=>{setData(null);setUrl('')}}>MAKE ANOTHER REEL ↗</button>
    </section>}
    <footer><a className="brand small" href="#"><span className="brand-icon"><Film size={15}/></span>repo<span>reel</span></a><span>YOUR WORK DESERVES THE SPOTLIGHT.</span><span>© 2026 REPOREEL</span></footer>
  </main>
}
createRoot(document.getElementById('root')).render(<App/>)
