import Link from 'next/link';
import { SERVICE_CATEGORIES, getServicesByCategory } from '@/config/services';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';
import { EditorialRevealSetup } from '@/components/ui/Reveal';

export const metadata = createPageMetadata({
  title: 'Services & Guidance Pillars',
  description:
    'Proposed four-pillar architecture for Diya Arora covering psychology education, non-clinical life guidance, signature tarot reading, and complementary holistic wellness.',
  path: '/services',
  allowIndexingOverride: false,
});

export default function ServicesPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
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

      <section className="pt-[clamp(2rem,5vw,4rem)] pb-14">
        <div className="mx-auto w-[min(1240px,100%-2.5rem)]">
          <p className="editorial-label" data-reveal="">
            Four Distinct Pillars
          </p>
          <h1
            className="mt-4 max-w-[16ch] text-[clamp(2.8rem,6.5vw,5.4rem)]"
            data-reveal=""
          >
            Architecture of <em className="editorial-em">guidance.</em>
          </h1>
          <p
            className="mt-5 max-w-[58ch] text-[1.1rem] text-[var(--mute)]"
            data-reveal=""
          >
            Organised clearly so visitors always know what is evidence-informed
            psychology literacy, what is non-clinical guidance, and what is
            tarot or belief-based holistic tradition. Unapproved clinical and
            service details remain draft previews awaiting Diya&rsquo;s formal
            confirmation.
          </p>
        </div>
      </section>

      <section className="border-t border-[var(--line)]">
        {SERVICE_CATEGORIES.map((category, index) => {
          const pages = getServicesByCategory(category.id);
          const isAltBg = index % 2 === 0;
          return (
            <div
              key={category.id}
              id={category.id}
              className={
                isAltBg
                  ? 'border-b border-[var(--line)] bg-[var(--bg2)] py-[clamp(3.5rem,7vw,6rem)]'
                  : 'border-b border-[var(--line)] py-[clamp(3.5rem,7vw,6rem)]'
              }
            >
              <div className="mx-auto grid w-[min(1240px,100%-2.5rem)] gap-10 min-[821px]:grid-cols-[0.9fr_1.1fr]">
                <div>
                  <span className="font-editorial-serif text-2xl text-[var(--em)] italic">
                    {category.number}
                  </span>
                  <span className="editorial-label mt-2 block text-[0.68rem] text-[var(--em)]">
                    {category.scopeBadge}
                  </span>
                  <h2 className="mt-3 text-[clamp(2.2rem,4.5vw,3.4rem)]">
                    {category.title}
                  </h2>
                  <p className="mt-4 max-w-[46ch] text-[var(--mute)]">
                    {category.summary}
                  </p>
                  <div className="mt-6 border-l-2 border-[var(--accent)] pl-4 text-[0.86rem] leading-relaxed text-[var(--mute)]">
                    {category.scopeNotice}
                  </div>
                  <div className="mt-7">
                    <Link
                      href={category.href}
                      className="editorial-btn editorial-btn-ghost"
                    >
                      Open {category.shortTitle} &rarr;
                    </Link>
                  </div>
                </div>

                <div className="border-t border-[var(--line)]">
                  {pages.map((service) => (
                    <div
                      key={service.slug}
                      className="flex items-center justify-between gap-4 border-b border-[var(--line)] py-4"
                    >
                      <div>
                        <h3 className="font-editorial-serif text-[1.45rem] font-medium text-[var(--ink)]">
                          <Link
                            href={service.path}
                            className="transition-colors hover:text-[var(--em)]"
                          >
                            {service.headline} {service.emphasizedWord}
                          </Link>
                        </h3>
                        <p className="mt-1 text-[0.88rem] text-[var(--mute)]">
                          {service.summary}
                        </p>
                      </div>
                      <Link
                        href={service.path}
                        className="shrink-0 border-b border-[var(--line)] pb-0.5 text-[0.8rem] font-semibold whitespace-nowrap hover:border-[var(--ink)]"
                      >
                        Overview &rarr;
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
