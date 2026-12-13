import { ArrowUpRight } from 'lucide-react'
import { profile } from '../../data/content'

export default function Footer() {
  return <footer className="site-footer"><div className="container footer-inner flex min-h-[74px] items-center justify-between gap-5 max-[600px]:flex-wrap max-[600px]:py-5"><span>© {new Date().getFullYear()} {profile.name}</span><span>Designed & built with intention.</span><a href="#home">Back to top <ArrowUpRight size={15} /></a></div></footer>
}
