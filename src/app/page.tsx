import type { Metadata } from 'next';
import { BookOpen } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '@/config/site';
import {
  getEnquiryIntegrationStatus,
  getWeb3FormsAccessKey,
  isComingSoonMode,
} from '@/lib/env';
import { buildSpiritualOfferingsJsonLd, createPageMetadata } from '@/lib/seo';
import type { FaqItem } from '@/types/site';
import { ComingSoonView } from '@/components/sections/ComingSoonView';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { OtherOfferingsAccordion } from '@/components/sections/OtherOfferingsAccordion';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { PortraitFrame } from '@/components/ui/PortraitFrame';
import { AreaIcon } from '@/components/ui/AreaIcons';
import { TarotTriptych } from '@/components/ui/TarotTriptych';
import { EditorialRevealSetup } from '@/components/ui/Reveal';
import { TrackedLink } from '@/components/ui/TrackedLink';

const CORE_PILLARS = [
  {
    id: 'psychology',
    number: '01',
    iconId: 'understanding-emotions',
    scopeBadge: 'Educational Hub · Dedicated Page',
    title: 'Psychology & Mental Well-being',
    summary:
      'Evidence-informed education on stress, anxiety, low mood and depression, emotional regulation, and knowing when to seek clinical care.',
    topics: 'Stress · Anxiety · Depression · Emotional Well-being',
    href: '/mental-wellbeing',
    ctaLabel: 'Open Well-being Hub',
    eventName: 'navigate_mental_wellbeing' as const,
  },
  {
    id: 'life-relationships',
    number: '02',
    iconId: 'relationships',
    scopeBadge: 'Non-Clinical Guidance · Draft Scope',
    title: 'Life Counselling, Relationships & Child Interest',
    summary:
      'Reflective non-clinical guidance around personal transitions, interpersonal communication, confidence, and educational interest in child emotional well-being.',
    topics:
      'Life Counselling · Relationship Coaching · Child Psychology Interest',
    href: '#other-services',
    ctaLabel: 'View Scope & Offerings',
    eventName: undefined,
  },
  {
    id: 'tarot-spiritual',
    number: '03',
    iconId: 'self-esteem',
    scopeBadge: 'Signature Offering · Dedicated Page',
    title: 'Tarot Card Reading',
    summary:
      'Calm, contemporary symbolic tarot sessions for love and relationships, career direction, and personal clarity — without fatalistic predictions.',
    topics:
      'Love & Relationship Tarot · Career Direction · Personal Reflection',
    href: '/tarot-card-reading',
    ctaLabel: 'Explore Tarot Reading',
    eventName: 'navigate_tarot_reading' as const,
  },
  {
    id: 'holistic-wellness',
    number: '04',
    iconId: 'personal-growth',
    scopeBadge: 'Spiritual & Holistic Guidance',
    title: 'Akashic Records & Holistic Offerings',
    summary:
      'Spiritual guidance led by Akashic Records Reading alongside Pranic healing, Vastu consultation, Crystal guidance, Numerology, Astrology, Palm reading, and Face reading.',
    topics:
      'Akashic Records Reading · Pranic Healing · Vastu · Astrology & Numerology',
    href: '#other-services',
    ctaLabel: 'Explore Offerings',
    eventName: undefined,
  },
];

const WELLBEING_TOPICS = [
  {
    title: 'Stress',
    detail:
      'Recognizing chronic academic, work, and everyday pressures before exhaustion sets in.',
    href: '/mental-wellbeing#stress',
  },
  {
    title: 'Anxiety',
    detail:
      'Understanding overthinking, anticipatory worry, and when clinical assessment helps.',
    href: '/mental-wellbeing#anxiety',
  },
  {
    title: 'Low mood & depression',
    detail:
      'Differentiating passing sadness from persistent low mood and finding qualified care.',
    href: '/mental-wellbeing#depression',
  },
  {
    title: 'Emotional overwhelm',
    detail:
      'Developing emotional literacy to notice and regulate intense feelings steadily.',
    href: '/mental-wellbeing#emotional-overwhelm',
  },
  {
    title: 'Relationship difficulties',
    detail:
      'Exploring communication patterns, personal boundaries, and mutual understanding.',
    href: '/mental-wellbeing#relationship-stress',
  },
  {
    title: 'Low self-confidence',
    detail:
      'Questioning harsh inner narratives and nurturing grounded self-worth.',
    href: '/mental-wellbeing#self-esteem',
  },
];

