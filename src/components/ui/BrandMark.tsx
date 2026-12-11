import { Logo } from '@/components/ui/Logo';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils';

interface BrandMarkProps {
  priority?: boolean;
  className?: string;
}

export function BrandMark({ priority = false, className }: BrandMarkProps) {
  return (
    <span
      className={cn(
        'font-editorial-serif inline-flex items-center gap-2.5 text-[1.35rem] leading-none font-medium tracking-[-0.01em] text-[var(--ink)] select-none',
        className
      )}
    >
      <Logo variant="brand" priority={priority} decorative />
      <span>{siteConfig.name}</span>
    </span>
  );
}
