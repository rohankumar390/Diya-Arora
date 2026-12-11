import { siteConfig } from '@/config/site';
import { getEnquiryIntegrationStatus } from '@/lib/env';

export interface ContentReadinessItem {
  field: string;
  category:
    'profile' | 'education' | 'contact' | 'social' | 'integration' | 'seo';
  status: 'ready' | 'missing' | 'disabled';
  note: string;
}

export interface ContentReadinessReport {
  readyCount: number;
  missingCount: number;
  items: ContentReadinessItem[];
}

export function getContentReadinessReport(): ContentReadinessReport {
  const enquiryStatus = getEnquiryIntegrationStatus();
  const pgItem = siteConfig.education.find((item) => item.id === 'pg-gndu');
  const ugItem = siteConfig.education.find((item) => item.id === 'ug-ba-psych');
  const bhatia = siteConfig.practicalTraining.find(
    (item) => item.id === 'bhatia-hospital'
  );

  const items: ContentReadinessItem[] = [
    {
      field: 'profilePhoto.src',
      category: 'profile',
      status: siteConfig.profilePhoto.src ? 'ready' : 'missing',
      note: siteConfig.profilePhoto.src
        ? 'Verified portrait configured.'
        : 'Using editorial botanical placeholder until portrait is supplied.',
    },
    {
      field: 'education[pg-gndu].degreeTitle',
      category: 'education',
      status: pgItem?.degreeTitle ? 'ready' : 'missing',
      note: pgItem?.degreeTitle
        ? `Confirmed: ${pgItem.degreeTitle}`
        : "Exact Master's degree title pending confirmation.",
    },
    {
      field: 'education[ug-ba-psych].institution',
      category: 'education',
      status: ugItem?.institution ? 'ready' : 'missing',
      note: ugItem?.institution
        ? `Confirmed: ${ugItem.institution}`
        : "Bachelor's institution name pending confirmation.",
    },
    {
      field: 'education[ug-ba-psych].yearLabel',
      category: 'education',
      status: ugItem?.yearLabel ? 'ready' : 'missing',
      note: ugItem?.yearLabel
        ? `Confirmed: ${ugItem.yearLabel}`
        : "Bachelor's graduation year pending confirmation.",
    },
    {
      field: 'practicalTraining[bhatia-hospital].description',
      category: 'education',
      status: bhatia?.description ? 'ready' : 'missing',
      note: bhatia?.description
        ? 'Practical training details configured.'
        : 'Bhatia Hospital duration, dates, and scope pending confirmation.',
    },
    {
      field: 'certificates',
      category: 'education',
      status: siteConfig.certificates.length > 0 ? 'ready' : 'missing',
      note:
        siteConfig.certificates.length > 0
          ? `${siteConfig.certificates.length} certificate(s) listed.`
          : 'No certificates added yet.',
    },
    {
      field: 'achievements',
      category: 'education',
      status: siteConfig.achievements.length > 0 ? 'ready' : 'missing',
      note:
        siteConfig.achievements.length > 0
          ? `${siteConfig.achievements.length} achievement(s) listed.`
          : 'No achievements added yet.',
    },
    {
      field: 'contact.email',
      category: 'contact',
      status: siteConfig.contact.email ? 'ready' : 'missing',
      note: siteConfig.contact.email
        ? 'Public professional email configured.'
        : 'Public email hidden until verified.',
    },
    {
      field: 'contact.whatsappNumber',
      category: 'contact',
      status: siteConfig.contact.whatsappNumber ? 'ready' : 'missing',
      note: siteConfig.contact.whatsappNumber
        ? 'WhatsApp number configured.'
        : 'WhatsApp button and link hidden until business number is verified.',
    },
    {
      field: 'contact.enquiryTimings',
      category: 'contact',
      status: siteConfig.contact.enquiryTimings ? 'ready' : 'missing',
      note: siteConfig.contact.enquiryTimings
        ? 'Enquiry timings configured.'
        : 'Enquiry timings hidden until confirmed.',
    },
    {
      field: 'contact.publicAddress',
      category: 'contact',
      status: siteConfig.contact.publicAddress ? 'ready' : 'missing',
      note: siteConfig.contact.publicAddress
        ? 'Public address configured.'
        : 'Only city (Amritsar) displayed; exact address pending verification.',
    },
    {
      field: 'socials.instagram',
      category: 'social',
      status:
        siteConfig.features.instagram && siteConfig.socials.instagram
          ? 'ready'
          : 'missing',
      note: 'Instagram hidden until verified profile URL exists.',
    },
    {
      field: 'enquiryFormDelivery',
      category: 'integration',
      status: enquiryStatus.isReady ? 'ready' : 'disabled',
      note: enquiryStatus.isReady
        ? 'Web3Forms enquiry delivery active with honeypot, timing, and rate-limit anti-spam guards.'
        : `Disabled; missing: ${enquiryStatus.missingRequirements.join(', ')}`,
    },
    {
      field: 'allowSearchIndexing',
      category: 'seo',
      status: siteConfig.allowSearchIndexing ? 'ready' : 'disabled',
      note: siteConfig.allowSearchIndexing
        ? 'Production search indexing enabled.'
        : 'Set NEXT_PUBLIC_ALLOW_INDEXING=true only after content and eligibility review.',
    },
  ];

  return {
    readyCount: items.filter((item) => item.status === 'ready').length,
    missingCount: items.filter((item) => item.status !== 'ready').length,
    items,
  };
}
