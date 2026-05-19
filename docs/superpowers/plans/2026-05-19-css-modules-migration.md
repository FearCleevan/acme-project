# CSS Modules Migration + Search Overlay Fix Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Move all component styles out of `globals.css` into co-located CSS Module files, and fix the search overlay display bug via proper scoping and `visibility` transition hardening.

**Architecture:** Three new `*.module.css` files co-located with their component. `globals.css` is stripped to design tokens + body rule only. All BEM class names are renamed to camelCase in the module files. No values change — every font, size, color, spacing, and breakpoint is preserved verbatim.

**Tech Stack:** Next.js App Router, CSS Modules (built-in to Next.js, no install needed), TypeScript, Tailwind CSS (directives kept in globals.css)

---

## File Map

| File | Action | Responsibility |
|------|--------|----------------|
| `src/app/globals.css` | Modify | Keep only: `@tailwind` directives, `:root` tokens, `@layer base { body }` |
| `src/components/Header.module.css` | Create | All `.nav*` styles + nav `@media` breakpoints |
| `src/components/Header.tsx` | Modify | Import module, replace all `className` string literals with `styles.*` refs |
| `src/components/Footer.module.css` | Create | All `.footer*` + `.eyebrow` styles + footer `@media` breakpoints |
| `src/components/Footer.tsx` | Modify | Import module, replace all `className` string literals with `styles.*` refs |
| `src/components/SearchOverlay.module.css` | Create | All `.search-panel*` + `.search-backdrop*` styles + panel `@media` breakpoints + visibility fix |
| `src/components/SearchOverlay.tsx` | Modify | Import module, replace all `className` string literals with `styles.*` refs |

---

## Naming Convention Reference

| Global BEM class | Module key |
|---|---|
| `.nav` | `.nav` |
| `.nav__inner` | `.navInner` |
| `.nav__brand` | `.navBrand` |
| `.nav__brand-mark` | `.navBrandMark` |
| `.nav__brand-amp` | `.navBrandAmp` |
| `.nav__brand-sub` | `.navBrandSub` |
| `.nav__links` | `.navLinks` |
| `.nav__link` | `.navLink` |
| `.nav__link--active` | `.navLinkActive` |
| `.nav__actions` | `.navActions` |
| `.nav__icon-btn` | `.navIconBtn` |
| `.nav__icon-btn--active` | `.navIconBtnActive` |
| `.nav__menu-btn` | `.navMenuBtn` |
| `.nav__bar` | `.navBar` |
| `.eyebrow` | `.eyebrow` |
| `.footer` | `.footer` |
| `.footer-news` | `.footerNews` |
| `.footer-news__inner` | `.footerNewsInner` |
| `.footer-news__title` | `.footerNewsTitle` |
| `.footer-news__lede` | `.footerNewsLede` |
| `.footer-news__label` | `.footerNewsLabel` |
| `.footer-news__row` | `.footerNewsRow` |
| `.footer-news__input` | `.footerNewsInput` |
| `.footer-news__btn` | `.footerNewsBtn` |
| `.footer-news__msg` | `.footerNewsMsg` |
| `.footer__grid` | `.footerGrid` |
| `.footer__brand-mark` | `.footerBrandMark` |
| `.footer__brand-amp` | `.footerBrandAmp` |
| `.footer__brand-desc` | `.footerBrandDesc` |
| `.footer__address` | `.footerAddress` |
| `.footer__address-title` | `.footerAddressTitle` |
| `.footer__address-body` | `.footerAddressBody` |
| `.footer__phone` | `.footerPhone` |
| `.footer__title` | `.footerTitle` |
| `.footer__link` | `.footerLink` |
| `.footer__link--accent` | `.footerLinkAccent` |
| `.footer__bottom` | `.footerBottom` |
| `.search-backdrop` | `.searchBackdrop` |
| `.search-backdrop--open` | `.searchBackdropOpen` |
| `.search-panel` | `.searchPanel` |
| `.search-panel--open` | `.searchPanelOpen` |
| `.search-panel__inner` | `.searchPanelInner` |
| `.search-panel__field` | `.searchPanelField` |
| `.search-panel__mark` | `.searchPanelMark` |
| `.search-panel__input` | `.searchPanelInput` |
| `.search-panel__clear` | `.searchPanelClear` |
| `.search-panel__close` | `.searchPanelClose` |
| `.search-panel__body` | `.searchPanelBody` |
| `.search-panel__results` | `.searchPanelResults` |
| `.search-panel__eyebrow` | `.searchPanelEyebrow` |
| `.search-panel__list` | `.searchPanelList` |
| `.search-panel__row` | `.searchPanelRow` |
| `.search-panel__row--product` | `.searchPanelRowProduct` |
| `.search-panel__row-icon` | `.searchPanelRowIcon` |
| `.search-panel__row-term` | `.searchPanelRowTerm` |
| `.search-panel__row-tag` | `.searchPanelRowTag` |
| `.search-panel__thumb` | `.searchPanelThumb` |
| `.search-panel__row-body` | `.searchPanelRowBody` |
| `.search-panel__row-title` | `.searchPanelRowTitle` |
| `.search-panel__row-meta` | `.searchPanelRowMeta` |
| `.search-panel__row-price` | `.searchPanelRowPrice` |
| `.search-panel__chips` | `.searchPanelChips` |
| `.search-panel__chip` | `.searchPanelChip` |
| `.search-panel__see-all` | `.searchPanelSeeAll` |
| `.search-panel__nomatch` | `.searchPanelNomatch` |
| `.btn--brass` | `.btnBrass` |

