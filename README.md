# Aditya Kumar · Portfolio

[![CI/CD](https://github.com/Adityaxsahni/my-portfolio/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/Adityaxsahni/my-portfolio/actions/workflows/ci-cd.yml)
[![Live site](https://img.shields.io/badge/live-adityaxsahni.github.io%2Fmy--portfolio-c7ff00?labelColor=050505)](https://adityaxsahni.github.io/my-portfolio/)

The personal portfolio of **Aditya Kumar**, a 4th-year B.Tech CSE (Artificial Intelligence) student at Government Engineering College, Gopalganj, based in Patna, Bihar. It shows my projects in AI and full-stack development, my education, my skills, and how to reach me.

**Live site:** https://adityaxsahni.github.io/my-portfolio/

Built with React, TypeScript and Vite, tested with Playwright, and deployed to GitHub Pages automatically by GitHub Actions.

---

## Contents

- [What's on the site](#whats-on-the-site)
- [Featured projects](#featured-projects)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Editing the content](#editing-the-content)
- [Testing](#testing)
- [CI/CD](#cicd)
- [Deploying to GitHub Pages](#deploying-to-github-pages)
- [Project structure](#project-structure)
- [Contact](#contact)

## What's on the site

| Section | What it shows |
|---|---|
| **Home** | Name, short introduction and portrait |
| **Play** | A small pixel-art platform game built on an HTML canvas: jump over bugs and collect code fragments |
| **About** | Who I am, what I build and what I'm learning now |
| **Experience** | My degree, and my AI and full-stack project work |
| **Skills** | Languages, web and backend, AI/ML, and data, tools and CS fundamentals |
| **Work** | Six featured projects, each with a description, tech tags, a code link and a live demo where one exists |
| **Contact** | Email, GitHub and LinkedIn |

**Design and accessibility**

- Bold editorial design: black and white with a lime accent, condensed display type and monospace labels
- Responsive layout for desktop, tablet and mobile, with a mobile menu
- Fixed navigation that highlights the current section
- Reveal-on-scroll animations, turned off for visitors who prefer reduced motion
- Labelled buttons and canvas for screen readers; the game has touch controls on phones

**Game controls**

| Key | Action |
|---|---|
| ← → or A D | Move |
| Space, ↑ or W | Jump |
| Esc | Pause |

On touch screens, use the on-screen arrows and the **Jump** button.

## Featured projects

| Project | What it is | Stack | Links |
|---|---|---|---|
| **CivicPulse** | AI pothole and civic-issue reporting with deduplication, priority scoring, hotspot maps and a city dashboard | Next.js, Prisma, PostgreSQL, YOLO, FastAPI | [Code](https://github.com/Adityaxsahni/road-pothole-civic-issue-detector) · [Live](https://civicpulse-9nkf.onrender.com) |
| **NoteMind** | RAG study assistant: answers questions from your notes with page citations, and generates quizzes | FastAPI, pgvector, Redis, Next.js | [Code](https://github.com/Adityaxsahni/notemind) |
| **ITMS Gopalganj** | AI traffic management prototype for Gopalganj, Bihar | Computer vision, AI | [Code](https://github.com/Adityaxsahni/ITMS-Gopalganj-demo) · [Live](https://adityaxsahni.github.io/ITMS-Gopalganj-demo/) |
| **Bharat Open World** | 3D open-world browser game set on India's Konkan coast | three.js, Blender, JavaScript | [Code](https://github.com/Adityaxsahni/bharat-open-world) |
| **CropCare** | Offline Android app that detects crop leaf diseases and gives advice in Hindi and English | TensorFlow, TFLite, React Native | [Code](https://github.com/Adityaxsahni/cropcare) |
| **FamilyLive Connect** | System design and backend for real-time family location sharing | NestJS, PostgreSQL, Redis, WebSockets | [Code](https://github.com/Adityaxsahni/familylive-connect) |

All repositories: https://github.com/Adityaxsahni?tab=repositories

## Tech stack

| Area | Tools |
|---|---|
| Framework | [React 19](https://react.dev/) with TypeScript |
| Build tool | [Vite 6](https://vite.dev/) |
| Styling | Plain CSS (`src/styles.css`, `src/reference-overrides.css`) |
| Icons | [Lucide React](https://lucide.dev/) |
| Game | HTML Canvas with `requestAnimationFrame` |
| Testing | [Playwright](https://playwright.dev/) |
| CI/CD | GitHub Actions and Dependabot |
| Hosting | GitHub Pages |

## Getting started

**Requirements:** Node.js 18, 20 or 22+ (CI uses Node 20) and npm.

```bash
git clone https://github.com/Adityaxsahni/my-portfolio.git
```

```bash
cd my-portfolio
```

```bash
npm install
```

```bash
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173. The page reloads as you edit files.

## Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with hot reload |
| `npm run typecheck` | Checks the TypeScript code for errors |
| `npm run build` | Type-checks, then builds the production site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder locally |
| `npm run test:e2e` | Runs the Playwright smoke tests against the built site |

## Editing the content

Almost all the text on the site lives in data arrays at the top of [`src/App.tsx`](src/App.tsx):

| To change | Edit |
|---|---|
| Experience and education | the `experience` array |
| Skills | the `skillGroups` array |
| Projects | the `projects` array (`code` is the repo link; `live` is optional) |
| Hero, About, stats and contact text | the JSX further down in `App.tsx` |
| Portrait | replace `public/profile.png` |
| Page title and SEO description | `index.html` |
| Colours and fonts | the CSS variables at the top of `src/styles.css` (`--ink`, `--paper`, `--accent`) |

If you add or remove projects, update the expected list in `tests/smoke.spec.ts` too, or the tests will fail.

## Testing

The Playwright smoke tests in [`tests/smoke.spec.ts`](tests/smoke.spec.ts) open the built site in Chromium, at desktop size and as a phone (Pixel 7), and check that:

- every section (home, play, about, experience, skills, work, contact) renders with no console errors
- all six project cards are shown, and each links to its GitHub repository
- the portrait image loads and the GitHub and email links are present

Run them locally:

```bash
npm run build
```

```bash
npx playwright install chromium
```

```bash
npm run test:e2e
```

## CI/CD

Every push and pull request to `main` runs the [CI/CD workflow](.github/workflows/ci-cd.yml):

```text
push / pull request
        │
        ├── Type check & build ──┐
        │                        ├──► Deploy to GitHub Pages (main only)
        └── Smoke tests ─────────┘
```

1. **Type check & build:** `npm run typecheck` and `npm run build`, then the build is packaged for Pages.
2. **Smoke tests:** the Playwright tests above. If they fail, the HTML report is attached to the run for 7 days.
3. **Deploy:** runs only for `main`, and only when both jobs pass, so a broken change never reaches the live site.

Pull requests run steps 1 and 2 but never deploy. You can also start the workflow by hand from the **Actions** tab (**Run workflow**).

[Dependabot](.github/dependabot.yml) opens update pull requests weekly for npm packages and monthly for GitHub Actions. Each one runs the full test suite before you merge it.

## Deploying to GitHub Pages

Deployment is automatic: merge or push to `main` and the site updates within a few minutes.

One-time setup, already done for this repository: in **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**.

The workflow sets Vite's base path from the repository name (`BASE_PATH=/my-portfolio/`), so the site works at `https://adityaxsahni.github.io/my-portfolio/`. If you fork or rename the repository, it adjusts automatically.

## Project structure

```text
my-portfolio/
├── .github/
│   ├── workflows/ci-cd.yml   Build, test and deploy pipeline
│   └── dependabot.yml        Automatic dependency updates
├── public/
│   └── profile.png           Portrait
├── src/
│   ├── App.tsx               Page layout and all content data
│   ├── Game.tsx              The canvas platform game
│   ├── main.tsx              React entry point
│   ├── styles.css            Main design system
│   └── reference-overrides.css  Visual refinements and project-card styles
├── tests/
│   └── smoke.spec.ts         Playwright smoke tests
├── index.html                HTML shell, title and meta tags
├── playwright.config.ts      Test config (desktop and mobile)
├── vite.config.ts            Vite config (base path from BASE_PATH)
└── package.json              Scripts and dependencies
```

## Contact

- **Email:** [adityacsc99@gmail.com](mailto:adityacsc99@gmail.com)
- **GitHub:** [@Adityaxsahni](https://github.com/Adityaxsahni)
- **LinkedIn:** [Aditya Sahani](https://www.linkedin.com/in/aditya-sahani-446b662a8/)

---

© 2026 Aditya Kumar
