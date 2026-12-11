import { SERVICE_PAGES } from '@/config/services';
import { ServiceDetailView } from '@/components/sections/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/service-metadata';

export const metadata = buildServicePageMetadata('palm-reading');

export default function PalmReadingPage() {
  return <ServiceDetailView service={SERVICE_PAGES['palm-reading']} />;
}
