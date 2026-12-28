import { useState } from 'react';
import { beyond } from '../content/site.js';
import { books, shelf } from '../content/books.js';
import './Beyond.css';

export function Beyond() {
  const [active, setActive] = useState(0);
  const book = books[active];
  return (
    <section className="section beyond dark" id="beyond" aria-labelledby="beyond-title">
      <div className="beyond-text">
        <h2 id="beyond-title" className="section-title">{beyond.title}</h2>
        <div>
          <p className="beyond-lead">{beyond.lead}</p>
          <p>{beyond.text}</p>
        </div>
      </div>
      <div className="beyond-book">
        <div className="spread grain" aria-live="polite">
          <div className="page">
            <div className="page-title">
              <span className="anno-tag">{book.label}</span>
              <h3>{book.title ?? 'Title to come'}</h3>
            </div>
            <p>{book.title ? book.author : 'Placeholder'}</p>
          </div>
          <div className="page">
            <p className="page-note">{book.title ? book.note : 'Manasi’s note on this book will go here.'}</p>
          </div>
        </div>
        <ul className="pile" aria-label="Choose a book">
          {books.map((b, i) => (
            <li key={b.id}>
              <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{b.title ?? b.label}</button>
            </li>
          ))}
        </ul>
      </div>
      <div className="shelf">
        <h3>Also on my shelf</h3>
        <dl>
          {shelf.map((group) => (
            <div key={group.label}><dt>{group.label}</dt><dd>{group.titles.join(', ')}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
