import { profile } from '../../data/content'

const links = [
  { label: 'GitHub', href: profile.github, icon: '/technology-logos/github.svg' },
  { label: 'LinkedIn', href: profile.linkedin, icon: '/social/linkedin.svg' },
]

export default function SocialLinks({ compact = false }) {
  return <div className={`profile-social-links${compact ? ' is-compact' : ''}`} aria-label="Professional profiles">{links.map(({ label, href, icon }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} profile (opens in a new tab)`} title={label}><img src={icon} alt="" width="16" height="16"/>{!compact && <span>{label}</span>}</a>)}</div>
}
