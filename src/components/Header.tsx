"use client";

import { useState, useCallback, useEffect } from "react";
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

  const closeSearch  = useCallback(() => {
    console.log("[SearchOverlay] closing");
    setSearchOpen(false);
  }, []);
  const toggleSearch = () => setSearchOpen(o => {
    const next = !o;
    console.log("[SearchOverlay] toggled →", next ? "OPEN" : "CLOSED");
    return next;
  });

  // DEBUG — remove after diagnosis
  useEffect(() => {
    console.log("[Header] mounted — styles object:", styles);
    const btn = document.querySelector('[aria-label="Search the catalog"]');
    console.log("[Header] search button in DOM:", btn);
    if (btn) {
      const rect = btn.getBoundingClientRect();
      const topEl = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
      console.log("[Header] element on top of search button:", topEl);
    }
  }, []);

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
