import React, { useState } from 'react';
import { PROFILE, PROJECTS } from '../../data/portfolioData';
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
import './Hero.css';

const WORKBENCH_TABS = [
  { id: 'architecture', label: 'stack.config' },
  { id: 'systems', label: 'systems' },
  { id: 'learning', label: 'growth' },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState('architecture');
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

  const featuredQuickLinks = PROJECTS.slice(0, 4);

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content page-fade-enter">
          <div className="hero-status-row">
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{PROFILE.availabilityText}</span>
            </span>
            <span className="location-pill">
              <MapPinIcon size={13} />
              <span>{PROFILE.location}</span>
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
          </div>
        </div>

        <aside className="hero-workbench surface-card" aria-label="Developer profile and stack overview">
          <div className="workbench-header">
            <div className="workbench-identity">
              <div className="workbench-avatar-wrap">
                <img
                  src={PROFILE.portrait}
                  alt="Portrait of Sunny Kumar"
                  className="workbench-avatar"
                  width="52"
                  height="52"
                />
                <span className="avatar-ring" aria-hidden="true" />
              </div>
              <div>
                <p className="workbench-name">{PROFILE.name}</p>
                <p className="workbench-handle">@sunny070 · Full Stack Engineer</p>
              </div>
            </div>

            <div className="workbench-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="workbench-tabs" role="tablist" aria-label="Engineer workbench views">
            {WORKBENCH_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`workbench-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="workbench-body">
            {activeTab === 'architecture' && (
              <pre className="workbench-code" aria-label="Technical profile specification">
                <code>
                  <span className="code-punct">{'{'}</span>
                  {'\n  '}
                  <span className="code-key">&quot;organization&quot;</span>
                  <span className="code-punct">: </span>
                  <span className="code-str">&quot;MSeGS&quot;</span>
                  <span className="code-punct">,</span>
                  {'\n  '}
                  <span className="code-key">&quot;experience_since&quot;</span>
                  <span className="code-punct">: </span>
                  <span className="code-str">&quot;2022-06-01&quot;</span>
                  <span className="code-punct">,</span>
                  {'\n  '}
                  <span className="code-key">&quot;backend&quot;</span>
                  <span className="code-punct">: [</span>
                  <span className="code-accent">&quot;PHP&quot;</span>
                  <span className="code-punct">, </span>
                  <span className="code-accent">&quot;Laravel&quot;</span>
                  <span className="code-punct">, </span>
                  <span className="code-accent">&quot;Blade&quot;</span>
                  <span className="code-punct">, </span>
                  <span className="code-accent">&quot;Livewire&quot;</span>
                  <span className="code-punct">],</span>
                  {'\n  '}
                  <span className="code-key">&quot;frontend&quot;</span>
                  <span className="code-punct">: [</span>
                  <span className="code-emerald">&quot;Vue.js&quot;</span>
                  <span className="code-punct">, </span>
                  <span className="code-emerald">&quot;Inertia.js&quot;</span>
                  <span className="code-punct">, </span>
                  <span className="code-emerald">&quot;Tailwind&quot;</span>
                  <span className="code-punct">],</span>
                  {'\n  '}
                  <span className="code-key">&quot;data_apis&quot;</span>
                  <span className="code-punct">: [</span>
                  <span className="code-str">&quot;MySQL&quot;</span>
                  <span className="code-punct">, </span>
                  <span className="code-str">&quot;OAuth2&quot;</span>
                  <span className="code-punct">, </span>
                  <span className="code-str">&quot;DigiLocker&quot;</span>
                  <span className="code-punct">, </span>
                  <span className="code-str">&quot;Maps&quot;</span>
                  <span className="code-punct">],</span>
                  {'\n  '}
                  <span className="code-key">&quot;exploring&quot;</span>
                  <span className="code-punct">: [</span>
                  <span className="code-amber">&quot;GenAI&quot;</span>
                  <span className="code-punct">, </span>
                  <span className="code-amber">&quot;LLMs&quot;</span>
                  <span className="code-punct">, </span>
                  <span className="code-amber">&quot;RAG&quot;</span>
                  <span className="code-punct">, </span>
                  <span className="code-amber">&quot;Agentic AI&quot;</span>
                  <span className="code-punct">]</span>
                  {'\n'}
                  <span className="code-punct">{'}'}</span>
                </code>
              </pre>
            )}

            {activeTab === 'systems' && (
              <div className="workbench-systems">
                {featuredQuickLinks.map((project) => (
                  <a
                    key={project.id}
                    href={project.liveUrl || '#projects'}
                    target={project.liveUrl ? '_blank' : undefined}
                    rel={project.liveUrl ? 'noopener noreferrer' : undefined}
                    className="workbench-system-row"
                    onClick={
                      project.liveUrl ? undefined : (e) => scrollToSection(e, 'projects')
                    }
                  >
                    <div>
                      <p className="system-row-title">{project.title}</p>
                      <p className="system-row-meta">{project.domain}</p>
                    </div>
                    <span className="system-row-badge">
                      <span>{project.stack[0]}</span>
                      <ArrowUpRightIcon size={13} />
                    </span>
                  </a>
                ))}
              </div>
            )}

            {activeTab === 'learning' && (
              <div className="workbench-learning">
                <div className="learning-block">
                  <span className="learning-label">Academic Growth</span>
                  <p className="learning-title">MBA — Sikkim Manipal University (SMU)</p>
                  <p className="learning-sub">Currently Pursuing alongside full-time engineering</p>
                </div>
                <div className="learning-block">
                  <span className="learning-label">Undergraduate Foundation</span>
                  <p className="learning-title">B.Tech CSE — NIT Mizoram</p>
                  <p className="learning-sub">Computer Science &amp; Engineering (2018 – 2022)</p>
                </div>
                <div className="learning-block">
                  <span className="learning-label">Currently Exploring</span>
                  <p className="learning-title">Generative AI · LLMs · RAG · Agentic AI</p>
                  <p className="learning-sub">Actively studying modern AI workflows &amp; patterns</p>
                </div>
              </div>
            )}
          </div>

          <div className="workbench-footer">
            <div className="workbench-metric">
              <span className="metric-value">June 2022 – Present</span>
              <span className="metric-label">Production Engineering</span>
            </div>
            <div className="workbench-metric">
              <span className="metric-value">{PROJECTS.length} Featured</span>
              <span className="metric-label">Systems &amp; Apps</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
