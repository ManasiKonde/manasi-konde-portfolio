import { useState } from 'react';
import { about } from '../content/site.js';
import { parseMarks } from '../components/parseMarks.js';
import './About.css';

export function About() {
  const [lit, setLit] = useState(null);
  const on = (id) => ({ onPointerEnter: () => setLit(id), onPointerLeave: () => setLit(null) });
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <h2 id="about-title" className="sr-only">About</h2>
      <p className="about-text">
        {parseMarks(about.statement).map((part) => (part.key
          ? <mark key={part.key} className={lit === part.key ? 'lit' : ''} {...on(part.key)}>{part.text}</mark>
          : part.text))}
      </p>
      <ul className="about-notes">
        {about.notes.map((note) => (
          <li key={note.id} className={lit === note.id ? 'lit' : ''} {...on(note.id)}>{note.text}</li>
        ))}
      </ul>
    </section>
  );
}
