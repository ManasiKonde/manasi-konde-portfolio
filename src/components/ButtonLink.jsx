import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';

/** A link that looks like a button. Links to other sites open in a new tab and show an arrow.
 *  `download` is the name the saved file gets. */
export function ButtonLink({ href, kind = '', download, children }) {
  const external = href.startsWith('http');
  return (
    <a className={`btn ${kind && `btn-${kind}`}`} href={href} download={download} {...(external && { target: '_blank', rel: 'noreferrer' })}>
      {children}
      {download && <ArrowDownToLine size={18} aria-hidden="true" />}
      {external && <ArrowUpRight size={18} aria-hidden="true" />}
    </a>
  );
}
