# Aditya Kumar Portfolio

[![CI](https://github.com/Adityaxsahni/my-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Adityaxsahni/my-portfolio/actions/workflows/ci.yml)
[![Deploy](https://github.com/Adityaxsahni/my-portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/Adityaxsahni/my-portfolio/actions/workflows/deploy.yml)

A polished, responsive personal portfolio for Aditya Kumar, built with React, TypeScript, and Vite.

## Highlights

- Reference-inspired editorial portfolio design
- Responsive layout for desktop, tablet, and mobile
- Sticky navigation with smooth scrolling
- Hero, About, Experience, Skills, Projects, and Contact sections
- Subtle reveal animations and hover interactions
- Reduced-motion support
- SEO and Open Graph metadata
- Local professional portrait asset

## Tech Stack

- React
- TypeScript
- Vite
- CSS
- Lucide React

## Getting Started

Requirements:

- Node.js 18+
- npm

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run the same checks CI runs (typecheck, build, smoke tests):

```bash
npm run ci
```

The smoke tests use Playwright. The first time, install its browser:

```bash
npx playwright install chromium
```

## CI/CD

| Workflow | When it runs | What it does |
|---|---|---|
| `.github/workflows/ci.yml` | Every pull request, or by hand from the Actions tab | Installs dependencies, typechecks, builds the site under the GitHub Pages base path, and runs the Playwright smoke tests on desktop and mobile. A failed run uploads the test report. |
| `.github/workflows/deploy.yml` | Every push to `main`, or by hand | Runs the CI workflow first, then deploys the exact build that passed to GitHub Pages. If CI fails, nothing is deployed. |
| `.github/dependabot.yml` | Weekly | Opens pull requests for npm and GitHub Actions updates. CI checks each one. |

The smoke tests (`tests/smoke.spec.ts`) check that the page loads without errors, all sections are present, every project card links to an `https` URL, the portrait loads under the deploy base path, and the page has no horizontal scroll.

One-time setup in the repository settings:

- **Pages** > **Build and deployment** > **Source**: set to **GitHub Actions**.
- Recommended: **Rules** > **Rulesets** (or **Branches** > **Branch protection**) for `main`, requiring the **Typecheck, build and smoke test** check to pass before merging.

The site is served at `https://adityaxsahni.github.io/my-portfolio/`.

## Project Structure

```text
src/
  App.tsx                  Main portfolio page and content data
  main.tsx                 React entry point
  styles.css               Main visual system
  reference-overrides.css  Reference-inspired visual overrides
public/
  profile.png              Profile portrait
tests/
  smoke.spec.ts            Playwright smoke tests run in CI
.github/
  workflows/ci.yml         CI: typecheck, build, smoke test
  workflows/deploy.yml     CD: CI, then deploy to GitHub Pages
  dependabot.yml           Weekly dependency update PRs
```

## Repository

[github.com/Adityaxsahni/my-portfolio](https://github.com/Adityaxsahni/my-portfolio)
