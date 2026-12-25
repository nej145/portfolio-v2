import { Bug, ClipboardList, Gamepad2, Monitor, Users } from 'lucide-react'
import { skillGroups } from '../data/content'

const categoryIcons = {
  'software-web': Monitor,
  'game-development': Gamepad2,
  'development-practices': ClipboardList,
  'testing-troubleshooting': Bug,
  'soft-skills': Users,
}

export default function SkillsCompetencies() {
  return (
    <div className="skills-section">
      <p className="ledger-section-intro">
        Skills developed through academic projects, personal work, and internship experience.
      </p>
      <div className="skills-categories">
        {skillGroups.map(group => {
          const CategoryIcon = categoryIcons[group.id]
          return <section className={`skill-group${group.id === 'soft-skills' ? ' skill-group--soft' : ''}`} key={group.id}>
            <h3 className="skill-group-title"><CategoryIcon size={17} strokeWidth={1.7} aria-hidden="true"/>{group.title}</h3>
            <ul className="skill-list">
              {group.skills.map(skill => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
        })}
      </div>
    </div>
  )
}
