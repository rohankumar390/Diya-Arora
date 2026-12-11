import { SERVICE_PAGES } from '@/config/services';
import { ServiceDetailView } from '@/components/sections/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/service-metadata';

export const metadata = buildServicePageMetadata('psychology/psychotherapy');

export default function PsychotherapyPage() {
  return (
    <ServiceDetailView service={SERVICE_PAGES['psychology/psychotherapy']} />
  );
}
