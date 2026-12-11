import { SERVICE_PAGES } from '@/config/services';
import { ServiceDetailView } from '@/components/sections/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/service-metadata';

export const metadata = buildServicePageMetadata('face-reading');

export default function FaceReadingPage() {
  return <ServiceDetailView service={SERVICE_PAGES['face-reading']} />;
}
