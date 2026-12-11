import type { EnquiryCategory } from '@/lib/validation';

export type ServiceCategoryId =
  'psychology' | 'life-relationships' | 'tarot-spiritual' | 'holistic-wellness';

export type ApprovalStatus =
  'approved' | 'draft-educational' | 'pending-approval';

export interface ServiceCategoryMeta {
  id: ServiceCategoryId;
  number: string;
  title: string;
  shortTitle: string;
  href: string;
  tagline: string;
  summary: string;
  scopeBadge: string;
  scopeNotice: string;
  topics: string[];
}

export interface ServicePageConfig {
  slug: string;
  path: string;
  categoryId: ServiceCategoryId;
  title: string;
  eyebrow: string;
  headline: string;
  emphasizedWord: string;
  summary: string;
  description: string;
  approvalStatus: ApprovalStatus;
  indexable: boolean;
  enquiryCategory: EnquiryCategory;
  scopeDisclosure: string;
  whatItExplores: string[];
  whoItIsFor: string[];
  sessionNotes: string[];
  awaitingConfirmation: string[];
  faqs: Array<{ id: string; question: string; answer: string }>;
  relatedPaths: Array<{ label: string; href: string }>;
}

export const SERVICE_CATEGORIES: ServiceCategoryMeta[] = [
  {
    id: 'psychology',
    number: '01',
    title: 'Psychology & Mental Well-being',
    shortTitle: 'Psychology & Well-being',
    href: '/psychology',
    tagline:
      'Evidence-informed psychological education, emotional awareness, and mental health literacy.',
    summary:
      'Exploring stress, anxiety, low mood, emotional regulation, self-esteem, and child development with academic care and clear ethical boundaries.',
    scopeBadge: 'Educational & Draft Clinical Scope',
    scopeNotice:
      'Diya holds a Bachelor’s degree in Psychology and is currently pursuing her Master’s in Psychology at Guru Nanak Dev University. Psychotherapy, clinical counselling, child assessment, diagnosis, and treatment remain draft offerings pending formal qualification, registration, and supervision verification.',
    topics: [
      'Psychotherapy (Draft / Pending Eligibility)',
      'Psychological & Emotional Well-being',
      'Child Psychology (Draft / Pending Eligibility)',
      'Stress, Anxiety & Low Mood Awareness',
      'Emotional Regulation & Self-Esteem',
    ],
  },
  {
    id: 'life-relationships',
    number: '02',
    title: 'Life & Relationship Guidance',
    shortTitle: 'Life & Relationships',
    href: '/life-counselling',
    tagline:
      'Reflective, non-clinical guidance for communication, transitions, boundaries, and personal direction.',
    summary:
      'Thoughtful conversations centred on life choices, interpersonal communication, self-confidence, and everyday emotional clarity — distinct from clinical psychotherapy.',
    scopeBadge: 'Non-Clinical Guidance · Pending Confirmation',
    scopeNotice:
      'Life counselling and relationship coaching represent non-clinical personal growth support and reflective dialogue. They do not constitute psychological therapy, diagnosis, or medical treatment.',
    topics: [
      'Life Counselling & Transitions',
      'Relationship Coaching & Boundaries',
      'Communication Difficulties',
      'Self-Confidence & Decision-Making',
      'Personal Development',
    ],
  },
  {
    id: 'tarot-spiritual',
    number: '03',
    title: 'Tarot & Spiritual Guidance',
    shortTitle: 'Tarot & Spiritual',
    href: '/tarot-card-reading',
    tagline:
      'Our signature reflective offering — grounded tarot sessions paired with traditional intuitive disciplines.',
    summary:
      'Tarot card reading serves as a calm mirror for self-reflection, relationships, career choices, and personal growth, alongside Akashic Records Reading, astrology, numerology, palmistry, and face reading.',
    scopeBadge: 'Signature Spiritual Offering · Formats Pending Confirmation',
    scopeNotice:
      'Tarot, Akashic Records Reading, astrology, numerology, palm reading, and face reading are spiritual, intuitive, and belief-based practices for personal reflection. No guaranteed future predictions or medical/psychological substitutes are claimed.',
    topics: [
      'Signature Tarot Card Reading',
      'Akashic Records Reading',
      'Love & Relationship Tarot',
      'Career & Direction Tarot',
      'Astrology & Numerology',
      'Palm Reading & Face Reading',
    ],
  },
  {
    id: 'holistic-wellness',
    number: '04',
    title: 'Holistic Wellness',
    shortTitle: 'Holistic Wellness',
    href: '/services#holistic-wellness',
    tagline:
      'Complementary, traditional, and belief-based wellness practices for calm and mindful living spaces.',
    summary:
      'Exploring Pranic healing, Vastu consultation, crystal guidance, and spiritual wellness as gentle complementary traditions alongside grounded everyday habits.',
    scopeBadge: 'Complementary & Belief-Based · Pending Confirmation',
    scopeNotice:
      'Pranic healing, Vastu, and crystal guidance are complementary, spiritual, and belief-based traditions. They do not diagnose, prevent, cure, or treat medical or psychological conditions.',
    topics: [
      'Pranic Healing',
      'Vastu Consultation',
      'Crystal Guidance',
      'Spiritual Wellness',
    ],
  },
];

