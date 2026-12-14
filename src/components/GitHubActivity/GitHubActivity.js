import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PROFILE } from '../../data/portfolioData';
import { useReveal } from '../../hooks/usePortfolioHooks';
import {
  ArrowUpRightIcon,
  ForkIcon,
  GitHubIcon,
  GlobeIcon,
  LinkedInIcon,
  StarIcon,
} from '../icons/Icons';
import './GitHubActivity.css';

const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  PHP: '#4F5D95',
  Vue: '#41b883',
  Python: '#3572A5',
  Blade: '#f7523f',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
  Kotlin: '#A97BFF',
};

function groupContributionsIntoWeeks(contributions) {
  if (!Array.isArray(contributions) || contributions.length === 0) {
    return [];
  }

  const weeks = [];
  let currentWeek = [];

  contributions.forEach((day, index) => {
    const dayOfWeek = new Date(day.date).getDay();
    if (index === 0 && dayOfWeek > 0) {
      for (let i = 0; i < dayOfWeek; i += 1) {
        currentWeek.push(null);
      }
    }
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  return weeks;
}

export default function GitHubActivity() {
  const sectionRef = useRef(null);
  const isVisible = useReveal(sectionRef);

  const [state, setState] = useState({
    loading: true,
    user: null,
    repos: [],
    contributions: null,
    totalContributions: null,
    error: false,
  });
  const [hoveredDay, setHoveredDay] = useState(null);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function loadGitHubData() {
      try {
        const [userRes, reposRes, contribRes] = await Promise.allSettled([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=100`,
            { signal: controller.signal }
          ),
          fetch(`https://github-contributions-api.jogruber.de/v4/${PROFILE.githubUsername}?y=last`, {
            signal: controller.signal,
          }),
        ]);

        let user = null;
        let repos = [];
        let contributions = null;
        let totalContributions = null;

        if (userRes.status === 'fulfilled' && userRes.value.ok) {
          user = await userRes.value.json();
        }

        if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
          const allRepos = await reposRes.value.json();
          if (Array.isArray(allRepos)) {
            repos = allRepos.filter((repo) => !repo.private);
          }
        }

        if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
          const contribData = await contribRes.value.json();
          if (Array.isArray(contribData?.contributions)) {
            contributions = contribData.contributions;
            totalContributions = contribData?.total?.lastYear ?? null;
          }
        }

        if (!active) return;

        setState({
          loading: false,
          user,
          repos,
          contributions,
          totalContributions,
          error: !user && repos.length === 0 && !contributions,
        });
      } catch {
        if (!active) return;
        setState((prev) => ({ ...prev, loading: false, error: true }));
      }
    }

    loadGitHubData();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const topLanguages = useMemo(() => {
    const counts = {};
    state.repos.forEach((repo) => {
      if (repo.language) {
        counts[repo.language] = (counts[repo.language] || 0) + 1;
      }
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [state.repos]);

  const highlightedRepos = useMemo(() => {
    const nonForks = state.repos.filter((repo) => !repo.fork);
    const source = nonForks.length > 0 ? nonForks : state.repos;
    return [...source]
      .sort((a, b) => {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return new Date(b.updated_at) - new Date(a.updated_at);
      })
      .slice(0, 6);
  }, [state.repos]);

  const contributionWeeks = useMemo(
    () => groupContributionsIntoWeeks(state.contributions),
    [state.contributions]
  );

  return (
    <section
      id="github"
      ref={sectionRef}
      className={`section section--bordered reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="github-header-row">
          <div className="section-header github-header-copy">
            <span className="section-eyebrow">Developer Activity</span>
            <h2 className="section-title">Open-source presence &amp; live GitHub activity.</h2>
            <p className="section-subtitle">
              Real-time data fetched directly from GitHub for @{PROFILE.githubUsername}. Enterprise
              government work at MSeGS lives in private institutional repositories.
            </p>
          </div>

          <div className="presence-links">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary btn--sm"
            >
              <GitHubIcon size={15} />
              <span>GitHub</span>
              <ArrowUpRightIcon size={14} />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary btn--sm"
            >
              <LinkedInIcon size={15} />
              <span>LinkedIn</span>
              <ArrowUpRightIcon size={14} />
            </a>
            <a
              href={PROFILE.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost btn--sm"
            >
              <GlobeIcon size={15} />
              <span>Live Portfolio</span>
              <ArrowUpRightIcon size={14} />
            </a>
          </div>
        </div>

        {state.loading && (
          <div className="surface-card github-status-card" role="status">
            Loading live GitHub profile and public repositories for @{PROFILE.githubUsername}...
          </div>
        )}

        {!state.loading && state.error && (
          <div className="surface-card github-status-card">
            <p>
              Live GitHub API data is temporarily unavailable or rate-limited in this browser
              session. You can explore verified public repositories and activity directly on GitHub.
            </p>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--sm"
            >
              <GitHubIcon size={15} />
              <span>View github.com/{PROFILE.githubUsername}</span>
            </a>
          </div>
        )}

        {!state.loading && !state.error && (
          <div className="github-dashboard">
            {state.user && (
              <div className="github-stats-strip">
                <div className="surface-card stat-box">
                  <span className="stat-label">Public Repositories</span>
                  <strong className="stat-value">{state.user.public_repos}</strong>
                </div>
                <div className="surface-card stat-box">
                  <span className="stat-label">Followers</span>
                  <strong className="stat-value">{state.user.followers}</strong>
                </div>
                <div className="surface-card stat-box">
                  <span className="stat-label">Following</span>
                  <strong className="stat-value">{state.user.following}</strong>
                </div>
                {topLanguages.length > 0 && (
                  <div className="surface-card stat-box stat-box--languages">
                    <span className="stat-label">Public Repo Languages</span>
                    <div className="lang-chips">
                      {topLanguages.map(([lang, count]) => (
                        <span key={lang} className="lang-chip">
                          <span
                            className="lang-dot"
                            style={{ backgroundColor: LANGUAGE_COLORS[lang] || '#94a3b8' }}
                          />
                          <span>
                            {lang} ({count})
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {contributionWeeks.length > 0 && (
              <div className="surface-card contrib-card">
                <div className="contrib-head">
                  <div>
                    <h3 className="contrib-title">Public Contribution Activity (Past Year)</h3>
                    <p className="contrib-sub">
                      {hoveredDay
                        ? `${hoveredDay.count} contribution${hoveredDay.count === 1 ? '' : 's'} on ${hoveredDay.date}`
                        : state.totalContributions !== null
                        ? `${state.totalContributions} public contributions recorded across the past year`
                        : 'Hover over any cell to inspect daily activity'}
                    </p>
                  </div>
                  <div className="contrib-legend" aria-hidden="true">
                    <span>Less</span>
                    {[0, 1, 2, 3, 4].map((level) => (
                      <span key={level} className={`contrib-cell level-${level}`} />
                    ))}
                    <span>More</span>
                  </div>
                </div>

                <div className="contrib-grid-scroll">
                  <div className="contrib-grid" role="img" aria-label="GitHub contribution heatmap">
                    {contributionWeeks.map((week, wIdx) => (
                      <div key={wIdx} className="contrib-week">
                        {week.map((day, dIdx) =>
                          day ? (
                            <button
                              key={day.date}
                              type="button"
                              className={`contrib-cell level-${day.level || 0}`}
                              aria-label={`${day.count} contributions on ${day.date}`}
                              onMouseEnter={() => setHoveredDay(day)}
                              onFocus={() => setHoveredDay(day)}
                              onMouseLeave={() => setHoveredDay(null)}
                            />
                          ) : (
                            <span key={`empty-${dIdx}`} className="contrib-cell is-empty" />
                          )
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {highlightedRepos.length > 0 && (
              <div className="repos-block">
                <div className="repos-header">
                  <h3>Public Repositories</h3>
                  <a
                    href={`${PROFILE.githubUrl}?tab=repositories`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="repos-view-all"
                  >
                    <span>View all repositories</span>
                    <ArrowUpRightIcon size={14} />
                  </a>
                </div>

                <div className="repos-grid">
                  {highlightedRepos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-card surface-card surface-card--interactive"
                    >
                      <div className="repo-card-top">
                        <span className="repo-name">{repo.name}</span>
                        <ArrowUpRightIcon size={15} />
                      </div>
                      <p className="repo-desc">
                        {repo.description || 'Public repository under @sunny070.'}
                      </p>
                      <div className="repo-meta">
                        {repo.language && (
                          <span className="repo-meta-item">
                            <span
                              className="lang-dot"
                              style={{
                                backgroundColor: LANGUAGE_COLORS[repo.language] || '#94a3b8',
                              }}
                            />
                            <span>{repo.language}</span>
                          </span>
                        )}
                        <span className="repo-meta-item">
                          <StarIcon size={13} />
                          <span>{repo.stargazers_count}</span>
                        </span>
                        <span className="repo-meta-item">
                          <ForkIcon size={13} />
                          <span>{repo.forks_count}</span>
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