---

## Task 1: Strip `globals.css` to Tokens Only

**Files:**
- Modify: `src/app/globals.css`

- [ ] **Step 1: Start the dev server and note the current state**

```bash
cd acme-lamp-and-sign
npm run dev
```

Open `http://localhost:3000` in a browser. Confirm the nav, footer, and page all render. This is the baseline. Keep the browser open throughout all tasks.

- [ ] **Step 2: Replace the entire contents of `globals.css`**

Replace `src/app/globals.css` with this exact content — all component rules are removed, only tokens and body remain:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --parchment:   #FAF5EC;
  --parchment-2: #F2EBDB;
  --parchment-3: #E8DEC5;
  --charcoal:    #1E2022;
  --iron:        #2D2F31;
  --iron-soft:   #4A4D50;
  --brass:       #C29B47;
  --brass-deep:  #9C7A2E;
  --green:       #2E4A3F;
  --green-deep:  #233830;
  --ink-rule:    rgba(45, 47, 49, 0.18);

  --serif: var(--font-serif, "Playfair Display", Georgia, serif);
  --sans:  var(--font-sans,  "Inter", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif);
  --mono:  var(--font-mono,  "JetBrains Mono", "IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace);

  --bg-dark:      #121412;
  --bg-light:     #f5efe0;
  --text-dark:    #1e221f;
  --text-light:   #9d9685;
  --border-muted: rgba(157, 150, 133, 0.2);
}

@layer base {
  body {
    background-color: var(--bg-dark);
    font-family: var(--sans);
    font-size: 17px;
    line-height: 1.55;
    color: var(--iron);
    -webkit-font-smoothing: antialiased;
  }
}
```

- [ ] **Step 3: Verify in browser**

The nav, footer, and search overlay will now be unstyled (expected — no component CSS exists yet). Confirm the page does not crash — only the visual styling is gone. The body background, font, and font-size from `@layer base` should still apply.

---

## Task 2: Create `Header.module.css` and Update `Header.tsx`

**Files:**
- Create: `src/components/Header.module.css`
- Modify: `src/components/Header.tsx`

- [ ] **Step 1: Create `src/components/Header.module.css` with the full content below**

```css
.nav {
  position: sticky;
  top: 0;
  z-index: 50;
  width: 100%;
  background: rgba(250, 245, 236, 0.92);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--ink-rule);
}

.navInner {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 32px;
  align-items: center;
  padding: 18px 48px;
  max-width: 1440px;
  margin: 0 auto;
}

.navBrand {
  display: flex;
  align-items: baseline;
  gap: 12px;
  text-decoration: none;
  cursor: pointer;
}

.navBrandMark {
  font-family: var(--serif);
  font-size: 24px;
  font-weight: 500;
  letter-spacing: -0.005em;
  color: var(--iron);
  display: flex;
  align-items: baseline;
  gap: 0;
}

.navBrandAmp {
  font-family: var(--serif);
  font-style: italic;
  color: var(--brass-deep);
  margin: 0 2px;
}

.navBrandSub {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--iron-soft);
}

.navLinks {
  display: flex;
  justify-content: center;
  gap: 36px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.navLink {
  font-family: var(--sans);
  font-size: 15px;
  font-weight: 500;
  color: var(--iron);
  text-decoration: none;
  min-height: 44px;
  padding: 6px 0;
  display: flex;
  align-items: center;
  position: relative;
  transition: color 0.2s ease-in-out;
}

.navLink:hover {
  color: var(--brass-deep);
}

.navLinkActive {
  color: var(--brass-deep);
}

.navLinkActive::after {
  content: "";
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--brass);
}

.navActions {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--iron);
}

.navIconBtn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 48px;
  min-height: 48px;
  border-radius: 50%;
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--iron);
  transition: background-color 0.2s ease-in-out;
}

.navIconBtn:hover {
  background: var(--parchment-2);
}

.navIconBtnActive {
  background: var(--iron);
  color: var(--parchment);
}

.navMenuBtn {
  display: none;
  align-items: center;
  justify-content: center;
  min-width: 48px;
  min-height: 48px;
  border-radius: 50%;
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--iron);
  position: relative;
  transition: background-color 0.2s ease-in-out;
}

.navMenuBtn:hover {
  background: var(--parchment-2);
}

