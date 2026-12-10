import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '@/config/site';
import { isComingSoonMode } from '@/lib/env';
import { createPageMetadata } from '@/lib/seo';
import { ComingSoonView } from '@/components/sections/ComingSoonView';
import { PortraitFrame } from '@/components/ui/PortraitFrame';
import {
  EditorialReveal,
  HeroSettle,
  SubtleDivider,
} from '@/components/ui/MotionPrimitives';
import { FaqAccordion } from '@/components/sections/FaqAccordion';

export function generateMetadata(): Metadata {
  if (isComingSoonMode()) {
    return createPageMetadata({
      title: 'Diya Arora — Coming Soon',
      description:
        'A thoughtful space for psychology, mental wellness and personal growth. Coming soon.',
      path: '/',
      absoluteTitle: true,
    });
  }

  return createPageMetadata({
    title: 'Diya Arora — Psychology, Mental Wellness & Personal Growth',
    description:
      "Discover Diya Arora's journey in psychology and explore emotional awareness, mental wellness and personal growth through a thoughtful educational perspective.",
    path: '/',
    absoluteTitle: true,
  });
}

export default function HomePage() {
  if (isComingSoonMode()) {
    return <ComingSoonView />;
  }

  const whatsappUrl = buildWhatsAppUrl();

  return (
    <>
      {/* 1. Editorial Split Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <HeroSettle className="lg:col-span-7">
            <p className="eyebrow-label text-[var(--accent-text)]">
              {siteConfig.eyebrow}
            </p>

            <h1 className="text-hero-display mt-5 text-[var(--text-primary)]">
              A little more{' '}
              <span className="font-accent-serif font-normal text-[var(--accent-text)] italic">
                understanding.
              </span>
              <br />A little more{' '}
              <span className="font-accent-serif font-normal italic">you.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {siteConfig.heroSubheadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="/about"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[var(--btn-primary-bg)] px-7 text-sm font-medium text-[var(--btn-primary-fg)] transition-colors duration-200 hover:bg-[var(--btn-primary-hover)]"
              >
                <span>Discover My Journey</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-7 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-secondary)]"
              >
                Get in Touch
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-4 border-t border-[var(--border-hairline)] pt-5">
              <span
                className="h-2 w-2 rounded-full bg-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <div className="text-sm">
                <span className="font-medium text-[var(--text-primary)]">
                  {siteConfig.name}
                </span>
                <span className="mx-2 text-[var(--text-secondary)]">/</span>
                <span className="text-[var(--text-secondary)]">
                  {siteConfig.professionalHeadline}
                </span>
              </div>
            </div>
          </HeroSettle>

          <HeroSettle
            delay={0.08}
            className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <PortraitFrame priority />
          </HeroSettle>
        </div>
      </section>

      {/* 2. Short Personal Introduction */}
      <section
        aria-labelledby="intro-heading"
        className="border-t border-[var(--border-hairline)] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <EditorialReveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="eyebrow-label text-[var(--text-secondary)]">
                  Introduction
                </p>
                <h2
                  id="intro-heading"
                  className="text-section-display mt-3 text-[var(--text-primary)]"
                >
                  A calm inquiry into human behaviour.
                </h2>
              </div>

              <div className="lg:col-span-7 lg:col-start-6">
                <p className="text-lg leading-relaxed text-[var(--text-primary)] sm:text-xl">
                  {siteConfig.shortIntro}
                </p>
                <div className="mt-7">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] underline decoration-[var(--accent-primary)] underline-offset-8 transition-colors hover:text-[var(--accent-text)]"
                  >
                    <span>Read more about my academic path</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 3. Editorial Statement About Psychology */}
      <section
        aria-label="Editorial perspective on psychology"
        className="border-y border-[var(--border-hairline)] bg-[var(--bg-secondary)] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <EditorialReveal>
            <p className="eyebrow-label text-[var(--accent-text)]">
              Perspective
            </p>
            <blockquote className="text-editorial-quote mt-6 text-[var(--text-primary)]">
              &ldquo;Psychology is not only for moments of crisis &mdash; it is
              a lens for{' '}
              <span className="font-accent-serif text-[var(--accent-text)] italic">
                noticing gently
              </span>
              , questioning thoughtfully, and growing at your own pace.&rdquo;
            </blockquote>
          </EditorialReveal>
        </div>
      </section>

      {/* 4. Psychology & Mental Wellness Interests (Typographic Index) */}
      <section aria-labelledby="interests-heading" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <EditorialReveal>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="eyebrow-label text-[var(--text-secondary)]">
                  Areas of Interest
                </p>
                <h2
                  id="interests-heading"
                  className="text-section-display mt-3 text-[var(--text-primary)]"
                >
                  Themes explored with care.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Presented as educational themes for reflection and emotional
                  awareness &mdash; not clinical treatment services or medical
                  specializations.
                </p>
              </div>

              <div className="lg:col-span-7 lg:col-start-6">
                <ol className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                  {siteConfig.areasOfInterest.map((interest, idx) => (
                    <li
                      key={interest.id}
                      className="group grid gap-2 py-6 transition-colors sm:grid-cols-12 sm:items-baseline sm:gap-6"
                    >
                      <span className="text-xs font-medium tracking-[0.14em] text-[var(--accent-text)] sm:col-span-2">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="sm:col-span-10">
                        <h3 className="text-lg font-medium tracking-[-0.015em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-text)]">
                          {interest.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {interest.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 5. Educational Journey (Horizontal Architectural Timeline) */}
      <section
        aria-labelledby="education-heading"
        className="border-y border-[var(--border-hairline)] bg-[var(--bg-secondary)] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <EditorialReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow-label text-[var(--text-secondary)]">
                  Academic Foundation
                </p>
                <h2
                  id="education-heading"
                  className="text-section-display mt-3 text-[var(--text-primary)]"
                >
                  Education &amp; practical training.
                </h2>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-8 transition-colors hover:text-[var(--accent-text)]"
              >
                <span>Full academic context</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-12 grid gap-8 border-t border-[var(--border-hairline)] pt-10 md:grid-cols-3 md:gap-10">
              {siteConfig.education.map((edu) => (
                <article key={edu.id} className="relative">
                  <div className="flex items-center justify-between gap-2">
                    <span className="eyebrow-label text-[var(--accent-text)]">
                      {edu.level}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                    {edu.degreeTitle
                      ? edu.degreeTitle
                      : `Postgraduate Studies in ${edu.fieldOfStudy}`}
                  </h3>
                  {(edu.institution || edu.location) && (
                    <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
                      {[edu.institution, edu.location]
                        .filter(Boolean)
                        .join(', ')}
                    </p>
                  )}
                  {edu.yearLabel && (
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {edu.yearLabel}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {edu.summary}
                  </p>
                </article>
              ))}

              {siteConfig.practicalTraining.map((training) => (
                <article key={training.id} className="relative">
                  <span className="eyebrow-label text-[var(--accent-text)]">
                    {training.title}
                  </span>
                  <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                    {training.organization}
                  </h3>
                  {(training.duration || training.yearLabel) && (
                    <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                      {[training.duration, training.yearLabel]
                        .filter(Boolean)
                        .join(' • ')}
                    </p>
                  )}
                  {training.description && (
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {training.description}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 6. Audience-Focused Educational Content */}
      <section aria-labelledby="audience-heading" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <EditorialReveal>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="eyebrow-label text-[var(--text-secondary)]">
                  Who This Is For
                </p>
                <h2
                  id="audience-heading"
                  className="text-section-display mt-3 text-[var(--text-primary)]"
                >
                  Written for everyday{' '}
                  <span className="font-accent-serif font-normal text-[var(--accent-text)] italic">
                    chapters
                  </span>{' '}
                  of life.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
                  Educational ideas tailored for thoughtful reflection across
                  different life stages &mdash; shared without clinical claims.
                </p>

                <div className="mt-8 border-t border-[var(--border-hairline)] pt-5">
                  <p className="text-xs font-medium tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                    Languages Spoken
                  </p>
                  <p className="mt-2 text-sm text-[var(--text-primary)]">
                    {siteConfig.languages.join(' · ')}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    For general communication and educational dialogue.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ul className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                  {siteConfig.audiences.map((item) => (
                    <li
                      key={item.id}
                      className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                    >
                      <h3 className="text-base font-medium text-[var(--text-primary)] sm:col-span-4">
                        {item.group}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:col-span-8">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SubtleDivider />
      </div>

      {/* 7. Frequently Asked Questions */}
      <section aria-labelledby="faq-heading" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <EditorialReveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="eyebrow-label text-[var(--text-secondary)]">
                  Questions
                </p>
                <h2
                  id="faq-heading"
                  className="text-section-display mt-3 text-[var(--text-primary)]"
                >
                  Clarity &amp; scope.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Clear answers regarding academic background, current student
                  status, and how to connect.
                </p>
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                <FaqAccordion items={siteConfig.faqs} />
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* 8. Refined Contact Section */}
      <section
        aria-labelledby="cta-heading"
        className="border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <EditorialReveal>
            <div className="relative overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-14 text-center shadow-[var(--shadow-subtle)] sm:px-14 sm:py-20">
              <div
                className="mx-auto mb-6 h-px w-16 bg-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <p className="eyebrow-label text-[var(--accent-text)]">Connect</p>
              <h2
                id="cta-heading"
                className="text-section-display mx-auto mt-4 max-w-2xl text-[var(--text-primary)]"
              >
                Start a{' '}
                <span className="font-accent-serif font-normal text-[var(--accent-text)] italic">
                  thoughtful
                </span>{' '}
                conversation.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Open to general enquiries, educational collaborations, student
                workshops, and academic connections across India.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[var(--btn-primary-bg)] px-7 text-sm font-medium text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-hover)]"
                >
                  <span>Get in Touch</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] px-7 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                )}
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </>
  );
}
