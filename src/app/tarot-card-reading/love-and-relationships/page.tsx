import { SERVICE_PAGES } from '@/config/services';
import { ServiceDetailView } from '@/components/sections/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/service-metadata';

export const metadata = buildServicePageMetadata(
  'tarot-card-reading/love-and-relationships'
);

export default function LoveRelationshipsTarotPage() {
  return (
    <ServiceDetailView
      service={SERVICE_PAGES['tarot-card-reading/love-and-relationships']}
    />
  );
}
