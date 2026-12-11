import { SERVICE_PAGES } from '@/config/services';
import { ServiceDetailView } from '@/components/sections/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/service-metadata';

export const metadata = buildServicePageMetadata('numerology');

export default function NumerologyPage() {
  return <ServiceDetailView service={SERVICE_PAGES.numerology} />;
}
