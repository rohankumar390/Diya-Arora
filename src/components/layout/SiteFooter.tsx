import Link from 'next/link';
import { BrandMark } from '@/components/ui/BrandMark';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { buildWhatsAppUrl, siteConfig } from '@/config/site';

export function SiteFooter() {
  const whatsappUrl = buildWhatsAppUrl();
  const hasInstagram =
    siteConfig.features.instagram && Boolean(siteConfig.socials.instagram);

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg2)] pt-16 pb-8">
      <div className="mx-auto w-[min(1240px,100%-2.5rem)]">
        <div className="grid gap-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              aria-label={`${siteConfig.name} — Home`}
              className="inline-flex items-center transition-opacity duration-300 hover:opacity-80"
            >
              <BrandMark />
            </Link>
            <p className="mt-4 max-w-[36ch] text-[0.92rem] leading-relaxed text-[var(--mute)]">
              Clarity for the mind, balance for life — exploring psychology
              education, personal guidance, tarot reflection, and holistic
              wellness with ethical care.
            </p>
            {(siteConfig.contact.email || whatsappUrl || hasInstagram) && (
              <ul className="mt-4 space-y-1.5 text-sm text-[var(--mute)]">
                {siteConfig.contact.email && (
                  <li>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-[var(--em)]"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </li>
                )}
                {whatsappUrl && (
                  <li>
                    <TrackedLink
                      href={whatsappUrl}
                      external
                      eventName="whatsapp_click"
                      eventParams={{ source_section: 'footer' }}
                      className="underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-[var(--em)]"
                    >
                      WhatsApp General Enquiry
                    </TrackedLink>
                  </li>
                )}
                {hasInstagram && siteConfig.socials.instagram && (
                  <li>
                    <a
                      href={siteConfig.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-[var(--em)]"
                    >
                      Instagram
                    </a>
                  </li>
                )}
              </ul>
            )}
          </div>

          <div>
            <h2 className="editorial-label mb-3.5">Explore &amp; Guidance</h2>
            <ul className="grid gap-1.5 text-[0.93rem]">
              <li>
                <Link
                  href="/"
                  className="inline-block py-0.5 text-[var(--ink)] transition-colors hover:text-[var(--em)]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="inline-block py-0.5 text-[var(--ink)] transition-colors hover:text-[var(--em)]"
                >
                  About Diya
                </Link>
              </li>
              <li>
                <TrackedLink
                  href="/mental-wellbeing"
                  eventName="navigate_mental_wellbeing"
                  eventParams={{ source_section: 'footer' }}
                  className="inline-block py-0.5 text-[var(--ink)] transition-colors hover:text-[var(--em)]"
                >
                  Mental Well-being
                </TrackedLink>
              </li>
              <li>
                <TrackedLink
                  href="/tarot-card-reading"
                  eventName="navigate_tarot_reading"
                  eventParams={{ source_section: 'footer' }}
                  className="inline-block py-0.5 text-[var(--em)] transition-colors hover:underline"
                >
                  Tarot Card Reading
                </TrackedLink>
              </li>
              <li>
                <Link
                  href="/#other-services"
                  className="inline-block py-0.5 text-[var(--ink)] transition-colors hover:text-[var(--em)]"
                >
                  Other Services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="editorial-label mb-3.5">Key Topics</h2>
            <ul className="grid gap-1.5 text-[0.93rem]">
              <li>
                <TrackedLink
                  href="/mental-wellbeing#stress"
                  eventName="navigate_mental_wellbeing"
                  eventParams={{ source_section: 'footer_topics' }}
                  className="inline-block py-0.5 text-[var(--ink)] transition-colors hover:text-[var(--em)]"
                >
                  Stress Guide
                </TrackedLink>
              </li>
              <li>
                <TrackedLink
                  href="/mental-wellbeing#anxiety"
                  eventName="navigate_mental_wellbeing"
                  eventParams={{ source_section: 'footer_topics' }}
                  className="inline-block py-0.5 text-[var(--ink)] transition-colors hover:text-[var(--em)]"
                >
                  Anxiety Guide
                </TrackedLink>
              </li>
              <li>
                <TrackedLink
                  href="/mental-wellbeing#depression"
                  eventName="navigate_mental_wellbeing"
                  eventParams={{ source_section: 'footer_topics' }}
                  className="inline-block py-0.5 text-[var(--ink)] transition-colors hover:text-[var(--em)]"
                >
                  Depression Awareness
                </TrackedLink>
              </li>
              <li>
                <TrackedLink
                  href="/tarot-card-reading#reading-types"
                  eventName="navigate_tarot_reading"
                  eventParams={{ source_section: 'footer_topics' }}
                  className="inline-block py-0.5 text-[var(--ink)] transition-colors hover:text-[var(--em)]"
                >
                  Tarot Reading Themes
                </TrackedLink>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="editorial-label mb-3.5">Connect &amp; Legal</h2>
            <ul className="grid gap-1.5 text-[0.93rem]">
              <li>
                <TrackedLink
                  href="/contact"
                  eventName="contact_cta_click"
                  eventParams={{ source_section: 'footer_connect' }}
                  className="inline-block py-0.5 text-[var(--ink)] transition-colors hover:text-[var(--em)]"
                >
                  Contact
                </TrackedLink>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="inline-block py-0.5 text-[var(--ink)] transition-colors hover:text-[var(--em)]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="inline-block py-0.5 text-[var(--ink)] transition-colors hover:text-[var(--em)]"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-8 max-w-[78ch] text-[0.8rem] leading-relaxed text-[var(--mute)]">
          Educational psychology information, non-clinical guidance, and
          spiritual or holistic practices (tarot, Akashic Records Reading,
          astrology, numerology, palmistry, face reading, Pranic healing, Vastu,
          and crystals) are clearly separated and are not a substitute for
          licensed medical or mental health care. Emergency or crisis support is
          not provided here.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5 text-[0.8rem] text-[var(--mute)]">
          <span>&copy; 2026 {siteConfig.name}</span>
          <span>
            {siteConfig.contact.city}, {siteConfig.contact.state},{' '}
            {siteConfig.contact.country}
          </span>
        </div>
      </div>
    </footer>
  );
}
