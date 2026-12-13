import Reveal from './Reveal'

export default function SectionIntro({ number, label, title, description }) {
  return <Reveal className="section-intro">
    <div className="eyebrow"><span className="eyebrow-line" />[{number}] {label}</div>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </Reveal>
}
