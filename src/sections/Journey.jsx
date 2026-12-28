import { useLayoutEffect, useRef, useState } from 'react';
import { journey } from '../content/journey.js';
import { useActiveId } from '../hooks/useActiveId.js';
import './Journey.css';

const ids = journey.map((step) => `step-${step.id}`);

export function Journey() {
  const active = useActiveId(ids, ids[0]);
  const list = useRef(null);
  const [box, setBox] = useState(null);

  // Keep the label box fitted to the title of the current step.
  useLayoutEffect(() => {
    const fit = () => {
      const title = document.querySelector(`#${active} h3`);
      if (!title || !list.current) return;
      // offset* ignores the scale transform, so this is always the full-size title.
      setBox({ width: title.offsetWidth + 32, height: title.offsetHeight + 20, transform: `translate(${title.offsetLeft - 16}px, ${title.offsetTop - 10}px)` });
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(list.current);
    document.fonts?.ready.then(fit);
    return () => observer.disconnect();
  }, [active]);

  return (
    <section className="section journey" id="journey" aria-labelledby="journey-title">
      <h2 id="journey-title" className="section-title">My journey</h2>
      <ol ref={list}>
        {journey.map((step) => (
          <li key={step.id} id={`step-${step.id}`} className={active === `step-${step.id}` ? 'is-active' : ''}>
            <span className="journey-when">{step.when}</span>
            <h3>{step.title}</h3>
            <div className="journey-note"><b>{step.place}</b><p>{step.text}</p></div>
          </li>
        ))}
        <li className="journey-box" style={box ?? { opacity: 0 }} role="presentation" aria-hidden="true" />
      </ol>
    </section>
  );
}
