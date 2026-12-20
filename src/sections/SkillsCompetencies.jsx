import { skillGroups } from '../data/content'

export default function SkillsCompetencies() {
  return (
    <div className="skills-section">
      <p className="ledger-section-intro">
        Skills I&apos;ve developed through university projects, personal work, and my internship.
      </p>
      <div className="skills-categories">
        {skillGroups.map(group => (
          <section className="skill-group" key={group.id}>
            <h3 className="skill-group-title">{group.title}</h3>
            <ul className="skill-list">
              {group.skills.map(skill => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
