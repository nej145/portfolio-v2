import { ArrowUpRight, Mail, CodeXml, BriefcaseBusiness, FileText, Phone, Globe } from 'lucide-react'
import CubeMark from '../components/ui/CubeMark'
import Reveal from '../components/ui/Reveal'
import { profile } from '../data/content'

const channels = [
  { label: 'Email', key: 'email', icon: Mail, prefix: 'mailto:' },
  { label: 'Phone', key: 'phone', icon: Phone, prefix: 'tel:' },
  { label: 'Facebook', key: 'facebook', icon: Globe },
  { label: 'GitHub', key: 'github', icon: CodeXml },
  { label: 'LinkedIn', key: 'linkedin', icon: BriefcaseBusiness },
  { label: 'Resume', key: 'resume', icon: FileText },
]
export default function Contact() {
  return <section id="contact" className="contact-section"><div className="contact-grid" /><CubeMark className="contact-cube" /><div className="container contact-inner"><Reveal><div className="eyebrow"><span className="eyebrow-line" />[06] CONTACT</div><h2>Let’s Build<br /><em>Something.</em></h2><p>Open to opportunities, collaborations, and conversations about software development and technology.</p></Reveal><Reveal className="contact-links" delay={0.12}>{channels.filter(({ key }) => profile[key]).map(({ label, key, icon: Icon, prefix = '' }) => <a key={key} href={`${prefix}${profile[key]}`} target={key === 'email' ? undefined : '_blank'} rel={key === 'email' ? undefined : 'noreferrer'}><Icon size={19} /><span>{label}</span><ArrowUpRight size={18} /></a>)}</Reveal></div><div className="container contact-bottom"><span>HAVE AN IDEA? LET’S TALK.</span><span>JENNIFER LEIGH S. CHIO / PORTFOLIO V2</span></div></section>
}
