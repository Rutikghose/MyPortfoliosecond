// Root application layout for the portfolio.
// Composes all sections and shared UI such as the navbar and footer.

import './App.css';
import { useScrollAnimation } from './utils/useScrollAnimation';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Education } from './sections/Education';
import { Contact } from './sections/Contact';

function App() {
  useScrollAnimation();
  return (
    <div className="app-root">
      <Navbar />
      <main className="app-main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="app-footer">
        <div className="app-footer-inner">
          <p>
            Portfolio of{' '}
            <span className="app-footer-strong">Rutik Ghose</span> — Full-Stack
            Developer (Fresher)
          </p>
          <p>Built with React and Vite.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
