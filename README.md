# Hridya Munjal — Scrapbook Portfolio (v3)

**Live:** https://hridyamunjal.github.io/portfolio-scrapbook/

A hand-made, scroll-choreographed portfolio for data-science and quant-finance roles.
Built on Vite + React 19 + TypeScript + Tailwind CSS v4 + Framer Motion.

The design system was reverse-engineered from a scrapbook-style reference portfolio
(the one featured at killerportfolio.com/by/jackie-zhang). It was then re-authored with original
artwork, copy and interactions, using the content from the previous version of this site
(`../Portfolio`, left untouched).

## Run locally

```bash
npm install
npm run dev
npm test
npm run build && npm run preview
```

## What was reverse-engineered

| Reference pattern | Measured | This site |
|---|---|---|
| Dark desk + paper stocks + one ink | `#212121` / `#F5E1CD` / `#E35342` | `--color-desk` `#1e1c1a`, `--color-paper` `#f4e3cf`, `--color-ink` `#e04e39` + the old site's green as a highlighter |
| Hand / tall serif / mono type mix | Gochi Hand, Awesome Serif, Departure Mono | Gochi Hand + Caveat, Instrument Serif, JetBrains Mono, DM Sans body |
| Scribble hover states on the nav | per-link scribble | circle, underline, zigzag, and box strokes drawn with `pathLength` |
| Framed hero "device" with grid paper | tablet-style frame | spiral-bound ledger notebook, avatar sticker, candlestick + bell-curve doodles |
| Stamp-tile side rails | decorative icon column | quant-themed rubber stamps (σ, ∫, candles, ₹, chai, palm…) with scroll parallax |
| Torn notes travel to centre on scroll | sticky scroll sequence | notes fan out under the notebook, stack, then peel off; metric cards drift past |
| Draggable "cutting board" of work | drag images | cutting mat with rulers; each project card is a live SVG chart drawn from the project's own numbers; click opens a case file |
| Bio photo peeking out, drag to reveal | drag + mask | polaroid tucked under the mat. Pull it out, then drag the washi tape to wipe from illustration to photo |
| "What I look for" checklist that sketches | fill-in drawing | each tick draws part of a rising chart, flag and star, ending in an "it's a match" stamp |
| Hand-drawn footer object + marquee | doodle + ticker | doodled computer that copies the `curl …/secret` easter egg |

Added beyond the reference: experience as itemised **thermal receipts**, education as
**boarding passes** with a scroll-drawn route, skills as **label-maker tape**, and achievements
**pinned to a corkboard**.

## Structure

```
src/
├── data/content.ts          # every word on the site, typed
├── lib/utils.ts             # pure helpers (seeded tilt, clock, checklist state, scroll windows)
├── hooks/                   # useClock, useMediaQuery
├── components/
│   ├── doodles/             # Draw (self-drawing stroke), Stamps, HeroDoodles, ProjectViz
│   ├── ui/                  # Nav, StampRails, Sticker, Polaroid, TornNote, ProjectModal, Loader, SectionTitle
│   └── sections/            # Hero, Manifesto, Work, About, Experience, Journey, Toolkit, Connect, Footer
public/
├── resume.pdf
└── secret                   # plain-text easter egg for `curl -s <site>/secret`
```

## Optional

- Add the two remaining loader greetings to `GREETINGS` once confirmed.

## Accessibility & motion

- Every drag interaction has a click or keyboard fallback (cards open on click/Enter, polaroid
  pulls out on Enter, tape wipe moves with arrow keys).
- `prefers-reduced-motion` turns off the loader, the scroll choreography (notes render as a static row),
  and the doodle draw-ins.
- Dragging on the cutting mat is enabled only for fine pointers ≥ 768px; touch devices get tap-to-open.

## Deploying

Every push to `main` runs `.github/workflows/deploy.yml`, which tests, builds and publishes to GitHub Pages.
The build sets `GITHUB_PAGES=true`, so Vite serves from `/portfolio-scrapbook/`. Local dev and preview still
serve from `/`. If you move to a custom domain, drop that `base` and update `PROFILE.siteUrl`.
