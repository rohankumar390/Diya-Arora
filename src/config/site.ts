import type { SiteConfig } from '@/types/site';

export const CANONICAL_PRODUCTION_SITE_URL = 'https://www.diyaarora.com';

function normalizeSiteUrl(rawUrl?: string): string {
  const trimmed = rawUrl?.trim().replace(/\/+$/, '');
  if (!trimmed) {
    return CANONICAL_PRODUCTION_SITE_URL;
  }

  if (/^https?:\/\/(www\.)?diyaarora\.com$/i.test(trimmed)) {
    return CANONICAL_PRODUCTION_SITE_URL;
  }

  return trimmed;
}

/**
 * Central configuration for diyaarora.com.
 *
 * Guidelines for editing:
 * - Only add verified, accurate personal and academic details.
 * - Use `null` for unconfirmed strings and `[]` for empty lists.
 * - Do not claim clinical titles, licensure, or independent practice unless
 *   `eligibility` confirmations are verified and updated alongside `features`.
 */
export const siteConfig: SiteConfig = {
  name: 'Diya Arora',
  monogram: 'DA',
  professionalHeadline: 'Psychology Graduate & Postgraduate Student',
  eyebrow: 'PSYCHOLOGY · WELLNESS · PERSONAL GROWTH',
  heroHeadline: 'A little more understanding. A little more you.',
  heroSubheadline:
    'Exploring the connection between our thoughts, emotions and everyday lives — with curiosity, compassion and a deeper understanding of ourselves.',
  shortIntro:
    "I'm Diya Arora, a psychology graduate currently pursuing my postgraduate studies in psychology. My work and writing centre on emotional awareness, human behaviour, and the quiet everyday reflections that support personal growth.",
  fullBiography: [
    "I'm Diya Arora, a psychology graduate currently in the first year of my postgraduate studies at Guru Nanak Dev University (GNDU), Amritsar.",
    'Having completed my BA in Psychology, my academic journey focuses on understanding human behaviour, emotional awareness, and how foundational psychological concepts help us navigate everyday relationships, transitions, and personal growth.',
    'Alongside my university coursework, I have gained practical training exposure at Bhatia Hospital. At this stage of my studies, this platform serves as an educational space for thoughtful psychology perspectives, mental wellness awareness, and general enquiries.',
  ],
  personalValues: [
    {
      title: 'Thoughtful Clarity',
      description:
        'Approaching psychological ideas in accessible, grounded language that invites honest reflection without clinical jargon.',
    },
    {
      title: 'Academic & Ethical Integrity',
      description:
        'Communicating transparently about my current stage as a postgraduate student and maintaining clear ethical boundaries.',
    },
    {
      title: 'Compassionate Curiosity',
      description:
        'Listening to lived experiences across students, young adults, professionals, and families with patience and cultural sensitivity.',
    },
  ],
  profilePhoto: {
    src: '/images/diya-arora-profile.webp',
    alt: 'Diya Arora — Psychology Graduate and Postgraduate Student',
    width: 1080,
    height: 1080,
    caption: null,
  },
  education: [
    {
      id: 'pg-gndu',
      level: 'Postgraduate Studies',
      degreeTitle: null, // Add exact Master's degree title when confirmed
      fieldOfStudy: 'Psychology',
      institution: 'Guru Nanak Dev University (GNDU)',
      location: 'Amritsar, Punjab',
      yearLabel: 'First Year (Currently Pursuing)',
      status: 'pursuing',
      summary:
        'Deepening academic foundations in human behaviour, emotional processes, and psychological inquiry during my first year of postgraduate study.',
    },
    {
      id: 'ug-ba-psych',
      level: 'Undergraduate Degree',
      degreeTitle: 'BA Psychology',
      fieldOfStudy: 'Psychology',
      institution: null, // Add Bachelor's institution when confirmed
      location: null,
      yearLabel: null, // Add graduation year when confirmed
      status: 'completed',
      summary:
        'Completed foundational undergraduate studies in psychology, developing core familiarity with psychological theory and human development.',
    },
  ],
  practicalTraining: [
    {
      id: 'bhatia-hospital',
      title: 'Practical Training',
      organization: 'Bhatia Hospital',
      location: null,
      duration: null, // Add duration when confirmed
      yearLabel: null, // Add year when confirmed
      description: null, // Add confirmed responsibilities/observations when provided
    },
  ],
  certificates: [],
  achievements: [],
  areasOfInterest: [
    {
      id: 'emotional-awareness',
      title: 'Emotional Awareness',
      description:
        'Exploring how we notice, name, and make sense of emotional patterns in everyday life.',
    },
    {
      id: 'self-understanding',
      title: 'Self-Understanding',
      description:
        'Reflecting on personal values, thought patterns, and inner dialogue through foundational psychology.',
    },
    {
      id: 'personal-growth',
      title: 'Personal Growth',
      description:
        'Encouraging steady, self-paced reflection and intentional habits rooted in curiosity rather than pressure.',
    },
    {
      id: 'student-wellbeing',
      title: 'Student Wellbeing',
      description:
        'Understanding academic expectations, life transitions, and emotional balance during formative years.',
    },
    {
      id: 'everyday-stress',
      title: 'Everyday Stress Awareness',
      description:
        'Examining how routine stressors shape attention, rest, and emotional steadiness.',
    },
    {
      id: 'healthy-relationships',
      title: 'Healthy Relationships',
      description:
        'Reflecting on empathy, communication, and respectful boundaries across family, friendships, and work.',
    },
  ],
  audiences: [
    {
      id: 'students',
      group: 'Students',
      description:
        'Educational perspectives on navigating study pressures, transition periods, and self-understanding.',
    },
    {
      id: 'young-adults',
      group: 'Young Adults',
      description:
        'Reflective ideas on identity, emotional awareness, and finding your footing in early adulthood.',
    },
    {
      id: 'women',
      group: 'Women',
      description:
        'A thoughtful space for exploring emotional wellbeing, personal boundaries, and everyday balance.',
    },
    {
      id: 'working-professionals',
      group: 'Working Professionals',
      description:
        'Grounded observations on stress awareness, communication, and mental clarity alongside modern work.',
    },
    {
      id: 'parents',
      group: 'Parents',
      description:
        'Educational themes around empathetic listening, generational understanding, and family wellbeing.',
    },
  ],
  languages: ['English', 'Hindi', 'Punjabi'],
  faqs: [
    {
      id: 'who-is-diya',
      question: 'Who is Diya Arora?',
      answer:
        'Diya Arora is a psychology graduate (BA Psychology) currently in the first year of her postgraduate psychology studies at Guru Nanak Dev University (GNDU), Amritsar, with practical training exposure at Bhatia Hospital.',
    },
    {
      id: 'educational-background',
      question: 'What is her educational background?',
      answer:
        'She holds a BA in Psychology and is currently pursuing postgraduate studies in psychology at Guru Nanak Dev University (GNDU), alongside practical training at Bhatia Hospital.',
    },
    {
      id: 'location',
      question: 'Where is she based?',
      answer:
        'She is currently based in Amritsar, Punjab, India, while building a digital platform focused on psychology education and mental wellness awareness.',
    },
    {
      id: 'languages',
      question: 'What languages does she speak?',
      answer:
        'She speaks English, Hindi, and Punjabi. Listing these languages reflects personal fluency for general communication and does not indicate active clinical consultation services.',
    },
    {
      id: 'how-to-contact',
      question: 'How can I reach out?',
      answer:
        'You can connect regarding general enquiries, educational collaborations, workshops, or professional networking through the Contact page once online delivery details are finalised.',
    },
    {
      id: 'clinical-consultations',
      question: 'Are clinical consultations currently available?',
      answer:
        'No. Diya is currently a postgraduate psychology student, and clinical therapy, diagnosis, treatment, or independent consultations are not offered or advertised on this website. This site focuses strictly on psychology education, mental wellness awareness, and general enquiries.',
    },
  ],
  contact: {
    email: null, // e.g. 'hello@diyaarora.com' once verified
    phone: null,
    whatsappNumber: null, // e.g. '9198XXXXXXXX' (digits with country code, no +) once verified
    whatsappPrefillMessage:
      'Hi Diya, I would like to make a general enquiry regarding your website.',
    city: 'Amritsar',
    state: 'Punjab',
    country: 'India',
    publicAddress: null, // Keep null until a suitable public contact location is verified
    googleMapsEmbedUrl: null, // Keep null until public office location and embed URL are verified
    enquiryTimings: null, // e.g. 'Monday to Friday, 10:00 AM – 6:00 PM IST' once confirmed
    consultationModesSummary: null, // e.g. 'Online (India) & Amritsar in-person sessions' once confirmed
  },
  socials: {
    instagram: null,
    linkedin: null,
    youtube: null,
  },
  siteUrl: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  // Production indexing enabled unless explicitly set to "false"; preview deployments stay noindex
  allowSearchIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'false',
  lastUpdated: '2026-12-12',
  eligibility: {
    independentPracticeConfirmed: false,
    registrationConfirmed: false,
    supervisionConfirmed: false,
    clinicalLocationConfirmed: false,
    statusNote:
      'Currently pursuing postgraduate psychology studies. Independent practice, registration, supervision, and clinical consultation scope are not confirmed.',
  },
  features: {
    homepage: true,
    aboutPage: true,
    contactPage: true,
    darkMode: true,
    // WhatsApp renders only when this flag is true AND a valid whatsappNumber is configured
    whatsapp: true,
    // Enquiry delivery becomes active only when NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is configured
    enquiryFormDelivery: true,
    instagram: false,
    blog: false,
    appointmentBooking: false,
    clinicalServices: false,
    onlineConsultation: false,
    payments: false,
    patientDashboard: false,
    analytics: true,
  },
  seo: {
    siteName: 'Diya Arora',
    defaultTitle: 'Diya Arora — Psychology, Mental Wellness & Personal Growth',
    defaultDescription:
      "Discover Diya Arora's journey in psychology and explore emotional awareness, mental wellness and personal growth through a thoughtful educational perspective.",
    locale: 'en_IN',
    twitterHandle: null,
  },
};

/**
 * Clinical features require BOTH the feature flag AND verified eligibility confirmations.
 * Enabling a feature flag alone never confirms professional eligibility.
 */
export function areClinicalFeaturesPermitted(): boolean {
  const { features, eligibility } = siteConfig;
  return Boolean(
    features.clinicalServices &&
    eligibility.independentPracticeConfirmed &&
    eligibility.registrationConfirmed &&
    eligibility.supervisionConfirmed
  );
}

/**
 * Validates that a WhatsApp number contains 10 to 15 digits (no placeholders).
 */
export function getValidWhatsAppNumber(): string | null {
  if (!siteConfig.features.whatsapp) return null;
  const raw = siteConfig.contact.whatsappNumber;
  if (!raw) return null;
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return null;
  if (/^0+$/.test(digits) || /^12345/.test(digits)) return null;
  return digits;
}

export function buildWhatsAppUrl(): string | null {
  const digits = getValidWhatsAppNumber();
  if (!digits) return null;
  const text = encodeURIComponent(siteConfig.contact.whatsappPrefillMessage);
  return `https://wa.me/${digits}?text=${text}`;
}
