import { siteConfig } from '@/config/site';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';
import type { FaqItem } from '@/types/site';
import { TarotTriptych } from '@/components/ui/TarotTriptych';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { EditorialRevealSetup } from '@/components/ui/Reveal';
import { TrackedLink } from '@/components/ui/TrackedLink';

export const metadata = createPageMetadata({
  title:
    'Tarot Card Reading in Amritsar & Online India — Reflective Guidance | Diya Arora',
  description:
    'Discover Diya Arora’s signature approach to Tarot card reading for love, relationships, career crossroads, and personal reflection across Amritsar and online India — formats awaiting final confirmation.',
  path: '/tarot-card-reading',
  absoluteTitle: true,
  allowIndexingOverride: true,
});

const READING_TYPES = [
  {
    id: 'love-relationships',
    tag: 'Signature Focus · Subject to Confirmation',
    title: 'Love & Relationship',
    emphasis: 'Tarot',
    description:
      'Explore emotional dynamics, recurring communication blocks, unspoken patterns, and healthier relational boundaries without rigid predictions.',
    note: 'Covers personal relationship questions, partnership crossroads, and self-understanding.',
  },
  {
    id: 'career-direction',
    tag: 'Signature Focus · Subject to Confirmation',
    title: 'Career & Direction',
    emphasis: 'Tarot',
    description:
      'Step back during study milestones, workplace transitions, or creative choices to weigh priorities and move ahead with steady confidence.',
    note: 'Focused on clarity of options and practical decision reflection.',
  },
  {
    id: 'personal-growth',
    tag: 'Signature Focus · Subject to Confirmation',
    title: 'Personal Growth &',
    emphasis: 'Reflection',
    description:
      'Quiet inner check-ins designed to illuminate habits, emotional themes, and what feels ready for thoughtful release or renewed focus.',
    note: 'Rooted in personal agency rather than external determinism.',
  },
  {
    id: 'general-guidance',
    tag: 'Open Format · Subject to Confirmation',
    title: 'General Life',
    emphasis: 'Guidance',
    description:
      'An unhurried, open-ended spread when multiple areas of life feel intertwined and you want calm perspective before taking your next step.',
    note: 'Specific reading tiers and durations will be published once finalized.',
  },
];

const WHAT_TO_EXPECT_STEPS = [
  {
    step: '01',
    title: 'Clarifying Your Question',
    detail:
      'Sessions begin gently by framing open-ended, reflective questions rather than fatalistic yes-or-no tests.',
  },
  {
    step: '02',
    title: 'Drawing & Symbol Exploration',
    detail:
      'Cards are drawn and explored as symbolic prompts reflecting emotions, choices, blind spots, and present dynamics.',
  },
  {
    step: '03',
    title: 'Calm, Grounded Dialogue',
    detail:
      'Insights are discussed in clear, compassionate everyday language across English, Hindi, or Punjabi — focused on personal agency.',
  },
  {
    step: '04',
    title: 'Practical Next Reflections',
    detail:
      'You leave with clear reflections and thoughtful prompts you can act upon calmly, without dependency on repeated readings.',
  },
];

const TAROT_LANDING_FAQS: FaqItem[] = [
  {
    id: 'tl-what',
    question: 'What happens during a tarot card reading with Diya Arora?',
    answer:
      'Once final reading formats are confirmed, sessions centre on calm, grounded conversation: clarifying open questions, exploring card symbolism as a mirror for your situation, and discussing thoughtful next steps.',
  },
  {
    id: 'tl-predict',
    question: 'Does tarot reading guarantee specific future outcomes?',
    answer:
      'No. Tarot is shared here as a reflective spiritual tradition for intuition and self-understanding — never as deterministic fortune-telling or guaranteed predictions about relationships, health, finances, or life outcomes.',
  },
  {
    id: 'tl-modes',
    question:
      'Are online India and Amritsar in-person sessions currently confirmed?',
    answer:
      'Both online guidance across India and potential in-person availability in Amritsar are planned subject to final schedule, privacy, and format confirmation with Diya Arora. You can submit an availability enquiry anytime.',
  },
  {
    id: 'tl-pricing',
    question: 'What are the session duration and fees?',
    answer:
      'Exact session durations and pricing have not been published yet and remain subject to confirmation with Diya Arora. No online payment or automated booking is active at this stage.',
  },
  {
    id: 'tl-clinical',
    question:
      'Is tarot card reading a substitute for psychological therapy or medical advice?',
    answer:
      'No. Tarot card reading and complementary spiritual practices are strictly belief-based and never diagnose, treat, prevent, or cure medical or mental health conditions.',
  },
];

