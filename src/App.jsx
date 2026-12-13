import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import ScrollProgress from './components/layout/ScrollProgress'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Testing from './sections/Testing'
import Journey from './sections/Journey'
import Contact from './sections/Contact'
import './styles/site.css'

export default function App() {
  return <><a href="#main" className="skip-link">Skip to content</a><ScrollProgress /><Header /><main id="main"><Hero /><About /><Projects /><Testing /><Journey /><Contact /></main><Footer /></>
}
