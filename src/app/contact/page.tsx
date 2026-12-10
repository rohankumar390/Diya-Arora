import { Clock, Globe, Mail, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '@/config/site';
import {
  getEnquiryIntegrationStatus,
  getHCaptchaSiteKey,
  getWeb3FormsAccessKey,
} from '@/lib/env';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { HeroSettle } from '@/components/ui/MotionPrimitives';
import { formatLocation } from '@/lib/utils';

export const metadata = createPageMetadata({
  title: 'Get in Touch — Diya Arora',
  description:
    'Send a general enquiry or connect with Diya Arora regarding psychology education, workshops, or academic collaborations.',
  path: '/contact',
  absoluteTitle: true,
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <section className="mx-auto max-w-6xl px-5 pt-12 pb-20 sm:px-8 sm:pt-16 sm:pb-24">
        <HeroSettle className="max-w-2xl">
          <p className="eyebrow-label text-[var(--accent-text)]">
            Contact &amp; General Enquiries
          </p>
          <h1 className="text-hero-display mt-4 text-[var(--text-primary)]">
            Let&apos;s start a{' '}
            <span className="font-accent-serif font-normal text-[var(--accent-text)] italic">
              conversation.
            </span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            For general enquiries, educational collaborations, student
            workshops, or professional connections.
          </p>
        </HeroSettle>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left info column */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-secondary)] p-6 sm:p-7">
              <h2 className="eyebrow-label text-[var(--text-secondary)]">
                Details
              </h2>

              <ul className="mt-5 space-y-5 text-sm text-[var(--text-secondary)]">
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">
                      Based In
                    </p>
                    <p>{locationText}</p>
                    {siteConfig.contact.publicAddress && (
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        {siteConfig.contact.publicAddress}
                      </p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Globe
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">
                      Languages
                    </p>
                    <p>{siteConfig.languages.join(', ')}</p>
                  </div>
                </li>

                {siteConfig.contact.email && (
                  <li className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">
                        Email
                      </p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--text-primary)]"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </li>
                )}

                {whatsappUrl && (
                  <li className="flex items-start gap-3">
                    <MessageCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">
                        WhatsApp
                      </p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--text-primary)]"
                      >
                        Message for general enquiry
                      </a>
                    </div>
                  </li>
                )}

                {siteConfig.contact.enquiryTimings && (
                  <li className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">
                        General Enquiry Timings
                      </p>
                      <p>{siteConfig.contact.enquiryTimings}</p>
                    </div>
                  </li>
                )}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-xs leading-relaxed text-[var(--text-secondary)] sm:p-7 sm:text-sm">
              <h2 className="eyebrow-label text-[var(--text-secondary)]">
                Scope &amp; Boundaries
              </h2>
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

          {/* Right form column */}
          <div className="lg:col-span-8">
            <EnquiryForm
              isFormAvailable={enquiryStatus.isReady}
              web3FormsAccessKey={web3FormsAccessKey}
              hCaptchaSiteKey={hCaptchaSiteKey}
            />
          </div>
        </div>
      </section>
    </>
  );
}
