export function TarotTriptych() {
  return (
    <div
      className="mx-auto grid max-w-3xl grid-cols-3 gap-3 sm:gap-6"
      role="img"
      aria-label="Three minimalist architectural tarot illustrations representing Clarity, Perspective, and Balance"
    >
      {/* Card I — Clarity */}
      <div className="group flex flex-col justify-between rounded-t-[999px] rounded-b-[6px] border border-[var(--sage)]/35 bg-white/[0.03] px-3 py-5 text-center transition-transform duration-500 ease-[var(--ease)] hover:-translate-y-1.5 sm:px-6 sm:py-8">
        <span className="editorial-label text-[0.62rem] text-[var(--sage)]">
          I
        </span>
        <svg
          viewBox="0 0 120 150"
          className="mx-auto my-4 w-full max-w-[96px] text-[var(--sage)]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <circle cx="60" cy="70" r="32" strokeOpacity="0.45" />
          <circle cx="60" cy="70" r="18" className="text-[var(--terra)]" />
          <path d="M60 18v14M60 108v14M14 70h14M92 70h14" strokeOpacity="0.6" />
          <path
            d="M36 46l8 8M84 46l-8 8M36 94l8-8M84 94l-8-8"
            strokeOpacity="0.35"
          />
        </svg>
        <span className="font-editorial-serif text-base text-[var(--on-deep)] italic sm:text-xl">
          Clarity
        </span>
      </div>

      {/* Card II — Perspective (Elevated center card) */}
      <div className="group flex -translate-y-2 flex-col justify-between rounded-t-[999px] rounded-b-[6px] border border-[var(--terra)]/55 bg-white/[0.06] px-3 py-5 text-center transition-transform duration-500 ease-[var(--ease)] hover:-translate-y-3.5 sm:-translate-y-4 sm:px-6 sm:py-8">
        <span className="editorial-label text-[0.62rem] text-[#E4C2B5]">
          II
        </span>
        <svg
          viewBox="0 0 120 150"
          className="mx-auto my-4 w-full max-w-[96px] text-[var(--terra)]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <path d="M68 34A34 34 0 1 0 96 86A26 26 0 1 1 68 34Z" />
          <circle
            cx="48"
            cy="88"
            r="14"
            className="text-[var(--sage)]"
            strokeOpacity="0.7"
          />
          <path
            d="M24 126C42 110 78 110 96 126"
            className="text-[var(--sage)]"
            strokeOpacity="0.55"
          />
        </svg>
        <span className="font-editorial-serif text-base text-[var(--on-deep)] italic sm:text-xl">
          Perspective
        </span>
      </div>

      {/* Card III — Balance */}
      <div className="group flex flex-col justify-between rounded-t-[999px] rounded-b-[6px] border border-[var(--sage)]/35 bg-white/[0.03] px-3 py-5 text-center transition-transform duration-500 ease-[var(--ease)] hover:-translate-y-1.5 sm:px-6 sm:py-8">
        <span className="editorial-label text-[0.62rem] text-[var(--sage)]">
          III
        </span>
        <svg
          viewBox="0 0 120 150"
          className="mx-auto my-4 w-full max-w-[96px] text-[var(--sage)]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <path d="M60 22v102" strokeOpacity="0.55" />
          <path
            d="M60 98c-22-4-28-24-24-40 20 3 26 22 24 40ZM60 78c22-4 28-24 24-40-20 3-26 22-24 40Z"
            className="text-[var(--sage)]"
          />
          <circle
            cx="60"
            cy="22"
            r="4"
            fill="currentColor"
            className="text-[var(--terra)]"
          />
        </svg>
        <span className="font-editorial-serif text-base text-[var(--on-deep)] italic sm:text-xl">
          Balance
        </span>
      </div>
    </div>
  );
}
