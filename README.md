# BEDIA — Engineering Portfolio

A responsive, GitHub-ready portfolio foundation for documenting the BEDIA engineering research project.

## Current project state

BEDIA is currently in the **Planning & Research** stage. The website intentionally contains no fabricated hardware specifications, measurements, experiment results, or validation claims.

## Technology

- React + TypeScript
- Vite
- React Router
- Markdown content files parsed with `marked`
- Lucide icons
- Plain CSS design system (no paid UI framework)

This stack is lightweight, free to develop with, and can be deployed as a static site to GitHub Pages.

## Run locally

Install Node.js (LTS), then:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

Build and preview:

```bash
npm run build
npm run preview
```

## Content management

Research articles live in `src/content/research/` as Markdown files. Add a `.md` file there using this format:

```md
---
title: "Your article title"
category: "Fundamentals"
date: "2026-12-15"
status: "Researching"
summary: "A short description of the article."
---

## Section heading

Write your research here. Add references and explain uncertainty.
```

The Research page reads these files automatically at build time. Use relative image paths from `public/` (for example `/images/your-diagram.png`). Add images to `public/images/`.

For future content types (engineering logs, experiments, components, software modules and validation reports), use the reusable templates in `src/content/templates/`. Keep actual observations separate from expectations and plans.

## Add content

1. Create a Markdown file in `src/content/research/`.
2. Add frontmatter fields: `title`, `category`, `date`, `status`, `summary`.
3. Write the article below the frontmatter.
4. Put images or PDFs in `public/images/` or `public/resources/`.
5. Run `npm run dev` and check the Research page.
6. Commit the change to Git.

The initial template includes example research topics marked as planned/researching, not completed research.

## GitHub setup (beginner-friendly)

Create a GitHub repository named `bedia-project-website`. On a computer, or with a mobile Git client / GitHub's web interface, upload the extracted project folder (not the ZIP file) and commit it. If using a terminal:

```bash
git init
git add .
git commit -m "chore: create BEDIA website foundation"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/bedia-project-website.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Never commit passwords, API keys, or private tokens.

## GitHub Pages deployment

1. Push the project to GitHub.
2. In repository **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.
3. Add the workflow below (already included in `.github/workflows/deploy.yml`).
4. Push to `main`. GitHub Actions builds and publishes the `dist/` folder.
5. If the repository name is not `bedia-project-website`, update `base` in `vite.config.ts` to match the repository path.

The site uses hash-based routing (`/#/research`) so direct navigation and refreshes work on GitHub Pages without a custom server. GitHub Pages is free for public repositories and works well for this static portfolio. Its limitations: no built-in database, server-side API, private admin panel, or dynamic upload interface. A future CMS or backend would require a separate service. For the current documentation-first project, static Markdown is simpler and avoids paid infrastructure.

## Suggested commit history

- `chore: create BEDIA website foundation`
- `feat: add responsive navigation and homepage`
- `feat: add research library`
- `docs: add first engineering research notes`
- `feat: add experiment documentation template`

## Project structure

See `docs/ARCHITECTURE.md` for the route map, folder responsibilities, content model and extension guidance.
