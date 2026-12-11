import Link from 'next/link';
import type { WellbeingHubConfig } from '@/config/hubs';
import { siteConfig } from '@/config/site';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { EditorialRevealSetup } from '@/components/ui/Reveal';

export function WellbeingHubView({ hub }: { hub: WellbeingHubConfig }) {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Psychology & Well-being', path: '/psychology' },
    { name: hub.title, path: hub.path },
  ]);

  return (
    <>
      <EditorialRevealSetup />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <article>
        {/* Header */}
        <header className="pt-[clamp(2rem,5vw,4rem)] pb-14">
          <div className="mx-auto w-[min(920px,100%-2.5rem)]">
            <p className="editorial-label" data-reveal="">
              {hub.eyebrow}
            </p>
            <h1 className="mt-4 text-[clamp(2.6rem,6.5vw,5rem)]" data-reveal="">
              {hub.headlineLead}{' '}
              <em className="editorial-em">{hub.headlineEmphasis}.</em>
            </h1>
            <p
              className="mt-5 max-w-[56ch] text-[1.12rem] text-[var(--mute)]"
              data-reveal=""
            >
              {hub.intro}
            </p>

            {/* E-E-A-T Author & Review Transparency Box */}
            <div
              className="mt-8 grid gap-4 border-y border-[var(--line)] py-4 text-[0.84rem] text-[var(--mute)] sm:grid-cols-3"
              data-reveal=""
            >
              <div>
                <span className="editorial-label block text-[0.65rem]">
                  Author &amp; Academic Background
                </span>
                <span className="mt-1 block text-[var(--ink)]">
                  {siteConfig.name} (BA Psychology; Master&rsquo;s in Psychology
                  Student, GNDU)
                </span>
              </div>
              <div>
                <span className="editorial-label block text-[0.65rem]">
                  Editorial Status
                </span>
                <span className="mt-1 block text-[var(--ink)]">
                  {hub.reviewerStatus}
                </span>
              </div>
              <div>
                <span className="editorial-label block text-[0.65rem]">
                  Last Updated
                </span>
                <span className="mt-1 block text-[var(--ink)]">
                  {hub.lastReviewed}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Core Educational Sections */}
        <section className="border-t border-[var(--line)] bg-[var(--bg2)] py-[clamp(3.5rem,7vw,6rem)]">
          <div className="mx-auto w-[min(920px,100%-2.5rem)] space-y-12">
            {hub.sections.map((section) => (
              <div
                key={section.id}
                data-reveal=""
                className="border-b border-[var(--line)] pb-10 last:border-b-0 last:pb-0"
              >
                <h2 className="text-[clamp(1.9rem,4vw,3rem)]">
                  {section.heading}
                </h2>
                <div className="mt-4 max-w-[65ch] space-y-4 text-[var(--ink)]/90">
                  {section.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-5 max-w-[65ch] space-y-3 border-l-2 border-[var(--accent)] pl-5 text-[0.96rem] text-[var(--mute)]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* When to Seek Qualified Care & Helplines */}
        <section className="py-[clamp(3.5rem,7vw,6rem)]">
          <div className="mx-auto grid w-[min(920px,100%-2.5rem)] gap-10 min-[760px]:grid-cols-2">
            <div data-reveal="">
              <p className="editorial-label text-[var(--em)]">
                Important Next Steps
              </p>
              <h2 className="mt-3 text-[clamp(2rem,4vw,3rem)]">
                When to seek <em className="editorial-em">professional care</em>
              </h2>
              <ul className="mt-5 space-y-3 border-t border-[var(--line)] pt-5 text-[0.95rem] text-[var(--mute)]">
                {hub.whenToSeekHelp.map((item) => (
                  <li key={item}>&bull; {item}</li>
                ))}
              </ul>
            </div>

            <div
              className="border border-[var(--line)] bg-[var(--bg2)] p-6"
              data-reveal=""
            >
              <p className="editorial-label">Support &amp; Crisis Helplines</p>
              <ul className="mt-4 space-y-4">
                {hub.supportResources.map((res) => (
                  <li
                    key={res.name}
                    className="border-b border-[var(--line)] pb-3 last:border-b-0 last:pb-0"
                  >
                    <p className="font-semibold text-[var(--ink)]">
                      {res.name}
                    </p>
                    <p className="mt-1 text-[0.9rem] text-[var(--mute)]">
                      {res.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Sources & References */}
        <section className="border-t border-[var(--line)] py-12">
          <div className="mx-auto w-[min(920px,100%-2.5rem)]">
            <h2 className="editorial-label mb-4">
              Public Health &amp; Academic References
            </h2>
            <ul className="space-y-2 text-[0.9rem] text-[var(--mute)]">
              {hub.references.map((ref) => (
                <li key={ref.source}>
                  <strong className="text-[var(--ink)]">{ref.source}:</strong>{' '}
                  {ref.note}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.82rem] text-[var(--mute)]">
              This educational resource strictly separates evidence-informed
              psychology literacy from spiritual or belief-based topics.
              Spiritual services are never offered as treatment for mental
              health conditions.
            </p>
          </div>
        </section>

        {/* FAQs */}
        <section className="border-t border-[var(--line)] bg-[var(--bg2)] py-[clamp(3.5rem,7vw,6rem)]">
          <div className="mx-auto w-[min(920px,100%-2.5rem)]">
            <h2 className="mb-8 text-[clamp(2rem,4vw,3rem)]">
              Frequently <em className="editorial-em">asked</em>
            </h2>
            <FaqAccordion items={hub.faqs} />
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/psychology"
                className="editorial-btn editorial-btn-ghost"
              >
                Back to Psychology &amp; Well-being
              </Link>
              <Link
                href="/resources"
                className="editorial-btn editorial-btn-ghost"
              >
                Explore All Resources
              </Link>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
