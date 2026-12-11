import { WELLBEING_HUBS } from '@/config/hubs';
import { WellbeingHubView } from '@/components/sections/WellbeingHubView';
import { buildWellbeingHubMetadata } from '@/lib/service-metadata';

export const metadata = buildWellbeingHubMetadata('depression');

export default function DepressionHubPage() {
  return <WellbeingHubView hub={WELLBEING_HUBS.depression} />;
}
