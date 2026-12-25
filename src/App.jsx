import { useEffect } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import ScrollProgress from './components/layout/ScrollProgress'
import ScrollReveal from './components/layout/ScrollReveal'
import HomePage from './pages/HomePage'
import TechnologiesPage from './pages/TechnologiesPage'
import BlogPage from './pages/BlogPage'
import CaseStudyPage from './pages/CaseStudyPage'
import './styles/site.css'
import './styles/refinement.css'
import './styles/minimal.css'
import './styles/theme.css'
import './styles/editorial.css'
import './styles/dossier.css'
import './styles/blueprint.css'
import './styles/metallic-glass.css'
import './styles/visual-identity.css'
import './styles/soft-light-sweep.css'
import './styles/header-footer.css'

function ProjectsRedirect(){
  useEffect(()=>{window.location.replace('/#projects')},[])
  return null
}

export default function App(){
  const path=window.location.pathname.replace(/\/$/,'')||'/'
  const slug=path.match(/^\/projects\/([^/]+)$/)?.[1]
  if(path==='/projects')return <ProjectsRedirect/>
  const page=slug?<CaseStudyPage slug={slug}/>:path==='/technologies'?<TechnologiesPage/>:path==='/blog'?<BlogPage/>:<HomePage/>
  return <><a href="#main" className="skip-link">Skip to content</a><ScrollProgress/><Header/><main id="main">{page}</main><ScrollReveal/><Footer/></>
}
