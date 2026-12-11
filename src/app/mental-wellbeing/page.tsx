import { WELLBEING_HUBS } from '@/config/hubs';
import { siteConfig } from '@/config/site';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';
import type { FaqItem } from '@/types/site';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { EditorialRevealSetup } from '@/components/ui/Reveal';
import { TrackedLink } from '@/components/ui/TrackedLink';

export const metadata = createPageMetadata({
  title:
    'Mental Well-being — Stress, Anxiety & Emotional Health Education | Diya Arora',
  description:
    'Explore evidence-informed educational guides on stress, anxiety, low mood and depression, emotional regulation, self-esteem, relationship strain, and knowing when to seek qualified clinical support.',
  path: '/mental-wellbeing',
  absoluteTitle: true,
  allowIndexingOverride: true,
});

const ADDITIONAL_WELLBEING_TOPICS = [
  {
    id: 'emotional-wellbeing',
    title: 'Emotional Well-being',
    summary:
      'Building emotional literacy to recognize feelings without harsh judgement, name underlying needs, and respond constructively during challenging days.',
  },
  {
    id: 'psychological-wellbeing',
    title: 'Psychological Well-being',
    summary:
      'Nurturing autonomy, purpose, reflective habits, and everyday mental resilience grounded in psychological understanding.',
  },
  {
    id: 'emotional-overwhelm',
    title: 'Emotional Overwhelm',
    summary:
      'Understanding why stress accumulates until small demands feel unmanageable, and using paced grounding habits to regain steadiness.',
  },
  {
    id: 'self-esteem',
    title: 'Self-Esteem & Confidence',
    summary:
      'Examining harsh inner criticism, comparison traps, and how realistic self-compassion supports steadier self-worth.',
  },
  {
    id: 'relationship-stress',
    title: 'Relationship-Related Stress',
    summary:
      'Noticing how unclear boundaries, recurring misunderstandings, and unspoken expectations affect everyday emotional energy.',
  },
  {
    id: 'personal-growth',
    title: 'Personal Growth',
    summary:
      'Encouraging intentional self-reflection, value alignment, and sustainable life transitions at your own pace.',
  },
  {
    id: 'child-emotional-wellbeing',
    title: 'Child Emotional Well-being (Educational Interest)',
    summary:
      'An educational focus on healthy emotional environments, listening attentively to young voices, and supporting developmental resilience. Clinical child assessment requires a qualified specialist.',
  },
];

const HUB_KEYS: Array<keyof typeof WELLBEING_HUBS> = [
  'stress',
  'anxiety',
  'depression',
];

const WELLBEING_FAQS: FaqItem[] = [
  {
    id: 'mw-clinical-scope',
    question:
      'Does Diya Arora provide clinical therapy, diagnosis, or psychological treatment here?',
    answer:
      'No. Diya Arora holds a BA in Psychology and is pursuing her Master’s in Psychology at Guru Nanak Dev University, Amritsar. The mental well-being content on this page is strictly educational literacy and does not offer clinical psychotherapy, psychiatric diagnosis, child assessment, or emergency treatment.',
  },
  {
    id: 'mw-when-doctor',
    question:
      'When should I consult a qualified healthcare or mental health professional?',
    answer:
      'If stress, anxiety, or persistent low mood lasts beyond two weeks, interferes with sleep, study, work, or relationships, or includes thoughts of self-harm, please seek evaluation from a registered mental health practitioner, psychiatrist, or medical doctor.',
  },
  {
    id: 'mw-spiritual-boundary',
    question:
      'Are tarot reading or holistic wellness practices treatments for anxiety or depression?',
    answer:
      'Never. Spiritual and holistic traditions such as tarot card reading, crystals, or pranic healing are strictly belief-based reflective practices. They do not diagnose, prevent, treat, or cure mental health conditions.',
  },
  {
    id: 'mw-enquiry',
    question: 'What kind of enquiries can I send via the Contact section?',
    answer:
      'You are welcome to reach out regarding psychology education initiatives, community awareness discussions, collaborative writing, or general professional enquiries.',
  },
];

