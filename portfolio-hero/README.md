# Portfolio Hero

A full-screen personal portfolio hero built with Next.js 14 (App Router), React 18, TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## What to customize

- **Name & contact** — `components/glass-hero.tsx` (nav brand text, `mailto:` CTA link) and `app/layout.tsx` (metadata).
- **Portrait images** — swap `public/images/Base_image_desktop.png` and `public/images/Reveal_image_desktop.png` for your own pixel-aligned 16:9 pair. The two placeholders included here share the same silhouette so the reveal mask lines up; replace both together.
- **Headline & tagline copy** — `components/glass-hero.tsx`.
- **About / Projects / Research / Notes content** — `app/page.tsx` (`LEARNING`, `PROJECT_GROUPS`, `RESEARCH_INTERESTS`, `RESEARCH_ENGAGEMENTS`, `NOTES`).

## Notes

- Nav links scroll to same-page sections (`#about`, `#projects`, `#research`, `#notes`). Swap the `href`s in `NAV_LINKS` for separate routes if you'd rather split them into pages.
- Respects `prefers-reduced-motion` throughout (entrance animation and the cursor-reveal easing both collapse to instant).
