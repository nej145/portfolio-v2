import { useEffect } from 'react'
import { BookOpen } from 'lucide-react'
import { profile } from '../data/content'

export default function BlogPage() {
  useEffect(() => { document.title = `Blog — ${profile.name} | ${profile.title}` }, [])
  return <div className="minimal-route container blog-page"><a href="/">← Home</a><BookOpen size={25}/><h1>Blog</h1><p>No published articles yet.</p></div>
}