.navBar {
  position: absolute;
  left: 14px;
  right: 14px;
  height: 1.5px;
  background: currentColor;
  transition: opacity 0.25s ease-in-out, transform 0.25s ease-in-out;
}

.navBar:nth-child(1) { top: 17px; }
.navBar:nth-child(2) { top: 23px; }
.navBar:nth-child(3) { top: 29px; }

@media (max-width: 1200px) {
  .navInner { padding: 16px 32px; gap: 20px; }
  .navLinks  { gap: 24px; }
}

@media (max-width: 1024px) {
  .navInner     { padding: 14px 24px; gap: 16px; }
  .navBrandMark { font-size: 22px; }
  .navBrandSub  { display: none; }
  .navLinks     { display: none; }
  .navMenuBtn   { display: flex; }
  .navActions   { gap: 4px; }
  .navIconBtn   { min-width: 44px; min-height: 44px; }
}

@media (max-width: 640px) {
  .navInner     { padding: 12px 16px; gap: 10px; }
  .navBrandMark { font-size: 19px; }
  .navActions   { gap: 0; }
  .navIconBtn   { min-width: 44px; min-height: 44px; }
}

@media (max-width: 380px) {
  .navInner     { padding: 10px 12px; }
  .navBrandMark { font-size: 17px; }
  .navIconBtn   { min-width: 40px; min-height: 40px; }
  .navMenuBtn   { min-width: 40px; min-height: 40px; }
}
```

- [ ] **Step 2: Replace the full contents of `src/components/Header.tsx`**

```tsx
"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SearchOverlay from "./SearchOverlay";
import styles from "./Header.module.css";

const NAV_LINKS = [
  { href: "/",         label: "Storefront" },
  { href: "/catalog",  label: "The Catalog" },
  { href: "/story",    label: "Our Story"   },
  { href: "/heritage", label: "Heritage"    },
  { href: "/contact",  label: "Contact"     },
];

export default function Header() {
  const pathname                    = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);

  const closeSearch  = useCallback(() => setSearchOpen(false), []);
  const toggleSearch = () => setSearchOpen(o => !o);

  return (
    <>
      <header className={styles.nav}>
        <div className={styles.navInner}>

          <Link href="/" className={styles.navBrand}>
            <span className={styles.navBrandMark}>
              Acme<span className={styles.navBrandAmp}>&</span>Lamp
            </span>
            <span className={styles.navBrandSub}>Est. for the long burn</span>
          </Link>

          <nav className={styles.navLinks} aria-label="Primary navigation">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`${styles.navLink}${pathname === href ? ` ${styles.navLinkActive}` : ""}`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className={styles.navActions}>

            <button
              className={`${styles.navIconBtn}${searchOpen ? ` ${styles.navIconBtnActive}` : ""}`}
              aria-label="Search the catalog"
              aria-expanded={searchOpen}
              onClick={toggleSearch}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.6" />
                <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>

            <button className={styles.navIconBtn} aria-label="Your account">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="10" cy="7" r="3.2" stroke="currentColor" strokeWidth="1.6" />
                <path d="M3.5 17c1.4-3.2 4-4.6 6.5-4.6S15.1 13.8 16.5 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>

            <button className={styles.navIconBtn} aria-label="Cart">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 4.5h2.2l1.7 9.5a1.6 1.6 0 001.6 1.3h7.2a1.6 1.6 0 001.6-1.3l1.2-6.4H6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="8.5" cy="18" r="1.1" fill="currentColor" />
                <circle cx="15"  cy="18" r="1.1" fill="currentColor" />
              </svg>
            </button>

            <button className={styles.navMenuBtn} aria-label="Open menu" aria-expanded="false">
              <span className={styles.navBar} />
              <span className={styles.navBar} />
              <span className={styles.navBar} />
            </button>

          </div>
        </div>
      </header>

      <SearchOverlay open={searchOpen} onClose={closeSearch} />
    </>
  );
}
```

- [ ] **Step 3: Verify in browser**

The nav should now look exactly as it did at the start of Task 1 baseline:
- Sticky parchment bar with blur
- Brand mark with brass italic ampersand
- Desktop nav links with hover underline
- Search/account/cart icon buttons
- Hamburger hidden on desktop, visible ≤1024px

If anything looks wrong, compare the CSS file against the naming convention table above — a mismatched class name is the most likely cause.

- [ ] **Step 4: Commit**

```bash
git add src/app/globals.css src/components/Header.tsx src/components/Header.module.css
git commit -m "refactor: migrate Header and strip globals.css to tokens"
```

---

## Task 3: Create `Footer.module.css` and Update `Footer.tsx`

**Files:**
- Create: `src/components/Footer.module.css`
- Modify: `src/components/Footer.tsx`

- [ ] **Step 1: Create `src/components/Footer.module.css` with the full content below**

```css
.eyebrow {
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--brass);
}

.footer {
  background-color: var(--charcoal);
  color: #B7B0A0;
  width: 100%;
}

