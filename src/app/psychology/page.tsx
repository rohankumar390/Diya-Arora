import Link from 'next/link';
import { getServicesByCategory } from '@/config/services';
import { WELLBEING_HUBS } from '@/config/hubs';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';
import { EditorialRevealSetup } from '@/components/ui/Reveal';

export const metadata = createPageMetadata({
  title: 'Psychology & Mental Well-being',
  description:
    'Explore psychological education, emotional regulation, and responsible guides on stress, anxiety, and depression with transparent academic scope.',
  path: '/psychology',
  allowIndexingOverride: false,
});

export default function PsychologyPage() {
  const psychologyPages = getServicesByCategory('psychology');
  const hubs = Object.values(WELLBEING_HUBS);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Psychology & Mental Well-being', path: '/psychology' },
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

      <section className="pt-[clamp(2rem,5vw,4rem)] pb-16">
        <div className="mx-auto w-[min(1240px,100%-2.5rem)]">
          <div className="max-w-3xl">
            <p className="editorial-label" data-reveal="">
              Category A &bull; Psychology &amp; Mental Well-being
            </p>
            <h1
              className="mt-4 text-[clamp(2.8rem,6.5vw,5.4rem)]"
              data-reveal=""
            >
              Psychology &amp;{' '}
              <em className="editorial-em">mental well-being.</em>
            </h1>
            <p
              className="mt-5 max-w-[58ch] text-[1.1rem] text-[var(--mute)]"
              data-reveal=""
            >
              Dedicated to psychological literacy, emotional awareness, stress,
              anxiety, and low-mood education — informed by Diya Arora&rsquo;s
              Bachelor&rsquo;s degree in Psychology and ongoing Master&rsquo;s
              studies at Guru Nanak Dev University, Amritsar.
            </p>

            <div
              className="mt-8 border-l-2 border-[var(--accent)] bg-[var(--bg2)] p-5 text-[0.9rem] leading-relaxed text-[var(--mute)]"
              data-reveal=""
            >
              <strong className="font-semibold text-[var(--ink)]">
                Important Ethical Scope:
              </strong>{' '}
              Psychotherapy, clinical assessment, child psychology diagnosis,
              and independent clinical treatment are NOT currently advertised as
              active services on this website. All clinical-scope subpages stay
              marked as draft overviews until qualifications, registration, and
              supervision are verified.
            </div>
          </div>
        </div>
      </section>

      {/* Three Priority Educational Hubs: Stress, Anxiety, Depression */}
      <section className="border-y border-[var(--line)] bg-[var(--bg2)] py-[clamp(3.5rem,7vw,6rem)]">
        <div className="mx-auto w-[min(1240px,100%-2.5rem)]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="editorial-label">Core Educational Hubs</p>
              <h2 className="mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)]">
                Stress, anxiety &amp;{' '}
                <em className="editorial-em">depression literacy.</em>
              </h2>
            </div>
            <p className="max-w-[38ch] text-[0.94rem] text-[var(--mute)]">
              Evidence-informed reading hubs designed to encourage timely
              qualified care — separate from spiritual or holistic services.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {hubs.map((hub) => (
              <article
                key={hub.slug}
                className="flex flex-col justify-between border border-[var(--line)] bg-[var(--bg)] p-7"
              >
                <div>
                  <span className="editorial-label text-[0.65rem] text-[var(--em)]">
                    Educational Guide
                  </span>
                  <h3 className="mt-3 text-[1.9rem]">
                    <Link
                      href={hub.path}
                      className="transition-colors hover:text-[var(--em)]"
                    >
                      {hub.headlineLead}{' '}
                      <em className="editorial-em">{hub.headlineEmphasis}</em>
                    </Link>
                  </h3>
                  <p className="mt-3 text-[0.94rem] text-[var(--mute)]">
                    {hub.intro}
                  </p>
                </div>
                <Link
                  href={hub.path}
                  className="mt-6 inline-block self-start border-b border-[var(--accent)] pb-0.5 text-[0.85rem] font-semibold hover:text-[var(--em)]"
                >
                  Open guide &rarr;
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Psychology Focus & Draft Clinical Scope Routes */}
      <section className="py-[clamp(3.5rem,7vw,6rem)]">
        <div className="mx-auto grid w-[min(1240px,100%-2.5rem)] gap-10 min-[821px]:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="editorial-label">Academic &amp; Draft Areas</p>
            <h2 className="mt-3 text-[clamp(2.2rem,4.5vw,3.5rem)]">
              Psychological <em className="editorial-em">scope &amp; focus</em>
            </h2>
            <p className="mt-4 max-w-[42ch] text-[var(--mute)]">
              Explore foundational educational pages alongside draft
              clinical-scope previews clearly labeled for future eligibility
              verification.
            </p>
          </div>

          <div className="border-t border-[var(--line)]">
            {psychologyPages.map((pageItem) => (
              <div
                key={pageItem.slug}
                className="flex flex-col justify-between gap-3 border-b border-[var(--line)] py-5 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="editorial-label text-[0.65rem] text-[var(--em)]">
                    {pageItem.approvalStatus === 'draft-educational'
                      ? 'Draft / Pending Eligibility'
                      : 'Educational Overview'}
                  </span>
                  <h3 className="font-editorial-serif mt-1 text-[1.55rem] font-medium text-[var(--ink)]">
                    <Link
                      href={pageItem.path}
                      className="transition-colors hover:text-[var(--em)]"
                    >
                      {pageItem.title}
                    </Link>
                  </h3>
                  <p className="mt-1 max-w-[52ch] text-[0.92rem] text-[var(--mute)]">
                    {pageItem.summary}
                  </p>
                </div>
                <Link
                  href={pageItem.path}
                  className="shrink-0 self-start border-b border-[var(--line)] pb-0.5 text-[0.82rem] font-semibold sm:self-center"
                >
                  Read overview &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
