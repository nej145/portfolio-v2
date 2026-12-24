export const homeSectionIds = ['home', 'about', 'projects', 'toolkit', 'skills', 'contact']

export function homeHashSection() {
  try {
    const id = decodeURIComponent(window.location.hash.slice(1))
    return homeSectionIds.includes(id) ? id : null
  } catch {
    return null
  }
}

export function homeSectionTop(id) {
  const section = document.getElementById(id)
  if (!section) return null
  let top = 0
  for (let node = section; node; node = node.offsetParent) top += node.offsetTop
  return top
}

export function homeScrollTarget(id) {
  const top = homeSectionTop(id)
  if (top === null) return null
  if (id === 'home') return 0
  const headerHeight = document.querySelector('.minimal-nav')?.getBoundingClientRect().height || 64
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  return Math.max(0, Math.min(maxScroll, top - headerHeight - 16))
}

export function scrollToHomeSection(id, behavior = 'smooth') {
  const target = homeScrollTarget(id)
  if (target === null) return null
  window.scrollTo({ top: target, behavior })
  return target
}
