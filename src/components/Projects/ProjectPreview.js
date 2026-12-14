import React from 'react';
import { GlobeIcon } from '../icons/Icons';

function handleTiltMove(event) {
  const stage = event.currentTarget;
  const rect = stage.getBoundingClientRect();
  const nx = (event.clientX - rect.left) / rect.width - 0.5;
  const ny = (event.clientY - rect.top) / rect.height - 0.5;
  stage.style.setProperty('--tilt-y', `${(nx * 7).toFixed(2)}deg`);
  stage.style.setProperty('--tilt-x', `${(-ny * 6).toFixed(2)}deg`);
}

function handleTiltLeave(event) {
  const stage = event.currentTarget;
  stage.style.setProperty('--tilt-y', '0deg');
  stage.style.setProperty('--tilt-x', '0deg');
}

function renderCustomAnimation(project) {
  const { id, previewMeta } = project;
  const { modules } = previewMeta;

  switch (id) {
    case 'empex':
      return (
        <div className="anim-empex">
          <div className="empex-nodes">
            <div className="empex-node is-primary">
              <span className="node-dot" />
              <span>EMPEX Core</span>
            </div>
            <svg className="empex-bridge-svg" viewBox="0 0 180 48" aria-hidden="true">
              <path
                d="M8 24 C 52 4, 128 44, 172 24"
                className="bridge-track"
                fill="none"
              />
              <path
                d="M8 24 C 52 4, 128 44, 172 24"
                className="bridge-flow"
                fill="none"
              />
              <circle r="3.5" className="bridge-packet">
                <animateMotion
                  dur="2.8s"
                  repeatCount="indefinite"
                  path="M8 24 C 52 4, 128 44, 172 24"
                />
              </circle>
            </svg>
            <div className="empex-node is-accent">
              <span className="node-dot" />
              <span>DigiLocker · NCS</span>
            </div>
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
      );

    case 'skill-mizoram':
      return (
        <div className="anim-skill">
          <div className="skill-bars-stage">
            {[42, 68, 55, 84, 72, 92, 78].map((heightPct, idx) => (
              <div key={idx} className="skill-bar-col">
                <span
                  className="skill-bar-fill"
                  style={{
                    '--bar-h': `${heightPct}%`,
                    '--bar-delay': `${idx * 140}ms`,
                  }}
                />
              </div>
            ))}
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
      );

    case 'medical-referral':
      return (
        <div className="canvas-workflow anim-workflow">
          <div className="workflow-pulse-rail" aria-hidden="true">
            <span className="workflow-pulse-bead" />
          </div>
          {modules.map((step, index) => (
            <div
              key={step}
              className="workflow-node"
              style={{ '--step-delay': `${index * 600}ms` }}
            >
              <span className="workflow-step-num">0{index + 1}</span>
              <span className="workflow-step-label">{step}</span>
              <span className="workflow-step-ping" />
            </div>
          ))}
        </div>
      );

    case 'ruangphur':
      return (
        <div className="anim-ruangphur">
          <div className="map-grid-stage">
            <svg viewBox="0 0 300 84" className="ruangphur-map-svg" aria-hidden="true">
              <path
                d="M15 62 L85 48 L155 56 L220 28 L285 38"
                fill="none"
                className="map-road-line"
              />
              <path
                d="M72 12 L94 74 M192 10 L176 74"
                fill="none"
                className="map-road-line is-subtle"
              />
              <path
                d="M85 48 L155 56 L220 28"
                fill="none"
                className="route-glow-line"
              />
              <circle cx="85" cy="48" r="11" className="map-ping-ring" />
              <circle cx="85" cy="48" r="4.5" className="route-stop" />
              <circle cx="155" cy="56" r="4.5" className="route-stop" />
              <circle cx="220" cy="28" r="12" className="map-ping-ring is-delayed" />
              <circle cx="220" cy="28" r="5" className="route-stop is-end" />
            </svg>
            <div className="map-hud-tag">Plot Billing · Maps Tracking</div>
          </div>
          <div className="canvas-modules-row">
            {modules.map((mod) => (
              <span key={mod} className="canvas-module-pill">
                {mod}
              </span>
            ))}
          </div>
        </div>
      );

    case 'msum':
      return (
        <div className="canvas-workflow anim-workflow">
          <div className="workflow-pulse-rail" aria-hidden="true">
            <span className="workflow-pulse-bead" />
          </div>
          {modules.map((step, index) => (
            <div
              key={step}
              className="workflow-node"
              style={{ '--step-delay': `${index * 550}ms` }}
            >
              <span className="workflow-step-num">0{index + 1}</span>
              <span className="workflow-step-label">{step}</span>
              <span className="workflow-step-ping" />
            </div>
          ))}
        </div>
      );

    case 'recruitment-portal':
      return (
        <div className="anim-recruitment">
          <div className="recruit-rows">
            {modules.map((mod, idx) => (
              <div
                key={mod}
                className="recruit-row"
                style={{ '--row-delay': `${idx * 450}ms` }}
              >
                <span className="recruit-row-title">{mod}</span>
                <span className="recruit-row-bar">
                  <span className="recruit-row-progress" />
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'thenzawl-golf-resort':
      return (
        <div className="anim-resort">
          <svg viewBox="0 0 320 84" className="resort-contour-svg" aria-hidden="true">
            <path
              d="M0 64 Q 80 34, 160 54 T 320 42"
              fill="none"
              className="contour-line line-1"
            />
            <path
              d="M0 48 Q 95 18, 185 40 T 320 26"
              fill="none"
              className="contour-line line-2"
            />
            <path
              d="M0 76 Q 70 50, 150 68 T 320 58"
              fill="none"
              className="contour-line line-3"
            />
            <circle cx="238" cy="34" r="4" className="resort-flag-pin" />
            <line x1="238" y1="34" x2="238" y2="14" className="resort-flag-pole" />
            <polygon points="238,14 252,19 238,24" className="resort-flag-banner" />
          </svg>
          <div className="canvas-modules-row">
            {modules.map((mod) => (
              <span key={mod} className="canvas-module-pill">
                {mod}
              </span>
            ))}
          </div>
        </div>
      );

    case 'stock-price-prediction':
      return (
        <div className="canvas-chart-wrap anim-stock">
          <svg viewBox="0 0 320 102" className="canvas-chart-svg">
            <defs>
              <linearGradient id={`stockFill-${id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.32" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 82 L36 68 L72 72 L108 50 L144 54 L180 36 L216 40 L252 24 L288 28 L320 12 L320 102 L0 102 Z"
              fill={`url(#stockFill-${id})`}
            />
            <path
              d="M0 82 L36 68 L72 72 L108 50 L144 54 L180 36 L216 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M216 40 L252 24 L288 28 L320 12"
              fill="none"
              className="forecast-dash-line"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="5 5"
            />
            <line x1="216" y1="8" x2="216" y2="96" className="forecast-divider" />
            <circle cx="216" cy="40" r="4" className="forecast-anchor" />
          </svg>
          <div className="canvas-modules-row">
            {modules.map((mod) => (
              <span key={mod} className="canvas-module-pill">
                {mod}
              </span>
            ))}
          </div>
        </div>
      );

    default:
      return (
        <div className="portal-modules-grid">
          {modules.map((mod) => (
            <div key={mod} className="portal-module-box">
              <span className="module-box-dot" />
              <span className="module-box-label">{mod}</span>
            </div>
          ))}
        </div>
      );
  }
}

export default function ProjectPreview({ project }) {
  const { domain, previewTheme, previewMeta, title } = project;
  const { department, modules, kind } = previewMeta;

  if (kind === 'mobile') {
    return (
      <div
        className={`preview-stage preview-stage--${previewTheme}`}
        onMouseMove={handleTiltMove}
        onMouseLeave={handleTiltLeave}
        aria-hidden="true"
      >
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
    <div
      className={`preview-stage preview-stage--${previewTheme}`}
      onMouseMove={handleTiltMove}
      onMouseLeave={handleTiltLeave}
      aria-hidden="true"
    >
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
              <span>{kind === 'chart' ? 'ML App' : 'Live'}</span>
            </span>
          </div>

          {renderCustomAnimation(project)}
        </div>
      </div>
    </div>
  );
}
