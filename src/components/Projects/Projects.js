import React, { useRef, useState } from 'react';
import { PROJECTS } from '../../data/portfolioData';
import { handleSpotlightMove, useReveal } from '../../hooks/usePortfolioHooks';
import { ArrowRightIcon, ArrowUpRightIcon, GitHubIcon } from '../icons/Icons';
import ProjectModal from './ProjectModal';
import ProjectPreview from './ProjectPreview';
import './Projects.css';

const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'government', label: 'Government & Enterprise' },
  { id: 'mobile-ml', label: 'Mobile & ML' },
];

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const sectionRef = useRef(null);
  const isVisible = useReveal(sectionRef);

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`section section--bordered reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="projects-header-row">
          <div className="section-header projects-header-copy">
            <span className="section-eyebrow">Featured Projects</span>
            <h2 className="section-title">
              Real-world production systems &amp; applied software engineering.
            </h2>
            <p className="section-subtitle">
              Citizen-facing e-governance portals, operational platforms, mobile software, and
              machine learning experiments presented as concise case studies.
            </p>
          </div>

          <div className="projects-filter" role="tablist" aria-label="Filter projects by domain">
            {PROJECT_FILTERS.map((item) => {
              const count =
                item.id === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === item.id).length;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === item.id}
                  className={`filter-pill ${filter === item.id ? 'is-active' : ''}`}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="case-studies-list">
          {filteredProjects.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={project.id}
                className={`case-study-card surface-card surface-card--interactive ${
                  isReversed ? 'is-reversed' : ''
                }`}
                onMouseMove={handleSpotlightMove}
              >
                <div className="case-study-visual">
                  <ProjectPreview project={project} />
                </div>

                <div className="case-study-content">
                  <div className="case-study-meta">
                    <span className="project-category-badge">{project.categoryLabel}</span>
                    <span className="project-status-badge">{project.status}</span>
                  </div>

                  <h3 className="case-study-title">{project.title}</h3>
                  <p className="case-study-desc">{project.shortDescription}</p>

                  <div className="case-study-contribution">
                    <span className="contribution-label">Contribution</span>
                    <p>{project.contribution}</p>
                  </div>

                  <ul className="case-study-features">
                    {project.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>

                  <div className="project-stack-list">
                    {project.stack.map((tech) => (
                      <span key={tech} className="stack-chip">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="case-study-actions">
                    <button
                      type="button"
                      className="btn btn--secondary btn--sm"
                      onClick={() => setSelectedProject(project)}
                    >
                      <span>Case Study Details</span>
                      <ArrowRightIcon size={14} />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--primary btn--sm"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRightIcon size={14} />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--ghost btn--sm"
                      >
                        <GitHubIcon size={15} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
