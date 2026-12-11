# Brand & SEO Strategy — Diya Arora (`https://www.diyaarora.com`)

> **Strategy Status:** Final Phase 1 Four-Page Architecture (Branch: `feature/claude-website-redesign`). Production remains safely in Coming Soon mode (`NEXT_PUBLIC_COMING_SOON=true`) until Diya Arora approves content, confirmed contact details, and public launch.

---

## 1. Final Phase 1 Launch Principle

**Launch focused. Optimize deeply. Measure real performance. Expand based on evidence.**

Rather than spreading authority across 20+ thin service subpages, Phase 1 concentrates domain strength, Conversion UX, Lighthouse performance, and privacy-safe GA4 measurement around **four approved core marketing pages** plus legal compliance routes:

1. **Page 1 — Homepage (`/`):** Complete Diya Arora personal brand — editorial hero, verified academic journey (`/#about`), non-clinical Life Counselling & Relationship Coaching overview, Child Psychology educational interest, Mental Well-being highlights, prominent Tarot Card Reading showcase, featured **Akashic Records Reading** card (`/#akashic-records-reading`) + expandable Other Services (`/#other-services`: Pranic healing, Vastu consultation, Crystal guidance, Numerology, Astrology, Palm reading, Face reading), FAQs, and General Enquiry preview (`/#contact`).
2. **Page 2 — Mental Well-being (`/mental-wellbeing`):** Primary educational SEO hub covering Stress (`#stress`), Anxiety (`#anxiety`), Depression (`#depression`), Emotional & Psychological Well-being, Emotional Overwhelm, Self-esteem, Relationship-related Stress, Personal Growth, Child Emotional Well-being (`#more-topics`), E-E-A-T authorship notice, India crisis helplines (`Tele-MANAS 14416`, `KIRAN 1800-599-0019`, `112`), and guidance on seeking qualified clinical care.
3. **Page 3 — Tarot Card Reading (`/tarot-card-reading`):** Commercial flagship landing page for Tarot Card Reading — distinctive showcase, grounded reflective approach, Reading Themes (`Love & Relationship Tarot`, `Career & Direction`, `Personal Growth`, `General Life Guidance`), What to Expect, Availability (`Online India & Amritsar — pending confirmation`), Duration & Pricing (`To be confirmed`), Tarot FAQs, enquiry CTA linking to `/contact`, and responsible spiritual disclaimer.
4. **Page 4 — Contact (`/contact`):** Dedicated conversion-focused Contact & Enquiry hub featuring verified contact channels (Email, Business Phone, WhatsApp, Address + optional Google Maps only once confirmed), Working Hours, Online & In-Person Availability, Service Selection Dropdown (12 approved non-clinical & reflective topics), Optional General Message, Privacy Consent, lightweight anti-spam safeguards (honeypot, rate-limit, timing, and duplicate protection; flexible for future Cloudflare Turnstile), and Emergency Boundary Notice.

Preserved legal pages: `/privacy-policy` and `/disclaimer`. Unused/Phase 2 subroutes and standalone `/about` remain unpublished (`307` redirected in `src/proxy.ts` with `X-Robots-Tag: noindex, nofollow` and excluded from `sitemap.xml`).

---

## 2. Brand Positioning & Ethical Boundaries

- **Brand Name:** Diya Arora
- **Primary Domain:** `https://www.diyaarora.com` (`diyaarora.com` -> `www` `308` redirect)
- **Initial Geo-Focus / Scaling Vision:** Amritsar, Punjab, India (starting footprint) -> pan-India digital personal brand.
- **Languages Spoken:** English, Hindi (`हिन्दी`), and Punjabi (`ਪੰਜਾਬੀ`).
- **Tagline:** **"Clarity for the Mind. Balance for Life."**
- **Strict Separation Rule:** Psychology literacy and pending academic/clinical scopes are kept clearly separate from Tarot, Astrology, Numerology, Palmistry, Face Reading, Pranic Healing, Vastu, and Crystal Guidance. Spiritual and holistic practices are never presented as treatments or cures for psychological or medical conditions, and unverified clinical scopes (psychotherapy, clinical diagnosis, child psychology services) remain excluded from active enquiry dropdowns.

