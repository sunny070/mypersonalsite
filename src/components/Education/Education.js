import React, { useRef } from 'react';
import { EDUCATION } from '../../data/portfolioData';
import { handleSpotlightMove, useReveal } from '../../hooks/usePortfolioHooks';
import { ArrowUpRightIcon, CalendarIcon, GraduationCapIcon } from '../icons/Icons';
import './Education.css';

export default function Education() {
  const sectionRef = useRef(null);
  const isVisible = useReveal(sectionRef);

  return (
    <section
      id="education"
      ref={sectionRef}
      className={`section section--bordered reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">Academic foundation in computer science &amp; management.</h2>
        </div>

        <div className="education-grid">
          {EDUCATION.map((item) => (
            <article
              key={item.id}
              className="education-card surface-card surface-card--interactive"
              onMouseMove={handleSpotlightMove}
            >
              <div className="education-card-top">
                <span className="education-icon">
                  <GraduationCapIcon size={18} />
                </span>
                <span className={`education-status ${item.current ? 'is-pursuing' : ''}`}>
                  {item.status}
                </span>
              </div>

              <h3 className="education-degree">{item.degree}</h3>
              <p className="education-field">{item.field}</p>

              <div className="education-institution-row">
                {item.institutionUrl ? (
                  <a
                    href={item.institutionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="education-institution-link"
                  >
                    <span>{item.institution}</span>
                    <ArrowUpRightIcon size={14} />
                  </a>
                ) : (
                  <span className="education-institution">{item.institution}</span>
                )}
              </div>

              <p className="education-desc">{item.description}</p>

              <div className="education-footer">
                <span className="education-duration">
                  <CalendarIcon size={13} />
                  <span>{item.duration}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