export const SERVICE_PAGES: Record<string, ServicePageConfig> = {
  'psychology/psychotherapy': {
    slug: 'psychology/psychotherapy',
    path: '/psychology/psychotherapy',
    categoryId: 'psychology',
    title: 'Psychotherapy — Scope & Educational Overview',
    eyebrow: 'Psychology & Mental Well-being · Draft Scope',
    headline: 'Understanding',
    emphasizedWord: 'psychotherapy',
    summary:
      'An educational overview of how structured psychotherapy supports emotional health, and why formal eligibility and supervision matter.',
    description:
      'Educational overview of psychotherapy, ethical scope of practice, and how to seek qualified mental health care. Draft overview pending practitioner eligibility review.',
    approvalStatus: 'draft-educational',
    indexable: false,
    enquiryCategory: 'Emotional well-being enquiry',
    scopeDisclosure:
      'Psychotherapy is NOT currently offered as an independent clinical service on this website. Diya Arora is currently pursuing her Master’s degree in Psychology and does not advertise licensed psychotherapy, diagnosis, or clinical treatment.',
    whatItExplores: [
      'What evidence-based psychotherapy involves (structured talk-based support with a qualified practitioner).',
      'Difference between everyday emotional reflection and clinical psychotherapy.',
      'Importance of ethical training, registration, and clinical supervision before therapy begins.',
      'How to look for accredited psychologists, psychiatrists, or RCI-registered clinical professionals when care is needed.',
    ],
    whoItIsFor: [
      'Readers learning how therapy differs from general life reflection or coaching.',
      'Students and families researching what qualified mental health care entails.',
    ],
    sessionNotes: [
      'Status: Draft / Pending verified postgraduate completion, supervision, and registration.',
      'No clinical intake, medical history, or diagnostic requests should be submitted through this website.',
    ],
    awaitingConfirmation: [
      'Completion of postgraduate degree and verified clinical eligibility / RCI registration if applicable.',
      'Confirmed supervisory structure and permitted clinical scope of practice.',
      'Verified consultation mode, privacy setup, and fee framework if approved later.',
    ],
    faqs: [
      {
        id: 'psy-available',
        question:
          'Can I book a psychotherapy session on this website right now?',
        answer:
          'No. Diya is currently pursuing her Master’s degree in Psychology. Independent psychotherapy, clinical diagnosis, and treatment are not offered here.',
      },
      {
        id: 'psy-urgent',
        question: 'Where should I go if I need clinical therapy right away?',
        answer:
          'Please consult a licensed psychiatrist, RCI-registered practitioner, or qualified hospital mental health department in your area, or contact emergency helplines such as Tele-MANAS (14416 in India).',
      },
    ],
    relatedPaths: [
      { label: 'Psychology & Well-being Hub', href: '/psychology' },
      { label: 'Managing Stress', href: '/mental-wellbeing/stress' },
      { label: 'Understanding Anxiety', href: '/mental-wellbeing/anxiety' },
    ],
  },
  'psychology/emotional-wellbeing': {
    slug: 'psychology/emotional-wellbeing',
    path: '/psychology/emotional-wellbeing',
    categoryId: 'psychology',
    title: 'Emotional Well-being & Regulation — Educational Guide',
    eyebrow: 'Psychology & Mental Well-being',
    headline: 'Tending to',
    emphasizedWord: 'emotional well-being',
    summary:
      'Learning to notice, name, and navigate everyday emotions, self-esteem, and stress with patience rather than judgement.',
    description:
      'Explore emotional regulation, self-esteem, and everyday emotional well-being from a grounded psychological education perspective.',
    approvalStatus: 'draft-educational',
    indexable: false,
    enquiryCategory: 'Emotional well-being enquiry',
    scopeDisclosure:
      'Shared for emotional literacy, self-understanding, and general educational dialogue — not as clinical treatment or psychotherapy.',
    whatItExplores: [
      'Emotional granularity: why putting accurate words to feelings lowers overwhelm.',
      'Healthy emotional regulation versus suppressing or ignoring difficult feelings.',
      'Understanding self-esteem, inner self-talk, and realistic self-compassion.',
      'Everyday habits supporting rest, boundaries, and steadiness during change.',
    ],
    whoItIsFor: [
      'Students balancing academic identity and emotional transition.',
      'Young adults and working professionals seeking calmer self-awareness.',
    ],
    sessionNotes: [
      'Educational focus only; general workshops or educational collaborations can be discussed via general enquiry.',
    ],
    awaitingConfirmation: [
      'Confirmation of non-clinical group workshop formats or reflective education sessions.',
    ],
    faqs: [
      {
        id: 'ew-diff',
        question: 'Is emotional well-being education the same as therapy?',
        answer:
          'No. Educational content helps you reflect on general psychological concepts and everyday habits; it does not replace individualized clinical assessment or therapy.',
      },
    ],
    relatedPaths: [
      { label: 'Stress Guide', href: '/mental-wellbeing/stress' },
      { label: 'Anxiety Guide', href: '/mental-wellbeing/anxiety' },
      { label: 'Depression Awareness', href: '/mental-wellbeing/depression' },
    ],
  },
  'psychology/child-psychology': {
    slug: 'psychology/child-psychology',
    path: '/psychology/child-psychology',
    categoryId: 'psychology',
    title: 'Child Psychology — Scope & Educational Overview',
    eyebrow: 'Psychology & Mental Well-being · Draft Scope',
    headline: 'Understanding',
    emphasizedWord: 'child psychology',
    summary:
      'An educational overview of children’s emotional development, communication, and supportive family environments — pending verified child-practice eligibility.',
    description:
      'Educational perspectives on child emotional development and family understanding. Child clinical services remain unconfirmed and are not currently advertised.',
    approvalStatus: 'draft-educational',
    indexable: false,
    enquiryCategory: 'General enquiry',
    scopeDisclosure:
      'Child psychology assessment, clinical child counselling, or developmental diagnosis are NOT currently offered on this website. Please do not submit children’s medical records or sensitive personal histories through the contact form.',
    whatItExplores: [
      'Foundational stages of emotional expression and attachment in childhood.',
      'Helping parents distinguish typical developmental transitions from concerns needing specialist evaluation.',
      'Supportive everyday listening and calm routines at home and school.',
    ],
    whoItIsFor: [
      'Parents and caregivers seeking general educational context on children’s emotional well-being.',
      'Educators interested in general child development topics.',
    ],
    sessionNotes: [
      'Do not share sensitive personal details, diagnostic reports, or minor health records in online enquiries.',
    ],
    awaitingConfirmation: [
      'Verified specialist qualification, supervised clinical hours, and minor-consent/safeguarding protocols before offering any child-focused consultation.',
    ],
    faqs: [
      {
        id: 'cp-book',
        question:
          'Does Diya currently provide child psychology assessments or therapy?',
        answer:
          'No. Child clinical assessment and therapy require specialized qualifications and verified eligibility, which have not yet been confirmed for public service delivery here.',
      },
    ],
    relatedPaths: [
      { label: 'Psychology & Well-being Hub', href: '/psychology' },
      { label: 'Life Counselling Overview', href: '/life-counselling' },
    ],
  },
  'life-counselling': {
    slug: 'life-counselling',
    path: '/life-counselling',
    categoryId: 'life-relationships',
    title: 'Life Counselling & Personal Direction',
    eyebrow: 'Life & Relationship Guidance',
    headline: 'Steadiness for',
    emphasizedWord: 'life decisions',
    summary:
      'Grounded, non-clinical guidance for navigating personal crossroads, self-confidence, clarity, and intentional habits.',
    description:
      'Non-clinical life counselling and personal growth guidance with Diya Arora, distinct from psychotherapy or clinical treatment. Pending service confirmation.',
    approvalStatus: 'pending-approval',
    indexable: false,
    enquiryCategory: 'Life counselling',
    scopeDisclosure:
      'Life counselling is non-clinical guidance for everyday reflection, clarity, and goal setting. It does not diagnose, treat, or replace clinical psychotherapy or psychiatric care.',
    whatItExplores: [
      'Working through life transitions, academic/career confusion, and decision fatigue.',
      'Clarifying personal values when external expectations feel overwhelming.',
      'Rebuilding day-to-day confidence and grounded routines.',
      'Honest recognition of when support belongs in a clinical setting instead of coaching.',
    ],
    whoItIsFor: [
      'Students and young adults facing major transitions or direction uncertainty.',
      'Working professionals seeking non-clinical reflective perspective.',
    ],
    sessionNotes: [
      'Individual format, session duration, and fees are currently awaiting confirmation with Diya Arora.',
    ],
    awaitingConfirmation: [
      'Confirmed availability, session length, fee structure, and booking terms.',
      'Verified online vs Amritsar in-person suitability.',
    ],
    faqs: [
      {
        id: 'lc-diff',
        question:
          'How does life counselling differ from clinical psychotherapy?',
        answer:
          'Life counselling focuses on present-day clarity, decision-making, habits, and personal growth in non-clinical contexts, whereas psychotherapy addresses clinical mental health conditions under qualified clinical care.',
      },
    ],
    relatedPaths: [
      { label: 'Relationship Coaching', href: '/relationship-coaching' },
      { label: 'All Services Overview', href: '/services' },
    ],
  },
  'relationship-coaching': {
    slug: 'relationship-coaching',
    path: '/relationship-coaching',
    categoryId: 'life-relationships',
    title: 'Relationship Coaching & Communication',
    eyebrow: 'Life & Relationship Guidance',
    headline: 'Thoughtful space for',
    emphasizedWord: 'relationships',
    summary:
      'Exploring communication patterns, healthy boundaries, empathy, and navigating relationship challenges without clinical claims.',
    description:
      'Non-clinical relationship coaching focusing on communication, emotional boundaries, and interpersonal clarity. Offering details pending confirmation.',
    approvalStatus: 'pending-approval',
    indexable: false,
    enquiryCategory: 'Relationship coaching',
    scopeDisclosure:
      'Relationship coaching offers educational reflection on communication and boundaries; it is not couples therapy, trauma treatment, or clinical psychological care.',
    whatItExplores: [
      'Noticing recurring communication habits that lead to misunderstandings.',
      'Articulating personal boundaries with clarity and warmth.',
      'Navigating family expectations, friendships, and evolving adult relationships.',
      'Knowing when professional clinical couples therapy or safety support is appropriate.',
    ],
    whoItIsFor: [
      'Individuals reflecting on relationship patterns, attachment themes, or family dynamics.',
      'Young adults and professionals seeking clearer interpersonal boundaries.',
    ],
    sessionNotes: [
      'Currently listed as a proposed offering; booking and pricing remain offline until confirmed.',
    ],
    awaitingConfirmation: [
      'Individual vs partner-focused guidance boundaries and session parameters.',
      'Confirmed availability and fees.',
    ],
    faqs: [
      {
        id: 'rc-therapy',
        question: 'Is this clinical couples therapy?',
        answer:
          'No. This offering focuses strictly on non-clinical communication coaching and personal reflection, not clinical couples therapy.',
      },
    ],
    relatedPaths: [
      { label: 'Life Counselling', href: '/life-counselling' },
      {
        label: 'Love & Relationship Tarot',
        href: '/tarot-card-reading/love-and-relationships',
      },
    ],
  },
  'tarot-card-reading/love-and-relationships': {
    slug: 'tarot-card-reading/love-and-relationships',
    path: '/tarot-card-reading/love-and-relationships',
    categoryId: 'tarot-spiritual',
    title: 'Love & Relationship Tarot Reading',
    eyebrow: 'Signature Tarot Guidance',
    headline: 'Reflecting on',
    emphasizedWord: 'love & connection',
    summary:
      'A reflective tarot spread centred on understanding emotional dynamics, intentions, and clarity within your relationships.',
    description:
      'Love and relationship tarot reading with Diya Arora for reflective insight into dynamics and personal clarity. Format details pending confirmation.',
    approvalStatus: 'pending-approval',
    indexable: false,
    enquiryCategory: 'Tarot card reading',
    scopeDisclosure:
      'Tarot reading is a spiritual and intuitive tool for personal reflection. It never guarantees relationship outcomes or replaces healthy direct communication or clinical relationship support.',
    whatItExplores: [
      'Clarifying what you genuinely need and value in a relationship.',
      'Observing unspoken patterns, emotional blocks, or mixed expectations.',
      'Encouraging thoughtful self-reflection rather than anxious prediction.',
    ],
    whoItIsFor: [
      'Individuals seeking reflective spiritual perspective around connection, crossroads, or emotional clarity.',
    ],
    sessionNotes: [
      'Reading spreads, duration, and fees are currently awaiting confirmation with Diya Arora.',
    ],
    awaitingConfirmation: [
      'Confirmed reading spread structure (e.g., 3-card or deep relationship spread).',
      'Online video/voice vs Amritsar consultation availability and pricing.',
    ],
    faqs: [
      {
        id: 'lt-predict',
        question:
          'Does a love tarot reading predict whether someone will stay or return?',
        answer:
          'Tarot is approached here as a reflective mirror for dynamics, clarity, and agency — not as guaranteed fortune-telling or fixed future prediction.',
      },
    ],
    relatedPaths: [
      { label: 'Signature Tarot Overview', href: '/tarot-card-reading' },
      { label: 'Career Tarot Guidance', href: '/tarot-card-reading/career' },
    ],
  },
  'tarot-card-reading/career': {
    slug: 'tarot-card-reading/career',
    path: '/tarot-card-reading/career',
    categoryId: 'tarot-spiritual',
    title: 'Career & Life Direction Tarot Guidance',
    eyebrow: 'Signature Tarot Guidance',
    headline: 'Perspective for',
    emphasizedWord: 'work & purpose',
    summary:
      'Using symbolic tarot reflection to weigh career choices, creative direction, and professional transitions calmly.',
    description:
      'Career tarot guidance for thoughtful perspective during work transitions, studies, and life choices. Reading details pending confirmation.',
    approvalStatus: 'pending-approval',
    indexable: false,
    enquiryCategory: 'Tarot card reading',
    scopeDisclosure:
      'Career tarot reading supports intuitive reflection alongside practical planning. It does not offer guaranteed job, financial, or exam predictions.',
    whatItExplores: [
      'Mapping competing options when considering a role change, study path, or venture.',
      'Noticing fears or blind spots holding back your next step.',
      'Reconnecting your day-to-day work with personal meaning.',
    ],
    whoItIsFor: [
      'Students, creatives, and working professionals navigating career crossroads.',
    ],
    sessionNotes: [
      'Final session format, length, and fees are pending confirmation with Diya Arora.',
    ],
    awaitingConfirmation: [
      'Confirmed reading duration, question limits, and fee schedule.',
    ],
    faqs: [
      {
        id: 'ct-decisions',
        question: 'Will a career reading make decisions for me?',
        answer:
          'No. A grounded tarot session highlights perspectives and possibilities so you can make thoughtful, confident choices yourself.',
      },
    ],
    relatedPaths: [
      { label: 'Signature Tarot Overview', href: '/tarot-card-reading' },
      {
        label: 'Love & Relationship Tarot',
        href: '/tarot-card-reading/love-and-relationships',
      },
    ],
  },
  astrology: {
    slug: 'astrology',
    path: '/astrology',
    categoryId: 'tarot-spiritual',
    title: 'Astrology Guidance — Spiritual Tradition Overview',
    eyebrow: 'Tarot & Spiritual Guidance',
    headline: 'Exploring',
    emphasizedWord: 'astrology',
    summary:
      'A reflective, traditional perspective on birth charts, life rhythms, and personal temperament — grounded without fatalism.',
    description:
      'Astrology guidance overview with Diya Arora as a reflective spiritual tradition. Consultation formats and availability pending confirmation.',
    approvalStatus: 'pending-approval',
    indexable: false,
    enquiryCategory: 'Astrology',
    scopeDisclosure:
      'Astrology is a traditional, belief-based spiritual discipline shared for personal reflection. It does not make guaranteed predictions or substitute for medical, legal, financial, or mental health advice.',
    whatItExplores: [
      'Understanding symbolic themes around temperament, timing, and personal strengths.',
      'Approaching traditional insights calmly without fear-based remedies or superstition.',
    ],
    whoItIsFor: [
      'Individuals drawn to traditional astrological reflection and self-inquiry.',
    ],
    sessionNotes: [
      'Consultation parameters, birth-detail privacy rules, and fees remain pending confirmation.',
    ],
    awaitingConfirmation: [
      'Whether Vedic / Western / chart reading specifics are offered and exact scope.',
      'Pricing, duration, and online/offline availability.',
    ],
    faqs: [
      {
        id: 'ast-fear',
        question:
          'Does this involve fear-based predictions or costly remedies?',
        answer:
          'No. Any spiritual guidance offered on this platform prioritizes calm perspective, personal agency, and respectful clarity without fear-based claims.',
      },
    ],
    relatedPaths: [
      { label: 'Signature Tarot Reading', href: '/tarot-card-reading' },
      { label: 'Numerology', href: '/numerology' },
    ],
  },
  numerology: {
    slug: 'numerology',
    path: '/numerology',
    categoryId: 'tarot-spiritual',
    title: 'Numerology Guidance — Spiritual Reflection',
    eyebrow: 'Tarot & Spiritual Guidance',
    headline: 'Patterns in',
    emphasizedWord: 'numerology',
    summary:
      'Examining symbolic number patterns linked to dates and names as an approachable lens for personal reflection.',
    description:
      'Numerology reflection and symbolic guidance overview with Diya Arora. Service details awaiting confirmation.',
    approvalStatus: 'pending-approval',
    indexable: false,
    enquiryCategory: 'Numerology',
    scopeDisclosure:
      'Numerology is a belief-based spiritual practice intended strictly for reflection and symbolic exploration — not scientific assessment or clinical advice.',
    whatItExplores: [
      'Symbolic life-path themes and yearly reflection cycles.',
      'Name and date-pattern exploration as a prompt for self-awareness.',
    ],
    whoItIsFor: [
      'Readers curious about symbolic numerology alongside tarot reflection.',
    ],
    sessionNotes: [
      'Individual format, deliverables, and pricing await confirmation with Diya Arora.',
    ],
    awaitingConfirmation: [
      'Confirmed numerology system used and consultation format.',
    ],
    faqs: [
      {
        id: 'num-combo',
        question: 'Can numerology be explored alongside tarot?',
        answer:
          'Once session formats are confirmed by Diya, combined or standalone reflective formats may be clarified here.',
      },
    ],
    relatedPaths: [
      { label: 'Astrology Overview', href: '/astrology' },
      { label: 'Signature Tarot Reading', href: '/tarot-card-reading' },
    ],
  },
  'palm-reading': {
    slug: 'palm-reading',
    path: '/palm-reading',
    categoryId: 'tarot-spiritual',
    title: 'Palm Reading — Traditional Insight',
    eyebrow: 'Tarot & Spiritual Guidance',
    headline: 'Traditional',
    emphasizedWord: 'palm reading',
    summary:
      'An introduction to palmistry as a contemplative cultural tradition exploring life lines, temperament, and self-reflection.',
    description:
      'Palm reading overview with Diya Arora as a spiritual reflection practice. In-person and photo-based session policies pending confirmation.',
    approvalStatus: 'pending-approval',
    indexable: false,
    enquiryCategory: 'Palm reading',
    scopeDisclosure:
      'Palm reading is a traditional belief-based practice for personal curiosity and reflection. It does not predict fixed fate or offer medical diagnoses.',
    whatItExplores: [
      'Traditional symbolism around hand shapes, major lines, and personal tendencies.',
      'Gentle reflection without rigid or fatalistic claims.',
    ],
    whoItIsFor: [
      'Visitors interested in traditional Indian/intuitive palmistry perspectives.',
    ],
    sessionNotes: [
      'Availability, photo handling privacy rules, and pricing are awaiting confirmation.',
    ],
    awaitingConfirmation: [
      'Confirmed online (photo) vs in-person consultation options and privacy retention rules.',
    ],
    faqs: [
      {
        id: 'pr-health',
        question: 'Does palm reading diagnose health conditions?',
        answer:
          'No. Palm reading never provides medical assessment or health diagnosis. Always consult a doctor for medical questions.',
      },
    ],
    relatedPaths: [
      { label: 'Face Reading', href: '/face-reading' },
      { label: 'Signature Tarot Reading', href: '/tarot-card-reading' },
    ],
  },
  'face-reading': {
    slug: 'face-reading',
    path: '/face-reading',
    categoryId: 'tarot-spiritual',
    title: 'Face Reading — Traditional Observation',
    eyebrow: 'Tarot & Spiritual Guidance',
    headline: 'Insight through',
    emphasizedWord: 'face reading',
    summary:
      'Exploring traditional physiognomy concepts as a reflective lens on expression, communication style, and personality themes.',
    description:
      'Face reading overview as a traditional intuitive discipline. Consultation format and image-privacy policy pending confirmation.',
    approvalStatus: 'pending-approval',
    indexable: false,
    enquiryCategory: 'Face reading',
    scopeDisclosure:
      'Face reading is a belief-based traditional observation practice shared for reflection only. It does not replace psychological evaluation or medical consultation.',
    whatItExplores: [
      'How traditional face-reading traditions reflect on temperament and expressive habits.',
      'Respectful, non-judgmental conversation focused on self-awareness.',
    ],
    whoItIsFor: [
      'Readers curious about traditional intuitive face reading alongside palmistry or tarot.',
    ],
    sessionNotes: [
      'Pending Diya’s confirmation on format, privacy safeguards, and scheduling.',
    ],
    awaitingConfirmation: [
      'Confirmed format, visual privacy rules, and session details.',
    ],
    faqs: [
      {
        id: 'fr-privacy',
        question: 'Are personal photos stored on the website?',
        answer:
          'No. This website does not store user photographs or operate any user media upload database.',
      },
    ],
    relatedPaths: [
      { label: 'Palm Reading', href: '/palm-reading' },
      { label: 'Signature Tarot Reading', href: '/tarot-card-reading' },
    ],
  },
  'pranic-healing': {
    slug: 'pranic-healing',
    path: '/pranic-healing',
    categoryId: 'holistic-wellness',
    title: 'Pranic Healing — Complementary Holistic Wellness',
    eyebrow: 'Holistic Wellness · Belief-Based',
    headline: 'Restorative',
    emphasizedWord: 'pranic healing',
    summary:
      'An introduction to Pranic healing as a gentle, non-touch complementary energy practice supporting relaxation and spiritual calm.',
    description:
      'Pranic healing overview as a complementary holistic wellness tradition with Diya Arora. Not a substitute for medical or psychological care.',
    approvalStatus: 'pending-approval',
    indexable: false,
    enquiryCategory: 'Pranic healing',
    scopeDisclosure:
      'Pranic healing is a complementary spiritual and belief-based wellness practice. It does NOT diagnose, prevent, treat, or cure any medical disease or psychiatric condition, and must never replace medical or evidence-based psychological treatment.',
    whatItExplores: [
      'Traditional principles of prana (subtle life energy) and gentle relaxation.',
      'Supporting emotional calm alongside — never instead of — clinical healthcare.',
    ],
    whoItIsFor: [
      'Adults seeking complementary spiritual relaxation practices in addition to regular healthcare.',
    ],
    sessionNotes: [
      'Practitioner training level, certification verification, and session details await confirmation with Diya Arora.',
    ],
    awaitingConfirmation: [
      'Verified Pranic healing certification details, session length, and remote/in-person availability.',
    ],
    faqs: [
      {
        id: 'ph-medical',
        question:
          'Can Pranic healing treat anxiety disorder, depression, or medical illness?',
        answer:
          'No. Complementary holistic practices are for spiritual calm and well-being only and are never a medical or psychological treatment.',
      },
    ],
    relatedPaths: [
      { label: 'Crystal Guidance', href: '/crystal-guidance' },
      { label: 'Vastu Consultation', href: '/vastu-consultation' },
    ],
  },
  'vastu-consultation': {
    slug: 'vastu-consultation',
    path: '/vastu-consultation',
    categoryId: 'holistic-wellness',
    title: 'Vastu Consultation — Harmonizing Living Spaces',
    eyebrow: 'Holistic Wellness · Traditional',
    headline: 'Thoughtful',
    emphasizedWord: 'Vastu harmony',
    summary:
      'Exploring traditional Vastu principles for light, flow, calm arrangement, and intentional energy in home and study spaces.',
    description:
      'Vastu consultation overview for mindful living and work environments. Practical non-structural consultation scope pending confirmation.',
    approvalStatus: 'pending-approval',
    indexable: false,
    enquiryCategory: 'Vastu consultation',
    scopeDisclosure:
      'Vastu consultation is a traditional cultural and belief-based spatial practice. It makes no guaranteed financial, health, or life-outcome promises.',
    whatItExplores: [
      'Practical, mindful adjustments to spatial flow, natural light, and calm corners without structural demolition.',
      'Creating supportive environments for study, rest, and daily balance.',
    ],
    whoItIsFor: [
      'Homeowners, students, and small studios looking for calm, traditional Vastu guidance.',
    ],
    sessionNotes: [
      'Consultation format (floor-plan review vs site visit) and fees remain pending confirmation.',
    ],
    awaitingConfirmation: [
      'Confirmed consultation modes, turnaround expectations, and pricing.',
    ],
    faqs: [
      {
        id: 'vs-remodels',
        question: 'Does Vastu consultation require major structural changes?',
        answer:
          'Pending confirmed methodology, non-structural placement and environment harmony adjustments are typically prioritized over disruptive remodeling.',
      },
    ],
    relatedPaths: [
      { label: 'Crystal Guidance', href: '/crystal-guidance' },
      { label: 'Pranic Healing', href: '/pranic-healing' },
    ],
  },
  'crystal-guidance': {
    slug: 'crystal-guidance',
    path: '/crystal-guidance',
    categoryId: 'holistic-wellness',
    title: 'Crystal Guidance — Mindful Spiritual Symbols',
    eyebrow: 'Holistic Wellness · Belief-Based',
    headline: 'Intentional',
    emphasizedWord: 'crystal guidance',
    summary:
      'Understanding natural crystals as tactile mindfulness anchors and traditional spiritual symbols for intention setting and calm.',
    description:
      'Crystal guidance overview as a belief-based holistic wellness practice. Not intended for medical or mental health treatment.',
    approvalStatus: 'pending-approval',
    indexable: false,
    enquiryCategory: 'Crystal guidance',
    scopeDisclosure:
      'Crystal guidance is a complementary spiritual and symbolic practice. Crystals do not heal medical illnesses or psychological disorders.',
    whatItExplores: [
      'Selecting mindful tactile symbols that support reflection, journaling, and quiet routines.',
      'Simple care and grounded intention-setting without exaggerated claims.',
    ],
    whoItIsFor: [
      'Visitors curious about incorporating natural stones thoughtfully into meditation or calm spaces.',
    ],
    sessionNotes: [
      'Pending Diya’s confirmation on whether guidance sessions or recommendations are offered separately or alongside holistic packages.',
    ],
    awaitingConfirmation: [
      'Confirmed guidance format, availability, and whether any physical products are ever involved.',
    ],
    faqs: [
      {
        id: 'cg-cure',
        question: 'Do crystals cure stress disorders or physical illness?',
        answer:
          'No. Crystals are viewed purely as symbolic mindfulness and belief-based holistic anchors, never as medical or clinical tools.',
      },
    ],
    relatedPaths: [
      { label: 'Pranic Healing', href: '/pranic-healing' },
      { label: 'Vastu Consultation', href: '/vastu-consultation' },
    ],
  },
};

export function getServicesByCategory(
  categoryId: ServiceCategoryId
): ServicePageConfig[] {
  return Object.values(SERVICE_PAGES).filter(
    (service) => service.categoryId === categoryId
  );
}
