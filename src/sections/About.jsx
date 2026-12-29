import { about } from '../content/site.js';
import { parseMarks } from '../components/parseMarks.js';
import './About.css';

const colors = Object.fromEntries(about.notes.map((note) => [note.id, note.color]));

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div>
        <h2 id="about-title" className="section-title">About</h2>
        <p className="about-text">
          {parseMarks(about.statement).map((part) => (part.key
            ? <mark key={part.key} style={{ '--c': colors[part.key] }}>{part.text}</mark>
            : part.text))}
        </p>
      </div>
      <ul className="about-notes">
        {about.notes.map((note) => (
          <li key={note.id} style={{ '--c': note.color }}>
            <h3>{note.title}</h3>
            <p>{note.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
