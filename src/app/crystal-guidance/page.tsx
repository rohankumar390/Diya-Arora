import { SERVICE_PAGES } from '@/config/services';
import { ServiceDetailView } from '@/components/sections/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/service-metadata';

export const metadata = buildServicePageMetadata('crystal-guidance');

export default function CrystalGuidancePage() {
  return <ServiceDetailView service={SERVICE_PAGES['crystal-guidance']} />;
}
