'use client';

import { useEffect } from 'react';

/**
 * Progressive-enhancement IntersectionObserver reveal controller matching
 * the Claude prototype (.rv -> .in) without hiding SSR content on first paint.
 */
export function EditorialRevealSetup() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('editorial-js');

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]')
    );

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      for (const el of targets) {
        el.setAttribute('data-reveal', 'in');
      }
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'in');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 }
    );

    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.setAttribute('data-reveal', 'in');
      } else {
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
