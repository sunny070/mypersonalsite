import React, { useEffect, useRef } from 'react';
import { ArrowUpRightIcon, CheckIcon, CloseIcon, GitHubIcon } from '../icons/Icons';
import ProjectPreview from './ProjectPreview';

export default function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previouslyFocused = document.activeElement;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="project-modal surface-card">
        <div className="project-modal-header">
          <div>
            <span className="project-category-badge">{project.categoryLabel}</span>
            <h3 id="project-modal-title" className="project-modal-title">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close case study"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="project-modal-body">
          <ProjectPreview project={project} />

          <div className="modal-section">
            <h4>Overview</h4>
            <p>{project.shortDescription}</p>
          </div>

          <div className="modal-section">
            <h4>Role &amp; Contribution</h4>
            <p>{project.contribution}</p>
          </div>

          <div className="modal-section">
            <h4>Key Capabilities &amp; Features</h4>
            <ul className="modal-features-list">
              {project.features.map((feature, index) => (
                <li key={index}>
                  <CheckIcon size={15} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h4>Technology &amp; Platform</h4>
            <div className="project-stack-list">
              {project.stack.map((tech) => (
                <span key={tech} className="stack-chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="project-modal-footer">
          <button type="button" className="btn btn--secondary btn--sm" onClick={onClose}>
            Close
          </button>

          <div className="modal-footer-links">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--sm"
              >
                <GitHubIcon size={15} />
                <span>Repository</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--sm"
              >
                <span>Open Live Site</span>
                <ArrowUpRightIcon size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
