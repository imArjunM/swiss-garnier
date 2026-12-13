# Swiss Garniers — Corporate Website

Production website for Swiss Garniers Group of Companies, built with React, TypeScript and Vite. It has real-time 3D (Three.js), scroll-driven motion (GSAP) and a custom illustration system in the brand colours.

## Stack

| Area | Technology |
| --- | --- |
| Framework | React 18 + TypeScript, Vite 5 |
| Routing | React Router 6 (clean URLs, lazy-loaded pages) |
| Motion | GSAP 3 + ScrollTrigger (respects `prefers-reduced-motion`) |
| 3D | Three.js, loaded on demand; the site works without WebGL |
| Validation | Zod (enquiry form) |
| Fonts | Space Grotesk, Inter and JetBrains Mono, self-hosted through `@fontsource` |
| SEO | Per-route titles, descriptions and canonicals, Organization JSON-LD, prerendered HTML, sitemap.xml, robots.txt, 301s from the old site's URLs |
| Enquiries | `api/enquiry.ts` serverless function → Resend email, routed by enquiry type |

## Getting started

```bash
npm install
npm run dev            # http://localhost:5173
```

## Production build

```bash
npm run build                      # type-check + build to dist/
npx playwright install chromium    # one-time, for prerendering
npm run prerender                  # writes static HTML for every route + sitemap.xml
```

Deploy `dist/`:

- **Vercel (recommended).** Import the repository. `vercel.json` already configures the SPA rewrites, security headers, long-term asset caching and 301 redirects from `/index.php/...`. The `api/enquiry.ts` function deploys automatically. Set the build command to `npm run build && npm run prerender`.
- **Netlify or any static host.** Upload `dist/`. `public/_redirects` covers the redirects and SPA fallback. Host the enquiry endpoint separately and point `VITE_ENQUIRY_ENDPOINT` at it.

`npm run build:preview` produces `dist-preview/index.html`, a single self-contained file (hash routing, demo form) for offline review.

## Environment variables

Copy `.env.example` to `.env`.

| Variable | Where | Purpose |
| --- | --- | --- |
| `VITE_SITE_URL` | build | Canonical domain used in links and the sitemap (default `https://swissgarnier.com`) |
| `VITE_ENQUIRY_ENDPOINT` | build | Where the form posts (default `/api/enquiry`) |
| `RESEND_API_KEY` | server | Resend API key |
| `ENQUIRY_FROM` | server | Verified sender, e.g. `Swiss Garniers <enquiries@swissgarnier.com>` |
| `ENQUIRY_TO_DOMESTIC` / `ENQUIRY_TO_EXPORT` / `ENQUIRY_TO_CORPORATE` | server | Inboxes for each enquiry type (comma-separated for several recipients) |

## Project structure

```
src/
  data/content.ts        ← all copy, figures, plants, regions: edit content here
  pages/                 ← one file per route
  components/            ← layout, shared UI, interactive sections, icons
  illustrations/         ← brand illustration system (isometric SVG scenes)
  three/                 ← 3D scenes (lazy-loaded) and land-mask data for the globe
  lib/                   ← motion hooks, metadata, page setup
  styles/global.css      ← design tokens and styles
api/enquiry.ts           ← serverless enquiry handler
scripts/prerender.mjs    ← static prerender + sitemap
public/                  ← logo, icons, OG image, robots, redirects
```

## Brand

- Magenta `#D91182` (primary accent) and blue `#1B1899` (secondary), taken from the official logo
- Deep indigo `#0C0B22` for dark sections, `#F7F6FB` for light sections
- Official logo: `src/lib/logo.webp` and `public/logo.webp`

## Content to add when available

The site contains only information already published by the company. These items can be added in `src/data/content.ts` (or as new sections) once supplied and approved:

- Leadership names, titles, portraits and biographies (About page)
- Chairman's message
- Certificate list with issuing authority, plant, validity and PDF (Quality page; documentation is currently offered on request)
- Corporate and branch office addresses, phone numbers and email addresses (Contact page)
- Exact plant addresses, plus dosage forms and capacity per plant
- Year of each milestone after 2006 (Our journey)
- Measured sustainability targets and results (CSR & ESG)
- News, press releases and downloadable reports (Resources)
- Facility photography and drone footage. The `Media` component accepts any illustration today and can be extended to take photographs.
