# Redesign Report — Diya Arora (`diyaarora.com` V2)

## 1. Problems Identified in the Original V1 Design

1. **Traditional / Heritage Colour Palette:** V1 relied on parchment beige (`#F8F5EF`), deep forest green (`#35463C`), sage (`#A8B5A2`), and warm sand (`#D6B89C`), giving the site a traditional wellness-brochure feel rather than a contemporary national personal brand. In dark mode, the final CTA switched to a pale sage block directly above the dark footer.
2. **Overly Classical Serif-Everywhere Typography:** Playfair Display was used across nearly every heading, FAQ button, card title, and monogram, while hero scale topped out around ~66px—lacking modern editorial contrast.
3. **Excessive Local Clinic / Geographic Repetition:** "Amritsar" appeared repeatedly across the homepage title, hero footer bar, introduction ("psychology education in Amritsar"), botanical portrait label, Open Graph image, and footer.
4. **Repetitive Section Compositions:** V1 used a traditional 3-column bordered box grid for Interests and similar 4/7 column splits across multiple sections.

---

## 2. Complete List of Visual Improvements

- Replaced the V1 palette with a warm-neutral alabaster/obsidian system accented sparingly with muted lavender (`#8172A3` light / `#B6A6DB` dark) and high-contrast pill CTAs (`#1C1C1E` light / `#F5F3EF` dark).
- Replaced Playfair Display + Manrope with **Geist Sans** (primary) and **Bodoni Moda** (selective italic accents).
- Rebuilt the hero around an expressive contemporary editorial split (`A little more understanding. A little more you.`), updated CTAs (`Discover My Journey` and `Get in Touch`), restrained personal identity bar (`Diya Arora / Psychology Graduate & Postgraduate Student`), and zero geographic mentions.
- Replaced the botanical leaf placeholder in `PortraitFrame` with a minimalist orbital geometric composition featuring subtle lavender aura and hairline arcs (`Portrait Forthcoming`).
- Redesigned the homepage into 9 distinct visual rhythms: Editorial Hero, Introduction Split, Full-Width Perspective Statement Band, Numbered Typographic Interests Index (replacing the 3-column grid), 3-Column Horizontal Academic Foundation Timeline, Audience & Languages Spread, Clean Geist FAQ Accordion, Framed Contact Invitation Card, and Airy Modern Footer.
- Redesigned `/about` into a cohesive personal narrative, removing duplicate labels (`Bhatia Hospital` practical training), and redesigned `/contact` around `"Let's start a conversation."` with refined rounded inputs, soft lavender status banners, and balanced left-column details (`Based In` + `Languages`).
- Updated `/icon`, `/apple-icon`, `/opengraph-image`, and `/manifest.webmanifest` to reflect the V2 colour palette and PAN-India brand positioning.

---

## 3. New Typography System

- **Primary Font (`Geist` via `next/font/google`, variable font):** Used across navigation, main headings, body copy, buttons, forms, FAQ items, labels, and footer.
- **Secondary Accent Font (`Bodoni_Moda` via `next/font/google`, variable font with `opsz` axis and italic style):** Used selectively for expressive italic accents in hero headlines (`understanding.`, `you.`), statement highlights (`noticing gently`), section accents (`chapters`, `thoughtful`, `grounding.`), and `/contact` (`conversation.`).
- **Fluid Scale (`src/app/globals.css`):**
  - `.text-hero-display`: `clamp(2.35rem, 5.8vw, 5.5rem)` (`~37.6px` at `320px`, `~40px+` on mobile viewports, `~88px` at `1440px+`), `line-height: 1.05`, `letter-spacing: -0.038em`.
  - `.text-section-display`: `clamp(1.85rem, 3.2vw, 2.85rem)`, `letter-spacing: -0.03em`.
  - `.text-editorial-quote`: `clamp(1.5rem, 2.8vw, 2.35rem)`, `letter-spacing: -0.025em`.

---

## 4. New Colour System

