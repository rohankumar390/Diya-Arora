export function ResourceArt({
  variant,
}: {
  variant: 'stress' | 'self' | 'emotions';
}) {
  if (variant === 'stress') {
    return (
      <svg
        viewBox="0 0 400 440"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full transition-transform duration-[800ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-105"
        aria-hidden="true"
      >
        <rect width="400" height="440" fill="#A8B5A2" />
        <circle cx="260" cy="190" r="120" fill="#EFE9DF" />
        <circle cx="150" cy="280" r="90" fill="#263D35" />
      </svg>
    );
  }

  if (variant === 'self') {
    return (
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full transition-transform duration-[800ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-105"
        aria-hidden="true"
      >
        <rect width="400" height="300" fill="#B98573" />
        <path d="M0 220C100 120 200 260 400 120V300H0z" fill="#EFE9DF" />
        <circle cx="110" cy="90" r="40" fill="#F8F6F0" opacity="0.8" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full transition-transform duration-[800ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-105"
      aria-hidden="true"
    >
      <rect width="400" height="300" fill="#263D35" />
      <g fill="none" stroke="#A8B5A2" strokeWidth="2">
        <circle cx="200" cy="150" r="30" />
        <circle cx="200" cy="150" r="70" />
        <circle cx="200" cy="150" r="110" />
      </g>
    </svg>
  );
}
