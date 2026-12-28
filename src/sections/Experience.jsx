import { experience } from '../content/site.js';
import { parseMarks } from '../components/parseMarks.js';
import './Experience.css';

export function Experience() {
  return (
    <section className="section experience dark" id="experience" aria-labelledby="experience-title">
      <p className="experience-line">
        {parseMarks(experience.line).map((part) => (part.key
          ? <span key={part.key} className="experience-mark">{part.text}<span className="anno-tag" aria-hidden="true">{part.key}</span></span>
          : part.text))}
      </p>
      <div className="experience-body">
        <div>
          <h2 id="experience-title">{experience.role}</h2>
          <p>{experience.company}</p>
          <p>{experience.period}</p>
          <p className="experience-tools">Working in {experience.tools}.</p>
          <p className="experience-note">{experience.note}</p>
        </div>
        <dl>
          {experience.duties.map((duty) => (
            <div key={duty.title}><dt>{duty.title}</dt><dd>{duty.text}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
