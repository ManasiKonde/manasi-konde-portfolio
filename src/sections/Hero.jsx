import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { hero, site } from '../content/site.js';
import { StillLife } from '../illustrations/index.js';
import './Hero.css';

// Boxes are [left, top, width, height] in % of the drawing.
const labels = [
  { href: '#photographers-hub', text: 'Photographers Hub', box: [37.38, 48.37, 32.30, 43.82] },
  { href: '#retinopathy', text: 'Diabetic Retinopathy', box: [67.03, 16.94, 27.77, 55.31] },
  { href: '#bibliothek', text: 'Bibliothek', box: [68.54, 72.25, 30.03, 18.74], below: true },
];

export function Hero() {
  return (
    <section className="hero grain" id="top" aria-label="Introduction">
      <div className="hero-text">
        <h1>{hero.headline.map((line) => <span key={line}>{line} </span>)}</h1>
        <div className="hero-body">
          <p>{hero.intro}</p>
          <div className="hero-links">
            <a className="text-link" href="#work">See the work <ArrowDown size={18} aria-hidden="true" /></a>
            <a className="text-link" href={site.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={18} aria-hidden="true" /></a>
            <a className="text-link" href="#contact">Contact</a>
          </div>
        </div>
      </div>
      <div className="hero-art">
        <StillLife />
        {labels.map(({ href, text, box, below }, i) => (
          <a key={href} href={href} className="anno hero-anno" style={{ left: `${box[0]}%`, top: `${box[1]}%`, width: `${box[2]}%`, height: `${box[3]}%`, '--i': i }}>
            <span className={`anno-tag ${below ? 'below' : ''}`}>{text}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
