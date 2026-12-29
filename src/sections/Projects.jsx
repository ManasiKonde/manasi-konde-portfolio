import { ArrowDown } from 'lucide-react';
import { alsoMade, projects } from '../content/projects.js';
import { Backdrop } from '../illustrations/index.js';
import { ButtonLink } from '../components/ButtonLink.jsx';
import { ScreenTour } from '../components/ScreenTour.jsx';
import { ProductDemo } from '../components/ProductDemo.jsx';
import './Projects.css';

function Project({ project }) {
  const screens = project.parts.every((part) => part.shot);
  return (
    <article className={`project ${project.layout === 'wide' ? 'is-wide' : ''} ${screens ? 'has-screens' : ''}`} id={project.id} style={{ '--c': project.color }} aria-labelledby={`${project.id}-title`}>
      <header>
        <h3 id={`${project.id}-title`}>{project.title}</h3>
        <p>
          {project.logo && <img src={project.logo.src} alt="" width="44" height="44" loading="lazy" />}
          {project.kind}
        </p>
      </header>
      <div className="project-lead">
        <p className="project-summary">{project.summary}</p>
        <ButtonLink href={project.repo} kind="solid">Code on GitHub<span className="sr-only">: {project.title}</span></ButtonLink>
      </div>
      <div className="project-show">
        {!screens && <Backdrop name={project.id} />}
        {screens && <ScreenTour title={project.title} parts={project.parts} backdrop={<Backdrop name={project.id} />} />}
        {project.demo && <ProductDemo name={project.demo} />}
        {project.image && <img src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} loading="lazy" />}
      </div>
      <div className="project-facts">
        <dl>
          <div><dt>Problem</dt><dd>{project.problem}</dd></div>
          <div><dt>Solution</dt><dd>{project.solution}</dd></div>
          <div><dt>What I did</dt><dd>{project.credit}</dd></div>
          {project.detail && <div><dt>Under the hood</dt><dd>{project.detail}</dd></div>}
        </dl>
        <h4 id={`${project.id}-stack`} className="sr-only">Built with</h4>
        <ul className="project-stack" aria-labelledby={`${project.id}-stack`}>{project.stack.map((name) => <li key={name}>{name}</li>)}</ul>
        <p className="project-note">{project.caption} {project.status}</p>
      </div>
      {!screens && (
        <ul className="project-parts" aria-label={`Parts of ${project.title}`}>
          {project.parts.map((part) => <li key={part.label}><h4>{part.label}</h4><p>{part.text}</p></li>)}
        </ul>
      )}
    </article>
  );
}

export function Projects() {
  return (
    <section className="projects" id="projects" aria-labelledby="projects-title">
      <span id="work" className="alias" />
      <h2 id="projects-title" className="section-title">Projects</h2>
      <ul className="project-index" aria-label="Jump to a project">
        {projects.map((project) => (
          <li key={project.id} style={{ '--c': project.color }}>
            <a href={`#${project.id}`}><span>{project.title}<small>{project.kind}</small></span><ArrowDown size={22} aria-hidden="true" /></a>
          </li>
        ))}
      </ul>
      {projects.map((project) => <Project key={project.id} project={project} />)}
      <div className="also">
        <h3>Also made</h3>
        <ul>{alsoMade.map((item) => <li key={item.title}><h4>{item.title}</h4><p>{item.text}</p></li>)}</ul>
      </div>
    </section>
  );
}
