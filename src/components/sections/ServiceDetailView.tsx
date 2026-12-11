import Link from 'next/link';
import type { ServicePageConfig } from '@/config/services';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { EditorialRevealSetup } from '@/components/ui/Reveal';

export function ServiceDetailView({ service }: { service: ServicePageConfig }) {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title, path: service.path },
  ]);

  const statusLabel =
    service.approvalStatus === 'draft-educational'
      ? 'Draft Educational Scope · Eligibility Pending Verification'
      : service.approvalStatus === 'pending-approval'
        ? 'Pending Confirmation · Formats & Fees Not Yet Finalized'
        : 'Available Information';

  return (
    <>
      <EditorialRevealSetup />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <section className="pt-[clamp(2rem,5vw,4rem)] pb-16">
        <div className="mx-auto w-[min(1240px,100%-2.5rem)]">
          <div className="max-w-3xl">
            <p className="editorial-label" data-reveal="">
              {service.eyebrow}
            </p>
            <h1 className="mt-4 text-[clamp(2.6rem,6.4vw,5rem)]" data-reveal="">
              {service.headline}{' '}
              <em className="editorial-em">{service.emphasizedWord}.</em>
            </h1>
            <p
              className="mt-5 max-w-[54ch] text-[1.12rem] text-[var(--mute)]"
              data-reveal=""
            >
              {service.summary}
            </p>

            <div
              className="mt-8 border-l-2 border-[var(--em)] bg-[var(--bg2)] p-5 text-[0.9rem] leading-relaxed text-[var(--mute)]"
              data-reveal=""
            >
              <p className="editorial-label text-[0.68rem] text-[var(--em)]">
                {statusLabel}
              </p>
              <p className="mt-2 text-[var(--ink)]">
                {service.scopeDisclosure}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--bg2)] py-[clamp(3.5rem,7vw,6.5rem)]">
        <div className="mx-auto grid w-[min(1240px,100%-2.5rem)] gap-[clamp(2rem,6vw,5rem)] min-[821px]:grid-cols-2">
          <div data-reveal="">
            <h2 className="text-[clamp(2rem,4vw,3.1rem)]">
              Themes <em className="editorial-em">explored</em>
            </h2>
            <ul className="mt-6 divide-y divide-[var(--line)] border-t border-[var(--line)]">
              {service.whatItExplores.map((point) => (
                <li
                  key={point}
                  className="py-4 text-[0.98rem] text-[var(--ink)]"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-10" data-reveal="">
            <div>
              <h2 className="text-[clamp(2rem,4vw,3.1rem)]">
                Who this may <em className="editorial-em">resonate with</em>
              </h2>
              <ul className="mt-5 space-y-3 border-t border-[var(--line)] pt-5 text-[0.96rem] text-[var(--mute)]">
                {service.whoItIsFor.map((item) => (
                  <li
                    key={item}
                    className="border-l border-[var(--accent)] pl-4"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="editorial-label">
                Details Awaiting Confirmation With Diya Arora
              </h3>
              <ul className="mt-4 space-y-2.5 border border-[var(--line)] bg-[var(--bg)] p-5 text-[0.9rem] text-[var(--mute)]">
                {service.awaitingConfirmation.map((item) => (
                  <li key={item}>&bull; {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {service.faqs.length > 0 && (
        <section className="py-[clamp(3.5rem,7vw,6.5rem)]">
          <div className="mx-auto grid w-[min(1240px,100%-2.5rem)] gap-[clamp(2rem,6vw,5rem)] min-[821px]:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="editorial-label">Clarity</p>
              <h2 className="mt-3 text-[clamp(2.2rem,4.5vw,3.5rem)]">
                Scope &amp; <em className="editorial-em">questions</em>
              </h2>
            </div>
            <FaqAccordion items={service.faqs} />
          </div>
        </section>
      )}

      <section className="bg-[var(--deep)] py-[clamp(3rem,6vw,5rem)] text-[var(--on-deep)]">
        <div className="mx-auto flex w-[min(1240px,100%-2.5rem)] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="editorial-label text-[var(--sage)]">
              General Availability Enquiry
            </p>
            <h2 className="mt-2 text-[clamp(2rem,4vw,3rem)]">
              Interested in{' '}
              <em className="text-[var(--terra)] italic">connecting?</em>
            </h2>
            <p className="mt-2 max-w-[54ch] text-[0.94rem] opacity-85">
              Send a general availability question under &ldquo;
              {service.enquiryCategory}&rdquo;. Please do not include medical
              history or sensitive personal records.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="editorial-btn border-[var(--on-deep)] bg-[var(--on-deep)] text-[var(--deep)] hover:bg-transparent hover:text-[var(--on-deep)]"
            >
              Get in Touch
            </Link>
            {service.relatedPaths.slice(0, 2).map((rel) => (
              <Link
                key={rel.href}
                href={rel.href}
                className="editorial-btn border-white/30 bg-transparent text-[var(--on-deep)] hover:border-[var(--on-deep)] hover:bg-transparent hover:text-[var(--on-deep)]"
              >
                {rel.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
