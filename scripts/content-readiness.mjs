import fs from 'node:fs';
import path from 'node:path';

const siteConfigPath = path.join(process.cwd(), 'src', 'config', 'site.ts');
const source = fs.readFileSync(siteConfigPath, 'utf8');

const checks = [
  {
    key: 'profilePhoto.src',
    ok: !/src:\s*null/.test(source),
    detail: 'Professional portrait path (e.g. /images/diya-arora.jpg)',
  },
  {
    key: 'education[pg-gndu].degreeTitle',
    ok: !/id:\s*'pg-gndu'[\s\S]*?degreeTitle:\s*null/.test(source),
    detail: "Exact Master's degree title at GNDU",
  },
  {
    key: 'education[ug-ba-psych].institution',
    ok: !/id:\s*'ug-ba-psych'[\s\S]*?institution:\s*null/.test(source),
    detail: "Bachelor's institution name",
  },
  {
    key: 'education[ug-ba-psych].yearLabel',
    ok: !/id:\s*'ug-ba-psych'[\s\S]*?yearLabel:\s*null/.test(source),
    detail: "Bachelor's graduation year",
  },
  {
    key: 'practicalTraining[bhatia-hospital].description',
    ok: !/id:\s*'bhatia-hospital'[\s\S]*?description:\s*null/.test(source),
    detail: 'Bhatia Hospital duration, dates, and scope',
  },
  {
    key: 'contact.email',
    ok: !/email:\s*null/.test(source),
    detail: 'Verified public email address',
  },
  {
    key: 'contact.whatsappNumber',
    ok: !/whatsappNumber:\s*null/.test(source),
    detail: 'Verified business WhatsApp number',
  },
  {
    key: 'contact.enquiryTimings',
    ok: !/enquiryTimings:\s*null/.test(source),
    detail: 'General enquiry timings',
  },
  {
    key: 'socials.instagram',
    ok: !/instagram:\s*null/.test(source),
    detail: 'Verified Instagram profile URL',
  },
  {
    key: 'env:NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY',
    ok: Boolean(process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY),
    detail: 'Web3Forms access key for general enquiry delivery',
  },
];

console.log(
  '\n=== Diya Arora Website — Developer Content Readiness Report ===\n'
);
for (const item of checks) {
  const badge = item.ok ? '[READY]  ' : '[PENDING]';
  console.log(`${badge} ${item.key} — ${item.detail}`);
}
const pending = checks.filter((c) => !c.ok).length;
console.log(
  `\nSummary: ${checks.length - pending}/${checks.length} ready, ${pending} pending.\n`
);
