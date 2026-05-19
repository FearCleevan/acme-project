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
    console.log("[SearchOverlay] open prop changed →", open);
    console.log("[SearchOverlay] panel class →", open ? "searchPanel + searchPanelOpen" : "searchPanel only");
  }, [open]);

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
