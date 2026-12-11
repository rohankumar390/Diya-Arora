'use client';

import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/config/site';
import { trackPrivacySafeEvent } from '@/lib/analytics';

export function WhatsAppButton() {
  const whatsappUrl = buildWhatsAppUrl();

  if (!whatsappUrl) {
    return null;
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Send a general enquiry to Diya Arora on WhatsApp"
      onClick={() =>
        trackPrivacySafeEvent('whatsapp_click', {
          source_section: 'floating_button',
        })
      }
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[var(--accent)] bg-[var(--accent)] px-5 py-3 text-xs font-semibold tracking-[0.04em] text-[var(--on-accent)] shadow-[var(--shadow-subtle)] transition-colors duration-300 hover:bg-[var(--bg)] hover:text-[var(--accent)] sm:right-7 sm:bottom-7"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">General Enquiry</span>
    </a>
  );
}
