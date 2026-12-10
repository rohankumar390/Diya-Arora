import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-start px-5 py-24 sm:px-8 sm:py-32">
      <p className="eyebrow-label text-[var(--accent-text)]">
        404 &mdash; Page Not Found
      </p>
      <h1 className="text-hero-display mt-4 text-[var(--text-primary)]">
        This page could not be found.
      </h1>
      <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--text-secondary)]">
        The link you followed may have moved or is not currently available. You
        can return to the homepage or explore the About and Contact pages.
      </p>
      <div className="mt-9 flex flex-wrap gap-3.5">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 text-sm font-medium text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-hover)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-12 items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)]"
        >
          Get in Touch
        </Link>
      </div>
    </section>
  );
}
