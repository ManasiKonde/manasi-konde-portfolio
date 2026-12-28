import { useState } from 'react';
import { places, toolkit } from '../content/toolkit.js';
import './Toolkit.css';

const count = (place) => toolkit.flatMap((g) => g.items).filter((i) => i.used?.includes(place)).length;

export function Toolkit() {
  const [pinned, setPinned] = useState(null);
  const [hovered, setHovered] = useState(null);
  const lit = hovered ?? pinned;
  const preview = (place) => ({
    onPointerEnter: (e) => e.pointerType === 'mouse' && setHovered(place),
    onPointerLeave: () => setHovered(null),
  });
  return (
    <section className="section toolkit" id="toolkit" aria-labelledby="toolkit-title">
      <h2 id="toolkit-title" className="section-title">Technical toolkit</h2>
      <div className="toolkit-filter">
        <p id="toolkit-hint">Choose a place to see what I used there.</p>
        <div role="group" aria-labelledby="toolkit-hint">
          {places.map((place) => (
            <button key={place} type="button" aria-pressed={pinned === place} className={lit === place ? 'lit' : ''} onClick={() => setPinned(pinned === place ? null : place)} {...preview(place)}>{place}</button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">{pinned && `${count(pinned)} skills highlighted for ${pinned}`}</p>
      </div>
      <div className={`toolkit-index ${lit ? 'is-filtered' : ''}`}>
        {toolkit.map(({ group, items }) => (
          <div key={group} className="toolkit-group">
            <h3>{group}</h3>
            <ul>
              {items.map(({ name, used = [], note }) => (
                <li key={name} className={used.includes(lit) ? 'lit' : ''}>
                  <span>{name}</span>
                  {note && <i>, {note}</i>}
                  {used.map((place) => <i key={place} {...preview(place)}>, {place}</i>)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
