# Implementation Report — Diya Arora (`diyaarora.com`)

## 1. Project Overview

A production-ready personal psychology and mental wellness website for **Diya Arora**, positioned accurately as a **Psychology Graduate & Postgraduate Psychology Student** in Amritsar, Punjab, India. The application uses a bespoke editorial design system, strict TypeScript configuration, centralized content management (`src/config/site.ts`), ethical/clinical feature gating, light and dark modes, technical SEO metadata, security headers, and Playwright end-to-end verification.

---

## 2. Technology Stack & Versions

From `package.json`:

- **Framework:** `next` `16.4.6` (App Router, Turbopack, Cache Components, Partial Prefetching)
- **UI Runtime:** `react` `19.3.0`, `react-dom` `19.3.0`
- **Language:** `typescript` `^5` (strict mode enabled)
- **Styling:** `tailwindcss` `4.3.3`, `@tailwindcss/turbopack` `4.3.3`
- **Animations:** `motion` `^14.14.0`
- **Icons:** `lucide-react` `^1.82.0`
- **Theming:** `next-themes` `^0.4.6`
- **Forms & Validation:** `react-hook-form` `^7.92.0`, `@hookform/resolvers` `^7.0.9`, `zod` `^4.6.7`
- **Email Delivery (optional):** `resend` `^6.41.0`
- **Linting, Formatting & QA:** `eslint` `^9`, `eslint-config-next` `16.4.6`, `prettier` `^3.10.1`, `prettier-plugin-tailwindcss` `^0.8.1`, `@playwright/test` `^1.65.1`

---

## 3. Completed Features

- **Centralized Typed Content & Feature Flags (`src/config/site.ts`, `src/types/site.ts`):**
  - All confirmed and pending personal details, education, training, areas of interest, target audiences, languages, FAQs, contact info, social profiles, eligibility status, and feature flags managed in one place.
  - Missing fields use `null` or `[]` and are conditionally omitted from public pages.
  - Developer-only readiness checker (`scripts/content-readiness.mjs`, `src/lib/content-readiness.ts`) via `npm run readiness`.
- **Editorial Design System & Dark Mode:**
  - Light mode (`#F8F5EF` background, `#35463C` primary forest green, `#A8B5A2` sage, `#D6B89C` warm sand, `#FFFFFF` surfaces) and dark mode (`#17221E` background, `#223229` secondary surfaces, `#F8F5EF` text, `#B9C8BB` secondary text, `#B6C9B2` accent).
  - Self-hosted `Playfair Display` and `Manrope` fonts via `next/font/google`.
  - Custom botanical SVG portrait placeholder (`PortraitFrame`) replaceable via `siteConfig.profilePhoto.src`.
  - Hydration-safe theme toggle with system preference detection (`next-themes`) and reduced-motion support (`MotionConfig reducedMotion="user"` + CSS `@media (prefers-reduced-motion: reduce)`).
- **Responsive Navigation & Footer:**
  - Sticky translucent header with `DA` monogram crest, active route indicators, theme toggle, General Enquiry CTA, and accessible mobile menu drawer (Escape-key dismissal).
- **Safe Contact & WhatsApp Integrations:**
  - `EnquiryForm` with React Hook Form + Zod validation, honeypot field, optional Cloudflare Turnstile widget, non-clinical/non-emergency boundary notice, and `/api/enquiry` POST handler using Resend.
  - Actual submissions are disabled (`HTTP 503 ENQUIRY_NOT_CONFIGURED`) with a clear status notice when `enquiryFormDelivery` or Resend/Turnstile credentials are not configured—no simulated email delivery.
  - Floating WhatsApp button (`WhatsAppButton`) hides completely when `contact.whatsappNumber` is missing or invalid.

---

## 4. All Implemented Routes

