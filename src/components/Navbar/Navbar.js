import React, { useEffect, useState } from 'react';
import { PROFILE } from '../../data/portfolioData';
import {
  CloseIcon,
  DownloadIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from '../icons/Icons';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'fde', label: 'FDE' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, isScrolled, progress, theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (event, targetId) => {
    event.preventDefault();
    setMobileOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div
        className="reading-progress"
        style={{ transform: `scaleX(${progress / 100})` }}
        aria-hidden="true"
      />
      <div className="container nav-inner">
        <a
          href="#hero"
          className="brand-mark"
          onClick={(e) => handleLinkClick(e, 'hero')}
          aria-label="Sunny Kumar — Back to top"
        >
          <span className="brand-monogram" aria-hidden="true">
            {PROFILE.initials}
          </span>
          <span className="brand-text">
            <span className="brand-name">{PROFILE.name}</span>
            <span className="brand-role">Software Engineer</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleLinkClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <SunIcon size={17} /> : <MoonIcon size={17} />}
          </button>

          <a
            href={PROFILE.resumePdf}
            download="Sunny_Kumar_Resume.pdf"
            className="btn btn--secondary btn--sm nav-resume-btn"
          >
            <DownloadIcon size={15} />
            <span>Resume</span>
          </a>

          <a
            href="#contact"
            className="btn btn--primary btn--sm nav-cta-btn"
            onClick={(e) => handleLinkClick(e, 'contact')}
          >
            Let&apos;s Connect
          </a>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <nav className="mobile-drawer-inner container" aria-label="Mobile navigation">
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  <span>{item.label}</span>
                  <span className="mobile-nav-index" aria-hidden="true">
                    #{item.id}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-drawer-actions">
            <a
              href={PROFILE.resumePdf}
              download="Sunny_Kumar_Resume.pdf"
              className="btn btn--secondary"
              tabIndex={mobileOpen ? 0 : -1}
            >
              <DownloadIcon size={16} />
              <span>Download Resume</span>
            </a>
            <a
              href="#contact"
              className="btn btn--primary"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={(e) => handleLinkClick(e, 'contact')}
            >
              Let&apos;s Connect
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
