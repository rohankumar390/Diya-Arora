import { siteConfig } from '@/config/site';

export interface EnquiryIntegrationStatus {
  featureEnabled: boolean;
  web3FormsConfigured: boolean;
  turnstileConfigured: boolean;
  isReady: boolean;
  missingRequirements: string[];
}

export function isComingSoonMode(): boolean {
  return process.env.NEXT_PUBLIC_COMING_SOON !== 'false';
}

export function getWeb3FormsAccessKey(): string | null {
  const key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  return key ? key : null;
}

/**
 * Reserved for future Cloudflare Turnstile integration when enabled.
 */
export function getTurnstileSiteKey(): string | null {
  const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();
  return key ? key : null;
}

export function getGoogleAnalyticsMeasurementId(): string | null {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  if (!id) return null;
  return /^G-[A-Z0-9]{6,20}$/i.test(id) ? id.toUpperCase() : null;
}

export function isAnalyticsEnvironmentEnabled(): boolean {
  return (
    process.env.NODE_ENV === 'production' &&
    process.env.VERCEL_ENV !== 'preview' &&
    Boolean(getGoogleAnalyticsMeasurementId())
  );
}

export function getEnquiryIntegrationStatus(): EnquiryIntegrationStatus {
  const featureEnabled = siteConfig.features.enquiryFormDelivery;
  const web3FormsConfigured = Boolean(getWeb3FormsAccessKey());
  const turnstileConfigured = Boolean(getTurnstileSiteKey());

  const missingRequirements: string[] = [];
  if (!featureEnabled) {
    missingRequirements.push(
      'siteConfig.features.enquiryFormDelivery is false'
    );
  }
  if (!web3FormsConfigured) {
    missingRequirements.push('NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY');
  }

  return {
    featureEnabled,
    web3FormsConfigured,
    turnstileConfigured,
    isReady: featureEnabled && web3FormsConfigured,
    missingRequirements,
  };
}
