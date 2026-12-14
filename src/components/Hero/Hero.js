import React, { useState } from 'react';
import { PROFILE } from '../../data/portfolioData';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MapPinIcon,
} from '../icons/Icons';
import DeveloperScene3D from './DeveloperScene3D';
import './Hero.css';

export default function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollToSection = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content page-fade-enter">
          <div className="hero-status-row">
            <span className="concept-pill">{PROFILE.conceptBadge}</span>
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{PROFILE.availabilityText}</span>
            </span>
          </div>

          <p className="hero-identity">
            <span className="hero-name">{PROFILE.name}</span>
            <span className="hero-divider" aria-hidden="true">
              /
            </span>
            <span className="hero-role">{PROFILE.title}</span>
          </p>

          <h1 className="hero-headline">
            Building Digital Experiences{' '}
            <span className="hero-headline-accent">That Make an Impact.</span>
          </h1>

          <p className="hero-intro">{PROFILE.heroIntro}</p>

          <div className="hero-cta-row">
            <a
              href="#projects"
              className="btn btn--primary"
              onClick={(e) => scrollToSection(e, 'projects')}
            >
              <span>Explore My Work</span>
              <ArrowRightIcon size={16} />
            </a>

            <a
              href="#contact"
              className="btn btn--secondary"
              onClick={(e) => scrollToSection(e, 'contact')}
            >
              <span>Let&apos;s Connect</span>
            </a>

            <a
              href={PROFILE.resumePdf}
              download="Sunny_Kumar_Resume.pdf"
              className="btn btn--ghost"
            >
              <DownloadIcon size={15} />
              <span>Resume</span>
            </a>
          </div>

          <div className="hero-meta-bar">
            <div className="hero-socials">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-chip"
                aria-label="Sunny Kumar on GitHub"
              >
                <GitHubIcon size={16} />
                <span>GitHub</span>
                <ArrowUpRightIcon size={13} />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-chip"
                aria-label="Sunny Kumar on LinkedIn"
              >
                <LinkedInIcon size={16} />
                <span>LinkedIn</span>
                <ArrowUpRightIcon size={13} />
              </a>
            </div>

            <button
              type="button"
              className="email-copy-chip"
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${PROFILE.email}`}
            >
              <span>{PROFILE.email}</span>
              {copiedEmail ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
              <span className="sr-only-live" aria-live="polite">
                {copiedEmail ? 'Email copied to clipboard' : ''}
              </span>
            </button>

            <span className="location-pill">
              <MapPinIcon size={13} />
              <span>{PROFILE.location}</span>
            </span>
          </div>
        </div>

        <aside className="hero-visual-col page-fade-enter" aria-label="3D Developer Avatar Stage">
          <DeveloperScene3D />
        </aside>
      </div>
    </section>
  );
}
