import { lazy, Suspense } from 'react'
import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/content'
import SocialLinks from '../components/ui/SocialLinks'
import Lettermark from '../components/ui/Lettermark'
const RubiksCube = lazy(() => import('../components/three/RubiksCube'))
export default function ProfileHeader() {
  return <section id="home" className="profile-header"><Lettermark className="profile-avatar"/><div className="profile-details"><h1>{profile.name}</h1><p className="profile-location"><MapPin size={15}/> Bacoor, Cavite</p><p className="profile-role">{profile.title} · {profile.degree} ({profile.specialization})</p><p className="profile-current">MIS Programming Intern at The Bellevue Manila</p><div className="profile-actions"><a className="profile-primary" href={`mailto:${profile.email}`}><Mail size={16}/> Send email</a><a href="#projects">View projects <ArrowUpRight size={16}/></a></div><SocialLinks/></div><div className="profile-signature" aria-label="Interactive Rubik's cube"><Suspense fallback={null}><RubiksCube/></Suspense></div></section>
}
