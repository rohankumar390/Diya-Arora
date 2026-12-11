import Image from 'next/image';
import { cn } from '@/lib/utils';

type LogoVariant = 'header' | 'drawer' | 'footer' | 'comingSoon' | 'brand';

interface LogoProps {
  variant?: LogoVariant;
  priority?: boolean;
  decorative?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<LogoVariant, string> = {
  // Mobile: 32px height; Desktop: 38px height
  header: 'h-8 md:h-[38px]',
  // Mobile navigation menu drawer: 32px height
  drawer: 'h-8',
  // Footer: 44px height
  footer: 'h-[44px]',
  // Coming Soon centered monogram: 44px mobile / 48px desktop
  comingSoon: 'h-11 sm:h-12',
  // Inline beside Diya Arora serif wordmark
  brand: 'h-8 sm:h-9',
};

export function Logo({
  variant = 'header',
  priority = false,
  decorative = false,
  className,
}: LogoProps) {
  const sizeClass = VARIANT_CLASSES[variant];
  const loadingMode = priority ? 'eager' : 'lazy';
  const altText = decorative ? '' : 'Diya Arora';

  return (
    <span
      className={cn('inline-flex items-center select-none', className)}
      aria-hidden={decorative || undefined}
    >
      <Image
        src="/images/logo.png"
        alt={altText}
        width={618}
        height={416}
        sizes="(max-width: 768px) 64px, 80px"
        loading={loadingMode}
        className={cn(sizeClass, 'block w-auto object-contain dark:hidden')}
      />
      <Image
        src="/images/logo-dark.png"
        alt={altText}
        width={618}
        height={416}
        sizes="(max-width: 768px) 64px, 80px"
        loading={loadingMode}
        className={cn(sizeClass, 'hidden w-auto object-contain dark:block')}
      />
    </span>
  );
}
