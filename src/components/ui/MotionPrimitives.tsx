'use client';

import type { ReactNode } from 'react';
import { MotionConfig, motion } from 'motion/react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function EditorialReveal({
  children,
  className,
  delay = 0,
}: RevealProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{
          duration: 0.55,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

/**
 * Subtle entrance that keeps SSR opacity at 1 so essential above-the-fold
 * hero content is never hidden while JS hydrates.
 */
export function HeroSettle({ children, className, delay = 0 }: RevealProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ y: 8 }}
        animate={{ y: 0 }}
        transition={{
          duration: 0.55,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

export function SubtleDivider({ className }: { className?: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left' }}
        className={`h-px w-full bg-[var(--border-hairline)] ${className ?? ''}`}
        aria-hidden="true"
      />
    </MotionConfig>
  );
}
