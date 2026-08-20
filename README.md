# Shrinivas G — Portfolio

A dark, premium, recruiter-focused portfolio built with React, Vite, Tailwind CSS
and Framer Motion.

## Running it locally

You need [Node.js](https://nodejs.org) 18 or newer installed.

```bash
# 1. Unzip the project, then move into it
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`) — open that in
your browser. The page hot-reloads as you edit files.

### Building for deployment

```bash
npm run build
```

This outputs a production-ready static site into `dist/`. You can deploy that
folder as-is to Vercel, Netlify, GitHub Pages, or any static host. To preview
the production build locally before deploying:

```bash
npm run preview
```

## Project structure

```
src/
├── components/     # All UI sections (Hero, About, Skills, Projects, etc.)
├── data/
│   └── portfolio.js  # ALL content lives here — edit this file to update text,
│                      # projects, links, stats, timeline entries, etc.
├── App.jsx          # Assembles the page from sections
├── main.jsx         # React entry point
└── index.css         # Design tokens (colors, fonts) + global styles
```

## Before you publish this

Search the project for `[Add` to find every placeholder that still needs real
information — nothing was invented on your behalf. These live almost entirely
in `src/data/portfolio.js`:

- `profile.email`, `profile.links.github/linkedin/kaggle`
- Each project's `github` URL
- Missing project details (RetailMind AI's problem/approach/model/results,
  the Hospital Digital Twin's model/results, "Key Insights" for each project)
- `research` object (problem, dataset, methodology, findings — currently all
  placeholders since no research work was specified)
- `timeline` entries — internship dates, certification date, and the
  hackathon/competition entry
- `platforms` URLs (GitHub, Kaggle, LinkedIn)

Quick way to find them all:

```bash
grep -rn "\[Add" src/data/portfolio.js
```

## Notes on design choices

- **Fonts:** Space Grotesk (headings), Inter (body), JetBrains Mono (data
  points, labels, section eyebrows) — loaded from Google Fonts in `index.html`.
- **Color tokens** live in `src/index.css` under `@theme` (Tailwind v4 syntax).
  Change `--color-cyan`, `--color-bg`, etc. there to retheme the whole site.
- **Analytics section** uses inline SVG placeholder charts — swap the
  `BarPlaceholder` / `LinePlaceholder` / `DonutPlaceholder` components in
  `src/components/Analytics.jsx` for real chart exports or screenshots when
  you have dashboards to show.
- Respects `prefers-reduced-motion`; all interactive elements have visible
  keyboard focus states.
# protfolio
