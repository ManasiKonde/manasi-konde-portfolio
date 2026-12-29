import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { contact, site } from '../content/site.js';
import { ButtonLink } from '../components/ButtonLink.jsx';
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
      <p className="contact-text">{contact.text}</p>
      <div className="btn-row">
        <ButtonLink href={`mailto:${site.email}`} kind="solid">{site.email}</ButtonLink>
        <button type="button" className="btn contact-copy" onClick={copy}>
          {status === 'Copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
          <span aria-live="polite">{status || 'Copy email'}</span>
        </button>
        <ButtonLink href={site.linkedin}>LinkedIn</ButtonLink>
        <ButtonLink href={site.github}>GitHub</ButtonLink>
      </div>
      <div className="contact-foot"><span>{site.name}, {site.location}</span><a href="#top">Back to top</a></div>
    </footer>
  );
}