export default function TarotCardReadingPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Tarot Card Reading', path: '/tarot-card-reading' },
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

      {/* Signature Dark Forest Hero */}
      <section className="relative overflow-hidden bg-[var(--deep)] pt-[clamp(3rem,7vw,6rem)] pb-[clamp(4rem,8vw,7rem)] text-[var(--on-deep)]">
        <div className="relative z-10 mx-auto w-[min(1240px,100%-2.5rem)]">
          <div className="mx-auto max-w-3xl text-center">
            <p className="editorial-label text-[var(--sage)]" data-reveal="">
              Signature Offering &bull; Reflective Tarot Guidance
            </p>
            <h1 className="mt-4 text-[clamp(2.8rem,7vw,5.8rem)]" data-reveal="">
              Discover a New Perspective{' '}
              <em className="text-[var(--terra)] italic">Through Tarot.</em>
            </h1>
            <p
              className="mx-auto mt-6 max-w-[54ch] text-[1.1rem] opacity-90"
              data-reveal=""
            >
              Calm, contemporary tarot card reading for emotional clarity,
              relationship reflection, career crossroads, and everyday decisions
              — available in English, हिन्दी, and ਪੰਜਾਬੀ once finalized.
            </p>
            <div
              className="mt-8 flex flex-wrap justify-center gap-3"
              data-reveal=""
            >
              <TrackedLink
                href="/contact"
                eventName="tarot_enquiry_click"
                eventParams={{ source_section: 'tarot_hero' }}
                className="editorial-btn border-[var(--on-deep)] bg-[var(--on-deep)] text-[var(--deep)] hover:bg-transparent hover:text-[var(--on-deep)]"
              >
                Send Tarot Availability Enquiry
              </TrackedLink>
              <a
                href="#reading-types"
                className="editorial-btn border-white/30 bg-transparent text-[var(--on-deep)] hover:border-[var(--on-deep)] hover:bg-transparent hover:text-[var(--on-deep)]"
              >
                Explore Reading Themes
              </a>
            </div>
          </div>

          <div className="mt-14" data-reveal="">
            <TarotTriptych />
          </div>
        </div>

        <svg
          className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-auto w-full text-[var(--sage)] opacity-[0.18]"
          viewBox="0 0 1200 160"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 120C150 40 250 160 400 100S650 20 800 90s300 50 400-20M0 140C150 80 250 170 400 130S650 70 800 120s300 30 400-10" />
        </svg>
      </section>

      {/* Approach, Verified Standing & Transparent Logistics */}
      <section className="py-[clamp(4rem,8vw,7rem)]">
        <div className="mx-auto grid w-[min(1240px,100%-2.5rem)] gap-[clamp(2rem,6vw,5rem)] min-[821px]:grid-cols-2">
          <div data-reveal="">
            <p className="editorial-label">Diya&rsquo;s Approach to Tarot</p>
            <h2 className="mt-3 text-[clamp(2.2rem,4.5vw,3.5rem)]">
              Reflective inquiry,{' '}
              <em className="editorial-em">not superstition.</em>
            </h2>
            <p className="mt-5 text-[var(--mute)]">
              With an academic background in psychology (BA Psychology; pursuing
              Master&rsquo;s at Guru Nanak Dev University, Amritsar),{' '}
              {siteConfig.name} approaches tarot reading calmly and respectfully
              — treating each spread as a structured space to notice patterns,
              assumptions, and unspoken feelings rather than fear-based fortune
              telling.
            </p>
            <p className="mt-4 text-[0.94rem] text-[var(--mute)]">
              Verified details regarding specific tarot specializations, years
              of practice, formal credentials, and confirmed launch schedules
              are never overstated and will only be added after Diya&rsquo;s
              direct sign-off.
            </p>
          </div>

          <div
            className="border-t border-[var(--line)] pt-6 min-[821px]:border-t-0 min-[821px]:border-l min-[821px]:pt-0 min-[821px]:pl-10"
            data-reveal=""
          >
            <p className="editorial-label text-[var(--em)]">
              Availability, Duration &amp; Pricing Status
            </p>
            <ul className="mt-5 divide-y divide-[var(--line)] text-[0.95rem]">
              <li className="flex justify-between gap-4 py-3.5">
                <span className="text-[var(--mute)]">Online Availability</span>
                <span className="text-right text-[var(--ink)]">
                  India-wide (Formats pending confirmation)
                </span>
              </li>
              <li className="flex justify-between gap-4 py-3.5">
                <span className="text-[var(--mute)]">
                  Offline / Amritsar Location
                </span>
                <span className="text-right text-[var(--ink)]">
                  Subject to private venue confirmation
                </span>
              </li>
              <li className="flex justify-between gap-4 py-3.5">
                <span className="text-[var(--mute)]">
                  Session Duration &amp; Pricing
                </span>
                <span className="text-right text-[var(--ink)]">
                  To be published once confirmed by Diya
                </span>
              </li>
              <li className="flex justify-between gap-4 py-3.5">
                <span className="text-[var(--mute)]">Languages</span>
                <span className="text-right text-[var(--ink)]">
                  English &middot; हिन्दी &middot; ਪੰਜਾਬੀ
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Available Reading Themes (Subject to Confirmation) */}
      <section
        id="reading-types"
        className="scroll-mt-24 border-y border-[var(--line)] bg-[var(--bg2)] py-[clamp(4rem,8vw,7rem)]"
      >
        <div className="mx-auto w-[min(1240px,100%-2.5rem)]">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="editorial-label" data-reveal="">
                Available Reading Types
              </p>
              <h2 className="mt-3 text-[clamp(2.2rem,4.5vw,3.6rem)]">
                Proposed reading <em className="editorial-em">focuses</em>
              </h2>
            </div>
            <p
              className="max-w-[40ch] text-[0.93rem] text-[var(--mute)]"
              data-reveal=""
            >
              Each focus below outlines how reflective sessions are structured,
              remaining subject to Diya Arora&rsquo;s confirmation of formats
              and schedule.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {READING_TYPES.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between border border-[var(--line)] bg-[var(--bg)] p-7"
                data-reveal=""
              >
                <div>
                  <span className="editorial-label text-[0.65rem] text-[var(--em)]">
                    {item.tag}
                  </span>
                  <h3 className="mt-3 text-[clamp(1.65rem,2.6vw,2.15rem)]">
                    {item.title}{' '}
                    <em className="editorial-em">{item.emphasis}</em>
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-[1.68] text-[var(--mute)]">
                    {item.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-[var(--line)] pt-4 text-[0.84rem] text-[var(--ink)]/80">
                  {item.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect + Complementary Other Offerings Link */}
      <section className="py-[clamp(4rem,8vw,7rem)]">
        <div className="mx-auto w-[min(1240px,100%-2.5rem)]">
          <div className="mb-12 max-w-2xl" data-reveal="">
            <p className="editorial-label">What to Expect</p>
            <h2 className="mt-3 text-[clamp(2.2rem,4.5vw,3.5rem)]">
              Inside a calm, thoughtful{' '}
              <em className="editorial-em">session</em>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WHAT_TO_EXPECT_STEPS.map((item) => (
              <div
                key={item.step}
                className="border-t border-[var(--line)] pt-5"
                data-reveal=""
              >
                <span className="font-serif text-[1.8rem] text-[var(--em)]">
                  {item.step}
                </span>
                <h3 className="mt-2 text-[1.45rem]">{item.title}</h3>
                <p className="mt-2.5 text-[0.92rem] leading-[1.65] text-[var(--mute)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div
            className="mt-14 flex flex-wrap items-center justify-between gap-6 border border-[var(--line)] bg-[var(--bg2)] p-7"
            data-reveal=""
          >
            <div>
              <p className="editorial-label text-[var(--em)]">
                Interested in Tarot or Other Spiritual Offerings?
              </p>
              <p className="mt-2 max-w-[54ch] text-[0.96rem] text-[var(--mute)]">
                Reach out with a general availability enquiry, or explore
                Akashic Records Reading, astrology, numerology, crystal
                guidance, vastu, and pranic healing on the homepage.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <TrackedLink
                href="/contact"
                eventName="tarot_enquiry_click"
                eventParams={{ source_section: 'tarot_cta_band' }}
                className="editorial-btn"
              >
                Enquire About Tarot
              </TrackedLink>
              <TrackedLink
                href="/#other-services"
                eventName="contact_cta_click"
                eventParams={{ source_section: 'tarot_to_other_services' }}
                className="editorial-btn editorial-btn-ghost"
              >
                Other Offerings &rarr;
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>

      {/* Tarot FAQs + Responsible Disclaimer */}
      <section className="border-t border-[var(--line)] bg-[var(--bg2)] py-[clamp(4rem,8vw,7rem)]">
        <div className="mx-auto grid w-[min(1240px,100%-2.5rem)] gap-[clamp(2rem,6vw,5rem)] min-[821px]:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="editorial-label">Guidance Boundaries</p>
            <h2 className="mt-3 text-[clamp(2.2rem,4.5vw,3.5rem)]">
              Tarot <em className="editorial-em">questions</em>
            </h2>
            <p className="mt-4 text-[0.94rem] text-[var(--mute)]">
              Spiritual reflection is strictly distinct from evidence-based
              psychological treatment or medical care.
            </p>
            <p className="mt-4 border-l-2 border-[var(--terra)] pl-4 text-[0.86rem] text-[var(--mute)]">
              <strong className="text-[var(--ink)]">
                Responsible Spiritual Disclaimer:
              </strong>{' '}
              Tarot reading is a belief-based reflective practice intended for
              personal insight. It does not guarantee fixed outcomes or replace
              qualified medical, legal, financial, or clinical mental health
              care.
            </p>
          </div>
          <FaqAccordion items={TAROT_LANDING_FAQS} />
        </div>
      </section>
    </>
  );
}
