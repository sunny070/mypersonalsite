import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import './styles/tokens.css';
import './styles/global.css';
import { useActiveSection, useScrollProgress, useTheme } from './hooks/usePortfolioHooks';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import FDE from './components/FDE/FDE';
import Experience from './components/Experience/Experience';
import Education from './components/Education/Education';
import GitHubActivity from './components/GitHubActivity/GitHubActivity';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

const SECTION_IDS = [
  'hero',
  'about',
  'skills',
  'projects',
  'fde',
  'experience',
  'education',
  'github',
  'contact',
];

const ROUTE_TO_SECTION = {
  '/education': 'education',
  '/skills': 'skills',
  '/workexperience': 'experience',
  '/personalproject': 'projects',
  '/fde': 'fde',
};

function PortfolioShell() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { progress, isScrolled, showBackToTop } = useScrollProgress();
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const mappedSection = ROUTE_TO_SECTION[location.pathname];
    if (mappedSection) {
      const target = document.getElementById(mappedSection);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="ambient-backdrop" aria-hidden="true" />
      <div className="ambient-glow" aria-hidden="true" />

      <Navbar
        activeSection={activeSection}
        isScrolled={isScrolled}
        progress={progress}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <FDE />
        <Experience />
        <Education />
        <GitHubActivity />
        <Contact />
      </main>

      <Footer showBackToTop={showBackToTop} />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PortfolioShell />} />
        <Route path="/mypersonalproject" element={<PortfolioShell />} />
        <Route path="/mypersonalsite" element={<PortfolioShell />} />
        <Route path="/education" element={<PortfolioShell />} />
        <Route path="/skills" element={<PortfolioShell />} />
        <Route path="/workexperience" element={<PortfolioShell />} />
        <Route path="/personalproject" element={<PortfolioShell />} />
        <Route path="/fde" element={<PortfolioShell />} />
        <Route path="*" element={<PortfolioShell />} />
      </Routes>
    </Router>
  );
}
