import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import './ScreenTour.css';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Real app screens in a row that can be swiped, scrolled, or chosen by name. */
export function ScreenTour({ title, parts, backdrop }) {
  const track = useRef(null);
  const chosen = useRef(false); // true while the row is where a button, not a swipe, put it
  const [active, setActive] = useState(0);
  const last = parts.length - 1;

  const reach = () => track.current.scrollWidth - track.current.clientWidth;
  const middle = (i) => { const el = track.current.children[i]; return el.offsetLeft + el.offsetWidth / 2; };
  // Where the row has to be scrolled to for screen i to sit in the middle, or as near as it can get.
  const offset = (i) => Math.max(0, Math.min(reach(), middle(i) - track.current.clientWidth / 2));

  const go = (i) => {
    setActive(i);
    chosen.current = true;
    track.current.scrollTo({ left: offset(i), behavior: calm() ? 'auto' : 'smooth' });
  };

  // Follow a swipe, but not the scrolling that a button started.
  const onScroll = () => {
    if (chosen.current) return;
    const { scrollLeft, clientWidth, firstElementChild } = track.current;
    // On a phone, the chosen screen is the one in the middle. When several fit, look under a point
    // that travels across the row as it scrolls, so the first and last can be reached too.
    const wide = clientWidth > firstElementChild.offsetWidth * 2;
    const eye = scrollLeft + clientWidth * (wide ? scrollLeft / (reach() || 1) : 0.5);
    const distances = parts.map((_, i) => Math.abs(eye - middle(i)));
    setActive(distances.indexOf(Math.min(...distances)));
  };
  const release = () => { chosen.current = false; };

  // Keep the chosen screen in place when the window changes size.
  const current = useRef(0);
  useEffect(() => { current.current = active; }, [active]);
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      chosen.current = true;
      track.current?.scrollTo({ left: offset(current.current), behavior: 'auto' });
    });
    observer.observe(track.current);
    return () => observer.disconnect();
  }, []);

  // Fetch every screen a little before the row comes into view. Left alone, the browser waits too long in a sideways row.
  const [near, setNear] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: '1500px' });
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
      <div className="tour-stage">
        {backdrop}
        <div className="tour-track" ref={track} tabIndex={0} role="group" aria-label={`${title} screens, scroll sideways`} onScroll={onScroll} onPointerDown={release} onWheel={release} onKeyDown={release}>
          {parts.map(({ label, shot }, i) => (
            // Pointer shortcut only: the named buttons above are the accessible control.
            <div key={label} className={`tour-screen ${i === active ? 'is-active' : ''}`} onClick={() => i !== active && go(i)}>
              <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading={near ? 'eager' : 'lazy'} decoding="async" draggable="false" />
            </div>
          ))}
        </div>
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
