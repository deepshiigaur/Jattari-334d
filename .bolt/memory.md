# Project memory

## Product intent & audience

- Community portal for Jattari (locality in Uttar Pradesh, India, pin code 334).
- Multi-page site: Home, Jattari 334d, Explore, Markets & Malls, Projects, Contact, Sitemap, detail pages, 404.
- Features: interactive maps, detailed local guides, animated components.
- Audience: residents, visitors, and prospective investors/shoppers.

## Brand personality & voice

- Royal, premium, culturally rooted — "royal blue, gold, maroon" palette implies heritage/pride tone.
- Production-grade polish, not cookie-cutter.

## Visual design & UX direction

- Theme: royal blue, gold, maroon.
- Stack: Vite + React, Tailwind CSS, Lucide React icons, Framer Motion for animation.
- Path alias: `@/` → `src/` (prefer over deep relative imports).
- Reusable components in use: `Layout`, `Reveal`, `StaggerGroup`, `LazyImage`, `PageBanner`, Hero sections.
- Page transitions: opacity fade in `Layout` with `initial={false}` (no first-load animation).
- Scroll reveal: Framer Motion `whileInView` with `once: true` — reliable for content already in viewport on mount.
- Hero/banner pattern: parent section `min-h-screen` / `min-h-[52vh]` with absolute `inset-0` image container; use explicit heights, never `aspect-auto` (invalid Tailwind class that collapses height).
- `LazyImage` must handle full-fill (absolute parent) case without relying on aspect classes.

## Decisions, constraints & rationale

- Do not install extra UI/icon packages beyond what the template provides (Tailwind, Lucide React, Framer Motion already available).
- `Reveal`/`StaggerGroup` switched from `useInView`+`animate` to `whileInView`: IntersectionObserver only fires on changes, so in-view-on-mount content got stuck at `opacity:0` during route transitions.
- `AnimatePresence mode="wait"` with y-slide removed from `Layout`: blocked new page mount until old exit completed; replaced with quick opacity fade so navigation mounts promptly.
- `PageBanner` replaced `LazyImage aspect="aspect-auto"` with direct `<img>` filling absolute parent — fixes zero-height banner collapse on inner pages.
- `.bolt/prompt` holds authoritative global instructions (beautiful/non-cookie-cutter, JSX+Tailwind+Lucide, `@/` alias) — not restated here.

## Open questions & assumptions

- Detail pages (markets, projects) content sources/model still inferred from structure — confirm if CMS or static JSON data layer is intended.
- Interactive map provider (Google Maps embed vs. Leaflet vs. static) not yet confirmed — currently inferred from "interactive maps" requirement.
- Whether multi-language support (Hindi/regional) is needed for the Jattari audience is unconfirmed.
- 404 page design/behavior not explicitly specified — currently functional placeholder.