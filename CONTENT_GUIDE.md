# Content Management Guide (`src/config/site.ts`)

All personal, academic, contact, and feature configuration for **diyaarora.com** lives in one central typed file:

- `src/config/site.ts` (type definitions in `src/types/site.ts`)

Missing fields are intentionally stored as `null` or `[]`. Public components check for `null` / empty arrays and hide unconfirmed fields cleanly without displaying placeholders or "coming soon" clutter.

---

## 1. Check What Is Currently Pending

Run the developer-only content readiness report at any time:

```bash
npm run readiness
```

This prints `[READY]` or `[PENDING]` for every optional/unconfirmed item in `src/config/site.ts` and `.env`.

---

## 2. How to Update Each Section

### A. Profile Photograph (`profilePhoto`)

1. Place a high-resolution, natural portrait (recommended portrait aspect ratio `4:5`, e.g. `800×1000` or `1200×1500`, `.jpg` or `.webp`) inside `public/images/`, such as `public/images/diya-arora.jpg`.
2. Update `profilePhoto` in `src/config/site.ts`:

```ts
profilePhoto: {
  src: '/images/diya-arora.jpg',
  alt: 'Portrait of Diya Arora, Psychology Graduate & Postgraduate Psychology Student in Amritsar',
  width: 800,
  height: 1000,
  caption: null, // Optional short caption
},
```

When `src` is `null`, the website automatically displays the bespoke botanical editorial illustration.

---

### B. Educational Qualifications (`education`)

Update the confirmed entries inside `siteConfig.education`:

- **`pg-gndu` (Postgraduate Studies at GNDU):**
  - Replace `degreeTitle: null` with the exact Master's degree title once confirmed (for example, `'M.A. Psychology'` or `'M.Sc. Psychology'`).
  - Update `yearLabel` as she progresses (e.g., `'First Year (Currently Pursuing)'` -> `'2026–2028'`).
- **`ug-ba-psych` (BA Psychology):**
  - Replace `institution: null` with the verified college/university name.
  - Replace `location: null` with the city/state.
  - Replace `yearLabel: null` with the confirmed graduation year.

---

### C. Practical Training (`practicalTraining`)

Update the `bhatia-hospital` entry once confirmed:

- `duration`: e.g. `'6 Weeks'` or `'3 Months'`
- `yearLabel`: e.g. `'2025'`
- `description`: Concise, factual summary of the training exposure without overstating clinical authority.

---

### D. Certificates & Achievements (`certificates`, `achievements`)

Currently `[]` (hidden from public pages). To add verified items:

```ts
certificates: [
  {
    id: 'cert-1',
    title: 'Workshop Certificate Title',
    issuer: 'Issuing Institution',
    year: '2026',
    credentialUrl: null,
  },
],
```

---

### E. Contact Details & WhatsApp (`contact`)

Update inside `siteConfig.contact`:

- `email`: Verified professional email address (e.g., `'hello@diyaarora.com'`).
- `phone`: Optional verified public phone number.
- `whatsappNumber`: Digits only including country code, no `+` or spaces (for example `'9198XXXXXXXX'`).
  - The floating WhatsApp button and footer/contact WhatsApp links appear **only** when `features.whatsapp` is `true` AND `whatsappNumber` passes validation (10–15 non-placeholder digits).
- `enquiryTimings`: e.g., `'Monday to Friday, 10:00 AM – 6:00 PM IST'`.
- `publicAddress`: Keep `null` unless a verified, privacy-appropriate public correspondence location is confirmed. Never add a private home or restaurant address as a consultation clinic.

---

### F. Social Media (`socials` & `features.instagram`)

1. Add verified URL in `siteConfig.socials.instagram` (or `linkedin`, `youtube`).
2. Set `siteConfig.features.instagram = true` only when the real public profile is active.

---

### G. Enquiry Form Delivery (`features.enquiryFormDelivery` + `.env`)

General enquiry delivery uses **Web3Forms** with lightweight anti-spam protections (honeypot, URL-count limit, interaction timing, and duplicate-submission rate limiting; ready for future Cloudflare Turnstile integration) and stays offline whenever `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is unset. To activate:

1. Create a free Web3Forms access key at [web3forms.com](https://web3forms.com) linked to Diya's verified email address.
2. Add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to `.env.local` (for local testing) and Vercel Environment Variables (see `.env.example` and `DEPLOYMENT_GUIDE.md`).
3. Ensure `siteConfig.features.enquiryFormDelivery` is `true` in `src/config/site.ts`.
4. Rebuild and test a submission on `/contact`.

---

### H. Future Clinical Features & Eligibility Gate (`eligibility` + `features`)

Clinical features (`clinicalServices`, `appointmentBooking`, `onlineConsultation`, `payments`, `patientDashboard`) are disabled by default.

Even if `features.clinicalServices` is set to `true`, `areClinicalFeaturesPermitted()` in `src/config/site.ts` checks:

- `eligibility.independentPracticeConfirmed === true`
- `eligibility.registrationConfirmed === true`
- `eligibility.supervisionConfirmed === true`

Never enable clinical positioning, booking, or service keywords until formal eligibility, supervision, and permitted scope of practice are verified.

---

### I. Search Indexing (`allowSearchIndexing`)

By default, `allowSearchIndexing` reads `process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true'`, keeping `noindex` active on incomplete/preview deployments. Enable `NEXT_PUBLIC_ALLOW_INDEXING=true` in production only after Diya reviews all copy, legal pages, and contact details.
