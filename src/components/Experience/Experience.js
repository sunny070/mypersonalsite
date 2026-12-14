import React, { useRef } from 'react';
import { EXPERIENCE } from '../../data/portfolioData';
import { useReveal } from '../../hooks/usePortfolioHooks';
import { BriefcaseIcon, CalendarIcon, MapPinIcon } from '../icons/Icons';
import './Experience.css';

export default function Experience() {
  const sectionRef = useRef(null);
  const isVisible = useReveal(sectionRef);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`section section--bordered reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Experience</span>
          <h2 className="section-title">Production engineering across e-governance platforms.</h2>
          <p className="section-subtitle">
            Building, integrating, and maintaining real-world citizen portals and enterprise systems
            since June 2022.
          </p>
        </div>

        <div className="timeline">
          {EXPERIENCE.map((item) => (
            <article
              key={item.id}
              className={`timeline-item ${item.current ? 'is-current' : ''}`}
            >
              <div className="timeline-marker" aria-hidden="true">
                <span className={`marker-node ${item.current ? 'is-live' : ''}`} />
                <span className="marker-line" />
              </div>

              <div className="timeline-card surface-card">
                <div className="timeline-top">
                  <div className="timeline-title-wrap">
                    <span className="timeline-type">
                      <BriefcaseIcon size={14} />
                      <span>{item.type}</span>
                    </span>
                    <h3 className="timeline-role">{item.role}</h3>
                    <p className="timeline-org">{item.organization}</p>
                  </div>

                  <div className="timeline-meta">
                    <span className="meta-chip">
                      <CalendarIcon size={13} />
                      <span>{item.duration}</span>
                    </span>
                    <span className="meta-chip">
                      <MapPinIcon size={13} />
                      <span>{item.location}</span>
                    </span>
                  </div>
                </div>

                <p className="timeline-summary">{item.summary}</p>

                <ul className="timeline-highlights">
                  {item.highlights.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>

                <div className="timeline-stack">
                  {item.stack.map((tech) => (
                    <span key={tech} className="stack-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
