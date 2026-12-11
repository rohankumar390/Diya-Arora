import { SERVICE_PAGES } from '@/config/services';
import { ServiceDetailView } from '@/components/sections/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/service-metadata';

export const metadata = buildServicePageMetadata('vastu-consultation');

export default function VastuConsultationPage() {
  return <ServiceDetailView service={SERVICE_PAGES['vastu-consultation']} />;
}
