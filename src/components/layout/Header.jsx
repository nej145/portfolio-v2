import { useEffect, useRef, useState } from 'react'
import { Menu, Monitor, Moon, Sun, X } from 'lucide-react'
import { profile } from '../../data/content'

const links = [['Home', 'home'], ['About', 'about'], ['Projects', 'projects'], ['Contact', 'contact']]
const themes = ['dark', 'light', 'system']
const icons = { dark: Moon, light: Sun, system: Monitor }

function savedTheme() {
  try { const value = localStorage.getItem('portfolio-theme'); return themes.includes(value) ? value : 'system' }
  catch { return 'system' }
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(savedTheme)
  const [active, setActive] = useState('Home')
  const [scrolled, setScrolled] = useState(false)
  const navigation = useRef(null)
  const Icon = icons[theme]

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
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const resolved = theme === 'system' ? (media.matches ? 'dark' : 'light') : theme
      document.documentElement.dataset.theme = resolved
      document.documentElement.style.colorScheme = resolved
    }
    apply()
    media.addEventListener('change', apply)
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* Storage may be unavailable. */ }
    return () => media.removeEventListener('change', apply)
  }, [theme])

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

  return <header className={`site-header minimal-nav${scrolled ? ' is-scrolled' : ''}`}><div className="container nav-row"><a className="wordmark" href="/" aria-label={`${profile.name}, home`}><span className="editorial-wordmark">JC.</span></a><nav className={open ? 'is-open' : ''} aria-label="Primary navigation">{links.map(([label, id]) => <a key={label} href={`/#${id}`} aria-current={window.location.pathname === '/' && active === label ? 'location' : undefined} onClick={event => chooseSection(event, label, id)}>{label}</a>)}</nav><div className="header-actions"><label className="theme-control"><Icon size={16} aria-hidden="true"/><span className="sr-only">Display theme</span><select aria-label="Display theme" value={theme} onChange={event => setTheme(event.target.value)}><option value="dark">Dark</option><option value="light">Light</option><option value="system">System</option></select></label><button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(value => !value)}>{open ? <X size={21}/> : <Menu size={21}/>}</button></div></div></header>
}
