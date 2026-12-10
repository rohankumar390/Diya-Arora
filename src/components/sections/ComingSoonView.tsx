import { Logo } from '@/components/ui/Logo';

export function ComingSoonView() {
  return (
    <div className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[var(--bg-primary)] px-6 py-10 text-[var(--text-primary)] sm:px-10 sm:py-14">
      {/* Restrained ambient background motion (pure GPU CSS, zero JS runtime) */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="animate-cs-breathe h-[440px] w-[440px] rounded-full sm:h-[640px] sm:w-[640px]"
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
        <div className="animate-cs-rise">
          <Logo variant="comingSoon" priority />
        </div>

        <p
          className="animate-cs-rise mt-8 text-xs font-medium tracking-[0.28em] text-[var(--text-primary)] uppercase sm:text-[13px]"
          style={{ animationDelay: '60ms' }}
        >
          DIYA ARORA
        </p>

        <p
          className="animate-cs-rise mt-3 text-[10px] font-medium tracking-[0.2em] text-[var(--accent-text)] uppercase sm:text-xs"
          style={{ animationDelay: '120ms' }}
        >
          PSYCHOLOGY &middot; MENTAL WELLNESS &middot; PERSONAL GROWTH
        </p>

        <div
          className="my-8 h-px w-12 bg-[var(--border-strong)] sm:my-10"
          aria-hidden="true"
        />

        <h1
          className="animate-cs-rise font-sans text-[clamp(2.1rem,4.9vw,4.15rem)] leading-[1.08] font-medium tracking-[-0.032em] text-[var(--text-primary)]"
          style={{ animationDelay: '160ms' }}
        >
          Something{' '}
          <span className="font-accent-serif font-normal text-[var(--accent-text)] italic">
            meaningful
          </span>{' '}
          is coming.
        </h1>

        <p
          className="animate-cs-rise mx-auto mt-6 max-w-lg text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          style={{ animationDelay: '220ms' }}
        >
          A thoughtful space for understanding ourselves, exploring our emotions
          and growing at our own pace.
        </p>

        <div
          className="animate-cs-rise mt-10 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-5 py-2 text-[11px] font-medium tracking-[0.24em] text-[var(--text-primary)] uppercase"
          style={{ animationDelay: '280ms' }}
        >
          <span
            className="animate-cs-dot h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
            aria-hidden="true"
          />
          <span>COMING SOON</span>
        </div>
      </div>

      {/* Minimal bottom copyright */}
      <div className="relative z-10 pt-8 text-center">
        <p className="text-xs tracking-[0.06em] text-[var(--text-secondary)]">
          &copy; 2026 Diya Arora
        </p>
      </div>
    </div>
  );
}