---

## 3. Keyword-to-Page Mapping (4 Core Pages)

> **Research Note:** External search-volume tools are unavailable in this environment; keywords listed below represent **preliminary search-intent research targets** without fabricated volume or difficulty figures.

| Target URL                                                                 | Primary Role                         | Search Intent & Keyword Themes                                                                                                                                                                                                                         | Ethical / Accuracy Guardrails                                                                                                                                                                                                  |
| :------------------------------------------------------------------------- | :----------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/` (`Homepage`)                                                           | Brand & multidisciplinary hub        | `Diya Arora`, `Diya Arora psychology`, `Akashic Records Reading`, `Akashic Records Reading in Amritsar`, `Akashic Records guidance`, `spiritual guidance in Amritsar`, holistic & complementary perspectives                                           | Keep Hero free of Amritsar clinic framing; mark psychotherapy & child psychology clinically unpublished; present Akashic Records Reading clearly as a non-medical spiritual practice for self-reflection                       |
| `/mental-wellbeing` (`#stress`, `#anxiety`, `#depression`, `#more-topics`) | YMYL educational literacy hub        | `how to manage stress`, `stress awareness`, `how to deal with anxiety`, `anxiety symptoms vs everyday worry`, `signs of depression`, `emotional well-being support`, `relationship stress`, `self-esteem education`, `when to seek mental health care` | Strictly educational literacy informed by WHO/APA/NIMH/NHS; no commercial targeting of `psychologist in Amritsar`, `child psychologist`, `therapy`, or clinical diagnoses prior to qualification & RCI/supervision eligibility |
| `/tarot-card-reading`                                                      | Flagship spiritual guidance offering | `tarot card reader in Amritsar`, `tarot card reading in Amritsar`, `online tarot card reading India`, `tarot reader India`, `love tarot reading`, `relationship tarot guidance`, `career tarot reading`, `personal growth tarot`                       | Emphasize reflective inquiry; zero superlative promises ("best") in claims unless clearly framed ethically; zero guaranteed predictions; duration, fees, and in-person schedule marked awaiting confirmation                   |
| `/contact`                                                                 | Primary enquiry & conversion page    | `contact Diya Arora`, `tarot reading enquiry Amritsar`, `online tarot reading enquiry India`, `life guidance enquiry`                                                                                                                                  | Display only verified contact channels; exclude unverified clinical service options (`Psychotherapy`, `Child psychology`) from dropdown; warn against submitting medical histories or crisis messages                          |

---

## 4. Simplified Navigation & Internal Linking Architecture

- **Primary Header & Mobile Drawer (6 items + CTA):**
  - `Home` (`/`)
  - `About Diya` (`/#about`)
  - `Mental Well-being` (`/mental-wellbeing`)
  - `Tarot Reading` (`/tarot-card-reading`)
  - `Other Services` (`/#other-services`)
  - `Contact` (`/contact`)
  - CTA Button: `Get in Touch` (`/contact`)
- **Cross-Page Internal Linking:**
  - Homepage -> `/mental-wellbeing`, `/tarot-card-reading`, and `/contact`
  - Mental Well-being page -> `/contact` (general educational enquiries) and `/tarot-card-reading`
  - Tarot Card Reading page -> `/contact` (tarot availability enquiry) and `/#other-services`
  - Privacy Policy, Disclaimer, and 404 page -> `/contact`

---

## 5. Privacy-Safe GA4 Event Tracking & DebugView Verification

All analytics tracking is gated to `hostname === 'www.diyaarora.com'`, requires `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-E5WTC2DSE7` and explicit visitor consent (`analytics-consent-storage-v1 === 'granted'`), and strips disallowed fields in `src/lib/analytics.ts`.

### Tracked Engagement Events

