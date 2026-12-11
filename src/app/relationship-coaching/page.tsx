import { SERVICE_PAGES } from '@/config/services';
import { ServiceDetailView } from '@/components/sections/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/service-metadata';

export const metadata = buildServicePageMetadata('relationship-coaching');

export default function RelationshipCoachingPage() {
  return <ServiceDetailView service={SERVICE_PAGES['relationship-coaching']} />;
}
