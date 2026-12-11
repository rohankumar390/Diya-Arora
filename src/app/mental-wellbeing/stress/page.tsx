import { WELLBEING_HUBS } from '@/config/hubs';
import { WellbeingHubView } from '@/components/sections/WellbeingHubView';
import { buildWellbeingHubMetadata } from '@/lib/service-metadata';

export const metadata = buildWellbeingHubMetadata('stress');

export default function StressHubPage() {
  return <WellbeingHubView hub={WELLBEING_HUBS.stress} />;
}