| Event Name                  | Trigger                                                                                        | Allowed Safe Parameters                                        | Prohibited Data (Never Sent)                                         |
| :-------------------------- | :--------------------------------------------------------------------------------------------- | :------------------------------------------------------------- | :------------------------------------------------------------------- |
| `navigate_mental_wellbeing` | Header, Footer, Hero/Homepage links to `/mental-wellbeing`                                     | `source_section`                                               | User stress/anxiety/depression topic health intent, PII              |
| `navigate_tarot_reading`    | Header, Footer, Hero, Well-being links to `/tarot-card-reading`                                | `source_section`                                               | Reading topic details as personal history                            |
| `tarot_enquiry_click`       | Tarot page & homepage Tarot showcase CTA buttons linking to `/contact` or `#contact`           | `source_section`                                               | Name, phone, email, message                                          |
| `contact_cta_click`         | Header, Drawer, Footer, About, Other Services, Mental Well-being links to `/contact`           | `source_section`                                               | Name, phone, email, message                                          |
| `whatsapp_click`            | Contact page, Footer, Homepage, or Floating WhatsApp button (once `whatsappNumber` configured) | `source_section`                                               | Phone numbers or message body                                        |
| `other_services_expand`     | Expanding an item inside `<OtherOfferingsAccordion />` (`/#other-services`)                    | `pillar_group` (`holistic_wellness` or `spiritual_divination`) | Specific user health notes                                           |
| `enquiry_form_submitted`    | Confirmed HTTP 200 success response from Web3Forms only                                        | `submission_type: 'general_enquiry'`                           | Visitor name, email, phone, message text, or health/service category |

### How to Verify in GA4 DebugView

1. On production `https://www.diyaarora.com` (with `NEXT_PUBLIC_COMING_SOON=false` when launched), accept analytics consent in the consent bar.
2. Enable **Google Analytics Debugger** Chrome extension or append `?_ga_debug=1` during an authorized test session.
3. Open **GA4 -> Admin -> DebugView**.
4. Click navigation links (`Mental Well-being`, `Tarot Reading`, `Contact`), expand an item in **Other Services**, click **Send Tarot Availability Enquiry**, and verify events arrive under `www.diyaarora.com` with only `source_section` / `pillar_group` / `submission_type` parameters and **zero PII or form fields**.
5. Do **not** test live Web3Forms submissions with fake personal data during automated checks.

---

## 6. Information Requiring Diya Arora's Sign-Off Before Public Launch

1. **Verified Contact Details (`src/config/site.ts`):** Professional email address, verified business phone number, WhatsApp Business number, confirmed office address + Google Maps embed URL (once location privacy is approved), working hours, and online/in-person availability summary.
2. **Educational Details:** Exact Master's degree program title (e.g., MA / MSc Psychology), Bachelor's college name and graduation year.
3. **Tarot Card Reading Details:** Years of tarot experience or verified training, specific confirmed reading types (`Love & Relationships`, `Career`, `Personal Growth`, `General`), session durations, exact fees, and confirmed Online vs. Amritsar availability.
4. **Life Guidance & Complementary Offerings:** Akashic Records Reading is confirmed for spiritual reflection enquiries; confirm whether `Emotional well-being enquiry`, `Life Counselling`, `Relationship Coaching`, `Pranic Healing`, `Vastu`, `Crystal Guidance`, `Astrology`, `Numerology`, `Palm Reading`, and `Face Reading` plus confirmed online Akashic Records timing/formats should also be activated at launch.
5. **Qualification Boundaries:** Confirmation that no clinical therapy, child assessment, or psychiatric diagnostic service is advertised until formal postgraduate qualification, registration, and supervision eligibility are complete.
6. **Clinical Review (Optional for Indexing Expansion):** Qualified practitioner review sign-off for YMYL mental well-being educational copy before targeting competitive mental-health search queries.

---

## 7. Phase 2 Expansion Criteria

Future dedicated URLs (such as `/services`, `/resources`, `/about`, or individual reading/topic guides) should only be published once:

1. Search Console & GA4 show baseline indexing and search performance across the four Phase 1 core pages (`/`, `/mental-wellbeing`, `/tarot-card-reading`, `/contact`).
2. Diya Arora confirms exact scope, credentials, and original content (600–1,000+ unique helpful words) for any newly created page.
3. Clinical psychology pages only open after formal eligibility and supervision verification.
