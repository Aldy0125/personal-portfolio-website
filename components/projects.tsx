'use client'
import {useState,useRef,useEffect} from 'react'
import {X,Plus,Minus} from 'lucide-react'
import {basePath,profile} from '@/lib/profile'
import {categories,projects,type Project,type Category} from '@/lib/projects'
import {GithubIcon} from './icons'

function Cover({project:p}:{project:Project}){
  return <div className={'cover '+p.cover}><img loading="lazy" src={basePath+'/portfolio/'+p.cover+'.webp'} alt={p.imageAlt||''}/></div>
}
function Detail({project:p,close}:{project:Project,close:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    const panel=dialog.current!
    panel.showModal()
    const prev=document.body.style.overflow
    document.body.style.overflow='hidden'
    return ()=>{document.body.style.overflow=prev; panel.close()}
  },[])
  return <dialog aria-labelledby="project-name" ref={dialog} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===dialog.current)close()}}>
    <div className="detail">
      <button className="iconbtn dismiss" aria-label="Close project" onClick={close}><X/></button>
      <div className="detail-body">
        <div className="category">{p.category}</div>
        <h2 id="project-name">{p.title}</h2>
        <div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div>
        {p.details.map(t=><p key={t}>{t}</p>)}
        <a className="button primary" href={profile.git+'/'+p.repo}><GithubIcon/>View repository</a>
      </div>
    </div>
  </dialog>
}
export function Projects(){
  const [filter,choose]=useState<Category>('All')
  const [expanded,expand]=useState(false)
  const [selected,select]=useState<Project|null>(null)
  const show=filter==='All'?projects.slice(0,expanded?projects.length:3):projects.filter(p=>p.category===filter)
  const backTo=useRef<HTMLButtonElement|null>(null)
  const section=useRef<HTMLElement>(null)
  function close(){select(null);backTo.current?.focus({preventScroll:true})}
  return <section id="projects" ref={section} className="wrap block">
    <div className="sectionhead"><h2>Selected projects</h2>
      <div className="filters" role="group" aria-label="Filter projects by topic">{categories.map(c=>
        <button key={c} aria-pressed={filter===c} onClick={()=>{choose(c);expand(false)}}>{c}</button>)}</div>
    </div>
    <div className="grid" aria-live="polite">
      {show.map(p=><article key={p.repo} className="project">
        <Cover project={p}/>
        <div className="projectcopy">
          <div className="category">{p.category}</div>
          <h3><button aria-haspopup="dialog" onClick={e=>{backTo.current=e.currentTarget;select(p)}}>{p.title}<Plus aria-hidden/></button></h3>
          <p>{p.summary}</p>
        </div>
      </article>)}
    </div>
    <div className="more">
      {filter==='All'&&<button className="button secondary" aria-expanded={expanded} onClick={()=>{
        if(expanded)section.current?.scrollIntoView()
        expand(!expanded)
      }}>{expanded?<><Minus/>Show fewer projects</>:<><Plus/>Show more projects</>}</button>}
      <a className="textlink" href={profile.git+'?tab=repositories'}>All repositories on GitHub</a>
    </div>
    {selected&&<Detail project={selected} close={close}/>}
  </section>
}
