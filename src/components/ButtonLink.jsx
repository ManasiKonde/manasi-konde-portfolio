import { ArrowUpRight } from 'lucide-react';

/** A link that looks like a button. Links to other sites open in a new tab and show an arrow. */
export function ButtonLink({ href, kind = '', children }) {
  const external = href.startsWith('http');
  return (
    <a className={`btn ${kind && `btn-${kind}`}`} href={href} {...(external && { target: '_blank', rel: 'noreferrer' })}>
      {children}
      {external && <ArrowUpRight size={18} aria-hidden="true" />}
    </a>
  );
}
