'use client';

import { motion } from 'motion/react';
import { Logo } from '@/components/ui/Logo';

export function ComingSoonView() {
  return (
    <div className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[var(--bg-primary)] px-6 py-10 text-[var(--text-primary)] sm:px-10 sm:py-14">
      {/* Restrained ambient background motion */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <motion.div
          animate={{
            scale: [1, 1.07, 1],
            opacity: [0.45, 0.72, 0.45],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="h-[440px] w-[440px] rounded-full sm:h-[640px] sm:w-[640px]"
          style={{
            background:
              'radial-gradient(circle, var(--accent-soft) 0%, transparent 68%)',
          }}
        />
        <div className="absolute h-[540px] w-[540px] rounded-full border border-[var(--border-hairline)]/60 sm:h-[780px] sm:w-[780px]" />
      </div>

      {/* Top breathing space for balanced vertical centering */}
      <div className="h-5" aria-hidden="true" />

      {/* Centered editorial composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        <motion.div
          initial={{ y: 8 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Logo variant="comingSoon" priority />
        </motion.div>

        <motion.p
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 text-xs font-medium tracking-[0.28em] text-[var(--text-primary)] uppercase sm:text-[13px]"
        >
          DIYA ARORA
        </motion.p>

        <motion.p
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 text-[10px] font-medium tracking-[0.2em] text-[var(--accent-text)] uppercase sm:text-xs"
        >
          PSYCHOLOGY &middot; MENTAL WELLNESS &middot; PERSONAL GROWTH
        </motion.p>

        <div
          className="my-8 h-px w-12 bg-[var(--border-strong)] sm:my-10"
          aria-hidden="true"
        />

        <motion.h1
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="font-sans text-[clamp(2.1rem,4.9vw,4.15rem)] leading-[1.08] font-medium tracking-[-0.032em] text-[var(--text-primary)]"
        >
          Something{' '}
          <span className="font-accent-serif font-normal text-[var(--accent-text)] italic">
            meaningful
          </span>{' '}
          is coming.
        </motion.h1>

        <motion.p
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-lg text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-lg"
        >
          A thoughtful space for understanding ourselves, exploring our emotions
          and growing at our own pace.
        </motion.p>

        <motion.div
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-5 py-2 text-[11px] font-medium tracking-[0.24em] text-[var(--text-primary)] uppercase"
        >
          <motion.span
            animate={{ opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
            aria-hidden="true"
          />
          <span>COMING SOON</span>
        </motion.div>
      </div>

      {/* Minimal footer copyright */}
      <footer className="relative z-10 pt-8 text-center">
        <p className="text-xs tracking-[0.06em] text-[var(--text-secondary)]">
          &copy; 2026 Diya Arora
        </p>
      </footer>
    </div>
  );
}
