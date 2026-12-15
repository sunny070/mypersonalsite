import React, { useEffect, useRef, useState } from 'react';
import { FDE_DATA } from '../../data/portfolioData';
import { handleSpotlightMove, useReveal } from '../../hooks/usePortfolioHooks';
import { ArrowRightIcon, CheckIcon, SkillIcon } from '../icons/Icons';
import './FDE.css';

const USE_CASE_FILTERS = [
  { id: 'all', label: 'All Use Cases' },
  { id: 'production', label: 'Production Experience' },
  { id: 'concept', label: 'Concepts & Exploring' },
];

export default function FDE() {
  const sectionRef = useRef(null);
  const isVisible = useReveal(sectionRef);

  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [useCaseFilter, setUseCaseFilter] = useState('all');

  useEffect(() => {
    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!autoPlay || reducedMotion) return undefined;

    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => (prev + 1) % FDE_DATA.workflowSteps.length);
    }, 3400);

    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const activeStep = FDE_DATA.workflowSteps[activeStepIndex];

  const handleSelectStep = (index) => {
    setActiveStepIndex(index);
    setAutoPlay(false);
  };

  const filteredUseCases = FDE_DATA.useCases.filter((item) => {
    if (useCaseFilter === 'all') return true;
    if (useCaseFilter === 'production') return item.category === 'production';
    return item.category === 'concept' || item.category === 'hybrid';
  });

  const progressPercent =
    (activeStepIndex / Math.max(1, FDE_DATA.workflowSteps.length - 1)) * 100;

  return (
    <section
      id="fde"
      ref={sectionRef}
      className={`section section--bordered reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{FDE_DATA.eyebrow}</span>
          <h2 className="section-title">{FDE_DATA.title}</h2>
          <p className="section-subtitle">{FDE_DATA.subtitle}</p>
        </div>

        {/* Interactive 6-Stage FDE Workflow */}
        <div className="fde-workflow-card surface-card">
          <div className="fde-workflow-topbar">
            <div className="fde-workflow-heading">
              <span className="workflow-live-dot" aria-hidden="true" />
              <span>Interactive Problem-Solving Workflow</span>
            </div>

            <div className="fde-workflow-controls">
              <span className="workflow-counter">
                Step {activeStep.step} / 0{FDE_DATA.workflowSteps.length}
              </span>
              <button
                type="button"
                className="workflow-toggle-btn"
                onClick={() => setAutoPlay((prev) => !prev)}
                aria-pressed={autoPlay}
              >
                {autoPlay ? 'Pause Flow' : 'Auto-Play'}
              </button>
            </div>
          </div>

          <div className="fde-stepper-wrap">
            <div className="fde-stepper-track" aria-hidden="true">
              <div
                className="fde-stepper-track-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="fde-stepper-nodes" role="tablist" aria-label="FDE workflow stages">
              {FDE_DATA.workflowSteps.map((step, index) => {
                const isActive = index === activeStepIndex;
                const isCompleted = index < activeStepIndex;
                return (
                  <React.Fragment key={step.id}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`fde-node-btn ${isActive ? 'is-active' : ''} ${
                        isCompleted ? 'is-completed' : ''
                      }`}
                      onClick={() => handleSelectStep(index)}
                    >
                      <span className="fde-node-ring">
                        <span className="fde-node-num">{step.step}</span>
                      </span>
                      <span className="fde-node-title">{step.shortTitle}</span>
                    </button>

                    {index < FDE_DATA.workflowSteps.length - 1 && (
                      <span
                        className={`fde-node-arrow ${isCompleted ? 'is-active' : ''}`}
                        aria-hidden="true"
                      >
                        <ArrowRightIcon size={14} />
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          <div className="fde-stage-inspector" role="tabpanel" aria-label={activeStep.title}>
            <div className="inspector-main">
              <div className="inspector-title-row">
                <span className="inspector-badge">Stage {activeStep.step}</span>
                <h3>{activeStep.title}</h3>
              </div>
              <p className="inspector-summary">{activeStep.summary}</p>
              <p className="inspector-grounding">{activeStep.grounding}</p>
            </div>

            <div className="inspector-deliverables">
              <span className="deliverables-label">Key Focus</span>
              <ul>
                {activeStep.deliverables.map((item) => (
                  <li key={item}>
                    <CheckIcon size={14} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 6 Combined Engineering Capabilities */}
        <div className="fde-subsection">
          <div className="fde-subhead">
            <h3>Multidisciplinary Engineering Toolkit</h3>
            <p>
              Combining production full-stack delivery with backend reliability, API integration,
              and developing AI capabilities.
            </p>
          </div>

          <div className="fde-capabilities-grid">
            {FDE_DATA.capabilities.map((cap) => (
              <article
                key={cap.id}
                className="fde-cap-card surface-card surface-card--interactive"
                onMouseMove={handleSpotlightMove}
              >
                <div className="fde-cap-top">
                  <span className={`skill-icon-box skill-icon-box--${cap.tone}`}>
                    <SkillIcon name={cap.icon} size={18} />
                  </span>
                  <span className={`group-badge group-badge--${cap.tone}`}>{cap.badge}</span>
                </div>
                <h4 className="fde-cap-title">{cap.title}</h4>
                <p className="fde-cap-desc">{cap.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Practical Use Cases — Production vs Concepts Clearly Distinguished */}
        <div className="fde-subsection">
          <div className="fde-usecases-header">
            <div className="fde-subhead">
              <h3>Practical Use Cases</h3>
              <p>
                Real production systems shipped at MSeGS clearly separated from conceptual and
                developing AI/analytics initiatives.
              </p>
            </div>

            <div className="projects-filter" role="tablist" aria-label="Filter FDE use cases">
              {USE_CASE_FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={useCaseFilter === item.id}
                  className={`filter-pill ${useCaseFilter === item.id ? 'is-active' : ''}`}
                  onClick={() => setUseCaseFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="fde-usecases-grid">
            {filteredUseCases.map((item) => (
              <article
                key={item.id}
                className={`fde-usecase-card surface-card surface-card--interactive fde-usecase-card--${item.tone}`}
                onMouseMove={handleSpotlightMove}
              >
                <div className="usecase-top">
                  <span className={`group-badge group-badge--${item.tone}`}>{item.status}</span>
                </div>
                <h4 className="usecase-title">{item.title}</h4>
                <p className="usecase-summary">{item.summary}</p>
                <div className="project-stack-list">
                  {item.stack.map((tech) => (
                    <span key={tech} className="stack-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
