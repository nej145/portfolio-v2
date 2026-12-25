import { lazy, Suspense, useEffect, useRef } from 'react'
import { ArrowUpRight, Code2, MapPin } from 'lucide-react'
import { profile } from '../data/content'
import AuroraBackground from './AuroraBackground'

const RubiksCube = lazy(() => import('../components/three/RubiksCube'))

export default function BlueprintHero() {
  const heroRef = useRef(null)
  const cubeRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    const cube = cubeRef.current
    if (!hero || !cube) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    let frame = 0
    let active = false
    let dragging = false
    let x = .5
    let y = .5
    let targetX = .5
    let targetY = .5
    let opacity = 0
    let targetOpacity = 0
    let scroll = 0
    let targetScroll = 0

    const render = () => {
      frame = 0
      x += (targetX - x) * .1
      y += (targetY - y) * .1
      opacity += (targetOpacity - opacity) * .09
      scroll += (targetScroll - scroll) * .12
      hero.style.setProperty('--spot-x', `${x * 100}%`)
      hero.style.setProperty('--spot-y', `${y * 100}%`)
      hero.style.setProperty('--spot-opacity', opacity.toFixed(3))
      const pointerX = active && !dragging ? (x - .5) * 18 : 0
      const pointerY = active && !dragging ? (y - .5) * 14 : 0
      cube.style.transform = `translate3d(${pointerX.toFixed(2)}px, ${(pointerY - scroll * 15).toFixed(2)}px, 0)`
      if (Math.abs(x - targetX) > .001 || Math.abs(y - targetY) > .001 || Math.abs(opacity - targetOpacity) > .005 || Math.abs(scroll - targetScroll) > .003) frame = requestAnimationFrame(render)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(render) }
    const move = event => {
      if (!pointer.matches || motion.matches || dragging) return
      const rect = hero.getBoundingClientRect()
      targetX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
      targetY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))
      targetOpacity = 1
      active = true
      schedule()
    }
    const leave = () => { targetX = .5; targetY = .5; targetOpacity = 0; active = false; schedule() }
    const onScroll = () => {
      if (motion.matches) return
      const rect = hero.getBoundingClientRect()
      targetScroll = rect.bottom > 0 && rect.top < window.innerHeight ? Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1))) : 0
      schedule()
    }
    const reset = () => {
      if (motion.matches || !pointer.matches) leave()
      if (motion.matches) { targetScroll = 0; schedule() }
    }
    const startDrag = () => { dragging = true; schedule() }
    const endDrag = () => { dragging = false; schedule() }
    cube.addEventListener('pointerdown', startDrag)
    window.addEventListener('pointerup', endDrag)
    window.addEventListener('pointercancel', endDrag)
    hero.addEventListener('pointermove', move, { passive: true })
    hero.addEventListener('pointerleave', leave)
    window.addEventListener('scroll', onScroll, { passive: true })
    motion.addEventListener('change', reset)
    pointer.addEventListener('change', reset)
    onScroll()
    return () => {
      cancelAnimationFrame(frame)
      cube.removeEventListener('pointerdown', startDrag)
      window.removeEventListener('pointerup', endDrag)
      window.removeEventListener('pointercancel', endDrag)
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', leave)
      window.removeEventListener('scroll', onScroll)
      motion.removeEventListener('change', reset)
      pointer.removeEventListener('change', reset)
    }
  }, [])

  return <section id="home" className="blueprint-hero" ref={heroRef}><AuroraBackground/><div className="container blueprint-hero-inner"><div className="blueprint-hero-copy"><h1>{profile.name}</h1><p className="blueprint-role">{profile.title}</p><p className="blueprint-academic"><span className="blueprint-degree">{profile.degree}</span><span className="blueprint-specialization">{profile.specialization}</span></p><p className="blueprint-intro">{profile.intro}</p><p className="blueprint-location"><MapPin size={15} aria-hidden="true"/> Bacoor, Cavite, Philippines</p><div className="blueprint-hero-actions"><a href="#projects">Explore Work <ArrowUpRight size={17} aria-hidden="true"/></a><a className="hero-source-link" href={profile.portfolioSource} target="_blank" rel="noopener noreferrer" aria-label="View this portfolio's source code on GitHub (opens in a new tab)"><Code2 size={16} aria-hidden="true"/> Source Code<span className="hero-source-tooltip" aria-hidden="true">View this portfolio's source code on GitHub.</span></a></div></div><div className="blueprint-cube-bay" ref={cubeRef}><Suspense fallback={<div className="blueprint-cube-loading" aria-label="Loading interactive Rubik's Cube">Loading cube…</div>}><RubiksCube/></Suspense></div></div></section>
}
