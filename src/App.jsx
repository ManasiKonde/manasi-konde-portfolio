import { Header } from './components/Header.jsx';
import { Hero } from './sections/Hero.jsx';
import { About } from './sections/About.jsx';
import { Journey } from './sections/Journey.jsx';
import { Work } from './sections/Work.jsx';
import { Experience } from './sections/Experience.jsx';
import { Toolkit } from './sections/Toolkit.jsx';
import { Beyond } from './sections/Beyond.jsx';
import { Contact } from './sections/Contact.jsx';

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Journey />
        <Work />
        <Experience />
        <Toolkit />
        <Beyond />
      </main>
      <Contact />
    </>
  );
}