.footerNews {
  background: linear-gradient(180deg, #2A2C2E 0%, var(--charcoal) 100%);
  border-bottom: 1px solid rgba(194, 155, 71, 0.18);
  padding: 80px 48px;
}

.footerNewsInner {
  max-width: 1440px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: center;
}

.footerNewsTitle {
  font-family: var(--serif);
  font-size: clamp(36px, 4vw, 60px);
  font-weight: 500;
  color: #F5EFE0;
  line-height: 1.1;
  margin-top: 16px;
}

.footerNewsLede {
  font-size: 19px;
  line-height: 1.6;
  color: #B7B0A0;
  max-width: 44ch;
  margin-top: 16px;
}

.footerNewsLabel {
  display: block;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #B7B0A0;
  margin-bottom: 10px;
}

.footerNewsRow {
  display: flex;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(194, 155, 71, 0.35);
  transition: border-color 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
}

.footerNewsRow:focus-within {
  border-color: var(--brass);
  box-shadow: 0 0 0 3px rgba(194, 155, 71, 0.18);
}

.footerNewsInput {
  flex: 1;
  min-width: 0;
  background: transparent;
  font-family: var(--sans);
  font-size: 18px;
  color: #F5EFE0;
  padding: 18px 22px;
  min-height: 64px;
  border: none;
  outline: none;
}

.footerNewsInput::placeholder {
  color: #82796A;
  font-style: italic;
}

.footerNewsBtn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 28px;
  min-height: 64px;
  background: var(--brass);
  color: var(--charcoal);
  font-family: var(--sans);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.02em;
  border: none;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s ease-in-out, color 0.2s ease-in-out;
}

.footerNewsBtn:hover {
  background: var(--brass-deep);
  color: #F5EFE0;
}

.footerNewsMsg {
  margin-top: 12px;
  min-height: 18px;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #82796A;
}

.footerGrid {
  max-width: 1440px;
  margin: 0 auto;
  padding: 80px 48px 56px;
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 1fr;
  gap: 48px;
  border-bottom: 1px solid rgba(194, 155, 71, 0.18);
}

.footerBrandMark {
  font-family: var(--serif);
  font-size: 28px;
  font-weight: 500;
  color: #F5EFE0;
}

.footerBrandAmp {
  font-family: var(--serif);
  font-style: italic;
  color: var(--brass-deep);
  margin: 0 3px;
}

.footerBrandDesc {
  font-size: 14px;
  line-height: 1.7;
  color: #9D9685;
  max-width: 32ch;
  margin-top: 14px;
}

.footerAddress {
  margin-top: 36px;
}

.footerAddressTitle {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--brass);
  margin-bottom: 10px;
}

.footerAddressBody {
  font-style: normal;
  font-size: 14px;
  line-height: 1.7;
  color: #9D9685;
}

.footerPhone {
  display: block;
  color: var(--brass);
  padding-top: 4px;
}

.footerTitle {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--brass);
  margin-bottom: 22px;
}

.footerLink {
  display: block;
  padding: 8px 0;
  color: #E8E2D3;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s ease-in-out;
}

.footerLink:hover {
  color: var(--brass);
}

.footerLinkAccent {
  color: var(--brass);
  margin-top: 8px;
}

.footerBottom {
  max-width: 1440px;
  margin: 0 auto;
  padding: 24px 48px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #82796A;
}

@media (max-width: 1200px) {
  .footerNews   { padding: 64px 32px; }
  .footerGrid   { padding: 72px 32px 40px; }
  .footerBottom { padding: 24px 32px; }
}

@media (max-width: 1024px) {
  .footerNews      { padding: 56px 24px; }
  .footerNewsInner { grid-template-columns: 1fr; gap: 32px; }
  .footerGrid      { grid-template-columns: 1fr 1fr; gap: 36px; padding: 56px 24px 40px; }
  .footerBottom    { padding: 24px; }
}

@media (max-width: 640px) {
  .footerNews      { padding: 48px 20px; }
  .footerNewsRow   { flex-direction: column; }
  .footerNewsInput { font-size: 16px; min-height: 56px; }
  .footerNewsBtn   { min-height: 52px; justify-content: center; }
  .footerGrid      { grid-template-columns: 1fr; gap: 32px; padding: 48px 20px 32px; }
  .footerBottom    { flex-direction: column; gap: 12px; text-align: center; padding: 24px 20px; }
}
```

- [ ] **Step 2: Replace the full contents of `src/components/Footer.tsx`**

```tsx
"use client";

