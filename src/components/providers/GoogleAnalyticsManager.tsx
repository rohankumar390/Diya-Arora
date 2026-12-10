'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { GoogleAnalytics } from '@next/third-parties/google';
import {
  ANALYTICS_CONSENT_EVENT,
  ANALYTICS_CONSENT_STORAGE_KEY,
  type AnalyticsConsentState,
  buildPrivacyDefaultsInlineScript,
  isProductionAnalyticsHostname,
  preparePrivacyFirstGtagDefaults,
  readStoredAnalyticsConsent,
  updateSanitizedAnalyticsLocation,
  writeStoredAnalyticsConsent,
} from '@/lib/analytics';

interface GoogleAnalyticsManagerProps {
  measurementId: string | null;
  analyticsAllowedEnv: boolean;
}

const emptySubscribe = () => () => {};

function subscribeToConsent(callback: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === ANALYTICS_CONSENT_STORAGE_KEY) {
      callback();
    }
  };

  window.addEventListener(ANALYTICS_CONSENT_EVENT, callback);
  window.addEventListener('storage', handleStorage);

  return () => {
    window.removeEventListener(ANALYTICS_CONSENT_EVENT, callback);
    window.removeEventListener('storage', handleStorage);
  };
}

export function GoogleAnalyticsManager({
  measurementId,
  analyticsAllowedEnv,
}: GoogleAnalyticsManagerProps) {
  const pathname = usePathname() || '/';

  const clientHostname = useSyncExternalStore(
    emptySubscribe,
    () => window.location.hostname,
    () => ''
  );

  const consentState = useSyncExternalStore<AnalyticsConsentState>(
    subscribeToConsent,
    readStoredAnalyticsConsent,
    () => 'pending'
  );

  const isEligible =
    Boolean(measurementId) &&
    analyticsAllowedEnv &&
    isProductionAnalyticsHostname(clientHostname);

  useEffect(() => {
    if (!isEligible || consentState !== 'granted') {
      return;
    }

    preparePrivacyFirstGtagDefaults(window.location.origin, pathname);
    updateSanitizedAnalyticsLocation(window.location.origin, pathname);
  }, [consentState, isEligible, pathname]);

  if (!isEligible || !measurementId) {
    return null;
  }

  if (consentState === 'denied') {
    return null;
  }

  if (consentState === 'granted') {
    return (
      <>
        <Script
          id="da-ga-privacy-defaults"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: buildPrivacyDefaultsInlineScript(),
          }}
        />
        <GoogleAnalytics gaId={measurementId} />
      </>
    );
  }

  const handleAccept = () => {
    preparePrivacyFirstGtagDefaults(window.location.origin, pathname);
    writeStoredAnalyticsConsent('granted');
  };

  const handleDecline = () => {
    writeStoredAnalyticsConsent('denied');
  };

  return (
    <aside
      role="region"
      aria-label="Analytics consent"
      className="fixed right-4 bottom-4 left-4 z-40 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 p-4 text-[var(--text-primary)] shadow-[var(--shadow-subtle)] backdrop-blur-sm sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-sm"
    >
      <p className="text-xs font-medium tracking-[0.12em] text-[var(--text-primary)] uppercase">
        Privacy-first analytics
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
        Allow anonymous page-view statistics to help understand general site
        visits? No ads, personalization, or personal enquiry data are tracked.
      </p>
      <div className="mt-3 flex items-center gap-2.5">
        <button
          type="button"
          onClick={handleDecline}
          className="inline-flex min-h-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--bg-secondary)]"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={handleAccept}
          className="inline-flex min-h-9 items-center justify-center rounded-full bg-[var(--btn-primary-bg)] px-4 text-xs font-medium text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-hover)]"
        >
          Accept
        </button>
      </div>
    </aside>
  );
}
