import React, { useRef } from 'react';
import { ABOUT } from '../../data/portfolioData';
import { handleSpotlightMove, useReveal } from '../../hooks/usePortfolioHooks';
import './About.css';

export default function About() {
  const sectionRef = useRef(null);
  const isVisible = useReveal(sectionRef);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`section section--bordered reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{ABOUT.eyebrow}</span>
          <h2 className="section-title">{ABOUT.title}</h2>
        </div>

        <div className="about-grid">
          <div className="about-narrative">
            {ABOUT.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="about-paragraph">
                {paragraph}
              </p>
            ))}

            <div className="about-callout surface-card">
              <div className="about-callout-col">
                <span className="callout-label">Current Role</span>
                <p className="callout-value">Software Engineer · MSeGS</p>
                <span className="callout-sub">01 June 2022 – Present</span>
              </div>
              <div className="about-callout-col">
                <span className="callout-label">Academic Track</span>
                <p className="callout-value">B.Tech CSE · NIT Mizoram</p>
                <span className="callout-sub">MBA · SMU (Currently Pursuing)</span>
              </div>
            </div>
          </div>

          <div className="about-pillars">
            {ABOUT.pillars.map((pillar, index) => (
              <article
                key={pillar.id}
                className="pillar-card surface-card surface-card--interactive"
                onMouseMove={handleSpotlightMove}
              >
                <span className="pillar-index" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3 className="pillar-title">{pillar.label}</h3>
                <p className="pillar-summary">{pillar.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
