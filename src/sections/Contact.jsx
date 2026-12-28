import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { contact, site } from '../content/site.js';
import './Contact.css';

export function Contact() {
  const [status, setStatus] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus('Copied');
    } catch {
      setStatus('Select the address to copy it');
    }
    setTimeout(() => setStatus(''), 2500);
  };
  return (
    <footer className="section contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="section-title">{contact.title}</h2>
      <div className="contact-body">
        <p>{contact.text}</p>
        <div>
          <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
          <div className="contact-links">
            <button type="button" className="text-link" onClick={copy}>
              {status === 'Copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
              <span aria-live="polite">{status || 'Copy email'}</span>
            </button>
            <a className="text-link" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={18} aria-hidden="true" /></a>
            <a className="text-link" href={site.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <div className="contact-foot"><span>{site.name}, {site.location}</span><a href="#top">Back to top</a></div>
    </footer>
  );
}
