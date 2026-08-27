# Dylan Long Personal Site Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an English-first bilingual SnapSnap founder portfolio with separate routes, a current-year open-source plus all-relevant-private project grid, social contact surfaces, ambient ocean audio, custom surf cursor, and new hand-drawn scene assets.

**Architecture:** Keep the existing vinext / Next App Router setup. Move shared content into `app/site-data.ts`, render each route through small page entrypoints, and isolate language, audio, and cursor behavior in client components. Keep visual styling in the existing global CSS so the site remains dependency-free.

**Tech Stack:** Next 16, React 19, vinext, TypeScript, Tailwind CSS v4 import, CSS Grid, Web Audio API, generated PNG assets.

**Spec:** `docs/superpowers/specs/2026-08-25-dylanlong-personal-site-redesign.md`

## Global Constraints

- Default visible language is English; Chinese is opt-in through the language toggle.
- Use the existing sand / ocean / orange surf palette and gecko badge identity.
- Keep the exact email `xdylanlong@gmail.com`.
- Do not reintroduce the deleted work-style and product/content statement modules.
- Only 2026 public GitHub projects are eligible for open-source cards; non-open-source and internal landing projects may be included regardless of age.
- Desktop projects use three columns, tablet two, mobile one.
- Ocean audio is user-triggered and low volume; no autoplay.
- Preserve unrelated files and do not change branch state.

### Task 1: Centralize site content and add route entrypoints

**Files:**
- Create: `app/site-data.ts`
- Create: `app/components/site-chrome.tsx`
- Modify: `app/page.tsx`
- Create: `app/projects/page.tsx`
- Create: `app/about/page.tsx`
- Create: `app/contact/page.tsx`

- [ ] Define the project records, social records, translation strings, and page copy in `app/site-data.ts`.
- [ ] Filter public GitHub cards to 2026 projects only and include the approved internal / private landing projects separately.
- [ ] Add shared header/footer and route-aware nav in `app/components/site-chrome.tsx`.
- [ ] Replace the old one-page sections with the new Home route and selected project cards.
- [ ] Add the full project grid, About route, and Contact route.
- [ ] Confirm old `statement-section`, `approach-section`, and `#approach` markup no longer renders.

### Task 2: Add bilingual client behavior and ambient controls

**Files:**
- Create: `app/components/language-provider.tsx`
- Create: `app/components/ocean-audio.tsx`
- Create: `public/surfboard-cursor.svg`
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`

- [ ] Implement English-first localStorage language state with accessible `aria-pressed` toggle.
- [ ] Implement low-volume Web Audio ocean ambience with explicit play/pause and cleanup on unmount.
- [ ] Apply the surfboard cursor only to pointer-capable devices, with a normal cursor fallback.
- [ ] Update metadata, favicon, document language, and global interactive states.

### Task 3: Add generated surf and SnapSnap scene assets

**Files:**
- Add: `public/dylanlong-surf-action.png`
- Add: `public/dylanlong-mac-surf.png`
- Add: `public/snap-snap-cafe-team.png`
- Add: `public/dylanlong-product-wave.png`

- [ ] Generate each illustration from the existing surf image as a style reference.
- [ ] Inspect each output for style continuity, usable composition, no accidental text, and no watermark.
- [ ] Copy final assets into `public/` and wire them into Home / About / Projects cards.

### Task 4: Redesign responsive styling and social UI

**Files:**
- Modify: `app/globals.css`
- Add: reference social SVG assets under `public/social/`

- [ ] Implement the new header, hero, project cards, route sections, contact blocks, footer, audio control, and language control.
- [ ] Add responsive rules for 3/2/1 card columns and mobile navigation spacing.
- [ ] Add reduced-motion and touch-device fallbacks.
- [ ] Verify button contrast, focus rings, one-line desktop CTAs, and external link affordances.

### Task 5: Update tests and verify the real runtime

**Files:**
- Modify: `tests/rendered-html.test.mjs`

- [ ] Update SSR assertions for English-first metadata, routes, email, project count, social URLs/assets, and deleted modules.
- [ ] Run `pnpm build`.
- [ ] Run `pnpm test`.
- [ ] Run `pnpm lint`.
- [ ] Run `pnpm dev` and probe all four routes with HTTP requests.
- [ ] Check `git diff --check` and report any remaining limitations, especially browser autoplay behavior.