import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>

      <section className={styles.footerNews}>
        <div className={styles.footerNewsInner}>

          <div>
            <div className={styles.eyebrow}>A letter, not a marketing list</div>
            <h2 className={styles.footerNewsTitle}>
              Bench notes,<br />once a month.
            </h2>
            <p className={styles.footerNewsLede}>
              One letter each season, plus a head-start on the next crate of fifty.
              Real writing from the workshop. No promo codes shouted in all caps.
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()}>
            <label className={styles.footerNewsLabel}>Your email</label>
            <div className={styles.footerNewsRow}>
              <input
                type="email"
                className={styles.footerNewsInput}
                placeholder="you@homestead.co"
                aria-label="Email address for newsletter"
              />
              <button type="submit" className={styles.footerNewsBtn}>
                <span>Subscribe</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
            <div className={styles.footerNewsMsg}>
              We send one letter per season. Unsubscribe with one click, always.
            </div>
          </form>

        </div>
      </section>

      <div className={styles.footerGrid}>

        <div>
          <div className={styles.footerBrandMark}>
            Acme Lamp<span className={styles.footerBrandAmp}>&</span>Sign
          </div>
          <p className={styles.footerBrandDesc}>
            Antique lamp parts and porcelain signs, hand-spun in Pune and shipped
            from Adelaide. Liquidating fifty pieces at a time, until the workshop
            runs dry.
          </p>
          <div className={styles.footerAddress}>
            <div className={styles.footerAddressTitle}>Adelaide House</div>
            <address className={styles.footerAddressBody}>
              <span>14 Pirie Street, Crate Row 14</span><br />
              <span>Adelaide, SA 5000 — Australia</span>
              <span className={styles.footerPhone}>+61 8 7000 1873</span>
            </address>
          </div>
        </div>

        <div>
          <h3 className={styles.footerTitle}>Catalog</h3>
          <nav className="flex flex-col">
            <Link href="/catalog/lighting"  className={styles.footerLink}>Lighting Fixtures</Link>
            <Link href="/catalog/glass"     className={styles.footerLink}>Glass &amp; Chimneys</Link>
            <Link href="/catalog/burners"   className={styles.footerLink}>Burners &amp; Wicks</Link>
            <Link href="/catalog/signs"     className={styles.footerLink}>Advertising Signs</Link>
            <Link href="/catalog"           className={`${styles.footerLink} ${styles.footerLinkAccent}`}>The Full Catalog →</Link>
          </nav>
        </div>

        <div>
          <h3 className={styles.footerTitle}>The Workshop</h3>
          <nav className="flex flex-col">
            <Link href="/story"       className={styles.footerLink}>Our Story</Link>
            <Link href="/timeline"    className={styles.footerLink}>Heritage Timeline</Link>
            <Link href="/journal"     className={styles.footerLink}>Bench Notes (Journal)</Link>
            <Link href="/guide"       className={styles.footerLink}>Lamp-Lighting Guide</Link>
            <Link href="/restoration" className={styles.footerLink}>Restoration Services</Link>
          </nav>
        </div>

        <div>
          <h3 className={styles.footerTitle}>Service</h3>
          <nav className="flex flex-col">
            <Link href="/orders"    className={styles.footerLink}>Track your order</Link>
            <Link href="/contact"   className={styles.footerLink}>Contact a person</Link>
            <Link href="/shipping"  className={styles.footerLink}>Shipping &amp; Freight</Link>
            <Link href="/returns"   className={styles.footerLink}>30-Day Returns</Link>
            <Link href="/faq"       className={styles.footerLink}>FAQ</Link>
          </nav>
        </div>

      </div>

      <div className={styles.footerBottom}>
        <span>© 1873–2026 · Acme &amp; Lamp Co. · All marks honored.</span>
        <span>Crate No. 014 · Spring Release</span>
      </div>

    </footer>
  );
}
```

- [ ] **Step 3: Verify in browser**

Scroll to the bottom. The footer should look exactly as the baseline:
- Dark charcoal background
- Newsletter band with gold border input + Subscribe button
- 4-column grid (brand/address, Catalog, Workshop, Service) on desktop
- Stacks to 2-column at ≤1024px, 1-column at ≤640px
- Gold section titles, light link text, brass hover color
- Bottom strip with copyright and crate number

- [ ] **Step 4: Commit**

```bash
git add src/components/Footer.tsx src/components/Footer.module.css
git commit -m "refactor: migrate Footer to CSS Module"
```

---

## Task 4: Create `SearchOverlay.module.css`, Fix the Bug, and Update `SearchOverlay.tsx`

**Files:**
- Create: `src/components/SearchOverlay.module.css`
- Modify: `src/components/SearchOverlay.tsx`

- [ ] **Step 1: Create `src/components/SearchOverlay.module.css` with the full content below**

Note the two changes vs. the original CSS on `.searchPanel` and `.searchPanelOpen` — `visibility` and its transition delay. These fix the overlay display bug.

```css
.searchBackdrop {
  position: fixed;
  inset: 0;
  z-index: 998;
  background: rgba(30, 32, 34, 0.35);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease-in-out;
}

.searchBackdropOpen {
  opacity: 1;
  pointer-events: auto;
}

