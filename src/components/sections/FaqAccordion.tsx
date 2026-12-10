'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/types/site';
import { cn } from '@/lib/utils';

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left transition-colors"
              >
                <span className="text-base font-medium tracking-[-0.015em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-text)] sm:text-lg">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-200',
                    isOpen && 'rotate-180 text-[var(--accent-primary)]'
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pr-8 pb-6 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
