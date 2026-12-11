import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';
import { PortraitFrame } from '@/components/ui/PortraitFrame';
import { AreaIcon } from '@/components/ui/AreaIcons';
import { EditorialRevealSetup } from '@/components/ui/Reveal';

export const metadata = createPageMetadata({
  title: 'About Diya Arora — My Psychology Journey',
  description:
    'Read about Diya Arora, a BA Psychology graduate currently pursuing postgraduate psychology studies at Guru Nanak Dev University (GNDU), Amritsar, with practical training at Bhatia Hospital.',
  path: '/about',
  absoluteTitle: true,
  allowIndexingOverride: false,
});

const ABOUT_ICON_MAP: Record<string, string> = {
  'emotional-awareness': 'understanding-emotions',
  'self-understanding': 'self-esteem',
  'personal-growth': 'personal-growth',
  'student-wellbeing': 'student-wellbeing',
  'everyday-stress': 'stress-wellbeing',
  'healthy-relationships': 'relationships',
};

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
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

      {/* Editorial Narrative Opening */}
      <section className="pt-[clamp(2rem,5vw,4rem)] pb-16">
        <div className="mx-auto grid w-[min(1240px,100%-2.5rem)] items-start gap-[clamp(2rem,6vw,6rem)] min-[821px]:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="editorial-label" data-reveal="">
              About &middot; Personal Story
            </p>
            <h1 className="mt-4 text-[clamp(2.8rem,7vw,5.6rem)]" data-reveal="">
              {siteConfig.name}
            </h1>
            <p
              className="font-editorial-serif mt-4 text-[1.15rem] text-[var(--em)] italic sm:text-[1.4rem]"
              data-reveal=""
            >
              {siteConfig.professionalHeadline}
            </p>

            <div
              className="mt-8 max-w-[56ch] space-y-5 text-[var(--mute)]"
              data-reveal=""
            >
              {siteConfig.fullBiography.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <p>
                Beyond formal coursework, Diya&rsquo;s work explores
                non-clinical life and relationship guidance, signature tarot
                card reading for reflective clarity, and complementary holistic
                wellness traditions &mdash; always maintaining clear boundaries
                between academic psychology and belief-based spiritual
                practices.
              </p>
              <p>
                Beyond formal coursework, Diya&rsquo;s work explores
                non-clinical life and relationship guidance, signature tarot
                card reading for reflective clarity, and complementary holistic
                wellness traditions &mdash; always maintaining clear boundaries
                between academic psychology and belief-based spiritual
                practices.
              </p>
            </div>

            <div
              className="mt-8 max-w-[56ch] border-l-2 border-[var(--accent)] bg-[var(--bg2)] p-4 text-[0.88rem] leading-relaxed text-[var(--mute)]"
              data-reveal=""
            >
              {siteConfig.eligibility.statusNote}
            </div>
          </div>

          <div
            className="max-[820px]:mx-auto max-[820px]:w-[min(84%,340px)] min-[821px]:w-[min(100%,420px)] min-[821px]:justify-self-end"
            data-reveal=""
          >
            <PortraitFrame variant="about" priority />
          </div>
        </div>
      </section>

      {/* Academic Journey & Practical Training */}
      <section
        aria-labelledby="about-education-heading"
        className="border-y border-[var(--line)] bg-[var(--bg2)] py-[clamp(4rem,8vw,7rem)]"
      >
        <div className="mx-auto grid w-[min(1240px,100%-2.5rem)] gap-[clamp(2rem,6vw,6rem)] min-[821px]:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="editorial-label" data-reveal="">
              Academic Journey
            </p>
            <h2
              id="about-education-heading"
              className="mt-3 text-[clamp(2.4rem,5vw,4rem)]"
              data-reveal=""
            >
              Learning, study &amp; <em className="editorial-em">grounding.</em>
            </h2>
          </div>

          <div className="space-y-12">
            <div data-reveal="">
              <h3 className="editorial-label mb-4">Higher Education</h3>
              <div className="border-t border-[var(--line)]">
                {siteConfig.education.map((edu) => (
                  <article
                    key={edu.id}
                    className="border-b border-[var(--line)] py-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="editorial-label text-[var(--em)]">
                        {edu.level}
                      </span>
                      {edu.yearLabel && (
                        <span className="text-[0.82rem] text-[var(--mute)]">
                          {edu.yearLabel}
                        </span>
                      )}
                    </div>
                    <h4 className="font-editorial-serif mt-2 text-[1.7rem] leading-tight font-medium text-[var(--ink)]">
                      {edu.degreeTitle
                        ? edu.degreeTitle
                        : `Postgraduate Studies in ${edu.fieldOfStudy}`}
                    </h4>
                    {(edu.institution || edu.location) && (
                      <p className="mt-1.5 text-[0.95rem] font-medium text-[var(--ink)]">
                        {[edu.institution, edu.location]
                          .filter(Boolean)
                          .join(', ')}
                      </p>
                    )}
                    <p className="mt-3 text-[0.95rem] text-[var(--mute)]">
                      {edu.summary}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div data-reveal="">
              <h3 className="editorial-label mb-4">Practical Training</h3>
              <div className="border-t border-[var(--line)]">
                {siteConfig.practicalTraining.map((item) => (
                  <article
                    key={item.id}
                    className="border-b border-[var(--line)] py-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-editorial-serif text-[1.7rem] leading-tight font-medium text-[var(--ink)]">
                        {item.organization}
                      </h4>
                      {(item.duration || item.yearLabel) && (
                        <span className="text-[0.82rem] text-[var(--mute)]">
                          {[item.duration, item.yearLabel]
                            .filter(Boolean)
                            .join(' · ')}
                        </span>
                      )}
                    </div>
                    {item.location && (
                      <p className="mt-1 text-[0.95rem] text-[var(--mute)]">
                        {item.location}
                      </p>
                    )}
                    {item.description && (
                      <p className="mt-3 text-[0.95rem] text-[var(--mute)]">
                        {item.description}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </div>

            {siteConfig.certificates.length > 0 && (
              <div data-reveal="">
                <h3 className="editorial-label mb-4">Certificates</h3>
                <ul className="border-t border-[var(--line)]">
                  {siteConfig.certificates.map((cert) => (
                    <li
                      key={cert.id}
                      className="border-b border-[var(--line)] py-4"
                    >
                      <p className="font-editorial-serif text-[1.3rem] font-medium text-[var(--ink)]">
                        {cert.title}
                      </p>
                      <p className="mt-1 text-[0.85rem] text-[var(--mute)]">
                        {[cert.issuer, cert.year].filter(Boolean).join(' · ')}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {siteConfig.achievements.length > 0 && (
              <div data-reveal="">
                <h3 className="editorial-label mb-4">Achievements</h3>
                <ul className="border-t border-[var(--line)]">
                  {siteConfig.achievements.map((ach) => (
                    <li
                      key={ach.id}
                      className="border-b border-[var(--line)] py-4"
                    >
                      <p className="font-editorial-serif text-[1.3rem] font-medium text-[var(--ink)]">
                        {ach.title}
                      </p>
                      {(ach.context || ach.year) && (
                        <p className="mt-1 text-[0.85rem] text-[var(--mute)]">
                          {[ach.context, ach.year].filter(Boolean).join(' · ')}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Guiding Principles & Psychology Interests */}
      <section
        id="interests"
        aria-labelledby="values-heading"
        className="py-[clamp(4rem,8vw,7rem)]"
      >
        <div className="mx-auto grid w-[min(1240px,100%-2.5rem)] gap-[clamp(2rem,6vw,6rem)] min-[821px]:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="editorial-label" data-reveal="">
              Values
            </p>
            <h2
              id="values-heading"
              className="mt-3 text-[clamp(2.4rem,5vw,4rem)]"
              data-reveal=""
            >
              Guiding <em className="editorial-em">principles.</em>
            </h2>
            <div className="mt-8 space-y-6">
              {siteConfig.personalValues.map((value) => (
                <div
                  key={value.title}
                  data-reveal=""
                  className="border-l border-[var(--accent)] pl-5"
                >
                  <h3 className="font-editorial-serif text-[1.45rem] font-medium text-[var(--ink)]">
                    {value.title}
                  </h3>
                  <p className="mt-1.5 text-[0.95rem] text-[var(--mute)]">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>

            <div
              className="mt-10 border-t border-[var(--line)] pt-6"
              data-reveal=""
            >
              <span className="editorial-label block">Languages</span>
              <p className="mt-2 text-[0.98rem] text-[var(--ink)]">
                {siteConfig.languages.join(' · ')}
              </p>
            </div>
          </div>

          <div>
            <p className="editorial-label" data-reveal="">
              Educational Focus
            </p>
            <h2 className="mt-3 text-[clamp(2.4rem,5vw,4rem)]" data-reveal="">
              Psychology <em className="editorial-em">interests.</em>
            </h2>
            <ol className="mt-8 border-t border-[var(--line)]">
              {siteConfig.areasOfInterest.map((item, idx) => (
                <li
                  key={item.id}
                  data-reveal=""
                  className="grid grid-cols-[2.2rem_1fr_1.6rem] items-center gap-x-4 gap-y-1 border-b border-[var(--line)] py-5"
                >
                  <span className="font-editorial-serif text-[1.15rem] text-[var(--em)] italic">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-editorial-serif text-[1.45rem] font-medium text-[var(--ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[0.92rem] text-[var(--mute)]">
                      {item.description}
                    </p>
                  </div>
                  <AreaIcon
                    id={ABOUT_ICON_MAP[item.id] ?? 'understanding-emotions'}
                  />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Bottom Contact Band */}
      <section className="bg-[var(--deep)] py-[clamp(3.5rem,7vw,6rem)] text-[var(--on-deep)]">
        <div className="mx-auto flex w-[min(1240px,100%-2.5rem)] flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="editorial-label text-[var(--sage)]">Connect</p>
            <h2 className="mt-2 text-[clamp(2.2rem,4.5vw,3.4rem)]">
              Let&rsquo;s start a{' '}
              <em className="text-[var(--terra)] italic">conversation.</em>
            </h2>
            <p className="mt-2 max-w-[52ch] opacity-85">
              Reach out for general enquiries, educational collaborations,
              workshops, or academic networking.
            </p>
          </div>
          <Link
            href="/contact"
            className="editorial-btn border-[var(--on-deep)] bg-[var(--on-deep)] text-[var(--deep)] hover:bg-transparent hover:text-[var(--on-deep)]"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
