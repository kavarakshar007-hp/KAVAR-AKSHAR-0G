import { useState, useEffect } from 'react';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Leadership } from './components/Leadership';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { Timeline } from './components/Timeline';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sections = ['hero', 'about', 'leadership', 'skills', 'education', 'projects', 'timeline', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Activated when section is in viewport focus zone
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-brand-black text-brand-white selection:bg-white/20 selection:text-white">
      {/* Premium film grain / noise layer */}
      <div className="noise-overlay" />

      {/* Trailing Cursor Follower */}
      <CursorGlow />

      {/* Sticky Blurred Glass Navigation Bar */}
      <Navbar activeSection={activeSection} />

      {/* Sequential Portfolio Chapters */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Leadership />
        <Skills />
        <Education />
        <Projects />
        <Timeline />
        <Contact />
      </main>

      {/* Ground Footer */}
      <Footer />
    </div>
  );
}