.searchPanel {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
  background: var(--parchment);
  border-bottom: 1px solid var(--ink-rule);
  box-shadow: 0 30px 60px -30px rgba(30, 32, 34, 0.35);
  transform: translateY(-100%);
  visibility: hidden;
  transition: transform 0.32s ease-in-out, visibility 0s 0.32s;
  max-height: 88vh;
  overflow-y: auto;
  will-change: transform;
}

.searchPanelOpen {
  transform: translateY(0);
  visibility: visible;
  transition: transform 0.32s ease-in-out, visibility 0s 0s;
}

.searchPanelInner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 28px 48px 40px;
}

.searchPanelField {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-bottom: 22px;
  border-bottom: 2px solid var(--iron);
}

.searchPanelMark {
  flex-shrink: 0;
  color: var(--iron);
  display: flex;
  align-items: center;
}

.searchPanelInput {
  flex: 1;
  min-width: 0;
  font-family: var(--serif);
  font-size: clamp(22px, 3vw, 32px);
  font-weight: 500;
  background: transparent;
  border: none;
  outline: none;
  color: var(--iron);
  padding: 8px 0;
}

.searchPanelInput::placeholder {
  color: var(--iron-soft);
  font-style: italic;
  font-weight: 400;
}

.searchPanelInput::-webkit-search-cancel-button,
.searchPanelInput::-webkit-search-decoration,
.searchPanelInput::-webkit-search-results-button,
.searchPanelInput::-webkit-search-results-decoration {
  -webkit-appearance: none;
  display: none;
}

.searchPanelInput::-ms-clear,
.searchPanelInput::-ms-reveal {
  display: none;
  width: 0;
  height: 0;
}

.searchPanelClear {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  border-radius: 50%;
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--iron-soft);
  flex-shrink: 0;
  transition: background-color 0.2s ease-in-out, color 0.2s ease-in-out;
}

.searchPanelClear:hover {
  background: var(--parchment-2);
  color: var(--iron);
}

.searchPanelClose {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 36px;
  padding: 0 14px;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--iron-soft);
  background: transparent;
  border: 1px solid var(--ink-rule);
  border-radius: 4px;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.2s ease-in-out;
}

.searchPanelClose:hover {
  background: var(--iron);
  color: var(--parchment);
  border-color: var(--iron);
}

.searchPanelBody {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 56px;
  padding-top: 28px;
}

.searchPanelResults {
  grid-column: 1 / -1;
}

.searchPanelEyebrow {
  display: block;
  margin-bottom: 16px;
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--brass-deep);
  font-weight: 500;
}

.searchPanelList {
  display: flex;
  flex-direction: column;
  gap: 2px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.searchPanelRow {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 12px;
  min-height: 56px;
  border-radius: 2px;
  border: 1px solid transparent;
  font-size: 15px;
  color: var(--iron);
  background: transparent;
  cursor: pointer;
  text-decoration: none;
  text-align: left;
  transition: background 0.15s ease-in-out, border-color 0.15s ease-in-out;
}

.searchPanelRow:hover {
  background: var(--parchment-2);
  border-color: var(--ink-rule);
}

.searchPanelRowIcon {
  color: var(--iron-soft);
  flex-shrink: 0;
}

.searchPanelRowTerm {
  flex: 1;
  font-family: var(--serif);
  font-size: 18px;
}

.searchPanelRowTag {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--iron-soft);
}

.searchPanelRowProduct {
  align-items: stretch;
  padding: 12px;
}

.searchPanelThumb {
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  background-color: var(--parchment-2);
  background-image: repeating-linear-gradient(
    45deg,
    var(--ink-rule) 0,
    var(--ink-rule) 1px,
    transparent 0,
    transparent 50%
  );
  background-size: 8px 8px;
  border: 1px solid var(--ink-rule);
}

.searchPanelRowBody {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.searchPanelRowTitle {
  font-family: var(--serif);
  font-size: 17px;
  font-weight: 500;
  color: var(--iron);
  line-height: 1.2;
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.searchPanelRowMeta {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--iron-soft);
}

.searchPanelRowPrice {
  font-family: var(--serif);
  font-size: 18px;
  color: var(--brass-deep);
  align-self: center;
  flex-shrink: 0;
}

.searchPanelChips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 28px;
}

.searchPanelChip {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 18px;
  font-size: 14px;
  font-weight: 500;
  border: 1px solid var(--ink-rule);
  background: var(--parchment-2);
  color: var(--iron);
  border-radius: 100px;
  text-decoration: none;
  transition: all 0.2s ease-in-out;
  cursor: pointer;
}

.searchPanelChip:hover {
  background: var(--iron);
  color: var(--parchment);
  border-color: var(--iron);
}

.searchPanelSeeAll {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  margin-top: 18px;
  font-family: var(--sans);
  font-weight: 600;
  font-size: 15px;
  color: var(--green);
  text-decoration: none;
  transition: color 0.2s ease-in-out;
}

.searchPanelSeeAll:hover {
  color: var(--green-deep);
}

