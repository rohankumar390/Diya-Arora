import Image from 'next/image';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';

interface PortraitFrameProps {
  variant?: 'hero' | 'about';
  priority?: boolean;
  altOverride?: string;
  className?: string;
}

export function PortraitFrame({
  variant = 'hero',
  priority = false,
  altOverride,
  className = '',
}: PortraitFrameProps) {
  const { profilePhoto } = siteConfig;
  const resolvedAlt = altOverride ?? profilePhoto.alt;
  const isHero = variant === 'hero';

  const frameClass = isHero
    ? 'aspect-[4/5] rounded-t-[999px] rounded-b-[6px] bg-gradient-to-br from-[var(--sage)] to-[var(--cream)] dark:from-[#36443d] dark:to-[#232623]'
    : 'aspect-[1/1.1] rounded-t-[6px] rounded-b-[999px] bg-gradient-to-bl from-[var(--cream)] to-[var(--sage)] dark:from-[#232623] dark:to-[#36443d]';

  return (
    <figure className={cn('relative', className)}>
      <div
        className={cn(
          'relative grid w-full place-items-end justify-center overflow-hidden',
          frameClass
        )}
      >
        {profilePhoto.src ? (
          <Image
            src={profilePhoto.src}
            alt={resolvedAlt}
            fill
            priority={priority}
            fetchPriority={priority ? 'high' : undefined}
            loading={priority ? undefined : 'lazy'}
            sizes={
              isHero
                ? '(max-width: 820px) 78vw, 460px'
                : '(max-width: 820px) 84vw, 380px'
            }
            className="object-cover object-[46%_18%] filter-none transition-transform duration-700 ease-out hover:scale-[1.02]"
          />
        ) : (
          <svg
            className="w-[78%] text-[var(--forest)] opacity-80 dark:text-[var(--sage)]"
            viewBox="0 0 200 220"
            fill="currentColor"
            role="img"
            aria-label={resolvedAlt}
          >
            <circle cx="100" cy="78" r="38" />
            <path d="M20 220c0-52 34-84 80-84s80 32 80 84z" />
          </svg>
        )}
      </div>

      {isHero && (
        <>
          <svg
            className="animate-editorial-sway pointer-events-none absolute top-[8%] -right-3 w-[5.5rem] text-[var(--terra)] max-[820px]:-right-2 max-[820px]:w-16"
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            aria-hidden="true"
          >
            <circle cx="50" cy="50" r="46" />
            <circle cx="50" cy="50" r="30" />
            <circle
              cx="50"
              cy="50"
              r="14"
              fill="currentColor"
              stroke="none"
              opacity="0.5"
            />
          </svg>
          <svg
            className="pointer-events-none absolute bottom-[14%] -left-10 w-24 text-[var(--sage)] max-[820px]:-left-4 max-[820px]:w-16"
            viewBox="0 0 100 120"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            aria-hidden="true"
          >
            <path d="M50 118V10M50 90C20 84 14 56 18 36c28 4 34 30 32 54zM50 70c28-6 34-30 30-50-26 4-32 28-30 50z" />
          </svg>
        </>
      )}

      {profilePhoto.caption && (
        <figcaption className="mt-3 text-xs tracking-wide text-[var(--mute)]">
          {profilePhoto.caption}
        </figcaption>
      )}
    </figure>
  );
}
