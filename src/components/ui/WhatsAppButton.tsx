'use client';

import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl } from '@/config/site';

export function WhatsAppButton() {
  const whatsappUrl = buildWhatsAppUrl();

  if (!whatsappUrl) {
    return null;
  }

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Send a general enquiry to Diya Arora on WhatsApp"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--btn-primary-bg)] px-5 py-3 text-xs font-medium tracking-[0.02em] text-[var(--btn-primary-fg)] shadow-[var(--shadow-subtle)] transition-colors duration-200 hover:bg-[var(--btn-primary-hover)] sm:right-7 sm:bottom-7"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">General Enquiry</span>
    </motion.a>
  );
}
