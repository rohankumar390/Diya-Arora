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
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`   | Public (Optional / Reserved)  | Reserved for future Cloudflare Turnstile integration when enabled                                                                                          |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`    | Production (`G-E5WTC2DSE7`)   | Optional GA4 Measurement ID. Active only in production on `www.diyaarora.com` after explicit user consent. Disabled on localhost, dev, and preview builds. |

The application builds, renders, and serves all routes cleanly even when `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is omitted.

---

## 4. Preview Deployment Behaviour

- `src/lib/seo.ts` and `src/app/robots.ts` explicitly check `process.env.VERCEL_ENV !== 'preview'` in addition to `NEXT_PUBLIC_ALLOW_INDEXING === 'true'`.
- Preview deployments on `*.vercel.app` automatically serve `noindex, nofollow` and `Disallow: /` in `robots.txt` so staging URLs are never indexed by search engines.

---

## 5. Activating General Enquiry Email Delivery

1. Generate an access key at [web3forms.com](https://web3forms.com) for Diya's verified email address (disable third-party CAPTCHA requirement in Web3Forms while running lightweight honeypot/rate-limit safeguards, or configure Cloudflare Turnstile later).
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
3. **Privacy-Safe Event Verification (DebugView):** `src/lib/analytics.ts` emits only sanitized conversion/navigation events (`navigate_mental_wellbeing`, `navigate_tarot_reading`, `tarot_enquiry_click`, `contact_cta_click`, `whatsapp_click`, `other_services_expand`, `enquiry_form_submitted`) with only non-PII parameters (`source_section`, `pillar_group`, `submission_type`). Verify in **GA4 Admin -> DebugView** on `https://www.diyaarora.com` after accepting analytics consent; confirm zero visitor emails, names, phones, messages, or specific health categories appear.

---

## 8. IndexNow Integration & Bing Webmaster Tools

### Architecture

- **Verification key file:** `public/191a074878eb4976950b2bf5b7e92439.txt` is served statically at `https://www.diyaarora.com/191a074878eb4976950b2bf5b7e92439.txt` and explicitly allowlisted in `src/proxy.ts` during Coming Soon mode.
- **Core submission logic & server wrapper:** `src/lib/indexnow-core.mjs` and `src/lib/indexnow.ts` validate canonical `https://www.diyaarora.com` URLs, enforce Coming Soon / `NEXT_PUBLIC_ALLOW_INDEXING` guards, verify live production key and homepage indexability before transmitting, reject `localhost` / preview / API / private-photo URLs, and post JSON batches (`<= 10,000` URLs) to `https://api.indexnow.org/indexnow`.
- **No public trigger endpoint:** No unauthenticated `/api/indexnow` route exists, preventing external abuse or repeated forced submissions.

### Manual Submission Commands

```bash
# Dry run (validates URLs and prints payload without calling IndexNow)
npm run indexnow:submit -- --dry-run

# Submit active production URLs (in Coming Soon mode, submits https://www.diyaarora.com only)
npm run indexnow:submit

# Submit specific URLs or all URLs from live https://www.diyaarora.com/sitemap.xml
npm run indexnow:submit -- --url https://www.diyaarora.com
npm run indexnow:submit -- --from-sitemap

# Submit intentionally removed public URLs after launching and later retiring a page
npm run indexnow:submit -- --mode full --allow-deleted --url https://www.diyaarora.com/retired-page
```

### Automatic Post-Deployment Workflow

- Configured in `.github/workflows/indexnow.yml` (`IndexNow Post-Deploy Submission`).
- Triggers on `deployment_status` **only when `state == 'success'` and `environment == 'Production'`**, plus manual `workflow_dispatch` (which defaults to `dry_run: true`).
- Verifies `https://www.diyaarora.com/191a074878eb4976950b2bf5b7e92439.txt`, live homepage indexability, and `https://www.diyaarora.com/sitemap.xml`, then inspects changed files on the deployed commit (`--from-git-diff`) and **skips submission when only documentation, tests, scripts, or unpublished pages changed**.
- **Prerequisite:** Ensure GitHub Actions is enabled on the repository and Vercel's GitHub integration emits `deployment_status` events for Production deployments. No extra secret is required because IndexNow uses the public host-verified key file (`INDEXNOW_API_KEY` may optionally override the default key). Note: if you toggle `NEXT_PUBLIC_COMING_SOON=false` in Vercel without a code commit, trigger `workflow_dispatch` with `dry_run=false` (or run `npm run indexnow:submit -- --from-sitemap`) once the new deployment is live.

### Production Verification Steps

1. Confirm `https://www.diyaarora.com/191a074878eb4976950b2bf5b7e92439.txt` returns HTTP `200` with exact body `191a074878eb4976950b2bf5b7e92439`.
2. Confirm `https://www.diyaarora.com/sitemap.xml` lists only active canonical URLs (`https://www.diyaarora.com` while Coming Soon is active).
3. Run `npm run indexnow:submit -- --dry-run`, then `npm run indexnow:submit` once the key file is live on production, and confirm HTTP `200` or `202`.

### HTTP Response Handling

- **200 OK / 202 Accepted:** URLs accepted (`202` means key verification is queued by IndexNow).
- **400 Bad Request:** Malformed JSON payload or invalid request parameters.
- **403 Forbidden:** Key invalid or key file not reachable/matching at `https://www.diyaarora.com/191a074878eb4976950b2bf5b7e92439.txt`.
- **422 Unprocessable Entity:** Submitted URL host does not match `www.diyaarora.com` or `keyLocation` host mismatch.
- **429 Too Many Requests / 5xx:** Rate limited or temporary server error — safe to retry later without duplicating unchanged submissions.

### Bing Webmaster Tools Verification

1. Sign in to [Bing Webmaster Tools](https://www.bing.com/webmasters) and add `https://www.diyaarora.com`.
2. Import from verified **Google Search Console** (fastest) or verify ownership via DNS/CNAME/XML file.
3. Submit `https://www.diyaarora.com/sitemap.xml` under **Sitemaps** and monitor the **IndexNow** report tab after submissions to confirm received URLs.