.searchPanelSeeAll svg {
  transition: transform 0.2s ease-in-out;
}

.searchPanelSeeAll:hover svg {
  transform: translateX(4px);
}

.searchPanelNomatch {
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
  color: var(--iron-soft);
  font-size: 15px;
  line-height: 1.6;
}

.btnBrass {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 20px;
  font-family: var(--sans);
  font-size: 14px;
  font-weight: 600;
  color: var(--brass-deep);
  border: 1px solid var(--brass);
  background: transparent;
  text-decoration: none;
  transition: all 0.2s ease-in-out;
  cursor: pointer;
}

.btnBrass:hover {
  background: var(--brass);
  color: var(--charcoal);
}

@media (max-width: 1024px) {
  .searchPanelInner { padding: 22px 24px 32px; }
  .searchPanelBody  { grid-template-columns: 1fr; gap: 32px; }
}

@media (max-width: 640px) {
  .searchPanelInner    { padding: 16px 16px 24px; }
  .searchPanelField    { gap: 10px; padding-bottom: 16px; }
  .searchPanelInput    { font-size: 20px; padding: 4px 0; }
  .searchPanelClose    { min-height: 32px; padding: 0 10px; font-size: 10px; letter-spacing: 0.14em; }
  .searchPanelBody     { padding-top: 22px; gap: 26px; }
  .searchPanelRow      { padding: 12px 8px; font-size: 14px; }
  .searchPanelRowTerm  { font-size: 16px; }
  .searchPanelRowTitle { font-size: 16px; }
  .searchPanelThumb    { width: 48px; height: 48px; }
  .searchPanelChip     { font-size: 13px; padding: 0 14px; }
}
```

- [ ] **Step 2: Replace the full contents of `src/components/SearchOverlay.tsx`**

Note: `ProductRow` is a module-level function in the same file, so it can reference the `styles` import directly without being passed it as a prop.

```tsx
"use client";

import {
  useState, useRef, useEffect, useMemo, useCallback, type FormEvent,
} from "react";
import Link from "next/link";
import { CATALOG, type Product } from "@/lib/catalog";
import styles from "./SearchOverlay.module.css";

