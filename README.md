# [Daniil Guchua’s portfolio](https://daniilguchua.github.io/daniilgportfolio/)

Personal portfolio built with [Astro](https://astro.build), React, and GSAP.

## Stack

- **Astro 5** — static site generation, content collections (MDX), island architecture
- **React 19** — interactive components (skill graph, etc.)
- **GSAP + ScrollTrigger** — scroll animations, parallax, reveals
- **Tailwind CSS v4** — utility layer on top of a custom design system
- **react-force-graph-2d** — force-directed skill visualization
- **TypeScript** throughout

## Running locally

```sh
git clone https://github.com/daniilguchua/daniilgportfolio.git
cd daniilgportfolio
npm ci
npm run dev
```

Use Node.js 22 to match GitHub Actions. Open [the local portfolio](http://localhost:4321/daniilgportfolio/). In an existing clean checkout, switch to main and run `git pull --ff-only`, then `npm ci` and `npm run dev`.

## Editing the site

- Edit the introduction and experience in `src/components/Hero.astro` and `Experience.astro`.
- The case study index is in `src/pages/projects/index.astro`. See `src/data/caseStudies.ts`, the G2 pages in that directory under projects, and the Axiom MDX file in `src/content/projects/`.
- Keep the interactive dashboard and Slack examples fictional. Check `src/data/pulseWatchDemo.ts` and `src/components/ChurnAlertExample.astro` when editing them.
- Keep internal links under the configured Astro base path. Pushing to main triggers the Pages build and deployment in `.github/workflows/deploy.yml`. Verify the homepage, experience link and project pages after deployment.

## Building

```sh
npm run build
npm run preview
```

Production output goes to `dist/`.

## Structure

```
src/
  components/   # Astro + React components
  content/      # MDX project case studies
  data/         # skill tree data
  layouts/      # base layout
  pages/        # routes
  styles/       # global CSS / design system
public/         # static assets (images, favicon, resume)
```
