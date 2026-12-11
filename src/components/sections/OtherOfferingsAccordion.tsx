'use client';

import { useState } from 'react';
import { trackPrivacySafeEvent } from '@/lib/analytics';

interface ComplementaryOffering {
  id: string;
  title: string;
  group: 'spiritual_divination' | 'holistic_wellness' | 'personal_guidance';
  categoryLabel: string;
  statusNote: string;
  description: string;
  boundaryNote: string;
}

const OTHER_OFFERINGS: ComplementaryOffering[] = [
  {
    id: 'pranic-healing',
    title: 'Pranic Healing',
    group: 'holistic_wellness',
    categoryLabel: 'Holistic Wellness · Energy Tradition',
    statusNote: 'Awaiting confirmation',
    description:
      'A non-touch traditional energy-balancing practice focused on relaxation, subjective calm, and holistic well-being routines.',
    boundaryNote:
      'Complementary holistic practice only — never a substitute for medical diagnosis or clinical care.',
  },
  {
    id: 'vastu-consultation',
    title: 'Vastu Consultation',
    group: 'holistic_wellness',
    categoryLabel: 'Holistic Wellness · Living & Workspace Harmony',
    statusNote: 'Awaiting confirmation',
    description:
      'Thoughtful spatial alignment rooted in traditional Indian Vastu principles to encourage clarity, order, and comfort in home or study environments.',
    boundaryNote:
      'Offered from a cultural and architectural wellness tradition without medical or guaranteed financial claims.',
  },
  {
    id: 'crystal-guidance',
    title: 'Crystal Guidance',
    group: 'holistic_wellness',
    categoryLabel: 'Holistic Wellness · Mindful Intention',
    statusNote: 'Awaiting confirmation',
    description:
      'Exploratory spiritual guidance around natural crystals used as tactile anchors for meditation, mindfulness, and personal intention.',
    boundaryNote:
      'Belief-based spiritual tradition; does not treat, prevent, or cure medical or psychological conditions.',
  },
  {
    id: 'numerology',
    title: 'Numerology',
    group: 'spiritual_divination',
    categoryLabel: 'Spiritual Guidance · Symbolic Reflection',
    statusNote: 'Awaiting confirmation',
    description:
      'Reflective numerological inquiry looking at personal cycles, recurring themes, and timing reflections alongside thoughtful life planning.',
    boundaryNote:
      'Offered purely as reflective traditional insight without deterministic predictions.',
  },
  {
    id: 'astrology',
    title: 'Astrology',
    group: 'spiritual_divination',
    categoryLabel: 'Spiritual Guidance · Natal & Transit Reflection',
    statusNote: 'Awaiting confirmation',
    description:
      'Calm, conversation-led chart reflection exploring temperament, life phases, and self-awareness through classical astrological symbolism.',
    boundaryNote:
      'Reflective belief-based guidance; does not offer fatalistic guarantees or medical forecasts.',
  },
  {
    id: 'palm-reading',
    title: 'Palm Reading',
    group: 'spiritual_divination',
    categoryLabel: 'Spiritual Guidance · Traditional Palmistry',
    statusNote: 'Awaiting confirmation',
    description:
      'Interpretive palmistry explored for symbolic character reflection, personal tendencies, and unhurried conversation.',
    boundaryNote:
      'Traditional belief-based practice without clinical or predictive medical claims.',
  },
  {
    id: 'face-reading',
    title: 'Face Reading',
    group: 'spiritual_divination',
    categoryLabel: 'Spiritual Guidance · Observational Tradition',
    statusNote: 'Awaiting confirmation',
    description:
      'Symbolic physiognomy and observational reflection used strictly as a lens for dialogue and self-curiosity.',
    boundaryNote:
      'Cultural reflective tradition — never a psychological assessment or diagnostic tool.',
  },
];

export function OtherOfferingsAccordion() {
  const [openId, setOpenId] = useState<string | null>('pranic-healing');

  const toggle = (item: ComplementaryOffering) => {
    const next = openId === item.id ? null : item.id;
    setOpenId(next);
    if (next) {
      trackPrivacySafeEvent('other_services_expand', {
        pillar_group: item.group,
      });
    }
  };

  return (
    <div className="border-t border-[var(--line)]">
      {OTHER_OFFERINGS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="border-b border-[var(--line)] py-4">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`offering-panel-${item.id}`}
              onClick={() => toggle(item)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 py-1 text-left transition-colors hover:text-[var(--em)]"
            >
              <div>
                <span className="editorial-label block text-[0.62rem] text-[var(--em)]">
                  {item.categoryLabel}
                </span>
                <span className="font-editorial-serif mt-0.5 block text-[clamp(1.2rem,2.3vw,1.55rem)] leading-[1.25] font-medium text-[var(--ink)]">
                  {item.title}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="font-editorial-serif shrink-0 text-[1.45rem] font-normal text-[var(--em)]"
              >
                {isOpen ? '−' : '+'}
              </span>
            </button>

            <div
              id={`offering-panel-${item.id}`}
              hidden={!isOpen}
              className="pt-3 pr-8 pb-2"
            >
              <p className="text-[0.95rem] leading-[1.68] text-[var(--mute)]">
                {item.description}
              </p>
              <p className="mt-2.5 text-[0.82rem] text-[var(--ink)]/80">
                <strong className="font-semibold">Scope &amp; Status:</strong>{' '}
                {item.statusNote}. {item.boundaryNote}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
