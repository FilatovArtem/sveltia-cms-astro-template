# Sveltia CMS + Astro — Cinematic Portfolio Template

Cinematic landing page template for music video assistant directors (or any visual artist), inspired by Star Wars aesthetics. Astro + Tailwind on the frontend, Sveltia CMS + Cloudflare Workers OAuth on the editing side. Fully static, deployable to Vercel or Cloudflare Pages.

[![Astro](https://img.shields.io/badge/Astro-4-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Astro 4](https://astro.build) -- static site generator with islands architecture |
| Styling | [Tailwind CSS 3](https://tailwindcss.com) -- utility-first CSS |
| CMS | [Sveltia CMS](https://github.com/sveltia/sveltia-cms) -- Git-based headless CMS |
| Auth | [Cloudflare Workers](https://workers.cloudflare.com) -- OAuth proxy for CMS |
| Hosting | [Vercel](https://vercel.com) or [Cloudflare Pages](https://pages.cloudflare.com) -- static deployment with auto-deploy |

## Features

- **Star Wars crawl** -- 3D perspective hero animation (pure CSS)
- **Interactive starfield** -- canvas-based parallax star background with mouse tracking
- **CMS-managed content** -- all text, contacts, and portfolio items editable via web UI
- **Dark cinematic theme** -- deep blacks, gold accents, glassmorphism sections
- **Mobile-first responsive** -- works across all screen sizes
- **Zero client-side JS** -- except starfield canvas and CMS admin

## Getting Started as a Template

1. Click "Use this template" on GitHub (or clone + re-init git).
2. Install and run locally:
   ```bash
   npm install
   npm run dev   # http://localhost:4321
   ```
3. Configure the CMS backend:
   - Edit `public/admin/config.yml`
   - Set `backend.repo` to `YOUR_USERNAME/YOUR_REPO`
   - Set `backend.base_url` to your OAuth Worker URL (see next section)
4. Deploy:
   - **Vercel**: import repo, framework "Astro", no other settings needed
   - **Cloudflare Pages**: framework "Astro", build command `npm run build`, output `dist`

## OAuth Worker Setup

GitHub OAuth Apps don't support PKCE. Both Decap CMS and Sveltia CMS explicitly reject PKCE auth with the GitHub backend. The minimal fix is an OAuth proxy — a tiny Cloudflare Worker that handles the three-legged OAuth dance server-side and posts the token back to the CMS window.

Steps:

1. Register a GitHub OAuth App at <https://github.com/settings/developers>:
   - **Homepage URL**: `https://your-deployed-site.com`
   - **Authorization callback URL**: `https://your-worker.workers.dev/callback`
2. Deploy a Cloudflare Worker. A minimal reference implementation: <https://github.com/sveltia/sveltia-cms-auth>
3. In the Worker's env vars, set:
   - `GITHUB_CLIENT_ID` = from step 1
   - `GITHUB_CLIENT_SECRET` = from step 1
4. Put the Worker URL into `public/admin/config.yml` → `backend.base_url`

Links:
- Sveltia CMS docs: <https://github.com/sveltia/sveltia-cms>
- Reference OAuth auth worker: <https://github.com/sveltia/sveltia-cms-auth>

## Content Structure

```
src/data/        JSON: hero, about, experience, contacts (single-record pages)
src/content/     Markdown: clips, ads (collection-based, one file per item)
public/images/   Static assets (uploaded via CMS or manually)
public/admin/    Sveltia CMS admin panel + config
```

## Project Structure

```
src/
├── components/      # StarField, Navbar
├── content/         # Clips, ads collections (markdown)
│   └── config.ts    # Content Collections schema
├── data/            # JSON content (hero, about, experience, contacts)
├── layouts/         # Base layout with meta tags
├── pages/           # Index page
└── styles/          # Global CSS, crawl animation
public/
├── admin/           # Sveltia CMS (config + entry point)
├── images/          # Static assets
└── favicon.svg
```

## Customization

- **Colors**: `tailwind.config.mjs` → `theme.extend.colors` (tokens: `dark`, `accent-gold`, `text-primary`, `text-secondary`)
- **Fonts**: system stack by default; override in `src/styles/global.css`
- **Crawl animation**: `src/styles/global.css` → `@keyframes crawl` + `.crawl-text`
- **Starfield density**: `src/components/StarField.astro` → constants at top

## Technical Highlights

### Git-based CMS without Netlify

The challenge: Sveltia CMS (and its predecessor Decap CMS) was originally designed for Netlify hosting. Moving to Vercel removes the built-in Netlify Identity + Git Gateway, leaving only two real auth options: PKCE or an external OAuth proxy.

**Why not PKCE:** GitHub OAuth Apps don't support PKCE. Both Decap CMS and Sveltia CMS explicitly reject PKCE auth with GitHub backend -- this is a protocol-level limitation, not a bug.

**The solution:** a minimal OAuth proxy on Cloudflare Workers. The Worker handles the three-legged OAuth dance with GitHub (authorize -> callback -> token exchange) and `postMessage`s the access token back to the CMS window. The main site stays fully static; no server runtime, no serverless functions inside the Astro app.

Result: every CMS save -> commit to `main` -> auto-deploy. Round-trip from edit to live is ~30 seconds.

### Performance budget

- **Zero hydration by default** -- Astro ships only HTML and CSS for every section except the interactive starfield canvas
- **CSS-only crawl animation** -- hero uses `@keyframes` with `transform3d`, no JavaScript
- **Static output** -- no Vercel adapter needed; the entire site is pre-rendered HTML at build time
- **2000-star canvas** -- single `requestAnimationFrame` loop, parallax via mouse delta, no DOM updates per frame

### Why Sveltia over Decap

Same config format, same admin UI, but Sveltia is ~5x smaller (300KB vs 1.5MB), actively maintained, and has working GitHub auth via the OAuth proxy pattern. Drop-in replacement -- one line change in `admin/index.html`.

## Content Management

The site uses Sveltia CMS with GitHub OAuth for content editing.

**Admin panel:** `https://<domain>/admin/`

Editable sections:
- Hero text (Star Wars crawl)
- About (photo, bio)
- Portfolio clips (title, artist, year, thumbnail, video link)
- Ads (title, client, year, thumbnail, video link)
- Experience (collaborations list)
- Contacts (email, social links)

Every save in CMS creates a commit in the repo, triggering auto-deploy.

## License

[MIT](LICENSE)
