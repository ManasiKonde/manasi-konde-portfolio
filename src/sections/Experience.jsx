import { experience } from '../content/site.js';
import { education, timeline, training } from '../content/journey.js';
import './Experience.css';

const { from, to, lanes } = timeline;
const years = Array.from({ length: to - from }, (_, i) => from + i);
const at = (year) => `${((year - from) / (to - from)) * 100}%`;

/** Drawn to scale. Everything in it is also written out below or in Projects, so it is hidden from screen readers. */
function Timeline() {
  return (
    <div className="timeline" aria-hidden="true" style={{ '--years': years.length }}>
      <div className="timeline-years">{years.map((year) => <span key={year}>{year}</span>)}</div>
      {lanes.map(({ label, kind, items }) => (
        <div key={kind} className={`lane lane-${kind}`}>
          <span className="lane-name">{label}</span>
          <div className="lane-track">
            {items.map((item) => (
              <div key={item.label} className={`bar ${item.start - from > (to - from) / 2 ? 'is-late' : ''}`} style={{ '--start': at(item.start), '--end': at(item.end) }}>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Steps({ title, kind, items }) {
  return (
    <div className={`steps steps-${kind}`}>
      <h3>{title}</h3>
      <ul>
        {items.map((step) => (
          <li key={step.id}>
            <p className="step-when">{step.when}</p>
            <h4>{step.title}</h4>
            <p className="step-place">{step.place}</p>
            <p>{step.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <span id="journey" className="alias" />
      <h2 id="experience-title" className="section-title">Experience</h2>
      <Timeline />
      <div className="experience-detail">
        <article className="job" aria-labelledby="job-title">
          <header>
            <h3 id="job-title">{experience.role}</h3>
            <p><strong>{experience.place}</strong><span>{experience.period}</span></p>
          </header>
          <p className="job-line">{experience.line}</p>
          <dl>
            {experience.duties.map((duty) => (
              <div key={duty.title}><dt>{duty.title}</dt><dd>{duty.text}</dd></div>
            ))}
          </dl>
          <p className="job-note">Tools: {experience.tools}. {experience.note}</p>
        </article>
        <div className="experience-study">
          <Steps title="Education" kind="education" items={education} />
          <Steps title="Training" kind="training" items={training} />
        </div>
      </div>
    </section>
  );
}