const SEED_RECENT = ["Aladdin burner", "Apricot tulip", "Coleman porcelain sign"];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ open, onClose }: Props) {
  const [q, setQ]           = useState("");
  const [recent, setRecent] = useState<string[]>(SEED_RECENT);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    } else {
      setQ("");
    }
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape" && open) onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return CATALOG
      .filter(p => [p.name, p.id, p.material, p.category, p.pattern]
        .some(f => f.toLowerCase().includes(term)))
      .slice(0, 5);
  }, [q]);

  const handleSubmit = useCallback((e: FormEvent) => {
    e.preventDefault();
    const term = q.trim();
    if (!term) return;
    setRecent(prev => [term, ...prev.filter(r => r !== term)].slice(0, 5));
    onClose();
  }, [q, onClose]);

  const handleRecentClick = (term: string) => {
    setQ(term);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleClear = () => {
    setQ("");
    inputRef.current?.focus();
  };

  const isTyping = q.trim() !== "";

  const collections = [
    { label: "Lighting fixtures →", href: "/catalog/lighting" },
    { label: "Glass & chimneys →",  href: "/catalog/glass"    },
    { label: "Burners & wicks →",   href: "/catalog/burners"  },
    { label: "Reproduction signs →", href: "/catalog/signs"   },
  ];

  return (
    <>
      <div
        className={`${styles.searchBackdrop} ${open ? styles.searchBackdropOpen : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={`${styles.searchPanel} ${open ? styles.searchPanelOpen : ""}`}
        role="dialog"
        aria-label="Search the catalog"
        aria-hidden={!open}
      >
        <div className={styles.searchPanelInner}>

          <form className={styles.searchPanelField} onSubmit={handleSubmit}>
            <span className={styles.searchPanelMark} aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.6" />
                <path d="M15.5 15.5L19 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </span>

            <input
              ref={inputRef}
              type="search"
              className={styles.searchPanelInput}
              placeholder="Search the catalog — burner number, pattern, SKU…"
              value={q}
              onChange={e => setQ(e.target.value)}
              autoComplete="off"
              aria-label="Search the catalog"
            />

            {isTyping && (
              <button
                type="button"
                className={styles.searchPanelClear}
                onClick={handleClear}
                aria-label="Clear search"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            )}

            <button type="button" className={styles.searchPanelClose} onClick={onClose}>
              esc
            </button>
          </form>

          <div className={styles.searchPanelBody}>
            {isTyping ? (

              <div className={styles.searchPanelResults}>
                <span className={styles.searchPanelEyebrow}>
                  {results.length === 0
                    ? `No matches for "${q.trim()}"`
                    : `${results.length} match${results.length !== 1 ? "es" : ""} for "${q.trim()}"`}
                </span>

                {results.length === 0 ? (
                  <div className={styles.searchPanelNomatch}>
                    <p>Nothing matched. Try a burner number (No. 2, Aladdin), a material (brass, glass, porcelain), or a SKU prefix (OL-, GS-, BR-, SG-).</p>
                    <Link href="/catalog" className={styles.btnBrass} onClick={onClose}>
                      Browse all 50 pieces →
                    </Link>
                  </div>
                ) : (
                  <>
                    <ul className={styles.searchPanelList}>
                      {results.map(p => (
                        <ProductRow key={p.id} product={p} showMaterial onClose={onClose} />
                      ))}
                    </ul>
                    <Link href="/catalog" className={styles.searchPanelSeeAll} onClick={onClose}>
                      <span>See all results</span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </>
                )}
              </div>

            ) : (

              <>
                <div>
                  <span className={styles.searchPanelEyebrow}>Recent Searches</span>
                  <ul className={styles.searchPanelList}>
                    {recent.map(term => (
                      <li key={term}>
                        <button
                          type="button"
                          className={styles.searchPanelRow}
                          onClick={() => handleRecentClick(term)}
                        >
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className={styles.searchPanelRowIcon}>
                            <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2" />
                            <path d="M7 4v3l2 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span className={styles.searchPanelRowTerm}>{term}</span>
                          <span className={styles.searchPanelRowTag}>recall</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className={styles.searchPanelEyebrow}>Jump to a Collection</span>
                  <div className={styles.searchPanelChips}>
                    {collections.map(c => (
                      <Link key={c.href} href={c.href} className={styles.searchPanelChip} onClick={onClose}>
                        {c.label}
                      </Link>
                    ))}
                  </div>

                  <span className={styles.searchPanelEyebrow}>Featured This Week</span>
                  <ul className={styles.searchPanelList}>
                    {CATALOG.slice(0, 3).map(p => (
                      <ProductRow key={p.id} product={p} onClose={onClose} />
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>

        </div>
      </div>
    </>
  );
}

function ProductRow({
  product: p, showMaterial = false, onClose,
}: { product: Product; showMaterial?: boolean; onClose: () => void }) {
  return (
    <li>
      <Link
        href={`/catalog/${p.id}`}
        className={`${styles.searchPanelRow} ${styles.searchPanelRowProduct}`}
        onClick={onClose}
      >
        <div className={styles.searchPanelThumb} aria-hidden="true" />
        <div className={styles.searchPanelRowBody}>
          <div className={styles.searchPanelRowTitle}>{p.name}</div>
          <div className={styles.searchPanelRowMeta}>
            {p.id} · {p.pattern}{showMaterial ? ` · ${p.material}` : ""}
          </div>
        </div>
        <div className={styles.searchPanelRowPrice}>${p.price}</div>
      </Link>
    </li>
  );
}
```

- [ ] **Step 3: Verify the search overlay opens and closes correctly**

Click the search (magnifying glass) icon in the nav. The panel should:
- Slide down from the top with a 0.32s ease animation
- Show the dark semi-transparent backdrop behind it
- Auto-focus the search input
- Show "Recent Searches" and "Jump to a Collection" sections in a 2-column layout

Type a search term (e.g. "aladdin"). The panel should:
- Show matching product rows with thumbnail placeholder, title, meta, and price

Press Escape or click "esc" button. The panel should:
- Slide back up with 0.32s ease animation
- Backdrop fades to transparent

Click the backdrop. The panel should close the same way.

- [ ] **Step 4: Commit**

```bash
git add src/components/SearchOverlay.tsx src/components/SearchOverlay.module.css
git commit -m "refactor: migrate SearchOverlay to CSS Module, fix overlay display bug"
```

---

## Task 5: Final Verification

**Files:** None — verification only.

- [ ] **Step 1: Run TypeScript check**

```bash
cd acme-lamp-and-sign
npx tsc --noEmit
```

Expected: No errors. If you see "Property 'X' does not exist on type", the module key name doesn't match the CSS class name — check the naming convention table above.

- [ ] **Step 2: Confirm `globals.css` has no leftover component rules**

Open `src/app/globals.css`. It should have exactly four sections: `@tailwind` directives, `:root {}`, `@layer base { body {} }`. Any leftover `.nav`, `.footer`, or `.search-panel` rules should be deleted.

- [ ] **Step 3: Full visual walkthrough at each breakpoint**

Resize the browser to each breakpoint and verify:

| Breakpoint | What to check |
|---|---|
| >1200px | Full nav, 4-col footer, wide search panel |
| 1024–1200px | Nav padding tighter, links gap smaller |
| ≤1024px | Hamburger visible, nav links hidden, footer 2-col, search panel single-col |
| ≤640px | Compact nav, search input smaller, footer 1-col, chips smaller |
| ≤380px | Smallest nav brand text, 40px icon buttons |

- [ ] **Step 4: Final commit**

```bash
git add .
git commit -m "refactor: complete CSS Modules migration, all components verified"
```
