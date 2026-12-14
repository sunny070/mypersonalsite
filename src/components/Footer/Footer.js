import React from 'react';
import { PROFILE } from '../../data/portfolioData';
import { ChevronUpIcon, GitHubIcon, LinkedInIcon, MailIcon } from '../icons/Icons';
import './Footer.css';

const QUICK_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer({ showBackToTop }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnchorClick = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="brand-monogram" aria-hidden="true">
              {PROFILE.initials}
            </span>
            <div>
              <p className="footer-name">{PROFILE.name}</p>
              <p className="footer-tagline">
                Software Engineer · Full Stack Developer · Laravel &amp; Vue.js Specialist
              </p>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {QUICK_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleAnchorClick(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="footer-bottom">
            <p className="footer-copy">
              &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React.
            </p>

            <div className="footer-actions">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="GitHub"
              >
                <GitHubIcon size={17} />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="LinkedIn"
              >
                <LinkedInIcon size={17} />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="icon-btn"
                aria-label={`Email ${PROFILE.email}`}
              >
                <MailIcon size={17} />
              </a>
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={scrollToTop}
              >
                <ChevronUpIcon size={15} />
                <span>Top</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`floating-top-btn ${showBackToTop ? 'is-visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
      >
        <ChevronUpIcon size={18} />
      </button>
    </>
  );
}
