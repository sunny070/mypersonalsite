import React, { useRef, useState } from 'react';
import { SKILL_GROUPS } from '../../data/portfolioData';
import { handleSpotlightMove, useReveal } from '../../hooks/usePortfolioHooks';
import { SkillIcon } from '../icons/Icons';
import './Skills.css';

export default function Skills() {
  const [selectedGroup, setSelectedGroup] = useState('all');
  const sectionRef = useRef(null);
  const isVisible = useReveal(sectionRef);

  const visibleGroups =
    selectedGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selectedGroup);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`section section--bordered reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="skills-header-row">
          <div className="section-header skills-header-copy">
            <span className="section-eyebrow">Technical Skills</span>
            <h2 className="section-title">
              Core stack for enterprise systems, paired with continuous exploration.
            </h2>
            <p className="section-subtitle">
              Production engineering expertise spans Laravel, PHP, Vue.js, Inertia.js, Livewire,
              MySQL, and REST APIs—distinctly separated from emerging AI capabilities I am actively
              studying.
            </p>
          </div>

          <div className="skills-filter" role="tablist" aria-label="Filter skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === 'all'}
              className={`filter-pill ${selectedGroup === 'all' ? 'is-active' : ''}`}
              onClick={() => setSelectedGroup('all')}
            >
              All
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedGroup === group.id}
                className={`filter-pill ${selectedGroup === group.id ? 'is-active' : ''}`}
                onClick={() => setSelectedGroup(group.id)}
              >
                {group.name}
              </button>
            ))}
          </div>
        </div>

        <div className="skill-groups-grid">
          {visibleGroups.map((group) => (
            <section
              key={group.id}
              className={`skill-group-card surface-card skill-group-card--${group.tone} ${
                group.id === 'backend' || group.id === 'frontend' ? 'is-wide' : ''
              }`}
              aria-labelledby={`skill-group-${group.id}`}
            >
              <div className="skill-group-head">
                <div>
                  <h3 id={`skill-group-${group.id}`} className="skill-group-title">
                    {group.name}
                  </h3>
                  <p className="skill-group-desc">{group.description}</p>
                </div>
                <span className={`group-badge group-badge--${group.tone}`}>{group.badge}</span>
              </div>

              <div className="skill-items-grid">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="skill-tile surface-card--interactive"
                    onMouseMove={handleSpotlightMove}
                  >
                    <div className={`skill-icon-box skill-icon-box--${group.tone}`}>
                      <SkillIcon name={skill.icon} size={18} />
                    </div>
                    <div className="skill-tile-text">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-context">{skill.context}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
