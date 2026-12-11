import { SERVICE_PAGES } from '@/config/services';
import { ServiceDetailView } from '@/components/sections/ServiceDetailView';
import { buildServicePageMetadata } from '@/lib/service-metadata';

export const metadata = buildServicePageMetadata('life-counselling');

export default function LifeCounsellingPage() {
  return <ServiceDetailView service={SERVICE_PAGES['life-counselling']} />;
}
