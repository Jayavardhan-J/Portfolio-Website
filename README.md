# Jayavardhan Jogottu — Portfolio

A fully animated personal portfolio for a **Quantitative Developer & Backend Engineer**, designed as a **live trading terminal**. The career is rendered as an interactive equity curve, the tech stack scrolls as a Bloomberg-amber ticker tape, and projects are presented as instrument cards — all in a dark, P&L-colored terminal aesthetic.

> Design thesis: don't make it look like a portfolio — make it read like the systems Jayavardhan builds.

## Stack

- **Vite 6** + **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** (CSS-first `@theme` tokens, `@tailwindcss/vite`)
- **Framer Motion** — scroll reveals, entrance sequences, magnetic + layout animations
- **Lenis** — smooth scrolling (auto-disabled under `prefers-reduced-motion`)
- **lucide-react** — SVG icons (no emoji)

## Run

```bash
npm install
npm run dev        # http://localhost:5180
npm run build      # typecheck + production build → dist/
npm run preview    # serve the production build
```

> The dev server runs on **5180** on purpose — ports 5173/5174 are taken by the
> TradePro app, and TradePro's service worker hijacks 5173. See `vite.config.ts`.

## Design system

Defined once in [`src/index.css`](src/index.css) via Tailwind `@theme`:

| Token | Value | Meaning |
| --- | --- | --- |
| `void` / `panel` | `#05070A` / `#0B0F16` | near-black surfaces (never pure black) |
| `mint` | `#2DD4A7` | P&L gain — the primary accent |
| `amber` | `#FFB020` | Bloomberg-amber — data / highlights |
| `down` | `#FF5470` | P&L loss |
| Display / Body / Mono | Space Grotesk / Inter / JetBrains Mono | three type roles |

## Structure

```
src/
├── data/            # all content (edit here — no JSX needed)
│   ├── profile.ts       name, thesis, quote stats, career milestones
│   ├── skills.ts        skill groups
│   ├── projects.ts      project instrument cards
│   ├── experience.ts    role, alpha pipeline, achievement, education
│   └── ticker.ts        the ticker-tape symbols
├── lib/             # motion variants, smooth-scroll, section registry
├── hooks/           # useLenis, useActiveSection, useClock
├── components/
│   ├── layout/      TopBar, SectionRail, TickerTape, Crosshair, ScrollProgress, Footer
│   ├── sections/    Hero, About, Skills, Projects, Track, Contact
│   ├── viz/         EquityCurve (the signature), AmbientCandles, Sparkline
│   └── ui/          Panel, SectionHeader, InstrumentCard, Magnetic, Reveal, Typewriter
└── App.tsx
```

### Editing content

All copy lives in `src/data/*`. To add a project, append to `projects.ts`. To
re-plot the hero equity curve, edit `milestones` in `profile.ts` (each milestone
has a `y` value from 0–100 that sets its height on the curve).

## Accessibility

- `prefers-reduced-motion` respected globally (Lenis off, animations snap to final state)
- Visible mint keyboard focus rings; equity-curve nodes are focusable buttons
- Semantic landmarks, descriptive `aria-label`s, 4.5:1+ text contrast on dark
- No horizontal scroll; tested at 375 / 768 / 1024 / 1440

## Deploy

Static SPA — any host works (Vercel, Netlify, GitHub Pages, Cloudflare Pages):

```bash
npm run build      # outputs dist/
```

On Vercel/Netlify, set **build command** `npm run build` and **output dir** `dist`.
No SPA rewrite rule is needed (single page; navigation is in-page anchors).
