'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandMark } from '@/components/ui/BrandMark';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { siteConfig } from '@/config/site';
import type { AllowedAnalyticsEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

const emptySubscribe = () => () => {};

interface NavLinkItem {
  label: string;
  href: string;
  activePath?: string;
  eventName?: AllowedAnalyticsEvent;
}

const PRIMARY_NAV_ITEMS: NavLinkItem[] = [
  { label: 'Home', href: '/', activePath: '/' },
  { label: 'About Diya', href: '/#about' },
  {
    label: 'Mental Well-being',
    href: '/mental-wellbeing',
    activePath: '/mental-wellbeing',
    eventName: 'navigate_mental_wellbeing',
  },
  {
    label: 'Tarot Reading',
    href: '/tarot-card-reading',
    activePath: '/tarot-card-reading',
    eventName: 'navigate_tarot_reading',
  },
  { label: 'Other Services', href: '/#other-services' },
  {
    label: 'Contact',
    href: '/contact',
    activePath: '/contact',
    eventName: 'contact_cta_click',
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const burgerRef = useRef<HTMLButtonElement | null>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        burgerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  // Lock background page scroll cleanly while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [mobileOpen]);

  const mobileDrawerPortal =
    mounted && mobileOpen
      ? createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-black/30 backdrop-blur-[2px] lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <div
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-[100dvh] w-[min(90vw,360px)] flex-col overflow-y-auto overscroll-contain border-l border-[var(--line)] bg-[var(--bg2)] p-7 shadow-xl"
            >
              <div className="mb-6 flex items-center justify-between border-b border-[var(--line)] pb-4">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  aria-label={`${siteConfig.name} — Home`}
                >
                  <BrandMark />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    burgerRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[var(--line)] text-[var(--ink)]"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M5 5l14 14M19 5L5 19" />
                  </svg>
                </button>
              </div>

              <nav aria-label="Mobile links" className="space-y-1">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const isActive = item.activePath
                    ? pathname === item.activePath
                    : false;
                  return (
                    <TrackedLink
                      key={item.label}
                      href={item.href}
                      eventName={item.eventName}
                      eventParams={
                        item.eventName
                          ? { source_section: 'mobile_drawer' }
                          : undefined
                      }
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'font-editorial-serif block border-b border-[var(--line)] py-3.5 text-[1.45rem] transition-colors hover:text-[var(--em)]',
                        isActive && 'text-[var(--em)]'
                      )}
                    >
                      {item.label}
                    </TrackedLink>
                  );
                })}
              </nav>

              <div className="mt-auto pt-8">
                <TrackedLink
                  href="/contact"
                  eventName="contact_cta_click"
                  eventParams={{ source_section: 'mobile_drawer_cta' }}
                  onClick={() => setMobileOpen(false)}
                  className="editorial-btn w-full justify-center"
                >
                  Get in Touch
                </TrackedLink>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300',
          scrolled
            ? 'border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md'
            : 'border-transparent bg-transparent'
        )}
      >
        <div className="mx-auto flex h-[4.5rem] w-[min(1240px,100%-2.5rem)] items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center transition-opacity duration-300 hover:opacity-80"
            aria-label={`${siteConfig.name} — Home`}
          >
            <BrandMark priority />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-2.5"
          >
            <ul className="mr-3 hidden items-center gap-5 lg:flex xl:gap-6">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive = item.activePath
                  ? pathname === item.activePath
                  : false;
                return (
                  <li key={item.label}>
                    <TrackedLink
                      href={item.href}
                      eventName={item.eventName}
                      eventParams={
                        item.eventName
                          ? { source_section: 'header_nav' }
                          : undefined
                      }
                      className={cn(
                        'editorial-nav-link whitespace-nowrap text-[var(--ink)] transition-colors duration-200',
                        isActive && 'text-[var(--em)]'
                      )}
                    >
                      {item.label}
                    </TrackedLink>
                  </li>
                );
              })}
            </ul>

            <TrackedLink
              href="/contact"
              eventName="contact_cta_click"
              eventParams={{ source_section: 'header_cta' }}
              className="editorial-btn mr-1 hidden whitespace-nowrap lg:inline-flex"
            >
              Get in Touch
            </TrackedLink>

            {siteConfig.features.darkMode && <ThemeToggle />}

            <button
              ref={burgerRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-transparent text-[var(--ink)] transition-[border-color] duration-300 hover:border-[var(--ink)] lg:hidden"
            >
              {mobileOpen ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M5 5l14 14M19 5L5 19" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M3 8h18M3 16h18" />
                </svg>
              )}
            </button>
          </nav>
        </div>
      </header>

      {mobileDrawerPortal}
    </>
  );
}
