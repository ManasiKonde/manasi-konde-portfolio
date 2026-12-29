import { useEffect } from 'react';

/** Opens the page at the section named in the address, such as /#projects. The browser looks for it before React has drawn it. */
export function useOpenAtHash() {
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    // On a reload the browser puts the visitor back where they were.
    if (!target || performance.getEntriesByType('navigation')[0]?.type !== 'navigate') return;
    const open = () => target.scrollIntoView({ behavior: 'instant' });
    open();
    // Text can change size when the fonts arrive. Correct once, unless the visitor has moved on.
    const { scrollY } = window;
    document.fonts.ready.then(() => Math.abs(window.scrollY - scrollY) < 2 && open());
  }, []);
}
