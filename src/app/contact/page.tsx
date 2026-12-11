import {
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '@/config/site';
import {
  getEnquiryIntegrationStatus,
  getHCaptchaSiteKey,
  getWeb3FormsAccessKey,
} from '@/lib/env';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { EditorialRevealSetup } from '@/components/ui/Reveal';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { formatLocation } from '@/lib/utils';

export const metadata = createPageMetadata({
  title: 'Contact Diya Arora — General Enquiries & Reflective Guidance',
  description:
    'Send a general enquiry or connect with Diya Arora regarding tarot card reading availability, emotional well-being education, life and relationship guidance, or holistic traditions.',
  path: '/contact',
  absoluteTitle: true,
  allowIndexingOverride: true,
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

      {/* Welcoming Contact Hero */}
      <section className="pt-[clamp(2.5rem,6vw,4.8rem)] pb-12">
        <div className="mx-auto w-[min(1240px,100%-2.5rem)]">
          <div className="max-w-3xl">
            <p className="editorial-label">Contact &amp; Enquiries</p>
            <h1 className="mt-4 text-[clamp(2.6rem,6.5vw,5.2rem)] leading-[1.03]">
              Let&rsquo;s start a{' '}
              <em className="editorial-em">conversation.</em>
            </h1>
            <p className="mt-5 max-w-[54ch] text-[1.08rem] leading-[1.68] text-[var(--mute)]">
              Reach out with general questions, tarot reading availability
              enquiries, non-clinical life or relationship guidance requests,
              and educational collaborations across India and Amritsar.
            </p>
          </div>
        </div>
      </section>

      {/* Main Two-Column Editorial Contact Layout */}
      <section className="border-t border-[var(--line)] bg-[var(--bg2)] py-[clamp(3.5rem,7vw,6rem)]">
        <div className="mx-auto grid w-[min(1240px,100%-2.5rem)] gap-[clamp(2rem,6vw,5rem)] lg:grid-cols-[0.82fr_1.18fr]">
          {/* Left Column: Verified Details, Availability, WhatsApp & Emergency Boundaries */}
          <aside className="space-y-8" data-reveal="">
            <div className="border-t border-[var(--line)] pt-6">
              <h2 className="editorial-label">Contact &amp; Availability</h2>

              <ul className="mt-6 space-y-5 text-[0.95rem] text-[var(--mute)]">
                {siteConfig.contact.email && (
                  <li className="flex items-start gap-3">
                    <Mail
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--em)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[var(--ink)]">
                        Professional Email
                      </p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-[var(--ink)]"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </li>
                )}

                {siteConfig.contact.phone && (
                  <li className="flex items-start gap-3">
                    <Phone
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--em)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-[var(--ink)]">
                        Business Phone
                      </p>
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                        className="underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-[var(--ink)]"
                      >
                        {siteConfig.contact.phone}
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
                        WhatsApp Enquiry
                      </p>
                      <TrackedLink
                        href={whatsappUrl}
                        external
                        eventName="whatsapp_click"
                        eventParams={{ source_section: 'contact_page_details' }}
                        className="mt-1 inline-flex items-center gap-2 border border-[var(--ink)] px-3.5 py-2 text-[0.82rem] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                      >
                        Message on WhatsApp &rarr;
                      </TrackedLink>
                    </div>
                  </li>
                )}

                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--em)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[var(--ink)]">Location</p>
                    <p>{locationText}</p>
                    {siteConfig.contact.publicAddress && (
                      <p className="mt-1 text-[0.86rem] text-[var(--ink)]/85">
                        {siteConfig.contact.publicAddress}
                      </p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Sparkles
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--em)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[var(--ink)]">
                      Online &amp; In-Person Availability
                    </p>
                    <p>
                      {siteConfig.contact.consultationModesSummary ??
                        'Online guidance across India and private Amritsar in-person options are subject to final schedule confirmation with Diya Arora.'}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--em)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[var(--ink)]">
                      Working Hours
                    </p>
                    <p>
                      {siteConfig.contact.enquiryTimings ??
                        'Dedicated working hours will be published once confirmed. Written enquiries submitted here are reviewed directly.'}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Globe
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--em)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[var(--ink)]">
                      Languages Spoken
                    </p>
                    <p>English &middot; हिन्दी &middot; ਪੰਜਾਬੀ</p>
                  </div>
                </li>
              </ul>
            </div>

            {siteConfig.contact.publicAddress &&
              siteConfig.contact.googleMapsEmbedUrl && (
                <div className="overflow-hidden border border-[var(--line)] bg-[var(--bg)]">
                  <p className="editorial-label border-b border-[var(--line)] px-4 py-2.5 text-[0.64rem]">
                    Verified Location Map
                  </p>
                  <iframe
                    src={siteConfig.contact.googleMapsEmbedUrl}
                    title={`Map for ${siteConfig.name} — ${locationText}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-56 w-full border-0"
                  />
                </div>
              )}

            <div className="border border-[var(--line)] bg-[var(--bg)] p-6 text-[0.88rem] leading-relaxed text-[var(--mute)]">
              <h2 className="editorial-label text-[var(--em)]">
                Important Non-Emergency &amp; Scope Notice
              </h2>
              <p className="mt-3">
                This enquiry form is not intended for medical or mental health
                emergencies. Please do not share clinical diagnoses, medical
                histories, prescriptions, or sensitive personal details about
                children.
              </p>
              <p className="mt-3">
                Diya Arora is currently pursuing postgraduate psychology studies
                and does not offer clinical psychotherapy or diagnosis on this
                website. For urgent support in India, please call{' '}
                <strong className="font-semibold text-[var(--ink)]">
                  Tele-MANAS 14416
                </strong>
                ,{' '}
                <strong className="font-semibold text-[var(--ink)]">
                  KIRAN 1800-599-0019
                </strong>
                , or emergency number{' '}
                <strong className="font-semibold text-[var(--ink)]">112</strong>
                .
              </p>
            </div>
          </aside>

          {/* Right Column: Accessible Enquiry Form */}
          <div
            className="min-w-0 border border-[var(--line)] bg-[var(--bg)] p-5 sm:p-8"
            data-reveal=""
          >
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