| Token                     | Light Mode            | Dark Mode                   | Role                                         |
| ------------------------- | --------------------- | --------------------------- | -------------------------------------------- |
| `--bg-primary`            | `#FAF9F6`             | `#111113`                   | Main page canvas                             |
| `--bg-secondary`          | `#F3F0EB`             | `#17171A`                   | Alternating editorial bands & footer         |
| `--bg-surface`            | `#FFFFFF`             | `#1C1C20`                   | Elevated cards, form container, inputs       |
| `--text-primary`          | `#1C1C1E`             | `#F5F3EF`                   | Headings & primary copy                      |
| `--text-secondary`        | `#65636A`             | `#B4B1BC`                   | Supporting paragraphs & labels               |
| `--accent-primary`        | `#8172A3`             | `#B6A6DB`                   | Signature lavender lines, dots & focus rings |
| `--accent-text`           | `#5F5182`             | `#C9BCE8`                   | Accessible AA-contrast accent text           |
| `--accent-soft`           | `#EEE9F5`             | `rgba(182, 166, 219, 0.14)` | Subtle status tints & orbital glow           |
| `--border-hairline`       | `#EAE5DF`             | `#333238`                   | Fine dividers & borders                      |
| `--btn-primary-bg` / `fg` | `#1C1C1E` / `#FAF9F6` | `#F5F3EF` / `#111113`       | High-contrast primary CTAs                   |

---

## 5. Updated Brand Positioning

- Repositioned from a local Amritsar-centric personal site to a **nationally scalable personal brand** focused on psychology education, mental wellness awareness, emotional awareness, and personal growth.
- Preserved accurate student and academic credentials (`Psychology Graduate & Postgraduate Student`, BA Psychology, first-year postgraduate studies at Guru Nanak Dev University, practical training at Bhatia Hospital) without claiming licensure, clinical practice, or nationwide clinical services.

---

## 6. Location-Related Content Changes

- **Removed** "Amritsar" from the homepage `<title>`, hero eyebrow, hero identity strip, hero portrait plate, homepage introduction copy, Open Graph image, and footer tagline.
- **Retained** Amritsar strictly where factually relevant:
  - Guru Nanak Dev University (GNDU), Amritsar in education and `/about` biography
  - FAQ answer ("Where is she based?")
  - `/contact` confirmed location (`Amritsar, Punjab, India`)
  - `Person.homeLocation` JSON-LD structured data
- Added an automated Playwright assertion verifying the homepage hero section does not contain "Amritsar".

---

## 7. SEO Changes

- Updated page titles and meta descriptions to brand-first messaging:
  - `/`: `Diya Arora — Psychology, Mental Wellness & Personal Growth`
  - `/about`: `About Diya Arora — My Psychology Journey`
  - `/contact`: `Get in Touch — Diya Arora`
- Updated `SEO_STRATEGY.md` with PAN-India brand keyword themes (`Diya Arora`, `Diya Arora Psychology`, `Psychology education`, `Mental wellness awareness`, `Emotional awareness`, `Personal growth`, `Understanding human behaviour`, `Student wellbeing`) and documented future regional/local SEO expansion rules without creating thin city pages or enabling clinical service keywords prematurely.
- Preserved `noindex, nofollow` default (`NEXT_PUBLIC_ALLOW_INDEXING=false`), canonical URLs, JSON-LD (`Person`, `WebSite`, `BreadcrumbList`), `/sitemap.xml`, and `/robots.txt`.

---

## 8. Animation Improvements

- Added `HeroSettle` (`y: 8 -> 0` without `opacity: 0` on initial SSR render) so essential above-the-fold content is immediately visible before JS hydration.
- Refined `EditorialReveal`, `SubtleDivider`, hover transitions on interactive index items, and button/navigation transitions while keeping `MotionConfig reducedMotion="user"` and CSS `@media (prefers-reduced-motion: reduce)` active.

---

## 9. Responsive Improvements

