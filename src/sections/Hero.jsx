import { hero } from '../content/site.js';
import { ButtonLink } from '../components/ButtonLink.jsx';
import { StillLife } from '../illustrations/index.js';
import './Hero.css';

// Boxes are [left, top, width, height] in % of the drawing.
const labels = [
  { id: 'photographers-hub', text: 'Photographers Hub', box: [37.38, 48.37, 32.30, 43.82] },
  { id: 'retinopathy', text: 'Diabetic Retinopathy', box: [67.03, 16.94, 27.77, 55.31] },
  { id: 'bibliothek', text: 'Bibliothek', box: [68.54, 72.25, 30.03, 18.74], below: true },
];

export function Hero() {
  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="hero-text">
        <h1>{hero.headline.map((line) => <span key={line}>{line} </span>)}</h1>
        <p>{hero.intro}</p>
        <div className="btn-row">
          <ButtonLink href="#projects" kind="main">See my projects</ButtonLink>
          <ButtonLink href="#contact">Get in touch</ButtonLink>
        </div>
      </div>
      <div className="hero-art">
        <StillLife />
        {labels.map(({ id, text, box, below }, i) => (
          <a key={id} href={`#${id}`} className={`hero-box ${below ? 'below' : ''}`} style={{ left: `${box[0]}%`, top: `${box[1]}%`, width: `${box[2]}%`, height: `${box[3]}%`, '--c': `var(--${id})`, '--i': i }}>
            <span>{text}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
