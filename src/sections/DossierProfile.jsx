import { ArrowUpRight, MapPin } from 'lucide-react'
import SocialLinks from '../components/ui/SocialLinks'
import { profile } from '../data/content'

export default function DossierProfile() {
  return <section id="home" className="dossier-profile container"><div className="dossier-portrait"><img src="/images/JC.png" alt="JC logo" fetchPriority="high" decoding="async"/></div><div className="dossier-identity"><span className="dossier-kicker">Developer profile</span><h1>{profile.name}</h1><p className="dossier-role">{profile.title}</p><p className="dossier-specialty">{profile.degree} · <strong>{profile.specialization}</strong></p><div className="dossier-facts"><span><MapPin size={15} aria-hidden="true"/> Philippines</span><span>MIS Programming Intern · The Bellevue Manila</span></div>{profile.resume && <a className="dossier-resume" href={profile.resume} target="_blank" rel="noopener noreferrer">View Résumé <ArrowUpRight size={15}/></a>}<SocialLinks/></div></section>
}