const TAROT_READING_THEMES = [
  {
    title: 'Love & Relationship Tarot',
    detail:
      'Reflecting calmly on emotional dynamics, expectations, and communication clarity.',
    href: '/tarot-card-reading#reading-types',
  },
  {
    title: 'Career & Direction Tarot',
    detail:
      'Examining work transitions, study crossroads, and intuitive decision perspective.',
    href: '/tarot-card-reading#reading-types',
  },
  {
    title: 'Personal Growth Tarot',
    detail:
      'Thoughtful prompts for inner alignment, recurring patterns, and intentional habits.',
    href: '/tarot-card-reading#reading-types',
  },
  {
    title: 'General Life Guidance',
    detail:
      'Open reflective sessions when seeking clarity during everyday change (formats awaiting confirmation).',
    href: '/tarot-card-reading#reading-types',
  },
];

const TAROT_FAQS: FaqItem[] = [
  {
    id: 'tarot-approach',
    question: 'How is tarot reading approached on this website?',
    answer:
      'Tarot is shared as a grounded, reflective spiritual practice for gaining perspective and self-awareness — never as guaranteed fortune-telling or fixed future prediction.',
  },
  {
    id: 'tarot-formats',
    question: 'Are individual reading formats and pricing finalized?',
    answer:
      'Not yet. Session formats, duration, fees, and confirmed online India or Amritsar availability are awaiting final confirmation with Diya Arora. You can send an availability enquiry below.',
  },
  {
    id: 'tarot-vs-psychology',
    question: 'Does tarot replace psychological counselling or medical care?',
    answer:
      'No. Tarot and spiritual practices are belief-based reflective traditions and never substitute for evidence-based mental health care or medical treatment.',
  },
];

const GENERAL_FAQS: FaqItem[] = [
  {
    id: 'website-scope',
    question: 'How do psychology, guidance, and tarot fit under one brand?',
    answer:
      'Diya brings academic psychology studies together with non-clinical personal growth guidance and spiritual reflection, while keeping every discipline clearly separated: psychology education and draft clinical scopes are never blended with tarot, astrology, or holistic beliefs.',
  },
  {
    id: 'educational-background',
    question: 'What is Diya’s verified educational background?',
    answer:
      'Diya holds a Bachelor’s degree in Psychology and is currently pursuing a Master’s degree in Psychology at Guru Nanak Dev University, Amritsar, alongside practical training exposure at Bhatia Hospital.',
  },
  {
    id: 'clinical-availability',
    question:
      'Are clinical psychotherapy or child psychology consultations currently available?',
    answer:
      'Not yet. Psychotherapy, child psychology assessments, diagnosis, and clinical treatment remain draft offerings until Diya’s postgraduate qualifications, formal eligibility, and supervision are verified.',
  },
  {
    id: 'akashic-records-faq',
    question: 'What is Akashic Records Reading and how is it approached?',
    answer:
      'Akashic Records Reading is offered as a contemplative spiritual practice for self-reflection, personal exploration, and spiritual guidance. Offered for Akashic Records Reading enquiries in Amritsar and general availability questions online, sessions encourage grounded introspection without supernatural guarantees, medical promises, or overlap with clinical psychology.',
  },
  {
    id: 'holistic-scope',
    question: 'What do spiritual guidance and holistic wellness include here?',
    answer:
      'Akashic Records Reading, Pranic healing, Vastu consultation, crystal guidance, numerology, astrology, palm reading, and face reading are presented here strictly as spiritual or complementary belief-based traditions — never as cures or treatments for medical or mental health conditions.',
  },
  {
    id: 'how-to-contact',
    question: 'How can I enquire about services or educational collaborations?',
    answer:
      'Select your topic in the enquiry form below. Please avoid sharing medical records, diagnoses, or sensitive children’s information.',
  },
];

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
    title: 'Diya Arora — Psychology Education, Life Guidance & Tarot Reading',
    description:
      'Clarity for the Mind. Balance for Life. Explore Diya Arora’s psychology and mental well-being education, reflective life guidance, signature tarot card reading, and holistic perspectives.',
    path: '/',
    absoluteTitle: true,
  });
}

