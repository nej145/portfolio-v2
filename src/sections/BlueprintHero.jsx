import { useEffect, useRef } from 'react'
import { ArrowUpRight, Code2, MapPin } from 'lucide-react'
import { profile } from '../data/content'

export default function BlueprintHero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const precisePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    let frame = 0
    let x = .5
    let y = .5
    let opacity = 0
    let targetX = .5
    let targetY = .5
    let targetOpacity = 0

    const render = () => {
      frame = 0
      x += (targetX - x) * .1
      y += (targetY - y) * .1
      opacity += (targetOpacity - opacity) * .09
      hero.style.setProperty('--spot-x', `${(x * 100).toFixed(2)}%`)
      hero.style.setProperty('--spot-y', `${(y * 100).toFixed(2)}%`)
      hero.style.setProperty('--spot-opacity', opacity.toFixed(3))
      if (Math.abs(x - targetX) > .001 || Math.abs(y - targetY) > .001 || Math.abs(opacity - targetOpacity) > .005) {
        frame = requestAnimationFrame(render)
      }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(render) }
    const leave = () => {
      targetX = .5
      targetY = .5
      targetOpacity = 0
      schedule()
    }
    const move = event => {
      if (reducedMotion.matches || !precisePointer.matches) return
      const rect = hero.getBoundingClientRect()
      targetX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
      targetY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))
      targetOpacity = 1
      schedule()
    }
    const reset = () => {
      if (reducedMotion.matches) {
        cancelAnimationFrame(frame)
        frame = 0
        x = targetX = .5
        y = targetY = .5
        opacity = targetOpacity = 0
        hero.style.setProperty('--spot-opacity', '0')
      } else if (!precisePointer.matches) {
        leave()
      }
    }

    hero.addEventListener('pointermove', move, { passive: true })
    hero.addEventListener('pointerleave', leave)
    reducedMotion.addEventListener('change', reset)
    precisePointer.addEventListener('change', reset)
    return () => {
      cancelAnimationFrame(frame)
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', leave)
      reducedMotion.removeEventListener('change', reset)
      precisePointer.removeEventListener('change', reset)
    }
  }, [])

  return <section id="home" className="blueprint-hero" ref={heroRef}>
    <div className="hero-soft-light" aria-hidden="true"/>
    <div className="container blueprint-hero-inner">
      <div className="blueprint-hero-copy">
        <h1>{profile.name}</h1>
        <p className="blueprint-role">{profile.title}</p>
        <p className="blueprint-academic"><span className="blueprint-degree">{profile.degree}</span><span className="blueprint-specialization">{profile.specialization}</span></p>
        <p className="blueprint-intro">{profile.intro}</p>
        <p className="blueprint-location"><MapPin size={15} aria-hidden="true"/> Bacoor, Cavite, Philippines</p>
        <div className="blueprint-hero-actions">
          <a href="#projects">Explore Work <ArrowUpRight size={17} aria-hidden="true"/></a>
          <a className="hero-source-link" href={profile.portfolioSource} target="_blank" rel="noopener noreferrer" aria-label="View this portfolio's source code on GitHub (opens in a new tab)"><Code2 size={16} aria-hidden="true"/> Source Code<span className="hero-source-tooltip" aria-hidden="true">View this portfolio's source code on GitHub.</span></a>
        </div>
      </div>
    </div>
  </section>
}
