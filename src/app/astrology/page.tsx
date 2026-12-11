import { SERVICE_PAGES } from '@/config/services';
import { ServiceDetailView } from '@/components/sections/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/service-metadata';

export const metadata = buildServicePageMetadata('astrology');

export default function AstrologyPage() {
  return <ServiceDetailView service={SERVICE_PAGES.astrology} />;
}
