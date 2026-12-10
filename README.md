# Any Code Into Anything

**Your code has a story. Tell it.**

RepoReel turns any public GitHub repository into a polished, cinematic project showcase. Paste a repository URL and get an instant visual story with project stats, its tech stack, recent commits, and a shareable reel-style presentation.

## Live demo

https://sagafm29-star.github.io/Reporeel/

## Features

- **Instant repo lookup** — paste a GitHub URL; no account or API key required for public repositories.
- **Project spotlight** — repository description, stars, forks, default branch and file count.
- **Tech stack breakdown** — language distribution visualized as clean progress bars.
- **Recent activity** — latest commit messages, authors and dates.
- **Shareable presentation** — copy a link with the repository pre-filled.
- **Responsive design** — designed for desktop and mobile.
- **Privacy-friendly** — repository data is fetched directly from GitHub's public API in your browser.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploy

The included GitHub Actions workflow builds the Vite app and deploys it to GitHub Pages whenever changes are pushed to `main`.

If this is the first deployment, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. Then open the **Actions** tab and check the latest deployment run.

## Tech

React · Vite · GitHub REST API · Lucide

## Current scope

RepoReel supports public repositories. GitHub's unauthenticated API rate limits apply. Private repository support and downloadable video export are not included in this first version.

---

Built by **SagfAnimation**. Made for people who ship.