export default function MentalWellbeingPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Mental Well-being', path: '/mental-wellbeing' },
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
        {/* Page Header */}
        <header className="pt-[clamp(2.5rem,6vw,5rem)] pb-14">
          <div className="mx-auto w-[min(1120px,100%-2.5rem)]">
            <p className="editorial-label" data-reveal="">
              Educational Psychology &amp; Mental Well-being Hub
            </p>
            <h1
              className="mt-4 max-w-[18ch] text-[clamp(2.6rem,6.5vw,5.2rem)] leading-[1.03]"
              data-reveal=""
            >
              Understanding your{' '}
              <em className="editorial-em">emotional world</em> with clarity.
            </h1>
            <p
              className="mt-6 max-w-[60ch] text-[1.1rem] leading-[1.68] text-[var(--mute)]"
              data-reveal=""
            >
              Thoughtful, evidence-informed mental well-being literacy exploring
              stress, anxiety, persistent low mood, emotional regulation, and
              knowing when to reach out to a qualified professional.
            </p>

            {/* Quick Anchor Navigation */}
            <nav
              aria-label="Mental well-being topic sections"
              className="mt-8 flex flex-wrap gap-2.5"
              data-reveal=""
            >
              <a
                href="#stress"
                className="editorial-btn editorial-btn-ghost px-4 py-2 text-[0.78rem]"
              >
                Stress &rarr;
              </a>
              <a
                href="#anxiety"
                className="editorial-btn editorial-btn-ghost px-4 py-2 text-[0.78rem]"
              >
                Anxiety &rarr;
              </a>
              <a
                href="#depression"
                className="editorial-btn editorial-btn-ghost px-4 py-2 text-[0.78rem]"
              >
                Depression &amp; Low Mood &rarr;
              </a>
              <a
                href="#more-topics"
                className="editorial-btn editorial-btn-ghost px-4 py-2 text-[0.78rem]"
              >
                More Well-being Topics &rarr;
              </a>
              <a
                href="#support-helplines"
                className="editorial-btn editorial-btn-ghost px-4 py-2 text-[0.78rem]"
              >
                Helplines &amp; Care &rarr;
              </a>
            </nav>

            {/* E-E-A-T Authorship & Scope Transparency Bar */}
            <div
              className="mt-10 grid gap-4 border-y border-[var(--line)] py-5 text-[0.85rem] text-[var(--mute)] sm:grid-cols-3"
              data-reveal=""
            >
              <div>
                <span className="editorial-label block text-[0.65rem]">
                  Author &amp; Academic Standing
                </span>
                <span className="mt-1 block text-[var(--ink)]">
                  {siteConfig.name} — BA Psychology; Pursuing Master&rsquo;s in
                  Psychology, GNDU Amritsar
                </span>
              </div>
              <div>
                <span className="editorial-label block text-[0.65rem]">
                  Scope &amp; Editorial Review
                </span>
                <span className="mt-1 block text-[var(--ink)]">
                  Educational overview only. Clinical psychotherapy &amp;
                  assessment services remain unpublished pending eligibility.
                </span>
              </div>
              <div>
                <span className="editorial-label block text-[0.65rem]">
                  Last Content Review
                </span>
                <span className="mt-1 block text-[var(--ink)]">
                  {WELLBEING_HUBS.stress.lastReviewed} &middot; Informed by WHO,
                  APA, NIMH &amp; NHS literacy guides
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Core Hubs: Stress, Anxiety, Depression */}
        {HUB_KEYS.map((key, hubIndex) => {
          const hub = WELLBEING_HUBS[key];
          const isAltBg = hubIndex % 2 === 0;

          return (
            <section
              key={hub.slug}
              id={hub.slug}
              aria-labelledby={`heading-${hub.slug}`}
              className={`scroll-mt-24 border-t border-[var(--line)] py-[clamp(4rem,8vw,6.5rem)] ${
                isAltBg ? 'bg-[var(--bg2)]' : 'bg-[var(--bg)]'
              }`}
            >
              <div className="mx-auto w-[min(1120px,100%-2.5rem)]">
                <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
                  <div className="lg:sticky lg:top-28" data-reveal="">
                    <p className="editorial-label text-[var(--em)]">
                      {hub.eyebrow}
                    </p>
                    <h2
                      id={`heading-${hub.slug}`}
                      className="mt-3 text-[clamp(2.2rem,4.5vw,3.8rem)]"
                    >
                      {hub.headlineLead}{' '}
                      <em className="editorial-em">{hub.headlineEmphasis}.</em>
                    </h2>
                    <p className="mt-5 max-w-[44ch] text-[1.02rem] leading-[1.68] text-[var(--mute)]">
                      {hub.intro}
                    </p>

                    <div className="mt-8 border border-[var(--line)] bg-[var(--bg)] p-5">
                      <p className="editorial-label text-[0.66rem] text-[var(--em)]">
                        When to Seek Qualified Care
                      </p>
                      <ul className="mt-3 space-y-2.5 text-[0.9rem] text-[var(--mute)]">
                        {hub.whenToSeekHelp.map((item) => (
                          <li key={item}>&bull; {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-10">
                    {hub.sections.map((section) => (
                      <div
                        key={section.id}
                        className="border-b border-[var(--line)] pb-8 last:border-b-0 last:pb-0"
                        data-reveal=""
                      >
                        <h3 className="text-[clamp(1.5rem,2.8vw,2.1rem)]">
                          {section.heading}
                        </h3>
                        <div className="mt-3 space-y-3.5 text-[0.98rem] leading-[1.7] text-[var(--ink)]/90">
                          {section.paragraphs.map((p, idx) => (
                            <p key={idx}>{p}</p>
                          ))}
                        </div>
                        {section.bullets && (
                          <ul className="mt-4 space-y-2.5 border-l-2 border-[var(--accent)] pl-5 text-[0.94rem] leading-[1.65] text-[var(--mute)]">
                            {section.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        {/* Broader Emotional & Psychological Well-being Topics */}
        <section
          id="more-topics"
          aria-labelledby="heading-more-topics"
          className="scroll-mt-24 border-t border-[var(--line)] bg-[var(--bg)] py-[clamp(4rem,8vw,6.5rem)]"
        >
          <div className="mx-auto w-[min(1120px,100%-2.5rem)]">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="editorial-label" data-reveal="">
                  Broader Themes
                </p>
                <h2
                  id="heading-more-topics"
                  className="mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)]"
                >
                  Additional mental well-being{' '}
                  <em className="editorial-em">perspectives</em>
                </h2>
              </div>
              <p
                className="max-w-[40ch] text-[0.94rem] text-[var(--mute)]"
                data-reveal=""
              >
                Everyday psychological topics explored through educational
                reflection. Unverified clinical counselling and child assessment
                services remain unpublished.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {ADDITIONAL_WELLBEING_TOPICS.map((topic) => (
                <section
                  key={topic.id}
                  id={topic.id}
                  className="scroll-mt-24 border border-[var(--line)] bg-[var(--bg2)] p-6"
                  data-reveal=""
                >
                  <h3 className="text-[1.55rem]">{topic.title}</h3>
                  <p className="mt-3 text-[0.94rem] leading-[1.65] text-[var(--mute)]">
                    {topic.summary}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </section>

        {/* Crisis Support Helplines & Public Health References */}
        <section
          id="support-helplines"
          className="scroll-mt-24 border-t border-[var(--line)] bg-[var(--bg2)] py-[clamp(4rem,8vw,6.5rem)]"
        >
          <div className="mx-auto grid w-[min(1120px,100%-2.5rem)] gap-10 min-[821px]:grid-cols-2">
            <div
              className="border border-[var(--line)] bg-[var(--bg)] p-7"
              data-reveal=""
            >
              <p className="editorial-label text-[var(--em)]">
                India Helplines &amp; Immediate Care
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.8rem)]">
                Reaching qualified <em className="editorial-em">support</em>
              </h2>
              <p className="mt-3 text-[0.95rem] text-[var(--mute)]">
                If you or someone close to you is experiencing overwhelming
                distress, please speak directly with qualified clinicians or
                confidential public helplines:
              </p>
              <ul className="mt-6 space-y-4">
                {WELLBEING_HUBS.depression.supportResources.map((res) => (
                  <li
                    key={res.name}
                    className="border-b border-[var(--line)] pb-3.5 last:border-b-0 last:pb-0"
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

            <div className="flex flex-col justify-between gap-6" data-reveal="">
              <div>
                <p className="editorial-label">Sources &amp; Ethics</p>
                <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.8rem)]">
                  Evidence-informed <em className="editorial-em">references</em>
                </h2>
                <ul className="mt-5 space-y-3 border-t border-[var(--line)] pt-5 text-[0.93rem] text-[var(--mute)]">
                  {[
                    ...WELLBEING_HUBS.stress.references,
                    ...WELLBEING_HUBS.anxiety.references,
                  ].map((ref) => (
                    <li key={`${ref.source}-${ref.note}`}>
                      <strong className="text-[var(--ink)]">
                        {ref.source}:
                      </strong>{' '}
                      {ref.note}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-l-2 border-[var(--accent)] pl-4 text-[0.88rem] text-[var(--mute)]">
                  Psychology literacy on this website is never mixed with
                  diagnostic claims, nor presented alongside spiritual guidance
                  as treatment for mental health disorders.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <TrackedLink
                  href="/#contact"
                  eventName="contact_cta_click"
                  eventParams={{ source_section: 'mental_wellbeing_page' }}
                  className="editorial-btn"
                >
                  Send General Educational Enquiry
                </TrackedLink>
                <TrackedLink
                  href="/tarot-card-reading"
                  eventName="navigate_tarot_reading"
                  eventParams={{ source_section: 'mental_wellbeing_page' }}
                  className="editorial-btn editorial-btn-ghost"
                >
                  Explore Tarot Reading &rarr;
                </TrackedLink>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="border-t border-[var(--line)] bg-[var(--bg)] py-[clamp(4rem,8vw,6.5rem)]">
          <div className="mx-auto grid w-[min(1120px,100%-2.5rem)] gap-[clamp(2rem,6vw,5rem)] min-[821px]:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="editorial-label">Clarifications</p>
              <h2 className="mt-3 text-[clamp(2.2rem,4.5vw,3.5rem)]">
                Well-being <em className="editorial-em">questions</em>
              </h2>
              <p className="mt-4 text-[0.94rem] text-[var(--mute)]">
                Clear ethical boundaries protect both educational visitors and
                anyone seeking professional clinical care.
              </p>
            </div>
            <FaqAccordion items={WELLBEING_FAQS} />
          </div>
        </section>
      </article>
    </>
  );
}
