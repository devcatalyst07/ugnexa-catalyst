# Ugnexa Catalyst Technology Group — Company Website

A static company portfolio built with **React 18 + TypeScript + Vite**.
The visual language is derived directly from the approved brand mark:
blue→cyan segmented ring, ink wordmark, green terminal cursor and catalyst
arrow, calibration ticks, corner brackets, and monospace code-comment accents.

## Run locally

```bash
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Editing content

All copy that repeats or will change lives in **`src/data/content.ts`**:
services, process stages, technology layers, project records, differentiators,
audience tracks, regions, and contact details. Editing that file updates the
site — no component changes needed.

- **Add a real project**: replace an entry in `projects` (set `status` to
  `'Case study'` and it renders in green like the placeholders).
- **Contact email**: `contact.email` (currently the inquiries address from the
  company profile). Used by the CTA and footer `mailto:` links.
- **Founders**: names, roles, condensed summaries, focus tags, and full-bio
  paragraphs live in the `founders` array in `content.ts`; photos in
  `public/founders/`.
- **Client workspace section**: copy and feature list live in
  `src/components/ClientPlatform.tsx` — link the platform's real URL to this
  section when it goes public.
- **Social links**: `socialLinks` at the top of `src/components/Footer.tsx` —
  point the `href` values at real profiles.

## Structure

```
public/                     logo assets (icon, transparent icon, lockup)
src/
  data/content.ts           all repeatable content (single source of truth)
  hooks/useInView.ts        one-shot IntersectionObserver hook
  styles/global.css         design tokens + all section styles + responsive
  components/               one component per section
    Nav, Hero, Intro, Founders, MissionVision, Services, Process,
    ClientPlatform, TechEcosystem, Solutions, WhyUgnexa, Tracks, CTA, Footer
```

## Future expansion

The app is a plain component tree with content externalized, so adding routes
(blog, case studies, careers, client portal) means introducing a router
(`react-router-dom`), moving the current sections into a `HomePage` component,
and adding pages alongside — nothing needs rebuilding. Fonts are self-hosted
via `@fontsource` (IBM Plex Sans / Mono), so there is no external font CDN
dependency.

## Accessibility & motion

Keyboard focus is visible throughout, interactive components use proper
ARIA states, and every animation (hero ring, typed CTA, rail draw, cursor
blink) is disabled under `prefers-reduced-motion`.
