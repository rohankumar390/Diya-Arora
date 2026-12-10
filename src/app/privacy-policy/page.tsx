import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Privacy Policy',
  description:
    'Privacy Policy for diyaarora.com explaining how general enquiries are handled, data limitations, and third-party processors.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <article className="mx-auto max-w-3xl px-5 pt-12 pb-20 sm:px-8 sm:pt-16 sm:pb-24">
        <p className="eyebrow-label text-[var(--accent-text)]">
          Legal &amp; Trust
        </p>
        <h1 className="text-hero-display mt-4 text-[var(--text-primary)]">
          Privacy Policy
        </h1>
        <p className="mt-5 inline-block rounded-full border border-[var(--border-hairline)] bg-[var(--accent-soft)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)]">
          Draft for Website Owner Review Before Public Launch &bull; Last
          updated: {siteConfig.lastUpdated}
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          <section aria-labelledby="pp-purpose">
            <h2
              id="pp-purpose"
              className="text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl"
            >
              1. Purpose of This Website
            </h2>
            <p className="mt-3">
              This website ({siteConfig.siteUrl}) is an informational and
              educational personal website for {siteConfig.name}, a psychology
              graduate and postgraduate psychology student. It does not operate
              as a patient portal, clinic management system, or medical record
              platform.
            </p>
          </section>

          <section aria-labelledby="pp-collection">
            <h2
              id="pp-collection"
              className="text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl"
            >
              2. Information Collected via General Enquiries
            </h2>
            <p className="mt-3">
              When the general enquiry form is enabled and submitted, it
              collects only the details you voluntarily enter: your full name,
              email address, optional phone number, enquiry category, and your
              message. Visitors are explicitly requested not to share medical
              records, diagnoses, sensitive health history, or emergency
              information.
            </p>
          </section>

          <section aria-labelledby="pp-processing">
            <h2
              id="pp-processing"
              className="text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl"
            >
              3. How Enquiries Are Processed &amp; Third-Party Services
            </h2>
            <p className="mt-3">
              No database stores enquiry submissions on this website in Version
              1. When enquiry delivery is enabled, messages are validated and
              processed through third-party form and anti-spam services:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="font-medium text-[var(--text-primary)]">
                  Hosting Infrastructure:
                </strong>{' '}
                Vercel (application hosting and delivery).
              </li>
              <li>
                <strong className="font-medium text-[var(--text-primary)]">
                  Form Processing &amp; Email Routing (when enabled):
                </strong>{' '}
                Web3Forms (processes general enquiry submissions and forwards
                them to the verified owner email inbox with your email set as
                reply-to).
              </li>
              <li>
                <strong className="font-medium text-[var(--text-primary)]">
                  Anti-Spam Verification (when enabled):
                </strong>{' '}
                hCaptcha (protects the general enquiry form against automated
                spam submissions).
              </li>
              <li>
                <strong className="font-medium text-[var(--text-primary)]">
                  Website Analytics (Consent-Based, when enabled):
                </strong>{' '}
                Google Analytics 4 (loaded on{' '}
                <code className="text-xs">www.diyaarora.com</code> only after
                your explicit consent to understand anonymous, aggregate page
                views, with advertising personalization, Google Signals, and
                form/enquiry data collection disabled).
              </li>
            </ul>
            <p className="mt-3">
              This website does not load advertising trackers, Meta Pixel,
              Google Ads tags, or behavioural session recording tools.
            </p>
          </section>

          <section aria-labelledby="pp-retention">
            <h2
              id="pp-retention"
              className="text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl"
            >
              4. Data Retention
            </h2>
            <p className="mt-3">
              Specific email retention periods and inbox archival practices will
              be finalised and documented by the website owner prior to enabling
              public enquiry delivery.
            </p>
          </section>

          <section aria-labelledby="pp-contact">
            <h2
              id="pp-contact"
              className="text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl"
            >
              5. Contact Information
            </h2>
            <p className="mt-3">
              {siteConfig.contact.email ? (
                <>
                  For questions regarding this Privacy Policy, you may contact{' '}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="underline decoration-[var(--border-strong)] underline-offset-4"
                  >
                    {siteConfig.contact.email}
                  </a>
                  .
                </>
              ) : (
                <>
                  Verified direct contact email details will be published here
                  and on the{' '}
                  <Link
                    href="/contact"
                    className="underline decoration-[var(--border-strong)] underline-offset-4"
                  >
                    Contact page
                  </Link>{' '}
                  once confirmed by the website owner.
                </>
              )}
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
