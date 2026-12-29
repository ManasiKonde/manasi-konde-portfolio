import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import './ScreenTour.css';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Real app screens in a row that can be swiped, scrolled, or chosen by name. */
export function ScreenTour({ title, parts }) {
  const track = useRef(null);
  const target = useRef(null); // the screen a button is scrolling to
  const [active, setActive] = useState(0);
  const last = parts.length - 1;

  // Where the row has to be scrolled to for screen i to sit at its start.
  const offset = (i) => track.current.children[i].offsetLeft - track.current.children[0].offsetLeft;

  const go = (i) => {
    target.current = i;
    setActive(i);
    track.current.scrollTo({ left: offset(i), behavior: calm() ? 'auto' : 'smooth' });
  };

  // Follow a swipe. While a button is scrolling the row, ignore the screens it passes.
  const onScroll = () => {
    const { scrollLeft } = track.current;
    if (target.current !== null) {
      if (Math.abs(scrollLeft - offset(target.current)) < 4) target.current = null;
      return;
    }
    const distances = parts.map((_, i) => Math.abs(scrollLeft - offset(i)));
    setActive(distances.indexOf(Math.min(...distances)));
  };
  const release = () => { target.current = null; };

  // Keep the chosen screen in place when the window changes size.
  const current = useRef(0);
  useEffect(() => { current.current = active; }, [active]);
  useEffect(() => {
    const observer = new ResizeObserver(() => track.current?.scrollTo({ left: offset(current.current), behavior: 'auto' }));
    observer.observe(track.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="tour">
      <ul className="tour-names" aria-label={`Screens of ${title}`}>
        {parts.map((part, i) => (
          <li key={part.label}><button type="button" aria-pressed={i === active} onClick={() => go(i)}>{part.label}</button></li>
        ))}
      </ul>
      <div className="tour-track" ref={track} tabIndex={0} role="group" aria-label={`${title} screens, scroll sideways`} onScroll={onScroll} onPointerDown={release} onWheel={release} onKeyDown={release}>
        {parts.map(({ label, shot }, i) => (
          // Pointer shortcut only: the named buttons above are the accessible control.
          <div key={label} className={`tour-screen ${i === active ? 'is-active' : ''}`} onClick={() => i !== active && go(i)}>
            <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" draggable="false" />
          </div>
        ))}
      </div>
      <div className="tour-foot">
        {/* Every text shares one cell, so the page never moves when the screen changes. */}
        <div className="tour-texts" aria-live="polite">
          {parts.map((part, i) => (
            <p key={part.label} className={i === active ? 'is-active' : ''}><strong>{part.label}.</strong> {part.text}</p>
          ))}
        </div>
        <div className="tour-arrows">
          <button type="button" aria-label="Previous screen" aria-disabled={active === 0} onClick={() => active > 0 && go(active - 1)}><ArrowLeft size={20} aria-hidden="true" /></button>
          <span>{active + 1} of {parts.length}</span>
          <button type="button" aria-label="Next screen" aria-disabled={active === last} onClick={() => active < last && go(active + 1)}><ArrowRight size={20} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  );
}
