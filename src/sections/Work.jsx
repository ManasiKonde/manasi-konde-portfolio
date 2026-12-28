import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { alsoMade, projects } from '../content/projects.js';
import { AnnotatedPlate } from '../components/AnnotatedPlate.jsx';
import { ScreenStrip } from '../components/ScreenStrip.jsx';
import './Work.css';

function Project({ project }) {
  const [active, setActive] = useState(0);
  const Visual = project.parts.every((part) => part.shot) ? ScreenStrip : AnnotatedPlate;
  return (
    <article className={`project project-${project.layout} ${project.layout === 'dark' ? 'dark' : ''}`} id={project.id} aria-labelledby={`${project.id}-title`}>
      <header className="project-head">
        <h3 id={`${project.id}-title`}>{project.title}</h3>
        <p>
          {project.logo && <img src={project.logo.src} alt={project.logo.alt} width="52" height="52" loading="lazy" />}
          {project.kind}
        </p>
      </header>
      <div className="project-plate"><Visual project={project} active={active} onSelect={setActive} /></div>
      <div className="project-story">
        <p className="project-problem">{project.problem}</p>
        <p>{project.summary}</p>
        <p className="project-credit">{project.credit}</p>
        {project.status && <p className="project-credit">{project.status}</p>}
        <p><b>Built with</b> {project.stack.join(', ')}</p>
        <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">
          View on GitHub<span className="sr-only">: {project.title}</span> <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
      <ul className="project-parts">
        {project.parts.map((part, i) => (
          <li key={part.label} className={i === active ? 'is-active' : ''} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}>
            <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} onFocus={() => setActive(i)}>{part.label}</button>
            <p>{part.text}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Work() {
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="work-title"><h2 id="work-title" className="section-title">Selected work</h2></div>
      {projects.map((project) => <Project key={project.id} project={project} />)}
      <div className="also">
        <h3>Also made</h3>
        <ul>{alsoMade.map((item) => <li key={item.title}><b>{item.title}</b><p>{item.text}</p></li>)}</ul>
      </div>
    </section>
  );
}
