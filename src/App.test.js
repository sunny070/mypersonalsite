import '@testing-library/jest-dom';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.history.pushState({}, '', '/');
  global.fetch = jest.fn(() => Promise.reject(new Error('Network disabled in test')));
  window.HTMLElement.prototype.scrollIntoView = jest.fn();
});

afterEach(() => {
  jest.resetAllMocks();
});

async function renderPortfolio() {
  render(<App />);
  await screen.findByText(/Live GitHub API data is temporarily unavailable/i);
}

test('renders Sunny Kumar hero, workbench card, MSeGS experience, and all featured projects', async () => {
  await renderPortfolio();

  expect(
    screen.getByRole('heading', {
      level: 1,
      name: /Building Digital Experiences That Make an Impact\./i,
    })
  ).toBeInTheDocument();

  expect(
    screen.getAllByText(/Full Stack Software Engineer \| AI & Forward Deployed Engineering Enthusiast/i)
      .length
  ).toBeGreaterThan(0);
  expect(
    screen.getAllByText(/Building software that solves real-world business problems\./i).length
  ).toBeGreaterThan(0);
  expect(screen.getAllByText(/Sunny Kumar/i).length).toBeGreaterThan(0);
  expect(
    screen.getAllByText(/Mizoram State e-Governance Society/i).length
  ).toBeGreaterThan(0);

  const projectsSection = document.getElementById('projects');
  expect(projectsSection).toBeInTheDocument();

  const projectHeadings = [
    /EMPEX – Mizoram Employment Exchange/i,
    /Skill Mizoram/i,
    /Medical Referral Mizoram/i,
    /Ruangphur/i,
    /Mizoram Startup Mission/i,
    /Recruitment Portal/i,
    /Thenzawl Golf Resort/i,
    /Mizoram Calendar/i,
    /Stock Price Prediction/i,
  ];

  projectHeadings.forEach((pattern) => {
    expect(within(projectsSection).getByRole('heading', { name: pattern })).toBeInTheDocument();
  });

  // Ensure EMPEX uses Laravel, Blade, Livewire and never claims Vue.js or Inertia.js
  const empexCard = within(projectsSection)
    .getByRole('heading', { name: /EMPEX – Mizoram Employment Exchange/i })
    .closest('article');
  expect(within(empexCard).getByText('Laravel')).toBeInTheDocument();
  expect(within(empexCard).getByText('Blade')).toBeInTheDocument();
  expect(within(empexCard).getByText('Livewire')).toBeInTheDocument();
  expect(within(empexCard).getByText('Production · 23,388 Users')).toBeInTheDocument();
  expect(within(empexCard).queryByText(/Vue\.js/i)).not.toBeInTheDocument();
  expect(within(empexCard).queryByText(/Inertia\.js/i)).not.toBeInTheDocument();

  const ruangphurCard = within(projectsSection)
    .getByRole('heading', { name: /Ruangphur/i })
    .closest('article');
  expect(within(ruangphurCard).getByText('Vue.js')).toBeInTheDocument();
  expect(within(ruangphurCard).getAllByText('Google Maps API').length).toBeGreaterThan(0);
});

test('switches hero workbench tabs and filters technical skills', async () => {
  await renderPortfolio();

  const growthTab = screen.getByRole('tab', { name: 'growth' });
  await act(async () => {
    fireEvent.click(growthTab);
  });
  expect(screen.getByText(/MBA — Sikkim Manipal University/i)).toBeInTheDocument();

  const skillsSection = document.getElementById('skills');
  const exploringTab = within(skillsSection).getByRole('tab', { name: /Currently Exploring/i });
  await act(async () => {
    fireEvent.click(exploringTab);
  });

  expect(within(skillsSection).getByText('Generative AI')).toBeInTheDocument();
  expect(within(skillsSection).getByText('Agentic AI')).toBeInTheDocument();
  expect(within(skillsSection).queryByRole('heading', { name: /^Backend$/i })).not.toBeInTheDocument();
});

