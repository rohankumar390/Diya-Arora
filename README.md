# Diya Arora — Psychology & Mental Wellness (`diyaarora.com`)

A contemporary, editorial personal brand website for **Diya Arora**, Psychology Graduate & Postgraduate Student.

Built with Next.js App Router, React, TypeScript (strict mode), Tailwind CSS, Motion, `next-themes`, React Hook Form, Zod, Web3Forms, and Playwright.

## Ethical & Scope Positioning

- Presents Diya Arora accurately as a **Psychology Graduate & Postgraduate Psychology Student** (BA Psychology; currently pursuing first-year postgraduate psychology studies at Guru Nanak Dev University, Amritsar; practical training at Bhatia Hospital).
- Focuses strictly on psychology education, emotional awareness, mental wellness reflection, and general enquiries.
- Clinical consultation, therapy, diagnosis, appointment booking, payments, and patient intake remain **disabled by default** in `src/config/site.ts` and additionally gated behind verified eligibility flags.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Cache Components)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with warm-neutral & muted lavender tokens (`#FAF9F6` / `#F3F0EB` / `#1C1C1E` / `#8172A3` light mode; `#111113` / `#17171A` / `#F5F3EF` / `#B6A6DB` dark mode)
- **Typography:** Geist Sans & Bodoni Moda via `next/font/google`
- **Motion & Icons:** `motion`, `lucide-react`
- **Theming:** `next-themes` (light, dark, and system preference)
- **Forms & Validation:** `react-hook-form`, `@hookform/resolvers`, `zod`
- **Form Delivery & Anti-Spam:** Web3Forms (`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`) with honeypot, session rate-limit, timing, and duplicate-submission safeguards (flexible for future Cloudflare Turnstile integration)
- **QA & Formatting:** Playwright, ESLint, Prettier

## Routes

- `/` — Homepage (Hero, Personal Introduction, Education & Training, Mental Wellness Interests, Who It's For, Languages, FAQ, Contact CTA)
- `/about` — Personal biography, academic journey, practical training, values, and interests
- `/contact` — General enquiry form, confirmed location, and ethical boundaries
- `/privacy-policy` — Draft privacy notice (for owner review prior to launch)
- `/disclaimer` — Draft ethical and professional limitations notice (for owner review prior to launch)
- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/icon`, `/apple-icon`, `/opengraph-image`

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Launch Mode (`NEXT_PUBLIC_COMING_SOON`)

Coming Soon mode is **enabled by default** (`NEXT_PUBLIC_COMING_SOON=true` or unset). While enabled, only the Coming Soon landing page, DA monogram/icons, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, and `/manifest.webmanifest` are publicly accessible; sub-pages redirect to `/` and private profile photographs return `404`.

To preview or launch the **full website** locally or in production:

```bash
NEXT_PUBLIC_COMING_SOON=false
```

### Available Scripts

- `npm run dev` — Start development server
- `npm run build` — Create production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint checks
- `npm run typecheck` — Run TypeScript compiler check (`tsc --noEmit`)
- `npm run readiness` — Print developer-only content readiness report
- `npm run format:check` — Check formatting with Prettier
- `npm run test:e2e` — Run Playwright end-to-end tests against production server

## Documentation

- [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) — How to update personal details, photos, contact info, and feature flags
- [SEO_STRATEGY.md](./SEO_STRATEGY.md) — Current keyword mapping and gated future opportunities
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) — Vercel deployment, environment variables, and indexing checklist
- [IMPLEMENTATION_REPORT.md](./IMPLEMENTATION_REPORT.md) — Complete engineering, QA, and verification report
