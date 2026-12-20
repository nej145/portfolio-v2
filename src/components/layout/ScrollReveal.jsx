import { useLayoutEffect } from 'react'

export default function ScrollReveal() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const groups = document.querySelectorAll('.engineering-ledger .ledger-section, .editorial-case .case-hero, .editorial-case .case-section, .blueprint-directory .directory-header, .blueprint-directory .directory-group, .site-footer')
    const items = document.querySelectorAll('.ledger-project, .skill-group, .ledger-tool-preview > div, .directory-item, .contact-tile')
    const elements = [...groups, ...items]
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-revealed')
        entry.target.addEventListener('transitionend', () => entry.target.style.removeProperty('--reveal-delay'), { once: true })
        observer.unobserve(entry.target)
      })
    }, { threshold: .05, rootMargin: '0px 0px -20px 0px' })
    elements.forEach((element, index) => {
      element.classList.add('scroll-reveal')
      if (index >= groups.length) element.style.setProperty('--reveal-delay', `${(index - groups.length) % 4 * 55}ms`)
      observer.observe(element)
    })
    return () => {
      observer.disconnect()
      elements.forEach(element => { element.classList.remove('scroll-reveal', 'is-revealed'); element.style.removeProperty('--reveal-delay') })
    }
  }, [])
  return null
}
