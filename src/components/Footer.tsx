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
