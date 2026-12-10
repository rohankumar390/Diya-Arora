import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';
import { PortraitFrame } from '@/components/ui/PortraitFrame';
import {
  EditorialReveal,
  HeroSettle,
  SubtleDivider,
} from '@/components/ui/MotionPrimitives';

export const metadata = createPageMetadata({
  title: 'About Diya Arora — My Psychology Journey',
  description:
    'Read about Diya Arora, a BA Psychology graduate currently pursuing postgraduate psychology studies at Guru Nanak Dev University (GNDU), Amritsar, with practical training at Bhatia Hospital.',
  path: '/about',
  absoluteTitle: true,
});

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      {/* Editorial Narrative Opening */}
      <section className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <HeroSettle className="lg:col-span-7">
            <p className="eyebrow-label text-[var(--accent-text)]">
              About &middot; Personal Story
            </p>
            <h1 className="text-hero-display mt-4 text-[var(--text-primary)]">
              {siteConfig.name}
            </h1>
            <p className="mt-4 text-lg text-[var(--text-secondary)] sm:text-xl">
              {siteConfig.professionalHeadline}
            </p>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
              {siteConfig.fullBiography.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-4 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {siteConfig.eligibility.statusNote}
            </div>
          </HeroSettle>

          <HeroSettle
            delay={0.08}
            className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <PortraitFrame />
          </HeroSettle>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SubtleDivider />
      </div>

      {/* Educational Journey & Practical Training */}
      <section
        aria-labelledby="about-education-heading"
        className="py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <EditorialReveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="eyebrow-label text-[var(--text-secondary)]">
                  Academic Journey
                </p>
                <h2
                  id="about-education-heading"
                  className="text-section-display mt-3 text-[var(--text-primary)]"
                >
                  Learning, study &amp;{' '}
                  <span className="font-accent-serif font-normal text-[var(--accent-text)] italic">
                    grounding.
                  </span>
                </h2>
              </div>

              <div className="space-y-10 lg:col-span-7 lg:col-start-6">
                <div>
                  <h3 className="eyebrow-label mb-4 text-[var(--text-secondary)]">
                    Higher Education
                  </h3>
                  <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                    {siteConfig.education.map((edu) => (
                      <article key={edu.id} className="py-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-xs font-medium tracking-[0.12em] text-[var(--accent-text)] uppercase">
                            {edu.level}
                          </span>
                          {edu.yearLabel && (
                            <span className="text-xs text-[var(--text-secondary)]">
                              {edu.yearLabel}
                            </span>
                          )}
                        </div>
                        <h4 className="mt-2 text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                          {edu.degreeTitle
                            ? edu.degreeTitle
                            : `Postgraduate Studies in ${edu.fieldOfStudy}`}
                        </h4>
                        {(edu.institution || edu.location) && (
                          <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                            {[edu.institution, edu.location]
                              .filter(Boolean)
                              .join(', ')}
                          </p>
                        )}
                        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {edu.summary}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="eyebrow-label mb-4 text-[var(--text-secondary)]">
                    Practical Training
                  </h3>
                  <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                    {siteConfig.practicalTraining.map((item) => (
                      <article key={item.id} className="py-6">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                            {item.organization}
                          </h4>
                          {(item.duration || item.yearLabel) && (
                            <span className="text-xs text-[var(--text-secondary)]">
                              {[item.duration, item.yearLabel]
                                .filter(Boolean)
                                .join(' • ')}
                            </span>
                          )}
                        </div>
                        {item.location && (
                          <p className="mt-1 text-sm text-[var(--text-secondary)]">
                            {item.location}
                          </p>
                        )}
                        {item.description && (
                          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {item.description}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                </div>

                {siteConfig.certificates.length > 0 && (
                  <div>
                    <h3 className="eyebrow-label mb-4 text-[var(--text-secondary)]">
                      Certificates
                    </h3>
                    <ul className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                      {siteConfig.certificates.map((cert) => (
                        <li key={cert.id} className="py-4">
                          <p className="text-base font-medium text-[var(--text-primary)]">
                            {cert.title}
                          </p>
                          <p className="mt-1 text-xs text-[var(--text-secondary)]">
                            {[cert.issuer, cert.year]
                              .filter(Boolean)
                              .join(' • ')}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {siteConfig.achievements.length > 0 && (
                  <div>
                    <h3 className="eyebrow-label mb-4 text-[var(--text-secondary)]">
                      Achievements
                    </h3>
                    <ul className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                      {siteConfig.achievements.map((ach) => (
                        <li key={ach.id} className="py-4">
                          <p className="text-base font-medium text-[var(--text-primary)]">
                            {ach.title}
                          </p>
                          {(ach.context || ach.year) && (
                            <p className="mt-1 text-xs text-[var(--text-secondary)]">
                              {[ach.context, ach.year]
                                .filter(Boolean)
                                .join(' • ')}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Guiding Principles & Areas of Interest */}
      <section
        aria-labelledby="values-heading"
        className="border-y border-[var(--border-hairline)] bg-[var(--bg-secondary)] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <EditorialReveal>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="eyebrow-label text-[var(--text-secondary)]">
                  Values
                </p>
                <h2
                  id="values-heading"
                  className="text-section-display mt-3 text-[var(--text-primary)]"
                >
                  Guiding principles.
                </h2>
                <div className="mt-8 space-y-6">
                  {siteConfig.personalValues.map((value) => (
                    <div
                      key={value.title}
                      className="border-l border-[var(--accent-primary)] pl-5"
                    >
                      <h3 className="text-base font-medium text-[var(--text-primary)]">
                        {value.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {value.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 lg:col-start-7">
                <p className="eyebrow-label text-[var(--text-secondary)]">
                  Educational Focus
                </p>
                <h2 className="text-section-display mt-3 text-[var(--text-primary)]">
                  Psychology interests.
                </h2>
                <ul className="mt-8 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                  {siteConfig.areasOfInterest.map((item) => (
                    <li key={item.id} className="py-4">
                      <h3 className="text-base font-medium text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-2.5">
                  <span className="eyebrow-label mr-2 text-[var(--text-secondary)]">
                    Languages:
                  </span>
                  {siteConfig.languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-1 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="eyebrow-label text-[var(--accent-text)]">Connect</p>
            <h2 className="text-section-display mt-2 text-[var(--text-primary)]">
              Let&apos;s start a conversation.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
              Reach out for general enquiries, educational collaborations,
              workshops, or academic networking.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-full bg-[var(--btn-primary-bg)] px-7 text-sm font-medium text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-hover)]"
          >
            <span>Get in Touch</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
