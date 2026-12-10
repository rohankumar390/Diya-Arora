import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { buildWhatsAppUrl, siteConfig } from '@/config/site';

export function SiteFooter() {
  const whatsappUrl = buildWhatsAppUrl();
  const hasInstagram =
    siteConfig.features.instagram && Boolean(siteConfig.socials.instagram);

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <Link
              href="/"
              aria-label={`${siteConfig.name} — Home`}
              className="inline-flex items-center transition-opacity duration-200 hover:opacity-80"
            >
              <Logo variant="footer" />
            </Link>
            <p className="mt-5 text-sm font-medium text-[var(--text-primary)]">
              {siteConfig.professionalHeadline}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              Exploring psychology education, emotional awareness, and personal
              growth through thoughtful, accessible reflection.
            </p>
            <p className="mt-5 border-l border-[var(--accent-primary)] pl-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              Educational and informational space only. Clinical consultations,
              diagnosis, therapy, and emergency support are not offered through
              this website.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 md:col-start-7">
            <h2 className="eyebrow-label text-[var(--text-secondary)]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  Get in Touch
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified details */}
          <div className="md:col-span-3">
            <h2 className="eyebrow-label text-[var(--text-secondary)]">
              Connect &amp; Details
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-secondary)]">
              <li>Languages: {siteConfig.languages.join(', ')}</li>
              {siteConfig.contact.email && (
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--text-primary)]"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}
              {whatsappUrl && (
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--text-primary)]"
                  >
                    WhatsApp General Enquiry
                  </a>
                </li>
              )}
              {siteConfig.contact.enquiryTimings && (
                <li>Timings: {siteConfig.contact.enquiryTimings}</li>
              )}
              {hasInstagram && siteConfig.socials.instagram && (
                <li>
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--text-primary)]"
                  >
                    Instagram
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 {siteConfig.name}. All rights reserved.</p>
          <p>Psychology &middot; Wellness &middot; Personal Growth</p>
        </div>
      </div>
    </footer>
  );
}
