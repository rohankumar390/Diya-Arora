import { sendGAEvent } from '@next/third-parties/google';

export const PRODUCTION_ANALYTICS_HOSTNAME = 'www.diyaarora.com';
export const ANALYTICS_CONSENT_STORAGE_KEY = 'da_analytics_consent_v1';
export const ANALYTICS_CONSENT_EVENT = 'da-analytics-consent-change';

export type AnalyticsConsentState = 'granted' | 'denied' | 'pending';

export type AllowedAnalyticsEvent =
  | 'tarot_enquiry_click'
  | 'contact_cta_click'
  | 'whatsapp_click'
  | 'enquiry_form_submitted'
  | 'navigate_mental_wellbeing'
  | 'navigate_tarot_reading'
  | 'other_services_expand';

const ALLOWED_ANALYTICS_EVENTS = new Set<AllowedAnalyticsEvent>([
  'tarot_enquiry_click',
  'contact_cta_click',
  'whatsapp_click',
  'enquiry_form_submitted',
  'navigate_mental_wellbeing',
  'navigate_tarot_reading',
  'other_services_expand',
]);

const ALLOWED_EVENT_PARAM_KEYS = new Set([
  'source_section',
  'destination',
  'submission_type',
  'pillar_group',
]);

declare global {
  interface Window {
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

export function sanitizeAnalyticsEventParams(
  params?: Record<string, string>
): Record<string, string> {
  if (!params) return {};
  const clean: Record<string, string> = {};
  for (const [key, value] of Object.entries(params)) {
    if (!ALLOWED_EVENT_PARAM_KEYS.has(key)) continue;
    const normalized = String(value || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '_')
      .slice(0, 48);
    if (normalized) {
      clean[key] = normalized;
    }
  }
  return clean;
}

/**
 * Emits a strictly allowlisted, non-PII GA4 interaction event ONLY after
 * explicit user consent on the canonical production domain (www.diyaarora.com).
 */
export function trackPrivacySafeEvent(
  eventName: AllowedAnalyticsEvent,
  params?: Record<string, string>
): boolean {
  if (
    typeof window === 'undefined' ||
    !ALLOWED_ANALYTICS_EVENTS.has(eventName)
  ) {
    return false;
  }

  if (
    !isProductionAnalyticsHostname(window.location.hostname) ||
    readStoredAnalyticsConsent() !== 'granted' ||
    !window.__daGaDefaultsPrepared
  ) {
    return false;
  }

  const sanitizedParams = sanitizeAnalyticsEventParams(params);
  sendGAEvent('event', eventName, sanitizedParams);
  return true;
}
