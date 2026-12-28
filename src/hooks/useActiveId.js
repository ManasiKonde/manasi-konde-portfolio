import { useEffect, useState } from 'react';

/** Returns the id of the element currently crossing the middle of the screen. */
export function useActiveId(ids, initial = null) {
  const [active, setActive] = useState(initial);
  const key = ids.join();
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    );
    key.split(',').forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [key]);
  return active;
}
