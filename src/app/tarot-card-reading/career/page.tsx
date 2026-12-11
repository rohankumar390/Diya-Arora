import { SERVICE_PAGES } from '@/config/services';
import { ServiceDetailView } from '@/components/sections/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/service-metadata';

export const metadata = buildServicePageMetadata('tarot-card-reading/career');

export default function CareerTarotPage() {
  return (
    <ServiceDetailView service={SERVICE_PAGES['tarot-card-reading/career']} />
  );
}
