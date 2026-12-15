# Sunny Kumar — Portfolio

Personal portfolio of **Sunny Kumar**, Full Stack Software Engineer at Mizoram State e-Governance Society (MSeGS).

**Live:** https://mypersonalsitee.vercel.app/

![Portfolio preview](public/og-image.jpg)

## Highlights

- Production government platforms: EMPEX (23,388 users), Skill Mizoram, Ruangphur, MSUM and more
- Interactive project case studies, skills filter, and Forward Deployed Engineering workflow
- Live GitHub stats, contribution heatmap, and public repositories pulled from the GitHub API
- Dark / light theme, accessible navigation, responsive layout

## Tech

React 18 · Create React App · plain CSS with design tokens · deployed on Vercel

## Run locally

```bash
npm install
npm start        # http://localhost:3000
npm test         # run the test suite
npm run build    # production build in /build
```

## Editing content

All text, projects, experience, and education live in [`src/data/portfolioData.js`](src/data/portfolioData.js). The resume PDF is [`src/components/Resume.pdf`](src/components/Resume.pdf).

## Analytics

Google Tag Manager `GTM-W4PXPRH8` is loaded from [`public/index.html`](public/index.html) and skipped on localhost. GA4 (`G-GMR1XPPRGL`) and any other trackers are configured inside the container. A successful contact form send pushes `{ event: 'generate_lead' }` to the dataLayer.
