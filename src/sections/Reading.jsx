import { useState } from 'react';
import { beyond } from '../content/site.js';
import { books, shelf } from '../content/books.js';
import './Reading.css';

export function Reading() {
  const [active, setActive] = useState(0);
  return (
    <section className="section reading" id="reading" aria-labelledby="reading-title">
      <span id="beyond" className="alias" />
      <div className="reading-text">
        <h2 id="reading-title" className="section-title">{beyond.title}</h2>
        <div>
          <p className="reading-lead">{beyond.lead}</p>
          <p>{beyond.text}</p>
        </div>
      </div>
      <div className="reading-book">
        {/* All the books lie on top of each other, so choosing one never moves the page. */}
        <div className="spreads" aria-live="polite">
          {books.map((book, i) => (
            <div key={book.id} className={`spread ${i === active ? 'is-open' : ''}`}>
              <div className="page">
                <p className="page-label">{book.label}</p>
                <div>
                  {book.original && <p className="page-original" lang="mr">{book.original}</p>}
                  <h3>{book.title}</h3>
                  <p>{book.author}</p>
                </div>
              </div>
              <div className="page"><p className="page-note">{book.note}</p></div>
            </div>
          ))}
        </div>
        <ul className="pile" aria-label="Choose a book">
          {books.map((b, i) => (
            <li key={b.id}>
              <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{b.title}</button>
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
