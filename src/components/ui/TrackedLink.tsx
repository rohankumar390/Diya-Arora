'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import {
  trackPrivacySafeEvent,
  type AllowedAnalyticsEvent,
} from '@/lib/analytics';

interface TrackedLinkProps {
  href: string;
  eventName?: AllowedAnalyticsEvent;
  eventParams?: Record<string, string>;
  className?: string;
  external?: boolean;
  onClick?: () => void;
  children: ReactNode;
}

export function TrackedLink({
  href,
  eventName,
  eventParams,
  className,
  external = false,
  onClick,
  children,
}: TrackedLinkProps) {
  const handleClick = () => {
    if (eventName) {
      trackPrivacySafeEvent(eventName, eventParams);
    }
    onClick?.();
  };

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={handleClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
