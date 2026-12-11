import { SERVICE_PAGES } from '@/config/services';
import { ServiceDetailView } from '@/components/sections/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/service-metadata';

export const metadata = buildServicePageMetadata('pranic-healing');

export default function PranicHealingPage() {
  return <ServiceDetailView service={SERVICE_PAGES['pranic-healing']} />;
}
