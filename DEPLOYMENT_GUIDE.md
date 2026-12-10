# Deployment Guide — Vercel (`diyaarora.com`)

This project is engineered for serverless deployment on **Vercel** with zero runtime local filesystem dependencies and no database in Version 1.

---

## 1. Pre-Deployment Verification

Run locally before pushing:

```bash
npm run typecheck
npm run lint
npm run build
npm run readiness
npm run test:e2e
```

---

## 2. Hosting Plan & Commercial Use Review

- **Vercel Hobby** may be used for eligible personal, non-commercial portfolio and preview development.
- Before launching for public business or commercial services in the future, review Vercel's current terms and upgrade to **Vercel Pro** if required for commercial hosting compliance.

---

## 3. Environment Variables

Configure these in the Vercel Project Settings (**Environment Variables**). Never commit `.env.local` or secrets to Git.

| Variable                           | Scope                         | Purpose                                                                                                                                                    |
| ---------------------------------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_COMING_SOON`          | Production (`true` initially) | Enables Coming Soon mode when `true` or unset. Set to `false` to launch full website.                                                                      |
| `NEXT_PUBLIC_SITE_URL`             | Production / Preview          | Canonical base URL (`https://www.diyaarora.com`)                                                                                                           |
| `NEXT_PUBLIC_ALLOW_INDEXING`       | Production (`true`)           | Controls `<meta name="robots">` and `robots.txt` on production. Set to `false` to pause indexing. Preview deployments stay `noindex` automatically.        |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Public (Optional)             | Web3Forms access key for general enquiry delivery                                                                                                          |
| `NEXT_PUBLIC_HCAPTCHA_SITE_KEY`    | Public (Optional)             | Optional custom hCaptcha sitekey (defaults to Web3Forms free-tier sitekey)                                                                                 |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`    | Production (`G-E5WTC2DSE7`)   | Optional GA4 Measurement ID. Active only in production on `www.diyaarora.com` after explicit user consent. Disabled on localhost, dev, and preview builds. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`    | Production (`G-E5WTC2DSE7`)   | Optional GA4 Measurement ID. Active only in production on `www.diyaarora.com` after explicit user consent. Disabled on localhost, dev, and preview builds. |

The application builds, renders, and serves all routes cleanly even when `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is omitted.

---

## 4. Preview Deployment Behaviour

- `src/lib/seo.ts` and `src/app/robots.ts` explicitly check `process.env.VERCEL_ENV !== 'preview'` in addition to `NEXT_PUBLIC_ALLOW_INDEXING === 'true'`.
- Preview deployments on `*.vercel.app` automatically serve `noindex, nofollow` and `Disallow: /` in `robots.txt` so staging URLs are never indexed by search engines.

---

## 5. Activating General Enquiry Email Delivery

1. Generate an access key at [web3forms.com](https://web3forms.com) for Diya's verified email address and enable **hCaptcha** in the Web3Forms form settings.
2. Add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in Vercel Environment Variables.
3. Redeploy and submit a test enquiry on `/contact`.

---

## 6. Domain & Production Indexing Activation

1. Add `diyaarora.com` and `www.diyaarora.com` in Vercel Domains (with `www.diyaarora.com` as primary and `diyaarora.com` redirecting permanently to `www.diyaarora.com`) and configure DNS records (`A` / `CNAME`) per Vercel's instructions.
2. Confirm Diya Arora has reviewed:
   - All personal, academic, and contact information in `src/config/site.ts`
   - `/privacy-policy` and `/disclaimer` pages (remove draft review labels once approved)
3. Set `NEXT_PUBLIC_ALLOW_INDEXING=true` for the **Production** environment only and redeploy.
4. Verify `https://www.diyaarora.com/robots.txt` and `https://www.diyaarora.com/sitemap.xml` in Google Search Console.

---

## 7. Privacy-First Google Analytics 4 Setup

1. Add `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-E5WTC2DSE7` to **Production** Environment Variables in Vercel (leave unset or empty for Preview/Development; client checks also restrict loading exclusively to `www.diyaarora.com` after explicit visitor consent).
2. In the GA4 Admin console for `G-E5WTC2DSE7`:
   - Keep **Google Signals** and **Ads Personalization** disabled.
   - Under **Data Streams -> Enhanced Measurement**, disable **Form interactions** so enquiry form activity is never automatically captured (page-view measurement remains enabled for general navigation without duplicate hits).
   - Ensure no Google Ads linking or remarketing audiences are configured.
