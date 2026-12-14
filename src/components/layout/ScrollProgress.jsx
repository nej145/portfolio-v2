import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const isCaseStudy = /^\/projects\/[^/]+/.test(window.location.pathname)
  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? window.scrollY / total : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  return <div className={`scroll-progress${isCaseStudy ? ' case-reading-progress' : ''}`} style={{ transform: `scaleX(${progress})` }} {...(isCaseStudy ? { role: 'progressbar', 'aria-label': 'Case study reading progress', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(progress * 100) } : { 'aria-hidden': true })}/>
}
