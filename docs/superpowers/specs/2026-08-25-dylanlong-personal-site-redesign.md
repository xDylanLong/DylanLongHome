# Dylan Long Personal Site Redesign

## Goal

Turn the current single-page Chinese personal landing page into an English-first, bilingual personal site for Dylan Long, founder of SnapSnap, with separate Home, Projects, About, and Contact routes.

## Audience and message

The first screen should make three things immediately clear: Dylan Long founded the AI company SnapSnap; he has built AI products for social-media workflows and enterprise AI enablement; and he is currently experimenting with a personal-media account. The site should feel like a living maker portfolio rather than a corporate brochure.

## Information architecture

- `/`: concise hero, profile statement, social links, selected projects, and a route CTA.
- `/projects`: 2026 open-source repositories plus all important non-open-source / internal landing projects in a responsive card grid.
- `/about`: SnapSnap founder story, AI product work, enterprise enablement, and creator exploration, supported by generated scene illustrations.
- `/contact`: email and social channels as the primary conversion surface.
- Shared header: badge logo, Home, Projects, About, Contact, language switch, ambient audio control.
- Shared footer: badge mark, social buttons, email, and route links.

## Visual system

Retain the existing hand-drawn surf identity: sand-paper background, blue-gray ocean ink, orange accent, thin charcoal outlines, and the existing gecko badge. Use the badge image as the site mark and favicon. Project cards use CSS Grid at three columns on desktop, two on tablet, and one on mobile; cards vary in tint and illustration treatment without introducing a second accent palette.

## Interaction and accessibility

- English is the initial language regardless of browser locale; the toggle switches all visible copy to Chinese and persists the choice in localStorage.
- Ocean ambience is opt-in because browsers block autoplay. The control exposes play/pause state and remains keyboard accessible.
- The surfboard cursor is decorative, stays active when reduced motion is preferred, and falls back to the system pointer only on touch devices where a custom pointer is unavailable.
- All external social and project links open in a new tab with `rel="noreferrer"`; internal navigation uses route links.
- Responsive layouts collapse explicitly below 768px; cards, nav, controls, and contact links remain usable on mobile.

## Content and assets

- Reuse `/public/dylanlong-character-surf.png` and `/public/dylanlong-pet-badge.png`.
- Add reference-style icons sourced from the user-provided `xiao-gecko-illustrations` repository.
- Generate four new raster illustrations in the current surf-paper style: alternate surf action, Mac-on-board work scene, SnapSnap café team meeting, and a product / wave scene.
- Use the exact email `xdylanlong@gmail.com`.
- Keep social URLs centralized in `app/site-data.ts`; use the reference repository's social asset set and profile URL values when available, with clear constants for later edits.
- Public GitHub cards are limited to repositories created or actively worked on in calendar year 2026. Private and non-open-source cards may include older work when it is still relevant to the personal site.

## Verification gates

- `pnpm build`
- `pnpm test`
- `pnpm lint`
- `pnpm dev` followed by HTTP checks for `/`, `/projects`, `/about`, and `/contact`.
- Rendered HTML checks for English default copy, Chinese toggle controls, project count, exact email, asset paths, and removal of the old “approach” and “statement” modules.
