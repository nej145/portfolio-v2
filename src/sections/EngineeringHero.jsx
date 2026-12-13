import { useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react'
import { profile } from '../data/content'
import Lettermark from '../components/ui/Lettermark'
import SocialLinks from '../components/ui/SocialLinks'

export default function EngineeringHero() {
  const ref = useRef(null)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const moveGrid = event => {
    if (paused || !ref.current) return
    const bounds = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--grid-x', `${((event.clientX - bounds.left) / bounds.width - .5) * 12}px`)
    ref.current.style.setProperty('--grid-y', `${((event.clientY - bounds.top) / bounds.height - .5) * 12}px`)
  }
  return <section id="home" className="engineering-hero" ref={ref} data-motion-paused={paused} onPointerMove={moveGrid} onPointerLeave={() => { ref.current?.style.setProperty('--grid-x', '0px'); ref.current?.style.setProperty('--grid-y', '0px') }}><div className="engineering-hero-grid" aria-hidden="true"/><div className="engineering-hero-content"><Lettermark className="hero-lettermark"/><span className="hero-eyebrow">HELLO, I&apos;M</span><h1>{profile.name}</h1><h2>IT Student &amp; Developer</h2><p className="hero-specialty">Specializing in Mobile and Web Applications</p><p className="hero-introduction">I&apos;m a fourth-year BS Information Technology student and MIS Programmer Intern at The Bellevue Manila. I build and learn through web, mobile, and game development projects.</p><div className="hero-actions"><a className="hero-primary" href="#projects">View My Work <ArrowUpRight size={16}/></a>{profile.resume && <a className="hero-secondary" href={profile.resume} target="_blank" rel="noopener noreferrer">View Résumé <ArrowUpRight size={16}/></a>}</div><div className="hero-social-row"><SocialLinks/><a className="hero-email" href={`mailto:${profile.email}`}><Mail size={16}/> Email</a></div></div><a href="#about" className="hero-scroll"><span>Scroll to explore</span><ArrowDown size={15}/></a><button type="button" className="hero-motion-toggle" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? 'Resume motion' : 'Pause motion'}</button></section>
}
