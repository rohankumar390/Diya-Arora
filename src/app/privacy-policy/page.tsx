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

      <article className="mx-auto w-[min(780px,100%-2.5rem)] pt-[clamp(2rem,5vw,4rem)] pb-[clamp(4rem,8vw,7rem)]">
        <p className="editorial-label">Legal &amp; Trust</p>
        <h1 className="mt-4 text-[clamp(2.6rem,6vw,4.6rem)]">Privacy Policy</h1>
        <p className="mt-5 inline-block border border-[var(--line)] bg-[var(--bg2)] px-4 py-1.5 text-xs font-medium text-[var(--ink)]">
          Draft for Website Owner Review Before Public Launch &bull; Last
          updated: {siteConfig.lastUpdated}
        </p>

        <div className="mt-10 space-y-8 text-[0.98rem] leading-relaxed text-[var(--mute)]">
          <section aria-labelledby="pp-purpose">
            <h2
              id="pp-purpose"
              className="text-[1.7rem] font-medium text-[var(--ink)] sm:text-[2rem]"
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
              className="text-[1.7rem] font-medium text-[var(--ink)] sm:text-[2rem]"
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
              className="text-[1.7rem] font-medium text-[var(--ink)] sm:text-[2rem]"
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
                <strong className="font-semibold text-[var(--ink)]">
                  Hosting Infrastructure:
                </strong>{' '}
                Vercel (application hosting and delivery).
              </li>
              <li>
                <strong className="font-semibold text-[var(--ink)]">
                  Form Processing &amp; Email Routing (when enabled):
                </strong>{' '}
                Web3Forms (processes general enquiry submissions and forwards
                them to the verified owner email inbox with your email set as
                reply-to).
              </li>
              <li>
                <strong className="font-semibold text-[var(--ink)]">
                  Automated Spam &amp; Abuse Protection:
                </strong>{' '}
                Lightweight honeypot fields, session rate-limiting, and
                duplicate-submission guards help prevent automated form abuse
                without third-party tracking cookies.
              </li>
              <li>
                <strong className="font-semibold text-[var(--ink)]">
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
              className="text-[1.7rem] font-medium text-[var(--ink)] sm:text-[2rem]"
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
              className="text-[1.7rem] font-medium text-[var(--ink)] sm:text-[2rem]"
            >
              5. Contact Information
            </h2>
            <p className="mt-3">
              {siteConfig.contact.email ? (
                <>
                  For questions regarding this Privacy Policy, you may contact{' '}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="underline decoration-[var(--line)] underline-offset-4"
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
                    className="underline decoration-[var(--line)] underline-offset-4"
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
