import { ArrowUpRight, Globe2, Mail, Phone } from 'lucide-react'
import { profile } from '../../data/content'

const contacts = [
  { label: 'Email', detail: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: 'Phone', detail: '0945 510 8826', href: `tel:${profile.phone}`, Icon: Phone },
  { label: 'GitHub', detail: '@nej145', href: profile.github, icon: '/technology-logos/github.svg', external: true },
  { label: 'LinkedIn', detail: 'Jennifer Leigh Chio', href: profile.linkedin, icon: '/social/linkedin.svg', external: true },
]
const secondaryLinks = [
  { label: 'Facebook', href: profile.facebook, icon: '/social/facebook.svg' },
  { label: 'Elsewhere', href: profile.elsewhere, Icon: Globe2 },
]

function updateTileLight(event) {
  if (event.pointerType === 'touch') return
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${(event.clientX - rect.left).toFixed(1)}px`)
  event.currentTarget.style.setProperty('--my', `${(event.clientY - rect.top).toFixed(1)}px`)
}

export default function ContactGrid() {
  return <><div className="connect-tiles">{contacts.map(({ label, detail, href, Icon, icon, external }) => <a className="contact-tile" key={label} href={href} onPointerMove={updateTileLight} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} aria-label={`${label}: ${detail}${external ? ' (opens in a new tab)' : ''}`}><span className="contact-tile-icon">{Icon ? <Icon size={20} aria-hidden="true"/> : <img src={icon} alt="" width="20" height="20"/>}</span><span className="contact-tile-copy"><span className="contact-tile-label">{label}</span><strong>{detail}</strong></span><ArrowUpRight className="contact-tile-arrow" size={16} aria-hidden="true"/></a>)}</div><nav className="connect-secondary" aria-label="Additional links">{secondaryLinks.map(({ label, href, Icon, icon }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}>{Icon ? <Icon size={15} aria-hidden="true"/> : <img src={icon} alt="" width="15" height="15"/>}<span>{label}</span><ArrowUpRight size={13} aria-hidden="true"/></a>)}</nav></>
}
