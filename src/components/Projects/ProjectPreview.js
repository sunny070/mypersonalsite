import React from 'react';
import { GlobeIcon } from '../icons/Icons';

export default function ProjectPreview({ project }) {
  const { domain, previewTheme, previewMeta, title } = project;
  const { department, modules, kind } = previewMeta;

  if (kind === 'mobile') {
    return (
      <div className={`preview-stage preview-stage--${previewTheme}`} aria-hidden="true">
        <div className="phone-frame">
          <div className="phone-notch" />
          <div className="phone-screen">
            <div className="phone-app-header">
              <span className="phone-app-tag">Android App</span>
              <span className="phone-app-title">Mizoram Calendar</span>
            </div>
            <div className="phone-calendar-grid">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
                <span key={idx} className="cal-day-head">
                  {day}
                </span>
              ))}
              {Array.from({ length: 21 }, (_, idx) => {
                const dayNum = idx + 1;
                const isHoliday = dayNum === 5 || dayNum === 15;
                const isToday = dayNum === 14;
                return (
                  <span
                    key={dayNum}
                    className={`cal-day ${isHoliday ? 'is-holiday' : ''} ${
                      isToday ? 'is-today' : ''
                    }`}
                  >
                    {dayNum}
                  </span>
                );
              })}
            </div>
            <div className="phone-event-list">
              {modules.map((mod) => (
                <div key={mod} className="phone-event-item">
                  <span className="phone-event-dot" />
                  <span>{mod}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`preview-stage preview-stage--${previewTheme}`} aria-hidden="true">
      <div className="browser-frame">
        <div className="browser-topbar">
          <div className="browser-dots">
            <span />
            <span />
            <span />
          </div>
          <div className="browser-url">
            <GlobeIcon size={12} />
            <span>{domain}</span>
          </div>
        </div>

        <div className="browser-canvas">
          <div className="canvas-header">
            <div>
              <span className="canvas-dept">{department}</span>
              <p className="canvas-title">{title}</p>
            </div>
            <span className="canvas-status-chip">
              <span className="canvas-status-dot" />
              <span>{kind === 'chart' ? 'ML App' : 'Active'}</span>
            </span>
          </div>

          {kind === 'workflow' && (
            <div className="canvas-workflow">
              {modules.map((step, index) => (
                <React.Fragment key={step}>
                  <div className="workflow-node">
                    <span className="workflow-step-num">0{index + 1}</span>
                    <span className="workflow-step-label">{step}</span>
                  </div>
                  {index < modules.length - 1 && <div className="workflow-connector" />}
                </React.Fragment>
              ))}
            </div>
          )}

          {kind === 'chart' && (
            <div className="canvas-chart-wrap">
              <svg viewBox="0 0 320 96" className="canvas-chart-svg">
                <defs>
                  <linearGradient id={`stockFill-${project.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 78 L36 66 L72 70 L108 48 L144 52 L180 34 L216 39 L252 22 L288 26 L320 12 L320 96 L0 96 Z"
                  fill={`url(#stockFill-${project.id})`}
                />
                <path
                  d="M0 78 L36 66 L72 70 L108 48 L144 52 L180 34 L216 39 L252 22 L288 26 L320 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="canvas-modules-row">
                {modules.map((mod) => (
                  <span key={mod} className="canvas-module-pill">
                    {mod}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(kind === 'portal' || kind === 'resort') && (
            <div className="canvas-portal-grid">
              <div className="portal-skeleton-hero">
                <span className="skeleton-line is-lg" />
                <span className="skeleton-line is-sm" />
              </div>
              <div className="portal-modules-grid">
                {modules.map((mod) => (
                  <div key={mod} className="portal-module-box">
                    <span className="module-box-dot" />
                    <span className="module-box-label">{mod}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
