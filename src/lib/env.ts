import { siteConfig } from '@/config/site';

// Standard Web3Forms free-tier hCaptcha sitekey
export const WEB3FORMS_FREE_HCAPTCHA_SITEKEY =
  '50b2fe65-b00b-4b9e-ad62-3ba471098be2';

export interface EnquiryIntegrationStatus {
  featureEnabled: boolean;
  web3FormsConfigured: boolean;
  hCaptchaConfigured: boolean;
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

export function getHCaptchaSiteKey(): string {
  return (
    process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY?.trim() ||
    WEB3FORMS_FREE_HCAPTCHA_SITEKEY
  );
}

export function getEnquiryIntegrationStatus(): EnquiryIntegrationStatus {
  const featureEnabled = siteConfig.features.enquiryFormDelivery;
  const web3FormsConfigured = Boolean(getWeb3FormsAccessKey());
  const hCaptchaConfigured = Boolean(getHCaptchaSiteKey());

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
    hCaptchaConfigured,
    isReady: featureEnabled && web3FormsConfigured && hCaptchaConfigured,
    missingRequirements,
  };
}
