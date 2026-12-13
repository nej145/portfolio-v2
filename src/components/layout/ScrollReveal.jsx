import { useLayoutEffect } from 'react'

export default function ScrollReveal() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const sections = document.querySelectorAll('.engineering-ledger .ledger-section')
    const items = document.querySelectorAll('.ledger-project, .ledger-tool-preview > div, .directory-item')
    const elements = [...sections, ...items]
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-revealed')
        observer.unobserve(entry.target)
      })
    }, { threshold: .05, rootMargin: '0px 0px -20px 0px' })
    elements.forEach((element, index) => {
      element.classList.add('scroll-reveal')
      if (index >= sections.length) element.style.setProperty('--reveal-delay', `${index % 3 * 55}ms`)
      observer.observe(element)
    })
    return () => {
      observer.disconnect()
      elements.forEach(element => { element.classList.remove('scroll-reveal', 'is-revealed'); element.style.removeProperty('--reveal-delay') })
    }
  }, [])
  return null
}
