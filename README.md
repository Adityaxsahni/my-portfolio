# Aditya Kumar Portfolio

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

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys the portfolio whenever changes are pushed to `main`. It can also be started manually from the GitHub Actions tab.

In the repository settings, set **Pages** > **Build and deployment** > **Source** to **GitHub Actions**. The workflow configures the Vite base path from the repository name, so this project is served correctly at `https://adityaxsahni.github.io/my-portfolio/`.

## Project Structure

```text
src/
  App.tsx                  Main portfolio page and content data
  main.tsx                 React entry point
  styles.css               Main visual system
  reference-overrides.css  Reference-inspired visual overrides
public/
  profile.png              Profile portrait
```

## Repository

[github.com/Adityaxsahni/my-portfolio](https://github.com/Adityaxsahni/my-portfolio)

## CI/CD

Every push and pull request to `main` runs the [CI/CD workflow](.github/workflows/ci-cd.yml):

1. **Type check & build**: `npm run typecheck` and `npm run build`.
2. **Smoke tests**: Playwright opens the built site on desktop and mobile and checks that every section renders without console errors, the six project cards link to GitHub, and the portrait and contact links load.
3. **Deploy**: only on `main`, and only if both jobs above pass, the build is published to GitHub Pages.

Pull requests run steps 1 and 2 but never deploy. Dependabot opens weekly update PRs for npm packages and monthly ones for GitHub Actions.

Run the tests locally:

```bash
npm run build
npx playwright install chromium
npm run test:e2e
```
