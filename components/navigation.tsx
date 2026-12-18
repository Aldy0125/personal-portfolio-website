'use client'
import {Menu, Moon, Sun, X, Mail, Check, Copy} from 'lucide-react'
import {useState,useEffect,useRef} from 'react'
import {profile} from '@/lib/profile'

const sections = ['Home','Projects','Experience','Writing']
export function Navigation(){
  const [current, setCurrent]=useState('home')
  const [menu, setMenu]=useState(false)
  const toggle=useRef<HTMLButtonElement>(null)
  useEffect(()=>{
    const sections=Array.from(document.querySelectorAll('main section[id],footer[id]'))
    const track=()=>{
      let c=sections.filter(el=>el.getBoundingClientRect().top<=135).pop()?.id || 'home'
      if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-3)c=location.hash==='#contact'?'contact':'writing'
      setCurrent(c)
    }
    function dismiss(e:KeyboardEvent){if(e.key==='Escape' && menu){setMenu(false); toggle.current?.focus()}}
    track()
    window.addEventListener('hashchange',track)
    window.addEventListener('scroll', track,{passive:true})
    window.addEventListener('keydown', dismiss)
    return ()=>{window.removeEventListener('hashchange',track);window.removeEventListener('scroll',track);window.removeEventListener('keydown',dismiss)}
  },[menu])
  function theme(){
    const html=document.documentElement
    const next=html.dataset.theme==='dark'?'light':'dark'
    html.dataset.theme=next
    try{localStorage.setItem('aldy-theme',next)}catch{}
  }
  return <header className="topbar" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setMenu(false)}}>
    <div className="wrap navrow">
      <a className="wordmark" href="#home" aria-label="Aldy Putra Manurung, home" onClick={()=>setMenu(false)}>APM<span>.</span></a>
      <nav aria-label="Main" id="navigation" className={menu?'open':''}>
        {sections.map(s=><a href={'#'+s.toLowerCase()} key={s} aria-current={current===s.toLowerCase()?'location':undefined} onClick={()=>setMenu(false)}>{s}</a>)}
      </nav>
      <div className="tools">
        <button className="iconbtn theme" onClick={theme} aria-label="Switch color theme" title="Switch color theme"><Moon className="moon"/><Sun className="sun"/></button>
        <a className="button small" href="#contact" onClick={()=>setMenu(false)}><Mail/>Get in touch</a>
        <button className="iconbtn mobiletoggle" ref={toggle} aria-controls="navigation" aria-expanded={menu} aria-label={menu?'Close menu':'Open menu'} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
      </div>
    </div>
  </header>
}
export function CopyAddress(){
  const [message,setMessage]=useState('')
  useEffect(()=>{if(message){const id=setTimeout(()=>setMessage(''),2600);return ()=>clearTimeout(id)}},[message])
  async function copy(){
    try{ await navigator.clipboard.writeText(profile.email); setMessage('Email copied') }
    catch{ const target=document.getElementById('mail-link'); const s=getSelection()
      if(target && s){const r=document.createRange(); r.selectNodeContents(target); s.removeAllRanges();s.addRange(r)}
      setMessage('Select and copy the email address') }
  }
  return <div className="copy"><button className="iconbtn" onClick={copy} aria-label="Copy email address" title="Copy email address">{message==='Email copied'?<Check/>:<Copy/>}</button>
    <span role="status">{message}</span></div>
}
