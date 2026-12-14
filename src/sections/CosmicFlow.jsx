import { useEffect, useRef } from 'react'

const random = (min, max) => min + Math.random() * (max - min)

export default function CosmicFlow() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const hero = canvas?.parentElement
    const context = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !hero || !context) return

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    let width = 0
    let height = 0
    let particles = []
    let frame = 0
    let visible = true
    let lastTime = 0
    let time = 0
    let scroll = 0
    let themeBlend = document.documentElement.dataset.theme === 'light' ? 1 : 0
    let targetTheme = themeBlend
    const cursor = { x: -1000, y: -1000, vx: 0, vy: 0, active: false }

    const populate = () => {
      const count = Math.round(Math.min(260, Math.max(90, width * height / (pointerQuery.matches ? 3100 : 5200))))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        depth: random(.35, 1),
        size: random(.45, 1.35),
        alpha: random(.22, .72),
        speed: random(.35, 1.2),
        phase: random(0, Math.PI * 2),
        displacementX: 0,
        displacementY: 0,
        impulseX: 0,
        impulseY: 0,
      }))
      // Soft currents, with a calmer reading column and more dust near the cube.
      particles.forEach(particle => {
        if (particle.x < width * .52 && Math.random() < .55) particle.x = random(width * .54, width)
        if (Math.random() < .7) {
          const band = Math.random() < .55 ? .34 : .66
          const curve = Math.sin(particle.x / width * 4.2 + band * 5) * height * .055
          const spread = (Math.random() + Math.random() + Math.random() - 1.5) * height * .16
          particle.y = Math.max(0, Math.min(height, height * band + curve + spread))
        }
      })
    }
    const resize = () => {
      const rect = hero.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      populate()
      if (reducedQuery.matches) draw(0)
    }
    const draw = delta => {
      context.clearRect(0, 0, width, height)
      themeBlend += (targetTheme - themeBlend) * Math.min(1, delta * 4.6)
      cursor.vx *= Math.exp(-delta * 8)
      cursor.vy *= Math.exp(-delta * 8)
      const color = Math.round(224 - themeBlend * 164)
      const opacity = 1 - themeBlend * .15
      for (const particle of particles) {
        const depth = particle.depth
        if (delta && !reducedQuery.matches) {
          const field = particle.y * .008 + time * .18 + particle.phase
          particle.x += (Math.cos(field) * .2 + .08) * particle.speed * depth * delta * 60
          particle.y += (Math.sin(particle.x * .005 + time * .22 + particle.phase) * .12 - .035) * particle.speed * depth * delta * 60
          if (particle.x > width + 14) particle.x = -14
          if (particle.x < -14) particle.x = width + 14
          if (particle.y > height + 14) particle.y = -14
          if (particle.y < -14) particle.y = height + 14
          if (cursor.active) {
            const dx = particle.x - cursor.x
            const dy = particle.y - cursor.y
            const distance = Math.hypot(dx, dy) || 1
            if (distance < 115) {
              const force = (1 - distance / 115) * depth * delta * 28
              particle.impulseX += dx / distance * force + cursor.vx * .007 * force
              particle.impulseY += dy / distance * force + cursor.vy * .007 * force
            }
          }
          particle.impulseX *= Math.exp(-delta * 3.8)
          particle.impulseY *= Math.exp(-delta * 3.8)
          particle.displacementX = (particle.displacementX + particle.impulseX * delta * 25) * Math.exp(-delta * 2.2)
          particle.displacementY = (particle.displacementY + particle.impulseY * delta * 25) * Math.exp(-delta * 2.2)
        }
        const px = particle.x + particle.displacementX
        const py = particle.y + particle.displacementY - scroll * (depth - .35) * .07
        const edge = Math.min(1, px / 50, (width - px) / 50, py / 45, (height - py) / 90)
        if (edge <= 0) continue
        const readingFade = px < width * .5 ? .45 : 1
        context.globalAlpha = particle.alpha * depth * opacity * edge * readingFade
        context.fillStyle = `rgb(${color},${color},${color})`
        context.beginPath()
        context.arc(px, py, particle.size * (.6 + depth * .45), 0, Math.PI * 2)
        context.fill()
      }
      context.globalAlpha = 1
    }
    const tick = now => {
      frame = 0
      if (!visible) return
      const delta = lastTime ? Math.min((now - lastTime) / 1000, .05) : 0
      lastTime = now
      time += delta
      draw(delta)
      if (!reducedQuery.matches || Math.abs(targetTheme - themeBlend) > .005) frame = requestAnimationFrame(tick)
    }
    const start = () => { if (!frame && visible) { lastTime = 0; frame = requestAnimationFrame(tick) } }
    const onPointerMove = event => {
      if (!pointerQuery.matches || reducedQuery.matches) return
      const rect = hero.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      cursor.vx = cursor.active ? x - cursor.x : 0
      cursor.vy = cursor.active ? y - cursor.y : 0
      cursor.x = x
      cursor.y = y
      cursor.active = true
    }
    const onPointerLeave = () => { cursor.active = false; cursor.vx = 0; cursor.vy = 0 }
    const onScroll = () => { scroll = Math.max(0, -hero.getBoundingClientRect().top) }
    const onTheme = () => { targetTheme = document.documentElement.dataset.theme === 'light' ? 1 : 0; start() }
    const onMotion = () => { if (reducedQuery.matches) { cancelAnimationFrame(frame); frame = 0; draw(0) } else start() }
    const observer = new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting ?? true
      if (visible) start()
      else { cancelAnimationFrame(frame); frame = 0 }
    }, { threshold: 0 })
    const resizeObserver = new ResizeObserver(resize)
    const themeObserver = new MutationObserver(onTheme)
    resizeObserver.observe(hero)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    observer.observe(hero)
    hero.addEventListener('pointermove', onPointerMove, { passive: true })
    hero.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('scroll', onScroll, { passive: true })
    reducedQuery.addEventListener('change', onMotion)
    onScroll()
    resize()
    start()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resizeObserver.disconnect()
      themeObserver.disconnect()
      hero.removeEventListener('pointermove', onPointerMove)
      hero.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('scroll', onScroll)
      reducedQuery.removeEventListener('change', onMotion)
    }
  }, [])

  return <canvas ref={canvasRef} className="cosmic-flow-canvas" aria-hidden="true"/>
}