export default function HomePage() {
  if (isComingSoonMode()) {
    return <ComingSoonView />;
  }

  const enquiryStatus = getEnquiryIntegrationStatus();
  const web3FormsAccessKey = getWeb3FormsAccessKey();
  const whatsappUrl = buildWhatsAppUrl();
  const hasInstagram =
    siteConfig.features.instagram && Boolean(siteConfig.socials.instagram);

  const spiritualOfferingsJsonLd = buildSpiritualOfferingsJsonLd();

  return (
    <>
      <EditorialRevealSetup />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(spiritualOfferingsJsonLd).replace(
            /</g,
            '\\u003c'
          ),
        }}
      />

      {/* 1. Editorial Arch Hero */}
      <section
        aria-labelledby="hero-heading"
        className="overflow-x-clip pt-[clamp(1.5rem,4vw,3rem)] pb-16"
      >
        <div className="mx-auto grid w-[min(1240px,100%-2.5rem)] items-center gap-[clamp(2rem,6vw,6rem)] min-[821px]:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="editorial-label">
              Psychology &bull; Life Guidance &bull; Spiritual Wellness
            </p>
            <h1
              id="hero-heading"
              className="mt-5 mb-6 text-[clamp(2.55rem,11.5vw,3.9rem)] min-[821px]:text-[clamp(3rem,6.8vw,6.2rem)]"
            >
              Find <em className="editorial-em">Clarity.</em> Restore Balance.
              Discover <em className="editorial-em">Yourself.</em>
            </h1>
            <p className="mb-9 max-w-[40ch] text-[1.12rem] text-[var(--mute)]">
              Explore a thoughtful approach to emotional well-being, personal
              growth, relationship guidance, and spiritual reflection.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#expertise" className="editorial-btn">
                <span>Explore Services</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M4 12h16M14 6l6 6-6 6" />
                </svg>
              </a>
              <TrackedLink
                href="/tarot-card-reading"
                eventName="navigate_tarot_reading"
                eventParams={{ source_section: 'hero' }}
                className="editorial-btn editorial-btn-ghost"
              >
                Discover Tarot Reading
              </TrackedLink>
            </div>
          </div>

          <div className="max-[820px]:-order-1 max-[820px]:mx-auto max-[820px]:w-[min(78%,340px)] min-[821px]:w-[min(100%,460px)] min-[821px]:justify-self-end">
            <PortraitFrame variant="hero" priority />
          </div>
        </div>
      </section>

      {/* 2. Brand Positioning Tagline Band */}
      <section
        aria-labelledby="intro-heading"
        className="border-y border-[var(--line)] py-[clamp(4rem,9vw,7.5rem)] text-center"
      >
        <div className="mx-auto w-[min(1240px,100%-2.5rem)]">
          <p className="editorial-label" data-reveal="">
            A Unified Personal Brand
          </p>
          <h2
            id="intro-heading"
            className="mx-auto mt-4 mb-6 max-w-[20ch] text-[clamp(2.2rem,5.5vw,4.5rem)]"
            data-reveal=""
          >
            Clarity for the <em className="editorial-em">Mind.</em> Balance for{' '}
            <em className="editorial-em">Life.</em>
          </h2>
          <p className="mx-auto max-w-[60ch] text-[var(--mute)]" data-reveal="">
            Grounded in psychological education while honouring reflective
            spiritual traditions — bringing together emotional awareness, life
            and relationship guidance, signature tarot reading, and holistic
            wellness with transparent ethical boundaries.
          </p>
        </div>
      </section>

      {/* 3. Areas of Expertise */}
      <section
        id="expertise"
        aria-labelledby="expertise-heading"
        className="scroll-mt-24 bg-[var(--bg2)] py-[clamp(4rem,9vw,8rem)]"
      >
        <div className="mx-auto w-[min(1240px,100%-2.5rem)]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="editorial-label" data-reveal="">
                Practice Architecture
              </p>
              <h2
                id="expertise-heading"
                className="mt-3 max-w-[16ch] text-[clamp(2.4rem,5.5vw,4.5rem)]"
                data-reveal=""
              >
                Areas of <em className="editorial-em">focus</em>
              </h2>
            </div>
            <p className="max-w-[42ch] text-[var(--mute)]" data-reveal="">
              A focused four-page website structure keeping psychology literacy
              separate from non-clinical life reflection, tarot reading, and
              traditional holistic practices.
            </p>
          </div>

          <ol className="border-t border-[var(--line)]">
            {CORE_PILLARS.map((pillar) => (
              <li
                key={pillar.id}
                data-reveal=""
                className="border-b border-[var(--line)] py-7 transition-[padding] duration-300 ease-[var(--ease)] hover:px-3"
              >
                <div className="grid grid-cols-[2.5rem_1fr_1.6rem] items-start gap-x-4 gap-y-2 min-[821px]:grid-cols-[4rem_1.05fr_1.35fr_auto] min-[821px]:items-center min-[821px]:gap-6">
                  <span className="font-editorial-serif text-[1.35rem] text-[var(--em)] italic">
                    {pillar.number}
                  </span>

                  <div>
                    <span className="editorial-label block text-[0.65rem] text-[var(--em)]">
                      {pillar.scopeBadge}
                    </span>
                    <h3 className="mt-1 text-[clamp(1.6rem,2.9vw,2.25rem)]">
                      <TrackedLink
                        href={pillar.href}
                        eventName={pillar.eventName}
                        eventParams={
                          pillar.eventName
                            ? { source_section: 'expertise_list' }
                            : undefined
                        }
                        className="transition-colors hover:text-[var(--em)]"
                      >
                        {pillar.title}
                      </TrackedLink>
                    </h3>
                  </div>

                  <div className="col-start-2 col-end-4 min-[821px]:col-auto">
                    <p className="text-[0.97rem] text-[var(--mute)]">
                      {pillar.summary}
                    </p>
                    <p className="mt-2 text-[0.82rem] text-[var(--ink)]/80">
                      {pillar.topics}
                    </p>
                  </div>

                  <div className="col-start-3 row-start-1 flex items-center gap-3 min-[821px]:col-auto min-[821px]:row-auto">
                    <TrackedLink
                      href={pillar.href}
                      eventName={pillar.eventName}
                      eventParams={
                        pillar.eventName
                          ? { source_section: 'expertise_explore' }
                          : undefined
                      }
                      className="hidden border-b border-[var(--line)] pb-0.5 text-[0.82rem] font-semibold whitespace-nowrap transition-colors hover:border-[var(--ink)] min-[821px]:inline-block"
                    >
                      {pillar.ctaLabel}
                    </TrackedLink>
                    <AreaIcon id={pillar.iconId} />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Mental Well-being & Educational Literacy Section */}
      <section
        id="wellbeing"
        aria-labelledby="wellbeing-heading"
        className="scroll-mt-24 py-[clamp(4rem,9vw,8rem)]"
      >
        <div className="mx-auto w-[min(1240px,100%-2.5rem)]">
          <div className="grid gap-[clamp(2rem,6vw,5rem)] min-[821px]:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="editorial-label" data-reveal="">
                Mental Well-being Education
              </p>
              <h2
                id="wellbeing-heading"
                className="mt-3 mb-5 text-[clamp(2.3rem,5vw,4rem)]"
                data-reveal=""
              >
                Making sense of{' '}
                <em className="editorial-em">everyday struggle.</em>
              </h2>
              <p className="max-w-[44ch] text-[var(--mute)]" data-reveal="">
                Whether you are noticing stress, persistent anxiety, low mood,
                emotional overwhelm, or strained confidence, clear education is
                a compassionate first step.
              </p>
              <div
                className="mt-6 max-w-[44ch] border-l-2 border-[var(--accent)] bg-[var(--bg2)] p-4 text-[0.85rem] leading-relaxed text-[var(--mute)]"
                data-reveal=""
              >
                <strong className="font-semibold text-[var(--ink)]">
                  Responsible care note:
                </strong>{' '}
                These guides are educational only and do not offer clinical
                diagnosis or treatment. If symptoms persist or distress feels
                overwhelming, please consult a qualified mental health
                professional or call{' '}
                <strong className="font-semibold text-[var(--ink)]">
                  Tele-MANAS 14416
                </strong>{' '}
                (India 24/7).
              </div>
              <div className="mt-7" data-reveal="">
                <TrackedLink
                  href="/mental-wellbeing"
                  eventName="navigate_mental_wellbeing"
                  eventParams={{ source_section: 'wellbeing_overview' }}
                  className="editorial-btn"
                >
                  Open Mental Well-being Hub &rarr;
                </TrackedLink>
              </div>
            </div>

            <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2" data-reveal="">
              {WELLBEING_TOPICS.map((topic) => (
                <article
                  key={topic.title}
                  className="border-t border-[var(--line)] pt-5"
                >
                  <h3 className="font-editorial-serif text-[1.6rem] font-medium text-[var(--ink)]">
                    <TrackedLink
                      href={topic.href}
                      eventName="navigate_mental_wellbeing"
                      eventParams={{ source_section: 'wellbeing_topic_grid' }}
                      className="transition-colors hover:text-[var(--em)]"
                    >
                      {topic.title}
                    </TrackedLink>
                  </h3>
                  <p className="mt-2 text-[0.93rem] text-[var(--mute)]">
                    {topic.detail}
                  </p>
                  <TrackedLink
                    href={topic.href}
                    eventName="navigate_mental_wellbeing"
                    eventParams={{ source_section: 'wellbeing_topic_link' }}
                    className="mt-3 inline-block border-b border-[var(--line)] pb-0.5 text-[0.82rem] font-semibold transition-colors hover:border-[var(--ink)]"
                  >
                    Read section &rarr;
                  </TrackedLink>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Signature Tarot Card Reading Section (Distinctive Deep Forest Showcase) */}
      <section
        id="tarot"
        aria-labelledby="tarot-heading"
        className="relative scroll-mt-24 overflow-hidden bg-[var(--deep)] py-[clamp(4.5rem,10vw,8.5rem)] text-[var(--on-deep)]"
      >
        <div className="relative z-10 mx-auto w-[min(1240px,100%-2.5rem)]">
          <div className="mx-auto max-w-3xl text-center">
            <p className="editorial-label text-[var(--sage)]" data-reveal="">
              Signature Offering &bull; Tarot &amp; Spiritual Reflection
            </p>
            <h2
              id="tarot-heading"
              className="mt-4 mb-6 text-[clamp(2.5rem,6.5vw,5.4rem)]"
              data-reveal=""
            >
              Discover a New Perspective{' '}
              <em className="text-[var(--terra)] italic">Through Tarot.</em>
            </h2>
            <p className="mx-auto max-w-[54ch] opacity-90" data-reveal="">
              Approached not as superstition or fixed fortune-telling, but as a
              quiet symbolic mirror — helping you pause, untangle mixed
              feelings, and look at life&rsquo;s questions with steadiness.
            </p>
          </div>

          <div className="my-12" data-reveal="">
            <TarotTriptych />
          </div>

          <div
            className="grid gap-6 border-y border-white/15 py-10 sm:grid-cols-2 lg:grid-cols-4"
            data-reveal=""
          >
            {TAROT_READING_THEMES.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-editorial-serif text-[1.45rem] font-medium text-[var(--on-deep)]">
                    <TrackedLink
                      href={item.href}
                      eventName="navigate_tarot_reading"
                      eventParams={{ source_section: 'tarot_themes_grid' }}
                      className="transition-colors hover:text-[var(--terra)]"
                    >
                      {item.title}
                    </TrackedLink>
                  </h3>
                  <p className="mt-2 text-[0.9rem] text-[var(--on-deep)]/80">
                    {item.detail}
                  </p>
                </div>
                <TrackedLink
                  href={item.href}
                  eventName="navigate_tarot_reading"
                  eventParams={{ source_section: 'tarot_theme_link' }}
                  className="mt-4 inline-block self-start border-b border-[var(--terra)] pb-0.5 text-[0.8rem] font-semibold tracking-wide text-[var(--terra)]"
                >
                  View focus &rarr;
                </TrackedLink>
              </article>
            ))}
          </div>

          <div
            className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-start"
            data-reveal=""
          >
            <div>
              <p className="editorial-label text-[var(--sage)]">
                Tarot Questions &amp; Scope
              </p>
              <p className="mt-3 max-w-[42ch] text-[0.95rem] text-[var(--on-deep)]/85">
                Individual session formats, duration, and fees are currently
                awaiting confirmation with Diya Arora. Tarot and holistic
                practices complement reflection and never replace clinical care.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <TrackedLink
                  href="/tarot-card-reading"
                  eventName="navigate_tarot_reading"
                  eventParams={{ source_section: 'tarot_showcase_cta' }}
                  className="editorial-btn border-[var(--on-deep)] bg-[var(--on-deep)] text-[var(--deep)] hover:bg-transparent hover:text-[var(--on-deep)]"
                >
                  Explore Tarot Reading &rarr;
                </TrackedLink>
                <TrackedLink
                  href="#contact"
                  eventName="tarot_enquiry_click"
                  eventParams={{ source_section: 'tarot_showcase_enquiry' }}
                  className="editorial-btn border-white/30 bg-transparent text-[var(--on-deep)] hover:border-[var(--on-deep)] hover:bg-transparent hover:text-[var(--on-deep)]"
                >
                  Send Tarot Enquiry
                </TrackedLink>
              </div>
            </div>

            <div className="border-t border-white/20">
              {TAROT_FAQS.map((item) => (
                <div key={item.id} className="border-b border-white/20 py-4">
                  <h3 className="font-editorial-serif text-[1.28rem] font-medium text-[var(--on-deep)]">
                    {item.question}
                  </h3>
                  <p className="mt-1.5 text-[0.9rem] text-[var(--on-deep)]/80">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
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

      {/* 6. About Diya Arora */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="scroll-mt-24 py-[clamp(4rem,9vw,8rem)]"
      >
        <div className="mx-auto grid w-[min(1240px,100%-2.5rem)] items-center gap-[clamp(2rem,6vw,6rem)] min-[821px]:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal="">
            <PortraitFrame
              variant="about"
              altOverride="Diya Arora — Postgraduate Psychology Student at GNDU"
              className="max-[820px]:max-w-[340px]"
            />
          </div>

          <div>
            <p className="editorial-label" data-reveal="">
              About Diya Arora
            </p>
            <h2
              id="about-heading"
              className="mt-3 mb-5 text-[clamp(2.4rem,5vw,4rem)]"
              data-reveal=""
            >
              Hello, I&rsquo;m <em className="editorial-em">Diya.</em>
            </h2>
            <p className="max-w-[54ch] text-[var(--mute)]" data-reveal="">
              Based in Amritsar, Punjab, I hold a Bachelor&rsquo;s degree in
              Psychology and am currently pursuing my Master&rsquo;s degree in
              Psychology at Guru Nanak Dev University (GNDU), alongside
              practical training exposure at Bhatia Hospital.
            </p>
            <p className="mt-4 max-w-[54ch] text-[var(--mute)]" data-reveal="">
              Alongside academic psychology, my personal interests span life and
              relationship reflection, signature tarot card reading, and
              holistic wellness traditions — always distinguishing academic
              study from reflective spiritual practices.
            </p>

            <ul
              className="mt-6 mb-8 border-t border-[var(--line)]"
              data-reveal=""
            >
              <li className="flex justify-between gap-4 border-b border-[var(--line)] py-3.5 text-[0.95rem]">
                <span className="text-[var(--mute)]">Completed</span>
                <span className="text-right">
                  Bachelor&rsquo;s in Psychology
                </span>
              </li>
              <li className="flex justify-between gap-4 border-b border-[var(--line)] py-3.5 text-[0.95rem]">
                <span className="text-[var(--mute)]">Currently pursuing</span>
                <span className="text-right">
                  Master&rsquo;s in Psychology, Guru Nanak Dev University
                </span>
              </li>
              <li className="flex justify-between gap-4 border-b border-[var(--line)] py-3.5 text-[0.95rem]">
                <span className="text-[var(--mute)]">Practical training</span>
                <span className="text-right">Bhatia Hospital</span>
              </li>
              <li className="flex justify-between gap-4 border-b border-[var(--line)] py-3.5 text-[0.95rem]">
                <span className="text-[var(--mute)]">Languages</span>
                <span className="text-right">
                  English &middot; हिन्दी &middot; ਪੰਜਾਬੀ
                </span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3" data-reveal="">
              <TrackedLink
                href="/mental-wellbeing"
                eventName="navigate_mental_wellbeing"
                eventParams={{ source_section: 'about_cta' }}
                className="editorial-btn editorial-btn-ghost"
              >
                Explore Well-being Hub
              </TrackedLink>
              <TrackedLink
                href="/contact"
                eventName="contact_cta_click"
                eventParams={{ source_section: 'about_cta' }}
                className="editorial-btn editorial-btn-ghost"
              >
                Send General Enquiry
              </TrackedLink>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Other Offerings: Life Guidance & Complementary Spiritual/Holistic Traditions */}
      <section
        id="other-services"
        aria-labelledby="other-services-heading"
        className="scroll-mt-24 border-t border-[var(--line)] bg-[var(--bg2)] py-[clamp(4rem,9vw,8rem)]"
      >
        <div className="mx-auto grid w-[min(1240px,100%-2.5rem)] gap-[clamp(2rem,6vw,5rem)] min-[821px]:grid-cols-[0.88fr_1.12fr] min-[821px]:items-start">
          <div className="min-[821px]:sticky min-[821px]:top-28" data-reveal="">
            <p className="editorial-label">
              Other Services &amp; Guidance Pillars
            </p>
            <h2
              id="other-services-heading"
              className="mt-3 mb-5 text-[clamp(2.3rem,5vw,4rem)]"
            >
              Life guidance &amp;{' '}
              <em className="editorial-em">holistic offerings</em>
            </h2>
            <p className="max-w-[46ch] text-[var(--mute)]">
              During this initial phase, non-clinical personal guidance and
              complementary spiritual traditions sit right here on the homepage
              so visitors can explore everything cleanly without clutter.
            </p>

            <div className="mt-7 space-y-4 border-y border-[var(--line)] py-6">
              <div>
                <p className="editorial-label text-[0.64rem] text-[var(--em)]">
                  Personal &amp; Non-Clinical Guidance
                </p>
                <h3 className="font-editorial-serif mt-1.5 text-[1.45rem] font-medium">
                  Life Counselling &amp; Relationship Coaching
                </h3>
                <p className="mt-1.5 text-[0.92rem] text-[var(--mute)]">
                  Supportive non-clinical dialogue for life transitions,
                  communication patterns, personal boundaries, and confidence —
                  distinct from medical or clinical therapy.
                </p>
              </div>
              <div className="border-t border-[var(--line)] pt-4">
                <p className="editorial-label text-[0.64rem] text-[var(--em)]">
                  Academic &amp; Educational Interest
                </p>
                <h3 className="font-editorial-serif mt-1.5 text-[1.45rem] font-medium">
                  Child Psychology &amp; Family Literacy
                </h3>
                <p className="mt-1.5 text-[0.92rem] text-[var(--mute)]">
                  Educational interest in children&rsquo;s emotional worlds and
                  supportive parenting environments. Clinical child assessment
                  services remain unpublished pending professional eligibility.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <TrackedLink
                href="/contact"
                eventName="contact_cta_click"
                eventParams={{ source_section: 'other_services' }}
                className="editorial-btn editorial-btn-ghost"
              >
                Ask About Offerings
              </TrackedLink>
            </div>
          </div>

          <div className="space-y-8" data-reveal="">
            {/* Confirmed Featured Spiritual Guidance Card: Akashic Records Reading */}
            <article
              id="akashic-records-reading"
              aria-labelledby="akashic-records-heading"
              className="scroll-mt-28 border border-[var(--line)] bg-[var(--bg)] p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="editorial-label text-[0.64rem] text-[var(--em)]">
                    Confirmed Offering &bull; Spiritual Guidance in Amritsar
                  </span>
                  <h3
                    id="akashic-records-heading"
                    className="font-editorial-serif mt-2 text-[clamp(1.65rem,2.8vw,2.15rem)] font-medium text-[var(--ink)]"
                  >
                    Akashic Records <em className="editorial-em">Reading</em>
                  </h3>
                </div>
                <div
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center border border-[var(--line)] bg-[var(--bg2)] text-[var(--em)]"
                >
                  <BookOpen className="h-5 w-5" strokeWidth={1.6} />
                </div>
              </div>

              <p className="mt-4 text-[0.95rem] leading-[1.68] text-[var(--mute)]">
                A contemplative spiritual practice dedicated to self-reflection,
                personal exploration, and soulful spiritual guidance. Approached
                as an unhurried space for Akashic Records guidance in Amritsar —
                with enquiries open to check upcoming online Akashic Records
                Reading availability — sessions centre on thoughtful personal
                clarity rather than rigid predictions.
              </p>

              <p className="mt-3 text-[0.83rem] leading-[1.6] text-[var(--ink)]/85">
                <strong className="font-semibold">Clear Distinction:</strong>{' '}
                Akashic Records Reading is a spiritual reflection practice and
                remains completely separate from academic psychology education
                or clinical mental health care. Exact session formats and
                timings are shared directly upon enquiry.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <TrackedLink
                  href="/contact"
                  eventName="contact_cta_click"
                  eventParams={{ source_section: 'akashic_records_card' }}
                  className="editorial-btn"
                >
                  Enquire About Akashic Records &rarr;
                </TrackedLink>
              </div>
            </article>

            <div>
              <p className="editorial-label mb-3 text-[var(--em)]">
                Expand Complementary Disciplines
              </p>
              <OtherOfferingsAccordion />
              <p className="mt-5 text-[0.82rem] text-[var(--mute)]">
                Akashic Records Reading and all complementary practices (Pranic
                healing, Vastu consultation, Crystal guidance, Numerology,
                Astrology, Palm reading, and Face reading) are belief-based
                spiritual traditions and never claim to diagnose, prevent,
                treat, or cure any medical or mental health condition.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Frequently Asked Questions */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="scroll-mt-24 border-t border-[var(--line)] bg-[var(--bg)] py-[clamp(4rem,9vw,8rem)]"
      >
        <div className="mx-auto grid w-[min(1240px,100%-2.5rem)] gap-[clamp(2rem,6vw,6rem)] min-[821px]:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="editorial-label" data-reveal="">
              Good to know
            </p>
            <h2
              id="faq-heading"
              className="mt-3 text-[clamp(2.4rem,5vw,4rem)]"
              data-reveal=""
            >
              Frequently <em className="editorial-em">asked</em>
            </h2>
          </div>
          <div data-reveal="">
            <FaqAccordion items={GENERAL_FAQS} />
          </div>
        </div>
      </section>

      {/* 9. Contact Section */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-24 border-t border-[var(--line)] bg-[var(--bg2)] py-[clamp(4rem,9vw,8rem)]"
      >
        <div className="mx-auto grid w-[min(1240px,100%-2.5rem)] gap-[clamp(2rem,6vw,6rem)] min-[821px]:grid-cols-[1fr_1fr]">
          <div>
            <p className="editorial-label" data-reveal="">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-4 mb-5 text-[clamp(2.6rem,6vw,5rem)]"
              data-reveal=""
            >
              Let&rsquo;s start a{' '}
              <em className="editorial-em">conversation.</em>
            </h2>
            <p className="max-w-[40ch] text-[var(--mute)]" data-reveal="">
              Select your area of interest for general enquiries or educational
              connections. Please don&rsquo;t share medical history, diagnoses,
              children&rsquo;s sensitive records, or urgent crises here.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5" data-reveal="">
              <TrackedLink
                href="/contact"
                eventName="contact_cta_click"
                eventParams={{ source_section: 'home_contact_section' }}
                className="rounded-full border border-dashed border-[var(--line)] px-4 py-2 text-[0.8rem] text-[var(--mute)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
              >
                Dedicated Contact Page &rarr;
              </TrackedLink>
              {siteConfig.contact.email && (
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="rounded-full border border-dashed border-[var(--line)] px-4 py-2 text-[0.8rem] text-[var(--mute)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                >
                  {siteConfig.contact.email}
                </a>
              )}
              {whatsappUrl && (
                <TrackedLink
                  href={whatsappUrl}
                  external
                  eventName="whatsapp_click"
                  eventParams={{ source_section: 'contact_section' }}
                  className="rounded-full border border-dashed border-[var(--line)] px-4 py-2 text-[0.8rem] text-[var(--mute)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                >
                  WhatsApp Enquiry
                </TrackedLink>
              )}
              {hasInstagram && siteConfig.socials.instagram && (
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-dashed border-[var(--line)] px-4 py-2 text-[0.8rem] text-[var(--mute)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
                >
                  Instagram
                </a>
              )}
            </div>
          </div>

          <div data-reveal="">
            <EnquiryForm
              isFormAvailable={enquiryStatus.isReady}
              web3FormsAccessKey={web3FormsAccessKey}
            />
          </div>
        </div>
      </section>
    </>
  );
}