test('filters projects and opens/closes case study modal', async () => {
  await renderPortfolio();

  const projectsSection = document.getElementById('projects');
  const mobileTab = within(projectsSection).getByRole('tab', { name: /Mobile & ML/i });

  await act(async () => {
    fireEvent.click(mobileTab);
  });

  expect(
    within(projectsSection).getByRole('heading', { name: /Mizoram Calendar/i })
  ).toBeInTheDocument();
  expect(
    within(projectsSection).queryByRole('heading', { name: /EMPEX/i })
  ).not.toBeInTheDocument();

  const detailButtons = within(projectsSection).getAllByRole('button', {
    name: /Case Study Details/i,
  });

  await act(async () => {
    fireEvent.click(detailButtons[0]);
  });

  const dialog = screen.getByRole('dialog');
  expect(within(dialog).getByRole('heading', { name: /Mizoram Calendar/i })).toBeInTheDocument();

  await act(async () => {
    fireEvent.click(within(dialog).getByRole('button', { name: /Close case study/i }));
  });

  await waitFor(() => {
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

test('validates contact form, keeps message on send failure, then sends via Web3Forms', async () => {
  await renderPortfolio();

  // Phone number intentionally not published on the site.
  expect(document.querySelector('a[href^="tel:"]')).toBeNull();

  const submitBtn = screen.getByRole('button', { name: /Send Message/i });

  await act(async () => {
    fireEvent.click(submitBtn);
  });

  expect(screen.getByText(/Please enter your full name/i)).toBeInTheDocument();
  expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();
  expect(screen.getByText(/Please share a bit more detail/i)).toBeInTheDocument();

  await act(async () => {
    fireEvent.change(screen.getByLabelText(/^Name$/i), { target: { value: 'Recruiter Name' } });
    fireEvent.change(screen.getByLabelText(/^Email$/i), {
      target: { value: 'recruiter@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/^Message$/i), {
      target: { value: 'We would love to discuss a Laravel and Vue.js engineering role.' },
    });
  });

  // Network fails (default mock): message is kept and a mailto fallback is offered.
  await act(async () => {
    fireEvent.click(submitBtn);
  });

  expect(
    await screen.findByRole('link', { name: /Send it from your email app instead/i })
  ).toHaveAttribute('href', expect.stringContaining('mailto:sunnykumark070@gmail.com'));
  expect(screen.getByLabelText(/^Name$/i)).toHaveValue('Recruiter Name');

  // Web3Forms accepts it.
  global.fetch = jest.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve({ success: true }) })
  );
  await act(async () => {
    fireEvent.click(submitBtn);
  });

  expect(await screen.findByRole('heading', { name: /Message Sent/i })).toBeInTheDocument();
  const [url, options] = global.fetch.mock.calls[0];
  expect(url).toBe('https://api.web3forms.com/submit');
  const body = JSON.parse(options.body);
  expect(body.access_key).toBeTruthy();
  expect(body.subject).toBe('[Portfolio] Software Engineering Opportunity');
  expect(body.email).toBe('recruiter@example.com');
});

test('renders live GitHub stats, heatmap, and repositories when API succeeds', async () => {
  global.fetch = jest.fn((url) => {
    if (url.includes('/users/sunny070/repos')) {
      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve([
            {
              id: 1,
              name: 'mypersonalsite',
              description: 'Developer portfolio in React',
              html_url: 'https://github.com/sunny070/mypersonalsite',
              language: 'JavaScript',
              stargazers_count: 3,
              forks_count: 1,
              fork: false,
              private: false,
              updated_at: '2026-12-01T00:00:00Z',
            },
          ]),
      });
    }
    if (url.includes('/users/sunny070')) {
      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            public_repos: 12,
            followers: 8,
            following: 10,
          }),
      });
    }
    return Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve({
          total: { lastYear: 42 },
          contributions: [
            { date: '2026-12-12', count: 2, level: 2 },
            { date: '2026-12-13', count: 0, level: 0 },
          ],
        }),
    });
  });

  render(<App />);

  const githubSection = document.getElementById('github');
  expect(await within(githubSection).findByText('mypersonalsite')).toBeInTheDocument();
  expect(within(githubSection).getByText('12')).toBeInTheDocument();
  expect(
    within(githubSection).getByText(/42 public contributions recorded/i)
  ).toBeInTheDocument();
});

test('renders FDE section, steps through interactive workflow, and filters use cases', async () => {
  await renderPortfolio();

  const fdeSection = document.getElementById('fde');
  expect(fdeSection).toBeInTheDocument();
  expect(
    within(fdeSection).getByRole('heading', {
      name: /Beyond Code\. Into Real-World Solutions\./i,
    })
  ).toBeInTheDocument();

  const measureTab = within(fdeSection).getByRole('tab', { name: /Measure Impact/i });
  await act(async () => {
    fireEvent.click(measureTab);
  });
  expect(within(fdeSection).getByText(/Stage 06/i)).toBeInTheDocument();
  expect(within(fdeSection).getByText(/23,388 registered users on EMPEX/i)).toBeInTheDocument();

  const conceptFilter = within(fdeSection).getByRole('tab', { name: /Concepts & Exploring/i });
  await act(async () => {
    fireEvent.click(conceptFilter);
  });

  expect(within(fdeSection).getByText(/AI-Powered Resume Analysis/i)).toBeInTheDocument();
  expect(
    within(fdeSection).queryByText(/Digital Recruitment & Employment Platforms/i)
  ).not.toBeInTheDocument();
});

test('toggles dark and light theme', async () => {
  await renderPortfolio();

  const toggleBtn = screen.getByRole('button', { name: /Switch to light theme/i });
  await act(async () => {
    fireEvent.click(toggleBtn);
  });

  expect(document.documentElement.getAttribute('data-theme')).toBe('light');
});
