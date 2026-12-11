import { SERVICE_PAGES } from '@/config/services';
import { ServiceDetailView } from '@/components/sections/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/service-metadata';

export const metadata = buildServicePageMetadata('psychology/child-psychology');

export default function ChildPsychologyPage() {
  return (
    <ServiceDetailView service={SERVICE_PAGES['psychology/child-psychology']} />
  );
}
