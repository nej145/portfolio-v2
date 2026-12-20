import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from '../../data/content'

const links = [['Home', 'home'], ['About', 'about'], ['Projects', 'projects'], ['Contact', 'contact']]
function initialTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(initialTheme)
  const [active, setActive] = useState('Home')
  const [scrolled, setScrolled] = useState(false)
  const navigation = useRef(null)

  useEffect(() => {
    if (window.location.pathname !== '/') return
    const topOf = id => {
      const section = document.getElementById(id)
      return section ? section.getBoundingClientRect().top + window.scrollY : null
    }
    const sync = () => {
      if (navigation.current) return
      if (window.scrollY < 40) { setActive('Home'); return }
      const readingLine = window.scrollY + window.innerHeight * .5
      const current = links.filter(([, id]) => { const top = topOf(id); return top !== null && top <= readingLine }).at(-1)
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      setActive(window.scrollY >= maxScroll - 2 ? 'Contact' : current?.[0] || 'Home')
    }
    const interrupt = () => { navigation.current = null; sync() }
    const interruptKey = event => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) interrupt()
    }
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    window.addEventListener('wheel', interrupt, { passive: true })
    window.addEventListener('touchstart', interrupt, { passive: true })
    window.addEventListener('keydown', interruptKey)
    window.addEventListener('popstate', sync)
    window.addEventListener('pageshow', sync)
    requestAnimationFrame(sync)
    return () => {
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
      window.removeEventListener('wheel', interrupt)
      window.removeEventListener('touchstart', interrupt)
      window.removeEventListener('keydown', interruptKey)
      window.removeEventListener('popstate', sync)
      window.removeEventListener('pageshow', sync)
      navigation.current = null
    }
  }, [])

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#161616' : '#f6f6f4')
  }, [theme])

  useEffect(() => {
    const onPageShow = event => {
      if (!event.persisted) return
      try {
        const stored = sessionStorage.getItem('portfolio-theme')
        if (stored === 'dark' || stored === 'light') setTheme(stored)
      } catch { /* Storage may be unavailable. */ }
    }
    window.addEventListener('pageshow', onPageShow)
    return () => window.removeEventListener('pageshow', onPageShow)
  }, [])

  const chooseTheme = next => {
    if (next === theme) return
    const root = document.documentElement
    root.dataset.themeSwitching = ''
    root.dataset.theme = next
    root.style.colorScheme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#161616' : '#f6f6f4')
    setTheme(next)
    try { sessionStorage.setItem('portfolio-theme', next) } catch { /* Storage may be unavailable. */ }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => { delete root.dataset.themeSwitching })
    })
  }

  const themeKeys = event => {
    const next = event.key === 'ArrowLeft' || event.key === 'Home' ? 'light' : event.key === 'ArrowRight' || event.key === 'End' ? 'dark' : null
    if (!next) return
    event.preventDefault()
    chooseTheme(next)
    event.currentTarget.querySelector(`[data-value="${next}"]`)?.focus()
  }

  const chooseSection = (event, label, id) => {
    setOpen(false)
    if (window.location.pathname !== '/') return
    const section = document.getElementById(id)
    if (!section) return
    event.preventDefault()
    const headerHeight = document.querySelector('.minimal-nav')?.getBoundingClientRect().height || 62
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight
    const target = id === 'home' ? 0 : Math.max(0, Math.min(maxScroll, section.getBoundingClientRect().top + window.scrollY - headerHeight - 16))
    window.history.pushState(null, '', `/#${id}`)
    setActive(label)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    navigation.current = { target }
    window.scrollTo({ top: target, behavior: reduced ? 'instant' : 'smooth' })
    let stable = 0
    let previous = window.scrollY
    const check = () => {
      if (!navigation.current || navigation.current.target !== target) return
      const position = window.scrollY
      stable = Math.abs(position - previous) < .5 ? stable + 1 : 0
      previous = position
      if (Math.abs(position - target) < 2 && stable >= 2) { navigation.current = null; return }
      requestAnimationFrame(check)
    }
    requestAnimationFrame(check)
  }

  return <header className={`site-header minimal-nav${scrolled ? ' is-scrolled' : ''}`}><div className="container nav-row"><a className="wordmark" href="/" aria-label={`${profile.name}, home`}><span className="editorial-wordmark">JC.</span></a><nav className={open ? 'is-open' : ''} aria-label="Primary navigation">{links.map(([label, id]) => <a key={label} href={`/#${id}`} aria-current={window.location.pathname === '/' && active === label ? 'location' : undefined} onClick={event => chooseSection(event, label, id)}>{label}</a>)}</nav><div className="header-actions"><div className="theme-segment" role="group" aria-label="Display theme" data-theme={theme} onKeyDown={themeKeys}><span className="theme-segment-indicator" aria-hidden="true"/><button type="button" data-value="light" aria-label="Light mode" title="Light mode" aria-pressed={theme === 'light'} onClick={() => chooseTheme('light')}><Sun size={16} aria-hidden="true"/></button><button type="button" data-value="dark" aria-label="Dark mode" title="Dark mode" aria-pressed={theme === 'dark'} onClick={() => chooseTheme('dark')}><Moon size={16} aria-hidden="true"/></button></div><button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? <X size={21}/> : <Menu size={21}/>}</button></div></div></header>
}
