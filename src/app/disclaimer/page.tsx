import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Disclaimer',
  description:
    'Ethical, educational, and professional limitations disclaimer for diyaarora.com.',
  path: '/disclaimer',
});

export default function DisclaimerPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Disclaimer', path: '/disclaimer' },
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
          Ethical Boundaries
        </p>
        <h1 className="text-hero-display mt-4 text-[var(--text-primary)]">
          Disclaimer
        </h1>
        <p className="mt-5 inline-block rounded-full border border-[var(--border-hairline)] bg-[var(--accent-soft)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)]">
          Draft for Website Owner Review Before Public Launch &bull; Last
          updated: {siteConfig.lastUpdated}
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          <section aria-labelledby="disc-educational">
            <h2
              id="disc-educational"
              className="text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl"
            >
              1. Educational &amp; Informational Nature Only
            </h2>
            <p className="mt-3">
              All content presented on {siteConfig.siteUrl} is intended solely
              for general psychological education, emotional awareness, and
              personal growth reflection. Nothing on this website constitutes
              clinical advice, psychological assessment, diagnosis,
              psychotherapy, or medical treatment.
            </p>
          </section>

          <section aria-labelledby="disc-status">
            <h2
              id="disc-status"
              className="text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl"
            >
              2. Academic &amp; Professional Limitations
            </h2>
            <p className="mt-3">
              {siteConfig.name} holds a BA in Psychology and is currently in the
              first year of postgraduate psychology studies at Guru Nanak Dev
              University (GNDU), Amritsar, with practical training at Bhatia
              Hospital. She does not represent herself on this website as a
              licensed clinical psychologist, registered practitioner,
              psychotherapist, or doctor, and does not advertise independent
              clinical consultations.
            </p>
          </section>

          <section aria-labelledby="disc-no-relationship">
            <h2
              id="disc-no-relationship"
              className="text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl"
            >
              3. No Practitioner&ndash;Client Relationship
            </h2>
            <p className="mt-3">
              Viewing this website or submitting a general enquiry via the{' '}
              <Link
                href="/contact"
                className="underline decoration-[var(--border-strong)] underline-offset-4"
              >
                Contact page
              </Link>{' '}
              does not establish a therapeutic, clinical, or professional
              practitioner&ndash;client relationship.
            </p>
          </section>

          <section aria-labelledby="disc-emergency">
            <h2
              id="disc-emergency"
              className="text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)] sm:text-2xl"
            >
              4. Not an Emergency Service
            </h2>
            <p className="mt-3">
              This website is not monitored for urgent mental health crises or
              medical emergencies. If you or someone near you is in immediate
              distress or danger, please contact your local emergency services,
              visit the nearest hospital emergency department, or reach out to a
              qualified crisis helpline in your area right away.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
