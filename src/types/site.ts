export type QualificationStatus = 'completed' | 'pursuing';

export interface EducationItem {
  id: string;
  level: string;
  degreeTitle: string | null;
  fieldOfStudy: string;
  institution: string | null;
  location: string | null;
  yearLabel: string | null;
  status: QualificationStatus;
  summary: string;
}

export interface TrainingItem {
  id: string;
  title: string;
  organization: string;
  location: string | null;
  duration: string | null;
  yearLabel: string | null;
  description: string | null;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string | null;
  credentialUrl: string | null;
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string | null;
  year: string | null;
}

export interface InterestItem {
  id: string;
  title: string;
  description: string;
}

export interface AudienceItem {
  id: string;
  group: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProfilePhotoConfig {
  src: string | null;
  alt: string;
  width: number;
  height: number;
  caption: string | null;
}

export interface SocialLinksConfig {
  instagram: string | null;
  linkedin: string | null;
  youtube: string | null;
}

export interface ContactConfig {
  email: string | null;
  phone: string | null;
  whatsappNumber: string | null;
  whatsappPrefillMessage: string;
  city: string;
  state: string;
  country: string;
  publicAddress: string | null;
  googleMapsEmbedUrl: string | null;
  enquiryTimings: string | null;
  consultationModesSummary: string | null;
}

export interface ProfessionalEligibilityConfig {
  independentPracticeConfirmed: boolean;
  registrationConfirmed: boolean;
  supervisionConfirmed: boolean;
  clinicalLocationConfirmed: boolean;
  statusNote: string;
}

export interface FeatureFlagsConfig {
  homepage: boolean;
  aboutPage: boolean;
  contactPage: boolean;
  darkMode: boolean;
  whatsapp: boolean;
  enquiryFormDelivery: boolean;
  instagram: boolean;
  blog: boolean;
  appointmentBooking: boolean;
  clinicalServices: boolean;
  onlineConsultation: boolean;
  payments: boolean;
  patientDashboard: boolean;
  analytics: boolean;
}

export interface SiteConfig {
  name: string;
  monogram: string;
  professionalHeadline: string;
  eyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  shortIntro: string;
  fullBiography: string[];
  personalValues: { title: string; description: string }[];
  profilePhoto: ProfilePhotoConfig;
  education: EducationItem[];
  practicalTraining: TrainingItem[];
  certificates: CertificateItem[];
  achievements: AchievementItem[];
  areasOfInterest: InterestItem[];
  audiences: AudienceItem[];
  languages: string[];
  faqs: FaqItem[];
  contact: ContactConfig;
  socials: SocialLinksConfig;
  siteUrl: string;
  allowSearchIndexing: boolean;
  lastUpdated: string;
  eligibility: ProfessionalEligibilityConfig;
  features: FeatureFlagsConfig;
  seo: {
    siteName: string;
    defaultTitle: string;
    defaultDescription: string;
    locale: string;
    twitterHandle: string | null;
  };
}
