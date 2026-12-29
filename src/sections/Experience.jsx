import { experience } from '../content/site.js';
import { journey } from '../content/journey.js';
import './Experience.css';

export function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <span id="journey" className="alias" />
      <h2 id="experience-title" className="section-title">Experience</h2>
      <ol>
        {journey.map((step, i) => (
          <li key={step.id} className="step" style={{ '--i': i }}>
            <p className="step-when">{step.when}</p>
            <div>
              <h3>{step.title}</h3>
              <p className="step-place">{step.place}</p>
              <p>{step.text}</p>
            </div>
          </li>
        ))}
        <li className="step step-now" style={{ '--i': journey.length }}>
          <p className="step-when">{experience.period}</p>
          <div>
            <h3>{experience.company}</h3>
            <p className="step-place">{experience.role} at {experience.place}</p>
            <p>Working in {experience.tools}. {experience.note}</p>
            <dl>
              {experience.duties.map((duty) => (
                <div key={duty.title}><dt>{duty.title}</dt><dd>{duty.text}</dd></div>
              ))}
            </dl>
            <p className="step-line">{experience.line}</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
