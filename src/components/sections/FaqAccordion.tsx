'use client';

import { useState } from 'react';
import type { FaqItem } from '@/types/site';
import { cn } from '@/lib/utils';

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="border-t border-[var(--line)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div key={item.id}>
            <h3 className="font-inherit text-inherit">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="font-editorial-serif flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 border-b border-[var(--line)] py-5 text-left text-[1.3rem] leading-[1.2] font-medium text-[var(--ink)] sm:text-[1.5rem]"
              >
                <span>{item.question}</span>
                <span
                  className="relative h-[22px] w-[22px] shrink-0"
                  aria-hidden="true"
                >
                  <span className="absolute top-1/2 left-1/2 h-[1.5px] w-[14px] -translate-x-1/2 -translate-y-1/2 bg-current transition-transform duration-300" />
                  <span
                    className={cn(
                      'absolute top-1/2 left-1/2 h-[1.5px] w-[14px] -translate-x-1/2 -translate-y-1/2 bg-current transition-transform duration-300',
                      isOpen ? 'rotate-0' : 'rotate-90'
                    )}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                'grid transition-[grid-template-rows] duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)]',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-[56ch] pt-4 pb-6 text-[var(--mute)]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
