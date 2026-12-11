export function AreaIcon({ id }: { id: string }) {
  switch (id) {
    case 'stress-wellbeing':
      return (
        <svg
          className="h-7 w-7 text-[var(--accent)]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          aria-hidden="true"
        >
          <path d="M3 12c3-6 6-6 9 0s6 6 9 0" />
        </svg>
      );
    case 'self-esteem':
      return (
        <svg
          className="h-7 w-7 text-[var(--accent)]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        </svg>
      );
    case 'relationships':
      return (
        <svg
          className="h-7 w-7 text-[var(--accent)]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          aria-hidden="true"
        >
          <circle cx="9" cy="12" r="6" />
          <circle cx="15" cy="12" r="6" />
        </svg>
      );
    case 'student-wellbeing':
      return (
        <svg
          className="h-7 w-7 text-[var(--accent)]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          aria-hidden="true"
        >
          <path d="M3 9l9-5 9 5-9 5zM7 12v5c3 2 7 2 10 0v-5" />
        </svg>
      );
    case 'personal-growth':
      return (
        <svg
          className="h-7 w-7 text-[var(--accent)]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          aria-hidden="true"
        >
          <path d="M12 21V8M12 14c-5 0-7-3-7-7 5 0 7 3 7 7zM12 12c4 0 6-2 6-6-4 0-6 2-6 6z" />
        </svg>
      );
    default:
      return (
        <svg
          className="h-7 w-7 text-[var(--accent)]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          aria-hidden="true"
        >
          <path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.6A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z" />
        </svg>
      );
  }
}
