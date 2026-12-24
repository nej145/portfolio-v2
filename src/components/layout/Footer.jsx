import { ArrowUpRight } from 'lucide-react'
import { profile } from '../../data/content'

export default function Footer() {
  return <footer className="site-footer signature-footer"><div className="container footer-inner"><div className="footer-main"><div className="footer-signature"><span className="footer-mark" aria-hidden="true">JC.</span><span className="footer-separator" aria-hidden="true"/><div className="footer-identity"><strong>{profile.name}</strong><span>{profile.title}</span></div></div><a className="footer-top" href="/#home">Back to top <ArrowUpRight size={15} aria-hidden="true"/></a></div><div className="footer-copyright">© {new Date().getFullYear()} · All rights reserved.</div></div></footer>
}
