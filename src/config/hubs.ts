export interface WellbeingSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface WellbeingHubConfig {
  slug: 'stress' | 'anxiety' | 'depression';
  path: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  headlineLead: string;
  headlineEmphasis: string;
  intro: string;
  lastReviewed: string;
  reviewerStatus: string;
  sections: WellbeingSection[];
  whenToSeekHelp: string[];
  supportResources: Array<{ name: string; detail: string }>;
  references: Array<{ source: string; note: string }>;
  faqs: Array<{ id: string; question: string; answer: string }>;
}

export const WELLBEING_HUBS: Record<
  WellbeingHubConfig['slug'],
  WellbeingHubConfig
> = {
  stress: {
    slug: 'stress',
    path: '/mental-wellbeing/stress',
    title: 'Understanding Stress — Signs, Causes & Evidence-Informed Coping',
    metaDescription:
      'An educational guide to what stress is, common physical and emotional signs, work/academic/relationship stressors, evidence-informed coping habits, and when to seek professional support.',
    eyebrow: 'Mental Well-being Educational Hub · Psychology',
    headlineLead: 'Understanding',
    headlineEmphasis: 'stress',
    intro:
      'Stress is a natural human response to challenge or pressure. Learning how it appears across work, study, and relationships helps you respond thoughtfully — and recognize when professional care is helpful.',
    lastReviewed: '2026-12-12',
    reviewerStatus:
      'Educational overview authored for review. Qualified professional clinical review pending prior to search indexing.',
    sections: [
      {
        id: 'what-is-stress',
        heading: 'What is stress?',
        paragraphs: [
          'Psychologically and physiologically, stress is the body’s and mind’s response to demands that feel taxing or exceed your immediate sense of resources. Short bursts of acute stress can sharpen attention before an exam or presentation, while prolonged, unrelieved chronic stress strains sleep, mood, and physical energy.',
        ],
      },
      {
        id: 'common-signs',
        heading: 'Common signs of stress',
        paragraphs: [
          'Stress rarely looks identical for everyone. It often shows up across four interrelated areas:',
        ],
        bullets: [
          'Emotional signs: irritability, restlessness, feeling easily overwhelmed, or difficulty switching off.',
          'Cognitive signs: racing thoughts, forgetfulness, indecision, or constant worry.',
          'Physical signs: muscle tension, headaches, fatigue, stomach discomfort, or disrupted sleep.',
          'Behavioural signs: withdrawing from loved ones, procrastinating, or changes in appetite.',
        ],
      },
      {
        id: 'causes-of-stress',
        heading: 'Everyday, work, academic, and relationship stressors',
        paragraphs: [
          'While major life events clearly trigger stress, chronic strain often builds quietly through everyday responsibilities:',
        ],
        bullets: [
          'Academic stress: exam pressure, comparison with peers, fear of disappointing family, and transition into higher study.',
          'Work-related stress: heavy workloads, unclear boundaries around after-hours messages, or lack of autonomy.',
          'Relationship-related stress: unspoken expectations, recurring conflict, caregiving strain, or feeling unheard.',
          'Everyday stressors: financial worry, long commutes, digital overload, and insufficient rest.',
        ],
      },
      {
        id: 'coping-techniques',
        heading: 'Evidence-informed stress management techniques',
        paragraphs: [
          'Practical, research-supported habits do not erase external responsibilities, but they steadily improve emotional regulation and recovery:',
        ],
        bullets: [
          'Slow diaphragmatic breathing and paced exhalation to settle acute physiological arousal.',
          'Regular physical movement, daylight exposure, and consistent sleep-wake timing.',
          'Separating what is within your immediate control today from larger uncertainties.',
          'Setting clear communication boundaries around study, work hours, and social commitments.',
          'Reaching out to trusted friends, family members, or mentors rather than carrying strain silently.',
        ],
      },
    ],
    whenToSeekHelp: [
      'Stress persists for weeks without relief even after rest or reduced workload.',
      'You notice frequent panic-like symptoms, persistent insomnia, or significant appetite changes.',
      'Stress begins affecting your ability to study, work, care for yourself, or maintain relationships.',
      'You feel unable to cope safely or notice thoughts of self-harm.',
    ],
    supportResources: [
      {
        name: 'Tele-MANAS (India National Tele Mental Health Helpline)',
        detail: 'Toll-free 24/7 support at 14416 or 1800-891-4416.',
      },
      {
        name: 'KIRAN Mental Health Helpline (Ministry of Social Justice, India)',
        detail: '24/7 helpline at 1800-599-0019.',
      },
      {
        name: 'Qualified Healthcare Professionals',
        detail:
          'Speak with an RCI-registered mental health practitioner, psychiatrist, or general physician in your city.',
      },
    ],
    references: [
      {
        source: 'World Health Organization (WHO)',
        note: 'Stress overview & "Doing What Matters in Times of Stress" illustrated guide.',
      },
      {
        source: 'American Psychological Association (APA)',
        note: 'Stress effects on the body and evidence-informed coping strategies.',
      },
    ],
    faqs: [
      {
        id: 'stress-normal',
        question: 'When does normal everyday stress need clinical support?',
        answer:
          'If stress feels unrelenting for several weeks, disrupts sleep or daily functioning, or triggers overwhelming distress, consulting a qualified healthcare or mental health professional is strongly recommended.',
      },
      {
        id: 'stress-spiritual',
        question:
          'Can tarot or spiritual guidance treat chronic stress conditions?',
        answer:
          'No. Spiritual practices on this website are strictly reflective and never serve as treatment for psychological or medical stress conditions.',
      },
    ],
  },
  anxiety: {
    slug: 'anxiety',
    path: '/mental-wellbeing/anxiety',
    title:
      'Understanding Anxiety — Symptoms, Overthinking & Professional Support',
    metaDescription:
      'Educational resource explaining everyday anxiety vs anxiety disorders, common symptoms, social anxiety, overthinking, practical grounding habits, and when to consult a professional.',
    eyebrow: 'Mental Well-being Educational Hub · Psychology',
    headlineLead: 'Understanding',
    headlineEmphasis: 'anxiety',
    intro:
      'Anxiety is an anticipatory alarm system built to protect us from uncertainty or threat. Understanding how everyday worry differs from persistent anxiety disorders empowers clearer, safer next steps.',
    lastReviewed: '2026-12-12',
    reviewerStatus:
      'Educational overview authored for review. Qualified professional clinical review pending prior to search indexing.',
    sections: [
      {
        id: 'what-is-anxiety',
        heading: 'What is anxiety?',
        paragraphs: [
          'While fear responds to an immediate visible threat, anxiety involves persistent anticipation of future uncertainty, perceived danger, or negative outcomes. Mild anxiety before important life moments is completely normal; however, intense, disproportionate, or persistent anxiety can become exhausting.',
        ],
      },
      {
        id: 'everyday-vs-disorders',
        heading: 'Everyday anxiety versus anxiety disorders',
        paragraphs: [
          'Distinguishing situational nervousness from clinical anxiety disorders requires qualified clinical evaluation, though key patterns include:',
        ],
        bullets: [
          'Everyday anxiety typically rises around identifiable events (interviews, exams, conflict) and eases once the moment passes.',
          'Anxiety disorders (such as Generalized Anxiety Disorder, Panic Disorder, or Social Anxiety Disorder) involve persistent, intrusive worry or physical dread lasting months and interfering significantly with daily life.',
          'Only a qualified clinician — such as a registered mental health practitioner or psychiatrist — can assess and diagnose an anxiety disorder.',
        ],
      },
      {
        id: 'symptoms-social-overthinking',
        heading: 'Common symptoms, social anxiety & overthinking',
        paragraphs: [
          'Anxiety frequently operates in a loop between physical sensations, repetitive thoughts, and avoidance:',
        ],
        bullets: [
          'Physical symptoms: rapid heartbeat, shallow breathing, tightness in the chest, trembling, dizziness, or restlessness.',
          'Overthinking (rumination): replaying past conversations or rehearsing worst-case future scenarios to seek certainty.',
          'Social anxiety: intense fear of judgement, embarrassment, or scrutiny in social, academic, or workplace settings.',
          'Avoidance patterns: skipping classes, meetings, or social spaces for short-term relief — which inadvertently reinforces long-term fear.',
        ],
      },
      {
        id: 'coping-strategies',
        heading: 'Grounded educational coping strategies',
        paragraphs: [
          'Gentle behavioural habits help interrupt the spiral of anxious anticipation alongside professional care when needed:',
        ],
        bullets: [
          'Sensory grounding (such as noticing five visual details and physical contact with the floor) to anchor attention in the present.',
          'Writing worries down into "actionable today" vs "out of my control" instead of rehearsing them mentally at night.',
          'Gradually moderating caffeine and late-night doomscrolling, both of which amplify physical jitteriness.',
          'Practicing small, compassionate self-exposure rather than complete avoidance when safe.',
        ],
      },
    ],
    whenToSeekHelp: [
      'Worry feels uncontrollable most days for several weeks or months.',
      'You experience recurrent panic attacks or sudden surges of intense physical fear.',
      'Avoidance of social, academic, or daily routines begins narrowing your life.',
      'Anxiety occurs alongside persistent low mood, substance reliance, or thoughts of self-harm.',
    ],
    supportResources: [
      {
        name: 'Tele-MANAS (India National Tele Mental Health Helpline)',
        detail: '24/7 free confidential guidance at 14416 or 1800-891-4416.',
      },
      {
        name: 'KIRAN Helpline (India)',
        detail: '24/7 mental health support at 1800-599-0019.',
      },
      {
        name: 'Qualified Clinical Evaluation',
        detail:
          'Evidence-based treatments such as Cognitive Behavioural Therapy (CBT) and medical assessment are provided by qualified clinicians.',
      },
    ],
    references: [
      {
        source: 'National Institute of Mental Health (NIMH)',
        note: 'Anxiety disorders overview, symptoms, and evidence-based treatment pathways.',
      },
      {
        source: 'UK National Health Service (NHS)',
        note: 'Generalised anxiety awareness and self-help grounding habits.',
      },
    ],
    faqs: [
      {
        id: 'anx-consult',
        question: 'Can I receive anxiety treatment through this website?',
        answer:
          'No. Diya Arora does not offer clinical therapy, assessment, or diagnosis for anxiety disorders on this website. Please seek a qualified mental health clinician for treatment.',
      },
    ],
  },
  depression: {
    slug: 'depression',
    path: '/mental-wellbeing/depression',
    title:
      'Understanding Depression — Awareness, Signs & Seeking Qualified Care',
    metaDescription:
      'A careful, compassionate educational resource covering what depression is, common symptoms, sadness vs depression, supporting loved ones, and urgent mental health support pathways.',
    eyebrow: 'Mental Well-being Educational Hub · Psychology',
    headlineLead: 'Understanding',
    headlineEmphasis: 'depression',
    intro:
      'Depression is far more than passing sadness or low energy. Accurate understanding helps dismantle stigma, differentiate persistent clinical depression from ordinary sadness, and encourage timely qualified care.',
    lastReviewed: '2026-12-12',
    reviewerStatus:
      'Educational overview authored for review. Qualified professional clinical review pending prior to search indexing.',
    sections: [
      {
        id: 'what-is-depression',
        heading: 'What is depression?',
        paragraphs: [
          'Depressive disorders involve a persistent shift in mood, interest, energy, sleep, appetite, and self-worth that lasts at least two weeks and meaningfully affects daily functioning. It is a real, treatable health condition shaped by biological, psychological, and social factors — never a personal failing or lack of willpower.',
        ],
      },
      {
        id: 'sadness-vs-depression',
        heading: 'Difference between sadness and clinical depression',
        paragraphs: [
          'Everyone feels sadness, grief, or discouragement in response to loss or disappointment. Key differences include:',
        ],
        bullets: [
          'Temporary sadness usually fluctuates, softens over days, and still leaves room for small moments of connection or interest.',
          'Depression brings persistent emotional heaviness or numbness (anhedonia — losing interest or pleasure in activities once enjoyed) across most of the day.',
          'Depression often alters sleep, energy, concentration, movement, and self-worth simultaneously.',
        ],
      },
      {
        id: 'common-symptoms',
        heading: 'Common signs & why professional assessment matters',
        paragraphs: [
          'Recognizing symptoms early supports timely evaluation by a qualified medical doctor, psychiatrist, or registered mental health practitioner:',
        ],
        bullets: [
          'Persistent low mood, emptiness, or tearfulness lasting two weeks or more.',
          'Noticeable loss of interest in studies, hobbies, work, or social contact.',
          'Profound fatigue, slowed thinking, or difficulty concentrating on simple tasks.',
          'Marked changes in sleep (insomnia or oversleeping) and appetite.',
          'Pervasive feelings of guilt, worthlessness, hopelessness, or thoughts of death/suicide.',
        ],
      },
      {
        id: 'supporting-someone',
        heading: 'Supporting someone experiencing low mood or depression',
        paragraphs: [
          'When someone you care about may be struggling with depression, steady presence matters more than quick fixes:',
        ],
        bullets: [
          'Listen calmly without dismissing their experience ("just cheer up" often deepens isolation).',
          'Offer gentle practical help — such as accompanying them to an appointment or sharing quiet routine meals.',
          'Encourage professional medical and psychological evaluation rather than self-diagnosis.',
          'Take any mention of hopelessness or self-harm seriously and help connect them to immediate support.',
        ],
      },
    ],
    whenToSeekHelp: [
      'Low mood, emptiness, or loss of interest continues for two weeks or longer.',
      'Daily work, academics, or self-care become difficult to sustain.',
      'If you or someone near you experiences thoughts of self-harm or suicide, seek urgent care immediately via emergency services or Tele-MANAS (14416).',
    ],
    supportResources: [
      {
        name: 'Tele-MANAS (India 24/7 Mental Health Helpline)',
        detail: 'Call 14416 or 1800-891-4416 anytime for confidential support.',
      },
      {
        name: 'KIRAN Mental Health Helpline (India)',
        detail: 'Call 1800-599-0019 (24/7 toll-free support).',
      },
      {
        name: 'Emergency Care',
        detail:
          'Call 112 (India emergency number) or visit the nearest hospital emergency department in an acute crisis.',
      },
    ],
    references: [
      {
        source: 'World Health Organization (WHO)',
        note: 'Depressive disorder fact sheet and care recommendations.',
      },
      {
        source: 'National Institute of Mental Health (NIMH)',
        note: 'Depression symptoms, assessment, and evidence-based care.',
      },
    ],
    faqs: [
      {
        id: 'dep-tarot',
        question:
          'Should spiritual practices or tarot be used to treat depression?',
        answer:
          'No. Never rely on tarot, crystals, astrology, or holistic wellness practices to treat clinical depression. Please consult a qualified psychiatrist, registered mental health practitioner, or medical doctor for evidence-based care.',
      },
      {
        id: 'dep-site',
        question: 'Can I book depression therapy on diyaarora.com?',
        answer:
          'No. Diya Arora is currently pursuing postgraduate psychology studies and does not provide clinical diagnosis, therapy, or emergency support through this website.',
      },
    ],
  },
};