- `/` — Homepage (Hero, Personal Introduction, Education & Practical Training, Mental Wellness Interests, Who It's For, Languages, FAQ, Contact CTA)
- `/about` — Personal brand narrative, education, practical training, guiding values, interests, and languages
- `/contact` — General enquiry form, confirmed location (`Amritsar, Punjab, India`), and ethical scope notice
- `/privacy-policy` — Draft privacy policy marked for owner review prior to launch
- `/disclaimer` — Draft ethical and professional limitations notice marked for owner review prior to launch
- `/api/enquiry` — Dynamic `POST` Route Handler for general enquiry validation and email dispatch
- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/icon`, `/apple-icon`, `/opengraph-image`, and custom `not-found.tsx` (404)

---

## 5. Final Folder Structure

```text
.
├── .env.example
├── .gitignore
├── .prettierignore
├── .prettierrc
├── CONTENT_GUIDE.md
├── DEPLOYMENT_GUIDE.md
├── IMPLEMENTATION_REPORT.md
├── README.md
├── SEO_STRATEGY.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── public/
├── qa-artifacts/
├── scripts/
│   └── content-readiness.mjs
├── src/
│   ├── app/
│   │   ├── about/page.tsx
│   │   ├── api/enquiry/route.ts
│   │   ├── apple-icon.tsx
│   │   ├── contact/page.tsx
│   │   ├── disclaimer/page.tsx
│   │   ├── globals.css
│   │   ├── icon.tsx
│   │   ├── layout.tsx
│   │   ├── manifest.ts
│   │   ├── not-found.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── page.tsx
│   │   ├── privacy-policy/page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── forms/EnquiryForm.tsx
│   │   ├── layout/SiteFooter.tsx
│   │   ├── layout/SiteHeader.tsx
│   │   ├── providers/ThemeProvider.tsx
│   │   ├── sections/FaqAccordion.tsx
│   │   ├── ui/MotionPrimitives.tsx
│   │   ├── ui/PortraitFrame.tsx
│   │   ├── ui/ThemeToggle.tsx
│   │   └── ui/WhatsAppButton.tsx
│   ├── config/site.ts
│   ├── lib/
│   │   ├── content-readiness.ts
│   │   ├── email.ts
│   │   ├── env.ts
│   │   ├── security.ts
│   │   ├── seo.ts
│   │   └── utils.ts
│   │   └── validation.ts
│   └── types/site.ts
└── tests/
    └── site.spec.ts
```

---

## 6. Design Decisions

- Chose a calm editorial magazine layout with hairline borders, numbered section headers (`01`–`06`), asymmetric 12-column splits, and generous whitespace rather than generic rounded card grids.
- Replaced unverified portrait photography with a custom theme-aware architectural botanical SVG frame (`PortraitFrame`) containing zero proxy human faces.
- Kept all five content pages statically prerendered under Next.js 16 Cache Components while handling `/api/enquiry` dynamically, optimizing TTFB and LCP.

---

## 7. SEO Implementation

- Unique page metadata, canonical URLs, Open Graph, and Twitter/X cards generated via `createPageMetadata` in `src/lib/seo.ts`.
- Verified `Person`, `WebSite`, and `BreadcrumbList` JSON-LD scripts (escaped with `.replace(/</g, '\\u003c')`), excluding medical/clinical schemas and unverified social links.
- `noindex, nofollow` and `Disallow: /` in `robots.txt` are active by default until `NEXT_PUBLIC_ALLOW_INDEXING=true` is enabled on production after owner review.
- Keyword mapping and reserved clinical terms documented in `SEO_STRATEGY.md`.

---

## 8. Accessibility Implementation

- WCAG 2.2 AA targeted practices: skip-to-content link (`#main-content`), semantic landmarks (`header`, `nav`, `main`, `footer`), single `<h1>` per page, logical heading order, accessible accordion (`aria-expanded`, `aria-controls`, `role="region"`), visible `:focus-visible` outlines, accessible form labels/error alerts (`aria-invalid`, `aria-describedby`, `role="alert"`), and `prefers-reduced-motion` support.
- Tested across both light and dark modes (`100` Accessibility score in Lighthouse on both desktop and mobile).

---

## 9. Security Implementation

- HTTP security headers configured in `next.config.ts`: `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Strict-Transport-Security`, and `poweredByHeader: false`.
- Server-side Zod validation, input length caps, HTML escaping for outgoing email templates (`escapeHtml`), honeypot field (`website`), and optional Cloudflare Turnstile verification.
- Safe external links (`rel="noopener noreferrer"`), zero secrets in client bundles, and zero tracking scripts.
- `npm audit --omit=dev` reported `0 vulnerabilities`.

---

## 10. Actual Lint Results

- Command: `npm run lint` (`eslint`)
- Result: Passed with **0 errors and 0 warnings**.
- Prettier formatting check (`npm run format:check`): Passed (`All matched files use Prettier code style!`).

---

## 11. Actual TypeScript Results

- Command: `npm run typecheck` (`tsc --noEmit`)
- Result: Passed with **0 errors** under `"strict": true`.

---

## 12. Actual Production Build Results

- Command: `npm run build` (`next build`)
- Result: Exited with code `0`. Compiled successfully in `1885ms`, TypeScript finished in `4.7s`, generated all `15/15` static pages/metadata routes (`/` `/about`, `/contact`, `/privacy-policy`, `/disclaimer`, `/_not-found`, `/icon`, `/apple-icon`, `/opengraph-image`, `/manifest.webmanifest`, `/robots.txt`, `/sitemap.xml`) and dynamic route `/api/enquiry`.

---

## 13. Actual Playwright Results

- Command: `npm run test:e2e` (`playwright test` on `http://127.0.0.1:3100` serving the production build)
- Result: **22 passed (31.9s)**, 0 failed, 0 skipped.
- Verified:
  - HTTP `200`, exact titles, single `<h1>`, canonical/OG tags, zero console/page errors on `/`, `/about`, `/contact`, `/privacy-policy`, `/disclaimer`
  - Custom `404` page on unknown route
  - `/sitemap.xml`, `/robots.txt`, `/icon`, `/apple-icon`, `/opengraph-image`, `/manifest.webmanifest`
  - Valid `Person` and `WebSite` JSON-LD without medical schema
  - Zero horizontal overflow at all 8 tested viewports (`320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1440px`, `1920px`)
  - Mobile drawer toggle & Escape key dismissal
  - Dark mode toggle & reload persistence
  - WhatsApp link hidden when number is unconfigured
  - Contact form client-side validation & `HTTP 503 ENQUIRY_NOT_CONFIGURED` API safeguard
  - Keyboard skip-to-content focus check

---

## 14. Lighthouse Results (Local Production Build)

Measured via `npx lighthouse` against `http://127.0.0.1:3100` (`next start`):

- **Desktop:** Performance **100** | Accessibility **100** | Best Practices **100** | SEO **66** (LCP `0.3 s`, CLS `0`)
- **Mobile:** Performance **99** | Accessibility **100** | Best Practices **100** | SEO **66** (LCP `0.9 s`, CLS `0`)

Note: The `66` SEO score is caused solely by the `is-crawlable` audit (`Page is blocked from indexing`), which is intentionally active (`NEXT_PUBLIC_ALLOW_INDEXING=false` / `Disallow: /`) until Diya approves content and enables production indexing.

---

## 15. Screenshot Locations

Captured via Playwright in `qa-artifacts/`:

- `qa-artifacts/desktop-home-light.png`
- `qa-artifacts/desktop-home-dark.png`
- `qa-artifacts/mobile-home-light.png`
- `qa-artifacts/mobile-home-dark.png`
- `qa-artifacts/about-page.png`
- `qa-artifacts/contact-page.png`

---

## 16. Remaining Personal Information Required from Diya

From `npm run readiness`:

1. Professional portrait photograph (`profilePhoto.src`)
2. Exact Master's degree title at GNDU (`education[pg-gndu].degreeTitle`)
3. Bachelor's institution name and graduation year (`education[ug-ba-psych].institution`, `yearLabel`)
4. Bhatia Hospital practical training duration, dates, and confirmed description (`practicalTraining[bhatia-hospital]`)
5. Verified public email address (`contact.email`)
6. Verified business WhatsApp number (`contact.whatsappNumber`)
7. Confirmed general enquiry timings (`contact.enquiryTimings`)
8. Verified Instagram / social links if applicable (`socials`)
9. Certificates or achievements, if any (`certificates`, `achievements`)
10. Owner review and approval of `/privacy-policy` and `/disclaimer`

---

## 17. Environment Variables Still Required

- `NEXT_PUBLIC_SITE_URL` (`https://diyaarora.com`)
- `NEXT_PUBLIC_ALLOW_INDEXING` (`true` only on approved production launch)
- `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL`, `ENQUIRY_TO_EMAIL` (to activate contact email delivery)
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` (to activate Cloudflare Turnstile anti-spam)

---

## 18. Professional Eligibility Restrictions

- Diya Arora is presented strictly as a **Psychology Graduate & Postgraduate Psychology Student**.
- No clinical psychologist, licensed psychologist, therapist, psychotherapist, doctor, diagnosis, treatment, booking, payment, or patient intake claims or features are enabled.
- `areClinicalFeaturesPermitted()` in `src/config/site.ts` requires both `features.clinicalServices` and verified `eligibility` confirmations (`independentPracticeConfirmed`, `registrationConfirmed`, `supervisionConfirmed`).
- No restaurant or unverified physical venue is mentioned or advertised as a consultation location.

---

## 19. Known Limitations & Unresolved Issues

- General enquiry email submission is intentionally disabled (`503`) until Resend and Cloudflare Turnstile credentials are added and `features.enquiryFormDelivery` is set to `true`.
- Search engine indexing is intentionally disabled (`noindex`) until content readiness and legal disclaimers are reviewed by the owner.
- Notice Next.js logs a benign workspace warning if a parent directory (`D:\Personal`) contains an unrelated `package-lock.json`; setting `turbopack.root` / `outputFileTracingRoot` in `next.config.ts` is optional if deploying from a standalone repo root.

---

## 20. Exact Commands to Run Locally

```bash
npm install
npm run dev
```

To verify build and tests locally:

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
npm run readiness
npm run test:e2e
```

---

## 21. Vercel Deployment Readiness

- Ready for Vercel serverless deployment (zero local runtime file writes, zero database dependency, preview `noindex` protection built in).
- Commercial hosting terms should be reviewed before any future commercial/clinical service launch (Vercel Hobby is for eligible personal non-commercial use only).

---

## 22. Recommended Next Steps

1. Collect the remaining confirmed details and portrait photograph from Diya Arora and update `src/config/site.ts` per `CONTENT_GUIDE.md`.
2. Have Diya review `/privacy-policy` and `/disclaimer` and remove the draft review notices once approved.
3. Configure Resend and Cloudflare Turnstile environment variables in Vercel and enable `features.enquiryFormDelivery`.
4. Connect `diyaarora.com` in Vercel, set `NEXT_PUBLIC_ALLOW_INDEXING=true` in Production, and verify `/sitemap.xml` and `/robots.txt` in Google Search Console.
