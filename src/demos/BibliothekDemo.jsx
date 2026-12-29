import { ChevronLeft, MessageCircle } from 'lucide-react';
import { Phone, Stage } from '../stageshow/index.js';
import './BibliothekDemo.css';

// A search that finds two copies of one book, told apart by their condition.
// Layout, wording and colours follow the app's home and book screens. The listings are samples.
const BOOKS = [
  { id: 'five', title: 'Five Survive', condition: 'Like New', price: 180, cover: '#b8402f', ground: '#ead2c6' },
  { id: 'used', title: 'Mrutyunjay', condition: 'Used', price: 120, cover: '#5b6b3a', ground: '#dcdcc4' },
  { id: 'good', title: 'Mrutyunjay', condition: 'Good', price: 240, cover: '#123f6d', ground: '#cfdbe3' },
  { id: 'yugandhar', title: 'Yugandhar', condition: 'Good', price: 260, cover: '#7a3b2e', ground: '#e6d6c3' },
];
const FILTERS = ['All', 'Good', 'Like New'];
const PITCH = 300;
const START = { query: '', focus: false, filter: 'All', open: false };
const REST = { wide: { x: 480, y: 470 }, compact: { x: 290, y: 500 } };

const matches = (book, { query, filter }) =>
  book.title.toLowerCase().includes(query.toLowerCase()) && (filter === 'All' || book.condition === filter);

const script = async (a) => {
  await a.wait(900);
  await a.click('search');
  a.put({ focus: true });
  await a.wait(250);
  await a.type('query', 'Mrutyunjay', { interval: 85 });
  await a.wait(900);
  await a.click('filter-Good');
  a.put({ filter: 'Good', focus: false });
  await a.wait(1300);
  await a.click('first');
  a.put({ open: true });
  await a.wait(1000);
  await a.move(REST[a.layout]);
  await a.wait(2400);
  // The list goes back to the start while the listing covers it.
  await a.snap({ query: '', filter: 'All' });
  await a.click('back');
  a.put({ open: false });
  await a.wait(700);
  await a.move(REST[a.layout]);
  await a.wait(500);
};

function Cover({ book, className }) {
  return (
    <span className={className} style={{ background: book.ground }}>
      <span className="bb-book" style={{ background: book.cover }}>{book.title}</span>
    </span>
  );
}

export default function BibliothekDemo({ playing }) {
  return (
    <Stage
      className="bb"
      width={560}
      height={620}
      compact={{ below: 460, width: 350, height: 560 }}
      initial={START}
      poster={{ query: 'Mrutyunjay', focus: false, filter: 'Good', open: true }}
      script={playing ? script : undefined}
      cursor={{ at: REST, style: 'touch' }}
    >
      {(s, rect, layout) => {
        const shown = BOOKS.filter((book) => matches(book, s));
        const pick = BOOKS[2];
        return (
          <Phone width={layout === 'compact' ? 318 : 376} className="bb-phone">
            <div className="bb-home" data-back={s.open || undefined}>
              <div className="bb-name">Bibliothek</div>
              <div className="bb-tagline">Where the stories travel.</div>
              <MessageCircle className="bb-messages" size={28} />
              <div className="bb-search" data-target="search" data-focus={s.focus || undefined}>
                {s.query || !s.focus ? <span data-empty={!s.query || undefined}>{s.query || 'Search by title…'}</span> : null}
                {s.focus && <i className="bb-caret" />}
              </div>
              <div className="bb-filters">
                {FILTERS.map((filter) => <span key={filter} data-target={`filter-${filter}`} data-on={s.filter === filter || undefined}>{filter}</span>)}
                <span>Sort</span>
              </div>
              <span className="bb-first" data-target="first" />
              {BOOKS.map((book, i) => {
                const at = shown.indexOf(book);
                return (
                  <div key={book.id} className="bb-card" data-hidden={at < 0 || undefined} style={{ transform: `translateY(${(at < 0 ? Math.min(i, 1) : at) * PITCH}px)` }}>
                    <Cover book={book} className="bb-cover" />
                    <div className="bb-title">{book.title}</div>
                    <div className="bb-meta"><span className="bb-chip" data-kind={book.condition}>{book.condition}</span><b>₹ {book.price}</b></div>
                  </div>
                );
              })}
            </div>

            <div className="bb-detail" data-open={s.open || undefined}>
              <span className="bb-back" data-target="back"><ChevronLeft size={28} /></span>
              <Cover book={pick} className="bb-gallery" />
              <div className="bb-detail-title">{pick.title}</div>
              <div className="bb-price"><b>₹ {pick.price}</b><span>{pick.condition}</span></div>
              <div className="bb-seller"><small>Sold by</small><b>Sample seller</b><span>Pune</span></div>
              <div className="bb-label">Condition notes</div>
              <div className="bb-flags"><span>Dog-eared Pages</span><span>Highlights</span></div>
              <div className="bb-buy">Buy Now</div>
            </div>
          </Phone>
        );
      }}
    </Stage>
  );
}
