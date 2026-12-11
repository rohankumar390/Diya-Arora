import { SERVICE_PAGES } from '@/config/services';
import { ServiceDetailView } from '@/components/sections/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/service-metadata';

export const metadata = buildServicePageMetadata(
  'psychology/emotional-wellbeing'
);

export default function EmotionalWellbeingPage() {
  return (
    <ServiceDetailView
      service={SERVICE_PAGES['psychology/emotional-wellbeing']}
    />
  );
}
