import { skills } from '../content/skills.js';
import './Skills.css';

export function Skills() {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <span id="toolkit" className="alias" />
      <div className="skills-head">
        <h2 id="skills-title" className="section-title">Skills</h2>
        <p>Under each <mark style={{ '--c': 'var(--sage)' }}>highlighted</mark> skill is a project, job or course where I used it.</p>
      </div>
      {skills.map(({ group, items }) => (
        <div key={group} className="skills-group">
          <h3>{group}</h3>
          <ul>
            {items.map(({ name, used, note }) => (
              <li key={name}>
                {used ? <mark style={{ '--c': 'var(--sage)' }}>{name}</mark> : name}{note && <span className="skills-note"> ({note})</span>}
                {used && <small><span className="sr-only">Used in </span>{used.join(', ')}</small>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
