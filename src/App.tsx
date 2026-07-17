import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { ProgressBar } from './components/ProgressBar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <ProgressBar />
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <main className="mx-auto flex max-w-content flex-col gap-[88px] px-8 pb-20">
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
