# CSS Modules Migration + Search Overlay Fix

**Date:** 2026-05-19  
**Project:** acme-lamp-and-sign (Next.js App Router)  
**Scope:** Migrate all component CSS out of `globals.css` into co-located CSS Module files; fix the search overlay display bug.

---

## Goal

Replace the monolithic `globals.css` component styles with three co-located CSS Module files — one per client component. No visual change: every font, size, color, spacing value, and breakpoint is preserved exactly. The search overlay display bug is fixed as part of the migration.

---

## Constraints

- All `font-size`, `font-family`, `color`, spacing, `z-index`, and `@media` breakpoint values are copied verbatim — zero design deviation.
- Tailwind remains in place. `@tailwind` directives and `:root` CSS variables stay in `globals.css`.
- No new dependencies (no `clsx`, no `classnames`).
- No new pages or routes.

---

## File Structure

```
src/
  app/
    globals.css              ← stripped to tokens + body only
  components/
    Header.tsx               ← updated: import + className refs
    Header.module.css        ← NEW: all nav/* styles + nav breakpoints
    Footer.tsx               ← updated: import + className refs
    Footer.module.css        ← NEW: all footer/* + .eyebrow styles + footer breakpoints
    SearchOverlay.tsx        ← updated: import + className refs
    SearchOverlay.module.css ← NEW: all search-panel/* + search-backdrop/* + panel breakpoints
```

---

## globals.css After Migration

Keeps only:
1. `@tailwind base/components/utilities` directives
2. `:root {}` block with all CSS custom properties (design tokens)
3. `@layer base { body { ... } }` with font, color, font-size, line-height, antialiasing

All `.nav*`, `.footer*`, `.search-panel*`, `.search-backdrop*`, `.eyebrow`, `.btn--brass` rules are removed.

---

## Naming Convention: BEM → camelCase

One consistent rule applied everywhere:

| Pattern | Rule | Example |
|---------|------|---------|
| `__` separator | drop, camelCase next word | `.nav__inner` → `.navInner` |
| `-` in name | camelCase | `.nav__brand-mark` → `.navBrandMark` |
| `--` modifier | suffix camelCase | `.nav__link--active` → `.navLinkActive` |
| Root block with `-` | camelCase | `.search-panel` → `.searchPanel` |
| Modifier on root | suffix | `.search-panel--open` → `.searchPanelOpen` |

**JSX pattern for conditional modifier:**
```tsx
className={`${styles.searchPanel} ${open ? styles.searchPanelOpen : ""}`}
```

**JSX pattern for static multi-class:**
```tsx
className={`${styles.searchPanelRow} ${styles.searchPanelRowProduct}`}
```

---

## Search Overlay Bug Fix

**Root cause:** Search overlay styles defined outside `@layer components` in `globals.css`. Tailwind's layer ordering and Next.js CSS bundling can reorder stylesheets, causing `.search-panel--open`'s `transform: translateY(0)` to be overridden, leaving the panel locked off-screen at `translateY(-100%)`.

**Fix:** CSS Modules styles are injected as scoped `<style>` tags by Next.js — they don't participate in `@layer` ordering, eliminating the conflict.

**Hardening in `SearchOverlay.module.css`:** Add `visibility` transition so the panel is fully inert when closed (not just off-screen):

```css
.searchPanel {
  /* ...all existing properties preserved verbatim... */
  transform: translateY(-100%);
  visibility: hidden;
  transition: transform 0.32s ease-in-out, visibility 0s 0.32s;
}

.searchPanelOpen {
  transform: translateY(0);
  visibility: visible;
  transition: transform 0.32s ease-in-out, visibility 0s 0s;
}
```

The `visibility` delay: instant on open (0s), deferred on close (0.32s — waits for slide animation to finish before hiding).

---

## Responsive Breakpoints

Each module file contains its own `@media` blocks. Breakpoints are copied verbatim:

- `@media (max-width: 1200px)` — nav/footer padding reduction
- `@media (max-width: 1024px)` — nav collapses to hamburger, footer stacks
- `@media (max-width: 640px)` — compact spacing across all panels
- `@media (max-width: 380px)` — smallest nav bar (nav only)

Panel breakpoints (`search-panel__inner`, `search-panel__body`, etc.) stay in `SearchOverlay.module.css`. Nav breakpoints stay in `Header.module.css`. Footer breakpoints stay in `Footer.module.css`.

---

## Eyebrow Class

`.eyebrow` is currently a global class used in `Footer.tsx`. After migration it becomes `.eyebrow` inside `Footer.module.css`. `SearchOverlay.tsx` uses its own `.searchPanelEyebrow` (already a distinct BEM class `.search-panel__eyebrow`), so there is no cross-component dependency.

---

## What Does NOT Change

- All font values (`font-family`, `font-size`, `font-weight`, `letter-spacing`, `line-height`)
- All color values (hex literals and `var()` references)
- All spacing (`padding`, `margin`, `gap`)
- All layout (`display`, `grid-template-columns`, `flex`)
- All animation (`transform`, `transition`, `will-change`)
- All z-index values
- All breakpoint pixel values
- All SVG icons in component JSX
- All component logic (state, effects, handlers)
- `layout.tsx` — unchanged
- `tailwind.config.ts` — unchanged
- `postcss.config.mjs` — unchanged
