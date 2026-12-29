import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, MapPin } from 'lucide-react';
import { contact, site } from '../content/site.js';
import { ButtonLink } from '../components/ButtonLink.jsx';
import './Contact.css';

export function Contact() {
  const [status, setStatus] = useState(''); // '', 'copied' or 'failed'
  const timer = useRef(0);
  const address = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus('copied');
    } catch {
      getSelection().selectAllChildren(address.current); // ready for the visitor to copy
      setStatus('failed');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(''), 4000);
  };

  return (
    <footer className="section contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="section-title">{contact.title}</h2>
      <p className="contact-text">{contact.text}</p>
      {/* The email sits in a label box, like the objects in the drawing. Copying changes the label. */}
      <div className={`contact-box ${status && `is-${status}`}`}>
        <p className="contact-tag" role="status">
          {status === 'copied' && <><Check size={18} aria-hidden="true" />Email copied</>}
          {status === 'failed' && 'Selected. Copy it from here'}
          {!status && <span aria-hidden="true">Email</span>}
        </p>
        <a ref={address} href={`mailto:${site.email}`}>{site.email}</a>
        <button type="button" className="btn btn-solid" onClick={copy}>
          {status === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}Copy email
        </button>
      </div>
      <ul className="contact-links">
        <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn<ArrowUpRight size={22} aria-hidden="true" /></a></li>
        <li><a href={site.github} target="_blank" rel="noreferrer">GitHub<ArrowUpRight size={22} aria-hidden="true" /></a></li>
        <li><ButtonLink href={site.resume.href} download={site.resume.name}>Download resume</ButtonLink></li>
        <li className="contact-place"><MapPin size={20} aria-hidden="true" />{site.location}</li>
      </ul>
      <div className="contact-foot"><span>{site.name}</span><a href="#top">Back to top<ArrowUp size={18} aria-hidden="true" /></a></div>
    </footer>
  );
}
