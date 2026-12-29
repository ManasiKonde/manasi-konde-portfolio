import { Header } from './components/Header.jsx';
import { Hero } from './sections/Hero.jsx';
import { About } from './sections/About.jsx';
import { Experience } from './sections/Experience.jsx';
import { Projects } from './sections/Projects.jsx';
import { Skills } from './sections/Skills.jsx';
import { Reading } from './sections/Reading.jsx';
import { Contact } from './sections/Contact.jsx';
import { useOpenAtHash } from './hooks/useOpenAtHash.js';

export default function App() {
  useOpenAtHash();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Reading />
      </main>
      <Contact />
    </>
  );
}
