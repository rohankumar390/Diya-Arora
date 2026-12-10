import Image from 'next/image';
import { siteConfig } from '@/config/site';

interface PortraitFrameProps {
  priority?: boolean;
  className?: string;
}

export function PortraitFrame({
  priority = false,
  className = '',
}: PortraitFrameProps) {
  const { profilePhoto, name } = siteConfig;

  if (profilePhoto.src) {
    return (
      <figure className={`relative ${className}`}>
        <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[var(--border-strong)]/70 bg-[var(--bg-secondary)] shadow-[var(--shadow-subtle)] ring-1 ring-black/5 ring-inset sm:aspect-[4/5] dark:ring-white/10">
          <Image
            src={profilePhoto.src}
            alt={profilePhoto.alt}
            fill
            priority={priority}
            loading={priority ? undefined : 'lazy'}
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 58vw, 460px"
            className="object-cover object-[46%_18%] transition-transform duration-500 ease-out hover:scale-[1.015]"
          />
        </div>
        {profilePhoto.caption && (
          <figcaption className="mt-3 text-xs tracking-wide text-[var(--text-secondary)]">
            {profilePhoto.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <div
      className={`relative aspect-square w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[var(--shadow-subtle)] sm:aspect-[4/5] ${className}`}
      role="img"
      aria-label={profilePhoto.alt}
    >
      <div className="flex h-full w-full items-end justify-between p-8 text-[11px] tracking-[0.18em] text-[var(--text-secondary)] uppercase">
        <span>{name}</span>
        <span className="font-accent-serif text-xs tracking-normal text-[var(--accent-text)] normal-case italic">
          Portrait Forthcoming
        </span>
      </div>
    </div>
  );
}