- Tuned `.text-hero-display` with `clamp(2.35rem, 5.8vw, 5.5rem)` after visual inspection of `mobile-home-light.png` so long italic words (`understanding.`) sit comfortably with zero cramping on `320px`–`430px` screens.
- Verified zero horizontal overflow (`scrollWidth <= clientWidth`) across `320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1440px`, and `1920px` on `/`, `/about`, and `/contact`.
- Refined mobile navigation drawer, touch target heights (`min-h-11` / `min-h-12`), and responsive grid transitions.

---

## 10. Actual Testing Results

- **Prettier (`npm run format:check`):** Passed (`All matched files use Prettier code style!`).
- **TypeScript (`npm run typecheck`):** Passed (`0` errors).
- **ESLint (`npm run lint`):** Passed (`0` errors, `0` warnings).
- **Production Build (`npm run build`):** Passed (`15/15` static routes/metadata files + `/api/enquiry` dynamic route).
- **Playwright (`npm run test:e2e`):** **22/22 passed** (`30.5s`) against production build on `http://127.0.0.1:3100` (all routes, 404, sitemap/robots/icons/manifest, JSON-LD, hero PAN-India check, all 8 responsive widths, mobile nav + Escape, dark mode toggle + persistence, WhatsApp hidden when unset, contact form validation + `503` API guard, keyboard skip link).
- **Lighthouse (local production build, `http://127.0.0.1:3100`):**
  - **Desktop:** Performance **100** | Accessibility **100** | Best Practices **100** | SEO **66** (`LCP: 0.3 s`, `CLS: 0`)
  - **Mobile:** Performance **100** | Accessibility **100** | Best Practices **100** | SEO **66** (`LCP: 0.9 s`, `CLS: 0`)
  - _Note:_ SEO `66` is solely due to `is-crawlable` reporting the intentional pre-launch `noindex` / `Disallow: /` safeguard (`NEXT_PUBLIC_ALLOW_INDEXING=false`).

---

## 11. Screenshot Locations

- **V2 Redesigned Screenshots:**
  - `qa-artifacts/desktop-home-light.png`
  - `qa-artifacts/desktop-home-dark.png`
  - `qa-artifacts/mobile-home-light.png`
  - `qa-artifacts/mobile-home-dark.png`
  - `qa-artifacts/about-page.png`
  - `qa-artifacts/contact-page.png`
- **V1 Comparison Baseline Screenshots:**
  - `qa-artifacts/v1-baseline/`

---

## 12. Remaining Limitations

- Diya's portrait photo, exact Master's degree title, BA institution & graduation year, Bhatia Hospital training details, verified email, WhatsApp number, and enquiry timings remain `null` until supplied (`npm run readiness` tracks all 11 pending items).
- Enquiry form email delivery remains intentionally disabled (`HTTP 503 ENQUIRY_NOT_CONFIGURED`) until Resend and Cloudflare Turnstile environment variables are configured and `features.enquiryFormDelivery` is enabled.
- Search indexing remains intentionally blocked (`noindex`) until owner review of copy, `/privacy-policy`, and `/disclaimer`.

---

## 13. Files Modified

- `src/config/site.ts`
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/about/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/privacy-policy/page.tsx`
- `src/app/disclaimer/page.tsx`
- `src/app/not-found.tsx`
- `src/app/icon.tsx`
- `src/app/apple-icon.tsx`
- `src/app/opengraph-image.tsx`
- `src/app/manifest.ts`
- `src/components/layout/SiteHeader.tsx`
- `src/components/layout/SiteFooter.tsx`
- `src/components/ui/PortraitFrame.tsx`
- `src/components/ui/MotionPrimitives.tsx`
- `src/components/ui/ThemeToggle.tsx`
- `src/components/ui/WhatsAppButton.tsx`
- `src/components/sections/FaqAccordion.tsx`
- `src/components/forms/EnquiryForm.tsx`
- `SEO_STRATEGY.md`
- `tests/site.spec.ts`
- `REDESIGN_REPORT.md` (created)
