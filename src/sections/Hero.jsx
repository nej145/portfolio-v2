import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { lazy, Suspense, useRef } from 'react'
const RubiksCube = lazy(() => import('../components/three/RubiksCube'))
import Reveal from '../components/ui/Reveal'
import { profile } from '../data/content'

export default function Hero() {
  const hero = useRef()
  const onMove = event => {
    if (!hero.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = hero.current.getBoundingClientRect()
    hero.current.style.setProperty('--pointer-x', `${((event.clientX - rect.left) / rect.width - 0.5) * 12}px`)
    hero.current.style.setProperty('--pointer-y', `${((event.clientY - rect.top) / rect.height - 0.5) * 12}px`)
  }
  return <section id="home" className="hero-section" ref={hero} onPointerMove={onMove}>
    <div className="hero-grid" aria-hidden="true" /><div className="hero-glow" aria-hidden="true" />
    <div className="container hero-layout">
      <Reveal className="hero-copy">
        <p className="availability"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES <span className="availability-line" /></p>
        <h1>Building<br />digital<br /><em>systems.</em></h1>
        <div className="hero-name"><span className="mono">01 / INTRODUCTION</span><strong>{profile.name}</strong></div>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-description">{profile.intro}</p>
        <div className="hero-actions flex flex-wrap gap-3"><a className="button button-primary" href="#projects">Explore My Work <ArrowUpRight size={17} /></a><a className="button button-ghost" href="#about">About Me <span>↗</span></a></div>
      </Reveal>
      <div className="hero-art">
        <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="crosshair crosshair-top">+</div><div className="crosshair crosshair-bottom">+</div>
        <span className="art-corner top-left">X: 038.04</span><span className="art-corner top-right">Y: 012.67</span>
        <Suspense fallback={<div className="cube-fallback"><div className="fallback-cube"><span className="fallback-face front" /><span className="fallback-face right" /><span className="fallback-face top" /></div></div>}><RubiksCube /></Suspense>
        <div className="art-caption"><span>FIG. 01</span><span>COMPUTATIONAL GEOMETRY</span></div>
      </div>
    </div>
    <div className="container hero-bottom"><span>PORTFOLIO / V2.0</span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={15} /></a><span>38° 27′ N / 122° 24′ E</span></div>
  </section>
}
