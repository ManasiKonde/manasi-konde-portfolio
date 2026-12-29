import { hero, site } from '../content/site.js';
import { ButtonLink } from '../components/ButtonLink.jsx';
import { StillLife } from '../illustrations/index.js';
import './Hero.css';

const TABLE = 78.6; // where the table starts, in % from the top
// Boxes are [left, top, width, height] in % of the drawing.
const labels = [
  { id: 'photographers-hub', text: 'Photographers Hub', box: [32.4, 51.6, 27.2, 38.6] },
  { id: 'retinopathy', text: 'Diabetic Retinopathy', box: [70.8, 16.94, 27.77, 55.31] },
  { id: 'bibliothek', text: 'Bibliothek', box: [59.5, 38.6, 17.1, 51.2] },
];

export function Hero() {
  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="hero-text">
        <h1>{hero.headline.map((line) => <span key={line}>{line} </span>)}</h1>
        <p>{hero.intro}</p>
        <div className="btn-row">
          <ButtonLink href="#projects" kind="main">Explore projects</ButtonLink>
          <ButtonLink href={site.resume.href} download={site.resume.name}>Download resume</ButtonLink>
          <ButtonLink href="#contact">Get in touch</ButtonLink>
        </div>
      </div>
      <div className="hero-art">
        <StillLife />
        <div className="hero-phone"><img src="/assets/images/projects/bibliothek-browse.webp" alt="" width="612" height="1230" fetchPriority="high" /></div>
        {labels.map(({ id, text, box }, i) => (
          <a key={id} href={`#${id}`} className="hero-box" style={{ left: `${box[0]}%`, top: `${box[1]}%`, width: `${box[2]}%`, height: `${box[3]}%`, '--c': `var(--${id})`, '--i': i, '--table': `${((TABLE - box[1]) / box[3]) * 100}%` }}>
            <span>{text}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
