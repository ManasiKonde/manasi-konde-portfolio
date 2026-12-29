import { useState } from 'react';
import { alsoMade, projects } from '../content/projects.js';
import { ButtonLink } from '../components/ButtonLink.jsx';
import { ScreenStrip } from '../components/ScreenStrip.jsx';
import { ProductDemo } from '../components/ProductDemo.jsx';
import './Projects.css';

function Project({ project }) {
  const [active, setActive] = useState(0);
  const screens = project.parts.every((part) => part.shot);
  return (
    <article className={`project ${screens ? 'has-screens' : ''}`} id={project.id} style={{ '--c': project.color }} aria-labelledby={`${project.id}-title`}>
      <header>
        <h3 id={`${project.id}-title`}>{project.title}</h3>
        <p>
          {project.logo && <img src={project.logo.src} alt="" width="44" height="44" loading="lazy" />}
          {project.kind}
        </p>
      </header>
      <div className="project-story">
        <p className="project-summary">{project.summary}</p>
        <dl>
          <div><dt>Problem</dt><dd>{project.problem}</dd></div>
          <div><dt>What I did</dt><dd>{project.credit}</dd></div>
          <div><dt>Built with</dt><dd>{project.stack.join(', ')}</dd></div>
        </dl>
        <ButtonLink href={project.repo} kind="solid">Code on GitHub<span className="sr-only">: {project.title}</span></ButtonLink>
        <p className="project-note">{project.caption} {project.status}</p>
      </div>
      <div className="project-show">
        {screens && <ScreenStrip project={project} active={active} onSelect={setActive} />}
        {project.demo && <ProductDemo name={project.demo} />}
        {project.image && <img src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} loading="lazy" />}
      </div>
      <ul className="project-parts" aria-label={`Parts of ${project.title}`}>
        {project.parts.map((part, i) => (
          <li key={part.label}>
            <h4>{screens
              ? <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{part.label}</button>
              : part.label}
            </h4>
            <p>{part.text}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Projects() {
  return (
    <section className="projects" id="projects" aria-labelledby="projects-title">
      <span id="work" className="alias" />
      <h2 id="projects-title" className="section-title">Projects</h2>
      {projects.map((project) => <Project key={project.id} project={project} />)}
      <div className="also">
        <h3>Also made</h3>
        <ul>{alsoMade.map((item) => <li key={item.title}><h4>{item.title}</h4><p>{item.text}</p></li>)}</ul>
      </div>
    </section>
  );
}
