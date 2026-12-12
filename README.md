# Mohammed Farhan - portfolio

Personal site built with Next.js 16, React 19, TypeScript and Tailwind v4.

```bash
npm install
npm run dev          # http://localhost:3000
```

It runs with no environment variables.

## Where things live

| To change | Edit |
|---|---|
| Name, links, email, resume, section switches | `portfolio.config.ts` |
| Experience, projects, hackathons, skills, education, blog, highlights | `src/data/` |
| Photos, screenshots, resume PDF | `public/` |
| What is still missing | `PLACEHOLDERS.md` (kept locally, not in the repo) |

The order of items in each data file is the order on the page.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run lint` / `npm run typecheck` | Checks |
| `npm run refresh-stats` | Re-saves the LeetCode, Codeforces, CodeChef and GitHub fallback numbers |
| `npm run refresh-music` | Fills in album titles and covers from Spotify |

## Optional environment variables

Put these in `.env.local`, which is never committed.

| Variable | Adds |
|---|---|
| `GITHUB_TOKEN` (`read:user`) | Live contribution graph. Without it the saved one is shown. |
| `NEXT_PUBLIC_SITE_URL` | Site address for the share card and sitemap |
| `VERCEL_ANALYTICS_TOKEN` | Visitor count in the footer |

## Credit

Based on [Paras-ydv/portfolio](https://github.com/Paras-ydv/portfolio), MIT licensed. The original
licence is kept in `LICENSE`.
