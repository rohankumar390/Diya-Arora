import Link from 'next/link';
import { WELLBEING_HUBS } from '@/config/hubs';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';
import { EditorialRevealSetup } from '@/components/ui/Reveal';

export const metadata = createPageMetadata({
  title: 'Resources & Educational Insights',
  description:
    'Browse Diya Arora’s separated educational resources on psychology & mental well-being (stress, anxiety, depression) and tarot & spiritual reflection.',
  path: '/resources',
  allowIndexingOverride: false,
});

const SPIRITUAL_TOPICS = [
  {
    title: 'Introduction to Tarot Reading',
    summary:
      'Understanding tarot as a calm, structured mirror for personal reflection rather than fatalistic prediction.',
    href: '/tarot-card-reading',
  },
  {
    title: 'Love & Relationship Tarot',
    summary:
      'Exploring dynamics, expectations, and emotional clarity in relationships through symbolic tarot spreads.',
    href: '/tarot-card-reading/love-and-relationships',
  },
  {
    title: 'Career & Direction Tarot',
    summary:
      'Reflecting thoughtfully on study choices, career pivots, and decision-making.',
    href: '/tarot-card-reading/career',
  },
  {
    title: 'Astrology, Numerology & Crystals',
    summary:
      'Grounded overviews of traditional Indian and intuitive wellness disciplines separated from clinical psychology.',
    href: '/astrology',
  },
  {
    title: 'Pranic Healing & Vastu Basics',
    summary:
      'Introduction to complementary energy relaxation and calm spatial design principles.',
    href: '/pranic-healing',
  },
];

export default function ResourcesPage() {
  const hubs = Object.values(WELLBEING_HUBS);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Resources', path: '/resources' },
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

      <section className="pt-[clamp(2rem,5vw,4rem)] pb-14">
        <div className="mx-auto w-[min(1240px,100%-2.5rem)]">
          <p className="editorial-label" data-reveal="">
            Curated Library &bull; Dual Track
          </p>
          <h1
            className="mt-4 max-w-[16ch] text-[clamp(2.8rem,6.5vw,5.4rem)]"
            data-reveal=""
          >
            Resources &amp; <em className="editorial-em">insights.</em>
          </h1>
          <p
            className="mt-5 max-w-[56ch] text-[1.1rem] text-[var(--mute)]"
            data-reveal=""
          >
            To uphold clear ethical and YMYL accuracy, psychology literacy
            articles and spiritual/holistic guides are organised into two
            completely separate sections below.
          </p>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--bg2)] py-[clamp(3.5rem,7vw,6rem)]">
        <div className="mx-auto w-[min(1240px,100%-2.5rem)]">
          <div className="mb-8">
            <p className="editorial-label text-[var(--em)]">
              Track 01 &bull; Evidence-Informed Literacy
            </p>
            <h2 className="mt-2 text-[clamp(2.2rem,4.5vw,3.5rem)]">
              Psychology &amp;{' '}
              <em className="editorial-em">mental well-being</em>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {hubs.map((hub) => (
              <article
                key={hub.slug}
                className="flex flex-col justify-between border border-[var(--line)] bg-[var(--bg)] p-6"
              >
                <div>
                  <span className="editorial-label text-[0.65rem]">
                    Well-being Hub
                  </span>
                  <h3 className="mt-2 text-[1.6rem]">
                    <Link href={hub.path} className="hover:text-[var(--em)]">
                      {hub.headlineLead}{' '}
                      <em className="editorial-em">{hub.headlineEmphasis}</em>
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-[0.9rem] text-[var(--mute)]">
                    {hub.intro}
                  </p>
                </div>
                <Link
                  href={hub.path}
                  className="mt-5 inline-block self-start border-b border-[var(--accent)] pb-0.5 text-[0.82rem] font-semibold"
                >
                  Read guide &rarr;
                </Link>
              </article>
            ))}

            <article className="flex flex-col justify-between border border-[var(--line)] bg-[var(--bg)] p-6">
              <div>
                <span className="editorial-label text-[0.65rem]">
                  Emotional Literacy
                </span>
                <h3 className="mt-2 text-[1.6rem]">
                  <Link
                    href="/psychology/emotional-wellbeing"
                    className="hover:text-[var(--em)]"
                  >
                    Emotional <em className="editorial-em">regulation</em>
                  </Link>
                </h3>
                <p className="mt-2.5 text-[0.9rem] text-[var(--mute)]">
                  Practical reflection on naming emotions, healthy boundaries,
                  and self-esteem.
                </p>
              </div>
              <Link
                href="/psychology/emotional-wellbeing"
                className="mt-5 inline-block self-start border-b border-[var(--accent)] pb-0.5 text-[0.82rem] font-semibold"
              >
                Read guide &rarr;
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="py-[clamp(3.5rem,7vw,6rem)]">
        <div className="mx-auto w-[min(1240px,100%-2.5rem)]">
          <div className="mb-8">
            <p className="editorial-label text-[var(--em)]">
              Track 02 &bull; Spiritual &amp; Belief-Based Traditions
            </p>
            <h2 className="mt-2 text-[clamp(2.2rem,4.5vw,3.5rem)]">
              Tarot &amp; <em className="editorial-em">spiritual reflection</em>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SPIRITUAL_TOPICS.map((topic) => (
              <article
                key={topic.href}
                className="border-t border-[var(--line)] pt-5"
              >
                <h3 className="font-editorial-serif text-[1.65rem] font-medium text-[var(--ink)]">
                  <Link href={topic.href} className="hover:text-[var(--em)]">
                    {topic.title}
                  </Link>
                </h3>
                <p className="mt-2 text-[0.93rem] text-[var(--mute)]">
                  {topic.summary}
                </p>
                <Link
                  href={topic.href}
                  className="mt-3 inline-block border-b border-[var(--line)] pb-0.5 text-[0.82rem] font-semibold hover:border-[var(--ink)]"
                >
                  Explore topic &rarr;
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
