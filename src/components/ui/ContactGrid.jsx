import { ArrowUpRight, Globe2, Mail, Phone } from 'lucide-react'
import { profile } from '../../data/content'

const contacts = [
  { label: 'Email', detail: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: 'Phone', detail: '0945 510 8826', href: `tel:${profile.phone}`, Icon: Phone },
  { label: 'GitHub', detail: '@derp145', href: profile.github, icon: '/technology-logos/github.svg', external: true },
  { label: 'LinkedIn', detail: 'Jennifer Leigh Chio', href: profile.linkedin, icon: '/social/linkedin.svg', external: true },
  { label: 'Facebook', detail: 'Jennifer Leigh Chio', href: profile.facebook, icon: '/social/facebook.svg', external: true },
  { label: 'Elsewhere', detail: 'gryzor-profile.vercel.app', href: profile.elsewhere, Icon: Globe2, external: true },
]

function updateTileLight(event) {
  if (event.pointerType === 'touch') return
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${(event.clientX - rect.left).toFixed(1)}px`)
  event.currentTarget.style.setProperty('--my', `${(event.clientY - rect.top).toFixed(1)}px`)
}

export default function ContactGrid() {
  return <div className="connect-tiles">{contacts.map(({ label, detail, href, Icon, icon, external }) => <a className="contact-tile" key={label} href={href} onPointerMove={updateTileLight} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} aria-label={`${label}: ${detail}${external ? ' (opens in a new tab)' : ''}`}><span className="contact-tile-icon">{Icon ? <Icon size={20} aria-hidden="true"/> : <img src={icon} alt="" width="20" height="20"/>}</span><span className="contact-tile-copy"><span className="contact-tile-label">{label}</span><strong>{detail}</strong></span><ArrowUpRight className="contact-tile-arrow" size={16} aria-hidden="true"/></a>)}</div>
}
