import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import './ProductDemo.css';

const demos = {
  bibliothek: {
    Demo: lazy(() => import('../demos/BibliothekDemo.jsx')),
    label: 'Animated recreation of Bibliothek: a search for Mrutyunjay finds two copies, the Good filter leaves one, and its listing opens with photos, price, seller and condition notes.',
  },
  'photographers-hub': {
    Demo: lazy(() => import('../demos/PhotographersHubDemo.jsx')),
    label: 'Animated recreation of Photographers Hub: a client opens a photographer’s profile, picks 16 July in the date picker, checks the date, and is told they will hear back once it is confirmed.',
  },
};

/** Loads an animated demo only when it is close to the screen. Its space is reserved from the start. */
export function ProductDemo({ name }) {
  const { Demo, label } = demos[name];
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: '600px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="demo" ref={ref}>
      <div className="demo-stage" role="img" aria-label={label}>
        {near && <Suspense fallback={null}><Demo playing={playing} /></Suspense>}
      </div>
      <button type="button" className="demo-toggle" onClick={() => setPlaying(!playing)}>
        {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        <span className="sr-only">{playing ? 'Stop the animation' : 'Play the animation'}</span>
      </button>
    </div>
  );
}
