import { useState } from 'react';
import { places, skills } from '../content/skills.js';
import './Skills.css';

const count = (place) => skills.flatMap((g) => g.items).filter((i) => i.used?.includes(place)).length;

export function Skills() {
  const [pinned, setPinned] = useState(places[0]);
  const [hovered, setHovered] = useState(null);
  const lit = hovered ?? pinned;
  const preview = (place) => ({
    onPointerEnter: (e) => e.pointerType === 'mouse' && setHovered(place),
    onPointerLeave: () => setHovered(null),
  });
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <span id="toolkit" className="alias" />
      <h2 id="skills-title" className="section-title">Skills</h2>
      <div className="skills-filter">
        <p id="skills-hint">Choose a project, job or course to see what I used there.</p>
        <div role="group" aria-labelledby="skills-hint">
          {places.map((place) => (
            <button key={place} type="button" aria-pressed={pinned === place} className={lit === place ? 'lit' : ''} onClick={() => setPinned(pinned === place ? null : place)} {...preview(place)}>{place}</button>
          ))}
        </div>
        <p className="skills-count" aria-live="polite">{pinned ? `${count(pinned)} skills highlighted for ${pinned}` : 'All skills'}</p>
      </div>
      <div className="skills-index">
        {skills.map(({ group, items }) => (
          <div key={group} className="skills-group">
            <h3>{group}</h3>
            <ul>
              {items.map(({ name, used = [], note }) => (
                <li key={name} className={used.includes(lit) ? 'lit' : ''}>
                  <span>{name}{note && `, ${note}`}</span>
                  {used.length > 0 && <span className="sr-only">, used in {used.join(' and ')}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
