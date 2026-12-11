import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="mx-auto flex w-[min(780px,100%-2.5rem)] flex-col items-start py-24 sm:py-32">
      <p className="editorial-label">404 &mdash; Page Not Found</p>
      <h1 className="mt-4 text-[clamp(2.6rem,6vw,4.4rem)]">
        This page could not be found.
      </h1>
      <p className="mt-5 max-w-[46ch] text-[var(--mute)]">
        The link you followed may have moved or is not currently available. You
        can return to the homepage, explore Mental Well-being or Tarot Reading,
        or send a general enquiry.
      </p>
      <div className="mt-9 flex flex-wrap gap-3.5">
        <Link href="/" className="editorial-btn">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
        <Link href="/#contact" className="editorial-btn editorial-btn-ghost">
          Get in Touch
        </Link>
      </div>
    </section>
  );
}
