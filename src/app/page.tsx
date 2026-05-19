import Link from "next/link";

export default function HomePage() {
  return (
    <div className="relative isolate px-6 pt-14 lg:px-8">
      <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56 text-center">
        <div className="hidden sm:mb-8 sm:flex sm:justify-center">
          <div className="relative rounded-full px-3 py-1 text-xs leading-6 text-[var(--text-light)] ring-1 ring-[var(--border-muted)] hover:ring-[var(--brass)] transition-all">
            Announcing the current production batch.{" "}
            <Link href="/catalog" className="font-semibold text-[var(--brass)]">
              <span className="absolute inset-0" aria-hidden="true" />
              Read notes <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
        <div className="text-center">
          <h1 className="text-4xl font-serif tracking-tight text-[#f5efe0] sm:text-6xl font-light">
            Built for illumination. <br />
            <span className="italic font-normal text-[var(--brass)]">Preserved for generations.</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-[var(--text-light)] font-light max-w-xl mx-auto">
            Explore authentic hand-polished fixtures, hand-spun burners, and historic porcelain signs configured cleanly to match absolute historical architectural fidelity.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/catalog"
              className="bg-[var(--brass)] px-6 py-3 text-xs uppercase font-bold tracking-widest text-[#121412] shadow-sm hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brass)]"
            >
              Browse Crate Storefront
            </Link>
            <Link href="/story" className="text-xs uppercase font-bold tracking-widest leading-6 text-[#f5efe0] hover:text-[var(--brass)] transition-colors">
              Our Heritage <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}