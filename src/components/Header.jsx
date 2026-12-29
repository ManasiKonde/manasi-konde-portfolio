import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { nav, site } from '../content/site.js';
import { useActiveId } from '../hooks/useActiveId.js';
import './Header.css';

const ids = ['top', ...nav.map((item) => item.id)];

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveId(ids);
  const toggle = useRef(null);
  const here = nav.find((item) => item.id === active)?.label;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`header ${open ? 'is-open' : ''}`} onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <a className="header-name" href="#top" onClick={() => setOpen(false)}>{site.name}</a>
      {here && !open && <span className="header-here" aria-hidden="true">{here}</span>}
      <button ref={toggle} className="header-toggle" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="site-nav" aria-label="Main">
        <ul>
          {nav.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} aria-current={active === item.id ? 'true' : undefined} onClick={() => setOpen(false)}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
