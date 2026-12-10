export const PRODUCTION_ANALYTICS_HOSTNAME = 'www.diyaarora.com';
export const ANALYTICS_CONSENT_STORAGE_KEY = 'da_analytics_consent_v1';
export const ANALYTICS_CONSENT_EVENT = 'da-analytics-consent-change';

export type AnalyticsConsentState = 'granted' | 'denied' | 'pending';

declare global {
  interface Window {
    dataLayer?: unknown[];
    __daGaDefaultsPrepared?: boolean;
  }
}

export function isProductionAnalyticsHostname(hostname: string): boolean {
  return hostname.trim().toLowerCase() === PRODUCTION_ANALYTICS_HOSTNAME;
}

export function sanitizeAnalyticsLocation(
  origin: string,
  pathname: string
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${cleanOrigin}${cleanPath}`;
}

function pushGtagArgs(..._args: unknown[]): void {
  void _args;
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

export function preparePrivacyFirstGtagDefaults(
  origin: string,
  pathname: string
): void {
  if (typeof window === 'undefined' || window.__daGaDefaultsPrepared) {
    return;
  }

  window.__daGaDefaultsPrepared = true;

  pushGtagArgs('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
    functionality_storage: 'denied',
    personalization_storage: 'denied',
    security_storage: 'granted',
  });

  pushGtagArgs('set', 'allow_google_signals', false);
  pushGtagArgs('set', 'allow_ad_personalization_signals', false);
  pushGtagArgs('set', 'ads_data_redaction', true);
  pushGtagArgs('set', 'url_passthrough', false);
  pushGtagArgs('set', {
    page_location: sanitizeAnalyticsLocation(origin, pathname),
  });
}

export function updateSanitizedAnalyticsLocation(
  origin: string,
  pathname: string
): void {
  if (typeof window === 'undefined' || !window.__daGaDefaultsPrepared) {
    return;
  }

  pushGtagArgs('set', {
    page_location: sanitizeAnalyticsLocation(origin, pathname),
  });
}

export function buildPrivacyDefaultsInlineScript(): string {
  return `
(function(){
  if (typeof window === 'undefined' || window.__daGaDefaultsPrepared) return;
  window.__daGaDefaultsPrepared = true;
  window.dataLayer = window.dataLayer || [];
  function gtag(){window.dataLayer.push(arguments);}
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
    functionality_storage: 'denied',
    personalization_storage: 'denied',
    security_storage: 'granted'
  });
  gtag('set', 'allow_google_signals', false);
  gtag('set', 'allow_ad_personalization_signals', false);
  gtag('set', 'ads_data_redaction', true);
  gtag('set', 'url_passthrough', false);
  gtag('set', {
    page_location: window.location.origin + window.location.pathname
  });
})();
`.trim();
}

export function readStoredAnalyticsConsent(): AnalyticsConsentState {
  if (typeof window === 'undefined') {
    return 'pending';
  }
  try {
    const stored = window.localStorage.getItem(ANALYTICS_CONSENT_STORAGE_KEY);
    if (stored === 'granted' || stored === 'denied') {
      return stored;
    }
  } catch {
    return 'pending';
  }
  return 'pending';
}

export function writeStoredAnalyticsConsent(
  value: Exclude<AnalyticsConsentState, 'pending'>
): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_STORAGE_KEY, value);
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
  window.dispatchEvent(new Event(ANALYTICS_CONSENT_EVENT));
}
