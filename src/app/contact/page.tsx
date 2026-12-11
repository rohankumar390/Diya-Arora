import { Clock, Globe, Mail, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '@/config/site';
import {
  getEnquiryIntegrationStatus,
  getHCaptchaSiteKey,
  getWeb3FormsAccessKey,
} from '@/lib/env';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { EditorialRevealSetup } from '@/components/ui/Reveal';
import { formatLocation } from '@/lib/utils';

export const metadata = createPageMetadata({
  title: 'Get in Touch — Diya Arora',
  description:
    'Send a general enquiry or connect with Diya Arora regarding psychology education, workshops, or academic collaborations.',
  path: '/contact',
  absoluteTitle: true,
  allowIndexingOverride: false,
});

export default function ContactPage() {
  const enquiryStatus = getEnquiryIntegrationStatus();
  const web3FormsAccessKey = getWeb3FormsAccessKey();
  const hCaptchaSiteKey = getHCaptchaSiteKey();
  const whatsappUrl = buildWhatsAppUrl();
  const locationText = formatLocation(
    siteConfig.contact.city,
    siteConfig.contact.state,
    siteConfig.contact.country
  );
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ]);

  return (
    <>
      <EditorialRevealSetup />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <section className="pt-[clamp(2rem,5vw,4rem)] pb-[clamp(4rem,8vw,7rem)]">
        <div className="mx-auto w-[min(1240px,100%-2.5rem)]">
          <div className="max-w-2xl" data-reveal="">
            <p className="editorial-label">Contact &amp; General Enquiries</p>
            <h1 className="mt-4 text-[clamp(2.8rem,6.8vw,5.4rem)]">
              Let&apos;s start a <em className="editorial-em">conversation.</em>
            </h1>
            <p className="mt-5 max-w-[48ch] text-[1.08rem] text-[var(--mute)]">
              For general enquiries, educational collaborations, student
              workshops, or professional connections.
            </p>
          </div>

          <div className="mt-12 grid gap-[clamp(2rem,6vw,5rem)] lg:grid-cols-[0.8fr_1.2fr]">
            <aside className="space-y-8" data-reveal="">
              <div className="border-t border-[var(--line)] pt-6">
                <h2 className="editorial-label">Details</h2>

                <ul className="mt-5 space-y-5 text-[0.95rem] text-[var(--mute)]">
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--em)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[var(--ink)]">Based In</p>
                      <p>{locationText}</p>
                      {siteConfig.contact.publicAddress && (
                        <p className="mt-1 text-xs text-[var(--mute)]">
                          {siteConfig.contact.publicAddress}
                        </p>
                      )}
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Globe
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--em)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[var(--ink)]">Languages</p>
                      <p>{siteConfig.languages.join(', ')}</p>
                    </div>
                  </li>

                  {siteConfig.contact.email && (
                    <li className="flex items-start gap-3">
                      <Mail
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--em)]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium text-[var(--ink)]">Email</p>
                        <a
                          href={`mailto:${siteConfig.contact.email}`}
                          className="underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--ink)]"
                        >
                          {siteConfig.contact.email}
                        </a>
                      </div>
                    </li>
                  )}

                  {whatsappUrl && (
                    <li className="flex items-start gap-3">
                      <MessageCircle
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--em)]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium text-[var(--ink)]">
                          WhatsApp
                        </p>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--ink)]"
                        >
                          Message for general enquiry
                        </a>
                      </div>
                    </li>
                  )}

                  {siteConfig.contact.enquiryTimings && (
                    <li className="flex items-start gap-3">
                      <Clock
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--em)]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium text-[var(--ink)]">
                          General Enquiry Timings
                        </p>
                        <p>{siteConfig.contact.enquiryTimings}</p>
                      </div>
                    </li>
                  )}
                </ul>
              </div>

              <div className="border-t border-[var(--line)] bg-[var(--bg2)] p-6 text-[0.88rem] leading-relaxed text-[var(--mute)]">
                <h2 className="editorial-label">Scope &amp; Boundaries</h2>
                <p className="mt-3">
                  Diya Arora is currently a postgraduate psychology student.
                  Clinical consultations, psychological diagnoses, therapy, and
                  emergency mental health support are not provided via this
                  website.
                </p>
                <p className="mt-3">
                  If you or someone you know is experiencing an urgent mental
                  health crisis, please contact local emergency services or a
                  qualified healthcare facility immediately.
                </p>
              </div>
            </aside>

            <div className="min-w-0" data-reveal="">
              <EnquiryForm
                isFormAvailable={enquiryStatus.isReady}
                web3FormsAccessKey={web3FormsAccessKey}
                hCaptchaSiteKey={hCaptchaSiteKey}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
